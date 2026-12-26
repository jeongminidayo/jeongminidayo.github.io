// 만든 것 안쪽 화면 데이터(산속 해우소, 온라인 설 장터 「복작복작」, 아홀로틀 컬러링북).
// 세컨브레인 8_아이디어의 정민 말과 실제 화면에서 확인한 사실만 적었다.
// 정민이 직접 쓰지 않은 제작 이유는 지어내지 않고 placeholder로 비워 둔다.
import { HAEUSO, GUMROAD } from './home';

export type WorkScene = {
  src: string;
  alt: string;
  caption: string;
};

export type WorkDetail = {
  slug: string;
  title: string;
  shortTitle: string;
  kind: string;
  status: string;
  wip?: boolean;
  date: string;
  cardDesc: string;
  cardTags: string[];
  cardVia: string;
  hero: {
    src: string;
    alt: string;
  };
  oneLine: string;
  why: {
    paragraphs: string[];
    placeholder?: string;
  };
  howHeading: string;
  features: {
    title: string;
    text: string;
  }[];
  sceneLayout: 'portrait' | 'wide' | 'page';
  scenes: WorkScene[];
  cta: {
    label: string;
    href: string;
    external: boolean;
    note?: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
    external: boolean;
  };
};

export const featuredWorks: WorkDetail[] = [
  {
    slug: '산속해우소',
    title: '산속 해우소',
    shortTitle: '산속 해우소',
    kind: '웹사이트',
    status: '운영 중',
    date: '2026-12-22',
    cardDesc: '마음에 담아 둔 일을 한지에 적고 촛불에 태워 보내는 웹사이트입니다.',
    cardTags: ['운영 중', '웹사이트'],
    cardVia: '자세히 보기',
    hero: {
      src: '/works/haeuso-hero.jpg',
      alt: '눈 덮인 산길 끝에 불빛이 켜진 산속 해우소 전경',
    },
    oneLine: '마음에 담아 둔 일을 한지에 적고 촛불에 태워 보내는 웹사이트입니다.',
    why: {
      paragraphs: [
        '온라인 설 장터를 준비하다 먼저 띄운 작은 공간입니다. 「근심을 푸는 곳」이라는 뜻의 해우소(解憂所)로 이름을 짓고, 연말 한정이 아니라 언제든 들어올 수 있게 열어 두었습니다.',
      ],
      placeholder: '정민 문장 자리 — 마음을 적고 태워 보내는 공간을 떠올린 개인적인 이유를 직접 채울 자리입니다.',
    },
    howHeading: '어떻게 쓰나',
    features: [
      {
        title: '눈 쌓인 산길 걷기',
        text: '첫 화면에서 위로 밀면 돌계단을 올라 방 안으로 들어갑니다.',
      },
      {
        title: '한지에 털어놓기',
        text: '촛불 앞 한지에 마음에 걸린 일을 최대 500자까지 적습니다.',
      },
      {
        title: '촛불에 태워 보내기',
        text: '「촛불에 태우기」를 누르면 적은 종이가 불꽃에 타서 사라집니다.',
      },
      {
        title: '남지 않는 구조',
        text: '적은 글은 기기나 서버에 저장되지 않고 화면 밖으로 나가지 않습니다.',
      },
    ],
    sceneLayout: 'portrait',
    scenes: [
      {
        src: '/works/haeuso-01-entry.jpg',
        alt: '눈 쌓인 돌계단과 불빛이 새어 나오는 산속 해우소 첫 화면',
        caption: '위로 밀어 돌계단을 걸어 올라가는 첫 화면입니다.',
      },
      {
        src: '/works/haeuso-02-room.jpg',
        alt: '소반 위에 촛불이 켜진 산속 해우소 방 안 화면',
        caption: '촛불이 켜진 방 안에서 「털어놓기」를 누릅니다.',
      },
      {
        src: '/works/haeuso-03-write.jpg',
        alt: '한지 입력 칸과 기록이 남지 않는다는 안내 문구',
        caption: '한지에 최대 500자까지 적으며, 적은 글은 어디에도 남지 않습니다.',
      },
      {
        src: '/works/haeuso-04-fire.jpg',
        alt: '글이 적힌 한지를 촛불에 태우는 장면',
        caption: '촛불에 종이가 타서 사라지는 장면입니다.',
      },
    ],
    cta: {
      label: '산속 해우소 들어가기',
      href: HAEUSO,
      external: true,
      note: '별도 가입 없이 모바일과 컴퓨터 브라우저에서 바로 쓸 수 있습니다.',
    },
  },
  {
    slug: '설장터-복작복작',
    title: '온라인 설 장터 「복작복작」',
    shortTitle: '온라인 설 장터',
    kind: '웹사이트',
    status: '만드는 중',
    wip: true,
    date: '2026-12-26',
    cardDesc: '인형을 골라 조선 장터 골목을 걸으며 설 선물 가게를 구경하는 장터입니다.',
    cardTags: ['설 장터', '웹사이트'],
    cardVia: '만드는 과정 보기',
    hero: {
      src: '/works/bokjak-hero.jpg',
      alt: '한복을 입은 인형들이 나무 좌판 사이를 걷는 온라인 설 장터 복작복작 골목',
    },
    oneLine: '인형을 골라 조선 장터 골목을 걸으며 설 선물 가게를 구경하는 온라인 설 장터입니다.',
    why: {
      paragraphs: [
        '설 무렵이면 스레드에 선물 파는 글이 많이 올라옵니다. 각 사장님이 장터 자리를 하나씩 맡아 가게를 열고, 그 가게들을 조선 장터 골목 한곳에 귀엽게 모아 보고 싶었습니다.',
        '사람들이 얼마나 찾아올지는 아직 모르지만, 직접 걸어 다니며 구경하는 재미가 있는 장터를 만들어 보는 중입니다.',
      ],
    },
    howHeading: '어떻게 쓰나 · 무엇이 들었나',
    features: [
      {
        title: '인형 골라 걷기',
        text: '선비·아씨·색동 아이·도령 등 여섯 인형 가운데 하나를 골라 바닥을 누르며 골목을 걷습니다.',
      },
      {
        title: '가게 구경과 엽전 놓기',
        text: '판대를 눌러 상품을 구경하고, 마음에 드는 가게에 엽전을 놓거나 사장님 판매처로 이동합니다.',
      },
      {
        title: '사장님 가게 열기',
        text: '설 선물을 팔거나 나누는 사장님이 빈 자리를 받아 자릿값 없이 가게를 열 수 있게 만들고 있습니다. 주문·결제·배송은 각 가게가 직접 맡습니다.',
      },
      {
        title: '주막·윷놀이·새해 운세',
        text: '물건을 사지 않아도 주막에서 국밥·식혜 한 상을 받거나 윷 한 판, 골목 끝 새해 운세 뽑기를 즐길 수 있습니다.',
      },
    ],
    sceneLayout: 'wide',
    scenes: [
      {
        src: '/works/bokjak-01-doll.jpg',
        alt: '장터에서 쓸 이름과 여섯 인형을 고르는 입장 화면',
        caption: '장터에서 쓸 이름을 적고 여섯 인형 중 하나를 고르는 입구입니다.',
      },
      {
        src: '/works/bokjak-03-jumak.jpg',
        alt: '평상에 앉아 국밥과 식혜를 즐기는 장터 주막 화면',
        caption: '물건을 사지 않아도 주막 평상에 앉아 국밥과 식혜를 받을 수 있습니다.',
      },
      {
        src: '/works/bokjak-04-yut.jpg',
        alt: '장터 마당에서 윷을 던지는 윷 한 판 화면',
        caption: '골목 안쪽 마당에서 윷을 던져 오늘의 운을 봅니다.',
      },
      {
        src: '/works/bokjak-05-luck.jpg',
        alt: '골목 끝 캡슐 뽑기 기계에서 새해 운세를 뽑는 화면',
        caption: '골목 끝에서 생년월일을 넣고 새해 운세를 뽑는 화면입니다.',
      },
    ],
    cta: {
      label: '만드는 과정 영상 보기',
      href: 'https://www.instagram.com/reel/DhaIICFuTSj/',
      external: true,
      note: '현재 만드는 중이며, 화면 속 가게는 시험용 예시 가게입니다.',
    },
    secondaryCta: {
      label: '입점·협업 문의',
      href: '/contact/',
      external: false,
    },
  },
  {
    slug: '컬러링북-아홀로틀',
    title: 'Axolotl’s Workday 컬러링북',
    shortTitle: '아홀로틀 컬러링북',
    kind: '컬러링북',
    status: '판매 중',
    date: '2026-12-21',
    cardDesc: '출근하기 싫은 아홀로틀의 하루 열 장면을 굵은 선으로 담은 컬러링북입니다.',
    cardTags: ['판매 중', 'PDF·PNG', '종이책'],
    cardVia: '자세히 보기',
    hero: {
      src: '/attachments/%EB%A7%8C%EB%93%A0%EA%B2%83-%EC%BB%AC%EB%9F%AC%EB%A7%81%EB%B6%81.jpg',
      alt: '분홍 바탕 위에 펼쳐진 아홀로틀 컬러링북 흑백 도안과 채색 예시',
    },
    oneLine: '아침 7시 알람부터 잠옷 입는 밤까지, 출근하기 싫은 아홀로틀의 하루를 굵은 선으로 담은 어른용 컬러링북입니다.',
    why: {
      paragraphs: [
        'AI 도구로 실제 판매할 수 있는 책을 한 권 끝까지 만들어 보자는 시험에서 시작했습니다. 넥타이를 맨 피곤한 직장인의 하루를 아홀로틀 캐릭터에 얹고, 점심 메뉴 고민이나 컴퓨터 앞 딴짓처럼 공감 가는 장면을 직접 골라 한 권으로 묶었습니다.',
      ],
    },
    howHeading: '무엇이 들었나 · 어떻게 쓰나',
    features: [
      {
        title: '직장인 하루 열 장면',
        text: '7시 알람, 흔들리는 지하철, 커피 출근, 노트북 앞 멍때리기, 점심 고민, 몰래 쇼핑, 비 오는 퇴근길, 장 보기, 혼자 영화, 잠옷까지 10장면이 들어 있습니다.',
      },
      {
        title: '디지털판 구성 (검로드 $2.99)',
        text: '15쪽 PDF 파일(표지·사용 안내·색 시험 쪽·컬러링 10장·마무리 쪽, US Letter 8.5×11인치)과 300dpi PNG 10장을 함께 내려받습니다.',
      },
      {
        title: '아이패드와 인쇄 겸용',
        text: '굿노트·노타빌리티·프로크리에이트에서 애플펜슬로 칠하거나, 가정용 프린터로 A4·US Letter 용지에 인쇄해 색연필·마커로 칠할 수 있습니다.',
      },
      {
        title: '미국 아마존 종이책판 ($7.99)',
        text: '미국 아마존에서 28쪽 페이퍼백(뒷면이 비어 있어 마커가 배어 나오지 않는 단면 인쇄)으로도 출간했습니다.',
      },
    ],
    sceneLayout: 'page',
    scenes: [
      {
        src: '/home/book-1.jpg',
        alt: 'Axolotl’s Workday 컬러링북 앞표지',
        caption: '표지 · Axolotl’s Workday',
      },
      {
        src: '/home/scene-01.jpg',
        alt: '침대에서 7시 알람을 끄는 아홀로틀 도안',
        caption: '아침 · 겨우 끈 알람',
      },
      {
        src: '/home/scene-02.jpg',
        alt: '지하철에 앉아 조는 아홀로틀 도안',
        caption: '출근 · 흔들리는 지하철',
      },
      {
        src: '/home/scene-05.jpg',
        alt: '점심 메뉴를 고민하는 아홀로틀 도안',
        caption: '점심 · 오늘은 뭐 먹지',
      },
      {
        src: '/home/scene-07.jpg',
        alt: '비 오는 날 우산을 쓰고 걷는 아홀로틀 도안',
        caption: '퇴근 · 우산 쓰고 걷는 길',
      },
      {
        src: '/home/scene-10.jpg',
        alt: '잠옷을 입고 이불 속에서 자는 아홀로틀 도안',
        caption: '밤 · 잠옷 입고 이불 속',
      },
    ],
    cta: {
      label: '검로드에서 디지털판 보기 ($2.99)',
      href: GUMROAD,
      external: true,
      note: '작가명 Mingindeyo로 검로드(디지털)와 미국 아마존(종이책)에 등록했습니다.',
    },
  },
];

export const featuredBySlug = new Map(featuredWorks.map((w) => [w.slug, w]));
export const isFeaturedSlug = (slug: string) => featuredBySlug.has(slug);
