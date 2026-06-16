/**
 * ezcare Tailwind Preset
 * Drop this into any Tailwind v3 or v4 project to get the full brand system.
 *
 * Usage (Tailwind v3):
 *   // tailwind.config.js
 *   import ezcarePreset from './ezcare-preset';
 *   export default { presets: [ezcarePreset], content: [...] }
 *
 * Usage (Tailwind v4 CSS-first):
 *   Copy the @theme block from the generated CSS below into your main stylesheet.
 */

import { tokens } from './tokens';

const ezcarePreset = {
  theme: {
    extend: {
      colors: {
        brand: {
          navy: tokens.color.navy,
          surface: tokens.color.surface,
          teal: tokens.color.teal,
          coral: tokens.color.coral,
          slate: tokens.color.slate,
          silver: tokens.color.silver,
          cloud: tokens.color.cloud,
          white: tokens.color.white,
          mint: tokens.color.semantic.success,
          error: tokens.color.semantic.error,
        },
      },
      fontFamily: tokens.typography.fontFamily,
      borderRadius: tokens.borderRadius,
      boxShadow: {
        'glow-teal': tokens.shadow.glow.teal,
        'glow-coral': tokens.shadow.glow.coral,
      },
    },
  },
  plugins: [],
};

export default ezcarePreset;

/**
 * For Tailwind v4 (CSS-first config), paste this into your CSS:
 *
 * @theme {
 *   --color-brand-navy: #0F1A2E;
 *   --color-brand-teal: #00C9A7;
 *   --color-brand-coral: #FA6388;
 *   --color-brand-surface: #1A2740;
 *   --color-brand-slate: #94A3B8;
 *   --color-brand-silver: #CBD5E1;
 *   --color-brand-cloud: #F8FAFC;
 *
 *   --font-sans: 'Inter', system-ui, -apple-system, sans-serif;
 *   --font-display: 'Poppins', 'Inter', system-ui, sans-serif;
 * }
 */
