---
title: "Remove a deployment from a customer's AWS account without leftovers"
seoTitle: "Remove a deployment from a customer's AWS account"
description: "Take your app out of a customer's AWS account in the right order: agree on data, remove the app, delete retained data, then remove your access and check."
summary: "Agree with the customer on which data to keep. Remove the application, then delete the retained data in a separate, confirmed step. Remove your own access last, and search each Region you used for resources that still carry your tags."
slug: "remove-deployment-without-leftovers"
category: "Guides"
draft: false
author: "Team Deployz"
pubDate: 2026-12-24
cta: "docs"
keyTakeaways:
  - "Deleting a CloudFormation stack can leave resources: those with a Retain policy, RDS snapshots, resources that failed to delete, and resources the app created itself."
  - "Agree with the customer on what data to keep before you delete anything. AWS can't restore a deleted S3 bucket."
  - "With Deployz, Remove deployment keeps the database, its credentials, the S3 bucket and the network the database uses. Delete retained data deletes them."
  - "Remove your access last: the customer deletes the Deployz connector stack after the retained data is deleted."
sources:
  - title: "DeletionPolicy attribute"
    url: "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-deletionpolicy.html"
    publisher: "AWS"
  - title: "DeleteStack"
    url: "https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeleteStack.html"
    publisher: "AWS"
  - title: "Automate deletion of AWS CloudFormation stacks and associated resources"
    url: "https://docs.aws.amazon.com/prescriptive-guidance/latest/patterns/automate-deletion-cloudformation-stacks-associated-resources.html"
    publisher: "AWS"
  - title: "Deleting a general purpose bucket"
    url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/delete-bucket.html"
    publisher: "AWS"
  - title: "DeleteSecret"
    url: "https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_DeleteSecret.html"
    publisher: "AWS"
  - title: "Delete an AWS Secrets Manager secret"
    url: "https://docs.aws.amazon.com/secretsmanager/latest/userguide/manage_delete-secret.html"
    publisher: "AWS"
  - title: "Retaining automated backups"
    url: "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.Retaining.html"
    publisher: "AWS"
  - title: "Delete an AWS KMS key"
    url: "https://docs.aws.amazon.com/kms/latest/developerguide/deleting-keys.html"
    publisher: "AWS"
  - title: "Delete roles or instance profiles"
    url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_manage_delete.html"
    publisher: "AWS"
  - title: "Finding resources to tag"
    url: "https://docs.aws.amazon.com/tag-editor/latest/userguide/find-resources-to-tag.html"
    publisher: "AWS"
  - title: "Using AWS Resource Explorer to search for resources"
    url: "https://docs.aws.amazon.com/resource-explorer/latest/userguide/using-search.html"
    publisher: "AWS"
  - title: "Understanding unexpected charges"
    url: "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/checklistforunwantedcharges.html"
    publisher: "AWS"
related:
  - "agency-client-aws-handover"
  - "cost-of-saas-in-customer-aws"
---

To remove your application from a customer's AWS account without leftovers, work in a fixed order. Agree with the customer on which data to keep. Remove the application, then delete the retained data in a separate, confirmed step. Remove your own access last, and search each Region you used for resources that still carry your tags.

This guide is for a small software team whose customer is ending the contract or moving off the product. The customer owns the account and the data in it, so you decide on data deletion with them, not for them.

## Why do resources remain after you delete a stack?

A deleted stack doesn't mean a clean account. CloudFormation deletes the resources in a stack when you delete it, unless a resource has a DeletionPolicy attribute that says otherwise. DeletionPolicy is a CloudFormation resource attribute that says whether CloudFormation deletes, retains or snapshots a resource when the stack is deleted.

Four things can stay behind:

- **Retained resources.** AWS states that resources with the Retain policy continue to exist and incur charges until you delete them.
- **Database snapshots.** For an RDS DB instance outside a cluster, the default policy is Snapshot. The snapshot continues to incur charges until you delete it.
- **Resources that fail to delete.** An S3 bucket must be empty before CloudFormation can delete it. When a delete fails, the stack lands in `DELETE_FAILED`. You can delete the stack again with RetainResources, which keeps the failed resource and lets the stack finish.
- **Resources your application created itself.** AWS's own cleanup pattern gives the example of a log group that a Lambda function creates. CloudFormation doesn't manage it, so deleting the stack doesn't remove it.

## Decide with the customer what data to keep

Before you delete anything, list the data your application holds in the customer's account and ask the customer what to keep. Get the answer in writing, with the date they need an export by.

- **Database:** does the customer want an export or a snapshot first?
- **Files:** does the customer want a copy of the objects in your S3 buckets?
- **Secrets:** which credentials and API keys does the customer still use elsewhere?
- **Backups:** are there snapshots or backups the customer wants to keep?

Two deletions can't be undone. AWS can't restore a deleted S3 bucket. Deleting a KMS key is irreversible, and data encrypted under that key can no longer be decrypted.

With Deployz, no final database snapshot is taken when a deployment is removed or when its retained data is deleted. Export the data the customer wants before step 2 below.

## Remove the application, then the data

Delete the data after the application, and remove your access after the data. You need your access to delete the data.

### Step 1: remove the application

In Deployz, you start **Remove deployment** from the deployment's detail page in the dashboard and type to confirm. It deletes the application, the cache and the network. It keeps the database, its credentials, the S3 bucket and the network parts the database uses, such as a private subnet, the database security group and the VPC.

The retained RDS instance keeps deletion protection on, and its automated backups continue. The retained resources keep costing the customer money in AWS until someone deletes them. The Deployz charge for this customer environment stops permanently when removal starts, but a subscription always bills at least one customer environment.

After the removal, the customer's page in Deployz lists what can remain in their account and says that retained resources can keep costing money.

![The removal order inside the customer AWS account, in three steps connected top to bottom. Step 1, Remove deployment, started by you in the Deployz dashboard, deletes the application, the cache and the network. Step 2, Delete retained data, started by you, deletes the database, its credentials, the S3 bucket and the network the database uses, and the connector stays. Step 3: the customer deletes the Deployz connector stack in the CloudFormation console. Then nothing remains.](./remove-deployment-without-leftovers-removal-order.svg)

### Step 2: delete retained data

When the customer confirms that they have what they need, start **Delete retained data**. Only the vendor can start it. It deletes the retained database without a final snapshot, the bucket with every version of its objects, the application's secrets and the network the database used.

The delete needs the Deployz connector in the customer's account to answer, and the connector stack stays afterward. A failed delete can be retried. See [Remove a deployment](/docs/operate/remove) for the steps and the confirmation.

## Why does a deleted resource still exist?

Some AWS deletions wait before they finish, so a resource can still appear after you delete it. Tell the customer about these waits, so that they don't report a deleted resource as a leftover.

| Resource | What happens after you delete it |
| --- | --- |
| Secrets Manager secret | Scheduled for deletion after a recovery window of 7 to 30 days, 30 by default |
| KMS key | Deleted after a waiting period of 7 to 30 days, 30 by default |
| Retained RDS automated backups | Kept for the backup retention period set on the instance when you deleted it |
| Resource Explorer search results | A deletion can take up to two weeks to show |

Secrets Manager doesn't charge for a secret that is marked for deletion.

## Remove your own access last

AWS recommends deleting IAM roles you no longer need, so that no unused entity stays in the account without monitoring. For a vendor, that means the role or stack that gave you access to the customer's account.

With Deployz, the customer deletes the connector stack in the CloudFormation console after the retained data is deleted. The connector can't delete its own role. When **Delete retained data** completes, the customer's page says that only the connector stack remains and that the customer deletes it. The customer's side is in [Remove the application from your AWS account](/docs/customers/remove).

If the customer deleted the connector stack first, use **Reconnect AWS**. The customer creates the connector stack again, and Deployz uses it to delete the retained data. The new connector stack stays afterward, and the customer deletes it.

If you hand the app over to the customer instead of removing it, the order is different: see [hand over a client app to the client's AWS account](/blog/agency-client-aws-handover/).

## Check the account for leftovers

After the last step, search the account for anything that still belongs to the deployment.

- **Search by tag.** Tag Editor finds resources by tag in one or more Regions. Its search is case sensitive, so copy the tag key exactly.
- **Search by name.** Deployz tags each application stack and its resources with `deployz:installation`, and the names of unnamed application resources start with `deployz-app-<short id>-`. Search for both, and for the connector stack, whose name starts with `deployz-bootstrap-`.
- **Check each Region.** Search every Region where the deployment ran. AWS's billing guide gives the same advice when you close an account or unsubscribe from a service: take the steps for every Region where you allocated resources.
- **Allow for index delays.** A resource you deleted recently can still show in Resource Explorer.
- **Watch the bill.** Ask the customer to check their bill by service for the next month.

For the full list of what a deployment creates, see [AWS resources Deployz creates](/docs/reference/aws-resources).

## Removal checklist

- The customer agreed in writing on what data to keep, and has their export.
- **Remove deployment** finished.
- **Delete retained data** finished, or the customer chose to keep the data and knows it keeps costing money.
- The customer deleted the connector stack.
- A tag and name search in each Region you used shows no resources from the deployment.

To see how removal fits into updates and the rest of the deployment lifecycle, read [how Deployz works](/how-it-works/).
