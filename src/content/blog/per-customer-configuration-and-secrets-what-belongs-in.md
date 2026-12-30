---
title: "Per-customer settings and secrets: what belongs in the image and what stays out"
seoTitle: "Per-customer config and secrets: what goes in the image"
description: "Keep one release image for every customer. Sort each setting by who supplies it, keep secrets out of build args, and read customer values at runtime."
summary: "Put a value in your release image when it is the same for each customer and is not a secret. Read secrets, per-customer settings and generated keys when the container starts. Build args and ENV values can persist in the image, so keep secrets out of them."
slug: "per-customer-configuration-and-secrets-what-belongs-in"
category: "Guides"
draft: false
author: "Team Deployz"
pubDate: 2026-12-30
cta: "docs"
keyTakeaways:
  - "Put a value in the release image when it is the same for each customer and is not a secret."
  - "Docker says build arguments and ENV values are exposed in the final image, so keep secrets out of them."
  - "Deployz passes build values to docker build as build args; a Dockerfile that copies one into ENV or a file records it in the release image."
  - "Amazon ECS injects a Secrets Manager value when the container starts; a changed secret needs a new task or a forced new deployment."
sources:
  - title: "Build variables"
    url: "https://docs.docker.com/build/building/variables/"
    publisher: "Docker"
  - title: "Build secrets"
    url: "https://docs.docker.com/build/building/secrets/"
    publisher: "Docker"
  - title: "SecretsUsedInArgOrEnv"
    url: "https://docs.docker.com/reference/build-checks/secrets-used-in-arg-or-env/"
    publisher: "Docker"
  - title: "Pass Secrets Manager secrets through Amazon ECS environment variables"
    url: "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/secrets-envvar-secrets-manager.html"
    publisher: "AWS"
  - title: "Pass an individual environment variable to an Amazon ECS container"
    url: "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/taskdef-envfiles.html"
    publisher: "AWS"
  - title: "III. Config"
    url: "https://12factor.net/config"
    publisher: "The Twelve-Factor App"
  - title: "AWS Secrets Manager best practices"
    url: "https://docs.aws.amazon.com/secretsmanager/latest/userguide/best-practices.html"
    publisher: "AWS"
related:
  - "prepare-app-for-customer-hosted-deployment"
  - "ai-agent-in-customer-aws"
---

Put a value in your release image when it is the same for each customer and is not a secret. Read everything else when the container starts: secrets, per-customer settings and keys generated for each deployment. Docker warns that secrets set in an `ARG` or `ENV` instruction persist in the final image, so a secret does not belong in an `ARG` or `ENV` line.

## What belongs in the release image?

The Twelve-Factor App defines configuration as "everything that is likely to vary between deploys" and stores it in environment variables. When you ship one application to several customer AWS accounts, each customer deployment is a deploy in that sense. A customer's database address, their SMTP password and their company name are configuration. Your code, your dependencies and a fixed public asset path are not.

Keep one image per release. With Deployz, each customer runs the release you select. If a customer's value were compiled into the image, that customer would need their own build, and a release would stop being one tested artifact that you can roll out and roll back the same way for each customer.

Two terms help here. In this article, a build-time value is a value the image build reads, passed to Docker as a build argument, so it is fixed for each deployment of that release. In this article, a runtime value is a value the container reads from its environment when it starts, so each deployment can have its own.

## Should you pass secrets as Docker build args?

No. Docker's documentation says build arguments and environment variables are inappropriate for passing secrets to a build, because they're exposed in the final image. Build arguments may persist in the image metadata, in provenance attestations and in the image history. An `ENV` value also persists in containers started from the image. Docker's `SecretsUsedInArgOrEnv` build check warns when a Dockerfile appears to put sensitive data in an `ARG` or `ENV` instruction.

When the build itself needs a secret, such as a token for a private package registry, Docker recommends a secret mount instead. You pass the value with `docker build --secret` and read it in a `RUN --mount=type=secret` instruction. The secret is available for the duration of that build instruction.

### How Deployz build values reach the image

Builds run in Deployz's AWS account. Deployz decrypts your build-time values inside the release build in AWS CodeBuild and passes them to `docker build` as build args. A build value reaches Docker only as `--build-arg NAME`, so your Dockerfile must declare `ARG NAME` to receive it. If your Dockerfile copies that value into an `ENV` instruction or a file, the value is recorded in the release image.

Build-time values are baked into the image, and a missing build value blocks release creation. A changed build value reaches a deployment when it deploys a release built after the change. So treat each Deployz build value as part of the image: keep secrets and per-customer values out of it, and set them as runtime values.

## Sort each setting by who supplies it

The useful question for each variable is who supplies it and when. This list sorts an example application's settings into five groups. The example names are illustrative.

- **Provided by the platform**, such as `DATABASE_*`, `AWS_REGION` and `PORT`. Deployz supplies it from the application stack at install. It is held in template parameters and references in the customer account, not in the image.
- **Generated per deployment**, such as `SECRET_KEY_BASE`. The Deployz connector supplies it inside the customer account at install. It is held in the application's Secrets Manager secret, not in the image.
- **Vendor runtime value**, such as a support email address. You supply it before install. It is held KMS-encrypted in Deployz, not in the image.
- **Customer value**, such as the customer's SMTP password. The customer supplies it on the install page, or you do on their behalf.
- **Build-time value**, such as a public asset base path. You supply it before a release. It is baked into the release image.

Deployz's analysis records, for each detected variable, whether it is build or runtime, whether it is required or secret, and who provides it: Managed by Deployz, Set by vendor, Set by customer or Optional. You set that classification before a release or install.

A quick test for the last row: if a value would differ between two customers, or you would change it after a leak, it is not a build value.

## How does an ECS task get a secret from Secrets Manager?

On Amazon ECS, a container definition references a Secrets Manager secret by its ARN in the `valueFrom` field, and the task needs a task execution role with permissions for Secrets Manager. ECS injects the value into the container when the container starts. If the secret is updated or rotated later, the running container does not receive the new value: you launch a new task or update the service, for example with a forced new deployment.

Plain environment variables in a task definition are readable by the users and roles allowed to call the DescribeTaskDefinition action. That is a reason to pass a secret as a secret reference, not as a plain variable.

AWS's Secrets Manager best practices note that a secret left unchanged for a long period becomes more likely to be compromised. A secret held at runtime changes with a new task. A secret baked into an image changes with a new build and a new release.

## How Deployz handles each group

The illustration shows where each group goes, from your values in Deployz to the application task in the customer's account.

![A vertical diagram in two dashed boundaries. In the Deployz AWS account, Deployz stores your values KMS-encrypted and sends build values as build args to the release build in AWS CodeBuild, which runs docker build to make the release image of code and build values. The Deployz connector in the customer AWS account fetches runtime values from Deployz over HTTPS, mints generated keys, and writes secrets and generated keys to the application's secret in AWS Secrets Manager. The application's ECS Fargate task reads that secret by reference, pulls the release image, and gets its database, Region and port from the stack.](./per-customer-configuration-and-secrets-what-belongs-in-paths.svg)

- **Your values and early customer values.** Vendor values and secrets, and customer values typed before the connector connects, are stored in Deployz as KMS ciphertext. Deployz decrypts them in its API to send them to the customer's connector over HTTPS, and inside the release build for build-time values.
- **Customer values.** The customer fills in the settings you mark Set by customer on the install page, with secrets in password fields. A secret entered before the connector is connected is delivered on the first configuration pass after install. A value that waits longer than 24 hours expires and must be entered again.
- **Generated secrets.** Deployz-generated secrets are minted by the connector with `crypto.randomBytes` inside the customer account and written to the application's Secrets Manager secret. The control plane never sees those. Separately, Deployz generates the template's own secret parameters, such as a generic application API key and signing secret, for each install. They sit in the job payload until the connector claims the job and are masked afterward.
- **Platform bindings.** `DATABASE_*`, Redis, S3, `AWS_REGION` and `PORT` are injected by the application stack at install.
- **Build-time values.** You set them before a release. Customer-provided build-time values are not part of the current product.

One more plaintext path is worth knowing: the connector's own credential sits in the Deployz deployment record until the connector first registers.

## Check your Dockerfile before the first release

Work through this list before you build the release that customers will run:

- List each `ARG` in your Dockerfile and each build value you set.
- For each one, ask whether it differs between customers or is a secret. If it is either, make it a runtime value.
- Do not copy a build arg that holds a secret into `ENV`, a file or a generated configuration file.
- Read per-customer settings from the environment when the application starts.
- Keep shared, public values, such as an asset path, as build values.
- Run Docker's build checks and fix any `SecretsUsedInArgOrEnv` warning.
- Run a test deployment in your own AWS account and confirm that the application starts with its runtime values.

For the steps in the dashboard, read [Configure environment variables](/docs/prepare/environment-variables), then [run a test deployment](/docs/share/test-deployment). If you are still shaping the image itself, [prepare your app for customer-hosted deployment](/blog/prepare-app-for-customer-hosted-deployment/) covers the Dockerfile, the health check and migrations. For AI applications, see how to [keep a model credential as a runtime secret](/blog/ai-agent-in-customer-aws/). To see the whole release and install process, read [how Deployz deploys your release](/how-it-works/).
