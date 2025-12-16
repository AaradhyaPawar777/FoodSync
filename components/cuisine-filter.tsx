"use client"

import { UtensilsCrossed, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cuisines } from "@/lib/data"

interface CuisineFilterProps {
  selectedCuisine: string
  onCuisineChange: (cuisine: string) => void
}

export function CuisineFilter({ selectedCuisine, onCuisineChange }: CuisineFilterProps) {
  const allCuisines = ["All Cuisines", ...cuisines.slice(0, 10)]

  return (
    <div className="bg-card rounded-2xl p-5 border border-border/50 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <UtensilsCrossed className="h-5 w-5 text-primary" />
        <h3 className="font-semibold text-foreground">Cuisine</h3>
      </div>
      <div className="space-y-1.5">
        {allCuisines.map((cuisine) => {
          const isSelected = selectedCuisine === cuisine
          return (
            <Button
              key={cuisine}
              onClick={() => onCuisineChange(cuisine)}
              variant="ghost"
              className={`w-full justify-between rounded-xl h-10 transition-all duration-200 ${
                isSelected ? "bg-primary/10 text-primary hover:bg-primary/15" : "hover:bg-secondary text-foreground"
              }`}
            >
              <span className="font-medium">{cuisine}</span>
              {isSelected && <Check className="h-4 w-4" />}
            </Button>
          )
        })}
      </div>
    </div>
  )
}
