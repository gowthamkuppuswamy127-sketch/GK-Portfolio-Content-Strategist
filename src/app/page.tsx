import { ArrowRight, ArrowUpRight } from "lucide-react";
import { copy } from "@/data/copy";
import { aosNote, email, links, profiles, projects } from "@/data/projects";
import { Header, EditingDesk } from "@/components/Interactive";
import { Gallery } from "@/components/Gallery";
import Image from "next/image";
import { Growth } from "@/components/Growth";

const heroCover = "/images/nvidia-cover.png";

function ResearchDesk() {
  const cover = projects[0].slides[0];
  return (
    <section id="thinking" className="research">
      <div className="wrap blockSection">
        <div className="folio">
          <span>03 / Research</span>
          <span>Beyond Meat · BYND</span>
        </div>
        <div className="drafts">
          <div>
            <h2>
              How I turn news<em>into something worth swiping.</em>
            </h2>
            <p>
              A falling share price tells you which way a stock moved. I wanted
              readers to feel what that drop meant for someone who owned it.
            </p>
          </div>
          <div className="papers">
            <div className="clipping">
              <div className="paperline">
                Markets <span>First draft / 01</span>
              </div>
              Beyond Meat shares <span className="strike">fall sharply</span>{" "}
              after 2021
            </div>
            <div className="pencil">
              <small>02 / My question</small>
              What would be left of <mark>$10,000</mark> invested in 2021?
            </div>
            <svg viewBox="0 0 220 135" aria-hidden="true">
              <path
                pathLength="1"
                d="M203 6C215 79 89 100 102 48C113 6 171 105 10 119L38 95M10 119L44 129"
              />
            </svg>
          </div>
        </div>
        <div className="reveal">
          <div>
            <div className="label">03 / The published hook</div>
            <h3>
              If you had invested <mark>$10,000</mark> in Beyond Meat in 2021,
              you’d have <i>just $41.</i>
            </h3>
            <p>
              That was the value when the post went live. I put both numbers on
              the cover so readers could see the loss in a single glance.
            </p>
            <a href="#gallery">
              See the post results <ArrowRight size={18} />
            </a>
          </div>
          <figure>
            <Image
              src={cover.src}
              alt={cover.alt}
              width={317}
              height={391}
              unoptimized
            />
            <figcaption>Trust My Stocks / Cover</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
function Contact() {
  return (
    <div className="dark">
      <section id="contact" className="wrap blockSection">
        <h2>
          Let’s make something<em>swipe-worthy.</em>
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
        <Growth />
        <ResearchDesk />
        <section className="wrap blockSection" id="gallery">
          <div className="label">04 / Beyond Meat · Trust My Stocks</div>
          <div className="post-results">
            <div>
              <h2>
                One carousel.<em>720,052 views.</em>
              </h2>
              <p>
                I researched, wrote, designed and published this carousel for
                Trust My Stocks. It reached <strong>454,645 accounts</strong>{" "}
                and generated <strong>18,323 interactions</strong>.
              </p>
              <p>
                The biggest jump in views came after the first day. By the end
                of the period shown, Instagram credited the post with{" "}
                <strong>231 new follows</strong>.
              </p>
            </div>
            <a
              className="scrap"
              href={projects[0].slides[1].src}
              target="_blank"
              rel="noreferrer"
            >
              <Image
                {...projects[0].slides[1]}
                alt="Beyond Meat Instagram insights showing views rising sharply between days one and three"
                width={1280}
                height={683}
                unoptimized
              />
              <small>Open full Instagram insights ↗</small>
            </a>
          </div>
        </section>
        <Gallery />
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
            <h2>The person behind the posts.</h2>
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
