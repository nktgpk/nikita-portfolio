
export default function InfoPage() {
  return (
    <main className="info-page">
      <div className="info-content">

        <img
  src="/images/portrait.jpg"
  alt="Nikita Gapko"
  className="portrait-image"
/>

        <section className="info-section">
          <h2>About</h2>
          <p>
            Nikita Gapko is a filmmaker and visual storyteller
            working across film, photography and moving image.
            With over 10 years of experience in content creation
            and a background in cinematography, his work explores
            movement, atmosphere and human experience.
          </p>
        </section>

        <section className="info-section">
          <h2>Contact</h2>
          <a href="mailto:nktgpk@gmail.com">
            nktgpk@gmail.com
          </a>
          <a
            href="https://www.instagram.com/nktgpk/"
            target="_blank"
            rel="noopener noreferrer"
          >
            @nktgpk
          </a>
        </section>

      </div>
    </main>
  );
}
