import Link from "next/link";
import type { VariantProps } from "class-variance-authority";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ButtonLinkProps = React.ComponentProps<typeof Link> &
  Pick<VariantProps<typeof buttonVariants>, "variant"> & { size?: "default" | "sm" };

/**
 * A link that looks like a button. Use Button itself for actions that do not navigate.
 * "default" is the copper primary action (one per view); "outline" is the secondary action.
 */
export function ButtonLink({ className, variant, size = "default", ...props }: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        buttonVariants({ variant }),
        "rounded-xs font-medium transition-colors",
        size === "default" ? "h-12 px-5 text-[0.9375rem]" : "h-10 px-4 text-[0.9375rem]",
        variant !== "outline" && variant !== "ghost" && "hover:bg-[#7e4f35]",
        variant === "outline" &&
          "border-foreground bg-transparent text-foreground hover:bg-muted",
        className,
      )}
      {...props}
    />
  );
}
