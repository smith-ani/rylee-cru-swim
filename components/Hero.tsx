import Image from 'next/image'

export default function Hero() {
  return (
    <section className="hero">
      <Image
        src="https://ryleeandcru.jp/cdn/shop/files/RC-SS26-LINDSAY-ARNOLD-LIFESTYLE-WEB-228.jpg?v=1776910554&width=2048"
        alt="Summer Swim Collection 2026"
        fill
        priority
        sizes="100vw"
        style={{ objectFit: 'cover', objectPosition: 'center 18%' }}
      />
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="eyebrow">SS 2026 Special Feature</p>
        <h1 className="hero-title">
          Summer <em>Swim</em>
          <br />
          Collection
        </h1>
        <p className="hero-sub">海辺の思い出を、もっと特別に。</p>
      </div>
    </section>
  )
}
