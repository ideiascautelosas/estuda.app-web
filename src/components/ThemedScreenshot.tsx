import Image from "next/image";

// An app screen in the site's current theme: both captures are in the
// page and CSS shows the one matching <html class="dark">, so switching
// the site's theme switches the screenshots with no reload or flash.
// Files: public/screenshots/<CAPTURES>/{light,dark}/<name>.png (780 × 1688).
// New captures go in a new folder: the image cache is keyed by path, so
// replacing a file in place keeps serving the old picture.
const CAPTURES = "2026-12";

export function ThemedScreenshot({ name, alt, priority = false }: { name: string; alt: string; priority?: boolean }) {
  return (
    <>
      <Image src={`/screenshots/${CAPTURES}/light/${name}.png`} alt={alt} width={390} height={844} className="w-full dark:hidden" priority={priority} />
      <Image src={`/screenshots/${CAPTURES}/dark/${name}.png`} alt={alt} width={390} height={844} className="hidden w-full dark:block" priority={priority} />
    </>
  );
}
