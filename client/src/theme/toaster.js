/**
 * Sonner theme. Locked to the page theme: light surfaces, navy accent.
 * There is exactly one accent on this site, so the toast uses it too.
 */
export const LIGHT_TOASTER = {
  theme: 'light',
  position: 'bottom-right',
  richColors: false,
  closeButton: true,
  toastOptions: {
    style: {
      background: '#ffffff',
      border: '1px solid rgba(15, 23, 42, 0.12)',
      borderRadius: '4px',
      color: '#0f172a',
    },
  },
};
