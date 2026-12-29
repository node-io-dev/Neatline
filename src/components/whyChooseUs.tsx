import { useEffect, useState, useRef } from "react";
import { Check, Award, Users, Clock, ThumbsUp, Leaf, Shield, Star } from "lucide-react";
// import cleaningTeam from "@/assets/cleaning-team.jpg";

const stats = [
  { icon: Users, value: 10000, suffix: "+", label: "Happy Customers" },
  { icon: Award, value: 15, suffix: "+", label: "Years Experience" },
  { icon: ThumbsUp, value: 99, suffix: "%", label: "Satisfaction Rate" },
  { icon: Clock, value: 24, suffix: "/7", label: "Support Available" },
];

const benefits = [
  { icon: Shield, title: "Fully Insured & Bonded", description: "Complete peace of mind with comprehensive coverage" },
  { icon: Star, title: "Trained Professionals", description: "Certified experts with rigorous quality standards" },
  { icon: Leaf, title: "Eco-Friendly Products", description: "Safe for your family, pets, and the environment" },
  { icon: Check, title: "Satisfaction Guaranteed", description: "Not happy? We'll re-clean for free" },
];

const AnimatedCounter = ({ target, suffix }: { target: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const duration = 2000;
          const increment = target / (duration / 16);
          
          const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [target, hasAnimated]);

  return (
    <div ref={ref} className="text-4xl md:text-5xl font-display font-bold gradient-text">
      {count}{suffix}
    </div>
  );
};

const WhyChooseUs = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 hero-gradient sparkle-bg"></div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-card p-6 rounded-3xl text-center group hover:shadow-[var(--shadow-glow)] transition-all duration-500"
            >
              <stat.icon className="h-10 w-10 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              <div className="text-sm text-muted-foreground mt-2">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div className="relative">
            {/* Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 blur-3xl rounded-full"></div>
            
            <div className="relative">
              {/* Main Image */}
              <div className="rounded-3xl overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
                {/* <img
                  src={cleaningTeam}
                  alt="Professional cleaning team"
                  className="w-full h-auto object-cover"
                /> */}
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-6 glass-card p-4 rounded-2xl pulse-glow">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                    <Award className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-foreground">#1 Rated</div>
                    <div className="text-sm text-muted-foreground">Cleaning Service</div>
                  </div>
                </div>
              </div>

              {/* Decorative Circles */}
              <div className="absolute -top-4 -left-4 w-20 h-20 border-4 border-primary/30 rounded-full"></div>
              <div className="absolute top-1/2 -right-8 w-16 h-16 bg-accent/30 rounded-full blur-lg animate-float"></div>
            </div>
          </div>

          {/* Content Side */}
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                Why Choose Us
              </span>
              <h2 className="text-4xl md:text-5xl font-display font-bold">
                We&apos;re Not Just Cleaners,
                <span className="gradient-text"> We&apos;re Perfectionists</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                For over 15 years, we&apos;ve been transforming spaces and exceeding expectations. Our team of trained professionals uses cutting-edge techniques and eco-friendly products to deliver results that truly sparkle.
              </p>
            </div>

            {/* Benefits Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div
                  key={benefit.title}
                  className="group p-4 rounded-2xl bg-card/50 border border-border/50 hover:border-primary/30 hover:bg-card transition-all duration-300"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <benefit.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-foreground">{benefit.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{benefit.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
