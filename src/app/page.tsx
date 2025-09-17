import { UserGroupIcon, UserIcon } from "@heroicons/react/24/solid";
import Link from "next/link";
import SelectCard from "@/components/SelectCard";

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
        {/* First card links to classic ride */}
        <Link href="/classic-ride" className="w-full">
          <SelectCard direction="row">
            <div className="mr-20 p-7 bg-yellow-300 rounded-full">
              <UserIcon className="w-24 text-zinc-900" />
            </div>
            <div>
              <h2 className="mb-4 text-4xl font-bold text-zinc-900">
                Classique
              </h2>
              <div className="text-2xl font-medium text-zinc-500">
                <p>Un trajet privé, rien que pour vous.</p>
                <p>Direct et confortable.</p>
              </div>
            </div>
          </SelectCard>
        </Link>

        {/* Second card links to shared ride */}
        <Link href="/shared-ride" className="w-full">
          <SelectCard direction="row">
            <div className="mr-20 p-7 bg-yellow-300 rounded-full">
              <UserGroupIcon className="w-24 text-zinc-900" />
            </div>

            <div>
              <h2 className="mb-4 text-4xl font-bold text-zinc-900">Partagé</h2>
              <div className="text-2xl font-medium text-zinc-500">
                <p>Trajet partagé, prix malin.</p>
                <p>Simple et pratique.</p>
              </div>
            </div>
          </SelectCard>
        </Link>
      </div>
    </div>
  );
}
