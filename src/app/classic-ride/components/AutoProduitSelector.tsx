import { useMemo } from "react";

export default function AutoProduitSelector() {
  const time = useMemo(() => new Date(), []);
  const id_produit = useMemo(() => (time.getDay() === 0 || time.getDay() === 6 ? 1386 : 1385), [time]);

  return <input type="hidden" name="id_produit" value={id_produit} />;
}
