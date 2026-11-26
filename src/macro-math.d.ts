export type Sex = 'male' | 'female' | 'other';
export type Lifestyle = 'sedentary' | 'lightlyActive' | 'moderatelyActive' | 'veryActive';
export type Goal = 'loseFat' | 'buildMuscle' | 'maintainFitness' | 'improveEndurance' | 'superFit';

export interface MacroInput {
  sex: Sex;
  age: number;
  heightCm: number;
  weightKg: number;
  bodyFat?: number | null;
  lifestyle: Lifestyle;
  trainingDays: number;
  goal: Goal;
}

export interface MacroResult {
  formula: 'mifflinStJeor' | 'katchMcArdle';
  bmr: number;
  multiplier: number;
  tdee: number;
  calories: number;
  proteinG: number;
  fatG: number;
  carbsG: number;
  proteinPct: number;
  fatPct: number;
  carbsPct: number;
  carbFloorApplied: boolean;
}

export const LIFESTYLE_FACTORS: Record<Lifestyle, number>;
export const TRAINING_DAY_BONUS: number;
export const MAX_ACTIVITY_MULTIPLIER: number;
export const GOAL_CALORIE_FACTORS: Record<Goal, number>;
export const GOAL_MACRO_RULES: Record<Goal, { proteinPerKg: number; fatPerKg?: number; fatShare?: number; minCarbsPerKg?: number }>;
export const LIMITS: Record<'age' | 'heightCm' | 'weightKg' | 'bodyFat' | 'trainingDays', [number, number]>;
export const KG_PER_LB: number;
export const CM_PER_IN: number;

export function mifflinStJeor(input: Pick<MacroInput, 'sex' | 'weightKg' | 'heightCm' | 'age'>): number;
export function katchMcArdle(input: { weightKg: number; bodyFat: number }): number;
export function activityMultiplier(lifestyle: Lifestyle, trainingDays: number): number;
export function calculateMacros(input: MacroInput): MacroResult;
