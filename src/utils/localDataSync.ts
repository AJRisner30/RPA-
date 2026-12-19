import { AthleteProfile, WorkoutSessionLog, OfficerAssignedProgram, WorkoutProgram } from '../types';
import { auth } from '../firebase';
import { getAthletes, getCurrentAthlete, updateAthleteProfile } from './athleteAuth';
import { getStoredWorkoutLogs, saveWorkoutLog, deleteWorkoutLog } from './storage';

const STORAGE_OFFICER_PROGRAMS_KEY = 'prp_officer_programs_v1';
const STORAGE_CUSTOM_PROGRAMS_KEY = 'prp_custom_programs_v1';
const STORAGE_COACH_PROGRAMS_KEY = 'prp_coach_published_programs_v1';

const EVENT_OFFICER_PROGRAMS = 'prp_officer_programs_updated';
const EVENT_CUSTOM_PROGRAMS = 'prp_custom_programs_updated';
const EVENT_COACH_PROGRAMS = 'prp_coach_programs_updated';
const EVENT_WORKOUT_LOGS = 'prp_workout_logs_updated';
const EVENT_ATHLETES = 'prp_athletes_updated';

type UnsubscribeFn = () => void;

function readJsonArray<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeJsonArray<T>(key: string, data: T[], eventName?: string): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    if (eventName && typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(eventName));
    }
  } catch (err) {
    console.warn(`[LocalDataSync] Failed writing ${key}:`, err);
  }
}

export function subscribeToUserWorkoutLogs(
  userId: string,
  onLogs: (logs: WorkoutSessionLog[]) => void
): UnsubscribeFn {
  const emit = () => {
    const logs = getStoredWorkoutLogs().filter(
      (l) => !l.userId || l.userId === userId || l.athleteId === userId
    );
    logs.sort((a, b) => (b.date + (b.startTime || '')).localeCompare(a.date + (a.startTime || '')));
    onLogs(logs);
  };

  emit();
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(EVENT_WORKOUT_LOGS, emit);
  return () => window.removeEventListener(EVENT_WORKOUT_LOGS, emit);
}

export async function saveUserWorkoutLog(
  log: WorkoutSessionLog,
  userId: string,
  userEmail?: string
): Promise<void> {
  const currentAuthEmail = (auth.currentUser?.email || userEmail || '').trim().toLowerCase();
  const isCoachUser = Boolean(currentAuthEmail === 'risneraryan@gmail.com');

  const stamped: WorkoutSessionLog = {
    ...log,
    userId,
    isCoachLog: isCoachUser,
    userEmail: isCoachUser ? 'risneraryan@gmail.com' : (currentAuthEmail || log.userEmail),
    athleteName: isCoachUser ? 'Aryan "AJ" Risner' : (log.athleteName || 'Tactical Athlete'),
  };

  saveWorkoutLog(stamped);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(EVENT_WORKOUT_LOGS));
  }
}

export async function deleteUserWorkoutLog(logId: string): Promise<void> {
  deleteWorkoutLog(logId);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(EVENT_WORKOUT_LOGS));
  }
}

export function subscribeToCoachWorkoutLogs(
  onLogs: (logs: WorkoutSessionLog[]) => void
): UnsubscribeFn {
  const emit = () => {
    const logs = getStoredWorkoutLogs().filter((l) => {
      if (l.id.startsWith('coach-log-') || l.workoutTitle === 'Coach AJ Duty Workout') {
        return false;
      }
      const logEmail = (l.userEmail || '').trim().toLowerCase();
      return Boolean(l.isCoachLog && logEmail === 'risneraryan@gmail.com');
    });
    logs.sort((a, b) => (b.date + (b.startTime || '')).localeCompare(a.date + (a.startTime || '')));
    onLogs(logs);
  };

  emit();
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(EVENT_WORKOUT_LOGS, emit);
  return () => window.removeEventListener(EVENT_WORKOUT_LOGS, emit);
}

export function subscribeToUserAthlete(
  _userId: string,
  onAthlete: (athlete: AthleteProfile | null) => void
): UnsubscribeFn {
  const emit = () => {
    onAthlete(getCurrentAthlete());
  };

  emit();
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(EVENT_ATHLETES, emit);
  return () => window.removeEventListener(EVENT_ATHLETES, emit);
}

export async function saveUserAthlete(
  athlete: AthleteProfile,
  _userId?: string
): Promise<void> {
  updateAthleteProfile(athlete.id, athlete);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(EVENT_ATHLETES));
  }
}

export function subscribeToOfficerProgram(
  officerUserId: string,
  onProgram: (program: OfficerAssignedProgram | null) => void
): UnsubscribeFn {
  const emit = () => {
    const all = readJsonArray<OfficerAssignedProgram>(STORAGE_OFFICER_PROGRAMS_KEY);
    const matching = all
      .filter((p) => p.officerUserId === officerUserId)
      .sort((a, b) => (b.assignedAt || b.createdAt || '').localeCompare(a.assignedAt || a.createdAt || ''));
    onProgram(matching[0] || null);
  };

  emit();
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(EVENT_OFFICER_PROGRAMS, emit);
  return () => window.removeEventListener(EVENT_OFFICER_PROGRAMS, emit);
}

export function subscribeToAllOfficerPrograms(
  onPrograms: (programs: OfficerAssignedProgram[]) => void
): UnsubscribeFn {
  const emit = () => {
    const list = readJsonArray<OfficerAssignedProgram>(STORAGE_OFFICER_PROGRAMS_KEY);
    list.sort((a, b) => (b.assignedAt || b.createdAt || '').localeCompare(a.assignedAt || a.createdAt || ''));
    onPrograms(list);
  };

  emit();
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(EVENT_OFFICER_PROGRAMS, emit);
  return () => window.removeEventListener(EVENT_OFFICER_PROGRAMS, emit);
}

export function subscribeToAllAthletes(
  onAthletes: (athletes: AthleteProfile[]) => void
): UnsubscribeFn {
  const emit = () => {
    onAthletes(getAthletes());
  };

  emit();
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(EVENT_ATHLETES, emit);
  return () => window.removeEventListener(EVENT_ATHLETES, emit);
}

export async function saveOfficerProgram(program: OfficerAssignedProgram): Promise<void> {
  const existing = readJsonArray<OfficerAssignedProgram>(STORAGE_OFFICER_PROGRAMS_KEY);
  const now = new Date().toISOString();
  const cleanProgram: OfficerAssignedProgram = {
    ...program,
    assignedAt: program.assignedAt || now,
    createdAt: program.createdAt || now,
    updatedAt: now,
  };
  const next = [cleanProgram, ...existing.filter((p) => p.id !== cleanProgram.id)];
  writeJsonArray(STORAGE_OFFICER_PROGRAMS_KEY, next, EVENT_OFFICER_PROGRAMS);
}

export async function deleteOfficerProgram(programId: string): Promise<void> {
  const existing = readJsonArray<OfficerAssignedProgram>(STORAGE_OFFICER_PROGRAMS_KEY);
  writeJsonArray(
    STORAGE_OFFICER_PROGRAMS_KEY,
    existing.filter((p) => p.id !== programId),
    EVENT_OFFICER_PROGRAMS
  );
}

export async function saveUserCustomProgram(
  program: WorkoutProgram,
  userId: string
): Promise<void> {
  const existing = readJsonArray<WorkoutProgram & { userId?: string }>(STORAGE_CUSTOM_PROGRAMS_KEY);
  const now = new Date().toISOString();
  const entry = {
    ...program,
    userId,
    createdAt: program.createdAt || now,
    updatedAt: now,
  };
  const next = [entry, ...existing.filter((p) => p.id !== program.id)];
  writeJsonArray(STORAGE_CUSTOM_PROGRAMS_KEY, next, EVENT_CUSTOM_PROGRAMS);
}

export function subscribeToUserCustomPrograms(
  userId: string,
  onPrograms: (programs: WorkoutProgram[]) => void
): UnsubscribeFn {
  const emit = () => {
    const all = readJsonArray<WorkoutProgram & { userId?: string }>(STORAGE_CUSTOM_PROGRAMS_KEY);
    onPrograms(all.filter((p) => !p.userId || p.userId === userId));
  };

  emit();
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(EVENT_CUSTOM_PROGRAMS, emit);
  return () => window.removeEventListener(EVENT_CUSTOM_PROGRAMS, emit);
}

export async function deleteUserCustomProgram(programId: string): Promise<void> {
  const existing = readJsonArray<WorkoutProgram>(STORAGE_CUSTOM_PROGRAMS_KEY);
  writeJsonArray(
    STORAGE_CUSTOM_PROGRAMS_KEY,
    existing.filter((p) => p.id !== programId),
    EVENT_CUSTOM_PROGRAMS
  );
}

export function subscribeToCoachPublishedPrograms(
  isAdminUser: boolean,
  onPrograms: (programs: WorkoutProgram[]) => void
): UnsubscribeFn {
  const emit = () => {
    const all = readJsonArray<WorkoutProgram>(STORAGE_COACH_PROGRAMS_KEY);
    const filtered = isAdminUser ? all : all.filter((p) => p.isPublished !== false);
    filtered.sort((a, b) => (b.updatedAt || b.createdAt || '').localeCompare(a.updatedAt || a.createdAt || ''));
    onPrograms(filtered);
  };

  emit();
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(EVENT_COACH_PROGRAMS, emit);
  return () => window.removeEventListener(EVENT_COACH_PROGRAMS, emit);
}

export async function saveCoachProgram(program: WorkoutProgram): Promise<void> {
  const currentEmail = (auth.currentUser?.email || '').trim().toLowerCase();
  if (currentEmail !== 'risneraryan@gmail.com') {
    throw new Error('Unauthorized: Only Coach Aryan Risner may publish shared custom programs.');
  }

  const cleanId =
    program.id && program.id.trim().length > 0
      ? program.id.trim().replace(/[^a-zA-Z0-9_-]/g, '_')
      : `coach_prog_${Date.now()}`;
  const now = new Date().toISOString();
  const cleanDoc: WorkoutProgram = {
    ...program,
    id: cleanId,
    isPublished: program.isPublished !== false,
    isCoachPublished: true,
    allowAiAdaptation: program.allowAiAdaptation !== false,
    createdByEmail: 'risneraryan@gmail.com',
    createdAt: program.createdAt || now,
    updatedAt: now,
  };

  const existing = readJsonArray<WorkoutProgram>(STORAGE_COACH_PROGRAMS_KEY);
  const next = [cleanDoc, ...existing.filter((p) => p.id !== cleanId)];
  writeJsonArray(STORAGE_COACH_PROGRAMS_KEY, next, EVENT_COACH_PROGRAMS);
}

export async function deleteCoachProgram(programId: string): Promise<void> {
  const currentEmail = (auth.currentUser?.email || '').trim().toLowerCase();
  if (currentEmail !== 'risneraryan@gmail.com') {
    throw new Error('Unauthorized: Only Coach Aryan Risner may delete shared custom programs.');
  }
  const existing = readJsonArray<WorkoutProgram>(STORAGE_COACH_PROGRAMS_KEY);
  writeJsonArray(
    STORAGE_COACH_PROGRAMS_KEY,
    existing.filter((p) => p.id !== programId),
    EVENT_COACH_PROGRAMS
  );
}
