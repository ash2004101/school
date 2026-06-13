import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import FacilitiesView from './components/FacilitiesView';
import GalleryView from './components/GalleryView';
import ContactView from './components/ContactView';
import { AppTab } from './types';

export default function App() {
  const [currentTab, setCurrentTab] = useState<AppTab>('home');

  // Automatically scroll to top whenever user switches tabs
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentTab]);

  const handleAdmissionClick = () => {
    setCurrentTab('contact');
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#fcf9f8] text-[#1c1b1b] font-sans">
      {/* Shared Navigation Header */}
      <Header 
        currentTab={currentTab} 
        onTabChange={setCurrentTab} 
        onAdmissionClick={handleAdmissionClick} 
      />

      {/* Main Dynamic View Area */}
      <main className="flex-grow">
        {currentTab === 'home' && (
          <HomeView 
            onTabChange={setCurrentTab} 
            onAdmissionClick={handleAdmissionClick} 
          />
        )}
        {currentTab === 'about' && (
          <AboutView 
            onTabChange={setCurrentTab} 
            onAdmissionClick={handleAdmissionClick} 
          />
        )}
        {currentTab === 'facilities' && (
          <FacilitiesView 
            onTabChange={setCurrentTab} 
            onAdmissionClick={handleAdmissionClick} 
          />
        )}
        {currentTab === 'gallery' && (
          <GalleryView />
        )}
        {currentTab === 'contact' && (
          <ContactView />
        )}
      </main>

      {/* Shared Footer block */}
      <Footer 
        onTabChange={setCurrentTab} 
        onAdmissionClick={handleAdmissionClick} 
      />
    </div>
  );
}
