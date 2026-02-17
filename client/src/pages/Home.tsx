import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ThreeHero } from '@/components/ThreeHero';
import { BookingModal } from '@/components/BookingModal';
import { useServices, useBarbers, useTestimonials } from '@/hooks/use-barber-shop';
import { Loader2, Star, Scissors, Clock, MapPin } from 'lucide-react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const { data: services, isLoading: servicesLoading } = useServices();
  const { data: barbers, isLoading: barbersLoading } = useBarbers();
  const { data: testimonials } = useTestimonials();
  
  const heroRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Hero Text Animation
    const ctx = gsap.context(() => {
      gsap.from('.hero-text', {
        y: 100,
        opacity: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: 'power4.out',
      });

      // Sections Fade Up
      gsap.utils.toArray<HTMLElement>('.fade-up').forEach((elem) => {
        gsap.from(elem, {
          scrollTrigger: {
            trigger: elem,
            start: 'top 80%',
          },
          y: 60,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
        });
      });
    });

    return () => ctx.revert();
  }, [services, barbers]);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* HERO SECTION */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <ThreeHero />
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h2 className="hero-text text-primary uppercase tracking-[0.3em] mb-4 text-sm md:text-base font-bold">
            Established 2024
          </h2>
          <h1 className="hero-text font-serif text-6xl md:text-8xl lg:text-9xl text-foreground mb-8 leading-tight">
            Blade & <span className="text-primary">Gold</span>
          </h1>
          <p className="hero-text text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            Premium grooming for the modern gentleman. Experience the art of traditional barbering with a touch of luxury.
          </p>
          <div className="hero-text">
            <BookingModal />
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-primary/50">
          <div className="w-[1px] h-16 bg-gradient-to-b from-primary to-transparent mx-auto"></div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section ref={aboutRef} className="py-24 md:py-32 bg-secondary/30 relative">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="fade-up relative">
              <div className="aspect-[4/5] bg-muted relative z-10 overflow-hidden border border-primary/20 group">
                {/* Unsplash image of barber chair/interior */}
                {/* interior dark luxury barber shop */}
                <img 
                  src="https://pixabay.com/get/g54317ace860608765eebdc039d0fb0a82a856075999fa1e787a81718b0e728f1cf5bd6dffa71f033a88c549fed9672cf59beed11a475f173521d61652dbbf8ed_1280.jpg" 
                  alt="Shop Interior" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-700"></div>
              </div>
              {/* Decorative Frame */}
              <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-primary/30 z-0"></div>
            </div>
            
            <div className="fade-up">
              <h2 className="text-primary uppercase tracking-widest mb-2 font-bold text-sm">Our Story</h2>
              <h3 className="font-serif text-4xl md:text-5xl text-foreground mb-6">Mastering the Art of Grooming</h3>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                We believe that a haircut is more than just a routine—it's a ritual. At Blade & Gold, we combine time-honored techniques with modern styling to deliver a look that is uniquely yours.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                From hot towel shaves to precision fades, our master barbers are dedicated to perfection in every detail.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-full text-primary">
                    <Scissors size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">Expert Cuts</h4>
                    <p className="text-sm text-muted-foreground">Precision styling</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-full text-primary">
                    <Star size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">Premium Products</h4>
                    <p className="text-sm text-muted-foreground">Top tier brands</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section ref={servicesRef} className="py-24 md:py-32 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 blur-[100px] pointer-events-none"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16 fade-up">
            <h2 className="text-primary uppercase tracking-widest mb-2 font-bold text-sm">What We Do</h2>
            <h3 className="font-serif text-4xl md:text-5xl text-foreground">Our Services</h3>
            <div className="w-24 h-1 bg-primary mx-auto mt-6"></div>
          </div>

          {servicesLoading ? (
            <div className="flex justify-center p-12"><Loader2 className="animate-spin text-primary w-8 h-8" /></div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services?.map((service, idx) => (
                <div 
                  key={service.id} 
                  className="fade-up group p-8 bg-card border border-primary/10 hover:border-primary/50 transition-all duration-300 relative overflow-hidden"
                  style={{ transitionDelay: `${idx * 100}ms` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="flex justify-between items-start mb-6 relative z-10">
                    <div className="p-3 bg-secondary rounded-full border border-primary/20 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      <Scissors className="w-6 h-6" />
                    </div>
                    <span className="text-2xl font-serif font-bold text-primary">${(service.price / 100).toFixed(0)}</span>
                  </div>
                  
                  <h4 className="text-xl font-bold text-foreground mb-3 relative z-10">{service.name}</h4>
                  <p className="text-muted-foreground mb-6 relative z-10">{service.description}</p>
                  
                  <div className="flex items-center text-sm text-muted-foreground relative z-10">
                    <Clock className="w-4 h-4 mr-2" />
                    <span>{service.duration} minutes</span>
                  </div>
                </div>
              ))}
            </div>
          )}
          
          <div className="text-center mt-12 fade-up">
            <Link href="/services">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-6 text-lg rounded-none">
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* BARBERS SECTION */}
      <section className="py-24 md:py-32 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 fade-up">
            <div>
              <h2 className="text-primary uppercase tracking-widest mb-2 font-bold text-sm">The Team</h2>
              <h3 className="font-serif text-4xl md:text-5xl text-foreground">Meet the Masters</h3>
            </div>
            <Link href="/barbers" className="hidden md:block">
              <span className="text-primary border-b border-primary hover:text-white transition-colors pb-1">View Full Team</span>
            </Link>
          </div>

          {barbersLoading ? (
            <div className="flex justify-center"><Loader2 className="animate-spin text-primary w-8 h-8" /></div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              {barbers?.slice(0, 3).map((barber, idx) => (
                <div key={barber.id} className="fade-up group relative" style={{ transitionDelay: `${idx * 150}ms` }}>
                  <div className="aspect-[3/4] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                    <img 
                      src={barber.photo} 
                      alt={barber.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>
                  </div>
                  
                  <div className="absolute bottom-0 left-0 w-full p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-primary text-sm font-bold uppercase tracking-wider mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{barber.specialty}</p>
                    <h3 className="text-2xl font-serif text-white font-bold">{barber.name}</h3>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black py-16 border-t border-primary/20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="md:col-span-1">
              <Link href="/" className="text-2xl font-serif font-bold text-primary tracking-widest uppercase mb-6 block">
                Blade & Gold
              </Link>
              <p className="text-muted-foreground">
                Elevating the standard of men's grooming. Where tradition meets modern luxury.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6 uppercase tracking-wider">Navigation</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
                <li><Link href="/services" className="hover:text-primary transition-colors">Services</Link></li>
                <li><Link href="/barbers" className="hover:text-primary transition-colors">Barbers</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6 uppercase tracking-wider">Contact</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary shrink-0" />
                  <span>123 Luxury Lane, Beverly Hills, CA 90210</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-primary shrink-0" />
                  <span>Mon-Sat: 9am - 8pm<br/>Sun: 10am - 4pm</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 uppercase tracking-wider">Book Now</h4>
              <p className="text-muted-foreground mb-4">Ready for your next cut?</p>
              <BookingModal />
            </div>
          </div>
          
          <div className="border-t border-white/10 mt-12 pt-8 text-center text-muted-foreground text-sm">
            © 2024 Blade & Gold. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
