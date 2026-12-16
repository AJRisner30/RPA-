// Progressive compound movement warm-up ramp calculator
// Computes CNS-priming warm-up sets based on an athlete's goal working weight
// without adding junk volume or polluting logged working sets.

export type CompoundEquipmentCategory = 'barbell' | 'dumbbell' | 'machine';

export interface WarmupRampSet {
  setNumber: number;
  label: string;
  weightLbs: number;
  percentLabel: string;
  reps: string;
  restSeconds: number;
  note: string;
}

const COMPOUND_INCLUDE_PATTERNS = [
  /\bsquat\b/i,
  /\bdeadlift\b/i,
  /\brdl\b/i,
  /\btrap\s*bar\b/i,
  /\bhex\s*bar\b/i,
  /\bbench\b/i,
  /\bincline\s*(barbell|db|dumbbell|smith|chest)?\s*press\b/i,
  /\bdecline\s*(barbell|db|dumbbell|chest)?\s*press\b/i,
  /\bfloor\s*press\b/i,
  /\boverhead\s*press\b/i,
  /\bmilitary\s*press\b/i,
  /\bpush\s*press\b/i,
  /\bshoulder\s*press\b/i,
  /\barnold\s*press\b/i,
  /\blandmine\s*press\b/i,
  /\bchest\s*press\b/i,
  /\bleg\s*press\b/i,
  /\bhack\s*squat\b/i,
  /\bfront\s*squat\b/i,
  /\bbox\s*squat\b/i,
  /\bbelt\s*squat\b/i,
  /\bgoblet\s*squat\b/i,
  /\bsplit\s*squat\b/i,
  /\blunge\b/i,
  /\bstep[-\s]*up\b/i,
  /\bhip\s*thrust\b/i,
  /\bglute\s*bridge\b/i,
  /\bgood\s*morning\b/i,
  /\bclean\b/i,
  /\bthruster\b/i,
  /\bsnatch\b/i,
  /\b(barbell|bent[-\s]*over|pendlay|t[-\s]*bar|chest[-\s]*supported|seated\s*cable|single[-\s]*arm|one[-\s]*arm|dumbbell|db|seal|meadows)\s*row\b/i,
  /\brow\b/i,
  /\blat\s*pulldown\b/i,
  /\bweighted\s*(pull[-\s]*up|chin[-\s]*up|dip)\b/i,
  /\bclose[-\s]*grip\s*bench\b/i,
  /\bsmith\s*(squat|bench|incline|press|row)\b/i,
];

const COMPOUND_EXCLUDE_PATTERNS = [
  /\browing\s*machine\b/i,
  /\bconcept\s*2\b/i,
  /\berg\b/i,
  /\bski\s*erg\b/i,
  /\bair\s*bike\b/i,
  /\bbodyweight\s*squat\b/i,
  /\bair\s*squat\b/i,
  /\bsquat\s*jump\b/i,
  /\bjump\s*squat\b/i,
  /\bplank\b/i,
  /\bdead\s*bug\b/i,
  /\bbird\s*dog\b/i,
  /\bpallof\b/i,
  /\bcarry\b/i,
  /\bsled\b/i,
  /\bsprint\b/i,
  /\brun\b/i,
  /\bjog\b/i,
  /\bcurl\b/i,
  /\bextension\b/i,
  /\blateral\s*raise\b/i,
  /\bface\s*pull\b/i,
  /\bcalf\s*raise\b/i,
  /\bfly\b/i,
  /\bpushdown\b/i,
  /\bshrug\b/i,
  /\bstretch\b/i,
  /\bmobility\b/i,
  /\brecovery\b/i,
];

/**
 * Determines whether an exercise is a loaded compound movement eligible for
 * the optional goal-weight warm-up ramp tool.
 */
export function isCompoundMovement(
  exerciseName: string,
  options?: {
    isBodyweight?: boolean;
    isTimed?: boolean;
    type?: string;
    format?: string;
  }
): boolean {
  if (!exerciseName) return false;
  if (options?.isBodyweight || options?.isTimed) return false;
  if (options?.type === 'cardio' || options?.type === 'mobility') return false;
  if (options?.format === 'cardio' || options?.format === 'timed_hold') return false;

  const normalized = exerciseName.trim();
  if (COMPOUND_EXCLUDE_PATTERNS.some((rx) => rx.test(normalized))) {
    return false;
  }
  return COMPOUND_INCLUDE_PATTERNS.some((rx) => rx.test(normalized));
}

export function detectCompoundEquipment(exerciseName: string): CompoundEquipmentCategory {
  const lower = exerciseName.toLowerCase();
  if (
    /\b(db|dumbbell|kettlebell|kb|goblet|arnold)\b/.test(lower) &&
    !/\b(barbell|bb|trap bar|hex bar)\b/.test(lower)
  ) {
    return 'dumbbell';
  }
  if (/\b(machine|cable|leg press|hack squat|pulldown|smith|belt squat)\b/.test(lower)) {
    return 'machine';
  }
  return 'barbell';
}

function roundToNearest5(weight: number, minimum = 5): number {
  return Math.max(minimum, Math.round(weight / 5) * 5);
}

/**
 * Generates an optimal progressive warm-up ramp for a target working weight.
 * Barbell lifts anchor around a 45 lb empty bar (or 55 lb trap bar); dumbbell
 * and machine compounds use clean percentage steps without redundant weights.
 */
export function generateCompoundWarmupSets(
  goalWeightLbs: number,
  exerciseName: string
): {
  equipment: CompoundEquipmentCategory;
  sets: WarmupRampSet[];
} {
  const equipment = detectCompoundEquipment(exerciseName);
  const safeGoal = Math.max(0, Math.round(goalWeightLbs));

  if (safeGoal <= 0) {
    return { equipment, sets: [] };
  }

  const rawSets: WarmupRampSet[] = [];
  const isTrapBar = /\b(trap\s*bar|hex\s*bar)\b/i.test(exerciseName);
  const emptyBarWeight = isTrapBar ? 55 : 45;

  if (equipment === 'barbell') {
    if (safeGoal <= emptyBarWeight + 10) {
      rawSets.push({
        setNumber: 1,
        label: 'Groove Set',
        weightLbs: Math.min(emptyBarWeight, safeGoal),
        percentLabel: 'Bar',
        reps: '8–10',
        restSeconds: 45,
        note: 'Smooth tempo, lock in bar path and bracing.',
      });
    } else if (safeGoal < 115) {
      rawSets.push(
        {
          setNumber: 1,
          label: 'Empty Bar',
          weightLbs: emptyBarWeight,
          percentLabel: 'Bar',
          reps: '8–10',
          restSeconds: 45,
          note: 'Open joints and dial in bar path.',
        },
        {
          setNumber: 2,
          label: 'Primer Set',
          weightLbs: roundToNearest5(safeGoal * 0.75, emptyBarWeight),
          percentLabel: '75%',
          reps: '3–4',
          restSeconds: 60,
          note: 'Crisp reps, brace hard before working sets.',
        }
      );
    } else {
      // Full CNS-priming tactical ramp for heavier barbell compounds
      const candidates: Array<{
        label: string;
        weight: number;
        percentLabel: string;
        reps: string;
        restSeconds: number;
        note: string;
      }> = [
        {
          label: 'Empty Bar',
          weight: emptyBarWeight,
          percentLabel: 'Bar',
          reps: '8–10',
          restSeconds: 45,
          note: 'Groove mechanics and full range of motion.',
        },
        {
          label: 'Build Set 1',
          weight: roundToNearest5(safeGoal * 0.5, emptyBarWeight),
          percentLabel: '50%',
          reps: '5',
          restSeconds: 60,
          note: 'Controlled eccentric, fast concentric.',
        },
        {
          label: 'Build Set 2',
          weight: roundToNearest5(safeGoal * 0.7, emptyBarWeight),
          percentLabel: '70%',
          reps: '3',
          restSeconds: 75,
          note: 'Match working-set brace and setup.',
        },
        {
          label: 'Potentiation',
          weight: roundToNearest5(safeGoal * 0.85, emptyBarWeight),
          percentLabel: '85%',
          reps: '2',
          restSeconds: 90,
          note: 'Fast intent, zero fatigue accumulation.',
        },
      ];

      // Add a single top-off potentiation rep for heavy loads (225+ lbs)
      if (safeGoal >= 225) {
        candidates.push({
          label: 'CNS Primer',
          weight: roundToNearest5(safeGoal * 0.92, emptyBarWeight),
          percentLabel: '92%',
          reps: '1',
          restSeconds: 120,
          note: 'Single crisp rep to make Set 1 feel light.',
        });
      }

      // Deduplicate weights and ensure every ramp weight is strictly below goal weight
      const seenWeights = new Set<number>();
      for (const c of candidates) {
        if (c.weight < safeGoal && !seenWeights.has(c.weight)) {
          seenWeights.add(c.weight);
          rawSets.push({
            setNumber: rawSets.length + 1,
            label: c.label,
            weightLbs: c.weight,
            percentLabel: c.percentLabel,
            reps: c.reps,
            restSeconds: c.restSeconds,
            note: c.note,
          });
        }
      }
    }
  } else {
    // Dumbbell / Kettlebell / Machine compounds
    const candidates = [
      {
        label: 'Feeler Set',
        weight: roundToNearest5(safeGoal * 0.5, 5),
        percentLabel: '50%',
        reps: '8',
        restSeconds: 45,
        note: 'Control stretch and joint alignment.',
      },
      {
        label: 'Build Set',
        weight: roundToNearest5(safeGoal * 0.72, 5),
        percentLabel: '72%',
        reps: '4–5',
        restSeconds: 60,
        note: 'Match working tempo and brace.',
      },
      {
        label: 'Primer Set',
        weight: roundToNearest5(safeGoal * 0.85, 5),
        percentLabel: '85%',
        reps: '2',
        restSeconds: 75,
        note: 'Quick CNS prime before Set 1.',
      },
    ];

    const seenWeights = new Set<number>();
    for (const c of candidates) {
      if (c.weight < safeGoal && !seenWeights.has(c.weight)) {
        seenWeights.add(c.weight);
        rawSets.push({
          setNumber: rawSets.length + 1,
          label: c.label,
          weightLbs: c.weight,
          percentLabel: c.percentLabel,
          reps: c.reps,
          restSeconds: c.restSeconds,
          note: c.note,
        });
      }
    }

    if (rawSets.length === 0) {
      rawSets.push({
        setNumber: 1,
        label: 'Groove Set',
        weightLbs: Math.max(5, roundToNearest5(safeGoal * 0.6, 5)),
        percentLabel: '60%',
        reps: '6–8',
        restSeconds: 45,
        note: 'Light warm-up reps before working load.',
      });
    }
  }

  return { equipment, sets: rawSets };
}
