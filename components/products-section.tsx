"use client"

import { ProductCard } from "./product-card"

const products = [
  {
    id: "beef-achar",
    name: "Traditional Beef Achar",
    description:
      "Slow-cooked beef in aromatic spices and tangy pickle sauce. A perfect accompaniment to rice and bread.",
    price: 18.99,
    image: "/traditional-beef-achar-pickle-in-glass-jar.jpg",
  },
  {
    id: "chilli-oil",
    name: "Fiery Chilli Oil",
    description:
      "Premium chilli oil infused with Sichuan peppercorns and aromatic spices. Adds heat and depth to any dish.",
    price: 14.99,
    image: "/red-chilli-oil-in-elegant-glass-bottle.jpg",
  },
  {
    id: "chilli-sauce",
    name: "Artisan Chilli Sauce",
    description:
      "Handcrafted chilli sauce with the perfect balance of heat, sweetness, and umami. Versatile and delicious.",
    price: 12.99,
    image: "/artisan-chilli-sauce-in-premium-bottle.jpg",
  },
  {
    id: "garlic-achar",
    name: "Spicy Garlic Achar",
    description: "Bold garlic pickle with a spicy kick. Made with fresh garlic cloves and traditional spices.",
    price: 16.99,
    image: "/garlic-pickle-achar-in-glass-jar.jpg",
  },
  {
    id: "chilli-crisp",
    name: "Premium Chilli Crisp",
    description: "Crunchy chilli crisp with fried garlic, shallots, and premium spices. Addictively delicious.",
    price: 19.99,
    image: "/chilli-crisp-with-fried-garlic-in-jar.jpg",
  },
  {
    id: "mango-achar",
    name: "Tangy Mango Achar",
    description: "Sweet and tangy mango pickle with aromatic spices. A traditional favorite with a modern twist.",
    price: 15.99,
    image: "/mango-pickle-achar-in-traditional-jar.jpg",
  },
]

export function ProductsSection() {
  return (
    <section id="products" className="py-20 md:py-28">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">Our Premium Collection</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
            Each product is carefully crafted using traditional methods and the finest ingredients to deliver authentic,
            bold flavors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </section>
  )
}
