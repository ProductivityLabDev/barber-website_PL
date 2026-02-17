import { useServices } from '@/hooks/use-barber-shop';
import { Loader2, Scissors, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ServicesPage() {
  const { data: services, isLoading } = useServices();

  const categories = ['Haircut', 'Beard', 'Treatment'];

  return (
    <div className="min-h-screen bg-background pt-24 pb-16">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-primary uppercase tracking-widest mb-3 font-bold text-sm">Pricing Menu</h2>
          <h1 className="font-serif text-5xl md:text-6xl text-foreground mb-6">Our Services</h1>
          <p className="text-muted-foreground text-lg">
            Experience premium grooming services tailored to your style.
          </p>
        </motion.div>

        {isLoading ? (
          <div className="flex justify-center"><Loader2 className="animate-spin text-primary w-8 h-8" /></div>
        ) : (
          <div className="space-y-16">
            {categories.map((category) => {
              const categoryServices = services?.filter(s => 
                s.category.toLowerCase().includes(category.toLowerCase())
              ) || [];

              if (categoryServices.length === 0) return null;

              return (
                <div key={category}>
                  <h3 className="text-3xl font-serif text-primary border-b border-primary/20 pb-4 mb-8 inline-block pr-12">
                    {category}s
                  </h3>
                  
                  <div className="grid gap-6">
                    {categoryServices.map((service, idx) => (
                      <motion.div 
                        key={service.id}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                        className="group flex flex-col md:flex-row md:items-center justify-between p-6 bg-card hover:bg-secondary/50 border border-primary/10 hover:border-primary/30 transition-all duration-300"
                      >
                        <div className="flex items-start gap-4">
                          <div className="hidden md:flex p-3 bg-secondary rounded-full text-primary border border-primary/20">
                            <Scissors size={20} />
                          </div>
                          <div>
                            <div className="flex items-center gap-3 mb-1">
                              <h4 className="text-xl font-bold text-foreground">{service.name}</h4>
                              <div className="flex items-center text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded">
                                <Clock size={12} className="mr-1" />
                                {service.duration} min
                              </div>
                            </div>
                            <p className="text-muted-foreground max-w-xl">{service.description}</p>
                          </div>
                        </div>
                        
                        <div className="mt-4 md:mt-0 flex items-center justify-between md:justify-end gap-6 w-full md:w-auto">
                          <div className="text-2xl font-serif font-bold text-primary">
                            ${(service.price / 100).toFixed(0)}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
