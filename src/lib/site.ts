// Product destinations shared by every page. Every "Get Started Free" button uses SIGNUP_URL.
export const SIGNUP_URL = 'https://app.deployz.dev/sign-up';
export const LOGIN_URL = 'https://app.deployz.dev/sign-in';
export const SUPPORT_EMAIL = 'help@deployz.dev';
export const CTA_LABEL = 'Get Started Free';

// The documentation is a separate Mintlify site. Cloudflare serves it on deployz.dev/docs, so this
// build has no /docs pages. Use the Mintlify canonical form: no trailing slash. Mintlify publishes
// its own sitemap (https://deployz.dev/docs/sitemap.xml).
export const DOCS_URL = '/docs';
export const DOCS_REQUIREMENTS_URL = '/docs/prepare/requirements';
export const DOCS_API_PIPELINE_URL = '/docs/api/pipeline';

// Published prices (USD per month). The pricing page, its estimator, and the FAQs read these.
export const BASE_PRICE = 49;
export const ENVIRONMENT_PRICE = 19;

// Google tags. They load only after the visitor accepts the cookie banner (see CookieBanner.astro).
export const GA_ID = 'G-DE7R661L7Z';
// Google Ads conversion ID, for example 'AW-123456789'. Empty: the site does not configure Google Ads.
export const GADS_ID = 'AW-986336516';
// Google Ads conversion label for "Signup started" (the part after the slash in send_to).
// Empty: the site sends no Google Ads conversion event. GA4 still gets sign_up_start.
export const GADS_SIGNUP_LABEL = 'cnzCCIK1_cQdEISaqdYD';
// Query parameters that the site keeps from the landing URL and adds to every sign-up link.
export const ATTRIBUTION_PARAMS = [
  'gclid',
  'gbraid',
  'wbraid',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
];
