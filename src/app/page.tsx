"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";
import { Aperture, Camera, Eye, Heart, Images, Mail, Quote, Settings, Users } from "lucide-react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBase from '@/components/sections/footer/FooterBase';

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="slide-background"
      defaultTextAnimation="background-highlight"
      borderRadius="pill"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          navItems={[
            { name: "Portfolio", id: "portfolio" },
            { name: "Services", id: "services" },
            { name: "About", id: "about" },
            { name: "Testimonials", id: "testimonials" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="PhotoStudio"
        />
      </div>
      
      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Capture Life's Beautiful Moments"
          description="Professional photography services for weddings, portraits, and special events. Creating timeless memories with artistic vision and technical excellence."
          tag="Professional Photography"
          tagIcon={Camera}
          buttons={[
            { text: "View Portfolio", href: "portfolio" },
            { text: "Book Session", href: "contact" }
          ]}
          imageSrc="https://images.pexels.com/photos/9398827/pexels-photo-9398827.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Professional photographer capturing beautiful moments"
        />
      </div>
      
      <div id="services" data-section="services">
        <FeatureCardOne
          title="Photography Services"
          description="Comprehensive photography solutions tailored to capture your most precious moments with professional quality and artistic vision."
          tag="Services"
          tagIcon={Aperture}
          features={[
            {
              title: "Portrait Photography",
              description: "Professional headshots and personal portraits that capture your unique personality and style in studio or natural settings.",
              imageSrc: "https://images.pexels.com/photos/7206530/pexels-photo-7206530.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Professional portrait photography session",
              button: { text: "Learn More", href: "contact" }
            },
            {
              title: "Wedding Photography",
              description: "Complete wedding day coverage from ceremony to reception, preserving every emotional moment of your special day.",
              imageSrc: "https://images.pexels.com/photos/6503834/pexels-photo-6503834.png?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Wedding photography romantic couple",
              button: { text: "View Gallery", href: "portfolio" }
            },
            {
              title: "Event Photography",
              description: "Corporate events, parties, and celebrations documented with professional quality and attention to detail.",
              imageSrc: "https://images.pexels.com/photos/2608517/pexels-photo-2608517.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Professional event photography",
              button: { text: "Book Now", href: "contact" }
            }
          ]}
        />
      </div>
      
      <div id="portfolio" data-section="portfolio">
        <ProductCardThree
          title="Featured Work"
          description="A showcase of our finest photography work across different styles and occasions."
          tag="Portfolio"
          tagIcon={Images}
          products={[
            {
              id: "1",
              name: "Mountain Landscape Series",
              price: "View Gallery",
              imageSrc: "https://images.pexels.com/photos/1784680/pexels-photo-1784680.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Stunning mountain landscape photography",
              initialQuantity: 1
            },
            {
              id: "2",
              name: "Studio Portrait Collection",
              price: "View Gallery",
              imageSrc: "https://images.pexels.com/photos/7205899/pexels-photo-7205899.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Professional studio portrait",
              initialQuantity: 1
            },
            {
              id: "3",
              name: "Wedding Moments",
              price: "View Gallery",
              imageSrc: "https://images.pexels.com/photos/11951578/pexels-photo-11951578.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Beautiful wedding photography",
              initialQuantity: 1
            },
            {
              id: "4",
              name: "Urban Street Photography",
              price: "View Gallery",
              imageSrc: "https://images.pexels.com/photos/33248405/pexels-photo-33248405.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Dynamic street photography",
              initialQuantity: 1
            },
            {
              id: "5",
              name: "Nature & Wildlife",
              price: "View Gallery",
              imageSrc: "https://images.pexels.com/photos/2364787/pexels-photo-2364787.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Wildlife photography close up",
              initialQuantity: 1
            },
            {
              id: "6",
              name: "Architecture Focus",
              price: "View Gallery",
              imageSrc: "https://images.pexels.com/photos/276514/pexels-photo-276514.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Modern architecture photography",
              initialQuantity: 1
            }
          ]}
        />
      </div>
      
      <div id="about" data-section="about">
        <SplitAbout
          title="About PhotoStudio"
          description="With over 10 years of experience in professional photography, we specialize in creating stunning visual narratives that tell your unique story."
          tag="Our Story"
          tagIcon={Heart}
          bulletPoints={[
            {
              title: "Creative Vision",
              description: "Artistic approach to every shoot with unique perspectives and compositions",
              icon: Eye
            },
            {
              title: "Technical Excellence",
              description: "State-of-the-art equipment and professional editing for perfect results",
              icon: Settings
            },
            {
              title: "Client Focus",
              description: "Personalized service and attention to detail for every client's needs",
              icon: Users
            }
          ]}
          imageSrc="https://images.pexels.com/photos/9398827/pexels-photo-9398827.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Professional photographer at work"
          buttons={[
            { text: "Book Consultation", href: "contact" }
          ]}
        />
      </div>
      
      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwo
          title="Client Reviews"
          description="What our clients say about their photography experience with us."
          tag="Testimonials"
          tagIcon={Quote}
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson",
              role: "Bride",
              testimonial: "PhotoStudio captured our wedding day perfectly. Every moment was beautifully documented and the photos exceeded our expectations. Truly professional and artistic work.",
              imageSrc: "https://images.pexels.com/photos/7648239/pexels-photo-7648239.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Sarah Johnson portrait"
            },
            {
              id: "2",
              name: "Michael Chen",
              role: "CEO, TechCorp",
              testimonial: "Exceptional corporate headshots that perfectly represent our brand. The attention to detail and professional quality made all the difference for our company website.",
              imageSrc: "https://images.pexels.com/photos/3771129/pexels-photo-3771129.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Michael Chen portrait"
            },
            {
              id: "3",
              name: "Emily Rodriguez",
              role: "Creative Director",
              testimonial: "Working with PhotoStudio was an amazing experience. They understood our vision and delivered stunning portraits that captured our team's personality perfectly.",
              imageSrc: "https://images.pexels.com/photos/8089250/pexels-photo-8089250.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Emily Rodriguez portrait"
            },
            {
              id: "4",
              name: "David Kim",
              role: "Event Organizer",
              testimonial: "Professional, reliable, and incredibly talented. They captured every important moment of our annual conference with exceptional quality and creativity.",
              imageSrc: "https://images.pexels.com/photos/23496638/pexels-photo-23496638.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "David Kim portrait"
            }
          ]}
        />
      </div>
      
      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Get In Touch"
          title="Ready to Capture Your Moments?"
          description="Contact us today to discuss your photography needs and schedule your session. We'll work with you to create stunning images that tell your story."
          tagIcon={Mail}
          imageSrc="https://images.pexels.com/photos/7206530/pexels-photo-7206530.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Photography studio setup"
          inputPlaceholder="Enter your email"
          buttonText="Get Quote"
          termsText="By submitting, you agree to our Terms and Conditions. We'll contact you within 24 hours."
        />
      </div>
      
      <div id="footer" data-section="footer">
        <FooterBase
          columns={[
            {
              title: "Services",
              items: [
                { label: "Portrait Photography", href: "services" },
                { label: "Wedding Photography", href: "services" },
                { label: "Event Photography", href: "services" },
                { label: "Corporate Headshots", href: "services" }
              ]
            },
            {
              title: "Company",
              items: [
                { label: "About Us", href: "about" },
                { label: "Portfolio", href: "portfolio" },
                { label: "Testimonials", href: "testimonials" },
                { label: "Contact", href: "contact" }
              ]
            },
            {
              title: "Support",
              items: [
                { label: "FAQ", href: "#" },
                { label: "Pricing", href: "#" },
                { label: "Booking", href: "contact" },
                { label: "Gallery", href: "portfolio" }
              ]
            }
          ]}
          copyrightText="© 2025 | PhotoStudio"
        />
      </div>
    </ThemeProvider>
  );
}