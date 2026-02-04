import ClientComponent from "./ClientComponent";

type PageProps = {
  searchParams: Promise<{ amount?: string }>;
};

export default async function Page({ searchParams }: PageProps): Promise<React.ReactNode> {
  const params = await searchParams;
  const amountInCents = params.amount ? Number.parseInt(params.amount, 10) : 0;

  if (!amountInCents || amountInCents <= 0) {
    return (
      <div className="fixed bottom-0 left-0 flex h-2/3 w-full flex-col items-center justify-center rounded-t-4xl bg-white">
        <div className="flex flex-col items-center gap-4 p-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
            <svg className="h-8 w-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01" />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 2a10 10 0 100 20 10 10 0 000-20z"
              />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-gray-800">Montant invalide</h2>
          <p className="text-center text-gray-500">Le montant du paiement est manquant ou invalide.</p>
          <a href="/" className="text-blue-600 underline hover:text-blue-800">
            Retour à l&apos;accueil
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-0 left-0 flex h-2/3 w-full flex-col items-center justify-center rounded-t-4xl bg-white">
      <ClientComponent amountInCents={amountInCents} />
    </div>
  );
}
