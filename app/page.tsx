"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Heart, Star, Search, User, Menu } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useAuth } from "@/contexts/auth-context"
import { useCart } from "@/contexts/cart-context"
import { useWishlist } from "@/contexts/wishlist-context"
import { mockProducts, Product } from "@/lib/products"
import { formatPrice } from "@/lib/utils"
import { ProductRecommendations } from "@/components/ui/product-recommendations"
import { useEffect } from "react"
import { initScrollAnimations, applyStaggeredAnimations } from "@/app/animations"

const featuredProducts = mockProducts.slice(0, 8) // Show 8 products instead of 4

const categories = [
  { name: "Electronics", image: "/electronics-category.png", count: "2,341 items" },
  { name: "Fashion", image: "/fashion-category.png", count: "1,892 items" },
  { name: "Home & Garden", image: "/home-garden-category.png", count: "3,456 items" },
  { name: "Sports", image: "/sports-collage.png", count: "987 items" },
]

export default function HomePage() {
  const { user, logout } = useAuth()
  const { getTotalItems, addItem } = useCart()
  const { items: wishlistItems, addItem: addToWishlist } = useWishlist()

  // Initialize animations when component mounts
  useEffect(() => {
    // Initialize scroll animations
    initScrollAnimations();
    
    // Apply staggered animations to product cards
    applyStaggeredAnimations('.featured-products', '.product-card', 'fade-in', 100);
    
    // Apply staggered animations to category cards
    applyStaggeredAnimations('.category-grid', '.category-card', 'slide-up', 150);
  }, []);

  const handleAddToCart = (product: any) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    })
  }

  const handleAddToWishlist = (product: any) => {
    addToWishlist({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      rating: product.rating,
      reviews: product.reviews,
    })
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary/10 to-secondary/10 py-20 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 fade-in">
              <h1 className="text-4xl md:text-6xl font-bold text-balance leading-tight slide-up">
                Discover Amazing Products at
                <span className="text-gradient"> Unbeatable Prices</span>
              </h1>
              <p className="text-lg text-muted-foreground text-pretty fade-in" style={{ animationDelay: "0.2s" }}>
                Shop from thousands of premium products with fast shipping, easy returns, and exceptional customer
                service.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 fade-in" style={{ animationDelay: "0.4s" }}>
                <Link href="/products">
                  <Button size="lg" className="text-lg px-8 btn-animate hover-lift focus-ring">
                    Shop Now
                  </Button>
                </Link>
                <Link href="/products">
                  <Button
                    variant="outline"
                    size="lg"
                    className="text-lg px-8 bg-transparent btn-animate hover-lift focus-ring"
                  >
                    View Categories
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative fade-in" style={{ animationDelay: "0.3s" }}>
              <Image
                src="/modern-ecommerce-hero-shopping.jpg"
                alt="Shopping Hero"
                width={600}
                height={500}
                className="rounded-lg shadow-2xl hover-lift transition-smooth"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 reveal-on-scroll">
            <h2 className="text-3xl font-bold mb-4">Shop by Category</h2>
            <p className="text-muted-foreground text-lg">Find exactly what you're looking for</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 category-grid">
            {categories.map((category, index) => (
              <Link key={index} href={`/products?category=${encodeURIComponent(category.name)}`}>
                <Card
                  className="group cursor-pointer card-hover focus-ring category-card reveal-on-scroll"
                >
                  <CardContent className="p-6 text-center">
                    <div className="relative mb-4 overflow-hidden rounded-lg">
                      <Image
                        src={category.image || "/placeholder.svg"}
                        alt={category.name}
                        width={200}
                        height={200}
                        className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <h3 className="font-semibold text-lg mb-2 transition-smooth group-hover:text-primary">
                      {category.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">{category.count}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-secondary/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 reveal-on-scroll">
            <h2 className="text-3xl font-bold mb-4">Featured Products</h2>
            <p className="text-muted-foreground text-lg">Handpicked by our experts</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 featured-products">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="product-card reveal-on-scroll hover-lift">
                <CardContent className="p-0">
                  <div className="relative">
                    <Link href={`/products/${product.id}`}>
                      <div className="overflow-hidden">
                        <Image
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          width={400}
                          height={400}
                          className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </Link>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm hover:bg-background/90 rounded-full transition-smooth scale-in"
                      onClick={() => handleAddToWishlist(product)}
                    >
                      <Heart
                        className={`h-5 w-5 ${
                          wishlistItems.some((item) => item.id === product.id) ? "fill-red-500 text-red-500" : ""
                        }`}
                      />
                    </Button>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < Math.floor(product.rating) ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground"
                            }`}
                          />
                        ))}
                        <span className="text-xs text-muted-foreground ml-2">({product.reviews})</span>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {product.category}
                      </Badge>
                    </div>
                    <Link href={`/products/${product.id}`} className="block group">
                      <h3 className="font-medium text-lg mb-2 group-hover:text-primary transition-smooth line-clamp-1">
                        {product.name}
                      </h3>
                    </Link>
                    <div className="flex items-center justify-between">
                      <span className="font-bold">{formatPrice(product.price)}</span>
                      <Button size="sm" className="btn-animate" onClick={() => handleAddToCart(product)}>
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/products">
              <Button size="lg" variant="outline" className="btn-animate hover-lift focus-ring bg-transparent">
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* Product Recommendations */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ProductRecommendations />
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-primary text-primary-foreground fade-in">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-lg mb-8 opacity-90">Get the latest deals and product updates delivered to your inbox</p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-foreground bg-background border-0 focus-ring transition-smooth"
            />
            <Button variant="secondary" size="lg" className="btn-animate focus-ring">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted py-12 fade-in">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">ShopHub</h3>
              <p className="text-muted-foreground">
                Your trusted online shopping destination with quality products and exceptional service.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-smooth">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-foreground transition-smooth">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-smooth">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-smooth">
                    Shipping
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Categories</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="/products?category=Electronics" className="hover:text-foreground transition-smooth">
                    Electronics
                  </Link>
                </li>
                <li>
                  <Link href="/products?category=Fashion" className="hover:text-foreground transition-smooth">
                    Fashion
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products?category=Home%20%26%20Garden"
                    className="hover:text-foreground transition-smooth"
                  >
                    Home & Garden
                  </Link>
                </li>
                <li>
                  <Link href="/products?category=Sports" className="hover:text-foreground transition-smooth">
                    Sports
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-smooth">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-smooth">
                    Returns
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-smooth">
                    Track Order
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-smooth">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 ShopHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
