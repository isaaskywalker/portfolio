/* ==========================================================================
   사이트 콘텐츠 설정 파일
   --------------------------------------------------------------------------
   이 파일만 수정하면 모든 페이지의 이름, 링크, 프로젝트, 추천사가 바뀝니다.
   - 프로젝트 이미지: assets/img/ 폴더에 넣고 image: 'assets/img/파일명.jpg'
   - image 가 null 이면 cover 설정으로 자동 생성된 표지가 보입니다.
   ========================================================================== */

window.SITE = {
  name: 'Isabelle Choi',
  role: 'Art Director & Creative Designer',
  location: 'Seoul, KR',
  timezone: 'Asia/Seoul',
  available: true, // 상단 "Available for work" 배지 표시 여부

  // 푸터 아이콘 링크
  email: 'shojoengineer@gmail.com',
  twitter: 'https://x.com/bingsome',
  linkedin: 'https://www.linkedin.com/in/isabelleyoorichoi/',

  intro:
    'I design interfaces that feel alive - products where every tap, scroll and hover has a reason to move.',
};

window.PROJECTS = [
  {
    slug: 'inkbleed-type-system',
    title: 'Inkbleed Type System',
    category: 'Branding',
    year: 2026,
    client: 'Personal',
    role: 'Type & Motion Design',
    tools: ['Glyphs', 'Figma', 'After Effects'],
    summary:
      'A variable-feel type family that bleeds from blurred ink into crisp soft strokes - designed for screens that move.',
    cover: { bg: '#155DFD', fg: '#FFFFFF', pattern: 'pixels', glyph: 'Aa' },
    image: 'assets/img/inkbleed/cover.jpg',
    gallery: [
      'assets/img/inkbleed/1.jpg',
    ],
    likes: 128,
    views: 2410,
    featured: true,
    sections: [
      { heading: 'Challenge', text: 'Build a display face that carries motion even when it stands still.' },
      { heading: 'Approach', text: 'Five cuts share one skeleton, from ExBlurred to Soft 700, so the type can animate between states.' },
      { heading: 'Outcome', text: 'Used across a brand refresh, motion toolkit and this very portfolio.' },
    ],
  },
  {
    slug: 'hartz',
    title: 'Hartz',
    category: 'Art Direction',
    year: 2026,
    client: 'Personal',
    role: 'Art Direction, Bag Design & Editing',
    tools: ['Photoshop', 'Midjourney'],
    summary: 'A fictional fashion brand inspired by Asian aesthetics, with a lookbook and bag line built around the sheen of silky satin.',
    cover: { bg: '#EEF0E6', fg: '#222222', pattern: 'dots', glyph: 'H' },
    image: 'assets/img/hartz/cover.jpg',
    gallery: [],
    likes: 0,
    views: 0,
    featured: true,
    sections: [
      { heading: 'Concept', text: 'Hartz is a fictional fashion brand I created as a personal project, inspired by Asian aesthetics.' },
      { heading: 'Approach', text: 'I art-directed the lookbook, designed the bags and edited the final images in Photoshop and Midjourney, focusing on bringing out the silky texture of satin.' },
    ],
  },
  {
    slug: 'kayajam-kakao-club',
    title: 'KAYAJAM — Kakao Club',
    category: 'Branding',
    year: 2024,
    client: 'Personal',
    role: 'Product Designer',
    tools: ['Figma', 'Illustrator', 'Photoshop'],
    summary: 'A logo and merchandise project for Kakao’s baseball club, designed in Illustrator and Photoshop.',
    cover: { bg: '#F2F5FF', fg: '#155DFD', pattern: 'rings', glyph: '₩' },
    image: 'assets/img/kayajam/cover.jpg',
    gallery: [
      'assets/img/kayajam/1.jpg',
    ],
    likes: 342,
    views: 8120,
    featured: true,
    sections: [
      { heading: 'Challenge', text: 'Create a distinctive visual identity for KAYAJAM, Kakao’s employee baseball club, that captures the team’s spirit and fosters a sense of belonging among its members.' },
      { heading: 'Approach', text: 'Developed a recognisable logo and a cohesive visual identity inspired by baseball culture and team spirit. Using Adobe Illustrator and Photoshop, I extended the design across merchandise while maintaining visual consistency.' },
      { heading: 'Outcome', text: 'A unified visual identity and a collection of merchandise that express the club’s personality, translating its shared passion for baseball into tangible design assets.' },
    ],
  },
  {
    slug: 'atlas-design-system',
    title: 'Atlas Design System',
    category: 'UI/UX',
    year: 2025,
    client: 'Atlas Inc.',
    role: 'Design Systems',
    tools: ['Figma', 'Storybook', 'Tokens Studio'],
    summary: 'Tokens, components and motion principles shared by 40+ designers and engineers.',
    cover: { bg: '#222222', fg: '#155DFD', pattern: 'grid', glyph: '◧' },
    image: null,
    likes: 205,
    views: 5300,
    featured: true,
    sections: [
      { heading: 'Challenge', text: 'Six product teams, six button styles, zero shared motion language.' },
      { heading: 'Approach', text: 'A token pipeline from Figma to code, plus a motion spec with easing and duration scales.' },
      { heading: 'Outcome', text: 'UI build time cut in half; one consistent feel across products.' },
    ],
  },
  {
    slug: 'hover-lab',
    title: 'Hover Lab',
    category: 'Interaction',
    year: 2024,
    client: 'Side project',
    role: 'Interaction Design & Code',
    tools: ['JavaScript', 'GSAP', 'Canvas'],
    summary: 'A playground of 30 hover and cursor experiments, each one shipped as a tiny open-source snippet.',
    cover: { bg: '#FFFFFF', fg: '#222222', pattern: 'dots', glyph: '↗' },
    image: null,
    likes: 512,
    views: 12900,
    sections: [
      { heading: 'Idea', text: 'One interaction a day for a month, documented and open-sourced.' },
      { heading: 'Process', text: 'Sketch, prototype in code, refine timing, publish.' },
      { heading: 'Outcome', text: 'Featured in two design newsletters; 1.2k GitHub stars.' },
    ],
  },
  {
    slug: 'nook-editorial',
    title: 'Nook Magazine',
    category: 'Editorial',
    year: 2024,
    client: 'Nook Press',
    role: 'Art Direction',
    tools: ['InDesign', 'Figma'],
    summary: 'A quarterly print and web magazine on slow living, with a modular grid that moves between paper and screen.',
    cover: { bg: '#EAF0FF', fg: '#222222', pattern: 'stripes', glyph: 'N°' },
    image: null,
    likes: 97,
    views: 1880,
    sections: [
      { heading: 'Challenge', text: 'One layout system for a 120-page print issue and a responsive website.' },
      { heading: 'Approach', text: 'A 12-column modular grid with type scales mapped to both media.' },
      { heading: 'Outcome', text: 'Four issues published; web reading time up 2.1×.' },
    ],
  },
  {
    slug: 'orbit-onboarding',
    title: 'Orbit Onboarding',
    category: 'Interaction',
    year: 2023,
    client: 'Orbit',
    role: 'Product & Motion Designer',
    tools: ['Figma', 'Rive', 'Lottie'],
    summary: 'An onboarding flow that teaches through motion instead of tooltips.',
    cover: { bg: '#155DFD', fg: '#EAF0FF', pattern: 'rings', glyph: '◎' },
    image: null,
    likes: 176,
    views: 3920,
    sections: [
      { heading: 'Challenge', text: 'New users skipped five tooltip screens and never found key features.' },
      { heading: 'Approach', text: 'Replaced tips with interactive moments users perform themselves.' },
      { heading: 'Outcome', text: 'Day-7 retention +18%.' },
    ],
  },
];

/* 추천사
   - quote: 카드에 보이는 짧은 인용문
   - full : 카드를 클릭하면 팝업으로 보이는 전문 (비워두면 quote가 그대로 보임)
            문단을 나누려면 빈 줄을 넣으세요. 백틱(`)으로 감싸면 여러 줄로 쓸 수 있어요.
   - photo: 이름 옆 동그라미에 들어갈 사진 (예: 'assets/img/people/이름.jpg', 정사각형 권장)
            비워두면 이니셜이 보여요. */
window.TESTIMONIALS = [
  {
    quote:
      'Isabelle played an indispensable role in bringing diverse talents together around a shared vision on Star Wars: Visions. Her refreshing yet precise communication left a lasting impression. I would gladly work with her again.',
    full: `During the Star Wars: Visions project, Isabelle played an indispensable role in bringing people with diverse responsibilities together around a wonderful shared vision and helping them work seamlessly as a team. I was particularly struck by her refreshing yet precise way of communicating. She is someone I would gladly work with again, anytime.`, // ← 클릭 시 팝업에 보일 전문을 여기에 붙여넣으세요
    photo: 'assets/img/people/writer.jpg',
    name: 'Serang Chung',
    title: 'Novelist & Screenwriter, Star Wars: Visions',
  },
  {
    quote: 'Flexible, responsive and genuinely thoughtful. Her excellent communication made working together a pleasure. She is someone I would gladly work with again, and I wholeheartedly recommend her.',
    full: `As the former lead producer of the YouTube channel DEX101, I had the pleasure of collaborating with Isabelle on various projects. She consistently responded to last-minute requests with remarkable flexibility and efficiency, and her excellent communication skills made working together a genuinely enjoyable experience. Beyond her professionalism and strong sense of responsibility, what stood out was her thoughtfulness towards those she worked with. She is someone I would gladly work with again, given the opportunity. I wholeheartedly recommend her!`,
    name: 'Sungbo Lee',
    title: 'Former Lead Producer, DEX101',
  },
  {
    quote: 'A quick learner with an inquisitive mind, Isabelle harnesses AI to develop creative solutions and generously shares her knowledge with others. She is exactly the kind of talent the AI era calls for.',
    full: ``,
    name: 'Seungkyu Park',
    title: 'Applied AI Engineer, Kakao Entertainment',
  },
  {
    quote: 'Fast, thoughtful, and genuinely fun to work with. The onboarding redesign moved our core metric.',
    name: 'Sam Choi',
    title: 'Founder, Orbit',
  },
  {
    quote: 'Explains design decisions in a way engineers love. Handoffs were the smoothest I have seen.',
    name: 'Riley Jung',
    title: 'Senior Frontend Engineer',
  },
  {
    quote: 'Details, details, details — and somehow still on time.',
    name: 'Taylor Han',
    title: 'Product Manager',
  },
];

// "Worked with" 로고 띠에 보일 이름
window.CLIENTS = ['Pulse', 'Atlas', 'Nook Press', 'Orbit', 'Studio Hue', 'Kite', 'Mono Labs', 'Field'];
