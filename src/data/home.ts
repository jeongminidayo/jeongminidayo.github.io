// 첫 화면과 소개 화면에서 관리하는 문구와 스위치를 한곳에 모았다.
// 소속·직함·출강 횟수는 `showCareerMeta` 하나로 사이트 전체에서 켜고 끈다.
export const showCareerMeta = true;
// 온라인 설 장터 「복작복작」 노출 스위치. 열리기 전에는 false로 두고 화면·목록·빌드에서 모두 숨긴다.
export const showSeolMarket = false;

export const GUMROAD = 'https://minglemin.gumroad.com/l/axolotls-workday';
export const HAEUSO = 'https://sansokhaeuso.com/';
export const CARDNEWS = 'https://www.instagram.com/mingindeyo.ai/';
export const CLIP = 'https://clip.naver.com/@ming_indeyo';

/** 소개 화면 이름 아래 한 줄 소개(사실 중심)와 사이트 공통 역할 표기 */
export const introLine = '기업·기관 AI 실무 교육에 참여하고, SNS 마케팅 콘텐츠와 웹·출판물을 기획·제작합니다.';
export const introLineNoCareer = 'SNS 마케팅 콘텐츠와 웹사이트·출판물을 기획·제작합니다.';
export const homeRoleLine = 'AI 실무 교육 · 콘텐츠 마케팅 · 웹·출판';
export const homeRoleLineNoCareer = '콘텐츠 마케팅 · 웹·출판 제작';

/** 맨 위 한 줄 알림. 비우려면 null. */
export const strip: { href: string; title: string; text: string; go: string } | null = {
  href: '/works/산속해우소/',
  title: '산속 해우소 운영 중',
  text: '마음에 담아 둔 일을 한지에 적고 촛불에 태워 보내는 웹사이트입니다',
  go: '자세히 보기',
};

/** 메뉴 옆 꼬리표 링크. 설 장터는 showSeolMarket가 true일 때만 노출한다. */
export const quick = [
  { tag: 'NEW', label: '산속 해우소', href: '/works/산속해우소/', dark: true },
  ...(showSeolMarket ? [{ tag: '장터', label: '설 장터', href: '/works/설장터-복작복작/', dark: false }] : []),
  { tag: 'PDF', label: '컬러링북', href: '/works/컬러링북-아홀로틀/', dark: false },
  { tag: 'AI', label: '카드뉴스', href: '/works/?k=%EC%B9%B4%EB%93%9C%EB%89%B4%EC%8A%A4', dark: false },
];

/** 큰 배너. 그림은 public/home/<id>-pc.jpg(2448×904)와 <id>-ph.jpg(1074×760), 글자는 진짜 글자다.
 * 배너 1은 하는 일 전체, 배너 2~4는 하는 일 세 갈래(AI 실무 교육 · 콘텐츠·SNS 마케팅 · 웹·출판 제작)에 하나씩 맞춘다. */
export const banners: {
  id: string;
  href: string;
  small: string;
  smallNoCareer?: string;
  big: string;
  tint: string;
  shadow: string;
}[] = [
  {
    id: 'b1',
    href: '/about/',
    small: '출강 {강의 횟수}회 · 누적 조회수 130만+',
    smallNoCareer: '누적 조회수 130만+ · 웹·출판',
    big: 'AI 실무 교육부터\n콘텐츠·웹·출판까지',
    tint: '#dcebff',
    shadow: '0 1px 10px rgba(6, 40, 140, .38)',
  },
  {
    id: 'b4',
    href: '/lectures/',
    small: 'AI 실무 교육 · 출강 {강의 횟수}회',
    smallNoCareer: 'AI 실무 교육',
    big: '문서·PPT 제작과\n업무 자동화 실습',
    tint: '#e8e6ff',
    shadow: '0 1px 10px rgba(30, 24, 120, .4)',
  },
  {
    id: 'b-sns',
    href: '/works/?k=%EC%B9%B4%EB%93%9C%EB%89%B4%EC%8A%A4',
    small: '콘텐츠·SNS 마케팅',
    big: '누적 조회수 130만+\nSNS 콘텐츠·카드뉴스',
    tint: '#cbe8ff',
    shadow: '0 2px 14px rgba(5, 19, 56, .5)',
  },
  {
    id: 'b2',
    href: '/works/',
    small: '웹·출판 제작',
    big: '산속 해우소 운영,\n컬러링북 출간·판매',
    tint: '#ffdca6',
    shadow: '0 2px 14px rgba(4, 10, 28, .6)',
  },
];

/** 첫 화면 소개 카드의 실적 숫자. 창업 프로그램은 첫 화면에서 빼고 소개 화면 아래쪽에만 둔다. */
export const profileMetrics: { value: string; label: string; sub: string; career?: boolean }[] = [
  { value: '130만+', label: '나는 SOLO 누적 조회수', sub: 'SNS 마케팅 (2026)' },
  { value: '{강의 횟수}회', label: '기업·기관 출강', sub: '2026.08~, 튜터 참여 중심', career: true },
  { value: '웹·출판 2종', label: '공개 운영·판매 중', sub: '산속 해우소 · Axolotl’s Workday' },
];

/** 하는 일 세 갈래(같은 크기). 갈래마다 하는 일 한 줄 + 근거 하나 + 안쪽 링크. */
export const workAreas: {
  icon: string;
  title: string;
  summary: string;
  proof: string;
  proofNoCareer?: string;
  linkLabel: string;
  href: string;
}[] = [
  {
    icon: 'talk',
    title: 'AI 실무 교육',
    summary: '기업·기관 현장에서 문서·PPT 제작과 업무 자동화 실습 튜터·강사로 참여합니다.',
    proof: '기업·기관 출강 {강의 횟수}회 (2026.08~, 튜터 참여 중심)',
    proofNoCareer: '문서·PPT 제작 · 업무 자동화 실습',
    linkLabel: '강의 이력 보기',
    href: '/lectures/',
  },
  {
    icon: 'card',
    title: '콘텐츠·SNS 마케팅',
    summary: 'SNS 마케팅 콘텐츠를 제작하고, 실무에 바로 쓰는 AI 카드뉴스를 발행합니다.',
    proof: '나는 SOLO 누적 조회수 130만+ · AI 카드뉴스 {카드뉴스 수}편',
    linkLabel: '카드뉴스 보기',
    href: '/works/?k=%EC%B9%B4%EB%93%9C%EB%89%B4%EC%8A%A4',
  },
  {
    icon: 'web',
    title: '웹·출판 제작',
    summary: '웹사이트와 디지털·종이 출판물을 기획해 제작·운영합니다.',
    proof: '산속 해우소(운영 중) · Axolotl’s Workday(판매 중)',
    linkLabel: '대표 작업 보기',
    href: '/works/',
  },
];

/** 첫 화면에 작은 글씨 한 줄로 노출할 튜터 참여 기관 우선 순위(지난 강의 중 role === '튜터'만 실제 표에서 검증해 출력). */
export const tutorOrgPriority: string[] = [
  '카카오',
  'CJ그룹',
  '한화그룹',
  '신세계 그룹',
  '포스코 이앤씨',
  '제일기획',
  '신용보증기금',
  '국민건강보험공단',
  '패스트캠퍼스',
  '서강대학교',
];

/** 소개 화면 — 실적(세컨브레인 6_발행/프로필.md · 강의.md 기준) */
export const aboutResults: { label: string; value: string; career?: boolean }[] = [
  { label: 'SNS 마케팅', value: '나는 SOLO · 누적 조회수 130만+ (2026)' },
  {
    label: 'AI 실무 교육',
    value: '기업·기관 출강 {강의 횟수}회 (2026.08~, 튜터 {튜터 횟수}회 · 메인강사 {메인 횟수}회)',
    career: true,
  },
  {
    label: '웹·출판 제작',
    value: '산속 해우소 운영 중(sansokhaeuso.com) · Axolotl’s Workday 미국 아마존·검로드 판매 중',
  },
];

/** 소개 화면 — 경력(세컨브레인 6_발행/프로필.md 기준) */
export const aboutCareer: { period: string; label: string; value: string; career?: boolean }[] = [
  {
    period: '2026.08~',
    label: '소속',
    value: '[페이퍼로지](https://paperlogy.blog) · AI·AX 강사·튜터',
    career: true,
  },
  {
    period: '2026',
    label: 'SNS 마케팅',
    value: '나는 SOLO SNS 마케팅 콘텐츠 제작 (누적 조회수 130만+)',
  },
];

/** 소개 화면 — 사업 선정(이력 아래쪽에만 배치, 6_발행/프로필.md 기준) */
export const aboutPrograms: { period: string; value: string }[] = [
  { period: '2026.10~11', value: '한국청년기업가정신재단 시장 재검증 지원 프로그램 선정' },
  { period: '2025', value: '공공기술 기반 시장연계 창업탐색 지원사업(아이코어)' },
  { period: '2025', value: '창업중심대학 선정' },
];
