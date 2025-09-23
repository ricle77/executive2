// ⚠️ This file needs to be completed with API usage

export default function ConfirmationPage() {
  return (
    <div className="flex flex-col h-full bg-zinc-900">
      <div className="h-1/3 flex flex-col justify-center gap-8 px-16 pt-28 text-white">
        <h1 className="text-5xl font-bold">Merci !</h1>
        <div className="flex flex-col gap-8">
          <p className="text-3xl font-semibold">
            Gardez votre numéro de réservation de côté :
          </p>
          <p className="w-fit px-6 py-4 text-3xl font-bold text-zinc-900 bg-gradient-to-br from-[#FFD700] to-[#B8860B] rounded-3xl">
            ABCD-1234
          </p>
        </div>
      </div>
      <div className="fixed bottom-0 left-0 w-full h-2/3 bg-white rounded-t-4xl"></div>
    </div>
  );
}
