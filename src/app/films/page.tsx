
"use client";

import Link from "next/link";
import { useState } from "react";
import { projects } from "@/data/projects";

export default function FilmsPage() {
  const [activeProject, setActiveProject] = useState<string | null>(null);

  return (
    <main className="films-page">
      <section className="films-grid">
        {projects.map((project) => (
          <Link
            key={project.id}
            href={`/projects/${project.slug}`}
            className="film-card"
            onMouseEnter={() => setActiveProject(project.id)}
            onMouseLeave={() => setActiveProject(null)}
          >
            <div className="film-card-title">
              <span>{project.name}</span>
            </div>

            <div className="film-card-media">
              <img
                src={project.image}
                alt={project.name}
                className="film-card-image"
              />

              {activeProject === project.id && (
                <video
                  src={project.video}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="film-card-video"
                />
              )}
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
