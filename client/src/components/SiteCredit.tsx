import { ArrowUpRight } from "lucide-react";

const portfolioUrl =
  "https://portfolio-site-elisha-oigaras-projects.vercel.app";

/** Quiet Authority: a small, deliberate maker's mark in the site footer. */
export default function SiteCredit() {
  return (
    <p className="flex items-center gap-2 text-[11px] leading-5 text-[#9fbdad]">
      <span
        aria-hidden="true"
        className="size-1.5 shrink-0 rounded-full bg-[#c9a227]"
      />
      <span>
        Website designed &amp; developed by{" "}
        <a
          href={portfolioUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1 font-semibold text-[#d7e6db] underline decoration-[#c9a227]/40 decoration-1 underline-offset-4 transition-colors hover:text-[#c9a227] hover:decoration-[#c9a227]"
        >
          Elisha Lambert
          <ArrowUpRight
            size={12}
            aria-hidden="true"
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </span>
    </p>
  );
}
