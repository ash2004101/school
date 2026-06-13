import { useState, useEffect } from 'react';
import { 
  ArrowRight, BookOpen, Award, Palette, Beaker, Trophy, 
  ChevronLeft, ChevronRight, CheckCircle2, GraduationCap, Calendar, Users, 
  Download, ArrowUpRight, HelpCircle, Eye, Handshake, ShieldCheck, School
} from 'lucide-react';
import { AppTab } from '../types';
import { achievementsData } from '../data';

interface HomeViewProps {
  onTabChange: (tab: AppTab) => void;
  onAdmissionClick: () => void;
}

export default function HomeView({ onTabChange, onAdmissionClick }: HomeViewProps) {
  // Hero slide toggle
  const [heroIndex, setHeroIndex] = useState(0);
  const heroSlides = [
    {
      title: 'Let your children discover their full potential',
      subtitle: 'Bharathi Matric. Hr. Sec. School - Vijayamangalam',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9tt5z70-A13u9zdujFCI3VjlRxszXQOafLXmqDgJzC_8jtlIEqPbgp3776ryzpyBDAkWA6U4Uwv2OO5RQreeNgiHpLbJGdpJwMIXiII27su1rcZEK2i38KtbFVmVbcdhJG2P2Yz0Y7tM7PPs5_cl099RtTEJLAROMUHsrMNCZekhJpq9KcOGv4z1I3IFCMOBjFn79F4zo1A4daztHLmLdgYUIVKYESC9o12axuZtDtHc7TY-Z0AIN3NyeXoDn0LkRUSBDClJzCK_y',
      desc: 'Nurturing young minds with holistic learning models, traditional cultural values, and modern scholastic frameworks since 1999.'
    },
    {
      title: 'Excellence in Academic Guidance & Character Formation',
      subtitle: 'Achieving State Ranks and Professional College Admits Year on Year',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAA0fWhdP1eWLzwvUyz9voYMBrixElKeP61Fk8c0RnCp79jvIl57bjmDe7MP5-JSatH8TS68N2TFvJ_PiiTDl1IzjBqH0lE_3_coIJL1HFd5gF_IpV8xeHUnfm3KrfKdOX8QIuBFIhUo6BOSdJlaTOrxYEBWVp9phQvo06FTWtrP3jNtrBx6cG82VI59SPQqUYBIxwmatmLe4xCpeOpnnsvAtNuv7zL-cLw9VLzs8eUj7PLvhUCI83qiq7Ky79Geka213wR-dJRQsb-',
      desc: 'Fully equipped computational laboratories, resourceful libraries, state sports grounds, and expert subject specialists.'
    }
  ];

  // Auto-slide effect
  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev === 0 ? 1 : 0));
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  // Selected student success story modal
  const [selectedStudent, setSelectedStudent] = useState<any | null>(null);



  // Quick school statistics
  const stats = [
    { value: '25+', label: 'Years of Legacy', text: 'Established in 1999' },
    { value: '100%', label: 'Board Pass Rate', text: 'Consecutive perfect results' },
    { value: '1500+', label: 'Bright Alumni', text: 'In medical, engineering, and tech' },
    { value: '45+', label: 'Expert Educators', text: 'Nurturing master teachers' }
  ];

  return (
    <div className="w-full flex flex-col bg-[#fcf9f8]">
      {/* 1. Hero Presentation Section */}
      <section className="relative h-[480px] md:h-[600px] overflow-hidden bg-black text-white">
        <div className="absolute inset-0 z-0">
          <video 
            src="/hero-video.mp4" 
            autoPlay 
            loop 
            muted 
            playsInline
            poster={heroSlides[heroIndex].image}
            className="w-full h-full object-cover transition-all duration-1000 transform scale-102"
          />
        </div>

        {/* Content Container */}
        <div className="relative z-10 h-full w-full max-w-[1200px] mx-auto px-6 flex flex-col justify-center items-center text-center gap-4">
          {/* Soft radial shade that is not a box */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] md:w-[800px] h-[300px] md:h-[400px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-black/80 via-black/30 to-transparent -z-10 pointer-events-none rounded-full blur-xl" />

          <h2 className="text-3xl md:text-5xl font-black max-w-3xl leading-tight tracking-tight text-white select-none drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
            {heroSlides[heroIndex].title}
          </h2>
          <p className="text-sm md:text-base text-white max-w-2xl leading-relaxed font-sans select-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] font-medium">
            {heroSlides[heroIndex].desc}
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-4">
            <button
              onClick={onAdmissionClick}
              className="bg-[#006b33] text-white hover:bg-[#008742] font-semibold px-6 py-3 rounded-lg flex items-center gap-2 shadow-xl drop-shadow-[0_4px_8px_rgba(0,0,0,0.3)] active:scale-95 transition-all cursor-pointer"
            >
              Admissions Open
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Manual Slideshow controls */}
        <button
          onClick={() => setHeroIndex((prev) => (prev === 0 ? 1 : 0))}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/40 hover:bg-black/60 p-2 rounded-full text-white cursor-pointer transition-colors"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={() => setHeroIndex((prev) => (prev === 0 ? 1 : 0))}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/40 hover:bg-black/60 p-2 rounded-full text-white cursor-pointer transition-colors"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Slide Indicator circles */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setHeroIndex(idx)}
              className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                idx === heroIndex ? 'bg-[#feb23d] w-6' : 'bg-white/40 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. Bento Quick Service Grid */}
      <section className="py-12 bg-[#f6f3f2] relative z-30">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 -mt-6">
            {/* Curriculum */}
            <div className="bg-white p-6 rounded-xl border border-[#bdcabc] flex flex-col items-center text-center shadow-sm hover:shadow-md transition-all group">
              <div className="w-14 h-14 bg-[#008742]/10 rounded-full flex items-center justify-center mb-4 text-[#006b33] group-hover:scale-115 transition-transform">
                <BookOpen className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-lg text-[#1c1b1b] mb-1.5 font-sans">Curriculum</h3>
              <p className="text-xs md:text-sm text-[#3e4a3f] leading-relaxed font-sans">
                Holistic learning models following state Matriculation standards.
              </p>
            </div>

            {/* Modern Labs */}
            <div className="bg-white p-6 rounded-xl border border-[#bdcabc] flex flex-col items-center text-center shadow-sm hover:shadow-md transition-all group">
              <div className="w-14 h-14 bg-[#008742]/10 rounded-full flex items-center justify-center mb-4 text-[#006b33] group-hover:scale-115 transition-transform">
                <Beaker className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-lg text-[#1c1b1b] mb-1.5 font-sans">Modern Labs</h3>
              <p className="text-xs md:text-sm text-[#3e4a3f] leading-relaxed font-sans">
                State-of-the-art facilities for hands-on, high-clarity scientific discovery.
              </p>
            </div>

            {/* Sports */}
            <div className="bg-white p-6 rounded-xl border border-[#bdcabc] flex flex-col items-center text-center shadow-sm hover:shadow-md transition-all group">
              <div className="w-14 h-14 bg-[#feb23d]/10 rounded-full flex items-center justify-center mb-4 text-[#825500] group-hover:scale-115 transition-transform">
                <Trophy className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-lg text-[#1c1b1b] mb-1.5 font-sans">Sports Area</h3>
              <p className="text-xs md:text-sm text-[#3e4a3f] leading-relaxed font-sans">
                Encouraging physical agility, cooperative values, and rigorous competitive training.
              </p>
            </div>

            {/* Creative Arts */}
            <div className="bg-white p-6 rounded-xl border border-[#bdcabc] flex flex-col items-center text-center shadow-sm hover:shadow-md transition-all group">
              <div className="w-14 h-14 bg-[#008742]/10 rounded-full flex items-center justify-center mb-4 text-[#006b33] group-hover:scale-115 transition-transform">
                <Palette className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-lg text-[#1c1b1b] mb-1.5 font-sans">Creative Arts</h3>
              <p className="text-xs md:text-sm text-[#3e4a3f] leading-relaxed font-sans">
                Nurturing traditional folk and contemporary talent in dance, design, and music.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Statistics Strip */}
      <section className="bg-[#006b33] text-white py-12 px-6">
        <div className="max-w-[1200px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col gap-1 items-center">
              <span className="text-3xl md:text-4xl font-extrabold text-[#89faa5] tracking-tight">{stat.value}</span>
              <span className="text-sm font-bold text-white uppercase tracking-wider">{stat.label}</span>
              <span className="text-xs text-white/70 font-sans">{stat.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Academic Achievements Section */}
      <section className="py-16 bg-white border-b border-[#eae7e7]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <span className="text-[#feb23d] font-bold text-xs uppercase tracking-widest bg-[#feb23d]/10 px-3 py-1 rounded inline-block mb-3">
                Pride of Bharathi
              </span>
              <h2 className="text-3xl font-bold text-[#1c1b1b] leading-tight font-sans tracking-tight">
                Academic Excellence &amp; Toppers
              </h2>
              <p className="text-sm md:text-base text-[#3e4a3f] mt-2 leading-relaxed font-sans">
                We celebrate our students' remarkable milestones in national medical exams, engineering entries, and state level tournaments. Click on any card to read their inspiring story of success!
              </p>
            </div>
            <button
              onClick={() => onTabChange('gallery')}
              className="border border-[#006b33] text-[#006b33] hover:bg-[#008742] hover:text-white transition-all font-semibold font-sans px-5 py-2.5 rounded-lg active:scale-95 cursor-pointer whitespace-nowrap self-start md:self-end"
            >
              Academic Gallery
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievementsData.map((student) => (
              <div 
                key={student.id}
                onClick={() => setSelectedStudent(student)}
                className="bg-[#fcf9f8] border border-[#bdcabc] rounded-xl overflow-hidden hover:border-[#006b33] hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 cursor-pointer group"
              >
                <div className="h-56 relative overflow-hidden bg-gray-200">
                  <img
                    src={student.image}
                    alt={student.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-[#feb23d] text-[#6e4700] text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full shadow-sm">
                    {student.badge}
                  </div>
                </div>
                <div className="p-5 text-center">
                  <span className="text-xs font-bold text-[#825500] uppercase tracking-wider block">
                    {student.role}
                  </span>
                  <h4 className="font-bold text-lg text-[#1c1b1b] mt-1 group-hover:text-[#006b33] transition-colors font-sans">
                    {student.name}
                  </h4>
                  <p className="text-xs text-[#3e4a3f] mt-1 font-sans">
                    {student.college}
                  </p>
                  <span className="text-xs text-[#006b33] font-semibold mt-3 inline-flex items-center gap-0.5 group-hover:underline">
                    Read Success Bio <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Our Core Facilities Snapshot */}
      <section className="py-16 bg-[#fcf9f8]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#006b33] font-bold text-xs uppercase tracking-widest bg-[#008742]/10 px-3 py-1 rounded inline-block mb-3">
              Elite Infrastructure
            </span>
            <h2 className="text-3xl font-bold text-[#1c1b1b] font-sans tracking-tight">Our Facilities</h2>
            <div className="h-1 w-20 bg-[#006b33] mx-auto mt-2 rounded" />
            <p className="text-[#3e4a3f] text-sm md:text-base max-w-xl mx-auto mt-3 font-sans">
              Providing an safe-designed and practical stimulation setup where theoretical education meets world-class laboratories.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Lab card */}
            <div className="bg-white border border-[#bdcabc] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all group">
              <div className="aspect-video relative overflow-hidden bg-gray-100">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLR83spgMVRQNmTH-_fyUpPQKQsMvkc5lKNwOLC8m9GiFzKe759baz6KV7X7FCTGYOcojbSAYNdRpOr0XaPEBsvR9bMYwWGvZV8UKPvevLxjInnKPjxQHAAQjJTQPsimDK_jl8uNSHcECb9TTDnJ0sAuPtp0fVKS9z7EqQJhrP3WG9YQ_E90vlaPWprQG5VN-YOa2Dsa2K1_fOYwHGAosG855vSRF1J_nBj1c5aVN8MTTaYFANeV-NeNsnz9ObIJYZ5oS_uh68oKjY" 
                  alt="Science laboratories" 
                  className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg text-[#1c1b1b] mb-2 font-sans group-hover:text-[#006b33] transition-colors">Science Laboratories</h3>
                <p className="text-xs md:text-sm text-[#3e4a3f] leading-relaxed mb-4 font-sans">
                  Fully equipped physics, chemistry, and biology experimental suites for hands-on conceptual practice.
                </p>
                <button
                  onClick={() => onTabChange('facilities')}
                  className="text-sm font-bold text-[#006b33] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  Explore Laboratories <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Library card */}
            <div className="bg-white border border-[#bdcabc] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all group">
              <div className="aspect-video relative overflow-hidden bg-gray-100">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-w7Jgs-CX8XMLj5mJEDdudre5sakIYbgJQp9T9GsJfGqNgcVXHdhxrEKCRGF1iNXUziG401D0zpR8fYYmWqNquDm-tWhgl0C0R_ltOankujXoRlmO8H7rzNS937IusBuEMplTi4SMctusp_M_eqx2Hp8eJ0D37T65phA8z_q3tMl68vXW_OCHGm3Q_sqLXysDtWJ9HEoCIpKiI4PpP5wpLo4GfDFaDHr6yOwJRWQ9oTet7IxoWsm47u2MvFaKzyetUmMUjV6jlAt7" 
                  alt="Resource Library" 
                  className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg text-[#1c1b1b] mb-2 font-sans group-hover:text-[#006b33] transition-colors">Digital Library</h3>
                <p className="text-xs md:text-sm text-[#3e4a3f] leading-relaxed mb-4 font-sans">
                  A massive collection of over 15,000 reference logs, digital catalogs, and publications.
                </p>
                <button
                  onClick={() => onTabChange('facilities')}
                  className="text-sm font-bold text-[#006b33] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  Explore Library <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Playground card */}
            <div className="bg-white border border-[#bdcabc] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all group">
              <div className="aspect-video relative overflow-hidden bg-gray-100">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9gQI9VZ56wtRx8Dqd2BWXAo9-hhxrWflc3QkhqwEPLN2nontfFi7WvStF0y_7WMAYM5VbsjIyLlsbv6yoALMrnuPzw86Qd2Mjjqy16t_s82nDHgjt4whdAAX3e8_sDQzY_MJIM6AFywGKKD_MaeHh8Ph6jnbrwnsawO_DGULsJs6114r4EAezPGbjJULU8EjQK1OyPuQWMR32Iex9XtdyDWvaH3t1iZ7uzTAL4o_thEJzpGbAN8_RZeaKBgoL90Oc-f_iPjGOrbdp" 
                  alt="Sports fields" 
                  className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg text-[#1c1b1b] mb-2 font-sans group-hover:text-[#006b33] transition-colors">Sports Arena</h3>
                <p className="text-xs md:text-sm text-[#3e4a3f] leading-relaxed mb-4 font-sans">
                  Spacious athletic court lines, basketball court, synthetic tracks, and gymnastics.
                </p>
                <button
                  onClick={() => onTabChange('facilities')}
                  className="text-sm font-bold text-[#006b33] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  Explore Campus Sports <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Direct Admission CTA Banner */}
      <section className="bg-gradient-to-br from-[#006b33] to-[#008742] py-16 text-center text-white relative overflow-hidden px-6">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <rect width="20" height="20" fill="none" />
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          <h2 className="text-2xl md:text-4xl font-extrabold mb-4 font-sans tracking-tight">Empower Your Child's Future Today</h2>
          <p className="text-sm md:text-base text-[#f6fff3]/95 mb-8 max-w-xl leading-relaxed font-sans">
            Admissions for the academic cycle of 2026-27 are currently open! Enroll your son or daughter to discover their real and unrestricted scholarly potential.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 w-full sm:w-auto">

            <button
              onClick={() => onTabChange('contact')}
              className="border-2 border-white/40 text-white hover:bg-white/10 px-8 py-4 rounded-xl font-bold text-base md:text-lg transition-all cursor-pointer"
            >
              Contact Admissions
            </button>
          </div>
        </div>
      </section>

      {/* SUCCESS STUDENT DIALOG */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-gray-100 flex flex-col">
            <div className="p-6 flex flex-col items-center text-center border-b border-gray-100">
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#006b33] shadow-md mb-4 bg-gray-50">
                <img src={selectedStudent.image} alt={selectedStudent.name} className="w-full h-full object-cover" />
              </div>
              <span className="text-xs bg-[#feb23d]/10 text-[#825500] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                {selectedStudent.role}
              </span>
              <h3 className="text-2xl font-bold text-[#1a1a1a] mt-2 font-sans">{selectedStudent.name}</h3>
              <p className="text-xs text-[#006b33] font-semibold">{selectedStudent.college}</p>
            </div>
            <div className="p-6 flex flex-col gap-3 text-sm text-[#3e4a3f] leading-relaxed font-sans bg-gray-50">
              <p>
                <strong>My Preparation Journey:</strong> "Studying at Bharathi Matriculation offered me absolute conceptual support. The custom tests, dedicated doubt sessions, and daily science lectures motivated me deeply."
              </p>
              <p>
                <strong>Principal’s Highlight:</strong> "{selectedStudent.name} is a person of marvelous academic stamina. Throughout the curriculum, they consistently integrated research questions with practical experiments."
              </p>
            </div>
            <div className="p-4 bg-white flex justify-end">
              <button
                onClick={() => setSelectedStudent(null)}
                className="bg-[#006b33] text-white font-sans font-semibold text-xs py-2 px-4 rounded-lg hover:bg-[#005226] cursor-pointer"
              >
                Close Success Bio
              </button>
            </div>
          </div>
        </div>
      )}


    </div>
  );
}
