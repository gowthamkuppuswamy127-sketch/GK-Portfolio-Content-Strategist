import { ArrowRight, ArrowUpRight } from "lucide-react";
import { copy } from "@/data/copy";
import { aosNote, email, links, profiles, projects } from "@/data/projects";
import { Framework, Header, Lab, EditingDesk } from "@/components/Interactive";
import { Gallery } from "@/components/Gallery";
import Image from "next/image";

const heroCover = "/images/nvidia-cover.png";

function Milestones() {
  return (
    <section
      className="wrap stats"
      aria-label="Trust My Stocks audience milestones"
    >
      <div className="folio">
        <span>01 / Audience milestones</span>
        <span>Trust My Stocks ↓</span>
      </div>
      <div className="numbers">
        {[
          ["190K", "TMS audience when I joined"],
          ["250K", "Approximately 3–4 months later"],
          ["333K", "Eventual account audience"],
        ].map(([number, caption]) => (
          <div key={number}>
            <strong>{number}</strong>
            {caption}
          </div>
        ))}
      </div>
      <small>
        Trust My Stocks · Historical, self-reported follower milestones
        reflecting the team’s work.
      </small>
    </section>
  );
}
function CaseStudy() {
  return (
    <section className="wrap blockSection" id="work">
      <div className="split">
        <div>
          <div className="label">Featured work / 001</div>
          <h2>Trust My Stocks.</h2>
          <p>{copy.intro}</p>
          <b>Head of Content · Finance Media · US-based media company</b>
          <p>{copy.story}</p>
        </div>
        <div className="art feature">
          {projects[0].slides[0] ? (
            <Image
              {...projects[0].slides[0]}
              alt={projects[0].slides[0].alt}
              width={800}
              height={1000}
            />
          ) : (
            <>
              <svg aria-hidden="true" viewBox="0 0 380 240" width="90%">
                <circle cx="190" cy="120" r="116" fill="var(--accent)" />
                {Array.from({ length: 32 }, (_, j) => (
                  <ellipse
                    key={j}
                    cx="190"
                    cy="120"
                    rx={183 - j * 1.7}
                    ry={10 + j * 2.52}
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                  />
                ))}
                <circle
                  cx="190"
                  cy="120"
                  r="60"
                  fill="var(--paper)"
                  stroke="currentColor"
                  strokeWidth="3"
                />
                <circle cx="190" cy="120" r="40" />
                <circle cx="206" cy="102" r="10" fill="white" />
              </svg>
              <small>Editorial illustration · TMS</small>
            </>
          )}
        </div>
      </div>
      <details className="study">
        <summary className="action">
          <span>Explore the full case study</span>
          <ArrowUpRight />
        </summary>
        <div
          id="case-study"
          className="grid md:grid-cols-2 gap-x-16 gap-y-6 pt-12"
        >
          {[
            [
              "Editorial challenge",
              "A price move is easy to report. Explaining it in a short reel is harder. A company can beat forecasts and still lose market value. The challenge is to explain what investors expected without presenting a possible cause as a certainty.",
            ],
            [
              "Research & creative direction",
              "My work covered content research, editorial strategy, scripting and creative direction for carousels and reels. I’d start with the development, compare it with expectations and look for the question a reader would ask next.",
            ],
            [
              "From question to carousel",
              "Take the illustrative earnings story in the Angle Lab. Open with the surprising stock move. Show what the company earned against the forecast, then explain how management sees the next quarter. Close with the uncertainty that remains.",
            ],
            [
              "Published work",
              "The first four gallery slots are reserved for published Trust My Stocks pieces. Until the originals are available, the topic labels and example questions only illustrate the editorial approach.",
            ],
            [
              "Results & limitations",
              "The account grew from about 190K followers to 250K in my first 3–4 months and eventually reached about 333K. These are self-reported, collaborative results. Meta subsequently took down the account, so the original Instagram page and historical analytics are unavailable.",
            ],
            [
              "What I learned",
              "Keep the tension in the opening line and the evidence close behind it. A hook earns attention. Showing exactly where the facts end and interpretation begins earns trust.",
            ],
          ].map(([heading, text]) => (
            <div key={heading}>
              <h3>{heading}</h3>
              <p>{text}</p>
            </div>
          ))}
          <a href="#gallery">See selected work ↓</a>
        </div>
      </details>
    </section>
  );
}
function Contact() {
  return (
    <div className="dark">
      <section id="contact" className="wrap blockSection">
        <h2>
          Good stories deserve<em>better storytelling.</em>
        </h2>
        <p>{copy.contact}</p>
        {email ? (
          <a href={"mailto:" + email} className="action">
            Let’s talk <ArrowUpRight />
          </a>
        ) : (
          <details>
            <summary>Let’s talk</summary>
            <p>Contact details coming soon.</p>
          </details>
        )}
        {Object.entries(profiles).map(([name, url]) => (
          <a className="mr-5" key={url} href={url}>
            {name} ↗
          </a>
        ))}
      </section>
      <footer className="wrap flex flex-wrap gap-6 justify-between">
        <div>
          <b>GOWTHAM K.</b>
          <br />
          Content Strategy · Creative Direction
        </div>
        <div>
          {links
            .filter(([name]) => name !== "Thinking")
            .map(([name, url]) => (
              <a className="mr-5" key={url} href={url}>
                {name}
              </a>
            ))}
        </div>
        <small>
          © {new Date().getFullYear()} Gowtham K. — Built with curiosity.
        </small>
      </footer>
    </div>
  );
}
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="wrap hero">
          <div className="lead">
            <div className="label">Content strategist / Bengaluru, India</div>
            <h1>
              The story <br />
              is there.<em>I make it swipe-worthy.</em>
            </h1>
            <p>{copy.hero}</p>
            <div className="actions flex items-center">
              <a className="action" href="#work">
                Explore my work <ArrowUpRight />
              </a>
              <a href="#thinking">
                See how I think <ArrowRight />
              </a>
            </div>
          </div>
          <EditingDesk cover={heroCover} />
        </section>
        <Milestones />
        <CaseStudy />
        <section className="sand" id="thinking">
          <div className="wrap blockSection split">
            <div>
              <div className="label">A little creative experiment</div>
              <h2>
                Most stories aren’t boring.<em>Their angles are.</em>
              </h2>
              <p>{copy.thinking}</p>
            </div>
            <Lab />
          </div>
        </section>
        <section className="wrap blockSection" id="gallery">
          <div className="label">Selected work</div>
          <h2>
            Ideas are easy.<em>Making them interesting is the work.</em>
          </h2>
          <p>{copy.work}</p>
          <Gallery />
        </section>
        <section className="wrap blockSection">
          <h2>
            I don’t start with the format.<em>I start with the story.</em>
          </h2>
          <p>{copy.method}</p>
          <Framework />
        </section>
        <section className="sand">
          <div className="wrap blockSection split">
            <div>
              <div className="label">Beyond the feed</div>
              <h2>Attention is only part of the story.</h2>
              <p>{copy.sales}</p>
            </div>
            <div>
              <h3>AOS Media</h3>
              <b>Appointment Setter / Sales Outreach</b>
              <p>
                I found prospects on Instagram and LinkedIn, wrote personalised
                messages, asked about their needs, booked appointments and
                followed up. Those conversations taught me to listen for the
                words people use to describe their own problems.
              </p>
              {aosNote}
            </div>
          </div>
        </section>
        <section className="wrap blockSection split" id="about">
          <div className="art portrait">
            <em>GK</em>
          </div>
          <div>
            <h2>A little about me.</h2>
            <p>{copy.bio}</p>
            <details>
              <summary>Professional experience</summary>
              <p>
                Trust My Stocks · Head of Content
                <br />
                AOS Media · Appointment Setter / Sales Outreach
              </p>
            </details>
          </div>
        </section>
      </main>
      <Contact />
    </>
  );
}
