export interface University {
  id: number;
  name: string;
  nameKana: string;
  prefecture: string;
  region: string;
  established: string;
  type: string;
  imageUrl: string;
  description: string;
  closureRisk: "high" | "medium" | "low";
  closureReasons: string[];
  studentCount: string;
  tuition: string;
  website: string;
}

