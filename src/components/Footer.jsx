import React from 'react'
import { Heart, Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      name: 'Facebook',
      icon: Facebook,
      url: 'https://facebook.com/handofgiving',
      color: 'hover:text-blue-600'
    },
    {
      name: 'Twitter',
      icon: Twitter,
      url: 'https://twitter.com/handofgiving',
      color: 'hover:text-blue-400'
    },
    {
      name: 'Instagram',
      icon: Instagram,
      url: 'https://instagram.com/handofgiving',
      color: 'hover:text-pink-600'
    }
  ]

  const contactInfo = [
    {
      icon: Mail,
      text: 'info@handofgiving.org',
      href: 'mailto:info@handofgiving.org'
    },
    {
      icon: Phone,
      text: '+1 (555) 123-4567',
      href: 'tel:+15551234567'
    },
    {
      icon: MapPin,
      text: '123 Charity Street, Hope City',
      href: '#'
    }
  ]

  return (
    <footer className="bg-gradient-to-r from-green-50 to-white border-t border-green-100 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Heart className="h-6 w-6 text-green-600" />
              <h3 className="text-lg font-semibold text-green-700">Hand of Giving</h3>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              Dedicated to providing relief and support to those in need. 
              Together, we can make a meaningful difference in people's lives 
              and build stronger, more compassionate communities.
            </p>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <span>Registered Charity</span>
              <span>•</span>
              <span>Tax ID: 12-3456789</span>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-green-700">Contact Us</h3>
            <div className="space-y-3">
              {contactInfo.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="flex items-center space-x-3 text-gray-600 hover:text-green-600 transition-colors duration-200"
                >
                  <item.icon className="h-4 w-4 flex-shrink-0" />
                  <span className="text-sm">{item.text}</span>
                </a>
              ))}
            </div>
            
            {/* Office Hours */}
            <div className="pt-2 border-t border-green-100">
              <h4 className="text-sm font-medium text-green-700 mb-2">Office Hours</h4>
              <div className="text-sm text-gray-600 space-y-1">
                <div>Monday - Friday: 9:00 AM - 5:00 PM</div>
                <div>Saturday: 10:00 AM - 2:00 PM</div>
                <div>Sunday: Closed</div>
              </div>
            </div>
          </div>

          {/* Social Media & Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-green-700">Connect With Us</h3>
            
            {/* Social Media Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2 rounded-full bg-white border border-gray-200 text-gray-600 ${social.color} transition-all duration-200 hover:shadow-md hover:scale-105`}
                  aria-label={`Follow us on ${social.name}`}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>

            {/* Quick Links */}
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-green-700">Quick Links</h4>
              <div className="space-y-1">
                <a href="#" className="block text-sm text-gray-600 hover:text-green-600 transition-colors">
                  About Our Mission
                </a>
                <a href="#" className="block text-sm text-gray-600 hover:text-green-600 transition-colors">
                  How We Help
                </a>
                <a href="#" className="block text-sm text-gray-600 hover:text-green-600 transition-colors">
                  Volunteer Opportunities
                </a>
                <a href="#" className="block text-sm text-gray-600 hover:text-green-600 transition-colors">
                  Donate Now
                </a>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="pt-2 border-t border-green-100">
              <h4 className="text-sm font-medium text-green-700 mb-2">Stay Updated</h4>
              <p className="text-xs text-gray-600 mb-3">
                Subscribe to our newsletter for updates on relief programs and community initiatives.
              </p>
              <div className="flex space-x-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <button className="px-4 py-2 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-6 border-t border-green-100">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <span>© {currentYear} Hand of Giving. All rights reserved.</span>
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <a href="#" className="text-gray-600 hover:text-green-600 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-600 hover:text-green-600 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-600 hover:text-green-600 transition-colors">
                Accessibility
              </a>
            </div>
          </div>
          
          {/* Charity Verification */}
          <div className="mt-4 text-center">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-green-50 rounded-full">
              <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-green-700 font-medium">
                Verified Charity Organization
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
