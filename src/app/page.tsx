import SelectCard from "@/components/SelectCard";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col h-full bg-zinc-900">

      {/* Titles */}
      <div className="w-full h-1/3 flex flex-col justify-center gap-8 px-16 pt-28 text-white">
        <p className="text-5xl font-bold">Bonjour !</p>
        <p className="text-3xl font-semibold">Comment souhaitez-vous voyager ?</p>
      </div>

      {/* Cards */}
      <div className="fixed bottom-0 left-0 w-full h-2/3 flex flex-col items-center justify-center p-16 gap-16 bg-white rounded-t-4xl">

        {/* First card links to classic ride */}
        <Link href="/classic-ride" className="w-full">
          <SelectCard direction="row">
            <div className="mr-20 p-7 bg-yellow-300 rounded-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-24 text-zinc-900"
              >
                <path
                  fillRule="evenodd"
                  d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div>
              <h2 className="mb-4 text-4xl font-bold text-zinc-900">Classique</h2>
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
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-24 text-zinc-900"
              >
                <path
                  fillRule="evenodd"
                  d="M8.25 6.75a3.75 3.75 0 1 1 7.5 0 3.75 3.75 0 0 1-7.5 0ZM15.75 9.75a3 3 0 1 1 6 0 3 3 0 0 1-6 0ZM2.25 9.75a3 3 0 1 1 6 0 3 3 0 0 1-6 0ZM6.31 15.117A6.745 6.745 0 0 1 12 12a6.745 6.745 0 0 1 6.709 7.498.75.75 0 0 1-.372.568A12.696 12.696 0 0 1 12 21.75c-2.305 0-4.47-.612-6.337-1.684a.75.75 0 0 1-.372-.568 6.787 6.787 0 0 1 1.019-4.38Z"
                  clipRule="evenodd"
                />
                <path d="M5.082 14.254a8.287 8.287 0 0 0-1.308 5.135 9.687 9.687 0 0 1-1.764-.44l-.115-.04a.563.563 0 0 1-.373-.487l-.01-.121a3.75 3.75 0 0 1 3.57-4.047ZM20.226 19.389a8.287 8.287 0 0 0-1.308-5.135 3.75 3.75 0 0 1 3.57 4.047l-.01.121a.563.563 0 0 1-.373.486l-.115.04c-.567.2-1.156.349-1.764.441Z" />
              </svg>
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
