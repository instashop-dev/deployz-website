---
title: "What does it cost to run your SaaS in a customer's AWS account?"
seoTitle: "Cost of running your SaaS in a customer's AWS account"
description: "What one isolated customer environment costs in AWS each month, who pays which bill, and how to price a customer-hosted plan. With Region and sizes."
summary: "There are two bills. AWS bills the customer, as the account owner, for the resources in their account; you pay for your tooling and your time. In our example, one small isolated environment costs about $88 a month in AWS before traffic, mostly the NAT gateway and load balancer."
slug: "cost-of-saas-in-customer-aws"
category: "Decisions"
draft: false
author: "Team Deployz"
pubDate: 2026-11-30
cta: "pricing"
keyTakeaways:
  - "AWS bills the account owner, your customer, for the resources in their account. Deployz fees are a separate bill to you."
  - "In our US East (N. Virginia) example, a Small environment with a database costs about $88 a month in AWS before traffic."
  - "The NAT gateway and load balancer are about three quarters of that example, and AWS bills both by the hour while they exist."
  - "Deployz costs $49 a month plus $19 per billable customer environment, from $68 a month, excluding AWS charges and taxes."
  - "Removal keeps the database, its credentials and the S3 bucket, and they keep causing AWS charges until someone deletes them."
sources:
  - title: "Amazon VPC pricing"
    url: "https://aws.amazon.com/vpc/pricing/"
    publisher: "Amazon Web Services"
  - title: "Pricing for NAT gateways"
    url: "https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-pricing.html"
    publisher: "Amazon Web Services"
  - title: "Elastic Load Balancing pricing"
    url: "https://aws.amazon.com/elasticloadbalancing/pricing/"
    publisher: "Amazon Web Services"
  - title: "AWS Fargate pricing"
    url: "https://aws.amazon.com/fargate/pricing/"
    publisher: "Amazon Web Services"
  - title: "Amazon RDS for PostgreSQL pricing"
    url: "https://aws.amazon.com/rds/postgresql/pricing/"
    publisher: "Amazon Web Services"
  - title: "AWS Secrets Manager pricing"
    url: "https://aws.amazon.com/secrets-manager/pricing/"
    publisher: "Amazon Web Services"
  - title: "What is AWS Pricing Calculator?"
    url: "https://docs.aws.amazon.com/pricing-calculator/latest/userguide/what-is-pricing-calculator.html"
    publisher: "Amazon Web Services"
  - title: "Organizing and tracking costs using AWS cost allocation tags"
    url: "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html"
    publisher: "Amazon Web Services"
  - title: "Managing your costs with AWS Budgets"
    url: "https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html"
    publisher: "Amazon Web Services"
  - title: "BYOC cost model (AWS)"
    url: "https://clickhouse.com/docs/cloud/reference/byoc/cost-model-aws"
    publisher: "ClickHouse"
  - title: "Bring Your Own Cloud (BYOC): How It Works"
    url: "https://encore.dev/articles/bring-your-own-cloud"
    publisher: "Encore"
related:
  - "byoc-vs-self-hosted-vs-single-tenant"
  - "saas-in-customer-aws-account"
---

When your SaaS runs in a customer's AWS account, there are two bills. AWS bills the customer, as the account owner, for the resources your application uses there. You pay for your deployment tooling and your own time. In the example below, one small isolated environment costs about $88 a month in AWS before any traffic, and the NAT gateway and load balancer make up about three quarters of it.

## Who pays for what?

AWS bills the AWS account owner directly. For a customer environment, that is your customer, and Deployz fees are a separate bill to you.

ClickHouse says its BYOC deployment "generates two independent bills": one from ClickHouse and one from AWS. If you want the full definition, read [what BYOC means](/blog/what-is-byoc/). Encore lists three parts of a BYOC cost: the vendor's fee, the cloud resources, and your team's time.

In this article, a customer environment means one isolated deployment of your application in one customer's AWS account, with its own network, load balancer and database.

![Diagram of the two bills. Inside the customer AWS account are a NAT gateway, a load balancer, an ECS Fargate task, an RDS database, and an S3 bucket with secrets and logs. A connection shows AWS billing the account owner, the customer, for these resources. A separate connection from Deployz to the vendor carries the Deployz fee: $49 a month plus $19 per billable customer environment.](./cost-of-saas-in-customer-aws-two-bills.svg)

## What does one customer environment cost in AWS?

In this article, the fixed floor means the monthly cost of the resources that bill by the hour while they exist, before any traffic or stored data.

The example prices the resources Deployz creates for a Small deployment with a PostgreSQL database: a NAT gateway with one Elastic IP, an Application Load Balancer, one Fargate task with 0.25 vCPU and 512 MiB, and an RDS `db.t3.micro` instance.

This is an illustrative estimate. Assumptions:

- Region: US East (N. Virginia), on-demand prices checked on 30 November 2026. The NAT gateway rates are the $0.045 per hour and $0.045 per GB that AWS uses in its own pricing example, which is for US East (Ohio).
- 730 hours in the month, no traffic, and one load balancer capacity unit (LCU) for the whole month.
- Fargate rates are AWS's per-second rates converted to hours.
- Not included: taxes, data transfer, database storage and backups, S3, logs, alarms, a cache, and secrets. Secrets Manager charges $0.40 per secret per month.

| Resource | Rate | Monthly |
| --- | --- | --- |
| NAT gateway | $0.045 per hour | $32.85 |
| Public IPv4 address for the NAT gateway | $0.005 per hour | $3.65 |
| Application Load Balancer | $0.0225 per hour | $16.43 |
| Load balancer capacity, 1 LCU | $0.008 per LCU-hour | $5.84 |
| 2 public IPv4 addresses for the load balancer | $0.005 per hour each | $7.30 |
| Fargate task, 0.25 vCPU and 0.5 GB | $0.000011244 per vCPU-second, $0.000001235 per GB-second | $9.01 |
| RDS `db.t3.micro`, Single-AZ | $0.018 per hour | $13.14 |
| **Total before usage** | | **$88.22** |

### Why is the floor high for a small app?

The NAT gateway and load balancer lines add up to $66.07, about three quarters of the total. AWS charges a NAT gateway for each hour it is provisioned and available. It charges a load balancer for each hour or partial hour it runs. The account owner pays these hourly charges before the first user signs in.

Isolation repeats these lines for each customer. With Deployz, each deployment consumes one VPC, one NAT gateway and one Elastic IP. The Deployz documents put the per-deployment AWS cost at roughly $87–124 per month before the application's own usage, and name the NAT gateway and the dedicated ALB as the largest parts.

## Which costs grow with usage?

These lines start at the floor and grow with traffic, data or size:

- **NAT gateway data.** AWS charges per GB that a NAT gateway processes. The AWS example uses $0.045 per GB.
- **Load balancer capacity.** One LCU covers 25 new connections per second, 3,000 active connections per minute, or 1 GB processed per hour for container targets. You pay for the dimension with the highest usage.
- **Database.** RDS bills instance hours, storage, backup storage and data transfer. A stopped instance still pays for its provisioned storage.
- **Size.** Deployz Medium uses 1 vCPU and 2 GiB per task with `db.t3.medium`, and Large uses 2 vCPU and 4 GiB with `db.t3.large`. In US East (N. Virginia), a Single-AZ `db.t3.medium` costs $0.072 per hour and a `db.t3.large` costs $0.145 per hour: $52.56 and $105.85 for 730 hours.

## What does the customer see before installing?

The customer's install page shows a Region-priced monthly AWS cost estimate for the size they select, before they connect their AWS account. You see the resources and the estimated AWS cost of each size in your application's configuration. Deployz labels these estimates as approximate. See [sizes and AWS cost](/docs/share/sizes-and-cost) for how sizes work, and send your customer [costs in your AWS account](/docs/customers/costs).

## What does Deployz charge you?

Deployz charges are separate from AWS charges. They exclude AWS charges and taxes.

| Deployz charge | Amount |
| --- | --- |
| Platform | $49 per month |
| Each billable customer environment | $19 per month |
| Minimum | One billable environment, so $68 per month |
| Free evaluation | Readiness analysis, configuration, release builds and one active test deployment per application in your own AWS account |

A billable customer environment is a deployment in a customer's AWS account while it serves the customer. Billing pauses while the environment has failed with nothing running, or while its connector has not checked in for 15 minutes. Test deployments are not billable. A test deployment runs in your own AWS account, so AWS charges for its resources still apply to you.

Other BYOC tools charge for each deployment, for each license, by usage or by contract. To compare their public prices, see [BYOC deployment platforms compared](/compare/). To compare with building the tooling yourself, see [build vs buy](/compare/build-vs-buy-byoc/).

## What keeps costing after removal?

The Deployz charge stops when removal starts. Removal keeps the database, its credentials, the S3 bucket and the network parts the database uses. They continue to cause AWS charges until someone deletes them. You delete them as a separate step from the Deployz dashboard. Tell your customer this before they install.

## How can the customer track the real cost?

- **Estimate.** AWS Pricing Calculator is a free planning tool for cost estimates. Its estimates do not include taxes.
- **Group costs by deployment.** Cost allocation tags group costs, and AWS requires you to activate them before they appear in Cost Explorer. Deployz tags each application stack and its resources with `deployz:installation` and other `deployz:` tags.
- **Alerts.** AWS Budgets sends an alert when costs approach or exceed a threshold that you set. AWS notes a delay between a charge and its alert.

## How should you price a customer-hosted plan?

Build the price from the two bills. A checklist:

- Price your own work for each environment: updates, support and incident response.
- Include your tooling cost per environment. With Deployz, that is $19 per billable customer environment on top of the $49 platform fee.
- Give the customer the AWS floor up front, with the Region and the size, so the AWS bill is not a surprise.
- Set a minimum contract that covers your fixed costs with one customer.
- Agree who deletes the retained data when the contract ends.

If your customer is still choosing between delivery models, compare [BYOC, self-hosted or single-tenant SaaS](/blog/byoc-vs-self-hosted-vs-single-tenant/). To check your own numbers, see [Deployz pricing](/pricing/).
