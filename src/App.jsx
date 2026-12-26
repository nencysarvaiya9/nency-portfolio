import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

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
      "A polished productivity platform concept with clear visual systems, pricing controls, and a responsive bento-grid layout.",
    tags: ["UI/UX", "SaaS", "Interaction"],
    linkLabel: "View case study",
    visual: "saas",
    concept: true,
    category: "Minimal productivity platform",
    deliverables: [
      "Geometric app icon and flexible logo system",
      "UI component kit with buttons, cards, badges, and color tokens",
      "Dashboard mockups and abstract bento-grid feature visuals",
      "Modern, responsive product landing page",
      "Monthly/yearly pricing toggle with dynamic prices",
      "Light and dark mode switcher using CSS variables",
    ],
  },
  {
    number: "05",
    title: "Frame Creative",
    type: "Personal brand + booking site · Concept project",
    description:
      "A personality-driven studio site with gallery browsing, service comparisons, FAQ interactions, and guided inquiries.",
    tags: ["Branding", "Portfolio", "Booking"],
    linkLabel: "View case study",
    visual: "booking",
    concept: true,
    category: "Creative studio personal brand",
    deliverables: [
      "Bold identity with personality-led social media templates",
      "Font hierarchy, button styles, and hover-state style guide",
      "Before-and-after visuals and service tier cards",
      "Mobile-first gallery with expandable lightbox images",
      "Interactive FAQ accordion",
      "Three-step inquiry form for service, date/budget, and contact",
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
      if (event.key === "Escape") setSelectedProject(null);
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
