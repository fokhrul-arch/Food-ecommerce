import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function CTASection() {
  return (
    <section className="py-20 md:py-28">
      <div className="container px-4">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-accent p-12 md:p-16 lg:p-20 text-center">
          <div className="relative z-10 mx-auto max-w-3xl">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6 text-balance">
              Ready to Spice Up Your Kitchen?
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8 leading-relaxed text-pretty">
              Join thousands of satisfied customers who have discovered the authentic taste of our handcrafted
              condiments. Order now and experience the difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-base" asChild>
                <Link href="#products">
                  Shop All Products
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                asChild
              >
                <Link href="#contact">Contact Us</Link>
              </Button>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute inset-0 bg-[url('/spices-pattern.jpg')] opacity-5" />
        </div>
      </div>
    </section>
  )
}
