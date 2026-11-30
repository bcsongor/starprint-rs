import { format } from "date-fns";

/** `date` as a task card's due date is written. */
export function toIso(date: Date): string {
  return format(date, "yyyy-MM-dd");
}
