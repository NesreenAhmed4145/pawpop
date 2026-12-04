// صف أرقام بسيط. بياخد قايمة من { label, value }
// value = null معناها لسه بنحمّل، فبنعرض "–"
function StatsRow({ stats }) {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl border border-edge bg-white px-5 py-6 text-center shadow-sm"
        >
          <p className="font-serif text-3xl font-bold text-text-title sm:text-4xl">
            {stat.value === null ? "–" : stat.value}
          </p>
          <p className="mt-1 text-sm text-text-secondary sm:text-base">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}

export default StatsRow;
