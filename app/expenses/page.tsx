export default function ExpensesPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-white">
        Fuel & Expenses
      </h1>

      <div className="grid gap-6 md:grid-cols-4">
        {[
          "Fuel",
          "Maintenance",
          "Insurance",
          "Total Cost",
        ].map((card) => (
          <div
            key={card}
            className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6"
          >
            <p className="text-zinc-400">{card}</p>

            <h2 className="mt-3 text-3xl font-bold text-white">
              ₹52,000
            </h2>
          </div>
        ))}
      </div>
    </div>
  );
}