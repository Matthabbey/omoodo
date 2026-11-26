import { BRAND_NAME } from "./brand";

/** Business number in international format with digits only; empty when not configured. */
export const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
export const WHATSAPP_BASE_URL = "https://wa.me";
export const WHATSAPP_GREETING = `Hello ${BRAND_NAME}, I'd like to ask about your services.`;
export const WHATSAPP_FAB_LABEL = "WhatsApp us";

/** Request-form message: greeting, order ID prefix, the fallback for unanswered optional questions, and the fixed closing lines. */
export const WHATSAPP_REQUEST_GREETING = `Hello ${BRAND_NAME}, I just submitted a request.`;
export const ORDER_ID_PREFIX = "OMD";
/** Ọmọ Ọdọ currently operates only in Lagos, so every request names it as the city. */
export const REQUEST_CITY = "Lagos";
export const REQUEST_NOT_PROVIDED = "Not provided";
export const REQUEST_ESTIMATED_TOTAL = "To be confirmed";
export const REQUEST_QUOTE_NEEDED = "Yes";
export const REQUEST_CLOSING = "Please confirm availability and final price.";
