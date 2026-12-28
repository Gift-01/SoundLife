import { Container } from "@/components/layout/Container";

type PageHeaderProps = { title: string; children?: React.ReactNode };

/** The page title and introduction, used at the top of every page except Home. */
export function PageHeader({ title, children }: PageHeaderProps) {
  return (
    <Container className="py-14 md:py-16 lg:py-20">
      <h1 className="enter max-w-[52rem] text-h1">{title}</h1>
      {children && (
        <p className="enter mt-5 max-w-[38rem] text-lead text-muted-foreground [animation-delay:80ms]">
          {children}
        </p>
      )}
    </Container>
  );
}
