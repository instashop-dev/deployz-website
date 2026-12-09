---
title: "How to answer a security review for a customer-hosted deployment"
seoTitle: "Security questionnaires for customer-hosted SaaS"
description: "For small SaaS teams: sort each question by who controls it, state what leaves the customer's AWS account, and point to evidence they can check."
summary: "Sort each question by who controls the answer: you, the customer, AWS, or more than one of you. State exactly what still reaches your systems, and point the reviewer to evidence in their own AWS account: the IAM role, CloudTrail and the Region."
slug: "security-questionnaire-customer-hosted"
category: "Guides"
draft: false
author: "Team Deployz"
pubDate: 2026-12-09
cta: "security"
keyTakeaways:
  - "Sort each questionnaire row by who controls the answer: AWS, the customer, you, or a shared control."
  - "An application in the customer's AWS account can still send data out. List each path that reaches your systems."
  - "Point reviewers to evidence in their own account: the IAM role's policies, CloudTrail events and the Region."
  - "AWS's SOC reports cover AWS. AWS says its customers must develop or obtain their own compliance documents."
sources:
  - title: "Shared Responsibility Model"
    url: "https://aws.amazon.com/compliance/shared-responsibility-model/"
    publisher: "Amazon Web Services"
  - title: "Data Privacy FAQs"
    url: "https://aws.amazon.com/compliance/data-privacy-faq/"
    publisher: "Amazon Web Services"
  - title: "What is AWS Artifact?"
    url: "https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html"
    publisher: "AWS documentation"
  - title: "What is CAIQ?"
    url: "https://cloudsecurityalliance.org/articles/what-is-caiq"
    publisher: "Cloud Security Alliance"
  - title: "SIG: Third Party Risk Management Standard"
    url: "https://sharedassessments.org/sig/"
    publisher: "Shared Assessments"
  - title: "System and Organization Controls: SOC Suite of Services"
    url: "https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2"
    publisher: "AICPA & CIMA"
  - title: "Security best practices in IAM"
    url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
    publisher: "AWS documentation"
  - title: "What Is AWS CloudTrail?"
    url: "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html"
    publisher: "AWS documentation"
related:
  - "aws-access-in-customer-account"
  - "ai-app-customer-cloud-data-privacy"
---

When your application runs in your customer's own AWS account, answer their security questionnaire in three moves. Sort each question by who controls the answer: you, the customer, AWS, or more than one of you. State exactly what still reaches your systems. Then point the reviewer to evidence they can check in their own account, such as the IAM role, AWS CloudTrail and the Region they chose.

In this article, a customer-hosted deployment means the application runs in the customer's own AWS account, while you, the vendor, may still operate it. In this article, BYOC (bring your own cloud) means the same setup.

## Which questionnaire did the customer send?

Check the format before you write answers. Two published questionnaires you may receive are the CAIQ and the SIG:

- **CAIQ.** The Consensus Assessment Initiative Questionnaire from the Cloud Security Alliance is a spreadsheet of yes or no questions mapped to its Cloud Controls Matrix. It is a self-assessment, not a certification. Version 4 has 261 questions and includes columns for the shared responsibility model; CAIQ-Lite has 124.
- **SIG.** The Standardized Information Gathering questionnaire from Shared Assessments covers 21 risk domains, including cloud services, privacy management and cybersecurity incident management. It maps to standards such as ISO 27001:2022 and NIST CSF 2.0.
- **The customer's own spreadsheet.** Ask which framework it is based on. The mapping helps you reuse answers.

Don't skip a question because it reads as if you host the application. Answer it, and say how your setup changes the answer.

## Who is responsible for which control?

Start from the AWS shared responsibility model. AWS is responsible for security "of" the cloud: the hardware, software, networking and facilities that run AWS services. The AWS customer, here your customer, is responsible for security "in" the cloud. Some controls are shared: AWS patches its infrastructure, and the AWS customer patches its own guest operating systems and applications.

A customer-hosted deployment adds you to that picture. Sort each row into one of four owners before you write the answer:

| Owner | Example questions | How to answer |
| --- | --- | --- |
| AWS | Physical security, data center access | Point to AWS reports in AWS Artifact, and say they cover AWS, not you |
| Customer | Their AWS account administration, their IAM users, billing | Say the customer controls it, and name what your deployment needs from them |
| You | Application code, release process, your staff's access, your own systems | Answer as you would for hosted SaaS |
| Shared | Patching, configuration, access to the deployment, offboarding | Say which part is yours and which part is theirs |

When you write "not applicable", add the reason, for example: "The application runs in your AWS account, so your team controls this."

## Does any data leave the customer's account?

An application in the customer's account can still send data out of it. List each path that crosses the account boundary:

- Status and metadata that your systems receive
- Health checks from your systems to the application
- Where release images are built and stored
- How secrets and configuration values reach the account
- How user traffic is routed, for example through a proxy
- Calls from the application to AI models or other external APIs
- Logs, and who can read them

For an AI application, [trace data paths for an AI application](/blog/ai-app-customer-cloud-data-privacy/) one request at a time.

### Example: the boundary answers for a Deployz deployment

As a worked example, here is how the paths look for an application deployed with Deployz, taken from its product documentation:

- The Deployz connector in the customer's account is the only Deployz code that calls AWS APIs there. It connects out to Deployz. The Deployz control plane never calls into the customer's account.
- The connector's heartbeat reports ECS task counts, rollout state, load balancer target health, the HTTP probe result, the running image digest, the results of its component checks, the stack inventory and the status of its own connector stack.
- Toward the application itself, the Deployz control plane sends only HTTPS probes to its public address.
- Release images are built in Deployz's AWS account, and the customer's account pulls them from the Deployz image registry.
- Values that you set, and values the customer types before the connector connects, are stored in Deployz encrypted with an AWS KMS key. Deployz decrypts them in its responses to the connector. A build-time secret is decrypted inside the release build, and a Dockerfile that copies it into the image records it there.
- Traffic to the default `deployz.dev` address passes through Deployz's Cloudflare zone, where TLS ends. A custom domain sends traffic straight to the customer's load balancer.
- The connector has no permission to read application logs, and the Deployz control plane cannot read customer logs.

The diagram shows these paths across the account boundary.

![Diagram of a customer AWS account. The Deployz connector inside it calls out to the Deployz control plane in the Deployz AWS account (us-east-1), sending status and metadata and getting commands back. The application stack pulls release images from Deployz, and Deployz sends HTTPS probes to it. The connector creates and updates the application stack (ECS service, load balancer, S3 bucket, secrets, optional database) and cannot read its logs. Users reach the application through Cloudflare in the Deployz zone, where TLS ends, on the default URL, or directly on a custom domain.](./security-questionnaire-customer-hosted-boundary.svg)

## What access does the vendor have, and how can the customer check it?

AWS recommends granting only the permissions a task needs. It also recommends temporary credentials from IAM roles instead of long-term access keys. Answer access questions in those terms: name the role, what it can do, and how the customer removes it. For the role design, see [what AWS access to ask for in a customer's account](/blog/aws-access-in-customer-account/).

Then give the reviewer evidence they can check without trusting you:

- The IAM role and its policies, which they can read in their own account.
- AWS CloudTrail, which records actions taken by users, roles and AWS services as events. Its event history keeps 90 days of management events at no charge.
- The Region where the resources were created.

In the Deployz example, Deployz never asks for access keys or administrator credentials. The customer reviews the Region, the resources and a cost estimate, then approves one CloudFormation Quick Create stack in their own account. The connector's IAM role has a permissions boundary. Its write permissions are limited to its own installation's resources by tag or resource name, with listed exceptions such as read-only discovery and removing old task-definition revisions. A connector installed before that limit existed keeps its wider grants until the customer updates the connector stack. The customer-facing page [Security and AWS access](/docs/customers/security) is written for the reviewer.

## Where is the data stored?

For data residency questions, start with the Region. AWS says the AWS customer chooses the Region where their content is stored. Your answer must also name what runs outside that Region, including your own control plane.

In the Deployz example, the Region is chosen when the deployment is created and cannot change afterward. On an install link or an invitation, the customer chooses it. For a deployment that the vendor creates, the vendor chooses it. The Deployz control plane, including release builds, runs in Deployz's AWS account in `us-east-1`. See [AWS Regions](/docs/share/regions) for the Region choice.

## Does the vendor need its own SOC 2 report?

SOC reports are assurance reports from CPAs on the system-level controls of a service organization. AWS publishes its own compliance reports, including SOC reports, through AWS Artifact. AWS also says that its customers must develop or obtain their own documents to show their own company's security and compliance. AWS's report covers AWS, not your company or your control plane.

If you don't have a SOC 2 report, say so. Then describe the controls you do have, and name the providers whose reports cover the services you run on. Don't present a provider's report as your own.

## What happens when the deployment is removed?

Answer offboarding questions with three facts: what is deleted, what remains, and who deletes it.

In the Deployz example, removing a deployment deletes the application stack. It keeps the database, its credential secrets, the S3 bucket and the network parts that the database uses, and these keep costing AWS charges. A separate step deletes the retained items. The customer then deletes the connector stack in their CloudFormation console. The customer guide explains how to [remove the application from your AWS account](/docs/customers/remove).

## Keep one answer bank

Keep your answers in one table, next to a short architecture description. Update both when your product changes, and send the same answers to each customer.

| Topic | Owner | Your answer comes from | Evidence the customer can check |
| --- | --- | --- | --- |
| Physical security | AWS | AWS reports in AWS Artifact | AWS Artifact |
| Vendor access to the account | Shared | Your IAM role design | The role's policies and CloudTrail events |
| Data location | Customer chooses the Region | The Region and your list of data paths | The Region of the created resources |
| Data sent to the vendor | You | Your list of data paths | The role's permissions |
| Patching | Shared | Your release process | The release running in their account |
| Offboarding | Shared | Your removal steps | The resources left in their account |

To see how Deployz describes its own boundary for reviewers, read [Deployz security and architecture](/security/).
