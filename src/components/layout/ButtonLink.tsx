import Link from "next/link";
import type { VariantProps } from "class-variance-authority";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ButtonLinkProps = React.ComponentProps<typeof Link> &
  Pick<VariantProps<typeof buttonVariants>, "variant">;

/** A link that looks like a button. Use Button itself for actions that do not navigate. */
export function ButtonLink({ className, variant, ...props }: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        buttonVariants({ variant }),
        "h-12 px-6 text-base",
        variant === "outline" && "border-foreground/30 bg-transparent hover:border-foreground hover:bg-transparent",
        className,
      )}
      {...props}
    />
  );
}
