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
    title: "Serein",
    type: "Brand identity · Self-initiated concept",
    description:
      "A concept identity for a slow-living brand, exploring a calm wordmark, tactile colors, and social-ready layouts.",
    tags: ["Identity", "Typography", "Social"],
    linkLabel: "View concept",
    visual: "identity",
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
            <button
              className="orbit-control"
              type="button"
              aria-label="Rotate capabilities backward"
              onClick={() => setCapabilityRotation((rotation) => rotation - 120)}
            >
              ←
            </button>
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
              <div className="orbit-track" aria-hidden="true" />
              {capabilities.map((label, index) => {
                const angle = ((index * 120 + capabilityRotation) * Math.PI) / 180;
                return (
                  <span
                    className="orbit-label"
                    key={label}
                    style={{
                      left: `${50 + Math.cos(angle) * 30}%`,
                      top: `${50 + Math.sin(angle) * 30}%`,
                    }}
                  >
                    {label}
                  </span>
                );
              })}
            </div>
            <button
              className="orbit-control"
              type="button"
              aria-label="Rotate capabilities forward"
              onClick={() => setCapabilityRotation((rotation) => rotation + 120)}
            >
              →
            </button>
            <p className="orbit-hint">Move your cursor or use the arrows</p>
          </div>
        </section>

        <section className="work section" id="work">
          <div className="section-heading">
            <p className="section-label">01 / Selected work</p>
            <span>A few things I’ve made</span>
          </div>
          <div className="project-grid">
            {projects.map((project) => {
              const isConcept = project.visual === "identity";
              const visualContent = (
                <>
                  <span className="project-number">{project.number}</span>
                  {isConcept ? (
                    <div className="identity-art" aria-hidden="true">
                      <span className="identity-kicker">BOTANICAL GOODS · EST. 2025</span>
                      <strong>serein</strong>
                      <i>slow down, softly.</i>
                      <span className="identity-seal">S<br />—<br />01</span>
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
          <section
            className="concept-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="concept-title"
            tabIndex={-1}
            ref={conceptDialogRef}
          >
            <button className="concept-close" type="button" onClick={() => setSelectedProject(null)} aria-label="Close Serein concept">
              ×
            </button>
            <div className="concept-preview">
              <div className="identity-art" aria-hidden="true">
                <span className="identity-kicker">BOTANICAL GOODS · EST. 2025</span>
                <strong>serein</strong>
                <i>slow down, softly.</i>
                <span className="identity-seal">S<br />—<br />01</span>
              </div>
            </div>
            <p className="section-label">Self-initiated brand concept</p>
            <h2 id="concept-title">Serein</h2>
            <p className="concept-description">
              A gentle visual direction for an imagined botanical and slow-living brand. The concept pairs an editorial wordmark with a muted, earthy palette and a calm social identity.
            </p>
            <p className="concept-disclaimer">Exploratory portfolio concept · Not commissioned client work</p>
            <a className="contact-button" href={mailtoUrl("Let’s talk about the Serein concept")}>
              Discuss a brand project <span>↗</span>
            </a>
            <p className="email-fallback">Or <a href={gmailComposeUrl("Let’s talk about the Serein concept")} target="_blank" rel="noreferrer">open Gmail</a></p>
          </section>
        </div>
      )}
    </>
  );
}

export default App;
