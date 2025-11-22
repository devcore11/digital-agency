import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-lg bg-white/10 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-5 lg:px-20 flex justify-between items-center px-6 py-4">
          <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">Agency</h1>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8 text-white/90">
            <li>
              <a href="#services" className="hover:text-indigo-400 text-lg font-bold transition">
                Services
              </a>
            </li>
            <li>
              <a href="#case-studies" className="hover:text-indigo-400 text-lg font-bold transition">
                Case Studies
              </a>
            </li>
            <li>
              <a href="#team" className="hover:text-indigo-400 text-lg font-bold transition">
                Team
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-indigo-400 text-lg font-bold transition">
                Contact
              </a>
            </li>
          </ul>

          {/* Mobile Button */}
          <button
            onClick={() => setOpen(true)}
            className="md:hidden text-white p-2 cursor-pointer"
          >
            <Menu size={28} />
          </button>
        </div>
      </nav>

      {/* Sidebar Overlay & Menu */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="overlay"
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-80"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />

            <motion.aside
              key="sidebar"
              initial={{ x: -300 }}
              animate={{ x: -1 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 w-92 h-full bg-neutral-900/95 shadow-2xl z-100 border-l border-white/10 backdrop-blur-xl"
            >
              <div className="flex justify-between items-center p-6 border-b border-white/10">
                <h3 className="text-xl font-semibold text-white">Menu</h3>
                <button
                  onClick={() => setOpen(false)}
                  className="p-2 rounded-md hover:bg-white/10 transition cursor-pointer"
                >
                  <X size={20} className="text-white" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-6 px-6 text-lg text-white/90">
                <a
                  href="#services"
                  onClick={() => setOpen(false)}
                  className="hover:text-indigo-400"
                >
                  Services
                </a>
                <a
                  href="#case-studies"
                  onClick={() => setOpen(false)}
                  className="hover:text-indigo-400"
                >
                  Case Studies
                </a>
                <a
                  href="#team"
                  onClick={() => setOpen(false)}
                  className="hover:text-indigo-400"
                >
                  Team
                </a>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="hover:text-indigo-400"
                >
                  Contact
                </a>
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
