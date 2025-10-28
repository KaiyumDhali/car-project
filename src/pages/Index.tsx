import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Zap, Shield, Award } from "lucide-react";
import heroCar from "@/assets/hero-car.jpg";
import suvElectric from "@/assets/suv-electric.jpg";
import sedanRed from "@/assets/sedan-red.jpg";

const Index = () => {
  const features = [
    {
      icon: Zap,
      title: "Electric Innovation",
      description: "Leading the charge in sustainable luxury mobility",
    },
    {
      icon: Shield,
      title: "Safety First",
      description: "Advanced safety systems protecting what matters most",
    },
    {
      icon: Award,
      title: "Award Winning",
      description: "Recognized globally for design and performance excellence",
    },
  ];

  const vehicles = [
    {
      name: "LuxeDrive EV-X",
      category: "Electric SUV",
      price: "From $89,990",
      image: suvElectric,
    },
    {
      name: "SportMax GT",
      category: "Performance Sedan",
      price: "From $125,000",
      image: sedanRed,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="184734-873923034_small.mp4" type="video/mp4" />
            <img src={heroCar} alt="Luxury Car" className="w-full h-full object-cover" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-3xl md:text-7xl lg:text-6xl font-heading font-bold mb-6 animate-fade-in">
            Driving Innovation
            <br />
            <span className="bg-gradient-premium bg-clip-text text-transparent">
              Beyond Limits
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in">
            Experience the future of automotive luxury with cutting-edge technology and timeless design
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
            <Button
              asChild
              size="lg"
              className="bg-gradient-premium hover:shadow-glow text-lg px-8"
            >
              <Link to="/vehicles">
                Explore Vehicles <ArrowRight className="ml-2" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-lg px-8 border-primary/50 hover:bg-primary/10"
            >
              <Link to="/contact">Schedule Test Drive</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-card/50">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <Card
                key={idx}
                className="p-8 text-center hover:border-primary/50 transition-all hover:shadow-glow animate-fade-in"
              >
                <div className="w-16 h-16 bg-gradient-premium rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-heading font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Vehicles */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              Featured <span className="bg-gradient-premium bg-clip-text text-transparent">Vehicles</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Discover our latest models crafted for perfection
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {vehicles.map((vehicle, idx) => (
              <Card
                key={idx}
                className="overflow-hidden group hover:border-primary/50 transition-all hover:shadow-glow animate-fade-in"
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <p className="text-sm text-muted-foreground mb-2">{vehicle.category}</p>
                    <h3 className="text-3xl font-heading font-bold mb-2">{vehicle.name}</h3>
                    <p className="text-xl text-primary font-bold mb-4">{vehicle.price}</p>
                    <Button className="bg-gradient-premium hover:shadow-glow">
                      Learn More <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary/50 hover:bg-primary/10"
            >
              <Link to="/vehicles">
                View All Vehicles <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Video Showcase Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              Experience <span className="bg-gradient-premium bg-clip-text text-transparent">The Journey</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Watch our latest innovations in motion
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="relative rounded-xl overflow-hidden group">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover aspect-video"
              >
                <source src="181537-866999852_small.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div>
                  <h3 className="text-2xl font-heading font-bold mb-2">Electric Future</h3>
                  <p className="text-muted-foreground">Sustainable innovation in every mile</p>
                </div>
              </div>
            </div>
            
            <div className="relative rounded-xl overflow-hidden group">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover aspect-video"
              >
                <source src="181537-866999852_small.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div>
                  <h3 className="text-2xl font-heading font-bold mb-2">Performance Unleashed</h3>
                  <p className="text-muted-foreground">Power meets precision engineering</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative rounded-xl overflow-hidden h-96">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            >
              <source src="149878-797491481_small.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent flex items-center">
              <div className="container mx-auto px-8">
                <h3 className="text-4xl font-heading font-bold mb-4">
                  Crafted to <span className="bg-gradient-premium bg-clip-text text-transparent">Perfection</span>
                </h3>
                <p className="text-xl text-muted-foreground mb-6 max-w-xl">
                  Every detail designed for an unparalleled driving experience
                </p>
                <Button size="lg" className="bg-gradient-premium hover:shadow-glow">
                  Discover More
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Showcase */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-20"
          >
            <source src="28544-370332703_small.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="container mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-xl overflow-hidden h-[500px]">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              >
                <source src="28544-370332703_small.mp4" type="video/mp4" />
              </video>
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
                Advanced <span className="bg-gradient-premium bg-clip-text text-transparent">Technology</span>
              </h2>
              <p className="text-xl text-muted-foreground mb-6">
                Cutting-edge innovation meets intuitive design. Our intelligent systems adapt to your driving style, ensuring every journey is seamless and safe.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-gradient-premium rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <ArrowRight className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">AI-Powered Assistance</h4>
                    <p className="text-muted-foreground">Intelligent driving aids that predict and protect</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-gradient-premium rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <ArrowRight className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Connected Experience</h4>
                    <p className="text-muted-foreground">Seamless integration with your digital life</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-gradient-premium rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <ArrowRight className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Autonomous Capabilities</h4>
                    <p className="text-muted-foreground">Advanced self-driving features for ultimate comfort</p>
                  </div>
                </li>
              </ul>
              <Button size="lg" className="bg-gradient-premium hover:shadow-glow">
                Explore Technology
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Lifestyle Section with Video */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="133703-757782432_small.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-background/60"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-5xl md:text-6xl font-heading font-bold mb-6">
            Live the <span className="bg-gradient-premium bg-clip-text text-transparent">Luxury Lifestyle</span>
          </h2>
          <p className="text-2xl text-muted-foreground max-w-3xl mx-auto mb-8">
            More than transportation. It's a statement of who you are and where you're going.
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2 bg-gradient-premium bg-clip-text text-transparent">50K+</div>
              <p className="text-muted-foreground">Happy Owners</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2 bg-gradient-premium bg-clip-text text-transparent">150+</div>
              <p className="text-muted-foreground">Global Locations</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2 bg-gradient-premium bg-clip-text text-transparent">25+</div>
              <p className="text-muted-foreground">Awards Won</p>
            </div>
          </div>
        </div>
      </section>

      {/* Manufacturing Excellence */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
                Crafted with <span className="bg-gradient-premium bg-clip-text text-transparent">Precision</span>
              </h2>
              <p className="text-xl text-muted-foreground mb-6">
                Every vehicle is a masterpiece, hand-assembled by skilled artisans using the finest materials and cutting-edge manufacturing techniques.
              </p>
              <p className="text-muted-foreground mb-8">
                Our state-of-the-art facilities combine traditional craftsmanship with revolutionary technology, ensuring each vehicle meets our exacting standards of excellence.
              </p>
              <Button asChild size="lg" variant="outline" className="border-primary/50 hover:bg-primary/10">
                <Link to="/about">
                  Our Story <ArrowRight className="ml-2" />
                </Link>
              </Button>
            </div>
            <div className="order-1 lg:order-2 relative rounded-xl overflow-hidden h-[500px]">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              >
                <source src="106722-673786473_small.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-premium"></div>
        </div>
        <div className="container mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Ready to Experience Excellence?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who have chosen LuxeDrive for their journey
          </p>
          <Button
            asChild
            size="lg"
            className="bg-gradient-premium hover:shadow-glow text-lg px-8"
          >
            <Link to="/contact">
              Contact Us Today <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Index;
