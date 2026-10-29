import { CommunityArt } from "@/components/art";

const notes = [
  {
    title: "For students",
    body: "Find verified lodges, buy campus essentials, connect with trusted vendors, and get settled without the usual hostel stress.",
  },
  {
    title: "For property agents",
    body: "List vacant student flats, connect with verified students searching for accommodation, and manage inquiries seamlessly.",
  },
  {
    title: "For campus vendors",
    body: "Showcase products directly to campus students who are actively looking to buy electronics, groceries, and student goods.",
  },
  {
    title: "Built around student life",
    body: "Kova connects the people and businesses that make student life easier, from finding where to live to finding what to buy.",
  },
];

export function Fragments() {
  return (
    <section className="fragments" id="why" aria-labelledby="fragments-title">
      <div className="container">
        <div className="fragments__grid">
          <div className="fragments__intro">
            <h2 className="display display--lg" id="fragments-title">
              Kova brings everything closer.
            </h2>
            <p className="body-lg">
              From finding your next apartment to discovering products and
              vendors around you, Kova makes it easier to find what you need and
              connect with the people who can help.
            </p>
            <CommunityArt className="fragments__art" />
          </div>

          <ul className="fragments__notes" data-auto-rail>
            {notes.map((note) => (
              <li className="field-note" key={note.title}>
                <h3>{note.title}</h3>
                <p>{note.body}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="fragments__band">
          <p className="display display--sm">
            Buy. Sell. Rent. List. Discover.
          </p>
        </div>
      </div>
    </section>
  );
}
