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
import { cn } from "@/lib/utils";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger render={<Button variant="ghost" className="size-11 lg:hidden" />}>
        <Menu aria-hidden="true" className="size-6" />
        <span className="sr-only">Open menu</span>
      </SheetTrigger>
      <SheetContent
        showCloseButton={false}
        className="dark bg-background text-foreground data-[side=right]:w-full"
      >
        <SheetHeader className="px-6 pt-6">
          <SheetTitle className="text-lg">Menu</SheetTitle>
          <SheetDescription className="sr-only">Main website pages</SheetDescription>
        </SheetHeader>
        <SheetClose
          render={<Button variant="ghost" className="absolute top-3.5 right-4 size-11" />}
        >
          <X aria-hidden="true" className="size-6" />
          <span className="sr-only">Close menu</span>
        </SheetClose>
        <nav aria-label="Mobile" className="px-6">
          <NavLinks
            onNavigate={close}
            className="divide-y"
            linkClassName="min-h-14 text-2xl font-semibold"
          />
        </nav>
        <div className="mt-auto p-6">
          <Link
            href="/booking"
            onClick={close}
            className={cn(buttonVariants(), "h-12 w-full text-base")}
          >
            Book a Service
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
}
