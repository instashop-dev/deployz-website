# Claims review: /compare/ hub

- Date: 2026-12-02
- Reviewer: Independent claims agent
- Scope: `src/content/compare/hub.yaml`, `src/content/competitors/{northflank,localops,distr,ryvn,tensor9,flightcontrol,build-it-yourself}.yaml`, the Deployz column in `src/lib/compare-facts.ts`, and the hub claims about Nuon, Alien, Omnistrate and Replicated.
- Merge note (2026-12-03): the build-vs-buy branch and this branch both added `build-it-yourself.yaml`. The merged file keeps the build-vs-buy version, because it has more facts and each has a source. Claims #80 to #88 describe the hub version; `docs/compare-claims/build-vs-buy-byoc.md` reviews the facts that the file now holds.
- Method: We fetched each source URL on 2026-12-02. We read `src/pages/llm-info.astro` for the Deployz facts. A claim is SUPPORTED only if the cited page (or, for hub text, the product's own site) states it.

**Summary: 118 claims. 104 SUPPORTED, 1 CONTRADICTED, 13 UNVERIFIABLE.**

## Claims table

| # | File | Claim | Source | Verdict | Note |
|---|---|---|---|---|---|
| 1 | northflank.yaml | summary: general platform with Customer VPC feature; creates and manages a Kubernetes cluster in each account | https://northflank.com/product/customer-vpc-deployments | SUPPORTED | Page and BYOC requirements doc say this. |
| 2 | northflank.yaml | bestFor: teams on Kubernetes that want one platform for own and customer clouds | https://northflank.com/product/customer-vpc-deployments | SUPPORTED | "Kubernetes-ready app platform", any cloud. |
| 3 | northflank.yaml | bestFor: customers on AWS, Google Cloud, Azure or on-premises | https://northflank.com/product/customer-vpc-deployments | SUPPORTED | All four are listed. |
| 4 | northflank.yaml | notIdealFor: teams that do not want a Kubernetes cluster per account | https://northflank.com/docs/v1/application/bring-your-own-cloud/byoc-and-byok-requirements | SUPPORTED | BYOC and BYOK both use a cluster. |
| 5 | northflank.yaml | clouds: AWS, Google Cloud, Azure, Oracle, Civo, CoreWeave, bare metal, on-premises | https://northflank.com/product/customer-vpc-deployments | SUPPORTED | Exact list on page. |
| 6 | northflank.yaml | runtime: container images from Dockerfile, buildpacks or a registry | https://northflank.com/pricing | SUPPORTED | Dockerfile, Buildpacks, external registries listed. |
| 7 | northflank.yaml | kubernetes: creates and manages a cluster, or imports an existing one | https://northflank.com/docs/v1/application/bring-your-own-cloud/byoc-and-byok-requirements | SUPPORTED | BYOC and BYOK. |
| 8 | northflank.yaml | inCustomerAccount: cluster with node pools, workloads, databases, builds by default; control plane with Northflank | https://northflank.com/security | UNVERIFIABLE | Page confirms cluster, workloads, builds by default and control plane. It does not mention node pools. |
| 9 | northflank.yaml | accessModel: cross-account IAM role or service account (recommended), or encrypted API keys | https://northflank.com/security | SUPPORTED | Both methods stated. |
| 10 | northflank.yaml | approval: on AWS a person creates an IAM role and gives Northflank the role ARN | https://northflank.com/docs/v1/application/bring-your-own-cloud/aws-on-northflank | SUPPORTED | Steps match. |
| 11 | northflank.yaml | updates: gradual rollouts, canary, rollbacks across VPCs; Northflank upgrades the clusters it manages | https://northflank.com/product/customer-vpc-deployments | UNVERIFIABLE | Rollouts, canary and rollbacks are stated. Cluster upgrades are not stated on this page. |
| 12 | northflank.yaml | priceModel: usage-based, billed by the second; Enterprise by contract; cloud bills infrastructure | https://northflank.com/pricing | SUPPORTED | Stated. |
| 13 | northflank.yaml | priceFrom: $0.02083 per managed node vCPU-hour; memory, storage, network not billed | https://northflank.com/pricing | SUPPORTED | Exact. Note: GPUs are billed at $1.00 per GB VRAM a month. |
| 14 | northflank.yaml | freeStart: Sandbox with one BYOC cluster, up to 12 vCPU and 48 GB | https://northflank.com/pricing | SUPPORTED | Exact. Note: Sandbox needs a valid payment method. |
| 15 | northflank.yaml | certifications: SOC 2 Type 2 and ISO 27001 | https://northflank.com/security | SUPPORTED | Both stated. |
| 16 | localops.yaml | summary: internal developer platform; managed Kubernetes with Prometheus, Loki, Grafana per environment | https://localops.co/llms.txt, https://docs.localops.co/howitworks | SUPPORTED | Both pages. |
| 17 | localops.yaml | bestFor: developer platform with built-in monitoring for own and customer clouds | https://docs.localops.co/howitworks | SUPPORTED | Stated. |
| 18 | localops.yaml | bestFor: customers on AWS, Google Cloud or Azure | https://localops.co/llms.txt | SUPPORTED | Stated. |
| 19 | localops.yaml | notIdealFor: teams that do not want Kubernetes and a monitoring stack per environment | https://docs.localops.co/howitworks | SUPPORTED | Each environment has both. |
| 20 | localops.yaml | clouds: AWS, Google Cloud, Azure | https://localops.co/llms.txt | SUPPORTED | Stated. |
| 21 | localops.yaml | runtime: Docker containers from Git and Dockerfile, or a Helm chart | https://docs.localops.co/howitworks | UNVERIFIABLE | Cited page says Docker containers from a Git branch. It does not mention Dockerfile or Helm. Helm is on https://docs.localops.co/environment/services/helm-charts.md. |
| 22 | localops.yaml | kubernetes: creates and manages a cluster in each environment (EKS on AWS) | https://docs.localops.co/howitworks | SUPPORTED | Stated. |
| 23 | localops.yaml | inCustomerAccount: VPC, managed Kubernetes, compute, Prometheus/Loki/Grafana; databases etc. only when declared | https://docs.localops.co/accounts/aws.md | UNVERIFIABLE | Cited page confirms VPC, EKS, EC2 and declared dependencies. It does not mention Prometheus, Loki or Grafana (howitworks does). |
| 24 | localops.yaml | accessModel: cross-account role via OIDC, temporary credentials, no static keys | https://docs.localops.co/environment/security.md | SUPPORTED | "never holds static AWS access keys". |
| 25 | localops.yaml | approval: admin launches a CloudFormation stack from a LocalOps link; creates OIDC provider, role, policy | https://docs.localops.co/accounts/aws.md | SUPPORTED | Stated. |
| 26 | localops.yaml | updates: each commit builds and rolls out; rollback from console | https://docs.localops.co/use-cases/byoc | SUPPORTED | Stated (with auto-deploy on). |
| 27 | localops.yaml | priceModel: pay as you go by vCPU-hour and GB-hour; support plans; cloud bills infrastructure | https://localops.co/pricing | SUPPORTED | Stated. |
| 28 | localops.yaml | priceFrom: $0.0145834 vCPU-hour, $0.0076389 GB-hour; Priority $399, VIP $899 | https://localops.co/pricing | SUPPORTED | Exact. |
| 29 | localops.yaml | freeStart: 8,760 vCPU-hours and 17,520 GB-hours free each month; no card | https://localops.co/pricing | SUPPORTED | Exact. Note: pricing page now shows a SOC 2 badge. |
| 30 | distr.yaml | summary: open source; agent installs Compose or Helm; license keys and private registry | https://distr.sh | SUPPORTED | Stated. |
| 31 | distr.yaml | bestFor: Compose or Helm to customer clouds, on-premises, air-gapped | https://distr.sh | SUPPORTED | Stated. |
| 32 | distr.yaml | bestFor: open-source tool that teams can host themselves | https://distr.sh/pricing/ | SUPPORTED | Community Edition is open source; table shows "Self-hosted". |
| 33 | distr.yaml | notIdealFor: teams that want the platform to create cloud infrastructure per customer | https://distr.sh/docs/controllers/docker-controller/ | SUPPORTED | Agent needs an existing host with Docker. No infrastructure creation is described. |
| 34 | distr.yaml | clouds: VPCs, GovCloud, on-premises, air-gapped; Docker, Kubernetes, VMs, bare metal | https://distr.sh | SUPPORTED | Stated. |
| 35 | distr.yaml | runtime: Compose files, Helm charts, other OCI artifacts | https://distr.sh/docs/ | SUPPORTED | Exact. |
| 36 | distr.yaml | kubernetes: No; Docker agent needs only Docker and Compose; Kubernetes agent for Helm | https://distr.sh/docs/controllers/docker-controller/ | UNVERIFIABLE | Cited page confirms Docker requirement. The Kubernetes agent for Helm is on https://distr.sh/docs/controllers/, not on the cited page. |
| 37 | distr.yaml | inCustomerAccount: one open-source agent per target, as a container or in the cluster | https://distr.sh/docs/controllers/ | UNVERIFIABLE | Page says controllers run in customer environments. It does not say "open-source", "as a container" or one per target. |
| 38 | distr.yaml | accessModel: outbound-only agent over HTTPS; Distr never connects in | https://distr.sh/docs/controllers/security/ | SUPPORTED | Exact. |
| 39 | distr.yaml | approval: a person with host or cluster access runs one install command | https://distr.sh/docs/controllers/docker-controller/ | SUPPORTED | Single command; needs Docker access. |
| 40 | distr.yaml | updates: history and rollbacks on all plans; automatic updates on Business | https://distr.sh/pricing/ | UNVERIFIABLE | History and rollbacks on all plans: yes. The pricing table has no "automatic updates" row. |
| 41 | distr.yaml | priceModel: by internal users and customer orgs; Enterprise flat yearly | https://distr.sh/pricing/ | SUPPORTED | Stated. |
| 42 | distr.yaml | priceFrom: Pro $80/month, Business $160/month, Enterprise from $59,000/year | https://distr.sh/pricing/ | SUPPORTED | Exact. |
| 43 | distr.yaml | freeStart: free open-source Community Edition, self-hosted | https://distr.sh/pricing/ | SUPPORTED | Stated. |
| 44 | ryvn.yaml | summary: product in customer clouds or on-premises; each environment a Kubernetes cluster with agent | https://ryvn.ai/docs/guides/environments.md | SUPPORTED | Stated. |
| 45 | ryvn.yaml | bestFor: large or regulated customers on AWS, Google Cloud, Azure, on-premises | https://ryvn.ai/pricing | SUPPORTED | "Fortune 100 and regulated industries". |
| 46 | ryvn.yaml | bestFor: Helm and Terraform, release channels and customer approvals | https://ryvn.ai/pricing | SUPPORTED | Stated. |
| 47 | ryvn.yaml | notIdealFor: no Kubernetes cluster wanted | https://ryvn.ai/docs/guides/environments.md | SUPPORTED | Environment is a cluster. |
| 48 | ryvn.yaml | clouds: AWS, Google Cloud, Azure, on-premises | https://ryvn.ai/pricing | SUPPORTED | Stated. |
| 49 | ryvn.yaml | runtime: Helm charts and Terraform modules | https://ryvn.ai/pricing | SUPPORTED | "Helm and Terraform deployments". |
| 50 | ryvn.yaml | kubernetes: Yes; creates EKS/GKE/AKS or connects an existing cluster | https://ryvn.ai/docs/guides/environments.md | UNVERIFIABLE | Cited page lists EKS/GKE/AKS. It does not mention existing clusters (https://ryvn.ai/docs/provision/existing-cluster.md does). |
| 51 | ryvn.yaml | inCustomerAccount: cluster with dedicated networking and agent | https://ryvn.ai/docs/guides/environments.md | SUPPORTED | Stated. |
| 52 | ryvn.yaml | accessModel: pull-based, outbound only; cloud access optional via customer role | https://ryvn.ai/docs/provision/existing-cluster.md | SUPPORTED | Stated. |
| 53 | ryvn.yaml | approval: optional; a customer user approves each deployment after a preview | https://ryvn.ai/docs/guides/deployment-approvals.md | UNVERIFIABLE | Page says approval is a setting (requireApproval) and customer stacks require it. It does not mention a preview. |
| 54 | ryvn.yaml | updates: release channels, maintenance window per customer, rollback | https://ryvn.ai/docs/support/faq.md | SUPPORTED | All three stated. |
| 55 | ryvn.yaml | priceModel: Starter and Custom through sales; no public price | https://ryvn.ai/pricing | SUPPORTED | No prices shown. |
| 56 | ryvn.yaml | certifications: SOC 2 Type II | https://ryvn.ai/pricing | SUPPORTED | "SOC 2 Type II certified". |
| 57 | tensor9.yaml | summary: compiles existing stack per target; maps managed services | https://docs.tensor9.com/byoc/fundamentals/how-tensor9-works.md | SUPPORTED | Stated. |
| 58 | tensor9.yaml | bestFor: large existing stack across many clouds or on-premises | https://www.tensor9.com/product-byoc/ | SUPPORTED | Existing stack, multi-cloud and on-prem. "Large" is our judgment. |
| 59 | tensor9.yaml | bestFor: regulated customers that control access and windows | https://www.tensor9.com/product-byoc/ | SUPPORTED | Stated. |
| 60 | tensor9.yaml | notIdealFor: small teams that want a public price and no sales call | https://tensor9.com/pricing | SUPPORTED | No public price. |
| 61 | tensor9.yaml | clouds: AWS, Google Cloud, Azure, customer Kubernetes, on-premises | https://docs.tensor9.com/byoc/fundamentals/how-tensor9-works.md | UNVERIFIABLE | Cited page lists the first four only. On-premises is on https://www.tensor9.com/product-byoc/. |
| 62 | tensor9.yaml | runtime: Terraform/OpenTofu, CloudFormation, Kubernetes/Helm, Compose, compiled per target | https://docs.tensor9.com/byoc/fundamentals/how-tensor9-works.md | SUPPORTED | Exact. |
| 63 | tensor9.yaml | kubernetes: No; works without Kubernetes | https://www.tensor9.com/product-byoc/ | SUPPORTED | "works without Kubernetes too". |
| 64 | tensor9.yaml | inCustomerAccount: a Tensor9 appliance | https://docs.tensor9.com/byoc/fundamentals/how-tensor9-works.md | SUPPORTED | Stated. |
| 65 | tensor9.yaml | accessModel: outbound only; **no standing access**; read-only by default; elevated access time-limited with approval | https://docs.tensor9.com/byoc/fundamentals/security-model.md | CONTRADICTED | Page says "Steady-state access is read-only". So read-only standing access exists. "No standing access" is wrong. |
| 66 | tensor9.yaml | approval: customer sets windows, approvals, access scope | https://www.tensor9.com/product-byoc/ | SUPPORTED | Exact. |
| 67 | tensor9.yaml | updates: follow vendor release cycle, in customer windows | https://www.tensor9.com/product-byoc/ | UNVERIFIABLE | Page says vendor pushes updates and customers set windows. It does not say "release cycle". |
| 68 | tensor9.yaml | priceModel: subscription, no public price | https://tensor9.com/pricing | SUPPORTED | Stated. |
| 69 | tensor9.yaml | freeStart: first onboarding week free, no contract | https://tensor9.com/pricing | SUPPORTED | "Week 1 is free", "No contract required to start". |
| 70 | tensor9.yaml | certifications: SOC 2 Type II | https://docs.tensor9.com/byoc/fundamentals/security-model.md | SUPPORTED | Stated. |
| 71 | flightcontrol.yaml | summary: own AWS accounts, ECS Fargate or EC2; Ravion successor | https://www.flightcontrol.dev/llms.txt, https://www.flightcontrol.dev/pricing | SUPPORTED | Ravion is named on the pricing page. |
| 72 | flightcontrol.yaml | bestFor: own app in own AWS account, deploys from Git | https://www.flightcontrol.dev/llms.txt | SUPPORTED | Stated. |
| 73 | flightcontrol.yaml | notIdealFor: deploy into each customer's account | https://www.flightcontrol.dev/llms.txt | SUPPORTED | Only "your own AWS account". |
| 74 | flightcontrol.yaml | clouds: AWS, user's own accounts | https://www.flightcontrol.dev/llms.txt | SUPPORTED | Stated. |
| 75 | flightcontrol.yaml | runtime: ECS (Fargate or EC2), Lambda, static sites | https://www.flightcontrol.dev/docs/concepts/services | SUPPORTED | Stated. |
| 76 | flightcontrol.yaml | accessModel: assumed IAM role created by CloudFormation | https://www.flightcontrol.dev/docs/security | SUPPORTED | Stated. |
| 77 | flightcontrol.yaml | priceModel: monthly plan plus fee per extra service; AWS bills infrastructure | https://www.flightcontrol.dev/pricing | SUPPORTED | Stated. |
| 78 | flightcontrol.yaml | priceFrom: free single-user plan; Starter $97/month with 5 services | https://www.flightcontrol.dev/pricing | SUPPORTED | Exact. |
| 79 | flightcontrol.yaml | certifications: SOC 2 Type II compliant | https://www.flightcontrol.dev/docs/security | SUPPORTED | Exact. |
| 80 | build-it-yourself.yaml | summary: team writes templates, access, updates; no tool fee | https://aws.amazon.com/cloudformation/pricing/ | SUPPORTED | No CloudFormation charge. Rest is a description of the option. |
| 81 | build-it-yourself.yaml | bestFor: one or two installs, engineers who know AWS | (judgment) | SUPPORTED | Fair opinion; no factual claim about a third party. |
| 82 | build-it-yourself.yaml | bestFor: resources or clouds that no platform supports | (judgment) | SUPPORTED | Fair opinion. |
| 83 | build-it-yourself.yaml | notIdealFor: small teams that do not want to maintain tooling | (judgment) | SUPPORTED | Fair opinion. |
| 84 | build-it-yourself.yaml | clouds: Terraform providers for AWS, Azure, Google Cloud and many more | https://developer.hashicorp.com/terraform/intro | SUPPORTED | Stated. |
| 85 | build-it-yourself.yaml | runtime: e.g. ECS, EKS, EC2 | https://docs.aws.amazon.com/decision-guides/latest/containers-on-aws-how-to-choose/choosing-aws-container-service.html | SUPPORTED | All three covered. |
| 86 | build-it-yourself.yaml | kubernetes: ECS runs containers without Kubernetes | same as #85 | SUPPORTED | ECS is the AWS-native orchestrator, "prefer not to manage a Kubernetes control plane". |
| 87 | build-it-yourself.yaml | accessModel: cross-account role that the customer creates and you assume | https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_aws-accounts.html | SUPPORTED | Mechanism matches. Note: this page covers accounts you own; the third-party page fits better. |
| 88 | build-it-yourself.yaml | approval: customer creates a stack from your template in their console | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cfn-console-create-stack.html | SUPPORTED | Console steps described. |
| 89 | build-it-yourself.yaml | updates: your team runs updates and rollbacks as stack updates | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks.html | SUPPORTED | Updates, change sets and rollback described. |
| 90 | build-it-yourself.yaml | priceModel: no tool fee for AWS resource types; AWS bills resources | https://aws.amazon.com/cloudformation/pricing/ | SUPPORTED | Stated. |
| 91 | compare-facts.ts / hub.yaml | Deployz: AWS only; Deployz supports AWS only | src/pages/llm-info.astro (/llm-info/) | SUPPORTED | "AWS only. No other clouds, no on-premises, no Kubernetes". |
| 92 | compare-facts.ts / hub.yaml | Deployz: Amazon ECS on Fargate; no Kubernetes; does not deploy Kubernetes apps | /llm-info/ | SUPPORTED | ECS on Fargate; "Kubernetes or serverless apps" not supported. |
| 93 | compare-facts.ts / hub.yaml | Deployz: one Linux x86-64 container image | /llm-info/ | SUPPORTED | Stated. |
| 94 | hub.yaml | Deployz: no GPU workloads | /llm-info/ | SUPPORTED | "GPU workloads or ARM64 images" not supported. |
| 95 | compare-facts.ts / hub.yaml | Deployz: customer approves a CloudFormation connector in their AWS console; install link shows resources, AWS cost estimate, IAM actions | /llm-info/ | SUPPORTED | Stated. |
| 96 | compare-facts.ts | Deployz: dedicated VPC, ECS on Fargate, load balancer, optional resources, connector | /llm-info/ | SUPPORTED | Dedicated network, ECS behind ALB, connector stack. |
| 97 | compare-facts.ts | Deployz: outbound-only connector over HTTPS, no access keys, no inbound connections | /llm-info/ | SUPPORTED | Stated. |
| 98 | compare-facts.ts | Deployz: vendor starts each update and can roll back, in dashboard or API | /llm-info/ | SUPPORTED | Stated. |
| 99 | compare-facts.ts / hub.yaml | Deployz: public price, BASE_PRICE plus ENVIRONMENT_PRICE per billable environment | /llm-info/, src/lib/site.ts | SUPPORTED | Same constants used on /llm-info/ and /pricing/. |
| 100 | compare-facts.ts | Deployz: free evaluation, no card, no time limit | /llm-info/ | SUPPORTED | Stated. |
| 101 | compare-facts.ts / hub.yaml | Deployz: not SOC 2 or ISO 27001 certified; SOC 2 Type II examination planned | /llm-info/ | SUPPORTED | Exact. |
| 102 | hub.yaml | description: compare Deployz, Nuon, Alien, Omnistrate, Replicated and more, or build it yourself | competitor list in hub.yaml | SUPPORTED | All are BYOC or distribution tools per their sites. |
| 103 | hub.yaml | shortAnswer: Alien, Nuon, Northflank, Omnistrate, Ryvn, Tensor9 fit more clouds or enterprise controls | https://docs.nuon.co/platform-support/introduction.md, https://alien.dev/llms.txt, https://omnistrate.com | SUPPORTED | Each supports AWS, Azure and Google Cloud (and more), with approvals or similar controls. |
| 104 | hub.yaml | shortAnswer: Distr and Replicated fit apps installed from Helm charts or Docker Compose | https://docs.replicated.com/llms.txt | UNVERIFIABLE | Distr: both. Replicated docs do not mention Docker Compose; Replicated is Helm/Kubernetes-based. |
| 105 | hub.yaml | Azure, Google Cloud or on-premises: Alien, Nuon, Northflank, Omnistrate, Ryvn, Tensor9 | https://alien.dev/llms.txt, https://docs.nuon.co/platform-support/introduction.md, https://omnistrate.com | SUPPORTED | Nuon: AWS, Azure, GCP (no on-prem stated). Others also list on-prem. |
| 106 | hub.yaml | Helm on Kubernetes: Northflank, LocalOps, Nuon, Ryvn, Replicated | https://northflank.com/docs/v1/application/databases-and-persistence/create-a-custom-addon-type, https://docs.localops.co/environment/services/helm-charts.md, https://docs.nuon.co/guides/helm-chart-components.md, https://ryvn.ai/pricing, https://docs.replicated.com/llms.txt | SUPPORTED | Note: Northflank deploys Helm only as custom addons in BYOC clusters. |
| 107 | hub.yaml | Customers install themselves, also on-prem or air-gapped: Distr or Replicated | https://distr.sh, https://docs.replicated.com/llms.txt | SUPPORTED | Both state customer installs and air-gap support. |
| 108 | hub.yaml | Large existing SaaS stack in many targets: Tensor9 or Omnistrate | https://www.tensor9.com/product-byoc/, https://omnistrate.com | SUPPORTED | Both start from an existing stack and list many targets. |
| 109 | hub.yaml | One or two installs and AWS engineers: build it yourself | (judgment) | SUPPORTED | Fair opinion. |
| 110 | hub.yaml | "The build vs buy page lists the parts that you must write and maintain" | src/content/compare/ | UNVERIFIABLE | No build vs buy page exists in this branch (only hub.yaml and deployz-vs-example-platform.yaml). |
| 111 | hub.yaml | "read our page about BYOC deployments on AWS" | src/pages/byoc-deployments.astro | SUPPORTED | Page exists. Merge (2026-12-03): the text is now a real link to /byoc-deployments/ under the section. |
| 112 | hub.yaml | FAQ: Alien, Distr, Nuon, Tensor9 have options without Kubernetes | https://alien.dev/llms.txt, https://distr.sh/docs/controllers/docker-controller/, https://docs.nuon.co/llms.txt, https://www.tensor9.com/product-byoc/ | SUPPORTED | Alien: Linux machines and cloud workers. Nuon: Terraform, EC2 and Lambda templates. |
| 113 | hub.yaml | FAQ: Northflank, LocalOps, Ryvn, Replicated use a Kubernetes cluster | Northflank BYOC doc, LocalOps howitworks, Ryvn environments, https://docs.replicated.com/llms.txt | SUPPORTED | Replicated Embedded Cluster ships Kubernetes; KOTS and Helm use existing clusters. |
| 114 | hub.yaml | FAQ: Deployz, Alien, Distr, LocalOps, Northflank, Omnistrate, Replicated show prices | https://alien.dev/pricing, https://distr.sh/pricing/, https://localops.co/pricing, https://northflank.com/pricing, https://omnistrate.com/pricing, https://www.replicated.com/pricing | SUPPORTED | Alien $450/deployment; Omnistrate Starter $100/active deployment; Replicated $2,000/month plus $50/license. |
| 115 | hub.yaml | FAQ: Ryvn and Tensor9 do not show prices | https://ryvn.ai/pricing, https://tensor9.com/pricing | SUPPORTED | No prices. Note: Nuon (https://nuon.co/pricing) also shows no price but is not named. |
| 116 | hub.yaml | FAQ: Flightcontrol deploys into your own accounts, not customers' | https://www.flightcontrol.dev/llms.txt | SUPPORTED | Stated. |
| 117 | hub.yaml | criteria: some tools create Kubernetes and a monitoring stack; others only app services and an agent | LocalOps howitworks; Distr controllers | SUPPORTED | LocalOps vs Distr/Tensor9. |
| 118 | hub.yaml | criteria: prices per deployment, per vCPU-hour, per license or by contract | Alien, Omnistrate, Northflank, LocalOps, Replicated, Ryvn pricing pages | SUPPORTED | Each unit exists. |

## Required fixes

1. **#65 tensor9.yaml accessModel (CONTRADICTED).** Rewrite: "Outbound connections only. Read-only access in steady state. Elevated access is time-limited and needs customer approval."
2. **#8 northflank.yaml inCustomerAccount.** Remove "with its node pools". Rewrite: "A Kubernetes cluster, the workloads, the databases and, by default, the builds. The control plane stays with Northflank."
3. **#11 northflank.yaml updates.** Remove the second sentence, or cite a Northflank page that says it upgrades the clusters. Rewrite: "Gradual rollouts, canary releases and rollbacks across customer VPCs."
4. **#21 localops.yaml runtime.** Rewrite: "Docker containers built from a Git repository, or a Helm chart". Change source to https://docs.localops.co/environment/services/helm-charts.md (and keep howitworks for the Git part), or put both URLs in the comment.
5. **#23 localops.yaml inCustomerAccount.** Keep the value. Change source to https://docs.localops.co/howitworks (it names Prometheus, Loki and Grafana), or remove the monitoring part if only accounts/aws.md stays as source.
6. **#36 distr.yaml kubernetes.** Change source to https://distr.sh/docs/controllers/ (it names both the Docker and the Kubernetes controllers). Or rewrite: "No. The Docker agent needs only Docker and Docker Compose on the host."
7. **#37 distr.yaml inCustomerAccount.** Rewrite: "One Distr deployment agent for each target: a Docker agent on the host or a Kubernetes agent in the cluster."
8. **#40 distr.yaml updates.** Rewrite: "Deployment history and rollbacks on all plans." Add automatic updates only with a source that says which plan has them.
9. **#50 ryvn.yaml kubernetes.** Change source to https://ryvn.ai/docs/provision/existing-cluster.md, or rewrite: "Yes. An environment is a Kubernetes cluster: Ryvn creates EKS, GKE or AKS."
10. **#53 ryvn.yaml approval.** Rewrite: "A customer user can approve each deployment in the customer portal before it runs." Do not say "optional" or "after a preview" unless a page says so (pricing page says "approvals and diffs").
11. **#61 tensor9.yaml clouds.** Change source to https://www.tensor9.com/product-byoc/, or rewrite: "AWS, Google Cloud, Azure and a customer Kubernetes cluster".
12. **#67 tensor9.yaml updates.** Rewrite: "The vendor pushes updates from one place. Each customer sets its maintenance windows."
13. **#104 hub.yaml shortAnswer.** Rewrite: "Distr and Replicated fit apps that customers install themselves: Distr from Docker Compose or Helm charts, Replicated from Helm charts on Kubernetes."
14. **#110 hub.yaml "build vs buy page".** Publish the build vs buy page before the hub, or remove the sentence. Rewrite: "You have one or two customer installs and engineers who know AWS: build it yourself with CloudFormation or Terraform."

### Optional (not errors)

- #115: add Nuon to "do not show a price" for a complete list: "Nuon, Ryvn and Tensor9 do not."
- #14: add "A payment method is needed" to the Northflank Sandbox fact.
- #29: LocalOps pricing page now shows an "AICPA SOC 2" badge. Check again if a certifications fact is added later.
- #87: use https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html as the source, because customer accounts are owned by a third party.

## Round 2

- Date: 2026-12-02
- Reviewer: Independent claims agent
- Scope: the claims that changed after round 1. We read the current files and fetched each new or changed source again today.

**Final counts: 117 claims (claim #110 was removed). 113 SUPPORTED, 0 CONTRADICTED, 4 UNVERIFIABLE.**

| # | File | New claim | Source | Verdict | Note |
|---|---|---|---|---|---|
| 8 | northflank.yaml | inCustomerAccount: cluster, workloads, databases, builds by default; control plane with Northflank | https://northflank.com/security | SUPPORTED | "Node pools" removed. |
| 11 | northflank.yaml | updates: gradual rollouts, canary releases and rollbacks across customer VPCs | https://northflank.com/product/customer-vpc-deployments | SUPPORTED | Exact. |
| 21 | localops.yaml | runtime: Docker containers built from a Git repository, or a Helm chart | https://docs.localops.co/environment/services/helm-charts.md | UNVERIFIABLE | New source supports the Helm part only. It does not mention Git or Docker builds. Git builds are on https://docs.localops.co/howitworks, which does not mention Helm. |
| 23 | localops.yaml | inCustomerAccount: VPC, Kubernetes, compute, Prometheus/Loki/Grafana; databases, caches, queues only when declared | https://docs.localops.co/howitworks | UNVERIFIABLE | New source supports everything except the last sentence. The "only when the app declares them" part is on https://docs.localops.co/accounts/aws.md. |
| 36 | distr.yaml | kubernetes: No; Docker agent needs only Docker and Docker Compose; Kubernetes agent for Helm | https://distr.sh/docs/controllers/ | UNVERIFIABLE | New source supports the Kubernetes agent for Helm and "any Linux host". It does not state the Docker and Compose requirement (the docker-controller page does). |
| 37 | distr.yaml | inCustomerAccount: one agent per target, Docker agent on host or Kubernetes agent in cluster | https://distr.sh/docs/controllers/ | SUPPORTED | "Every deployment target runs a specific controller version". |
| 40 | distr.yaml | updates: history and rollbacks on all plans | https://distr.sh/pricing/ | SUPPORTED | Exact. |
| 50 | ryvn.yaml | kubernetes: environment is a cluster; Ryvn creates EKS, GKE or AKS, or connects an existing cluster | https://ryvn.ai/docs/provision/existing-cluster.md | UNVERIFIABLE | New source supports "connects an existing cluster" and "clusters Ryvn provisions". It does not name EKS, GKE or AKS (environments.md does). |
| 53 | ryvn.yaml | approval: optional; a customer user can approve each deployment before it runs | https://ryvn.ai/docs/guides/deployment-approvals.md | SUPPORTED | requireApproval is a setting; customer users can approve. |
| 61 | tensor9.yaml | clouds: AWS, Google Cloud, Azure, customer Kubernetes cluster | https://docs.tensor9.com/byoc/fundamentals/how-tensor9-works.md | SUPPORTED | Exact. bestFor still says on-premises; that is supported by https://www.tensor9.com/product-byoc/. |
| 65 | tensor9.yaml | accessModel: outbound only; read-only in steady state; elevated access time-limited with approval | https://docs.tensor9.com/byoc/fundamentals/security-model.md | SUPPORTED | Was CONTRADICTED. Now matches the page. |
| 67 | tensor9.yaml | updates: vendor pushes updates from one place; each customer sets its maintenance windows | https://www.tensor9.com/product-byoc/ | SUPPORTED | Stated. |
| 87 | build-it-yourself.yaml | accessModel: cross-account role that the customer creates and you assume | https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html | SUPPORTED | "assuming a role that you create in your AWS account". |
| 104 | hub.yaml | shortAnswer: Distr and Replicated fit apps that customers install themselves | https://distr.sh, https://docs.replicated.com/llms.txt | SUPPORTED | Both state customer installs. |
| 110 | hub.yaml | build vs buy page sentence | n/a | REMOVED | Sentence deleted. |
| 115 | hub.yaml | FAQ: Nuon, Ryvn and Tensor9 do not show prices | https://nuon.co/pricing, https://ryvn.ai/pricing, https://tensor9.com/pricing | SUPPORTED | No prices on the three pages. |

### Required fixes (round 2)

1. **#21 localops.yaml runtime.** Use the part that the source supports. Rewrite: "Docker containers or a Helm chart" with source https://docs.localops.co/environment/services/helm-charts.md. Or rewrite: "Docker containers built from a Git branch" with source https://docs.localops.co/howitworks.
2. **#23 localops.yaml inCustomerAccount.** Rewrite: "A VPC, a managed Kubernetes cluster, compute servers and volumes, and Prometheus, Loki and Grafana" with source https://docs.localops.co/howitworks.
3. **#36 distr.yaml kubernetes.** Rewrite: "No. The Docker agent runs Docker Compose apps on any Linux host. A Kubernetes agent is available for Helm" with source https://distr.sh/docs/controllers/.
4. **#50 ryvn.yaml kubernetes.** Rewrite: "Yes. Ryvn deploys into a Kubernetes cluster: one that Ryvn provisions, or one that you already run" with source https://ryvn.ai/docs/provision/existing-cluster.md.

### Out of scope

- New untracked files are in the branch: `src/content/competitors/{alien,nuon,omnistrate,replicated}.yaml`. This review did not check their facts. The hub claims about these products were checked against their own sites in round 1.

## Round 3

- Date: 2026-12-02
- Reviewer: Independent claims agent
- Scope: the four claims that changed after round 2. We read the current files and fetched each source again today. The files `src/content/competitors/{alien,nuon,omnistrate,replicated}.yaml` are temporary local stubs for a build test. They are not part of the page, and this review ignores them.

**Final counts: 117 claims. 116 SUPPORTED, 0 CONTRADICTED, 1 UNVERIFIABLE.**

| # | File | New claim | Source | Verdict | Note |
|---|---|---|---|---|---|
| 21 | localops.yaml | runtime: Docker containers or a Helm chart | https://docs.localops.co/environment/services/helm-charts.md | UNVERIFIABLE | The page supports the Helm part ("pick Helm chart as the Source"). It does not mention Docker containers or images. The round-2 rewrite was wrong; the error is ours. |
| 23 | localops.yaml | inCustomerAccount: VPC, managed Kubernetes cluster, compute servers and volumes, Prometheus, Loki and Grafana | https://docs.localops.co/howitworks | SUPPORTED | All four items are listed on the page. |
| 36 | distr.yaml | kubernetes: No; Docker agent runs Compose apps on any Linux host; Kubernetes agent for Helm | https://distr.sh/docs/controllers/ | SUPPORTED | "manages Docker Compose deployments on any Linux host"; "manages Helm chart deployments in Kubernetes clusters". |
| 50 | ryvn.yaml | kubernetes: Yes; a cluster that Ryvn provisions, or one that you already run | https://ryvn.ai/docs/provision/existing-cluster.md | SUPPORTED | "deploy into a Kubernetes cluster you already run instead of provisioning one for you". |

### Required fixes (round 3)

1. **#21 localops.yaml runtime.** No single LocalOps page that we checked names both Docker containers and Helm charts. Use one of these:
   - Value "Docker containers built from a Git branch", source https://docs.localops.co/howitworks. Helm support stays in the hub text (claim #106).
   - Value "A Helm chart or a pre-built Docker image", source https://docs.localops.co/environment/services/helm-charts.md for Helm. Add a YAML comment that names https://docs.localops.co/environment/services/docker.md for the Docker part. Use this only if the plan allows a second URL in a comment.
   - Value "A Helm chart", source https://docs.localops.co/environment/services/helm-charts.md.

## Round 4

- Date: 2026-12-02
- Reviewer: Independent claims agent
- Scope: claim #21 only. We read the current file and fetched the source again today.

**Final counts: 117 claims. 117 SUPPORTED, 0 CONTRADICTED, 0 UNVERIFIABLE.**

| # | File | New claim | Source | Verdict | Note |
|---|---|---|---|---|---|
| 21 | localops.yaml | runtime: Docker containers built from a Git branch | https://docs.localops.co/howitworks | SUPPORTED | "All your code is run as docker containers"; a commit pushed to the configured branch is "built & deployed". |

No required fixes remain.
