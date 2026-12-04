import { getDictionary } from "@/i18n/server";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default async function NotFound() {
  const t = await getDictionary();

  return (
    <section className="flex min-h-[80svh] items-center bg-ink pb-20 pt-40 text-white">
      <Container>
        <p className="text-sm text-white/60">404</p>
        <h1 className="mt-4 text-4xl font-medium tracking-tight md:text-6xl">{t.pages.notFound.title}</h1>
        <p className="mt-6 text-white/70">{t.pages.notFound.text}</p>
        <div className="mt-10">
          <Button href="/" variant="light">
            {t.common.backHome}
          </Button>
        </div>
      </Container>
    </section>
  );
}
