import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const Footer = () => {
  const gcLogo = PlaceHolderImages.find(img => img.id === 'footer-gc-logo-new');
  const antillphoneLogo = PlaceHolderImages.find(img => img.id === 'footer-antillphone-logo-new');

  return (
    <footer className="bg-card text-card-foreground border-t mt-8 py-4 hidden lg:block">
      <div className="container mx-auto px-4 text-xs text-muted-foreground">
        
        <div className="border rounded-md p-4 flex items-center gap-4 mb-4">
          <div className="flex items-center gap-4 border-r pr-4">
            {gcLogo && (
              <div className="relative h-16 w-28 flex-shrink-0">
                <Image src={gcLogo.imageUrl} alt={gcLogo.description} fill className="object-contain" data-ai-hint={gcLogo.imageHint} />
              </div>
            )}
            {antillphoneLogo && (
              <div className="relative h-16 w-28 flex-shrink-0">
                <Image src={antillphoneLogo.imageUrl} alt={antillphoneLogo.description} fill className="object-contain" data-ai-hint={antillphoneLogo.imageHint} />
              </div>
            )}
          </div>
          <p className="text-xs">
            Mylaser247live is the trading name of Sports Target B.V., a company incorporated and regulated in Curaçao under company number 148053 with it's registered office at Fransche Bloemweg 4, Willemstad, Curaçao.
          </p>
        </div>

        <div className="text-center mb-4">
          <p>Our website works best in the newest and last prior version of these browsers: Google Chrome. Firefox</p>
        </div>
        
        <div className="flex justify-center gap-4 mb-4 text-sm border-t border-b py-2">
          <Link href="/privacy-policy" className="hover:underline">Privacy Policy</Link>
          <Link href="/terms-and-conditions" className="hover:underline">Terms And Conditions</Link>
          <Link href="/rules-and-regulations" className="hover:underline">Rules And Regulations</Link>
          <Link href="/about-us" className="hover:underline">About Us</Link>
          <Link href="/responsible-gaming" className="hover:underline">Responsible Gaming</Link>
        </div>

        <div className="text-center">
          <p className="mb-2">This is a clone website for demonstration purposes.</p>
          <p>&copy; {new Date().getFullYear()} Laser247 Clone. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
