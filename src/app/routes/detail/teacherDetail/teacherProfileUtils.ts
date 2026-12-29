import type { BilingualText, Professor } from "../../../../api/professorsApi.ts";

export function localized(value: BilingualText | undefined, lang: "bg" | "en"): string {
  return value?.[lang] || value?.en || value?.bg || "";
}

export function professorName(professor: Professor, lang: "bg" | "en"): string {
  const basic = professor.Basic_Information;
  return [basic?.firstName, basic?.middleName, basic?.lastName]
    .map((part) => localized(part, lang))
    .filter(Boolean)
    .join(" ");
}

export function professorInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

export interface ProfessorProfileContent {
  researchInterests: BilingualText[];
  summaryIndicators: NonNullable<NonNullable<Professor["Publications"]>["summaryIndicators"]>;
  bookLines: string[];
  selectedPublicationLines: string[];
  achievementLines: string[];
  membershipLines: string[];
}

export function buildProfileContent(
  professor: Professor,
  lang: "bg" | "en",
): ProfessorProfileContent {
  const education = professor.Education ?? {};
  const publications = professor.Publications ?? {};
  const achievements = professor.Achievements ?? {};

  const bookLines = (publications.booksAndTextbooks ?? []).map((book) =>
    [
      book.authors?.join(", "),
      localized(book.title, lang),
      localized(book.publisher, lang),
      localized(book.year, lang),
    ]
      .filter(Boolean)
      .join(". "),
  );

  const selectedPublicationLines = (publications.selectedScientificPublications ?? []).map(
    (publication) => {
      const details = [
        localized(publication.publicationOrConference, lang),
        localized(publication.volume, lang),
        localized(publication.issue, lang),
        localized(publication.pages, lang),
        localized(publication.year, lang),
        localized(publication.doi, lang) ? `DOI: ${localized(publication.doi, lang)}` : "",
      ].filter(Boolean);

      return [
        publication.authors?.join(", "),
        localized(publication.title, lang),
        details.join(" · "),
      ]
        .filter(Boolean)
        .join(" — ");
    },
  );

  const achievementLines = [
    ...(achievements.scientificAchievements ?? []),
    ...(achievements.professionalAchievements ?? []),
    ...(achievements.awardsAndHonors ?? []),
    ...(achievements.reviewerActivity ?? []),
    ...(achievements.editorialBoardMemberships ?? []),
    ...(achievements.certificates ?? []),
  ].map((item) => localized(item, lang));

  const membershipLines = (professor.Membership_in_Organizations ?? []).map((item) =>
    [localized(item.organization, lang), localized(item.membershipType, lang), localized(item.period, lang)]
      .filter(Boolean)
      .join(" — "),
  );

  return {
    researchInterests: education.researchInterests ?? [],
    summaryIndicators: publications.summaryIndicators ?? {},
    bookLines,
    selectedPublicationLines,
    achievementLines,
    membershipLines,
  };
}

/** Renders an element to a paginated A4 PDF, importing the PDF stack on demand. */
export async function exportProfessorPdf(element: HTMLElement, professorId: string): Promise<void> {
  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
    import("html2canvas"),
    import("jspdf"),
  ]);

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    windowWidth: 1000,
  });

  const image = canvas.toDataURL("image/jpeg", 0.98);
  const pdf = new jsPDF({ unit: "mm", format: "a4", orientation: "portrait" });
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 8;
  const imageWidth = pageWidth - margin * 2;
  const imageHeight = (canvas.height * imageWidth) / canvas.width;
  const pageContentHeight = pageHeight - margin * 2;
  let heightLeft = imageHeight;
  let position = margin;

  pdf.addImage(image, "JPEG", margin, position, imageWidth, imageHeight);
  heightLeft -= pageContentHeight;

  while (heightLeft > 0) {
    position -= pageContentHeight;
    pdf.addPage();
    pdf.addImage(image, "JPEG", margin, position, imageWidth, imageHeight);
    heightLeft -= pageContentHeight;
  }

  pdf.save(`professor-${professorId}-profile.pdf`);
}
