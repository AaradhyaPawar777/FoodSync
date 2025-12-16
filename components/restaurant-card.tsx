"use client"

import { useState } from "react"
import { Star, Clock, MapPin, ChevronDown, ChevronUp, Heart, Bike } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Restaurant } from "@/lib/data"

interface RestaurantCardProps {
  restaurant: Restaurant
  index: number
}

export function RestaurantCard({ restaurant, index }: RestaurantCardProps) {
  const [showMenu, setShowMenu] = useState(false)
  const [isLiked, setIsLiked] = useState(false)

  const deliveryTime = 20 + Math.floor(Math.random() * 25)
  const deliveryFee = restaurant.rating > 4.5 ? "Free" : `$${(1.5 + Math.random() * 2).toFixed(2)}`

  const imageQuery = `${restaurant.cuisine} food dish`

  return (
    <Card
      className="group overflow-hidden border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-500 bg-card"
      style={{
        animationDelay: `${index * 50}ms`,
        animation: "fadeInUp 0.5s ease-out forwards",
      }}
    >
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={`/.jpg?key=7f6ic&height=300&width=400&query=${encodeURIComponent(imageQuery)}`}
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />

        {/* Rating Badge */}
        <div className="absolute top-3 left-3 bg-card/95 backdrop-blur-sm px-2.5 py-1 rounded-lg flex items-center gap-1.5 shadow-lg">
          <Star className="h-4 w-4 fill-primary text-primary" />
          <span className="font-bold text-sm text-card-foreground">{restaurant.rating}</span>
        </div>

        {/* Like Button */}
        <Button
          variant="ghost"
          size="icon"
          className={`absolute top-3 right-3 h-9 w-9 rounded-full bg-card/80 backdrop-blur-sm hover:bg-card shadow-lg transition-all duration-300 ${
            isLiked ? "text-primary" : "text-muted-foreground"
          }`}
          onClick={() => setIsLiked(!isLiked)}
        >
          <Heart className={`h-4 w-4 transition-all ${isLiked ? "fill-primary scale-110" : ""}`} />
        </Button>

        {/* Restaurant Name on Image */}
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="font-bold text-xl text-card line-clamp-1 drop-shadow-lg">{restaurant.name}</h3>
        </div>
      </div>

      <CardContent className="p-4 space-y-4">
        {/* Cuisine and Location */}
        <div className="flex items-center justify-between text-sm">
          <Badge variant="secondary" className="rounded-lg font-medium bg-secondary text-secondary-foreground">
            {restaurant.cuisine}
          </Badge>
          <div className="flex items-center gap-1 text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" />
            <span>{restaurant.city}</span>
          </div>
        </div>

        {/* Delivery Info */}
        <div className="flex items-center justify-between py-3 border-y border-border/50">
          <div className="flex items-center gap-2 text-sm">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className="text-foreground font-medium">
              {deliveryTime}-{deliveryTime + 10} min
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Bike className="h-4 w-4 text-muted-foreground" />
            <span className={deliveryFee === "Free" ? "text-primary font-semibold" : "text-foreground"}>
              {deliveryFee}
            </span>
          </div>
        </div>

        {/* Menu Toggle */}
        <Button
          onClick={() => setShowMenu(!showMenu)}
          variant="ghost"
          className="w-full justify-between rounded-xl h-10 hover:bg-secondary group/btn"
        >
          <span className="text-muted-foreground group-hover/btn:text-foreground transition-colors">
            View Popular Items
          </span>
          {showMenu ? (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          )}
        </Button>

        {/* Menu Items */}
        {showMenu && (
          <div className="space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="flex flex-wrap gap-2">
              {restaurant.menuItems.map((item, idx) => (
                <Badge
                  key={idx}
                  variant="outline"
                  className="rounded-lg bg-secondary/50 border-border/50 text-foreground font-normal hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-colors cursor-pointer"
                >
                  {item}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Order Button */}
        <Button className="w-full rounded-xl bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 h-11 font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-primary/30">
          Order Now
        </Button>
      </CardContent>
    </Card>
  )
}
