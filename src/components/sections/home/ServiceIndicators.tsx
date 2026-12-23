import { ArrowRight } from "lucide-react";

import { serviceAnchor, serviceMeta } from "@/components/sections/home/serviceMeta";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

/** The hero's index of the four services. Each item jumps to its card in the Services section. */
export function ServiceIndicators({ className }: { className?: string }) {
  return (
    <nav aria-label="Services" className={className}>
      <ul className="grid border-t sm:grid-cols-2">
        {services.map(({ id }) => {
          const { shortTitle, icon: Icon } = serviceMeta[id];
          return (
            <li key={id} className="border-b sm:odd:border-r sm:odd:pr-4 sm:even:pl-4">
              <a
                href={`#${serviceAnchor(id)}`}
                className={cn(
                  "group flex min-h-14 items-center gap-3 text-[0.9375rem] font-medium",
                  "hover:underline hover:decoration-copper hover:underline-offset-4",
                )}
              >
                <Icon aria-hidden="true" strokeWidth={1.5} className="size-6 shrink-0" />
                <span className="flex-1">{shortTitle}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 opacity-0 transition duration-200 group-hover:translate-x-1 group-hover:opacity-100"
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
