export default function ClassicRidePage() {
  return (
    <div className="flex flex-col h-full bg-zinc-900">
      {/* Titles */}
      <div className="px-16 py-28 text-white">
        <p className="mb-8 text-5xl font-bold">Étape 1</p>
        <p className="text-3xl font-semibold">On vous emmène où aujourd&apos;hui ?</p>
      </div>

      {/* Content */}
      <div className="flex flex-col grow items-center justify-center p-16 gap-16 bg-white rounded-t-4xl"></div>
    </div>
  );
}
