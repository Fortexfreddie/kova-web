/**
 * App screens rebuilt from the Kova Flutter app (../kova-mobile-app):
 * - explore_screen.dart / listings_section.dart / property_card.dart
 * - irent_bottom_nav.dart / irent_tab_bar.dart
 * - messages/chat_screen.dart (bubbles, inspection pill, composer)
 * - messages/receipt_details_screen.dart
 * - agent_showroom_screen.dart + showroom_stats_row.dart
 *
 * Layout is authored at the app's 390pt width and scaled by --u (see CSS) so
 * the same markup works inside the phone and tablet frames.
 */

type ScreenName = "explore" | "market" | "chat" | "receipt" | "trust";

function StatusBar() {
  return (
    <div className="ui-status">
      <span>9:41</span>
      <span className="ui-status__island" aria-hidden="true" />
      <span className="ui-status__icons" aria-hidden="true">
        <svg viewBox="0 0 16 10" width="13" height="9">
          <rect x="0" y="6" width="2.5" height="4" rx=".7" fill="currentColor" />
          <rect x="4" y="4" width="2.5" height="6" rx=".7" fill="currentColor" />
          <rect x="8" y="2" width="2.5" height="8" rx=".7" fill="currentColor" />
          <rect x="12" y="0" width="2.5" height="10" rx=".7" fill="currentColor" opacity=".4" />
        </svg>
        <svg viewBox="0 0 16 11" width="14" height="10">
          <path d="M1 3.5A10 10 0 0 1 15 3.5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M4 6.3a5.7 5.7 0 0 1 8 0" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <circle cx="8" cy="9.2" r="1.2" fill="currentColor" />
        </svg>
        <svg viewBox="0 0 22 11" width="18" height="9">
          <rect x=".5" y=".5" width="18" height="10" rx="2.5" stroke="currentColor" fill="none" opacity=".5" />
          <rect x="2" y="2" width="13" height="7" rx="1.4" fill="currentColor" />
          <rect x="20" y="3.5" width="1.5" height="4" rx=".7" fill="currentColor" opacity=".5" />
        </svg>
      </span>
    </div>
  );
}

function PinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 14 16" fill="none" aria-hidden="true">
      <path
        d="M7 1.2c-2.9 0-5.2 2.3-5.2 5.2 0 3.7 5.2 8.4 5.2 8.4s5.2-4.7 5.2-8.4c0-2.9-2.3-5.2-5.2-5.2Z"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <circle cx="7" cy="6.4" r="1.8" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

function Chevron({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 12 8" fill="none" aria-hidden="true">
      <path d="m1 1.5 5 5 5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="6.8" cy="6.8" r="4.6" stroke="currentColor" strokeWidth="1.4" />
      <path d="m10.4 10.4 3.2 3.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function FilterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 18 14" fill="none" aria-hidden="true">
      <path d="M1 2h16M4 7h10M7 12h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 12 12" aria-hidden="true">
      <path
        d="m6 1 1.5 3.1 3.4.5-2.5 2.4.6 3.4L6 8.8 3 10.4l.6-3.4L1.1 4.6l3.4-.5L6 1Z"
        fill="currentColor"
      />
    </svg>
  );
}

function VerifiedBadge({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 14 14" aria-hidden="true">
      <path
        d="M7 .8l1.7 1.1 2-.1.6 1.9 1.6 1.2-.6 1.9.6 1.9-1.6 1.2-.6 1.9-2-.1L7 13.2l-1.7-1.1-2 .1-.6-1.9L1.1 9l.6-1.9L1.1 5.2l1.6-1.2.6-1.9 2 .1L7 .8Z"
        fill="currentColor"
      />
      <path d="m4.6 7 1.7 1.7 3.1-3.4" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BackIcon() {
  return (
    <svg viewBox="0 0 12 14" fill="none" aria-hidden="true">
      <path d="M8 1.5 2 7l6 5.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MoreIcon() {
  return (
    <svg viewBox="0 0 4 16" fill="none" aria-hidden="true">
      <circle cx="2" cy="2" r="1.4" fill="currentColor" />
      <circle cx="2" cy="8" r="1.4" fill="currentColor" />
      <circle cx="2" cy="14" r="1.4" fill="currentColor" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="2.2" y="3.6" width="15.6" height="14" rx="2.4" stroke="currentColor" strokeWidth="1.4" />
      <path d="M2.2 8.2h15.6M6.4 2v3.2M13.6 2v3.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M6 11.6h2.4M11.6 11.6H14M6 14.6h2.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="m2.4 9 13.2-6-4.2 12-2.7-4.8L2.4 9Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="m8.7 10.2 3.3-3.3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function DoubleCheck() {
  return (
    <svg viewBox="0 0 16 10" fill="none" aria-hidden="true">
      <path d="m1 5 2.6 2.6L9 2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m6.4 5 2.6 2.6L14.6 2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m5.5 12.5 4.3 4.3L18.7 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <rect x="4.6" y="4.6" width="8" height="8" rx="1.6" stroke="currentColor" strokeWidth="1.2" />
      <path d="M9.4 2.6a1.4 1.4 0 0 0-1.4-1.4H2.8a1.4 1.4 0 0 0-1.4 1.4v5.2a1.4 1.4 0 0 0 1.4 1.4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function NavIcon({ name }: { name: "explore" | "interests" | "post" | "messages" | "profile" }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {name === "explore" && (
        <>
          <circle cx="10.6" cy="10.6" r="6.1" {...common} />
          <path d="m15.3 15.3 4.2 4.2" {...common} />
        </>
      )}
      {name === "interests" && (
        <path
          d="M12 20s-7.6-4.4-7.6-9.4A4.1 4.1 0 0 1 12 8a4.1 4.1 0 0 1 7.6 2.6C19.6 15.6 12 20 12 20Z"
          {...common}
        />
      )}
      {name === "post" && (
        <>
          <rect x="3.4" y="3.4" width="17.2" height="17.2" rx="3.4" {...common} />
          <path d="M12 8.2v7.6M8.2 12h7.6" {...common} />
        </>
      )}
      {name === "messages" && (
        <path
          d="M4 6.6A2.6 2.6 0 0 1 6.6 4h10.8A2.6 2.6 0 0 1 20 6.6v7.2a2.6 2.6 0 0 1-2.6 2.6H9.4L4.6 19.6V6.6Z"
          {...common}
        />
      )}
      {name === "profile" && (
        <>
          <circle cx="12" cy="8.4" r="3.6" {...common} />
          <path d="M4.8 20c.6-3.5 3.4-5.6 7.2-5.6s6.6 2.1 7.2 5.6" {...common} />
        </>
      )}
    </svg>
  );
}

const navItems = [
  { id: "explore", label: "Explore" },
  { id: "interests", label: "Interests" },
  { id: "post", label: "Post/Sell" },
  { id: "messages", label: "Messages" },
  { id: "profile", label: "Profile" },
] as const;

function BottomNav({ active }: { active: string }) {
  return (
    <nav className="app-nav" aria-hidden="true">
      {navItems.map((item) => (
        <span className={item.id === active ? "is-active" : ""} key={item.id}>
          <NavIcon name={item.id} />
          <em>{item.label}</em>
        </span>
      ))}
    </nav>
  );
}

function AppBar({ avatar = "AO" }: { avatar?: string }) {
  return (
    <header className="app-bar">
      <span className="app-bar__loc">
        <PinIcon className="app-bar__pin" />
        Auchi, Edo State
        <Chevron className="app-bar__chevron" />
      </span>
      <span className="app-bar__avatar">{avatar}</span>
    </header>
  );
}

function Tabs({ active }: { active: "listings" | "marketplace" }) {
  return (
    <div className="app-tabs" role="tablist">
      <span className={active === "listings" ? "is-active" : ""}>Listings</span>
      <span className={active === "marketplace" ? "is-active" : ""}>Marketplace</span>
    </div>
  );
}

function SearchRow({ hint }: { hint: string }) {
  return (
    <div className="app-searchrow">
      <div className="app-search">
        <SearchIcon className="app-search__icon" />
        <span>{hint}</span>
      </div>
      <span className="app-filter">
        <FilterIcon />
      </span>
    </div>
  );
}

const agents = [
  { name: "@kova_agent", initials: "KA", rating: "4.8" },
  { name: "@sabo_lodges", initials: "SL", rating: "4.6" },
  { name: "@auchi_homes", initials: "AH", rating: "4.9" },
  { name: "@campus_keys", initials: "CK", rating: "4.7" },
];

function AgentsRow() {
  return (
    <section className="app-section">
      <div className="app-section__head">
        <h4>Agents</h4>
        <span className="app-seeall">See All</span>
      </div>
      <div className="app-agents">
        {agents.map((agent) => (
          <div className="app-agent" key={agent.name}>
            <span className="app-agent__avatar">
              {agent.initials}
              <VerifiedBadge className="app-agent__badge" />
            </span>
            <p className="app-agent__name">{agent.name}</p>
            <p className="app-agent__rating">
              {agent.rating}
              <StarIcon className="app-star" />
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

type Card = {
  img: string;
  title: string;
  location: string;
  price: string;
  suffix?: string;
};

const propertyCards: Card[] = [
  { img: "/assets/images/room-b-480.webp", title: "Self contained", location: "Sabo, Auchi", price: "₦120,000", suffix: " - Per year" },
  { img: "/assets/images/room-c-480.webp", title: "Two bedroom flat", location: "Sabo, Auchi", price: "₦2,000,000", suffix: " - Per year" },
  { img: "/assets/images/room-a-480.webp", title: "Single room", location: "Sabo, Auchi", price: "₦150,000", suffix: " - Per year" },
];

const productCards: Card[] = [
  { img: "/assets/images/room-a-480.webp", title: "Rechargeable fan", location: "Campus Essentials Store", price: "₦28,500" },
  { img: "/assets/images/room-b-480.webp", title: "Electric hot plate", location: "Campus Essentials Store", price: "₦16,000" },
  { img: "/assets/images/room-c-480.webp", title: "Reading light", location: "Study room finds", price: "₦9,500" },
];

function CardRow({ cards }: { cards: Card[] }) {
  return (
    <div className="app-cards">
      {cards.map((card) => (
        <article className="app-card" key={card.title}>
          <div className="app-card__media">
            <img src={card.img} alt="" loading="lazy" />
          </div>
          <p className="app-card__title">{card.title}</p>
          <p className="app-card__loc">{card.location}</p>
          <p className="app-card__price">
            <strong>{card.price}</strong>
            {card.suffix && <span>{card.suffix}</span>}
          </p>
        </article>
      ))}
    </div>
  );
}

function ExploreScreen() {
  return (
    <div className="appui">
      <AppBar />
      <Tabs active="listings" />
      <SearchRow hint="Search by location or apartment type" />
      <div className="app-scroll">
        <AgentsRow />
        <span className="app-divider" />
        <section className="app-section">
          <div className="app-section__head">
            <h4>Self contained</h4>
            <span className="app-seeall">See All</span>
          </div>
          <CardRow cards={propertyCards.slice(0, 2)} />
        </section>
        <span className="app-divider" />
        <section className="app-section">
          <div className="app-section__head">
            <h4>Shared lodges</h4>
            <span className="app-seeall">See All</span>
          </div>
          <CardRow cards={propertyCards.slice(2)} />
        </section>
      </div>
      <BottomNav active="explore" />
    </div>
  );
}

function MarketScreen() {
  return (
    <div className="appui">
      <AppBar />
      <Tabs active="marketplace" />
      <SearchRow hint="Search product name" />
      <div className="app-scroll">
        <section className="app-section">
          <div className="app-section__head">
            <h4>Sellers</h4>
            <span className="app-seeall">See All</span>
          </div>
          <div className="app-agents">
            {agents.slice(0, 4).map((agent) => (
              <div className="app-agent" key={agent.name}>
                <span className="app-agent__avatar">
                  {agent.initials}
                  <VerifiedBadge className="app-agent__badge" />
                </span>
                <p className="app-agent__name">{agent.name}</p>
                <p className="app-agent__rating">
                  {agent.rating}
                  <StarIcon className="app-star" />
                </p>
              </div>
            ))}
          </div>
        </section>
        <span className="app-divider" />
        <section className="app-section">
          <div className="app-section__head">
            <h4>Home appliances</h4>
            <span className="app-seeall">See All</span>
          </div>
          <CardRow cards={productCards} />
        </section>
      </div>
      <BottomNav active="explore" />
    </div>
  );
}

function Bubble({
  side,
  children,
  time,
}: {
  side: "in" | "out";
  children: React.ReactNode;
  time: string;
}) {
  return (
    <div className={`app-msg app-msg--${side}`}>
      <p className="app-bubble">{children}</p>
      <span className="app-meta">
        {side === "out" && <DoubleCheck />}
        {time}
      </span>
    </div>
  );
}

function ChatScreen() {
  return (
    <div className="appui appui--chat">
      <header className="app-chatbar">
        <span className="app-back">
          <BackIcon />
        </span>
        <span className="app-chatwho">
          <span className="app-chatwho__avatar">KA</span>
          <span>
            <strong>Kova agent</strong>
            <small>Verified agent</small>
          </span>
        </span>
        <span className="app-more">
          <MoreIcon />
        </span>
      </header>

      <div className="app-thread">
        <span className="app-day">Today</span>

        <Bubble side="in" time="10:02">
          Good afternoon. The self-contained in Sabo is still available.
        </Bubble>
        <Bubble side="out" time="10:04">
          Is the water running? And is there an agent fee?
        </Bubble>
        <Bubble side="in" time="10:05">
          Borehole + overhead tank. No fee beyond the listed rent. You can
          inspect before paying.
        </Bubble>

        <div className="app-inspection">
          <CalendarIcon />
          Inspection booked · Sat, 12 Sep
        </div>

        <Bubble side="out" time="10:07">
          Can I see the room before the weekend?
        </Bubble>
        <Bubble side="in" time="10:08">
          Yes. Saturday morning works. I&apos;ll confirm the address in the app.
        </Bubble>

        <div className="app-receiptmsg">
          <span className="app-receiptmsg__icon">₦</span>
          <span>
            <strong>Payment receipt</strong>
            <small>Rent · ₦120,000</small>
          </span>
          <em>Paid</em>
        </div>
      </div>

      <footer className="app-composer">
        <CalendarIcon />
        <span>Write your message here</span>
        <i>
          <SendIcon />
        </i>
      </footer>
    </div>
  );
}

function ReceiptScreen() {
  return (
    <div className="appui appui--receipt">
      <header className="app-titlebar">
        <span className="app-back">
          <BackIcon />
        </span>
        <strong>Payment Details</strong>
      </header>

      <div className="app-receipt">
        <span className="app-check">
          <i>
            <CheckIcon />
          </i>
        </span>
        <h3>Payment Details</h3>
        <p className="app-receipt__sub">Transaction completed</p>

        <div className="app-receipt__order">
          <div>
            <p className="app-receipt__id">
              Order ID: #KVA-8F2C41 <CopyIcon />
            </p>
            <p className="app-receipt__date">12 Aug 2026</p>
          </div>
          <span className="app-paid">Paid</span>
        </div>

        <div className="app-rows">
          <div>
            <span>Paid for:</span>
            <strong>Self contained · Sabo</strong>
          </div>
          <div>
            <span>Paid to:</span>
            <strong>Kova agent</strong>
          </div>
          <div>
            <span>Paid by:</span>
            <strong>AO</strong>
          </div>
        </div>

        <div className="app-receipt__total">
          <span>Amount paid:</span>
          <strong>₦120,000</strong>
        </div>
      </div>
    </div>
  );
}

function TrustScreen() {
  return (
    <div className="appui appui--trust">
      <header className="app-titlebar">
        <span className="app-back">
          <BackIcon />
        </span>
        <strong>Showroom</strong>
        <span className="app-more">
          <MoreIcon />
        </span>
      </header>

      <div className="app-showroom">
        <div className="app-profile">
          <span className="app-profile__avatar">
            KA
            <VerifiedBadge className="app-profile__badge" />
          </span>
          <div>
            <p className="app-profile__name">
              @kova_agent <VerifiedBadge className="app-profile__inline" />
            </p>
            <p className="app-profile__full">Kova Agent · Property agent</p>
          </div>
        </div>

        <div className="app-stats">
          <div>
            <strong>32</strong>
            <span>Posts</span>
          </div>
          <div>
            <strong>1.2k</strong>
            <span>Followers</span>
          </div>
          <div>
            <strong>18</strong>
            <span>Deals</span>
          </div>
          <div>
            <strong>
              4.8 <StarIcon className="app-star app-star--stat" />
            </strong>
            <span>Rating</span>
          </div>
        </div>

        <div className="app-actions">
          <span className="app-btn app-btn--soft">Reviews</span>
          <span className="app-btn app-btn--primary">Follow</span>
        </div>
      </div>

      <div className="app-trustrecord">
        <div className="app-section__head">
          <h4>Payment record</h4>
          <span className="app-seeall">View</span>
        </div>
        <div className="app-trustcard">
          <span className="app-trustcard__check">
            <CheckIcon />
          </span>
          <div>
            <strong>Rent · Self contained</strong>
            <small>₦120,000 · 12 Aug 2026</small>
          </div>
          <em>Paid</em>
        </div>
        <div className="app-trustcard">
          <span className="app-trustcard__check">
            <CheckIcon />
          </span>
          <div>
            <strong>Inspection completed</strong>
            <small>Sat, 12 Sep · 10:00</small>
          </div>
          <em>Done</em>
        </div>
      </div>

      <BottomNav active="profile" />
    </div>
  );
}

export function AppScreen({
  name,
  variant = "phone",
}: {
  name: ScreenName;
  variant?: "phone" | "tablet";
}) {
  const tablet = variant === "tablet";

  return (
    <div className={`phone${tablet ? " phone--tablet" : ""}`}>
      <div className="phone__screen">
        <StatusBar />
        <div className="phone__body">
          {name === "explore" && <ExploreScreen />}
          {name === "market" && <MarketScreen />}
          {name === "chat" && <ChatScreen />}
          {name === "receipt" && <ReceiptScreen />}
          {name === "trust" && <TrustScreen />}
        </div>
        <span className="phone__home" aria-hidden="true" />
      </div>
    </div>
  );
}
