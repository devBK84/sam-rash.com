import { useState } from "react";
import { ExternalLink, Play, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { release } from "@/lib/release";
import { useLocale } from "@/lib/locale";

const ReleaseSection = () => {
  const [playerLoaded, setPlayerLoaded] = useState(false);
  const locale = useLocale();
  const copy = release[locale];

  return (
    <section id="release" className="relative isolate overflow-hidden border-y border-border px-4 py-16 md:px-8 md:py-24 lg:px-16">
      <img src={release.cover} alt="" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full scale-110 object-cover opacity-40 blur-2xl" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background/60 via-background/80 to-background/90" />

      <div className="container-custom grid items-center gap-10 md:grid-cols-2 lg:gap-16">
        <a href={release.trackUrl} target="_blank" rel="noopener noreferrer" aria-label={locale === "de" ? `${release.title} auf SoundCloud öffnen` : `Open ${release.title} on SoundCloud`} className="group block overflow-hidden rounded-xl border border-primary/30 shadow-2xl shadow-black">
          <img src={release.cover} alt={copy.coverAlt} width={1000} height={1000} className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        </a>

        <div className="min-w-0">
          <p className="mb-5 inline-block rounded-full bg-primary px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground">
            {locale === "de" ? "Neu erschienen" : "Out now"}
          </p>
          <h2 className="font-display text-7xl leading-[0.9] sm:text-8xl lg:text-9xl">
            <span className="text-metallic">{release.title}</span>
          </h2>
          <p className="mt-3 text-sm uppercase tracking-[0.2em] text-foreground/80">SΛM RΛSH · {release.version}</p>
          <p className="mt-6 max-w-xl leading-relaxed text-foreground/80">{copy.text}</p>
          <p className="mt-4 font-display text-2xl text-foreground">{copy.claim}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            {playerLoaded ? (
              <Button variant="brand-outline" size="lg" onClick={() => setPlayerLoaded(false)}>
                <X className="mr-1" aria-hidden="true" /> {locale === "de" ? "Player schließen" : "Close player"}
              </Button>
            ) : (
              <Button variant="brand" size="lg" onClick={() => setPlayerLoaded(true)}>
                <Play className="mr-1" aria-hidden="true" /> {locale === "de" ? "Hier anhören" : "Listen here"}
              </Button>
            )}
            <Button variant="brand-outline" size="lg" asChild>
              <a href={release.trackUrl} target="_blank" rel="noopener noreferrer">
                {locale === "de" ? "Auf SoundCloud öffnen" : "Open on SoundCloud"} <ExternalLink className="ml-1" aria-hidden="true" />
              </a>
            </Button>
          </div>

          {playerLoaded && (
            <iframe
              title={`SoundCloud: ${release.title} (${release.version}) by SΛM RΛSH`}
              src={release.playerUrl}
              width="100%"
              height="166"
              allow="autoplay; encrypted-media"
              referrerPolicy="strict-origin-when-cross-origin"
              className="mt-6 rounded-lg border-0"
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default ReleaseSection;
