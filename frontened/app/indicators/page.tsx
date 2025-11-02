export default function IndicatorsPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-cyan-400">Economic Indicators</h1>
      <ul className="mt-4 text-gray-300 list-disc list-inside">
        <li>GDP Growth Rates (Quarterly/Annual)</li>
        <li>Inflation Rates (CPI, PPI)</li>
        <li>Unemployment Rates</li>
        <li>Manufacturing PMI</li>
        <li>Central Bank Policy Rates</li>
      </ul>
    </div>
  );
}
