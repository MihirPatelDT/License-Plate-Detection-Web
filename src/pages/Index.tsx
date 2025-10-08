import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Sparkles, Zap, Shield, Wand2, ArrowRight } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background" />
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
          
          <div className="container mx-auto relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6 animate-fade-in">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">AI-Powered Vision Technology</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
                Professional{" "}
                <span className="gradient-text">License Plate Recognition</span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
                Advanced image deblurring and license plate detection powered by YOLO and OCR. 
                Crystal-clear results for traffic enforcement, parking management, and security.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: '0.3s' }}>
                <Link to="/editor">
                  <Button variant="hero" size="lg" className="group">
                    Start Processing
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Button variant="glass" size="lg">
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold gradient-text mb-4">
                Advanced Recognition Technology
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                State-of-the-art AI pipeline for accurate license plate detection
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              <div className="glass-card p-8 rounded-2xl hover:scale-105 transition-transform duration-300">
                <div className="h-12 w-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">AI-Powered Deblurring</h3>
                <p className="text-muted-foreground">
                  Advanced neural networks restore clarity to blurred images with exceptional precision.
                </p>
              </div>

              <div className="glass-card p-8 rounded-2xl hover:scale-105 transition-transform duration-300">
                <div className="h-12 w-12 rounded-xl bg-secondary/20 flex items-center justify-center mb-4">
                  <Wand2 className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">YOLO Detection</h3>
                <p className="text-muted-foreground">
                  Real-time license plate detection using cutting-edge YOLO object recognition technology.
                </p>
              </div>

              <div className="glass-card p-8 rounded-2xl hover:scale-105 transition-transform duration-300">
                <div className="h-12 w-12 rounded-xl bg-accent/20 flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-3">OCR Extraction</h3>
                <p className="text-muted-foreground">
                  Accurate text extraction from license plates with high reliability and speed.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <div className="glass-card rounded-3xl p-12 md:p-16 text-center max-w-4xl mx-auto relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10" />
              <div className="relative z-10">
                <h2 className="text-3xl md:text-5xl font-bold mb-4">
                  Ready to Process Your Images?
                </h2>
                <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
                  Join professionals who rely on our advanced license plate recognition system.
                </p>
                <Link to="/editor">
                  <Button variant="hero" size="lg">
                    Start Recognition Now
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
