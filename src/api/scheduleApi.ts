import { cachedGet } from "./client.ts";
import type { LessonType, ProgrammeSchedules } from "../data/schedules.ts";

export interface ProgrammeSchedule extends ProgrammeSchedules {
  degree: string;
  major: string;
}

export interface ClassScheduleSlot {
  degree: string;
  major: string;
  semester: number;
  day: string;
  hour: { start: string; end: string };
}

export interface ClassSchedule {
  subjectName: { en: string; bg: string };
  type: LessonType;
  lecturer: string;
  location: { building: string; roomNumber: string };
  schedule: ClassScheduleSlot[];
}

export function fetchAllProgrammeSchedules(degree?: string): Promise<ProgrammeSchedule[]> {
  const url = degree ? `/schedules?degree=${encodeURIComponent(degree)}` : "/schedules";
  return cachedGet<ProgrammeSchedule[]>(url);
}

export function fetchProgrammeSchedule(degree: string, major: string): Promise<ProgrammeSchedule> {
  return cachedGet<ProgrammeSchedule>(
    `/schedules/programme/${encodeURIComponent(degree)}/${encodeURIComponent(major)}`,
  );
}

export function fetchClassSchedule(className: string): Promise<ClassSchedule> {
  return cachedGet<ClassSchedule>(`/schedules/class/${encodeURIComponent(className)}`);
}
