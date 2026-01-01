import Link from 'next/link';
import { Github, Twitter, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-bg-darkest border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-display font-bold text-xl text-text-primary">
              VulpesVortex
            </h3>
            <p className="text-text-secondary text-sm">
              Ferramentas de IA, prompt engineering e gamificação educacional.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-text-primary mb-4">Produto</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/tools" className="text-text-secondary hover:text-text-primary transition-colors">
                  Ferramentas
                </Link>
              </li>
              <li>
                <Link href="/games" className="text-text-secondary hover:text-text-primary transition-colors">
                  Jogos
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-text-secondary hover:text-text-primary transition-colors">
                  Preços
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-text-primary mb-4">Empresa</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-text-secondary hover:text-text-primary transition-colors">
                  Sobre
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-text-secondary hover:text-text-primary transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-text-secondary hover:text-text-primary transition-colors">
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-text-primary mb-4">Social</h4>
            <div className="flex gap-4">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-text-primary transition-colors"
              >
                <Github size={20} />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-text-primary transition-colors"
              >
                <Twitter size={20} />
              </a>
              <a 
                href="mailto:hello@vulpesvortex.com"
                className="text-text-secondary hover:text-text-primary transition-colors"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-text-tertiary">
          <p>&copy; {new Date().getFullYear()} VulpesVortex. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}