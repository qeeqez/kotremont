/// <reference types="vite/client" />
/// <reference types="vite-plugin-react-rich-svg/client" />

declare module "virtual:paraglide-client-loader" {
  export function loadClientLocale(locale: string): Promise<void>;
}
