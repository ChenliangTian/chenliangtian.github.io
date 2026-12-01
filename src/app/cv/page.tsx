import type { Metadata } from "next";
import { AcademicPage, InkRule } from "@/components/ink/AcademicPage";
import { InkArt } from "@/components/ink/InkArt";
import { InkIcon } from "@/components/ink/InkIcon";

export const metadata: Metadata = {
  title: "Curriculum Vitae",
  description:
    "Academic CV of Chenliang Tian — PhD Student in Computer Science & Engineering at Washington University in St. Louis.",
};

const publications = [
  {
    date: "2026",
    title: "Q-REFINE: A Quantum Datacenter Design Optimization Framework",
    authors:
      "C. Tian, R. Jain, R. Nejabati, E. Kaur, R. Kompella, A. Erbad, and M. Abdallah",
    citation: "IEEE Transactions on Quantum Engineering, 2026.",
    url: "https://doi.org/10.1109/TQE.2026.3744686",
  },
  {
    date: "Sep. 2026",
    title: "Quantum Error Correction Survey",
    authors:
      "M. E. H. Mahmud, R. Jain, Z. Yang, C. Tian, R. Kompella, R. Nejabati, E. Kaur, A. Erbad, and M. M. Abdallah",
    citation: "IEEE Access, vol. 14, pp. 154233–154277.",
    url: "https://doi.org/10.1109/ACCESS.2026.3737721",
  },
  {
    date: "Aug. 2026",
    title:
      "RADAR-Q: Resource-Aware Distributed Asynchronous Routing for Entanglement Distribution in Multi-Tenant Quantum Networks",
    authors:
      "C. Tian, Z. Yang, R. Jain, R. Kompella, R. Nejabati, E. Kaur, A. Erbad, M. Abdallah, and M. Hamdi",
    citation:
      "5th International Conference on Innovations in Computing Research (ICR’26), Berlin, Germany. Lecture Notes in Networks and Systems, vol. 2074, pp. 487–501 (2027 proceedings).",
    url: "https://doi.org/10.1007/978-3-032-32636-2_41",
  },
  {
    date: "Jul. 2026",
    title:
      "Resource Management for Distributed Quantum Computing in Quantum Data Centers",
    authors:
      "Z. Yang, C. Tian, R. Jain, R. Kompella, R. Nejabati, M. Hamdi, A. Erbad, H. Shapourian, and L. Yang",
    citation: "IEEE Access, vol. 14, pp. 101381–101397.",
    url: "https://doi.org/10.1109/ACCESS.2026.3709173",
  },
  {
    date: "Jan. 2026",
    title:
      "Asynchronous Routing for Multipartite Entanglement in Quantum Networks",
    authors:
      "C. Tian, Z. Yang, R. Jain, R. Kompella, R. Nejabati, E. Kaur, A. Erbad, M. Hamdi, and M. Abdallah",
    citation:
      "Proc. 2026 IEEE 16th Annual Computing and Communication Workshop and Conference (CCWC), Las Vegas, NV, USA, pp. 533–541.",
    url: "https://doi.org/10.1109/CCWC67433.2026.11393739",
  },
  {
    date: "2025",
    title: "Effective Scheduling for Quantum Data Centers",
    authors:
      "Z. Yang, C. Tian, R. Jain, R. Kompella, R. Nejabati, M. Hamdi, A. Erbad, and H. Shapourian",
    citation:
      "Proc. 2025 IEEE International Conference on Quantum Computing and Engineering (QCE), vol. 2, pp. 454–455.",
    url: "https://doi.org/10.1109/QCE65121.2025.10392",
  },
  {
    date: "Oct. 2022",
    title:
      "A Cross-platform Errand Service Application for Campus with a Dual-user Identity Model",
    authors: "C. Tian, X. Fang, X. Yang, and Y. Wang",
    citation:
      "Proc. 2022 IEEE 13th International Conference on Software Engineering and Service Science (ICSESS), Beijing, China, pp. 155–160.",
    url: "https://doi.org/10.1109/ICSESS54813.2022.9930264",
  },
];
function renderAuthors(authors: string) {
  return authors
    .split(/(C\. Tian)/g)
    .map((part, i) =>
      part === "C. Tian" ? (
        <strong key={i}>{part}</strong>
      ) : (
        <span key={i}>{part}</span>
      ),
    );
}

type Education = {
  school: string;
  location: string;
  degree: string;
  period: string;
  notes?: string[];
};

const education: Education[] = [
  {
    school: "Washington University in St. Louis",
    location: "St. Louis, MO, USA",
    degree: "Ph.D. in Computer Science & Engineering",
    period: "Aug. 2025 – Present",
    notes: [
      "Advisor: Prof. Raj Jain",
      "Research focus: Quantum networking, entanglement distribution, multi-tenant quantum systems",
    ],
  },
  {
    school: "Washington University in St. Louis",
    location: "St. Louis, MO, USA",
    degree: "M.S. in Computer Science",
    period: "Aug. 2023 – May 2025",
  },
  {
    school: "Macao Polytechnic University (MPU)",
    location: "Macao SAR, China",
    degree: "B.Sc. in Computing",
    period: "Sep. 2018 – Jun. 2022",
    notes: ["Ranking: Top 2 of 60"],
  },
];

type Experience = {
  title: string;
  org: string;
  period: string;
  bullets: string[];
};

const research: Experience[] = [
  {
    title: "Graduate Researcher — Quantum Networking",
    org: "Washington University in St. Louis, with Prof. Raj Jain",
    period: "Jan. 2024 – Present",
    bullets: [
      "Designed RADAR-Q, a resource-aware distributed asynchronous routing scheme for entanglement distribution across multi-tenant quantum networks; demonstrated improved throughput and fairness under contention.",
      "Developed an asynchronous, tree-based routing protocol for multipartite (3-party GHZ) entanglement distribution, achieving higher entanglement rates than synchronous baselines as coherence time grows while reducing wasted entanglements.",
      "Collaborated on scheduling for distributed quantum data centers (QDCs), exploring allocation of quantum memory and processing units across tenants.",
      "Application targets: quantum secret sharing, distributed quantum computation, and multi-party quantum protocols.",
    ],
  },
];

const teaching: Experience[] = [
  {
    title: "Teaching Assistant",
    org: "McKelvey School of Engineering, Washington University in St. Louis",
    period: "Jan. 2024 – Present",
    bullets: [
      "Introduction to Artificial Intelligence — supported lectures, graded assignments, held weekly office hours.",
      "Computer Architecture — assisted with course material, debugging sessions, and exam preparation.",
    ],
  },
];

const industry: Experience[] = [
  {
    title: "Full Stack Software Engineer Intern",
    org: "BluPurple Design & Interactive Media Ltd., Macao SAR, China",
    period: "Oct. 2021 – Nov. 2021",
    bullets: [
      "Built a cross-platform Flutter application (Android / iOS) with separated merchant and consumer interfaces.",
      "Designed user-interface flows and implemented navigation logic across pages.",
      "Enabled sellers to create and manage online stores and buyers to browse products and place orders.",
    ],
  },
];

const awards = [
  {
    name: "1st Prize (Top 11 / 10000+)",
    detail:
      "Pan-Pearl River Delta Region+ University Student IT FYP Competition",
    year: "2021",
  },
  {
    name: "3rd Prize",
    detail:
      "Challenge Cup National Undergraduate Curricular Academic Science and Technology Contest",
    year: "2022",
  },
  {
    name: "Top 2 / 60 in cohort",
    detail: "Macao Polytechnic University, B.Sc. in Computing",
    year: "2022",
  },
];

const memberships = [
  "IEEE Graduate Student Member",
  "Institution of Engineering and Technology (IET)",
];

const skills: Record<string, string[]> = {
  Programming: ["Python", "Java", "C++", "JavaScript", "Dart"],
  "Frameworks & Tools": ["Flutter", "Django", "MongoDB", "MySQL", "LaTeX"],
  Web: ["HTML", "CSS", "TypeScript", "React / Next.js"],
};

const languages = [
  { name: "Mandarin", level: "Native" },
  { name: "English", level: "Working Proficient" },
  { name: "Cantonese", level: "Working Proficient" },
];

const sectionTitles = {
  interests: "Research interests",
  education: "Education",
  publications: "Publications",
  research: "Research experience",
  teaching: "Teaching experience",
  industry: "Industry experience",
  honors: "Honors & awards",
  skills: "Skills, languages, memberships",
};
function ExperienceList({ items }: { items: Experience[] }) {
  return (
    <ul>
      {items.map((j) => (
        <li key={j.title}>
          <p>{j.period}</p>
          <div>
            <h3>{j.title}</h3>
            <p>{j.org}</p>
            <ul>
              {j.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ul>
  );
}
export default function CVPage() {
  return (
    <AcademicPage current="CV">
      <section className="cvhero">
        <div>
          <p className="kicker">
            <span className="thread"></span>Chenliang Tian
          </p>
          <h1>Curriculum vitae</h1>
          <p className="role">
            Ph.D. Student, Computer Science &amp; Engineering
          </p>
          <p className="affil">
            <InkIcon name="building" />
            <a href="https://wustl.edu">Washington University in St. Louis</a>
          </p>
          <div className="contact">
            <a href="mailto:chenliang.t@wustl.edu">
              <InkIcon name="mail" />
              chenliang.t@wustl.edu
            </a>
            <a href="tel:+13145747476">
              <InkIcon name="phone" />
              +1 (314) 574-7476
            </a>
            <span>
              <InkIcon name="pin" />
              St. Louis, MO 63130
            </span>
          </div>
          <div className="actions">
            <a className="btn primary" href="/CV_Chenliang_Tian.pdf" download>
              <InkIcon name="pdf" />
              Download PDF
            </a>
            <a
              className="btn"
              href="/CV_Chenliang_Tian.pdf"
              target="_blank"
              rel="noopener"
            >
              <InkIcon name="file" />
              View in browser
            </a>
          </div>
        </div>
        <div className="cv-art">
          <InkArt name="judge" alt="The cat judge reviewing a paper" />
        </div>
      </section>
      <InkRule />
      <div className="cv-grid">
        <aside className="index">
          <h2>On this page</h2>
          <div>
            {Object.entries(sectionTitles).map(([id, title]) => (
              <a key={id} href={`#${id}`}>
                {title}
              </a>
            ))}
          </div>
        </aside>
        <div>
          <section className="record interests" id="interests">
            <header>
              <h2>{sectionTitles.interests}</h2>
            </header>
            <p>
              Quantum networking and quantum data centers — distributed routing,
              scheduling, multipartite entanglement, and the interface between
              quantum and classical systems.
            </p>
          </section>
          <section className="record education" id="education">
            <header>
              <h2>{sectionTitles.education}</h2>
            </header>
            <ul>
              {education.map((e) => (
                <li key={`${e.school}-${e.degree}`}>
                  <p>{e.period}</p>
                  <div>
                    <h3>{e.school}</h3>
                    <p>{e.degree}</p>
                    <p>{e.location}</p>
                    {e.notes && e.notes.length > 0 && (
                      <ul>
                        {e.notes.map((n) => (
                          <li key={n}>{n}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
          <section className="record publications" id="publications">
            <header>
              <h2>{sectionTitles.publications}</h2>
              <InkArt name="detective" />
            </header>
            <p className="scholar-link">
              <a href="https://scholar.google.com/citations?user=py0mjcEAAAAJ&amp;hl=en">
                Google Scholar profile
              </a>
            </p>
            <ul>
              {publications.map((paper) => (
                <li key={paper.url}>
                  <p>{paper.date}</p>
                  <div>
                    <h3>
                      <a href={paper.url}>{paper.title}</a>
                    </h3>
                    <p>{renderAuthors(paper.authors)}</p>
                    <p>{paper.citation}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
          <section className="record research" id="research">
            <header>
              <h2>{sectionTitles.research}</h2>
              <InkArt name="routing" />
            </header>
            <ExperienceList items={research} />
          </section>
          <section className="record teaching" id="teaching">
            <header>
              <h2>{sectionTitles.teaching}</h2>
              <InkArt name="teaching" />
            </header>
            <ExperienceList items={teaching} />
          </section>
          <section className="record industry" id="industry">
            <header>
              <h2>{sectionTitles.industry}</h2>
            </header>
            <ExperienceList items={industry} />
          </section>
          <section className="record honors" id="honors">
            <header>
              <h2>{sectionTitles.honors}</h2>
            </header>
            <ul>
              {awards.map((a) => (
                <li key={`${a.name}-${a.detail}`}>
                  <p>{a.year}</p>
                  <div>
                    <p>{a.name}</p>
                    <p>{a.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
          <section className="record skills" id="skills">
            <header>
              <h2>{sectionTitles.skills}</h2>
            </header>
            <div>
              <div>
                <p>Technical Skills</p>
                <div>
                  {Object.entries(skills).map(([category, items]) => (
                    <div key={category}>
                      <p>{category}</p>
                      <p>{items.join(" · ")}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p>Languages</p>
                <ul>
                  {languages.map((l) => (
                    <li key={l.name}>
                      <p>{l.name}</p>
                      <p>{l.level}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p>Memberships</p>
                <ul>
                  {memberships.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </AcademicPage>
  );
}
