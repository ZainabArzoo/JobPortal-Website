import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-[#0D9481] text-white py-3 mt-10">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm">
          © {new Date().getFullYear()} JobPortal. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
