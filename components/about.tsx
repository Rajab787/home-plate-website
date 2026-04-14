import Image from "next/image";

const features = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    title: "Fast Service",
    description: "Quick preparation without compromising on quality or taste",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
    ),
    title: "Made with Love",
    description: "Every meal is crafted with care and passion by our skilled team",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    title: "Fresh Ingredients",
    description: "Locally sourced, premium ingredients for the best taste",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative h-[400px] md:h-[500px] rounded-lg overflow-hidden">
              <Image
                src="/images/classic-burger.jpg"
                alt="Our signature burger"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary p-6 rounded-lg hidden md:block">
              <p className="font-display text-4xl text-primary-foreground">40+</p>
              <p className="text-primary-foreground/80 text-sm">Years of Excellence</p>
            </div>
          </div>

          {/* Content Side */}
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Our Story
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-foreground mt-2 mb-6">
              WHY CHOOSE HOME PLATE?
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Since 1985, Home Plate has been serving up the best burgers in town. What started
              as a small family diner has grown into a beloved local institution, but our
              commitment to quality has never wavered.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-10">
              Every burger is made to order with fresh, never frozen beef. Our secret sauce
              recipe has been passed down through three generations. Come taste the difference
              that real passion makes.
            </p>

            {/* Features */}
            <div className="space-y-6">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-lg mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
