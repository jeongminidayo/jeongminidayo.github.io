# 이정민 홈페이지

https://minglemin01.com — 이정민 개인 사이트. 만든 것, 글, 강의 이력, 소개와 연락처.

## 내용은 여기서 고치지 않는다

`content/`와 `public/attachments/`는 세컨브레인의 `6_발행/` 폴더에서 자동으로 옮겨 온 것이다.
세컨브레인에서 `공개: true`를 붙인 노트만 넘어온다. 글을 쓰거나 고칠 때는 세컨브레인에서 한다.

```
세컨브레인 6_발행/ 에 적고 올린다
  → 세컨브레인 저장소의 액션이 scripts/export.mjs로 공개분만 이 저장소 content/에 넣는다
  → 이 저장소의 액션이 사이트를 만들어 GitHub Pages에 띄운다
```

## 맥에서 돌려 보기

```
npm install
npm run sync          # 세컨브레인(~/SecondBrain/6_발행)에서 내용 가져오기
npm run sync:sample   # 예시 글 묶음(fixtures/)으로 채우기 — 화면 확인용
npm run build         # 사이트 만들기 + 검색 색인
npm run preview       # 만든 사이트 띄우기
```

## 구조

- `src/layouts/Site.astro` — 모든 화면의 틀(알림 띠·머리·메뉴·발, 통계와 검색엔진 정보)
- `src/data/home.ts` — 첫 화면에서 손으로 고치는 문구와 배너 네 장
- `src/components/` — 유리 아이콘·카드·거르기 단추
- `src/scripts/` — 배너 넘김, 거르기
- `src/styles/site.css` — 사이트 모양 전부(관리자 화면만 `global.css`)
- `src/pages/` — 주소별 페이지. 글 한 편은 `posts/[slug].astro`
- `src/pages/admin.astro` — 관리자 화면(/admin). 깃허브 열쇠로 로그인해 글·강의·프로필·연락처·자료를 폼으로 고친다. 저장하면 세컨브레인 저장소의 `6_발행`에 적힌다
- `scripts/export.mjs` — 세컨브레인 → `content/` 옮기기 (공개 표시 확인, 옵시디언 링크 바꾸기)
- `scripts/vault-workflow.yml` — 세컨브레인 저장소에 넣는 액션 원본
