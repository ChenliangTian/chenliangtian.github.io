import Image from "next/image";
import Link from "next/link";
import { AcademicPage, InkRule } from "./ink/AcademicPage";
import { InkArt } from "./ink/InkArt";
import { InkIcon } from "./ink/InkIcon";
import { ObserveCat } from "./ink/ObserveCat";

export function Hero() {
  return (
    <AcademicPage current="Home">
      <section className="hero">
        <div>
          <p className="hero-motto">
            Shut up and{" "}
            <del aria-hidden="true">
              calculate!
              <svg
                viewBox="0 0 100 14"
                preserveAspectRatio="none"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M2 10 Q39 7 98 3" strokeWidth="2.8" />
                <path d="M94 6 Q59 6 8 12" strokeWidth="1.6" />
              </svg>
            </del>{" "}
            <ins>simulate!</ins>
          </p>
          <h1>
            Chenliang{" "}
            <span className="inkword">
              Tian
              <svg
                aria-hidden="true"
                viewBox="0 0 140 12"
                preserveAspectRatio="none"
              >
                <path
                  d="M3 8Q59 0 136 5M22 10Q87 4 125 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <div className="hero-identity">
            <Image
              className="portrait"
              src="/images/profile.jpeg"
              alt="Chenliang Tian on campus"
              width={66}
              height={66}
            />
            <div>
              {" "}
              <p className="role">
                Ph.D. Student in Computer Science &amp; Engineering
              </p>
              <p className="affil">
                <InkIcon name="building" />
                <a href="https://wustl.edu">
                  Washington University in St. Louis
                </a>
              </p>
            </div>
          </div>
          <p className="lede">
            I design routing protocols for quantum networks and study how
            quantum data centers schedule jobs when several users need the same
            resources.
          </p>
          <div className="actions">
            <Link className="btn primary" href="/cv">
              <InkIcon name="file" />
              View CV
            </Link>
            <a className="btn" href="mailto:chenliang.t@wustl.edu">
              <InkIcon name="mail" />
              Write to me
            </a>
            <a
              className="btn"
              href="https://scholar.google.com/citations?user=py0mjcEAAAAJ&amp;hl=en"
            >
              <InkIcon name="scholar" />
              Google Scholar
            </a>
            <a
              className="btn"
              href="https://www.linkedin.com/in/chenliang-tian"
            >
              <InkIcon name="linkedin" />
              LinkedIn
            </a>
          </div>
        </div>
        <figure className="experiment">
          <div className="scene">
            <svg
              aria-hidden="true"
              className="orbit"
              viewBox="0 0 450 300"
              fill="none"
              stroke="#141414"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <g strokeWidth="1.5">
                <path d="M53 200C12 181 74 135 129 111" strokeDasharray="5 7" />
                <path
                  d="M341 82C453 81 405 132 361 154"
                  strokeDasharray="5 7"
                />
                <circle cx="45" cy="180" r="4" fill="white" />
                <circle cx="390" cy="129" r="4" fill="#141414" />
                <path d="m109 47 3 -10 3 10 9 3 -9 3 -3 10 -3 -10 -9 -3Z M365 216l3-8 2 8 8 3-8 2-2 9-3-9-8-2Z" />
                <path d="m81 214 0 9m-4-5h8m265-182v7m-4-3h8" />
              </g>
              <g fontFamily="monospace" fontSize="16" fill="#555" stroke="none">
                <text x="55" y="146" transform="rotate(-12 55 146)">
                  |0⟩
                </text>
                <text x="364" y="72" transform="rotate(9 364 72)">
                  |1⟩
                </text>
              </g>
            </svg>
            <InkArt
              name="box"
              alt="Schrödinger’s cat looking out of an open box"
            />
          </div>
          <ObserveCat />
        </figure>
      </section>
      <InkRule />
      <div className="home-story">
        <section className="background" aria-labelledby="bio-title">
          <div className="about-head">
            <InkArt name="desk" />
            <h2 id="bio-title">About me</h2>
          </div>
          <div className="about-copy">
            <div>
              <p>
                I am a second-year Ph.D. student in Computer Science at{" "}
                <a href="https://washu.edu/">
                  Washington University in St. Louis
                </a>
                . My advisor is{" "}
                <a href="https://www.cse.wustl.edu/~jain/">Prof. Raj Jain</a>. I
                earned my bachelor’s in computing at Macao Polytechnic
                University and my master’s in computer science at WashU.
              </p>
              <p>
                At the McKelvey School of Engineering, I’ve also been a teaching
                assistant for <em>Introduction to Artificial Intelligence</em>{" "}
                and <em>Computer Architecture</em>.
              </p>
            </div>
          </div>
        </section>
        <section className="selected" aria-labelledby="selected-title">
          <div className="section-head">
            <h2 id="selected-title">Selected research</h2>
            <Link href="/cv#publications">All publications ↗</Link>
          </div>
          <article className="feature">
            <header className="feature-heading">
              <p className="meta">
                IEEE Transactions on Quantum Engineering · 2026
              </p>
              <h3>Q-REFINE</h3>
            </header>
            <div className="feature-copy">
              <p>
                Which hardware upgrade would help a quantum data center serve
                more requests at the required fidelity? We built Q-REFINE to
                test how physical components interact, using discrete-event
                simulations across five network topologies.
              </p>
              <p>
                Of the factors we tested, photon-pair emission efficiency had
                the largest effect: the higher of the two tested levels yielded
                8.4–9.5 times the completion rate of the lower level.
              </p>
              <a
                className="citation"
                href="https://doi.org/10.1109/TQE.2026.3744686"
              >
                Q-REFINE: A Quantum Datacenter Design Optimization Framework
              </a>
            </div>
          </article>
          <div className="briefs">
            <article>
              <p className="meta">Entanglement routing · ICR 2026</p>
              <h3>Who gets the link?</h3>
              <p>
                I designed RADAR-Q to account for available resources when
                several users request entanglement across the same network.
                Under contention, it improved both throughput and fairness
                across users.
              </p>
              <a
                className="citation"
                href="https://doi.org/10.1007/978-3-032-32636-2_41"
              >
                RADAR-Q: Resource-Aware Distributed Asynchronous Routing for
                Entanglement Distribution in Multi-Tenant Quantum Networks
              </a>
            </article>
            <article>
              <p className="meta">Multipartite entanglement · CCWC 2026</p>
              <h3>Connecting three parties</h3>
              <p>
                I developed an asynchronous tree-based protocol to distribute
                entanglement among three parties. As coherence times increased,
                it delivered entanglement at higher rates than synchronous
                baselines and wasted less of it.
              </p>
              <a
                className="citation"
                href="https://doi.org/10.1109/CCWC67433.2026.11393739"
              >
                Asynchronous Routing for Multipartite Entanglement in Quantum
                Networks
              </a>
            </article>
            <article>
              <p className="meta">Quantum data centers · QCE 2025</p>
              <h3>Scheduling across tenants</h3>
              <p>
                Distributed quantum jobs draw on two shared resources: quantum
                memory and processing units. My collaborators and I studied how
                a data center can allocate both when jobs from multiple tenants
                compete for capacity.
              </p>
              <a
                className="citation"
                href="https://doi.org/10.1109/QCE65121.2025.10392"
              >
                Effective Scheduling for Quantum Data Centers
              </a>
            </article>
          </div>
          <Link className="experience-link" href="/cv#research">
            Research experience in my CV ↗
          </Link>
        </section>
      </div>
    </AcademicPage>
  );
}
