import Image from "next/image";
import french_flag from "@/../public/img/french-flag.png";
import logo from "@/../public/img/group-executive-transfers-logo.png";
import truc from "@/../public/img/logo-jeanne-and-the-forest.png"

export default function Header() {
  return (
    <div className="absolute top-0 left-0 right-0 z-50 px-16 py-8 flex items-center justify-between bg-zinc-900">
      <Image src={truc} alt="Executive Transfers Logo" height={120}  />
      {/*<Image src={french_flag} alt="Executive Transfers Logo" className="w-20 rounded-lg" />*/}
    </div>
  );
}
