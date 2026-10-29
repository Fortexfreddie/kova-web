import { Arrow } from "@/components/Nav";

const agentPoints = [
  "List vacant student flats and connect with verified students searching for accommodation.",
  "Manage inquiries seamlessly in the app.",
  "Reach students actively looking for apartments.",
  "Build trust with a verified agent profile.",
];

const vendorPoints = [
  "Showcase products directly to campus students who are actively looking to buy.",
  "Grow your sales with a direct local footprint.",
  "List your product catalog instantly.",
  "Connect with students ready to buy.",
];

export function Audience() {
  return (
    <section className="audience" id="merchants" aria-labelledby="audience-title">
      <div className="container">
        <div className="audience__head">
          <h2 className="display display--lg" id="audience-title">
            Put your properties and products in front of students.
          </h2>
          <p className="body-lg">
            Kova puts property agents and campus vendors in front of students
            who are actively looking for accommodation, products and essentials.
          </p>
        </div>

        <div className="audience__panels">
          <article className="audience__panel audience__panel--agents">
            <div className="audience__panel-top">
              <span className="audience__panel-label">For property agents</span>
            </div>
            <h3 className="display display--md">Every lodge. One showroom.</h3>
            <ul>
              {agentPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <button className="btn btn--light" type="button" data-launch data-role="agent">
              List properties on Kova
              <Arrow />
            </button>
          </article>

          <article className="audience__panel audience__panel--vendors">
            <div className="audience__panel-top">
              <span className="audience__panel-label">For campus vendors</span>
            </div>
            <h3 className="display display--md">A shelf that never closes.</h3>
            <ul>
              {vendorPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <button className="btn btn--brand" type="button" data-launch data-role="vendor">
              Sell to campus students
              <Arrow />
            </button>
          </article>
        </div>
      </div>
    </section>
  );
}
