import { useState } from "react";
import { Link } from "wouter";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { UploadModal } from "@/components/upload-modal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { 
  Camera, 
  Sparkles, 
  Upload, 
  CheckCircle, 
  Star, 
  Phone, 
  Mail, 
  MessageCircle, 
  MapPin,
  IndianRupee,
  Check
} from "lucide-react";

export default function Home() {
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const { isAuthenticated } = useAuth();

  const handleGetStarted = () => {
    if (isAuthenticated) {
      setIsUploadModalOpen(true);
    } else {
      window.location.href = "/api/login";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section id="home" className="pt-20 min-h-screen bg-gradient-to-br from-background to-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="inline-flex items-center px-3 py-1 bg-accent/10 text-accent hover:bg-accent/20" data-testid="badge-tagline">
                  <Sparkles className="h-4 w-4 mr-2" />
                  Your Virtual Photoshoot Studio
                </Badge>
                <h1 className="text-4xl md:text-6xl font-bold leading-tight" data-testid="text-hero-title">
                  Transform Your Products with
                  <span className="gradient-text block">Professional Visuals</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl" data-testid="text-hero-description">
                  From phone clicks to studio-quality visuals. We create conceptualized visuals for your brand. Perfect for shopkeepers, online sellers, and businesses across India.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={handleGetStarted}
                  className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 rounded-lg font-semibold transition-all hover:scale-105 flex items-center justify-center"
                  data-testid="button-upload-product"
                >
                  <Upload className="h-5 w-5 mr-2" />
                  Upload Your Product
                </Button>
                <Button 
                  variant="outline"
                  asChild
                  className="border border-border hover:bg-secondary text-foreground px-8 py-4 rounded-lg font-semibold"
                  data-testid="button-view-portfolio"
                >
                  <a href="#portfolio">View Portfolio</a>
                </Button>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 pt-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary" data-testid="text-stat-delivery">24-48hr</div>
                  <div className="text-sm text-muted-foreground">Quick Delivery</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary flex items-center justify-center" data-testid="text-stat-price">
                    <IndianRupee className="h-5 w-5" />199
                  </div>
                  <div className="text-sm text-muted-foreground">Starting Price</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary" data-testid="text-stat-styles">5 Styles</div>
                  <div className="text-sm text-muted-foreground">Per Product</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Professional fashion photography showcase" 
                className="rounded-2xl shadow-2xl w-full h-auto animate-float"
                data-testid="img-hero-showcase"
              />
              <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-xl shadow-lg border border-border">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium" data-testid="text-processing-complete">Processing Complete</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4" data-testid="text-services-title">
              Our Professional Photography Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-services-description">
              We create conceptualized visuals for your brand across multiple categories. From fashion to food, electronics to jewelry - we transform your products into compelling brand stories.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                emoji: "👔",
                title: "Clothing & Fashion",
                features: ["Professional model photography", "Flat-lay & catalogue-ready images", "Instagram lifestyle shots"]
              },
              {
                emoji: "💎",
                title: "Jewelry & Accessories",
                features: ["Macro close-ups with luxury backgrounds", "Professional model shots", "Premium jewelry presentations"]
              },
              {
                emoji: "🍽️",
                title: "Food & Beverages",
                features: ["Café-style setups & menu shots", "Packaging for delivery apps", "Instagram-ready food photography"]
              },
              {
                emoji: "📱",
                title: "Electronics & Gadgets",
                features: ["Futuristic & modern styling", "Tech product presentations", "Minimal branding aesthetics"]
              },
              {
                emoji: "💄",
                title: "Beauty & Cosmetics",
                features: ["Premium mockups & luxury backgrounds", "Modern minimalistic styling", "Skincare & beauty presentations"]
              },
              {
                emoji: "🛍️",
                title: "General Products",
                features: ["Catalogue-style photography", "WhatsApp & Instagram ready", "Any product category"]
              }
            ].map((service, index) => (
              <Card key={index} className="bg-card rounded-2xl p-8 shadow-lg border border-border hover-lift" data-testid={`card-service-${index}`}>
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
                    <span className="text-2xl">{service.emoji}</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-card-foreground" data-testid={`text-service-title-${index}`}>
                    {service.title}
                  </h3>
                  <ul className="text-muted-foreground space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <Check className="h-4 w-4 text-primary mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button variant="link" className="text-accent hover:text-accent/80 font-medium p-0" data-testid={`button-service-learn-more-${index}`}>
                    Learn More →
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4" data-testid="text-portfolio-title">
              Before & Digitally Styled After Transformations
            </h2>
            <p className="text-xl text-muted-foreground" data-testid="text-portfolio-description">
              See how we transform ordinary phone photos into stunning, professional brand visuals
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=400&h=300",
                title: "Fashion Item",
                description: "Phone photo → Professional Model & Studio Background",
                status: "Before"
              },
              {
                image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=400&h=300",
                title: "Jewelry Piece",
                description: "Raw photo → Luxury Brand Presentation",
                status: "After"
              },
              {
                image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=400&h=300",
                title: "Food Item",
                description: "Raw photo → Restaurant-Quality Presentation",
                status: "After"
              },
              {
                image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&h=300",
                title: "Electronics",
                description: "Raw photo → Tech Brand Presentation",
                status: "After"
              },
              {
                image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=400&h=300",
                title: "Beauty Products",
                description: "Raw photo → Premium Brand Presentation",
                status: "After"
              },
              {
                image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=400&h=300",
                title: "Home Decor",
                description: "Raw photo → Designer Home Presentation",
                status: "After"
              }
            ].map((item, index) => (
              <Card key={index} className="bg-card rounded-2xl overflow-hidden shadow-lg border border-border hover-lift" data-testid={`card-portfolio-${index}`}>
                <div className="relative h-64">
                  <img 
                    src={item.image} 
                    alt={`${item.status} transformation - ${item.title}`} 
                    className="w-full h-full object-cover"
                    data-testid={`img-portfolio-${index}`}
                  />
                  <Badge 
                    className={`absolute top-4 left-4 ${item.status === 'Before' ? 'bg-red-500' : 'bg-green-500'} text-white`}
                    data-testid={`badge-portfolio-status-${index}`}
                  >
                    {item.status}
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2" data-testid={`text-portfolio-title-${index}`}>{item.title}</h3>
                  <p className="text-sm text-muted-foreground" data-testid={`text-portfolio-description-${index}`}>{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button 
              onClick={handleGetStarted}
              className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 rounded-lg font-semibold transition-all hover:scale-105"
              data-testid="button-start-transformation"
            >
              Start Your Transformation
            </Button>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4" data-testid="text-pricing-title">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-muted-foreground" data-testid="text-pricing-description">
              Choose the perfect plan for your business needs. All prices in Indian Rupees.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Per Product",
                price: "199",
                subtitle: "5 styled images",
                features: ["5 Different Styles", "24-48hr Delivery", "High Resolution", "WhatsApp Ready"],
                buttonText: "Get Started",
                buttonVariant: "default" as const,
                popular: false
              },
              {
                title: "Starter Pack",
                price: "899",
                subtitle: "25 styled images",
                features: ["5 Products × 5 Styles Each", "Priority Support", "Bulk Discount Applied", "Social Media Formats"],
                buttonText: "Choose Plan",
                buttonVariant: "outline" as const,
                popular: false
              },
              {
                title: "Growth Pack",
                price: "1699",
                subtitle: "50 styled images",
                features: ["10 Products × 5 Styles Each", "Premium Support", "Maximum Savings", "Multiple Formats"],
                buttonText: "Best Value",
                buttonVariant: "default" as const,
                popular: true
              },
              {
                title: "Premium Pack",
                price: "2999",
                subtitle: "100 styled images",
                features: ["20 Products × 5 Styles Each", "VIP Support", "Custom Requests", "Brand Guidelines"],
                buttonText: "Enterprise",
                buttonVariant: "outline" as const,
                popular: false
              }
            ].map((plan, index) => (
              <Card 
                key={index} 
                className={`bg-card rounded-2xl p-8 shadow-lg border ${plan.popular ? 'border-2 border-accent relative' : 'border-border'} hover-lift`}
                data-testid={`card-pricing-${index}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-accent text-accent-foreground px-4 py-1" data-testid="badge-most-popular">
                      Most Popular
                    </Badge>
                  </div>
                )}
                <CardContent className="p-0">
                  <div className="text-center mb-6">
                    <h3 className="text-lg font-semibold mb-2" data-testid={`text-plan-title-${index}`}>{plan.title}</h3>
                    <div className="text-3xl font-bold text-primary flex items-center justify-center" data-testid={`text-plan-price-${index}`}>
                      <IndianRupee className="h-6 w-6" />
                      {plan.price}
                    </div>
                    <p className="text-sm text-muted-foreground" data-testid={`text-plan-subtitle-${index}`}>{plan.subtitle}</p>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-3" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    onClick={handleGetStarted}
                    variant={plan.buttonVariant}
                    className={`w-full py-3 font-semibold transition-colors ${
                      plan.buttonVariant === 'default' 
                        ? 'bg-accent hover:bg-accent/90 text-accent-foreground' 
                        : 'border-primary text-primary hover:bg-primary hover:text-primary-foreground'
                    }`}
                    data-testid={`button-pricing-${index}`}
                  >
                    {plan.buttonText}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4" data-testid="text-testimonials-title">
              What Our Customers Say
            </h2>
            <p className="text-xl text-muted-foreground" data-testid="text-testimonials-description">
              Real reviews from businesses that transformed their product visuals
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Rajesh Kumar",
                role: "Fashion Store Owner",
                initial: "R",
                review: "Exioraa transformed my clothing business. My WhatsApp catalog looks so professional now, sales increased by 40%!"
              },
              {
                name: "Priya Sharma",
                role: "Jewelry Designer",
                initial: "P",
                review: "The jewelry photos look like they're from a luxury brand. My customers can't believe these were taken from my phone photos!"
              },
              {
                name: "Arjun Patel",
                role: "Restaurant Owner",
                initial: "A",
                review: "Our food delivery photos are now restaurant-quality. Online orders increased significantly after using Exioraa!"
              }
            ].map((testimonial, index) => (
              <Card key={index} className="bg-card rounded-2xl p-8 shadow-lg border border-border" data-testid={`card-testimonial-${index}`}>
                <CardContent className="p-0">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold text-lg">
                      {testimonial.initial}
                    </div>
                    <div className="ml-4">
                      <div className="font-semibold" data-testid={`text-testimonial-name-${index}`}>{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground" data-testid={`text-testimonial-role-${index}`}>{testimonial.role}</div>
                    </div>
                  </div>
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground" data-testid={`text-testimonial-review-${index}`}>
                    "{testimonial.review}"
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6" data-testid="text-contact-title">
                Ready to Transform Your Products?
              </h2>
              <p className="text-xl text-muted-foreground mb-8" data-testid="text-contact-description">
                Get in touch with us today to discuss your photography needs. We're here to help you create stunning visuals that drive sales.
              </p>
              
              <div className="space-y-6">
                {[
                  { icon: Phone, title: "Phone", value: "+91 98765 43210" },
                  { icon: Mail, title: "Email", value: "hello@photostudio.ai" },
                  { icon: MessageCircle, title: "WhatsApp", value: "+91 98765 43210" },
                  { icon: MapPin, title: "Office", value: "Mumbai, Maharashtra, India" }
                ].map((contact, index) => (
                  <div key={index} className="flex items-center space-x-4" data-testid={`div-contact-${index}`}>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <contact.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold" data-testid={`text-contact-title-${index}`}>{contact.title}</div>
                      <div className="text-muted-foreground" data-testid={`text-contact-value-${index}`}>{contact.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <Card className="bg-card rounded-2xl p-8 shadow-lg border border-border">
              <CardContent className="p-0">
                <h3 className="text-2xl font-bold mb-6" data-testid="text-contact-form-title">Send us a message</h3>
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Name *</label>
                      <input 
                        type="text" 
                        className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-background" 
                        placeholder="Your name"
                        data-testid="input-contact-name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Phone</label>
                      <input 
                        type="tel" 
                        className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-background" 
                        placeholder="Your phone"
                        data-testid="input-contact-phone"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Email *</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-background" 
                      placeholder="your@email.com"
                      data-testid="input-contact-email"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Business Type</label>
                    <select 
                      className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-background"
                      data-testid="select-contact-business"
                    >
                      <option value="">Select your business</option>
                      <option value="fashion">Fashion/Clothing</option>
                      <option value="jewelry">Jewelry</option>
                      <option value="food">Food & Beverage</option>
                      <option value="electronics">Electronics</option>
                      <option value="beauty">Beauty & Cosmetics</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Message *</label>
                    <textarea 
                      rows={4} 
                      className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-background" 
                      placeholder="Tell us about your photography needs..."
                      data-testid="textarea-contact-message"
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground py-4 rounded-lg font-semibold transition-colors"
                    data-testid="button-contact-submit"
                  >
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
      
      <UploadModal 
        isOpen={isUploadModalOpen} 
        onClose={() => setIsUploadModalOpen(false)} 
      />
    </div>
  );
}
