interface SelectCardProps {
  direction: "row" | "col";
  children: React.ReactNode;
}

export default function SelectCard({ direction, children }: SelectCardProps) {
  return (
    <div
      className={`w-full flex ${
        direction === "row" ? "items-center" : "flex-col"
      } px-16 py-20 bg-zinc-50 border border-zinc-300 rounded-3xl active:bg-zinc-200 active:border-zinc-500`}
    >
      {children}
    </div>
  );
}
