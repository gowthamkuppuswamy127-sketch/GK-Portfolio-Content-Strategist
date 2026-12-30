import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import { copy } from "@/data/copy";
import {
  aosNote,
  email,
  phone,
  links,
  profiles,
  projects,
} from "@/data/projects";
import { Header, EditingDesk, ContactArrow } from "@/components/Interactive";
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
        <div className="invitation">
          <h2>
            Got a story?<em>Let’s talk.</em>
          </h2>
          <ContactArrow />
        </div>
        <address className="calling-card">
          <small>Gowtham K. &nbsp; / &nbsp; Bengaluru</small>
          <a href={"mailto:" + email}>
            <svg
              aria-hidden="true"
              width="24"
              height="24"
              className="shrink-0"
              viewBox="0 0 24 24"
            >
              <path fill="#4285F4" d="M0 7l5 4v10H2a2 2 0 0 1-2-2Z" />
              <path fill="#34A853" d="M24 7l-5 4v10h3a2 2 0 0 0 2-2Z" />
              <path fill="#EA4335" d="M5 4l7 5.25L19 4v6.25l-7 5.25-7-5.25Z" />
              <path
                fill="#C5221F"
                d="M0 6a3 3 0 0 1 4.8-2.15L5 4v6.25L0 6.5Z"
              />
              <path
                fill="#FBBC04"
                d="M24 6a3 3 0 0 0-4.8-2.15L19 4v6.25l5-3.75Z"
              />
            </svg>
            <span className="wrap-anywhere">{email}</span>
            <ArrowUpRight size={19} aria-hidden="true" />
          </a>
          <a href={"tel:" + phone.replaceAll(" ", "")}>
            <Phone className="text-[var(--accent)]" aria-hidden="true" />
            {phone}
            <ArrowUpRight size={19} aria-hidden="true" />
          </a>
          <a
            href={"https://wa.me/" + phone.replace(/\D/g, "")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
              <path
                fill="#25D366"
                stroke="white"
                strokeWidth="1.6"
                d="M1.3 22.7 2.9 17A10.5 10.5 0 1 1 7 21.1Z"
              />
              <path
                fill="white"
                d="M8 6.2c-.5 0-1.9 1.2-1.9 3 0 2.8 4.8 8.5 9 8.5 1.8 0 3.2-1.2 3.2-2.9 0-.3-.2-.5-.5-.6l-2.6-1.3q-.5-.2-.8.2l-1.1 1.4q-.25.25-.65.05a9 9 0 0 1-3.7-3.3q-.2-.3.1-.6l.9-1.1q.25-.4.05-.8L9 6.6q-.1-.4-1-.4Z"
              />
            </svg>
            WhatsApp
            <ArrowUpRight size={19} aria-hidden="true" />
          </a>
          <a href={profiles.LinkedIn} target="_blank" rel="noopener noreferrer">
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
              <rect width="24" height="24" rx="2" fill="#0A66C2" />
              <circle cx="5.3" cy="5.3" r="2" fill="white" />
              <path
                fill="white"
                d="M3.5 9H7v11.5H3.5ZM9.3 9h3.4v1.6h.05C13.25 9.6 14.4 8.7 16.2 8.7c3.7 0 4.4 2.4 4.4 5.5v6.3H17v-5.6c0-1.35 0-3.1-1.9-3.1s-2.2 1.5-2.2 3v5.7H9.3Z"
              />
            </svg>
            LinkedIn
            <ArrowUpRight size={19} aria-hidden="true" />
          </a>
        </address>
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
          <figure className="portrait">
            <Image
              src="/images/gowtham.webp"
              alt="Gowtham K., content strategist"
              width={2160}
              height={2880}
              sizes="(max-width: 640px) 85vw, (max-width: 960px) 42vw, 380px"
            />
          </figure>
          <div>
            <h2>The person behind the posts.</h2>
            <p>{copy.bio}</p>
            <p>{copy.availability}</p>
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
