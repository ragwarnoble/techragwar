import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CapabilityIcon } from "../../../components/CapabilityIcon";
import { GovernedEngineeringModel } from "../../../components/GovernedEngineeringModel";
import { SiteHeader } from "../../../components/SiteHeader";
import { SiteFooter } from "../../../components/SiteFooter";
import { capabilities, getCapability } from "../../../lib/capabilities";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return capabilities.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const capability = getCapability((await params).slug);
  if (!capability) notFound();
  return { title: `${capability.title} | Ragwar Tech`, description: capability.summary };
}

export default async function CapabilityPage({ params }: Props) {
  const capability = getCapability((await params).slug);
  if (!capability) notFound();

  const isAssurance = capability.slug === "software-assurance";

  return (
    <>
      <SiteHeader />
      <main id="main" className="capability-detail">
        <section aria-labelledby="capability-title">
          <Link href="/#services">← All capabilities</Link>
          <div className="capability-heading">
            <CapabilityIcon path={capability.iconPath} />
            <h1 id="capability-title">{capability.title}</h1>
            <p>{capability.intro}</p>
          </div>
          {capability.slug === "governance" && <GovernedEngineeringModel />}
          {isAssurance && (
            <>
              <h2>What to bring</h2>
              <p>
                Bring a system or release candidate, the decision you need to make
                and any requirements, architecture notes or test evidence you
                already have. We agree on the scope, access and acceptance
                criteria before the review begins.
              </p>
            </>
          )}
          <h2>What we do</h2>
          <ul>{capability.work.map((item) => <li key={item}>{item}</li>)}</ul>
          <h2>What you receive</h2>
          <p>{capability.deliverable}</p>
          <Link href="/#contact" className="button">
            {isAssurance ? "Discuss an assurance review" : "Discuss a project"} ↗
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
