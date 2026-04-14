import Image from "next/image";

const featuredItems = [
  {
    name: "The Classic Burger",
    description: "100% Angus beef, American cheese, lettuce, tomato, pickles, and our secret sauce",
    price: "$8.99",
    image: "/images/classic-burger.jpg",
    badge: "Best Seller",
  },
  {
    name: "Crispy Fries",
    description: "Golden, crispy fries seasoned with our signature blend of spices",
    price: "$3.99",
    image: "/images/fries.jpg",
    badge: "Fan Favorite",
  },
  {
    name: "Chocolate Shake",
    description: "Thick, creamy chocolate milkshake topped with whipped cream",
    price: "$5.99",
    image: "/images/milkshake.jpg",
    badge: "Sweet Treat",
  },
];

export default function Featured() {
  return (
    <section className="py-20 md:py-32 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Most Popular
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mt-2 mb-4">
            FEATURED ITEMS
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Our most loved items that keep customers coming back for more
          </p>
        </div>

        {/* Featured Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {featuredItems.map((item) => (
            <div
              key={item.name}
              className="group bg-card rounded-lg overflow-hidden border border-border hover:border-primary/50 transition-colors"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-secondary text-secondary-foreground px-3 py-1 text-sm font-semibold rounded">
                  {item.badge}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="font-display text-2xl text-foreground">{item.name}</h3>
                  <span className="text-primary font-bold text-xl whitespace-nowrap">
                    {item.price}
                  </span>
                </div>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                <button className="mt-6 w-full bg-primary hover:bg-primary/90 text-primary-foreground py-3 rounded font-semibold transition-colors">
                  Add to Order
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
