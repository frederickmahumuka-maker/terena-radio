/**
 * Semantic design tokens for the mobile app.
 *
 * These tokens mirror the naming conventions used in web artifacts (index.css)
 * so that multi-artifact projects share a cohesive visual identity.
 *
 * Replace the placeholder values below with values that match the project's
 * brand. If a sibling web artifact exists, read its index.css and convert the
 * HSL values to hex so both artifacts use the same palette.
 *
 * To add dark mode, add a `dark` key with the same token names.
 * The useColors() hook will automatically pick it up.
 */

const colors = {
  light: {
    // Legacy aliases (kept for backward compatibility)
    text: '#FFFFFF',
    tint: '#F5C84C',

    // Core surfaces
    background: '#071A3E',
    foreground: '#FFFFFF',

    // Cards / elevated surfaces
    card: '#102B5B',
    cardForeground: '#FFFFFF',

    // Primary action color (buttons, links, active states)
    primary: '#F5C84C',
    primaryForeground: '#071A3E',

    // Secondary / less-emphasis interactive surfaces
    secondary: '#0B3C8C',
    secondaryForeground: '#FFFFFF',

    // Muted / subdued elements (dividers, timestamps, placeholders)
    muted: '#183B72',
    mutedForeground: '#9FB3D9',

    // Accent highlights (badges, selected items, focus rings)
    accent: '#0B3C8C',
    accentForeground: '#FFFFFF',

    // Destructive actions (delete, error states)
    destructive: '#ef4444',
    destructiveForeground: '#ffffff',

    // Borders and input outlines
    border: '#D4AF37',
    input: '#23477D',
  },
  dark: {
    text: '#FFFFFF',
    tint: '#F5C84C',
    background: '#071A3E',
    foreground: '#FFFFFF',
    card: '#102B5B',
    cardForeground: '#FFFFFF',
    primary: '#F5C84C',
    primaryForeground: '#071A3E',
    secondary: '#0B3C8C',
    secondaryForeground: '#FFFFFF',
    muted: '#183B72',
    mutedForeground: '#9FB3D9',
    accent: '#0B3C8C',
    accentForeground: '#FFFFFF',
    destructive: '#EF4444',
    destructiveForeground: '#FFFFFF',
    border: '#D4AF37',
    input: '#23477D',
  },

  // Border radius (in px). Sync from the sibling web artifact's --radius
  // CSS variable. This value applies to cards, buttons, inputs, and modals.
  radius: 14,
};

export default colors;
