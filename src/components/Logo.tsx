import wordmark from "@/assets/brand/wordmark_stylized_white.svg";
import wordmarkMetallic from "@/assets/brand/wordmark_stylized_metallic.svg";
import stackedMetallic from "@/assets/brand/stacked_stylized_metallic.svg";
import { cn } from "@/lib/utils";

const variants = {
  wordmark: { src: wordmark, width: 10580, height: 1640 },
  "wordmark-metallic": { src: wordmarkMetallic, width: 10580, height: 1640 },
  "stacked-metallic": { src: stackedMetallic, width: 5664, height: 3220 },
} as const;

type LogoProps = {
  variant?: keyof typeof variants;
  className?: string;
};

// Originaldateien aus dem Logo-Paket. Größe nur über Breite ODER Höhe setzen, nicht verzerren.
const Logo = ({ variant = "wordmark", className }: LogoProps) => (
  <img {...variants[variant]} alt="SAM RASH" className={cn("block h-5 w-auto md:h-6", className)} />
);

export default Logo;
