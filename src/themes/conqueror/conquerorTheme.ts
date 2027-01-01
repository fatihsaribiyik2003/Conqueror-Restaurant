import { defineTheme } from "@astryxdesign/core/theme";
import { chocolateTheme } from "@astryxdesign/theme-chocolate";

/**
 * Conqueror Gastronomy Theme
 * Deep Olive / Forest Green (#18211B / #213327), Dark Espresso / Charcoal (#181512),
 * Warm Linen / Cream (#F5F0E6 / #FAF7F0), and Brushed Brass / Copper (#8E5D24 / #C89555).
 * Headings: Cormorant Garamond · UI Body: Plus Jakarta Sans.
 */
export const conquerorTheme = defineTheme({
  name: "conqueror",
  extends: chocolateTheme,

  typography: {
    scale: { base: 15, ratio: 1.25 },
    body: {
      family: "Plus Jakarta Sans",
      fallbacks:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    },
    heading: {
      family: "Cormorant Garamond",
      fallbacks: 'Georgia, "Times New Roman", Times, serif',
      weights: {
        1: "semibold",
        2: "semibold",
        3: "semibold",
        4: "semibold",
      },
    },
    code: {
      family: "JetBrains Mono",
      fallbacks: '"SF Mono", Monaco, Consolas, monospace',
    },
  },

  adaptations: {
    rules: [
      {
        when: { pointer: "coarse", width: { below: "lg" } },
        value: { typography: { scale: { base: 16, ratio: 1.2 } } },
      },
    ],
  },

  motion: { fast: 140, medium: 260, slow: 520, ratio: 0.8 },

  tokens: {
    // Deep Forest Olive & Brushed Brass / Copper accents
    "--color-accent": ["#1F3124", "#C89555"],
    "--color-accent-muted": ["#1F312414", "#C8955524"],
    "--color-on-accent": ["#FAF7F0", "#171412"],
    "--color-text-accent": ["#8E5D24", "#D9AB70"],
    "--color-icon-accent": ["#8E5D24", "#D9AB70"],

    // Warm Linen Cream (light) & Deep Olive-Espresso (dark) layered surfaces
    "--color-background-body": ["#F5F0E6", "#131915"],
    "--color-background-surface": ["#FAF7F0", "#18211B"],
    "--color-background-card": ["#EFE8DA", "#1F2A23"],
    "--color-background-muted": ["#E7DFCE", "#26332A"],
    "--color-background-popover": ["#FAF7F0", "#1D2620"],
    "--color-background-inverted": ["#171F19", "#F5F0E6"],

    // Espresso Charcoal & Warm Linen text
    "--color-text-primary": ["#181512", "#F4EFE5"],
    "--color-text-secondary": ["#4E4A41", "#C0B8A8"],
    "--color-text-disabled": ["#9A9182", "#6A685E"],
    "--color-icon-primary": ["#181512", "#F4EFE5"],
    "--color-icon-secondary": ["#4E4A41", "#C0B8A8"],
    "--color-icon-disabled": ["#9A9182", "#6A685E"],

    // Brushed brass & forest olive semantic statuses (zero cold SaaS blue)
    "--color-info": ["#2C4433", "#8FB399"],
    "--color-info-muted": ["#2C44331A", "#8FB39926"],
    "--color-text-info": ["#1F3325", "#B8D6C0"],
    "--color-on-info-muted": ["#1F3325", "#B8D6C0"],

    "--color-warning": ["#A66E2E", "#D69E58"],
    "--color-warning-muted": ["#A66E2E1F", "#D69E5826"],
    "--color-text-warning": ["#7A4D19", "#E8BC82"],
    "--color-on-warning-muted": ["#7A4D19", "#E8BC82"],

    // Subtle brushed brass & linen borders
    "--color-neutral": ["#1F312412", "#F4EFE514"],
    "--color-border": ["#D6CCB9", "#C8955529"],
    "--color-border-emphasized": ["#B3A38B", "#8F7048"],
    "--color-border-control": ["#968872", "#7E6D57"],
    "--color-overlay": ["#141A1599", "#0A0D0BD9"],
    "--color-overlay-hover": ["#1F31240C", "#F4EFE50C"],
    "--color-overlay-pressed": ["#1F312417", "#F4EFE517"],
    "--color-skeleton": ["#DFD6C5", "#2A362D"],

    // Editorial geometry
    "--radius-none": "0px",
    "--radius-inner": "4px",
    "--radius-element": "6px",
    "--radius-container": "10px",
    "--radius-page": "16px",
    "--radius-chat": "18px",
    "--radius-full": "9999px",

    "--shadow-low": "0 2px 10px #1714120A",
    "--shadow-med": "0 8px 24px #141A1518",
    "--shadow-high": "0 18px 44px #10161233",
  },

  components: {
    "app-shell-header": {
      base: {
        backgroundColor: "transparent",
        borderBottomColor: "transparent",
        paddingBlockStart: "var(--spacing-3)",
        paddingInline: "var(--spacing-4)",
      },
    },
    "top-nav": {
      base: {
        maxWidth: "1140px",
        marginInline: "auto",
        borderRadius: "var(--radius-full)",
        paddingInline: "var(--spacing-4)",
        backgroundColor: "rgba(21, 30, 24, 0.9)",
        backdropFilter: "blur(16px)",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "rgba(200, 149, 85, 0.3)",
        boxShadow: "0 10px 30px rgba(14, 19, 15, 0.24)",
      },
    },
    button: {
      base: {
        borderRadius: "var(--radius-full)",
      },
    },
  },
});
