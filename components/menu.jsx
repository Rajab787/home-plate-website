"use client";

import { useState } from "react";
import Image from "next/image";

const categories = ["All", "Burgers", "Sides", "Drinks", "Desserts"];

const menuItems = [
  {
    name: "The Classic Burger",
    category: "Burgers",
    price: "$8.99",
    image: "/images/classic-burger.jpg",
  },
  {
    name: "Double Stack",
    category: "Burgers",
    price: "$11.99",
    image: "/images/classic-burger.jpg",
  },
  {
    name: "Bacon BBQ Burger",
    category: "Burgers",
    price: "$10.99",
    image: "/images/classic-burger.jpg",
  },
  {
    name: "Crispy Fries",
    category: "Sides",
    price: "$3.99",
    image: "/images/fries.jpg",
  },
  {
    name: "Loaded Fries",
    category: "Sides",
    price: "$6.99",
    image: "/images/fries.jpg",
  },
  {
    name: "Chicken Tenders",
    category: "Sides",
    price: "$7.99",
    image: "/images/chicken-tenders.jpg",
  },
  {
    name: "Classic Hot Dog",
    category: "Sides",
    price: "$5.99",
    image: "/images/hotdog.jpg",
  },
  {
    name: "Chocolate Shake",
    category: "Drinks",
    price: "$5.99",
    image: "/images/milkshake.jpg",
  },
  {
    name: "Vanilla Shake",
    category: "Drinks",
    price: "$5.99",
    image: "/images/milkshake.jpg",
  },
  {
    name: "Strawberry Shake",
    category: "Drinks",
    price: "$5.99",
    image: "/images/milkshake.jpg",
  },
  {
    name: "Ice Cream Sundae",
    category: "Desserts",
    price: "$4.99",
    image: "/images/milkshake.jpg",
  },
  {
    name: "Brownie Delight",
    category: "Desserts",
    price: "$5.99",
    image: "/images/milkshake.jpg",
  },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            What We Serve
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mt-2 mb-4">
            OUR MENU
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            From juicy burgers to crispy sides, find your perfect meal
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 rounded font-semibold transition-colors ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={`${item.name}-${index}`}
              className="group bg-card rounded-lg overflow-hidden border border-border hover:border-primary/50 transition-all hover:-translate-y-1"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="font-semibold text-foreground text-lg">{item.name}</h3>
                  <span className="text-primary font-bold">{item.price}</span>
                </div>
                <span className="text-sm text-muted-foreground">{item.category}</span>
                <button className="mt-4 w-full border border-primary text-primary hover:bg-primary hover:text-primary-foreground py-2.5 rounded font-semibold transition-colors">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
