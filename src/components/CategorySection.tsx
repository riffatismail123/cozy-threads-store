'use client'

import Link from 'next/link'
import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface Category {
  name: string
  icon: string
  color: string
  count: number
  slug: string
}

const categories: Category[] = [
  { 
    name: 'Blankets', 
    icon: '🛏️', 
    color: 'from-purple-500 to-indigo-500',
    count: 15,
    slug: 'blanket'
  },
  { 
    name: 'Quilts', 
    icon: '🧵', 
    color: 'from-blue-400 to-cyan-400',
    count: 12,
    slug: 'quilt'
  },
  { 
    name: 'Comforters', 
    icon: '☁️', 
    color: 'from-green-500 to-emerald-500',
    count: 8,
    slug: 'comforter'
  },
  { 
    name: 'Bedsheets', 
    icon: '🛌', 
    color: 'from-purple-500 to-indigo-500',
    count: 20,
    slug: 'bedsheet'
  },
  { 
    name: 'Pillow Covers', 
    icon: '🪡', 
    color: 'from-yellow-400 to-orange-400',
    count: 25,
    slug: 'pillow-cover'
  },
]

export default function CategorySection() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef
      const scrollAmount = 300
      if (direction === 'left') {
        current.scrollLeft -= scrollAmount
      } else {
        current.scrollLeft += scrollAmount
      }
    }
  }

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
          <span className="bg-linear-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
            Shop by Category
          </span>
        </h2>
        
        <div className="relative">
          {/* Scroll Buttons - Hidden on mobile, visible on desktop */}
          <button
            onClick={() => scroll('left')}
            className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg p-2 rounded-full hover:bg-indigo-600 hover:text-white transition-colors -ml-4"
            aria-label="Scroll categories left"
          >
            <ChevronLeft size={24} aria-hidden="true" />
          </button>
          
          <button
            onClick={() => scroll('right')}
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg p-2 rounded-full hover:bg-indigo-600 hover:text-white transition-colors -mr-4"
            aria-label="Scroll categories right"
          >
            <ChevronRight size={24} aria-hidden="true" />
          </button>

          {/* Categories Scroll Container - Added smooth-scroll class instead of inline style */}
          <div
            ref={scrollRef}
            className="flex overflow-x-auto gap-6 pb-4 px-2 smooth-scroll"
          >
            {categories.map((category) => (
              <Link
                key={category.name}
                href={`/products?category=${category.slug}`}
                className="group shrink-0 w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded-2xl"
                aria-label={`Shop ${category.name} category, ${category.count} products available`}
              >
                <div className={`bg-linear-to-br ${category.color} p-6 rounded-2xl shadow-lg transform transition-all duration-300 group-hover:scale-105 group-hover:shadow-xl`}>
                  <span className="text-4xl mb-3 block" aria-hidden="true">{category.icon}</span>
                  <h3 className="text-xl font-bold text-white mb-1">{category.name}</h3>
                  <p className="text-white/90 text-sm">
                    {category.count} Products
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Category Stats - Mobile friendly */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8">
          {categories.map((category) => (
            <div 
              key={category.name} 
              className="text-center p-3 bg-white rounded-lg shadow-sm"
            >
              <div className="flex items-center justify-center gap-2">
                <span 
                  className={`inline-block w-3 h-3 rounded-full bg-linear-to-br ${category.color}`} 
                  aria-hidden="true" 
                />
                <span className="text-sm font-medium text-gray-700">
                  {category.name}
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {category.count} items
              </p>
            </div>
          ))}
        </div>

        {/* View All Categories Link */}
        <div className="text-center mt-8">
          <Link
            href="/products"
            className="inline-flex items-center text-indigo-600 hover:text-indigo-700 font-semibold transition-colors"
            aria-label="View all products"
          >
            View All Products
            <ChevronRight size={18} className="ml-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}