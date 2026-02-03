import PillNav from "@/components/PillNav";
import Hero from "@/components/Hero";

export default function Page() {
  return (
    <main className="wrap">
      <div className="orb one" />
      <div className="orb two" />
      <div className="orb three" />

      <div className="container">
        <PillNav />
        <Hero />

        {/* Placeholder sections so nav works + scrolls */}
        <section id="about" className="section">
          <h2>About</h2>
          <p>
            Tell your story here: your background, what you care about, how you work, and a few personal
            details (interests, values, “what I’m learning right now”, etc.).
          </p>
        </section>

        <section id="projects" className="section">
          <h2>Projects</h2>
          <p>Showcase 3–6 best projects. Each should have: problem, impact, stack, and links.</p>
        </section>

        <section id="services" className="section">
          <h2>Services</h2>
          <p>Examples: Frontend UI, performance cleanup, API integration, dashboards, portfolio sites.</p>
        </section>

        <section id="contact" className="section">
          <h2>Contact</h2>
          <p>Add email + LinkedIn + GitHub, and a simple form.</p>
        </section>
      </div>
    </main>
  );
}
