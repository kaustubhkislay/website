import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ContactBar } from "./contact-bar";
import { projectUrls } from "./site";

// Temporarily hide affiliations; set to true to restore the section.
const SHOW_AFFILIATIONS = false;
const bioLinkClass = "text-accent underline decoration-1 underline-offset-2 transition-colors hover:text-accent-hover";
const linkedInUrl = "https://www.linkedin.com/in/kaustubh-kislay";

export default function Home() {
  return (
    <main aria-label="Home" className="home-page grid min-h-svh grid-cols-[minmax(0,58ch)] place-content-center px-5 py-8 text-center sm:px-8">
      <Image
        src="/sunset-banner.jpeg"
        alt="The sun sets behind a wooded ridge."
        width={1500}
        height={500}
        sizes="(min-width: 640px) min(58ch, calc(100vw - 4rem)), min(58ch, calc(100vw - 2.5rem))"
        preload
        className="h-auto w-full"
      />

      <p className="mt-7 text-left text-base leading-7">
        My name is{" "}
        <a href={linkedInUrl} className={bioLinkClass}>Kaustubh</a> (cause-tu̇b){" "}
        <a href={linkedInUrl} className={bioLinkClass}>Kislay</a>.
        In pursuit of a flourishing world, I believe de-risking transformative AI is of the utmost importance.
        Nowadays, my time is largely spent working on AI policy research, writing, and advocacy.
        I enjoy <Link href="/writing" className={bioLinkClass}>writing</Link> and making cool projects like{" "}
        <a href={projectUrls["aisaidsimply.com"]} className={bioLinkClass}>aisaidsimply.com</a>,{" "}
        <a href={projectUrls["dconai.org"]} className={bioLinkClass}>dconai.org</a>, and{" "}
        <a href={projectUrls.daymark} className={bioLinkClass}>daymark</a>.
        Reach out if you are interested in learning more about my background or what I’m working on.
      </p>
      <ContactBar />

      {SHOW_AFFILIATIONS && (
        <div className="mt-8">
          <Section label="Affiliations, past and present">
            <ul className="space-y-2">
              <Affiliation
                org="AI Said Simply"
                role="Co-Founder"
                href="https://aisaidsimply.com/"
              />
              <Affiliation
                org="SPAR"
                role="Mentor, Researcher"
                href="https://sparai.org/"
              />
              <Affiliation
                org="Bluedot"
                role="Contractor"
                href="https://bluedot.org/"
              />
              <Affiliation
                org="Kairos"
                role="SWE Contractor"
                href="https://kairos-project.org/"
              />
              <Affiliation
                org="Pathfinder"
                role="Mentor"
                href="https://pathfinder.kairos-project.org/"
              />
              <Affiliation
                org="UChicago XLab"
                role="Writer, Researcher"
                href="https://xrisk.uchicago.edu/"
              />
            </ul>
          </Section>
        </div>
      )}
    </main>
  );
}

function Section({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-sans text-xs uppercase tracking-[0.18em] text-heading">
        {label}
      </h2>
      <div className="mt-2 pl-5">{children}</div>
    </section>
  );
}

function Affiliation({
  org,
  role,
  href,
}: {
  org: string;
  role: string;
  href?: string;
}) {
  return (
    <li className="text-[15px] leading-relaxed text-text">
      {role}
      <span className="text-text-faint"> @ </span>
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={bioLinkClass}
        >
          {org}
        </a>
      ) : (
        <span className="text-text-faint">{org}</span>
      )}
    </li>
  );
}
