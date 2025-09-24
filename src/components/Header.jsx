import React from 'react'
import { Button } from './ui/button'
import { Heart, Menu, X } from 'lucide-react'
import logo from '../assets/logo.png'

const Header = ({ showAdminButton = false, onAdminClick, isAdminView = false, onBackClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)

  return (
    <header className="bg-white shadow-sm border-b border-green-100 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center space-x-4">
            <img 
              src={logo} 
              alt="Hand of Giving Logo" 
              className="h-12 w-12 object-contain"
            />
            <div>
              <h1 className="text-xl font-bold text-green-700">Hand of Giving</h1>
              <p className="text-sm text-gray-600 hidden sm:block">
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
                className="border-green-600 text-green-600 hover:bg-green-50"
              >
                Back to Form
              </Button>
            ) : (
              <>
                {showAdminButton && (
                  <Button 
                    onClick={onAdminClick}
                    variant="outline"
                    className="border-green-600 text-green-600 hover:bg-green-50"
                  >
                    Admin Dashboard
                  </Button>
                )}
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Heart className="h-4 w-4 text-red-500" />
                  <span>Making a difference together</span>
                </div>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-green-100">
            <div className="space-y-3">
              {isAdminView ? (
                <Button 
                  onClick={() => {
                    onBackClick()
                    setMobileMenuOpen(false)
                  }}
                  variant="outline"
                  className="w-full border-green-600 text-green-600 hover:bg-green-50"
                >
                  Back to Form
                </Button>
              ) : (
                <>
                  {showAdminButton && (
                    <Button 
                      onClick={() => {
                        onAdminClick()
                        setMobileMenuOpen(false)
                      }}
                      variant="outline"
                      className="w-full border-green-600 text-green-600 hover:bg-green-50"
                    >
                      Admin Dashboard
                    </Button>
                  )}
                  <div className="flex items-center justify-center space-x-2 text-sm text-gray-600 py-2">
                    <Heart className="h-4 w-4 text-red-500" />
                    <span>Making a difference together</span>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
