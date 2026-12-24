import { addons } from '@storybook/manager-api';
import { create } from '@storybook/theming/create';

const kieeraLogoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="168" height="28" viewBox="0 0 168 28" fill="none">
  <rect width="28" height="28" rx="6" fill="#4F46E5"/>
  <path d="M9 7.5V20.5M9 14L17.5 7.5M12.5 11.5L18.5 20.5" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="36" y="19" fill="#F8FAFC" font-family="Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif" font-size="15" font-weight="700">Kieera Library</text>
</svg>`;

const kieeraTheme = create({
  base: 'dark',
  brandTitle: 'Kieera Library',
  brandUrl: 'https://github.com/your-username/kieera-library',
  brandImage: `data:image/svg+xml;utf8,${encodeURIComponent(kieeraLogoSvg)}`,
  brandTarget: '_blank',
});

addons.setConfig({
  theme: kieeraTheme,
});
