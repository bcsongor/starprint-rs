import { useState } from "react";
import { useToday } from "@/hooks/use-today";
import {
  DEFAULT_NOTE,
  DEFAULT_PICTURE,
  DEFAULT_QR,
  DEFAULT_TEST_PAGE,
  DEFAULT_TEXT,
  type Job,
} from "@/lib/api";
import { isReady, type Jobs, type Kind } from "@/lib/job";

const INITIAL: Jobs = {
  "task-card": {
    kind: "task-card",
    text: "",
    priority: false,
    reference: null,
    due: null,
  },
  text: { kind: "text", ...DEFAULT_TEXT },
  note: { kind: "note", ...DEFAULT_NOTE },
  qr: { kind: "qr", ...DEFAULT_QR },
  "test-page": { kind: "test-page", ...DEFAULT_TEST_PAGE },
  picture: { kind: "picture", ...DEFAULT_PICTURE },
};

/**
 * The forms' state: a job of every kind, so each tab keeps what was
 * typed into it, the picture chosen, and which of them is showing. A
 * task card is due today, whatever day that becomes, until its date is
 * picked or cleared.
 */
export function useJobForm() {
  const [workflow, setWorkflow] = useState<Kind>("task-card");
  const [stored, setStored] = useState(INITIAL);
  const [duePicked, setDuePicked] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  const today = useToday();
  const card = stored["task-card"];
  const jobs: Jobs = duePicked
    ? stored
    : { ...stored, "task-card": { ...card, due: today } };
  const job = jobs[workflow];
  // Only a picture job carries the picture.
  const image = job.kind === "picture" ? file : null;

  /** Keeps `job` as what its kind's form holds. */
  const put = (job: Job) => {
    if (job.kind === "task-card" && job.due !== jobs["task-card"].due) {
      setDuePicked(true);
    }
    setStored((stored) => ({ ...stored, [job.kind]: job }));
  };

  /** Puts `job` in its form and shows it, to change and send again. */
  const load = (job: Job) => {
    put(job);
    // The card's own date, even when that is today's.
    if (job.kind === "task-card") setDuePicked(true);
    setWorkflow(job.kind);
  };

  return {
    today,
    workflow,
    setWorkflow,
    jobs,
    job,
    image,
    ready: isReady(job, image),
    file,
    setFile,
    put,
    load,
  };
}
