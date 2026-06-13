import { useState } from 'react';
import { 
  Tv, Beaker, Trophy, BookOpen, Clock, ShieldAlert, Users, 
  ArrowRight, Video, ChevronRight, Play, Eye, BookMarked, Compass 
} from 'lucide-react';
import { Facility, AppTab } from '../types';
import { facilitiesData } from '../data';

interface FacilitiesViewProps {
  onTabChange: (tab: AppTab) => void;
  onAdmissionClick: () => void;
}

export default function FacilitiesView({ onTabChange, onAdmissionClick }: FacilitiesViewProps) {
  // Selected facility mapping for detailed modal/drawer
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);

  // Active tour facility in direct interactive simulator
  const [simulatorLoc, setSimulatorLoc] = useState<string>('smart-classrooms');

  const tourLocations = [
    {
      id: 'smart-classrooms',
      name: 'Smart Classrooms',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6Xbb74geoJOqz5edA0MZzyUx993qIPIrRijKM5JZ__ukcyOyEqIlpMmiG_CG8ctGuaorwTgO9Gc03dKLhwqUekJVciN9DcEjY5fZDDsGo1Wj0A5mDZhOJoPqYmoe35Xzf2xCnF3QZbaj64ZZb0bg50KlgH2bIreEbytdc1BEm-XgjYxi-WxQvdjs5ngFqgYMDAuElpEp1varrSNzjXVnwc_vvUVqfyj9_OT8aWjqrqc8Fx4SjgMe36-8LSUTJiDv4ccgMyIqiMCrT',
      quote: '"Technological intelligence helps standard teachers map complex geometry during live lectures."',
      charge: 'M. Anand, HOD Mathematics',
      specs: ['Interactive smart screens', 'Acoustic Sound Treatment', 'Air Conditioned', 'Student iPad link']
    },
    {
      id: 'science-labs',
      name: 'State-of-the-Art Labs',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAiDbioNHyxYLyp-Yz27vVNtNqXgl-Ly6qKnq5v8OmI8ep4rmII1q2eSbmbUzwmc_9ARrFADVN1CkQtqPIyvRK7FrI8L3Un-AIpSmKAeTZ3cWy0fZsTlu4MXiZOO2LCZO8n0ceVoGOC1fxdGZ8pkvNpZ_tSgjPb9N5U3qH0C6wQ79RmfDoPK1qmXaOPBfTNfpZ4afrPvA1Q7N8Zt2CpxIyufF2NyXaoNh1T8UrbPybeLi-yNgQbUSznhDz09V8rfO5E9f4e9rPa6Niz',
      quote: '"Hands-on chemical and botanical testing guides critical, objective inquiry in teenagers."',
      charge: 'Mrs. S. Karpagam, Dean of Chemistry',
      specs: ['Individual burner gas taps', 'Prism Spectrometers', 'High-Magnification Microscopes', 'Ventilation Hoods']
    },
    {
      id: 'sports-arena',
      name: 'Athletic Sports Grounds',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBv-NJbivH-WJZprlcFVimD_RcEVpQ8CTSysH9s98-Q3g1s9jAR4wi8-O8Av9pMZb2dQ5tjsbipqm17YebmEoZZ32eRZI2fF4UXrmqciefDNSQRJKMnW0-HHF8LO27GwCQpRONvPmPGmBKlXi0wwlix9zJR7Kwv4e_Ulxz11Q0VWV3M9v-LmBobW9VJt_OQUsXiqMyafmjrVqvxoDkSmawBZ6HQX3hNHTxpA6_wGqulYo1SEsAdSWurzrdPD-d5jnVT0q5AVYJlt3hb',
      quote: '"Standard athletics, endurance training, and clay tracks forge emotional and social resilience."',
      charge: 'K. Parthiban, Physical Director',
      specs: ['Standard Football Grass Lawn', 'Synthetic Running Track', 'High-speed clay court lines', 'Gymnastics hall']
    },
    {
      id: 'library',
      name: 'Resource Library',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkSrnrqVAFBYqD8itmymUauW_HflEYjscyQmpHWTVoYZeLLLDc1MjSRXz39JseOKgBvtXlpWxwOgtEnwBwex_E7NQX4mVSwun8xtHyVPQ5rkyDCClytuAevIC-_74a5j6gGjfZ82sFfA7l7qRAGUmW61V5-UIEhHS1XS5YDEwPvakq_1mi_3CuEo_jO_0GxQVMAbJBmfnrU4stR-XfdsEBFrPGbbm_ynijxpTacBgXMnh0xaQvnq5pKNmvwh_jZOYb3gA_Fr5OX6ch',
      quote: '"A quiet sanctuary packed with reference archives provides our students deep cognitive expansion."',
      charge: 'Mrs. J. Prema, Senior Librarian',
      specs: ['15,000+ Printed Volumes', 'Digital Search Consoles', 'Acoustically soundproofed', 'Folk Literature archives']
    }
  ];

  const currentTour = tourLocations.find(l => l.id === simulatorLoc) || tourLocations[0];

  return (
    <div className="w-full flex flex-col bg-[#fcf9f8]">
      {/* 1. Classroom Focus Split Header */}
      <section className="bg-white border-b border-[#eae7e7] overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
          <div className="flex flex-col items-start">
            <span className="inline-flex py-1 px-3 bg-[#008742]/10 text-[#006b33] font-bold text-xs uppercase tracking-widest rounded-full mb-6">
              World-Class Infrastructure
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-[#1c1b1b] mb-6 leading-tight tracking-tight font-sans">
              Empowering Education Through Excellence
            </h2>
            <p className="text-sm md:text-base text-[#3e4a3f] leading-relaxed mb-8 max-w-lg font-sans">
              Discover an educational ecosystem designed strategically to inspire scientific curiosity, foster dynamic athletic teamwork, and support the holistic growth of every child. Our standards map directly to advanced pedagogical models.
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="#bento-grid"
                className="bg-[#006b33] text-white hover:bg-[#005226] px-6 py-3 font-semibold text-sm rounded-lg active:scale-95 transition-all cursor-pointer shadow-sm"
              >
                Explore Campus
              </a>
              <a 
                href="#virtual-simulator"
                className="border border-[#006b33] text-[#006b33] hover:bg-[#008742]/5 px-6 py-3 font-semibold text-sm rounded-lg active:scale-95 transition-all cursor-pointer"
              >
                Virtual Tour
              </a>
            </div>
          </div>
          
          <div className="relative group">
            <div className="absolute -inset-4 bg-[#008742]/5 rounded-3xl -rotate-2 group-hover:rotate-0 transition-transform duration-500 pointer-events-none" />
            <img 
              className="relative z-10 w-full aspect-[4/3] object-cover rounded-2xl shadow-lg transition-transform duration-500"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcvt-GvMhqqUt5tYNLkA1kJPmz5JF3XNCa3haNOJqPNgx2HYU-2OKyS8_jXjz-nZcP0gQZmelGSYphoObCq_zFzIfAk-xAfRqgorW_MdIeWTkuMyvQIGycZ-PjjdwVG9XrRa4GHI3ytDJx7E0K-C1jQMTJy0KxmMMEkCt4G8JPBPmIFm-4eTGuIoJ87Wmt2VkIOjKXa2I_S0lZeqReznHWPT3DIOD81OzQwmlOfC22jPv7I8I4fLmPdlnenG4DvS0pNV0mDRG6_gVz" 
              alt="Bright classroom layout with window"
            />
          </div>
        </div>
      </section>

      {/* 2. Interactive Virtual Tour Simulator */}
      <section id="virtual-simulator" className="py-16 bg-[#f6f3f2] border-b border-[#eae7e7]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#825500] font-bold text-xs bg-[#feb23d]/10 px-3 py-1 rounded inline-block uppercase tracking-widest font-sans">
              Interactive Sandbox
            </span>
            <h2 className="text-2xl md:text-4xl font-extrabold text-[#1c1b1b] mt-2 font-sans tracking-tight">
              Campus Virtual Tour Simulator
            </h2>
            <p className="text-sm text-[#3e4a3f] mt-2 max-w-xl mx-auto font-sans">
              Select any school zone below to toggle our high-definition wide-angle photos and inspect the specialized facilities and HOD quotes.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-[#bdcabc] overflow-hidden shadow-md grid grid-cols-1 lg:grid-cols-12">
            {/* Tour Navigation Side */}
            <div className="lg:col-span-4 p-6 border-r border-[#bdcabc] bg-[#fcf9f8] flex flex-col gap-2">
              <h3 className="font-bold text-[#1c1b1b] text-base mb-3 font-sans uppercase tracking-wider flex items-center gap-2">
                <Compass className="w-5 h-5 text-[#006b33]" />
                Select Tour Zone
              </h3>
              {tourLocations.map((loc) => (
                <button
                  key={loc.id}
                  onClick={() => setSimulatorLoc(loc.id)}
                  className={`w-full text-left p-4 rounded-xl flex items-center justify-between transition-all cursor-pointer ${
                    simulatorLoc === loc.id 
                      ? 'bg-[#006b33] text-white font-semibold shadow-sm' 
                      : 'hover:bg-[#eae7e7] text-[#3e4a3f]'
                  }`}
                >
                  <span className="font-medium text-sm font-sans">{loc.name}</span>
                  <ChevronRight className={`w-4 h-4 ${simulatorLoc === loc.id ? 'text-white' : 'text-gray-400'}`} />
                </button>
              ))}

              <div className="mt-6 p-4 bg-[#f6fff3] border border-[#bdcabc]/50 rounded-xl text-xs text-[#3e4a3f] leading-relaxed">
                <p className="font-bold text-[#006b33] mb-1">Schedule Personal Visit:</p>
                Interested in evaluating the infrastructure in-person? Check admissions callback availability inside our Contact tab!
              </div>
            </div>

            {/* Tour Visual Side */}
            <div className="lg:col-span-8 flex flex-col">
              <div className="h-64 sm:h-96 relative overflow-hidden bg-gray-100">
                <img 
                  src={currentTour.image} 
                  alt={currentTour.name} 
                  className="w-full h-full object-cover transition-opacity duration-500 animate-fade-in"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-5 left-6 text-white z-10 select-none">
                  <span className="text-xs bg-[#feb23d] text-[#6e4700] px-2 py-0.5 rounded font-bold uppercase mb-1 inline-block">
                    Live Simulator Feed
                  </span>
                  <h4 className="font-extrabold text-lg sm:text-2xl font-sans">{currentTour.name}</h4>
                </div>
              </div>

              <div className="p-6 md:p-8 flex flex-col md:flex-row gap-6 md:items-center">
                <div className="flex-1">
                  <p className="text-sm italic text-gray-700 font-sans leading-relaxed">
                    {currentTour.quote}
                  </p>
                  <p className="text-xs text-[#006b33] font-bold mt-2 font-sans">
                    — {currentTour.charge}
                  </p>
                </div>
                
                <div className="w-full md:w-56 bg-[#fcf9f8] p-4 rounded-xl border border-gray-100 flex flex-col gap-2">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Zone Specifications:</span>
                  <ul className="text-xs text-[#3e4a3f] space-y-1 font-sans list-disc list-inside">
                    {currentTour.specs.map((s, i) => (
                      <li key={i} className="truncate">{s}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. bento-grid Grid of Facility Cards */}
      <section id="bento-grid" className="py-16 px-6 max-w-[1200px] mx-auto w-full">
        <div className="text-center mb-12">
          <span className="text-[#006b33] font-bold text-xs uppercase bg-[#008742]/10 px-3 py-1 rounded inline-block font-sans">
            Comprehensive Suite
          </span>
          <h2 className="text-2xl md:text-4xl font-extrabold text-on-surface mt-2 font-sans tracking-tight">Our Facilities</h2>
          <p className="text-sm text-[#3e4a3f] mt-2 max-w-xl mx-auto font-sans">
            An organized deep-dive of the core structural and chemical labs where daily learning happens.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilitiesData.map((f) => (
            <article 
              key={f.id}
              onClick={() => setSelectedFacility(f)}
              className="group bg-white rounded-xl border border-[#bdcabc] overflow-hidden hover:shadow-lg transition-all duration-300 hover:border-[#006b33] cursor-pointer flex flex-col"
            >
              <div className="aspect-video overflow-hidden bg-gray-100">
                <img 
                  src={f.image} 
                  alt={f.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  {f.id === 'smart-classrooms' && <Tv className="w-5 h-5 text-[#006b33]" />}
                  {f.id === 'science-labs' && <Beaker className="w-5 h-5 text-[#006b33]" />}
                  {f.id === 'sports-arena' && <Trophy className="w-5 h-5 text-[#006b33]" />}
                  {f.id === 'library' && <BookOpen className="w-5 h-5 text-[#006b33]" />}
                  <h4 className="font-bold text-base md:text-lg text-[#1c1b1b] font-sans group-hover:text-[#006b33] transition-colors">{f.title}</h4>
                </div>
                <p className="text-xs md:text-sm text-[#3e4a3f] leading-relaxed font-sans mb-4 flex-grow">
                  {f.description}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-bold text-[#006b33] group-hover:underline">
                  Inspect Spec <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Ready to visit CTA */}
      <section className="bg-gradient-to-r from-[#006b33] to-[#008742] py-16 text-center text-white px-6">
        <div className="max-w-2xl mx-auto flex flex-col items-center">
          <h2 className="text-2xl md:text-3xl font-extrabold mb-4 font-sans tracking-tight">Ready to see our beautiful campus in person?</h2>
          <p className="text-white/80 text-sm md:text-base mb-8 max-w-xl font-sans">
            Admissions directors are available for campus orientations. Fill out the Admission Request Form to log your interest!
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={onAdmissionClick}
              className="bg-[#feb23d] text-[#6e4700] hover:brightness-105 font-bold px-8 py-4 rounded-xl cursor-pointer active:scale-95 transition-all text-sm md:text-base"
            >
              Book a Tour via Application
            </button>
            <button
              onClick={() => onTabChange('contact')}
              className="border border-white/50 text-white hover:bg-white/10 font-bold px-8 py-4 rounded-xl cursor-pointer transition-all text-sm md:text-base"
            >
              Send Callback Message
            </button>
          </div>
        </div>
      </section>

      {/* FACILITY SPECIFICATION DIALOG */}
      {selectedFacility && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in animate-duration-200">
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-gray-100 flex flex-col max-h-[90vh]">
            <div className="relative h-48 sm:h-56 bg-gray-100 shrink-0">
              <img 
                src={selectedFacility.image} 
                alt={selectedFacility.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-4 left-6 text-white z-10 flex items-center gap-2">
                {selectedFacility.id === 'smart-classrooms' && <Tv className="w-6 h-6 text-[#89faa5]" />}
                {selectedFacility.id === 'science-labs' && <Beaker className="w-6 h-6 text-[#89faa5]" />}
                {selectedFacility.id === 'sports-arena' && <Trophy className="w-6 h-6 text-[#89faa5]" />}
                {selectedFacility.id === 'library' && <BookOpen className="w-6 h-6 text-[#89faa5]" />}
                <h3 className="text-xl sm:text-2xl font-black font-sans">{selectedFacility.title}</h3>
              </div>
            </div>

            <div className="p-6 overflow-y-auto flex flex-col gap-4 text-xs sm:text-sm text-[#3e4a3f] leading-relaxed font-sans bg-gray-50">
              <div>
                <h4 className="font-bold text-gray-800 uppercase tracking-wider text-[11px] mb-1">Overview:</h4>
                <p>{selectedFacility.longDescription}</p>
              </div>

              <div>
                <h4 className="font-bold text-gray-800 uppercase tracking-wider text-[11px] mb-1.5">Equipment &amp; Standards:</h4>
                <ul className="space-y-2 pl-1">
                  {selectedFacility.details.map((detail, index) => (
                    <li key={index} className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-[#006b33] shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-red-50 border border-red-100 p-3 rounded-lg flex gap-2 w-full text-[11px] text-[#93000a] leading-normal">
                <ShieldAlert className="w-4.5 h-4.5 shrink-0 text-red-600 mt-0.5" />
                <div>
                  <strong className="block">Strict Safety Protocols:</strong>
                  This zone requires the continuous guidance of laboratory supervisors or PHYSICAL training directors. No child is authorized to handle equipment alone.
                </div>
              </div>
            </div>

            <div className="p-4 bg-white border-t border-gray-100 flex justify-end gap-2 shrink-0">
              <button
                onClick={() => {
                  setSelectedFacility(null);
                  onAdmissionClick();
                }}
                className="border border-[#006b33] text-[#006b33] hover:bg-[#008742]/10 font-semibold text-xs py-2 h-9 px-4 rounded-lg cursor-pointer"
              >
                Contact Us
              </button>
              <button
                onClick={() => setSelectedFacility(null)}
                className="bg-[#006b33] text-white font-semibold text-xs py-2 h-9 px-4 rounded-lg hover:bg-[#005226] cursor-pointer"
              >
                Close Spec
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
