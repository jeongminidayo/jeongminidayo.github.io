// 첫 화면과 소개 화면에서 손으로 고치는 문구와 스위치를 한곳에 모았다.
// 소속·직함·출강 횟수는 아래 `showCareerMeta` 하나로 사이트 전체에서 한 번에 켜고 끈다.
export const showCareerMeta = true;

export const GUMROAD = 'https://minglemin.gumroad.com/l/axolotls-workday';
export const HAEUSO = 'https://sansokhaeuso.com/';
export const CARDNEWS = 'https://www.instagram.com/mingindeyo.ai/';
export const CLIP = 'https://clip.naver.com/@ming_indeyo';

/** 맨 위 한 줄 알림. 비우려면 null. */
export const strip: { href: string; title: string; text: string; go: string } | null = {
  href: '/works/산속해우소/',
  title: '산속 해우소가 문을 열었습니다',
  text: '마음에 담아 둔 일을 한지에 적고 촛불에 태워 보냅니다',
  go: '구경하기',
};

/** 메뉴 옆 꼬리표 링크 */
export const quick = [
  { tag: 'NEW', label: '산속 해우소', href: '/works/산속해우소/', dark: true },
  { tag: '준비 중', label: '설 장터', href: '/works/설장터-복작복작/', dark: false },
  { tag: 'PDF', label: '컬러링북', href: '/works/컬러링북-아홀로틀/', dark: false },
];

/** 큰 배너. 그림은 public/home/<id>-pc.jpg(2448×904)와 <id>-ph.jpg(1074×760), 글자는 진짜 글자다.
 * 물건이 주인공이 되게 쓰고, 누르면 사이트 안쪽 화면이 먼저 열린다. */
export const banners = [
  {
    id: 'b1',
    href: '/works/',
    small: '웹사이트 · 책 · 카드뉴스',
    big: '직접 기획해 완성한\n웹과 책을 모았습니다',
    tint: '#dcebff',
    shadow: '0 1px 10px rgba(6, 40, 140, .38)',
  },
  {
    id: 'b2',
    href: '/works/산속해우소/',
    small: '웹사이트 · 산속 해우소',
    big: '적고 태우면 남지 않는\n산속 해우소입니다',
    tint: '#ffdca6',
    shadow: '0 2px 14px rgba(4, 10, 28, .6)',
  },
  {
    id: 'b3',
    href: '/works/컬러링북-아홀로틀/',
    small: '컬러링북 · Axolotl’s Workday',
    big: '출근하기 싫은 하루를\n굵은 선으로 칠합니다',
    tint: '#fff3c9',
    shadow: '0 1px 10px rgba(140, 16, 60, .4)',
  },
  {
    id: 'b4',
    href: '/works/?k=%EC%B9%B4%EB%93%9C%EB%89%B4%EC%8A%A4',
    small: 'AI 카드뉴스 · @mingindeyo.ai',
    big: '당장 써 볼 AI 소식을\n한 편씩 정리합니다',
    tint: '#e8e6ff',
    shadow: '0 1px 10px rgba(30, 24, 120, .4)',
  },
];

/** 소개 카드의 이력 한 줄. career: true 항목은 showCareerMeta가 false일 때 함께 숨긴다. */
export const path: { year: string; label: string; career?: boolean }[] = [
  { year: '2025', label: '창업중심대학' },
  { year: '2025', label: '아이코어' },
  { year: '2026', label: '나는 SOLO 마케팅' },
  { year: '지금', label: '페이퍼로지 AI 강사', career: true },
];

/** 소개 카드의 성과 칸. `{강의 횟수}`는 강의 표에서 센 수로 바뀐다. */
export const honors: { b: string; s: string; career?: boolean }[] = [
  { b: '누적 조회수 130만+', s: '나는 SOLO 마케팅' },
  { b: '출강 {강의 횟수}회', s: '기업·기관, 2026년 8월부터', career: true },
  { b: '시장 재검증 선정', s: '한국청년기업가정신재단' },
  { b: '컬러링북 판매 중', s: 'Axolotl’s Workday' },
];

/** 소개 화면 연도별 이력(세컨브레인 6_발행/프로필.md 기준). career: true 항목은 showCareerMeta 하나로 켜고 끈다. */
export const aboutTimeline: { year: string; items: { label: string; value: string; career?: boolean }[] }[] = [
  {
    year: '2026',
    items: [
      { label: '소속', value: '[페이퍼로지](https://paperlogy.blog)', career: true },
      { label: 'AI 강의', value: 'AI·AX 강사 · 기업·기관 출강 {강의 횟수}회 (2026.08~)', career: true },
      { label: '사업 참여', value: '한국청년기업가정신재단 시장 재검증 지원 프로그램 선정 (2026.10~11)' },
      { label: 'SNS 마케팅', value: '나는 SOLO · 누적 조회수 130만+ (2026)' },
    ],
  },
  {
    year: '2025',
    items: [
      { label: '사업 참여', value: '창업중심대학 선정 (2025)' },
      { label: '사업 참여', value: '공공기술 기반 시장연계 창업탐색 지원사업(아이코어) (2025)' },
    ],
  },
];

/** 컬러링북 줄. 누르면 컬러링북 안쪽 화면이 먼저 열린다. 그림은 public/home/ */
export const book = {
  href: '/works/컬러링북-아홀로틀/',
  title: '아홀로틀 컬러링북',
  lead: '출근하기 싫은 아홀로틀의 하루를 따라가며 칠합니다',
  pages: [
    { img: '/home/book-1.jpg', k: '표지', t: 'Axolotl’s Workday' },
    { img: '/home/scene-01.jpg', k: '아침', t: '겨우 끈 알람' },
    { img: '/home/scene-02.jpg', k: '출근', t: '흔들리는 지하철' },
    { img: '/home/scene-05.jpg', k: '점심', t: '오늘은 뭐 먹지' },
    { img: '/home/scene-07.jpg', k: '퇴근', t: '우산 쓰고 걷는 길' },
    { img: '/home/scene-10.jpg', k: '밤', t: '잠옷 입고 이불 속' },
  ],
};
