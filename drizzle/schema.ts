import { boolean, int, json, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// ─── Self-Serve Website Builder ───────────────────────────────────────────────

export const sites = mysqlTable("sites", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  subdomain: varchar("subdomain", { length: 64 }).notNull().unique(),
  businessName: varchar("businessName", { length: 255 }).notNull(),
  industry: varchar("industry", { length: 128 }),
  offer: text("offer"),
  targetCustomer: text("targetCustomer"),
  goal: varchar("goal", { length: 64 }),
  logoUrl: text("logoUrl"),
  phone: varchar("phone", { length: 32 }),
  leadsEmail: varchar("leadsEmail", { length: 320 }),
  city: varchar("city", { length: 128 }),
  sourceUrls: text("sourceUrls"), // JSON array of up to 10 URLs provided by user
  scrapedContent: text("scrapedContent"), // Extracted text from scraped URLs (for LLM context)
  approvedImages: text("approvedImages"), // JSON array of approved image URLs from research
  businessTone: varchar("businessTone", { length: 32 }), // luxury | budget | family | technical | professional
  siteHtml: text("siteHtml"),
  status: mysqlEnum("status", ["generating", "active", "suspended"]).default("generating").notNull(),
  planTier: mysqlEnum("planTier", ["free", "pro"]).default("free").notNull(),
  trialEndsAt: timestamp("trialEndsAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Site = typeof sites.$inferSelect;
export type InsertSite = typeof sites.$inferInsert;

export const siteProducts = mysqlTable("siteProducts", {
  id: int("id").autoincrement().primaryKey(),
  siteId: int("siteId").notNull(),
  userId: int("userId").notNull(),
  productKey: varchar("productKey", { length: 64 }).notNull(),
  status: mysqlEnum("status", ["trial", "active", "expired", "cancelled"]).default("trial").notNull(),
  trialEndsAt: timestamp("trialEndsAt").notNull(),
  billedAt: timestamp("billedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SiteProduct = typeof siteProducts.$inferSelect;
export type InsertSiteProduct = typeof siteProducts.$inferInsert;

export const siteLeads = mysqlTable("siteLeads", {
  id: int("id").autoincrement().primaryKey(),
  siteId: int("siteId").notNull(),
  subdomain: varchar("subdomain", { length: 64 }).notNull(),
  name: varchar("name", { length: 255 }),
  email: varchar("email", { length: 320 }),
  phone: varchar("phone", { length: 32 }),
  message: text("message"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SiteLead = typeof siteLeads.$inferSelect;
export type InsertSiteLead = typeof siteLeads.$inferInsert;

// ─── Newsletter Subscribers ───────────────────────────────────────────────────

export const newsletterSubscribers = mysqlTable("newsletterSubscribers", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }),
  email: varchar("email", { length: 320 }).notNull().unique(),
  source: varchar("source", { length: 128 }).default("popup"), // popup | chamber | industry | footer
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type NewsletterSubscriber = typeof newsletterSubscribers.$inferSelect;
export type InsertNewsletterSubscriber = typeof newsletterSubscribers.$inferInsert;

// ─── CRM Contacts (owner-only) ────────────────────────────────────────────────

export const crmContacts = mysqlTable("crmContacts", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }),
  phone: varchar("phone", { length: 32 }),
  business: varchar("business", { length: 255 }),
  industry: varchar("industry", { length: 128 }),
  city: varchar("city", { length: 128 }),
  status: mysqlEnum("status", ["New", "Contacted", "Interested", "Closed", "Not Interested"]).default("New").notNull(),
  /** Customer journey stage shown on the portal pipeline board. */
  pipelineStage: mysqlEnum("pipelineStage", [
    "New Lead",
    "Contacted",
    "Intake/Scoping",
    "Build In Progress",
    "Review",
    "Live/Active",
    "Lost/Not Interested",
  ]).default("New Lead").notNull(),
  source: varchar("source", { length: 128 }).default("manual"), // manual | csv-import | website-form | referral
  notes: text("notes"),
  lastContactedAt: timestamp("lastContactedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type CrmContact = typeof crmContacts.$inferSelect;
export type InsertCrmContact = typeof crmContacts.$inferInsert;
// ─── Generated AI Agents (Free Hosted Agent Feature) ─────────────────────────
export const generatedAgents = mysqlTable("generatedAgents", {
  id: int("id").autoincrement().primaryKey(),
  agentSlug: varchar("agentSlug", { length: 128 }).notNull().unique(), // URL-safe ID e.g. "mikes-plumbing-booking-agent-a1b2c3"
  businessName: varchar("businessName", { length: 255 }).notNull(),
  businessUrl: varchar("businessUrl", { length: 512 }),
  businessType: varchar("businessType", { length: 255 }),
  agentName: varchar("agentName", { length: 255 }).notNull(), // e.g. "Mike's Booking Assistant"
  agentType: varchar("agentType", { length: 64 }).notNull(), // chatbot | phone | email | booking | follow-up | lead-gen
  systemPrompt: text("systemPrompt").notNull(), // The AI personality + instructions
  greeting: text("greeting").notNull(), // First message the agent sends
  suggestedQuestions: text("suggestedQuestions"), // JSON array of suggested starter questions
  primaryColor: varchar("primaryColor", { length: 16 }).default("#F97316"), // Brand color for the agent widget
  email: varchar("email", { length: 320 }), // Contact email of the person who generated it
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type GeneratedAgent = typeof generatedAgents.$inferSelect;
export type InsertGeneratedAgent = typeof generatedAgents.$inferInsert;

// ─── Sample Landing Pages (Free "Wow Moment" Feature) ────────────────────────
export const samplePages = mysqlTable("samplePages", {
  id: int("id").autoincrement().primaryKey(),
  pageSlug: varchar("pageSlug", { length: 128 }).notNull().unique(),
  businessName: varchar("businessName", { length: 255 }).notNull(),
  businessUrl: varchar("businessUrl", { length: 512 }),
  businessType: varchar("businessType", { length: 255 }),
  targetAudience: varchar("targetAudience", { length: 255 }).notNull(),
  audienceDescription: text("audienceDescription"),
  primaryColor: varchar("primaryColor", { length: 16 }).default("#F97316"),
  secondaryColor: varchar("secondaryColor", { length: 16 }).default("#1a1a2e"),
  status: varchar("status", { length: 32 }).default("pending").notNull(), // pending | generating | done | error
  pageHtml: text("pageHtml"),  // null while generating
  seoData: text("seoData"),       // JSON: title, meta, og tags, schema markup
  siteStrategy: text("siteStrategy"), // JSON: 20-30 page strategy outline
  campaignStrategy: text("campaignStrategy"), // JSON: email segmentation strategy
  email: varchar("email", { length: 320 }),
  viewCount: int("viewCount").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type SamplePage = typeof samplePages.$inferSelect;
export type InsertSamplePage = typeof samplePages.$inferInsert;

// ─── Revenue Pages Hub Orders ─────────────────────────────────────────────────
// One record per paying customer. Tracks the full lifecycle from payment to delivery.
export const hubOrders = mysqlTable("hubOrders", {
  id: int("id").autoincrement().primaryKey(),
  // Customer info (from Stripe metadata)
  customerName: varchar("customerName", { length: 255 }),
  email: varchar("email", { length: 320 }).notNull(),
  businessUrl: varchar("businessUrl", { length: 512 }).notNull(),
  businessName: varchar("businessName", { length: 255 }),
  businessSlug: varchar("businessSlug", { length: 128 }).notNull().unique(), // e.g. "gps365"
  // Stripe
  stripePaymentId: varchar("stripePaymentId", { length: 255 }),
  stripeSessionId: varchar("stripeSessionId", { length: 255 }),
  // Status lifecycle: paid → scanning → generating_page1 → pending_page1_review → generating_remaining → pending_final_review → live → failed
  status: varchar("status", { length: 64 }).default("paid").notNull(),
  // Brand + scan data stored as JSON strings
  brandDataJson: text("brandDataJson"),
  scanResultJson: text("scanResultJson"),
  // Admin notes
  adminNotes: text("adminNotes"),
  // Scan + generation results stored as JSON strings
  scanSummaryJson: text("scanSummaryJson"),       // { websiteSummary, brandSummary, positioning, services, missedOpportunities }
  audienceListJson: text("audienceListJson"),      // array of { name, slug, description, opportunity, urgency }
  // Customer uploads and change requests
  customerUploadsJson: text("customerUploadsJson"), // { logoUrl, brandColors, images, testimonials, etc. }
  changeRequestsJson: text("changeRequestsJson"),   // array of { type, message, pageSlug, createdAt }
  // Progress tracking (paid|scanning|generating_page1|pending_page1_review|generating_remaining|pending_final_review|live|failed)
  progressStatus: varchar("progressStatus", { length: 64 }).default("paid").notNull(),
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  page1ApprovedAt: timestamp("page1ApprovedAt"),
  approvedAt: timestamp("approvedAt"),
  deliveredAt: timestamp("deliveredAt"),
});
export type HubOrder = typeof hubOrders.$inferSelect;
export type InsertHubOrder = typeof hubOrders.$inferInsert;

// ─── Revenue Pages Hub Pages ──────────────────────────────────────────────────
// One record per audience landing page within a hub order.
export const hubPages = mysqlTable("hubPages", {
  id: int("id").autoincrement().primaryKey(),
  orderId: int("orderId").notNull(),
  audienceName: varchar("audienceName", { length: 255 }).notNull(),
  audienceSlug: varchar("audienceSlug", { length: 128 }).notNull(), // URL-safe e.g. "fleet-owners"
  pageNumber: int("pageNumber").default(1).notNull(), // 1 = first/master page
  pageHtml: text("pageHtml"),
  // Status: generating | draft | approved | rejected
  status: varchar("status", { length: 32 }).default("generating").notNull(),
  adminNotes: text("adminNotes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  approvedAt: timestamp("approvedAt"),
});
export type HubPage = typeof hubPages.$inferSelect;
export type InsertHubPage = typeof hubPages.$inferInsert;

// ─── Website Builder Studio ───────────────────────────────────────────────────
// One record per AI-generated website/page from the 12-type studio tool.
export const websiteBuilds = mysqlTable("websiteBuilds", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId"),  // null = anonymous
  buildType: varchar("buildType", { length: 64 }).notNull(), // new-website | emulate | landing-page | sales-funnel | etc.
  companyName: varchar("companyName", { length: 255 }),
  emulateUrl: varchar("emulateUrl", { length: 512 }),
  primaryColor: varchar("primaryColor", { length: 16 }),
  logoUrl: text("logoUrl"),
  answersJson: text("answersJson").notNull(), // full form answers as JSON
  brandDataJson: text("brandDataJson"),       // extracted brand data if emulate URL provided
  generatedHtml: text("generatedHtml"),
  status: varchar("status", { length: 32 }).default("generating").notNull(), // generating | done | error
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type WebsiteBuild = typeof websiteBuilds.$inferSelect;
export type InsertWebsiteBuild = typeof websiteBuilds.$inferInsert;

// ─── AI Deck Builder (Presentation Builder) ───────────────────────────────────
// One record per AI-generated presentation deck.
export const presentations = mysqlTable("presentations", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId"),  // null = anonymous / free preview
  title: varchar("title", { length: 255 }).notNull(),
  topic: text("topic").notNull(),            // user's input topic/prompt
  format: varchar("format", { length: 32 }).default("presentation").notNull(), // presentation | document
  themeId: varchar("themeId", { length: 64 }).notNull(),
  themeName: varchar("themeName", { length: 128 }),
  slideCount: int("slideCount"),
  audience: varchar("audience", { length: 255 }),
  tone: varchar("tone", { length: 64 }),
  // Gamma API tracking
  gammaGenerationId: varchar("gammaGenerationId", { length: 128 }),
  gammaId: varchar("gammaId", { length: 128 }),
  gammaUrl: text("gammaUrl"),                // view URL in Gamma
  exportUrl: text("exportUrl"),              // download URL (PPTX/PDF)
  exportFormat: varchar("exportFormat", { length: 16 }).default("pptx"),
  // Status lifecycle: pending | generating | completed | failed
  status: varchar("status", { length: 32 }).default("pending").notNull(),
  errorMessage: text("errorMessage"),
  // Tier: free users can preview, paid users can download
  tier: mysqlEnum("tier", ["free", "pro"]).default("free").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Presentation = typeof presentations.$inferSelect;
export type InsertPresentation = typeof presentations.$inferInsert;

// ─── Investor Documents ───────────────────────────────────────────────────────
// Admin-uploaded documents visible to authenticated investors.
export const investorDocuments = mysqlTable("investorDocuments", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  category: mysqlEnum("category", ["ppm", "business-plan", "white-paper", "pitch-deck", "video", "other"]).notNull(),
  description: text("description"),
  fileUrl: text("fileUrl").notNull(),    // /manus-storage/... path
  fileKey: varchar("fileKey", { length: 512 }).notNull(),
  fileType: varchar("fileType", { length: 64 }),  // application/pdf, video/mp4, etc.
  fileName: varchar("fileName", { length: 255 }),
  fileSize: int("fileSize"),             // bytes
  uploadedBy: varchar("uploadedBy", { length: 255 }),
  viewCount: int("viewCount").default(0).notNull(),
  downloadCount: int("downloadCount").default(0).notNull(),
  sortOrder: int("sortOrder").default(99).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type InvestorDocument = typeof investorDocuments.$inferSelect;
export type InsertInvestorDocument = typeof investorDocuments.$inferInsert;

// ─── Site Notifications ───────────────────────────────────────────────────────
// Custom in-app notifications shown to all visitors or specific users.
// Admins create them; visitors see them via a bell icon in the navbar.
export const siteNotifications = mysqlTable("siteNotifications", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  message: text("message").notNull(),
  type: mysqlEnum("type", ["info", "promo", "alert", "update"]).default("info").notNull(),
  link: varchar("link", { length: 512 }),       // optional CTA link
  linkLabel: varchar("linkLabel", { length: 128 }), // optional CTA label
  active: int("active").default(1).notNull(),   // 1 = visible, 0 = hidden
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type SiteNotification = typeof siteNotifications.$inferSelect;
export type InsertSiteNotification = typeof siteNotifications.$inferInsert;

// ─── Book / Secrets Email Signups ─────────────────────────────────────────────
// Visitors who opt in to receive the "Secrets" book when it's ready.
export const bookSignups = mysqlTable("bookSignups", {
  id: int("id").autoincrement().primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type BookSignup = typeof bookSignups.$inferSelect;
export type InsertBookSignup = typeof bookSignups.$inferInsert;


// ─── Sales Commission Tracking ────────────────────────────────────────────────

export const salespeople = mysqlTable("salespeople", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull().unique(),
  phone: varchar("phone", { length: 32 }),
  active: mysqlEnum("active", ["true", "false"]).default("true").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Salesperson = typeof salespeople.$inferSelect;
export type InsertSalesperson = typeof salespeople.$inferInsert;

export const sales = mysqlTable("sales", {
  id: int("id").autoincrement().primaryKey(),
  salespersonId: int("salespersonId").notNull(),
  customerName: varchar("customerName", { length: 255 }).notNull(),
  setupAmount: int("setupAmount").notNull(), // in cents
  monthlyRecurring: int("monthlyRecurring").notNull(), // in cents
  startDate: timestamp("startDate").notNull(),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Sale = typeof sales.$inferSelect;
export type InsertSale = typeof sales.$inferInsert;

export const commissions = mysqlTable("commissions", {
  id: int("id").autoincrement().primaryKey(),
  saleId: int("saleId").notNull(),
  commissionType: mysqlEnum("commissionType", ["setup", "recurring"]).notNull(),
  grossAmount: int("grossAmount").notNull(), // in cents
  supportCost: int("supportCost").default(0).notNull(), // in cents (only for recurring)
  salesCommission: int("salesCommission").notNull(), // in cents
  bbpCommission: int("bbpCommission").notNull(), // in cents
  status: mysqlEnum("status", ["pending", "paid"]).default("pending").notNull(),
  paidDate: timestamp("paidDate"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Commission = typeof commissions.$inferSelect;
export type InsertCommission = typeof commissions.$inferInsert;

// ─── Social Media Management ──────────────────────────────────────────────────

export const socialMediaPosts = mysqlTable("socialMediaPosts", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  platform: mysqlEnum("platform", ["linkedin", "facebook", "instagram", "tiktok"]).notNull(),
  content: text("content").notNull(),
  imageUrl: text("imageUrl"),
  videoUrl: text("videoUrl"),
  scheduledAt: timestamp("scheduledAt"),
  publishedAt: timestamp("publishedAt"),
  status: mysqlEnum("status", ["draft", "scheduled", "published", "failed"]).default("draft").notNull(),
  externalPostId: varchar("externalPostId", { length: 255 }), // platform-specific ID
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SocialMediaPost = typeof socialMediaPosts.$inferSelect;
export type InsertSocialMediaPost = typeof socialMediaPosts.$inferInsert;

export const socialMediaAnalytics = mysqlTable("socialMediaAnalytics", {
  id: int("id").autoincrement().primaryKey(),
  postId: int("postId").notNull(),
  platform: mysqlEnum("platform", ["linkedin", "facebook", "instagram", "tiktok"]).notNull(),
  impressions: int("impressions").default(0).notNull(),
  clicks: int("clicks").default(0).notNull(),
  shares: int("shares").default(0).notNull(),
  comments: int("comments").default(0).notNull(),
  likes: int("likes").default(0).notNull(),
  engagementRate: varchar("engagementRate", { length: 10 }).default("0.0").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SocialMediaAnalytic = typeof socialMediaAnalytics.$inferSelect;
export type InsertSocialMediaAnalytic = typeof socialMediaAnalytics.$inferInsert;

export const socialMediaLeads = mysqlTable("socialMediaLeads", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 32 }),
  message: text("message"),
  platform: mysqlEnum("platform", ["linkedin", "facebook", "instagram", "tiktok"]).notNull(),
  source: varchar("source", { length: 255 }), // post ID or campaign name
  status: mysqlEnum("status", ["new", "contacted", "qualified", "closed"]).default("new").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SocialMediaLead = typeof socialMediaLeads.$inferSelect;
export type InsertSocialMediaLead = typeof socialMediaLeads.$inferInsert;


// ─── Referral Partner Program (self-hosted, Stripe Connect Express payouts) ──
export const referralPartners = mysqlTable("referralPartners", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 64 }).notNull().unique(),
  fullName: varchar("fullName", { length: 255 }).notNull(),
  title: varchar("title", { length: 255 }),
  company: varchar("company", { length: 255 }),
  email: varchar("email", { length: 320 }).notNull().unique(),
  phone: varchar("phone", { length: 32 }),
  headshotUrl: text("headshotUrl"),
  bio: text("bio"),
  // Stripe Connect Express account (where payouts are sent)
  stripeConnectAccountId: varchar("stripeConnectAccountId", { length: 64 }),
  stripeConnectStatus: mysqlEnum("stripeConnectStatus", ["none", "pending", "active", "restricted"])
    .default("none")
    .notNull(),
  // Derived from Stripe Connect account.charges_enabled && account.payouts_enabled.
  // Only partners with payoutsEligible=true are eligible for stripe.transfers.create() at quarterly payout time.
  payoutsEligible: boolean("payoutsEligible").default(false).notNull(),
  // Approval pipeline (operator-controlled)
  status: mysqlEnum("status", ["pending", "active", "paused", "rejected"])
    .default("pending")
    .notNull(),
  // Activity-rule status (system-controlled, separate from operator approval)
  //   active           — currently earning recurring subscription commissions
  //   paused_inactive  — hasn't met the >=$3,000/yr activity rule; subscription commissions held
  //   paused_admin     — manually frozen by an operator (separate switch from status='paused')
  activityStatus: mysqlEnum("activityStatus", ["active", "paused_inactive", "paused_admin"])
    .default("active")
    .notNull(),
  // First time the partner failed the activity rule (drives the 90-day held-commission expiry)
  pausedAt: timestamp("pausedAt"),
  // Last time the activity-rule cron certified the partner as qualifying — used to short-circuit recompute
  lastQualifyingReferralAt: timestamp("lastQualifyingReferralAt"),
  source: mysqlEnum("source", ["admin", "self-serve", "csv-import"])
    .default("admin")
    .notNull(),
  // Which recruiter issued the recruit code that brought this partner in.
  // "owner" = the platform owner's recruit code; "alma" = Alma's; "admin" = backfilled / pre-program.
  recruitedBy: mysqlEnum("recruitedBy", ["owner", "alma", "admin"])
    .default("admin")
    .notNull(),
  payoutMethod: mysqlEnum("payoutMethod", ["stripe_connect", "ach", "wise", "paypal"])
    .default("stripe_connect")
    .notNull(),
  approvedAt: timestamp("approvedAt"),
  approvedByUserId: int("approvedByUserId"),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type ReferralPartner = typeof referralPartners.$inferSelect;
export type InsertReferralPartner = typeof referralPartners.$inferInsert;

// First-touch attribution conflicts — prospect later lands via a different partner
export const attributionConflicts = mysqlTable("attributionConflicts", {
  id: int("id").autoincrement().primaryKey(),
  prospectEmail: varchar("prospectEmail", { length: 320 }).notNull(),
  firstTouchPartnerSlug: varchar("firstTouchPartnerSlug", { length: 64 }).notNull(),
  conflictingPartnerSlug: varchar("conflictingPartnerSlug", { length: 64 }).notNull(),
  firstTouchAt: timestamp("firstTouchAt").notNull(),
  conflictAt: timestamp("conflictAt").defaultNow().notNull(),
  resolution: mysqlEnum("resolution", ["pending", "first-touch", "last-touch", "split"])
    .default("pending")
    .notNull(),
  resolvedBy: varchar("resolvedBy", { length: 255 }),
  resolvedAt: timestamp("resolvedAt"),
  notes: text("notes"),
});
export type AttributionConflict = typeof attributionConflicts.$inferSelect;
export type InsertAttributionConflict = typeof attributionConflicts.$inferInsert;

// Commission ledger — one row per Stripe charge attributable to a partner.
// 35% setup-fee, 20% months 1–12, 10% months 13–60 (lifetime tail).
export const partnerCommissions = mysqlTable("partnerCommissions", {
  id: int("id").autoincrement().primaryKey(),
  partnerId: int("partnerId").notNull(),
  partnerSlug: varchar("partnerSlug", { length: 64 }).notNull(),
  stripeChargeId: varchar("stripeChargeId", { length: 128 }).notNull().unique(),
  stripeCustomerId: varchar("stripeCustomerId", { length: 128 }),
  stripeInvoiceId: varchar("stripeInvoiceId", { length: 128 }),
  // Source amount + commission calc
  chargeType: mysqlEnum("chargeType", ["setup_fee", "subscription_initial", "subscription_renewal", "one_time"]).notNull(),
  grossAmountCents: int("grossAmountCents").notNull(),
  commissionRateBps: int("commissionRateBps").notNull(), // basis points (3500 = 35%)
  commissionAmountCents: int("commissionAmountCents").notNull(),
  monthIndex: int("monthIndex").notNull().default(0), // 0 = setup, 1..12 = mid, 13..60 = tail
  // Payout lifecycle
  status: mysqlEnum("status", ["pending", "approved", "paid", "voided", "held", "expired"]).default("pending").notNull(),
  // The earliest moment this row can be released into a payout batch.
  //   - setup commissions:        chargeClearedAt + 30 days
  //   - subscription commissions: next quarterly close (Mar 31 / Jun 30 / Sep 30 / Dec 31 UTC)
  payableAfter: timestamp("payableAfter"),
  // Why a row sits in 'held' — lets the dashboard tell partners exactly what's happening.
  holdReason: mysqlEnum("holdReason", ["none", "setup_30day", "partner_inactive", "refund", "chargeback"]).default("none").notNull(),
  // When the activity-rule cron / quarterly batch released this row from 'held' to 'approved'.
  releasedAt: timestamp("releasedAt"),
  paidAt: timestamp("paidAt"),
  stripeTransferId: varchar("stripeTransferId", { length: 128 }),
  payoutBatchId: varchar("payoutBatchId", { length: 64 }),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type PartnerCommission = typeof partnerCommissions.$inferSelect;
export type InsertPartnerCommission = typeof partnerCommissions.$inferInsert;

// ─── Partner Outreach ─────────────────────────────────────────────────────────────
// Light CRM: partners log each prospect they sent their card to, so the
// portal can show them their pipeline (sent → replied → meeting → converted).
export const partnerOutreach = mysqlTable("partner_outreach", {
  id: int("id").autoincrement().primaryKey(),
  partnerId: int("partner_id").notNull(),
  contactName: varchar("contact_name", { length: 255 }).notNull(),
  contactCompany: varchar("contact_company", { length: 255 }),
  contactEmail: varchar("contact_email", { length: 255 }),
  contactPhone: varchar("contact_phone", { length: 64 }),
  channel: mysqlEnum("channel", ["linkedin", "email", "sms", "phone", "in_person", "other"]).notNull().default("other"),
  note: text("note"),
  status: mysqlEnum("status", ["sent", "replied", "meeting", "converted", "dead"]).notNull().default("sent"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
export type PartnerOutreach = typeof partnerOutreach.$inferSelect;
export type InsertPartnerOutreach = typeof partnerOutreach.$inferInsert;


// ─── 20-Page Pick List Submissions ────────────────────────────────────────────
// When a visitor uses the homepage pick-list and clicks "Get My 20 Pages — $695"
// we capture their picks (10 sales audiences + 10 standard pages) + contact info
// so we have the full brief on file before the discovery call. One row per submission.
export const pageBriefs = mysqlTable("pageBriefs", {
  id: int("id").autoincrement().primaryKey(),
  email: varchar("email", { length: 320 }),
  name: varchar("name", { length: 255 }),
  phone: varchar("phone", { length: 32 }),
  businessName: varchar("businessName", { length: 255 }),
  industry: varchar("industry", { length: 128 }),
  // JSON-encoded arrays of selected page labels
  salesAudiences: text("salesAudiences").notNull(),   // up to 10 audience-targeted sales pages
  standardPages: text("standardPages").notNull(),     // up to 10 standard pages selected from pick list
  notes: text("notes"),
  stripeSessionId: varchar("stripeSessionId", { length: 255 }),
  status: mysqlEnum("status", ["new", "paid", "in_progress", "live"]).default("new").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type PageBrief = typeof pageBriefs.$inferSelect;
export type InsertPageBrief = typeof pageBriefs.$inferInsert;

// ─── TikTok 24-Hour Audience Revenue Engine™ Blowout ──────────────────────────
// Captures intake + UTM payload submitted from /tiktok-audience-revenue-engine.
// Row is created when the visitor confirms the intake modal (BEFORE Stripe
// checkout) so we have the lead even if they bail on Stripe.

export const tiktokBlowoutLeads = mysqlTable("tiktokBlowoutLeads", {
  id: int("id").autoincrement().primaryKey(),
  // Intake fields
  fullName: varchar("fullName", { length: 200 }).notNull(),
  businessName: varchar("businessName", { length: 200 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 40 }).notNull(),
  currentWebsite: text("currentWebsite"),
  industry: varchar("industry", { length: 120 }).notNull(),
  businessLocation: varchar("businessLocation", { length: 200 }).notNull(),
  primaryService: text("primaryService").notNull(),
  preferredContact: mysqlEnum("preferredContact", ["Text", "Call", "Email"]).notNull(),
  agreementConfirmed: boolean("agreementConfirmed").default(false).notNull(),
  // UTM payload
  utmSource: varchar("utmSource", { length: 120 }),
  utmMedium: varchar("utmMedium", { length: 120 }),
  utmCampaign: varchar("utmCampaign", { length: 200 }),
  utmCreative: varchar("utmCreative", { length: 200 }),
  utmReferrer: text("utmReferrer"),
  // Stripe linkage (filled in once checkout starts)
  stripeSessionId: varchar("stripeSessionId", { length: 200 }),
  stripeCustomerId: varchar("stripeCustomerId", { length: 200 }),
  stripeSubscriptionId: varchar("stripeSubscriptionId", { length: 200 }),
  // Status: 'intake' -> created in modal; 'checkout_started' -> after Stripe; 'paid' -> webhook
  status: mysqlEnum("status", ["intake", "checkout_started", "paid", "expired"]).default("intake").notNull(),
  // Post-checkout welcome-page assets
  logoUrl: text("logoUrl"),
  brandAssetUrls: json("brandAssetUrls").$type<string[]>(),
  kickoffNotes: text("kickoffNotes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type TiktokBlowoutLead = typeof tiktokBlowoutLeads.$inferSelect;
export type InsertTiktokBlowoutLead = typeof tiktokBlowoutLeads.$inferInsert;


// ─── TikTok Campaign Settings (single-row admin config) ───────────────────────
// Drives the activation+24h deadline for the /tiktok-audience-revenue-engine
// funnel. NULL activation_at_ms means "campaign has not been launched yet".
// The single row is guaranteed by a CHECK (id = 1) constraint at the SQL layer.
export const tiktokCampaignSettings = mysqlTable("tiktok_campaign_settings", {
  id: int("id").primaryKey().default(1),
  activationAtMs: text("activation_at_ms"), // BIGINT, stored as string by drizzle/mysql2; nullable
  windowHours: int("window_hours").notNull().default(24),
  notes: varchar("notes", { length: 500 }),
  updatedAtMs: text("updated_at_ms").notNull(),
  updatedByUserId: int("updated_by_user_id"),
});
export type TiktokCampaignSettings = typeof tiktokCampaignSettings.$inferSelect;


// ─── TikTok Campaign Short-Link System ───────────────────────────────────────
// Each TikTok video gets a clean short link on the branded domain:
//   /go/{slug}  → redirects to the landing page (counts a click)
//   /dl/{slug}  → redirects to the video MP4 for download (counts a download)
// Labelling convention for slug: {industry}-{NN}, e.g. "plumbing-01", "hvac-03".
export const tiktokCampaigns = mysqlTable("tiktokCampaigns", {
  id: int("id").autoincrement().primaryKey(),
  /** Short URL code, lowercase. Used as /go/{slug} and /dl/{slug}. Unique. */
  slug: varchar("slug", { length: 96 }).notNull().unique(),
  /** Internal human label, e.g. "Plumbing — pain-point hook v1". */
  title: varchar("title", { length: 255 }).notNull(),
  /** Optional industry grouping, e.g. "plumbing", "hvac". */
  industry: varchar("industry", { length: 64 }),
  /** Absolute or app-relative URL of the MP4 the /dl link serves. */
  videoUrl: text("videoUrl"),
  /** App-relative landing path the /go link redirects to. Defaults to TikTok funnel. */
  landingPath: varchar("landingPath", { length: 255 })
    .default("/tiktok-audience-revenue-engine")
    .notNull(),
  /** Cumulative counters for quick at-a-glance performance. */
  clicks: int("clicks").default(0).notNull(),
  downloads: int("downloads").default(0).notNull(),
  active: boolean("active").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type TiktokCampaign = typeof tiktokCampaigns.$inferSelect;
export type InsertTiktokCampaign = typeof tiktokCampaigns.$inferInsert;


// ─── Team Username/Password Login ─────────────────────────────────────────────
// Simple credential login for a small, fixed internal team. Each row maps to a
// real `users` row via openId = `team:{username}` with role = admin, so the
// existing OAuth-based auth + /admin gating works unchanged.
export const teamUsers = mysqlTable("teamUsers", {
  id: int("id").autoincrement().primaryKey(),
  /** Lowercase login handle, e.g. "scott". Unique. */
  username: varchar("username", { length: 64 }).notNull().unique(),
  /** Display name, e.g. "Scott Hawkyard". */
  name: varchar("name", { length: 255 }).notNull(),
  /** scrypt hash in the form "scrypt$N$r$p$saltHex$hashHex". Never store plaintext. */
  passwordHash: text("passwordHash").notNull(),
  /** App role granted on login. */
  role: mysqlEnum("role", ["user", "admin"]).default("admin").notNull(),
  active: boolean("active").default(true).notNull(),
  lastSignedIn: timestamp("lastSignedIn"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type TeamUser = typeof teamUsers.$inferSelect;
export type InsertTeamUser = typeof teamUsers.$inferInsert;


// ─── BBP Internal People Portal ───────────────────────────────────────────────
// Single-tier portal: every teamUser has equal full access.

/** Announcements shown on the portal dashboard home. */
export const portalAnnouncements = mysqlTable("portalAnnouncements", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  body: text("body").notNull(),
  /** Display name of the author (a teamUser name). */
  author: varchar("author", { length: 255 }),
  pinned: boolean("pinned").default(false).notNull(),
  active: boolean("active").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type PortalAnnouncement = typeof portalAnnouncements.$inferSelect;
export type InsertPortalAnnouncement = typeof portalAnnouncements.$inferInsert;

/** Jobs/tasks assigned to a team member. */
export const portalAssignments = mysqlTable("portalAssignments", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  /** Username of the assigned team member (teamUsers.username). Null = unassigned. */
  assigneeUsername: varchar("assigneeUsername", { length: 64 }),
  /** Display name of assignee for quick render. */
  assigneeName: varchar("assigneeName", { length: 255 }),
  /** Optional link to a CRM customer this job is for. */
  customerId: int("customerId"),
  customerName: varchar("customerName", { length: 255 }),
  status: mysqlEnum("status", ["Assigned", "In Progress", "Submitted", "Approved", "Blocked"])
    .default("Assigned")
    .notNull(),
  priority: mysqlEnum("priority", ["Low", "Normal", "High", "Urgent"]).default("Normal").notNull(),
  dueAt: timestamp("dueAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type PortalAssignment = typeof portalAssignments.$inferSelect;
export type InsertPortalAssignment = typeof portalAssignments.$inferInsert;

/** Shared resources / SOPs / docs / links available to the whole team. */
export const portalResources = mysqlTable("portalResources", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  /** Category for grouping, e.g. "SOP", "Brand Asset", "Template", "Link". */
  category: varchar("category", { length: 64 }).default("General").notNull(),
  /** External or app-relative URL. */
  url: text("url"),
  active: boolean("active").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type PortalResource = typeof portalResources.$inferSelect;
export type InsertPortalResource = typeof portalResources.$inferInsert;

/** Work submitted by a team member against an assignment. */
export const portalDeliverables = mysqlTable("portalDeliverables", {
  id: int("id").autoincrement().primaryKey(),
  assignmentId: int("assignmentId"),
  /** Username of the submitter. */
  submitterUsername: varchar("submitterUsername", { length: 64 }),
  submitterName: varchar("submitterName", { length: 255 }),
  note: text("note"),
  /** Link to delivered work (URL) or storage key. */
  url: text("url"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type PortalDeliverable = typeof portalDeliverables.$inferSelect;
export type InsertPortalDeliverable = typeof portalDeliverables.$inferInsert;

/** Per-user onboarding checklist items. */
export const portalOnboarding = mysqlTable("portalOnboarding", {
  id: int("id").autoincrement().primaryKey(),
  username: varchar("username", { length: 64 }).notNull(),
  label: varchar("label", { length: 255 }).notNull(),
  done: boolean("done").default(false).notNull(),
  sortOrder: int("sortOrder").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type PortalOnboarding = typeof portalOnboarding.$inferSelect;
export type InsertPortalOnboarding = typeof portalOnboarding.$inferInsert;

/** Managed websites & web apps directory (the BBP portfolio). */
export const portalSites = mysqlTable("portalSites", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  /** "Website" | "Web App" | "Landing Page" | "Tool". */
  kind: varchar("kind", { length: 64 }).default("Website").notNull(),
  url: text("url"),
  /** Optional admin/management URL. */
  adminUrl: text("adminUrl"),
  description: text("description"),
  /** Client / owner business this site belongs to. */
  client: varchar("client", { length: 255 }),
  status: mysqlEnum("status", ["Live", "In Build", "Draft", "Paused", "Archived"])
    .default("Live")
    .notNull(),
  /** Tech stack note. */
  stack: varchar("stack", { length: 255 }),
  sortOrder: int("sortOrder").default(0).notNull(),
  active: boolean("active").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type PortalSite = typeof portalSites.$inferSelect;
export type InsertPortalSite = typeof portalSites.$inferInsert;

// ── Portal: Marketing Campaigns hub ───────────────────────────────────────────
/**
 * A marketing campaign groups everything we can show off to a prospect:
 * the marketing video(s), the landing page, the ad copy/scripts, and the
 * segmented performance metrics. Videos and scripts are stored as JSON arrays
 * so a campaign can hold many of each without extra join tables.
 */
export const portalCampaigns = mysqlTable("portalCampaigns", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  /** Short tagline / one-liner used in the card + share message. */
  tagline: text("tagline"),
  /** Primary acquisition channel, e.g. "TikTok", "Meta", "Google", "Email". */
  channel: varchar("channel", { length: 64 }).default("TikTok").notNull(),
  status: mysqlEnum("campaignStatus", ["Active", "Paused", "Draft", "Archived"])
    .default("Active")
    .notNull(),
  /** The public landing/funnel page this campaign drives traffic to. */
  landingUrl: text("landingUrl"),
  /** Optional offer summary shown on the detail page (e.g. "$695 setup + $395/mo"). */
  offer: text("offer"),
  /**
   * Marketing videos for this campaign.
   * Array of { label, url, thumbnail?, kind? } — kind e.g. "TikTok Ad" | "Walkthrough".
   */
  videos: json("videos").$type<
    Array<{ label: string; url: string; thumbnail?: string; kind?: string }>
  >(),
  /**
   * Ad copy / scripts / captions for this campaign.
   * Array of { label, body, kind? } — kind e.g. "Hook" | "Caption" | "VSL Script" | "DM".
   */
  scripts: json("scripts").$type<
    Array<{ label: string; body: string; kind?: string }>
  >(),
  /** Free-form internal notes (targeting, dayparting, do/don'ts). */
  notes: text("notes"),
  sortOrder: int("sortOrder").default(0).notNull(),
  active: boolean("active").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type PortalCampaign = typeof portalCampaigns.$inferSelect;
export type InsertPortalCampaign = typeof portalCampaigns.$inferInsert;

/**
 * Per-segment performance for a campaign. "Segment" is the audience/variant the
 * numbers belong to, e.g. "HVAC", "Restaurants", or "All". Storing raw counts
 * (impressions/clicks/signups/customers/revenueCents) lets the UI derive
 * conversion rates without persisting stale ratios.
 */
export const portalCampaignSegments = mysqlTable("portalCampaignSegments", {
  id: int("id").autoincrement().primaryKey(),
  campaignId: int("campaignId").notNull(),
  /** Audience/variant label this row reports on. */
  segment: varchar("segment", { length: 128 }).default("All").notNull(),
  impressions: int("impressions").default(0).notNull(),
  clicks: int("clicks").default(0).notNull(),
  signups: int("signups").default(0).notNull(),
  customers: int("customers").default(0).notNull(),
  /** Revenue stored in cents to avoid float drift. */
  revenueCents: int("revenueCents").default(0).notNull(),
  sortOrder: int("sortOrder").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type PortalCampaignSegment = typeof portalCampaignSegments.$inferSelect;
export type InsertPortalCampaignSegment = typeof portalCampaignSegments.$inferInsert;


/**
 * Sales reps (a.k.a. selling partners).
 *
 * Today these map 1:1 to the six BBP team members, but the table is standalone
 * so future outside partners can be added without a team login. Each rep has a
 * unique `referralCode` that is embedded in every collateral share link they
 * generate; that code is the attribution key when a prospect converts.
 *
 * `teamUsername` optionally links the rep to a `teamUsers.username` so the
 * portal can show "your" reps for the signed-in person.
 *
 * Commission is a single lifetime bps rate applied to attributed revenue. This
 * is intentionally simpler than the full referralPartners 2.0 engine — it is a
 * tracking/credit figure for the rep dashboard, not a Stripe Connect payout.
 */
export const salesReps = mysqlTable("salesReps", {
  id: int("id").autoincrement().primaryKey(),
  /** Display name, e.g. "Scott Hawkyard". */
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }),
  /** Unique attribution code embedded in share links, e.g. "scott". */
  referralCode: varchar("referralCode", { length: 64 }).notNull().unique(),
  /** Optional link to a teamUsers.username so we can show "my" reps. */
  teamUsername: varchar("teamUsername", { length: 64 }),
  /** Lifetime commission rate in basis points applied to attributed revenue. */
  commissionRateBps: int("commissionRateBps").default(1000).notNull(),
  active: boolean("active").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type SalesRep = typeof salesReps.$inferSelect;
export type InsertSalesRep = typeof salesReps.$inferInsert;

/**
 * Collateral shares.
 *
 * A rep bundles collateral (website links, reports, marketing collateral,
 * campaign videos) into one trackable link addressed to a named prospect. The
 * share carries a unique `token`; the public share page lives at /s/:token,
 * captures the rep's referralCode into the `bbp_ref_slug`-style attribution
 * cookie, and logs opens.
 *
 * When the prospect buys, the Stripe webhook resolves the share by token (or by
 * prospect email) and writes back `status='converted'`, `revenueCents`, and a
 * derived `commissionCents` so the rep gets credit on their dashboard.
 *
 * `items` is the snapshot of what was sent — each item is
 * { type: 'site'|'report'|'collateral'|'video'|'link', label, url }.
 */
export const collateralShares = mysqlTable("collateralShares", {
  id: int("id").autoincrement().primaryKey(),
  repId: int("repId").notNull(),
  /** Denormalized for fast lookups / webhook attribution. */
  repReferralCode: varchar("repReferralCode", { length: 64 }).notNull(),
  /** Unique token in the public URL /s/:token. */
  token: varchar("token", { length: 40 }).notNull().unique(),
  /** Prospect this was sent to (free-form; email optional). */
  prospectName: varchar("prospectName", { length: 255 }),
  prospectEmail: varchar("prospectEmail", { length: 320 }),
  prospectCompany: varchar("prospectCompany", { length: 255 }),
  /** Optional headline + note shown on the public share page. */
  title: varchar("title", { length: 255 }),
  message: text("message"),
  /** Optional campaign association for grouping/reporting. */
  campaignId: int("campaignId"),
  /** Snapshot of the collateral that was shared. */
  items: json("items").$type<
    Array<{ type: string; label: string; url: string }>
  >(),
  status: mysqlEnum("shareStatus", ["sent", "opened", "converted"]) 
    .default("sent")
    .notNull(),
  opens: int("opens").default(0).notNull(),
  lastOpenedAt: timestamp("lastOpenedAt"),
  /** Set when attributed purchase fires. */
  convertedAt: timestamp("convertedAt"),
  revenueCents: int("revenueCents").default(0).notNull(),
  commissionCents: int("commissionCents").default(0).notNull(),
  active: boolean("active").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type CollateralShare = typeof collateralShares.$inferSelect;
export type InsertCollateralShare = typeof collateralShares.$inferInsert;


// ════════════════════════════════════════════════════════════════════════
//  MASTER PRICING CONTROL CENTER
//  One canonical record for every package/price. Scott (owner) edits;
//  everyone else reads. Drives homepage, connected sites (JSON API + embed),
//  rep tracked links, and backend-verified Stripe checkout.
// ════════════════════════════════════════════════════════════════════════

/**
 * masterPackages — the single source of truth for all pricing & packages.
 * Money is stored in integer CENTS (USD). Booleans gate where it shows.
 */
export const masterPackages = mysqlTable("masterPackages", {
  id: int("id").autoincrement().primaryKey(),
  /** Stable slug used for routing, embeds, checkout, attribution. */
  slug: varchar("slug", { length: 96 }).notNull().unique(),
  /** Public name shown on cards. */
  name: varchar("name", { length: 160 }).notNull(),
  /** Internal-only name/label (not shown publicly). */
  internalName: varchar("internalName", { length: 160 }),
  /** One-line tagline above the name. */
  tagline: text("tagline"),
  /** Longer description / positioning. */
  description: text("description"),
  /** Best-fit buyer descriptor. */
  bestFit: varchar("bestFit", { length: 240 }),
  /** One-time setup fee in cents. 0 = none. */
  setupCents: int("setupCents").default(0).notNull(),
  /** Recurring monthly fee in cents. 0 = one-time only. */
  monthlyCents: int("monthlyCents").default(0).notNull(),
  /** Optional annual prepay price in cents. 0/null = not offered. */
  annualCents: int("annualCents").default(0),
  /** Optional promo price in cents (setup) — when > 0, shown as a sale. */
  promoSetupCents: int("promoSetupCents").default(0),
  /** Optional promo monthly price in cents. */
  promoMonthlyCents: int("promoMonthlyCents").default(0),
  /** Promo label e.g. "TikTok Launch Special". Empty = no promo banner. */
  promoLabel: varchar("promoLabel", { length: 120 }),
  /** What's included — array of bullet strings. */
  scope: json("scope").$type<string[]>().default([]),
  /** Included counts (free-form metadata: pages, audiencePages, services, tools...). */
  includes: json("includes").$type<Record<string, string | number>>().default({}),
  /** Target audience tags. */
  audiences: json("audiences").$type<string[]>().default([]),
  /** CTA button label. */
  ctaLabel: varchar("ctaLabel", { length: 80 }).default("Get Started"),
  /** Public scope/policy notes. */
  notes: text("notes"),
  /** Optional badge ("Most Popular", "Pilot"). */
  badge: varchar("badge", { length: 60 }),
  /** Accent color hex for the card. */
  accentColor: varchar("accentColor", { length: 16 }),
  /** Recommended/featured default. */
  featured: boolean("featured").default(false).notNull(),
  /** Visibility gates. */
  showOnWeb: boolean("showOnWeb").default(true).notNull(),
  showOnPartnerSites: boolean("showOnPartnerSites").default(true).notNull(),
  showToReps: boolean("showToReps").default(true).notNull(),
  /** Is this package buyable via Stripe checkout? */
  checkoutEnabled: boolean("checkoutEnabled").default(false).notNull(),
  /** Checkout mode: 'payment' (one-time), 'subscription', 'setup_plus_sub', or 'contact'. */
  checkoutMode: mysqlEnum("checkoutMode", ["payment", "subscription", "setup_plus_sub", "contact"]).default("contact").notNull(),
  /** Active = available; inactive = hidden everywhere. */
  active: boolean("active").default(true).notNull(),
  /** Sort order on pricing surfaces (ascending). */
  sortOrder: int("sortOrder").default(0).notNull(),
  /** Current published version number (bumps on each publish). */
  version: int("version").default(1).notNull(),
  /** Audit: who last changed it. */
  updatedByUsername: varchar("updatedByUsername", { length: 64 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type MasterPackage = typeof masterPackages.$inferSelect;
export type InsertMasterPackage = typeof masterPackages.$inferInsert;

/**
 * packageVersions — immutable snapshot of a package at publish time.
 * Used for audit history and to lock the exact price a checkout was created at.
 */
export const packageVersions = mysqlTable("packageVersions", {
  id: int("id").autoincrement().primaryKey(),
  packageId: int("packageId").notNull(),
  slug: varchar("slug", { length: 96 }).notNull(),
  version: int("version").notNull(),
  /** Full JSON snapshot of the package row at this version. */
  snapshot: json("snapshot").$type<Record<string, unknown>>().notNull(),
  changedByUsername: varchar("changedByUsername", { length: 64 }),
  changeNote: text("changeNote"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type PackageVersion = typeof packageVersions.$inferSelect;
export type InsertPackageVersion = typeof packageVersions.$inferInsert;

/**
 * clientPriceOverrides — a per-client/prospect custom price for a package.
 * Reps request; Scott approves. Approved overrides issue a custom checkout token
 * so the prospect pays the overridden price (verified server-side).
 */
export const clientPriceOverrides = mysqlTable("clientPriceOverrides", {
  id: int("id").autoincrement().primaryKey(),
  /** Random token used in the custom checkout / share link. */
  token: varchar("token", { length: 40 }).notNull().unique(),
  packageId: int("packageId").notNull(),
  packageSlug: varchar("packageSlug", { length: 96 }).notNull(),
  /** Who this override is for. */
  clientName: varchar("clientName", { length: 200 }).notNull(),
  clientEmail: varchar("clientEmail", { length: 320 }),
  clientCompany: varchar("clientCompany", { length: 200 }),
  /** Standard (reference) prices captured at request time, in cents. */
  standardSetupCents: int("standardSetupCents").default(0).notNull(),
  standardMonthlyCents: int("standardMonthlyCents").default(0).notNull(),
  /** Overridden prices in cents. */
  overrideSetupCents: int("overrideSetupCents").default(0).notNull(),
  overrideMonthlyCents: int("overrideMonthlyCents").default(0).notNull(),
  /** Optional added/removed scope notes. */
  adjustments: text("adjustments"),
  /** Reason / justification for the discount. */
  reason: text("reason"),
  /** Rep who requested it (team username). */
  requestedByUsername: varchar("requestedByUsername", { length: 64 }),
  /** Optional rep referral code so attribution still flows. */
  repReferralCode: varchar("repReferralCode", { length: 60 }),
  /** Approval workflow. */
  status: mysqlEnum("status", ["pending", "approved", "rejected", "expired", "purchased"]).default("pending").notNull(),
  approvedByUsername: varchar("approvedByUsername", { length: 64 }),
  approvedAt: timestamp("approvedAt"),
  expiresAt: timestamp("expiresAt"),
  purchasedAt: timestamp("purchasedAt"),
  revenueCents: int("revenueCents").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type ClientPriceOverride = typeof clientPriceOverrides.$inferSelect;
export type InsertClientPriceOverride = typeof clientPriceOverrides.$inferInsert;

/**
 * connectedSites — domains authorized to pull pricing via the public JSON API
 * and embed script. Each can be scoped to a subset of packages.
 */
export const connectedSites = mysqlTable("connectedSites", {
  id: int("id").autoincrement().primaryKey(),
  /** Public API key/token used in the embed/JSON request. */
  siteKey: varchar("siteKey", { length: 40 }).notNull().unique(),
  /** Primary domain, e.g. "wasatchroiai.com". */
  domain: varchar("domain", { length: 200 }).notNull(),
  name: varchar("name", { length: 200 }).notNull(),
  /** Optional partner attribution referral code applied to checkouts from this site. */
  partnerReferralCode: varchar("partnerReferralCode", { length: 60 }),
  /** If non-empty, only these package slugs are exposed to this site. Empty = all web-visible. */
  packageSlugs: json("packageSlugs").$type<string[]>().default([]),
  /** Theme hint for the embed: 'light' | 'dark' | 'auto'. */
  theme: mysqlEnum("theme", ["light", "dark", "auto"]).default("auto").notNull(),
  active: boolean("active").default(true).notNull(),
  createdByUsername: varchar("createdByUsername", { length: 64 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type ConnectedSite = typeof connectedSites.$inferSelect;
export type InsertConnectedSite = typeof connectedSites.$inferInsert;

/**
 * pricingAuditLog — append-only record of every pricing/package/override/site
 * /role/checkout event for accountability.
 */
export const pricingAuditLog = mysqlTable("pricingAuditLog", {
  id: int("id").autoincrement().primaryKey(),
  /** e.g. "package.update", "package.publish", "override.approve", "site.create", "checkout.created". */
  event: varchar("event", { length: 80 }).notNull(),
  /** Entity type + id for filtering. */
  entityType: varchar("entityType", { length: 60 }),
  entityId: int("entityId"),
  entityLabel: varchar("entityLabel", { length: 240 }),
  /** Optional before/after JSON. */
  prevValue: json("prevValue").$type<Record<string, unknown>>(),
  newValue: json("newValue").$type<Record<string, unknown>>(),
  actorUsername: varchar("actorUsername", { length: 64 }),
  note: text("note"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type PricingAuditLog = typeof pricingAuditLog.$inferSelect;
export type InsertPricingAuditLog = typeof pricingAuditLog.$inferInsert;


// ════════════════════════════════════════════════════════════════════════
//  BBP SALES CRM + COLLATERAL LIBRARY + CREATE SALES KIT ENGINE
//  Portfolio/collateral records are reusable sales assets. Reps open a
//  prospect, build a Sales Kit from approved collateral, pull LIVE pricing
//  from the master table, generate prospect-specific material, send a tracked
//  link, and see opens/clicks/pricing-views/checkout/purchases + attribution.
// ════════════════════════════════════════════════════════════════════════

/**
 * collateralAssets — the central Sales Collateral Library + Portfolio.
 *
 * Each website, web app, landing page, video, report, audit, case study, PDF,
 * one-pager, pricing comparison, proposal/email/text template, social post, QR,
 * referral link, checkout link, or concept site lives here as ONE reusable
 * record with two content layers:
 *   • SHORT layer (card): name, category, industry, shortSummary, screenshot,
 *     status, primaryUrl, capabilityTags.
 *   • EXPANDED layer (internal): fullDescription, audience, demonstrates,
 *     features, nextWork, internalNotes, related*, recommended*, review meta.
 *
 * Approval toggles gate who can send it (reps / partners) and whether it shows
 * on the public portfolio page. Internal notes are NEVER exposed publicly.
 */
export const collateralAssets = mysqlTable("collateralAssets", {
  id: int("id").autoincrement().primaryKey(),
  /** Stable slug for routing + dedupe. */
  slug: varchar("slug", { length: 140 }).notNull().unique(),
  /** Asset name, e.g. "GPS365.ai". */
  name: varchar("name", { length: 240 }).notNull(),
  /** Asset type — see PART 2 list. */
  assetType: mysqlEnum("assetType", [
    "website",
    "web-app",
    "portfolio-example",
    "landing-page",
    "video",
    "advertisement",
    "report",
    "website-audit",
    "case-study",
    "pdf",
    "one-pager",
    "pricing-comparison",
    "proposal-template",
    "email-template",
    "text-template",
    "social-post",
    "qr-code",
    "referral-link",
    "checkout-link",
    "concept-website",
  ]).default("website").notNull(),
  /** Portfolio category, e.g. "Client Website", "BBP Property", "Concept / Demo". */
  category: varchar("category", { length: 120 }).default("Client Website").notNull(),
  industry: varchar("industry", { length: 120 }),
  targetAudience: varchar("targetAudience", { length: 240 }),
  /** SHORT layer: one-sentence summary shown on cards. Keep it short. */
  shortSummary: text("shortSummary"),
  /** EXPANDED layer: full description shown only after opening the record. */
  fullDescription: text("fullDescription"),
  /** Primary public URL (the live site / page / asset). */
  primaryUrl: text("primaryUrl"),
  /** Representative screenshot URL (card image). */
  screenshotUrl: text("screenshotUrl"),
  /** Optional video thumbnail (for video assets). */
  videoThumbnailUrl: text("videoThumbnailUrl"),
  /** 3–5 capability tags. */
  capabilityTags: json("capabilityTags").$type<string[]>().default([]),
  /** Extra screenshots / media gallery. */
  screenshots: json("screenshots").$type<string[]>().default([]),
  /** What the project demonstrates (internal). */
  demonstrates: text("demonstrates"),
  /** Key visible features (internal). */
  keyFeatures: json("keyFeatures").$type<string[]>().default([]),
  /** Recommended use cases (drives Sales Kit recommendations). */
  recommendedUseCases: json("recommendedUseCases").$type<string[]>().default([]),
  /** Recommended prospect types (drives Sales Kit recommendations). */
  recommendedProspectTypes: json("recommendedProspectTypes").$type<string[]>().default([]),
  /** Related master package slug (links collateral to pricing). */
  relatedPackageSlug: varchar("relatedPackageSlug", { length: 96 }),
  /** Related campaign id. */
  relatedCampaignId: int("relatedCampaignId"),
  /** Client / owner of the project (internal). */
  clientOwner: varchar("clientOwner", { length: 240 }),
  /** Build/lifecycle status. */
  buildStatus: mysqlEnum("buildStatus", ["Live", "In Build", "Needs Update", "Concept", "Archived"]).default("Live").notNull(),
  /** Next work required (internal). */
  nextWork: text("nextWork"),
  /** Internal notes — NEVER shown publicly. */
  internalNotes: text("internalNotes"),
  /** Approval/visibility toggles. */
  publicVisible: boolean("publicVisible").default(false).notNull(),
  approvedForReps: boolean("approvedForReps").default(true).notNull(),
  approvedForPartners: boolean("approvedForPartners").default(false).notNull(),
  featured: boolean("featured").default(false).notNull(),
  sortOrder: int("sortOrder").default(0).notNull(),
  active: boolean("active").default(true).notNull(),
  /** Review meta. */
  lastReviewedAt: timestamp("lastReviewedAt"),
  createdByUsername: varchar("createdByUsername", { length: 64 }),
  updatedByUsername: varchar("updatedByUsername", { length: 64 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type CollateralAsset = typeof collateralAssets.$inferSelect;
export type InsertCollateralAsset = typeof collateralAssets.$inferInsert;

/**
 * crmAccounts — businesses (companies) in the CRM.
 */
export const crmAccounts = mysqlTable("crmAccounts", {
  id: int("id").autoincrement().primaryKey(),
  businessName: varchar("businessName", { length: 255 }).notNull(),
  industry: varchar("industry", { length: 128 }),
  website: varchar("website", { length: 512 }),
  address: varchar("address", { length: 320 }),
  city: varchar("city", { length: 128 }),
  state: varchar("state", { length: 64 }),
  phone: varchar("phone", { length: 32 }),
  mainEmail: varchar("mainEmail", { length: 320 }),
  /** Notes about the quality of their current website. */
  websiteQualityNotes: text("websiteQualityNotes"),
  currentServices: text("currentServices"),
  potentialOpportunities: text("potentialOpportunities"),
  /** Assigned rep (team username) and referral partner code. */
  assignedRepUsername: varchar("assignedRepUsername", { length: 64 }),
  referralPartnerCode: varchar("referralPartnerCode", { length: 64 }),
  leadSource: varchar("leadSource", { length: 128 }),
  campaignSource: varchar("campaignSource", { length: 128 }),
  status: mysqlEnum("accountStatus", ["Active", "Prospect", "Customer", "Dormant", "Lost"]).default("Prospect").notNull(),
  notes: text("notes"),
  createdByUsername: varchar("createdByUsername", { length: 64 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type CrmAccount = typeof crmAccounts.$inferSelect;
export type InsertCrmAccount = typeof crmAccounts.$inferInsert;

/**
 * crmContactsV2 — people, linked to an account. (Separate from legacy crmContacts.)
 */
export const crmContactsV2 = mysqlTable("crmContactsV2", {
  id: int("id").autoincrement().primaryKey(),
  firstName: varchar("firstName", { length: 128 }).notNull(),
  lastName: varchar("lastName", { length: 128 }),
  title: varchar("title", { length: 160 }),
  company: varchar("company", { length: 255 }),
  email: varchar("email", { length: 320 }),
  phone: varchar("phone", { length: 32 }),
  preferredContactMethod: mysqlEnum("preferredContactMethod", ["email", "phone", "text", "any"]).default("any").notNull(),
  /** Linked account. */
  accountId: int("accountId"),
  assignedRepUsername: varchar("assignedRepUsername", { length: 64 }),
  referralSource: varchar("referralSource", { length: 128 }),
  notes: text("notes"),
  lastContactDate: timestamp("lastContactDate"),
  nextFollowUpDate: timestamp("nextFollowUpDate"),
  createdByUsername: varchar("createdByUsername", { length: 64 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type CrmContactV2 = typeof crmContactsV2.$inferSelect;
export type InsertCrmContactV2 = typeof crmContactsV2.$inferInsert;

/** Canonical opportunity stages (PART 3-C). */
export const OPPORTUNITY_STAGES = [
  "New Lead",
  "Research Needed",
  "Contact Attempted",
  "Connected",
  "Needs Discovery",
  "Demo Scheduled",
  "Demo Completed",
  "Recommendation Sent",
  "Pricing Viewed",
  "Proposal Sent",
  "Follow-Up Needed",
  "Checkout Started",
  "Closed Won",
  "Closed Lost",
  "Long-Term Nurture",
] as const;

/**
 * crmOpportunities — a deal linked to an account (+ optional contacts).
 * Tracks pricing intent, lifecycle dates, and attribution.
 */
export const crmOpportunities = mysqlTable("crmOpportunities", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  accountId: int("accountId"),
  /** JSON array of linked contact ids. */
  contactIds: json("contactIds").$type<number[]>().default([]),
  assignedRepUsername: varchar("assignedRepUsername", { length: 64 }),
  referralPartnerCode: varchar("referralPartnerCode", { length: 64 }),
  leadSource: varchar("leadSource", { length: 128 }),
  campaign: varchar("campaign", { length: 128 }),
  industry: varchar("industry", { length: 128 }),
  /** Package the prospect is interested in (master slug). */
  packageInterestSlug: varchar("packageInterestSlug", { length: 96 }),
  /** Standard reference price captured for the deal, in cents. */
  standardSetupCents: int("standardSetupCents").default(0).notNull(),
  standardMonthlyCents: int("standardMonthlyCents").default(0).notNull(),
  /** Approved override token (links to clientPriceOverrides). */
  approvedOverrideToken: varchar("approvedOverrideToken", { length: 40 }),
  /** Estimated one-time and recurring value, in cents. */
  estimatedValueCents: int("estimatedValueCents").default(0).notNull(),
  recurringEstimateCents: int("recurringEstimateCents").default(0).notNull(),
  stage: mysqlEnum("opportunityStage", OPPORTUNITY_STAGES).default("New Lead").notNull(),
  /** 0–100 probability. */
  probability: int("probability").default(0).notNull(),
  lastActivityAt: timestamp("lastActivityAt"),
  nextAction: text("nextAction"),
  nextFollowUpDate: timestamp("nextFollowUpDate"),
  proposalSentAt: timestamp("proposalSentAt"),
  pricingViewedAt: timestamp("pricingViewedAt"),
  checkoutStartedAt: timestamp("checkoutStartedAt"),
  closedWonAt: timestamp("closedWonAt"),
  closedLostAt: timestamp("closedLostAt"),
  notes: text("notes"),
  createdByUsername: varchar("createdByUsername", { length: 64 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type CrmOpportunity = typeof crmOpportunities.$inferSelect;
export type InsertCrmOpportunity = typeof crmOpportunities.$inferInsert;

/**
 * crmActivities — append-only timeline of interactions (calls, emails, texts,
 * meetings, notes, tasks, links sent, kits sent, views, submissions, checkout,
 * purchases). Linked to account / contact / opportunity.
 */
export const crmActivities = mysqlTable("crmActivities", {
  id: int("id").autoincrement().primaryKey(),
  activityType: mysqlEnum("activityType", [
    "call",
    "email",
    "text",
    "meeting",
    "note",
    "task",
    "link-sent",
    "kit-sent",
    "page-viewed",
    "video-viewed",
    "pricing-viewed",
    "form-submission",
    "checkout-started",
    "purchase",
  ]).default("note").notNull(),
  accountId: int("accountId"),
  contactId: int("contactId"),
  opportunityId: int("opportunityId"),
  salesKitId: int("salesKitId"),
  subject: varchar("subject", { length: 255 }),
  body: text("body"),
  /** For task activities. */
  dueAt: timestamp("dueAt"),
  completed: boolean("completed").default(false).notNull(),
  actorUsername: varchar("actorUsername", { length: 64 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type CrmActivity = typeof crmActivities.$inferSelect;
export type InsertCrmActivity = typeof crmActivities.$inferInsert;

/**
 * salesKits — a prospect-specific bundle generated by the Create Sales Kit
 * builder. Carries a unique public token (shareable tracked page at /k/:token),
 * a snapshot of selected collateral, a snapshot of LIVE pricing at build time,
 * rep + partner + campaign attribution, and tracked engagement counters.
 */
export const salesKits = mysqlTable("salesKits", {
  id: int("id").autoincrement().primaryKey(),
  /** Public token for the tracked kit page /k/:token. */
  token: varchar("token", { length: 40 }).notNull().unique(),
  title: varchar("title", { length: 255 }).notNull(),
  /** Prospect snapshot. */
  prospectName: varchar("prospectName", { length: 255 }),
  prospectCompany: varchar("prospectCompany", { length: 255 }),
  prospectEmail: varchar("prospectEmail", { length: 320 }),
  prospectIndustry: varchar("prospectIndustry", { length: 128 }),
  prospectWebsite: varchar("prospectWebsite", { length: 512 }),
  /** CRM links. */
  accountId: int("accountId"),
  opportunityId: int("opportunityId"),
  /** Attribution. */
  repUsername: varchar("repUsername", { length: 64 }),
  repReferralCode: varchar("repReferralCode", { length: 64 }),
  referralPartnerCode: varchar("referralPartnerCode", { length: 64 }),
  campaign: varchar("campaign", { length: 128 }),
  /** Optional rep-written intro shown on the kit page. */
  introMessage: text("introMessage"),
  /** Snapshot of selected collateral: [{ assetId, name, assetType, url, screenshotUrl, shortSummary }]. */
  items: json("items").$type<
    Array<{ assetId: number; name: string; assetType: string; url: string; screenshotUrl?: string; shortSummary?: string }>
  >().default([]),
  /** Snapshot of pricing at build time (LIVE from master table). */
  packageSlug: varchar("packageSlug", { length: 96 }),
  packageName: varchar("packageName", { length: 240 }),
  priceSetupCents: int("priceSetupCents").default(0).notNull(),
  priceMonthlyCents: int("priceMonthlyCents").default(0).notNull(),
  /** Whether an approved client override was applied. */
  overrideToken: varchar("overrideToken", { length: 40 }),
  /** Checkout link (master pricing or override checkout). */
  checkoutUrl: text("checkoutUrl"),
  /** Generated material snapshots. */
  proposalHtml: text("proposalHtml"),
  emailBody: text("emailBody"),
  textBody: text("textBody"),
  followUpBody: text("followUpBody"),
  status: mysqlEnum("salesKitStatus", ["draft", "sent", "opened", "converted"]).default("draft").notNull(),
  /** Engagement counters. */
  opens: int("opens").default(0).notNull(),
  clicks: int("clicks").default(0).notNull(),
  pricingViews: int("pricingViews").default(0).notNull(),
  formSubmissions: int("formSubmissions").default(0).notNull(),
  checkoutStarts: int("checkoutStarts").default(0).notNull(),
  purchases: int("purchases").default(0).notNull(),
  revenueCents: int("revenueCents").default(0).notNull(),
  commissionCents: int("commissionCents").default(0).notNull(),
  lastOpenedAt: timestamp("lastOpenedAt"),
  sentAt: timestamp("sentAt"),
  convertedAt: timestamp("convertedAt"),
  active: boolean("active").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type SalesKit = typeof salesKits.$inferSelect;
export type InsertSalesKit = typeof salesKits.$inferInsert;

/**
 * salesKitEvents — append-only engagement log for a sales kit (opens, clicks,
 * pricing views, form submissions, checkout starts, purchases). Powers the
 * Sales Kit History view and per-rep attribution reporting.
 */
export const salesKitEvents = mysqlTable("salesKitEvents", {
  id: int("id").autoincrement().primaryKey(),
  salesKitId: int("salesKitId").notNull(),
  kitToken: varchar("kitToken", { length: 40 }).notNull(),
  eventType: mysqlEnum("kitEventType", [
    "open",
    "click",
    "pricing-view",
    "video-view",
    "form-submission",
    "checkout-start",
    "purchase",
  ]).notNull(),
  /** Optional detail, e.g. which asset/url was clicked. */
  detail: varchar("detail", { length: 512 }),
  /** Revenue (cents) for purchase events. */
  revenueCents: int("revenueCents").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type SalesKitEvent = typeof salesKitEvents.$inferSelect;
export type InsertSalesKitEvent = typeof salesKitEvents.$inferInsert;
