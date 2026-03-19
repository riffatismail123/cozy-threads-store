'use client'

import Image from 'next/image'
import { ShoppingCart, Heart } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '@/context/CartContext'

interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  imageUrl: string
}

interface ProductCardProps {
  product: Product
  onDelete?: (id: string) => void
  showDelete?: boolean
}

export default function ProductCard({ product, onDelete, showDelete = false }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const { addToCart } = useCart()

  const handleAddToCart = () => {
    addToCart(product)
  }

  return (
    <div 
      className="bg-white rounded-xl shadow-lg overflow-hidden card-hover"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role="article"
      aria-label={`Product: ${product.name}, price $${product.price.toFixed(2)}`}
    >
      <div className="relative h-48 bg-linear-to-br from-indigo-200 to-pink-200 group">
        {product.imageUrl && (
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className={`object-contain transition-transform duration-500 ${
              isHovered ? 'scale-110' : 'scale-100'
            }`}
          />
        )}
        
        {/* Overlay with quick actions */}
        <div 
          className={`absolute inset-0 bg-black bg-opacity-40 transition-opacity duration-300 flex items-center justify-center gap-3 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <button
            onClick={handleAddToCart}
            className="bg-white text-indigo-600 p-3 rounded-full hover:bg-indigo-600 hover:text-white transition-colors"
            aria-label={`Add ${product.name} to cart`}
            title={`Add ${product.name} to cart`}
          >
            <ShoppingCart size={20} aria-hidden="true" />
          </button>
          <button
            onClick={() => setIsLiked(!isLiked)}
            className={`p-3 rounded-full transition-colors ${
              isLiked 
                ? 'bg-pink-600 text-white' 
                : 'bg-white text-gray-600 hover:bg-pink-600 hover:text-white'
            }`}
            aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
            title={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart size={20} aria-hidden="true" fill={isLiked ? 'currentColor' : 'none'} />
          </button>
        </div>

        {/* Category badge */}
        <span className="absolute top-3 left-3 bg-indigo-600 text-white text-xs px-2 py-1 rounded-full">
          {product.category}
        </span>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-1">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
        
        <div className="flex justify-between items-center">
          <div>
            <span className="text-gray-400 text-xs line-through">
              ${(product.price * 1.2).toFixed(2)}
            </span>
            <span className="text-indigo-600 font-bold text-xl block">
              ${product.price.toFixed(2)}
            </span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleAddToCart}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700 transition-colors"
              aria-label={`Add ${product.name} to cart`}
            >
              Add to Cart
            </button>
            
            {showDelete && onDelete && (
              <button
                onClick={() => onDelete(product.id)}
                className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-700 transition-colors"
                aria-label={`Delete ${product.name}`}
              >
                Delete
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}