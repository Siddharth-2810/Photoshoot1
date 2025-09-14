import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Camera, Upload, Eye, CheckCircle, Clock, IndianRupee, Star, Phone, Mail, MessageCircle, MapPin } from "lucide-react";
import { useState } from "react";

const categories = [
  {
    id: "fashion",
    name: "Clothing & Fashion",
    icon: "👔",
    features: ["AI-generated models (various body types)", "Flat-lay & catalogue-ready images", "Instagram lifestyle shots"]
  },
  {
    id: "jewelry",
    name: "Jewelry & Accessories", 
    icon: "💎",
    features: ["Macro close-ups with luxury backgrounds", "AI-modeled hand/neck shots", "Premium jewelry presentations"]
  },
  {
    id: "food",
    name: "Food & Beverages",
    icon: "🍽️",
    features: ["Café-style setups & menu shots", "Packaging for delivery apps", "Instagram-ready food photography"]
  },
  {
    id: "electronics",
    name: "Electronics & Gadgets",
    icon: "📱",
    features: ["Futuristic & modern styling", "Tech product presentations", "Minimal branding aesthetics"]
  },
  {
    id: "beauty",
    name: "Beauty & Cosmetics",
    icon: "💄",
    features: ["Premium mockups & luxury backgrounds", "Modern minimalistic styling", "Skincare & beauty presentations"]
  },
  {
    id: "general",
    name: "General Products",
    icon: "🛍️",
    features: ["Catalogue-style photography", "WhatsApp & Instagram ready", "Any product category"]
  }
];

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Fashion Store Owner",
    avatar: "R",
    rating: 5,
    text: "PhotoStudio AI transformed my clothing business. My WhatsApp catalog looks so professional now, sales increased by 40%!"
  },
  {
    name: "Priya Sharma", 
    role: "Jewelry Designer",
    avatar: "P",
    rating: 5,
    text: "The jewelry photos look like they're from a luxury brand. My customers can't believe these were taken from my phone photos!"
  },
  {
    name: "Arjun Patel",
    role: "Restaurant Owner", 
    avatar: "A",
    rating: 5,
    text: "Our food delivery photos are now restaurant-quality. Online orders increased significantly after using PhotoStudio AI!"
  }
];

export default function Landing() {
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    businessType: "",
    message: ""
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement contact form submission
    console.log("Contact form submitted:", contactForm);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section id="home" className="pt-20 min-h-screen bg-gradient-to-br from-background to-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold text-primary mb-6 leading-tight">
                Transform Your Products with{" "}
                <span className="text-accent">AI Photography</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                From phone clicks to studio-quality visuals. We transform any product photo into brand-ready images using AI. Perfect for shopkeepers, online sellers, and businesses across India.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                  data-testid="button-upload-hero"
                  onClick={() => window.location.href = '/api/login'}
                >
                  <Upload className="mr-2 h-5 w-5" />
                  Upload Your Product
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  data-testid="button-portfolio-hero"
                  onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  View Portfolio
                </Button>
              </div>
              
              <div className="mt-12 grid grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary" data-testid="text-delivery-time">24-48hr</div>
                  <div className="text-sm text-muted-foreground">Quick Delivery</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary" data-testid="text-starting-price">₹199</div>
                  <div className="text-sm text-muted-foreground">Starting Price</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary" data-testid="text-styles-count">5 Styles</div>
                  <div className="text-sm text-muted-foreground">Per Product</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Professional fashion photography showcase" 
                className="rounded-2xl shadow-2xl w-full h-auto"
                data-testid="img-hero-showcase"
              />
              <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-xl shadow-lg border border-border">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium" data-testid="text-ai-status">AI Processing Complete</span>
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
              Our AI Photography Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We transform any product photo into studio-quality visuals across multiple categories. From fashion to food, electronics to jewelry - we've got you covered.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category) => (
              <Card key={category.id} className="hover:shadow-lg transition-all duration-300 hover:border-accent" data-testid={`card-service-${category.id}`}>
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
                    <span className="text-2xl">{category.icon}</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{category.name}</h3>
                  <ul className="text-muted-foreground space-y-2 mb-6">
                    {category.features.map((feature, index) => (
                      <li key={index}>• {feature}</li>
                    ))}
                  </ul>
                  <Button variant="ghost" className="text-accent hover:text-accent/80 p-0">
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
              Before & After Transformations
            </h2>
            <p className="text-xl text-muted-foreground">See how we transform ordinary phone photos into stunning, professional visuals</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { type: "Fashion Item", status: "before", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=400&h=300" },
              { type: "Jewelry Piece", status: "after", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=400&h=300" },
              { type: "Food Item", status: "after", image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=400&h=300" },
              { type: "Electronics", status: "after", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&h=300" },
              { type: "Beauty Products", status: "after", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=400&h=300" },
              { type: "Home Decor", status: "after", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=400&h=300" }
            ].map((item, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-all duration-300" data-testid={`card-portfolio-${index}`}>
                <div className="relative h-64">
                  <img 
                    src={item.image} 
                    alt={`${item.type} transformation example`} 
                    className="w-full h-full object-cover"
                    data-testid={`img-portfolio-${index}`}
                  />
                  <Badge 
                    className={`absolute top-4 left-4 ${item.status === 'before' ? 'bg-red-500' : 'bg-green-500'} text-white`}
                    data-testid={`badge-status-${index}`}
                  >
                    {item.status === 'before' ? 'Before' : 'After'}
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">{item.type}</h3>
                  <p className="text-sm text-muted-foreground">
                    {item.status === 'before' ? 'Phone photo → AI Model & Studio Background' : 'Raw photo → Professional Presentation'}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button 
              size="lg" 
              className="bg-accent hover:bg-accent/90 text-accent-foreground"
              data-testid="button-start-transformation"
              onClick={() => window.location.href = '/api/login'}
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
            <p className="text-xl text-muted-foreground">Choose the perfect plan for your business needs. All prices in Indian Rupees.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Per Product */}
            <Card className="hover:shadow-lg transition-all duration-300" data-testid="card-pricing-per-product">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <h3 className="text-lg font-semibold mb-2">Per Product</h3>
                  <div className="text-3xl font-bold text-primary flex items-center justify-center">
                    <IndianRupee className="h-6 w-6" />
                    199
                  </div>
                  <p className="text-sm text-muted-foreground">5 AI-styled images</p>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-3" />
                    <span className="text-sm">5 Different Styles</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-3" />
                    <span className="text-sm">24-48hr Delivery</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-3" />
                    <span className="text-sm">High Resolution</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-3" />
                    <span className="text-sm">Commercial License</span>
                  </li>
                </ul>
                <Button className="w-full" data-testid="button-choose-per-product">
                  Choose Plan
                </Button>
              </CardContent>
            </Card>

            {/* Pricing Plans */}
            {[
              { name: "Starter", price: 2999, images: "50 images per month", popular: false },
              { name: "Growth", price: 6999, images: "150 images per month", popular: true },
              { name: "Premium", price: 14999, images: "Unlimited products", popular: false }
            ].map((plan) => (
              <Card 
                key={plan.name} 
                className={`hover:shadow-lg transition-all duration-300 ${plan.popular ? 'border-2 border-accent scale-105' : ''}`}
                data-testid={`card-pricing-${plan.name.toLowerCase()}`}
              >
                <CardContent className="p-8">
                  {plan.popular && (
                    <div className="text-center mb-4">
                      <Badge className="bg-accent text-accent-foreground">POPULAR</Badge>
                    </div>
                  )}
                  <div className="text-center mb-6">
                    <h3 className="text-lg font-semibold mb-2">{plan.name}</h3>
                    <div className="text-3xl font-bold text-primary flex items-center justify-center">
                      <IndianRupee className="h-6 w-6" />
                      {plan.price.toLocaleString()}
                    </div>
                    <p className="text-sm text-muted-foreground">{plan.images}</p>
                  </div>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-3" />
                      <span className="text-sm">All product categories</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-3" />
                      <span className="text-sm">Priority support</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-3" />
                      <span className="text-sm">Bulk discounts</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-3" />
                      <span className="text-sm">Monthly reports</span>
                    </li>
                  </ul>
                  <Button 
                    className={`w-full ${plan.popular ? 'bg-accent hover:bg-accent/90' : ''}`}
                    data-testid={`button-choose-${plan.name.toLowerCase()}`}
                  >
                    Choose Plan
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {/* Catalog Add-on */}
          <div className="mt-12 text-center bg-secondary p-8 rounded-xl">
            <h3 className="text-xl font-semibold mb-4">Add-on Service</h3>
            <div className="text-lg text-muted-foreground">
              <strong className="text-primary">AI Catalog Creation:</strong> ₹999 per 10-page digital catalog
            </div>
            <p className="text-sm text-muted-foreground mt-2">Perfect for creating professional product catalogs for your business</p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4" data-testid="text-testimonials-title">
              What Our Clients Say
            </h2>
            <p className="text-xl text-muted-foreground">Trusted by shopkeepers and businesses across India</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} data-testid={`card-testimonial-${index}`}>
                <CardContent className="p-8">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-accent-foreground font-semibold">
                      {testimonial.avatar}
                    </div>
                    <div className="ml-4">
                      <h4 className="font-semibold" data-testid={`text-name-${index}`}>{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground" data-testid={`text-role-${index}`}>{testimonial.role}</p>
                    </div>
                  </div>
                  <div className="flex text-yellow-500 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground" data-testid={`text-review-${index}`}>
                    {testimonial.text}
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
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4" data-testid="text-contact-title">
              Get Started Today
            </h2>
            <p className="text-xl text-muted-foreground">Ready to transform your products? Contact us or upload your first photo</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-center" data-testid="contact-phone">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mr-4">
                    <Phone className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Phone</h4>
                    <p className="text-muted-foreground">+91 98765 43210</p>
                  </div>
                </div>
                
                <div className="flex items-center" data-testid="contact-whatsapp">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mr-4">
                    <MessageCircle className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold">WhatsApp</h4>
                    <p className="text-muted-foreground">+91 98765 43210</p>
                  </div>
                </div>
                
                <div className="flex items-center" data-testid="contact-email">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mr-4">
                    <Mail className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Email</h4>
                    <p className="text-muted-foreground">hello@photostudioai.com</p>
                  </div>
                </div>
                
                <div className="flex items-center" data-testid="contact-hours">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mr-4">
                    <Clock className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Working Hours</h4>
                    <p className="text-muted-foreground">Mon-Sat: 9:00 AM - 7:00 PM IST</p>
                  </div>
                </div>
              </div>
            </div>
            
            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6">Send us a Message</h3>
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring" 
                      placeholder="Your name"
                      data-testid="input-contact-name"
                      value={contactForm.name}
                      onChange={(e) => setContactForm(prev => ({ ...prev, name: e.target.value }))}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring" 
                      placeholder="your@email.com"
                      data-testid="input-contact-email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm(prev => ({ ...prev, email: e.target.value }))}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone</label>
                    <input 
                      type="tel" 
                      className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring" 
                      placeholder="+91 98765 43210"
                      data-testid="input-contact-phone"
                      value={contactForm.phone}
                      onChange={(e) => setContactForm(prev => ({ ...prev, phone: e.target.value }))}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Business Type</label>
                    <select 
                      className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                      data-testid="select-business-type"
                      value={contactForm.businessType}
                      onChange={(e) => setContactForm(prev => ({ ...prev, businessType: e.target.value }))}
                    >
                      <option value="">Select your business type</option>
                      <option value="fashion">Fashion & Clothing</option>
                      <option value="jewelry">Jewelry & Accessories</option>
                      <option value="food">Food & Beverages</option>
                      <option value="electronics">Electronics</option>
                      <option value="beauty">Beauty & Cosmetics</option>
                      <option value="general">General Retail</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Message</label>
                    <textarea 
                      rows={4} 
                      className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring" 
                      placeholder="Tell us about your requirements..."
                      data-testid="textarea-contact-message"
                      value={contactForm.message}
                      onChange={(e) => setContactForm(prev => ({ ...prev, message: e.target.value }))}
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                    data-testid="button-send-message"
                  >
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
