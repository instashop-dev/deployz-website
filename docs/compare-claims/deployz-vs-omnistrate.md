# Claims check: Deployz vs Omnistrate

- Date checked: 2 December 2026
- Checker: Claims-check agent (did not write the page)
- Files checked: `src/content/competitors/omnistrate.yaml`, `src/content/compare/deployz-vs-omnistrate.yaml`, and the price table output of `src/components/site/compare/PriceComparison.astro`
- Omnistrate sources: Omnistrate's own pages, fetched on 2 December 2026. Each fact in `omnistrate.yaml` is checked against its own `source` URL.
- Deployz sources: `src/pages/llm-info.astro`, `src/pages/security.astro`, `src/pages/how-it-works.astro`, `src/pages/pricing.astro`, `src/lib/site.ts`, `src/lib/compare-facts.ts`

## Claims

| # | Claim (short) | File/field | Source URL or file | Verdict | Note |
|---|---|---|---|---|---|
| 1 | Omnistrate is a distribution platform for ISVs with a private-label control plane; hosted SaaS, BYOC, on-premises, air-gapped | omnistrate.yaml `summary` | https://www.omnistrate.com/ | Supported | Homepage: "Omnistrate generates your private-label control plane". Lists hosted SaaS, BYOC, BYOC-K8s, on-prem, air-gapped. |
| 2 | Best for / not ideal for lists | omnistrate.yaml `bestFor`, `notIdealFor` | Facts below | Opinion-OK | Each item follows from supported facts. |
| 3 | Clouds: AWS, Google Cloud, Azure, Oracle Cloud, Nebius, on-premises, air-gapped | omnistrate.yaml `facts.clouds` | https://www.omnistrate.com/ | Supported | Homepage names AWS, Google Cloud, Azure, Oracle, Nebius, on-prem and air-gapped. |
| 4 | Runtime: Docker Compose, Helm, Kustomize, Operators, Terraform or OpenTofu | omnistrate.yaml `facts.runtime` | https://docs.omnistrate.com/build-guides/build-from-terraform/ | Supported | Page navigation lists Compose, Helm, Kubernetes Operators, Terraform, Kustomize. Body: "Omnistrate runs your Terraform stack with OpenTofu". |
| 5 | Kubernetes: in BYOC account mode Omnistrate sets up an EKS, GKE or AKS cluster in the customer account | omnistrate.yaml `facts.kubernetes` | https://docs.omnistrate.com/governance-guides/cloud-account-permissions/ | Supported | Re-check: source changed. Page says the bootstrap step "sets up" an "EKS / GKE / AKS Cluster". |
| 6 | In customer account: VPC or network, EKS/GKE/AKS cluster, NGINX network load balancer, service deployment agent, vendor's software | omnistrate.yaml `facts.inCustomerAccount` | https://docs.omnistrate.com/governance-guides/cloud-account-permissions/ | Supported | Page lists "AWS VPC / GCP Network / Azure Virtual Network", "EKS / GKE / AKS Cluster", "NGINX-backed NLB / GCP L4 LB", "Your Service Deployment Agent". The vendor's software is not in that list, but it is the purpose of BYOC. On GCP the load balancer is an L4 LB, not NGINX. Acceptable. |
| 7 | Access: cluster access uses a reverse tunnel with mTLS; no inbound firewall ports; JIT access with automatic or manual approval | omnistrate.yaml `facts.accessModel` | https://docs.omnistrate.com/operate-guides/deployment-cell-access/ | Supported | Re-check: text changed. Page: "secure mTLS (mutual TLS) channel using reverse tunneling", no need to "open inbound firewall ports in the target account", approval modes `AUTO` and `MANUAL`. |
| 8 | Approval: customer onboards from the customer portal; CloudFormation on AWS, Cloud Shell on Google Cloud and Azure | omnistrate.yaml `facts.approval` | https://docs.omnistrate.com/build-guides/byoc-deployment/ | Supported | Re-check: source and text changed. Page: customers onboard "directly from your Customer Portal", CloudFormation on AWS, "Cloud Shell for GCP/Azure". Note: /build-guides/byoc-overview/ says "Terraform module (GCP/Azure)", so Omnistrate pages do not agree. The fact matches its cited source. |
| 9 | Updates: immutable versions; batch fleet upgrades now or scheduled, with notifications; pause on failure | omnistrate.yaml `facts.updates` | https://docs.omnistrate.com/dev-ops-guides/upgrades/ | Supported | All parts are on the page. |
| 10 | Price model: platform fees only; Starter per active deployment; Growth vCPU-hours; Enterprise custom; cloud costs separate | omnistrate.yaml `facts.priceModel` | https://www.omnistrate.com/pricing | Supported | FAQ: "Omnistrate charges platform fees only." Growth also says "Per-deployment pricing also available". |
| 11 | Starter starts at $100 a month for each active deployment | omnistrate.yaml `facts.priceFrom` (unitPrice 100, unit deployment) | https://www.omnistrate.com/pricing | Supported | "Starts at $100 per active deployment / month". The optional standard support add-on has a "$999/month minimum commit". Not a guessed price. |
| 12 | First month free, no credit card | omnistrate.yaml `facts.freeStart` | https://www.omnistrate.com/pricing | Supported | "Start your 1 month free trial", "No credit card required". |
| 13 | Certifications: SOC 2 Type II, ISO 27001, HIPAA, GDPR, as Omnistrate states | omnistrate.yaml `facts.certifications` | https://www.omnistrate.com/ | Supported | Homepage FAQ: "SOC2 Type II, ISO 27001, HIPAA, and GDPR". Correctly framed as Omnistrate's statement. |
| 14 | Title: one container on AWS vs a multi-cloud ISV platform | compare `title`, `seoTitle` | llm-info.astro; omnistrate.com | Supported | |
| 15 | Description: Deployz deploys one container app into customer AWS accounts; Omnistrate is wider, many clouds, on-premises, air-gapped | compare `description` | llm-info.astro; omnistrate.com | Supported | |
| 16 | Short answer: Deployz on ECS on Fargate, no Kubernetes cluster to operate, flat public price | compare `shortAnswer` | llm-info.astro; pricing.astro; site.ts | Supported | $49 a month plus $19 for each billable environment. "Flat" is fair for a fixed per-environment price. |
| 17 | Short answer: choose Omnistrate for Helm, Operators, Terraform, several clouds, on-prem, air-gapped, or a vendor with "a SOC 2 Type II report and ISO 27001 certification today" | compare `shortAnswer` | omnistrate.com; omnistrate.com/llms.txt | Supported | Re-check: text changed. Omnistrate llms.txt: ISO 27001 certification and SOC 2 Type II attestation. |
| 18 | Deployz: ECS on Fargate in a new dedicated VPC; no cluster; load balancer, optional resources, connector | compare `sections[0].paragraphs[0]` | llm-info.astro | Supported | llm-info resources table and "no Kubernetes". |
| 19 | Omnistrate BYOC creates EKS/GKE/AKS cluster with NLB and agent; BYOC-K8s customer supplies cluster | compare `sections[0].paragraphs[1]` | docs.omnistrate.com cloud-account-permissions; byoc-overview | Supported | Supported by cloud-account-permissions and byoc-overview together. |
| 20 | A cluster adds its own cloud cost in each customer account | compare `sections[0].paragraphs[1]`, `faq[0]` | General AWS/GCP/Azure pricing | Opinion-OK | Managed Kubernetes control planes and their nodes cost money. Fair. Deployz resources also cost money; the page says cloud costs apply to both. |
| 21 | chooseDeployz / chooseOther for Kubernetes section | compare `sections[0]` | Above | Opinion-OK | |
| 22 | Deployz is AWS only; no Azure, Google Cloud, on-prem, air-gapped, existing VPCs | compare `sections[1].paragraphs[0]` | llm-info.astro | Supported | |
| 23 | Omnistrate supports AWS, Google Cloud, Azure, Oracle Cloud, Nebius, on-prem, air-gapped, hosted SaaS | compare `sections[1].paragraphs[1]` | https://www.omnistrate.com/ | Supported | |
| 24 | Deployz starts from GitHub, readiness report, versioned release from Dockerfile, rule-based compiler; vendor writes no Terraform, CloudFormation or Helm | compare `sections[2].paragraphs[0]` | llm-info.astro; how-it-works.astro | Supported | |
| 25 | Omnistrate starts from Compose, Helm, Kustomize, Operators, Terraform/OpenTofu; "This supports a much wider range of software than one container image" | compare `sections[2].paragraphs[1]` | build-from-terraform page | Opinion-OK | Re-check: text changed. Formats are supported. The range statement is a fair opinion. |
| 26 | Deployz does one job; vendor starts updates and can roll back in dashboard or API | compare `sections[3].paragraphs[0]` | llm-info.astro; compare-facts.ts | Supported | |
| 27 | Starter: private-label portal, fleet upgrades, observability, AWS Marketplace listing; Growth adds usage metering, billing and invoicing, backup, restore, failover | compare `sections[3].paragraphs[1]` | https://www.omnistrate.com/pricing | Supported | Re-check: text changed. Starter: "Private-label customer portal on your domain", "Fleet-wide intelligent upgrades", observability, "AWS Marketplace listing with fulfillment integration". Growth: "Usage metering including custom metrics, billing, invoicing" and "Day-2 lifecycle controls: scale, backup, restore, failover". |
| 28 | chooseDeployz / chooseOther for platform section | compare `sections[3]` | Above | Opinion-OK | |
| 29 | "Neither product needs inbound firewall ports in the customer account" | compare `sections[4].paragraphs[0]` | security.astro; deployment-cell-access page | Supported | Re-check: text changed. Deployz: "Deployz never connects in". Omnistrate: no need to "open inbound firewall ports in the target account". |
| 30 | Both let the customer onboard with a CloudFormation stack on AWS | compare `sections[4].paragraphs[0]` | how-it-works.astro; byoc-deployment page | Supported | Shared feature, correctly shown as shared. |
| 31 | Deployz: CloudFormation connector; install link shows resources, AWS cost estimate, each IAM action; no access keys | compare `sections[4].paragraphs[1]` | how-it-works.astro; llm-info.astro | Supported | |
| 32 | Omnistrate: onboards from customer portal; Cloud Shell on GCP and Azure; on AWS, toggle vendor access, debug access, infra changes; JIT access; optional PrivateLink | compare `sections[4].paragraphs[2]` | byoc-deployment; customer-controlled-byoc-governance; deployment-cell-access | Supported | Re-check: "on AWS" added. Toggles: governance page (AWS BYOC). PrivateLink: byoc-deployment page ("a connectivity capability for BYOC and BYO-VPC"). JIT: deployment-cell-access page. |
| 33 | chooseDeployz: customer sees each IAM action and an AWS cost estimate; chooseOther: PrivateLink or JIT | compare `sections[4]` | how-it-works.astro; Omnistrate docs | Opinion-OK | Not verified that Omnistrate does not show IAM actions or a cost estimate. The page does not claim that Omnistrate lacks them. Acceptable. |
| 34 | whenOtherBetter: GCP, Azure, Oracle, Nebius; on-prem/air-gapped; Helm/Operator/many images; portal, metering, billing, marketplace; hosted SaaS | compare `whenOtherBetter` | omnistrate.com; pricing | Supported | |
| 35 | whenOtherBetter: vendor "with a SOC 2 Type II report and ISO 27001 certification. Deployz has neither" | compare `whenOtherBetter[4]` | omnistrate.com llms.txt; llm-info.astro | Supported | Re-check: text changed. llm-info: "Deployz is not SOC 2 or ISO 27001 certified". |
| 36 | whenDeployzBetter: one Linux x86-64 image, AWS only; no cluster; GitHub and Dockerfile without Terraform or Helm | compare `whenDeployzBetter[0..2]` | llm-info.astro | Supported | |
| 37 | whenDeployzBetter: "a fixed public price: a base price plus a fixed price for each customer environment" | compare `whenDeployzBetter[3]` | pricing.astro; site.ts | Supported | Re-check: text changed. $49 a month plus $19 for each billable environment. Omnistrate Starter says "starts at", so "fixed" is a fair difference. |
| 38 | whenDeployzBetter: customer sees each IAM action and AWS cost estimate before approval | compare `whenDeployzBetter[4]` | how-it-works.astro | Supported | Deployz fact only; no claim about Omnistrate. |
| 39 | Moving: one x86-64 image, HTTP service, health check, workers from same image | compare `moving[0]` | llm-info.astro | Supported | |
| 40 | Moving: PostgreSQL 16, MySQL 8.0, Redis-compatible cache, S3; no brokers, other DBs, GPU, ARM64, existing VPCs | compare `moving[1]` | llm-info.astro | Supported | |
| 41 | Moving: no import of Helm, Compose or Terraform; reads repo and Dockerfile | compare `moving[2]` | llm-info.astro; how-it-works.astro | Supported | |
| 42 | Moving: free readiness report | compare `moving[3]` | how-it-works.astro; pricing.astro | Supported | |
| 43 | FAQ: Starter from $100 per active deployment, 5 deployments from $500; Growth vCPU-hour; Enterprise not public; cloud costs separate | compare `faq[0]` | https://www.omnistrate.com/pricing | Supported | Growth also offers per-deployment pricing; not wrong to omit. |
| 44 | FAQ: Deployz AWS only; Omnistrate better fit for other clouds | compare `faq[1]` | llm-info.astro; omnistrate.com | Supported | |
| 45 | FAQ: no Helm with Deployz; Omnistrate supports Helm, Operators, Kustomize, Compose, Terraform | compare `faq[2]` | llm-info.astro; build-from-terraform | Supported | |
| 46 | FAQ: Deployz not SOC 2 / ISO 27001 certified; SOC 2 Type II planned; Omnistrate states SOC 2 Type II and ISO 27001 | compare `faq[3]` | llm-info.astro; omnistrate.com | Supported | |
| 47 | FAQ: Deployz free evaluation, no card, no time limit; Omnistrate first month free, no card; AWS charges apply to both | compare `faq[4]` | pricing.astro; omnistrate.com/pricing | Supported | |
| 48 | Price table: Omnistrate "5 × $100 = $500 a month" | PriceComparison.astro output | omnistrate.yaml; omnistrate.com/pricing | Contradicted - needs base change (PriceComparison.astro) | The arithmetic is correct. But Omnistrate says "Starts at $100", so $500 is a minimum. The cell shows it as an exact total. The page files cannot fix this. The shared component must print "From" when the price is a starting price. The FAQ already says "start from $500". |
| 49 | Price table: Deployz "$49 + 5 × $19 = $144 a month" | PriceComparison.astro; site.ts | src/lib/site.ts (`BASE_PRICE = 49`, `ENVIRONMENT_PRICE = 19`) | Supported | 49 + 95 = 144. Correct. |
| 50 | Banned phrases: "least privilege", "one-click", "zero access", "SOC 2 compliant" | both files | grep | Supported | None found. |

## Summary

- Total claims: 50
Counts after the re-check (first-pass counts are in the re-check section):

- Supported: 43
- Opinion-OK: 6
- Unverifiable: 0
- Contradicted: 1 (#48, needs base change in PriceComparison.astro)

No guessed price. No Omnistrate shared feature is shown as a Deployz advantage. No banned phrase.

## Required fixes (first pass)

Status after the re-check: fixes 1 to 5 and 7 to 10 are applied. Fix 6 is open and needs a base change.

1. **#5, `omnistrate.yaml` `facts.kubernetes`.** Change `source` to `https://docs.omnistrate.com/governance-guides/cloud-account-permissions/`. Change "In BYOC mode" to "In BYOC account mode". Reason: the cited byoc-overview page does not say that Omnistrate creates the cluster. The permissions page does.

2. **#7, `omnistrate.yaml` `facts.accessModel`.** Change the value to: "Cluster access uses a reverse tunnel with mTLS. No inbound firewall ports. Just-in-time cluster access with automatic or manual approval". Remove "An agent in the customer account opens an outbound" and "Optional PrivateLink". Reason: the cited page does not say an agent opens an outbound tunnel, and it does not describe PrivateLink. If you keep PrivateLink, state it in a fact whose source is `https://docs.omnistrate.com/build-guides/byoc-deployment/`.

3. **#8, `omnistrate.yaml` `facts.approval`.** Change `source` to `https://docs.omnistrate.com/build-guides/byoc-deployment/`. Change the second sentence to: "On AWS, the customer can later turn vendor access, debug access and infrastructure changes on or off". Reason: the governance page does not describe onboarding. The byoc-deployment page does. Keep in mind that byoc-overview says "Terraform module (GCP/Azure)". If you want to avoid the conflict, write "a CloudFormation stack on AWS, and Cloud Shell or Terraform on Google Cloud and Azure".

4. **#27, compare `sections[3].paragraphs[1]`.** Change to: "Omnistrate is a wider platform. Its Starter plan includes a private-label customer portal, fleet upgrades in batches, observability and an AWS Marketplace listing. Its Growth plan adds usage metering, billing and invoicing, and day-2 operations such as backup, restore and failover. If you need these parts, Omnistrate puts them in one product." Reason: metering, billing and invoicing are not in Starter.

5. **#29, compare `sections[4].paragraphs[0]`.** Change "Both products use a connection that starts in the customer account and needs no inbound firewall ports." to "Neither product needs inbound firewall ports in the customer account." Reason: Omnistrate's cited page does not say its connection starts in the customer account.

6. **#48, price table.** Show the Omnistrate total as "From 5 × $100 = $500 a month", or add "from" when the fact value says "starts at". One way: add an optional `priceIsMinimum: true` field to the fact and print "From" in `PriceComparison.astro`. Reason: Omnistrate says "Starts at $100", so $500 is a minimum.

## Optional fixes

7. **#17 and #35, `shortAnswer` and `whenOtherBetter[4]`.** Change "SOC 2 and ISO 27001 reports" to "a SOC 2 Type II report and ISO 27001 certification". In `whenOtherBetter[4]`, change "Deployz does not hold them yet." to "Deployz does not hold them." Reason: ISO 27001 is a certificate. Deployz states a plan for SOC 2 only.

8. **#25, `sections[2].paragraphs[1]`.** Change "This takes more work than one Dockerfile" to "For a single-container app, this can take more setup than one Dockerfile". Reason: softer and fair, because Omnistrate also accepts Docker Compose.

9. **#32, `sections[4].paragraphs[2]`.** Change "Later, the customer can turn" to "On AWS, the customer can later turn". Reason: the governance controls are documented for AWS BYOC.

10. **#37, `whenDeployzBetter[3]`.** Change "a flat public price" to "a fixed public price for each environment, not a \"starts at\" price". Reason: Omnistrate also has a public Starter price. The difference is that the Deployz price is fixed.

## Re-check 2 December 2026

The writer changed both YAML files. I read both files again. I checked each changed claim against its source. I used the Omnistrate pages that I fetched on 2 December 2026.

First-pass counts: Supported 37, Opinion-OK 7, Unverifiable 4 (#5, #7, #8, #29), Contradicted 2 (#27, #48).

Changed claims and new verdicts:

| # | Change | New verdict |
|---|---|---|
| 5 | Source is now cloud-account-permissions. Text is now "In BYOC account mode, Omnistrate sets up an EKS, GKE or AKS cluster". | Supported |
| 7 | "An agent ... opens an outbound" and "Optional PrivateLink" are removed. | Supported |
| 8 | Source is now byoc-deployment. The access toggle sentence is removed. | Supported |
| 17 | "a SOC 2 Type II report and ISO 27001 certification". | Supported |
| 25 | "This supports a much wider range of software than one container image." | Opinion-OK |
| 27 | Features are now split correctly between Starter and Growth. | Supported |
| 29 | "Neither product needs inbound firewall ports in the customer account." | Supported |
| 32 | "on AWS" is added to the toggle sentence. | Supported |
| 35 | "Deployz has neither." | Supported |
| 37 | "a fixed public price". | Supported |
| 48 | No change. The page files cannot change it. | Contradicted - needs base change (PriceComparison.astro) |

New problems found: none. The banned phrases are still absent. The writer added no new price and no new comparative claim.

Notes (no action needed):

- `sections[0].paragraphs[1]` still says "In the Omnistrate BYOC mode". Omnistrate names this mode "BYOC-Account". The claim is correct. To match the fact table, you can write "BYOC account mode".
- Omnistrate's own docs do not agree on the onboarding method for Google Cloud and Azure. The byoc-deployment page says Cloud Shell. The byoc-overview page says a Terraform module. The page follows byoc-deployment and cites it.

Open item:

- #48: Change `src/components/site/compare/PriceComparison.astro` so that it prints "From" before the total when the competitor price is a starting price. For example, add a `priceIsMinimum: true` field to the fact, or detect "starts at" in the fact value. This is a base change for the orchestrator.
