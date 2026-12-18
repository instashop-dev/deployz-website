---
title: "Hand over a client app to the client's AWS account: a checklist for agencies"
seoTitle: "Hand over a client app to the client's AWS account"
description: "A handover checklist for agencies: move a client app into an AWS account the client owns, in a safe order, and keep a revocable way to ship updates."
summary: "Put the app in an AWS account the client owns, with their payment method and root user. Then remove your own users, keys and roles, change the secrets your team has seen, and keep one role the client can revoke for updates."
slug: "agency-client-aws-handover"
category: "Guides"
draft: false
author: "Team Deployz"
pubDate: 2026-12-18
cta: "security"
keyTakeaways:
  - "In AWS Organizations, the management account pays for member accounts, so a client account inside your organization is billed to you until it leaves."
  - "Give the client the bill and the root user first, and remove your own access last, after the client has signed in."
  - "To move data and DNS, share a manual RDS snapshot with the client's account, and migrate the Route 53 hosted zone separately from the domain."
  - "To keep shipping updates, ask the client to create an IAM role that your account assumes with an external ID you provide, not an IAM user with access keys."
sources:
  - title: "Consolidated billing for AWS Organizations"
    url: "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/consolidated-billing.html"
    publisher: "AWS"
  - title: "Removing a member account from an organization"
    url: "https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_accounts_remove.html"
    publisher: "AWS"
  - title: "Leaving an organization from a member account"
    url: "https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_accounts_leave-as-member.html"
    publisher: "AWS"
  - title: "Shared responsibility model"
    url: "https://aws.amazon.com/compliance/shared-responsibility-model/"
    publisher: "AWS"
  - title: "What is CloudFormation?"
    url: "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html"
    publisher: "AWS"
  - title: "Sharing a DB snapshot for Amazon RDS"
    url: "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ShareSnapshot.html"
    publisher: "AWS"
  - title: "Transferring a domain to a different AWS account"
    url: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/domain-transfer-between-aws-accounts.html"
    publisher: "AWS"
  - title: "Migrating a hosted zone to a different AWS account"
    url: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zones-migrating.html"
    publisher: "AWS"
  - title: "Root user best practices for your AWS account"
    url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html"
    publisher: "AWS"
  - title: "Manage access keys for IAM users"
    url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_access-keys.html"
    publisher: "AWS"
  - title: "Revoke IAM role temporary security credentials"
    url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_revoke-sessions.html"
    publisher: "AWS"
  - title: "Access to AWS accounts owned by third parties"
    url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html"
    publisher: "AWS"
related:
  - "aws-access-in-customer-account"
  - "what-is-byoc"
---

To hand over a client app, put it in an AWS account that the client owns: their payment method, their contacts and their root user. Then remove your own IAM users, access keys and roles, change the secrets your team has seen, and keep one IAM role that the client can revoke if you still ship updates. Do it in that order, so that nobody is locked out halfway.

In this article, handover means the client becomes the owner of the AWS account that runs the app: its bill, its root user and its access.

## Who should own the AWS account?

The client, if they want to control the bill, the data and who can get in. If the app started inside your own AWS Organizations setup, check the billing first. In AWS Organizations, the management account pays the charges of all member accounts. A client account that sits in your organization is billed to you until it leaves.

Ownership also moves responsibility. Under the AWS shared responsibility model, customers are responsible for managing their data. After the handover, that customer is your client, so agree in writing which tasks your maintenance contract still covers.

## Pick a handover path

Where the app runs today decides the path.

| Path | When it fits | What to watch |
| --- | --- | --- |
| Client account from day one | A new project | You need access from the start. Use a role, not an IAM user (see below). |
| Move the account out of your organization | The app runs in a member account you created for this client | The client needs a payment method and contact details before the account can leave. |
| Rebuild in the client's account | The app runs in a shared agency account | Recreate the resources from a template, then move the data. |

If you move a member account, read the AWS rules first. A removed account becomes a standalone account and pays its own bills. Before it can leave, it needs a support plan, verified contact information and a current payment method. It loses access to Cost Explorer data from its time in your organization, so export the cost history the client wants to keep. In an account that was created inside an organization, you don't have access to the root user password by default, so the client recovers it before the handover.

If you rebuild, describe the stack as a CloudFormation template. A template describes the resources and their properties, and you can reuse it to create them in a consistent, repeatable way. That template is also what you give the client as documentation of what runs in their account.

## Can I transfer AWS resources to another account?

A registered domain can move to another account, but a database and a hosted zone are copied. Plan each stateful part:

- **Amazon RDS databases.** You can share a manual DB snapshot with another account; copy an automated snapshot first. A snapshot encrypted with the default AWS KMS key can't be shared, and the receiving account needs access to the KMS key to restore an encrypted one.
- **Route 53 domains.** You can transfer a registered domain to another AWS account, and the receiving account has three days to accept. The hosted zone isn't transferred with the domain.
- **Route 53 hosted zones.** To migrate one, create a new hosted zone in the client's account and recreate the records. Lower the TTL of the NS record first, and keep the old hosted zone for at least 48 hours after the name-server change.

List the resources you copy and the ones you leave behind, so that the client can check them.

## The handover checklist, in order

Follow the steps in this order. Don't remove your own access until the client has proved theirs.

![The client's AWS account holds the application resources, the payment method and the root user with MFA. The agency's AWS account connects to it through one IAM role that it assumes with an external ID. A dashed line for IAM user access keys is marked removed.](./agency-client-aws-handover-handover.svg)

1. **Billing and contacts.** The client's payment method and contact details are on the account.
2. **Root user.** The root user's email is a business-managed group address that the client controls, and it is used for nothing else. MFA is on. The root user has no access keys. No single person holds both the recovery email inbox and the recovery phone number.
3. **Client admin access.** A person at the client signs in with their own identity and confirms that they can manage the account.
4. **Your access, removed.** Delete the IAM users and access keys your team created. Delete the IAM role that gives your management account access to the client's account: AWS doesn't delete it automatically when the account leaves an organization. Then use **Revoke active sessions** on any role you keep. It denies access to role sessions issued before that time.
5. **Secrets, changed.** Change the database passwords, API keys and other credentials that anyone at your agency has seen.
6. **DNS and certificates.** Move the domain and the hosted zone as described above, then check that the app answers on its domain.
7. **A written record.** Give the client the template, the resource list, the list of secrets you changed and the name of the role you kept, if any.

## How do you keep shipping updates after the handover?

Ask the client to create an IAM role that your AWS account can assume. With a role, the client gives a third party access without sharing the client's AWS security credentials. You give the client your account ID and an external ID, and the role's trust policy requires both. The external ID prevents the confused deputy problem, and AWS doesn't treat it as a secret. AWS advises against giving a third party an IAM user with long-term credentials.

Scope the role to the tasks in your contract, and agree how the client ends your access when the contract ends. Our guide on [what AWS access to ask for in a customer's account](/blog/aws-access-in-customer-account/) covers how to scope that role.

## Where Deployz fits

If you hand over several client apps, or keep maintaining them after the handover, Deployz can start each one in the client's account. It supports one application architecture: one container image on Amazon ECS on Fargate, with an S3 bucket, an optional RDS PostgreSQL or MySQL database and an optional Valkey cache. Check the [application requirements](/docs/prepare/requirements) first.

- **The client owns the account side.** The client approves one CloudFormation Quick Create stack in their own AWS account, which creates the Deployz connector. Deployz never asks for access keys or administrator credentials.
- **What the client owns.** The client owns both stacks, the retained data, the application secrets and the runtime logs.
- **What your agency does.** You deploy, roll back, restart and remove from the Deployz dashboard. The client can't do these in Deployz and uninstalls through the AWS console.
- **Traffic and images.** Traffic to the default deployz.dev URL passes through Deployz's Cloudflare edge. A custom domain routes directly to the client's load balancer, after the client creates two CNAME records in their own DNS. The client's account pulls release images from Deployz's ECR repository.
- **Ending access.** Remove deployment keeps the database, its credentials, the S3 bucket and the network parts the database uses. Delete retained data deletes them, and the client deletes the connector stack. The steps are in [remove the application from the AWS account](/docs/customers/remove).

One limit matters for agencies: a customer page has one owner email address, and transferring that ownership isn't available yet. Use the client's business-managed address as the owner from the start. See [how Deployz handles AWS access in the customer's account](/security/) for the permissions the connector has.
