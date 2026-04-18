export interface Question {
  id: string;
  section: 'familia' | 'cocina' | 'cosmetica' | 'agua';
  text: string;
  options: Option[];
  multiSelect?: boolean;
}

export interface Option {
  text: string;
  value: string;
  score: {
    cocina?: number;
    cosmetica?: number;
    agua?: number;
    entorno?: number;
  };
}

export interface Answer {
  questionId: string;
  value: string | string[];
}

export interface Scores {
  cocina: number;
  cosmetica: number;
  agua: number;
  entorno: number;
  global: number;
}

export interface UserProfile {
  situation: string;
  conditions: string[];
  signals: string[];
}

export interface TestResult {
  profile: UserProfile;
  scores: Scores;
  topRisks: RiskArea[];
  immediateActions: Action[];
  exposureLevel: 'baja' | 'media' | 'alta';
}

export interface RiskArea {
  area: 'cocina' | 'cosmetica' | 'agua' | 'entorno';
  score: number;
  level: 'critico' | 'alto' | 'moderado';
  detections: string[];
}

export interface Action {
  priority: number;
  area: string;
  text: string;
}
