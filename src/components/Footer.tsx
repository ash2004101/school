import { School, MapPin, Phone, Mail, Facebook, Youtube, Twitter, Instagram } from 'lucide-react';
import { AppTab } from '../types';

interface FooterProps {
  onTabChange: (tab: AppTab) => void;
  onAdmissionClick: () => void;
}

export default function Footer({ onTabChange, onAdmissionClick }: FooterProps) {
  return (
    <footer className="bg-[#1c1b1b] text-[#e5e2e1] pt-16 pb-12 px-6 border-t border-[#bdcabc]">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* About School column */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <School className="w-6 h-6 text-[#89faa5]" />
            <h4 className="font-bold text-xl text-white">Bharathi School</h4>
          </div>
          <p className="text-sm text-[#e5e2e1]/80 leading-relaxed font-sans">
            Nurturing talent and building character for over two decades. A premier destination for quality education in Vijayamangalam.
          </p>
          <div className="flex gap-4 mt-2">
            <a href="#" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#008742] transition-colors border border-white/10 group">
              <Facebook className="w-4 h-4 text-[#e5e2e1] group-hover:text-white" />
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#008742] transition-colors border border-white/10 group">
              <Twitter className="w-4 h-4 text-[#e5e2e1] group-hover:text-white" />
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#008742] transition-colors border border-white/10 group">
              <Instagram className="w-4 h-4 text-[#e5e2e1] group-hover:text-white" />
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="flex flex-col gap-4">
          <h4 className="font-semibold text-[#89faa5] uppercase tracking-wider text-xs md:text-sm">Quick Links</h4>
          <ul className="flex flex-col gap-3 text-sm">
            <li>
              <button onClick={() => onTabChange('about')} className="text-[#e5e2e1]/80 hover:text-white transition-colors hover:underline text-left cursor-pointer">
                About Us
              </button>
            </li>
            <li>
              <button onClick={() => onTabChange('facilities')} className="text-[#e5e2e1]/80 hover:text-white transition-colors hover:underline text-left cursor-pointer">
                Academic Campus &amp; Facilities
              </button>
            </li>
            <li>
              <button onClick={onAdmissionClick} className="text-[#e5e2e1]/80 hover:text-white transition-colors hover:underline text-left cursor-pointer">
                Admissions Inquiry
              </button>
            </li>
            <li>
              <button onClick={() => onTabChange('gallery')} className="text-[#e5e2e1]/80 hover:text-white transition-colors hover:underline text-left cursor-pointer">
                School Gallery Hub
              </button>
            </li>
            <li>
              <button onClick={() => onTabChange('contact')} className="text-[#e5e2e1]/80 hover:text-white transition-colors hover:underline text-left cursor-pointer">
                Contact &amp; Staff Inquiry
              </button>
            </li>
          </ul>
        </div>

        {/* Contact Info Column */}
        <div className="flex flex-col gap-4">
          <h4 className="font-semibold text-[#89faa5] uppercase tracking-wider text-xs md:text-sm">Contact Info</h4>
          <address className="not-italic flex flex-col gap-4 text-sm text-[#e5e2e1]/80">
            <div className="flex gap-3 items-start">
              <MapPin className="w-5 h-5 text-[#89faa5] shrink-0 mt-0.5" />
              <span>Near Bus Stand, Vijayamangalam, Erode, Tamil Nadu - 638056</span>
            </div>
            <div className="flex gap-3 items-center">
              <Phone className="w-5 h-5 text-[#89faa5] shrink-0" />
              <span>04294 - 245678, +91 9842778345</span>
            </div>
            <div className="flex gap-3 items-center">
              <Mail className="w-5 h-5 text-[#89faa5] shrink-0" />
              <a href="mailto:bmhsschoolvjm@gmail.com" className="hover:underline">bmhsschoolvjm@gmail.com</a>
            </div>
          </address>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto mt-12 pt-8 border-t border-white/10 text-center text-xs md:text-sm text-[#e5e2e1]/50">
        <p>© 2026 Bharathi Matric. Hr. Sec. School. All Rights Reserved. Built with dynamic trust and integrity.</p>
      </div>
    </footer>
  );
}
