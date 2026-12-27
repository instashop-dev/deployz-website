---
title: "Data residency for SaaS on AWS: what to promise when the customer picks the Region"
seoTitle: "Data residency for SaaS on AWS: what to promise"
description: "When your app runs in a customer's AWS Region, promise where their data is stored, then list each path that leaves the Region: metadata, images, proxies, AI."
summary: "Promise that the data your application stores, such as its database, files, cache, secrets and runtime logs, sits in resources in the customer's chosen Region. Then name each path that leaves it: control plane metadata, configuration values, image pulls, a proxied URL, model calls and integrations."
slug: "data-residency-for-saas-on-aws-what-to"
category: "Guides"
draft: false
author: "Team Deployz"
pubDate: 2026-12-27
cta: "security"
keyTakeaways:
  - "Data residency is about where data is located; data sovereignty is about which nation's laws apply. A Region choice answers residency."
  - "AWS says the customer chooses the Region where content is stored. Features such as S3 Replication copy data to another Region when someone configures them."
  - "List each path that leaves the Region: status metadata, configuration values, image pulls, proxied traffic, AI model calls, integrations and global AWS services."
  - "With Deployz, default-URL traffic passes through Cloudflare, where TLS ends. A custom domain goes straight to the customer's load balancer."
  - "A Region choice is not a compliance guarantee. Promise the data paths you control and leave the legal conclusion to the customer."
sources:
  - title: "Data Sovereignty vs. Data Residency"
    url: "https://www.ibm.com/think/topics/data-sovereignty-vs-data-residency"
    publisher: "IBM"
  - title: "Data Privacy FAQ"
    url: "https://aws.amazon.com/compliance/data-privacy-faq/"
    publisher: "Amazon Web Services"
  - title: "Replicating objects within and across Regions"
    url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication.html"
    publisher: "AWS"
  - title: "Replicating automated backups to another AWS Region"
    url: "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReplicateBackups.html"
    publisher: "AWS"
  - title: "What is Amazon CloudWatch Logs?"
    url: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/WhatIsCloudWatchLogs.html"
    publisher: "AWS"
  - title: "Route model inference requests across AWS Regions with cross-Region inference"
    url: "https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html"
    publisher: "AWS"
  - title: "Data Localization Suite"
    url: "https://developers.cloudflare.com/data-localization/"
    publisher: "Cloudflare"
  - title: "Global services"
    url: "https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/global-services.html"
    publisher: "AWS"
  - title: "Controls that enhance data residency protection"
    url: "https://docs.aws.amazon.com/controltower/latest/controlreference/data-residency-controls.html"
    publisher: "AWS"
  - title: "Scenarios - Data Residency and Hybrid Cloud Services Lens"
    url: "https://docs.aws.amazon.com/wellarchitected/latest/data-residency-hybrid-cloud-services-lens/scenarios.html"
    publisher: "AWS"
related:
  - "security-questionnaire-customer-hosted"
  - "ai-app-customer-cloud-data-privacy"
---

When your application runs in your customer's AWS account, in a Region they pick, you can promise where the data your application stores is kept: its database, files, cache, secrets and runtime logs sit in resources in that account and Region. You can't promise that nothing leaves the Region. Name each path that does, such as your control plane's status metadata, configuration values your tooling holds, release image pulls, a proxied default URL, AI model calls and third-party integrations. Then show the customer how to check it.

In this article, a customer-hosted deployment means a deployment where your application runs in your customer's own AWS account.

## Data residency and data sovereignty are different questions

IBM defines data residency as the geographical location of data: where the systems that handle it are physically located. It defines data sovereignty as the principle that nations have legal and regulatory authority over data generated or processed within their borders.

A Region choice answers the residency question. Which laws apply to the data is a sovereignty question for the customer's legal team. This article covers residency.

## What stays in the customer's Region?

AWS says the AWS customer chooses the Region where their content is stored. AWS also says it doesn't move or replicate that content outside the chosen Region, except as needed to provide the services the customer initiated or to comply with the law.

These features copy data to another Region when someone configures them:

- Amazon S3 Replication can copy objects to a bucket in another Region.
- Amazon RDS can replicate automated backups, snapshots and transaction logs, to another Region that you choose.
- CloudWatch Logs centralization rules can replicate log data into a central account and Region.

Ask whether the customer's own account setup adds any of these. If your installer adds one, put it in your answer.

In the Deployz example, one deployment is one application stack in one Region of the customer's account. The stack holds the network, a load balancer, ECS Fargate services, an S3 bucket, the application's configuration secret and its log groups. When the application needs them, it also holds an RDS PostgreSQL or MySQL database and a Valkey cache. The Region is chosen when the deployment is created and can't change afterward. On a public install link, you can recommend a Region and the customer selects it. For a test deployment, you choose the Region. Multi-Region deployments aren't part of the platform. Read more in [AWS Regions](/docs/share/regions).

## Which data leaves the customer's Region?

List each path that your application and your delivery tooling create, where it goes, and who controls it. The table is an illustrative checklist. Replace the rows with your own setup.

| Data path | Where it goes | Who sets it up |
| --- | --- | --- |
| Deployment status and health metadata | Your deployment control plane | You |
| Configuration values you set | Your deployment tooling, then the customer's account | You |
| Release images | Pulled from your image registry | You |
| Traffic to a proxied URL | The proxy, where TLS ends | You and the proxy provider |
| AI model calls | The model provider, or other Regions with Amazon Bedrock cross-Region inference | You, in the application |
| Email, payments, analytics | Each provider you integrate | You, in the application |
| IAM, Route 53, CloudFront | Global AWS services | AWS |
| Replication and log centralization | Another Region | Whoever configures it |

Three rows need a note.

### Do AI features send prompts to another Region?

They can. With Amazon Bedrock cross-Region inference, a geographic inference profile routes requests within a geography, such as the US or the EU. A global inference profile routes requests to any supported commercial Region. Say which profile your application uses, or that it calls a model endpoint in the customer's Region. To trace the full request, [follow one AI request end to end](/blog/ai-app-customer-cloud-data-privacy/).

### Does a proxy decrypt traffic outside the Region?

A proxy decrypts traffic where it ends TLS. Cloudflare's Data Localization Suite has Regional Services, which lets a Cloudflare customer choose which data centers may decrypt and process HTTPS traffic. If your proxy doesn't use a control like that, don't promise where it decrypts traffic.

### Are global AWS services a residency exception?

AWS documents IAM, Route 53 and CloudFront as global services, with control planes in `us-east-1`. If your stack creates IAM roles or uses Route 53 or CloudFront, name them in your answer as global services.

The illustration shows these paths for an application deployed with Deployz.

![Diagram of the data paths for an application deployed with Deployz in a customer's AWS account, in the example Region eu-central-1. The application stack holds the S3 bucket, secrets, runtime logs and an optional database and cache. The Deployz connector in the account creates and updates the stack, cannot read logs, and calls out to the Deployz control plane in us-east-1 with status and health, and receives commands and configuration values back. The stack pulls release images from the Deployz registry, and the control plane sends HTTPS probes to the application. Users reach the application on the default URL through Cloudflare, where TLS ends, or on a custom domain straight to the load balancer. The application also calls your integrations, such as model APIs and email.](./data-residency-for-saas-on-aws-what-to-paths.svg)

## How this works with Deployz

Here is the same checklist for an application deployed with Deployz. Use it as a model for your own answer.

- **Control plane.** The Deployz control plane runs in Deployz's AWS account in `us-east-1`. The connector in the customer's account calls out to it. Its heartbeat reports ECS task counts, rollout state, load balancer target health, the HTTP probe result, the running image digest and the stack inventory. The control plane also sends HTTPS probes to the application's public address.
- **Builds and images.** CodeBuild builds each release in Deployz's AWS account and pushes the image to Deployz's ECR repository. Deployz grants the customer's AWS account permission to pull it.
- **Configuration values.** Values that you set, and values that the customer types before the connector connects, are stored in Deployz as KMS ciphertext. They're then delivered to the application's secret in the customer's account. Generated application secrets are created by the connector inside the customer's account, and the control plane doesn't see them. The stack's own secret parameters, such as the application API key and signing secret, are generated by Deployz for each install and sit in the install job until the connector claims it. Then Deployz masks them. Your build-time secrets are decrypted inside the release build, so a Dockerfile that copies one into the image records it in the release image.
- **Runtime logs.** Customer runtime logs stay in the customer's account, and Deployz never copies them out. The connector has no log-reading permissions.
- **Traffic.** Traffic to the default `d-*` address passes through Deployz's Cloudflare zone, where TLS ends, then takes a second HTTPS hop to the customer's load balancer. A custom domain sends traffic straight to the customer's load balancer. To keep traffic off the Cloudflare path, [add a custom domain](/docs/operate/custom-domains).
- **Your integrations.** Model APIs, email and other services that your application calls are part of your code, so you document them.

The [security and architecture](/security/) page lists what Deployz receives and doesn't receive.

## Write the residency statement

Keep the statement short and exact. Name the Region, what is stored there, and each path that leaves it. Here is an illustrative example for an application with an AI feature, installed in `eu-central-1`:

> Our application runs in your AWS account in eu-central-1, the Region you selected at install. Its database, file storage, cache, secrets and runtime logs are stored there, in resources you own. These paths leave the Region: your AWS account ID and Region, deployment IDs and versions, deployment status and timestamps, health data, resource IDs and AWS error messages, sent to our deployment platform in us-east-1; configuration values that we set or that you enter on the install page, which our platform stores encrypted before it delivers them to your account; release images pulled from our image registry; traffic to the default URL, which passes through a proxy where TLS ends (a custom domain avoids this); and requests from the AI feature to the model provider in our subprocessor list.

Update the statement when you add an integration or change how traffic reaches the application. Fewer, exact claims hold up better in a review than a broad promise.

## How can the customer check it?

Give the customer checks they can run in their own AWS account:

- **The Region of the stacks.** The CloudFormation console in the chosen Region shows the stacks your installer created. With Deployz, the customer sees the connector stack and the application stack, named `deployz-app-<id>`.
- **Region controls.** AWS Control Tower has data residency controls that detect and inhibit creating, sharing or copying data outside selected Regions. Global services such as IAM and AWS Organizations are exempt. If the customer uses Region controls, they must allow the Region that they chose. Deployz doesn't support accounts whose SCPs (service control policies) block the standard stack.
- **Replication settings.** The customer can check the bucket's replication rules and the database's backup replication.

The customer-facing page [Security and AWS access](/docs/customers/security) answers the AWS access questions. For the rest of the review, see how to [answer a security review for a customer-hosted deployment](/blog/security-questionnaire-customer-hosted/).

## Does choosing a Region make the deployment compliant?

No. The AWS Well-Architected data residency lens says residency architectures are not one-size-fits-all. It advises the customer to consult legal and compliance teams, and it says compliance is ultimately the customer's responsibility. Promise the data paths that you control, and leave the legal conclusion to the customer.

Before you send your answer, compare it with the list of what Deployz receives on the [security and architecture](/security/) page.
