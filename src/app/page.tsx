import Link from 'next/link'
import { ArrowRight, Sparkles, Truck, Shield, Heart, Star, Wallet } from 'lucide-react'
import CategorySection from '@/components/CategorySection'

export default function Home() {
  const features = [
    { icon: Truck, title: 'Free Shipping', description: 'On orders above $50', color: 'from-blue-500 to-cyan-500' },
    { icon: Shield, title: 'Premium Quality', description: '100% satisfaction guaranteed', color: 'from-green-500 to-emerald-500' },
    { icon: Heart, title: 'Eco-Friendly', description: 'Sustainable materials', color: 'from-pink-500 to-rose-500' },
    { icon: Wallet, title: 'Easy Returns', description: '30-day return policy', color: 'from-purple-500 to-indigo-500' },
  ]

  const testimonials = [
    { name: 'Sarah Khan', rating: 5, text: 'Best quality blankets I have ever bought!', location: 'Lahore' },
    { name: 'Ahmed Ali', rating: 5, text: 'The comforters are so soft and warm. Highly recommended!', location: 'Karachi' },
    { name: 'Fatima Zaidi', rating: 5, text: 'Excellent customer service and fast delivery.', location: 'Islamabad' },
  ]

  const specialOffers = [
    { 
      title: 'Buy 2 Get 1 Free', 
      description: 'On all pillow covers', 
      discount: '33% off', 
      color: 'from-red-500 to-pink-500',
      bgColor: 'bg-red-50',
      icon: '🪡',
      gradientClass: 'bg-red-pink-gradient'
    },
    { 
      title: 'Summer Sale', 
      description: 'Up to 40% off on bedsheets', 
      discount: '40% off', 
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-50',
      icon: '🛏️',
      gradientClass: 'bg-yellow-orange-gradient'
    },
    { 
      title: 'Bundle Deal', 
      description: 'Comforter + Sheets set', 
      discount: '25% off', 
      color: 'from-green-500 to-teal-500',
      bgColor: 'bg-green-50',
      icon: '☁️',
      gradientClass: 'bg-green-emerald-gradient'
    },
  ]

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section with Background Pattern */}
      <section className="relative bg-linear-to-br from-indigo-900 via-purple-900 to-pink-900 text-white overflow-hidden min-h-150 flex items-center">
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-20 bg-pattern"></div>
        
        {/* Floating circles */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-40 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-20 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
              {/* Badge with better contrast */}
              <div className="inline-flex items-center bg-white/20 backdrop-blur-md px-4 py-2 rounded-full mb-6 border border-white/30">
                <Sparkles className="w-4 h-4 mr-2 text-yellow-300" />
                <span className="text-sm font-medium text-white">Premium Quality Bedding</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Wrap Yourself in{' '}
                <span className="bg-linear-to-r from-yellow-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
                  Comfort
                </span>
              </h1>
              
              <p className="text-xl mb-8 text-gray-100 max-w-lg mx-auto md:mx-0">
                Discover our premium collection of handcrafted blankets, quilts, and comforters for the ultimate cozy experience.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Link
                  href="/products"
                  className="group bg-white text-indigo-900 px-8 py-4 rounded-full font-semibold hover:bg-opacity-90 transition-all transform hover:scale-105 inline-flex items-center justify-center shadow-lg"
                >
                  Shop Now
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Link>
                
                <Link
                  href="/about"
                  className="group border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-all inline-flex items-center justify-center backdrop-blur-sm"
                >
                  Learn More
                </Link>
              </div>
              
              {/* Trust badges */}
              <div className="flex gap-8 mt-12 justify-center md:justify-start">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white">10k+</div>
                  <div className="text-sm text-gray-200">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white">500+</div>
                  <div className="text-sm text-gray-200">Products</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white">4.9</div>
                  <div className="text-sm text-gray-200">Customer Rating</div>
                </div>
              </div>
            </div>
            
            {/* Hero Image/Graphic */}
            <div className="hidden md:block relative">
              <div className="relative w-full h-112.5">
                {/* Decorative circles */}
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-linear-to-br from-yellow-400 to-pink-400 rounded-full opacity-30 blur-2xl"></div>
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-linear-to-br from-blue-400 to-purple-400 rounded-full opacity-30 blur-2xl"></div>
                
                {/* Main card */}
                <div className="absolute inset-0 bg-white/10 backdrop-blur-sm rounded-3xl border border-white/20 shadow-2xl overflow-hidden">
                  <div className="p-8 h-full flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-white/80 text-sm">Winter Collection 2026</span>
                      <div className="flex gap-1">
                        <Star className="text-yellow-400 fill-current" size={16} />
                        <Star className="text-yellow-400 fill-current" size={16} />
                        <Star className="text-yellow-400 fill-current" size={16} />
                        <Star className="text-yellow-400 fill-current" size={16} />
                        <Star className="text-yellow-400 fill-current" size={16} />
                      </div>
                    </div>
                    
                    <h3 className="text-3xl font-bold text-white mb-2">Cozy Comfort</h3>
                    <p className="text-white/80 mb-6">Premium wool blankets starting at <span className="text-white font-bold">$49.99</span></p>
                    
                    {/* Product showcase - Using custom gradient classes */}
                    <div className="grid grid-cols-2 gap-4 mt-auto">
                      <div className="bg-red-pink-gradient rounded-xl p-4 text-center">
                        <span className="text-3xl mb-2 block">🛏️</span>
                        <span className="text-white text-sm font-medium">Blankets</span>
                      </div>
                      <div className="bg-blue-cyan-gradient rounded-xl p-4 text-center">
                        <span className="text-3xl mb-2 block">🧵</span>
                        <span className="text-white text-sm font-medium">Quilts</span>
                      </div>
                      <div className="bg-green-emerald-gradient rounded-xl p-4 text-center">
                        <span className="text-3xl mb-2 block">☁️</span>
                        <span className="text-white text-sm font-medium">Comforters</span>
                      </div>
                      <div className="bg-purple-indigo-gradient rounded-xl p-4 text-center">
                        <span className="text-3xl mb-2 block">🛌</span>
                        <span className="text-white text-sm font-medium">Bedsheets</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group relative bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className={`absolute inset-0 bg-linear-to-br ${feature.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`}></div>
                <div className={`inline-flex p-4 bg-linear-to-br ${feature.color} rounded-xl text-gray-600 mb-4 shadow-lg`}>
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Category Section */}
      <CategorySection />

      {/* Special Offers with Images */}
      <section className="bg-linear-to-br from-gray-50 to-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Special Offers</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Don't miss out on these amazing deals
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {specialOffers.map((offer, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition-all duration-300 hover:shadow-2xl"
              >
                {/* Image Container with Gradient Overlay */}
                <div className={`relative h-48 ${offer.bgColor} overflow-hidden`}>
                  <div className={`absolute inset-0 bg-linear-to-br ${offer.color} opacity-20 group-hover:opacity-30 transition-opacity`}></div>
                  
                  {/* Decorative pattern */}
                  <div className="absolute inset-0 opacity-10 offer-pattern"></div>
                  
                  {/* Product icons */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-7xl transform group-hover:scale-110 transition-transform">
                      {offer.icon}
                    </div>
                  </div>
                  
                  {/* Discount Badge */}
                  <div className={`absolute top-4 right-4 bg-linear-to-br ${offer.color} text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg`}>
                    {offer.discount}
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-gray-800">{offer.title}</h3>
                  <p className="text-gray-600 mb-4">{offer.description}</p>
                  
                  {/* Features */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                      Limited Time
                    </span>
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                      Best Seller
                    </span>
                  </div>
                  
                  <Link
                    href="/products"
                    className="inline-flex items-center text-indigo-600 font-semibold hover:text-indigo-700 group/link"
                  >
                    Shop Now 
                    <ArrowRight size={16} className="ml-1 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">What Our Customers Say</h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Real reviews from happy customers
        </p>
        
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg p-8 relative hover:shadow-xl transition-shadow">
              <div className="absolute top-0 right-0 text-6xl text-indigo-100">"</div>
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 fill-current" size={18} />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic relative z-10">{testimonial.text}</p>
              <div>
                <p className="font-bold text-gray-800">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-linear-to-br from-indigo-600 via-purple-600 to-pink-600 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Stay Updated</h2>
          <p className="text-xl mb-8 text-white/90">
            Subscribe to get special offers, free giveaways, and exclusive deals.
          </p>
          
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-white shadow-lg"
              aria-label="Email address for newsletter"
              title="Enter your email to subscribe"
            />
            <button
              type="submit"
              className="bg-white text-indigo-600 px-8 py-4 rounded-full font-semibold hover:bg-opacity-90 transition-all transform hover:scale-105 shadow-lg"
              aria-label="Subscribe to newsletter"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}