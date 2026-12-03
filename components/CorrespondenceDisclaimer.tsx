/*
 * Electronic communications & formal correspondence disclaimer.
 * Approved legal text: keep it verbatim and in this one place. It renders in the
 * footer (compact small print) and on /contact (full notice).
 */
export const DISCLAIMER_HEADING =
  "Electronic Communications & Formal Correspondence Disclaimer";

export const DISCLAIMER_PARAGRAPHS = [
  "General email addresses, website contact forms, and electronic inquiry submissions are provided as a convenience for general informational purposes. Submission of an inquiry, question, complaint, or other correspondence through these channels does not guarantee acknowledgment, a response, or resolution, nor does it independently establish an obligation for the organization to respond.",
  "Individuals wishing to submit a formal complaint, grievance, request, or other official correspondence are encouraged to submit written documentation via U.S. mail, preferably certified mail, to the physical address of the respective facility or its designated corporate office, addressed to Administration with attention to Michael Zornberg.",
  "Electronic communication channels are not intended for emergencies, urgent clinical concerns, or the transmission of confidential or sensitive patient information.",
  "Nothing in this disclaimer is intended to limit or waive any patient rights, employment rights, established grievance procedures, or obligations of the organization under applicable state or federal laws and regulations.",
] as const;

type Props = {
  /** "compact" = footer small print; "full" = readable notice on the contact page. */
  variant?: "compact" | "full";
  /** Heading level that fits the surrounding outline. */
  headingLevel?: 2 | 3 | 4;
  className?: string;
};

export default function CorrespondenceDisclaimer({
  variant = "full",
  headingLevel = 3,
  className = "",
}: Props) {
  const Heading = `h${headingLevel}` as "h2" | "h3" | "h4";
  const headingId = `correspondence-disclaimer-${variant}`;

  if (variant === "compact") {
    return (
      <aside aria-labelledby={headingId} className={`max-w-5xl ${className}`}>
        <Heading
          id={headingId}
          className="text-sm font-semibold uppercase tracking-wider text-white"
        >
          {DISCLAIMER_HEADING}
        </Heading>
        <div className="mt-3 space-y-2 text-xs leading-relaxed text-white/70">
          {DISCLAIMER_PARAGRAPHS.map((p) => (
            <p key={p.slice(0, 32)}>{p}</p>
          ))}
        </div>
      </aside>
    );
  }

  return (
    <aside
      aria-labelledby={headingId}
      className={`rounded-3xl border border-ocean-100 border-l-4 border-l-ocean-500 bg-foam p-7 sm:p-8 ${className}`}
    >
      <Heading id={headingId} className="text-xl font-semibold leading-snug text-navy sm:text-2xl">
        {DISCLAIMER_HEADING}
      </Heading>
      <div className="mt-4 max-w-4xl space-y-3 text-[0.95rem] leading-relaxed text-navy/80">
        {DISCLAIMER_PARAGRAPHS.map((p) => (
          <p key={p.slice(0, 32)}>{p}</p>
        ))}
      </div>
    </aside>
  );
}
