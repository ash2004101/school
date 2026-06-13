import React, { useState } from 'react';
import { 
  Filter, Image as ImageIcon, ZoomIn, Calendar, PlusCircle, 
  Trash2, SlidersHorizontal, ArrowLeft, ArrowRight, X, Heart, MessageCircle, UploadCloud 
} from 'lucide-react';
import { GalleryItem } from '../types';
import { galleryData } from '../data';

export default function GalleryView() {
  // Current filtering category state
  const [filter, setFilter] = useState<'all' | 'events' | 'sports' | 'campus'>('all');

  // Master gallery list, merging default parent data and simulated parent uploads
  const [photos, setPhotos] = useState<GalleryItem[]>(galleryData);

  // Lightbox index state (null when closed)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Local likes tracking to simulate parent feedback
  const [likes, setLikes] = useState<Record<string, number>>({});

  const handleLike = (id: string, e: any) => {
    e.stopPropagation();
    setLikes(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + 1
    }));
  };

  const filteredPhotos = photos.filter(p => {
    if (filter === 'all') return true;
    return p.category === filter;
  });

  const nextLightbox = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length);
  };

  const prevLightbox = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length);
  };

  return (
    <div className="w-full flex flex-col bg-[#fcf9f8]">
      {/* 1. Header Hero */}
      <section className="bg-white border-b border-[#eae7e7] py-12 md:py-16 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <span className="text-[#006b33] font-bold text-xs uppercase bg-[#008742]/10 px-3 py-1 rounded inline-block font-sans">
            Capturing Legacies
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-[#1c1b1b] mt-3 font-sans tracking-tight">
            School Gallery Hub
          </h2>
          <div className="h-1 w-20 bg-[#feb23d] mx-auto mt-3 rounded" />
          <p className="text-sm md:text-base text-[#3e4a3f] mt-4 leading-relaxed font-sans">
            Explore our scholastic celebrations, annual sports festivals, and beautiful campus locations.
          </p>
        </div>
      </section>

      {/* 2. Interactive Navigation Filters & Sandbox Section */}
      <section className="max-w-[1200px] mx-auto w-full px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center bg-[#f6f3f2] p-4 rounded-2xl border border-[#bdcabc] gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#3e4a3f] mr-2 ml-1" />
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg text-xs md:text-sm font-semibold transition-all cursor-pointer ${
                filter === 'all' ? 'bg-[#006b33] text-white shadow-sm' : 'hover:bg-[#eae7e7] text-[#3e4a3f]'
              }`}
            >
              All Media ({photos.length})
            </button>
            <button
              onClick={() => setFilter('events')}
              className={`px-4 py-2 rounded-lg text-xs md:text-sm font-semibold transition-all cursor-pointer ${
                filter === 'events' ? 'bg-[#006b33] text-white shadow-sm' : 'hover:bg-[#eae7e7] text-[#3e4a3f]'
              }`}
            >
              School Events ({photos.filter(p => p.category === 'events').length})
            </button>
            <button
              onClick={() => setFilter('sports')}
              className={`px-4 py-2 rounded-lg text-xs md:text-sm font-semibold transition-all cursor-pointer ${
                filter === 'sports' ? 'bg-[#006b33] text-white shadow-sm' : 'hover:bg-[#eae7e7] text-[#3e4a3f]'
              }`}
            >
              Sports Day ({photos.filter(p => p.category === 'sports').length})
            </button>
            <button
              onClick={() => setFilter('campus')}
              className={`px-4 py-2 rounded-lg text-xs md:text-sm font-semibold transition-all cursor-pointer ${
                filter === 'campus' ? 'bg-[#006b33] text-white shadow-sm' : 'hover:bg-[#eae7e7] text-[#3e4a3f]'
              }`}
            >
              Campus Life ({photos.filter(p => p.category === 'campus').length})
            </button>
          </div>
          
          <span className="text-xs text-[#3e4a3f] font-medium font-sans bg-white border border-[#bdcabc] px-3 py-1 rounded-full shadow-2xs">
            Showing <strong className="text-[#006b33]">{filteredPhotos.length}</strong> items
          </span>
        </div>

        {/* 3. Media Presentation Grid */}
        {filteredPhotos.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-2xl border border-dashed border-[#bdcabc]">
            <ImageIcon className="w-12 h-12 text-[#bdcabc] mx-auto mb-3" />
            <h4 className="font-bold text-[#1c1b1b] text-lg font-sans">No photos in this stream</h4>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPhotos.map((p, idx) => (
              <article
                key={p.id}
                onClick={() => setLightboxIndex(idx)}
                className="group bg-white border border-[#bdcabc] rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 cursor-pointer flex flex-col"
              >
                <div className="aspect-square relative overflow-hidden bg-gray-100">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
                  />
                  
                  {/* Subtle category tag */}
                  <span className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-white text-[9px] font-bold tracking-wider px-2 py-0.5 rounded uppercase">
                    {p.category}
                  </span>

                  {/* Absolute Zoom Overlay trigger */}
                  <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-10 h-10 bg-[#006b33] text-white rounded-full flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                      <ZoomIn className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                <div className="p-4 flex-grow flex flex-col gap-1 bg-white relative">
                  <div className="flex items-center gap-1.5 text-gray-400 text-[10px]">
                    <Calendar className="w-3.5 h-3.5" />
                    <span className="font-sans">{p.date}</span>
                  </div>
                  <h4 className="font-bold text-sm md:text-base text-[#1c1b1b] font-sans truncate pr-8 group-hover:text-[#006b33]">
                    {p.title}
                  </h4>
                  <p className="text-xs text-[#3e4a3f] font-sans line-clamp-2 mt-0.5 leading-relaxed">
                    {p.description}
                  </p>

                  <div className="mt-auto pt-3 border-t border-gray-100 flex justify-between items-center text-xs">
                    <button 
                      onClick={(e) => handleLike(p.id, e)}
                      className="flex items-center gap-1.5 text-gray-600 hover:text-red-500 transition-colors py-1 cursor-pointer font-sans"
                    >
                      <Heart className={`w-4 h-4 ${likes[p.id] ? 'fill-red-500 text-red-500' : ''}`} />
                      <span>{likes[p.id] || 0} Likes</span>
                    </button>
                    
                    <span className="text-[10px] bg-gray-50 border border-gray-100 text-[#3e4a3f] px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                      Verified
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>



      {/* FULLSCREEN LIGHTBOX DIALOG */}
      {lightboxIndex !== null && filteredPhotos[lightboxIndex] && (
        <div className="fixed inset-0 bg-black/95 z-[100] flex flex-col justify-between p-4 md:p-8 animate-fade-in text-white">
          {/* Header row */}
          <div className="flex justify-between items-center z-10 shrink-0">
            <div>
              <span className="text-[#feb23d] text-xs font-extrabold uppercase tracking-widest bg-[#feb23d]/10 px-2.5 py-0.5 rounded">
                Category: {filteredPhotos[lightboxIndex].category}
              </span>
              <p className="text-[11px] text-gray-400 mt-0.5">{filteredPhotos[lightboxIndex].date}</p>
            </div>
            
            <button
              onClick={() => setLightboxIndex(null)}
              className="p-2 hover:bg-white/10 rounded-full cursor-pointer text-white"
              title="Close image"
            >
              <X className="w-8 h-8" />
            </button>
          </div>

          {/* Active Image block */}
          <div className="flex-grow flex items-center justify-between gap-4 py-4 relative">
            <button
              onClick={prevLightbox}
              className="p-3 bg-white/5 hover:bg-white/15 rounded-full cursor-pointer text-white z-10 transition-colors"
              title="Previous"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>

            <div className="max-w-[1000px] max-h-[70vh] mx-auto overflow-hidden rounded-xl bg-black/40 flex items-center justify-center p-2 relative">
              <img
                src={filteredPhotos[lightboxIndex].image}
                alt={filteredPhotos[lightboxIndex].title}
                className="max-w-full max-h-[65vh] object-contain rounded-lg shadow-2xl animate-scale-up"
              />
            </div>

            <button
              onClick={nextLightbox}
              className="p-3 bg-white/5 hover:bg-white/15 rounded-full cursor-pointer text-white z-10 transition-colors"
              title="Next"
            >
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>

          {/* Caption footer row */}
          <div className="text-center max-w-2xl mx-auto z-10 shrink-0">
            <h3 className="font-extrabold text-lg sm:text-2xl tracking-tight">{filteredPhotos[lightboxIndex].title}</h3>
            <p className="text-xs sm:text-sm text-gray-300 font-sans mt-1 leading-relaxed">
              {filteredPhotos[lightboxIndex].description}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
