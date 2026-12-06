// 분류: 자막 13
// 영상(릴스·쇼츠·유튜브·발표 영상)에 얹는 자막 스타일. 미리보기는 16:9 가짜 화면 위에 자막을 올렸다.
// 화면(.mk-cap-* 의 배경)은 예시일 뿐이니 실제로는 영상 위에 자막 요소만 position: absolute 로 얹어 쓴다.
(() => {
// 글꼴은 --mk-cap-font 하나로 바꾼다. 무료 글꼴은 '자막 글꼴' 분류와 docs/자막-글꼴.md 참고.
const FONT = "var(--mk-cap-font, system-ui, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif)";
// 영상 장면 대신 쓰는 어두운 배경. 테마와 상관없이 영상은 늘 어둡게 둔다.
const scene = (id, extra = "") => `.mk-${id} { position: relative; width: 224px; height: 126px; border-radius: 10px; overflow: hidden; background: radial-gradient(circle at 70% 30%, #5B6C8F 0, transparent 55%), linear-gradient(160deg, #2B3550, #12161F 70%); font-family: ${FONT}; ${extra}}`;
const OUT = "-1.5px -1.5px 0 #000, 1.5px -1.5px 0 #000, -1.5px 1.5px 0 #000, 1.5px 1.5px 0 #000, 0 2px 4px rgba(0, 0, 0, .6)";

M.push(
{ id: "cap-basic", cat: "자막", name: "기본 하단 자막", use: "유튜브·인터뷰·발표 영상", meta: "4s · 줄 바뀜 fade 0.3s · 흰 글자 + 검은 외곽선",
  html: `<div class="mk-cap-basic"><p><span>오늘은 홍수 지도를 만들어 볼게요</span><span>먼저 데이터를 불러옵니다</span></p></div>`,
  css: `${scene("cap-basic")}
.mk-cap-basic p { position: absolute; left: 0; right: 0; bottom: 12px; margin: 0; display: grid; text-align: center; }
.mk-cap-basic span { grid-area: 1 / 1; padding: 0 10px; color: #fff; font: 700 13px/1.35 ${FONT}; text-shadow: ${OUT}; opacity: 0; animation: mk-cap-basic 8s infinite; }
.mk-cap-basic span:nth-child(2) { animation-delay: 4s; }
@keyframes mk-cap-basic { 0% { opacity: 0; } 4%, 46% { opacity: 1; } 50%, 100% { opacity: 0; } }` },

{ id: "cap-box", cat: "자막", name: "반투명 박스 자막", use: "밝은 배경 영상, 가독성 우선", meta: "3s · 박스 폭이 글자에 맞춤 · rgba(0,0,0,.65)",
  html: `<div class="mk-cap-box"><p><span>배경이 밝아도 잘 읽혀요</span></p></div>`,
  css: `${scene("cap-box", "background: linear-gradient(160deg, #F3E9D2, #C9D6E3); ")}
.mk-cap-box p { position: absolute; left: 0; right: 0; bottom: 12px; margin: 0; text-align: center; }
.mk-cap-box span { display: inline-block; padding: 4px 10px; border-radius: 4px; background: rgba(0, 0, 0, .65); color: #fff; font: 600 13px/1.4 ${FONT}; animation: mk-cap-box 3s ease-out infinite; }
@keyframes mk-cap-box { 0% { opacity: 0; transform: translateY(6px); } 10%, 85% { opacity: 1; transform: none; } 100% { opacity: 0; } }` },

{ id: "cap-variety", cat: "자막", name: "예능 자막", use: "예능·브이로그 리액션", meta: "2.4s · 튕기며 등장 cubic-bezier(.34,1.56,.64,1) · 굵은 테두리",
  html: `<div class="mk-cap-variety"><b>이게 된다고?!</b></div>`,
  css: `${scene("cap-variety")}
.mk-cap-variety b { position: absolute; left: 50%; bottom: 14px; color: #FFE14D; font: 900 22px/1 ${FONT}; -webkit-text-stroke: 5px #1B1E26; paint-order: stroke fill; text-shadow: 0 4px 0 #1B1E26; white-space: nowrap; transform-origin: 50% 100%; animation: mk-cap-variety 2.4s cubic-bezier(.34, 1.56, .64, 1) infinite; }
@keyframes mk-cap-variety { 0% { transform: translateX(-50%) scale(.2) rotate(-8deg); opacity: 0; } 18%, 85% { transform: translateX(-50%) scale(1) rotate(-3deg); opacity: 1; } 100% { transform: translateX(-50%) scale(1) rotate(-3deg); opacity: 0; } }` },

{ id: "cap-karaoke", cat: "자막", name: "단어 하이라이트", use: "쇼츠·릴스 말하는 자막", meta: "단어당 0.5s · steps · 지금 단어만 색",
  html: `<div class="mk-cap-karaoke"><p><span>지금</span> <span>말하는</span> <span>단어만</span> <span>강조돼요</span></p></div>`,
  css: `${scene("cap-karaoke")}
.mk-cap-karaoke p { position: absolute; left: 0; right: 0; bottom: 16px; margin: 0; text-align: center; color: #fff; font: 800 15px/1.3 ${FONT}; text-shadow: ${OUT}; }
.mk-cap-karaoke span { display: inline-block; animation: mk-cap-karaoke 2.4s infinite; }
.mk-cap-karaoke span:nth-child(2) { animation-delay: .5s; }
.mk-cap-karaoke span:nth-child(3) { animation-delay: 1s; }
.mk-cap-karaoke span:nth-child(4) { animation-delay: 1.5s; }
@keyframes mk-cap-karaoke { 0%, 21% { color: #6CFF8F; transform: scale(1.12); } 22%, 100% { color: #fff; transform: none; } }` },

{ id: "cap-pop", cat: "자막", name: "한 단어씩 크게", use: "릴스 훅, 빠른 편집 영상", meta: "단어당 0.45s · scale 1.4→1 · 화면 가운데",
  html: `<div class="mk-cap-pop"><span>3초</span><span>만에</span><span>끝내는</span><span>방법</span></div>`,
  css: `${scene("cap-pop")}
.mk-cap-pop { display: grid; place-items: center; }
.mk-cap-pop span { grid-area: 1 / 1; color: #fff; font: 900 30px/1 ${FONT}; -webkit-text-stroke: 4px #000; paint-order: stroke fill; opacity: 0; animation: mk-cap-pop 1.8s infinite; }
.mk-cap-pop span:nth-child(2) { animation-delay: .45s; }
.mk-cap-pop span:nth-child(3) { animation-delay: .9s; color: #FFD43B; }
.mk-cap-pop span:nth-child(4) { animation-delay: 1.35s; }
@keyframes mk-cap-pop { 0% { opacity: 1; transform: scale(1.4); } 6% { transform: scale(1); } 24.9% { opacity: 1; } 25%, 100% { opacity: 0; } }` },

{ id: "cap-type", cat: "자막", name: "타자 자막", use: "튜토리얼, 생각·속마음 자막", meta: "3s · steps(14) · 커서 0.6s 깜빡",
  html: `<div class="mk-cap-type"><p><span>명령어를 입력해 볼까요?</span></p></div>`,
  css: `${scene("cap-type")}
.mk-cap-type p { position: absolute; left: 0; right: 0; bottom: 14px; margin: 0; text-align: center; }
.mk-cap-type span { display: inline-block; overflow: hidden; white-space: nowrap; vertical-align: bottom; max-width: 0; padding-right: 3px; border-right: 2px solid #fff; color: #fff; font: 600 13px/1.4 ui-monospace, Menlo, monospace; text-shadow: ${OUT}; animation: mk-cap-type 3s steps(14) infinite, mk-cap-type-c .6s step-end infinite; }
@keyframes mk-cap-type { 0% { max-width: 0; } 60%, 100% { max-width: 200px; } }
@keyframes mk-cap-type-c { 50% { border-color: transparent; } }` },

{ id: "cap-marker", cat: "자막", name: "형광펜 강조", use: "핵심 단어·숫자 강조", meta: "2.8s · background-size 0→100% · 0.4s 뒤",
  html: `<div class="mk-cap-marker"><p>비용이 <mark>절반으로</mark> 줄었어요</p></div>`,
  css: `${scene("cap-marker")}
.mk-cap-marker p { position: absolute; left: 0; right: 0; bottom: 14px; margin: 0; text-align: center; color: #fff; font: 800 15px/1.4 ${FONT}; text-shadow: 0 2px 4px rgba(0, 0, 0, .7); }
.mk-cap-marker mark { padding: 0 3px; color: #1B1E26; text-shadow: none; background: linear-gradient(#FFE14D, #FFE14D) left center / 0% 85% no-repeat; animation: mk-cap-marker 2.8s ease-out infinite; }
@keyframes mk-cap-marker { 0%, 14% { background-size: 0% 85%; color: #fff; } 32%, 100% { background-size: 100% 85%; color: #1B1E26; } }` },

{ id: "cap-lower", cat: "자막", name: "이름표(로어서드)", use: "인터뷰 인물 소개, 발표자 이름", meta: "4s · 막대 먼저 0.3s → 글자 미끄러짐",
  html: `<div class="mk-cap-lower"><div><b>박서연</b><small>수자원 엔지니어</small></div></div>`,
  css: `${scene("cap-lower")}
.mk-cap-lower div { position: absolute; left: 14px; bottom: 16px; padding: 5px 12px 5px 10px; border-left: 4px solid var(--mk-accent, #2F5BFF); background: rgba(12, 14, 20, .82); color: #fff; overflow: hidden; animation: mk-cap-lower 4s cubic-bezier(.2, .8, .2, 1) infinite; }
.mk-cap-lower b { display: block; font: 800 14px/1.25 ${FONT}; animation: mk-cap-lower-t 4s cubic-bezier(.2, .8, .2, 1) infinite; }
.mk-cap-lower small { display: block; color: #B9C0D0; font: 500 10.5px/1.3 ${FONT}; animation: mk-cap-lower-t 4s .08s cubic-bezier(.2, .8, .2, 1) infinite; }
@keyframes mk-cap-lower { 0% { clip-path: inset(0 100% 0 0); } 10%, 88% { clip-path: inset(0 0 0 0); } 96%, 100% { clip-path: inset(0 100% 0 0); } }
@keyframes mk-cap-lower-t { 0%, 6% { transform: translateX(-24px); opacity: 0; } 16%, 100% { transform: none; opacity: 1; } }` },

{ id: "cap-dual", cat: "자막", name: "두 줄 번역 자막", use: "다국어 영상, 원문 + 번역", meta: "3s · 원문 굵게 · 번역 작게 0.15s 뒤",
  html: `<div class="mk-cap-dual"><p><b>계약서를 다시 확인해 주세요</b><span>Please check the contract again</span></p></div>`,
  css: `${scene("cap-dual")}
.mk-cap-dual p { position: absolute; left: 0; right: 0; bottom: 10px; margin: 0; display: grid; gap: 2px; justify-items: center; text-align: center; }
.mk-cap-dual b, .mk-cap-dual span { animation: mk-cap-dual 3s ease-out infinite; }
.mk-cap-dual b { color: #fff; font: 700 13px/1.3 ${FONT}; text-shadow: ${OUT}; }
.mk-cap-dual span { color: #FFE58A; font: 500 11px/1.3 ${FONT}; text-shadow: 0 1px 3px #000; animation-delay: .15s; }
@keyframes mk-cap-dual { 0% { opacity: 0; transform: translateY(4px); } 10%, 88% { opacity: 1; transform: none; } 100% { opacity: 0; } }` },

{ id: "cap-bubble", cat: "자막", name: "말풍선 자막", use: "화자 구분, 대화 장면", meta: "3.2s · 꼬리 달린 풍선 · 좌우 번갈아",
  html: `<div class="mk-cap-bubble"><p class="l">월급이 아직 안 왔어요</p><p class="r">확인해 볼게요</p></div>`,
  css: `${scene("cap-bubble")}
.mk-cap-bubble p { position: absolute; bottom: 16px; margin: 0; white-space: nowrap; padding: 6px 10px; border-radius: 12px; font: 600 12px/1.35 ${FONT}; opacity: 0; animation: mk-cap-bubble 6.4s cubic-bezier(.34, 1.56, .64, 1) infinite; }
.mk-cap-bubble .l { left: 12px; background: #fff; color: #1B1E26; border-bottom-left-radius: 3px; transform-origin: 0 100%; }
.mk-cap-bubble .r { right: 12px; background: var(--mk-accent, #2F5BFF); color: #fff; border-bottom-right-radius: 3px; transform-origin: 100% 100%; animation-delay: 3.2s; }
@keyframes mk-cap-bubble { 0% { opacity: 0; transform: scale(.6); } 5%, 45% { opacity: 1; transform: none; } 50%, 100% { opacity: 0; transform: none; } }` },

{ id: "cap-title", cat: "자막", name: "상단 제목 바", use: "쇼츠 고정 제목, 영상 주제", meta: "3s · 위에서 내려옴 · 아래는 기본 자막과 함께",
  html: `<div class="mk-cap-title"><b>침수 위험 3분 정리</b><p>지하층부터 확인하세요</p></div>`,
  css: `${scene("cap-title")}
.mk-cap-title b { position: absolute; top: 10px; left: 50%; padding: 5px 12px; border-radius: 6px; background: #fff; color: #1B1E26; font: 900 14px/1.2 ${FONT}; white-space: nowrap; box-shadow: 0 3px 0 var(--mk-accent, #2F5BFF); animation: mk-cap-title 3s cubic-bezier(.2, .8, .2, 1) infinite; }
.mk-cap-title p { position: absolute; left: 0; right: 0; bottom: 12px; margin: 0; text-align: center; color: #fff; font: 700 12.5px/1.3 ${FONT}; text-shadow: ${OUT}; }
@keyframes mk-cap-title { 0% { transform: translate(-50%, -150%); } 15%, 100% { transform: translate(-50%, 0); } }` },

{ id: "cap-shake", cat: "자막", name: "흔들림 강조", use: "놀람·경고 리액션 자막", meta: "1.6s 중 0.4s만 흔듦 · ±3px · 빨간 글자",
  html: `<div class="mk-cap-shake"><b>마감 1시간 전!!</b></div>`,
  css: `${scene("cap-shake")}
.mk-cap-shake b { position: absolute; left: 50%; bottom: 16px; color: #FF4D55; font: 900 20px/1 ${FONT}; -webkit-text-stroke: 4px #fff; paint-order: stroke fill; white-space: nowrap; transform: translateX(-50%); animation: mk-cap-shake 1.6s infinite; }
@keyframes mk-cap-shake { 0%, 25%, 100% { transform: translateX(-50%); } 5% { transform: translate(calc(-50% - 3px), 1px) rotate(-2deg); } 10% { transform: translate(calc(-50% + 3px), -1px) rotate(2deg); } 15% { transform: translate(calc(-50% - 2px), 0) rotate(-1deg); } 20% { transform: translate(calc(-50% + 2px), 1px) rotate(1deg); } }` },

{ id: "cap-neon", cat: "자막", name: "네온 자막", use: "밤 장면, 음악·감성 영상", meta: "2s · ease-in-out · alternate · 글로우 3겹",
  html: `<div class="mk-cap-neon"><p>오늘 밤도 수고했어요</p></div>`,
  css: `${scene("cap-neon", "background: radial-gradient(circle at 30% 20%, #3A1F5C 0, transparent 60%), #0B0C14; ")}
.mk-cap-neon p { position: absolute; left: 0; right: 0; bottom: 14px; margin: 0; text-align: center; color: #FDF2FF; font: 700 15px/1.3 ${FONT}; animation: mk-cap-neon 2s ease-in-out infinite alternate; }
@keyframes mk-cap-neon { from { text-shadow: 0 0 2px #fff, 0 0 6px #FF4FD8, 0 0 12px #FF4FD8; } to { text-shadow: 0 0 2px #fff, 0 0 10px #FF4FD8, 0 0 22px #B44DFF; } }` }
);
})();
