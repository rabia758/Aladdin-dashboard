export default function CountriesPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-cyan-400 mb-4">🌍 Countries Overview</h1>
      <p className="text-gray-300">
        Select a region from the dropdown menu to view financial indicators like GDP growth, inflation,
        and unemployment rates for each country group.
      </p>

      <div className="mt-8 space-y-4">
        <p>➡️ <a href="/countries/g20" className="text-cyan-400 hover:underline">G20 Countries</a></p>
        <p>➡️ <a href="/countries/europe" className="text-cyan-400 hover:underline">Europe</a></p>
        <p>➡️ <a href="/countries/asia" className="text-cyan-400 hover:underline">Asia</a></p>
        <p>➡️ <a href="/countries/view-all" className="text-cyan-400 hover:underline">View All Countries</a></p>
      </div>
    </div>
  );
}
