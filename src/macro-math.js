// Fit3 macro calculator maths.
//
// This mirrors the calculation the Fit3 iOS app uses for the daily calorie and
// macro targets shown on the Home nutrition card, the Nutrition tab and meal
// plans (FitCoach/Managers/Nutrition/NutritionCalculator.swift:
// calculateBMR, calculateTDEE, calculateDailyCalorieTarget and
// calculateMacroTargets; lifestyle factors from Models/User/UserProfile.swift).
// It is shared by the page generator (static default result) and the browser.

export const LIFESTYLE_FACTORS = {
  sedentary: 1.2,
  lightlyActive: 1.375,
  moderatelyActive: 1.55,
  veryActive: 1.725,
};

export const TRAINING_DAY_BONUS = 0.05;
export const MAX_ACTIVITY_MULTIPLIER = 1.9;

export const GOAL_CALORIE_FACTORS = {
  loseFat: 0.82,
  buildMuscle: 1.12,
  maintainFitness: 1.0,
  improveEndurance: 1.05,
  superFit: 1.08,
};

// proteinPerKg: grams per kg body weight. Fat is either grams per kg or a share of calories.
export const GOAL_MACRO_RULES = {
  loseFat: { proteinPerKg: 2.2, fatPerKg: 0.8, minCarbsPerKg: 1.0 },
  buildMuscle: { proteinPerKg: 2.2, fatPerKg: 0.9 },
  maintainFitness: { proteinPerKg: 1.8, fatShare: 0.25 },
  improveEndurance: { proteinPerKg: 2.0, fatShare: 0.2 },
  superFit: { proteinPerKg: 2.2, fatShare: 0.25 },
};

export const LIMITS = {
  age: [18, 80],
  heightCm: [120, 230],
  weightKg: [35, 250],
  bodyFat: [3, 60],
  trainingDays: [0, 7],
};

export function mifflinStJeor({ sex, weightKg, heightCm, age }) {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  if (sex === 'male') return base + 5;
  if (sex === 'female') return base - 161;
  // The app averages the male and female equations when sex is "other".
  return (base + 5 + (base - 161)) / 2;
}

export function katchMcArdle({ weightKg, bodyFat }) {
  const leanMass = weightKg * (1 - bodyFat / 100);
  return 370 + 21.6 * leanMass;
}

export function activityMultiplier(lifestyle, trainingDays) {
  const base = LIFESTYLE_FACTORS[lifestyle];
  return Math.min(base + trainingDays * TRAINING_DAY_BONUS, MAX_ACTIVITY_MULTIPLIER);
}

/**
 * @param {{sex:'male'|'female'|'other', age:number, heightCm:number, weightKg:number,
 *   bodyFat?:number|null, lifestyle:keyof LIFESTYLE_FACTORS, trainingDays:number,
 *   goal:keyof GOAL_CALORIE_FACTORS}} input
 */
export function calculateMacros(input) {
  const hasBodyFat = typeof input.bodyFat === 'number' && Number.isFinite(input.bodyFat);
  const formula = hasBodyFat ? 'katchMcArdle' : 'mifflinStJeor';
  const bmr = hasBodyFat ? katchMcArdle(input) : mifflinStJeor(input);
  const multiplier = activityMultiplier(input.lifestyle, input.trainingDays);
  const tdee = bmr * multiplier;
  const calories = tdee * GOAL_CALORIE_FACTORS[input.goal];

  const rule = GOAL_MACRO_RULES[input.goal];
  const protein = input.weightKg * rule.proteinPerKg;
  const fat = rule.fatPerKg ? input.weightKg * rule.fatPerKg : (calories * rule.fatShare) / 9;
  let carbs = (calories - protein * 4 - fat * 9) / 4;
  let carbFloorApplied = false;

  if (rule.minCarbsPerKg && carbs < input.weightKg * rule.minCarbsPerKg) {
    carbs = input.weightKg * rule.minCarbsPerKg;
    carbFloorApplied = true;
  }

  carbs = Math.max(carbs, 0);

  const proteinG = Math.round(protein);
  const fatG = Math.round(fat);
  const carbsG = Math.round(carbs);
  const macroCalories = proteinG * 4 + carbsG * 4 + fatG * 9;

  return {
    formula,
    bmr: Math.round(bmr),
    multiplier: Math.round(multiplier * 1000) / 1000,
    tdee: Math.round(tdee),
    calories: Math.round(calories),
    proteinG,
    fatG,
    carbsG,
    proteinPct: Math.round(((proteinG * 4) / macroCalories) * 100),
    fatPct: Math.round(((fatG * 9) / macroCalories) * 100),
    carbsPct: Math.round(((carbsG * 4) / macroCalories) * 100),
    carbFloorApplied,
  };
}

export const KG_PER_LB = 0.45359237;
export const CM_PER_IN = 2.54;
