import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { AllProjects } from "@/components/sections/all-projects";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Stack } from "@/components/sections/stack";
import { profile } from "@/content/profile";
import { site } from "@/content/site";

export default function Home() {
  const sameAs = [
    site.contact.github,
    site.contact.linkedin,
    site.socials.x,
    site.socials.facebook,
    site.socials.instagram,
  ].filter(Boolean);
  const degree = profile.education.find((e) => e.kind === "degree");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    url: site.url,
    image: site.portrait ? new URL(site.portrait, site.url).toString() : undefined,
    email: site.contact.email ? `mailto:${site.contact.email}` : undefined,
    address: { "@type": "PostalAddress", addressLocality: "Istanbul", addressCountry: "TR" },
    description: site.description,
    ...(degree ? { alumniOf: { "@type": "CollegeOrUniversity", name: degree.institution } } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <main id="main">
        <Hero />
        <Education />
        <Experience />
        <Stack />
        <Projects />
        <AllProjects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
