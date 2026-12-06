
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { projects } from "@/data/projects";

const mobileVideos = [
  "/videos/mobile-01.mp4",
  "/videos/mobile-02.mp4",
  "/videos/mobile-03.mp4",
  "/videos/mobile-04.mp4",
  "/videos/mobile-05.mp4",
];

export default function Home() {
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [showreel, setShowreel] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedProject, setExpandedProject] = useState<number | null>(null);
  const [slideDirection, setSlideDirection] = useState("up");

  const videoRef = useRef<HTMLVideoElement>(null);

  const active = projects.find(
    (project) => project.id === activeProject
  );

  const mobileProject = projects[activeIndex];

  const currentVideo = showreel
    ? mobileVideos[0]
    : mobileVideos[activeIndex];

  useEffect(() => {
    const media = window.matchMedia("(max-width: 700px)");
    const update = () => setIsMobile(media.matches);

    update();
    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isMobile) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    video.play().catch(() => {
      // Safari may block autoplay until the user interacts.
    });
  }, [currentVideo, isMobile]);

  useEffect(() => {
    function handleSwipe(event: Event) {
      const customEvent = event as CustomEvent;
      const direction = customEvent.detail.direction;

      setSlideDirection(direction);
      setExpandedProject(null);

      if (direction === "up") {
        if (showreel) {
          setShowreel(false);
          setActiveIndex(0);
        } else {
          setActiveIndex((current) => (current + 1) % mobileVideos.length);
        }
      } else {
        if (showreel) return;

        if (activeIndex === 0) {
          setShowreel(true);
        } else {
          setActiveIndex((current) => current - 1);
        }
      }
    }

    window.addEventListener("portfolio:feed-swipe", handleSwipe);

    return () => {
      window.removeEventListener("portfolio:feed-swipe", handleSwipe);
    };
  }, [showreel, activeIndex]);

  function handleProjectTap(index: number) {
    if (index !== activeIndex || showreel) {
      setActiveIndex(index);
      setShowreel(false);
      setExpandedProject(index);
      return;
    }

    if (expandedProject === index) {
      if (mobileProject.slug !== "#") {
        window.location.href = `/projects/${mobileProject.slug}`;
      }
      return;
    }

    setExpandedProject(index);
  }

  if (isMobile) {
    return (
      <main className="mobile-feed">
        <video
          ref={videoRef}
          key={currentVideo}
          className={`mobile-feed-video slide-${slideDirection}`}
          src={currentVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />

        <div className="mobile-feed-shade" />

        <section className="mobile-project-list">
          {projects.slice(0, 5).map((project, index) => (
            <button
              key={project.id}
              className={`mobile-project-item ${
                activeIndex === index ? "is-active" : ""
              } ${
                expandedProject === index ? "is-expanded" : ""
              }`}
              onClick={() => handleProjectTap(index)}
            >
              {project.name}
            </button>
          ))}
        </section>
      </main>
    );
  }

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
