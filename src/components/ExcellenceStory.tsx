import React from 'react';
import { Award, Globe, Users, BookOpen, Heart, Shield, Star, Trophy, GraduationCap } from 'lucide-react';

const ExcellenceStory = () => {
  const achievements = [
    {
      icon: Award,
      title: 'FRCOG Certified',
      description: 'Fellow of Royal College of Obstetricians & Gynaecologists, London'
    },
    {
      icon: Star,
      title: 'MSc with Distinction',
      description: 'Only Indian to achieve Distinction in MSc (Reproduction & Development) from Bristol University, UK'
    },
    {
      icon: Trophy,
      title: 'FICOG Award',
      description: 'Prestigious award from Federation of Obstetricians & Gynaecologists of India'
    },
    {
      icon: Globe,
      title: 'International Training',
      description: 'Extensive training across UK and Singapore at leading fertility centers'
    }
  ];

  const specializations = [
    'Onco-fertility in cancer patients',
    'First IVF for male cancer patient in India',
    'Ovarian PRP rejuvenation therapy',
    'PGD & embryo biopsy',
    'IVF & reproductive endocrinology',
    'Donor programs & surrogacy',
    'Recurrent implantation failure',
    'Fertility preservation',
    'Male infertility treatment',
    'Embryology & IVF lab quality control'
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-[#FFE1E0]/30 to-white" id="about">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 font-serif mb-6">
            Excellence
            <span className="block text-transparent bg-clip-text 
                           bg-gradient-to-r from-[#EB5490] to-[#2F3A8F]">
              Story
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto font-light leading-relaxed">
            A journey of dedication, innovation, and compassionate care spanning over two decades
          </p>
        </div>

        {/* Doctor Profile Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Doctor Image */}
          <div className="relative">
            <div className="bg-gradient-to-br from-[#FFE1E0] to-[#EB5490]/20 rounded-3xl p-8 shadow-2xl">
              <div className="bg-white rounded-2xl p-4 shadow-lg text-center">
                <div className="w-full h-80 rounded-xl overflow-hidden mb-6">
                <div className="w-full h-96 rounded-xl overflow-hidden mb-6">
                  <img 
                    src="/IMG-20250814-WA00122 copy.jpg" 
                    alt="Dr. Tanya Buckshee Rohatgi - FRCOG Certified"
                    className="w-full h-full object-cover"
                  />
                </div>
                </div>
                <h3 className="text-2xl font-bold text-[#2F3A8F] font-serif mb-2">
                  Dr. Tanya Buckshee Rohatgi
                </h3>
                <p className="text-[#EB5490] font-semibold mb-2">FRCOG, Elite IVF Specialist</p>
                <p className="text-slate-600 text-sm mb-4">
                  Director – Reproductive Medicine, Onco-Fertility & IVF<br/>
                  Director RCOG (London) – Max MHC ST Training Program
                </p>
                <div className="space-y-2 text-sm text-slate-600">
                  <div className="flex items-center justify-center gap-2">
                    <Award className="w-4 h-4 text-[#EB5490]" />
                    <span>Fellow of Royal College (FRCOG)</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <Globe className="w-4 h-4 text-[#EB5490]" />
                    <span>International Training - UK & Singapore</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <Users className="w-4 h-4 text-[#EB5490]" />
                    <span>5000+ Happy Families</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Doctor Details */}
          <div>
            <h3 className="text-3xl font-bold text-slate-900 font-serif mb-6">
              Pioneering Excellence in Reproductive Medicine
            </h3>
            <div className="space-y-6 text-slate-600 leading-relaxed">
              <p className="text-lg">
                With over 23-25+ years of dedicated service in reproductive medicine, 
                Dr. Tanya Buckshee Rohatgi stands as a beacon of hope for thousands 
                of families worldwide.
              </p>
              <p>
                As a Fellow of the Royal College of Obstetricians and Gynaecologists (FRCOG), 
                she brings unparalleled expertise in advanced fertility treatments, 
                combining cutting-edge technology with compassionate patient care.
              </p>
              <p>
                Her pioneering work in Onco-fertility has made her the first specialist 
                to perform IVF for male cancer patients in India, opening new doors of 
                hope for those facing challenging diagnoses.
              </p>
              <p>
                She is the only Indian to achieve Distinction in MSc (Reproduction & Development) 
                from Bristol University, UK, and serves as Training Programme Director – 
                RCOG London (Max MHC), the first in North India.
              </p>
            </div>

            {/* Key Highlights */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-[#FFE1E0]/50 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-[#2F3A8F] font-serif">25+</div>
                <div className="text-sm text-slate-600 font-medium">Years Experience</div>
              </div>
              <div className="bg-[#FFE1E0]/50 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-[#2F3A8F] font-serif">85%</div>
                <div className="text-sm text-slate-600 font-medium">Success Rate</div>
              </div>
              <div className="bg-[#FFE1E0]/50 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-[#2F3A8F] font-serif">5000+</div>
                <div className="text-sm text-slate-600 font-medium">Happy Families</div>
              </div>
              <div className="bg-[#FFE1E0]/50 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-[#2F3A8F] font-serif">First</div>
                <div className="text-sm text-slate-600 font-medium">Male Cancer IVF</div>
              </div>
            </div>
          </div>
        </div>

        {/* Education & Training Section */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-slate-900 font-serif mb-8 text-center">
            Education & International Training
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#FFE1E0]/30">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-[#FFE1E0] rounded-xl flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-[#EB5490]" />
                </div>
                <h4 className="text-xl font-bold text-[#2F3A8F] font-serif">Education</h4>
              </div>
              <ul className="space-y-3 text-slate-600">
                <li>• <strong>MSc (with Distinction)</strong> – IVF & Reproduction, Bristol, UK</li>
                <li>• <strong>FRCOG</strong> – Royal College, London, UK</li>
                <li>• <strong>MBBS & MD</strong> – Lady Hardinge Medical College, Delhi University</li>
                <li>• <strong>Diploma</strong> – Family Planning, Reproductive & Sexual Health, London, UK</li>
                <li>• <strong>Gold Medals</strong> – Secondary & Senior Secondary School levels</li>
              </ul>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#FFE1E0]/30">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-[#FFE1E0] rounded-xl flex items-center justify-center">
                  <Globe className="w-6 h-6 text-[#EB5490]" />
                </div>
                <h4 className="text-xl font-bold text-[#2F3A8F] font-serif">International Training</h4>
              </div>
              <ul className="space-y-3 text-slate-600">
                <li>• High-risk obstetrics & fertility – Leeds Teaching Hospital, UK</li>
                <li>• Advanced IVF & Reproductive Medicine – Leeds Teaching Hospitals NHS, UK</li>
                <li>• First UK-certified specialist for fertility in HIV, Hepatitis patients – Chelsea & Westminster Hospital, London</li>
                <li>• Fellowship in Embryo Biopsy & PGD – Guys & St. Thomas Hospital, London</li>
                <li>• Laparoscopic & minimal access surgery – AIIMS, New Delhi</li>
                <li>• Advanced fertility preservation – KK IVF, Singapore</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Achievements Grid */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-slate-900 font-serif mb-8 text-center">
            Awards & Accomplishments
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border border-[#FFE1E0]/30 text-center hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-[#EB5490] to-[#2F3A8F] rounded-full flex items-center justify-center mx-auto mb-4">
                  <achievement.icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-lg font-bold text-[#2F3A8F] font-serif mb-2">{achievement.title}</h4>
                <p className="text-sm text-slate-600">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Areas of Expertise */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-slate-900 font-serif mb-8 text-center">
            Areas of Expertise
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {specializations.map((specialization, index) => (
              <div key={index} className="bg-white rounded-xl p-4 shadow-md border border-[#FFE1E0]/30 hover:shadow-lg transition-all duration-300">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-[#EB5490] rounded-full flex-shrink-0"></div>
                  <span className="text-slate-700 font-medium">{specialization}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Professional Quote */}
        <div className="bg-gradient-to-r from-[#EB5490] to-[#2F3A8F] rounded-3xl p-12 text-white text-center">
          <div className="max-w-4xl mx-auto">
            <blockquote className="text-2xl md:text-3xl font-light font-serif mb-6 leading-relaxed">
              "Every couple's journey to parenthood is unique. My mission is to provide 
              personalized, compassionate care while leveraging the latest advances in 
              reproductive medicine to turn dreams into reality."
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <div className="text-left">
                <div className="font-bold text-xl">Dr. Tanya Buckshee Rohatgi</div>
                <div className="text-white/80">FRCOG, Director – Reproductive Medicine</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExcellenceStory;