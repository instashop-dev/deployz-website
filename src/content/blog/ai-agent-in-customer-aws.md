---
title: "Deploying an AI agent in a customer's AWS account: credentials and model calls"
seoTitle: "AI agent in a customer's AWS account: credentials and models"
description: "How an AI agent in a customer's AWS account should get AWS access, where its model API key lives, and what each model call sends out of the account."
summary: "Give the agent an IAM role, not access keys, for AWS access. Keep the model credential as a runtime secret in the customer's account, and say where prompts go: to Amazon Bedrock under an IAM role, or to an external model API under a key."
slug: "ai-agent-in-customer-aws"
category: "Guides"
draft: false
author: "Team Deployz"
pubDate: 2026-12-15
cta: "docs"
keyTakeaways:
  - "Give the agent an IAM task role for AWS access. AWS guidance is to use temporary role credentials, not access keys in application files."
  - "With Amazon Bedrock the agent's role is the model credential; with an external model API, the prompt and the key go to that provider."
  - "With Deployz today, the application role boundary has no Bedrock grant and custom IAM isn't provided, so plan for an external model API with a key."
  - "Keep the model key a runtime secret, not a build variable: a Dockerfile that copies a build value records it in the release image."
sources:
  - title: "Amazon ECS task IAM role"
    url: "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-iam-roles.html"
    publisher: "AWS"
  - title: "Security best practices in IAM"
    url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
    publisher: "AWS"
  - title: "Manage access keys for IAM users"
    url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_access-keys.html"
    publisher: "AWS"
  - title: "Pass Secrets Manager secrets through Amazon ECS environment variables"
    url: "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/secrets-envvar-secrets-manager.html"
    publisher: "AWS"
  - title: "Data protection (Amazon Bedrock)"
    url: "https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html"
    publisher: "AWS"
  - title: "Request access to models (Amazon Bedrock)"
    url: "https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html"
    publisher: "AWS"
  - title: "Identity-based policy examples for Amazon Bedrock"
    url: "https://docs.aws.amazon.com/bedrock/latest/userguide/security_iam_id-based-policy-examples.html"
    publisher: "AWS"
  - title: "Cross-Region inference (Amazon Bedrock)"
    url: "https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html"
    publisher: "AWS"
  - title: "Monitor model invocation using CloudWatch Logs and Amazon S3"
    url: "https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html"
    publisher: "AWS"
  - title: "Data controls in the OpenAI platform"
    url: "https://developers.openai.com/api/docs/guides/your-data"
    publisher: "OpenAI"
  - title: "Is my data used for model training?"
    url: "https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training"
    publisher: "Anthropic"
related:
  - "ai-app-customer-cloud-data-privacy"
  - "aws-access-in-customer-account"
---

When your AI agent runs in a customer's AWS account, give it an IAM role for AWS access instead of access keys. Store the model credential as a runtime secret in the customer's account. Then tell the customer exactly where each prompt goes: to Amazon Bedrock under an IAM role, or to an external model API under a key. An agent that calls an external model API sends the prompt and the key to that provider, so running in the customer's account does not keep the model call there.

In this article, an AI agent is an application that sends prompts to a language model and acts on the results, running as a container in the customer's account. For the wider data map (documents, embeddings, logs and agent permissions), read [how to map where an AI application's data travels](/blog/ai-app-customer-cloud-data-privacy/).

## Which credentials does an AI agent need in a customer's account?

An agent in a customer's account needs three credentials. Each one answers a different question for the customer:

| Credential | What it allows | Where it lives |
| --- | --- | --- |
| AWS access for the agent | The agent's code calls AWS services | An IAM role attached to the agent's task |
| Model credential | The agent calls a model | An IAM role (Amazon Bedrock) or an API key (external model API) |
| Your deployment access | You install and update the agent | A role or connector that the customer approves |

The third one has its own guide: [what AWS access to ask for in a customer's account](/blog/aws-access-in-customer-account/). This article covers the first two.

The diagram shows the path for an agent deployed with Deployz that calls an external model API. The model provider is an example.

![Diagram of an AI agent deployed with Deployz. Deployz stores the model key KMS-encrypted. The Deployz connector in the customer AWS account fetches the value and writes it to the application's secret in AWS Secrets Manager. The agent, an ECS Fargate task with a task IAM role and no access keys, gets the model key by reference from that secret. The agent writes runtime logs to CloudWatch Logs in the customer account, and sends the prompt and the key to an external model API outside the account.](./ai-agent-in-customer-aws-credentials.svg)

## How does the agent get AWS access without access keys?

Use the task IAM role. Amazon ECS vends the permissions in that role to the containers in the task, and the AWS SDK in those containers uses the task role's credentials. AWS recommends a separate role for each task definition or service, with the minimum permissions it needs. ([Amazon ECS task IAM role](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-iam-roles.html))

AWS's IAM guidance is to require workloads to use temporary credentials with IAM roles ([IAM best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)). AWS also says not to put access keys or credential information in your application files ([managing access keys](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_access-keys.html)).

Deployz never asks the customer for access keys or administrator credentials. Each worker gets its own IAM task role, and the web service has its own task role too. These application roles are limited by a permissions boundary in the Deployz connector. The boundary grants image pulls, log writes to the deployment's log groups, access to the deployment's own tagged secrets, buckets and queues, running tasks in the deployment's own cluster, and passing the deployment's roles to its ECS tasks. It grants no IAM management. Deployz doesn't provide custom IAM.

## Should the agent call Amazon Bedrock or an external model API?

This choice decides which credential the agent needs and where the prompt goes.

| | Amazon Bedrock with an IAM role | External model API with a key |
| --- | --- | --- |
| Credential | The task role, with Bedrock permissions | An API key, stored as a secret |
| Where the prompt goes | Amazon Bedrock. A geographic cross-Region inference profile can process it in another Region in the same geography | The model provider's service, outside AWS |
| Provider access to prompts | Model providers don't have access to Bedrock prompts and completions | Set by the provider's terms |
| Setup in the customer's account | Model access is set for each AWS account | An account with the model provider |

Two Bedrock details matter in a customer's account. A role has no Bedrock permissions by default; you grant model invocation in the role's policy and can restrict it to specific model ARNs ([Bedrock policy examples](https://docs.aws.amazon.com/bedrock/latest/userguide/security_iam_id-based-policy-examples.html)). And the first call to a third-party model starts an AWS Marketplace subscription, which means accepting that model's license agreement ([Bedrock model access](https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html)). Bedrock's model invocation logging, which records prompts and responses, is off by default ([invocation logging](https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html)).

For an external API, read the provider's data terms and give them to the customer. OpenAI says data sent to its API is not used for training unless you opt in, and it keeps abuse monitoring logs, which can contain prompts and responses, for up to 30 days by default ([OpenAI data controls](https://developers.openai.com/api/docs/guides/your-data)). Anthropic says that by default it does not use inputs or outputs from its commercial products, including the API, to train models ([Anthropic privacy center](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training)).

### What this means with Deployz today

The application role boundary's grants, listed above, don't include Bedrock, and Deployz doesn't provide custom IAM. So when you deploy with Deployz, plan for an external model API with a key. Deployz also doesn't provide PrivateLink. The agent's tasks run in the deployment's private subnets, and the deployment's VPC has one NAT gateway.

## Who supplies the model API key, and where does it live?

First decide whose provider account the agent uses. In this article, bring your own key (BYOK) means the customer supplies the model provider API key that the agent uses, instead of your key. Choose BYOK when the customer wants the provider relationship in their own name. Choose your own key when you want to manage one provider account.

In Deployz, you mark the key's variable as a runtime secret and choose who provides it: **Set by vendor** or **Set by customer**. The customer enters a **Set by customer** secret on the install page, in a password field. For a deployment you create yourself, you enter the customer's values on its configuration page instead.

Deployz stores vendor and customer values KMS-encrypted. The Deployz API decrypts them for the connector's authenticated requests. A secret entered before the connector connects is held KMS-encrypted until the connector picks it up. If it waits longer than 24 hours, it expires and must be entered again. In the customer's account, the connector writes values to the application's secret in AWS Secrets Manager. The task definitions keep a reference to the secret, not the value.

Keep the key a runtime variable, not a build variable. Deployz decrypts vendor build-time values inside the release build and passes them to Docker as build arguments, so a Dockerfile that copies one into the image records it in the release image.

Two ECS behaviors affect a key delivered this way ([ECS secrets as environment variables](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/secrets-envvar-secrets-manager.html)):

- The application, container logs and debugging tools can read environment variables, so don't log the key.
- A secret that is updated or rotated doesn't reach a running container automatically. A new task, or a forced deployment, picks it up.

## What leaves the customer's account on each request?

Give the customer a precise list instead of "everything stays in your AWS account." For an agent deployed with Deployz that calls an external model API:

- **The model call.** The prompt, its context and the API key go to the model provider.
- **User traffic on the default address.** Requests to the default `d-*` address pass through Deployz's Cloudflare zone, where TLS ends. A [custom domain](/docs/operate/custom-domains) sends traffic straight to the customer's load balancer.
- **The key itself.** The value is stored KMS-encrypted in Deployz and decrypted for the connector, as described above.
- **Deployment status.** The connector's heartbeat reports task counts, rollout state, load balancer target health and the running image digest to Deployz.

Two things stay put. Runtime logs stay in the customer's account, and Deployz never copies them out. Deployz-generated secrets for app-internal names, such as `SECRET_KEY_BASE`, are created by the connector inside the customer's account and are not stored in Deployz.

Deployz's own analysis AI reads limited excerpts of your repository, with secret-looking values redacted before they leave the process. List it separately from your agent's model calls.

## A checklist for the customer's security review

Hand the reviewer an answer to each item:

- Which model API the agent calls, and that provider's training and retention terms.
- Who holds the API key: you or the customer.
- Where the key is stored: the application's secret in AWS Secrets Manager, in their account.
- What the agent's task role can do, and that it uses no access keys.
- Whether the agent writes prompts to its logs, and who can read those logs.
- Whether users reach the agent through the default address or a custom domain.

The [Security and AWS access](/docs/customers/security) page is written for that reviewer. For more AI application patterns, see [Deployz use cases](/use-cases/).

## Next step

Mark your model key as a runtime secret and choose who sets it: follow [Configure environment variables](/docs/prepare/environment-variables).
