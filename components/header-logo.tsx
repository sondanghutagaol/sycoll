import Image from "next/image";
import Link from "next/link";

export const HeaderLogo = () => {
  return (
    <Link href="/">
      <div className="items-center hidden lg:flex">
        <Image
          src="/logoipsum-custom-logo(2).svg"
          alt="Logo"
          height={100}
          width={100}
        />
      </div>
    </Link>
  );
};
