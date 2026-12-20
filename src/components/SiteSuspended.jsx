import React from 'react'

// Temporary full-site notice. Remove this and restore <RoutedApp /> in App.jsx
// once payment is cleared.
export default function SiteSuspended() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b1220] text-center px-6">
      <div>
        <div className="text-sm font-semibold tracking-[0.2em] text-amber-400 uppercase mb-4">
          Service Suspended
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-3">
          Payment Not Done
        </h1>
        <p className="text-ink-300 max-w-md mx-auto">
          This site is temporarily taken offline due to pending payment to the developer.
        </p>
        <p className="text-ink-500 text-xs mt-6">by render.com</p>
      </div>
    </div>
  )
}
