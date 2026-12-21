---
title: "How Deployz checks whether a repository is ready to deploy"
seoTitle: "How Deployz checks if a repository is ready to deploy"
description: "Deployz reads your repository with rule-based detectors, asks an AI model only about open questions, and sorts findings into settings, changes and gaps."
summary: "Deployz reads your GitHub repository with rule-based detectors for the Dockerfile, port, start command, health path and data services. It asks an AI model only about questions the rules leave open. The result is a prediction, so a test deployment is the proof."
slug: "how-deployz-checks-repository-readiness"
category: "Engineering"
draft: false
author: "Team Deployz"
pubDate: 2026-12-21
cta: "signup"
keyTakeaways:
  - "Deployz reads the Dockerfile, port, start command, health path, environment variables and data services with rule-based detectors."
  - "In the default setup, an AI model sees at most eight files and 24,000 characters, with secret-looking values redacted, and only for open questions."
  - "In the default setup, the AI can fill a gap but can't overwrite a detector value, except that it can remove a Compose multi-service rejection. It never calls AWS."
  - "Required items fall into three groups: Set in Deployz, Change in your repository and Not supported. The worst one sets the outcome."
  - "The verdict is a prediction: in Deployz's tests on blind repositories, about 7% to 10% got a too-lenient outcome. A test deployment is the proof."
sources:
  - title: "Health checks for Application Load Balancer target groups"
    url: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html"
    publisher: "AWS (Elastic Load Balancing User Guide)"
  - title: "Dockerfile reference"
    url: "https://docs.docker.com/reference/dockerfile/"
    publisher: "Docker (Docker Docs)"
  - title: "Multi-stage builds"
    url: "https://docs.docker.com/build/building/multi-stage/"
    publisher: "Docker (Docker Docs)"
  - title: "Build context"
    url: "https://docs.docker.com/build/concepts/context/"
    publisher: "Docker (Docker Docs)"
  - title: "III. Config"
    url: "https://12factor.net/config"
    publisher: "The Twelve-Factor App"
  - title: "VI. Processes"
    url: "https://12factor.net/processes"
    publisher: "The Twelve-Factor App"
related:
  - "prepare-app-for-customer-hosted-deployment"
  - "build-or-buy-customer-deployment-tooling"
---

Deployz checks a repository with rule-based detectors that read your Dockerfile, port, start command, health path, environment variables and data services. In the default setup, it asks an AI model only about questions that the rules leave open, and the model can fill a gap but not overwrite a detector value. The result sorts your required items into Deployz settings, repository changes and unsupported needs. The verdict is a prediction, so a test deployment in your own AWS account is the proof.

In this article, the readiness check means the Deployz repository analysis and the readiness report it produces. This post explains what the check reads, how it decides, where AI comes in, and what to do when the result looks wrong.

## What does Deployz check in a repository?

You connect GitHub by installing the Deployz GitHub App and selecting repositories. When you create an application from a repository, the analysis starts automatically.

The detectors read the Dockerfile, runtime, framework, port, bind address, health endpoint, build command and start command. They also look for environment variables, PostgreSQL, MySQL, Redis, S3, local file storage, declared worker processes and a migration command. Separate rejection checks name the architectures that Deployz does not support.

The detectors check your repository against one target. Deployz runs one image on Amazon ECS with AWS Fargate: a web service behind an Application Load Balancer, plus a private service for each declared background worker. It can add an Amazon RDS for PostgreSQL 16 or MySQL 8.0 database and an Amazon ElastiCache (Valkey) cache, and it always creates one Amazon S3 bucket. The [application requirements](/docs/prepare/requirements) page lists the details.

## How does Deployz pick the Dockerfile, port, start command and health path?

### The Dockerfile

A Dockerfile named production or prod ranks first. Deployz never selects a Dockerfile in a test, example, project template or dev-container directory, or one that starts a dev server such as `npm run dev`.

When a multi-stage Dockerfile ends with a tooling stage and an earlier named stage is the production stage, Deployz builds that earlier stage with `docker build --target`. It doesn't do this for a Dockerfile that you override in Deployz. Docker documents `--target` as the way to stop at a specific build stage.

The build context is the set of files that a Docker build can access, and `COPY` and `ADD` refer to files in it. If the selected Dockerfile copies a file or directory that your repository does not contain, such as a build output that a CI step makes before `docker build`, the check blocks. To fix it, add a Dockerfile that builds the app from source, or select another Dockerfile.

### The port and the start command

Deployz takes the port from `ENV PORT` or `EXPOSE` in the production stage first. After that, it reads a `HEALTHCHECK`, a production Compose service, then a port literal in runtime source. The Dockerfile reference says that `EXPOSE` informs Docker that the container listens on the specified network ports at runtime.

The start command is the last `CMD` and `ENTRYPOINT` of the production stage. When Deployz can't resolve a start command, it asks you for one. The bind address detector flags a server that listens on loopback only.

### The health path

Deployz looks for the URL that the production `HEALTHCHECK` probes, then a dedicated health route that the app registers, then the Spring actuator route. Without a path, the health check probes `/` and also accepts a redirect (status codes 200 to 399). Deployz asks you for a path only when the app has a health handler file whose route it couldn't resolve. For comparison, an Application Load Balancer health check uses the path `/` and success code 200 by default.

## When does Deployz ask an AI model, and what does it see?

In the default setup, Deployz asks an AI model only when a real question is open: several Dockerfiles, a monorepo target, an unknown start command, build command or port, or an unclear need for a database or Redis.

The model gets at most eight files and 24,000 characters of context. Sample env files are stripped to key names. Secret-looking values are redacted before they leave the process, and raw application logs are never collected.

The answer must pass a strict schema. It can fill a gap, but it can't overwrite a detector value, and a required database or Redis needs deterministic evidence that agrees. There is one exception: the model can remove the rejection for a Compose file with several services, when it rates every contested service optional, development-only or integration-only with confidence of 0.9 or more and evidence paths. If the answer is malformed, oversized or missing, Deployz uses the rule-based result.

The model never calls AWS, never generates infrastructure and never produces a secret value. Later, when you build a release, Deployz builds the image in its own AWS account.

![Flow of the Deployz readiness check: the GitHub repository, connected through the Deployz GitHub App, sends repository files to rule-based detectors. The rules result goes directly to the required items. Only open questions go to an AI model that sees up to 8 files and 24,000 characters with secret-looking values redacted, and its answer fills gaps. The required items are grouped as Set in Deployz, Change in your repository and Not supported. They are a prediction that a test deployment in your own AWS account confirms.](./how-deployz-checks-repository-readiness-flow.svg)

## What do the results mean?

The application page shows the outcome with your required items in three groups. The worst required item sets the outcome. Recommended findings never change it.

| Group | What resolves it | Outcome when it is the worst required item |
| --- | --- | --- |
| **Set in Deployz** | A Deployz setting: port, start command, health check path, migration choice or Dockerfile path | Deployable |
| **Change in your repository** | A repository change from a catalog of safe fixes | Deployable with changes |
| **Not supported** | Nothing today: the app needs a capability that Deployz doesn't provide | Not deployable |

A finding is a capability gap only when the app clearly needs the capability. When that is not clear, Deployz reports a repository change, and the fix instructions tell your coding agent to verify it first. For example, SQLite is a gap only when it is the only database driver in the app.

For repository changes, **Copy prompt for coding agent** produces fix instructions for the blocking findings. The [fix analysis findings](/docs/prepare/fix-findings) page explains each group, and [analyze your application and read the results](/docs/prepare/analysis) shows where they appear.

## What if the check is wrong about your app?

The verdict is a prediction, and Deployz doesn't guarantee it. In Deployz's tests on blind repositories, the outcome was correct for about 70% to 83% of repositories, and about 7% to 10% got an outcome that was too lenient.

Some blocking findings come from false evidence, such as a sample config, a test fixture or a development Compose service. For an allowlisted blocking finding, choose **Not used in production**. Deployz then analyzes the repository again without that blocker, and every other gate still runs. If your answer is wrong, the test deployment fails in your own AWS account.

A deployable outcome shows **Not yet confirmed by a build** until a release build passes. When release builds failed and none passed, the outcome becomes deployable with changes.

Then [run a test deployment](/docs/share/test-deployment). You get one free test deployment per account, in your own AWS account, through the same install flow that customers use.

## Check your repository before you connect it

You can check these points in your own repository before the first analysis:

- **One buildable Dockerfile.** It builds a production image from source in the repository, not from a CI build output.
- **A known port.** The production stage sets `ENV PORT` or `EXPOSE`.
- **All interfaces.** The server listens on all interfaces, not on loopback only.
- **A health route.** The app registers a health route, or the production `HEALTHCHECK` probes one.
- **Configuration in the environment.** The Twelve-Factor App stores config in environment variables, and Deployz detects the variable names that your app reads.
- **No durable state on local disk.** Twelve-factor processes are stateless and share-nothing. In Deployz, local disk writes are a repository change.
- **A supported database.** Use PostgreSQL or MySQL, not SQLite as the only database driver.

For the app changes behind this list, read [prepare your app for customer-hosted deployment](/blog/prepare-app-for-customer-hosted-deployment/). To see where the readiness check fits in the full process, read [how Deployz deploys into customer AWS accounts](/how-it-works/).
