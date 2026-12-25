import { defineTheme } from "@astryxdesign/core/theme";
import { chocolateTheme } from "@astryxdesign/theme-chocolate";

/**
 * Conqueror Luxury Restaurant Theme
 * Extends Meta Astryx Chocolate theme (Fraunces serif, Albert Sans, Lucide icons)
 * with a tailored warm cream, charcoal black, muted gold, and earthy stone palette.
 */
export const conquerorTheme = defineTheme({
  name: "conqueror",
  extends: chocolateTheme,
  tokens: {
    // Muted antique gold accent & warm ivory / charcoal contrast pairs
    "--color-accent": ["#8A6421", "#D4A857"],
    "--color-accent-muted": ["#8A642117", "#D4A85724"],
    "--color-on-accent": ["#FFFDF9", "#181512"],
    "--color-text-accent": ["#7D591B", "#DFB76B"],
    "--color-icon-accent": ["#8A6421", "#D4A857"],

    // Layered surfaces: warm cream (light) & charcoal black (dark)
    "--color-background-body": ["#FAF6EF", "#12100E"],
    "--color-background-surface": ["#FFFDF9", "#191614"],
    "--color-background-card": ["#F3ECE1", "#221E1A"],
    "--color-background-muted": ["#EBE1D2", "#2B2520"],
    "--color-background-popover": ["#FFFDF9", "#24201C"],
    "--color-background-inverted": ["#181512", "#F5EFE6"],

    // Charcoal & earthy umber typography
    "--color-text-primary": ["#181512", "#F5EFE6"],
    "--color-text-secondary": ["#5A4E41", "#C4B6A4"],
    "--color-text-disabled": ["#A89B8C", "#6E6256"],
    "--color-icon-primary": ["#181512", "#F5EFE6"],
    "--color-icon-secondary": ["#5A4E41", "#C4B6A4"],
    "--color-icon-disabled": ["#A89B8C", "#6E6256"],

    // Earthy subtle borders & overlays
    "--color-neutral": ["#18151212", "#F5EFE61A"],
    "--color-border": ["#D8CCBC", "#F5EFE61F"],
    "--color-border-emphasized": ["#B9A791", "#6E6256"],
    "--color-border-control": ["#9C8A74", "#857666"],
    "--color-overlay": ["#18151280", "#0A0908CC"],
    "--color-overlay-hover": ["#1815120D", "#F5EFE60D"],
    "--color-overlay-pressed": ["#1815121A", "#F5EFE61A"],
    "--color-skeleton": ["#DDD2C3", "#3A332C"],
  },
});
