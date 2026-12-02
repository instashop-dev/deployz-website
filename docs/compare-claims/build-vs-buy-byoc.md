# Claims report: /compare/build-vs-buy-byoc/

- **Page:** `src/content/compare/build-vs-buy-byoc.yaml` (route `/compare/build-vs-buy-byoc/`), with the "Build it yourself" column from `src/content/competitors/build-it-yourself.yaml` and the Deployz column from `src/lib/compare-facts.ts` (prices from `src/lib/site.ts`).
- **Date:** 2026-12-02
- **Checker:** independent claims-check agent
- **Sources used:**
  - Deployz site pages: `src/pages/llm-info.astro`, `src/pages/security.astro`, `src/pages/how-it-works.astro`, `src/pages/pricing.astro`.
  - Product repository `thalia-apps/deployz`, branch `main`, read with `gh api` only: `docs/README.md`, `docs/architecture.md`, `docs/product/mvp-scope.md`, `docs/customer-access.md`, `docs/pending-secret-delivery.md`, `docs/environment-variables.md`, `docs/networking-and-https.md`, `docs/deployment-resilience.md`.
  - AWS documentation and pages (fetched 2026-12-02): IAM third-party roles, IAM confused deputy, IAM permissions boundaries, IAM quotas, Organizations SCPs, Service Quotas user guide, AWS General Reference "AWS service quotas", CloudFormation quick-create links, CloudFormation "Control access with IAM" (capabilities acknowledgment), StackSets overview and prerequisites, ECR repository policies and policy examples, ALB target group health checks, ECS container health checks, ECS deployment circuit breaker, CloudFormation dynamic references (and the Secrets Manager subpage), Secrets Manager intro, CloudFormation DeletionPolicy, RDS deleting a DB instance, RDS troubleshooting (InsufficientDBInstanceCapacity), CloudFormation pricing, AWS Free Tier, AWS shared responsibility model, AWS container services decision guide, Amazon EKS user guide.
  - HashiCorp: Terraform language, providers.

Verdicts: **Verified** (a source directly supports it), **Contradicted** (a source says otherwise), **Unverifiable** (no primary source supports it), **Opinion** (advice or framing with no factual assertion; no check needed).

## Claims

| # | Claim (short paraphrase) | Location (field) | Source (URL or repo path) | Verdict | Note |
| --- | --- | --- | --- | --- | --- |
| 1 | Build your own if you have one or two customers, an infra team, or unsupported needs | shortAnswer | n/a | Opinion | Conditional advice. |
| 2 | Deployz does not support other clouds, multi-image apps or existing customer VPCs | shortAnswer | /llm-info/ "Not supported"; repo docs/product/mvp-scope.md (non-goals) | Verified | |
| 3 | Deployz handles installs, updates, rollbacks and status for one-container apps on AWS | shortAnswer | /llm-info/ summary; mvp-scope.md "What the MVP does" | Verified | |
| 4 | In both cases the customer pays AWS for the resources in their account | shortAnswer; sections[8].paragraphs[1]; faq[0] | /llm-info/ "AWS costs"; /pricing/ "Are AWS costs included?" | Verified | AWS bills the account owner. True for a homemade setup too when resources are in the customer account. |
| 5 | Page describes parts to build, costs, and when building is better | description | n/a | Opinion | Page summary. |
| 6 | A working homemade setup has nine parts (listed) | sections[0].paragraphs[0] | n/a | Opinion | Framing by the author. The nine names are listed and counted correctly. |
| 7 | Page gives no hour counts; effort depends on app, team, customers | sections[0].paragraphs[1] | n/a | Opinion | |
| 8 | Usual AWS pattern for third-party access is an IAM role in the customer account that your account assumes | sections[1].paragraphs[0] | https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html | Verified | AWS: the third party can access resources "by assuming a role that you create in your AWS account". |
| 9 | AWS recommends an external ID in the trust policy to prevent the confused deputy problem | sections[1].paragraphs[0] | https://docs.aws.amazon.com/IAM/latest/UserGuide/confused-deputy.html; third-party roles page | Verified | AWS: the external ID's primary function is to prevent the confused deputy problem. The third-party page tells you when to use one. |
| 10 | A permissions boundary sets the maximum permissions of a role and grants none on its own | sections[1].paragraphs[0] | https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html | Verified | |
| 11 | If the customer uses Organizations, an SCP can deny an action your IAM policy allows | sections[1].paragraphs[0] | https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html | Verified | SCPs never grant permissions and set the maximum available. They do not affect the management account. |
| 12 | Deployz does not assume a role in the customer account and gets no access keys | sections[1].paragraphs[1] | repo docs/architecture.md "Trust and ownership boundaries" ("holds no customer AWS credentials and never calls into a customer account"); /llm-info/ | Verified | |
| 13 | The connector is a Lambda function and a role with a permissions boundary, launched by the customer | sections[1].paragraphs[1] | /llm-info/ FAQ; architecture.md (bootstrap stack row) | Verified | |
| 14 | The connector calls Deployz over HTTPS about every minute; Deployz makes no inbound connections | sections[1].paragraphs[1] | /llm-info/; /security/; architecture.md ("one-minute EventBridge schedule") | Verified | Connectors published before repo PR #531 run every five minutes. "About" covers current connectors. |
| 15 | Most write actions are limited to the resources of one deployment | sections[1].paragraphs[1] | /security/ limits; architecture.md | Verified | Repo lists the condition-free exceptions (reads, `ecs:DeregisterTaskDefinition`). |
| 16 | An IAM managed policy can have at most 6,144 characters | sections[1].paragraphs[2] | https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html | Verified | AWS: whitespace does not count against this limit. |
| 17 | Deployz connector policies reached that size, so permissions are split into more than one policy | sections[1].paragraphs[2] | architecture.md ("two because one policy is over the 6,144-character quota"; "The boundary is at that quota") | Verified | |
| 18 | A homemade role with scoped permissions can reach the same quota | sections[1].paragraphs[2] | IAM quotas page | Verified | The quota applies to every customer managed policy. |
| 19 | Choose Deployz / choose other (access) | sections[1].chooseDeployz / chooseOther | n/a | Opinion | |
| 20 | You write CloudFormation or Terraform for network, compute, LB, DB, storage, and run it per account and Region | sections[2].paragraphs[0] | n/a | Opinion | Description of the work. |
| 21 | StackSets create, update or delete stacks in many accounts and Regions with one operation | sections[2].paragraphs[0] | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/what-is-cfnstacksets.html | Verified | |
| 22 | StackSets need their own permissions setup | sections[2].paragraphs[0] | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs.html | Verified | Self-managed (IAM roles in each target account) or service-managed permissions. |
| 23 | Each account has its own service quotas, and many quotas are per Region | sections[2].paragraphs[0] | https://docs.aws.amazon.com/general/latest/gr/aws_service_limits.html; https://docs.aws.amazon.com/servicequotas/latest/userguide/intro.html | Verified | General Reference: "Unless otherwise noted, each quota is Region-specific." |
| 24 | A rule-based compiler with no AI creates a CloudFormation template from what the app needs | sections[2].paragraphs[1] | /llm-info/ step 4; architecture.md (compiler-v2 "deterministic CloudFormation template"); mvp-scope.md principle 2 | Verified | |
| 25 | It creates only resources from one supported architecture: a new dedicated VPC, ECS on Fargate behind an ALB, an S3 bucket, and the optional database and cache | sections[2].paragraphs[1] | mvp-scope.md ("The supported application architecture"; "Storage: One S3 bucket, always created"; database and cache "optional"); /llm-info/ ("Deployz supports one application architecture") | Verified | Re-checked 2026-12-02. First check: Contradicted (S3 was called optional). The list names the main parts only. The repo also creates Secrets Manager secrets, ACM certificates, and SQS queues and EventBridge schedules at PREVIEW maturity. |
| 26 | The connector creates the stack in the customer account | sections[2].paragraphs[1] | architecture.md flow step 6 ("the relay provisions the application stack in the customer account") | Verified | |
| 27 | When a DB subnet group covers only two AZs, RDS can report no capacity in either | sections[2].paragraphs[2] | architecture.md (database placement); https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Troubleshooting.html | Verified | AWS: InsufficientDBInstanceCapacity means the class is not available in the requested AZ. |
| 28 | Deployz now puts DB subnets in every available AZ of the Region and lets RDS choose | sections[2].paragraphs[2] | architecture.md ("covers all available, enabled standard AZs"; "AvailabilityZone is unset, so RDS chooses") | Verified | |
| 29 | Choose Deployz / choose other (infrastructure); Deployz does not use existing customer VPCs | sections[2].chooseDeployz / chooseOther | /llm-info/ "Not supported" | Verified | The factual part (existing VPCs not supported) is verified. |
| 30 | An ECR repository policy can allow another AWS account to pull images | sections[3].paragraphs[0] | https://docs.aws.amazon.com/AmazonECR/latest/userguide/repository-policies.html; https://docs.aws.amazon.com/AmazonECR/latest/userguide/repository-policy-examples.html | Verified | Policies allow additional access; the "Allow another account" example uses an account principal (that example grants push; the pull example shows the pull actions). |
| 31 | Add the customer account at install, remove at off-boarding; pin to a digest | sections[3].paragraphs[0] | n/a | Opinion | Advice. |
| 32 | Deployz builds a versioned release from a GitHub commit and stores the image in the Deployz registry | sections[3].paragraphs[1] | architecture.md flow step 5 (CodeBuild to ECR `deployz-images`); /how-it-works/ | Verified | |
| 33 | Deployz gives pull access to the customer account | sections[3].paragraphs[1] | architecture.md flow step 6 ("Cross-account ECR pull is granted control-plane-side for the customer account id") | Verified | |
| 34 | Each deployment uses the image digest of the release | sections[3].paragraphs[1] | architecture.md ("a deploy always targets `repository@sha256:…`") | Verified | |
| 35 | New app tasks pull images from the Deployz registry, so this part depends on Deployz | sections[3].paragraphs[1] | /security/ "If Deployz is unavailable" | Verified | |
| 36 | Choose other if the customer must pull only from a registry in their own account | sections[3].chooseOther | mvp-scope.md ("customer-owned ECR" not provided) | Verified | Implied fact (no customer-owned registry) is supported. |
| 37 | ALB sends health checks to targets and routes only to healthy targets | sections[4].paragraphs[0] | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html | Verified | If all targets are unhealthy, the ALB fails open. Not needed on the page. |
| 38 | Amazon ECS can run a container health check | sections[4].paragraphs[0] | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/healthcheck.html | Verified | |
| 39 | ECS deployment circuit breaker can detect a failed deployment and roll back to the last completed one | sections[4].paragraphs[0]; build-it-yourself.yaml facts.updates | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html | Verified | Applies only to the rolling update (ECS) deployment controller. |
| 40 | Deployz marks a release ready when its health check passes | sections[4].paragraphs[1] | /llm-info/ step 4; mvp-scope.md "Health and status" | Verified | |
| 41 | Vendor starts each update and can roll back in the dashboard or through the API | sections[4].paragraphs[1]; compare-facts.ts updates | /llm-info/; /security/; mvp-scope.md "Vendor API" | Verified | Repo: the public API switch `PUBLIC_API_ENABLED` is off by default. The site pages state API support without that caveat. |
| 42 | If a new version fails its health check, the previous version keeps running | sections[4].paragraphs[1] | /llm-info/ FAQ; /how-it-works/ | Verified | |
| 43 | A Deployz rollback does not reverse database migrations | sections[4].paragraphs[1] | /llm-info/ FAQ; mvp-scope.md known limitations | Verified | |
| 44 | An ECS rollback also does not reverse migrations, unless your own tooling runs down migrations | sections[4].paragraphs[1] | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html | Verified | Re-checked 2026-12-02. First check: Unverifiable ("That is also true for a homemade rollback"). AWS describes the rollback as a return of the service to the last COMPLETED deployment. Nothing on that page acts on a database. The "unless" clause covers tooling that runs down migrations. |
| 45 | Choose Deployz / other (releases) | sections[4].chooseDeployz / chooseOther | n/a | Opinion | |
| 46 | Homemade status needs polling via role or an agent that reports | sections[5].paragraphs[0] | n/a | Opinion | Description of design options. |
| 47 | Connector reports deployment state, health, running release and AWS resources | sections[5].paragraphs[1] | /llm-info/ "Deployz receives"; architecture.md flow step 8 (heartbeat: counts, health, running digest, stack inventory) | Verified | |
| 48 | Vendor sees each customer environment in the dashboard | sections[5].paragraphs[1] | /how-it-works/ "Status"; mvp-scope.md ("from one dashboard") | Verified | |
| 49 | Deployz does not receive DB data, cache contents, S3 data or application logs | sections[5].paragraphs[1] | /llm-info/; /security/ "Deployz does not receive"; mvp-scope.md | Verified | |
| 50 | Choose Deployz / other (status) | sections[5].chooseDeployz / chooseOther | n/a | Opinion | |
| 51 | A quick-create link opens the console with template URL and parameters filled in | sections[6].paragraphs[0]; build-it-yourself.yaml facts.approval | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cfn-console-create-stacks-quick-create-links.html | Verified | |
| 52 | If the template creates IAM resources, the customer must acknowledge before the stack is created | sections[6].paragraphs[0] | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/control-access-with-iam.html | Verified | "you must acknowledge that the template contains those resources". |
| 53 | A customer security team may ask what the stack creates, costs and needs | sections[6].paragraphs[0] | n/a | Opinion | Hedged ("may"). No claim about all security teams. |
| 54 | Install link shows AWS resources, AWS cost estimate and every IAM action | sections[6].paragraphs[1]; compare-facts.ts approval | /how-it-works/; /llm-info/ step 3; mvp-scope.md "Customer install" | Verified | |
| 55 | Customer launches the connector as a CloudFormation stack in their own console | sections[6].paragraphs[1] | /how-it-works/; /llm-info/ | Verified | |
| 56 | Customer needs no Deployz account and confirms email with a one-time code | sections[6].paragraphs[1] | /how-it-works/ step 3; /llm-info/ FAQ; repo docs/customer-access.md | Verified | |
| 57 | Deployz builds the approval page from the same deployment spec as the stack | sections[6].chooseDeployz | architecture.md flow step 3 (the frozen manifest is "the only source of infrastructure intent" for the compiled artifact and plans) and "Deployment plans" (a plan "is derived ... from the frozen spec", served by `GET /api/public-install/:id/plan`) | Verified | Re-checked 2026-12-02. First check: Unverifiable ("always matches what the stack creates"). The plan's resources and cost estimate come from the frozen spec. The IAM action list describes the connector stack. |
| 58 | Choose other if customers have their own approval process | sections[6].chooseOther | n/a | Opinion | |
| 59 | Secrets Manager can hold secrets in the customer account | sections[7].paragraphs[0] | https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html | Verified | |
| 60 | CloudFormation dynamic references can read secrets during stack operations | sections[7].paragraphs[0] | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/dynamic-references.html; .../dynamic-references-secretsmanager.html | Verified | Values resolve only on resource create or on updates that change the resource. |
| 61 | Deployz holds values encrypted until the account connects, then delivers to Secrets Manager | sections[7].paragraphs[1] | /security/; /llm-info/; repo docs/pending-secret-delivery.md | Verified | |
| 62 | A change to a runtime value reaches running deployments | sections[7].paragraphs[1] | architecture.md "When a setting change applies" ("Yes, within minutes (CONFIG_UPDATE fan-out)") | Verified | |
| 63 | A build-time value can end up in the release image, depending on the Dockerfile | sections[7].paragraphs[1] | /security/ "Secrets"; repo docs/environment-variables.md | Verified | |
| 64 | DeletionPolicy Retain keeps a resource when its stack is deleted | sections[8].paragraphs[0] | https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-deletionpolicy.html | Verified | |
| 65 | RDS deletion protection stops a database from being deleted | sections[8].paragraphs[0] | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_DeleteInstance.html | Verified | |
| 66 | Deployz removal deletes app and most infra, keeps DB, its credentials, S3 bucket and network parts the DB uses | sections[8].paragraphs[1] | /security/; /pricing/; architecture.md "Disconnect, purge and retained data" | Verified | |
| 67 | Retained items still have AWS charges; deleting them is a separate confirmed step | sections[8].paragraphs[1] | /security/ "Removal and retained data" | Verified | |
| 68 | Customer deletes the connector stack to end Deployz access | sections[8].paragraphs[1] | /security/ "Removing the connector"; mvp-scope.md | Verified | |
| 69 | Price table uses the same example vendor as every compare page; building costs engineering time | sections[8].paragraphs[0] (cost) | src/lib/compare-facts.ts `EXAMPLE_ENVIRONMENTS` | Verified | Internal consistency. Engineering time is a framing statement. |
| 70 | Customer pays for LB, NAT gateway, Fargate tasks and database | sections[8].paragraphs[1] (cost) | /llm-info/ resources and AWS costs; mvp-scope.md ("dedicated VPC with NAT and a dedicated ALB dominates ... cost") | Verified | |
| 71 | Deployz adds no markup to AWS charges | sections[8].paragraphs[1] (cost) | /llm-info/; /pricing/ | Verified | |
| 72 | A homemade platform can add AWS costs in your own account | sections[8].paragraphs[1] (cost) | https://aws.amazon.com/cloudformation/pricing/ (you pay for the AWS resources you create) | Verified | Conditional ("can"). |
| 73 | whenOtherBetter: one or two installs run by hand; existing infra team | whenOtherBetter[0], [1] | n/a | Opinion | |
| 74 | Deployz does not support Azure, Google Cloud, on-premises or air-gapped | whenOtherBetter[2]; faq[3] | /llm-info/ "Not supported"; mvp-scope.md ("on-premises, air-gapped environments") | Verified | |
| 75 | Deployz does not support multi-image apps, Kubernetes, serverless, GPU or ARM64 | whenOtherBetter[3] | /llm-info/ "Not supported" | Verified | |
| 76 | Deployz does not support existing VPCs, Kafka or RabbitMQ | whenOtherBetter[4] | /llm-info/ "Not supported" | Verified | |
| 77 | Customers that require no third-party service in deployment | whenOtherBetter[5] | n/a | Opinion | |
| 78 | Deployz fits one Linux x86-64 image built from a Dockerfile | whenDeployzBetter[0] | /llm-info/ "Supported" | Verified | |
| 79 | whenDeployzBetter: AWS customers, first install soon | whenDeployzBetter[1], [2] | n/a | Opinion | |
| 80 | Customers see resources, cost estimate and each IAM action before approval | whenDeployzBetter[3] | /how-it-works/ | Verified | |
| 81 | Deployz has a public price for each customer environment | whenDeployzBetter[4] | /pricing/ | Verified | |
| 82 | To move, the app needs one Linux x86-64 Dockerfile image, a web/API service, and only PostgreSQL or MySQL, Redis-compatible cache and S3 | moving[0] | /llm-info/ "Supported"; /how-it-works/ | Verified | The repo also supports background workers from the same image, and SQS queues and schedules at PREVIEW maturity. The site pages do not list SQS. Not a contradiction. |
| 83 | Deployz creates a new deployment in a new, dedicated VPC and does not take over stacks from your tooling | moving[1]; faq[1] | /llm-info/ ("A new, dedicated VPC"; "Existing customer VPCs" not supported); mvp-scope.md ("Existing customer VPCs or databases", "the repository's own Terraform/Pulumi/CloudFormation" not supported) | Verified | |
| 84 | Is it cheaper to build: no license fee, costs engineering time; with one or two customers building can cost less | faq[0] | n/a | Opinion | |
| 85 | Deployz uses standard AWS services and no proprietary runtime; app keeps running; default URL and registry still depend on Deployz | faq[2] | /llm-info/ "Is there lock-in?" | Verified | |
| 86 | AWS is the only supported cloud; Deployz creates a new dedicated VPC for each deployment | faq[3] | /llm-info/; architecture.md / mvp-scope.md ("One deployment is one application stack"; "Dedicated VPC") | Verified | |
| 87 | Summary: own tooling, you control and maintain every part | build-it-yourself.yaml summary | n/a | Opinion | |
| 88 | bestFor / notIdealFor items | build-it-yourself.yaml bestFor, notIdealFor | /llm-info/ "Not supported" (for bestFor[1]) | Verified / Opinion | bestFor[1] (other clouds, multi-image apps, existing VPCs) is verified. bestFor[0] and notIdealFor[0] are opinion. |
| 89 | clouds: any cloud; each needs its own templates or Terraform provider | build-it-yourself.yaml facts.clouds | https://developer.hashicorp.com/terraform/language/providers | Verified | "Terraform relies on plugins called providers"; most providers configure one platform. |
| 90 | runtime: ECS, EKS, Fargate or EC2 | facts.runtime | https://docs.aws.amazon.com/decision-guides/latest/containers-on-aws-how-to-choose/choosing-aws-container-service.html | Verified | |
| 91 | kubernetes: only if you choose it, e.g. EKS | facts.kubernetes | https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html | Verified | EKS is a managed Kubernetes service. |
| 92 | inCustomerAccount: template resources plus the IAM role or agent | facts.inCustomerAccount | third-party roles page | Verified | The source supports the role part. The "agent" option is a design description. |
| 93 | accessModel: common pattern is a role with an external ID | facts.accessModel | confused-deputy page | Verified | |
| 94 | priceModel: no license fee; CloudFormation has no extra charge for AWS::* types | facts.priceModel | https://aws.amazon.com/cloudformation/pricing/ | Verified | Registry extensions and hooks are charged per handler operation. |
| 95 | priceFrom: no license fee; cost is engineering time, not estimated | facts.priceFrom | n/a | Opinion | |
| 96 | freeStart: AWS Free Tier gives new accounts free usage of some services | facts.freeStart | https://aws.amazon.com/free/ | Verified | Current Free Tier: up to $200 credits for new accounts, Free plan limited to select services, 30+ always-free services. |
| 97 | certifications: under shared responsibility AWS secures the cloud, you secure what you build in it | facts.certifications | https://aws.amazon.com/compliance/shared-responsibility-model/ | Verified | "Security of the cloud" versus "security in the cloud". |
| 98 | Deployz column: AWS only; one Linux x86-64 image on ECS Fargate; no Kubernetes | compare-facts.ts clouds, runtime, kubernetes | /llm-info/ | Verified | |
| 99 | Deployz column: dedicated VPC, ECS Fargate, LB, optional resources, connector | compare-facts.ts inCustomerAccount | /llm-info/ resources | Verified | |
| 100 | Deployz column: outbound-only connector over HTTPS, no keys, no inbound | compare-facts.ts accessModel | /security/; /llm-info/ | Verified | |
| 101 | Deployz column: $49 a month plus $19 per billable customer environment; flat base plus per environment | compare-facts.ts priceModel, priceFrom; src/lib/site.ts | /pricing/; /llm-info/; mvp-scope.md "Billing" | Verified | |
| 102 | Deployz column: free evaluation with readiness report, release builds, one test deployment, no card, no time limit | compare-facts.ts freeStart | /pricing/; /llm-info/ | Verified | /pricing/ says "one active test deployment per application". Shorter wording is acceptable. |
| 103 | Deployz column: not SOC 2 or ISO 27001 certified; SOC 2 Type II planned | compare-facts.ts certifications | /llm-info/; /security/ | Verified | |

## Summary by verdict

| Verdict | Count |
| --- | --- |
| Verified | 85 |
| Contradicted | 0 |
| Unverifiable | 0 |
| Opinion (no check needed) | 18 |
| **Total** | **103** |

Row 88 has a verified part and an opinion part. It is counted as Verified.

First check (before the fixes): Verified 82, Contradicted 1, Unverifiable 2, Opinion 18.

## Re-check 2026-12-02

The coordinator applied the three fixes below to `src/content/compare/build-vs-buy-byoc.yaml`, with the suggested wording. The checker read the full file again:

- `sections[2].paragraphs[1]`, `sections[4].paragraphs[1]` and `sections[6].chooseDeployz` now have the suggested text. Rows 25, 44 and 57 are now Verified.
- All other fields are the same as in the first check. The changes add no new claim.
- `src/content/competitors/build-it-yourself.yaml` and `src/lib/compare-facts.ts` were not part of the change.

Result: zero Contradicted and zero Unverifiable claims.

## Required fixes (first check; all applied)

1. **Contradicted, row 25.** Field: `sections[2].paragraphs[1]` ("Who writes the infrastructure for each customer?"). The text says "the optional database, cache and S3 storage". The S3 bucket is always created (repo `docs/product/mvp-scope.md`: "One S3 bucket, always created"). Suggested text:
   "With Deployz: a rule-based compiler, which uses no AI, creates a CloudFormation template from what the app needs. It creates only resources from one supported architecture: a new, dedicated VPC, Amazon ECS on Fargate behind an Application Load Balancer, an S3 bucket, and the optional database and cache. The connector creates the stack in the customer account."
2. **Unverifiable, row 44.** Field: `sections[4].paragraphs[1]`. The sentence "That is also true for a homemade rollback." is a generalization. A homemade tool can run down migrations. Suggested text:
   "A rollback does not reverse database migrations. An ECS rollback also does not reverse them, unless your own tooling runs down migrations."
3. **Unverifiable, row 57.** Field: `sections[6].chooseDeployz`. "always matches what the stack creates" has no direct source. Suggested text:
   "you want an approval page that Deployz builds from the same deployment spec as the stack."

## Non-blocking notes

- Row 14: connectors published before repo PR #531 call in every five minutes, not every minute.
- Row 41: the vendor API switch `PUBLIC_API_ENABLED` is off by default in the repo. The site pages already state API support, so this page agrees with the site.
- Rows 25 and 82: the repo also provisions SQS Standard queues and EventBridge Scheduler schedules (PREVIEW maturity), and background workers. No site page mentions SQS or schedules. If they become public features, update the lists on this page.
- Row 39: the ECS circuit breaker works only with the rolling update deployment controller.
