import { QuestionnaireAnswers, ProgramKey } from '../types';

export interface AbilityBenchmarkOption<T> {
  id: T;
  label: string;
  sublabel: string;
  score: number;
}

export const PAT_PREPARATION_OPTIONS = [
  {
    id: 'yes_upcoming_pat' as const,
    label: 'YES — Preparing for Academy / State POST Physical Agility Test (PAT)',
    badge: 'Triggers Universal PAT Protocol',
    description:
      'Directly targets academy and state POST standards: 1.5-mile run, 300m sprint, cadence push-ups, sit-ups, and dummy drag.',
  },
  {
    id: 'no_general_tactical' as const,
    label: 'NO — General Tactical Duty Fitness, Strength & PFT Optimization',
    badge: 'Weakness-Targeted Track',
    description:
      'Analyzes your PFT component scores, equipment access, and schedule to recommend the program that closes your biggest gap.',
  },
];

export const PUSH_UP_OPTIONS: AbilityBenchmarkOption<QuestionnaireAnswers['pushUpScore']>[] = [
  {
    id: 'under_15',
    label: 'Under 15 Reps',
    sublabel: 'Building foundational pushing mechanics and joint stability',
    score: 1,
  },
  {
    id: '15_to_30',
    label: '15 – 30 Reps',
    sublabel: 'Solid base; working toward patrol operational standards',
    score: 2,
  },
  {
    id: '30_to_50',
    label: '30 – 50 Reps',
    sublabel: 'Meets and exceeds most state POST physical agility benchmarks',
    score: 3,
  },
  {
    id: 'over_50',
    label: '50+ Reps Unbroken',
    sublabel: 'High-density tactical stamina and anaerobic chest endurance',
    score: 4,
  },
];

export const PULL_UP_OPTIONS: AbilityBenchmarkOption<QuestionnaireAnswers['pullUpScore']>[] = [
  {
    id: 'zero',
    label: '0 Strict Reps',
    sublabel: 'Requires eccentric hangs, lat pull-downs, and inverted rows',
    score: 1,
  },
  {
    id: '1_to_5',
    label: '1 – 5 Strict Reps',
    sublabel: 'Developing relative bodyweight strength and scapular retraction',
    score: 2,
  },
  {
    id: '6_to_12',
    label: '6 – 12 Strict Reps',
    sublabel: 'Strong tactical pulling strength for wall-clearing and grappling',
    score: 3,
  },
  {
    id: 'over_12',
    label: '12+ Strict Reps',
    sublabel: 'Elite combat chassis power; ready for weighted pull-up progressions',
    score: 4,
  },
];

export const AEROBIC_OPTIONS: AbilityBenchmarkOption<QuestionnaireAnswers['aerobicScore']>[] = [
  {
    id: 'under_1_mile',
    label: 'Cannot run 1 continuous mile',
    sublabel: 'Aerobic base building needed; walk/jog and Zone 2 heart rate protocols',
    score: 1,
  },
  {
    id: '13_to_16_min',
    label: '1.5 Miles in 13:00 – 16:00',
    sublabel: 'Entry academy passing range; needs threshold expansion',
    score: 2,
  },
  {
    id: '10_30_to_13_min',
    label: '1.5 Miles in 10:30 – 13:00',
    sublabel: 'Capable frontline pursuit pace and sustainable aerobic threshold',
    score: 3,
  },
  {
    id: 'sub_10_30',
    label: '1.5 Miles Sub-10:30 (Elite)',
    sublabel: 'Rapid pursuit stamina, superior VO2 max and rapid recovery between calls',
    score: 4,
  },
];

export const EQUIPMENT_OPTIONS = [
  {
    id: 'bodyweight_dumbbells' as const,
    label: 'Dumbbells & Calisthenics Only',
    sublabel: 'Home gym, substation floor, or minimal equipment (dumbbells, bench, pull-up bar)',
  },
  {
    id: 'full_tactical_gym' as const,
    label: 'Full Commercial / Tactical Gym',
    sublabel: 'Olympic barbells, squat racks, trap bars, dumbbells, turf, and cardio equipment',
  },
  {
    id: 'basic_station_gym' as const,
    label: 'Basic Station / Precinct Gym',
    sublabel: 'Moderate dumbbells, cable stack, pull-up bar, and standard treadmill',
  },
];

export const EXPERIENCE_OPTIONS = [
  {
    id: 'beginner' as const,
    label: 'Beginner (< 6 months)',
    sublabel: 'New to progressive overload and periodized structured lifting',
  },
  {
    id: 'intermediate' as const,
    label: 'Intermediate (6 mos – 2 yrs)',
    sublabel: 'Familiar with core compound lifts (squat, bench, deadlift, overhead press)',
  },
  {
    id: 'advanced_tactical' as const,
    label: 'Advanced / Tactical Veteran (2+ yrs)',
    sublabel: 'Consistent training history; seeking peak physical conditioning and load density',
  },
];

export const GOAL_OPTIONS = [
  {
    id: 'auto_fix_pft_weakness' as const,
    label: 'Fix My Biggest PFT Weakness (Recommended)',
    badge: 'PFT Diagnostic Auto-Match',
    description:
      'Automatically identifies your lowest-scoring PFT pillar (1.5-mile run, upper-body strength, 300m sprint/core, or foundational base) and prescribes the exact program built to fix it.',
    preferredProgram: 'hybrid_protocol' as ProgramKey,
  },
  {
    id: 'tactical_duty_readiness' as const,
    label: 'Frontline Duty Readiness & Agility',
    badge: 'LEO Agility & Sprint Pursuit',
    description:
      'Specialized for officers needing high-speed foot pursuit sprints, combat chassis armor, and fatigue resistance during heavy shift demands.',
    preferredProgram: 'apex_protocol' as ProgramKey,
  },
  {
    id: 'muscle_armor_hypertrophy' as const,
    label: '12-Week Tactical Bodybuilding Program',
    badge: '3-Phase Hypertrophy, Speed & Pursuit',
    description:
      '12-week Sunday–Saturday periodization (Armor & Base → Power-Building → Peak & Velocity) with daily DIME warm-ups and Deload Weeks 4/8/12.',
    preferredProgram: 'tactical_hypertrophy' as ProgramKey,
  },
  {
    id: 'complete_apex_peak' as const,
    label: 'The 52-Week Law Enforcement Fitness & Readiness Program',
    badge: 'Comprehensive 4-Quarter Annual Engine',
    description:
      'Year-round tactical periodization taking you from Aerobic Base & Core Stability through Grappling Strength, Limit Strength & Pursuit Speed, and Use-of-Force Readiness.',
    preferredProgram: 'apex_protocol' as ProgramKey,
  },
  {
    id: 'hybrid_strength_running' as const,
    label: 'Hybrid Barbell Strength & Running Engine',
    badge: 'Strength + 1.5-Mi / 5K Expansion',
    description:
      'Dual-engine athletic development: build barbell compound strength while progressing running mileage and VO2 max.',
    preferredProgram: 'hybrid_protocol' as ProgramKey,
  },
  {
    id: 'universal_pat_testing' as const,
    label: 'Academy & State POST Physical Agility Test (PAT)',
    badge: 'State POST & PAT Passing Standard',
    description:
      'Direct preparation for police recruit physical agility tests, 1.5-mile Cooper standard, unbroken push-ups, 300m sprint, and 165 lb dummy drag.',
    preferredProgram: 'universal_pat' as ProgramKey,
  },
  {
    id: 'station_db_minimal' as const,
    label: 'Dumbbell & Bodyweight Hybrid Adaptation',
    badge: 'Minimal Gear • AI Adapted Hybrid',
    description:
      'Uses the 12-Week Hybrid Protocol automatically adapted by the AI Adaptation Engine for dumbbells, bodyweight calisthenics, and running.',
    preferredProgram: 'hybrid_protocol' as ProgramKey,
  },
  {
    id: 'custom_ai_individualized' as const,
    label: 'Custom Individualized Protocol (AI Program Adapter)',
    badge: '100% Bespoke • AI Tailored',
    description:
      'Have our AI Adaptation Engine tailor any master training protocol to your exact shift hours, equipment access, and specific joint/injury constraints.',
    preferredProgram: 'custom_ai' as ProgramKey,
  },
];

export type PftWeaknessKey =
  | 'aerobic'
  | 'upper_strength'
  | 'anaerobic_core'
  | 'multi_pillar_base'
  | 'balanced_peak';

export interface PftPillarScore {
  key: 'aerobic' | 'upper_strength' | 'anaerobic_core';
  label: string;
  score: number; // 0 - 100
  detail: string;
  isWeakest: boolean;
}

export interface PftAnalysisSummary {
  overallScore: number; // 0 - 100
  pillars: PftPillarScore[];
  primaryWeaknessKey: PftWeaknessKey;
  primaryWeaknessLabel: string;
  weaknessDiagnosis: string;
  targetProgramReason: string;
}

export interface RecommendationResult {
  programKey: ProgramKey;
  programTitle: string;
  badge: string;
  durationText: string;
  weeklySplit: string;
  fitnessTier: 'Recruit Foundation' | 'Operational LEO' | 'Tactical Elite';
  startingWeek: number;
  startingPhaseTitle: string;
  primaryRationale: string;
  keyActionPoints: string[];
  equipmentNotice?: string;
  pftAnalysis: PftAnalysisSummary;
}

export function formatRunSeconds(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

export function parseRunTimeToSeconds(input: string): number | undefined {
  const cleaned = input.trim();
  if (!cleaned) return undefined;
  const colonMatch = cleaned.match(/^(\d{1,2}):(\d{1,2})$/);
  if (colonMatch) {
    const mins = parseInt(colonMatch[1], 10);
    const secs = parseInt(colonMatch[2], 10);
    if (mins >= 5 && mins <= 30 && secs >= 0 && secs < 60) {
      return mins * 60 + secs;
    }
  }
  const numeric = parseFloat(cleaned);
  if (Number.isFinite(numeric) && numeric >= 6 && numeric <= 25) {
    return Math.round(numeric * 60);
  }
  return undefined;
}

function clampScore(val: number): number {
  return Math.max(15, Math.min(100, Math.round(val)));
}

/**
 * Evaluates an officer's PFT scores (exact numeric inputs when provided, falling back to
 * selected benchmark tiers) across three core law-enforcement pillars and identifies
 * their primary performance limiter.
 */
export function analyzePftProfile(
  answers: Omit<
    QuestionnaireAnswers,
    | 'completedAt'
    | 'recommendedProgramKey'
    | 'recommendedProgramTitle'
    | 'recommendationReason'
    | 'recommendedStartingWeek'
    | 'fitnessTier'
  >
): PftAnalysisSummary {
  // 1. Push-Ups score (0-100)
  let pushScore100: number;
  if (typeof answers.pftPushUps === 'number' && Number.isFinite(answers.pftPushUps) && answers.pftPushUps >= 0) {
    // 10 -> 30, 25 -> 58, 35 -> 74, 45 -> 88, 55+ -> 100
    pushScore100 = clampScore(15 + (answers.pftPushUps / 55) * 85);
  } else {
    const map: Record<QuestionnaireAnswers['pushUpScore'], number> = {
      under_15: 32,
      '15_to_30': 60,
      '30_to_50': 82,
      over_50: 96,
    };
    pushScore100 = map[answers.pushUpScore] ?? 60;
  }

  // 2. Pull-Ups score (0-100)
  let pullScore100: number;
  if (typeof answers.pftPullUps === 'number' && Number.isFinite(answers.pftPullUps) && answers.pftPullUps >= 0) {
    // 0 -> 20, 4 -> 54, 8 -> 78, 12+ -> 98
    pullScore100 = clampScore(20 + (Math.min(answers.pftPullUps, 14) / 14) * 80);
  } else {
    const map: Record<QuestionnaireAnswers['pullUpScore'], number> = {
      zero: 24,
      '1_to_5': 55,
      '6_to_12': 80,
      over_12: 96,
    };
    pullScore100 = map[answers.pullUpScore] ?? 55;
  }

  const upperStrengthScore = clampScore(pushScore100 * 0.55 + pullScore100 * 0.45);
  const upperDetail = [
    answers.pftPushUps !== undefined ? `${answers.pftPushUps} push-ups` : PUSH_UP_OPTIONS.find((o) => o.id === answers.pushUpScore)?.label,
    answers.pftPullUps !== undefined ? `${answers.pftPullUps} pull-ups` : PULL_UP_OPTIONS.find((o) => o.id === answers.pullUpScore)?.label,
  ]
    .filter(Boolean)
    .join(' · ');

  // 3. Aerobic 1.5-Mile Run score (0-100)
  let aerobicScore100: number;
  if (
    typeof answers.pftRunTimeSeconds === 'number' &&
    Number.isFinite(answers.pftRunTimeSeconds) &&
    answers.pftRunTimeSeconds > 300
  ) {
    // 9:45 (585s) -> 100; 12:00 (720s) -> 78; 13:30 (810s) -> 62; 15:00 (900s) -> 45; 17:00+ (1020s) -> 22
    const secs = answers.pftRunTimeSeconds;
    aerobicScore100 = clampScore(100 - ((secs - 585) / 435) * 78);
  } else {
    const map: Record<QuestionnaireAnswers['aerobicScore'], number> = {
      under_1_mile: 28,
      '13_to_16_min': 54,
      '10_30_to_13_min': 78,
      sub_10_30: 96,
    };
    aerobicScore100 = map[answers.aerobicScore] ?? 65;
  }
  const aerobicDetail =
    answers.pftRunTimeSeconds !== undefined
      ? `1.5-mi in ${formatRunSeconds(answers.pftRunTimeSeconds)}`
      : AEROBIC_OPTIONS.find((o) => o.id === answers.aerobicScore)?.label || '1.5-mile benchmark';

  // 4. Core & Anaerobic 300m Sprint score (0-100)
  let sitUpScore100: number | null = null;
  if (typeof answers.pftSitUps === 'number' && Number.isFinite(answers.pftSitUps) && answers.pftSitUps >= 0) {
    // 20 -> 40, 35 -> 70, 48+ -> 96
    sitUpScore100 = clampScore(18 + (Math.min(answers.pftSitUps, 52) / 52) * 82);
  }
  let sprintScore100: number | null = null;
  if (
    typeof answers.pftSprint300mSeconds === 'number' &&
    Number.isFinite(answers.pftSprint300mSeconds) &&
    answers.pftSprint300mSeconds > 30
  ) {
    // 48s -> 100, 56s -> 80, 64s -> 58, 72s+ -> 32
    sprintScore100 = clampScore(100 - ((answers.pftSprint300mSeconds - 48) / 26) * 68);
  }

  let anaerobicCoreScore: number;
  if (sitUpScore100 !== null && sprintScore100 !== null) {
    anaerobicCoreScore = clampScore(sprintScore100 * 0.6 + sitUpScore100 * 0.4);
  } else if (sprintScore100 !== null) {
    anaerobicCoreScore = sprintScore100;
  } else if (sitUpScore100 !== null) {
    anaerobicCoreScore = sitUpScore100;
  } else {
    // Infer baseline core/sprint parity from upper + aerobic so it doesn't falsely trigger when unentered
    anaerobicCoreScore = clampScore((upperStrengthScore + aerobicScore100) / 2 + 4);
  }

  const anaerobicParts = [
    answers.pftSitUps !== undefined ? `${answers.pftSitUps} sit-ups (1m)` : null,
    answers.pftSprint300mSeconds !== undefined ? `300m in ${answers.pftSprint300mSeconds}s` : null,
  ].filter(Boolean);
  const anaerobicDetail =
    anaerobicParts.length > 0 ? anaerobicParts.join(' · ') : 'Estimated from baseline (enter sit-ups / 300m for exact score)';

  const rawPillars: PftPillarScore[] = [
    {
      key: 'aerobic',
      label: '1.5-Mile Aerobic Endurance',
      score: aerobicScore100,
      detail: aerobicDetail,
      isWeakest: false,
    },
    {
      key: 'upper_strength',
      label: 'Upper-Body Strength & Armor',
      score: upperStrengthScore,
      detail: upperDetail,
      isWeakest: false,
    },
    {
      key: 'anaerobic_core',
      label: '300m Sprint & Core Stamina',
      score: anaerobicCoreScore,
      detail: anaerobicDetail,
      isWeakest: false,
    },
  ];

  // Overall weighted PFT readiness score
  const overallScore = clampScore(
    aerobicScore100 * 0.4 + upperStrengthScore * 0.35 + anaerobicCoreScore * 0.25
  );

  // Identify lowest pillar
  const sorted = [...rawPillars].sort((a, b) => a.score - b.score);
  const lowest = sorted[0];
  const secondLowest = sorted[1];

  const hasExplicitAnaerobicInput = sitUpScore100 !== null || sprintScore100 !== null;

  let primaryWeaknessKey: PftWeaknessKey;
  let primaryWeaknessLabel: string;
  let weaknessDiagnosis: string;
  let targetProgramReason: string;

  if (aerobicScore100 < 55 && upperStrengthScore < 55) {
    primaryWeaknessKey = 'multi_pillar_base';
    primaryWeaknessLabel = 'Foundational Strength & Aerobic Base';
    weaknessDiagnosis = `Both your 1.5-mile endurance (${aerobicScore100}/100) and upper-body strength (${upperStrengthScore}/100) are below the frontline operational baseline.`;
    targetProgramReason =
      'The 52-Week Law Enforcement Program starts with Quarter 1 Aerobic Base, Posture & Core Stability to safely raise every PFT pillar together without overuse injury.';
    rawPillars.forEach((p) => {
      if (p.score < 55) p.isWeakest = true;
    });
  } else if (lowest.score >= 80 && overallScore >= 82) {
    primaryWeaknessKey = 'balanced_peak';
    primaryWeaknessLabel = 'Balanced Tactical Readiness (No Major Limiter)';
    weaknessDiagnosis = `All PFT pillars are performing at or above operational standards (Overall ${overallScore}/100). Slightest opportunity: ${lowest.label} (${lowest.score}/100).`;
    targetProgramReason =
      'You have the conditioning base for high-level periodized strength, pursuit speed, and load durability across the full annual cycle.';
    lowest.isWeakest = true;
  } else if (
    lowest.key === 'anaerobic_core' &&
    hasExplicitAnaerobicInput &&
    lowest.score <= secondLowest.score
  ) {
    primaryWeaknessKey = 'anaerobic_core';
    primaryWeaknessLabel = '300m Sprint Speed & Core Stamina';
    weaknessDiagnosis = `Your biggest PFT limiter is anaerobic speed & core output (${anaerobicCoreScore}/100) compared to your other events.`;
    targetProgramReason =
      'The Universal Law Enforcement PAT Protocol directly attacks 300m sprint intervals, timed sit-ups/core endurance, and explosive agility drills.';
    lowest.isWeakest = true;
  } else if (aerobicScore100 <= upperStrengthScore - 4 || lowest.key === 'aerobic') {
    primaryWeaknessKey = 'aerobic';
    primaryWeaknessLabel = '1.5-Mile Run & Aerobic Engine';
    weaknessDiagnosis = `Your 1.5-mile aerobic endurance (${aerobicScore100}/100) lags behind your strength base (${upperStrengthScore}/100) and is the fastest way to jump your PFT score.`;
    targetProgramReason =
      'The Patrol Ready 12-Week Hybrid Protocol pairs structured Zone 2 base work and threshold intervals to cut minutes off your 1.5-mile run while maintaining barbell strength.';
    rawPillars.find((p) => p.key === 'aerobic')!.isWeakest = true;
  } else {
    primaryWeaknessKey = 'upper_strength';
    primaryWeaknessLabel = 'Upper-Body Pressing & Pulling Strength';
    weaknessDiagnosis = `Your upper-body strength & calisthenics (${upperStrengthScore}/100) lag behind your aerobic engine (${aerobicScore100}/100).`;
    targetProgramReason =
      'The 12-Week Tactical Bodybuilding Program builds dense upper-body muscle armor, strict pulling power, and pressing volume to drive push-up and pull-up scores up fast.';
    rawPillars.find((p) => p.key === 'upper_strength')!.isWeakest = true;
  }

  return {
    overallScore,
    pillars: rawPillars,
    primaryWeaknessKey,
    primaryWeaknessLabel,
    weaknessDiagnosis,
    targetProgramReason,
  };
}

/**
 * Calculates athlete fitness tier, PFT weakness profile, and determines the exact recommended
 * program built around fixing their weakness (or respecting explicit goal/PAT selections).
 */
export function calculateProgramRecommendation(
  answers: Omit<
    QuestionnaireAnswers,
    | 'completedAt'
    | 'recommendedProgramKey'
    | 'recommendedProgramTitle'
    | 'recommendationReason'
    | 'recommendedStartingWeek'
    | 'fitnessTier'
  >
): RecommendationResult {
  const pftAnalysis = analyzePftProfile(answers);

  // 1. Fitness tier derived from PFT overall score + experience
  let fitnessTier: 'Recruit Foundation' | 'Operational LEO' | 'Tactical Elite';
  if (pftAnalysis.overallScore < 55 || answers.liftingExperience === 'beginner') {
    fitnessTier = 'Recruit Foundation';
  } else if (pftAnalysis.overallScore < 80) {
    fitnessTier = 'Operational LEO';
  } else {
    fitnessTier = 'Tactical Elite';
  }

  // 2. Individualized AI Programming Option takes top precedence if explicitly requested
  if (answers.primaryGoalCategory === 'custom_ai_individualized') {
    return {
      programKey: 'custom_ai',
      programTitle: 'Individualized AI Tactical Protocol',
      badge: 'AI Architect Bespoke System',
      durationText: 'Bespoke Custom AI Schedule',
      weeklySplit: `${answers.weeklyDays} Days Custom Tailored Split`,
      fitnessTier,
      startingWeek: 1,
      startingPhaseTitle: 'Bespoke Phase: Personalized Progression',
      primaryRationale: `Built around your custom request while targeting your #1 PFT limiter (${pftAnalysis.primaryWeaknessLabel}). Our AI Workout Architect will generate a tailored schedule around your shift rotation and equipment.`,
      keyActionPoints: [
        `Prioritizes fixing ${pftAnalysis.primaryWeaknessLabel} first.`,
        'Custom exercise selections built around your joint limitations.',
        'Linear progression pacing calibrated to your weekly shift hours.',
      ],
      equipmentNotice:
        answers.equipmentAccess === 'bodyweight_dumbbells'
          ? 'Engineered exclusively for dumbbells and bodyweight calisthenics.'
          : 'Engineered for your full tactical gym access.',
      pftAnalysis,
    };
  }

  // 3. Direct PAT Question Trigger takes priority if actively testing soon
  if (answers.preparingForPat === 'yes_upcoming_pat' || answers.primaryGoalCategory === 'universal_pat_testing') {
    return {
      programKey: 'universal_pat',
      programTitle: 'Universal Law Enforcement Physical Agility Test (PAT) Protocol',
      badge: 'State POST & PAT Passing Standard',
      durationText: '8-Week High-Stakes Agility & Speed Prep',
      weeklySplit: '5 Days Lift & Obstacle Agility + 1-2 Days 1.5-Mi & 300m Sprint',
      fitnessTier,
      startingWeek: 1,
      startingPhaseTitle: 'Weeks 1–8: Foundational Agility & Benchmark Capacity',
      primaryRationale: `Matched for your upcoming PAT/PFT test while attacking your primary weakness (${pftAnalysis.primaryWeaknessLabel}). Directly prepares you for the 1.5-mile run, 300m sprint, cadence push-ups, timed sit-ups, and 165 lb dummy drag.`,
      keyActionPoints: [
        `Priority focus: ${pftAnalysis.primaryWeaknessLabel} (${pftAnalysis.weaknessDiagnosis})`,
        'Cadence push-ups & core blocks build repeatable output under test fatigue.',
        'Weekly 300m anaerobic sprints & 1.5-mile pacing lock in passing margins.',
      ],
      equipmentNotice: 'Barbell, trap bar, pull-up bar, and running track recommended.',
      pftAnalysis,
    };
  }

  // 4. Equipment constraint override -> 12-Week Hybrid Protocol (AI DB & Bodyweight Ready)
  if (answers.equipmentAccess === 'bodyweight_dumbbells' || answers.primaryGoalCategory === 'station_db_minimal') {
    return {
      programKey: 'hybrid_protocol',
      programTitle: 'Patrol Ready 12-Week Hybrid Protocol (AI DB & Bodyweight Ready)',
      badge: '12-Week Hybrid • AI DB/BW Adapted',
      durationText: '12-Week Master Protocol (3 Phases)',
      weeklySplit: '3-4 Days Resistance + 2 Days Conditioning',
      fitnessTier,
      startingWeek: 1,
      startingPhaseTitle: 'Phase 1: Foundation (Use AI Adapter for DB & Bodyweight Gear)',
      primaryRationale: `Matched to your dumbbell/bodyweight setup while targeting your primary PFT weakness (${pftAnalysis.primaryWeaknessLabel}). Tap "Adapt Program" to swap all barbell lifts for dumbbell and calisthenics equivalents.`,
      keyActionPoints: [
        `Targets ${pftAnalysis.primaryWeaknessLabel} using minimal-gear progressions.`,
        'Tap "Adapt Program" to convert barbell lifts to goblet squats, DB presses, and rows.',
        'Includes the Pre-Workout DIME Warm-Up before every session.',
      ],
      equipmentNotice:
        'Click "Adapt Program" with Dumbbells & Bodyweight selected for instant 1-for-1 equipment conversion.',
      pftAnalysis,
    };
  }

  // 5. PFT Weakness-Driven Automatic Program Recommendation (Default Mode)
  if (answers.primaryGoalCategory === 'auto_fix_pft_weakness') {
    if (pftAnalysis.primaryWeaknessKey === 'anaerobic_core') {
      return {
        programKey: 'universal_pat',
        programTitle: 'Universal Law Enforcement Physical Agility Test (PAT) Protocol',
        badge: 'PFT Weakness Match: Sprint & Core',
        durationText: '8-Week Speed, Core & Agility Engine',
        weeklySplit: '5 Days Strength & Agility + 300m Sprint / 1.5-Mi Pacing',
        fitnessTier,
        startingWeek: 1,
        startingPhaseTitle: 'Weeks 1–8: Anaerobic Speed & Core Stamina',
        primaryRationale: `${pftAnalysis.weaknessDiagnosis} ${pftAnalysis.targetProgramReason}`,
        keyActionPoints: [
          'Dedicated 300m sprint intervals and lactate tolerance blocks drop sprint times rapidly.',
          'Timed core endurance and cadence calisthenics raise sit-up and push-up capacity.',
          'Full-body sled/dummy drags build explosive pursuit drive without losing aerobic base.',
        ],
        pftAnalysis,
      };
    }

    if (pftAnalysis.primaryWeaknessKey === 'aerobic') {
      return {
        programKey: 'hybrid_protocol',
        programTitle: 'Patrol Ready 12-Week Hybrid Protocol',
        badge: 'PFT Weakness Match: 1.5-Mile Engine',
        durationText: '12-Week Master Protocol (3 Phases)',
        weeklySplit: '4 Days Barbell Strength + 2–3 Days Structured Running',
        fitnessTier,
        startingWeek: 1,
        startingPhaseTitle: 'Phase 1: Aerobic Base & Threshold Foundation',
        primaryRationale: `${pftAnalysis.weaknessDiagnosis} ${pftAnalysis.targetProgramReason}`,
        keyActionPoints: [
          'Structured Zone 2 aerobic volume expands cardiac output so 1.5-mile pace feels sustainable.',
          'Threshold and interval sessions systematically shave time off your PFT run.',
          'Heavy compound lifting preserves and builds strength while your engine catches up.',
        ],
        pftAnalysis,
      };
    }

    if (pftAnalysis.primaryWeaknessKey === 'upper_strength') {
      return {
        programKey: 'tactical_hypertrophy',
        programTitle: '12-Week Tactical Bodybuilding Program',
        badge: 'PFT Weakness Match: Upper Strength & Armor',
        durationText: '12-Week 3-Phase Tactical Mesocycle',
        weeklySplit: '4 Resistance Days + Tuesday Pursuit Speed + Friday Pump & Zone 2',
        fitnessTier,
        startingWeek: 1,
        startingPhaseTitle: 'Phase 1 (Weeks 1–4): Armor & Base Hypertrophy',
        primaryRationale: `${pftAnalysis.weaknessDiagnosis} ${pftAnalysis.targetProgramReason}`,
        keyActionPoints: [
          'High-yield pressing and pulling volume builds the upper-body strength behind push-ups and pull-ups.',
          'Double progression (+5 lbs upper / +10 lbs lower) with scheduled Weeks 4, 8, and 12 deloads.',
          'Includes Tuesday speed & Friday Zone 2 work so your running fitness stays sharp.',
        ],
        pftAnalysis,
      };
    }

    // multi_pillar_base or balanced_peak -> 52-Week Law Enforcement Program
    return {
      programKey: 'apex_protocol',
      programTitle: 'Law Enforcement 52-Week Fitness & Readiness Program',
      badge:
        pftAnalysis.primaryWeaknessKey === 'multi_pillar_base'
          ? 'PFT Weakness Match: Total Base Builder'
          : 'PFT Peak Readiness Blueprint',
      durationText: '52-Week 4-Quarter Periodized Protocol',
      weeklySplit: '5–6 Days Tactical Strength, Running Stamina & Duty Readiness',
      fitnessTier,
      startingWeek: 1,
      startingPhaseTitle: 'Quarter 1: Aerobic Base, Posture & Core Stability (Weeks 1–13)',
      primaryRationale: `${pftAnalysis.weaknessDiagnosis} ${pftAnalysis.targetProgramReason}`,
      keyActionPoints: [
        'Builds aerobic mileage, core bracing, and foundational strength simultaneously in Quarter 1.',
        'Built-in 4-quarter progression with every-4th-week 40% volume deloads prevents burnout.',
        'Mandatory Pre-Workout DIME Warm-Up protects knees, hips, shoulders, and lower back.',
      ],
      pftAnalysis,
    };
  }

  // 6. Explicit Manual Goal Overrides
  if (answers.primaryGoalCategory === 'muscle_armor_hypertrophy') {
    return {
      programKey: 'tactical_hypertrophy',
      programTitle: '12-Week Tactical Bodybuilding Program',
      badge: '3-Phase Armor, Power & Pursuit System',
      durationText: '12-Week 3-Phase Tactical Mesocycle',
      weeklySplit: 'Starts Sunday: 4 Lift + Tuesday Speed/Pursuit + Friday Pump & Zone 2 + Sat Rest',
      fitnessTier,
      startingWeek: 1,
      startingPhaseTitle: 'Phase 1 (Weeks 1–4): Armor & Base (8–10 Main • 10–12 Acc)',
      primaryRationale: `Selected for building dense tactical muscle armor alongside foot-pursuit speed. Note from your PFT profile: keep an eye on ${pftAnalysis.primaryWeaknessLabel}.`,
      keyActionPoints: [
        'Pre-Workout DIME Warm-Up before every single session.',
        'Double Progression: +5 lbs upper / +10 lbs lower once hitting top reps with 1–2 RIR; Deloads at Weeks 4, 8, and 12.',
        'Bad Shift Protocol: After rough shifts or 4-hr sleep, halve accessories and swap sprints for 20-min Zone 2 flush.',
      ],
      pftAnalysis,
    };
  }

  if (answers.primaryGoalCategory === 'hybrid_strength_running') {
    return {
      programKey: 'hybrid_protocol',
      programTitle: 'Patrol Ready 12-Week Hybrid Protocol',
      badge: 'Barbell Strength & Running Engine',
      durationText: '12-Week Master (3 Progressive Phases)',
      weeklySplit: '4 Days Barbell Strength + 2–3 Days Aerobic Run',
      fitnessTier,
      startingWeek: 1,
      startingPhaseTitle: 'Phase 1: Foundation (Aerobic Base & Volume)',
      primaryRationale: `Ideal for equal mastery of barbell strength and running endurance while addressing your PFT profile (${pftAnalysis.primaryWeaknessLabel}).`,
      keyActionPoints: [
        'Build raw barbell power with heavy compound sets and optional warm-up ramps.',
        'Zone 2 conversational base running develops high cardiac stroke volume.',
        'Threshold runs expand sustained top speed and stamina under fatigue.',
      ],
      pftAnalysis,
    };
  }

  // Default to Law Enforcement 52-Week Fitness & Readiness Program
  return {
    programKey: 'apex_protocol',
    programTitle: 'Law Enforcement 52-Week Fitness & Readiness Program',
    badge: '52-Week Frontline Law Enforcement System',
    durationText: '52-Week 4-Quarter Periodized Protocol',
    weeklySplit: '5–6 Days Tactical Strength, Running Stamina & Duty Readiness',
    fitnessTier,
    startingWeek: 1,
    startingPhaseTitle: 'Quarter 1: Aerobic Base, Posture & Core Stability (Weeks 1–13)',
    primaryRationale: `The complete 52-week law enforcement fitness and readiness blueprint. Your PFT diagnostic highlights ${pftAnalysis.primaryWeaknessLabel}—Quarter 1 lays the aerobic and structural base to elevate every test event.`,
    keyActionPoints: [
      'Pre-Workout DIME Warm-Up before every session to protect hips, knees, shoulders, and lower back.',
      'Structured 4-quarter periodization with built-in progressive sets, reps, and every-4th-week deloads.',
      'Intra-session Set 1 auto-pacing recommends weights for subsequent sets to hold target effort.',
    ],
    pftAnalysis,
  };
}

/**
 * Returns user-friendly summary of the questionnaire results
 */
export function formatQuestionnaireSummary(answers: QuestionnaireAnswers): string {
  const pushLabel =
    answers.pftPushUps !== undefined
      ? `${answers.pftPushUps} reps`
      : PUSH_UP_OPTIONS.find((o) => o.id === answers.pushUpScore)?.label || answers.pushUpScore;
  const pullLabel =
    answers.pftPullUps !== undefined
      ? `${answers.pftPullUps} reps`
      : PULL_UP_OPTIONS.find((o) => o.id === answers.pullUpScore)?.label || answers.pullUpScore;
  const runLabel =
    answers.pftRunTimeSeconds !== undefined
      ? formatRunSeconds(answers.pftRunTimeSeconds)
      : AEROBIC_OPTIONS.find((o) => o.id === answers.aerobicScore)?.label || answers.aerobicScore;

  const weaknessSuffix = answers.pftPrimaryWeakness ? ` · Focus: ${answers.pftPrimaryWeakness}` : '';
  return `Push-ups: ${pushLabel} · Pull-ups: ${pullLabel} · 1.5-Mi: ${runLabel} · ${answers.fitnessTier}${weaknessSuffix}`;
}
