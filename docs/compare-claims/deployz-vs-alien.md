# Claims report: Deployz vs Alien (alien.dev)

- Page: `/compare/deployz-vs-alien/` (`src/content/compare/deployz-vs-alien.yaml`, `src/content/competitors/alien.yaml`)
- Date: 2026-12-02
- Reviewer: Claims reviewer agent (independent)
- Method: I fetched each Alien source URL on 2026-12-02 (Markdown form, `<url>.md`, and the HTML of `/pricing`). I also used `/llms.txt` and Alien's docs search. Deployz claims: `src/pages/llm-info.astro`, `src/pages/security.astro`, `src/pages/how-it-works.astro`, `src/lib/site.ts`, `src/lib/compare-facts.ts`, and `thalia-apps/deployz` (main) through `gh api`.
- Rule: an Alien fact in `alien.yaml` must be supported by its own `source` URL. Page copy can use any Alien page.

## Claims

| # | Claim (short paraphrase, file + field) | Source URL or repo path | Verdict | Note |
|---|---|---|---|---|
| 1 | Alien supports AWS, Google Cloud, Azure, Kubernetes (incl. EKS, GKE, AKS) and **Linux** machines, also on premises (alien.yaml `facts.clouds`) | https://alien.dev/docs/infrastructure/platforms/deployment-models | Partly supported | The source says "bare metal and on-prem machines". It does not say "Linux". "Linux" is on /docs/infrastructure/platforms/machines, not on this source. |
| 2 | A stack defined **in TypeScript**, with Containers from an image and Workers **(functions)**; guides from Helm, Compose, ECS, Terraform (alien.yaml `facts.runtime`) | https://alien.dev/docs/guide/existing-app | Partly supported | The source shows `alien.ts`, Containers from images, a Worker link and the four guides. It does not say "functions". /docs/guide/stacks says a stack can also be in `alien.toml` (no TypeScript), so "defined in TypeScript" is incomplete. |
| 3 | Kubernetes not needed; on AWS Alien uses Lambda and EC2; Kubernetes is an option (alien.yaml `facts.kubernetes`) | https://alien.dev/docs/infrastructure/platforms/aws | Supported | AWS page: Lambda functions, EC2 machines; "deploy into an EKS cluster instead" for pull. |
| 4 | In the customer account: management role, workload roles, network, stack resources (Lambda, EC2, load balancers, buckets, databases) (alien.yaml `facts.inCustomerAccount`) | https://alien.dev/docs/infrastructure/platforms/aws | Supported | "What the initial setup creates" table and the intro. |
| 5 | Cloud accounts: scoped cross-account role, no inbound network access; Kubernetes and machines: outbound-only agent (alien.yaml `facts.accessModel`) | https://alien.dev/docs/infrastructure/platforms/deployment-models | Supported | "Who connects" table. |
| 6 | Customer's admin **opens a setup link** and runs one-time setup with CloudFormation, Terraform or CLI, own credentials (alien.yaml `facts.approval`) | https://alien.dev/docs/infrastructure/platforms/aws | Partly supported | Setup methods and own credentials: supported. The source says the admin reaches setup by "a link you send, a Deploy button in your product, or your own setup screen". A setup link is one of three options. |
| 7 | Release channels, promotion and pins; roll back by promoting an earlier release (alien.yaml `facts.updates`) | https://alien.dev/docs/production/rollouts | Supported | "Channels, promote, and pin" and "Roll back". |
| 8 | Pay as you go, for each deployment, volume discounts, no platform fee, annual plans through sales (alien.yaml `facts.priceModel`) | https://alien.dev/pricing | Supported | The page says "Annual credits" and "Talk to sales". Optional: the page also lists extra charges (custom domains $99 a domain a month, private manager $300 a month, logs $2.50 a GB ingested). The fact does not say this. See optional fix O1. |
| 9 | $450 a month for each deployment (1 to 5), lower at volume, preview rates (alien.yaml `facts.priceFrom`, `unitPrice: 450`, `unit: deployment`) | https://alien.dev/pricing | Supported | Tiers: 1–5 $450, 6–15 $300, 16–25 $200, 26–29 $125. "Preview rates. Discounts apply progressively." Unit "deployment" maps to the example, so a total is allowed (plan 5.4 rule 3). |
| 10 | Local development with no cloud account; **the pricing page shows no free plan or trial** (alien.yaml `facts.freeStart`) | https://alien.dev/docs/guide/quickstart | Partly supported | The first sentence is on the quickstart ("with no cloud account"). The second sentence is about the pricing page, not the quickstart. It is true on /pricing today, but it is not supported by this fact's own source. |
| 11 | Summary: Alien deploys and operates a vendor's software in customer environments on AWS, Google Cloud, Azure, Kubernetes and Linux servers; prices for each deployment (alien.yaml `summary`) | /llms.txt, /docs/guide/how-alien-works, /docs/infrastructure/platforms/machines, /pricing | Supported | — |
| 12 | Best for: customers on AWS, Google Cloud, Azure, Kubernetes or Linux servers (alien.yaml `bestFor[0]`) | /docs/infrastructure/platforms/deployment-models, /machines | Supported | — |
| 13 | Best for: apps with several containers, serverless workers or GPU workloads (alien.yaml `bestFor[1]`) | /docs/infrastructure/container, /docs/guide/stacks | Supported | Container page: "optional disks and GPUs". |
| 14 | Not ideal for small vendors who want the lowest price per customer environment on AWS (alien.yaml `notIdealFor[0]`) | /pricing; `src/lib/site.ts` | Supported | $450 vs $19 for each environment (computed). |
| 15 | Alien has no certifications fact (alien.yaml `facts` has no `certifications` key) | — | Supported | Not a claim. The table must show "Not public" for this row, not an empty cell. Check the render. |
| 16 | Title: one container on AWS vs a multi-cloud platform (`title`, `seoTitle`) | /llm-info/; Alien deployment-models | Supported | — |
| 17 | Description: Deployz runs one container in customers' AWS accounts; Alien covers more clouds, Kubernetes and Linux servers (`description`) | /llm-info/; Alien machines, deployment-models | Supported | — |
| 18 | Both deploy a vendor's software into each customer's own environment (`shortAnswer`) | /llm-info/; Alien /docs | Supported | Shared feature shown as equal. |
| 19 | Alien is broader: AWS, GCP, Azure, Kubernetes, Linux servers, many containers and serverless workers (`shortAnswer`) | Alien deployment-models, machines, stacks | Supported | — |
| 20 | Deployz: one container app on AWS only, lower public price for each customer environment (`shortAnswer`) | /llm-info/; `src/lib/site.ts` | Supported | No typed prices. Rule 5.4 is kept. |
| 21 | Alien deploys into AWS, GCP, Azure accounts, Kubernetes clusters, Linux machines, also on premises (`sections[0].paragraphs[0]`) | Alien deployment-models, machines | Supported | — |
| 22 | Alien docs describe an air-gapped mode for Kubernetes (`sections[0].paragraphs[0]`) | /docs/infrastructure/platforms/deployment-models | Supported | "Air-gapped ... Platforms: Kubernetes". |
| 23 | Deployz only AWS; no GCP, Azure, Kubernetes, on-premises or air-gapped (`sections[0].paragraphs[1]`) | /llm-info/; `thalia-apps/deployz:docs/product/mvp-scope.md` | Supported | mvp-scope lists "on-premises, air-gapped environments" as not provided. |
| 24 | In Alien you define a stack **in TypeScript** (`sections[1].paragraphs[0]`) | /docs/guide/stacks | Partly supported | Stacks can also be in `alien.toml`, "A repo without TypeScript can describe its stack in alien.toml". |
| 25 | A stack can have many Containers from images and Workers that run as functions (on AWS, Lambda) (`sections[1].paragraphs[0]`) | /docs/infrastructure/container, /docs/infrastructure/platforms/deployment-models | Supported | Workers are invoked through Lambda on AWS. |
| 26 | Alien has guides from Helm, Docker Compose, ECS, Terraform (`sections[1].paragraphs[0]`) | /docs/guide/existing-app | Supported | — |
| 27 | Deployz needs one Linux x86-64 image from a Dockerfile; workers use the same image; reads GitHub, reports blockers, builds a versioned release (`sections[1].paragraphs[1]`) | /llm-info/ | Supported | — |
| 28 | With Deployz you do not write an infrastructure file (`sections[1].paragraphs[1]`, `whenDeployzBetter[2]`) | /llm-info/; `thalia-apps/deployz:docs/decisions/README.md` | Supported | A `deployz.yaml` repository file is post-MVP. |
| 29 | Choose Alien for several images, serverless functions, GPU workloads or ARM64 images (`sections[1].chooseOther`, `whenOtherBetter[2]`) | Alien container page (GPUs), AWS page and existing-app (AWS builds default to `linux-arm64`); /llm-info/ not-supported list | Supported | — |
| 30 | On AWS, **Alien creates** a management role and **a network**, then runs the stack on Lambda and EC2 (`sections[2].paragraphs[0]`) | /docs/infrastructure/platforms/aws | Partly supported | The customer's admin runs the initial setup that creates the role and the network. The network can also be an existing VPC (`use-existing`, `use-default`). Alien's manager creates the live resources later. |
| 31 | Alien calls AWS APIs through the scoped cross-account role (`sections[2].paragraphs[0]`) | /docs/infrastructure/platforms/aws | Supported | — |
| 32 | On Kubernetes and Linux machines, an outbound-only agent pulls releases (`sections[2].paragraphs[0]`) | /docs/infrastructure/platforms/kubernetes, /machines | Supported | — |
| 33 | Deployz creates a dedicated VPC, ECS on Fargate, a load balancer and only the optional resources needed (`sections[2].paragraphs[1]`) | /llm-info/ | Supported | — |
| 34 | Deployz connector calls out over HTTPS; no inbound connections; no access keys (`sections[2].paragraphs[1]`) | /llm-info/ FAQ; /security/ line 107 | Supported | — |
| 35 | Neither product needs a Kubernetes cluster in a customer's AWS account (`sections[2].paragraphs[2]`) | Alien AWS page; /llm-info/ | Supported | Shared feature shown as equal. |
| 36 | Neither product makes an inbound network connection into the customer's network (`sections[2].paragraphs[2]`) | Alien deployment-models ("Inbound network access: None"); /security/ | Supported | Shared feature shown as equal. |
| 37 | Choose Deployz if customers prefer an in-account connector that calls out and the app fits ECS on Fargate (`sections[2].chooseDeployz`) | /llm-info/ | Supported | — |
| 38 | Choose Alien if customers accept a scoped cross-account role, or you need an outbound agent on Kubernetes or servers (`sections[2].chooseOther`) | Alien deployment-models | Supported | — |
| 39 | **Both products send the customer a setup link** (`sections[3].paragraphs[0]`) | Alien AWS page and /docs/deployment-ux/deployment-portal; /llm-info/ | Partly supported | Alien offers a setup link, a Deploy button or the vendor's own setup screen. "Can send" is accurate. |
| 40 | In Alien the admin runs one-time setup with CloudFormation, Terraform or CLI, own credentials (`sections[3].paragraphs[0]`) | /docs/infrastructure/platforms/aws | Supported | — |
| 41 | Deployz install link shows AWS resources, cost estimate, each IAM action; CloudFormation in AWS console; no Deployz account (`sections[3].paragraphs[1]`) | /llm-info/; /how-it-works/ line 22 | Supported | — |
| 42 | Choose Deployz if the customer wants to see the resources, the cost estimate and each IAM action before approval (`sections[3].chooseDeployz`) | Alien AWS page ("Review the stack", `terraform plan`, `alien render`); /llm-info/ | Partly supported | Not fair as written. In Alien, the admin can read the CloudFormation template (resources and IAM policies) before launch, and `terraform plan` lists every resource. I found no AWS cost estimate in Alien's setup flow. The difference is the cost estimate and a plain list on the install page. |
| 43 | Choose Alien if the admin prefers Terraform or the CLI (`sections[3].chooseOther`) | Alien AWS page; /llm-info/ (CloudFormation only) | Supported | — |
| 44 | Both products manage updates and rollbacks after install (`sections[4].paragraphs[0]`) | Alien rollouts; /llm-info/ | Supported | Shared feature shown as equal. |
| 45 | Alien: promote a release to a channel, pin one deployment, roll back by promoting an earlier release (`sections[4].paragraphs[0]`) | /docs/production/rollouts | Supported | — |
| 46 | Deployz: vendor starts each update, can roll back in dashboard or API; ready only when health check passes (`sections[4].paragraphs[1]`) | /llm-info/ | Supported | — |
| 47 | Choose Deployz if you want to start each update for each customer yourself (`sections[4].chooseDeployz`) | Alien rollouts; /llm-info/ | Partly supported | It suggests that Alien does not let you do this. In Alien you can pin one deployment to a release, or move one deployment to its own channel, in the CLI or dashboard. The real difference: in Alien a plain `alien release` moves the `production` channel by default, so all deployments on it update. |
| 48 | Choose Alien for canary and production channels for a large fleet (`sections[4].chooseOther`) | /docs/production/rollouts ("Staged rollout") | Supported | — |
| 49 | Alien better: customers on GCP, Azure, Kubernetes or own Linux servers (`whenOtherBetter[0]`) | Alien deployment-models, machines | Supported | — |
| 50 | Alien better: air-gapped installs (`whenOtherBetter[1]`) | Alien deployment-models | Supported | Air-gapped is Kubernetes only. |
| 51 | Alien better: customer-managed keys or local AI models as platform features (`whenOtherBetter[3]`) | /docs/guide/customer-managed-keys, /docs/guide/local-ai-models, /pricing | Supported | — |
| 52 | Alien better: release channels and pins for a large fleet (`whenOtherBetter[4]`) | /docs/production/rollouts | Supported | — |
| 53 | Deployz better: one container image, all customers on AWS (`whenDeployzBetter[0]`) | /llm-info/ | Supported | — |
| 54 | Deployz better: lower public price for each customer environment (`whenDeployzBetter[1]`) | /pricing (Alien); `src/lib/site.ts` | Supported | — |
| 55 | Deployz better: customers want to see each IAM action and an AWS cost estimate before approval (`whenDeployzBetter[3]`) | Alien AWS page; /llm-info/ | Partly supported | Same issue as row 42. Alien admins can review the template, which holds the IAM policies. |
| 56 | Moving: one Linux x86-64 image from a Dockerfile, a health check, supported resources (workers, PostgreSQL or MySQL, others) (`moving[0]`) | /llm-info/ | Supported | — |
| 57 | Moving: combine several Containers or Workers into one image; Deployz does not use your **alien.ts** file; it reads the repo and shows blockers (`moving[1]`) | /llm-info/; Alien /docs/guide/stacks | Partly supported | True for `alien.ts`, but a stack can also be `alien.toml`. Name both. |
| 58 | Moving: Deployz has no migration tool for Alien; plan a new install (`moving[2]`) | `gh search code --repo thalia-apps/deployz alien` (no results) | Supported | — |
| 59 | FAQ: same kind of product; both deploy into each customer's environment and manage updates; Alien more clouds and app shapes; Deployz one container app on AWS (`faq[0]`) | Alien /docs; /llm-info/ | Supported | — |
| 60 | FAQ: for 5 customers on AWS, Deployz costs less from public prices; Alien marks preview rates; AWS charges separate (`faq[1]`) | /pricing (5 × $450 = $2,250); `src/lib/site.ts` ($49 + 5 × $19 = $144) | Supported | No typed prices. Rule 5.4 is kept. |
| 61 | FAQ: no Kubernetes needed with either; Alien uses cloud services, Kubernetes optional; Deployz uses ECS on Fargate, no Kubernetes (`faq[2]`) | Alien AWS page; /llm-info/ | Supported | — |
| 62 | FAQ: Deployz not SOC 2 or ISO 27001 certified; SOC 2 Type II planned (`faq[3]`) | /llm-info/ | Supported | — |
| 63 | FAQ: no public certification statement from Alien found (`faq[3]`) | /llms.txt, docs search "SOC 2", /pricing footer, /legal | Supported | No SOC 2 or ISO 27001 text found on 2026-12-02. The footer "Security" link is a `mailto:` address. |

## Summary

- Supported: 52
- Partly supported: 11
- Contradicted: 0
- Unverifiable: 0

The plan (section 7, rule 8) needs zero contradicted and zero unverifiable claims. This page has none. Fix the 11 partly supported claims (12 text changes below) before you publish.

## Required fixes

1. `alien.yaml` `facts.clouds.value` (row 1)
   - Old: "AWS, Google Cloud, Azure, Kubernetes clusters (including EKS, GKE and AKS) and Linux machines, also on premises"
   - New: "AWS, Google Cloud, Azure, Kubernetes clusters (including EKS, GKE and AKS), and bare metal and on-premises machines"
   - Or keep the text and change `source` to https://alien.dev/docs/infrastructure/platforms/machines only if that page also lists the clouds. It does not, so use the new text.

2. `alien.yaml` `facts.runtime.value` (row 2)
   - Old: "A stack defined in TypeScript, with Containers (from an image) and Workers (functions). Guides move apps from Helm, Docker Compose, ECS or Terraform"
   - New: "A stack described in alien.ts, with Containers from images and other resources such as Workers. Guides move apps from Helm, Docker Compose, ECS or Terraform"

3. `alien.yaml` `facts.approval.value` (row 6)
   - Old: "The customer's admin opens a setup link and runs a one-time setup with CloudFormation, Terraform or the CLI, with the admin's own credentials"
   - New: "The customer's admin runs a one-time setup with CloudFormation, Terraform or the CLI, with the admin's own credentials. The admin starts from a link, a Deploy button or the vendor's own setup screen"

4. `alien.yaml` `facts.freeStart.value` (row 10)
   - Old: "Local development with no cloud account. The pricing page shows no free plan or trial"
   - New: "Local development with no cloud account"
   - If you keep the second sentence, it needs its own source (https://alien.dev/pricing). A fact has one source, so remove it.

5. `deployz-vs-alien.yaml` `sections[1].paragraphs[0]` (row 24)
   - Old: "In Alien, you define a stack in TypeScript."
   - New: "In Alien, you describe a stack in a file: alien.ts (TypeScript) or alien.toml."

6. `deployz-vs-alien.yaml` `sections[2].paragraphs[0]` (row 30)
   - Old: "On AWS, Alien creates a management role and a network, then runs the stack on AWS services such as Lambda and EC2 machines."
   - New: "On AWS, the customer's one-time setup creates a management role and a new or existing network. Alien then runs the stack on AWS services such as Lambda and EC2 machines."

7. `deployz-vs-alien.yaml` `sections[3].paragraphs[0]` (row 39)
   - Old: "Both products send the customer a setup link."
   - New: "Both products can send the customer a setup link."

8. `deployz-vs-alien.yaml` `sections[3].paragraphs[0]` (row 42, fairness: show the shared feature)
   - Add after the Alien sentence: "The admin can review the CloudFormation template or the Terraform plan first."

9. `deployz-vs-alien.yaml` `sections[3].chooseDeployz` (row 42)
   - Old: "your customer wants to see the resources, the cost estimate and each IAM action before they approve."
   - New: "your customer wants an AWS cost estimate and a plain list of the resources and IAM actions on the install page, without reading a template."

10. `deployz-vs-alien.yaml` `whenDeployzBetter[3]` (row 55)
    - Old: "Your customers want to see each IAM action and an AWS cost estimate before they approve."
    - New: "Your customers want an AWS cost estimate and a plain list of each IAM action on the install page before they approve."

11. `deployz-vs-alien.yaml` `sections[4].chooseDeployz` (row 47)
    - Old: "you want to start each update for each customer yourself."
    - New: "you want each customer to get an update only when you start it for that customer, with no channels to set up."

12. `deployz-vs-alien.yaml` `moving[1]` (row 57)
    - Old: "Deployz does not use your alien.ts file."
    - New: "Deployz does not use your alien.ts or alien.toml file."

## Optional fixes (not blocking)

- O1. `alien.yaml` `facts.priceModel.value` (row 8). Alien's pricing page also lists extra charges. For completeness, add: "Custom domains, a private manager and log ingestion cost extra." The 5-customer total ($2,250) does not include log ingestion ($2.50 a GB). Consider a note under the price table that Alien's add-ons are not in the total.
- O2. Row 15. Make sure the at-a-glance table shows "Not public" for Alien certifications, not an empty cell.

## Second pass

- Date: 2026-12-02
- Reviewer: Claims reviewer agent (independent)
- Scope: every changed text in `alien.yaml` and `deployz-vs-alien.yaml`, and the "Linux" wording that stays in the page copy. I fetched the sources again today.

| # | Changed text (file + field) | Source URL or repo path | Final verdict | Note |
|---|---|---|---|---|
| 1 | `facts.clouds`: "... Kubernetes clusters (including EKS, GKE and AKS), and bare metal and on-premises machines" | https://alien.dev/docs/infrastructure/platforms/deployment-models | Supported | The source uses the words "bare metal and on-prem machines". |
| 2 | `facts.runtime`: "A stack described in alien.ts, with Containers from images and other resources such as Workers. Guides ..." | https://alien.dev/docs/guide/existing-app | Supported | The source shows `alien.ts`, Containers from images, a Worker link, and the four guides. |
| 6 | `facts.approval`: "... The admin starts from a link, a Deploy button or the vendor's own setup screen" | https://alien.dev/docs/infrastructure/platforms/aws | Supported | The source names the same three options. |
| 8 | `facts.priceModel`: "... Custom domains, a private manager and log ingestion cost extra. Annual plans through sales" | https://alien.dev/pricing | Supported | The page lists custom domains ($99), a private manager ($300) and logs ($2.50 a GB). Optional fix O1 is done. |
| 10 | `facts.freeStart`: "Local development with no cloud account" | https://alien.dev/docs/guide/quickstart | Supported | — |
| 11 | `summary`: "... AWS, Google Cloud, Azure, Kubernetes and on-premises machines ..." | /docs/infrastructure/platforms/deployment-models, /pricing | Supported | — |
| 12 | `bestFor[0]`: "... Kubernetes or their own machines" | /docs/infrastructure/platforms/machines | Supported | — |
| 15 | Certifications row with no fact shows "Not confirmed" (`CompareTable.astro` line 68) | — | Supported | The text agrees with the FAQ: we found no public certification statement. Optional fix O2 is done. |
| 17, 19, 21, 32, 49 | "Linux servers" / "Linux machines" in `description`, `shortAnswer`, `sections[0].paragraphs[0]`, `sections[2].paragraphs[0]`, `whenOtherBetter[0]` | https://alien.dev/docs/infrastructure/platforms/machines | Supported | Line 13 says the `machines` platform "ships your software to Linux machines that you or your customers run". The requirements say "Linux machines with systemd". Page copy can use this page. |
| 24 | `sections[1].paragraphs[0]`: "you describe a stack in a file: alien.ts (TypeScript) or alien.toml" | https://alien.dev/docs/guide/stacks | Supported | — |
| 30 | `sections[2].paragraphs[0]`: "the customer's one-time setup creates a management role and a new or existing network. Alien then runs ..." | https://alien.dev/docs/infrastructure/platforms/aws | Supported | — |
| 39 | `sections[3].paragraphs[0]`: "Both products can send the customer a setup link." | Alien AWS page; /llm-info/ | Supported | — |
| 42a | `sections[3].paragraphs[0]`: "The admin can review the CloudFormation template or the Terraform plan first." | https://alien.dev/docs/infrastructure/platforms/aws | Supported | "Review the stack" and "`terraform plan` lists every resource". This shows the shared feature. |
| 42 | `sections[3].chooseDeployz`: "an AWS cost estimate and a plain list of the resources and IAM actions on the install page, without reading a template" | Alien AWS page and deployment portal; /llm-info/; /how-it-works/ | Supported | I found no AWS cost estimate in Alien's setup flow. The Deployz install link shows one. |
| 47 | `sections[4].chooseDeployz`: "each customer to get an update only when you start it for that customer, with no channels to set up" | https://alien.dev/docs/production/rollouts; /llm-info/ | Supported | In Alien, a plain `alien release` moves `production`. Per-customer control uses pins or channels. |
| 55 | `whenDeployzBetter[3]`: "an AWS cost estimate and a plain list of each IAM action on the install page before they approve" | Same as row 42 | Supported | — |
| 57 | `moving[1]`: "Deployz does not use your alien.ts or alien.toml file." | https://alien.dev/docs/guide/stacks; /llm-info/ | Supported | — |

### Final counts (all 63 claims)

- Supported: 63
- Partly supported: 0
- Contradicted: 0
- Unverifiable: 0

### Remaining required fixes

None. The page meets plan section 7, rule 8 (zero contradicted, zero unverifiable). Rule 5.4 is kept: the page copy types no Deployz prices and repeats no competitor price facts.
