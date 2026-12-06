
type Offcut = {
  id: string;
  type: "image" | "video";
  src: string;
};

const leftColumn: Offcut[] = [
  { id: "01", type: "image", src: "/images/offcut-01.JPG" },
  { id: "02", type: "video", src: "/videos/offcut-01.mp4" },
  { id: "03", type: "image", src: "/images/offcut-03.JPG" },
  { id: "04", type: "video", src: "/videos/offcut-03.mp4" },
  { id: "05", type: "image", src: "/images/offcut-05.jpg" },
  { id: "06", type: "video", src: "/videos/offcut-04.mp4" },
];

const rightColumn: Offcut[] = [
  { id: "07", type: "video", src: "/videos/offcut-02.mp4" },
  { id: "08", type: "image", src: "/images/offcut-02.JPG" },
  { id: "09", type: "image", src: "/images/offcut-04.JPG" },
  { id: "10", type: "image", src: "/images/offcut-06.jpg" },
  { id: "11", type: "image", src: "/images/offcut-07.jpg" },
];

function MediaItem({ item }: { item: Offcut }) {
  return (
    <div className="offcut-item">
      {item.type === "video" ? (
        <video
          src={item.src}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="offcut-media"
        />
      ) : (
        <img
          src={item.src}
          alt=""
          className="offcut-media"
        />
      )}
    </div>
  );
}

export default function OffcutsPage() {
  return (
    <main className="offcuts-page">
      <section className="offcuts-grid">
        <div className="offcuts-column">
          {leftColumn.map((item) => (
            <MediaItem key={item.id} item={item} />
          ))}
        </div>

        <div className="offcuts-column">
          {rightColumn.map((item) => (
            <MediaItem key={item.id} item={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
