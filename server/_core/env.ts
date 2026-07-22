export const ENV = {
  appId: process.env.VITE_APP_ID ?? "",
  cookieSecret: process.env.JWT_SECRET ?? "",
  databaseUrl: process.env.DATABASE_URL ?? "",
  oAuthServerUrl: process.env.OAUTH_SERVER_URL ?? "",
  ownerOpenId: process.env.OWNER_OPEN_ID ?? "",
  isProduction: process.env.NODE_ENV === "production",
  forgeApiUrl: process.env.BUILT_IN_FORGE_API_URL ?? "",
  forgeApiKey: process.env.BUILT_IN_FORGE_API_KEY ?? "",
  stripeSecretKey: process.env.STRIPE_SECRET_KEY ?? "",
  stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET ?? "",
  brevoApiKey: process.env.BREVO_API_KEY ?? "",

  // Owner recruit codes — partners can ONLY sign up via /partners/apply?rc=<code>
  // matching one of these. Each is a long random string the owner / Alma append
  // to their personal recruiting URL. Rotate from Settings → Secrets.
  recruitCodeScott: process.env.RECRUIT_CODE_SCOTT ?? "",
  recruitCodeAlma: process.env.RECRUIT_CODE_ALMA ?? "",
};
