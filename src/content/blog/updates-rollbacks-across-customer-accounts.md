---
title: "How to ship updates and rollbacks to many customer AWS accounts"
seoTitle: "Ship updates and rollbacks to customer AWS accounts"
description: "Plan one release across many customer AWS accounts: roll out in stages, keep migrations backward compatible, and know what a rollback does and doesn't restore."
summary: "Keep your customers on one current release, roll it out in stages that start with a test deployment, and write migrations that the previous release can still run against. A rollback restores the application, not the database, so plan to fix forward."
slug: "updates-rollbacks-across-customer-accounts"
category: "Guides"
draft: false
author: "Team Deployz"
pubDate: 2026-12-06
cta: "how-it-works"
keyTakeaways:
  - "Keep customers on one current release with short, dated exceptions: each extra version can need its own hotfixes."
  - "Roll out in rings: your test deployment, one customer who agreed to go first, then the rest, one deployment at a time."
  - "In Deployz, a failed update or a failed migration keeps the previous release running, and you retry by deploying again."
  - "A Deployz rollback restores the image and service configuration, never the database schema or data."
  - "Use expand and contract across releases so that the previous release can run against the new schema."
sources:
  - title: "Considerations for updating a multitenant solution"
    url: "https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/considerations/updates"
    publisher: "Microsoft (Azure Architecture Center)"
  - title: "Hybrid SaaS deployment"
    url: "https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/hybrid-saas-deployment.html"
    publisher: "Amazon Web Services (Well-Architected SaaS Lens)"
  - title: "Automating safe, hands-off deployments"
    url: "https://builder.aws.com/content/3ErTKQOTKc5NIw031UePBPxTQ6I/automating-safe-hands-off-deployments"
    publisher: "AWS Builder Center (Amazon Builders' Library)"
  - title: "Deploy Amazon ECS services by replacing tasks"
    url: "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html"
    publisher: "Amazon Web Services"
  - title: "Ensuring rollback safety during deployments"
    url: "https://builder.aws.com/content/3F04j2yRAAMBuPSPs50xwXZqg01/ensuring-rollback-safety-during-deployments"
    publisher: "AWS Builder Center (Amazon Builders' Library)"
  - title: "Backward compatible database changes"
    url: "https://planetscale.com/blog/backward-compatible-databases-changes"
    publisher: "PlanetScale"
  - title: "Creating a DB snapshot for a Single-AZ DB instance for Amazon RDS"
    url: "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_CreateSnapshot.html"
    publisher: "Amazon Web Services"
related:
  - "prepare-app-for-customer-hosted-deployment"
  - "build-or-buy-customer-deployment-tooling"
---

To ship an update across your customers' AWS accounts, keep your customers on one current release, roll it out in stages that start with a test deployment, and write each database migration so that the previous release still works against the new schema. A rollback restores your application, not the customer's database, so plan to fix forward when a migration goes wrong.

With Deployz, each deployment is its own application stack in one customer's AWS account, with its own optional database. So one release becomes a separate update for each deployment, and each update can succeed or fail on its own.

## Should every customer run the same version?

Each version you keep running is one more version that can need a fix. Microsoft's guidance on updating multitenant solutions warns that a hotfix may have to be applied to each version that is still in use.

AWS's SaaS Lens describes a hybrid model in which dedicated environments run the same version as the shared environment and get updates at the same time.

For a small team, a workable policy is one current release for everyone, with short exceptions that have an end date. Microsoft's guidance makes the same point about tenants: allow temporary opt-outs with a deadline, not permanent ones.

Deployz leaves the timing to you. Creating a release never updates a customer. You start each update, and you pick the release that it deploys to each deployment. Your customer can't deploy, roll back or restart the application in Deployz, so you agree the update schedule with them.

## Should you roll out to all customers at once?

No. Roll out in stages. A deployment ring is a group of tenants that gets an update at the same stage of a progressive rollout. Microsoft names canary, early adopter and users as common rings.

Amazon's Builders' Library describes the same idea at large scale: start with a small part of production, wait a bake time, and roll back automatically when an alarm fires. In its example, a typical pipeline waits at least one hour after each one-box stage.

A small team can scale this down to three rings:

1. **Your test deployment.** Deployz gives each account one free test deployment in your own AWS account, through the same install flow your customers use. Deploy the release there first and run your own checks.
2. **One customer who agreed to go first.** Pick a customer with low risk and a contact who will tell you about problems. Check the deployment status and your support inbox before you continue.
3. **The remaining customers, one deployment at a time.** You can do this from the dashboard or from CI: with an API key, a pipeline can build a release and deploy it to one deployment per request, so the pipeline works through your list. See [build and deploy from your pipeline](/docs/api/pipeline).

Deployz runs one deploy, restart or rollback at a time on each deployment. A second one while one runs gets `409 DEPLOYMENT_BUSY`, so your pipeline should wait for each job to finish.

Plan topology changes separately. A release whose application now needs a database, a cache or other workers than the deployment has can't reach that existing deployment: Deployz refuses the deploy, and that customer needs a new deployment.

## What happens when an update fails in one customer's account?

On Amazon ECS, a rolling deployment can use the deployment circuit breaker to detect a failed deployment and roll the service back to its previous revision.

Deployz uses the circuit breaker with rollback on each service, and a failed update keeps the previous release running. Deployz promotes a new release only after the Deployz connector in the customer's account reports full task counts, healthy load balancer targets, a successful HTTP probe and the expected image digest. If the migration fails, Deployz updates no service, and the previous release keeps serving.

![Update and rollback path in one customer AWS account. The Deployz dashboard, where you start each deploy or rollback, holds a command that the Deployz connector inside the account fetches. The connector runs a migration task once; on exit 0 the ECS services roll to the new release. If health checks pass, the deployment is Live and the release is promoted; if the update fails, the previous release keeps serving. A rollback connection from the connector returns the ECS services to the previous release, and a dashed, blocked line shows that a rollback does not reverse migrations in the Amazon RDS database.](./updates-rollbacks-across-customer-accounts-update-path.svg)

To retry a failed update, you deploy the release again. Fix the cause first: read the failure on the deployment page, then follow [deploy an update](/docs/operate/deploy-update).

## What does a rollback restore?

A Deployz rollback restores the image and service configuration of an earlier release. It never re-runs migrations and never reverses them.

| Part of the deployment | After a rollback |
| --- | --- |
| Container image | The earlier release's image |
| Service configuration | The earlier release's configuration |
| Database schema | Stays as the newer migration left it |
| Data written since the update | Stays in the database |

Each rollback action in Deployz carries the warning "Application rollback does not automatically reverse database migrations." Deployz also refuses a rollback to a release whose image is no longer in its registry, with `RELEASE_UNAVAILABLE`, and leaves the running release as it is. The steps are in [roll back a deployment](/docs/operate/rollback).

So the question to ask before each release is: can the previous release run against the new schema?

## How do you write migrations the previous release can survive?

Amazon's Builders' Library defines a backward-compatible release as one that you can roll back to the previous version without errors or disruption. This article calls that a rollback-safe release. For a change in data format, the Builders' Library uses two deployments: the first teaches the readers both formats, and the second switches the writers.

Expand and contract applies the same idea to a schema. PlanetScale describes it in steps: add the new schema, write to both old and new, backfill the old data, read from the new schema, stop writing to the old schema, and finally drop the old one.

Here is an illustrative example: renaming a `name` column to `display_name` across three releases. The version numbers are examples.

| Release | Migration | Application code | Safe rollback target |
| --- | --- | --- | --- |
| 2.4 | Add `display_name`, backfill it | Writes both columns, reads `display_name` | 2.3 |
| 2.5 | No migration | Stops writing `name` | 2.4 |
| 2.6 | Drop `name` | Uses `display_name` | 2.5, not 2.4 |

Deploy each release to your customers before you ship the next one. A customer who jumps from 2.3 to 2.6 has no safe rollback target, because 2.3 needs the dropped column.

Deployz runs the migration once, as a one-shot task, before any service updates, and doesn't repeat a migration that already ran. A retried failed update can run the migration again, so write each migration so that it is safe to run more than once. [Database migrations](/docs/prepare/migrations) covers how to set the migration command, and [prepare your app for customer-hosted deployment](/blog/prepare-app-for-customer-hosted-deployment/) covers the migration step before the first install.

## Should you snapshot the customer's database first?

For a migration that is hard to undo, such as the drop in release 2.6, a snapshot gives you a way back for the data.

A manual Amazon RDS snapshot backs up the whole DB instance, and it doesn't expire with the backup retention period. On a Single-AZ instance, taking it causes a brief I/O suspension.

Deployz doesn't manage backups. The database it creates keeps automated backups for 7 days by default. The database runs in your customer's AWS account, so agree in advance who takes the snapshot and when.

## Next step

Run your next release through your [test deployment](/docs/share/test-deployment) first, then one customer, then the rest. To see the full flow, read [how Deployz deploys and updates customer environments](/how-it-works/).
