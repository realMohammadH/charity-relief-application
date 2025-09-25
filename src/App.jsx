import React, { useState } from 'react'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import './App.css'

import Header from './components/Header'
import Footer from './components/Footer'
import ReliefApplicationForm from './components/ReliefApplicationForm'
import AdminDashboard from './components/AdminDashboard'

function App() {
  const [currentView, setCurrentView] = useState('form') // 'form' or 'admin'

  const handleAdminClick = () => {
    setCurrentView('admin')
  }

  const handleBackToForm = () => {
    setCurrentView('form')
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-charity-green-50 via-white to-charity-green-50">
      <Header 
        showAdminButton={currentView === 'form'}
        onAdminClick={handleAdminClick}
        isAdminView={currentView === 'admin'}
        onBackClick={handleBackToForm}
      />
      
      <main className="flex-1">
        {currentView === 'form' ? (
          <div className="container-responsive py-8 lg:py-12">
            {/* Hero Section */}
            <div className="text-center space-y-6 mb-12 lg:mb-16 animate-fade-in">
              <div className="space-y-4">
                <h2 className="heading-responsive font-bold text-charity-green-700 leading-tight">
                  Relief Program Application
                </h2>
                <p className="text-responsive text-gray-600 max-w-3xl mx-auto leading-relaxed">
                  We're here to help those in need during difficult times. 
                  Please fill out this application form to apply for our relief program. 
                  All information will be kept confidential and used solely for program evaluation.
                </p>
              </div>
              
              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 lg:gap-8 mt-8">
                <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm border border-charity-green-100">
                  <div className="w-3 h-3 bg-charity-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-gray-700">Secure & Confidential</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm border border-charity-green-100">
                  <div className="w-3 h-3 bg-charity-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-gray-700">Fast Processing</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm border border-charity-green-100">
                  <div className="w-3 h-3 bg-charity-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-gray-700">Free Support</span>
                </div>
              </div>
            </div>

            {/* Application Form */}
            <div className="animate-slide-up">
              <ReliefApplicationForm />
            </div>

            {/* Process Steps */}
            <div className="mt-16 lg:mt-20">
              <div className="text-center mb-12">
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-charity-green-700 mb-4">
                  How It Works
                </h3>
                <p className="text-responsive text-gray-600 max-w-2xl mx-auto">
                  Our simple three-step process ensures your application is handled efficiently and with care.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    step: "1",
                    title: "Submit Application",
                    description: "Fill out the form with your accurate information and upload required documents.",
                    icon: "📝"
                  },
                  {
                    step: "2", 
                    title: "Review Process",
                    description: "Our team will carefully review your application and verify the provided information.",
                    icon: "🔍"
                  },
                  {
                    step: "3",
                    title: "Receive Support", 
                    description: "If approved, you'll be contacted with details about the relief assistance available.",
                    icon: "🤝"
                  }
                ].map((item, index) => (
                  <div 
                    key={index}
                    className="card-charity-hover p-8 text-center group"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-200">
                      {item.icon}
                    </div>
                    <div className="w-14 h-14 bg-charity-green-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-charity-green-200 transition-colors duration-200">
                      <span className="text-charity-green-700 font-bold text-xl">{item.step}</span>
                    </div>
                    <h4 className="text-xl font-semibold text-charity-green-700 mb-3">
                      {item.title}
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Important Notice */}
            <div className="mt-16 lg:mt-20">
              <div className="card-charity p-8 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 text-xl">ℹ️</span>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-semibold text-blue-800 mb-4">
                      Important Information
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-blue-700">
                      <div className="flex items-start space-x-2">
                        <span className="text-blue-500 mt-1">•</span>
                        <span>Applications are processed in the order they are received</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <span className="text-blue-500 mt-1">•</span>
                        <span>All information provided must be accurate and truthful</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <span className="text-blue-500 mt-1">•</span>
                        <span>Supporting documents are required for verification</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <span className="text-blue-500 mt-1">•</span>
                        <span>You will be contacted within 5-7 business days</span>
                      </div>
                      <div className="flex items-start space-x-2 sm:col-span-2">
                        <span className="text-blue-500 mt-1">•</span>
                        <span>Only one application per household/device is allowed</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="animate-fade-in">
            <AdminDashboard />
          </div>
        )}
      </main>
      
      <Footer />
      
      {/* Toast Notifications */}
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        className="mt-16"
        toastClassName="!bg-white !text-gray-800 !rounded-lg !shadow-lg !border !border-gray-200"
        progressClassName="!bg-charity-green-500"
      />
    </div>
  )
}

export default App
