import type { BilingualText, ProfessorPayload } from "../../../api/professorsApi.ts";

export type PathPart = string | number;

export const blankBilingual = (): BilingualText => ({ bg: "", en: "" });

export function emptyProfessor(): ProfessorPayload {
  return {
    Basic_Information: {
      academicPosition: blankBilingual(),
      firstName: blankBilingual(),
      middleName: blankBilingual(),
      lastName: blankBilingual(),
      photo: blankBilingual(),
      dateOfBirth: blankBilingual(),
      placeOfBirth: blankBilingual(),
      officeAddress: blankBilingual(),
      officeNumber: blankBilingual(),
      administrativeFunction: blankBilingual(),
    },
    Education: {
      university: blankBilingual(),
      major: blankBilingual(),
      academicDegrees: [],
      academicTitles: [],
      fieldsOfHigherEducation: [],
      professionalFields: [],
      researchInterests: [],
    },
    Teaching_Activity: { bachelorsCourses: [], mastersCourses: [], phdCourses: [] },
    Foreign_Languages: [],
    Work_Experience: [],
    Professional_Competences: {
      programmingLanguages: [],
      technologies: [],
      platforms: [],
      frameworks: [],
      databases: [],
      otherTechnicalSkills: [],
    },
    Membership_in_Organizations: [],
    Participation_in_Research_Projects: [],
    Publications: {
      summaryIndicators: {
        numberOfScientificArticles: 0,
        numberOfInternationalReports: 0,
        numberOfNationalReports: 0,
      },
      booksAndTextbooks: [],
      selectedScientificPublications: [],
    },
    Citations: {
      citationsByForeignAuthors: 0,
      citationsByBulgarianAuthors: 0,
      totalCitations: 0,
    },
    Achievements: {
      scientificAchievements: [],
      professionalAchievements: [],
      awardsAndHonors: [],
      reviewerActivity: [],
      editorialBoardMemberships: [],
      certificates: [],
    },
    Contact_Information: {
      phoneNumbers: [],
      emails: [],
      personalWebsite: blankBilingual(),
      researchNetworkProfiles: [],
    },
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function mergeDefaults(defaults: unknown, existing: unknown): unknown {
  if (Array.isArray(defaults)) return Array.isArray(existing) ? existing : defaults;
  if (isRecord(defaults)) {
    const source = isRecord(existing) ? existing : {};
    return Object.fromEntries(
      Object.entries(defaults).map(([key, defaultValue]) => [key, mergeDefaults(defaultValue, source[key])]),
    );
  }
  return existing === undefined || existing === null ? defaults : existing;
}

export function getAtPath(source: unknown, path: PathPart[]): unknown {
  let value = source;
  for (const part of path) {
    if (Array.isArray(value) && typeof part === "number") value = value[part];
    else if (isRecord(value)) value = value[String(part)];
    else return undefined;
  }
  return value;
}

export function setAtPath(source: ProfessorPayload, path: PathPart[], value: unknown): ProfessorPayload {
  const updateAt = (current: unknown, index: number): unknown => {
    if (index === path.length) return value;
    const part = path[index];
    if (Array.isArray(current) && typeof part === "number") {
      const copy = current.slice();
      copy[part] = updateAt(copy[part], index + 1);
      return copy;
    }
    const record = isRecord(current) ? current : {};
    const key = String(part);
    return { ...record, [key]: updateAt(record[key], index + 1) };
  };
  return updateAt(source, 0) as ProfessorPayload;
}

export function splitList(value: string): string[] {
  return value.split(/[\n,]/).map((part) => part.trim()).filter(Boolean);
}

