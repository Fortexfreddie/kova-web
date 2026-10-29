import { Arrow } from "@/components/Nav";
import { DeskArt, FanArt, HotplateArt, LampArt } from "@/components/art";
import { productCards, site } from "@/lib/site";

const art = {
  fan: FanArt,
  cooker: HotplateArt,
  lamp: LampArt,
  desk: DeskArt,
};

const categories = [
  "Furniture",
  "Appliances",
  "Electronics",
  "Groceries",
  "Fashion",
  "Books & stationery",
  "Services",
];

export function FurnishIt() {
  return (
    <section className="furnish" id="marketplace" aria-labelledby="furnish-title">
      <div className="container">
        <div className="furnish__intro">
          <h2 className="display display--lg" id="furnish-title">
            Everything students need, within reach.
          </h2>
          <div className="furnish__intro-copy">
            <p className="body-lg">
              Pick up fans, study desks, gas cookers, reading lights, and
              textbooks from fellow students or nearby shops.
            </p>
          </div>
        </div>

        <div className="furnish__grid">
          {productCards.map((product, index) => {
            const Illustration = art[product.art];
            return (
              <article
                className={`product${product.id === "desk" ? " product--mobile-only" : ""}`}
                key={product.id}
              >
                <div className={`product__art product__art--${index + 1}`}>
                  <Illustration />
                </div>
                <div className="product__body">
                  <span className="product__category">{product.category}</span>
                  <h3>{product.name}</h3>
                  <p className="product__price">{product.price}</p>
                  <p className="product__seller">{product.seller}</p>
                </div>
              </article>
            );
          })}

          <article className="product product--sell">
            <div className="product__sell">
              <h3 className="display display--sm">Sell to campus students.</h3>
              <p>
                Showcase products directly to campus students who are actively
                looking to buy electronics, groceries, and student goods.
              </p>
              <a
                className="btn btn--light btn--sm"
                href={`mailto:${site.email}?subject=${encodeURIComponent(
                  "Selling on Kova",
                )}`}
              >
                Sell to campus students
                <Arrow />
              </a>
            </div>
          </article>
        </div>

        <div className="furnish__categories">
          <span className="furnish__categories-label">Categories</span>
          <ul>
            {categories.map((category) => (
              <li key={category}>{category}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
