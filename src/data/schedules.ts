import type { Lang } from "../i18n/translations.ts";

export type LessonType = "lecture" | "seminar" | "lab";

export type WeekDay =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday";

export type Season = "winter" | "summer";

export interface ScheduleEntry {
  subjectName: Record<Lang, string>;
  hour: { start: string; end: string };
  location: { building: string; roomNumber: string };
  lecturer: string;
  type: LessonType;
}

export interface WeeklySchedule {
  scheduleName: string;
  semester: string;
  academicYear: string;
  days: Record<WeekDay, ScheduleEntry[]>;
}

export const weekDays: WeekDay[] = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
];

export interface SemesterSchedule {
  semester: number;
  season: Season;
  schedule: WeeklySchedule;
}

export interface ProgrammeSchedules {
  id: string;
  abbreviation: string;
  name: Record<Lang, string>;
  semesters: SemesterSchedule[];
}
