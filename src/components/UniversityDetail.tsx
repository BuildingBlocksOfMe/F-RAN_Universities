import type { University } from "../types/University";

interface UniversityDetailProps {
  university: University | null;
  onClose: () => void;
}

export const UniversityDetail = ({ university, onClose }: UniversityDetailProps) => {
  if (!university) return null;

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
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <img
            src={university.imageUrl}
            alt={university.name}
            className="w-full h-64 object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "https://via.placeholder.com/800x400?text=No+Image";
            }}
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors"
          >
            <svg
              className="w-6 h-6 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
          <div className={`absolute top-4 left-4 px-4 py-2 rounded-full text-sm font-semibold border ${getRiskColor(university.closureRisk)}`}>
            つぶれそう度: {getRiskLabel(university.closureRisk)}
          </div>
        </div>

        <div className="p-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">{university.name}</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-700 mb-2">基本情報</h3>
              <div className="space-y-2 text-sm">
                <p>
                  <span className="font-semibold">読み:</span> {university.nameKana}
                </p>
                <p>
                  <span className="font-semibold">所在地:</span> {university.prefecture}
                </p>
                <p>
                  <span className="font-semibold">地域:</span> {university.region}
                </p>
                <p>
                  <span className="font-semibold">設立年:</span> {university.established}
                </p>
                <p>
                  <span className="font-semibold">種別:</span> {university.type}
                </p>
                <p>
                  <span className="font-semibold">学生数:</span> {university.studentCount}
                </p>
                <p>
                  <span className="font-semibold">学費:</span> {university.tuition}
                </p>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-700 mb-2">大学説明</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                {university.description}
              </p>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-bold text-gray-800 mb-3">つぶれそうな理由</h3>
            <ul className="space-y-2">
              {university.closureReasons.map((reason, index) => (
                <li
                  key={index}
                  className="flex items-start bg-red-50 border-l-4 border-red-500 p-3 rounded"
                >
                  <span className="text-red-500 mr-2 font-bold">⚠</span>
                  <span className="text-gray-700">{reason}</span>
                </li>
              ))}
            </ul>
          </div>

          {university.website && (
            <div className="mt-6">
              <a
                href={university.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <span>公式サイトへ</span>
                <svg
                  className="w-4 h-4 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

