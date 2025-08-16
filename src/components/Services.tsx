import React, { useState } from 'react';
import { 
  Heart, 
  Microscope, 
  Shield, 
  Dna, 
  Activity, 
  Sparkles, 
  Target, 
  Scissors,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const Services = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const services = [
    {
      icon: Heart,
      title: 'Advanced IVF Excellence',
      description: 'State-of-the-art IVF and ICSI technologies with personalized protocols for optimal success rates',
      features: ['Latest Laboratory Technology', 'Personalized Treatment Plans', 'High Success Rates'],
      highlight: true,
      image: '/Advanced-IVF-Excellence.png'
    },
    {
      icon: Microscope,
      title: 'Male Fertility Mastery',
      description: 'Comprehensive solutions for male factor infertility with advanced diagnostic techniques',
      features: ['Sperm Analysis', 'Hormonal Assessment', 'Surgical Interventions'],
      highlight: false,
      image: '/Male-Fertility-Mastery.png'
    },
    {
      icon: Shield,
      title: 'Onco-Fertility Pioneer',
      description: 'Groundbreaking fertility preservation for cancer patients - first in India',
      features: ['Egg/Sperm Banking', 'Pre-treatment Planning', 'Post-cancer Care'],
      highlight: true,
      image: '/Onco-Fertility-Pioneer.png'
    },
    {
      icon: Dna,
      title: 'Genetic Screening PGD',
      description: 'Preimplantation genetic diagnosis ensuring healthy embryo selection',
      features: ['Genetic Counseling', 'Embryo Testing', 'Family Planning'],
      highlight: false,
      image: '/Genetic-Screening-PGD.png'
    },
    {
      icon: Activity,
      title: 'Hormonal Harmony',
      description: 'Expert reproductive endocrinology management for optimal fertility outcomes',
      features: ['Hormone Analysis', 'PCOS Treatment', 'Ovulation Disorders'],
      highlight: false,
      image: '/Hormonal-Harmony.png'
    },
    {
      icon: Sparkles,
      title: 'Ovarian Rejuvenation',
      description: 'Revolutionary PRP therapy for ovarian function enhancement',
      features: ['PRP Treatment', 'Ovarian Health', 'Natural Enhancement'],
      highlight: true,
      image: '/Ovarian-Rejuvenation.png'
    },
    {
      icon: Target,
      title: 'Implantation Success',
      description: 'Specialized protocols for recurrent implantation failure treatment',
      features: ['Advanced Diagnostics', 'Immune Testing', 'Success Optimization'],
      highlight: false,
      image: '/Implantation-Success.png'
    },
    {
      icon: Scissors,
      title: 'Minimally Invasive Surgery',
      description: 'Advanced laparoscopic techniques for reproductive health optimization',
      features: ['Laparoscopic Surgery', 'Quick Recovery', 'Precision Techniques'],
      highlight: false,
      image: '/Minimally-Invasive-Surgery.png'
    }
  ];

  // Calculate items per slide based on screen size
  const getItemsPerSlide = () => {
    if (typeof window !== 'undefined') {
      if (window.innerWidth >= 1024) return 3; // Desktop
      if (window.innerWidth >= 768) return 2;  // Tablet
      return 1; // Mobile
    }
    return 3; // Default
  };

  const [itemsPerSlide, setItemsPerSlide] = useState(getItemsPerSlide());

  // Update items per slide on window resize
  React.useEffect(() => {
    const handleResize = () => {
      setItemsPerSlide(getItemsPerSlide());
      // Reset to first slide if current slide is out of bounds
      const maxSlides = Math.ceil(services.length / getItemsPerSlide());
      if (currentSlide >= maxSlides) {
        setCurrentSlide(0);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [currentSlide, services.length]);

  const maxSlides = Math.ceil(services.length / itemsPerSlide);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % maxSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + maxSlides) % maxSlides);
  };

  const getCurrentServices = () => {
    const startIndex = currentSlide * itemsPerSlide;
    return services.slice(startIndex, startIndex + itemsPerSlide);
  };

  return (
    <section className="py-16 bg-gradient-to-br from-[#FFE1E0]/20 to-slate-50" id="specializations">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 font-serif mb-6">
            Signature
            <span className="block text-transparent bg-clip-text 
                           bg-gradient-to-r from-[#EB5490] to-[#2F3A8F]">
              Specializations
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto font-light leading-relaxed">
            Comprehensive fertility solutions with 25+ years of expertise, combining 
            cutting-edge technology with personalized care for your unique journey
          </p>
        </div>

        {/* Slider Container */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white shadow-lg hover:bg-[#EB5490] hover:text-white rounded-full flex items-center justify-center transition-all duration-300 group -ml-6"
            disabled={maxSlides <= 1}
          >
            <ChevronLeft className="w-6 h-6 text-[#2F3A8F] group-hover:text-white" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white shadow-lg hover:bg-[#EB5490] hover:text-white rounded-full flex items-center justify-center transition-all duration-300 group -mr-6"
            disabled={maxSlides <= 1}
          >
            <ChevronRight className="w-6 h-6 text-[#2F3A8F] group-hover:text-white" />
          </button>

          {/* Services Slider */}
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {Array.from({ length: maxSlides }).map((_, slideIndex) => (
                <div 
                  key={slideIndex}
                  className="w-full flex-shrink-0"
                >
                  <div className={`grid gap-8 ${
                    itemsPerSlide === 3 ? 'grid-cols-3' : 
                    itemsPerSlide === 2 ? 'grid-cols-2' : 
                    'grid-cols-1'
                  }`}>
                    {services
                      .slice(slideIndex * itemsPerSlide, (slideIndex + 1) * itemsPerSlide)
                      .map((service, index) => (
                        <div
                          key={slideIndex * itemsPerSlide + index}
                          className={`${
                            service.highlight
                              ? 'bg-gradient-to-br from-[#FFE1E0] to-white border-[#EB5490]/20'
                              : 'bg-white border-slate-200/50'
                          } rounded-2xl p-6 shadow-lg border hover:shadow-xl 
                          hover:scale-105 transition-all duration-500 group cursor-pointer 
                          flex flex-col h-full`}
                        >
                          {/* Service Image */}
                          <div className="aspect-video rounded-xl overflow-hidden mb-6">
                            <img 
                              src={service.image} 
                              alt={service.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                          </div>

                          {/* Icon */}
                          <div className={`w-12 h-12 rounded-xl ${
                            service.highlight 
                              ? 'bg-gradient-to-br from-[#EB5490] to-[#2F3A8F]' 
                              : 'bg-gradient-to-br from-slate-100 to-slate-200'
                          } flex items-center justify-center mb-4 group-hover:scale-110 
                          transition-transform duration-300`}>
                            <service.icon className={`w-6 h-6 ${
                              service.highlight ? 'text-white' : 'text-slate-700'
                            }`} />
                          </div>

                          {/* Content */}
                          <h3 className="text-xl font-bold text-slate-900 font-serif mb-3">
                            {service.title}
                          </h3>
                          <p className="text-slate-600 leading-relaxed mb-4 flex-grow">
                            {service.description}
                          </p>

                          {/* Features */}
                          <div className="space-y-2 mb-6">
                            {service.features.map((feature, featureIndex) => (
                              <div key={featureIndex} className="flex items-center gap-3">
                                <div className={`w-2 h-2 rounded-full ${
                                  service.highlight ? 'bg-[#EB5490]' : 'bg-slate-400'
                                }`}></div>
                                <span className="text-sm text-slate-700 font-medium">
                                  {feature}
                                </span>
                              </div>
                            ))}
                          </div>

                          {/* CTA */}
                          <button className={`w-full py-3 rounded-xl font-semibold
                            transition-all duration-300 ${
                            service.highlight
                              ? 'bg-[#EB5490] text-white hover:bg-[#2F3A8F]'
                              : 'bg-slate-600 text-white hover:bg-[#EB5490]'
                          } hover:shadow-lg transform hover:scale-105`}>
                            Learn More
                          </button>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Slide Indicators */}
          {maxSlides > 1 && (
            <div className="flex justify-center mt-8 space-x-2">
              {Array.from({ length: maxSlides }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? 'bg-[#EB5490] w-8'
                      : 'bg-slate-300 hover:bg-[#EB5490]/50'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex flex-col sm:flex-row items-center gap-6 
                          bg-white rounded-3xl p-8 shadow-xl border border-[#FFE1E0]/30">
            <div className="text-center sm:text-left">
              <h3 className="text-2xl font-bold text-slate-900 font-serif mb-2">
                Ready to Begin Your Journey?
              </h3>
              <p className="text-slate-600">
                Schedule your personalized consultation today
              </p>
            </div>
            <button className="bg-[#EB5490] text-white px-8 py-4 rounded-2xl font-bold 
                             hover:bg-[#2F3A8F]
                             hover:shadow-lg transform hover:scale-105 
                             transition-all duration-300 whitespace-nowrap">
              Book Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;