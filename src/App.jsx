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
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-green-50 via-white to-green-50">
      <Header 
        showAdminButton={currentView === 'form'}
        onAdminClick={handleAdminClick}
        isAdminView={currentView === 'admin'}
        onBackClick={handleBackToForm}
      />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        {currentView === 'form' ? (
          <div className="space-y-8">
            {/* Hero Section */}
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-4xl font-bold text-green-700 mb-4">
                Relief Program Application
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                We're here to help those in need during difficult times. 
                Please fill out this application form to apply for our relief program. 
                All information will be kept confidential and used solely for program evaluation.
              </p>
              <div className="flex items-center justify-center space-x-8 mt-8 text-sm text-gray-500">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span>Secure & Confidential</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span>Fast Processing</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span>Free Support</span>
                </div>
              </div>
            </div>

            {/* Application Form */}
            <ReliefApplicationForm />

            {/* Information Section */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-6 bg-white rounded-lg shadow-sm border border-green-100">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-green-600 font-bold text-xl">1</span>
                </div>
                <h3 className="text-lg font-semibold text-green-700 mb-2">Submit Application</h3>
                <p className="text-gray-600 text-sm">
                  Fill out the form with your accurate information and upload required documents.
                </p>
              </div>

              <div className="text-center p-6 bg-white rounded-lg shadow-sm border border-green-100">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-green-600 font-bold text-xl">2</span>
                </div>
                <h3 className="text-lg font-semibold text-green-700 mb-2">Review Process</h3>
                <p className="text-gray-600 text-sm">
                  Our team will carefully review your application and verify the provided information.
                </p>
              </div>

              <div className="text-center p-6 bg-white rounded-lg shadow-sm border border-green-100">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-green-600 font-bold text-xl">3</span>
                </div>
                <h3 className="text-lg font-semibold text-green-700 mb-2">Receive Support</h3>
                <p className="text-gray-600 text-sm">
                  If approved, you'll be contacted with details about the relief assistance available.
                </p>
              </div>
            </div>

            {/* Important Notice */}
            <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-800 mb-3">Important Information</h3>
              <div className="space-y-2 text-sm text-blue-700">
                <p>• Applications are processed in the order they are received</p>
                <p>• All information provided must be accurate and truthful</p>
                <p>• Supporting documents are required for application verification</p>
                <p>• You will be contacted within 5-7 business days regarding your application status</p>
                <p>• Only one application per household/device is allowed</p>
              </div>
            </div>
          </div>
        ) : (
          <AdminDashboard />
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
        toastClassName="toast-custom"
      />
    </div>
  )
}

export default App
