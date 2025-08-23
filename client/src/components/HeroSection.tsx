import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="relative h-96 gradient-bg overflow-hidden">
      {/* Hero background overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-30"></div>
      
      {/* Hero background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600')"
        }}
      ></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className="text-white max-w-lg animate-fade-in">
          <h2 className="text-5xl font-bold mb-4">Nueva Colección</h2>
          <p className="text-xl mb-6 text-gray-200">
            Descubre las últimas tendencias en moda contemporánea
          </p>
          <Button 
            className="bg-white text-fashion-purple px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors transform hover:scale-105"
            data-testid="button-explore"
          >
            Explorar Ahora
          </Button>
        </div>
      </div>
    </section>
  );
}
