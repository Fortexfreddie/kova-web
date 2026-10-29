import { faqs } from "@/lib/site";

export function FAQ() {
  return (
    <section className="faq" id="faq" aria-labelledby="faq-title">
      <div className="container">
        <div className="faq__grid">
          <div className="faq__intro">
            <h2 className="display display--lg" id="faq-title">
              Everything you need to know
            </h2>
            <p className="body-lg">
              Clear answers about Kova and how it serves students, property
              agents, and vendors. Still need help? Email{" "}
              <a href="mailto:admin@kovadml.com">admin@kovadml.com</a>.
            </p>
          </div>

          <div className="faq__list">
            {faqs.map((item) => (
              <details className="faq__item" key={item.q}>
                <summary>
                  <span className="faq__question">{item.q}</span>
                  <span className="faq__icon" aria-hidden="true" />
                </summary>
                <div className="faq__answer">
                  <p>{item.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
