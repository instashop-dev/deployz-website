# Claims report: /compare/replicated-alternatives/

Check date: 2026-12-02. Independent fact check. The checker did not write the page.

Files checked:

- `src/content/competitors/replicated.yaml`
- `src/content/compare/replicated-alternatives.yaml`

Not checked: the Deployz column from `src/lib/compare-facts.ts` (checked elsewhere).

Sources used:

- Replicated: replicated.com and docs.replicated.com only.
- Distr, Nuon, Alien, Omnistrate: their own sites, docs and pricing pages only.
- Deployz: `src/pages/llm-info.astro` and `src/pages/how-it-works.astro` in this repo, and the product repo `thalia-apps/deployz` (main), read with `gh search code`.

Verdicts: Supported, Contradicted, Unverifiable, or Opinion – OK (a fair opinion, not a factual claim).

## Re-check 2026-12-02

The writer changed six claims after the first check. The checker fetched each cited source again and checked the new wording:

- Row 7 (`clouds`): new wording, new source (intro-replicated). First re-check: Unverifiable for one phrase, "including managed clusters". The writer removed the phrase. Second re-check: Supported.
- Row 12 (`approval`): new wording. Supported.
- Row 13 (`updates`): new wording. Supported.
- Row 14 (`priceModel`): was Unverifiable. Now Supported.
- Row 52 (`whenDeployzBetter`, IAM actions): was Unverifiable. Now Supported.
- Row 60 (FAQ, prices): was Contradicted. Now Supported.

The writer also removed the `criteria` block (old rows 23 to 28). A new section, "What to look for in a Replicated alternative", replaces it (new rows 61 to 65). Old rows 23 to 28 are kept below for the record and are not in the totals.

## Claims

### src/content/competitors/replicated.yaml

| # | Claim (short paraphrase) | Source URL or repo path | Verdict | Note |
|---|---|---|---|---|
| 1 | summary: platform to distribute Kubernetes apps to enterprise customers who install in their own environments, including air-gapped. Adds licensing, install tools, compatibility testing | https://docs.replicated.com/intro-replicated | Supported | Intro says "on-prem and air gap", lists licensing, Helm CLI and Embedded Cluster installs, and Compatibility Matrix (CMX). |
| 2 | bestFor: teams that ship a Helm chart to enterprise customers who install it themselves | https://docs.replicated.com/vendor/install-with-helm | Supported | Customers run `helm registry login` and `helm install` with their license ID. |
| 3 | bestFor: customers need on-premises or air-gapped installs | https://docs.replicated.com/intro-replicated | Supported | |
| 4 | bestFor: customer licenses and tests on many Kubernetes distributions | https://docs.replicated.com/vendor/licenses-about, https://docs.replicated.com/vendor/testing-supported-clusters | Supported | Custom license entitlements. CMX lists kind, k3s, OpenShift OKD, kURL, EKS, GKE, AKS and others. |
| 5 | notIdealFor: app is one container and team does not want Kubernetes in each customer environment | https://docs.replicated.com/vendor/concepts-installers | Supported | Both install methods (Helm on existing cluster, Embedded Cluster) are Kubernetes. |
| 6 | notIdealFor: team wants to start each customer update itself | https://docs.replicated.com/vendor/licenses-about, https://docs.replicated.com/vendor/embedded-overview | Supported | Customer runs `helm upgrade` or upgrades in the admin console or CLI. |
| 7 | clouds (second re-check): existing cluster, or a VM or bare-metal server; online or air-gapped, including on-premises | https://docs.replicated.com/intro-replicated | Supported | Second re-check: the intro page has "existing Kubernetes clusters", "a VM or bare metal server", "both online and air gap environments" and "including on-prem and air gap". First re-check: "including managed clusters" was not on this page; the writer removed it. First check: "Linux" and "cloud VPC" were not in any source; the writer removed them. |
| 8 | runtime: Helm charts on Kubernetes | https://docs.replicated.com/intro-replicated | Supported | |
| 9 | kubernetes: yes; existing cluster (Helm CLI) or Embedded Cluster, based on k0s, on a VM or bare-metal server | https://docs.replicated.com/vendor/embedded-overview | Supported | Overview says "based on the open source Kubernetes distribution k0s". "VM or bare metal server" is on the intro and installers pages, not on the cited page. |
| 10 | inCustomerAccount: vendor's Helm charts on customer's cluster or Embedded Cluster on customer's VM or server | https://docs.replicated.com/intro-replicated | Supported | |
| 11 | accessModel: online installs send instance data to Vendor Portal; air-gapped installs send data only in a support bundle the customer uploads | https://docs.replicated.com/vendor/instance-insights-event-data | Supported | Air gap telemetry is kept in a Secret and collected in support bundles that are uploaded. |
| 12 | approval (re-check): customer runs the install: Helm CLI in an existing cluster, or the Embedded Cluster installer on a VM or server | https://docs.replicated.com/intro-replicated | Supported | Re-check: "install in their own existing cluster using the Helm CLI" and "install on a VM or bare metal server with the Embedded Cluster installer". |
| 13 | updates (re-check): each customer gets releases from a channel; Helm does not apply updates automatically; customer runs helm upgrade and can run helm rollback | https://docs.replicated.com/vendor/licenses-about | Supported | Re-check: "You assign each customer to one of your release channels". "Helm does not automatically detect or apply updates." The page names `helm upgrade` and `helm rollback`. |
| 14 | priceModel (re-check): monthly base plus monthly fee per license; Enterprise price on request | https://www.replicated.com/pricing | Supported | Re-check: Builders $2,000 and Business $3,000 a month "plus per license fee". Enterprise shows "Contact us". First check: "by contract" was Unverifiable; the writer removed it. |
| 15 | priceFrom: Builders $2,000/month + $50/license/month; Business $3,000/month + $200/license/month | https://www.replicated.com/pricing | Supported | Exact match. Note: the page shows the Builders per-license fee in one block only; another block shows "$2,000 per month" plus a per-license fee with no figure. Builders access is through a waitlist. |
| 16 | freeStart: 21-day proof of concept, without production licenses or distribution to customers | https://www.replicated.com/pricing | Supported | Page also says you cannot ship a release to the stable channel. |
| 17 | certifications: SOC 2 Type 2 | https://www.replicated.com/security | Supported | "Replicated is SOC 2 Type 2 compliant." |

### src/content/compare/replicated-alternatives.yaml

| # | Claim (short paraphrase) | Source URL or repo path | Verdict | Note |
|---|---|---|---|---|
| 18 | title and seoTitle: options for apps that do not need Kubernetes / for AWS apps | n/a | Opinion – OK | |
| 19 | description: compares Deployz, Distr, Nuon, Alien, Omnistrate and build-it-yourself, with sourced facts | this file | Supported | All six options appear on the page. |
| 20 | shortAnswer: stay with Replicated for Helm charts that enterprise customers install, also air-gapped | https://docs.replicated.com/intro-replicated | Supported | |
| 21 | shortAnswer: Deployz deploys one container into each customer's AWS account on Amazon ECS, without Kubernetes | src/pages/llm-info.astro | Supported | ECS on Fargate; "no Kubernetes". |
| 22 | shortAnswer: Distr, Nuon, Alien, Omnistrate fit teams that need more clouds or other app formats | distr.sh, docs.nuon.co/llms.txt, alien.dev/llms.txt, omnistrate.com | Supported | Distr: Helm and Docker Compose. Nuon, Alien: AWS, GCP, Azure. Omnistrate: many clouds and on-prem. |
| – | Old rows 23 to 28 below: the `criteria` block was removed at re-check. Not in the totals. | – | Removed | See new rows 61 to 65. |
| 23 | criteria Kubernetes: a cluster adds work for a one-container app | n/a | Opinion – OK | |
| 24 | criteria: customer team runs installs, or vendor starts them after one approval | n/a | Opinion – OK | Question form. Fair. |
| 25 | criteria: choose for the clouds and networks you need now | n/a | Opinion – OK | |
| 26 | criteria: what the customer pays for and operates | n/a | Opinion – OK | |
| 27 | criteria price: compare base price and unit (license, deployment, environment); cloud charges are separate for every option | replicated.com/pricing, distr.sh/pricing, alien.dev/pricing, omnistrate.com/pricing | Supported | Omnistrate: "fees cover the platform only". Alien and Omnistrate bill per deployment. Replicated per license. |
| 28 | criteria: few alternatives have license entitlements and tests on many Kubernetes distributions | distr.sh | Opinion – OK | Fair. Distr has license management; the page does not say no alternative has it. |
| 29 | Why para 1: Replicated is built for Kubernetes; Helm chart into existing cluster or Embedded Cluster on a VM or server; one-container app must still be packaged for Kubernetes | https://docs.replicated.com/vendor/concepts-installers, https://docs.replicated.com/intro-replicated | Supported | Docs call Embedded Cluster "a Kubernetes installer based on ... k0s". "Kubernetes distribution" is close enough. |
| 30 | Why para 2: customer's team runs install and applies each update; correct for on-prem and air-gapped; some vendors want to start updates | https://docs.replicated.com/vendor/licenses-about, https://docs.replicated.com/vendor/embedded-overview | Supported | Last two sentences are fair opinion. |
| 31 | Why para 3: monthly base fee plus fee per license | https://www.replicated.com/pricing | Supported | |
| 32 | chooseDeployz / chooseOther | n/a | Opinion – OK | |
| 33 | Deployz para 1: reads GitHub, builds versioned release, deploys into each customer's AWS account; ECS on Fargate in a new VPC; nobody operates a cluster | src/pages/llm-info.astro | Supported | |
| 34 | Deployz para 2: install link shows resources, AWS cost estimate, each IAM action; customer launches connector as CloudFormation stack; vendor starts each update and can roll back | src/pages/llm-info.astro | Supported | |
| 35 | Deployz para 3: AWS only, one Linux x86-64 image, PostgreSQL or MySQL; no on-prem, air-gapped or Kubernetes; not SOC 2 or ISO 27001; SOC 2 Type II examination planned | src/pages/llm-info.astro | Supported | Future plan is Deployz's own, as stated on llm-info. |
| 36 | Distr para 1: open-source platform for self-managed customers; Helm and Docker Compose, so cluster not required for every customer; licensing and artifact registry | https://distr.sh | Supported | |
| 37 | Distr para 2: same product type as Replicated, different price model or open-source core | https://distr.sh/pricing/ | Supported | Distr prices per internal user and per customer organization; Community Edition is open source. |
| 38 | Nuon para 1: deploys into customers' AWS, Google Cloud or Azure accounts; Terraform, Helm, Kubernetes manifests; runner in customer account calls out to Nuon | https://nuon.co, https://docs.nuon.co/llms.txt | Supported | Runner "polls the Nuon control plane for jobs". |
| 39 | Nuon para 2: look at Nuon if you have Terraform or Helm code and many clouds | n/a | Opinion – OK | |
| 40 | Alien and Omnistrate para 1: Alien deploys container images, Helm charts and other formats into customer accounts on AWS, GCP, Azure; Omnistrate is a control plane for many clouds and on-prem | https://alien.dev/llms.txt, https://www.omnistrate.com | Supported | |
| 41 | Alien and Omnistrate para 2: each has a public price | https://www.alien.dev/pricing, https://www.omnistrate.com/pricing | Supported | Alien from $450 per deployment a month; Omnistrate Starter from $100 per active deployment a month. |
| 42 | Build it yourself para 1: CloudFormation or Terraform, cross-account role, own scripts; no license fee | n/a | Opinion – OK | General statement. |
| 43 | Build it yourself para 2: you own approval page, updates, rollbacks, status, security questions; can be correct for one or two customers | n/a | Opinion – OK | |
| 44 | whenOtherBetter: app is a Helm chart or many services on Kubernetes | n/a | Opinion – OK | |
| 45 | whenOtherBetter: customers need on-prem or air-gapped | https://docs.replicated.com/intro-replicated | Supported | |
| 46 | whenOtherBetter: customers' teams want to run installs and upgrades | n/a | Opinion – OK | |
| 47 | whenOtherBetter: license entitlements and tests on many Kubernetes distributions, e.g. Replicated Compatibility Matrix | https://docs.replicated.com/vendor/testing-about | Supported | |
| 48 | whenOtherBetter: security teams ask for a vendor SOC 2 Type 2 report | https://www.replicated.com/security | Supported | |
| 49 | whenDeployzBetter: app is one Linux x86-64 container image | src/pages/llm-info.astro | Supported | |
| 50 | whenDeployzBetter: customers use AWS and do not want Kubernetes | src/pages/llm-info.astro | Supported | |
| 51 | whenDeployzBetter: start each update and roll back from your dashboard or API | src/pages/llm-info.astro; thalia-apps/deployz apps/web/src/app/dashboard/deployments/[id]/page.tsx, apps/web/src/app/dashboard/settings/api-keys/page.tsx | Supported | Dashboard has a rollback action; API keys can "restart and roll back". |
| 52 | whenDeployzBetter (re-check): each customer sees every IAM action before they launch the connector in their AWS console | src/pages/llm-info.astro | Supported | Re-check: the install link "shows ... every IAM action requested". "The customer can review every requested IAM action before connecting." The customer then launches the connector as a CloudFormation stack in their AWS console. First check: "approve every IAM action in their AWS console" was Unverifiable. |
| 53 | whenDeployzBetter: public price for each customer environment | src/pages/llm-info.astro, src/lib/site.ts | Supported | $49 a month plus $19 a month per billable environment. |
| 54 | moving 1: one Dockerfile for a Linux x86-64 image, a web or API service with a health check, only supported resources (PostgreSQL or MySQL, Redis-compatible cache, S3) | src/pages/llm-info.astro; thalia-apps/deployz apps/web/src/lib/docs-links.ts (`prepare/requirements#health-check-path`), packages/infrastructure-compiler/src/compile.ts (`HealthCheckPath`) | Supported | |
| 55 | moving 2: Helm chart app: use the container's Dockerfile; Deployz does not use the chart; enter settings from chart values when you configure the release | thalia-apps/deployz packages/analysis/src/rejection.ts, scripts/run-and-check/analyses (message "Deployz ignores the deployment files ... It builds the Dockerfile"); src/pages/llm-info.astro (step "Configure and build a release ... fills in missing settings") | Supported | Note: in the product, settings are environment variables kept per application or per customer (docs/vendor-api.md), not inside one release. The wording is acceptable. |
| 56 | moving 3: no import tool for Replicated licenses or releases; readiness report shows what blocks a deployment | `gh search code --repo thalia-apps/deployz replicated` (no results); src/pages/how-it-works.astro ("Blockers", "free readiness report") | Supported | Absence confirmed by search: the word "replicated" does not occur in the product repo. |
| 57 | faq 1: Deployz runs on ECS on Fargate with no cluster; Distr supports Docker Compose; Replicated installs always use Kubernetes | src/pages/llm-info.astro; https://distr.sh; https://docs.replicated.com/vendor/concepts-installers | Supported | Both Replicated install methods use Kubernetes. No Docker Compose entry in docs llms.txt. |
| 58 | faq 2: Deployz cannot install air-gapped or on-prem; AWS only | src/pages/llm-info.astro | Supported | |
| 59 | faq 3: customer launches connector as CloudFormation stack; Deployz creates resources and deploys; customer needs no Deployz account or cluster | src/pages/llm-info.astro | Supported | Customer confirms email with a one-time code; this does not create an account. |
| 60 | faq 4 (re-check): Replicated base plus per license; Deployz base plus per billable environment; cloud or server charges are separate for every option; with Deployz, AWS bills the customer directly | replicated.com/pricing; src/pages/llm-info.astro; https://www.omnistrate.com/pricing; https://www.alien.dev/pricing; https://distr.sh/pricing/ | Supported | Re-check: Omnistrate says its fees cover the platform only and the cloud provider bills infrastructure separately. Alien, Distr and Replicated list platform fees only. llm-info: "AWS bills the account owner directly". First check: "AWS charges ... go to the customer for every option" was Contradicted. |
| – | **New section: "What to look for in a Replicated alternative"** (added at re-check) | – | – | – |
| 61 | Kubernetes: does each customer need a cluster? For one container, a cluster adds work | n/a | Opinion – OK | |
| 62 | Installs and updates: customer team runs them, or vendor starts them after one approval | n/a | Opinion – OK | Question form. Fair. |
| 63 | Where the app runs: choose the clouds and networks for the customers you have | n/a | Opinion – OK | |
| 64 | Price model: compare base price and unit (license, deployment, customer environment); cloud charges are separate for every option | replicated.com/pricing; https://www.alien.dev/pricing; https://www.omnistrate.com/pricing; https://distr.sh/pricing/ | Supported | Replicated per license; Alien and Omnistrate per deployment; Distr per user and per customer organization. Omnistrate: cloud provider bills infrastructure separately. |
| 65 | Licensing and testing: few alternatives have license entitlements and tests on many Kubernetes distributions | https://distr.sh; https://docs.replicated.com/vendor/testing-supported-clusters | Opinion – OK | Fair. Distr has license management. The text does not say no alternative has these features. |

### Other checks

- Long text copied from a competitor: none found. Quoted phrases are short and paraphrased.
- Claims that a competitor lacks a feature: "Replicated installs always use Kubernetes" (row 57) is supported by the installers page. "Few alternatives have these features" (row 65) is a fair opinion.
- Claims about a competitor's future plans: none.

## Summary

Totals after the re-check. Rows 1 to 22, 29 to 60 and 61 to 65 are counted. Old rows 23 to 28 were removed from the page and are not counted.

| Verdict | Count |
|---|---|
| Supported | 48 |
| Opinion – OK | 11 |
| Contradicted | 0 |
| Unverifiable | 0 |
| Total | 59 |

First check (before the writer's changes): Supported 44, Opinion – OK 12, Contradicted 1, Unverifiable 3, total 60.

First re-check: Supported 47, Opinion – OK 11, Contradicted 0, Unverifiable 1 (row 7), total 59.

## Suggested corrections

None open. All claims are Supported or fair opinion.

Fixed at re-check: row 7 (`clouds`, fixed at the second re-check), row 14 (`priceModel`), row 52 (IAM actions), row 60 (FAQ prices).

Minor note: the Replicated pricing page shows the $50 and $200 per-license fees only in the installer comparison section. The main plan cards say "plus per license fee" with no amount. Check the page again before each update.
