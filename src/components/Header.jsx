import React from 'react'
import { Button } from './ui/button'
import { Heart, Menu, X } from 'lucide-react'
import logo from '../assets/logo.png'

const Header = ({ showAdminButton = false, onAdminClick, isAdminView = false, onBackClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)

  return (
    <header className="bg-white shadow-sm border-b border-green-100 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
      <div className="container-responsive py-3 sm:py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            <div className="flex-shrink-0">
              <img 
                src={logo} 
                alt="Hand of Giving Logo" 
                className="h-10 w-10 sm:h-12 sm:w-12 object-contain"
              />
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="text-lg sm:text-xl font-bold text-charity-green-700 truncate">
                Hand of Giving
              </h1>
              <p className="text-xs sm:text-sm text-gray-600 hidden sm:block truncate">
                {isAdminView ? 'Admin Dashboard' : 'Relief Program Application'}
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {isAdminView ? (
              <Button 
                onClick={onBackClick}
                variant="outline"
                className="border-charity-green-600 text-charity-green-600 hover:bg-charity-green-50 hover:border-charity-green-700 transition-all duration-200"
              >
                Back to Form
              </Button>
            ) : (
              <div className="flex items-center space-x-4">
                {showAdminButton && (
                  <Button 
                    onClick={onAdminClick}
                    variant="outline"
                    className="border-charity-green-600 text-charity-green-600 hover:bg-charity-green-50 hover:border-charity-green-700 transition-all duration-200"
                  >
                    Admin Dashboard
                  </Button>
                )}
                <div className="flex items-center space-x-2 text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-full">
                  <Heart className="h-4 w-4 text-red-500 animate-pulse" />
                  <span className="font-medium">Making a difference together</span>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden p-2 hover:bg-charity-green-50 transition-colors duration-200"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5 text-charity-green-600" />
            ) : (
              <Menu className="h-5 w-5 text-charity-green-600" />
            )}
          </Button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-green-100 animate-slide-up">
            <div className="space-y-3">
              {isAdminView ? (
                <Button 
                  onClick={() => {
                    onBackClick()
                    setMobileMenuOpen(false)
                  }}
                  variant="outline"
                  className="w-full border-charity-green-600 text-charity-green-600 hover:bg-charity-green-50 hover:border-charity-green-700 transition-all duration-200"
                >
                  Back to Form
                </Button>
              ) : (
                <div className="space-y-3">
                  {showAdminButton && (
                    <Button 
                      onClick={() => {
                        onAdminClick()
                        setMobileMenuOpen(false)
                      }}
                      variant="outline"
                      className="w-full border-charity-green-600 text-charity-green-600 hover:bg-charity-green-50 hover:border-charity-green-700 transition-all duration-200"
                    >
                      Admin Dashboard
                    </Button>
                  )}
                  <div className="flex items-center justify-center space-x-2 text-sm text-gray-600 bg-gray-50 px-3 py-3 rounded-lg">
                    <Heart className="h-4 w-4 text-red-500 animate-pulse" />
                    <span className="font-medium">Making a difference together</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
