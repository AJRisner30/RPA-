import { AthleteProfile, TrialActivationRecord, TrialCodeRecord } from '../types';
import { getCurrentAthlete, updateAthleteProfile } from './athleteAuth';

// Local storage keys
const STORAGE_TIER_OVERRIDE_KEY = 'rpa_tier_simulation_override_v1';
const STORAGE_ACTIVE_TRIAL_CODE_KEY = 'prp_active_trial_code_v1';
const STORAGE_CUSTOM_TRIAL_CODES_KEY = 'prp_custom_trial_codes_v1';
const EVENT_TRIAL_CODES_UPDATED = 'prp_trial_codes_updated';

/**
 * Predefined Tactical Free Trial Activation Codes
 */
export const DEFAULT_TRIAL_CODES: TrialCodeRecord[] = [
  {
    code: 'PATROLREADY',
    days: 14,
    tier: 'pro',
    description: 'Standard 14-Day Pro Frontline Access (Auto-Overload & Timers)',
  },
  {
    code: 'FRONTLINE14',
    days: 14,
    tier: 'pro',
    description: '14-Day Frontline Operational Duty Pass',
  },
  {
    code: 'DUTY30',
    days: 30,
    tier: 'pro',
    description: '30-Day Extended Duty & Pursuit Conditioning Pass',
  },
  {
    code: 'ACADEMY2026',
    days: 30,
    tier: 'pro',
    description: '30-Day Recruit & Academy Preparation Pass',
  },
  {
    code: 'SHERIFF',
    days: 30,
    tier: 'pro',
    description: '30-Day Sheriff Department Tactical Fitness Pass',
  },
  {
    code: 'SWATPRO',
    days: 60,
    tier: 'pro',
    description: '60-Day Tactical Operator & High-Stress Conditioning Pass',
  },
  {
    code: 'CHASSIS14',
    days: 14,
    tier: 'pro',
    description: '14-Day Combat Chassis Injury Prevention & Armor Pass',
  },
  {
    code: 'COACHAJ',
    days: 90,
    tier: 'pro',
    description: '90-Day VIP Head Coach All-Access Tactical Pass',
  },
];

function getStoredCustomTrialCodes(): TrialCodeRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_CUSTOM_TRIAL_CODES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveStoredCustomTrialCodes(codes: TrialCodeRecord[]): void {
  try {
    localStorage.setItem(STORAGE_CUSTOM_TRIAL_CODES_KEY, JSON.stringify(codes));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(EVENT_TRIAL_CODES_UPDATED));
    }
  } catch {}
}

/**
 * Normalizes code string for comparison
 */
export function normalizeTrialCode(rawCode: string): string {
  return rawCode.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
}

/**
 * Validates a trial code against default static codes and saved agency codes
 */
export async function validateTrialCode(rawCode: string): Promise<{
  valid: boolean;
  codeRecord?: TrialCodeRecord;
  message: string;
}> {
  const code = normalizeTrialCode(rawCode);
  if (!code) {
    return { valid: false, message: 'Please enter a valid activation code.' };
  }

  // 1. Check predefined list
  const defaultFound = DEFAULT_TRIAL_CODES.find((c) => c.code === code);
  if (defaultFound) {
    return {
      valid: true,
      codeRecord: defaultFound,
      message: `Valid code! Grants ${defaultFound.days} days of ${defaultFound.tier.toUpperCase()} Frontline access.`,
    };
  }

  // 2. Check locally stored custom agency codes
  const customCodes = getStoredCustomTrialCodes();
  const customFound = customCodes.find((c) => c.code === code);
  if (customFound) {
    if (typeof customFound.maxUses === 'number' && typeof customFound.currentUses === 'number') {
      if (customFound.currentUses >= customFound.maxUses) {
        return { valid: false, message: 'This code has reached its maximum redemptions.' };
      }
    }
    return {
      valid: true,
      codeRecord: {
        code,
        days: customFound.days || 14,
        tier: customFound.tier || 'pro',
        description: customFound.description || `${customFound.days || 14}-Day Agency Trial`,
      },
      message: `Valid agency code! Grants ${customFound.days || 14} days of ${customFound.tier || 'pro'} access.`,
    };
  }

  return {
    valid: false,
    message: `Code "${code}" was not recognized. Try "PATROLREADY" or "DUTY30" for instant access.`,
  };
}

/**
 * Activates a trial code for the user, updating local override and athlete profile
 */
export async function activateTrialCode(
  rawCode: string,
  _userId: string
): Promise<{
  success: boolean;
  message: string;
  activationRecord?: TrialActivationRecord;
  daysGranted?: number;
}> {
  const validation = await validateTrialCode(rawCode);
  if (!validation.valid || !validation.codeRecord) {
    return {
      success: false,
      message: validation.message,
    };
  }

  const codeRec = validation.codeRecord;
  const days = codeRec.days;
  const trialEndMs = Date.now() + days * 24 * 60 * 60 * 1000;

  const activationRecord: TrialActivationRecord = {
    code: codeRec.code,
    activatedAt: new Date().toISOString(),
    trialEndMs,
    daysGranted: days,
    tier: codeRec.tier,
  };

  // 1. Immediately store in localStorage override so useUserTier unlocks with 0 delay
  try {
    const overridePayload = {
      tier: codeRec.tier,
      status: 'trialing',
      trialEndMs,
      trialEndOffsetDays: days,
      activatedCode: codeRec.code,
    };
    localStorage.setItem(STORAGE_TIER_OVERRIDE_KEY, JSON.stringify(overridePayload));
    localStorage.setItem(STORAGE_ACTIVE_TRIAL_CODE_KEY, JSON.stringify(activationRecord));
  } catch (err) {
    console.warn('[TrialCodes] Local storage write error:', err);
  }

  // 2. Update athlete in memory and localStorage
  try {
    const current = getCurrentAthlete();
    if (current) {
      const updatedAthlete: AthleteProfile = {
        ...current,
        trialActivation: activationRecord,
      };
      updateAthleteProfile(current.id, updatedAthlete);
    }
  } catch (err) {
    console.warn('[TrialCodes] Local athlete update note:', err);
  }

  // 3. Increment local redemption counter if custom code
  const customCodes = getStoredCustomTrialCodes();
  const idx = customCodes.findIndex((c) => c.code === codeRec.code);
  if (idx >= 0) {
    customCodes[idx] = {
      ...customCodes[idx],
      currentUses: (customCodes[idx].currentUses || 0) + 1,
    };
    saveStoredCustomTrialCodes(customCodes);
  }

  return {
    success: true,
    message: `Free Trial Activated! Code "${codeRec.code}" unlocked ${days} days of Pro Frontline features.`,
    activationRecord,
    daysGranted: days,
  };
}

/**
 * Subscribes to custom agency trial codes stored locally (for Coach AJ)
 */
export function subscribeToCustomTrialCodes(
  onCodes: (codes: TrialCodeRecord[]) => void
): () => void {
  const emit = () => {
    const combinedMap = new Map<string, TrialCodeRecord>();
    DEFAULT_TRIAL_CODES.forEach((c) => combinedMap.set(c.code, c));
    getStoredCustomTrialCodes().forEach((c) => combinedMap.set(c.code, c));
    onCodes(Array.from(combinedMap.values()));
  };

  emit();
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(EVENT_TRIAL_CODES_UPDATED, emit);
  return () => window.removeEventListener(EVENT_TRIAL_CODES_UPDATED, emit);
}

/**
 * Allows Coach AJ to create or update an agency trial code locally
 */
export async function createAgencyTrialCode(
  codeRecord: TrialCodeRecord,
  adminEmail?: string
): Promise<void> {
  const code = normalizeTrialCode(codeRecord.code);
  const cleanDoc: TrialCodeRecord = {
    code,
    days: Math.max(1, Math.min(365, codeRecord.days || 14)),
    tier: codeRecord.tier || 'pro',
    description: (codeRecord.description || `${codeRecord.days} Days Access`).slice(0, 150),
    createdAt: new Date().toISOString(),
    createdBy: adminEmail || 'risnerathletics@gmail.com',
    maxUses: codeRecord.maxUses || 500,
    currentUses: 0,
  };
  const existing = getStoredCustomTrialCodes();
  const next = [cleanDoc, ...existing.filter((c) => c.code !== code)];
  saveStoredCustomTrialCodes(next);
}
