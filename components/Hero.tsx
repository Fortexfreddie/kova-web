import { Arrow, ArrowRight } from "@/components/Nav";
import { HeroStage } from "@/components/HeroStage";

const index = [
  {
    label: "Verified accommodation",
    caption:
      "Browse self-contained rooms, flats and shared lodges with actual video walkthroughs and accurate prices.",
    href: "#apartments",
  },
  {
    label: "Student marketplace",
    caption:
      "Find fans, study desks, gas cookers, reading lights and textbooks from students and nearby shops.",
    href: "#marketplace",
  },
  {
    label: "Safe inspection chat",
    caption:
      "Message agents directly, confirm availability and inspect before making any payment.",
    href: "#trust",
  },
];

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__grid">
        <div className="hero__copy">
          <h1 className="display hero__title">
            Everything you need around campus, in one place.
          </h1>

          <p className="hero__lede">
            Find apartments, discover products, connect with vendors, and get
            what you need to live and thrive as a student.
          </p>

          <div className="hero__actions">
            <button className="btn btn--brand" type="button" data-launch data-role="student">
              Join the launch list
              <Arrow />
            </button>
            <a className="link-arrow" href="#app">
              How it works
              <ArrowRight />
            </a>
          </div>
        </div>

        <HeroStage />
      </div>

      <div className="container">
        <nav className="hero__index" aria-label="What Kova covers">
          {index.map((item) => (
            <a className="hero__index-item" href={item.href} key={item.label}>
              <span className="hero__index-label">{item.label}</span>
              <span className="hero__index-caption">{item.caption}</span>
              <ArrowRight />
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
