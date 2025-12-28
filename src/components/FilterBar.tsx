interface FilterBarProps {
  selectedRegion: string;
  selectedRisk: string;
  onRegionChange: (region: string) => void;
  onRiskChange: (risk: string) => void;
}

const regions = ["すべて", "北海道", "東北", "関東", "中部", "関西", "四国", "九州", "沖縄"];
const risks = ["すべて", "high", "medium", "low"];

export const FilterBar = ({
  selectedRegion,
  selectedRisk,
  onRegionChange,
  onRiskChange,
}: FilterBarProps) => {
  const getRiskLabel = (risk: string) => {
    switch (risk) {
      case "high":
        return "高";
      case "medium":
        return "中";
      case "low":
        return "低";
      default:
        return risk;
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="flex flex-wrap gap-4 justify-center">
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            地域でフィルター
          </label>
          <select
            value={selectedRegion}
            onChange={(e) => onRegionChange(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {regions.map((region) => (
              <option key={region} value={region === "すべて" ? "" : region}>
                {region}
              </option>
            ))}
          </select>
        </div>
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            つぶれそう度でフィルター
          </label>
          <select
            value={selectedRisk}
            onChange={(e) => onRiskChange(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {risks.map((risk) => (
              <option key={risk} value={risk === "すべて" ? "" : risk}>
                {risk === "すべて" ? risk : `つぶれそう度: ${getRiskLabel(risk)}`}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

