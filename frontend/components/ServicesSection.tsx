import Link from "next/link";
import type { getSiteContent } from "../lib/cms";
import { capabilities } from "../lib/capabilities";
import { CapabilityIcon } from "./CapabilityIcon";

export function ServicesSection({ content }: { content: Awaited<ReturnType<typeof getSiteContent>> }) {
  return (
    <section id="services">
      <h2>Capabilities</h2>
      <ul className="cards capability-cards" role="list">
        {capabilities.map((capability) => {
          const description = content.services.find(
            (service) => service.title === capability.title
          )?.description ?? capability.summary;

          return (
            <li key={capability.slug} id={capability.slug === "software-assurance" ? "assurance" : undefined}>
              <Link href={capability.slug === "governance" ? "#governed-engineering" : `/capabilities/${capability.slug}`} className="capability-card" aria-labelledby={`card-${capability.slug}`}>
                <CapabilityIcon path={capability.iconPath} />
                <h3 id={`card-${capability.slug}`}>{capability.title}</h3>
                <p>{description}</p>
                <span aria-hidden="true">Explore capability →</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
