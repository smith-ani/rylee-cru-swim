import Image from 'next/image'
import { editorialItems, panoramicImage } from '@/data/editorial'

export default function Editorial() {
  const [large, ...smalls] = editorialItems

  return (
    <section className="editorial">
      <p className="section-label">Editor&apos;s Picks</p>

      <div className="ed-row-1">
        <a href={large.href} className="ed-item ed-large">
          <Image
            src={large.image}
            alt={large.alt}
            fill
            sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 56vw"
            style={{ objectFit: 'cover' }}
          />
          <div className="ed-caption">
            <p className="ed-caption-name">
              {large.nameLine1}
              <br />
              {large.nameLine2}
            </p>
            <p className="ed-caption-price">{large.price}</p>
            <span className="ed-caption-cta">Shop Now</span>
          </div>
        </a>

        <div className="ed-right">
          {smalls.map((item) => (
            <a key={item.href} href={item.href} className="ed-item ed-small">
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 600px) 50vw, (max-width: 900px) 50vw, 44vw"
                style={{ objectFit: 'cover' }}
              />
              <div className="ed-caption">
                <p className="ed-caption-name">
                  {item.nameLine1}
                  <br />
                  {item.nameLine2}
                </p>
                <p className="ed-caption-price">{item.price}</p>
                <span className="ed-caption-cta">Shop Now</span>
              </div>
            </a>
          ))}
        </div>
      </div>

      <div className="ed-row-2">
        <Image
          src={panoramicImage.src}
          alt={panoramicImage.alt}
          fill
          sizes="100vw"
          style={{ objectFit: 'cover', objectPosition: 'center 30%' }}
        />
        <div className="ed-row-2-overlay">
          <p className="ed-quote">
            &ldquo;夏の光の中で、
            <br />
            子どもたちはいちばん輝く。&rdquo;
          </p>
        </div>
      </div>
    </section>
  )
}
