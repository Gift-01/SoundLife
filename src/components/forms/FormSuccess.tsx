"use client";

import { useEffect, useRef } from "react";
import { CircleCheck } from "lucide-react";

import { Button } from "@/components/ui/button";

type FormSuccessProps = { title: string; onReset: () => void; resetLabel: string };

/** States clearly that nothing was sent, because this version of the site has no backend. */
export function FormSuccess({ title, onReset, resetLabel }: FormSuccessProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div className="rounded-2xl border bg-card p-8">
      <CircleCheck aria-hidden="true" className="size-10 text-primary" />
      <h2 ref={headingRef} tabIndex={-1} className="mt-5 scroll-mt-40 text-h3 outline-none">
        {title}
      </h2>
      <p className="mt-3 max-w-prose text-lg text-pretty">
        This is a demonstration.{" "}
        <strong>Nothing has been sent to Lifesound Productions</strong>, and your details have not
        left this device.
      </p>
      <Button variant="outline" onClick={onReset} size="cta" className="mt-6">
        {resetLabel}
      </Button>
    </div>
  );
}
