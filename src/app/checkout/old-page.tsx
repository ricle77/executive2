import { Suspense } from "react";
import { checkoutAction } from "./action";
import TonComposant from "./TonComposant";

export default async function CheckoutPage() {

    const { success, message, data } = await checkoutAction();

  return (
    <>
      {/* DESKTOP VIEW */}
      <div className="hidden lg:flex flex-col h-full bg-zinc-900">
        {/* TITLES */}
        <div className="h-1/3 flex flex-col justify-center px-16 pt-28 gap-8 text-white">
          <p className="text-2xl font-bold">Paiement</p>
          <p className="text-lg font-semibold">Veuillez procéder au paiement de votre commande.</p>
        </div>

        <div className="fixed bottom-0 left-0 w-full h-2/3 flex flex-col items-center justify-center bg-white rounded-t-4xl">
            <Suspense fallback={<h1>Paiement en attente...</h1>}>
                <TonComposant />
            </Suspense>
        </div>

      </div>

      {/* TERMINAL VIEW */}
      <div className="lg:hidden flex flex-col h-full bg-zinc-900">
        {/* TITLES */}
        <div className="h-1/3 flex flex-col justify-center px-16 pt-28 gap-8 text-white">
          <p className="text-5xl font-bold">Association</p>
          <p className="text-3xl font-semibold">Veuillez saisir les informations de la borne et du TPE.</p>
        </div>

      </div>
    </>
  );
}
