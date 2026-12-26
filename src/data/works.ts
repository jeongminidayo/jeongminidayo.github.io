// 대표 작업 안쪽 화면 데이터(산속 해우소, Axolotl’s Workday 컬러링북, 개장 전 숨김 상태의 설 장터).
// 세컨브레인 기록과 실제 공개 화면에서 확인한 사실만 적는다.
// 설 장터 노출 여부는 home.ts의 showSeolMarket 스위치 하나로 제어한다.
import { HAEUSO, GUMROAD, showSeolMarket } from './home';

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
  date: string;
  cardDesc: string;
  cardTags: string[];
  cardVia: string;
  hero: {
    src: string;
    alt: string;
  };
  oneLine: string;
  overview: string[];
  role: {
    title: string;
    text: string;
  }[];
  built: {
    title: string;
    text: string;
  }[];
  result: string[];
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

const allFeaturedWorks: WorkDetail[] = [
  {
    slug: '산속해우소',
    title: '산속 해우소',
    shortTitle: '산속 해우소',
    kind: '웹사이트',
    status: '운영 중',
    date: '2026-12-22',
    cardDesc: '기획·네이밍과 공개 운영을 맡아, 기록이 남지 않는 웹 서비스(sansokhaeuso.com)를 출시·운영하고 있습니다.',
    cardTags: ['운영 중', '웹사이트'],
    cardVia: '자세히 보기',
    hero: {
      src: '/works/haeuso-hero.jpg',
      alt: '눈 덮인 산길 끝에 불빛이 켜진 산속 해우소 전경',
    },
    oneLine: '마음에 담아 둔 일을 한지에 적고 촛불에 태워 보내는 비저장 웹 서비스입니다.',
    overview: [
      '「근심을 푸는 곳」이라는 뜻의 해우소를 이름으로 정하고, 별도 가입이나 로그인 없이 모바일과 컴퓨터 브라우저에서 바로 이용할 수 있게 구성한 웹사이트입니다.',
      '사용자가 적은 글은 기기나 서버 어디에도 저장되지 않으며, 촛불에 태우는 장면으로 화면에서 완전히 사라집니다.',
    ],
    role: [
      {
        title: '콘셉트 기획',
        text: '화면을 밀어 들어가 한지에 글을 적고 촛불에 태워 끝내는 이용 흐름을 기획하고, 종교적 표현을 배제한 방향을 정했습니다.',
      },
      {
        title: '네이밍·시각 방향 선정',
        text: '「산속 해우소」 이름을 확정하고, 여러 화풍 시안을 비교해 눈 덮인 산길과 한옥 방 안 구성을 최종 선정했습니다.',
      },
      {
        title: '도메인 등록·공개 운영',
        text: 'sansokhaeuso.com 도메인을 등록해 공개하고, 연말 한정 안내에서 상시 운영으로 전환해 화면 문구를 정비했습니다.',
      },
    ],
    built: [
      {
        title: '눈 쌓인 산길 진입 화면',
        text: '첫 화면을 위로 밀면 돌계단을 올라 한옥 방 안으로 이어지는 영상 전환을 적용했습니다.',
      },
      {
        title: '한지 입력 화면',
        text: '촛불 앞 한지에 최대 500자까지 적을 수 있게 구성했습니다.',
      },
      {
        title: '촛불 소각 연출',
        text: '「촛불에 태우기」를 누르면 적은 종이가 불꽃에 타서 사라지는 화면으로 마무리됩니다.',
      },
      {
        title: '비저장 구조',
        text: '입력한 내용은 기기 저장소나 서버에 남지 않고 화면 밖으로 전송되지 않습니다.',
      },
    ],
    result: [
      '2026년 12월 22일 sansokhaeuso.com으로 공개해 상시 운영 중입니다. 모바일과 컴퓨터 브라우저 모두에서 별도 가입 없이 바로 이용할 수 있습니다.',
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
    status: '개장 준비',
    date: '2026-12-26',
    cardDesc: '조선 장터 골목 콘셉트 기획과 화면 구성을 맡아 제작한 온라인 설 선물 장터입니다.',
    cardTags: ['개장 준비', '웹사이트'],
    cardVia: '자세히 보기',
    hero: {
      src: '/works/bokjak-hero.jpg',
      alt: '한복을 입은 인형들이 나무 좌판 사이를 걷는 온라인 설 장터 복작복작 골목',
    },
    oneLine: '인형을 골라 조선 장터 골목을 걸으며 설 선물 가게를 구경하는 온라인 설 장터입니다.',
    overview: [
      '명절 선물을 판매하는 소상공인 가게를 조선 장터 골목 한곳에 모으고, 방문자가 직접 걸어 다니며 가게를 둘러볼 수 있게 기획한 웹사이트입니다.',
    ],
    role: [
      {
        title: '콘셉트·동선 기획',
        text: '인형 선택, 골목 이동, 가게 구경, 주막·윷놀이·새해 운세까지 장터 구성을 기획했습니다.',
      },
      {
        title: '운영 정책 설계',
        text: '가게 등록 자릿값 무료 원칙과 주문·결제·배송의 각 가게 직접 처리 기준을 정했습니다.',
      },
    ],
    built: [
      {
        title: '인형 선택·골목 이동',
        text: '여섯 인형 가운데 하나를 골라 바닥을 누르며 장터 골목을 걷는 화면을 구현했습니다.',
      },
      {
        title: '가게 구경과 외부 판매처 연결',
        text: '매대를 눌러 상품을 확인하고, 각 가게의 판매처로 이동할 수 있게 연결했습니다.',
      },
      {
        title: '사장님 가게 등록',
        text: '별도 가입 절차 없이 가게 이름·연락처·상품 정보를 입력해 자리를 열 수 있게 구성했습니다.',
      },
      {
        title: '주막·윷놀이·새해 운세',
        text: '물건을 사지 않아도 주막, 윷 한 판, 새해 운세 뽑기를 이용할 수 있게 넣었습니다.',
      },
    ],
    result: [
      '개장 전 검수 단계이며, 공개 시점에 맞춰 주소를 연결할 예정입니다.',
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
        caption: '주막 평상에 앉아 국밥과 식혜를 받는 화면입니다.',
      },
      {
        src: '/works/bokjak-04-yut.jpg',
        alt: '장터 마당에서 윷을 던지는 윷 한 판 화면',
        caption: '골목 안쪽 마당에서 윷을 던지는 화면입니다.',
      },
      {
        src: '/works/bokjak-05-luck.jpg',
        alt: '골목 끝 캡슐 뽑기 기계에서 새해 운세를 뽑는 화면',
        caption: '골목 끝에서 생년월일을 넣고 새해 운세를 뽑는 화면입니다.',
      },
    ],
    cta: {
      label: '제작 과정 영상 보기',
      href: 'https://www.instagram.com/reel/DhaIICFuTSj/',
      external: true,
      note: '화면 속 가게는 예시 가게입니다.',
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
    cardDesc: '주제 선정·장면 구성과 출간 등록을 맡아, 미국 아마존 종이책(28쪽)과 검로드 디지털판(PDF·PNG)을 출시했습니다.',
    cardTags: ['판매 중', 'PDF·PNG', '종이책'],
    cardVia: '자세히 보기',
    hero: {
      src: '/attachments/%EB%A7%8C%EB%93%A0%EA%B2%83-%EC%BB%AC%EB%9F%AC%EB%A7%81%EB%B6%81.jpg',
      alt: '분홍 바탕 위에 펼쳐진 아홀로틀 컬러링북 흑백 도안과 채색 예시',
    },
    oneLine: '아침 7시 알람부터 잠옷 입는 밤까지, 출근하기 싫은 아홀로틀의 하루 열 장면을 굵은 선으로 담은 어른용 컬러링북입니다.',
    overview: [
      '직장인의 하루 일과를 아홀로틀 캐릭터에 얹어 굵은 선 도안 10장으로 엮은 어른용 컬러링북입니다.',
      '미국 아마존 종이책(페이퍼백)과 아이패드·가정용 인쇄 겸용 검로드 디지털판 두 형식으로 출간했습니다.',
    ],
    role: [
      {
        title: '주제·콘셉트 기획',
        text: '아홀로틀 주제와 직장인 하루 콘셉트를 확정하고, 7시 알람·점심 메뉴 고민·컴퓨터 딴짓 등 열 장면을 선정했습니다.',
      },
      {
        title: '표지·도안 디렉팅',
        text: '작가명 Mingindeyo를 정하고, 표지 구도·배경 색감·넥타이 디테일과 속지 캐릭터 통일감을 검수·결정했습니다.',
      },
      {
        title: '출간 등록·유통 설정',
        text: '미국 아마존 KDP(본인 확인·세금 양식·ISBN·가격 $7.99)와 검로드 디지털판($2.99) 등록·출시를 진행했습니다.',
      },
    ],
    built: [
      {
        title: '직장인 하루 열 장면',
        text: '7시 알람, 흔들리는 지하철, 커피 출근, 노트북 앞 멍때리기, 점심 고민, 몰래 쇼핑, 비 오는 퇴근길, 장 보기, 혼자 영화, 잠옷까지 10장면으로 구성했습니다.',
      },
      {
        title: '미국 아마존 종이책 ($7.99)',
        text: '8.5×11인치 28쪽 페이퍼백으로 제작하고, 뒷면을 비운 단면 인쇄로 마커 번짐을 막았습니다.',
      },
      {
        title: '검로드 디지털판 ($2.99)',
        text: '15쪽 PDF(표지·사용 안내·색 견본 쪽·도안 10장·마무리 쪽, US Letter 8.5×11인치)와 300dpi PNG 10장을 함께 제공합니다.',
      },
      {
        title: '아이패드·인쇄 겸용',
        text: '굿노트·노타빌리티·프로크리에이트에서 채색하거나 가정용 프린터로 A4·US Letter 용지에 출력해 사용할 수 있습니다.',
      },
    ],
    result: [
      '2026년 12월 작가명 Mingindeyo로 미국 아마존 종이책($7.99)과 검로드 디지털판($2.99)을 출간했습니다. 디지털판은 검로드에서 판매 중입니다.',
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

export const featuredWorks: WorkDetail[] = allFeaturedWorks.filter(
  (w) => showSeolMarket || w.slug !== '설장터-복작복작',
);
export const featuredBySlug = new Map(featuredWorks.map((w) => [w.slug, w]));
export const isFeaturedSlug = (slug: string) => featuredBySlug.has(slug);
