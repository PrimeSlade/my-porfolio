import Link from "next/link";
import { ArrowRight, Download, GraduationCap, MapPin } from "lucide-react";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { site } from "@/lib/site";

const Hero = () => (
  <>
    <div className="hero">
      <span className="badge">
        <span className="dot" />
        Available for projects and full-time roles
      </span>
      <h1>{site.name}</h1>
      <p className="role">{site.role}</p>
      <p className="lede">
        I build software that businesses run on. My point-of-sale system runs a medical clinic and pharmacy
        every day, and{" "}
        <strong className="highlight">
          when the owner opens another branch, it runs on the same system with nothing new to build.
        </strong>{" "}
        I focus on the back end: the part that keeps your data safe, fast and reliable.
      </p>
      <div className="meta">
        <span>
          <MapPin aria-hidden="true" />
          Bangkok · open to {site.workModes}
        </span>
        <span>
          <GraduationCap aria-hidden="true" />
          B.Sc. Computer Science, KMUTT
        </span>
      </div>
      <div className="actions">
        <Link className="btn btn-default" href="/contact">
          Start a project
          <ArrowRight aria-hidden="true" />
        </Link>
        <Link className="btn btn-outline" href="/projects">
          See my work
        </Link>
        <a className="btn btn-ghost" href="/resume.pdf" download>
          <Download aria-hidden="true" />
          Résumé
        </a>
        <a className="btn btn-ghost btn-icon" href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <SiGithub aria-hidden="true" />
        </a>
        <a className="btn btn-ghost btn-icon" href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <SiLinkedin aria-hidden="true" />
        </a>
      </div>
    </div>

    <div className="stats boxed">
      <div className="card">
        <p className="card-desc">Client system in daily use</p>
        <p className="num">Since 2025</p>
      </div>
      <div className="card">
        <p className="card-desc">Projects shipped</p>
        <p className="num">9+</p>
      </div>
      <div className="card">
        <p className="card-desc">Typical reply time</p>
        <p className="num">&lt; 1 day</p>
      </div>
    </div>
  </>
);

export default Hero;
