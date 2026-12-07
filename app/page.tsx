import Image from "next/image";

export default function Home() {
  return (
    <div className="coming-soon">
      <div className="animated-background" aria-hidden="true">
        <div className="gold-wash wash-one" />
        <div className="gold-wash wash-two" />
        <div className="orbit orbit-one"><span /></div>
        <div className="orbit orbit-two"><span /></div>
        <div className="orbit orbit-three"><span /></div>
        <span className="floating-spark spark-one">+</span>
        <span className="floating-spark spark-two">+</span>
        <span className="floating-spark spark-three">+</span>
      </div>

      <header className="site-header">
        <Image
          className="wordmark"
          src="/edunautics-wordmark.webp"
          alt="Edunautics"
          width={320}
          height={68}
          preload
        />
      </header>

      <main id="main-content" className="hero">
        <div className="hero-content">
          <div className="brand-seal" aria-hidden="true">
            <Image src="/edunautics-mark.webp" alt="" width={54} height={64} className="hero-mark" preload />
          </div>
          <h1>Coming <em>soon.</em></h1>
          <p>A new chapter. The same curiosity.</p>
          <div className="launch-indicator" aria-label="Website in progress">
            <span /><span /><span />
          </div>
        </div>
      </main>

      <footer className="site-footer">© Edunautics</footer>
    </div>
  );
}
