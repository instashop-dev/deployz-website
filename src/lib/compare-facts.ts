// The rows of the compare at-a-glance table and the Deployz values for them.
// This file has no Astro imports, so that src/content.config.ts can use it.
import { BASE_PRICE, ENVIRONMENT_PRICE } from './site';

/** The fact keys of a competitor (src/content/competitors/*.yaml), in table order (plan, section 5.1, item 4). */
export const FACT_KEYS = [
  'clouds',
  'runtime',
  'kubernetes',
  'inCustomerAccount',
  'accessModel',
  'approval',
  'updates',
  'priceModel',
  'priceFrom',
  'freeStart',
  'certifications',
] as const;
export type FactKey = (typeof FACT_KEYS)[number];

export const FACT_LABELS: Record<FactKey, string> = {
  clouds: 'Clouds',
  runtime: 'App runtime',
  kubernetes: 'Kubernetes needed',
  inCustomerAccount: 'What runs in the customer account',
  accessModel: 'Customer access model',
  approval: 'Customer approval step',
  updates: 'Updates and rollbacks',
  priceModel: 'Pricing model',
  priceFrom: 'Public price',
  freeStart: 'Free start',
  certifications: 'Certifications',
};

/** Price units. A total is calculated only for the units in TOTAL_UNITS (plan, section 5.4). */
export const PRICE_UNITS = ['deployment', 'environment', 'license', 'vcpu-hour', 'gb-hour', 'month', 'year', 'contract'] as const;
export const TOTAL_UNITS: ReadonlyArray<(typeof PRICE_UNITS)[number]> = ['deployment', 'environment'];

/** The example vendor on every compare page (plan, section 5.4, rule 1). */
export const EXAMPLE_ENVIRONMENTS = 5;

/*
 * Deployz values for the at-a-glance table. Every value must also be on /llm-info/ or another product
 * page, and `source` links to that page. Prices come from src/lib/site.ts. When a product fact changes,
 * change it here and on /llm-info/ (plan, section 8.6).
 */
export const DEPLOYZ_FACTS: Record<FactKey, { value: string; source: string }> = {
  clouds: { value: 'AWS only', source: '/llm-info/' },
  runtime: { value: 'One Linux x86-64 container image on Amazon ECS on Fargate', source: '/llm-info/' },
  kubernetes: { value: 'No. The vendor and the customer do not operate a cluster', source: '/llm-info/' },
  inCustomerAccount: {
    value: 'A dedicated VPC, ECS on Fargate, a load balancer, an S3 bucket, the optional resources the app needs, and the Deployz connector',
    source: '/llm-info/',
  },
  accessModel: { value: 'Outbound-only connector over HTTPS. No access keys. Deployz makes no inbound connections', source: '/llm-info/' },
  approval: {
    value: 'The customer launches the connector as a CloudFormation stack in their AWS console. The install link shows the resources, an AWS cost estimate and each IAM action',
    source: '/how-it-works/',
  },
  updates: { value: 'The vendor starts each update and can roll back, in the dashboard or through the Deployz API', source: '/llm-info/' },
  priceModel: { value: 'Flat base price plus a price for each billable customer environment', source: '/pricing/' },
  priceFrom: { value: `$${BASE_PRICE} a month plus $${ENVIRONMENT_PRICE} a month for each billable customer environment`, source: '/pricing/' },
  freeStart: { value: 'Free evaluation: readiness report, release builds and one test deployment. No card, no time limit', source: '/pricing/' },
  certifications: { value: 'Not SOC 2 or ISO 27001 certified. A SOC 2 Type II examination is planned', source: '/llm-info/' },
};

/** The "Best for" cell of the Deployz column (plan, section 2). */
export const DEPLOYZ_BEST_FOR = 'Small B2B SaaS teams with one container app whose customers use AWS';

/** The Deployz monthly charge for the example vendor. */
export const DEPLOYZ_EXAMPLE_TOTAL = BASE_PRICE + EXAMPLE_ENVIRONMENTS * ENVIRONMENT_PRICE;
