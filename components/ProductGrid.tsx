import Image from 'next/image'
import { products } from '@/data/products'

export default function ProductGrid() {
  return (
    <section className="collection">
      <div className="collection-header">
        <div className="divider" />
        <h2 className="collection-title">All Swim Items</h2>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <a key={product.id} href={product.href} className="p-card">
            <div className="p-card-img">
              <Image
                src={product.image}
                alt={product.alt}
                fill
                sizes="(max-width: 600px) 50vw, (max-width: 1360px) 25vw, 340px"
                style={{ objectFit: 'cover' }}
                loading="lazy"
              />
              {product.badge && <span className="badge">{product.badge}</span>}
            </div>
            <p className="p-card-name">{product.name}</p>
            <p className="p-card-price">{product.price}</p>
          </a>
        ))}
      </div>
    </section>
  )
}
