import { useState } from 'react';
import { Eye, Target, CheckCircle2, Quote, Award, HelpCircle, Mail, Phone, BookOpen, Heart, ArrowRight } from 'lucide-react';
import { AppTab } from '../types';
import { coreValues } from '../data';

interface AboutViewProps {
  onTabChange: (tab: AppTab) => void;
  onAdmissionClick: () => void;
}

export default function AboutView({ onTabChange, onAdmissionClick }: AboutViewProps) {
  const [bioOpen, setBioOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="w-full flex flex-col bg-[#fcf9f8]">
      {/* 1. Page Title Hero */}
      <section className="relative h-[280px] md:h-[350px] w-full flex items-center justify-center overflow-hidden">
        <img 
          className="absolute inset-0 w-full h-full object-cover object-[center_40%] brightness-55"
          src="/about-hero.jpg" 
          alt="Bharathi School Entrance"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/30" />
        <div className="relative z-10 text-center px-4 mt-16 md:mt-24">
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight drop-shadow-md">About Our Institution</h2>
          <div className="h-1.5 w-24 bg-[#feb23d] mx-auto mt-4 rounded-full" />
          <p className="text-white/90 text-sm md:text-base mt-2 max-w-lg mx-auto font-sans">
            Establishing scholastic landmarks and nurturing character since 1999.
          </p>
        </div>
      </section>

      {/* 2. Vision and Mission Grid (Bento Style) */}
      <section className="max-w-[1200px] mx-auto py-16 px-6 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Vision Card */}
          <div className="group bg-white border border-[#bdcabc] p-8 rounded-2xl hover:shadow-lg transition-all duration-300 relative overflow-hidden flex flex-col">
            <div className="absolute -top-10 -right-10 w-36 h-36 bg-[#008742]/5 rounded-full group-hover:scale-150 transition-transform duration-700 pointer-events-none" />
            <div className="relative z-10 flex-grow">
              <div className="w-16 h-16 bg-[#008742]/10 text-[#006b33] rounded-xl flex items-center justify-center mb-6 shadow-sm border border-[#008742]/20">
                <Eye className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-[#006b33] mb-4 font-sans tracking-tight">Our Vision</h3>
              <p className="text-sm md:text-base text-[#3e4a3f] leading-relaxed font-sans">
                To be a world-class educational hub where students are nurtured with deep-seeded moral values, critical reasoning capability, and academic excellence, preparing them to lead with impeccable integrity in a global complex society.
              </p>
            </div>
          </div>

          {/* Mission Card */}
          <div className="group bg-white border border-[#bdcabc] p-8 rounded-2xl hover:shadow-lg transition-all duration-300 relative overflow-hidden flex flex-col">
            <div className="absolute -bottom-10 -left-10 w-36 h-36 bg-[#feb23d]/5 rounded-full group-hover:scale-150 transition-transform duration-700 pointer-events-none" />
            <div className="relative z-10 flex-grow">
              <div className="w-16 h-16 bg-[#feb23d]/10 text-[#825500] rounded-xl flex items-center justify-center mb-6 shadow-sm border border-[#feb23d]/20">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-[#825500] mb-4 font-sans tracking-tight">Our Mission</h3>
              <ul className="space-y-3 text-sm md:text-base text-[#3e4a3f] font-sans">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#006b33] shrink-0 mt-0.5" />
                  <span>Providing a holistic learning environment that encourages curiosity, physical wellness, and interactive innovation.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#006b33] shrink-0 mt-0.5" />
                  <span>Implementing modern pedagogical digital tools alongside traditional cultural disciplines and civic duties.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#006b33] shrink-0 mt-0.5" />
                  <span>Fostering a highly supportive community where every single child's unique capability is identified and celebrated.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Principal's Message (Asymmetric Landscape) */}
      <section className="bg-[#f6f3f2] py-16 px-6 border-y border-[#eae7e7]">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            {/* Image Box */}
            <div className="w-full lg:w-5/12 relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden border-[8px] border-white shadow-xl relative z-15">
                <img 
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_VIwxxs0o917tYoneHkSSwmjuN1EK2kcxnVpvF5W7QX2-TPFG6TtP_H6zGHbHIl-554NZRVgD20f7oqMLYE5UcRp56br7KlI-kBSdQiGwOCYGYygUryFOuu1pBSu1wAgqClr--6UTcU_ZaPUAlpSqc0aoFRrCBTLWo1kZr_SHEiuQ7S5v7jkTXFiU73uW5h0MsjJyLYbCsq42kXsZnqCayMZjP8jkNKO0KhI8E2dA-A39lz28APzHsIKvcM2XeKFpYLJFnY6GCOOl" 
                  alt="Principal portrait"
                />
              </div>
              {/* Decorative Frame */}
              <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-[#008742] rounded-2xl z-0 pointer-events-none" />
              <div className="absolute -top-10 -left-10 text-[#006b33]/15 pointer-events-none">
                <Quote className="w-32 h-32" />
              </div>
            </div>

            {/* Content Box */}
            <div className="w-full lg:w-7/12 flex flex-col items-start">
              <span className="text-[#825500] font-bold uppercase tracking-widest text-xs md:text-sm mb-2 block font-sans">
                Leadership Voice
              </span>
              <h2 className="text-3xl font-bold text-[#006b33] mb-6 font-sans tracking-tight">Principal's Message</h2>
              
              <div className="space-y-4 text-[#3e4a3f] text-sm md:text-base italic leading-relaxed font-sans mb-8">
                <p>
                  "Education is not just about the acquisition of scientific or mathematical knowledge but fundamentally about the formation of deep moral character. At Bharathi Matriculation, we believe every child behaves like a seed of secure, infinite potential."
                </p>
                <p>
                  "Our approach proudly combines rigorous academic, result-oriented standards with a strong focus on empathy, resilience, mental agility, and social responsibility. We invite you to cooperate in our marvelous journey of transforming fragile minds into the magnificent leaders of tomorrow."
                </p>
              </div>

              <div>
                <p className="font-bold text-xl text-[#1c1b1b] font-sans">Dr. Anjali Subramanian</p>
                <p className="text-[#006b33] text-sm font-semibold">Principal &amp; Academic Director</p>
                
                <div className="mt-6 flex flex-wrap gap-4">
                  <button 
                    onClick={() => setBioOpen(true)}
                    className="px-6 py-3 bg-[#006b33] text-white rounded-lg font-bold hover:bg-[#005226] active:scale-95 transition-all shadow-md cursor-pointer"
                  >
                    Read Full Bio
                  </button>
                  <button 
                    onClick={() => setContactOpen(true)}
                    className="px-6 py-3 border border-[#006b33] text-[#006b33] rounded-lg font-bold hover:bg-[#008742]/5 active:scale-95 transition-all cursor-pointer"
                  >
                    Contact Office
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Core Values Grid */}
      <section className="max-w-[1200px] mx-auto py-16 px-6 w-full">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-[#006b33] font-sans tracking-tight">Our Core Values</h2>
          <p className="text-[#3e4a3f] text-sm md:text-base mt-2 max-w-xl mx-auto font-sans">
            The fundamental cultural and academic pillars that uphold our entire educational framework.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreValues.map((val) => (
            <div 
              key={val.id}
              className="p-6 bg-white border border-[#bdcabc] rounded-xl text-center group hover:border-[#006b33] hover:shadow-md transition-all duration-300"
            >
              <div className="w-12 h-12 bg-[#008742]/10 text-[#006b33] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                {val.id === 'excellence' && <Award className="w-6 h-6" />}
                {val.id === 'integrity' && <Heart className="w-6 h-6" />}
                {val.id === 'inclusivity' && <Eye className="w-6 h-6" />}
                {val.id === 'innovation' && <BookOpen className="w-6 h-6" />}
              </div>
              <h4 className="font-bold text-lg text-[#1c1b1b] mb-2 font-sans">{val.title}</h4>
              <p className="text-xs text-[#3e4a3f] leading-relaxed font-sans">{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Admission Fast CTA */}
      <section className="bg-[#006b33] text-white py-12 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-3 font-sans tracking-tight">Ready to Experience the Bharathi Difference?</h2>
          <p className="text-white/80 text-sm md:text-base mb-6 font-sans">
            Enroll your ward inside a premier academic ecosystem designed to maximize intelligence and foster natural excellence.
          </p>
          <div className="flex justify-center gap-4">
            <button
              onClick={onAdmissionClick}
              className="bg-[#feb23d] text-[#6e4700] hover:brightness-105 font-bold px-6 py-3 rounded-lg active:scale-95 transition-all text-sm md:text-base cursor-pointer"
            >
              Register Admission Info
            </button>
            <button
              onClick={() => onTabChange('contact')}
              className="border border-white/50 text-white hover:bg-white/10 font-bold px-6 py-3 rounded-lg active:scale-95 transition-all text-sm md:text-base cursor-pointer"
            >
              Contact Desk
            </button>
          </div>
        </div>
      </section>

      {/* BIOGRAPHY DIALOG */}
      {bioOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in animate-duration-200">
          <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-gray-100 flex flex-col">
            <div className="p-6 flex flex-col items-center text-center border-b border-gray-100">
              <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-[#006b33] shadow-md bg-gray-50 mb-3">
                <img
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_VIwxxs0o917tYoneHkSSwmjuN1EK2kcxnVpvF5W7QX2-TPFG6TtP_H6zGHbHIl-554NZRVgD20f7oqMLYE5UcRp56br7KlI-kBSdQiGwOCYGYygUryFOuu1pBSu1wAgqClr--6UTcU_ZaPUAlpSqc0aoFRrCBTLWo1kZr_SHEiuQ7S5v7jkTXFiU73uW5h0MsjJyLYbCsq42kXsZnqCayMZjP8jkNKO0KhI8E2dA-A39lz28APzHsIKvcM2XeKFpYLJFnY6GCOOl" 
                  alt="Dr. Anjali Subramanian"
                />
              </div>
              <h3 className="text-xl font-bold text-[#1c1b1b] font-sans">Dr. Anjali Subramanian</h3>
              <p className="text-xs text-[#006b33] font-bold uppercase tracking-wider mt-0.5">Principal &amp; Academic Director</p>
              <p className="text-[10px] text-gray-500 font-sans mt-0.5">M.Sc., M.Ed., Ph.D. in Child Educational Psychology</p>
            </div>
            
            <div className="p-6 flex flex-col gap-3 text-xs md:text-sm text-[#3e4a3f] leading-relaxed font-sans overflow-y-auto max-h-[250px] bg-gray-50">
              <p>
                <strong>Educational Journey:</strong> Dr. Anjali Subramanian holds over 28 years of stellar service in teaching, curriculum strategy, and school administration across Erode and Erode Rural Matriculation zones.
              </p>
              <p>
                <strong>Her Academic Philosophy:</strong> "Every student holds a custom, highly individualized rate of scholastic exploration. Our teachers are trained not just to lecture, but to map the unique cognitive triggers of each candidate."
              </p>
              <p>
                <strong>Legacy:</strong> Under her vision, Bharathi Matric. has garnered over 14 state level awards for science Olympiads, medical admissions, and inter-district athletic championships.
              </p>
            </div>

            <div className="p-4 bg-white border-t border-gray-100 flex justify-end">
              <button
                onClick={() => setBioOpen(false)}
                className="bg-[#006b33] text-white font-semibold text-xs py-2 px-4 rounded-lg hover:bg-[#005226] cursor-pointer transition-colors"
              >
                Close Biography
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CONTACT OFFICE QUICK DIALOG */}
      {contactOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl max-w-sm w-full overflow-hidden shadow-2xl border border-gray-100 flex flex-col">
            <div className="p-6 text-center border-b border-gray-100">
              <div className="w-12 h-12 rounded-full bg-[#feb23d]/10 text-[#825500] flex items-center justify-center mx-auto mb-3">
                <HelpCircle className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#1c1b1b] font-sans">Direct Office Contact</h3>
              <p className="text-xs text-gray-500 font-sans mt-1">Request administrative callbacks or scheduled tours.</p>
            </div>

            <div className="p-6 flex flex-col gap-4 text-xs md:text-sm text-[#3e4a3f] font-sans bg-gray-50">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#006b33]" />
                <div>
                  <p className="font-semibold text-gray-800 text-xs">For Academics &amp; Admissions:</p>
                  <a href="mailto:bmhsschoolvjm@gmail.com" className="text-[#006b33] hover:underline">bmhsschoolvjm@gmail.com</a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#006b33]" />
                <div>
                  <p className="font-semibold text-gray-800 text-xs">Principal Assistant Desk:</p>
                  <span className="font-bold text-gray-700">+91 98427 78345</span>
                </div>
              </div>

              <div className="p-3 bg-yellow-50 border border-yellow-100 rounded-lg text-[11px] text-[#825500] leading-relaxed">
                *The office is active Monday through Saturday, from 8:30 AM to 5:00 PM IST. Standard security visits require scheduling via email.
              </div>
            </div>

            <div className="p-4 bg-white flex justify-end gap-2">
              <button
                onClick={() => {
                  setContactOpen(false);
                  onTabChange('contact');
                }}
                className="border border-[#006b33] text-[#006b33] hover:bg-[#008742]/10 font-semibold text-xs py-2 px-4 rounded-lg cursor-pointer transition-colors"
              >
                Go to Forms
              </button>
              <button
                onClick={() => setContactOpen(false)}
                className="bg-[#006b33] text-white font-semibold text-xs py-2 px-4 rounded-lg hover:bg-[#005226] cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
