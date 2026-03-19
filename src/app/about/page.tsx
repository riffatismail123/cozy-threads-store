// src/app/about/page.tsx
import Image from 'next/image'
import { Heart, Shield, Truck, Clock } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="container-custom py-12">
      <h1 className="text-4xl font-bold text-center mb-12">About CozyThreads</h1>
      
     <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
  <div className="text-center max-w-xl mx-auto">
    
    <h2 className="text-2xl font-semibold mb-4">
      Our Story
    </h2>

    <p className="text-gray-600 mb-4">
      Founded by Riffat Ismail, Cozy Threads was designed from a passion for creating
      the perfect sleeping experience. We believe that everyone deserves to wrap
      themselves in comfort and luxury every night.
    </p>

    <p className="text-gray-600">
      Our journey began in Chiniot, where we discovered the finest materials and
      craftsmanship. Today, we bring that same quality to your home, ensuring
      every product meets our high standards of comfort and durability.
    </p>

  </div>

        <div className="bg-linear-to-br from-indigo-200 to-pink-200 h-64 rounded-xl" />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
        {[
          { icon: Heart, title: 'Quality First', desc: 'Premium materials only' },
          { icon: Shield, title: 'Sustainable', desc: 'Eco-friendly practices' },
          { icon: Truck, title: 'Fast Delivery', desc: 'Free shipping over $50' },
          { icon: Clock, title: '24/7 Support', desc: 'Always here to help' },
        ].map((item, index) => {
          const Icon = item.icon
          return (
            <div key={index} className="text-center">
              <div className="inline-block p-3 bg-indigo-100 rounded-full text-indigo-600 mb-4">
                <Icon size={32} />
              </div>
              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}