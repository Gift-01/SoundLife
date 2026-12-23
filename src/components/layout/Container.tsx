import { cn } from "@/lib/utils";

const widths = {
  /** --content-width (1160px, growing to 1320px on very wide screens): every section by default. */
  content: "max-w-[calc(var(--content-width)+2*var(--gutter))]",
  /** 680px: long passages of text. */
  prose: "max-w-[calc(680px+2*var(--gutter))]",
};

type ContainerProps = React.ComponentProps<"div"> & { size?: keyof typeof widths };

/** Side padding is 20px on phones, 24px on large phones, 32px on tablets and 40px on desktops. */
export function Container({ className, size = "content", ...props }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-(--gutter) [--gutter:1.25rem] sm:[--gutter:1.5rem] md:[--gutter:2rem] lg:[--gutter:2.5rem]",
        widths[size],
        className,
      )}
      {...props}
    />
  );
}
