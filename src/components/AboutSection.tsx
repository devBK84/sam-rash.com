import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import portrait from "@/assets/portrait-about.jpg";
import { release } from "@/lib/release";
import { useLocale, useLocalizedPath } from "@/lib/locale";

const content = {
  de: {
    label: "Über mich",
    quote: ["Ein Tag ohne Musik", "ist ein verlorener Tag."],
    bio: "In Hamburg geboren, mit jordanischen Wurzeln und früh der elektronischen Musik verfallen. Sein Sound bewegt sich zwischen Classic House, Techno und Organic House und bleibt offen für neue Klangwelten.",
    timeline: [
      { year: "2001", text: "Die ersten Jahre als DJ in Bars und Clubs" },
      { year: "2023", text: "Orientalische Samples prägen die Sets" },
      { year: "2026", text: `Der eigene Track „${release.title}“ erscheint` },
    ],
    more: "Die ganze Geschichte",
    alt: "Porträt von SΛM RΛSH",
    credit: "Foto: DomQuichotte",
  },
  en: {
    label: "About",
    quote: ["A day without music", "is a day wasted."],
    bio: "Born in Hamburg with Jordanian roots and drawn to electronic music early on. His sound moves between classic house, techno and organic house, always open to something new.",
    timeline: [
      { year: "2001", text: "The first years as a DJ in bars and clubs" },
      { year: "2023", text: "Orient samples start shaping the sets" },
      { year: "2026", text: `His own track “${release.title}” is out` },
    ],
    more: "Read the full story",
    alt: "Portrait of SΛM RΛSH",
    credit: "Photo: DomQuichotte",
  },
} as const;

const AboutSection = () => {
  const locale = useLocale();
  const path = useLocalizedPath();
  const copy = content[locale];

  return (
    <section id="about" className="overflow-hidden border-b border-border bg-background">
      <div className="container-custom grid lg:min-h-[52rem] lg:grid-cols-2">
        <figure className="relative h-[30rem] sm:h-[38rem] lg:h-auto">
          <img src={portrait} alt={copy.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_20%] brightness-150 grayscale lg:object-[85%_20%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/20" />
          <div className="absolute inset-0 hidden bg-[linear-gradient(to_right,hsl(var(--background))_0%,transparent_18%,transparent_72%,hsl(var(--background))_100%)] lg:block" />
          <figcaption className="absolute left-4 top-4 text-xs text-foreground/70 md:left-8 lg:bottom-8 lg:top-auto">{copy.credit}</figcaption>
        </figure>

        <div className="relative z-10 -mt-20 flex flex-col justify-center px-4 pb-16 md:px-8 lg:mt-0 lg:pl-0 lg:py-24">
          <p className="mb-5 text-sm uppercase tracking-[0.2em] text-primary">{copy.label}</p>
          <h2 className="font-display text-5xl leading-[0.95] text-foreground sm:text-7xl lg:text-[3.3rem] xl:text-[4.2rem]">
            {copy.quote[0]} <span className="text-metallic lg:block">{copy.quote[1]}</span>
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-foreground/75">{copy.bio}</p>

          <ol className="mt-10">
            {copy.timeline.map((item) => (
              <li key={item.year} className="group flex items-baseline gap-6 border-t border-border py-4 sm:gap-10">
                <span className="w-20 shrink-0 font-display text-4xl text-foreground/45 transition-colors duration-300 group-hover:text-foreground sm:w-24 sm:text-5xl">{item.year}</span>
                <span className="text-foreground/85">{item.text}</span>
              </li>
            ))}
          </ol>

          <Link to={path("/artist-profile")} className="mt-6 inline-flex items-center gap-2 self-start border-b border-primary/50 pb-1 text-sm font-semibold text-foreground transition-colors hover:border-foreground">
            {copy.more} <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
