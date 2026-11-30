import { useSyncExternalStore } from "react";
import { toIso } from "@/lib/date";

/** Short, and not a timer set for midnight, which sleep would delay. */
const CHECK_MS = 1_000;

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, CHECK_MS);
  return () => clearInterval(timer);
}

/** Today's date as the jobs write it, moving on at midnight. */
export function useToday(): string {
  return useSyncExternalStore(subscribe, () => toIso(new Date()));
}
