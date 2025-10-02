import { Leaf, Award, Heart, Truck } from "lucide-react"

const features = [
  {
    icon: Leaf,
    title: "Natural Ingredients",
    description: "We use only the finest natural ingredients with no artificial preservatives or additives.",
  },
  {
    icon: Award,
    title: "Handcrafted Quality",
    description: "Each batch is carefully prepared using traditional methods passed down through generations.",
  },
  {
    icon: Heart,
    title: "Made with Love",
    description: "Every jar is filled with passion and dedication to bring authentic flavors to your table.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Fresh products delivered straight to your door with care and attention to quality.",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 md:py-28 bg-secondary/30">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">Why Choose Spice Haven</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
            We're committed to delivering exceptional quality and authentic taste in every product we create.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div key={feature.title} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-balance">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-pretty">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
