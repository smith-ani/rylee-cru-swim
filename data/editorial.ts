export interface EditorialItem {
  nameLine1: string
  nameLine2: string
  price: string
  href: string
  image: string
  alt: string
  size: 'large' | 'small'
}

export const editorialItems: EditorialItem[] = [
  {
    nameLine1: 'Millie One-Piece',
    nameLine2: 'Summer Garden',
    price: '¥9,900',
    href: 'https://ryleeandcru.jp/ja/products/millie-one-piece-summer-garden-ss26',
    image: 'https://ryleeandcru.jp/cdn/shop/files/RC-SS26-LINDSAY-ARNOLD-LIFESTYLE-WEB-206.jpg?v=1776910555&width=2048',
    alt: 'Millie One-Piece Summer Garden',
    size: 'large',
  },
  {
    nameLine1: 'Hanalei Two-Piece',
    nameLine2: 'Lemon Meadow',
    price: '¥10,340',
    href: 'https://ryleeandcru.jp/ja/products/hanalei-two-piece-lemon-meadow-ss26',
    image: 'https://ryleeandcru.jp/cdn/shop/files/RC-SS26-LINDSAY-ARNOLD-LIFESTYLE-WEB-173.jpg?v=1776910553&width=2048',
    alt: 'Hanalei Two-Piece Lemon Meadow',
    size: 'small',
  },
  {
    nameLine1: 'Tori Skirted One-Piece',
    nameLine2: 'Petal Gingham',
    price: '¥9,900',
    href: 'https://ryleeandcru.jp/ja/products/tori-skirted-one-piece-petal-gingham-ss26',
    image: 'https://ryleeandcru.jp/cdn/shop/files/RC-SS26-LINDSAY-ARNOLD-LIFESTYLE-WEB-245_904059ef-8748-4f69-9004-05f5fd1e335e.jpg?v=1776910552&width=2048',
    alt: 'Tori Skirted One-Piece Petal Gingham',
    size: 'small',
  },
]

export const panoramicImage = {
  src: 'https://ryleeandcru.jp/cdn/shop/files/RC-SS26-LINDSAY-ARNOLD-LIFESTYLE-WEB-186.jpg?v=1776910553&width=2048',
  alt: 'Summer lifestyle',
}
