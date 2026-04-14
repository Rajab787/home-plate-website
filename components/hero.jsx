import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-16 md:pt-20 overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-burger.jpg"
          alt="Delicious burger"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="max-w-2xl">
          <span className="inline-block bg-secondary text-secondary-foreground px-4 py-1.5 rounded text-sm font-semibold mb-6">
            Fresh & Fast Since 1985
          </span>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground leading-none mb-6 text-balance">
            TASTE THE
            <span className="text-primary"> LEGEND</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
            Handcrafted burgers, crispy fries, and creamy shakes made fresh daily.
            Experience fast food the way it should be.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="#menu"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded font-semibold text-lg transition-colors text-center"
            >
              View Menu
            </Link>
            <Link
              href="#order"
              className="border-2 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground px-8 py-4 rounded font-semibold text-lg transition-colors text-center"
            >
              Order Online
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-border">
            <div>
              <p className="font-display text-3xl md:text-4xl text-secondary">40+</p>
              <p className="text-muted-foreground text-sm md:text-base">Years Serving</p>
            </div>
            <div>
              <p className="font-display text-3xl md:text-4xl text-secondary">1M+</p>
              <p className="text-muted-foreground text-sm md:text-base">Happy Customers</p>
            </div>
            <div>
              <p className="font-display text-3xl md:text-4xl text-secondary">50+</p>
              <p className="text-muted-foreground text-sm md:text-base">Menu Items</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
