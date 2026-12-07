export interface Fertilizer {
  name: string;
  type: 'Organic' | 'Chemical' | 'Bio';
  usage: string;
  quantity: string;
  applyTime: string;
  precautions: string;
}

export interface WeatherData {
  temp: number;
  humidity: number;
  rainProbability: number;
  windSpeed: number;
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  recommendation: string;
  city: string;
}

export interface PlantAnalysisResult {
  plant: string;
  status: 'Healthy' | 'Diseased';
  disease: string;
  confidence: number;
  summary: string;
  treatment: string;
  immediate: string;
  prevention: string;
  maintenance: string;
  causes: string;
  restricted: string;
  fertilizers: Fertilizer[];
  severity: 'Very Mild' | 'Mild' | 'Moderate' | 'Severe' | 'Critical';
  infectionPercentage: number;
  severityRecommendation: string;
  weather?: WeatherData;
}

export interface HistoryItem extends PlantAnalysisResult {
  id: string;
  timestamp: string;
  imageUrl: string;
}

export type Step = 'upload' | 'analyze' | 'result' | 'details' | 'history' | 'stats';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
