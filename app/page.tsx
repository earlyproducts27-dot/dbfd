'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Scissors, Sparkles, Droplets, Heart, 
  Star, MapPin, Phone, Mail, Clock, ArrowRight, 
  Instagram, Facebook, Twitter, CheckCircle2, ChevronRight, Gem, Leaf, ShieldCheck
} from 'lucide-react';
import serviceImg1 from '@/src/assets/images/regenerated_image_1781523486020.jpg';
import serviceImg2 from '@/src/assets/images/regenerated_image_1781523708816.jpg';
import serviceImg3 from '@/src/assets/images/regenerated_image_1781523713310.jpg';
import serviceImg4 from '@/src/assets/images/regenerated_image_1781524019949.jpg';
import bridalImg from '@/src/assets/images/regenerated_image_1781524345763.jpg';
import instaImg1 from '@/src/assets/images/regenerated_image_1781528448781.jpg';
import instaImg2 from '@/src/assets/images/regenerated_image_1781528454129.jpg';
import instaImg3 from '@/src/assets/images/regenerated_image_1781528458528.jpg';
import instaImg4 from '@/src/assets/images/regenerated_image_1781528749001.jpg';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Services', href: '#services' },
  { name: 'Bridal Studio', href: '#bridal' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Contact', href: '#contact' }
];

const services = [
  {
    category: 'Hair Services',
    icon: Scissors,
    image: serviceImg1,
    description: 'Elevate your look with our premium styling, spa, keratin, and coloring treatments.',
    servicesList: ['Haircut & Styling', 'Hair Spa', 'Hair Smoothening', 'Hair Coloring', 'Keratin Treatment']
  },
  {
    category: 'Skin Services',
    icon: Sparkles,
    image: serviceImg2,
    description: 'Rejuvenate your skin with our signature facials, hydration, and anti-aging therapies.',
    servicesList: ['Facials', 'Skin Brightening', 'Hydration Treatments', 'Anti-Aging Therapy']
  },
  {
    category: 'Makeup Services',
    icon: Heart,
    image: serviceImg3,
    description: 'Flawless makeup artistry for weddings, parties, and commercial shoots.',
    servicesList: ['Bridal Makeup', 'HD Makeup', 'Airbrush Makeup', 'Party Makeup']
  },
  {
    category: 'Grooming Services',
    icon: Droplets,
    image: serviceImg4,
    description: 'Sophisticated grooming including beard styling, waxing, and more.',
    servicesList: ['Beard Styling', "Men's Grooming", 'Waxing', 'Threading']
  }
];

const features = [
  { title: 'Certified Beauty Experts', icon: Gem, desc: 'Highly trained professionals' },
  { title: 'Premium Products', icon: Sparkles, desc: 'International luxury brands' },
  { title: 'Personalized Consultations', icon: Heart, desc: 'Tailored for your beauty' },
  { title: 'Hygienic Environment', icon: ShieldCheck, desc: 'Top-tier sanitization' },
  { title: 'Latest Techniques', icon: Scissors, desc: 'Modern & advanced methods' },
  { title: 'Luxury Experience', icon: Leaf, desc: 'Relaxing ambient atmosphere' },
];

const packages = [
  {
    name: 'Essential Beauty',
    duration: '2 Hours',
    price: '$99',
    features: ['Basic Haircut & Style', 'Hydrating Facial', 'Classic Manicure', 'Threading'],
    highlight: false
  },
  {
    name: 'Luxury Bridal',
    duration: '6 Hours',
    price: '$499',
    features: ['HD/Airbrush Makeup', 'Premium Hair Styling', 'Bridal Skin Therapy', 'Pre-wedding Consultation'],
    highlight: true
  },
  {
    name: 'Premium Care',
    duration: '4 Hours',
    price: '$249',
    features: ['Keratin Treatment', 'Advanced Anti-Aging Facial', 'Spa Pedicure', 'Full Body Massage'],
    highlight: false
  }
];

const testimonials = [
  {
    name: 'Sarah Jenkins',
    role: 'Bride',
    text: "La Bella transformed me for my wedding day. The HD makeup was flawless and lasted all night. Absolutely the best luxury salon experience I've ever had.",
    rating: 5,
    img: 'https://picsum.photos/seed/user1/150/150'
  },
  {
    name: 'Michael Chen',
    role: 'Regular Client',
    text: 'Their grooming services are top-notch. The ambiance is relaxing and the staff is incredibly professional. Highly recommended for men s styling.',
    rating: 5,
    img: 'https://picsum.photos/seed/user2/150/150'
  },
  {
    name: 'Emma Thompson',
    role: 'Model',
    text: 'I trust La Bella for all my shoots. The keratin treatment rescued my hair, and their skincare routines are magical.',
    rating: 5,
    img: 'https://picsum.photos/seed/user3/150/150'
  }
];

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Shared Animation Variants
  const fadeUp: any = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };
  
  const staggerContainer: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <main className="min-h-screen overflow-x-hidden selection:bg-brand-primary selection:text-white">
      
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#home" className={`font-serif text-3xl tracking-tighter leading-none ${isScrolled ? 'text-brand-button' : 'text-white'}`}>
            LA BELLA<br/><span className={`text-[10px] tracking-[0.4em] font-sans uppercase font-light ${isScrolled ? 'text-brand-muted' : 'text-white/70'}`}>Unisex Salon</span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 items-center">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className={`text-[10px] uppercase tracking-widest font-semibold transition-colors hover:text-brand-primary ${isScrolled ? 'text-brand-muted' : 'text-white/80'}`}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#book" 
              className={`px-6 py-3 rounded-full uppercase tracking-widest text-xs font-bold transition-all border ${isScrolled ? 'bg-brand-button text-white border-brand-button hover:bg-brand-primary' : 'bg-transparent text-white border-white hover:bg-white hover:text-brand-text'}`}
            >
              Book Now
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className={isScrolled ? 'text-brand-text' : 'text-white'} /> : <Menu className={isScrolled ? 'text-brand-text' : 'text-white'} />}
          </button>
        </div>
        
        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full bg-white shadow-lg py-6 px-6 flex flex-col gap-4 md:hidden"
            >
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-brand-text font-medium text-lg border-b border-brand-border pb-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#book" 
                onClick={() => setMobileMenuOpen(false)}
                className="bg-brand-button text-white py-3 text-center mt-4 font-medium"
              >
                Book Appointment
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-brand-secondary opacity-20 blur-3xl rounded-full z-20"></div>
        <Image 
          src="https://picsum.photos/seed/portrait/1920/1080"
          priority
          alt="Premium Salon"
          fill
          className="object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-brand-text/50 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-bg to-transparent/20"></div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 leading-[0.9] drop-shadow-lg"
          >
            Beauty, Style &<br />
            <span className="italic text-brand-primary font-medium">Confidence</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-sm md:text-base text-white/80 mb-10 font-normal max-w-md mx-auto leading-relaxed"
          >
            Experience premium beauty, hair, makeup, skincare, and grooming services crafted for the modern individual.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a href="#book" className="bg-brand-button hover:bg-brand-primary text-white rounded-full px-8 py-4 uppercase text-xs tracking-widest font-bold transition-all flex items-center justify-center gap-3 w-full sm:w-auto">
              Book Appointment
              <ArrowRight size={16} />
            </a>
            <a href="#services" className="bg-[#2e2c2c] backdrop-blur-md border border-white/30 text-white rounded-full hover:bg-[#1f1e1e] hover:text-white px-8 py-4 uppercase text-xs tracking-widest transition-all font-bold w-full sm:w-auto">
              Explore Services
            </a>
          </motion.div>
        </div>
      </section>

      {/* Signature Services */}
      <section id="services" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 relative">
            <div className="absolute top-0 right-1/4 w-32 h-32 rounded-full bg-brand-secondary opacity-10 blur-2xl"></div>
            <h4 className="text-brand-secondary text-xs font-bold tracking-[0.3em] uppercase mb-4">Signature Offerings</h4>
            <h2 className="text-4xl md:text-6xl font-serif text-brand-text">Our Premium Services</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, idx) => (
              <motion.div 
                key={service.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group flex flex-col sm:flex-row bg-white rounded-tl-[80px] rounded-br-[80px] overflow-hidden hover:shadow-2xl transition-all duration-500 border border-brand-border"
              >
                <div className="sm:w-2/5 relative h-64 sm:h-auto overflow-hidden bg-gradient-to-tr from-brand-border to-brand-bg">
                  <Image 
                    src={service.image} 
                    alt={service.category} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 mix-blend-multiply" 
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="sm:w-3/5 p-8 flex flex-col justify-center bg-white">
                  <div className="flex items-center gap-3 mb-4">
                    <service.icon className="text-brand-primary" size={24} />
                    <h3 className="text-2xl font-serif text-brand-text">{service.category}</h3>
                  </div>
                  <p className="text-brand-muted mb-6 text-sm leading-relaxed">{service.description}</p>
                  <ul className="space-y-2 mb-8">
                    {service.servicesList.map(item => (
                      <li key={item} className="flex items-center text-brand-text text-sm">
                        <CheckCircle2 size={16} className="text-brand-secondary mr-2" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a href="#book" className="flex items-center text-brand-primary hover:text-brand-button transition-colors uppercase text-sm tracking-widest font-medium mt-auto group/btn">
                    Book Now <ChevronRight size={16} className="ml-1 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bridal Studio */}
      <section id="bridal" className="relative py-32 px-6">
        <Image 
          src={bridalImg} 
          alt="Bridal Studio" 
          fill 
          className="object-cover" 
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-brand-text/60"></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="glassmorphism p-12 md:p-16 border-white/20 rounded-tl-[80px] rounded-br-[80px]"
          >
            <h4 className="text-brand-primary text-xs font-bold tracking-[0.3em] uppercase mb-4 drop-shadow-sm">The Bridal Studio</h4>
            <h2 className="text-5xl md:text-7xl font-serif text-brand-text mb-6 leading-[0.9]">Bridal Beauty,<br/>Crafted to Perfection</h2>
            <p className="text-brand-text/80 text-sm mb-10 max-w-xl mx-auto leading-relaxed">
              Your wedding day is your most important runway. Our specialized bridal team ensures your transformation is elegant, timeless, and completely stress-free with bespoke packages and trial sessions.
            </p>
            <a href="#book" className="inline-flex items-center gap-3 bg-brand-button hover:bg-brand-primary text-white rounded-full px-8 py-5 uppercase text-xs tracking-widest font-bold transition-all group">
              Book Bridal Consultation
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-6 bg-brand-bg">
        <div className="max-w-7xl mx-auto text-center">
          <h4 className="text-brand-primary font-medium tracking-widest uppercase mb-2">The La Bella Difference</h4>
          <h2 className="text-4xl md:text-5xl font-serif text-brand-text mb-16">Why Choose La Bella</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-brand-primary opacity-5 blur-3xl pointer-events-none"></div>
            {features.map((feature, idx) => (
              <motion.div 
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-10 rounded-tl-[40px] rounded-br-[40px] border border-brand-border hover:-translate-y-2 transition-all duration-300 shadow-sm hover:shadow-xl hover:border-brand-primary/30 group z-10"
              >
                <div className="h-16 w-16 bg-brand-bg rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-brand-primary transition-colors duration-300">
                  <feature.icon size={32} className="text-brand-primary group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-serif text-brand-text mb-3">{feature.title}</h3>
                <p className="text-brand-muted text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h4 className="text-brand-primary font-medium tracking-widest uppercase mb-2">Curated Experiences</h4>
            <h2 className="text-4xl md:text-5xl font-serif text-brand-text">Featured Beauty Packages</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-center">
            {packages.map((pkg, idx) => (
              <motion.div 
                key={pkg.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`p-10 border relative rounded-tl-[40px] rounded-br-[40px] ${pkg.highlight ? 'bg-brand-text text-white border-brand-text shadow-2xl scale-105 md:-my-8 z-10' : 'bg-white border-brand-border text-brand-text hover:border-brand-primary/30 transition-all'}`}
              >
                {pkg.highlight && (
                  <div className="absolute top-0 right-0 bg-brand-secondary text-white text-xs font-bold uppercase tracking-wider py-1 px-4 transform translate-x-2 -translate-y-2 shadow-md">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-serif mb-2">{pkg.name}</h3>
                <p className={`text-sm mb-8 flex items-center ${pkg.highlight ? 'text-white/70' : 'text-brand-muted'}`}>
                  <Clock size={16} className="mr-2" /> {pkg.duration}
                </p>
                <div className="mb-10">
                  <span className="text-5xl font-serif">{pkg.price}</span>
                </div>
                <ul className="space-y-4 mb-10">
                  {pkg.features.map(feat => (
                    <li key={feat} className="flex items-center text-sm">
                      <CheckCircle2 size={16} className={`mr-3 ${pkg.highlight ? 'text-brand-secondary' : 'text-brand-primary'}`} />
                      {feat}
                    </li>
                  ))}
                </ul>
                <a 
                  href="#book" 
                  className={`block text-center py-4 uppercase text-sm tracking-widest transition-colors font-medium border ${
                    pkg.highlight 
                      ? 'bg-brand-secondary text-white border-brand-secondary hover:bg-white hover:text-brand-text' 
                      : 'bg-transparent text-brand-text border-brand-text hover:bg-brand-text hover:text-white'
                  }`}
                >
                  Select Package
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-6 bg-white overflow-hidden relative">
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-brand-bg rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-x-1/2 translate-y-1/2"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-bg rounded-full mix-blend-multiply filter blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2"></div>
        
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <h4 className="text-brand-primary font-medium tracking-widest uppercase mb-16">Client Experiences</h4>
          
          <div className="relative h-64">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 flex flex-col items-center"
              >
                <div className="flex gap-1 text-brand-secondary mb-6">
                  {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                    <Star key={i} size={20} fill="currentColor" />
                  ))}
                </div>
                <p className="text-xl md:text-2xl font-serif text-brand-text mb-8 italic">
                  &quot;{testimonials[activeTestimonial].text}&quot;
                </p>
                <div className="flex items-center gap-4">
                  <Image 
                    src={testimonials[activeTestimonial].img} 
                    alt={testimonials[activeTestimonial].name}
                    width={56}
                    height={56}
                    className="rounded-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="text-left">
                    <h5 className="font-serif font-bold text-brand-text">{testimonials[activeTestimonial].name}</h5>
                    <p className="text-brand-muted text-sm">{testimonials[activeTestimonial].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          
          <div className="flex justify-center gap-2 mt-12">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTestimonial(idx)}
                className={`w-2 h-2 rounded-full transition-all ${idx === activeTestimonial ? 'bg-brand-primary w-6' : 'bg-brand-border'}`}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form & Contact */}
      <section id="contact" className="bg-brand-bg relative">
        <div className="flex flex-col lg:flex-row">
          
          {/* Booking Form */}
          <div id="book" className="lg:w-1/2 py-24 px-6 lg:pl-16 xl:pl-32 flex justify-center flex-col">
            <h4 className="text-brand-primary font-medium tracking-widest uppercase mb-2">Reserve Your Time</h4>
            <h2 className="text-4xl md:text-5xl font-serif text-brand-text mb-10">Book a Consultation</h2>
            
            <form className="space-y-6 max-w-lg" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-brand-muted mb-2">First Name</label>
                  <input type="text" className="w-full border-b border-brand-border bg-transparent py-2 focus:outline-none focus:border-brand-primary transition-colors text-brand-text placeholder-transparent" placeholder="Name" />
                </div>
                <div>
                  <label className="block text-sm text-brand-muted mb-2">Last Name</label>
                  <input type="text" className="w-full border-b border-brand-border bg-transparent py-2 focus:outline-none focus:border-brand-primary transition-colors text-brand-text placeholder-transparent" placeholder="Name" />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-brand-muted mb-2">Phone Number</label>
                  <input type="tel" className="w-full border-b border-brand-border bg-transparent py-2 focus:outline-none focus:border-brand-primary transition-colors text-brand-text placeholder-transparent" placeholder="Phone" />
                </div>
                <div>
                  <label className="block text-sm text-brand-muted mb-2">Email</label>
                  <input type="email" className="w-full border-b border-brand-border bg-transparent py-2 focus:outline-none focus:border-brand-primary transition-colors text-brand-text placeholder-transparent" placeholder="Email" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm text-brand-muted mb-2">Service Selection</label>
                <select className="w-full border-b border-brand-border bg-transparent py-2 focus:outline-none focus:border-brand-primary transition-colors text-brand-text appearance-none">
                  <option value="">Select a service...</option>
                  <option value="hair">Haircut & Styling</option>
                  <option value="skin">Skin Rejuvenation</option>
                  <option value="bridal">Bridal Makeup</option>
                  <option value="grooming">Men&apos;s Grooming</option>
                  <option value="package">Beauty Package</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm text-brand-muted mb-2">Preferred Date</label>
                <input type="date" className="w-full border-b border-brand-border bg-transparent py-2 focus:outline-none focus:border-brand-primary transition-colors text-brand-text" />
              </div>
              
              <div>
                <label className="block text-sm text-brand-muted mb-2">Additional Message</label>
                <textarea rows={3} className="w-full border-b border-brand-border bg-transparent py-2 focus:outline-none focus:border-brand-primary transition-colors text-brand-text placeholder-transparent" placeholder="Message"></textarea>
              </div>
              
              <button type="submit" className="bg-brand-button hover:bg-brand-button-hover text-white w-full py-4 uppercase text-sm tracking-widest transition-colors font-medium mt-6">
                Schedule Appointment
              </button>
            </form>
          </div>

          {/* Contact Details & Image */}
          <div className="lg:w-1/2 relative bg-brand-text text-white py-24 px-6 lg:px-16 xl:px-32 flex flex-col justify-center overflow-hidden">
            <Image 
              src="https://picsum.photos/seed/contact/800/1200" 
              alt="Salon Contact" 
              fill 
              className="object-cover opacity-30 mix-blend-luminosity" 
              referrerPolicy="no-referrer"
            />
            <div className="relative z-10 max-w-lg">
              <h3 className="text-3xl font-serif mb-10">Visit La Bella</h3>
              
              <div className="space-y-8">
                <div className="flex items-start">
                  <MapPin className="text-brand-secondary mt-1 mr-4 shrink-0" />
                  <div>
                    <h5 className="font-medium text-lg mb-1">Our Location</h5>
                    <p className="text-white/70 font-light">123 Luxury Avenue, Fashion District<br/>Beverly Hills, CA 90210</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Phone className="text-brand-secondary mt-1 mr-4 shrink-0" />
                  <div>
                    <h5 className="font-medium text-lg mb-1">Call Us</h5>
                    <p className="text-white/70 font-light">+1 (555) 123-4567<br/>+1 (555) 987-6543</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Mail className="text-brand-secondary mt-1 mr-4 shrink-0" />
                  <div>
                    <h5 className="font-medium text-lg mb-1">Email Us</h5>
                    <p className="text-white/70 font-light">reservations@labellasalon.com</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Clock className="text-brand-secondary mt-1 mr-4 shrink-0" />
                  <div>
                    <h5 className="font-medium text-lg mb-1">Opening Hours</h5>
                    <p className="text-white/70 font-light">Mon-Sat: 9:00 AM - 8:00 PM<br/>Sun: 10:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Showcase */}
      <section className="bg-white">
        <div className="flex flex-col md:flex-row items-stretch h-[60vh] md:h-[40vh]">
          <div className="md:w-1/3 bg-brand-primary p-12 flex flex-col justify-center items-center text-center text-white">
            <Instagram size={48} className="mb-6 opacity-80" />
            <h3 className="text-3xl font-serif mb-4">Follow Our Artistry</h3>
            <p className="font-light opacity-90 mb-8 max-w-xs">Discover our latest transformations, bridal looks, and beauty tips on Instagram.</p>
            <a href="#" className="border border-white hover:bg-white hover:text-brand-primary px-8 py-3 uppercase text-xs tracking-widest transition-colors font-medium">@LaBellaSalon</a>
          </div>
          <div className="md:w-2/3 flex h-full">
            <div className="w-1/4 h-full relative overflow-hidden group">
              <Image src={instaImg1} alt="Insta" fill className="object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
            </div>
            <div className="w-1/4 h-full relative overflow-hidden group">
              <Image src={instaImg2} alt="Insta" fill className="object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
            </div>
            <div className="w-1/4 h-full relative overflow-hidden group">
              <Image src={instaImg3} alt="Insta" fill className="object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
            </div>
            <div className="w-1/4 h-full relative overflow-hidden group">
              <Image src={instaImg4} alt="Insta" fill className="object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-footer text-white pt-20 pb-10 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-white/10 pb-16">
            
            <div className="lg:col-span-1">
              <h3 className="font-serif text-3xl tracking-tighter leading-none mb-6">
                LA BELLA<br/><span className="text-[10px] tracking-[0.4em] font-sans uppercase font-light text-white/70">Unisex Salon</span>
              </h3>
              <p className="text-white/60 font-light text-sm leading-relaxed mb-6">
                Premium unisex salon offering luxury experiences in hair, skin, makeup, and grooming. Redefining modern beauty standards.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-brand-primary hover:border-brand-primary transition-all">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-brand-primary hover:border-brand-primary transition-all">
                  <Facebook size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-brand-primary hover:border-brand-primary transition-all">
                  <Twitter size={18} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-serif text-lg mb-6 tracking-wide">Quick Links</h4>
              <ul className="space-y-3">
                {['Home', 'About Us', 'Bridal Studio', 'Gallery', 'Testimonials'].map(link => (
                  <li key={link}>
                    <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-white/60 hover:text-white transition-colors text-sm flex items-center">
                      <ChevronRight size={14} className="mr-2 opacity-50" /> {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-lg mb-6 tracking-wide">Our Services</h4>
              <ul className="space-y-3">
                {['Hair Styling & Cut', 'Skin Care & Facials', 'Bridal Makeup', 'Nail Artistry', "Men's Grooming"].map(service => (
                  <li key={service}>
                    <a href="#services" className="text-white/60 hover:text-white transition-colors text-sm flex items-center">
                      <ChevronRight size={14} className="mr-2 opacity-50" /> {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-lg mb-6 tracking-wide">Newsletter</h4>
              <p className="text-white/60 text-sm mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
              <form className="flex flex-col gap-3" onSubmit={e => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-primary transition-colors text-white"
                />
                <button type="submit" className="bg-brand-text hover:bg-brand-bg text-white border border-brand-text hover:border-brand-border px-4 py-3 uppercase text-xs tracking-widest transition-colors font-medium text-center">
                  Subscribe
                </button>
              </form>
            </div>

          </div>
          
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm">
              &copy; {new Date().getFullYear()} La Bella Unisex Salon. All Rights Reserved.
            </p>
            <div className="flex gap-6 text-sm text-white/40">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
      
    </main>
  );
}
