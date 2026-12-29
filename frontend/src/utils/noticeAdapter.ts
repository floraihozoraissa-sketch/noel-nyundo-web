
import type { ApiNotice } from '../services/noticesApi';
import type { Notice } from '../data/notices';
import { noticeCategories } from '../data/notices';

function getCategory(apiNotice: ApiNotice): Notice['category'] {
  if (
    apiNotice.category &&
    noticeCategories.some((item) => item.value === apiNotice.category)
  ) {
    return apiNotice.category as Notice['category'];
  }

  const text = apiNotice.title.toLowerCase();

  if (text.includes('admission') || text.includes('enrol')) {
    return 'ADMISSIONS';
  }

  if (text.includes('alumni') || text.includes('reunion')) {
    return 'ALUMNI';
  }

  if (
    text.includes('sport') ||
    text.includes('football') ||
    text.includes('competition')
  ) {
    return 'SPORTS';
  }

  if (
    text.includes('event') ||
    text.includes('fair') ||
    text.includes('celebration')
  ) {
    return 'EVENT';
  }

  if (
    text.includes('exam') ||
    text.includes('academic') ||
    text.includes('term') ||
    text.includes('timetable')
  ) {
    return 'ACADEMIC';
  }

  return 'OFFICIAL';
}

export function adaptNotice(apiNotice: ApiNotice): Notice {
  const category = getCategory(apiNotice);

  const categoryInfo = noticeCategories.find(
    (item) => item.value === category
  );

  const formattedDate = apiNotice.published_at
    ? new Intl.DateTimeFormat('en', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(new Date(apiNotice.published_at))
    : 'Not published';

  const summaryText = apiNotice.summary?.trim();
  const plainBody = apiNotice.body.replace(/\s+/g, ' ').trim();
  const summary =
    summaryText ||
    (plainBody.length > 180
      ? `${plainBody.slice(0, 180).trim()}...`
      : plainBody);

  return {
    id: apiNotice.slug,
    isoDate: apiNotice.published_at ?? undefined,
    category,
    categoryLabel: categoryInfo?.label ?? 'Official Notice',
    categoryColor: categoryInfo?.color ?? 'bg-school-navy',
    date: formattedDate,
    title: apiNotice.title,
    summary,
    content: apiNotice.body,
    placeholder: false,
  };
}
