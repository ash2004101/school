import { useState } from 'react';
import { School, Menu, X, Facebook, Twitter, Youtube, Instagram, Phone, Mail } from 'lucide-react';
import { AppTab } from '../types';

interface HeaderProps {
  currentTab: AppTab;
  onTabChange: (tab: AppTab) => void;
  onAdmissionClick: () => void;
}

export default function Header({ currentTab, onTabChange, onAdmissionClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (tab: AppTab) => {
    onTabChange(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-[60] bg-white border-b border-[#bdcabc] shadow-sm">
      {/* Top social strip */}
      <div className="hidden md:flex bg-[#006b33] text-[#f6fff3] py-2 text-xs w-full">
        <div className="flex justify-between items-center w-full max-w-[1200px] mx-auto px-6">
          <div className="flex gap-4 items-center">
            <span className="flex items-center gap-1 font-sans">
              <Phone className="w-3.5 h-3.5" />
              Mobile: 9842778345, 8675177386
            </span>
            <span className="opacity-70">|</span>
            <span className="flex items-center gap-1 font-sans">
              <Mail className="w-3.5 h-3.5" />
              bmhsschoolvjm@gmail.com
            </span>
          </div>
          <div className="flex gap-3 items-center">
            <a href="#" className="hover:opacity-80 transition-opacity"><Facebook className="w-4 h-4 text-white" /></a>
            <a href="#" className="hover:opacity-80 transition-opacity"><Twitter className="w-4 h-4 text-white" /></a>
            <a href="#" className="hover:opacity-80 transition-opacity"><Youtube className="w-4 h-4 text-white" /></a>
            <a href="#" className="hover:opacity-80 transition-opacity"><Instagram className="w-4 h-4 text-white" /></a>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center w-full px-6 max-w-[1200px] mx-auto h-20">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 md:w-14 md:h-14 overflow-hidden rounded-full border-2 border-[#008742] shadow-sm flex-shrink-0">
            <img src="/logo.jpeg" alt="School Logo" className="w-full h-full object-cover" />
          </div>
          <div className="cursor-pointer" onClick={() => handleNavClick('home')}>
            <h1 className="font-bold text-xl md:text-2xl text-[#006b33] leading-tight tracking-tight">Bharathi</h1>
            <p className="text-[10px] uppercase tracking-wider text-[#3e4a3f] font-semibold">Matric. Hr. Sec. School</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <button
            onClick={() => handleNavClick('home')}
            id="nav-home"
            className={`font-medium text-sm transition-all pb-1 border-b-2 hover:text-[#006b33] ${
              currentTab === 'home'
                ? 'text-[#006b33] border-[#006b33]'
                : 'text-[#3e4a3f] border-transparent'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => handleNavClick('about')}
            id="nav-about"
            className={`font-medium text-sm transition-all pb-1 border-b-2 hover:text-[#006b33] ${
              currentTab === 'about'
                ? 'text-[#006b33] border-[#006b33]'
                : 'text-[#3e4a3f] border-transparent'
            }`}
          >
            About Us
          </button>
          <button
            onClick={() => handleNavClick('facilities')}
            id="nav-facilities"
            className={`font-medium text-sm transition-all pb-1 border-b-2 hover:text-[#006b33] ${
              currentTab === 'facilities'
                ? 'text-[#006b33] border-[#006b33]'
                : 'text-[#3e4a3f] border-transparent'
            }`}
          >
            Facilities
          </button>
          <button
            onClick={() => handleNavClick('gallery')}
            id="nav-gallery"
            className={`font-medium text-sm transition-all pb-1 border-b-2 hover:text-[#006b33] ${
              currentTab === 'gallery'
                ? 'text-[#006b33] border-[#006b33]'
                : 'text-[#3e4a3f] border-transparent'
            }`}
          >
            Gallery
          </button>
          <button
            onClick={() => handleNavClick('contact')}
            id="nav-contact"
            className={`font-medium text-sm transition-all pb-1 border-b-2 hover:text-[#006b33] ${
              currentTab === 'contact'
                ? 'text-[#006b33] border-[#006b33]'
                : 'text-[#3e4a3f] border-transparent'
            }`}
          >
            Contact Us
          </button>
        </nav>

        {/* Action button */}
        <div className="flex items-center gap-3">
          <button
            onClick={onAdmissionClick}
            id="btn-apply-header"
            className="bg-[#006b33] text-white px-4 py-2 font-semibold text-xs md:text-sm rounded-lg hover:bg-[#005226] active:scale-95 transition-all text-center whitespace-nowrap shadow-sm cursor-pointer"
          >
            APPLY NOW
          </button>

          {/* Mobile drawer toggle */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden p-2 text-[#006b33] hover:bg-[#eae7e7] transition-colors rounded-full cursor-pointer"
            id="mobile-menu-toggle"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Navigation Drawer (Mobile Overlay) */}
      {mobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/55 z-50 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
            id="drawer-overlay"
          />
          <aside
            className="fixed inset-y-0 left-0 z-[100] h-full w-72 bg-white shadow-xl rounded-r-xl transition-all duration-300 flex flex-col"
            id="nav-drawer"
          >
            <div className="p-6 flex flex-col h-full">
              <div className="flex justify-between items-center mb-8">
                <span className="font-bold text-lg text-[#006b33] font-sans">School Menu</span>
                <button
                  className="p-2 text-[#3e4a3f] hover:bg-[#eae7e7] rounded-full cursor-pointer"
                  onClick={() => setMobileMenuOpen(false)}
                  id="drawer-close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-2">
                <button
                  onClick={() => handleNavClick('home')}
                  className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all text-left font-sans ${
                    currentTab === 'home'
                      ? 'bg-[#008742]/10 text-[#006b33] font-bold'
                      : 'text-[#3e4a3f] hover:bg-[#eae7e7]'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#006b33]" />
                  Home
                </button>
                <button
                  onClick={() => handleNavClick('about')}
                  className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all text-left font-sans ${
                    currentTab === 'about'
                      ? 'bg-[#008742]/10 text-[#006b33] font-bold'
                      : 'text-[#3e4a3f] hover:bg-[#eae7e7]'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#006b33]" />
                  About Us
                </button>
                <button
                  onClick={() => handleNavClick('facilities')}
                  className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all text-left font-sans ${
                    currentTab === 'facilities'
                      ? 'bg-[#008742]/10 text-[#006b33] font-bold'
                      : 'text-[#3e4a3f] hover:bg-[#eae7e7]'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#006b33]" />
                  Facilities
                </button>
                <button
                  onClick={() => handleNavClick('gallery')}
                  className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all text-left font-sans ${
                    currentTab === 'gallery'
                      ? 'bg-[#008742]/10 text-[#006b33] font-bold'
                      : 'text-[#3e4a3f] hover:bg-[#eae7e7]'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#006b33]" />
                  Gallery
                </button>
                <button
                  onClick={() => handleNavClick('contact')}
                  className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all text-left font-sans ${
                    currentTab === 'contact'
                      ? 'bg-[#008742]/10 text-[#006b33] font-bold'
                      : 'text-[#3e4a3f] hover:bg-[#eae7e7]'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#006b33]" />
                  Contact Us
                </button>
              </nav>

              <div className="mt-auto p-4 bg-[#f6f3f2] rounded-xl border border-[#bdcabc]">
                <p className="text-xs text-[#3e4a3f] italic text-center font-sans">
                  "Empowering minds since 1999"
                </p>
                <div className="flex gap-4 justify-center items-center mt-3 text-[#006b33]">
                  <Phone className="w-4 h-4 cursor-pointer" />
                  <span className="text-xs font-semibold">+91 98427 78345</span>
                </div>
              </div>
            </div>
          </aside>
        </>
      )}
    </header>
  );
}
