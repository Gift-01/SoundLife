"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

import { NavLinks } from "@/components/layout/NavLinks";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { contact, primaryAction } from "@/data/site";
import { whatsappUrl } from "@/lib/contact-links";
import { cn } from "@/lib/utils";

/** Below 1024px. The sheet traps focus, closes on Escape and returns focus to the menu button. */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger render={<Button variant="ghost" className="size-11 rounded-full hover:bg-foreground/10 aria-expanded:bg-foreground/10 lg:hidden" />}>
        <Menu aria-hidden="true" className="size-6" />
        <span className="sr-only">Open menu</span>
      </SheetTrigger>
      <SheetContent showCloseButton={false} className="bg-background data-[side=right]:w-full">
        <SheetHeader className="h-16 justify-center px-6">
          <SheetTitle className="text-label text-muted-foreground">Menu</SheetTitle>
          <SheetDescription className="sr-only">Main website pages</SheetDescription>
        </SheetHeader>
        <SheetClose
          render={<Button variant="ghost" className="absolute top-2.5 right-4 size-11 rounded-full" />}
        >
          <X aria-hidden="true" className="size-6" />
          <span className="sr-only">Close menu</span>
        </SheetClose>
        <nav aria-label="Mobile" className="px-6">
          <NavLinks onNavigate={close} variant="list" className="divide-y border-y" />
        </nav>
        <div className="mt-auto grid gap-4 p-6">
          <Link
            href={primaryAction.href}
            onClick={close}
            className={cn(buttonVariants({ size: "cta" }), "w-full")}
          >
            {primaryAction.label}
          </Link>
          {(contact.email || contact.whatsapp) && (
            <p className="flex flex-wrap gap-x-6 text-sm">
              {contact.email && (
                <a href={`mailto:${contact.email}`} className="inline-flex min-h-11 items-center underline decoration-primary underline-offset-4">
                  {contact.email}
                </a>
              )}
              {contact.whatsapp && (
                <a
                  href={whatsappUrl(contact.whatsapp)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center underline decoration-primary underline-offset-4"
                >
                  WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </p>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
