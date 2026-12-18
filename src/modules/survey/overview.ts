import type { Survey } from "./types";

export function surveyOverview(survey: Survey) {
  const questionCount = survey.pages
    ? survey.pages.reduce((sum, page) => sum + page.questions.length, 0)
    : (survey.questions ?? []).length;
  return {
    questionCount,
    pageCount: survey.pages?.length ?? 1,
    estimatedMinutes:
      survey.estimatedMinutes ?? Math.max(1, Math.round(questionCount * 0.6)),
  };
}
