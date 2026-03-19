'use client'

import { useState, useEffect } from 'react'
import { Shield, LogOut, Package, ShoppingCart, Users, DollarSign, Plus, Trash2, Edit, Save, X } from 'lucide-react'

interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  imageUrl: string
  source: 'local' | 'database'
}

const ADMIN_EMAIL = process.env.NEXT_PUBLIC_ADMIN_EMAIL || 'admin@cozythreads.com'
const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'admin123'

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [products, setProducts] = useState<Product[]>([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: '',
    category: 'BLANKET',
    imageUrl: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })
  const [apiError, setApiError] = useState('')

  // Load products on mount
  useEffect(() => {
    if (isAuthenticated) {
      loadProducts()
    }
  }, [isAuthenticated])

  const loadProducts = async () => {
    setIsLoading(true)
    setApiError('')
    
    try {
      // Load from localStorage
      const localProducts = localStorage.getItem('products')
      const parsedLocal = localProducts ? JSON.parse(localProducts) : []
      
      // Load from database via API
      let dbProductsArray: any[] = []
      
      try {
        const response = await fetch('/api/products')
        
        if (!response.ok) {
          throw new Error(`API error: ${response.status}`)
        }
        
        const data = await response.json()
        
        // Check if data is an array
        if (Array.isArray(data)) {
          dbProductsArray = data
        } else if (data && typeof data === 'object') {
          // If it's an object with a data property that's an array
          if (data.data && Array.isArray(data.data)) {
            dbProductsArray = data.data
          } else {
            console.warn('API response is not an array:', data)
            dbProductsArray = []
          }
        } else {
          dbProductsArray = []
        }
      } catch (error) {
        console.error('Error fetching from database:', error)
        setApiError('Database connection failed. Showing local products only.')
        dbProductsArray = []
      }
      
      // Combine both sources with source labels
      const allProducts: Product[] = [
        ...dbProductsArray.map((p: any) => ({ 
          ...p, 
          source: 'database' as const,
          // Ensure required fields exist
          id: p.id || `db_${Date.now()}`,
          name: p.name || 'Unnamed Product',
          description: p.description || '',
          price: p.price || 0,
          category: p.category || 'BLANKET',
          imageUrl: p.imageUrl || 'https://via.placeholder.com/300'
        })),
        ...parsedLocal.map((p: any) => ({ 
          ...p, 
          source: 'local' as const 
        }))
      ]
      
      setProducts(allProducts)
    } catch (error) {
      console.error('Error loading products:', error)
      setMessage({ type: 'error', text: 'Failed to load products' })
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      setIsAuthenticated(true)
      setError('')
      setMessage({ type: 'success', text: 'Login successful!' })
      setTimeout(() => setMessage({ type: '', text: '' }), 3000)
    } else {
      setError('Invalid credentials')
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setEmail('')
    setPassword('')
    setProducts([])
  }

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    try {
      const productData = {
        name: newProduct.name,
        description: newProduct.description,
        price: parseFloat(newProduct.price),
        category: newProduct.category,
        imageUrl: newProduct.imageUrl || 'https://via.placeholder.com/300'
      }

      // Try to save to database first
      try {
        const response = await fetch('/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(productData)
        })

        if (response.ok) {
          setMessage({ type: 'success', text: 'Product added to database!' })
        } else {
          // If database fails, save to localStorage
          throw new Error('Database save failed')
        }
      } catch (dbError) {
        // Save to localStorage as fallback
        const localProduct = {
          ...productData,
          id: `local_${Date.now()}`,
        }
        
        const existingLocal = localStorage.getItem('products')
        const updatedLocal = existingLocal 
          ? [...JSON.parse(existingLocal), localProduct]
          : [localProduct]
        
        localStorage.setItem('products', JSON.stringify(updatedLocal))
        setMessage({ type: 'info', text: 'Product saved to local storage' })
      }
      
      // Reload products
      await loadProducts()
      
      // Reset form
      setShowAddForm(false)
      setNewProduct({ name: '', description: '', price: '', category: 'BLANKET', imageUrl: '' })
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to add product' })
    } finally {
      setIsLoading(false)
      setTimeout(() => setMessage({ type: '', text: '' }), 3000)
    }
  }

  const handleDeleteProduct = async (product: Product) => {
    if (!confirm(`Are you sure you want to delete ${product.name}?`)) return

    setIsLoading(true)
    
    try {
      if (product.source === 'database') {
        // Delete from database
        const response = await fetch(`/api/products/${product.id}`, {
          method: 'DELETE'
        })
        
        if (response.ok) {
          setMessage({ type: 'success', text: 'Product deleted from database' })
        } else {
          throw new Error('Database delete failed')
        }
      } else {
        // Delete from localStorage
        const localProducts = localStorage.getItem('products')
        if (localProducts) {
          const parsed = JSON.parse(localProducts)
          const filtered = parsed.filter((p: any) => p.id !== product.id)
          localStorage.setItem('products', JSON.stringify(filtered))
          setMessage({ type: 'success', text: 'Product deleted from local storage' })
        }
      }
      
      // Reload products
      await loadProducts()
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to delete product' })
    } finally {
      setIsLoading(false)
      setTimeout(() => setMessage({ type: '', text: '' }), 3000)
    }
  }

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product)
    setNewProduct({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      category: product.category,
      imageUrl: product.imageUrl
    })
  }

  const handleUpdateProduct = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingProduct) return
    
    setIsLoading(true)
    
    try {
      const updatedData = {
        name: newProduct.name,
        description: newProduct.description,
        price: parseFloat(newProduct.price),
        category: newProduct.category,
        imageUrl: newProduct.imageUrl
      }

      if (editingProduct.source === 'database') {
        // Update in database
        const response = await fetch(`/api/products/${editingProduct.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updatedData)
        })
        
        if (response.ok) {
          setMessage({ type: 'success', text: 'Product updated in database' })
        } else {
          throw new Error('Database update failed')
        }
      } else {
        // Update in localStorage
        const localProducts = localStorage.getItem('products')
        if (localProducts) {
          const parsed = JSON.parse(localProducts)
          const updated = parsed.map((p: any) => 
            p.id === editingProduct.id ? { ...p, ...updatedData } : p
          )
          localStorage.setItem('products', JSON.stringify(updated))
          setMessage({ type: 'success', text: 'Product updated in local storage' })
        }
      }
      
      // Reload products
      await loadProducts()
      
      // Reset form
      setEditingProduct(null)
      setNewProduct({ name: '', description: '', price: '', category: 'BLANKET', imageUrl: '' })
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to update product' })
    } finally {
      setIsLoading(false)
      setTimeout(() => setMessage({ type: '', text: '' }), 3000)
    }
  }

  const cancelEdit = () => {
    setEditingProduct(null)
    setNewProduct({ name: '', description: '', price: '', category: 'BLANKET', imageUrl: '' })
  }

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg p-8">
          <div className="text-center mb-8">
            <Shield size={48} className="mx-auto text-indigo-600 mb-4" aria-hidden="true" />
            <h1 className="text-2xl font-bold">Admin Login</h1>
            <p className="text-gray-600">Please login to access the dashboard</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Enter your email"
                required
              />
            </div>
            
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Enter your password"
                required
              />
            </div>
            
            {error && (
              <p className="text-red-600 text-sm" role="alert">
                {error}
              </p>
            )}
            
            <button 
              type="submit" 
              className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-gray-600">Welcome back, Admin</p>
        </div>
        <div className="flex gap-4">
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2"
            aria-label={showAddForm ? "Cancel adding product" : "Add new product"}
          >
            <Plus size={20} aria-hidden="true" />
            {showAddForm ? 'Cancel' : 'Add Product'}
          </button>
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
            aria-label="Logout from admin panel"
          >
            <LogOut size={20} aria-hidden="true" />
            Logout
          </button>
        </div>
      </div>

      {/* Messages */}
      {message.text && (
        <div className={`mb-4 p-4 rounded-lg ${
          message.type === 'success' ? 'bg-green-100 text-green-700' :
          message.type === 'error' ? 'bg-red-100 text-red-700' :
          'bg-blue-100 text-blue-700'
        }`} role="alert">
          {message.text}
        </div>
      )}

      {apiError && (
        <div className="mb-4 p-4 bg-yellow-100 text-yellow-700 rounded-lg" role="alert">
          {apiError}
        </div>
      )}

      {/* Add/Edit Product Form */}
      {(showAddForm || editingProduct) && (
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">
            {editingProduct ? 'Edit Product' : 'Add New Product'}
          </h2>
          
          <form onSubmit={editingProduct ? handleUpdateProduct : handleAddProduct} className="space-y-4">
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
                disabled={isLoading}
                className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50"
              >
                {isLoading ? 'Saving...' : (editingProduct ? 'Update Product' : 'Add Product')}
              </button>
              
              {editingProduct && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      )}

      {/* Products List */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Manage Products</h2>
        
        {isLoading ? (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-indigo-600 border-t-transparent"></div>
            <p className="mt-2 text-gray-600">Loading products...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No products found. Add your first product!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left">Image</th>
                  <th className="px-4 py-2 text-left">Name</th>
                  <th className="px-4 py-2 text-left">Category</th>
                  <th className="px-4 py-2 text-left">Price</th>
                  <th className="px-4 py-2 text-left">Source</th>
                  <th className="px-4 py-2 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-2">
                      <div className="w-12 h-12 bg-gray-200 rounded-lg overflow-hidden">
                        {product.imageUrl && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img 
                            src={product.imageUrl} 
                            alt={product.name} 
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300'
                            }}
                          />
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-2 font-medium">{product.name}</td>
                    <td className="px-4 py-2">{product.category}</td>
                    <td className="px-4 py-2">${product.price.toFixed(2)}</td>
                    <td className="px-4 py-2">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        product.source === 'database' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {product.source}
                      </span>
                    </td>
                    <td className="px-4 py-2">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditProduct(product)}
                          className="text-blue-600 hover:text-blue-700 p-1"
                          title={`Edit ${product.name}`}
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(product)}
                          className="text-red-600 hover:text-red-700 p-1"
                          title={`Delete ${product.name}`}
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}