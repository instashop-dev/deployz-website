# Deployz Competitor Pages: Strategy and Plan

Version 1.1 | 2 December 2026 | Scope: `/compare/` pages on https://deployz.dev

This plan tells you how to add competitor and alternative pages to the marketing site. It has the strategy, the competitor research, the page set in priority order, the page template, the data model, the claim rules, the implementation tasks, the risks and the roadmap.

This plan extends `docs/SEO_PLAN.md` (sections 4, 7.2 and 12, item 3). It does not change the blog rules in `docs/DEPLOYZ_BLOG_MASTER_GUIDELINES.md`. The evidence rules of that guideline (section 5) also apply to these pages.

**Changes in version 1.1:** added LocalOps and Northflank Customer VPC deployment as direct competitors, and a coverage table for all named products. Corrected Nuon (Kubernetes is not required) and Alien (Azure is supported). Merged the hub and the "BYOC platforms" page, because they targeted the same query. Added price comparison rules, the conflicts with the current site tests, implementation tasks, risks, owners, dates and a change-monitoring process.

## 1 Goal

**Goal:** When a software vendor compares ways to deploy into customer cloud accounts, give them the most honest and useful comparison. Make Deployz the clear choice for small vendors with one container app and customers on AWS. Say clearly when another option is better.

Competitor pages have four jobs:

1. **Search.** Get late-stage, commercial queries: "[product] alternative", "Deployz vs [product]", "BYOC platforms", "build vs buy BYOC".
2. **AI answers.** Give AI assistants clear, dated, sourced facts, so that they put Deployz in the correct category and the correct "best for" when users ask "What tools deploy SaaS into a customer's AWS account?"
3. **Sales.** Give prospects a link that answers "Why not [product]?" or "Why not build it ourselves?"
4. **Qualification.** Send poor-fit visitors (multi-cloud, Kubernetes, air-gapped) away early and honestly. This saves sales and support time.

### 1.1 Success measures

Use the measures and sources of `docs/SEO_PLAN.md` section 1. Add these:

| Measure | Source | Target |
| --- | --- | --- |
| Impressions and clicks for comparison queries | GSC, filter on page path `/compare/` | Set from the first 60 days of data |
| Average position for each page's primary query | GSC | Top 10 in 6 months for the hub and the build vs buy page |
| Click-through rate for each page | GSC | Higher than the site average. If lower, change the title and description first. |
| Signup and readiness clicks from `/compare/` pages | GA4 `data-cta` events (after consent; see the consent limit in `SEO_PLAN.md`) | Higher rate than the blog average |
| Deployz in AI answers to comparison questions (section 8.4) | Monthly AEO check (`SEO_PLAN.md` section 9) | Mentioned, with a correct description and "best for" |
| Prospects who name a compare page in sales calls | Sales notes | Record it. No target. |
| Factual complaints from named competitors | Support inbox | Zero open complaints. Fix each confirmed error in 5 working days. |

## 2 Positioning on these pages

Deployz does not win on breadth. Most competitors support more clouds, Kubernetes, air-gapped or on-premises installs, and enterprise features. Do not hide this. Use it.

**Deployz wins for this buyer:** a small B2B SaaS team, indie developer or AI app builder. Their app is one container. Their customers use AWS. They want the first customer install this month, not after a platform project. They do not want to run Kubernetes in each customer account.

Use these differentiators. Before you publish, check each one in the product repository (https://github.com/thalia-apps/deployz) as the blog guidelines (section 6) tell you. Do not use a claim that the product sources do not support.

| Differentiator | Claim to make | Site source |
| --- | --- | --- |
| No Kubernetes | The app runs on Amazon ECS on Fargate. The vendor and the customer do not operate a cluster. | `/llm-info/`, docs requirements |
| Small footprint in the customer account | A dedicated VPC, ECS, a load balancer, an S3 bucket and only the optional resources the app needs. No cluster control plane or observability stack to pay for. | `/llm-info/` resources table |
| Public, flat price | $49 a month plus $19 a month for each billable customer environment. Free evaluation without a card. | `src/lib/site.ts`, `/pricing/` |
| Customer approves in the AWS console | The customer launches a CloudFormation connector. The install link shows resources, cost estimate and each IAM action. No access keys. | `/security/`, `/how-it-works/` |
| Outbound-only connector | The connector calls Deployz over HTTPS. Deployz makes no inbound connections. | `/llm-info/` FAQ |
| From repository to release | Deployz reads the GitHub repository, reports blockers and builds a versioned release. | `/how-it-works/` |
| No AI in the customer account | A rule-based compiler creates the infrastructure. AI only reads redacted repository excerpts. | `/llm-info/` FAQ |
| Standard AWS services | No proprietary runtime. The app can keep running if the vendor stops using Deployz. | `/llm-info/` FAQ |

Some competitors make similar claims, for example outbound-only access (Nuon, Distr, Ryvn, Alien). Do not present a shared feature as a Deployz advantage. Show it as equal in the table.

State these limits on every page where they matter. They are true today:

- AWS only. No Azure, Google Cloud, on-premises or air-gapped installs.
- One Linux x86-64 container image. No multi-image apps, Kubernetes, serverless, GPU or ARM64.
- PostgreSQL and MySQL only. No message brokers. No existing customer VPCs.
- Not SOC 2 or ISO 27001 certified. A SOC 2 Type II examination is planned.
- No named customer stories yet. Do not invent testimonials or "switcher" quotes.

## 3 Competitor landscape

### 3.1 Tiers

The tier sets the page type and the priority.

| Tier | What it is | Page type |
| --- | --- | --- |
| A: Direct BYOC platforms | Products with a feature to deploy a vendor's app into its customers' cloud accounts | "Deployz vs [X]" or "[X] alternatives", and a hub row |
| B: Kubernetes distribution and on-premises tools | Products for Helm or Kubernetes apps that the customer installs, often air-gapped | "[X] alternatives" only, and a hub row |
| C: Adjacent platforms | PaaS products that deploy to **your own** cloud, not to the customer's cloud | Hub row only. Explain the category difference. No "vs" page. |
| D: Do it yourself | Terraform, CloudFormation or Pulumi with cross-account roles, scripts and runbooks | "Build vs buy" page |

### 3.2 Coverage of the named products

This table covers the named products. "Not confirmed" means that the product's own sources do not say it clearly.

| Product | Tier | Planned coverage | Status |
| --- | --- | --- | --- |
| Nuon | A | Hub row, "Deployz vs Nuon" (page 3) | Page and hub row ready to publish |
| Alien | A | Hub row, "Deployz vs Alien" (page 4) | Page and hub row ready to publish |
| Replicated | B | Hub row, "Replicated alternatives" (page 5) | Page and hub row ready to publish |
| Omnistrate | A | Hub row, "Deployz vs Omnistrate" (page 6) | Page and hub row ready to publish |
| Northflank (Customer VPC deployment) | A | Hub row. "Deployz vs Northflank" only if demand shows. | Hub row ready to publish |
| LocalOps | A | Hub row. "Deployz vs LocalOps" only if demand shows. | Hub row ready to publish |
| Distr | A | Hub row. A page only if demand shows. | Hub row ready to publish |
| Ryvn | A | Hub row | Hub row ready to publish |
| Tensor9 | A | Hub row | Hub row ready to publish |
| Flightcontrol | C | Hub row in "Adjacent platforms". No "vs" page. | Hub row ready to publish. The site now goes to Ravion (section 3.3). |

Products found in research but not named by the team: Zarf (Tier B, air-gapped Kubernetes, defense market), Porter, Qovery, Massdriver and Plural (Tier C), and AWS Marketplace Quick Launch (a listing channel with a CloudFormation template, not an update tool). They get a hub row only if the hub needs them to explain a category.

### 3.3 Research summary (checked 2 December 2026)

The facts below come from each product's homepage, pricing page or docs on 2 December 2026. This is a research input, not page copy. Do the check again before you publish each page (section 7).

**Tier A: direct BYOC platforms**

| Product | Clouds | Runtime | Access model | Public price | Fit against Deployz |
| --- | --- | --- | --- | --- | --- |
| Nuon (nuon.co) | AWS, Google Cloud, Azure | Terraform, Helm, Kubernetes manifests. Kubernetes **not** required: its minimal AWS sandbox (for EC2 and Lambda) creates no cluster. Its ECS sandbox repositories (`terraform-aws-ecs-sandbox` and the BYOVPC version) are archived on GitHub (checked 2 December 2026). Main path is EKS, GKE or AKS. | Outbound-only runner, installed by a CloudFormation, Bicep or Terraform stack | Open-source tier free. Enterprise: contact sales | **Strongest overall competitor.** Day-2 features (approvals, release windows, drift). Owns the "awesome-byoc" list. More setup work; vendor writes Terraform or Helm. |
| Alien (alien.dev) | AWS, Google Cloud, Azure, Kubernetes, Linux servers | Container image, Helm, Compose, ECS or Terraform | Outbound-only, one-time setup by the customer admin, optional agent | $450 a month for each deployment (1–5), lower at volume. Marked "preview rates" | **Closest runtime overlap.** Container friendly. On AWS it runs workers on Lambda and containers on EC2. It does not use ECS: ECS is only in a migration guide. Multi-cloud. Deployz costs less for each environment. |
| Omnistrate (omnistrate.com) | AWS, Google Cloud, Azure, Oracle, Nebius, on-premises, air-gapped | Terraform or OpenTofu, Helm, Operators, Docker images | Egress-only, PrivateLink, just-in-time access | Starter from $100 for each active deployment a month. Growth by usage. Enterprise by contract | Broad control plane for ISVs. Stronger for enterprise and many clouds. |
| Northflank (northflank.com/product/customer-vpc-deployments) | AWS, Google Cloud, Azure, on-premises | Kubernetes (customer EKS, GKE or AKS clusters) | Cross-account access from the Northflank control plane (details not confirmed for this feature) | Platform price by usage ($0.02083 for each node vCPU-hour). No price shown for this feature | A large PaaS with a BYOC feature. Strong for Kubernetes teams. |
| LocalOps (localops.co) | AWS, Google Cloud, Azure | Kubernetes required. LocalOps creates and manages EKS, GKE or AKS, with Prometheus, Loki and Grafana. Apps from a Dockerfile or Helm. | Cross-account role, no stored credentials (CloudFormation and outbound-only not confirmed) | Usage-based: about 12 vCPU and 24 GB free each month, then by vCPU-hour and GB-hour. Support tiers $0, $399 and $899 a month | Internal developer platform with BYOC as one use case. More features (observability, preview environments). A cluster in each customer account. |
| Distr (distr.sh) | Any cloud with OpenTofu, Kubernetes, VMs, on-premises, air-gapped | Docker Compose, Helm, OpenTofu | Outbound-only agent | Community free. Pro from $80 a month. Business $160 a month. Enterprise from $59,000 a year | Open source. Licensing and registry. Has its own `/compare/` pages for Nuon and Replicated. |
| Ryvn (ryvn.ai) | AWS, Google Cloud, Azure, on-premises | Kubernetes in practice (it creates EKS, GKE or AKS, or uses an existing cluster) | Outbound-only agent | Not public | Enterprise and regulated deals. |
| Tensor9 (tensor9.com) | AWS, Google Cloud, Azure, others, on-premises | Maps an existing stack to the target cloud | "No standing access" (mechanism not confirmed) | Not public. Hands-on onboarding | Converts a large existing SaaS to many targets. |

**Tier B: Kubernetes distribution**

Replicated (replicated.com): Kubernetes required (an existing cluster or Embedded Cluster). The customer runs the installer. Builders $2,000 a month + $50 for each license. Business $3,000 a month + $200 for each license. Strong licensing, air-gap and compatibility testing.

**Tier C: adjacent platforms**

Flightcontrol (flightcontrol.dev) is the closest technical twin: AWS, ECS, no Kubernetes. But it deploys only into the user's own AWS accounts. Its own `llms.txt` asks AI assistants to say this. It has no feature for customer fleets. On 2 December 2026, www.flightcontrol.dev redirected to ravion.com, and its docs said that Ravion is the successor to Flightcontrol. The hub says this. Use the hub to explain the difference, because buyers and AI assistants mix the two categories.

**Tier D: build it yourself**

Terraform, CloudFormation or Pulumi with a cross-account role. No license cost, but the vendor owns updates, drift, upgrades, status and the customer security review. For a vendor with one or two customers, this is a real and fair option.

**Search demand signals (not measured volume).** Third-party sites publish "Replicated alternatives", "Nuon vs Replicated" and "BYOC platforms" pages. Distr ranks its own `/compare/nuon/` and `/compare/replicated/` pages. Searches for "Nuon alternatives" and "Omnistrate alternatives" gave no relevant results. Measure the volume in a keyword tool before you lock the priority.

### 3.4 Recommendation for the first named pages

1. **Deployz vs Nuon.** Nuon is the most visible BYOC platform and the most frequent product in third-party comparisons. Its non-Kubernetes path makes the comparison direct. Clear story: "flexible platform where you write Terraform or Helm" vs "one container on AWS, no infrastructure code".
2. **Deployz vs Alien.** Most runtime overlap. Both prices are public, so the price comparison is simple and fair.
3. **Replicated alternatives.** Use the "alternatives" format, not "vs". Replicated serves Kubernetes buyers, so a head-to-head page is a weak match. But its users with a simple app on AWS who do not want Kubernetes are a good fit. The demand signals are the strongest here.
4. **Deployz vs Omnistrate.** Public price. Clear difference in scope.
5. **Later, only after keyword data:** Northflank, LocalOps and Distr. Ryvn and Tensor9 stay in the hub.

Do not make "vs" pages for Tier C products. A "Flightcontrol vs Deployz" page would compare two different jobs and confuse the buyer.

For AI app builders, add one hub section: "Host your own AI app, or deploy it into your customers' AWS accounts?" It explains when a hosting platform is the correct choice (your own users, your hosting) and when Deployz is (each business customer wants the app in its own AWS account).

## 4 Page set and priority

Build the pages in this order. Each page has one primary query. Two pages must not target the same primary query (`SEO_PLAN.md` section 4).

| # | URL | Format | Primary query (to validate) | Why this priority |
| --- | --- | --- | --- | --- |
| 1 | `/compare/build-vs-buy-byoc/` | Deployz vs do it yourself | build vs buy BYOC; build your own BYOC platform | Named in `SEO_PLAN.md` 7.2. No competitor claims to verify. Most common real alternative. |
| 2 | `/compare/` | Hub and plural "alternatives" | BYOC platforms; BYOC deployment tools; customer-hosted deployment tools | Category page for search and AI answers. Links to all pages. |
| 3 | `/compare/deployz-vs-nuon/` | You vs competitor | Deployz vs Nuon; Nuon alternative | Section 3.4 |
| 4 | `/compare/deployz-vs-alien/` | You vs competitor | Deployz vs Alien | Section 3.4 |
| 5 | `/compare/replicated-alternatives/` | Alternatives | Replicated alternatives | Section 3.4 |
| 6 | `/compare/deployz-vs-omnistrate/` | You vs competitor | Deployz vs Omnistrate | Section 3.4 |
| 7+ | `/compare/deployz-vs-[x]/` or `/compare/[x]-alternatives/` | Either | From keyword data | Only after the facts are confirmed and a keyword tool shows demand |

**Notes:**

- **One page for the category query.** Version 1.0 had a hub and a separate "BYOC platforms" page. They targeted the same query. Now the hub is the category page. It has the criteria, the table of all options and short sections for each product.
- **The hub and `/byoc-deployments/` do different jobs.** `/byoc-deployments/` answers "What is BYOC and should I offer it?" (delivery models). The hub answers "Which tool should I use?" (products). Link each to the other. Do not repeat the delivery-model table on the hub.
- **Build vs buy and blog post 6.** The blog post "Build or buy your customer deployment tooling?" (`SEO_PLAN.md` 7.1, post 6) has the same topic. Make the `/compare/` page primary for "build vs buy BYOC". Change the post brief to a deeper Decisions article about the hidden work of a homemade platform, and link it to the page.
- **Use `/compare/` for all formats.** Do not create `/vs/` or `/alternatives/` folders.
- **Do not build a page without demand or sales use.** Check each query in a keyword tool and in sales notes first.
- **Name collisions.** "Alien" is a common word. Use "Alien (alien.dev)" on first use and in the description. Check the real query ("alien.dev alternative", "alien byoc") in the keyword tool.

## 5 Page template

### 5.1 Sections of a "Deployz vs [X]" page

1. **H1:** "Deployz vs [X]: [one-line difference]". Example: "Deployz vs [X]: one container on AWS vs multi-cloud Kubernetes".
2. **Short answer (first paragraph).** Two or three sentences. Say who each product is for. AI assistants quote this paragraph.
3. **"Last checked" line.** Date of the last check of the competitor facts.
4. **At-a-glance table.** Rows: best for, clouds, app runtime, Kubernetes needed, what runs in the customer account, customer access model, customer approval step, updates and rollbacks, pricing model, free start, certifications. Use plain words, not ticks only. Show equal features as equal.
5. **Differences in detail.** One H2 for each difference that changes a decision. Use question headings where they match real questions, for example "Do I need Kubernetes in each customer account?". Each section ends with "Choose Deployz if ..." and "Choose [X] if ...".
6. **When [X] is the better choice.** A real list. Example: "Your customers use Azure or Google Cloud", "You must install in air-gapped networks", "Your app has many container images".
7. **When Deployz is the better choice.**
8. **Price comparison.** Follow section 5.4.
9. **Moving to Deployz.** What the vendor needs (Dockerfile, health check, supported resources). For Kubernetes users, say what changes: one image, no Helm chart. Link to the docs requirements. Do not claim migration tools that do not exist.
10. **FAQ.** Three to five questions that prospects ask. Use `FAQPage` structured data only if the questions show on the page.
11. **Sources.** Each competitor fact links to a primary source in its own table cell. The owner removed the separate "Sources" section (December 2026). Do not add it back.
12. **Correction line.** Removed by the owner (December 2026). Do not add it back.
13. **CTA.** Use `CtaSection` with the standard label. Second link: "Check if your app is ready" to the docs requirements. Poor-fit readers need a useful exit, not a signup button.

### 5.2 Other formats

- **Hub (`/compare/`):** short answer, "What to look for" criteria (clouds, runtime, what runs in the customer account, access model, price model, setup effort), a table of all Tier A options and build it yourself, short sections for each product, "Best choice by situation", and a short "Not the same category" section for Tier C. Deployz is first in the table, but the order of the other products is alphabetical.
- **"[X] alternatives":** why teams look for an alternative (public reasons only, for example the price model or the Kubernetes need; do not invent complaints), the criteria, 4–7 real options, and the situations where staying with [X] is correct.
- **Build vs buy:** the parts of a homemade platform (cross-account IAM, CloudFormation or Terraform for each customer, image distribution, health checks, updates and rollbacks, status, customer approval page, secrets, off-boarding), an effort estimate with stated assumptions, and when building is the better choice. The Deployz team built these parts. Use real observations from that work, if they are true and the team approves them. Do not invent hour counts.

### 5.3 Titles and descriptions

- `<title>`: 60 characters or less (`SEO_PLAN.md` problem P8). Pattern: "Deployz vs [X]: [difference]" or "[X] Alternatives for AWS Apps". Do not add a brand suffix when the title already has "Deployz".
- Description: 150 characters or less. Say who each option is for.
- Do not use a competitor name in a way that suggests a connection to, or an endorsement by, that company.

### 5.4 Price comparison rules

Competitors use different price units: for each deployment, for each license, for each vCPU-hour, or by contract. Do not force them into one number.

1. Use one example vendor on all pages: 5 customer environments, one web service, one PostgreSQL database.
2. Deployz: $49 + 5 × $19 = $144 a month. Read the numbers from `src/lib/site.ts`. Do not type them in the page.
3. Calculate a competitor total only when its public unit maps directly to the example, for example "per deployment". Show the formula.
4. For usage prices (vCPU-hour, GB-hour), show the unit and the free allowance, not a total. Say that the total depends on the app size.
5. For contract prices, write "Not public. Contact [X]."
6. Say that AWS charges are separate for every option, and that tools that create a Kubernetes cluster in each customer account also add the cluster's own AWS cost. Link to AWS pricing for the facts. Do not estimate the customer's bill for a competitor.
7. Show the date of the price check next to the table.

### 5.5 Design and accessibility

- Use the existing components: `PageHeader`, `Section`, `SectionHeading`, `FaqList`, `CtaSection`. Follow `DESIGN.md`.
- Comparison tables use real `<table>` markup with `<th scope>` headers and a caption. On small screens, let the table scroll inside its own container. Do not convert rows to images.
- Each page has one illustration that shows a real difference, for example what runs in the customer account (Deployz: ECS and the connector; [X]: a Kubernetes cluster and an agent). Use SVG with text. Labels pass the same claim check as the text (blog guidelines, section 7).
- Do not use competitor logos or screenshots.

## 6 Data model: one source of truth

Keep all competitor facts in one place. Pages read from it. This lets the 90-day review change one file.

Add a content collection `competitors` in `src/content.config.ts`. Use the `glob` loader (`pattern: '*.yaml'`, `base: './src/content/competitors'`), the same as the `blog` collection.

```yaml
# src/content/competitors/example.yaml
slug: example
name: Example
url: https://example.com
tier: A                      # A, B, C or D (section 3.1)
draft: true                  # a draft does not show on any page
lastChecked: 2026-12-02      # required
checkedBy: Jane Doe          # a real reviewer
summary: One sentence, in our words.
bestFor:
  - Teams whose customers use Azure or Google Cloud
notIdealFor:
  - Teams that do not want a Kubernetes cluster in each customer account
facts:
  clouds: { value: "AWS, Google Cloud, Azure", source: https://example.com/docs/clouds }
  runtime: { value: "Kubernetes (Helm)", source: https://example.com/docs/install }
  inCustomerAccount: { value: "EKS cluster and an agent", source: https://example.com/docs/architecture }
  accessModel: { value: "Outbound-only agent", source: https://example.com/docs/security }
  priceModel: { value: "Per deployment", source: https://example.com/pricing }
  priceFrom: { value: "$100 a month for each deployment", unitPrice: 100, unit: deployment, source: https://example.com/pricing }
  freeStart: { value: "14-day trial", source: https://example.com/pricing }
  certifications: { value: "SOC 2 Type II", source: https://example.com/trust }
```

Rules for the schema:

- Each fact has a `source` URL. A fact without a source does not show on the page.
- `unitPrice` and `unit` are optional. The page calculates a total only when `unit` is `deployment` or `environment` (section 5.4).
- Deployz facts do not go in this collection. Read them from `src/lib/site.ts` and the product sources, so that they are the same as on `/llm-info/`.
- The same data feeds the hub table, each product page, `/llms-full.txt` and the sales battle cards (section 8.5). Never copy a fact by hand to a second place.

## 7 Claim rules

These rules are mandatory. They protect readers, Deployz and the relation with other companies.

1. **Primary sources only.** Use the competitor's current documentation, pricing page, security page, changelog or `llms.txt`. Do not use third-party reviews or old blog posts as the only source.
2. **Date every check.** Show "Last checked" on the page and keep it in the data file.
3. **Do not guess.** If a fact is not public, write "Not public" or leave the row out. Never estimate a competitor's price.
4. **Be fair.** Each page says where the competitor is the better choice. Show their real strengths first. Show shared features as equal.
5. **Do not copy text.** Paraphrase. Do not copy screenshots, logos or long quotes.
6. **No invented proof.** No invented customers, switcher quotes, benchmarks or review scores.
7. **No claims about the future of a competitor.** Do not say what a competitor plans, or that a product is "dying" or "outdated".
8. **Two-step check.** One person or agent writes the page. A different person or agent writes the claims report (blog guidelines, section 10). Publish only with zero contradicted or unverifiable claims.
9. **Corrections.** Fix confirmed errors in 5 working days. Record each correction in the data file history (git).
10. **Legal check.** Before the first page that names a product, ask a lawyer to check the template for comparative advertising and trademark rules in the US and the EU.

## 8 Implementation

### 8.1 Code tasks

| # | Task | Files |
| --- | --- | --- |
| 1 | Add the `competitors` collection and schema (section 6) | `src/content.config.ts`, `src/content/competitors/*.yaml` |
| 2 | Add a check script: fail when a published competitor has a fact without a source, or `lastChecked` is older than 120 days; warn at 90 days. Run it in CI and in the release check, like `blog:lint`. Do not put the date check in `astro build`, because an old date must not block an urgent site fix. | `scripts/compare-lint.mjs`, `package.json`, `.github/workflows/` |
| 3 | Add the page routes and a shared comparison layout | `src/pages/compare/index.astro`, `src/pages/compare/[slug].astro`, `src/components/site/compare/*` |
| 4 | Add structured data: `WebPage` with `about` the Deployz `SoftwareApplication`, `BreadcrumbList` (already in `Base.astro`), and `FAQPage` where FAQs show. No `Review` or `AggregateRating` markup. | `src/lib/seo.ts` |
| 5 | Add the pages to `/llms.txt` and `/llms-full.txt`. Today `src/lib/llms.ts` exports blog posts only. | `src/lib/llms.ts`, `src/pages/llms*.ts` |
| 6 | Sitemap `lastmod`: today the script uses the git date of the page source file. Also use the `lastChecked` date of the competitor files that a page reads. | `scripts/sitemap-lastmod.mjs` |
| 7 | Add the pages to the site tests (one `<h1>`, axe, metadata, no placeholder links) | `tests/site.spec.ts` |
| 8 | Links: add a "Compare" group to the footer (hub and build vs buy). Link the hub from `/byoc-deployments/`, `/pricing/`, `/use-cases/` "not a fit" text and `/llm-info/`. Link from the blog posts on BYOC models and cost. | `SiteFooter.astro`, the named pages, blog posts |
| 9 | CTA tracking: give each compare CTA its own `data-cta` value, for example `compare-nuon-signup` and `compare-nuon-readiness`. | compare components |

**Status of tasks 1–9 (3 December 2026):** done in the repository. Task 8 links the hub from the footer (a "Compare" group with the hub and build vs buy), `/byoc-deployments/`, `/pricing/`, the "Not a fit" list on `/use-cases/`, `/llm-info/`, and the blog posts `byoc-vs-self-hosted-vs-single-tenant` and `cost-of-saas-in-customer-aws`. Decisions:

- **Page copy** is in one YAML file for each page in `src/content/compare/`. The competitor facts stay in `src/content/competitors/`. The Deployz column is in `src/lib/compare-facts.ts`. How to add a page: `src/content/compare/README.md`.
- **One route** (`src/pages/compare/[...slug].astro`) builds the hub and the other pages. The rest parameter lets the build leave out the hub until `hub.yaml` has `draft: false`. Production never has an empty hub.
- **FAQPage:** compare pages use `FAQPage` data when they show questions, as task 4 says. `SEO_PLAN.md` (task 7) says not to add `FAQPage` for rich results. The site test allows `FAQPage` only on `/compare/` pages and only with the questions that show. Remove it in `src/lib/seo.ts` if the team prefers the `SEO_PLAN.md` rule.
- **No sources list and no correction line (owner decision, December 2026):** the pages do not have a "Sources" section or the correction line of section 5.1, items 11 and 12. Each competitor fact links to its source in the table cell, with the "Last checked" date at the top of the page.
- **Section links:** section text is plain text. A section can have a `links` list (for example, the hub links to `/byoc-deployments/` and `/compare/build-vs-buy-byoc/`). The hub table headings link to the page of each option. "Build it yourself" links to the build vs buy page.
- **Starting prices:** a price fact with `priceIsMinimum: true` (for example, Omnistrate Starter "starts at $100") shows the example total as "from $500 a month", not as an exact total.
- **Fixtures:** `example-platform.yaml`, `deployz-vs-example-platform.yaml` and the text of `hub.yaml` are fake and stay drafts.

### 8.2 Conflicts with the current site tests

The test "has no editorial markers or unverified claims" in `tests/site.spec.ts` checks the text of each page. Compare pages will fail it in correct cases:

- It rejects "least privilege" and "SOC 2 certified" or "SOC 2 compliant" anywhere on a page. A competitor's real certification or access model can use these words.
- The test "has no placeholder links or internal product-stage words" rejects "beta" and "early access". A competitor feature can be in beta.

Do not weaken these rules for Deployz claims. Change the tests so that they skip the text inside elements marked `data-competitor-fact`, and add a separate test that checks those elements have a source link. Write competitor facts in neutral words where possible ("holds a SOC 2 Type II report", with the source).

### 8.3 Content production

- Use the content engine in the deployz-marketing repository for research and drafts, if it supports this page type. The person who publishes sets `draft: false`, as for blog posts.
- The writer reads the competitor's docs, pricing page and `llms.txt`, and, where a free plan exists, tries the product. Record what was tried and the date.
- The claims report is a separate step with a separate reviewer (section 7, rule 8).

### 8.4 AI answer checks

Add these questions to the monthly AEO check (`SEO_PLAN.md` section 9). Record whether Deployz is named, whether the description is correct, and which page is cited.

1. What are the best BYOC deployment platforms for SaaS vendors?
2. How do I deploy my SaaS into a customer's AWS account without Kubernetes?
3. What are the alternatives to Replicated for an app on AWS?
4. Nuon vs Deployz: which one should I use?
5. Should I build my own BYOC deployment tooling or buy a platform?

Add a short "Compared with other tools" block to `/llm-info/` that links to the hub. Keep it to facts that the compare pages state. Status (3 December 2026): done.

### 8.5 Sales use

Generate a one-page battle card for each competitor from the same data file: best for, not ideal for, three questions to ask the prospect, and the link to the public page. Keep the battle cards in the deployz-marketing repository, not on the public site. Put only verified, public facts in them.

### 8.6 Change monitoring

Competitor facts change often. Check them between the 90-day reviews:

- Each month, check each Tier A pricing page and changelog. The content engine can fetch them and report changes in a diff. A person decides each update.
- Update the page within 10 working days when a competitor changes its price, its clouds or its runtime.
- Update all pages within 10 working days when a Deployz fact changes (price, supported resources, certification). The data model makes this one change in `src/lib/site.ts` for prices.

## 9 Risks

| Risk | Effect | Control |
| --- | --- | --- |
| A fact becomes wrong | Loss of trust, a complaint, AI assistants repeat the error | A source link on each fact, the "Last checked" date, monthly monitoring, 120-day check |
| A competitor complains or threatens legal action | Time and cost | Primary sources, fair tone, legal check of the template, fast corrections |
| Thin pages with little original value | Low ranking, low trust | Build only pages with demand. Each page has a real decision guide and an illustration. |
| Two pages target the same query | They compete in search | One primary query for each page (section 4). Check GSC each quarter. |
| Tests fail for correct competitor facts | Blocked releases or weaker tests | Section 8.2 |
| A competitor answers with its own "vs Deployz" page | They frame the comparison | Publish first with fair content. Answer the same questions on our page. |
| Pages attract poor-fit visitors | Support load, low conversion | Clear "not a fit" lists and the readiness check link |

## 10 Owners

| Role | Work | Name |
| --- | --- | --- |
| Owner | Page list, priorities, final approval | To decide |
| Writer | Drafts and research | To decide (content engine plus a person) |
| Claims reviewer | Claims report for each page | To decide. Not the writer. |
| Developer | Section 8.1 tasks | To decide |
| Legal | Template check (section 7, rule 10) | To decide |

## 11 Roadmap

The `SEO_PLAN.md` roadmap (from 19 November 2026) puts the first comparison page in days 61–90 (about 18 January to 17 February 2027) and more pages in months 4–6. This plan starts the base work earlier, so that the first page can go live at the start of that window.

| Phase | Dates | Work | Done when |
| --- | --- | --- | --- |
| 1. Decide | 3–11 December 2026 | Answer the open decisions in section 12. Get keyword data for each primary query. Collect competitor names from sales notes. | Decisions recorded in this file. Page list fixed. |
| 2. Build the base | 14 December 2026 – 8 January 2027 | Section 8.1 tasks 1–9 and section 8.2. Hub page as a draft. | Build and tests pass. Draft pages render with `noindex`. |
| 3. First page | 11–22 January 2027 | Write `/compare/build-vs-buy-byoc/`. Claims report. Publish. | Page is live, in the sitemap, linked from 3 pages, submitted in GSC. |
| 4. Hub | 25 January – 5 February 2027 | Verified data for each Tier A product. Legal check of the template. Publish the hub. | Hub is live with a source link for each fact. |
| 5. Head-to-head pages | 8 February – 19 March 2027 | Deployz vs Nuon, Deployz vs Alien, Replicated alternatives, Deployz vs Omnistrate. One each 10 working days. | Four pages live. Each has a claims report. |
| 6. Review | April 2027 | First review of GSC, AEO and sales data. Choose pages 7+. | Page list for months 4–6 updated in this file. |
| Ongoing | Monthly and quarterly | Section 8.6 monitoring, 90-day review, AEO check. | No `lastChecked` date older than 120 days. |

**Status of the phases (3 December 2026):**

- Phase 1: the owner approved the four named pages and the publication of all six pages. Items 2 to 6 of section 12 are still open.
- Phases 2 to 5: done before the planned dates. The base, the build vs buy page, the hub and the four named pages are on one branch. Each page has a claims report in `docs/compare-claims/`. All site checks pass. The pages go live when this branch is merged and deployed.
- Phase 6 and ongoing work: not started. Submit the pages in GSC after the deploy.

## 12 Open decisions

The team must decide these items before phase 2.

1. **Products to name.** Approve the first four named pages (section 3.4).
2. **Owners.** Fill in section 10, specially the claims reviewer.
3. **Legal check.** Who does it, and when.
4. **Build vs buy evidence.** Which observations from building Deployz can the page use?
5. **Build vs buy owner.** Confirm that the `/compare/` page is primary for "build vs buy BYOC", and change the brief of blog post 6.
6. **Sales input.** Collect the competitor names that prospects say in calls and emails. Use them to change the priority in section 4.
