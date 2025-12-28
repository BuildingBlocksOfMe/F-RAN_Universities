import { useState, useMemo } from "react";
import type { University } from "./types/University";
import universitiesData from "./data/universities.json";
import { SearchBar } from "./components/SearchBar";
import { FilterBar } from "./components/FilterBar";
import { UniversityList } from "./components/UniversityList";
import { UniversityDetail } from "./components/UniversityDetail";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("");
  const [selectedRisk, setSelectedRisk] = useState("");
  const [selectedUniversity, setSelectedUniversity] = useState<University | null>(null);

  const universities: University[] = universitiesData as University[];

  const filteredUniversities = useMemo(() => {
    return universities.filter((university) => {
      const matchesSearch =
        searchTerm === "" ||
        university.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        university.nameKana.includes(searchTerm) ||
        university.prefecture.includes(searchTerm);

      const matchesRegion = selectedRegion === "" || university.region === selectedRegion;

      const matchesRisk = selectedRisk === "" || university.closureRisk === selectedRisk;

      return matchesSearch && matchesRegion && matchesRisk;
    });
  }, [searchTerm, selectedRegion, selectedRisk, universities]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold text-gray-800 text-center">
            Fラン大学百選
          </h1>
          <p className="text-center text-gray-600 mt-2">
            日本のFランで消滅しそうな大学を集めたサイト
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6 mb-8">
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
          <FilterBar
            selectedRegion={selectedRegion}
            selectedRisk={selectedRisk}
            onRegionChange={setSelectedRegion}
            onRiskChange={setSelectedRisk}
          />
        </div>

        <div className="mb-4 text-gray-600">
          <p>
            検索結果: <span className="font-semibold">{filteredUniversities.length}</span>校
          </p>
        </div>

        <UniversityList
          universities={filteredUniversities}
          onUniversityClick={setSelectedUniversity}
        />
      </main>

      {selectedUniversity && (
        <UniversityDetail
          university={selectedUniversity}
          onClose={() => setSelectedUniversity(null)}
        />
      )}

      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="container mx-auto px-4 py-6 text-center text-gray-600 text-sm">
          <p>© 2024 Fラン大学百選 - 情報は参考程度にご利用ください</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
