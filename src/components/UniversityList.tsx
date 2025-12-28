import type { University } from "../types/University";
import { UniversityCard } from "./UniversityCard";

interface UniversityListProps {
  universities: University[];
  onUniversityClick: (university: University) => void;
}

export const UniversityList = ({ universities, onUniversityClick }: UniversityListProps) => {
  if (universities.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">該当する大学が見つかりませんでした。</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {universities.map((university) => (
        <UniversityCard
          key={university.id}
          university={university}
          onClick={() => onUniversityClick(university)}
        />
      ))}
    </div>
  );
};

