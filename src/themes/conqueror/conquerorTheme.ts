import { defineTheme } from "@astryxdesign/core/theme";
import { chocolateTheme } from "@astryxdesign/theme-chocolate";

/**
 * Conqueror Editorial Hospitality Theme
 * Art-directed for fine dining: restrained 400-weight Fraunces optical serif headings,
 * tailored 2px–3px architectural corners (no pill buttons or rounded card bubbles),
 * flat border-delineated surfaces (no floating drop-shadows), and a strict palette
 * of warm linen cream, charcoal ink, muted antique brass, and raw umber.
 */
export const conquerorTheme = defineTheme({
  name: "conqueror",
  extends: chocolateTheme,

  typography: {
    scale: { base: 15, ratio: 1.24 },
    body: {
      family: "Albert Sans",
      fallbacks:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    },
    heading: {
      family: "Fraunces",
      fallbacks: 'Georgia, "Times New Roman", Times, serif',
      weights: {
        1: "normal",
        2: "normal",
        3: "medium",
        4: "medium",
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
        value: { typography: { scale: { base: 16, ratio: 1.19 } } },
      },
    ],
  },

  motion: { fast: 120, medium: 220, slow: 420, ratio: 0.8 },

  tokens: {
    // Muted antique brass / gold & charcoal-ivory pairs (zero blue or purple)
    "--color-accent": ["#1A1715", "#D2A85B"],
    "--color-accent-muted": ["#85622414", "#D2A85B20"],
    "--color-on-accent": ["#FAF6EE", "#161412"],
    "--color-text-accent": ["#7A581C", "#D8B26B"],
    "--color-icon-accent": ["#7A581C", "#D2A85B"],

    // Warm cream & deep charcoal surfaces
    "--color-background-body": ["#F7F3EB", "#13110F"],
    "--color-background-surface": ["#FCF9F3", "#181513"],
    "--color-background-card": ["#F2ECE1", "#1E1A17"],
    "--color-background-muted": ["#ECE4D6", "#25201C"],
    "--color-background-popover": ["#FCF9F3", "#201C18"],
    "--color-background-inverted": ["#171513", "#F4EFE6"],

    // Ink & umber text hierarchy
    "--color-text-primary": ["#171513", "#F3EDE3"],
    "--color-text-secondary": ["#5B5044", "#BCAE9C"],
    "--color-text-disabled": ["#9E9182", "#6A5F53"],
    "--color-icon-primary": ["#171513", "#F3EDE3"],
    "--color-icon-secondary": ["#5B5044", "#BCAE9C"],
    "--color-icon-disabled": ["#9E9182", "#6A5F53"],

    // Harmonize info status to warm bronze-slate so no electric blue appears
    "--color-info": ["#6B5B45", "#BFA98A"],
    "--color-info-muted": ["#6B5B451A", "#BFA98A24"],
    "--color-text-info": ["#4F4231", "#D7C5AC"],
    "--color-on-info-muted": ["#4F4231", "#D7C5AC"],

    // Hairline architectural rules
    "--color-neutral": ["#1715130F", "#F3EDE314"],
    "--color-border": ["#DCD2C3", "#F3EDE31C"],
    "--color-border-emphasized": ["#BFB09C", "#6A5F53"],
    "--color-border-control": ["#9E8E79", "#7D7061"],
    "--color-overlay": ["#13110F8C", "#090807D9"],
    "--color-overlay-hover": ["#1715130A", "#F3EDE30A"],
    "--color-overlay-pressed": ["#17151314", "#F3EDE314"],
    "--color-skeleton": ["#E2D9CA", "#2E2823"],

    // Tailored architectural corners — strictly eliminating bubbly/pill radii
    "--radius-none": "0px",
    "--radius-inner": "2px",
    "--radius-element": "2px",
    "--radius-container": "3px",
    "--radius-page": "4px",
    "--radius-chat": "6px",
    "--radius-full": "9999px",

    // Quiet, flat editorial surfaces (shadows reserved strictly for modal layers)
    "--shadow-low": "none",
    "--shadow-med": "0 2px 8px #17151312",
    "--shadow-high": "0 12px 32px #17151324",
  },

  components: {
    button: {
      base: {
        borderRadius: "var(--radius-element)",
      },
    },
  },
});
