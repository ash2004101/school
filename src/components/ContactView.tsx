import React, { useState } from 'react';
import { 
  Phone, Mail, MapPin, Send, MessageCircle, Clock, Globe,
  CheckCircle, ArrowUpRight, HelpCircle, User, MessageSquare, Compass, Eye
} from 'lucide-react';
import { Inquiry } from '../types';

export default function ContactView() {

  // Form states
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [inqType, setInqType] = useState('Admissions Inquiry');
  const [messageText, setMessageText] = useState('');


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !email || !messageText) {
      alert('Please fill out the required inquiry inputs!');
      return;
    }

    const newId = 'inq_' + Date.now();
    const newInquiry: Inquiry = {
      id: newId,
      name: `${firstName} ${lastName}`.trim(),
      email: email,
      type: inqType,
      message: messageText,
      timestamp: 'Just Now',
      status: 'Received'
    };

    // Reset form states
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
    setMessageText('');

    alert(`Thank you ${newInquiry.name}! Your inquiry regarding "${newInquiry.type}" has been received. Our team will contact you shortly.`);
  };

  return (
    <div className="w-full flex flex-col bg-[#fcf9f8]">
      {/* 1. Page Title Hero */}
      <section className="bg-white border-b border-[#eae7e7] py-12 md:py-16 text-center shrink-0">
        <div className="max-w-3xl mx-auto px-6">

          <h2 className="text-3xl md:text-5xl font-black text-[#1c1b1b] mt-3 font-sans tracking-tight">
            Contact &amp; Staff Inquiry
          </h2>
          <div className="h-1 w-20 bg-[#006b33] mx-auto mt-3 rounded" />
          <p className="text-sm md:text-base text-[#3e4a3f] mt-4 leading-relaxed font-sans">
            Have questions about Admissions, Sports coaching, or school transport? Write us directly and receive a live response on our inquiry board!
          </p>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto w-full px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* 2. Direct Contact cards on Left (lg:col-span-4) */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <h3 className="text-xl font-bold text-[#1c1b1b] font-sans border-b border-gray-100 pb-3">
            Institutional Desk Details
          </h3>

          <div className="bg-white border border-[#bdcabc] rounded-2xl flex flex-col divide-y divide-[#bdcabc] shadow-sm overflow-hidden">
            {/* MapPin */}
            <div className="p-5 flex items-start gap-4 hover:bg-gray-50 transition-colors">
              <div className="w-10 h-10 bg-[#008742]/10 rounded-full flex items-center justify-center text-[#006b33] shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="font-sans">
                <h4 className="font-bold text-[#1a1a1a] text-sm md:text-base">Campus Address</h4>
                <p className="text-xs md:text-sm text-[#3e4a3f] mt-1 leading-relaxed">
                  Near Bus Stand, Vijayamangalam, Erode, Tamil Nadu — 638056
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="p-5 flex items-start gap-4 hover:bg-gray-50 transition-colors">
              <div className="w-10 h-10 bg-[#008742]/10 rounded-full flex items-center justify-center text-[#006b33] shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="font-sans">
                <h4 className="font-bold text-[#1a1a1a] text-sm md:text-base">Direct Helpline</h4>
                <p className="text-xs md:text-sm font-semibold text-[#006b33] mt-1">
                  04294 - 245678, +91 98427 78345
                </p>
                <p className="text-[10px] text-gray-400 mt-0.5">Mobile: +91 86751 77386</p>
              </div>
            </div>

            {/* Mail */}
            <div className="p-5 flex items-start gap-4 hover:bg-gray-50 transition-colors">
              <div className="w-10 h-10 bg-[#008742]/10 rounded-full flex items-center justify-center text-[#006b33] shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="font-sans">
                <h4 className="font-bold text-[#1a1a1a] text-sm md:text-base">Electronic Inquiries</h4>
                <a href="mailto:bmhsschoolvjm@gmail.com" className="text-xs md:text-sm text-[#006b33] font-bold hover:underline block mt-1">
                  bmhsschoolvjm@gmail.com
                </a>
              </div>
            </div>

            {/* Clock */}
            <div className="p-5 flex items-start gap-4 hover:bg-gray-50 transition-colors">
              <div className="w-10 h-10 bg-[#feb23d]/10 rounded-full flex items-center justify-center text-[#825500] shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="font-sans">
                <h4 className="font-bold text-[#1a1a1a] text-sm md:text-base">Office Timing Handlers</h4>
                <p className="text-xs text-[#3e4a3f] mt-1">
                  Monday to Saturday: 8:30 AM to 5:00 PM IST
                </p>
              </div>
            </div>
          </div>


        </div>

        {/* 3. Inquiry Form on Right (lg:col-span-8) */}
        <div className="lg:col-span-6 flex flex-col gap-8">
          <div className="bg-white border border-[#bdcabc] p-6 md:p-8 rounded-2xl shadow-xs">
            <h3 className="text-xl font-bold text-[#006b33] font-sans mb-2 tracking-tight">
              Inquiry Form Desk
            </h3>
            <p className="text-xs text-[#3e4a3f] font-sans mb-6">
              Required inputs are highlighted in green border. Send your question to obtain a simulated response.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 font-sans">First Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Ramesh"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full bg-gray-50 border border-[#bdcabc] rounded-lg p-3 text-sm focus:outline-none focus:border-[#006b33] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 font-sans">Last Name</label>
                  <input
                    type="text"
                    placeholder="e.g., Kumar"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full bg-gray-50 border border-[#bdcabc] rounded-lg p-3 text-sm focus:outline-none focus:border-[#006b33] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 font-sans">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="name@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-gray-50 border border-[#bdcabc] rounded-lg p-3 text-sm focus:outline-none focus:border-[#006b33] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 font-sans">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-gray-50 border border-[#bdcabc] rounded-lg p-3 text-sm focus:outline-none focus:border-[#006b33] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 font-sans">Topic of Interest</label>
                <select
                  value={inqType}
                  onChange={(e) => setInqType(e.target.value)}
                  className="w-full bg-gray-50 border border-[#bdcabc] rounded-lg p-3 text-sm focus:outline-none focus:border-[#006b33] transition-colors"
                >
                  <option value="Admissions Inquiry">Admissions Matriculation</option>
                  <option value="CBSE International Inq">CBSE Sister School</option>
                  <option value="Sports Coaching Details">Sports &amp; Athletics coaching</option>
                  <option value="School Bus route info">Transportation &amp; Bus Routes</option>
                  <option value="Staff Recruitment">Careers &amp; Teacher Vacancies</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 font-sans">Inquiry Description *</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Detail your question or specific support request here..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  className="w-full bg-gray-50 border border-[#bdcabc] rounded-lg p-3 text-sm focus:outline-none focus:border-[#006b33] transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#006b33] text-white hover:bg-[#005226] font-bold py-3.5 rounded-lg active:scale-98 transition-all flex items-center justify-center gap-2 text-sm shadow-md cursor-pointer"
              >
                Send Inquiry Message
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>


        </div>
      </section>

      {/* Full-width Map Section */}
      <section className="max-w-[1200px] mx-auto w-full px-6 pb-16">
        <h3 className="text-xl font-bold text-[#1c1b1b] font-sans mb-6 text-center">
          School Location Map
        </h3>
        <div className="w-full h-[300px] md:h-[350px] rounded-2xl overflow-hidden shadow-sm border border-[#bdcabc]">
          <iframe
            title="School Location Map"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            src="https://maps.google.com/maps?q=Bharathi%20Matriculation%20Higher%20Secondary%20School,%20Vijayamangalam,%20Tamil%20Nadu&t=&z=15&ie=UTF8&iwloc=&output=embed"
          />
        </div>
      </section>
    </div>
  );
}
