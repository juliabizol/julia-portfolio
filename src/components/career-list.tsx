"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

export type CareerItem = {
  period: string;
  title: string;
  org: string;
  desc: string;
  logo: string;
  company: string;
};

/** How many experiences stay visible while the list is collapsed. */
const VISIBLE_COUNT = 3;

function CareerRow({ item }: { item: CareerItem }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-4 md:gap-12 py-8 md:py-10 border-t border-slate-800/60">
      <div className="flex items-start gap-4">
        <Image
          src={item.logo}
          alt={`${item.company} logo`}
          width={56}
          height={56}
          className="shrink-0"
        />
        <div>
          <p className="text-[13px] font-medium text-slate-400 mb-1">
            {item.period}
          </p>
          <p className="text-[15px] font-semibold text-white">{item.title}</p>
          <p className="text-[13px] text-slate-400 mt-0.5">{item.org}</p>
        </div>
      </div>
      <p className="text-[16px] leading-[26px] text-slate-300 max-w-[68ch]">
        {item.desc}
      </p>
    </div>
  );
}

/**
 * Career Journey list: shows the first few experiences and reveals the rest
 * on demand.
 *
 * The extra rows live in a CSS grid whose single row animates between 0fr
 * and 1fr, so the transition follows the content's real height at every
 * breakpoint without measuring it in JS. While collapsed the region is
 * `inert`, which removes it from the tab order and the accessibility tree.
 */
export function CareerList({ items }: { items: CareerItem[] }) {
  const [expanded, setExpanded] = useState(false);
  const regionId = useId();
  const lastVisibleRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const visible = items.slice(0, VISIBLE_COUNT);
  const earlier = items.slice(VISIBLE_COUNT);

  if (earlier.length === 0) {
    return (
      <div className="flex flex-col">
        {visible.map((item) => (
          <CareerRow key={item.company + item.period} item={item} />
        ))}
      </div>
    );
  }

  const toggle = () => {
    if (expanded) {
      // Collapsing removes content above the control. Keep the end of the
      // last always-visible experience where the control currently sits on
      // screen, so the list folds up into it instead of the page jumping.
      const lastVisible = lastVisibleRef.current;
      const button = buttonRef.current;
      if (lastVisible && button) {
        const buttonTop = button.getBoundingClientRect().top;
        const lastBottom = lastVisible.getBoundingClientRect().bottom + window.scrollY;
        window.scrollTo({ top: Math.max(0, lastBottom - buttonTop), behavior: "instant" });
      }
    }
    setExpanded((value) => !value);
  };

  return (
    <div className="flex flex-col">
      {visible.map((item, i) => (
        <div
          key={item.company + item.period}
          ref={i === visible.length - 1 ? lastVisibleRef : undefined}
        >
          <CareerRow item={item} />
        </div>
      ))}

      <div
        id={regionId}
        inert={!expanded}
        className={`grid transition-[grid-template-rows,opacity] duration-[250ms] ease-out motion-reduce:transition-none ${
          expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          {earlier.map((item) => (
            <CareerRow key={item.company + item.period} item={item} />
          ))}
        </div>
      </div>

      {/* No top border: the divider above the control comes from the first
          hidden row (between the third and fourth experiences), so it only
          appears — and fades in — when the list is expanded. */}
      <div className="pt-0 pb-3 md:pb-4">
        <button
          ref={buttonRef}
          type="button"
          onClick={toggle}
          aria-expanded={expanded}
          aria-controls={regionId}
          className="-mx-2 inline-flex min-h-11 items-center gap-1.5 rounded-md px-2 text-[14px] font-medium text-violet-300 transition-colors hover:text-white active:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
        >
          {expanded ? "Show less" : "View earlier experience"}
          <ChevronDown
            aria-hidden="true"
            size={16}
            strokeWidth={2}
            className={`transition-transform duration-[250ms] ease-out motion-reduce:transition-none ${
              expanded ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>
    </div>
  );
}
