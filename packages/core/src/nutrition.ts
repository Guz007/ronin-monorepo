/**
 * Ronin precision-nutrition engine — shared across apps
 * (nutrition calculator now, logbook later).
 *
 * References:
 * - Mifflin–St Jeor equation (Am J Clin Nutr, 1990) for resting metabolic rate
 * - ISSN position stand: protein 1.4–2.2 g/kg/day for exercising individuals
 * - Guardrail: target bodyweight change ≤ 1% per week (cuts and gains)
 */

export type Sex = 'male' | 'female'
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'very' | 'athlete'
export type Goal = 'cut' | 'maintain' | 'gain'

export interface AthleteInput {
  sex: Sex
  age: number
  heightCm: number
  weightKg: number
  activity: ActivityLevel
}

export interface MacroPlan {
  bmr: number
  tdee: number
  goalAdjustment: number
  targetCalories: number
  proteinG: number
  fatG: number
  carbsG: number
}

export interface CampPlan {
  weeksOut: number
  currentKg: number
  targetKg: number
  totalChangeKg: number
  weeklyChangeKg: number
  weeklyChangePct: number
  isSafe: boolean
  warning: string | null
}

export const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  very: 1.725,
  athlete: 1.9,
}

export const ACTIVITY_LABELS: Record<ActivityLevel, string> = {
  sedentary: 'Sedentary — desk work, little training',
  light: 'Light — 1–3 sessions / week',
  moderate: 'Moderate — 3–5 sessions / week',
  very: 'Very active — 6–7 sessions / week',
  athlete: 'Athlete — 2+ sessions / day, physical job',
}

/** Protein target g/kg bodyweight per goal (ISSN range 1.4–2.2) */
const PROTEIN_G_PER_KG: Record<Goal, number> = {
  cut: 2.2,
  maintain: 1.8,
  gain: 1.8,
}

/** Calorie adjustment per goal, relative to TDEE */
const GOAL_ADJUSTMENT: Record<Goal, number> = {
  cut: -0.2, // −20% ≈ aggressive but sustainable deficit
  maintain: 0,
  gain: 0.1, // +10% ≈ lean gain, minimal fat spillover
}

const FAT_FRACTION = 0.3 // 30% of target calories from fat

/** Mifflin–St Jeor resting metabolic rate (kcal/day) */
export function bmrMifflinStJeor(input: AthleteInput): number {
  const base = 10 * input.weightKg + 6.25 * input.heightCm - 5 * input.age
  return Math.round(input.sex === 'male' ? base + 5 : base - 161)
}

export function tdee(input: AthleteInput): number {
  return Math.round(bmrMifflinStJeor(input) * ACTIVITY_MULTIPLIERS[input.activity])
}

export function macroPlan(input: AthleteInput, goal: Goal): MacroPlan {
  const bmr = bmrMifflinStJeor(input)
  const daily = tdee(input)
  const target = Math.round(daily * (1 + GOAL_ADJUSTMENT[goal]))

  const proteinG = Math.round(input.weightKg * PROTEIN_G_PER_KG[goal])
  const fatG = Math.round((target * FAT_FRACTION) / 9)
  const carbsG = Math.max(0, Math.round((target - proteinG * 4 - fatG * 9) / 4))

  return {
    bmr,
    tdee: daily,
    goalAdjustment: GOAL_ADJUSTMENT[goal],
    targetCalories: target,
    proteinG,
    fatG,
    carbsG,
  }
}

/** Fight-camp weight trajectory with the ≤1% BW/week safety guardrail */
export function campPlan(currentKg: number, targetKg: number, weeksOut: number): CampPlan {
  const total = targetKg - currentKg
  const weekly = weeksOut > 0 ? total / weeksOut : total
  const weeklyPct = currentKg > 0 ? (Math.abs(weekly) / currentKg) * 100 : 0
  const isSafe = weeklyPct <= 1
  const warning = isSafe
    ? null
    : `Required rate ${weeklyPct.toFixed(1)}% BW/week exceeds the 1% guardrail. Start the camp earlier, raise the target class, or plan a supervised final-week water cut.`

  return {
    weeksOut,
    currentKg,
    targetKg,
    totalChangeKg: Math.round(total * 10) / 10,
    weeklyChangeKg: Math.round(weekly * 100) / 100,
    weeklyChangePct: Math.round(weeklyPct * 10) / 10,
    isSafe,
    warning,
  }
}

/* --- Imperial ↔ metric helpers (US audience inputs, metric math) --- */

export const lbsToKg = (lbs: number): number => lbs * 0.45359237
export const kgToLbs = (kg: number): number => kg / 0.45359237
export const ftInToCm = (ft: number, inches: number): number => (ft * 12 + inches) * 2.54
