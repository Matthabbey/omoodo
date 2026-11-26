import { ORDER_ID_PREFIX } from "../constants/whatsapp";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const CODE_LENGTH = 4;

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

/**
 * Reference ID for a request, e.g. `OMD-261126-1432-MCVO`: the local date (YYMMDD) and time (HHMM)
 * of submission plus four random letters. Not sequential — there is no backend counter.
 */
export function createOrderId(now: Date = new Date()): string {
  const date = `${pad(now.getFullYear() % 100)}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
  const time = `${pad(now.getHours())}${pad(now.getMinutes())}`;
  const random = crypto.getRandomValues(new Uint8Array(CODE_LENGTH));
  const code = Array.from(random, (byte) => LETTERS[byte % LETTERS.length]).join("");
  return `${ORDER_ID_PREFIX}-${date}-${time}-${code}`;
}
