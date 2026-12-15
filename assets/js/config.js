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
    slug: 'setlog-effect-frames',
    title: 'Frame Effect Design',
    category: 'Design',
    year: 2026,
    client: 'Setlog',
    role: 'Effect Designer',
    tools: [], // 비공개
    summary: 'A collection of effect frames designed for Setlog.',
    cover: { bg: '#155DFD', fg: '#FFFFFF', pattern: 'rings', glyph: 'Fx' },
    image: 'assets/img/setlog/cover.mp4',
    fit: 'contain', // 카드에서 잘리지 않고 전체가 보이게
    fitBg: '#FFFFFF', // 남는 여백 색
    gallery: [
      'assets/img/setlog/1.mp4',
      'assets/img/setlog/2.mp4',
    ],
    galleryWide: true, // 갤러리를 한 줄에 하나씩 크게
    featured: true,
    sections: [
      { heading: 'Challenge', text: 'Create frames that people would genuinely enjoy using in a diary-style app built for sharing everyday moments.' },
      { heading: 'Approach', text: 'Using a range of tools, I designed effects that fit different moments and are fun to share with friends.' },
      { heading: 'Outcome', text: 'Used across the world via Setlog.' },
    ],
  },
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
    gallery: [
      'assets/img/hartz/1.jpg',
      'assets/img/hartz/2.jpg',
    ],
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
    featured: false,
    sections: [
      { heading: 'Challenge', text: 'Create a distinctive visual identity for KAYAJAM, Kakao’s employee baseball club, that captures the team’s spirit and fosters a sense of belonging among its members.' },
      { heading: 'Approach', text: 'Developed a recognisable logo and a cohesive visual identity inspired by baseball culture and team spirit. Using Adobe Illustrator and Photoshop, I extended the design across merchandise while maintaining visual consistency.' },
      { heading: 'Outcome', text: 'A unified visual identity and a collection of merchandise that express the club’s personality, translating its shared passion for baseball into tangible design assets.' },
    ],
  },
  {
    slug: 'nct-dream-candy',
    title: 'NCT DREAM — “Candy”',
    category: 'Creative Strategy',
    year: 2021,
    client: 'Interview proposal',
    role: 'Creative Strategy',
    tools: [],
    summary: 'An interview pitch built on one question: what does SM have that no other agency can? My answer was heritage, and a remake of H.O.T.’s “Candy” that stays true to the 90s.',
    cover: { bg: '#155DFD', fg: '#FFFFFF', pattern: 'stripes', glyph: '’96' },
    image: 'assets/img/candy/cover.jpg',
    credit: 'Images © SM Entertainment, NCT DREAM “Candy” (2022). Used for reference only.',
    gallery: [
      'assets/img/candy/1.jpg',
    ],
    sections: [
      { heading: 'Context', text: 'During an interview at SM Entertainment in May 2021, I was asked what project I would want to lead. Rather than pitching something any agency could do, I wanted to propose a project only SM could make.' },
      { heading: 'Insight', text: 'So I asked myself what SM owns that no other agency can ever have. My answer was heritage: decades of songs, artists and shared memories that shaped K-pop itself. Instead of following what other agencies were doing, SM could turn its own history into its strongest asset.' },
      { heading: 'Proposal', text: 'I suggested having NCT remake H.O.T.’s “Candy”. The key was not to reinterpret the song, but to keep the 90s original as intact as possible, so the remake would carry the original’s memories and charm into a new generation.' },
      { heading: 'What happened', text: 'In December 2022, SM released NCT DREAM’s “Candy”, with a music video that paid homage to the 90s original. This was SM’s own project and I take no credit for it. It was a lucky coincidence that we landed on the same idea, and it was warmly received by fans across generations.' },
      { heading: 'What I took from it', text: 'Seeing the same direction resonate so widely confirmed something I believe: the most powerful ideas often come from what a brand already owns. Whenever I start a project, I ask the same question: what can only this brand do?' },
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
    full: `Isabelle is a quick learner with a naturally inquisitive mind and a strong sense of curiosity. I have often seen her harness AI to develop creative solutions and produce innovative work. What I particularly appreciated was her willingness to share her knowledge and insights with others, creating a positive and collaborative environment. I believe she is exactly the kind of talent the AI era calls for.`,
    name: 'Seungkyu Park',
    title: 'Applied AI Engineer, Kakao Entertainment',
  },
];

// "Worked with" 로고 띠에 보일 이름
window.CLIENTS = ['Arohanui', 'Kayajam', 'Hartz'];
