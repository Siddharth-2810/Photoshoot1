import { Link } from "wouter";
import { Camera, Facebook, Twitter, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4" data-testid="footer-logo">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Camera className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-primary">Exioraa</span>
            </div>
            <p className="text-muted-foreground mb-6 max-w-md" data-testid="footer-description">
              Your virtual photoshoot studio. We create conceptualized visuals for your brand, transforming ordinary product photos into stunning, professional visuals.
            </p>
            <div className="flex space-x-4">
              <Button 
                variant="ghost" 
                size="sm"
                className="w-10 h-10 p-0 bg-primary/10 hover:bg-primary hover:text-primary-foreground transition-colors"
                data-testid="social-facebook"
              >
                <Facebook className="h-5 w-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                className="w-10 h-10 p-0 bg-primary/10 hover:bg-primary hover:text-primary-foreground transition-colors"
                data-testid="social-twitter"
              >
                <Twitter className="h-5 w-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                className="w-10 h-10 p-0 bg-primary/10 hover:bg-primary hover:text-primary-foreground transition-colors"
                data-testid="social-instagram"
              >
                <Instagram className="h-5 w-5" />
              </Button>
            </div>
          </div>
          
          {/* Services Section */}
          <div>
            <h4 className="font-semibold mb-4" data-testid="footer-services-title">Services</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="#services" className="hover:text-primary transition-colors" data-testid="footer-link-fashion">
                  Fashion Photography
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary transition-colors" data-testid="footer-link-jewelry">
                  Jewelry Photography
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary transition-colors" data-testid="footer-link-food">
                  Food Photography
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary transition-colors" data-testid="footer-link-product">
                  Product Photography
                </a>
              </li>
            </ul>
          </div>
          
          {/* Company Section */}
          <div>
            <h4 className="font-semibold mb-4" data-testid="footer-company-title">Company</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <Link href="/#about" className="hover:text-primary transition-colors" data-testid="footer-link-about">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-primary transition-colors" data-testid="footer-link-contact">
                  Contact
                </Link>
              </li>
              <li>
                <a href="/privacy" className="hover:text-primary transition-colors" data-testid="footer-link-privacy">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" className="hover:text-primary transition-colors" data-testid="footer-link-terms">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-border mt-12 pt-8 text-center text-muted-foreground">
          <p data-testid="footer-copyright">
            &copy; {currentYear} Exioraa. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
