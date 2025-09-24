import React from 'react'
import { Heart, Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      name: 'Facebook',
      icon: Facebook,
      url: 'https://facebook.com/handofgiving',
      color: 'hover:text-blue-600 hover:bg-blue-50'
    },
    {
      name: 'Twitter',
      icon: Twitter,
      url: 'https://twitter.com/handofgiving',
      color: 'hover:text-blue-400 hover:bg-blue-50'
    },
    {
      name: 'Instagram',
      icon: Instagram,
      url: 'https://instagram.com/handofgiving',
      color: 'hover:text-pink-600 hover:bg-pink-50'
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
      <div className="container-responsive py-8 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* About Section */}
          <div className="space-y-4 sm:space-y-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-charity-green-100 rounded-full">
                <Heart className="h-6 w-6 text-charity-green-600" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-charity-green-700">Hand of Giving</h3>
            </div>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Dedicated to providing relief and support to those in need. 
              Together, we can make a meaningful difference in people's lives 
              and build stronger, more compassionate communities.
            </p>
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-500">
              <span className="bg-gray-100 px-2 py-1 rounded">Registered Charity</span>
              <span>•</span>
              <span>Tax ID: 12-3456789</span>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-4 sm:space-y-6">
            <h3 className="text-lg sm:text-xl font-semibold text-charity-green-700">Contact Us</h3>
            <div className="space-y-3 sm:space-y-4">
              {contactInfo.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="flex items-center space-x-3 text-gray-600 hover:text-charity-green-600 transition-colors duration-200 group"
                >
                  <div className="p-2 bg-gray-100 rounded-full group-hover:bg-charity-green-100 transition-colors duration-200">
                    <item.icon className="h-4 w-4 flex-shrink-0" />
                  </div>
                  <span className="text-sm sm:text-base">{item.text}</span>
                </a>
              ))}
            </div>
            
            {/* Office Hours */}
            <div className="pt-4 border-t border-green-100">
              <h4 className="text-sm sm:text-base font-semibold text-charity-green-700 mb-3">Office Hours</h4>
              <div className="text-xs sm:text-sm text-gray-600 space-y-1">
                <div className="flex justify-between">
                  <span>Monday - Friday:</span>
                  <span>9:00 AM - 5:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday:</span>
                  <span>10:00 AM - 2:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday:</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Social Media & Quick Links */}
          <div className="space-y-4 sm:space-y-6 md:col-span-2 lg:col-span-1">
            <h3 className="text-lg sm:text-xl font-semibold text-charity-green-700">Connect With Us</h3>
            
            {/* Social Media Links */}
            <div className="flex space-x-3 sm:space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-full bg-white border border-gray-200 text-gray-600 ${social.color} transition-all duration-200 hover:shadow-md hover:scale-105`}
                  aria-label={`Follow us on ${social.name}`}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>

            {/* Quick Links */}
            <div className="space-y-3 sm:space-y-4">
              <h4 className="text-sm sm:text-base font-semibold text-charity-green-700">Quick Links</h4>
              <div className="grid grid-cols-2 gap-2">
                {[
                  'About Our Mission',
                  'How We Help',
                  'Volunteer Opportunities',
                  'Donate Now',
                  'Privacy Policy',
                  'Contact Support'
                ].map((link, index) => (
                  <a 
                    key={index}
                    href="#" 
                    className="text-xs sm:text-sm text-gray-600 hover:text-charity-green-600 transition-colors duration-200 hover:underline"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="pt-4 border-t border-green-100">
              <h4 className="text-sm sm:text-base font-semibold text-charity-green-700 mb-2">Stay Updated</h4>
              <p className="text-xs sm:text-sm text-gray-600 mb-3">
                Subscribe to our newsletter for updates on relief programs and community initiatives.
              </p>
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-charity-green-500 focus:border-transparent"
                />
                <button className="px-4 py-2 bg-charity-green-600 text-white text-sm rounded-md hover:bg-charity-green-700 transition-colors duration-200 whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-green-100">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4 text-xs sm:text-sm text-gray-600">
              <span>© {currentYear} Hand of Giving. All rights reserved.</span>
              <div className="hidden sm:block">•</div>
              <span>Making a difference together</span>
            </div>
            
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm">
              <a href="#" className="text-gray-600 hover:text-charity-green-600 transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-600 hover:text-charity-green-600 transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="text-gray-600 hover:text-charity-green-600 transition-colors duration-200">
                Accessibility
              </a>
            </div>
          </div>
          
          {/* Charity Verification */}
          <div className="mt-6 text-center">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-charity-green-50 rounded-full border border-charity-green-200">
              <div className="h-2 w-2 bg-charity-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs sm:text-sm text-charity-green-700 font-medium">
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
