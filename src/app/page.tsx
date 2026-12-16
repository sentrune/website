import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import Anatomy from "@/anatomy/Anatomy";
import { Discovery, Decision, Architecture } from "@/anatomy/Console";
import Timeline from "@/anatomy/Timeline";
import Relay from "@/anatomy/Relay";
import "@/anatomy/home.css";

export const metadata = pageMetadata({
  title: "Autonomous AI Infrastructure Engineer",
  path: "/",
  description:
    "Understand your Linux infrastructure, ask resource-aware operational questions and investigate service problems with Sentrune. Human-authorized changes have separate recovery checks.",
});

export default function Home() {
  return (
    <div className="home">
      <section className="ink-field" aria-labelledby="positioning">
        <div className="intro wrap">
          <h1 id="positioning">
            Autonomous AI
            <br /> Infrastructure Engineer
          </h1>
          <p>
            Know what’s running on your Linux servers. Ask your AI Engineer
            an operational question, monitor the services your team depends on
            and investigate problems through to verified recovery. Your team
            stays in control of every change.
          </p>
          <div className="intro-actions">
            <a className="pill green" href="#discovery">
              Explore Sentrune <ArrowRight size={20} />
            </a>
            <a className="inline" href="#engineer">
              Try the AI Engineer
            </a>
          </div>
        </div>
        <Anatomy />
      </section>
      <Discovery />
      <Timeline />
      <Relay />
      <Decision />
      <Architecture />
      <section id="pilot">
        <div className="wrap lead">
          <h2>Try Sentrune on a service you know.</h2>
          <p>
            Guided pilots are by invitation. Work with our team on one
            non-production Linux host, from the first health check through a
            recovery exercise.
          </p>
          <Link className="pill green" href="/early-access/">
            Request a guided pilot <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
