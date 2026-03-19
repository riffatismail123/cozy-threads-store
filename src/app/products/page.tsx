'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Plus, Trash2, ShoppingCart, Heart } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import Link from 'next/link'

interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  imageUrl: string
}

const hardcodedProducts: Product[] = [
  {
    id: '1',
    name: 'Winter Wool Blanket',
    description: 'Extra warm wool blanket for cold nights',
    price: 79.99,
    category: 'BLANKET',
    imageUrl: '/blanket1.jpg'
  },
  {
    id: '2',
    name: 'Cotton Quilt',
    description: 'Breathable cotton quilt for all seasons',
    price: 89.99,
    category: 'QUILT',
    imageUrl: '/quilt1.jpg'
  },
  {
    id: '3',
    name: 'King Size Comforter',
    description: 'Luxurious king size comforter set',
    price: 129.99,
    category: 'COMFORTER',
    imageUrl: '/comforter1.jpg'
  },
  {
    id: '4',
    name: 'Egyptian Cotton Bedsheet',
    description: 'Premium 1000 thread count bedsheet',
    price: 59.99,
    category: 'BEDSHEET',
    imageUrl: '/bedsheet1.jpg'
  },
  {
    id: '5',
    name: 'Decorative Pillow Covers',
    description: 'Set of 2 decorative pillow covers',
    price: 24.99,
    category: 'PILLOW_COVER',
    imageUrl: '/pillow1.jpg'
  }
]

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: '',
    category: 'BLANKET',
    imageUrl: ''
  })
  const [notification, setNotification] = useState<{show: boolean; message: string; type: 'success' | 'error'}>({
    show: false,
    message: '',
    type: 'success'
  })
  
  const { addToCart } = useCart()

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = () => {
    // Load products from localStorage
    const storedProducts = localStorage.getItem('products')
    if (storedProducts) {
      setProducts([...hardcodedProducts, ...JSON.parse(storedProducts)])
    } else {
      setProducts(hardcodedProducts)
    }
  }

  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({ show: true, message, type })
    setTimeout(() => {
      setNotification({ show: false, message: '', type: 'success' })
    }, 3000)
  }

  const handleAddToCart = (product: Product) => {
    addToCart(product)
    showNotification(`${product.name} added to cart!`, 'success')
  }

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault()
    
    const product: Product = {
      id: Date.now().toString(),
      name: newProduct.name,
      description: newProduct.description,
      price: parseFloat(newProduct.price),
      category: newProduct.category,
      imageUrl: newProduct.imageUrl || 'https://via.placeholder.com/300'
    }

    // Save to localStorage
    const storedProducts = localStorage.getItem('products')
    const updatedStoredProducts = storedProducts 
      ? [...JSON.parse(storedProducts), product]
      : [product]
    
    localStorage.setItem('products', JSON.stringify(updatedStoredProducts))
    
    // Update state
    loadProducts()
    setShowAddForm(false)
    setNewProduct({ name: '', description: '', price: '', category: 'BLANKET', imageUrl: '' })
    showNotification('Product added successfully!', 'success')
  }

  const handleDeleteProduct = (id: string) => {
    // Check if it's a hardcoded product
    const isHardcoded = hardcodedProducts.some(p => p.id === id)
    
    if (isHardcoded) {
      showNotification('Hardcoded products cannot be deleted', 'error')
      return
    }

    // Remove from localStorage
    const storedProducts = localStorage.getItem('products')
    if (storedProducts) {
      const parsed = JSON.parse(storedProducts)
      const filtered = parsed.filter((p: Product) => p.id !== id)
      localStorage.setItem('products', JSON.stringify(filtered))
      
      // Update state
      loadProducts()
      showNotification('Product deleted successfully!', 'success')
    }
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-12">
      {/* Notification */}
      {notification.show && (
        <div className={`fixed top-20 right-4 z-50 p-4 rounded-lg shadow-lg transition-all transform animate-slide-in ${
          notification.type === 'success' ? 'bg-green-500' : 'bg-red-500'
        } text-white`}>
          {notification.message}
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold">Our Products</h1>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2"
        >
          <Plus size={20} />
          {showAddForm ? 'Cancel' : 'Add Product'}
        </button>
      </div>

      {/* Add Product Form */}
      {showAddForm && (
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border-2 border-indigo-100">
          <h2 className="text-xl font-semibold mb-4 text-indigo-800">Add New Product</h2>
          <form onSubmit={handleAddProduct} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="product-name" className="block text-sm font-medium text-gray-700 mb-1">
                  Product Name
                </label>
                <input
                  id="product-name"
                  type="text"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="e.g., Winter Wool Blanket"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="product-description" className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <input
                  id="product-description"
                  type="text"
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="e.g., Extra soft and cozy"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="product-price" className="block text-sm font-medium text-gray-700 mb-1">
                  Price ($)
                </label>
                <input
                  id="product-price"
                  type="number"
                  step="0.01"
                  min="0"
                  value={newProduct.price}
                  onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="49.99"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="product-category" className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <select
                  id="product-category"
                  value={newProduct.category}
                  onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="BLANKET">Blanket</option>
                  <option value="QUILT">Quilt</option>
                  <option value="COMFORTER">Comforter</option>
                  <option value="BEDSHEET">Bedsheet</option>
                  <option value="PILLOW_COVER">Pillow Cover</option>
                </select>
              </div>
              
              <div className="md:col-span-2">
                <label htmlFor="product-image" className="block text-sm font-medium text-gray-700 mb-1">
                  Image URL (optional)
                </label>
                <input
                  id="product-image"
                  type="text"
                  value={newProduct.imageUrl}
                  onChange={(e) => setNewProduct({...newProduct, imageUrl: e.target.value})}
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="https://example.com/image.jpg"
                />
              </div>
            </div>
            
            <div className="flex gap-4">
              <button
                type="submit"
                className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Add Product
              </button>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Products Grid */}
      {products.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No products found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              {/* Product Image */}
              <div className="relative h-48 bg-linear-to-br from-indigo-100 to-pink-100 group">
                {product.imageUrl && (
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                )}
                
                {/* Category Badge */}
                <span className="absolute top-3 left-3 bg-indigo-600 text-white text-xs px-2 py-1 rounded-full">
                  {product.category}
                </span>

                {/* Wishlist Button */}
                <button
                  className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md hover:bg-pink-50 transition-colors"
                  aria-label="Add to wishlist"
                >
                  <Heart size={16} className="text-gray-600 hover:text-pink-600" />
                </button>
              </div>

              {/* Product Info */}
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-1 line-clamp-1">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-2 line-clamp-2">{product.description}</p>
                
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <span className="text-gray-400 text-xs line-through">
                      ${(product.price * 1.2).toFixed(2)}
                    </span>
                    <span className="text-indigo-600 font-bold text-xl ml-2">
                      ${product.price.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <ShoppingCart size={18} />
                    Add to Cart
                  </button>
                  
                  <button
                    onClick={() => handleDeleteProduct(product.id)}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                    title="Delete product"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* View Cart Button */}
      <div className="fixed bottom-6 right-6">
        <Link
          href="/cart"
          className="bg-indigo-600 text-white p-4 rounded-full shadow-lg hover:bg-indigo-700 transition-colors flex items-center justify-center group"
          aria-label="View cart"
        >
          <ShoppingCart size={24} />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300">
            View Cart
          </span>
        </Link>
      </div>
    </div>
  )
}