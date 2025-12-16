"use client"

import { MapPin, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cities } from "@/lib/data"

interface CityFilterProps {
  selectedCity: string
  onCityChange: (city: string) => void
}

export function CityFilter({ selectedCity, onCityChange }: CityFilterProps) {
  const allCities = ["All Cities", ...cities]

  return (
    <div className="bg-card rounded-2xl p-5 border border-border/50 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <MapPin className="h-5 w-5 text-primary" />
        <h3 className="font-semibold text-foreground">Location</h3>
      </div>
      <div className="space-y-1.5">
        {allCities.map((city) => {
          const isSelected = selectedCity === city
          return (
            <Button
              key={city}
              onClick={() => onCityChange(city)}
              variant="ghost"
              className={`w-full justify-between rounded-xl h-10 transition-all duration-200 ${
                isSelected ? "bg-primary/10 text-primary hover:bg-primary/15" : "hover:bg-secondary text-foreground"
              }`}
            >
              <span className="font-medium">{city}</span>
              {isSelected && <Check className="h-4 w-4" />}
            </Button>
          )
        })}
      </div>
    </div>
  )
}
