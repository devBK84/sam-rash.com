import { Calendar } from "lucide-react";
import { useLocale } from "@/lib/locale";

const GigsSection = () => {
  const locale = useLocale();
  return (
    <section id="gigs" className="section-padding bg-card">
      <div className="container-custom">
        <div className="text-center mb-12">
          <p className="text-primary text-sm tracking-[0.2em] uppercase mb-4">
            Events
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground">
            Live <span className="text-metallic">{locale === "de" ? "Auftritte" : "Shows"}</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            {locale === "de" ? "Für aktuelle Termine und Booking-Anfragen kontaktiere mich direkt." : "Get in touch for upcoming dates and booking inquiries."}
          </p>
        </div>

        <div className="text-center">
          <a 
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg transition-all duration-300 font-medium"
          >
            <Calendar className="w-5 h-5" />
            {locale === "de" ? "Booking-Anfrage" : "Booking inquiry"}
          </a>
        </div>
      </div>
    </section>
  );
};

export default GigsSection;
