"use client"

import type React from "react"

import { useState } from "react"
import { Search, MapPin, Menu, X, User, Heart, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface NavbarProps {
  onSearch: (query: string) => void
}

export function Navbar({ onSearch }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchValue, setSearchValue] = useState("")

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value)
    onSearch(e.target.value)
  }

  return (
    <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur-xl border-b border-border/50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 lg:w-12 lg:h-12 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                <span className="text-primary-foreground font-bold text-lg lg:text-xl">S</span>
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-accent rounded-full border-2 border-card" />
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-lg lg:text-xl text-foreground">Smart Food Finder</span>
              <p className="text-xs text-muted-foreground -mt-0.5">Discover delicious food</p>
            </div>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex items-center gap-3 flex-1 max-w-xl mx-8">
            <div className="relative flex-1 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
              <Input
                placeholder="Search restaurants, cuisines, dishes..."
                className="pl-11 pr-4 h-11 bg-secondary/50 border-border/50 rounded-xl focus:bg-card focus:border-primary/50 transition-all"
                value={searchValue}
                onChange={handleSearchChange}
              />
            </div>
            <Button
              variant="outline"
              size="icon"
              className="h-11 w-11 rounded-xl border-border/50 hover:border-primary/50 hover:bg-primary/5 bg-transparent"
            >
              <MapPin className="h-4 w-4" />
            </Button>
          </div>

          {/* Right Actions - Desktop */}
          <div className="hidden lg:flex items-center gap-2">
            <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-secondary">
              <Heart className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-secondary relative">
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center font-medium">
                2
              </span>
            </Button>
            <div className="w-px h-8 bg-border mx-2" />
            <Button variant="ghost" className="rounded-xl hover:bg-secondary">
              Login
            </Button>
            <Button className="rounded-xl bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20">Sign Up</Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden h-10 w-10 rounded-xl"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border/50 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex items-center gap-2 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search..."
                  className="pl-10 bg-secondary/50 rounded-xl"
                  value={searchValue}
                  onChange={handleSearchChange}
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Button variant="ghost" className="justify-start rounded-xl">
                <Heart className="h-4 w-4 mr-2" /> Favorites
              </Button>
              <Button variant="ghost" className="justify-start rounded-xl">
                <ShoppingBag className="h-4 w-4 mr-2" /> Cart (2)
              </Button>
              <Button variant="ghost" className="justify-start rounded-xl">
                <User className="h-4 w-4 mr-2" /> Login
              </Button>
              <Button className="rounded-xl bg-primary hover:bg-primary/90 mt-2">Sign Up</Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
