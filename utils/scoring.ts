import { Answer, Scores, TestResult, RiskArea, Action, UserProfile } from '@/types/test';
import { questions } from '@/data/questions';

export function calculateScores(answers: Answer[]): Scores {
  const scores = {
    cocina: 0,
    cosmetica: 0,
    agua: 0,
    entorno: 0,
    global: 0,
  };

  answers.forEach(answer => {
    const question = questions.find(q => q.id === answer.questionId);
    if (!question) return;

    const values = Array.isArray(answer.value) ? answer.value : [answer.value];
    
    values.forEach(value => {
      const option = question.options.find(opt => opt.value === value);
      if (!option) return;

      if (option.score.cocina) scores.cocina += option.score.cocina;
      if (option.score.cosmetica) scores.cosmetica += option.score.cosmetica;
      if (option.score.agua) scores.agua += option.score.agua;
      if (option.score.entorno) scores.entorno += option.score.entorno;
    });
  });

  // Normalizar a escala 0-10
  const maxScores = {
    cocina: 30,
    cosmetica: 25,
    agua: 10,
    entorno: 10,
  };

  scores.cocina = Math.min(10, (scores.cocina / maxScores.cocina) * 10);
  scores.cosmetica = Math.min(10, (scores.cosmetica / maxScores.cosmetica) * 10);
  scores.agua = Math.min(10, (scores.agua / maxScores.agua) * 10);
  scores.entorno = Math.min(10, (scores.entorno / maxScores.entorno) * 10);

  // Score global ponderado (cocina tiene más peso)
  scores.global = (
    scores.cocina * 0.4 +
    scores.cosmetica * 0.3 +
    scores.agua * 0.15 +
    scores.entorno * 0.15
  );

  // Redondear a 1 decimal
  Object.keys(scores).forEach(key => {
    scores[key as keyof Scores] = Math.round(scores[key as keyof Scores] * 10) / 10;
  });

  return scores;
}

export function getUserProfile(answers: Answer[]): UserProfile {
  const p1 = answers.find(a => a.questionId === 'p1');
  const p2 = answers.find(a => a.questionId === 'p2');
  const p3 = answers.find(a => a.questionId === 'p3');

  return {
    situation: (p1?.value as string) || '',
    conditions: (p2?.value as string[]) || [],
    signals: (p3?.value as string[]) || [],
  };
}

export function getTopRisks(scores: Scores, answers: Answer[]): RiskArea[] {
  const areas: RiskArea[] = [
    {
      area: 'cocina',
      score: scores.cocina,
      level: scores.cocina >= 7 ? 'critico' : scores.cocina >= 4 ? 'alto' : 'moderado',
      detections: getKitchenDetections(answers),
    },
    {
      area: 'cosmetica',
      score: scores.cosmetica,
      level: scores.cosmetica >= 7 ? 'critico' : scores.cosmetica >= 4 ? 'alto' : 'moderado',
      detections: getCosmeticaDetections(answers),
    },
    {
      area: 'agua',
      score: scores.agua,
      level: scores.agua >= 7 ? 'critico' : scores.agua >= 4 ? 'alto' : 'moderado',
      detections: getAguaDetections(answers),
    },
    {
      area: 'entorno',
      score: scores.entorno,
      level: scores.entorno >= 7 ? 'critico' : scores.entorno >= 4 ? 'alto' : 'moderado',
      detections: getEntornoDetections(answers),
    },
  ];

  return areas.sort((a, b) => b.score - a.score).slice(0, 3);
}

function getKitchenDetections(answers: Answer[]): string[] {
  const detections: string[] = [];
  
  const p4 = answers.find(a => a.questionId === 'p4')?.value;
  if (p4 === 'diariamente' || p4 === 'frecuentemente') {
    detections.push('Calentamiento frecuente en plástico');
  }

  const p5 = answers.find(a => a.questionId === 'p5')?.value;
  if (p5 === 'micro_plastico' || p5 === 'banomaria_plastico') {
    detections.push('Biberones plástico calentados');
  }

  const p8 = answers.find(a => a.questionId === 'p8')?.value;
  if (p8 === 'mayoria_viejos' || p8 === 'algunos_rayados') {
    detections.push('Recipientes plástico degradados');
  }

  const p9 = answers.find(a => a.questionId === 'p9')?.value;
  if (p9 === 'antiadherentes_rayadas') {
    detections.push('Sartenes antiadherentes deterioradas');
  }

  return detections;
}

function getCosmeticaDetections(answers: Answer[]): string[] {
  const detections: string[] = [];
  
  const p11 = answers.find(a => a.questionId === 'p11')?.value;
  if (p11 === '7_10' || p11 === 'mas_10') {
    detections.push('Alto número de productos diarios');
  }

  const p12 = answers.find(a => a.questionId === 'p12')?.value;
  if (p12 === 'si_mayoria' || p12 === 'algunos') {
    detections.push('Productos con fragancias sintéticas');
  }

  const p10 = answers.find(a => a.questionId === 'p10')?.value;
  if (p10 === 'nunca' || p10 === 'rara_vez') {
    detections.push('No revisas ingredientes INCI');
  }

  return detections;
}

function getAguaDetections(answers: Answer[]): string[] {
  const detections: string[] = [];
  
  const p15 = answers.find(a => a.questionId === 'p15')?.value;
  if (p15 === 'embotellada_plastico' || p15 === 'grifo_plastico_reutil') {
    detections.push('Uso botellas plástico');
  }

  const p16 = answers.find(a => a.questionId === 'p16')?.value;
  if (p16 === 'si_frecuentemente' || p16 === 'a_veces') {
    detections.push('Botellas expuestas a calor');
  }

  return detections;
}

function getEntornoDetections(answers: Answer[]): string[] {
  const detections: string[] = [];
  
  const p17 = answers.find(a => a.questionId === 'p17')?.value;
  if (p17 === 'rara_nunca' || p17 === 'a_veces') {
    detections.push('Ropa nueva sin lavar antes de usar');
  }

  const p18 = answers.find(a => a.questionId === 'p18')?.value;
  if (p18 === 'rara_vez' || p18 === 'a_veces') {
    detections.push('Lavado manos no habitual');
  }

  return detections;
}

export function getImmediateActions(topRisks: RiskArea[]): Action[] {
  const actions: Action[] = [];

  topRisks.forEach((risk, index) => {
    if (risk.area === 'cocina') {
      actions.push({
        priority: index + 1,
        area: 'Cocina',
        text: 'Deja de calentar comida en plástico. Usa solo vidrio o cerámica para microondas.',
      });
    } else if (risk.area === 'cosmetica') {
      actions.push({
        priority: index + 1,
        area: 'Cosmética',
        text: 'Revisa todos los productos infantiles. Si ves "Fragrance" o "Parfum" → descarta.',
      });
    } else if (risk.area === 'agua') {
      actions.push({
        priority: index + 1,
        area: 'Agua',
        text: 'Cambia a botella acero inoxidable reutilizable. Rellena del grifo.',
      });
    } else if (risk.area === 'entorno') {
      actions.push({
        priority: index + 1,
        area: 'Entorno',
        text: 'Lava siempre la ropa nueva antes de usarla. Establece ritual lavado manos.',
      });
    }
  });

  return actions.slice(0, 3);
}

export function getExposureLevel(globalScore: number): 'baja' | 'media' | 'alta' {
  if (globalScore < 3.5) return 'baja';
  if (globalScore < 6.5) return 'media';
  return 'alta';
}

export function generateTestResult(answers: Answer[]): TestResult {
  const profile = getUserProfile(answers);
  const scores = calculateScores(answers);
  const topRisks = getTopRisks(scores, answers);
  const immediateActions = getImmediateActions(topRisks);
  const exposureLevel = getExposureLevel(scores.global);

  return {
    profile,
    scores,
    topRisks,
    immediateActions,
    exposureLevel,
  };
}
