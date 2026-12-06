import { Container } from "@aumoha/ui/container";
export default function Page() {
  return (
    <main id="main-content" tabIndex={-1}>
      <Container className="py-16">
        <h1 className="text-3xl font-semibold">AuMoha operations</h1>
        <p className="mt-4 text-text-secondary">
          The operations foundation is ready. Approved visual designs will be
          added next.
        </p>
      </Container>
    </main>
  );
}
