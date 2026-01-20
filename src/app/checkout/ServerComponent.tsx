import { Suspense } from "react";
import { checkoutAction } from "./action";
import ClientComponent from "./ClientComponent";

export default async function ServerComponent(): Promise<React.ReactNode> {
  const dataPromise = checkoutAction();

  return (
    <div className="fixed bottom-0 left-0 w-full h-2/3 flex flex-col items-center justify-center bg-white rounded-t-4xl">
      <Suspense
        fallback={
          <div>
            <h1 className="text-2xl font-bold">Chargement du paiement...</h1>
          </div>
        }
      >
        <ClientComponent dataPromise={dataPromise} />
      </Suspense>
    </div>
  );
}
