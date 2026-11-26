import {
  REQUEST_CITY,
  REQUEST_CLOSING,
  REQUEST_ESTIMATED_TOTAL,
  REQUEST_NOT_PROVIDED,
  REQUEST_QUOTE_NEEDED,
  WHATSAPP_BASE_URL,
  WHATSAPP_REQUEST_GREETING,
} from "../constants/whatsapp";
import type { ErrandRequest } from "../types/contact";

export function buildWhatsAppHref(number: string, text: string): string {
  return `${WHATSAPP_BASE_URL}/${number}?text=${encodeURIComponent(text)}`;
}

/** WhatsApp link that lets the visitor pick a contact and share the given text. */
export function buildWhatsAppShareHref(text: string): string {
  return `${WHATSAPP_BASE_URL}/?text=${encodeURIComponent(text)}`;
}

function orNotProvided(value: string): string {
  return value || REQUEST_NOT_PROVIDED;
}

export function buildErrandMessage(request: ErrandRequest): string {
  return [
    WHATSAPP_REQUEST_GREETING,
    `Order ID: ${request.orderId}`,
    "Services:",
    `• ${request.service}`,
    `Name: ${request.name}`,
    `Email: ${REQUEST_NOT_PROVIDED}`,
    `WhatsApp: ${request.phone}`,
    `I am a: ${request.customerType}`,
    // The form asks one free-text "When do you need it?" question, so date and time share a line.
    `Date/Time: ${orNotProvided(request.timing)}`,
    `City: ${REQUEST_CITY}`,
    `Location: ${request.location}`,
    `Details: ${request.details}`,
    `Estimated fixed total: ${REQUEST_ESTIMATED_TOTAL}`,
    `Quote needed: ${REQUEST_QUOTE_NEEDED}`,
    REQUEST_CLOSING,
  ].join("\n");
}
