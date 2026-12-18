import sm from '@/assets/logo-sm.webp';
import md from '@/assets/logo-md.webp';
import lg from '@/assets/logo-lg.webp';
/**
 * Master logo: globe mark with white wordmark on a transparent background, made for dark surfaces.
 * Size it by height via className; width follows the 1.53:1 aspect ratio.
 */
export function Logo({ className = '', sizes = '160px' }: { className?: string; sizes?: string }) {
  return <img src={sm} srcSet={`${sm} 320w, ${md} 640w, ${lg} 960w`} sizes={sizes} alt="Solomon Radclyffe Intelligent Integration Solutions" width={320} height={209} className={`block w-auto ${className}`} />;
}
