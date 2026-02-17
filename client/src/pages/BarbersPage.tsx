import { useBarbers } from '@/hooks/use-barber-shop';
import { Loader2, Instagram, Twitter } from 'lucide-react';
import { motion } from 'framer-motion';

export default function BarbersPage() {
  const { data: barbers, isLoading } = useBarbers();

  return (
    <div className="min-h-screen bg-background pt-24 pb-16">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-primary uppercase tracking-widest mb-3 font-bold text-sm">The Team</h2>
          <h1 className="font-serif text-5xl md:text-6xl text-foreground mb-6">Master Barbers</h1>
          <p className="text-muted-foreground text-lg">
            Dedicated professionals with years of experience and a passion for the craft.
          </p>
        </motion.div>

        {isLoading ? (
          <div className="flex justify-center"><Loader2 className="animate-spin text-primary w-8 h-8" /></div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {barbers?.map((barber, idx) => (
              <motion.div 
                key={barber.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-card border border-primary/10 overflow-hidden group hover:border-primary/50 transition-colors duration-500"
              >
                <div className="aspect-[4/5] overflow-hidden relative">
                  <img 
                    src={barber.photo} 
                    alt={barber.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                    <div className="flex gap-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <button className="bg-primary p-2 text-primary-foreground hover:bg-white transition-colors">
                        <Instagram size={20} />
                      </button>
                      <button className="bg-primary p-2 text-primary-foreground hover:bg-white transition-colors">
                        <Twitter size={20} />
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="p-6 text-center">
                  <p className="text-primary text-xs font-bold uppercase tracking-widest mb-2">{barber.specialty}</p>
                  <h3 className="text-2xl font-serif text-foreground font-bold mb-3">{barber.name}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{barber.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
