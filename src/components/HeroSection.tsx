import { Button } from "@/components/ui/button";
import { ArrowDown, Play, Calendar } from "lucide-react";
import heroBg from "@/assets/hero-rooftop.webp";
import Logo from "@/components/Logo";
import { useLocale } from "@/lib/locale";
import { release } from "@/lib/release";
import { bookingMailto } from "@/lib/site";
const HeroSection = () => {
  const locale = useLocale();
  return <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 bg-cover bg-right md:bg-center bg-no-repeat grayscale" style={{
      backgroundImage: `url(${heroBg})`
    }}>
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/45 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom px-4 text-center">
        <div className="animate-fade-in" style={{
        animationDelay: "0.2s"
      }}>
          <a href="#release" className="mb-8 inline-flex max-w-full items-center gap-3 rounded-full border border-primary/50 bg-background/70 py-1.5 pl-1.5 pr-4 text-sm text-foreground backdrop-blur-sm transition-colors hover:border-foreground">
            <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">{locale === "de" ? "Neu" : "New"}</span>
            <span className="font-semibold">{release.title}</span>
            <ArrowDown size={16} aria-hidden="true" />
          </a>
          <p className="text-sm md:text-base tracking-[0.3em] uppercase mb-6 text-foreground/90">
            {locale === "de" ? "Künstler für elektronische Musik" : "Electronic Music Artist"}
          </p>
        </div>

        <h1 className="mb-8 animate-fade-in" style={{
        animationDelay: "0.4s"
      }}>
          <Logo variant="wordmark-metallic" className="mx-auto h-auto w-full max-w-[52rem] md:h-auto" />
        </h1>

        <p className="text-lg md:text-xl text-foreground/85 mb-10 max-w-xl mx-auto animate-fade-in" style={{
        animationDelay: "0.6s"
      }}>
          {locale === "de" ? "Elektronische Vibes. Globale Energie." : "Electronic Vibes. Global Energy."}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{
        animationDelay: "0.8s"
      }}>
          <Button variant="hero" size="xl" asChild>
            <a href={bookingMailto(locale)}>
              <Calendar className="mr-2" />
              {locale === "de" ? "Sam buchen" : "Book Sam"}
            </a>
          </Button>
          <Button variant="hero-outline" size="xl" asChild>
            <a href="#music">
              <Play className="mr-2" />
              {locale === "de" ? "Jetzt hören" : "Listen Now"}
            </a>
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 rounded-full border-2 border-foreground/30 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary rounded-full animate-bounce" />
        </div>
      </div>
    </section>;
};
export default HeroSection;
