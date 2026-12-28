export const FONT_FAMILY =
  "'Sora',-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,system-ui,sans-serif";

export const MONO_FONT =
  "'JetBrains Mono','Fira Code','SF Mono',Consolas,Monaco,monospace";

export const esc = (value) =>
  String(value ?? '').replace(
    /[&<>"']/g,
    (char) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&apos;',
      })[char]
  );

export const safeId = (value) =>
  String(value || 'card')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-');

export const number = (value) =>
  new Intl.NumberFormat().format(Number(value) || 0);

export const plural = (count, singular, pluralForm = `${singular}s`) =>
  `${number(count)} ${Number(count) === 1 ? singular : pluralForm}`;

export const fitText = (value, maxLength) => {
  const text = String(value || '').trim();
  return text.length > maxLength
    ? text.slice(0, maxLength - 1).trimEnd() + '…'
    : text;
};

export const iconSvg = (paths, x, y, size, color, strokeWidth = 1.8) => {
  const scale = size / 24;
  return `<g transform="translate(${x} ${y}) scale(${scale.toFixed(3)})" fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${paths}</g>`;
};

export const ICONS = {
  repo: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
  users:
    '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  code: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
  star: '<path d="m12 2.5 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3 6.2 20.4l1.1-6.5-4.7-4.6 6.5-.9Z"/>',
  fork: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M6 8.5V10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8.5M12 12v3.5"/>',
  issue: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/>',
  building:
    '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4M10 10h4M10 14h4M10 18h4"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  eyeOff:
    '<path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.52 13.52 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="M2 2l20 20"/><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/>',
  emptyBox:
    '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',
};

export const svgThemes = {
  cyberpunk: {
    surface: ['#17102a', '#0b1020'],
    border: '#443164',
    tile: '#1c1730',
    tileBorder: '#382856',
    track: '#251e3d',
    primary: '#ff4fd8',
    secondary: '#48f6e8',
    glow: '#8b36ff',
    muted: '#b3a5c9',
    body: '#f1eafb',
    subtle: '#d8cceb',
    success: '#48f6e8',
    gold: '#ffe66d',
    orange: '#ff9b54',
    ink: '#0b1020',
  },
  hacker: {
    surface: ['#07170f', '#06100d'],
    border: '#1b5836',
    tile: '#0b2116',
    tileBorder: '#184a2f',
    track: '#112e20',
    primary: '#42ff85',
    secondary: '#b4ff39',
    glow: '#00a94f',
    muted: '#8cc5a4',
    body: '#dcfce7',
    subtle: '#b5e8c6',
    success: '#42ff85',
    gold: '#d7ff57',
    orange: '#73ffb0',
    ink: '#04120a',
  },
  nature: {
    surface: ['#14271e', '#0e1917'],
    border: '#355743',
    tile: '#1a3025',
    tileBorder: '#2e4c3b',
    track: '#233c30',
    primary: '#a7d98b',
    secondary: '#e1c982',
    glow: '#447b58',
    muted: '#adc2ae',
    body: '#edf3e8',
    subtle: '#cfdec8',
    success: '#a7d98b',
    gold: '#e1c982',
    orange: '#e3aa70',
    ink: '#0e1917',
  },
  nostalgic: {
    surface: ['#302239', '#1d1a2d'],
    border: '#65445f',
    tile: '#38283e',
    tileBorder: '#593b54',
    track: '#45314c',
    primary: '#ffbd69',
    secondary: '#f47ca5',
    glow: '#a64d79',
    muted: '#cdb4be',
    body: '#f8ebe2',
    subtle: '#e7d0c4',
    success: '#a7d98b',
    gold: '#ffcf70',
    orange: '#ff9567',
    ink: '#1d1a2d',
  },
};

export const githubSvgThemes = [
  {
    id: 'cyberpunk',
    label: 'Cyberpunk',
    detail: 'Neon violet and electric teal',
  },
  { id: 'hacker', label: 'Hacker', detail: 'Terminal green on deep forest' },
  { id: 'nature', label: 'Nature', detail: 'Sage, moss, and warm stone' },
  { id: 'nostalgic', label: 'Nostalgic', detail: 'Retro sunset and plum' },
];

export const githubSvgSizes = [
  { id: 'small', label: 'Small · 480px', width: 480 },
  { id: 'medium', label: 'Medium · 720px', width: 720 },
  { id: 'large', label: 'Large · 960px', width: 960 },
];

export const githubSvgVariants = [
  {
    id: 'studio',
    label: 'Studio',
    detail: 'Modern glass cards with subtle glows and icon badges',
  },
  {
    id: 'minimal',
    label: 'Minimal',
    detail: 'Airy editorial layout with crisp hairline dividers',
  },
  {
    id: 'terminal',
    label: 'Terminal',
    detail: 'Monospace CLI window with bracketed metrics and block bars',
  },
  {
    id: 'bento',
    label: 'Bento',
    detail: 'Asymmetric spotlight hero grid with bold tinted tiles',
  },
  {
    id: 'brutal',
    label: 'Brutal',
    detail: 'Neo-brutalist sharp borders, offset shadows, and bold badges',
  },
];

export const CARD_LABELS = {
  stats: 'GitHub Stats',
  streak: 'Observed Activity Streak',
  trophies: 'Profile Milestones',
  badges: 'GitHub Badges',
  followers: 'GitHub Followers',
  commits: 'Recent Commit Activity',
  activity: 'Recent Public Activity',
  snake: 'Event Type Breakdown',
  repo: 'Repository Summary',
  contributors: 'Repository Contributors',
  views: 'Profile Views',
  metrics: 'GitHub Metrics',
};

export const EVENT_TYPE_LABELS = {
  PushEvent: 'Pushes',
  PullRequestEvent: 'Pull requests',
  IssuesEvent: 'Issues',
  IssueCommentEvent: 'Issue comments',
  WatchEvent: 'Stars',
  CreateEvent: 'Repository changes',
  ForkEvent: 'Forks',
  ReleaseEvent: 'Releases',
  PullRequestReviewEvent: 'Code reviews',
};

export const smoothTrendPath = (points) => {
  if (!points.length) return '';
  if (points.length === 1) return `M${points[0][0]} ${points[0][1]}`;
  let path = `M${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const [x0, y0] = points[i];
    const [x1, y1] = points[i + 1];
    const mx = ((x0 + x1) / 2).toFixed(1);
    path += ` C${mx} ${y0.toFixed(1)}, ${mx} ${y1.toFixed(1)}, ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  }
  return path;
};

export const observedStreaks = (events) => {
  const days = [
    ...new Set(
      events.map((event) =>
        new Date(event.created_at).toISOString().slice(0, 10)
      )
    ),
  ].sort();
  const daySet = new Set(days);
  let run = 0;
  let longest = 0;
  let previous = null;
  days.forEach((day) => {
    const date = new Date(day);
    if (previous && Math.round((date - previous) / 86400000) === 1) run += 1;
    else run = 1;
    longest = Math.max(longest, run);
    previous = date;
  });
  let current = 0;
  const cursor = new Date();
  let key = cursor.toISOString().slice(0, 10);
  if (!daySet.has(key)) {
    cursor.setDate(cursor.getDate() - 1);
    key = cursor.toISOString().slice(0, 10);
  }
  while (daySet.has(key) && current < 100) {
    current += 1;
    cursor.setDate(cursor.getDate() - 1);
    key = cursor.toISOString().slice(0, 10);
  }
  return [current, longest];
};

export const extractCommonData = (data, userName = '') => {
  const profile = data?.profile || {};
  const repos = data?.repos || [];
  const events = data?.events || [];
  const stars = repos.reduce(
    (sum, repo) => sum + (repo.stargazers_count || 0),
    0
  );
  const forks = repos.reduce((sum, repo) => sum + (repo.forks_count || 0), 0);
  const openIssues = repos.reduce(
    (sum, repo) => sum + (repo.open_issues_count || 0),
    0
  );
  const ownedRepos = repos.filter(
    (item) =>
      !item.fork &&
      !item.private &&
      (!item.owner?.login ||
        !userName ||
        item.owner.login.toLowerCase() === userName.toLowerCase())
  );
  const ownedStars = ownedRepos.reduce(
    (sum, item) => sum + (item.stargazers_count || 0),
    0
  );
  const ownedForks = ownedRepos.reduce(
    (sum, item) => sum + (item.forks_count || 0),
    0
  );
  const ownedIssues = ownedRepos.reduce(
    (sum, item) => sum + (item.open_issues_count || 0),
    0
  );
  const topRepos = [...ownedRepos]
    .sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0))
    .slice(0, 3);
  const languages = repos.reduce((counts, item) => {
    if (item.language) counts[item.language] = (counts[item.language] || 0) + 1;
    return counts;
  }, {});
  const totalLangRepos = Math.max(
    1,
    Object.values(languages).reduce((sum, count) => sum + count, 0)
  );
  const topLanguages = Object.entries(languages)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
  const maxLang = Math.max(1, topLanguages[0]?.[1] || 1);
  return {
    profile,
    repos,
    events,
    stars,
    forks,
    openIssues,
    ownedRepos,
    ownedStars,
    ownedForks,
    ownedIssues,
    topRepos,
    totalLangRepos,
    topLanguages,
    maxLang,
  };
};

export const extractStreakData = (events) => {
  const [current, longest] = observedStreaks(events);
  const activeDays = new Set(
    events.map((event) => new Date(event.created_at).toISOString().slice(0, 10))
  );
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const week = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today);
    date.setUTCDate(today.getUTCDate() - (6 - index));
    const day = date.toISOString().slice(0, 10);
    return {
      day,
      label: ['S', 'M', 'T', 'W', 'T', 'F', 'S'][date.getUTCDay()],
      active: activeDays.has(day),
    };
  });
  const recentActiveDays = week.filter((item) => item.active).length;
  return { current, longest, week, recentActiveDays };
};

export const extractCommitSeries = (events) => {
  const counts = Array.from({ length: 14 }, () => 0);
  events.forEach((event) => {
    if (event.type !== 'PushEvent') return;
    const age = Math.floor(
      (Date.now() - new Date(event.created_at).getTime()) / 86400000
    );
    if (age >= 0 && age < 14)
      counts[13 - age] += event.payload?.commits?.length || 0;
  });
  const totalCommits = counts.reduce((total, count) => total + count, 0);
  const activeDays = counts.filter((count) => count > 0).length;
  const peakCount = Math.max(0, ...counts);
  const maxCount = Math.max(1, peakCount);
  const peakIndex = peakCount > 0 ? counts.indexOf(peakCount) : -1;
  return { counts, totalCommits, activeDays, peakCount, maxCount, peakIndex };
};

export const extractEventBreakdown = (events) => {
  const counts = new Map();
  events.forEach((event) => {
    const label = EVENT_TYPE_LABELS[event.type] || 'Other activity';
    counts.set(label, (counts.get(label) || 0) + 1);
  });
  const top = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4);
  const total = Math.max(1, events.length);
  const max = Math.max(1, ...top.map(([, count]) => count));
  return { top, total, max, rawTotal: events.length };
};

export const extractActivityGrid = (events) => {
  const byDay = new Map();
  events.forEach((event) => {
    const day = new Date(event.created_at).toISOString().slice(0, 10);
    byDay.set(day, (byDay.get(day) || 0) + 1);
  });
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const start = new Date(today);
  start.setUTCDate(start.getUTCDate() - 90);
  start.setUTCDate(start.getUTCDate() - start.getUTCDay());
  const days = [];
  for (
    let date = new Date(start);
    date <= today;
    date.setUTCDate(date.getUTCDate() + 1)
  ) {
    const day = date.toISOString().slice(0, 10);
    days.push({
      day,
      count: byDay.get(day) || 0,
      week: Math.floor((date - start) / (7 * 86400000)),
      dow: date.getUTCDay(),
    });
  }
  const weeks = Math.ceil(days.length / 7);
  const activeDayCount = [...byDay.values()].filter((c) => c > 0).length;
  const peakEvents = Math.max(0, ...byDay.values());
  return {
    days,
    weeks,
    activeDayCount,
    peakEvents,
    totalEvents: events.length,
  };
};

export const extractContributors = (contributors = [], userName = '') => {
  const people = contributors.slice(0, 8).map((person) => {
    const login = String(person.login || 'Contributor');
    const isSelf = login.toLowerCase() === String(userName).toLowerCase();
    const label = isSelf ? 'You' : fitText(login, 21);
    const avatarUrl = /^https:\/\/avatars\.githubusercontent\.com\//i.test(
      String(person.avatar_url || '')
    )
      ? person.avatar_url
      : '';
    return {
      login,
      label,
      count: Number(person.contributions) || 0,
      avatarUrl,
    };
  });
  const maxContrib = Math.max(1, ...people.map((person) => person.count));
  return { people, maxContrib };
};

export const extractBannerData = (data, userName = '') => {
  const profile = data?.profile || {};
  const hasProfile = Boolean(data?.profile);
  const login = profile.login || userName || '';
  const displayName = fitText(
    profile.name || profile.login || userName || 'Your GitHub profile',
    24
  );
  const bio = fitText(
    profile.bio ||
      (hasProfile
        ? 'Public GitHub profile summary'
        : 'Load a profile to see its public GitHub summary.'),
    60
  );
  const initials = String(profile.name || login || 'GH')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
  const details = [
    profile.company && {
      label: fitText(profile.company, 20),
      kind: 'company',
    },
    profile.location && {
      label: fitText(profile.location, 20),
      kind: 'location',
    },
  ].filter(Boolean);
  if (!details.length) {
    details.push({
      label: hasProfile ? 'Public profile' : 'Profile details',
      kind: 'profile',
    });
  }
  return {
    profile,
    hasProfile,
    login,
    displayName,
    bio,
    initials,
    details: details.slice(0, 2),
  };
};

export const scaleSvg = (
  svg,
  originalWidth,
  originalHeight,
  size = 'medium'
) => {
  const selectedSize = githubSvgSizes.find((option) => option.id === size);
  const width = selectedSize?.width || 720;
  const height = Math.round((originalHeight * width) / originalWidth);
  return svg
    .replace(`width="${originalWidth}"`, `width="${width}"`)
    .replace(`height="${originalHeight}"`, `height="${height}"`);
};

export const buildScopedId = (variant, kind, flavor) =>
  `ms-${safeId(variant)}-${safeId(kind)}-${safeId(flavor)}`;
