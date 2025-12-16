"use client"

import { useState, useMemo } from "react"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { CityFilter } from "@/components/city-filter"
import { CuisineFilter } from "@/components/cuisine-filter"
import { RestaurantGrid } from "@/components/restaurant-grid"
import { Chatbot } from "@/components/chatbot"
import { Footer } from "@/components/footer"
import { restaurants } from "@/lib/data"

export default function Home() {
  const [selectedCity, setSelectedCity] = useState<string>("All Cities")
  const [selectedCuisine, setSelectedCuisine] = useState<string>("All Cuisines")
  const [searchQuery, setSearchQuery] = useState<string>("")

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter((restaurant) => {
      const matchesCity = selectedCity === "All Cities" || restaurant.city === selectedCity
      const matchesCuisine = selectedCuisine === "All Cuisines" || restaurant.cuisine === selectedCuisine
      const matchesSearch =
        searchQuery === "" ||
        restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.menuItems.some((item) => item.toLowerCase().includes(searchQuery.toLowerCase()))
      return matchesCity && matchesCuisine && matchesSearch
    })
  }, [selectedCity, selectedCuisine, searchQuery])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onSearch={setSearchQuery} />
      <HeroSection />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 shrink-0 space-y-6">
            <CityFilter selectedCity={selectedCity} onCityChange={setSelectedCity} />
            <CuisineFilter selectedCuisine={selectedCuisine} onCuisineChange={setSelectedCuisine} />
          </aside>
          {/* Main Content */}
          <div className="flex-1">
            <RestaurantGrid restaurants={filteredRestaurants} />
          </div>
        </div>
      </main>
      <Footer />
      <Chatbot />
    </div>
  )
}
