/**
 * DESIGN TOKENS & THEME PRESET
 *
 * Mirroring the warm cream, soft blush, and deep burgundy editorial palette.
 * Changing hex values here updates the entire application via CSS variables.
 */
export const themeConfig = {
  colors: {
    background: '#fffaf7',
    surface: '#ffffff',
    surfaceBlush: '#faedf0',
    surfaceAnnouncement: '#f7e1e7',
    surfaceMuted: '#f7f1ee',
    ink: '#2d1920',
    inkSoft: '#6a545c',
    inkMuted: '#947e86',
    accent: '#731c37',
    accentHover: '#591329',
    accentSoft: '#f2dae1',
    border: '#eedfe4',
    borderStrong: '#e0c7cf',
    successBg: '#e8f5ee',
    successInk: '#1f6a43',
    draftBg: '#f9f0e2',
    draftInk: '#875818',
  },
  radii: {
    card: '22px',
    hero: '28px',
    modal: '26px',
    pill: '9999px',
  },
  motion: {
    enableFloatingPetals: true,
    enableScrollProgress: true,
    enableRibbonCurtain: true,
  },
} as const;
