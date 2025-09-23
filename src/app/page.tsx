import {
  CurrencyEuroIcon,
  UserGroupIcon,
  UserIcon,
} from "@heroicons/react/24/solid";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col h-full bg-zinc-900">
      {/* Titles */}
      <div className="w-full h-1/3 flex flex-col justify-center gap-8 px-16 pt-28 text-white">
        <p className="text-5xl font-bold">Bonjour !</p>
        <p className="text-3xl font-semibold">
          Comment souhaitez-vous voyager ?
        </p>
      </div>

      {/* Cards */}
      <div className="fixed bottom-0 left-0 w-full h-2/3 flex flex-col items-center justify-center p-16 gap-16 bg-white rounded-t-4xl">
        {/* First card links to shared ride */}
        <Link href="/shared-ride" className="w-full">
          <div className="w-full flex items-center px-16 py-20 gap-16 bg-gradient-to-br from-[#FFD700] to-[#B8860B] rounded-3xl shadow-xl active:brightness-75">
            <div className="p-7 bg-white rounded-full">
              <UserGroupIcon className="w-24 text-zinc-900" />
            </div>

            <div className="w-full flex flex-col gap-4">
              <div className="flex items-center gap-6">
                <h2 className="text-4xl font-bold text-zinc-900">Partagé</h2>
                <div className="flex items-center px-6 py-3 gap-3 bg-zinc-900 rounded-2xl">
                  <span className="text-2xl text-white font-extrabold uppercase">
                    Moins cher
                  </span>
                  <CurrencyEuroIcon className="size-8 text-[#DBAE06]" />
                </div>
              </div>
              <div className="text-2xl font-semibold text-zinc-700">
                <p>Trajet partagé, prix malin.</p>
                <p>Simple, pratique et écologique.</p>
              </div>
            </div>
          </div>
        </Link>

        {/* Second card links to classic ride */}
        <Link href="/classic-ride">
          <div className="flex items-center px-12 py-16 gap-16 bg-zinc-100 rounded-3xl active:bg-zinc-700">
            <div className="p-7 bg-white rounded-full">
              <UserIcon className="w-24 text-zinc-900" />
            </div>
            <div className="flex flex-col gap-4">
              <h2 className="text-4xl font-bold text-zinc-900">Classique</h2>
              <div className="text-2xl font-semibold text-zinc-500">
                <p>Un trajet privé, rien que pour vous.</p>
                <p>Direct et confortable.</p>
              </div>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
