import type { Locale } from './locales';
import { navigation } from '../data/site.ts';

// Shared interface labels only. Research content belongs beside its English in src/data/.
const labels = {
  menu: {
    en: 'Menu',
    zh: '菜单',
  },
  close: {
    en: 'Close',
    zh: '关闭',
  },
  mainNavigation: {
    en: 'Main navigation',
    zh: '主导航',
  },
  homeLink: {
    en: 'RMI Lab home',
    zh: '机器人与机器智能实验室首页',
  },
  switchLanguage: {
    en: '切换到中文',
    zh: 'Switch to English',
  },
  skip: {
    en: 'Skip to content',
    zh: '跳转到正文',
  },
  about: {
    en: 'About the lab',
    zh: '实验室简介',
  },
  news: {
    en: 'News',
    zh: '新闻动态',
  },
  universityAndLab: {
    en: 'University and lab',
    zh: '学校与实验室',
  },
  socialChannels: {
    en: 'Lab social channels',
    zh: '实验室社交平台',
  },
  youtubeLabel: {
    en: 'RMI Lab on YouTube',
    zh: '实验室 YouTube 频道',
  },
  githubLabel: {
    en: 'RMI Lab on GitHub',
    zh: '实验室 GitHub 主页',
  },
  githubPending: {
    en: 'GitHub link to be added',
    zh: 'GitHub 链接待添加',
  },
  campusLabel: {
    en: 'Our campus and mission',
    zh: '校园与研究主旨',
  },
  campusAlt: {
    en: "Historic teaching buildings, trees, and wooded hills at Zhejiang University's Yuquan campus.",
    zh: '浙江大学玉泉校区的历史教学建筑、树木与林木覆盖的山丘。',
  },
  researchTopics: {
    en: 'Research topics',
    zh: '研究主题',
  },
  search: {
    en: 'Search publications',
    zh: '搜索论文',
  },
  searchPlaceholder: {
    en: 'Title, author, year, or keyword',
    zh: '题目、作者、年份或关键词',
  },
  researchArea: {
    en: 'Research area',
    zh: '研究方向',
  },
  allResearch: {
    en: 'All research',
    zh: '全部方向',
  },
  otherPublications: {
    en: 'Other publications',
    zh: '其他论文',
  },
  resultsOne: {
    en: '{count} publication',
    zh: '找到 {count} 篇论文',
  },
  resultsMany: {
    en: '{count} publications',
    zh: '找到 {count} 篇论文',
  },
  noResults: {
    en: 'No matching publications',
    zh: '未找到匹配的论文',
  },
  searchSuggestion: {
    en: 'Try another title, author, or research area.',
    zh: '请尝试其他题目、作者或研究方向。',
  },
  clearFilters: {
    en: 'Clear filters',
    zh: '清除筛选',
  },
  paper: {
    en: 'Paper',
    zh: '论文',
  },
  pdf: {
    en: 'PDF',
    zh: 'PDF',
  },
  supplement: {
    en: 'Supplement',
    zh: '补充材料',
  },
  video: {
    en: 'Video',
    zh: '视频',
  },
  code: {
    en: 'Code',
    zh: '代码',
  },
  project: {
    en: 'Project page',
    zh: '项目主页',
  },
  cite: {
    en: 'Cite',
    zh: '引用',
  },
  copyCitation: {
    en: 'Copy BibTeX',
    zh: '复制 BibTeX',
  },
  copied: {
    en: 'Copied',
    zh: '已复制',
  },
  copyFallback: {
    en: 'Select the text above to copy.',
    zh: '请选择上方文本进行复制。',
  },
  editorial: {
    en: 'Editorial',
    zh: '编者按',
  },
  template: {
    en: 'Template',
    zh: '模板',
  },
  faculty: {
    en: 'Faculty',
    zh: '教师',
  },
  alumni: {
    en: 'Lab Alumni',
    zh: '实验室校友',
  },
  alumniMasters: {
    en: "Master's",
    zh: '硕士',
  },
  alumniPhd: {
    en: 'Ph.D.',
    zh: '博士',
  },
  joined: {
    en: 'Joined',
    zh: '加入于',
  },
  enrolled: {
    en: 'Enrolled',
    zh: '入学于',
  },
  portraitPlaceholder: {
    en: 'Portrait placeholder',
    zh: '照片待补充',
  },
  personLinks: {
    en: 'Links for {name}',
    zh: '{name}的相关链接',
  },
  sampleLink: {
    en: 'sample link',
    zh: '示例链接',
  },
  mediaBeforeChannel: {
    en: 'Explore more research videos on our ',
    zh: '更多研究视频，欢迎访问我们的 ',
  },
  mediaChannel: {
    en: 'YouTube channel',
    zh: 'YouTube 频道',
  },
  mediaAfterChannel: {
    en: '.',
    zh: '。',
  },
  researchVideo: {
    en: 'Research video: ',
    zh: '研究视频：',
  },
  play: {
    en: 'Play ',
    zh: '播放：',
  },
  videoUnsupported: {
    en: 'Your browser does not support HTML video.',
    zh: '您的浏览器不支持 HTML 视频播放。',
  },
  notFoundTitle: {
    en: 'Page not found',
    zh: '页面未找到',
  },
  notFoundHeading: {
    en: 'Page not found.',
    zh: '页面未找到',
  },
  notFoundDescription: {
    en: 'This address may have changed.',
    zh: '该页面的地址可能已更改。',
  },
  backHome: {
    en: 'Back to home',
    zh: '返回首页',
  },
};

function forLocale(locale: Locale) {
  const common = Object.fromEntries(
    Object.entries(labels).map(([key, pair]) => [key, pair[locale]]),
  ) as Record<keyof typeof labels, string>;
  const pages = Object.fromEntries(
    navigation.map((item) => [item.key, locale === 'zh' ? item.labelZh : item.label]),
  ) as Record<(typeof navigation)[number]['key'], string>;
  return { ...common, ...pages };
}

export const messages = { en: forLocale('en'), zh: forLocale('zh') };
