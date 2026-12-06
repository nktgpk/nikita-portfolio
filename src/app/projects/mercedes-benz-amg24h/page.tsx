
import VideoPlayer from "@/components/VideoPlayer";

const credits = [
  { role: "DP", name: "Nikita Gapko" },
  { role: "Director", name: "Philipp Rupprecht" },
  { role: "1st AC", name: "Monti Luger" },
  { role: "Gaffer", name: "Mike" },
];

export default function MercedesBenzAMG24H() {
  return (
    <main className="project-page">
      <section className="project-film">
        <VideoPlayer src="/videos/mercedes-amg24h-main.mp4" />
      </section>

      <section className="project-meta">
        <h2>Mercedes-Benz AMG24H</h2>

        <div className="project-meta-credits">
          {credits.map((credit) => (
            <p key={credit.role}>
              {credit.role} — {credit.name}
            </p>
          ))}
        </div>
      </section>
    </main>
  );
}
