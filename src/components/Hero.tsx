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
              <svg viewBox="0 0 100 14" preserveAspectRatio="none" fill="none"
                stroke="currentColor" strokeLinecap="round" aria-hidden="true">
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
          <p className="role">
            Ph.D. Student in Computer Science &amp; Engineering
          </p>
          <p className="affil">
            <InkIcon name="building" />
            <a href="https://wustl.edu">Washington University in St. Louis</a>
          </p>
          <div className="lede">
            <p>
              A PhD student writing about the future of networks — where quantum
              and classical systems meet.
            </p>
          </div>
          <div className="actions">
            <Link className="btn primary" href="/cv">
              <InkIcon name="file" />
              View CV
            </Link>
            <a className="btn" href="mailto:chenliang.t@wustl.edu">
              <InkIcon name="mail" />
              Write to me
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
      <div className="home-grid">
        <section className="home-block">
          <div className="block-head">
            <InkArt name="desk" alt="Schrödinger at his desk" />
            <h2>About me</h2>
          </div>
          <p>
            I am a Ph.D. student in Computer Science &amp; Engineering at{" "}
            <a href="https://wustl.edu">Washington University in St. Louis</a>,
            advised by{" "}
            <a href="https://www.cse.wustl.edu/~jain/">Prof. Raj Jain</a>. My
            research explores the space between advanced networking systems and
            emerging computation models, currently focused on quantum networking
            — how future quantum devices might connect, share entanglement, and
            collaborate across a network.
          </p>
          <div className="signature">
            <Image
              src="/images/profile.jpeg"
              alt="The author, on campus."
              width="50"
              height="50"
            />
            <div>
              <b>Chenliang Tian</b>
              <small>
                Ph.D. Student · McKelvey School of Engineering · St. Louis
              </small>
            </div>
          </div>
        </section>
        <section className="home-block research">
          <div className="block-head">
            <InkArt name="scientist" alt="The cat scientist at the lab bench" />
            <h2>Research interests</h2>
          </div>
          <h3>Quantum networking.</h3>
          <p>
            How future quantum devices might connect, share entanglement, and
            collaborate across a network.
          </p>
          <dl>
            <dt>Method</dt>
            <dd>Distributed routing, asynchronous protocols, scheduling.</dd>
            <dt>Setting</dt>
            <dd>Multi-tenant quantum networks and quantum data centers.</dd>
          </dl>
          <div className="textlinks">
            <Link href="/cv#publications">View the Research</Link>
            <Link href="/cv#research">Discover the Protocols</Link>
          </div>
        </section>
      </div>
    </AcademicPage>
  );
}
