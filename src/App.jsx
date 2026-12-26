import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import riyaPortrait from "./assets/riya-portrait.svg";
import riyaBrandStilllife from "./assets/riya-brand-stilllife.svg";
import riyaWeddingGarden from "./assets/riya-wedding-garden.svg";
import riyaFashionEditorial from "./assets/riya-fashion-editorial.svg";
import riyaPortraitWindow from "./assets/riya-portrait-window.svg";
import riyaWeddingVows from "./assets/riya-wedding-vows.svg";

const emailAddress = "2210nency@gmail.com";
const gmailComposeUrl = (subject) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(emailAddress)}&su=${encodeURIComponent(subject)}`;
const mailtoUrl = (subject) =>
  `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}`;

const projects = [
  {
    number: "01",
    title: "Love Flower",
    type: "Creative development · Live project",
    description:
      "A playful, immersive web experience shaped with expressive motion and real-time 3D graphics.",
    tags: ["React", "Three.js", "Vite"],
    link: "https://love-flower-rho.vercel.app/",
    linkLabel: "Visit live site",
    visual: "flower",
  },
  {
    number: "02",
    title: "Nency Portfolio",
    type: "Web design & development · Personal project",
    description:
      "A personal portfolio exploring editorial typography, warm neutrals, and small interactive details.",
    tags: ["React", "CSS", "Three.js"],
    link: "https://nencysarvaiya9.github.io/nency-portfolio/",
    linkLabel: "View live site",
    visual: "portfolio",
  },
  {
    number: "03",
    title: "Luma Bakery",
    type: "Brand identity + website · Concept project",
    description:
      "A warm bakery identity and interactive café experience, from packaging and social launch graphics to a filterable menu.",
    tags: ["Branding", "Packaging", "Web"],
    linkLabel: "View case study",
    visual: "bakery",
    concept: true,
    category: "Artisanal bakery & café",
    deliverables: [
      "Minimalist logo system with wordmark and round packaging stamp",
      "Warm palette with editorial serif and clean sans-serif typography",
      "Coffee sleeve, pastry box, and 3-slide Instagram launch mockups",
      "Responsive landing page with smooth-scroll animations",
      "Filterable menu for All, Coffee, Pastries, and Seasonal",
      "Pre-order or table-booking modal with validation",
    ],
  },
  {
    number: "04",
    title: "Orbit",
    type: "SaaS landing page · Concept project",
    description:
      "A calm productivity workspace concept with a Kinetix-branded SaaS landing page, keyboard-first workflows, and a responsive bento-grid.",
    tags: ["UI/UX", "SaaS", "Interaction"],
    linkLabel: "View case study",
    visual: "saas",
    concept: true,
    category: "Minimal productivity platform",
    deliverables: [
      "Kinetix app icon, wordmark, and dark/light design tokens",
      "Responsive dashboard hero and five-feature bento grid",
      "Interactive monthly/yearly pricing for Starter, Pro, and Team",
      "Light/dark mode switcher powered by CSS variables",
      "Workflow, social proof, and email waitlist sections",
    ],
  },
  {
    number: "05",
    title: "Frame Creative",
    type: "Personal brand + booking site · Concept project",
    description:
      "A soft editorial photographer identity and mobile-first booking site with a filterable gallery, package tiers, and a guided inquiry.",
    tags: ["Branding", "Portfolio", "Booking"],
    linkLabel: "View case study",
    visual: "booking",
    concept: true,
    category: "Creative studio personal brand",
    deliverables: [
      "Studio Riya monogram, editorial wordmark, and warm neutral identity",
      "Mobile-first link-in-bio profile with booking status and quick links",
      "Category-filtered portfolio gallery with keyboard-accessible lightbox",
      "Three photography packages with starting prices and deliverables",
      "Expandable FAQ and preselected package cards",
      "Three-step inquiry form with validation and confirmation state",
    ],
  },
];

const services = [
  {
    number: "01",
    name: "Brand identity & logo design",
    detail: "Distinctive visual foundations, from logo directions to color and type systems.",
  },
  {
    number: "02",
    name: "Social media visuals",
    detail: "On-brand posts, campaign graphics, and swipeable carousel designs.",
  },
  {
    number: "03",
    name: "Responsive website design",
    detail: "Clear, responsive page designs made to feel considered on every screen.",
  },
  {
    number: "04",
    name: "Website development & landing pages",
    detail: "Fast, interactive websites and focused landing pages built for the web.",
  },
];

const capabilities = [
  "Brand identity",
  "Social visuals",
  "Web design & development",
];

const bakeryMenu = [
  {
    category: "Pastries",
    name: "Brown Butter Croissant",
    description: "27-layer French pastry baked with cultured Normandy butter.",
    price: 4.5,
    tag: "Bestseller",
    art: "croissant",
  },
  {
    category: "Pastries",
    name: "Cardamom Morning Bun",
    description: "Flaky brioche dough swirled with freshly ground cardamom and orange zest.",
    price: 4.75,
    tag: "Chef's Pick",
    art: "bun",
  },
  {
    category: "Pastries",
    name: "Pistachio & Rose Danish",
    description: "Crisp puff pastry filled with roasted pistachio frangipane and dried rose petals.",
    price: 5.5,
    tag: "New",
    art: "danish",
  },
  {
    category: "Bread",
    name: "Country Sourdough Loaf",
    description: "36-hour cold-fermented loaf with a blistered crust and chewy crumb.",
    price: 8.5,
    tag: "Daily Bake",
    art: "loaf",
  },
  {
    category: "Bread",
    name: "Rosemary & Sea Salt Focaccia",
    description: "Olive oil-rich flatbread topped with flaky Maldon salt and fresh rosemary.",
    price: 6,
    tag: "Vegan",
    art: "focaccia",
  },
  {
    category: "Coffee",
    name: "Honey Oat Cortado",
    description: "Double shot of house espresso balanced with steamed oat milk and wildflower honey.",
    price: 4.75,
    tag: "Popular",
    art: "cortado",
  },
  {
    category: "Coffee",
    name: "Cold Brew Tonic",
    description: "18-hour slow-steeped cold brew poured over artisanal botanical tonic and orange peel.",
    price: 5.25,
    tag: "Refreshing",
    art: "tonic",
  },
  {
    category: "Coffee",
    name: "Ceremonial Matcha Latte",
    description: "First-harvest Uji matcha whisked to order with your choice of milk.",
    price: 5.75,
    tag: "",
    art: "matcha",
  },
];

const formatPrice = (price) => `$${price.toFixed(2)}`;

function BakeryExperience({ dialogRef, onClose }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState({});
  const [reservationSent, setReservationSent] = useState(false);
  const [newsletterSent, setNewsletterSent] = useState(false);

  const categories = ["All", "Pastries", "Bread", "Coffee"];
  const visibleMenu = activeCategory === "All"
    ? bakeryMenu
    : bakeryMenu.filter((item) => item.category === activeCategory);
  const cartCount = Object.values(cart).reduce((total, count) => total + count, 0);
  const today = new Date();
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  const addToPickup = (name) => {
    setCart((current) => ({ ...current, [name]: (current[name] || 0) + 1 }));
  };

  const submitReservation = (event) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setReservationSent(true);
  };

  const submitNewsletter = (event) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setNewsletterSent(true);
  };

  return (
    <section
      className="bakery-dialog"
      role="dialog"
      aria-modal="true"
      aria-label="Luma Bakery concept website"
      tabIndex={-1}
      ref={dialogRef}
    >
      <header className="bakery-nav">
        <a className="bakery-wordmark" href="#luma-home">Luma<span> Bakery</span></a>
        <nav aria-label="Luma Bakery navigation">
          <a href="#luma-story">Our Story</a>
          <a href="#luma-menu">Menu</a>
          <a href="#luma-visit">Visit Us</a>
        </nav>
        <div className="bakery-nav-actions">
          <a className="bakery-order-link" href="#luma-menu">Order Pickup</a>
          <span className="bakery-cart" aria-live="polite" aria-label={`${cartCount} items in pickup cart`}>
            Bag <b>{cartCount}</b>
          </span>
          <button className="bakery-close" type="button" onClick={onClose} aria-label="Close Luma Bakery concept">×</button>
        </div>
      </header>

      <main className="bakery-page">
        <section className="bakery-hero" id="luma-home">
          <div className="bakery-hero-copy">
            <p className="bakery-eyebrow"><span /> ARTISANAL BAKERY · EST. 2026</p>
            <h1>Baked at Dawn.<br /><em>Served Warm</em> All Day.</h1>
            <p>Small-batch sourdough, flaky laminated pastries, and specialty coffee in the heart of town.</p>
            <div className="bakery-hero-actions">
              <a className="bakery-button bakery-button-dark" href="#luma-menu">Explore Menu <span>↘</span></a>
              <a className="bakery-text-link" href="#luma-visit">Book a Table <span>↗</span></a>
            </div>
            <div className="bakery-note"><span>✳</span> Slow-baked every morning. Poured with care.</div>
          </div>
          <div className="bakery-hero-art" role="img" aria-label="Illustrated croissant and latte on warm linen">
            <div className="bakery-linen" />
            <div className="bakery-plate"><span className="bakery-croissant" /></div>
            <div className="bakery-cup"><span className="latte-art">✿</span></div>
            <span className="bakery-photo-caption">A little pause, made fresh.</span>
            <div className="bakery-round-stamp"><span>ARTISANAL BAKERY</span><b>✳</b><span>EST. 2026</span></div>
          </div>
        </section>

        <section className="bakery-menu-section" id="luma-menu">
          <div className="bakery-section-heading">
            <div>
              <p className="bakery-eyebrow">MADE SLOWLY, ENJOYED ANYTIME</p>
              <h2>From our oven<br />and our bar.</h2>
            </div>
            <p>Little-batch favorites, baked and poured fresh each day.</p>
          </div>
          <div className="bakery-menu-controls">
            <div className="bakery-tabs" role="tablist" aria-label="Filter menu by category">
              {categories.map((category) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  className={activeCategory === category ? "active" : ""}
                  key={category}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            <span className="bakery-menu-count">{visibleMenu.length} fresh favorites</span>
          </div>
          <div className="bakery-menu-grid">
            {visibleMenu.map((item) => (
              <article className="bakery-menu-card" key={item.name}>
                <div className={`bakery-menu-art art-${item.art}`} aria-hidden="true">
                  <span className="bakery-food-shape" />
                  {item.tag && <span className="bakery-food-tag">{item.tag}</span>}
                </div>
                <div className="bakery-menu-info">
                  <div className="bakery-item-heading">
                    <div><p>{item.category}</p><h3>{item.name}</h3></div>
                    <strong>{formatPrice(item.price)}</strong>
                  </div>
                  <p className="bakery-item-description">{item.description}</p>
                  <button className="bakery-add-button" type="button" onClick={() => addToPickup(item.name)}>
                    Add to Pickup <span>+</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="bakery-brand-world" aria-label="Luma Bakery identity and packaging concept">
          <div className="bakery-brand-copy">
            <p className="bakery-eyebrow">A LITTLE SOMETHING TO TAKE HOME</p>
            <h2>Good things,<br /><em>beautifully wrapped.</em></h2>
            <p>A warm wordmark, a little wheat-and-coffee stamp, and thoughtful packaging made to feel at home on your kitchen table.</p>
            <div className="bakery-swatch-row" aria-label="Brand color palette">
              <span title="Warm Cream" /><span title="Toasted Oat" /><span title="Espresso Roast" /><span title="Terracotta Crust" /><span title="Sage Leaf" />
            </div>
            <small>WARM CREAM · TOASTED OAT · ESPRESSO · TERRACOTTA · SAGE</small>
          </div>
          <div className="bakery-brand-mockups">
            <div className="bakery-box-mockup">
              <span className="bakery-box-stamp">L<br /><small>✳</small></span>
              <b>Luma Bakery</b><i>slow-baked, shared gladly</i>
            </div>
            <div className="bakery-sleeve-mockup"><span>✳ LUMA · FRESH EVERY MORNING</span></div>
            <div className="bakery-social-trio" aria-label="Three Instagram launch post concepts">
              <div><small>01 · HELLO, NEIGHBOR</small><b>Luma<br />is rising.</b></div>
              <div><small>02 · FROM OUR OVEN</small><b>Slow rise.<br />Golden crust.</b></div>
              <div><small>03 · YOUR NEW RITUAL</small><b>A warm cup<br />is waiting.</b></div>
            </div>
          </div>
        </section>

        <section className="bakery-story" id="luma-story">
          <div className="bakery-story-art" aria-hidden="true">
            <div className="fermentation-dough"><span>36</span><small>hours</small></div>
            <i className="story-spark spark-one">✳</i><i className="story-spark spark-two">✳</i>
          </div>
          <div className="bakery-story-copy">
            <p className="bakery-eyebrow">TIME IS OUR SECRET INGREDIENT</p>
            <h2>Good bread<br />can’t be <em>hurried.</em></h2>
            <p>We mix by hand, fold with patience, and let every loaf rest for 36 hours. The result? A deep, tangy crumb and a crust that sings when it cools.</p>
            <div className="bakery-craft-points">
              <div><span>01</span><b>Organic stone-milled flour</b></div>
              <div><span>02</span><b>Butter cultured with care</b></div>
              <div><span>03</span><b>Direct-trade coffee beans</b></div>
            </div>
            <p className="bakery-interior-note">A neighborhood room with arched glass, pale oak and travertine, terracotta underfoot, and a linen banquette made for lingering.</p>
          </div>
        </section>

        <section className="bakery-visit" id="luma-visit">
          <div className="bakery-visit-info">
            <p className="bakery-eyebrow">COME BY, STAY A WHILE</p>
            <h2>Your corner<br />of the <em>neighborhood.</em></h2>
            <div className="bakery-address">
              <span>FIND US</span>
              <p>14 Willow Lane<br />Old Town, Gujarat</p>
            </div>
            <div className="bakery-address">
              <span>OPEN TUESDAY—SUNDAY</span>
              <p>7:00 AM – 4:00 PM<br />Fresh bakes till they’re gone.</p>
            </div>
            <div className="bakery-map" role="img" aria-label="Stylized map showing Luma Bakery on Willow Lane">
              <span className="map-road road-one" /><span className="map-road road-two" />
              <span className="map-park">OLIVE<br />GARDEN</span><span className="map-pin">✳</span>
              <b>WILLOW LANE</b><small>OLD TOWN</small>
            </div>
          </div>
          <div className="bakery-reservation">
            <p className="bakery-eyebrow">A TABLE WITH YOUR NAME ON IT</p>
            <h3>Reserve a corner.</h3>
            {reservationSent ? (
              <div className="bakery-confirmation" role="status">
                <span>✳</span>
                <h4>Your table request is in.</h4>
                <p>Thanks for choosing Luma. We can’t wait to welcome you in.</p>
                <button type="button" onClick={() => setReservationSent(false)}>Make another reservation</button>
              </div>
            ) : (
              <form className="bakery-form" onSubmit={submitReservation}>
                <label>Your name<input name="name" autoComplete="name" placeholder="How should we greet you?" required minLength={2} /></label>
                <div className="bakery-form-row">
                  <label>Date<input name="date" type="date" min={minDate} required /></label>
                  <label>Time<select name="time" defaultValue="" required><option value="" disabled>Choose a time</option><option>7:00 AM</option><option>8:30 AM</option><option>10:00 AM</option><option>11:30 AM</option><option>1:00 PM</option><option>2:30 PM</option></select></label>
                </div>
                <label>Party size<select name="party" defaultValue="" required><option value="" disabled>How many guests?</option><option>1 guest</option><option>2 guests</option><option>3 guests</option><option>4 guests</option><option>5 guests</option><option>6 guests</option></select></label>
                <button className="bakery-button bakery-button-terracotta" type="submit">Request a table <span>↗</span></button>
                <small>We’ll hold your little corner for 15 minutes.</small>
              </form>
            )}
          </div>
        </section>

        <footer className="bakery-footer">
          <div className="bakery-footer-top">
            <div className="bakery-footer-brand">
              <div className="bakery-footer-stamp"><span>ARTISANAL BAKERY</span><b>☕</b><span>EST. 2026</span></div>
              <a className="bakery-wordmark" href="#luma-home">Luma<span> Bakery</span></a>
              <p>Slow-baked every morning.<br />Poured with care.</p>
            </div>
            <div className="bakery-instagram">
              <p className="bakery-eyebrow">A LITTLE LOOK AT LUMA · @LUMABAKERY</p>
              <div className="bakery-insta-grid" aria-label="Four illustrated Instagram preview tiles">
                <span className="insta-croissant">🥐</span><span className="insta-coffee">☕</span>
                <span className="insta-bread">✳<small>slow rise</small></span><span className="insta-pastry">✿</span>
              </div>
            </div>
            <div className="bakery-newsletter">
              <p className="bakery-eyebrow">A FRESH NOTE FROM OUR OVEN</p>
              <h3>Good things rise<br />in your inbox.</h3>
              {newsletterSent ? (
                <p className="bakery-news-success" role="status">You’re on the list. Fresh news coming your way.</p>
              ) : (
                <form onSubmit={submitNewsletter}>
                  <label className="visually-hidden" htmlFor="luma-newsletter-email">Your email address</label>
                  <input id="luma-newsletter-email" type="email" placeholder="Your email address" required />
                  <button type="submit" aria-label="Join the Luma newsletter">↗</button>
                </form>
              )}
              <small>Get notified when fresh loaves come out of the oven.</small>
            </div>
          </div>
          <div className="bakery-footer-bottom">
            <span>© Luma Bakery · A self-initiated concept project</span>
            <span>Brand &amp; Website designed and built by <b>Nency.builds</b></span>
            <button type="button" onClick={onClose}>Back to portfolio ↗</button>
          </div>
        </footer>
      </main>
      <a className="bakery-cart-floating" href="#luma-menu" aria-label={`Pickup bag with ${cartCount} items`}>
        Pickup bag <b>{cartCount}</b>
      </a>
    </section>
  );
}

const kinetixPlans = [
  {
    name: "Starter",
    monthly: "$0",
    yearly: "$0",
    suffix: "",
    audience: "Solo builders & students",
    features: ["Unlimited personal tasks", "Basic focus timer", "7-day history"],
  },
  {
    name: "Pro",
    monthly: "$12",
    yearly: "$9.50",
    suffix: " / mo",
    audience: "Freelancers & creators",
    popular: true,
    features: ["Unlimited workspaces", "⌘K workflows", "Custom themes", "Offline mode"],
  },
  {
    name: "Team",
    monthly: "$29",
    yearly: "$23",
    suffix: " / seat",
    audience: "Growing remote teams",
    features: ["Shared roadmaps", "Real-time presence", "Priority support", "SSO"],
  },
];

const riyaPackages = [
  {
    name: "Brand Portrait Session",
    price: "$350",
    details: "2 hours · 25 edited high-res photos · 2 outfits",
    audience: "Founders, creatives, and social media refreshes",
  },
  {
    name: "Lookbook & Campaign",
    price: "$850",
    details: "Half-day shoot · 60+ edited photos · Commercial rights",
    audience: "Boutique fashion, skincare, and jewelry brands",
  },
  {
    name: "Intimate Wedding / Event",
    price: "$1,800",
    details: "Up to 6 hours · Online gallery · Sneak peek in 48 hrs",
    audience: "Elopements, engagements, and private celebrations",
  },
];

const riyaWorks = [
  {
    category: "Portraits",
    title: "Soft morning, softer light",
    image: riyaPortrait,
    position: "center 37%",
    alt: "Illustrated natural-light editorial portrait in soft neutral tones",
  },
  {
    category: "Brands",
    title: "Objects in quiet conversation",
    image: riyaBrandStilllife,
    position: "center",
    alt: "Illustrated ceramic and skincare objects arranged in warm window light",
  },
  {
    category: "Weddings",
    title: "The day, just as it felt",
    image: riyaWeddingGarden,
    position: "center",
    alt: "Illustrated couple sharing a quiet wedding moment outdoors",
  },
  {
    category: "Brands",
    title: "A study in texture",
    image: riyaFashionEditorial,
    position: "center 30%",
    alt: "Illustrated fashion editorial in a warm neutral palette",
  },
  {
    category: "Portraits",
    title: "A little room to be",
    image: riyaPortraitWindow,
    position: "center 35%",
    alt: "Illustrated candid portrait beside a sunlit window",
  },
  {
    category: "Weddings",
    title: "Golden hour vows",
    image: riyaWeddingVows,
    position: "center",
    alt: "Illustrated couple celebrating an intimate golden-hour wedding",
  },
];

const riyaFaqs = [
  {
    question: "How far in advance should I book?",
    answer: "For portraits and brand sessions, 3–4 weeks is usually lovely. Wedding dates are best reserved 3–6 months ahead, especially in spring and autumn.",
  },
  {
    question: "Do you travel for shoots?",
    answer: "Yes. I’m based in Gujarat and travel for thoughtful stories near and far. Travel is quoted clearly before anything is confirmed.",
  },
  {
    question: "When will I receive my edited gallery?",
    answer: "Portrait and brand galleries arrive within 2–3 weeks. Wedding galleries take 4–6 weeks, with a small preview shared within 48 hours.",
  },
  {
    question: "What is the booking deposit?",
    answer: "A 30% retainer secures your date. The remaining balance is due before your session, with every detail shared in your booking note.",
  },
];

function KinetixExperience({ dialogRef, onClose }) {
  const [lightMode, setLightMode] = useState(false);
  const [yearly, setYearly] = useState(false);
  const [waitlistSent, setWaitlistSent] = useState(false);

  const submitWaitlist = (event) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setWaitlistSent(true);
  };

  return (
    <section
      className="kinetix-dialog"
      data-theme={lightMode ? "light" : "dark"}
      role="dialog"
      aria-modal="true"
      aria-labelledby="kinetix-brand"
      tabIndex={-1}
      ref={dialogRef}
    >
      <header className="kinetix-nav">
        <a className="kinetix-brand" href="#kinetix-home" id="kinetix-brand">
          <span className="kinetix-app-icon" aria-hidden="true">K</span>
          kinetix
        </a>
        <nav aria-label="Kinetix navigation">
          <a href="#kinetix-features">Features</a>
          <a href="#kinetix-workflow">Workflow</a>
          <a href="#kinetix-pricing">Pricing</a>
        </nav>
        <div className="kinetix-nav-actions">
          <button
            className="kinetix-theme-toggle"
            type="button"
            onClick={() => setLightMode((current) => !current)}
            aria-label={`Switch to ${lightMode ? "dark" : "light"} mode`}
            aria-pressed={lightMode}
          >
            <span aria-hidden="true">{lightMode ? "☾" : "☼"}</span>
            <span>{lightMode ? "Light" : "Dark"}</span>
          </button>
          <a className="kinetix-button kinetix-button-primary" href="#kinetix-pricing">Start free <span>↗</span></a>
          <button className="kinetix-close" type="button" onClick={onClose} aria-label="Close Kinetix concept">×</button>
        </div>
      </header>

      <main className="kinetix-page">
        <section className="kinetix-hero" id="kinetix-home">
          <div className="kinetix-hero-copy">
            <a className="kinetix-release" href="#kinetix-workflow">v2.4 is now live <span>·</span> Faster Sync <b>→</b></a>
            <p className="kinetix-eyebrow"><span /> CALM SOFTWARE FOR FOCUSED WORK</p>
            <h1>Organize work.<br /><em>Protect your focus.</em></h1>
            <p className="kinetix-lede">The minimalist workspace built for designers, developers, and teams who value clarity over clutter.</p>
            <div className="kinetix-hero-actions">
              <a className="kinetix-button kinetix-button-primary" href="#kinetix-pricing">Start for free <span>↗</span></a>
              <a className="kinetix-button kinetix-button-ghost" href="#kinetix-workflow"><span>▷</span> Watch 60s demo</a>
            </div>
            <p className="kinetix-hero-note"><span>✳</span> No credit card. No noisy notifications. Just your next clear step.</p>
          </div>
          <div className="kinetix-hero-visual" aria-label="Preview of the Kinetix project dashboard">
            <div className="kinetix-dashboard">
              <div className="kinetix-dash-top">
                <span className="kinetix-mini-mark">K</span><b>Studio workspace</b><span className="kinetix-online"><i /> All changes saved</span>
              </div>
              <div className="kinetix-dash-body">
                <aside><b>Workspace</b><span className="is-current">◈ &nbsp; My tasks</span><span>◷ &nbsp; Focus</span><span>▤ &nbsp; Roadmap</span><small>YOUR SPACES</small><span>◌ &nbsp; Website refresh</span><span>◌ &nbsp; Q3 launch</span></aside>
                <div className="kinetix-board">
                  <div className="kinetix-board-head"><div><small>MONDAY, JUNE 16</small><b>Your focus, in one place.</b></div><span className="kinetix-avatar">N</span></div>
                  <div className="kinetix-focus-card"><span className="kinetix-focus-icon">◷</span><div><b>Design the new homepage</b><small>Website refresh · Today</small></div><span className="kinetix-priority">IN FOCUS</span></div>
                  <div className="kinetix-progress-row"><span>Today’s progress</span><b>3 of 5 tasks</b></div>
                  <div className="kinetix-progress"><span /></div>
                  <div className="kinetix-dash-task"><i /> Review the type scale <span>10:30</span></div>
                  <div className="kinetix-dash-task"><i /> Share first direction <span>01:00</span></div>
                </div>
              </div>
              <div className="kinetix-command-float"><span>⌘ K</span> &nbsp; Search anything or jump to... <b>↵</b></div>
            </div>
            <span className="kinetix-orb orb-one" /><span className="kinetix-orb orb-two" />
          </div>
        </section>

        <section className="kinetix-proof" aria-label="Teams who trust Kinetix">
          <p>CLARITY FOR TEAMS BUILDING WHAT’S NEXT</p>
          <div><b>northstar</b><b>mono<span>.</span></b><b><i>✳</i> pulse</b><b>frame</b><b>orbit</b></div>
        </section>

        <section className="kinetix-features" id="kinetix-features">
          <div className="kinetix-section-intro">
            <p className="kinetix-eyebrow">LESS TOOLING. MORE MOMENTUM.</p>
            <h2>Everything in its place.<br /><em>Nothing in your way.</em></h2>
            <p>Small, thoughtful tools that help good work move forward.</p>
          </div>
          <div className="kinetix-bento">
            <article className="kinetix-feature-card command-card">
              <div><p className="kinetix-eyebrow">01 / COMMAND PALETTE</p><h3>Move at the speed of thought.</h3><p>Your whole workspace, one shortcut away.</p></div>
              <div className="kinetix-palette">
                <div><span>⌕</span> What would you like to do?<kbd>ESC</kbd></div>
                <small>QUICK ACTIONS</small><span className="kinetix-action-row"><b>＋</b> Create task <kbd>N</kbd></span><span className="kinetix-action-row"><b>◷</b> Start focus timer <kbd>F</kbd></span><span className="kinetix-action-row"><b>◈</b> Switch workspace <kbd>⌘ 1</kbd></span>
              </div>
            </article>
            <article className="kinetix-feature-card focus-card">
              <div><p className="kinetix-eyebrow">02 / FOCUS CYCLES</p><h3>Deep work, uninterrupted.</h3></div>
              <div className="kinetix-timer"><span>25:00</span><small>FOCUS SESSION</small></div>
              <div className="kinetix-dnd"><i /> Do Not Disturb <span>ON</span></div>
            </article>
            <article className="kinetix-feature-card keys-card">
              <div><p className="kinetix-eyebrow">03 / KEYBOARD FIRST</p><h3>Zero mouse required.</h3></div>
              <div className="kinetix-keycaps"><kbd>⌘</kbd><kbd>K</kbd><kbd>N</kbd><kbd>Space</kbd></div>
              <p>Keep your hands where ideas happen.</p>
            </article>
            <article className="kinetix-feature-card sync-card">
              <div><p className="kinetix-eyebrow">04 / INSTANT SYNC</p><h3>Offline-ready speed.</h3></div>
              <div className="kinetix-sync-visual"><span>12<small>ms</small></span><svg viewBox="0 0 220 50" role="img" aria-label="A smooth low-latency sync waveform"><path d="M0 26h25l9-15 12 30 14-21 10 6h20l11-12 12 23 14-17 11 6h18l12-14 12 24 11-10h19" /></svg></div>
              <p><i /> Synced across every device</p>
            </article>
            <article className="kinetix-feature-card roadmap-card">
              <div><p className="kinetix-eyebrow">05 / SMART ROADMAP</p><h3>Visual timelines without the mess.</h3><p>See what’s moving, what’s next, and what’s already shipped.</p></div>
              <div className="kinetix-roadmap">
                <div><b>BACKLOG</b><span><i style={{ width: "43%" }} /></span><small>Homepage audit</small><span><i style={{ width: "64%" }} /></span><small>Customer interviews</small></div>
                <div><b>IN PROGRESS</b><span><i style={{ width: "76%" }} /></span><small>Visual direction</small><span><i style={{ width: "36%" }} /></span><small>Mobile prototype</small></div>
                <div><b>SHIPPED</b><span><i style={{ width: "100%" }} /></span><small>Design system</small><span><i style={{ width: "100%" }} /></span><small>Core navigation</small></div>
              </div>
            </article>
          </div>
        </section>

        <section className="kinetix-workflow" id="kinetix-workflow">
          <div className="kinetix-workflow-copy">
            <p className="kinetix-eyebrow">A LITTLE LESS BUSYWORK</p>
            <h2>Make room for<br /><em>the work that matters.</em></h2>
            <p>Capture the thought, give it your attention, and move it forward. Kinetix keeps your process simple so your ideas can get somewhere.</p>
            <a href="#kinetix-pricing" className="kinetix-text-link">Find your flow <span>↗</span></a>
          </div>
          <div className="kinetix-steps">
            <div><span>01</span><i>⌕</i><section><b>Capture</b><small>Get it out of your head and into your workspace.</small></section></div>
            <div><span>02</span><i>◷</i><section><b>Focus</b><small>Protect a little time for your next important thing.</small></section></div>
            <div><span>03</span><i>↗</i><section><b>Move forward</b><small>See progress clearly. Celebrate what’s done.</small></section></div>
          </div>
        </section>

        <section className="kinetix-pricing" id="kinetix-pricing">
          <div className="kinetix-section-intro">
            <p className="kinetix-eyebrow">SIMPLE PLANS, ROOM TO GROW</p>
            <h2>A calmer way to <em>get things done.</em></h2>
            <p>Start small. Find your rhythm. Bring your team along.</p>
          </div>
          <div className="kinetix-billing" role="group" aria-label="Choose billing period">
            <button type="button" className={!yearly ? "active" : ""} onClick={() => setYearly(false)} aria-pressed={!yearly}>Monthly</button>
            <button type="button" className={yearly ? "active" : ""} onClick={() => setYearly(true)} aria-pressed={yearly}>Yearly <span>Save 20%</span></button>
          </div>
          <div className="kinetix-plans">
            {kinetixPlans.map((plan) => (
              <article className={`kinetix-plan${plan.popular ? " is-popular" : ""}`} key={plan.name}>
                {plan.popular && <span className="kinetix-popular">MOST POPULAR</span>}
                <p>{plan.name}</p>
                <div className="kinetix-price"><strong>{yearly ? plan.yearly : plan.monthly}</strong><span>{plan.suffix}</span></div>
                <small className="kinetix-audience">{plan.audience}</small>
                <a className={plan.popular ? "kinetix-button kinetix-button-primary" : "kinetix-button kinetix-button-ghost"} href="#kinetix-waitlist">Choose {plan.name} <span>↗</span></a>
                <ul>{plan.features.map((feature) => <li key={feature}><span>✓</span>{feature}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <footer className="kinetix-footer" id="kinetix-waitlist">
          <div className="kinetix-footer-top">
            <div className="kinetix-footer-brand"><a className="kinetix-brand" href="#kinetix-home"><span className="kinetix-app-icon">K</span>kinetix</a><p>Calm software for focused work.</p></div>
            <div><b>PRODUCT</b><a href="#kinetix-features">Features</a><a href="#kinetix-workflow">Workflow</a><a href="#kinetix-pricing">Pricing</a></div>
            <div><b>COMPANY</b><a href="#kinetix-home">About Kinetix</a><a href="#kinetix-workflow">Our approach</a><a href="#kinetix-home">Changelog</a></div>
            <div className="kinetix-waitlist"><b>NOTES FOR YOUR NEXT FOCUS SESSION</b>{waitlistSent ? <p role="status">You’re on the list. Stay in your flow.</p> : <form onSubmit={submitWaitlist}><label className="visually-hidden" htmlFor="kinetix-email">Email address</label><input id="kinetix-email" type="email" placeholder="you@somewhere.com" required /><button type="submit" aria-label="Join the Kinetix waitlist">↗</button></form>}<small>One thoughtful update now and then.</small></div>
          </div>
          <div className="kinetix-footer-bottom"><span>© KINETIX · A SELF-INITIATED CONCEPT PROJECT</span><span>Brand &amp; UI engineered by <b>Nency.builds</b></span><button type="button" onClick={onClose}>Back to portfolio ↗</button></div>
        </footer>
      </main>
    </section>
  );
}

function StudioRiyaExperience({ dialogRef, onClose }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);
  const [selectedPackage, setSelectedPackage] = useState("");
  const [step, setStep] = useState(1);
  const [inquirySent, setInquirySent] = useState(false);
  const [formError, setFormError] = useState("");
  const formRef = useRef(null);
  const lightboxRef = useRef(null);
  const today = new Date();
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const visibleWorks = activeCategory === "All"
    ? riyaWorks
    : riyaWorks.filter((work) => work.category === activeCategory);
  const categories = ["All", "Portraits", "Brands", "Weddings"];

  useEffect(() => {
    if (lightboxIndex !== null) lightboxRef.current?.focus();
  }, [lightboxIndex]);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const handleLightboxKeys = (event) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        setLightboxIndex(null);
      } else if (event.key === "ArrowRight") {
        setLightboxIndex((current) => (current + 1) % visibleWorks.length);
      } else if (event.key === "ArrowLeft") {
        setLightboxIndex((current) => (current - 1 + visibleWorks.length) % visibleWorks.length);
      }
    };
    window.addEventListener("keydown", handleLightboxKeys);
    return () => window.removeEventListener("keydown", handleLightboxKeys);
  }, [lightboxIndex, visibleWorks.length]);

  const selectPackage = (packageName) => {
    setSelectedPackage(packageName);
    setStep(1);
    setFormError("");
    document.getElementById("riya-booking")?.scrollIntoView({ behavior: "smooth" });
  };

  const advanceStep = () => {
    if (step === 1 && !selectedPackage) {
      setFormError("Choose a package to continue.");
      return;
    }
    const fields = formRef.current?.querySelectorAll(`[data-booking-step="${step}"] input, [data-booking-step="${step}"] select, [data-booking-step="${step}"] textarea`) || [];
    const invalidField = [...fields].find((field) => !field.checkValidity());
    if (invalidField) {
      invalidField.reportValidity();
      return;
    }
    setFormError("");
    setStep((current) => Math.min(current + 1, 3));
  };

  const submitInquiry = (event) => {
    event.preventDefault();
    const fields = formRef.current?.querySelectorAll('[data-booking-step="3"] input, [data-booking-step="3"] textarea') || [];
    const invalidField = [...fields].find((field) => !field.checkValidity());
    if (invalidField) {
      invalidField.reportValidity();
      return;
    }
    setInquirySent(true);
    setFormError("");
  };

  return (
    <section
      className="riya-dialog"
      role="dialog"
      aria-modal="true"
      aria-labelledby="riya-wordmark"
      tabIndex={-1}
      ref={dialogRef}
    >
      <header className="riya-nav">
        <a className="riya-wordmark" href="#riya-home" id="riya-wordmark">STUDIO RIYA<span>VISUALS &amp; EDITORIAL</span></a>
        <nav aria-label="Studio Riya navigation"><a href="#riya-gallery">Work</a><a href="#riya-services">Services</a><a href="#riya-booking">Inquire</a></nav>
        <button className="riya-close" type="button" onClick={onClose} aria-label="Close Studio Riya concept">×</button>
      </header>

      <main className="riya-page" id="riya-home">
        <section className="riya-profile">
          <div className="riya-profile-image"><img src={riyaPortrait} alt="Illustrated Studio Riya photographer portrait" /></div>
          <p className="riya-eyebrow">PHOTOGRAPHER · GUJARAT, INDIA</p>
          <h1>Studio Riya</h1>
          <p className="riya-tagline">Honest light. Timeless stories.</p>
          <p className="riya-bio">Portraits, intimate celebrations, and thoughtful brand stories—made with a little room to breathe.</p>
          <span className="riya-status"><i /> Now Booking — Q1 2027</span>
          <div className="riya-quick-links">
            <a className="riya-quick-primary" href="#riya-booking">Book a shoot <span>↗</span></a>
            <a href="#riya-gallery">View gallery <span>↓</span></a>
            <a href="#riya-booking">WhatsApp / Email <span>↗</span></a>
          </div>
          <div className="riya-monogram" aria-label="Studio Riya SR monogram"><span>SR</span></div>
        </section>

        <section className="riya-gallery-section" id="riya-gallery">
          <div className="riya-section-heading">
            <div><p className="riya-eyebrow">A FEW THINGS I’VE SEEN</p><h2>Selected works<span> (06)</span></h2></div>
            <p>Small moments, held with care.</p>
          </div>
          <div className="riya-gallery-tabs" role="group" aria-label="Filter photographs by category">
            {categories.map((category) => <button type="button" key={category} className={activeCategory === category ? "active" : ""} aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>{category}</button>)}
          </div>
          <div className="riya-gallery-grid">
            {visibleWorks.map((work, index) => (
              <button
                type="button"
                className={`riya-gallery-item riya-work-${riyaWorks.indexOf(work) + 1}`}
                key={work.title}
                onClick={() => setLightboxIndex(index)}
                aria-label={`View ${work.category.toLowerCase()} photograph: ${work.title}`}
              >
                <img src={work.image} alt={work.alt} loading="lazy" style={{ objectPosition: work.position }} />
                <span className="riya-gallery-caption"><small>{work.category}</small><b>{work.title}</b><i>↗</i></span>
              </button>
            ))}
          </div>
        </section>

        <section className="riya-services" id="riya-services">
          <div className="riya-section-heading">
            <div><p className="riya-eyebrow">A LITTLE ABOUT THE EXPERIENCE</p><h2>Made for your kind of story.</h2></div>
            <p>Gentle guidance, thoughtful details, and photographs that still feel like you.</p>
          </div>
          <div className="riya-package-grid">
            {riyaPackages.map((packageItem, index) => (
              <article className={`riya-package${selectedPackage === packageItem.name ? " selected" : ""}`} key={packageItem.name}>
                <span className="riya-package-number">0{index + 1}</span>
                <p className="riya-eyebrow">{packageItem.audience}</p>
                <h3>{packageItem.name}</h3>
                <div className="riya-price">From <b>{packageItem.price}</b></div>
                <p className="riya-package-details">{packageItem.details}</p>
                <button type="button" onClick={() => selectPackage(packageItem.name)}>Select package <span>↗</span></button>
              </article>
            ))}
          </div>
        </section>

        <section className="riya-approach">
          <div><p className="riya-eyebrow">A GOOD THING TAKES A LITTLE TRUST</p><h2>Easy from the<br /><em>first hello.</em></h2></div>
          <p>We’ll talk about what matters to you, find a place that feels right, and make photographs at your own pace. No stiff poses, no hurry—just honest moments, gently noticed.</p>
          <span className="riya-approach-mark">SR</span>
        </section>

        <section className="riya-faq">
          <div className="riya-section-heading"><div><p className="riya-eyebrow">A FEW THINGS YOU MAY WONDER</p><h2>Good to know.</h2></div></div>
          <div className="riya-faq-list">
            {riyaFaqs.map((faq, index) => (
              <article className={`riya-faq-item${openFaq === index ? " is-open" : ""}`} key={faq.question}>
                <button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)}><span>{faq.question}</span><b>{openFaq === index ? "−" : "+"}</b></button>
                {openFaq === index && <p>{faq.answer}</p>}
              </article>
            ))}
          </div>
        </section>

        <section className="riya-booking" id="riya-booking">
          <div className="riya-booking-intro">
            <p className="riya-eyebrow">TELL ME A LITTLE ABOUT IT</p>
            <h2>Let’s make<br /><em>something lasting.</em></h2>
            <p>Share what you’re dreaming up. I’ll be back in your inbox within 24 hours.</p>
            <span className="riya-booking-stamp">A NOTE<br />TO RIYA <b>SR</b></span>
          </div>
          <div className="riya-form-wrap">
            {inquirySent ? (
              <div className="riya-confirmation" role="status">
                <span>SR</span><p className="riya-eyebrow">THANK YOU FOR REACHING OUT</p><h3>Inquiry received.</h3><p>Riya will reply within 24 hours. Until then, take a little look at the gallery again.</p><button type="button" onClick={() => { setInquirySent(false); setStep(1); setSelectedPackage(""); }}>Send another inquiry</button>
              </div>
            ) : (
              <form className="riya-form" ref={formRef} onSubmit={submitInquiry}>
                <div className="riya-form-heading"><span>STEP 0{step} / 03</span><div className="riya-step-track"><i style={{ width: `${step * 33.333}%` }} /></div></div>
                {step === 1 && <div className="riya-form-step" data-booking-step="1"><h3>What are we making together?</h3><p>Choose the package that feels closest. We can refine the details later.</p><div className="riya-service-options">{riyaPackages.map((packageItem) => <button type="button" key={packageItem.name} className={selectedPackage === packageItem.name ? "selected" : ""} onClick={() => { setSelectedPackage(packageItem.name); setFormError(""); }}><span className="riya-radio">{selectedPackage === packageItem.name ? "•" : ""}</span><span><b>{packageItem.name}</b><small>From {packageItem.price}</small></span><i>↗</i></button>)}</div></div>}
                {step === 2 && <div className="riya-form-step" data-booking-step="2"><h3>Let’s find a good time and place.</h3><p>Tell me what you have in mind. The date can be flexible.</p><label>Preferred date<input type="date" name="date" min={minDate} required /></label><label>Location<input type="text" name="location" placeholder="City, venue, or somewhere in mind" required minLength={2} /></label><label>Estimated budget<select name="budget" defaultValue="" required><option value="" disabled>Select a range</option><option>$300–$500</option><option>$500–$1,000</option><option>$1,000–$2,000</option><option>$2,000+</option></select></label></div>}
                {step === 3 && <div className="riya-form-step" data-booking-step="3"><h3>A name to go with the story.</h3><p>Your details stay between us. I’ll reply within 24 hours.</p><label>Your name<input name="name" autoComplete="name" placeholder="Full name" required minLength={2} /></label><label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label><label>A little more about your idea<textarea name="notes" placeholder="What are you celebrating, making, or hoping to remember?" rows="3" required minLength={8} /></label></div>}
                {formError && <p className="riya-form-error" role="alert">{formError}</p>}
                <div className="riya-form-actions">{step > 1 && <button className="riya-back" type="button" onClick={() => { setStep((current) => current - 1); setFormError(""); }}>← Back</button>}{step < 3 ? <button className="riya-next" type="button" onClick={advanceStep}>Continue <span>→</span></button> : <button className="riya-next" type="submit">Send inquiry <span>↗</span></button>}</div>
                <small className="riya-form-note">No commitment, just a conversation.</small>
              </form>
            )}
          </div>
        </section>

        <footer className="riya-footer">
          <a className="riya-footer-brand" href="#riya-home"><span className="riya-footer-monogram">SR</span><span>STUDIO RIYA<small>VISUALS &amp; EDITORIAL</small></span></a>
          <p>Honest light.<br />Timeless stories.</p>
          <div className="riya-social-links"><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://pinterest.com" target="_blank" rel="noreferrer">Pinterest ↗</a><a href="https://behance.net" target="_blank" rel="noreferrer">Behance ↗</a></div>
          <span className="riya-credit"><small>Illustrative imagery · self-initiated concept</small>Designed &amp; built by <b>Nency.builds</b></span>
          <button type="button" onClick={onClose}>Back to portfolio ↑</button>
        </footer>
      </main>

      {lightboxIndex !== null && visibleWorks[lightboxIndex] && (
        <div className="riya-lightbox" role="dialog" aria-modal="true" aria-label="Portfolio photograph viewer" tabIndex={-1} ref={lightboxRef} onMouseDown={(event) => { if (event.target === event.currentTarget) setLightboxIndex(null); }}>
          <button className="riya-lightbox-close" type="button" aria-label="Close photograph viewer" onClick={() => setLightboxIndex(null)}>×</button>
          <button className="riya-lightbox-prev" type="button" aria-label="Previous photograph" onClick={() => setLightboxIndex((current) => (current - 1 + visibleWorks.length) % visibleWorks.length)}>←</button>
          <figure><img src={visibleWorks[lightboxIndex].image} alt={visibleWorks[lightboxIndex].alt} /><figcaption><span>{visibleWorks[lightboxIndex].category}</span>{visibleWorks[lightboxIndex].title}<small>{String(lightboxIndex + 1).padStart(2, "0")} / {String(visibleWorks.length).padStart(2, "0")}</small></figcaption></figure>
          <button className="riya-lightbox-next" type="button" aria-label="Next photograph" onClick={() => setLightboxIndex((current) => (current + 1) % visibleWorks.length)}>→</button>
        </div>
      )}
    </section>
  );
}

function ThreeScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const geometry = new THREE.IcosahedronGeometry(1.55, 2);
    const material = new THREE.MeshPhysicalMaterial({
      color: 0x8d7cff,
      wireframe: true,
      transparent: true,
      opacity: 0.72,
      roughness: 0.2,
    });
    const mesh = new THREE.Mesh(geometry, material);
    group.add(mesh);

    const particlesGeometry = new THREE.BufferGeometry();
    const particleCount = 180;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      const radius = 2 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i + 2] = radius * Math.cos(phi);
    }
    particlesGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3),
    );
    const particles = new THREE.Points(
      particlesGeometry,
      new THREE.PointsMaterial({
        color: 0xb9adff,
        size: 0.018,
        transparent: true,
        opacity: 0.75,
      }),
    );
    scene.add(particles);

    const resize = () => {
      const { width, height } = mount.getBoundingRect
        ? mount.getBoundingRect()
        : mount.getBoundingClientRect();
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();

    let targetX = 0;
    let targetY = 0;
    const pointerMove = (event) => {
      const rect = mount.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.6;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.6;
    };
    mount.addEventListener("pointermove", pointerMove);
    window.addEventListener("resize", resize);

    let frame;
    const clock = new THREE.Clock();
    const animate = () => {
      const elapsed = clock.getElapsedTime();
      mesh.rotation.x = elapsed * 0.12 + targetY;
      mesh.rotation.y = elapsed * 0.16 + targetX;
      particles.rotation.y = elapsed * 0.018;
      particles.rotation.x = elapsed * 0.008;
      group.scale.setScalar(1 + Math.sin(elapsed * 0.8) * 0.025);
      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      mount.removeEventListener("pointermove", pointerMove);
      window.removeEventListener("resize", resize);
      geometry.dispose();
      material.dispose();
      particlesGeometry.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div className="scene" ref={mountRef} aria-hidden="true" />;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [selectedProject, setSelectedProject] = useState(null);
  const [capabilityRotation, setCapabilityRotation] = useState(0);
  const conceptDialogRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    const sections = [...document.querySelectorAll("section[id]")];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { threshold: [0.25, 0.55] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!selectedProject) return undefined;

    previousFocusRef.current = document.activeElement;
    conceptDialogRef.current?.focus();
    const closeOnEscape = (event) => {
      if (event.key === "Escape" && !document.querySelector(".riya-lightbox")) {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      previousFocusRef.current?.focus();
    };
  }, [selectedProject]);

  const navItems = [
    ["work", "Work"],
    ["services", "Services"],
    ["about", "About"],
  ];

  return (
    <>
      <header className="nav-shell">
        <nav className="nav" aria-label="Primary navigation">
          <a className="brand" href="#home" aria-label="Go to top">
            NS<span>.</span>
          </a>
          <button
            className="menu-button"
            type="button"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            {navItems.map(([id, label]) => (
              <a
                key={id}
                className={activeSection === id ? "active" : ""}
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
            <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>
              Let&apos;s talk
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <ThreeScene />
          <div className="hero-copy">
            <p className="eyebrow"><span /> Graphic designer & web developer</p>
            <h1>
              Ideas made<br />
              <em>visible.</em>
            </h1>
            <p className="hero-intro">
              Thoughtful visuals and engaging websites for people building
              something meaningful.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#work">Explore selected work <span>↘</span></a>
            </div>
          </div>
          <div className="hero-stamp" aria-hidden="true">
            <span>DESIGN</span><b>×</b><span>DEVELOP</span>
          </div>
          <div className="hero-index" aria-label="Portfolio introduction">
            <span>Based in</span>
            <strong>Gujarat, IN</strong>
          </div>
        </section>

        <section className="capabilities" aria-label="Capabilities">
          <div className="capability-carousel">
            <div
              className="orbit-stage"
              role="group"
              aria-label="Move the pointer across the orbit to rotate the capabilities"
              onPointerMove={(event) => {
                const bounds = event.currentTarget.getBoundingClientRect();
                const position = (event.clientX - bounds.left) / bounds.width - 0.5;
                setCapabilityRotation(position * 240);
              }}
            >
              {capabilities.map((label, index) => {
                const angle = ((index * 120 + capabilityRotation) * Math.PI) / 180;
                const depth = Math.cos(angle);
                const foreground = (depth + 1) / 2;
                const scale = 0.35 + foreground * 0.65;
                return (
                  <span
                    className="orbit-label"
                    key={label}
                    style={{
                      left: `${50 + Math.sin(angle) * 38}%`,
                      top: "50%",
                      transform: `translate(-50%, -50%) translateZ(${depth * 230}px) scale(${scale})`,
                      opacity: 0.22 + foreground * 0.78,
                      zIndex: Math.round(foreground * 10),
                    }}
                  >
                    {label}
                  </span>
                );
              })}
            </div>
          </div>
        </section>

        <section className="work section" id="work">
          <div className="section-heading">
            <p className="section-label">01 / Selected work</p>
            <span>A few things I’ve made</span>
          </div>
          <div className="project-grid">
            {projects.map((project) => {
              const isConcept = Boolean(project.concept);
              const visualContent = (
                <>
                  <span className="project-number">{project.number}</span>
                  {isConcept ? (
                    <div className="concept-art" aria-hidden="true">
                      <span className="concept-kicker">{project.category}</span>
                      <strong>{project.title}</strong>
                      {project.visual === "bakery" && <i>freshly considered</i>}
                      {project.visual === "saas" && <i>clarity at every step</i>}
                      {project.visual === "booking" && <i>work beautifully</i>}
                    </div>
                  ) : (
                    <>
                      <div className="project-orbit" />
                      <div className="project-sphere" />
                      <span className="visual-caption">{project.visual === "flower" ? "A little moment of wonder" : "Personal design playground"}</span>
                    </>
                  )}
                </>
              );

              return (
                <article className="project-card" key={project.title}>
                  {isConcept ? (
                    <button
                      className={`project-visual visual-${project.visual}`}
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-haspopup="dialog"
                      aria-label={project.linkLabel}
                    >
                      {visualContent}
                    </button>
                  ) : (
                    <a
                      className={`project-visual visual-${project.visual}`}
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={project.linkLabel}
                    >
                      {visualContent}
                    </a>
                  )}
                  <div className="project-meta">
                    <p>{project.type}</p>
                    <h3>{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <div className="project-footer">
                      <div className="tags">
                        {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                      </div>
                      {isConcept ? (
                        <button className="project-action" type="button" onClick={() => setSelectedProject(project)} aria-haspopup="dialog">
                          {project.linkLabel} <span>↗</span>
                        </button>
                      ) : (
                        <a className="project-action" href={project.link} target="_blank" rel="noreferrer" aria-label={project.linkLabel}>
                          {project.linkLabel} <span>↗</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="services section" id="services">
          <div className="section-heading">
            <p className="section-label">02 / Ways I can help</p>
            <span>From first sketch to final launch</span>
          </div>
          <div className="services-layout">
            <h2>Good design,<br /><em>made useful.</em></h2>
            <div className="service-list">
              {services.map((service) => (
                <article className="service-row" key={service.number}>
                  <span>{service.number}</span>
                  <div>
                    <h3>{service.name}</h3>
                    <p>{service.detail}</p>
                  </div>
                  <b aria-hidden="true">↗</b>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about section" id="about">
          <p className="section-label">03 / A little about me</p>
          <div className="about-grid">
            <h2>Design-minded.<br /><em>Code-curious.</em></h2>
            <div className="about-copy">
              <p>
                I’m Nency, a graphic designer and web developer in Gujarat.
                I bring visual ideas and code together to make identities and
                digital experiences feel clear, thoughtful, and a little
                unexpected.
              </p>
              <div className="trust-note">
                <span>✦</span>
                <p>Independent creative · Ahmedabad, India<br />Currently open to thoughtful collaborations</p>
              </div>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <p className="section-label">04 / Get in touch</p>
          <h2>Let’s make<br />something <em>good.</em></h2>
          <p className="contact-intro">Have a brand, website, or creative idea in mind? Tell me a little about it.</p>
          <a href={mailtoUrl("Let’s work together")} className="contact-button">
            Email me <span>↗</span>
          </a>
          <p className="email-fallback">
            <a href={`mailto:${emailAddress}`}>{emailAddress}</a>
            <span> · </span>
            <a href={gmailComposeUrl("Let’s work together")} target="_blank" rel="noreferrer">Open Gmail</a>
          </p>
        </section>
      </main>

      <footer>
        <a className="brand" href="#home">NS<span>.</span></a>
        <p>Independent creative · Gujarat, India</p>
        <a href="#home">Back to top ↑</a>
      </footer>

      {selectedProject && (
        <div
          className="concept-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedProject(null);
          }}
        >
          {selectedProject.visual === "bakery" ? (
            <BakeryExperience
              dialogRef={conceptDialogRef}
              onClose={() => setSelectedProject(null)}
            />
          ) : selectedProject.visual === "saas" ? (
            <KinetixExperience
              dialogRef={conceptDialogRef}
              onClose={() => setSelectedProject(null)}
            />
          ) : selectedProject.visual === "booking" ? (
            <StudioRiyaExperience
              dialogRef={conceptDialogRef}
              onClose={() => setSelectedProject(null)}
            />
          ) : (
          <section
            className="concept-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="concept-title"
            tabIndex={-1}
            ref={conceptDialogRef}
          >
            <button className="concept-close" type="button" onClick={() => setSelectedProject(null)} aria-label={`Close ${selectedProject.title} case study`}>
              ×
            </button>
            <div className={`concept-preview visual-${selectedProject.visual}`}>
              <div className="concept-art" aria-hidden="true">
                <span className="concept-kicker">{selectedProject.category}</span>
                <strong>{selectedProject.title}</strong>
                {selectedProject.visual === "bakery" && <i>freshly considered</i>}
                {selectedProject.visual === "saas" && <i>clarity at every step</i>}
                {selectedProject.visual === "booking" && <i>work beautifully</i>}
              </div>
            </div>
            <p className="section-label">Self-initiated concept project</p>
            <h2 id="concept-title">{selectedProject.title}</h2>
            <p className="concept-description">
              {selectedProject.description}
            </p>
            <ul className="concept-deliverables">
              {selectedProject.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="concept-disclaimer">Exploratory portfolio concept · Not commissioned client work</p>
            <a className="contact-button" href={mailtoUrl(`Let’s discuss ${selectedProject.title}`)}>
              Discuss a similar project <span>↗</span>
            </a>
            <p className="email-fallback">Or <a href={gmailComposeUrl(`Let’s discuss ${selectedProject.title}`)} target="_blank" rel="noreferrer">open Gmail</a></p>
          </section>
          )}
        </div>
      )}
    </>
  );
}

export default App;
