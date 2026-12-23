import { Container } from "@/components/layout/Container";

type PageHeaderProps = { title: string; children?: React.ReactNode };

/** The page title and introduction, used at the top of every page except Home. */
export function PageHeader({ title, children }: PageHeaderProps) {
  return (
    <Container className="py-20 sm:py-28">
      <h1 className="text-display max-w-3xl text-4xl sm:text-5xl">{title}</h1>
      {children && (
        <p className="mt-6 max-w-xl text-lg text-pretty text-muted-foreground">
          {children}
        </p>
      )}
    </Container>
  );
}
