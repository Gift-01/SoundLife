import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const looks = {
  /** Cyan: the main action of a view. */
  default: "",
  /** The secondary action. Works on light and dark surfaces. */
  outline:
    "border-foreground/30 bg-transparent text-foreground hover:border-foreground hover:bg-foreground/5",
  /** The surface's text colour, filled: off-white on charcoal, charcoal on off-white. */
  solid: "bg-foreground text-background hover:bg-foreground/85",
};

type ButtonLinkProps = React.ComponentProps<typeof Link> & {
  variant?: keyof typeof looks;
  size?: "default" | "sm";
};

/** A link that looks like a button. Use Button itself for actions that do not navigate. */
export function ButtonLink({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        buttonVariants({ size: size === "sm" ? "cta-sm" : "cta" }),
        looks[variant],
        className,
      )}
      {...props}
    />
  );
}
