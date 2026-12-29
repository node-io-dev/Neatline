import { useState, useEffect } from "react";
import Image from "next/image";
import { Star, Quote } from "lucide-react";
// import { Button } from "@/components/ui/button";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Homeowner",
    avatar: "SJ",
    rating: 5,
    content: "Absolutely incredible service! They transformed my home into a sparkling paradise. The attention to detail is unmatched. I've tried many cleaning services, but SparkleClean is in a league of their own!",
    location: "Los Angeles, CA",
  },
  {
    name: "Michael Chen",
    role: "Office Manager",
    avatar: "MC",
    rating: 5,
    content: "Our office has never looked better! The team is professional, punctual, and thorough. Employee satisfaction has increased since we started using their services. Highly recommend!",
    location: "San Francisco, CA",
  },
  {
    name: "Emily Rodriguez",
    role: "Busy Mom",
    avatar: "ER",
    rating: 5,
    content: "As a mother of three, I barely have time to breathe. SparkleClean gives me back my weekends! Their eco-friendly products are safe for my kids and pets. Game changer!",
    location: "Austin, TX",
  },
  {
    name: "David Thompson",
    role: "Restaurant Owner",
    avatar: "DT",
    rating: 5,
    content: "We passed our health inspection with flying colors thanks to SparkleClean! Their deep cleaning service is thorough and reliable. Our kitchen has never been cleaner.",
    location: "Miami, FL",
  },
  {
    name: "Jennifer Kim",
    role: "Real Estate Agent",
    avatar: "JK",
    rating: 5,
    content: "I use SparkleClean for all my property showings. They make every home look move-in ready! My clients are always impressed. Essential for my business!",
    location: "Seattle, WA",
  },
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsAnimating(false), 500);
    return () => clearTimeout(timer);
  }, [activeIndex]);

  // Auto-advance
  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" className="py-24 bg-card relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-20 left-20 text-primary/5">
        <Quote className="w-64 h-64" />
      </div>
      <div className="absolute bottom-20 right-20 text-secondary/5">
        <Quote className="w-48 h-48 rotate-180" />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold">
            What Our
            <span className="gradient-text"> Customers Say</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Don&apos;t just take our word for it. Here&apos;s what our happy customers have to say about our services.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Main Testimonial Card */}
            <div 
              className={`glass-card p-8 md:p-12 rounded-3xl transition-all duration-500 ${
                isAnimating ? "opacity-0 scale-95" : "opacity-100 scale-100"
              }`}
            >
              {/* Quote Icon */}
              <div className="absolute -top-6 left-8">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg">
                  <Quote className="h-6 w-6 text-primary-foreground" />
                </div>
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-6 justify-center">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 text-accent fill-accent" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-xl md:text-2xl text-foreground text-center leading-relaxed mb-8">
                &ldquo;{testimonials[activeIndex].content}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground font-display font-bold text-xl">
                  {testimonials[activeIndex].avatar}
                </div>
                <div className="text-center">
                  <div className="font-display font-semibold text-lg text-foreground">
                    {testimonials[activeIndex].name}
                  </div>
                  <div className="text-muted-foreground">
                    {testimonials[activeIndex].role} • {testimonials[activeIndex].location}
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-center gap-4 mt-8">
              {/* <Button
                variant="outline"
                size="icon"
                onClick={prevTestimonial}
                className="rounded-full w-12 h-12 border-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
               */}
              {/* Dots */}
              <div className="flex items-center gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === activeIndex
                        ? "bg-primary w-8"
                        : "bg-border hover:bg-primary/50"
                    }`}
                  />
                ))}
              </div>
{/* 
              <Button
                variant="outline"
                size="icon"
                onClick={nextTestimonial}
                className="rounded-full w-12 h-12 border-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
              >
                <ChevronRight className="h-5 w-5" />
              </Button> */}
            </div>
          </div>
        </div>

        {/* Trust Logos */}
        <div className="mt-20 pt-12 border-t border-border/50">
          <div className="text-center mb-8">
            <span className="text-sm text-muted-foreground uppercase tracking-wider">
              Trusted by Leading Brands
            </span>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-8 flex items-center">
                <Image src="/logo/brand.png" alt={`Brand ${i}`} width={400} height={160} className="h-6 w-auto object-contain" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
