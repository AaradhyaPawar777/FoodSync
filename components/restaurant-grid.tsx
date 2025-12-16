"use client"

import { RestaurantCard } from "@/components/restaurant-card"
import type { Restaurant } from "@/lib/data"
import { SearchX } from "lucide-react"

interface RestaurantGridProps {
  restaurants: Restaurant[]
}

export function RestaurantGrid({ restaurants }: RestaurantGridProps) {
  if (restaurants.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mb-4">
          <SearchX className="h-10 w-10 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">No restaurants found</h3>
        <p className="text-muted-foreground max-w-md">
          Try adjusting your filters or search query to find what you are looking for.
        </p>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground">
            {restaurants.length} Restaurant{restaurants.length !== 1 ? "s" : ""} Available
          </h2>
          <p className="text-muted-foreground text-sm mt-1">Discover your next favorite spot</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {restaurants.map((restaurant, index) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} index={index} />
        ))}
      </div>
    </div>
  )
}
