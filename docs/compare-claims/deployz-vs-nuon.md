# Claims report: Deployz vs Nuon

- **Page:** `/compare/deployz-vs-nuon/` (draft)
- **Files checked:** `src/content/competitors/nuon.yaml`, `src/content/compare/deployz-vs-nuon.yaml`, `src/lib/compare-facts.ts` (with `src/lib/site.ts`), `src/components/site/compare/PriceComparison.astro` (output for Nuon)
- **Date checked:** 2026-12-02
- **Reviewer:** Claims reviewer (separate agent)
- **Rules:** `docs/COMPETITOR_PAGES_PLAN.md` section 7; `docs/DEPLOYZ_BLOG_MASTER_GUIDELINES.md` (claims report)

Sources used for Nuon: nuon.co/pricing, nuon.co/pricing.md, docs.nuon.co (`.md` pages and `llms.txt`), trust.nuon.co, github.com/nuonco (via `gh` and a read-only clone of `nuonco/example-app-configs` in a scratch folder). Sources used for Deployz: `src/pages/llm-info.astro`, `security.astro`, `how-it-works.astro`, `pricing.astro`, `src/lib/site.ts`, deployz.dev/docs/prepare/requirements, and `thalia-apps/deployz` branch `main` via `gh api` (`docs/architecture.md`, `docs/vendor-api.md`, `docs/infrastructure-profiles.md`, `docs/environment-variables.md`, `packages/infrastructure-compiler/src/compile.ts`, repository tree).

Example-app count (nuonco/example-app-configs, `sandbox.toml` of each app, 2026-12-02): 35 of 50 apps use an EKS, AKS or GKE sandbox; 15 use a minimal sandbox (aws-min, azure-min, gcp-min). `ecs-simple` and `ecs-breakglass` use `nuonco/aws-min-sandbox` with `terraform_module` components; `aws-lambda` uses `nuonco/aws-min-sandbox`.

## Claims

| # | Claim (short) | Location (file/field) | Source (URL or repo path) | Verdict | Note |
| --- | --- | --- | --- | --- | --- |
| 1 | Nuon installs into AWS, Azure, Google Cloud; app as Terraform, Pulumi, Helm, K8s manifest or container image components | nuon.yaml `summary` | https://docs.nuon.co/guides/deployment-options.md, https://docs.nuon.co/concepts/components.md | Supported | |
| 2 | Best for: multi-cloud customers; teams with Terraform/Helm/manifests; teams that want a self-hostable open-source control plane | nuon.yaml `bestFor` | deployment-options.md, components.md, https://docs.nuon.co/guides/self-hosted.md | Supported | |
| 3 | Not ideal for teams that do not want to write/maintain infrastructure code for each app | nuon.yaml `notIdealFor` | components.md; example-app-configs | Supported | Fair inference: every Nuon app is a set of component and sandbox configs. |
| 4 | Clouds: AWS, Azure and Google Cloud | nuon.yaml `facts.clouds` | https://docs.nuon.co/guides/deployment-options.md | Supported | |
| 5 | Five component types | nuon.yaml `facts.runtime` | https://docs.nuon.co/concepts/components.md | Supported | Page lists exactly these five. |
| 6 | "The managed sandboxes create EKS, AKS or GKE. The minimal AWS sandbox creates no Kubernetes cluster" | nuon.yaml `facts.kubernetes` | https://docs.nuon.co/concepts/sandboxes.md | Partly supported | The managed sandbox list also has Azure Min and GCP Min (and AWS Min). "The managed sandboxes create EKS, AKS or GKE" reads as all of them. AWS Min creating no cluster is stated. |
| 7 | Install stack creates network (new or existing VPC), runner on a VM and its IAM roles; then sandbox and components | nuon.yaml `facts.inCustomerAccount` | https://docs.nuon.co/concepts/stacks.md; https://docs.nuon.co/concepts/runners.md | Partly supported | True, but the cited source (stacks.md) does not say "VM" and does not name IAM roles; runners.md says the runner is hosted in a VM that the Stack creates. Source does not state the full fact. |
| 8 | Outbound-only runner that polls; provision/maintenance/deprovision roles; break-glass off by default | nuon.yaml `facts.accessModel` | https://docs.nuon.co/security.md | Supported | |
| 9 | Stack formats: CloudFormation or Terraform on AWS, Bicep on Azure, Terraform on Google Cloud; customer applies with own credentials | nuon.yaml `facts.approval` | https://docs.nuon.co/concepts/stacks.md | Partly supported | stacks.md lists Terraform **and** Bicep for Azure. Omitting Terraform on Azure understates Nuon. |
| 10 | Push to app branch rolls out to install groups, each with plan and approval | nuon.yaml `facts.updates` | https://docs.nuon.co/concepts/app-branches.md | Supported | Approval is the default; a group can be set to approve-all. |
| 11 | Platform fee plus license per production install, volume discounts | nuon.yaml `facts.priceModel` | https://nuon.co/pricing.md | Supported | |
| 12 | Price not public; Enterprise: contact sales | nuon.yaml `facts.priceFrom` | https://nuon.co/pricing | Supported | No dollar amounts on the page. |
| 13 | Free trial on Nuon Cloud without credit card; open-source version (AGPL-3.0) free to self-host | nuon.yaml `facts.freeStart` | https://nuon.co/pricing | Partly supported | Facts are true, but the cited HTML page does not mention AGPL or self-hosting. nuon.co/pricing.md states AGPL-3.0 and no credit card; self-hosted.md states self-hosting at no cost. Source does not state the full fact. |
| 14 | Nuon says its SOC 2 Type I and Type II audit is underway | nuon.yaml `facts.certifications` | https://nuon.co/pricing.md | Supported | trust.nuon.co is consistent (SOC 2 Type II program in progress). Present-tense statement by Nuon, not a forecast. |
| 15 | Title/seoTitle: one container on AWS vs multi-cloud BYOC platform | compare `title`, `seoTitle` | llm-info.astro; deployment-options.md | Supported | |
| 16 | Deployz deploys one container app into customer AWS; Nuon installs Terraform, Helm or Pulumi apps on AWS, Azure, GCP | compare `description` | llm-info.astro; components.md; deployment-options.md | Supported | |
| 17 | Choose Deployz if you want "a public, flat price" | compare `shortAnswer` | pricing.astro | Partly supported | Price is public, but it is a base price plus a price for each environment, so the total changes with environment count. "Flat" is misleading on its own. |
| 18 | Choose Nuon for Azure/GCP, Terraform/Helm/many components, or self-hosted open-source control plane | compare `shortAnswer` | deployment-options.md; components.md; self-hosted.md | Supported | |
| 19 | Both use an outbound-only agent in the customer account | compare `shortAnswer` | security.astro; https://docs.nuon.co/security.md | Supported | Shared feature shown as equal. |
| 20 | Deployz runs on ECS on Fargate; vendor and customer do not operate a cluster | compare `sections[0].paragraphs[0]` | llm-info.astro; repo `docs/architecture.md` | Supported | The stack creates an ECS cluster, but on Fargate nobody operates nodes. |
| 21 | Customer account gets a dedicated VPC, ECS, a load balancer "and only the optional resources that the app needs" | compare `sections[0].paragraphs[0]` | repo `packages/infrastructure-compiler/src/compile.ts` ("S3 object storage — always present"); deployz.dev/docs/prepare/requirements ("created for every deployment") | Partly supported | Every deployment also gets an S3 bucket (and Secrets Manager). "Only" implies nothing else is created. |
| 22 | Nuon's managed sandboxes create an EKS, AKS or GKE cluster; Nuon also has a minimal AWS sandbox with no cluster | compare `sections[0].paragraphs[1]` | https://docs.nuon.co/concepts/sandboxes.md | Partly supported | Same as #6: Azure Min and GCP Min are also managed sandboxes. |
| 23 | Most of Nuon's example apps use a cluster | compare `sections[0].paragraphs[1]` | github.com/nuonco/example-app-configs (`*/sandbox.toml`) | Supported | 35 of 50 apps. |
| 24 | With the minimal sandbox, the vendor defines the runtime in Terraform components | compare `sections[0].paragraphs[1]` | example-app-configs `ecs-simple/components/*.toml` (`terraform_module`) | Supported | |
| 25 | Nuon example apps include an ECS app and a Lambda app that use the minimal AWS sandbox | compare `sections[0].paragraphs[1]` | example-app-configs `ecs-simple/sandbox.toml`, `aws-lambda/sandbox.toml`; sandboxes.md (Lambda example) | Supported | |
| 26 | Deployz reads GitHub repo, reports blockers, builds a versioned release | compare `sections[1].paragraphs[0]` | llm-info.astro (steps) | Supported | |
| 27 | Rule-based compiler creates only supported AWS resources; no Terraform/CloudFormation/Helm to write | compare `sections[1].paragraphs[0]` | llm-info.astro; repo `docs/architecture.md` | Supported | |
| 28 | Limits: one Linux x86-64 image, PostgreSQL or MySQL only, no message brokers, no existing customer VPCs | compare `sections[1].paragraphs[0]` | llm-info.astro (`supported`, `notSupported`) | Supported | |
| 29 | Nuon components; almost any stack describable in these tools can be installed | compare `sections[1].paragraphs[1]` | components.md ("Any Terraform module", "Any Helm chart" etc.) | Supported | "More setup work" is a fair judgement. |
| 30 | Nuon can use an existing customer VPC | compare `sections[1].paragraphs[1]`; `whenOtherBetter[3]` | https://docs.nuon.co/guides/byoc-architecture-patterns.md; stacks.md | Supported | On AWS via the CloudFormation template; Terraform stacks need a fork of install-stacks. |
| 31 | Same basic model: customer runs a stack with own credentials; agent calls out; no inbound connections or customer access keys | compare `sections[2].paragraphs[0]` | security.astro; llm-info.astro; docs.nuon.co/security.md; https://docs.nuon.co/architecture/runner-auth.md ("No stored credentials") | Supported | Shared feature shown as equal. |
| 32 | Deployz connector: CloudFormation stack, Lambda + role with permissions boundary; install link shows resources, cost estimate, each IAM action | compare `sections[2].paragraphs[1]` | llm-info.astro (lines 51, 120); how-it-works.astro; repo `docs/architecture.md` | Supported | |
| 33 | Nuon stack: CloudFormation or Terraform on AWS, Bicep on Azure, Terraform on GCP | compare `sections[2].paragraphs[2]` | https://docs.nuon.co/concepts/stacks.md | Partly supported | Same as #9: Azure supports Terraform and Bicep. |
| 34 | Nuon runner uses separate provision, maintenance and deprovision roles | compare `sections[2].paragraphs[2]` | docs.nuon.co/security.md | Supported | |
| 35 | Break-glass off until the customer turns it on; customer can turn off the runner | compare `sections[2].paragraphs[2]`; `chooseOther` | docs.nuon.co/security.md | Supported | |
| 36 | Choose Deployz if your customer wants to see each IAM action and an AWS cost estimate before they approve | compare `sections[2].chooseDeployz` | how-it-works.astro; docs.nuon.co/llms.txt (no cost-estimate page) | Partly supported | Deployz side is true. As a reason to choose Deployz over Nuon it implies Nuon customers cannot see IAM actions; a Nuon customer can review the IAM in the stack template before applying it. The cost estimate has no Nuon equivalent in Nuon's docs. |
| 37 | Deployz: vendor starts updates, rolls back in dashboard or API; failed health check keeps previous version; rollback does not reverse migrations | compare `sections[3].paragraphs[0]` | llm-info.astro; security.astro; how-it-works.astro; repo `docs/vendor-api.md` (`POST /api/v1/deployments/:id/rollback`), `docs/architecture.md` | Supported | |
| 38 | Nuon: push to app branch rolls out to ordered install groups; each group can stop for plan approval | compare `sections[3].paragraphs[1]` | docs.nuon.co/concepts/app-branches.md | Supported | |
| 39 | Nuon vendor can roll back an install to an earlier app config version | compare `sections[3].paragraphs[1]` | https://docs.nuon.co/guides/rollback-install-config.md | Supported | |
| 40 | Nuon has scheduled drift detection and release windows; pricing page lists them in Enterprise | compare `sections[3].paragraphs[1]` | https://docs.nuon.co/updates/021-drift-detection.md (cron schedule); nuon.co/pricing (Enterprise column) | Supported | Release windows are documented only on the pricing page; the text attributes them to that page. |
| 41 | Nuon is open source under AGPL-3.0 | compare `sections[4].paragraphs[0]`; `faq[0]` | github.com/nuonco/nuon (license AGPL-3.0); nuon.co/pricing.md | Supported | |
| 42 | Nuon Cloud, control plane in own AWS or GCP account, or self-host | compare `sections[4].paragraphs[0]` | docs.nuon.co/guides/deployment-options.md | Supported | |
| 43 | A paid Nuon license is for support | compare `sections[4].paragraphs[0]` | deployment-options.md; self-hosted.md ("required only if you need Nuon support") | Supported | |
| 44 | Deployz is a hosted service | compare `sections[4].paragraphs[1]`; `chooseDeployz` | repo `docs/architecture.md` (control plane on Deployz AWS, api.deployz.dev) | Supported | No self-hosted option in site or repo. |
| 45 | Standard AWS services, no proprietary runtime, app can keep running if you stop using Deployz; future deployments become your job | compare `sections[4].paragraphs[1]` | llm-info.astro (line 128) | Partly supported | Source adds a caveat that the page leaves out: the default deployz.dev URL and the Deployz image registry still depend on Deployz. |
| 46 | Nuon better: customers use Azure or Google Cloud | compare `whenOtherBetter[0]` | deployment-options.md; llm-info.astro | Supported | |
| 47 | Nuon better: many images/services, or ships as Helm or Terraform | compare `whenOtherBetter[1]` | components.md; llm-info.astro | Supported | |
| 48 | Nuon better: Kafka, RabbitMQ, GPUs, ARM64 or other databases | compare `whenOtherBetter[2]` | llm-info.astro (`notSupported`); components.md; example-app-configs `eks-arm` | Supported | |
| 49 | Nuon better: must install into existing customer VPC | compare `whenOtherBetter[3]` | byoc-architecture-patterns.md | Supported | |
| 50 | Nuon better: staged rollouts, drift detection, release windows | compare `whenOtherBetter[4]` | app-branches.md; 021-drift-detection.md; nuon.co/pricing | Supported | |
| 51 | Nuon better: open-source self-hostable control plane | compare `whenOtherBetter[5]` | self-hosted.md; GitHub license | Supported | |
| 52 | Deployz better: one Linux x86-64 container, customers on AWS | compare `whenDeployzBetter[0]` | llm-info.astro | Supported | |
| 53 | Deployz better: no Terraform, Helm or Kubernetes to maintain | compare `whenDeployzBetter[1]` | llm-info.astro | Supported | |
| 54 | Deployz better: public price you can calculate before talking to sales | compare `whenDeployzBetter[2]` | pricing.astro; nuon.co/pricing | Supported | |
| 55 | Deployz better: customer sees each IAM action and an AWS cost estimate before approval | compare `whenDeployzBetter[3]` | how-it-works.astro | Partly supported | Same as #36. |
| 56 | Deployz better: start free, without a card and without a time limit | compare `whenDeployzBetter[4]` | pricing.astro; nuon.co/pricing | Partly supported | Deployz side is true. But Nuon also has a free trial without a card, and its open-source version is free with no time limit. Whether the Nuon Cloud trial has a time limit is not public. As a Deployz advantage this is unfair / not verifiable. |
| 57 | Deployz needs Dockerfile (one Linux x86-64 image), HTTP service, a health check; "Optional resources are PostgreSQL 16 or MySQL 8.0, a Redis-compatible cache and S3 file storage" | compare `moving[0]` | deployz.dev/docs/prepare/requirements ("S3: Always created"); repo `packages/infrastructure-compiler/src/compile.ts` ("always present"); llm-info.astro | Contradicted | S3 is not optional: every deployment gets one S3 bucket. "A health check" is fair: a passing check is required, but without a health route Deployz checks `/`. |
| 58 | If Nuon app uses Helm/manifests, "you deploy the container image only"; "Settings move to the Deployz release configuration" | compare `moving[1]` | llm-info.astro (builds a release image from a commit); repo `docs/environment-variables.md` | Partly supported | Deployz builds the image from the Dockerfile in the repository; it does not take a prebuilt image. Settings are application environment variables (vendor or customer values) on the Configuration page, not a "release configuration". |
| 59 | No tool to import a Nuon app; customer launches connector; Deployz creates new infrastructure; data move is yours | compare `moving[2]` | repo tree `thalia-apps/deployz` (no import or Nuon code); llm-info.astro; architecture.md (new dedicated VPC) | Supported | |
| 60 | FAQ: Nuon open source AGPL, free trial no card, Enterprise price not public; Deployz free evaluation then $49 + $19 per billable environment | compare `faq[0]` | nuon.co/pricing(.md); pricing.astro; site.ts | Supported | |
| 61 | FAQ: Nuon's managed sandboxes create EKS/AKS/GKE but minimal AWS sandbox creates none; "Deployz always uses ECS on Fargate and never needs a cluster" | compare `faq[1]` | sandboxes.md; repo `docs/architecture.md` ("an ECS cluster") | Partly supported | Sandbox wording as #6. Deployz creates an ECS cluster in each stack, so "never needs a cluster" is literally wrong; it never needs a Kubernetes cluster. |
| 62 | FAQ: neither needs access keys; agent calls out; customer installs with own credentials | compare `faq[2]` | llm-info.astro; docs.nuon.co/architecture/runner-auth.md; stacks.md | Supported | |
| 63 | FAQ: Deployz not SOC 2/ISO 27001 certified, Type II planned; Nuon says audit underway on its pricing page | compare `faq[3]` | llm-info.astro; nuon.co/pricing.md | Supported | The SOC 2 text is on pricing.md, not the HTML pricing page; acceptable as "pricing page". |
| 64 | Deployz clouds: AWS only | compare-facts `clouds` | llm-info.astro | Supported | |
| 65 | Deployz runtime: one Linux x86-64 image on ECS on Fargate | compare-facts `runtime` | llm-info.astro | Supported | Optional workers run from the same image. |
| 66 | Deployz Kubernetes: no; vendor and customer do not operate a cluster | compare-facts `kubernetes` | llm-info.astro | Supported | |
| 67 | Deployz in customer account: dedicated VPC, ECS on Fargate, load balancer, optional resources, connector | compare-facts `inCustomerAccount` | llm-info.astro (`resources`); compile.ts | Partly supported | Leaves out the S3 bucket, which every deployment gets. |
| 68 | Deployz access: outbound-only over HTTPS; no access keys; no inbound connections | compare-facts `accessModel` (source `/security/`) | security.astro; llm-info.astro (line 120) | Partly supported | True, but the cited page `/security/` does not state "no access keys" or that the connector itself calls out over HTTPS; `/llm-info/` states all of it. |
| 69 | Deployz approval: CloudFormation stack in AWS console; install link shows resources, cost estimate, each IAM action | compare-facts `approval` | how-it-works.astro (lines 22-23) | Supported | |
| 70 | Deployz updates: vendor starts each update, rolls back in dashboard or API | compare-facts `updates` | llm-info.astro; repo `docs/vendor-api.md` | Supported | |
| 71 | Deployz price model: flat base price plus price per billable environment | compare-facts `priceModel` | pricing.astro | Supported | Fine here because the per-environment part is stated. |
| 72 | $49 a month plus $19 a month per billable customer environment | compare-facts `priceFrom`; site.ts | src/lib/site.ts (`BASE_PRICE = 49`, `ENVIRONMENT_PRICE = 19`); pricing.astro | Supported | |
| 73 | Free evaluation: readiness report, release builds, one test deployment; no card, no time limit | compare-facts `freeStart` | pricing.astro; llm-info.astro | Supported | |
| 74 | Not SOC 2 or ISO 27001 certified; SOC 2 Type II examination planned | compare-facts `certifications` | llm-info.astro | Supported | |
| 75 | Deployz best for small B2B SaaS teams with one container app on AWS | compare-facts `DEPLOYZ_BEST_FOR` | llm-info.astro | Supported | Positioning statement. |
| 76 | Price table, Nuon row: "Not public. Enterprise plan: contact sales" + source; total "Not public. Contact Nuon." | PriceComparison.astro (unit `contract`) | nuon.co/pricing | Supported | No estimate of the Nuon price; fair. Deployz total 49 + 5 × 19 = $144 is correct. |
| 77 | Price note: AWS charges separate; a tool that creates a Kubernetes cluster also adds that cluster's AWS cost | PriceComparison.astro | aws.amazon.com/eks/pricing | Supported | Conditional wording; does not say Nuon always creates a cluster. |
| 78 | Fairness: Nuon strengths shown, shared features equal, no future claims, no invented quotes, no long copied text, no implied endorsement | all files | rules section 7 | Supported | No quotes from Nuon; text is paraphrased. Fix #36/#55/#56 to keep comparisons fair. |

## Summary (pass 1)

| Verdict | Count |
| --- | --- |
| Supported | 61 |
| Partly supported | 16 |
| Contradicted | 1 |
| Unverifiable | 0 |
| **Total** | **78** |

Correction (pass 2): the first version of this table said 62 Supported and 15 Partly supported. The table rows above have 16 Partly supported claims (#6, #7, #9, #13, #17, #21, #22, #33, #36, #45, #55, #56, #58, #61, #67, #68), so the correct counts are 61 and 16.

The page must not publish until the contradicted claim and the partly supported claims are fixed (plan, section 7, rule 8).

## Required fixes (pass 1)

1. **#57 `moving[0]` (Contradicted).** Replace with: "Deployz needs a Dockerfile that builds one Linux x86-64 image, a web or API service that answers HTTP requests, and a passing health check. Optional resources are PostgreSQL 16 or MySQL 8.0 and a Redis-compatible cache. Each environment also gets an S3 bucket for file storage."
2. **#6 `facts.kubernetes`.** Replace with: "Not always. Some managed sandboxes create EKS, AKS or GKE. The minimal sandboxes, for example AWS Min, create no Kubernetes cluster"
3. **#22 `sections[0].paragraphs[1]`.** Replace the first two sentences after "Nuon does not always need Kubernetes." with: "Some of its managed sandboxes create an EKS, AKS or GKE cluster, and most of its example apps use one. Nuon also has minimal sandboxes, for example AWS Min, that create no cluster."
4. **#61 `faq[1].answer`.** Replace with: "Not always. Some of Nuon's managed sandboxes create EKS, AKS or GKE, but its minimal sandboxes, for example AWS Min, create no cluster. Then the vendor defines the runtime, for example ECS, in Terraform. Deployz always uses ECS on Fargate and never needs a Kubernetes cluster."
5. **#7 `facts.inCustomerAccount`.** Change `source` to `https://docs.nuon.co/concepts/runners.md` and keep the value, or keep stacks.md and change the value to: "An install stack that creates the network (new or existing VPC), the runner and the permissions it needs. Then the sandbox (often a Kubernetes cluster) and the app components"
6. **#9 `facts.approval`.** Replace with: "The customer applies the install stack with their own credentials: CloudFormation or Terraform on AWS, Bicep or Terraform on Azure, Terraform on Google Cloud"
7. **#33 `sections[2].paragraphs[2]`.** Replace the first sentence with: "With Nuon, the stack is CloudFormation or Terraform on AWS, Bicep or Terraform on Azure, and Terraform on Google Cloud."
8. **#13 `facts.freeStart`.** Change `source` to `https://nuon.co/pricing.md` and the value to: "Free trial on Nuon Cloud without a credit card. Nuon is open source under AGPL-3.0"
9. **#17 `shortAnswer`.** Replace "you want a public, flat price without infrastructure code to write" with "you want a public price and no infrastructure code to write".
10. **#21 `sections[0].paragraphs[0]`.** Replace the last sentence with: "The customer account gets a dedicated VPC, ECS, a load balancer, an S3 bucket and only the optional resources that the app needs."
11. **#67 `DEPLOYZ_FACTS.inCustomerAccount`.** Replace with: "A dedicated VPC, ECS on Fargate, a load balancer, an S3 bucket, the optional resources the app needs, and the Deployz connector"
12. **#68 `DEPLOYZ_FACTS.accessModel`.** Change `source` from `/security/` to `/llm-info/` (keep the value), or add "No access keys" and "over HTTPS" text for the connector on `/security/`.
13. **#36 `sections[2].chooseDeployz` and #55 `whenDeployzBetter[3]`.** Replace with: "your customer wants an AWS cost estimate and a plain list of each IAM action on the install page before they approve." (whenDeployzBetter: "Your customer wants an AWS cost estimate and a plain list of each IAM action on the install page before they approve.")
14. **#56 `whenDeployzBetter[4]`.** Remove the item. Nuon also has a free trial without a card and a free open-source version, and the Nuon Cloud trial length is not public. If an item is needed, use: "You want a free evaluation that deploys a real test environment to your own AWS account, without a control plane to run."
15. **#45 `sections[4].paragraphs[1]`.** Replace the last two sentences with: "The app in the customer account uses standard AWS services and no proprietary runtime, so it can keep running if you stop using Deployz. Future deployments then become your job, and the default deployz.dev URL and the Deployz image registry still depend on Deployz."
16. **#58 `moving[1]`.** Replace with: "If your Nuon app uses a Helm chart or Kubernetes manifests, Deployz builds the container image from your Dockerfile and does not use the chart. Settings move to environment variables in the Deployz application configuration, with values set by you or by the customer."

## Pass 2 (2026-12-02)

Files read again: `src/content/competitors/nuon.yaml` and `src/content/compare/deployz-vs-nuon.yaml` (changed). `src/lib/compare-facts.ts` was not changed. I read both yaml files completely. Only the claims below changed; all other claims keep their pass 1 verdict.

Extra sources for pass 2: github.com/nuonco/azure-min-sandbox and github.com/nuonco/gcp-min-sandbox (README and Terraform: no `azurerm_kubernetes_cluster` or `google_container_cluster`; the GCP README says "without a Kubernetes cluster"); https://docs.nuon.co/get-started/quickstart.md ("create an install to deploy the app into your AWS account", with Nuon Cloud and a free trial).

### Page files (nuon.yaml, deployz-vs-nuon.yaml)

| # | New wording (short) | Location | Source | Pass 2 verdict | Note |
| --- | --- | --- | --- | --- | --- |
| 57 | Passing health check; optional PostgreSQL 16 / MySQL 8.0 and Redis-compatible cache; each environment also gets an S3 bucket | compare `moving[0]` | deployz.dev/docs/prepare/requirements ("S3: Always created"; a health check response is required, `/` if no health route); compile.ts | Supported | |
| 6 | "Some managed sandboxes create EKS, AKS or GKE. The minimal sandboxes, for example AWS Min, create no Kubernetes cluster" | nuon.yaml `facts.kubernetes` | docs.nuon.co/concepts/sandboxes.md (AWS Min); nuonco/azure-min-sandbox, nuonco/gcp-min-sandbox | Supported | sandboxes.md states this only for AWS Min; the Azure and GCP repos confirm the plural. |
| 22 | "Some of its managed sandboxes create an EKS, AKS or GKE cluster ... minimal sandboxes, for example AWS Min, that create no cluster" | compare `sections[0].paragraphs[1]` | as #6; example-app-configs | Supported | Style only (not a claim issue): the next sentence says "With that sandbox" after the plural "minimal sandboxes". Suggested: "With the AWS Min sandbox, the vendor defines the runtime in Terraform components." |
| 61 | "Some of Nuon's managed sandboxes ... minimal sandboxes ... create no cluster ... never needs a Kubernetes cluster" | compare `faq[1]` | as #6; architecture.md | Supported | |
| 7 | "creates the network (new or existing VPC), the runner and the permissions it needs" | nuon.yaml `facts.inCustomerAccount` | https://docs.nuon.co/concepts/stacks.md | Supported | The cited page now states the full value. |
| 9 | "Bicep or Terraform on Azure" | nuon.yaml `facts.approval` | stacks.md | Supported | |
| 33 | "Bicep or Terraform on Azure" | compare `sections[2].paragraphs[2]` | stacks.md | Supported | |
| 13 | "Free trial on Nuon Cloud without a credit card. Nuon is open source under AGPL-3.0" (source pricing.md) | nuon.yaml `facts.freeStart` | https://nuon.co/pricing.md | Supported | |
| 17 | "a public price and no infrastructure code to write" | compare `shortAnswer` | pricing.astro | Supported | |
| 21 | "a dedicated VPC, ECS, a load balancer, an S3 bucket and only the optional resources that the app needs" | compare `sections[0].paragraphs[0]` | compile.ts; requirements page | Supported | Secrets Manager also exists, but it is part of the app setup, not an extra service the reader must plan for. Acceptable. |
| 45 | Adds: "the default deployz.dev URL and the Deployz image registry still depend on Deployz" | compare `sections[4].paragraphs[1]` | llm-info.astro (line 128) | Supported | |
| 58 | "Deployz builds the container image from your Dockerfile and does not use the chart. Settings move to environment variables in the Deployz application configuration, with values set by you or by the customer" | compare `moving[1]` | llm-info.astro; repo `docs/environment-variables.md` (Configuration → Environment variables; rows "Set by vendor", "Set by customer"; customer values on the install page) | Supported | |
| 36 | "your customer wants an AWS cost estimate and a plain list of each IAM action on the install page before they approve" | compare `sections[2].chooseDeployz` | how-it-works.astro; llm-info.astro | Supported | Describes the Deployz install page; no claim that Nuon lacks IAM visibility. Nuon's docs show no cost estimate. |
| 55 | Same wording as #36 | compare `whenDeployzBetter[3]` | as #36 | Supported | |
| 56 | "You want a free evaluation that deploys a real test environment to your own AWS account, without a control plane to run" | compare `whenDeployzBetter[4]` | pricing.astro; docs.nuon.co/get-started/quickstart.md; nuon.co/pricing | Partly supported | The Deployz part is true. But as a reason to choose Deployz it is not fair: the Nuon Cloud free trial (no credit card) also installs an example app into your own AWS account, and Nuon Cloud runs the control plane for you. Nothing in this item is different from Nuon. |

### Base file (src/lib/compare-facts.ts), outside this page's change set

| # | Claim | Location | Status | Suggested fix |
| --- | --- | --- | --- | --- |
| 67 | Deployz in customer account (leaves out the S3 bucket) | `DEPLOYZ_FACTS.inCustomerAccount` | Open: base change needed | Value: "A dedicated VPC, ECS on Fargate, a load balancer, an S3 bucket, the optional resources the app needs, and the Deployz connector" |
| 68 | Deployz access model (cited `/security/` does not state "no access keys" or HTTPS from the connector) | `DEPLOYZ_FACTS.accessModel` | Open: base change needed | Change `source` from `/security/` to `/llm-info/` (llm-info.astro line 120 states all three parts). The value can stay. |

These rows show on every compare page, so the change belongs to the shared base. The page still shows them in its at-a-glance table, so the claims stay open for this page until the base change is made.

### Summary (pass 2)

| Verdict | Count |
| --- | --- |
| Supported | 75 |
| Partly supported (page files) | 1 (#56) |
| Contradicted | 0 |
| Unverifiable | 0 |
| Open: base change needed (compare-facts.ts) | 2 (#67, #68) |
| **Total** | **78** |

### Required fixes (pass 2)

1. **#56 `whenDeployzBetter[4]`.** Remove the item. If a fifth item is needed, it must name something that Nuon does not also offer, for example: "You want a readiness report on your repository that lists blockers before you build or deploy anything." (Source: llm-info.astro, step 1. I did not find an equivalent repository readiness check in Nuon's docs index.)
2. **#67 and #68.** Make the base change in `src/lib/compare-facts.ts` as shown above.
3. **Process.** Both yaml files now have `draft: false`. Plan section 7, rule 8 allows publication only with zero contradicted or unverifiable claims. Also, the facts that show on the page must be correct. Keep `draft: true` until #56 is fixed and the base change for #67 and #68 has landed.

## Pass 3 (2026-12-02)

Changed in `src/content/compare/deployz-vs-nuon.yaml`: `whenDeployzBetter[4]` (#56) and one style change in `sections[0].paragraphs[1]` ("With the AWS Min sandbox"). I checked both lines in the file.

| # | Wording | Location | Source | Pass 3 verdict | Note |
| --- | --- | --- | --- | --- | --- |
| 56 | "You want a readiness report on your repository that lists blockers before you build or deploy anything." | compare `whenDeployzBetter[4]` | llm-info.astro (lines 32, 43, 47: read-only repository analysis reports passed checks, values to enter and blockers; the vendor fixes blockers, then builds a release); pricing.astro (lines 17, 24, 25, 213: "GitHub readiness analysis", "Fix instructions for deployment blockers", "free readiness report"); docs.nuon.co/llms.txt; https://docs.nuon.co/guides/agents/ai-and-apps.md | Supported | The Deployz feature exists. Nuon's docs index has no page on repository analysis, readiness checks or blockers. The nearest Nuon feature is an AI agent that reads your Helm charts, Terraform and docs to scaffold the app config. That page does not say the agent reports needs or blockers before a build or deploy. So the item names a real difference and does not misdescribe Nuon. |
| 22 | "With the AWS Min sandbox, the vendor defines the runtime in Terraform components." | compare `sections[0].paragraphs[1]` | example-app-configs `ecs-simple` (aws-min-sandbox, `terraform_module` components) | Supported | Style issue from pass 2 is fixed. |

### Base file (src/lib/compare-facts.ts)

| # | Claim | Location | Status | Suggested fix |
| --- | --- | --- | --- | --- |
| 67 | Deployz in customer account (leaves out the S3 bucket) | `DEPLOYZ_FACTS.inCustomerAccount` | Open: base change needed, blocks deploy | Value: "A dedicated VPC, ECS on Fargate, a load balancer, an S3 bucket, the optional resources the app needs, and the Deployz connector" |
| 68 | Deployz access model (cited `/security/` does not state all parts) | `DEPLOYZ_FACTS.accessModel` | Open: base change needed, blocks deploy | Change `source` from `/security/` to `/llm-info/`; keep the value. |

Draft status: both yaml files have `draft: false`. The coordinator says the orchestrator session set this and will publish only after the base change for #67 and #68 lands. Do not deploy before that change.

### Summary (pass 3, final)

| Verdict | Count |
| --- | --- |
| Supported | 76 |
| Partly supported | 0 |
| Contradicted | 0 |
| Unverifiable | 0 |
| Open: base change needed, blocks deploy (compare-facts.ts) | 2 (#67, #68) |
| **Total** | **78** |

The two page files (`nuon.yaml`, `deployz-vs-nuon.yaml`) have no remaining non-Supported claims. The page can publish when #67 and #68 are fixed in `src/lib/compare-facts.ts`.
