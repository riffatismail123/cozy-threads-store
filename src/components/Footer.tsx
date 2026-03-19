'use client'

import Link from 'next/link'
import { Twitter, MapPin, Mail, Phone, Heart } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-bold bg-linear-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent mb-4">
              CozyThreads
            </h3>
            <p className="text-gray-400 mb-4">
              Premium bedding for a cozy and comfortable sleep experience.
            </p>
            <p className="text-gray-400 flex items-center">
              <Heart size={16} className="text-pink-500 mr-2" />
              Created with love by Riffat Ismail
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-gray-400 hover:text-white transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-gray-400 hover:text-white transition-colors">
                  Admin
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-indigo-400 shrink-0 mt-1" />
                <span className="text-gray-400">
                  Tehsil Chowk, Chiniot<br />
                  Punjab, Pakistan
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={20} className="text-indigo-400 shrink-0" />
                <span className="text-gray-400">+92 300 1234567</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={20} className="text-indigo-400 shrink-0" />
                <span className="text-gray-400">+92 321 7654321</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={20} className="text-indigo-400 shrink-0" />
                <span className="text-gray-400">info@cozythreads.com</span>
              </li>
            </ul>
          </div>

          {/* Social & Map */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4 mb-6">
              <a
                href="https://twitter.com/cozythreads"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 p-2 rounded-lg hover:bg-indigo-600 transition-colors"
                aria-label="Follow us on Twitter"
              >
                <Twitter size={20} />
              </a>
            </div>
            
            {/* Location Map */}
            <div className="bg-gray-800 rounded-lg p-3">
              <h5 className="text-sm font-medium mb-2">Our Location</h5>
              <div className="aspect-video bg-gray-700 rounded-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3403.123456789!2d72.9789!3d31.7200!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDQzJzEyLjAiTiA3MsKwNTgnNDQuMCJF!5e0!3m2!1sen!2s!4v1234567890"
                  width="100%"
                  height="100%"
                  className="border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="CozyThreads Location - Tehsil Chowk, Chiniot"
                  aria-label="Google Maps showing our location at Tehsil Chowk, Chiniot"
                />
              </div>
              <p className="text-xs text-gray-400 mt-2">
                Tehsil Chowk, Chiniot - Visit us today!
              </p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © {currentYear} CozyThreads by Riffat Ismail. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}