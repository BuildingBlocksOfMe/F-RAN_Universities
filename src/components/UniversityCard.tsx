import type { University } from "../types/University";

interface UniversityCardProps {
  university: University;
  onClick: () => void;
}

export const UniversityCard = ({ university, onClick }: UniversityCardProps) => {
  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "high":
        return "bg-red-100 text-red-800 border-red-300";
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "low":
        return "bg-green-100 text-green-800 border-green-300";
      default:
        return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const getRiskLabel = (risk: string) => {
    switch (risk) {
      case "high":
        return "高";
      case "medium":
        return "中";
      case "low":
        return "低";
      default:
        return "不明";
    }
  };

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition-shadow duration-300"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={university.imageUrl}
          alt={university.name}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "https://via.placeholder.com/800x400?text=No+Image";
          }}
        />
        <div className={`absolute top-2 right-2 px-3 py-1 rounded-full text-sm font-semibold border ${getRiskColor(university.closureRisk)}`}>
          つぶれそう度: {getRiskLabel(university.closureRisk)}
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">
          {university.name}
        </h3>
        <div className="space-y-1 text-sm text-gray-600">
          <p className="flex items-center">
            <span className="font-semibold mr-2">所在地:</span>
            {university.prefecture}
          </p>
          <p className="flex items-center">
            <span className="font-semibold mr-2">設立:</span>
            {university.established}
          </p>
          <p className="flex items-center">
            <span className="font-semibold mr-2">学生数:</span>
            {university.studentCount}
          </p>
        </div>
        <p className="mt-3 text-sm text-gray-700 line-clamp-2">
          {university.description}
        </p>
      </div>
    </div>
  );
};

