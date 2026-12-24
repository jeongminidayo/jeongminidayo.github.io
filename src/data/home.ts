// 첫 화면에서 손으로 고치는 것만 모았다: 맨 위 알림 띠, 배너, 꼬리표 링크, 이력 한 줄, 성과, 책 줄.
// 만든 것·글·강의·연락처는 세컨브레인 6_발행에서 저절로 온다. 여기엔 정민이 확인한 문구만 둔다.
const GUMROAD = 'https://minglemin.gumroad.com/l/axolotls-workday';
export const HAEUSO = 'https://sansokhaeuso.com/';
export const CARDNEWS = 'https://www.instagram.com/mingindeyo.ai/';
export const CLIP = 'https://clip.naver.com/@ming_indeyo';

/** 맨 위 한 줄 알림. 비우려면 null. */
export const strip: { href: string; title: string; text: string; go: string } | null = {
  href: HAEUSO, title: '산속 해우소가 문을 열었습니다', text: '마음의 짐은 여기 두고 가세요', go: '들어가 보기',
};

/** 메뉴 옆 꼬리표 링크 */
export const quick = [
  { tag: 'NEW', label: '산속 해우소', href: HAEUSO, dark: true },
  { tag: 'PDF', label: '컬러링북', href: GUMROAD, dark: false },
  { tag: '영상', label: '네이버 클립', href: CLIP, dark: false },
];

/** 큰 배너. 그림은 public/home/<id>-pc.jpg(2448×904)와 <id>-ph.jpg(1074×760), 글자는 그림이 아니라 진짜 글자다.
 * shadow는 글자 그림자 전체다: 밝은 그림은 0 1px 10px, 어두운 그림은 0 2px 14px(대표님 판과 같은 번짐), 색은 그림에 맞춘다. */
export const banners = [
  { id: 'b1', href: '/works/', small: '코드는 한 줄도 직접 쓰지 않았습니다', big: '말로 시켜서 만든 것들\n여기 모았습니다', tint: '#dcebff', shadow: '0 1px 10px rgba(6, 40, 140, .38)' },
  { id: 'b2', href: HAEUSO, small: '산속 해우소', big: '마음의 짐은\n여기 두고 가세요', tint: '#ffdca6', shadow: '0 2px 14px rgba(4, 10, 28, .6)' },
  { id: 'b3', href: GUMROAD, small: '아홀로틀 컬러링북', big: '아침 7시 알람부터\n잠옷 입을 때까지', tint: '#fff3c9', shadow: '0 1px 10px rgba(140, 16, 60, .4)' },
  { id: 'b4', href: CARDNEWS, small: '카드뉴스 @mingindeyo.ai', big: '바로 써먹는\nAI 소식만 고릅니다', tint: '#e8e6ff', shadow: '0 1px 10px rgba(30, 24, 120, .4)' },
];

/** 소개 카드의 이력 한 줄. 마지막 칸이 지금이다. */
export const path = [
  { year: '2025', label: '창업중심대학' },
  { year: '2025', label: '아이코어' },
  { year: '2026', label: '나는 SOLO 마케팅' },
  { year: '지금', label: '페이퍼로지 AI 강사' },
];

/** 소개 카드의 성과 네 칸. `{강의 횟수}`는 강의 표에서 센 수로 바뀐다. */
export const honors = [
  { b: '누적 조회수 130만+', s: '나는 SOLO 마케팅' },
  { b: '출강 {강의 횟수}회', s: '기업·기관, 2026년 8월부터' },
  { b: '시장 재검증 선정', s: '한국청년기업가정신재단' },
  { b: '컬러링북 판매 중', s: 'Axolotl’s Workday' },
];

/** 컬러링북 줄. 그림은 public/home/ */
export const book = {
  href: GUMROAD,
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
