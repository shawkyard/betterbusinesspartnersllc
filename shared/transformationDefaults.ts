// ============================================================================
// Default copy / disclosure constants for the BBP Website Transformations
// engine. Extracted into its own module so transformations.ts and
// transformationCases.ts can both import it without forming an import cycle
// (which previously caused a temporal-dead-zone runtime error in dev).
// ============================================================================

/** Default safe-harbor disclosure for concept demonstrations (brief: pages 7-8). */
export const DEFAULT_CONCEPT_DISCLOSURE =
  "This independent redesign demonstration was created by Better Business Partners using publicly available business information. It is not presented as a verified client-results case study.";

/** Default disclosure for any business-value claims attached to a case. */
export const DEFAULT_BUSINESS_VALUE_DISCLOSURE =
  "This demonstration presents a website and sales-path strategy. Actual appointment, lead or revenue outcomes cannot be stated unless a site is approved, launched and measured.";

/** Image-authenticity policy shown alongside concept visuals. */
export const DEFAULT_IMAGE_AUTHENTICITY_STATEMENT =
  "BBP concepts are designed around authentic business identity. Real business images are used only from approved or source-verified materials, and public display is subject to authorization where required.";

/** Default CTA copy used when a case doesn't provide its own. */
export const DEFAULT_CTA_HEADLINE =
  "What Customer Types Is Your Current Website Not Speaking To Yet?";
export const DEFAULT_CTA_BODY =
  "Better Business Partners builds transformation previews that show how your existing story, services and customer opportunities could become a more complete sales website.";
export const DEFAULT_CTA_BUTTON_LABEL = "Request My Website Transformation Preview";
