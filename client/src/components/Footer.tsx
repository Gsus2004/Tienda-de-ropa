import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-fashion-charcoal text-white py-12 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-fashion-purple to-fashion-pink bg-clip-text text-transparent">
              StyleHub
            </h3>
            <p className="text-gray-300">
              Tu destino para la moda contemporánea y las últimas tendencias.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Navegación</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-home">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-products">
                  Productos
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-offers">
                  Ofertas
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-contact">
                  Contacto
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Ayuda</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-faq">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-shipping">
                  Envíos
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-returns">
                  Devoluciones
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-sizes">
                  Tallas
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Síguenos</h4>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="text-gray-300 hover:text-white transition-colors"
                data-testid="link-facebook"
              >
                <Facebook className="w-6 h-6" />
              </a>
              <a 
                href="#" 
                className="text-gray-300 hover:text-white transition-colors"
                data-testid="link-instagram"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a 
                href="#" 
                className="text-gray-300 hover:text-white transition-colors"
                data-testid="link-twitter"
              >
                <Twitter className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; 2024 StyleHub. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
