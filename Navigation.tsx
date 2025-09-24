import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth'
    });
    setIsMenuOpen(false);
  };
  const menuItems = [{
    id: 'sobre',
    label: 'Quem Sou Eu'
  }, {
    id: 'servicos',
    label: 'Meus Serviços'
  }, {
    id: 'como-funciona',
    label: 'Como Funciona'
  }, {
    id: 'depoimentos',
    label: 'Depoimentos'
  }, {
    id: 'contato',
    label: 'Contato'
  }];
  return <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'bg-background/90 backdrop-blur-md border-b border-border' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="text-xl font-bold text-foreground cursor-pointer" onClick={() => window.scrollTo({
          top: 0,
          behavior: 'smooth'
        })}>
        </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map(item => <button key={item.id} onClick={() => scrollToSection(item.id)} className="text-muted-foreground hover:text-foreground transition-colors duration-200">
                {item.label}
              </button>)}
            <Button onClick={() => scrollToSection('contato')}>
              Falar Comigo
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && <div className="md:hidden bg-background border-t border-border">
            <div className="py-4 space-y-2">
              {menuItems.map(item => <button key={item.id} onClick={() => scrollToSection(item.id)} className="block w-full text-left px-4 py-2 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-200">
                  {item.label}
                </button>)}
              <div className="px-4 pt-2">
                <Button className="w-full" onClick={() => scrollToSection('contato')}>
                  Falar Comigo
                </Button>
              </div>
            </div>
          </div>}
      </div>
    </nav>;
};
export default Navigation;