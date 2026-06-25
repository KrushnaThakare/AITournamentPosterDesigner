import { Navbar, Hero, Features, Workflow, CTA, Footer } from '@/components/landing';

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <Workflow />
      <CTA />
      <Footer />
    </main>
  );
}
