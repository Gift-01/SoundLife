import { Container } from "@/components/layout/Container";

type PageHeaderProps = { title: string; children?: React.ReactNode };

/** The dark band with the page title, used at the top of every page except Home. */
export function PageHeader({ title, children }: PageHeaderProps) {
  return (
    <div className="dark bg-background text-foreground">
      <Container className="py-16 sm:py-24">
        <h1 className="text-display max-w-4xl text-4xl sm:text-6xl lg:text-7xl">{title}</h1>
        {children && (
          <p className="mt-6 max-w-2xl text-lg text-pretty text-muted-foreground sm:text-xl">
            {children}
          </p>
        )}
      </Container>
    </div>
  );
}
