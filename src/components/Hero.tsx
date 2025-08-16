import React from 'react';
import { Star, Heart } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#FFE1E0]/20 via-white to-slate-50 pt-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#EB5490] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-[#2F3A8F] rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-[#FFE1E0]/50 px-4 py-2 rounded-full mb-6">
              <Star className="w-4 h-4 text-[#EB5490]" />
              <span className="text-sm font-semibold text-[#2F3A8F]">FRCOG Certified • Director Reproductive Medicine</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-slate-900 font-serif mb-6 leading-tight">
              Dr. Tanya
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#EB5490] to-[#2F3A8F]">
                Buckshee Rohatgi
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-slate-600 mb-4 font-light">
              Director – Reproductive Medicine, Onco-Fertility & IVF
            </p>

            <p className="text-lg text-slate-600 mb-8 max-w-2xl">
              Transform your fertility dreams with 25+ years of global excellence. 
              Pioneer in Onco-fertility, first IVF for male cancer patients in India, 
              FRCOG certified with extensive UK & Singapore training.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button className="bg-[#EB5490] text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-[#2F3A8F] hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                Book Consultation
              </button>
              <button className="border-2 border-[#2F3A8F] text-[#2F3A8F] px-8 py-4 rounded-2xl font-bold text-lg hover:bg-[#2F3A8F] hover:text-white transition-all duration-300">
                View Success Stories
              </button>
            </div>

            {/* Quick Stats */}
          </div>

          {/* Image/Visual */}
          <div className="relative">
            <div className="relative bg-gradient-to-br from-[#FFE1E0] to-[#EB5490]/20 rounded-3xl p-8 shadow-2xl">
              <div className="w-full h-[500px] rounded-2xl overflow-hidden shadow-lg">
                <img 
                  src="/Dr. Tanya.png" 
                  alt="Dr. Tanya Buckshee Rohatgi"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;