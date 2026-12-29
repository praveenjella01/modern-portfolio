import Image from "next/image";
import Link from "next/link";

import Socials from "@/components/Socials";

const Header = () => {
  return (
    <header className="absolute z-30 w-full px-6 xl:px-0 xl:h-22.5">
      <div className="container mx-auto">
        <div className="flex flex-row justify-between items-center py-4 xl:py-8">
          <Link prefetch href="/">
            <Image
              src="/logo.svg"
              alt="logo"
              width={180}
              height={40}
              priority
              className="w-[140px] xl:w-[180px]"
            />
          </Link>

          <Socials />
        </div>
      </div>
    </header>
  );
};

export default Header;
