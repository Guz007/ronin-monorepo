import { useMemo, useState, type ReactNode } from 'react'
import {
  ACTIVITY_LABELS,
  campPlan,
  ftInToCm,
  kgToLbs,
  lbsToKg,
  macroPlan,
  type ActivityLevel,
  type Goal,
  type Sex,
} from '@ronin/core'

const num = (s: string): number => {
  const v = parseFloat(s)
  return Number.isFinite(v) ? v : 0
}

function Field({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  )
}

const inputCls =
  'w-full border border-border bg-transparent px-3 py-2.5 font-mono text-sm text-foreground outline-none transition-colors focus:border-vermillion'

function NumberInput({
  value,
  onChange,
  suffix,
  min = 0,
}: {
  value: string
  onChange: (v: string) => void
  suffix?: string
  min?: number
}) {
  return (
    <div className="relative">
      <input
        type="number"
        inputMode="decimal"
        min={min}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={inputCls}
      />
      {suffix && (
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
          {suffix}
        </span>
      )}
    </div>
  )
}

function Segmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[]
  value: T
  onChange: (v: T) => void
}) {
  return (
    <div className="grid grid-flow-col gap-px border border-border bg-border">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={`px-3 py-2.5 font-mono text-xs uppercase tracking-[0.15em] transition-colors ${
            value === o.value
              ? 'bg-vermillion text-primary-foreground'
              : 'bg-background text-muted-foreground hover:text-foreground'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

function MacroRow({
  label,
  grams,
  kcalShare,
  highlight = false,
}: {
  label: string
  grams: number
  kcalShare: number
  highlight?: boolean
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          {label}
        </span>
        <span
          className={`font-display text-2xl font-bold ${highlight ? 'text-vermillion' : ''}`}
        >
          {grams}
          <span className="ml-1 font-mono text-xs font-normal text-muted-foreground">g</span>
        </span>
      </div>
      <div className="mt-2 h-1 w-full bg-border">
        <div
          className={`h-1 ${highlight ? 'bg-vermillion' : 'bg-foreground/40'}`}
          style={{ width: `${Math.min(100, Math.max(0, kcalShare * 100))}%` }}
        />
      </div>
      <p className="mt-1 text-right font-mono text-[11px] text-muted-foreground">
        {Math.round(kcalShare * 100)}% kcal
      </p>
    </div>
  )
}

export default function Calculator() {
  const [sex, setSex] = useState<Sex>('male')
  const [age, setAge] = useState('28')
  const [heightFt, setHeightFt] = useState('5')
  const [heightIn, setHeightIn] = useState('10')
  const [weightLbs, setWeightLbs] = useState('180')
  const [activity, setActivity] = useState<ActivityLevel>('moderate')
  const [goal, setGoal] = useState<Goal>('maintain')
  const [campMode, setCampMode] = useState(false)
  const [weeksOut, setWeeksOut] = useState('8')
  const [targetLbs, setTargetLbs] = useState('170')

  const valid = num(age) > 0 && (num(heightFt) > 0 || num(heightIn) > 0) && num(weightLbs) > 0

  const plan = useMemo(() => {
    if (!valid) return null
    return macroPlan(
      {
        sex,
        age: num(age),
        heightCm: ftInToCm(num(heightFt), num(heightIn)),
        weightKg: lbsToKg(num(weightLbs)),
        activity,
      },
      goal,
    )
  }, [sex, age, heightFt, heightIn, weightLbs, activity, goal, valid])

  const camp = useMemo(() => {
    if (!campMode || !valid) return null
    return campPlan(lbsToKg(num(weightLbs)), lbsToKg(num(targetLbs)), Math.max(1, Math.round(num(weeksOut))))
  }, [campMode, valid, weightLbs, targetLbs, weeksOut])

  const proteinKcal = plan ? plan.proteinG * 4 : 0
  const fatKcal = plan ? plan.fatG * 9 : 0
  const carbsKcal = plan ? plan.carbsG * 4 : 0

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border/60">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="../" className="font-display text-lg font-bold tracking-tight">
            RONIN<span className="text-vermillion">.</span>CONCEPTS
          </a>
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
            Ronin Quant — Tool 001
          </span>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-16">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-vermillion">
          Precision Nutrition
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight md:text-6xl">
          Know your numbers.
        </h1>
        <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
          Evidence-based energy and macro targets. Built for combat athletes —
          fight-camp mode enforces the ≤1% bodyweight-per-week cut guardrail.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* ---- Inputs ---- */}
          <div className="space-y-6">
            <Field label="Sex">
              <Segmented<Sex>
                options={[
                  { value: 'male', label: 'Male' },
                  { value: 'female', label: 'Female' },
                ]}
                value={sex}
                onChange={setSex}
              />
            </Field>

            <div className="grid grid-cols-3 gap-4">
              <Field label="Age">
                <NumberInput value={age} onChange={setAge} suffix="yrs" />
              </Field>
              <Field label="Height — ft">
                <NumberInput value={heightFt} onChange={setHeightFt} suffix="ft" />
              </Field>
              <Field label="Height — in">
                <NumberInput value={heightIn} onChange={setHeightIn} suffix="in" />
              </Field>
            </div>

            <Field label="Bodyweight">
              <NumberInput value={weightLbs} onChange={setWeightLbs} suffix="lbs" />
            </Field>

            <Field label="Activity level">
              <select
                value={activity}
                onChange={(e) => setActivity(e.target.value as ActivityLevel)}
                className={`${inputCls} appearance-none bg-background`}
              >
                {(Object.keys(ACTIVITY_LABELS) as ActivityLevel[]).map((k) => (
                  <option key={k} value={k}>
                    {ACTIVITY_LABELS[k]}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Goal">
              <Segmented<Goal>
                options={[
                  { value: 'cut', label: 'Cut' },
                  { value: 'maintain', label: 'Maintain' },
                  { value: 'gain', label: 'Gain' },
                ]}
                value={goal}
                onChange={setGoal}
              />
            </Field>

            <div className="border border-border p-4">
              <button
                type="button"
                onClick={() => setCampMode((v) => !v)}
                className="flex w-full items-center justify-between"
              >
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-foreground">
                  Fight camp mode
                </span>
                <span
                  className={`h-4 w-8 border transition-colors ${
                    campMode ? 'border-vermillion bg-vermillion' : 'border-border bg-transparent'
                  }`}
                  aria-hidden
                />
              </button>
              {campMode && (
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <Field label="Weeks out">
                    <NumberInput value={weeksOut} onChange={setWeeksOut} suffix="wks" min={1} />
                  </Field>
                  <Field label="Target weight">
                    <NumberInput value={targetLbs} onChange={setTargetLbs} suffix="lbs" />
                  </Field>
                </div>
              )}
            </div>
          </div>

          {/* ---- Results ---- */}
          <div>
            {!plan ? (
              <p className="border border-border p-8 font-mono text-sm uppercase tracking-[0.2em] text-muted-foreground">
                Enter your stats to generate targets.
              </p>
            ) : (
              <div className="space-y-8">
                <div className="grid grid-cols-3 gap-px border border-border bg-border">
                  <div className="bg-background p-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                      BMR
                    </p>
                    <p className="mt-2 font-display text-2xl font-bold md:text-3xl">
                      {plan.bmr.toLocaleString()}
                    </p>
                    <p className="font-mono text-[11px] text-muted-foreground">kcal</p>
                  </div>
                  <div className="bg-background p-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                      TDEE
                    </p>
                    <p className="mt-2 font-display text-2xl font-bold md:text-3xl">
                      {plan.tdee.toLocaleString()}
                    </p>
                    <p className="font-mono text-[11px] text-muted-foreground">kcal</p>
                  </div>
                  <div className="bg-background p-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-vermillion">
                      Target
                    </p>
                    <p className="mt-2 font-display text-2xl font-bold text-vermillion md:text-3xl">
                      {plan.targetCalories.toLocaleString()}
                    </p>
                    <p className="font-mono text-[11px] text-muted-foreground">
                      kcal · {plan.goalAdjustment === 0 ? '±0' : plan.goalAdjustment > 0 ? '+' : ''}
                      {Math.round(plan.goalAdjustment * 100)}%
                    </p>
                  </div>
                </div>

                <div className="space-y-5 border border-border p-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                    Daily macros
                  </p>
                  <MacroRow label="Protein" grams={plan.proteinG} kcalShare={proteinKcal / plan.targetCalories} highlight />
                  <MacroRow label="Carbohydrate" grams={plan.carbsG} kcalShare={carbsKcal / plan.targetCalories} />
                  <MacroRow label="Fat" grams={plan.fatG} kcalShare={fatKcal / plan.targetCalories} />
                </div>

                {camp && (
                  <div className={`border p-6 ${camp.isSafe ? 'border-border' : 'border-vermillion'}`}>
                    <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                      Fight camp trajectory
                    </p>
                    <div className="mt-4 flex items-baseline gap-8">
                      <p className="font-display text-3xl font-bold">
                        {camp.weeklyChangeKg > 0 ? '+' : ''}
                        {(kgToLbs(camp.weeklyChangeKg)).toFixed(1)}
                        <span className="ml-1 font-mono text-xs font-normal text-muted-foreground">
                          lbs / week
                        </span>
                      </p>
                      <p className={`font-mono text-xs uppercase tracking-[0.2em] ${camp.isSafe ? 'text-muted-foreground' : 'text-vermillion'}`}>
                        {camp.weeklyChangePct}% BW — {camp.isSafe ? 'within guardrail' : 'exceeds guardrail'}
                      </p>
                    </div>
                    {camp.warning && (
                      <p className="mt-4 text-sm leading-relaxed text-vermillion">{camp.warning}</p>
                    )}
                  </div>
                )}

                <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.15em] text-muted-foreground">
                  Estimates, not orders. Track, review weekly, adjust from data —
                  the method is the edge.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground md:flex-row md:items-center md:justify-between">
          <span>Mifflin–St Jeor (1990) · ISSN protein 1.4–2.2 g/kg · ≤1% BW/week guardrail</span>
          <span>© 2026 Ronin Concepts LLC</span>
        </div>
      </footer>
    </main>
  )
}
