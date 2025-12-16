"use client"

import { Sparkles, TrendingUp, Clock, Star } from "lucide-react"

export function HeroSection() {
  const stats = [
    { icon: Star, label: "4.9 Rating", value: "50K+ Reviews" },
    { icon: TrendingUp, label: "Growing", value: "500+ Restaurants" },
    { icon: Clock, label: "Fast Delivery", value: "30 min avg" },
  ]

  return (
    <section className="relative overflow-hidden bg-secondary/30">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-16 lg:py-24 relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6 animate-float">
            <Sparkles className="h-4 w-4" />
            <span>Discover amazing restaurants near you</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-balance mb-6 text-foreground leading-tight">
            Find Your Next
            <span className="relative mx-3">
              <span className="relative z-10 text-primary">Favorite</span>
              <span className="absolute bottom-2 left-0 right-0 h-3 bg-primary/20 -rotate-1 rounded" />
            </span>
            Meal
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground text-pretty max-w-2xl mx-auto mb-10 leading-relaxed">
            Browse thousands of restaurants, explore diverse cuisines, and order delicious food delivered right to your
            doorstep.
          </p>

          {/* Quick Stats */}
          <div className="flex flex-wrap items-center justify-center gap-6 lg:gap-10">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="flex items-center gap-3 px-5 py-3 bg-card rounded-2xl shadow-sm border border-border/50 hover:shadow-md hover:border-primary/20 transition-all duration-300"
              >
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
                <div className="text-left">
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                  <p className="font-semibold text-foreground">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
