import { publications } from '../data/publications.ts';
import { research, researchIntroduction } from '../data/research.ts';
import { news, homeIntroduction } from '../data/home.ts';
import { faculty, peopleGroups } from '../data/people.ts';
import { site } from '../data/site.ts';
import type { Person } from '../data/types';
import type { Locale } from './locales';

/** Select an adjacent Chinese field; never look up translations by ID, name or English text. */
function translated(english: string, chinese: string | undefined, locale: Locale): string {
  if (locale === 'en') return english;
  if (chinese === undefined) throw new Error(`Missing adjacent Chinese field for: ${english}`);
  return chinese;
}

export function getSite(locale: Locale) {
  return {
    ...site,
    name: translated(site.name, site.chineseName, locale),
    school: translated(site.school, site.schoolZh, locale),
    university: translated(site.university, site.universityZh, locale),
    location: translated(site.location, site.locationZh, locale),
    description: translated(site.description, site.descriptionZh, locale),
  };
}

export function getPublications(locale: Locale) {
  return publications.map((paper) => ({
    ...paper,
    summary: translated(paper.summary, paper.summaryZh, locale),
    // Both languages remain searchable, independently of the current display language.
    keywords: [...(paper.keywords ?? []), paper.summary, paper.summaryZh],
  }));
}

export function getResearch(locale: Locale) {
  return research.map((area) => ({
    ...area,
    title: translated(area.title, area.titleZh, locale),
    shortTitle: translated(area.shortTitle, area.shortTitleZh, locale),
    description: translated(area.description, area.descriptionZh, locale),
  }));
}

export function getNews(locale: Locale) {
  return news.map((item) => ({
    ...item,
    beforeName: translated(item.beforeName, item.beforeNameZh, locale),
    afterName: translated(item.afterName, item.afterNameZh, locale),
    afterVenue: translated(item.afterVenue, item.afterVenueZh, locale),
    displayDate:
      locale === 'zh'
        ? `${item.date.slice(0, 4)}年${Number(item.date.slice(5, 7))}月`
        : item.displayDate,
  }));
}

function localizedPerson(person: Person, locale: Locale) {
  return {
    ...person,
    role: person.role ? translated(person.role, person.roleZh, locale) : undefined,
    bio: person.bio ? translated(person.bio, person.bioZh, locale) : undefined,
    interests: person.interests
      ? translated(person.interests, person.interestsZh, locale)
      : undefined,
  };
}

export function getFaculty(locale: Locale) {
  return faculty.map((person) => localizedPerson(person, locale));
}

export function getPeopleGroups(locale: Locale) {
  return peopleGroups.map((group) => ({
    ...group,
    title: translated(group.title, group.titleZh, locale),
    members: group.members.map((person) => localizedPerson(person, locale)),
  }));
}

export function getHomeIntroduction(locale: Locale) {
  const intro = homeIntroduction;
  return {
    beforeFaculty: translated(intro.beforeFaculty, intro.beforeFacultyZh, locale),
    qiuguoZhu: translated(intro.qiuguoZhu, intro.qiuguoZhuZh, locale),
    facultyConjunction: translated(intro.facultyConjunction, intro.facultyConjunctionZh, locale),
    junWu: translated(intro.junWu, intro.junWuZh, locale),
    afterFaculty: translated(intro.afterFaculty, intro.afterFacultyZh, locale),
    paragraph2: translated(intro.paragraph2, intro.paragraph2Zh, locale),
    paragraph3: translated(intro.paragraph3, intro.paragraph3Zh, locale),
  };
}

export function getResearchIntroduction(locale: Locale) {
  const intro = researchIntroduction;
  return {
    paragraph1: translated(intro.paragraph1, intro.paragraph1Zh, locale),
    paragraph2: translated(intro.paragraph2, intro.paragraph2Zh, locale),
    paragraph3: translated(intro.paragraph3, intro.paragraph3Zh, locale),
  };
}
