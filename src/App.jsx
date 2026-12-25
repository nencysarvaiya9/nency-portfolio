import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const projects = [
  {
    number: "01",
    title: "Love Flower",
    type: "Interactive 3D experience",
    description:
      "A playful, immersive web experience built around motion, atmosphere, and real-time 3D graphics.",
    tags: ["React", "Three.js", "Vite"],
    link: "https://nencysarvaiya9.github.io/love-flower/",
  },
  {
    number: "02",
    title: "Developer Portfolio",
    type: "Personal website",
    description:
      "A responsive portfolio focused on clear storytelling, strong visual hierarchy, and a memorable interface.",
    tags: ["HTML", "CSS", "JavaScript"],
    link: "https://nencysarvaiya9.github.io/nency-portfolio/",
  },
];

const skills = [
  ["HTML", "Semantic structure"],
  ["CSS", "Responsive design"],
  ["JavaScript", "Interactive interfaces"],
  ["React", "Component systems"],
  ["Three.js", "3D experiences"],
  ["Git", "Version control"],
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
  const [copied, setCopied] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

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

  const copyEmail = async () => {
    await navigator.clipboard.writeText("2210nency@gmail.com");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const navItems = [
    ["home", "Home"],
    ["about", "About"],
    ["work", "Work"],
    ["skills", "Skills"],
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
            <p className="eyebrow"><span /> Frontend developer & student</p>
            <h1>
              Designing<br />
              <em>digital</em> experiences.
            </h1>
            <p className="hero-intro">
              I’m Nency — a B.E. student in Gujarat crafting thoughtful,
              accessible interfaces for the web.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#work">Explore work <span>↘</span></a>
              <button className="button ghost" type="button" onClick={copyEmail}>
                {copied ? "Email copied!" : "Copy email"}
              </button>
            </div>
          </div>
          <div className="hero-index" aria-label="Portfolio introduction">
            <span>Portfolio</span>
            <strong>2026</strong>
          </div>
        </section>

        <section className="marquee" aria-label="Capabilities">
          <div>
            <span>Frontend development</span><b>✦</b>
            <span>Responsive interfaces</span><b>✦</b>
            <span>Creative coding</span><b>✦</b>
            <span>Frontend development</span><b>✦</b>
            <span>Responsive interfaces</span>
          </div>
        </section>

        <section className="about section" id="about">
          <p className="section-label">01 / About</p>
          <div className="about-grid">
            <h2>I turn ideas into <em>clear</em> and engaging interfaces.</h2>
            <div className="about-copy">
              <p>
                I’m a frontend-focused developer who enjoys the space where
                code, design, and interaction meet. I care about clean
                structure, usable experiences, and the small details that make
                a website feel alive.
              </p>
              <a className="text-link" href="https://github.com/nencysarvaiya9" target="_blank" rel="noreferrer">
                View GitHub <span>↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="work section" id="work">
          <div className="section-heading">
            <p className="section-label">02 / Selected work</p>
            <span>2025—2026</span>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <div className="project-visual">
                  <span className="project-number">{project.number}</span>
                  <div className="project-orbit" />
                  <div className="project-sphere" />
                </div>
                <div className="project-meta">
                  <p>{project.type}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-footer">
                    <div className="tags">
                      {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                    <a href={project.link} target="_blank" rel="noreferrer" aria-label={`View ${project.title}`}>
                      ↗
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="skills section" id="skills">
          <p className="section-label">03 / Skills</p>
          <div className="skills-layout">
            <h2>Tools I use to bring ideas to life.</h2>
            <div className="skill-list">
              {skills.map(([name, detail], index) => (
                <div className="skill-row" key={name}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{name}</strong>
                  <p>{detail}</p>
                  <b>+</b>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <p className="section-label">04 / Contact</p>
          <h2>Have a project<br />in mind?</h2>
          <a href="mailto:2210nency@gmail.com" className="contact-link">
            2210nency@gmail.com <span>↗</span>
          </a>
        </section>
      </main>

      <footer>
        <a className="brand" href="#home">NS<span>.</span></a>
        <p>Gujarat, India · 2026</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}

export default App;
