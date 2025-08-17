import React, { useEffect, useMemo, useRef, useState } from "react";
import ProjectCard from "./ProjectCard";
import "./ProjectCard";
import portfolioImg from "../../assets/images/about.png";
import weatherImg from "../../assets/images/project.png";

const PROJECTS = [
  {
    title: "CodeCap Portfolio",
    description: "เว็บไซต์พอร์ตโฟลิโอพร้อม Dark Mode และ Scroll Animation",
    tech: ["React", "Vite", "CSS Modules"],
    image: portfolioImg,
    github: "https://github.com/O0MlM/portfolio-website",
    demo: "https://o0mlm.github.io/portfolio-website/index.html",
  },
  {
    title: "Weather Dashboard",
    description: "แสดงสภาพอากาศและพยากรณ์ 5 วัน พร้อมค้นหาเมืองและบันทึกล่าสุด",
    tech: ["React", "OpenWeather API"],
    image: weatherImg,
    github: "https://github.com/O0MlM/my-weather-app",
    demo: "https://o0mlm.github.io/my-weather-app/index.html",
  },
];

export default function Projects() {
  const [query, setQuery] = useState("");
  const [stack, setStack] = useState("all");
  const containerRef = useRef(null);

  // ✅ filter แบบเร็ว
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const matchText =
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tech.join(" ").toLowerCase().includes(q);
      const matchStack = stack === "all" ? true : p.tech.map(t => t.toLowerCase()).includes(stack);
      return matchText && matchStack;
    });
  }, [query, stack]);

  // ✅ fade-in เมื่อเลื่อนถึง
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle("reveal", e.isIntersecting)),
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // ดึงรายการ tech สำหรับ filter
  const techOptions = useMemo(() => {
    const set = new Set();
    PROJECTS.forEach((p) => p.tech.forEach((t) => set.add(t)));
    return ["all", ...Array.from(set)].map((t) => t.toLowerCase());
  }, []);

  return (
    <section id="projects" className="projects-section" ref={containerRef} aria-labelledby="projects-title">
      <div className="projects-header">
        <h2 id="projects-title">Projects</h2>

        <div className="projects-controls" role="group" aria-label="project filters">
          <input
            type="search"
            className="input"
            placeholder="ค้นหาโปรเจกต์… (ชื่อ, คำอธิบาย, เทคโนโลยี)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="search projects"
          />

          <select
            className="select"
            value={stack}
            onChange={(e) => setStack(e.target.value)}
            aria-label="filter by technology"
          >
            {techOptions.map((t) => (
              <option key={t} value={t}>
                {t === "all" ? "All" : t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="projects-empty" role="status">ไม่พบโปรเจกต์ที่ตรงกับเงื่อนไข</p>
      ) : (
        <div className="projects-grid" aria-live="polite">
          {filtered.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      )}
    </section>
  );
}
