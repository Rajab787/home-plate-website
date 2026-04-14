const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Food Blogger",
    content:
      "The best burger I&apos;ve ever had! The patty is perfectly seasoned and the secret sauce is absolutely incredible. Home Plate is my go-to spot.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Local Resident",
    content:
      "Been coming here for 20 years and the quality never drops. The fries are always crispy and the shakes are thick and delicious. A true gem!",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "First-time Visitor",
    content:
      "Finally tried Home Plate after hearing so much about it. Worth the hype! Fast service, friendly staff, and the food was amazing.",
    rating: 5,
  },
  {
    name: "David Kim",
    role: "Regular Customer",
    content:
      "The Double Stack is legendary. Perfect balance of flavors, and the portion sizes are generous. This place never disappoints!",
    rating: 5,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[...Array(rating)].map((_, i) => (
        <svg
          key={i}
          className="w-5 h-5 text-secondary"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="reviews" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            What People Say
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mt-2 mb-4">
            CUSTOMER REVIEWS
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Don&apos;t just take our word for it - hear from our happy customers
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="bg-card border border-border rounded-lg p-8 hover:border-primary/30 transition-colors"
            >
              <StarRating rating={testimonial.rating} />
              <p className="text-foreground mt-6 mb-8 text-lg leading-relaxed">
                &ldquo;{testimonial.content}&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                  <span className="font-semibold text-primary text-lg">
                    {testimonial.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-muted-foreground text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
