import React, { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import ScrollProgress from './components/ui/ScrollProgress.jsx'
import useAutoReveal from './hooks/useAutoReveal.js'
import { Toaster } from 'react-hot-toast'

import { AuthProvider } from './context/AuthContext.jsx'
import { ThemeProvider, useTheme } from './context/ThemeContext.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'

import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import DiwaliStrip from './components/DiwaliStrip.jsx'
import VideoShowcase from './components/VideoShowcase.jsx'
import TrustBar from './components/TrustBar.jsx'
import SubmitCase from './components/SubmitCase.jsx'
import Pricing from './components/Pricing.jsx'
import WhyChooseUs from './components/WhyChooseUs.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Stats from './components/Stats.jsx'
import DataSafety from './components/DataSafety.jsx'
import Testimonials from './components/Testimonials.jsx'
import FAQ from './components/FAQ.jsx'
import AdvocateContact from './components/AdvocateContact.jsx'
import Legal from './components/Legal.jsx'
import Footer from './components/Footer.jsx'
import FloatingSupport from './components/FloatingSupport.jsx'
import BackgroundOrbs from './components/ui/BackgroundOrbs.jsx'
import SiteSuspended from './components/SiteSuspended.jsx'

// Flip to false once payment is received to bring the live site back.
const SITE_LIVE = false

const TrackCase = lazy(() => import('./pages/TrackCase.jsx'))
const Blog = lazy(() => import('./pages/Blog.jsx'))
const BlogPost = lazy(() => import('./pages/BlogPost.jsx'))
const CityPage = lazy(() => import('./pages/CityPage.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))
const AdminLogin = lazy(() => import('./pages/AdminLogin.jsx'))
const AdminDashboard = lazy(() => import('./pages/AdminDashboard.jsx'))
const AdminCaseDetail = lazy(() => import('./pages/AdminCaseDetail.jsx'))

// ---- Public home -----------------------------------------------------
// Manual-upload flow is the primary path. ChallanSearch/ChallanResults
// (vehicle-number lookup) is removed per the user's "replace" decision.
function PublicHome() {
  return (
    <div className="relative min-h-screen">
      <BackgroundOrbs />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <DiwaliStrip />
        <VideoShowcase />
        <TrustBar />
        <SubmitCase />
        <Pricing />
        <WhyChooseUs />
        <HowItWorks />
        <Stats />
        <DataSafety />
        <Testimonials />
        <FAQ />
        <AdvocateContact />
        <Legal />
      </main>
      <Footer />
      <FloatingSupport />
    </div>
  )
}

function ThemedToaster() {
  const { theme } = useTheme()
  const dark = theme === 'dark'
  return (
    <Toaster
      position="bottom-center"
      toastOptions={{
        style: {
          background: dark ? '#1A2332' : '#FFFFFF',
          color: dark ? '#E5E9F0' : '#111827',
          border: `1px solid ${dark ? '#2A3547' : '#E5E7EB'}`,
          borderRadius: '14px',
          boxShadow: '0 4px 16px -4px rgba(0,0,0,0.24)',
          fontSize: '14px'
        },
        success: { iconTheme: { primary: '#16A34A', secondary: '#FFFFFF' } },
        error: { iconTheme: { primary: '#DC2626', secondary: '#FFFFFF' } }
      }}
    />
  )
}

function RoutedApp() {
  const { pathname } = useLocation()
  useAutoReveal(pathname)
  return (
    <div key={pathname} className="page-in">
      <Routes>
        <Route path="/" element={<PublicHome />} />
        <Route path="/track" element={<TrackCase />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/challan-resolution/:city" element={<CityPage />} />

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/cases/:id" element={<ProtectedRoute><AdminCaseDetail /></ProtectedRoute>} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          {SITE_LIVE ? (
            <MotionConfig reducedMotion="user">
            <ScrollProgress />
            <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
            <RoutedApp />
            </Suspense>

            <ThemedToaster />
            </MotionConfig>
          ) : (
            <SiteSuspended />
          )}
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}
