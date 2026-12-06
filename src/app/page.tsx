
"use client";

import { useState } from "react";
import Link from "next/link";
import { projects } from "@/data/projects";

export default function Home() {
  const [activeProject, setActiveProject] = useState<string | null>(null);

  const active = projects.find(
    (project) => project.id === activeProject
  );

  return (
    <main className="homepage">
      {active && (
        <video
          key={active.id}
          className="background-video"
          src={active.video}
          autoPlay
          muted
          loop
          playsInline
        />
      )}

      <div className="video-overlay" />

      <section
        className="project-list"
        onMouseLeave={() => setActiveProject(null)}
      >
        {projects.map((project) => (
          <Link
            key={project.id}
            href={
              project.slug === "#"
                ? "#"
                : `/projects/${project.slug}`
            }
            className={`project-row ${
              activeProject === project.id ? "active" : ""
            }`}
            onMouseEnter={() => setActiveProject(project.id)}
            onFocus={() => setActiveProject(project.id)}
          >
            <span className="project-name">{project.name}</span>
            <span className="project-year">
              {project.year ?? ""}
            </span>
          </Link>
        ))}
      </section>
    </main>
  );
}
