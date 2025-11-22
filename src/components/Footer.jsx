import React from 'react'
import { Linkedin,
  Twitter,
  Github,} from "lucide-react"
const Footer = () => {
  return (
    <div className='flex items-start justify-center w-full'>
        {/* ---------------- Footer ---------------- */}
      <footer className="py-16 bg-black text-neutral-400 w-full">
        <div className="max-w-[1200px] mx-auto px-5 lg:px-10 flex flex-wrap items-start justify-between gap-8">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Agency.</h3>
            <p className="text-sm max-w-xs">
              Building the future of digital interaction, one project at a time.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#services" className="hover:text-white transition">
                  Services
                </a>
              </li>
              <li>
                <a href="#work" className="hover:text-white transition">
                  Work
                </a>
              </li>
              <li>
                <a href="#team" className="hover:text-white transition">
                  Team
                </a>
              </li>
            </ul>
          </div>


          <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#services" className="hover:text-white transition">
                  Services
                </a>
              </li>
              <li>
                <a href="#work" className="hover:text-white transition">
                  Work
                </a>
              </li>
              <li>
                <a href="#team" className="hover:text-white transition">
                  Team
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition">
                <Twitter size={20} />
              </a>
              <a href="#" className="hover:text-white transition">
                <Linkedin size={20} />
              </a>
              <a href="#" className="hover:text-white transition">
                <Github size={20} />
              </a>
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-5 lg:px-20 mt-12 pt-8 border-t border-neutral-800 text-center text-sm">
          <p>© {new Date().getFullYear()} Agency. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default Footer
