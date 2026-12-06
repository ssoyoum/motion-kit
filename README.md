# Motion Kit

프론트엔드에 바로 붙여 쓰는 애니메이션 348종. CSS 328종은 HTML과 CSS만, JS 20종은 라이브러리 없는 순수 자바스크립트를 함께 씁니다.

- 갤러리: https://ssoyoum.github.io/motion-kit/
- 하나씩 보기: [`motions/`](motions/) (모션마다 완성된 HTML 한 파일)
- 전체 목록: [`목록.txt`](목록.txt)

![Motion Kit 갤러리 화면](docs/gallery.png)

새로 넣은 분류(퇴장·흔들기·스크롤·호버 장식·마키·글로우·파티클)만 골라 본 화면:

![새 분류 모아 보기](docs/new-types.png)

영상(릴스·쇼츠·유튜브·발표 영상)에 얹는 **자막** 분류 13종: 기본 하단, 반투명 박스, 예능, 단어 하이라이트, 한 단어씩 크게, 타자, 형광펜, 이름표, 두 줄 번역, 말풍선, 상단 제목 바, 흔들림 강조, 네온.

![자막 분류](docs/captions.png)

자막 카드의 어두운 화면은 영상 대신 넣은 예시입니다. 실제로는 영상 위에 자막 요소만 `position: absolute`로 얹고, 화면을 그대로 녹화하거나 편집기에 투명 배경 오버레이로 넣어 씁니다.

**자막 글꼴** 분류 10종은 공모전·상업 영상에 무료로 쓸 수 있는 한글 글꼴(모두 SIL OFL 1.1)을 자막 모양으로 보여 줍니다. 자막 13종은 `--mk-cap-font` 변수로 글꼴을 바꿉니다. 라이선스 근거와 받는 곳은 [`docs/자막-글꼴.md`](docs/자막-글꼴.md)에 있습니다.

![자막 글꼴 분류](docs/caption-fonts.png)

## 참고한 저장소
별이 많은 모션 저장소에 있는데 이 키트에 없던 유형을 새 분류로 만들었습니다. 코드는 베끼지 않고 모두 새로 짰습니다. 별 개수는 2026-11-04 GitHub API 기준입니다.

| 저장소 | 별 | 가져온 유형 → 이 키트의 분류 |
|---|---|---|
| [animate.css](https://github.com/animate-css/animate.css) | 8.3만 | 나가기 계열(hinge·backOut·bounceOut·zoomOut·lightSpeedOut·rollOut·flipOut) → **퇴장** |
| [Hover.css](https://github.com/IanLunn/Hover) | 2.9만 | 테두리·그림자·말풍선·접힘·hang·skew → **호버 장식** |
| [AOS](https://github.com/michalsnik/aos) | 2.8만 | 스크롤 등장(fade-up·zoom·flip·slide) → **스크롤** (JS 없이 CSS `animation-timeline`) |
| [Magic UI](https://github.com/magicuidesign/magicui) | 2.3만 | 마키·테두리 빛·시머·유성우 → **마키·글로우·파티클** |
| [magic.css](https://github.com/miniMAC/magic) | 8.6천 | puffOut·vanish → **퇴장** |
| [CSShake](https://github.com/elrumordelaluz/csshake) | 4.9천 | 흔들기 종류(기본·약하게·세게·가로·세로·회전·crazy) → **흔들기** |

**스크롤** 분류는 CSS scroll-driven animation을 씁니다. 이를 지원하지 않는 브라우저에서는 움직임 없이 내용만 그대로 보입니다. 카드 안의 작은 상자를 스크롤하면 동작합니다.

| 분류 | 수 |
|---|---|
| 로딩 | 36 |
| 채팅 | 15 |
| 피드백 | 22 |
| 폼 | 7 |
| 버튼·호버 | 18 |
| 호버 장식 | 10 |
| 텍스트 | 28 |
| 주목 | 21 |
| 흔들기 | 9 |
| 전환 | 25 |
| 퇴장 | 10 |
| 스크롤 | 8 |
| 내비 | 6 |
| 아이콘 | 16 |
| 일러스트 | 13 |
| 차트 | 21 |
| 배경 | 15 |
| 3D | 10 |
| 마키 | 5 |
| 글로우 | 5 |
| 파티클 | 5 |
| 자막 | 13 |
| 자막 글꼴 | 10 |
| JS | 20 |

## 쓰는 법
1. 갤러리에서 고르고 **HTML+CSS 복사**를 누르거나, `motions/` 파일을 엽니다.
   - 카드 오른쪽 위 ★을 누르면 **★ 자주 쓰는 것** 필터에 모이고, 거기서 모은 것을 한 번에 복사할 수 있습니다. 목록은 브라우저에 저장됩니다.
2. `마우스를 올려 보세요`·`클릭해 보세요`가 붙은 항목은 실제 `:hover`·`:focus`로 동작합니다.
3. 색은 CSS 변수로 바꿉니다: `--mk-accent`, `--mk-ink`, `--mk-danger`, `--mk-success`, `--mk-warn` 등. 변수가 없으면 기본색이 들어갑니다.
4. 미리보기는 무한 반복입니다. 한 번만 재생하려면 `infinite`를 지웁니다.
5. **JS** 분류는 `HTML+CSS+JS 복사`로 `<script>`까지 함께 복사됩니다. 스크립트는 `.mk-<id>` 요소마다 따로 붙어서 한 페이지에 여러 개 써도 됩니다.
6. 실제 서비스에서는 `@media (prefers-reduced-motion: reduce)`로 끄는 것을 권합니다.

## 고치고 다시 만들기
기본 모션은 `src/motion-kit.html`의 `/*DATA*/ … /*END*/` 사이에, 추가 모션은 `src/parts/*.js`에 있습니다. 새 파트는 `node tools/check-part.js src/parts/<파일>.js`로 먼저 검사합니다. 고친 뒤:

```
node tools/build.js src/motion-kit.html .
```

`index.html`, `motions/`, `목록.txt`가 다시 만들어집니다.
