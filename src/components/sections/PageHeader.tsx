import { Container } from "@/components/layout/Container";

type PageHeaderProps = { title: string; children?: React.ReactNode };

/** The page title and introduction, used at the top of every page except Home. */
export function PageHeader({ title, children }: PageHeaderProps) {
  return (
    <Container className="pt-14 pb-16 md:pt-20 md:pb-20 lg:pt-24 lg:pb-24">
      <h1 className="enter max-w-[52rem] text-hero">{title}</h1>
      {children && (
        <p className="enter mt-6 max-w-[38rem] text-lead text-muted-foreground [animation-delay:80ms]">
          {children}
        </p>
      )}
    </Container>
  );
}
