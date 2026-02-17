import Image from "next/image";

import logo from "@/img/group-executive-transfers-logo.png";

export default function HeaderComponent() {
  return (
    <div className="size-full flex justify-between items-center">
      <Image src={logo} alt="Executive Transferts" className="h-full object-contain" />
    </div>
  );
}
