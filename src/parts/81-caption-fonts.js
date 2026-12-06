// 분류: 자막 글꼴 10
// 공모전·영상 자막에 무료로 쓸 수 있는 한글 글꼴(모두 SIL OFL 1.1). 라이선스 근거와 확인일은 docs/자막-글꼴.md.
// 카드마다 글꼴 CSS를 <link>로 불러온다(인터넷 연결 필요). 영상 편집기에서 쓰려면 같은 글꼴을 내려받아 설치한다.
(() => {
const GF = fam => `https://fonts.googleapis.com/css2?family=${fam}&display=swap`;
const PRETENDARD = "https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-dynamic-subset.min.css";
const OFL = "SIL OFL 1.1 · 영상 자막·상업 사용 가능 · 글꼴 파일 판매 금지";
const scene = id => `.mk-${id} { position: relative; width: 224px; height: 126px; border-radius: 10px; overflow: hidden; background: radial-gradient(circle at 70% 30%, #5B6C8F 0, transparent 55%), linear-gradient(160deg, #2B3550, #12161F 70%); }
.mk-${id} p { position: absolute; left: 0; right: 0; bottom: 12px; margin: 0; padding: 0 8px; text-align: center; color: #fff; text-shadow: -1.5px -1.5px 0 #000, 1.5px -1.5px 0 #000, -1.5px 1.5px 0 #000, 1.5px 1.5px 0 #000, 0 2px 4px rgba(0, 0, 0, .6); animation: mk-${id} 3s ease-out infinite; }
.mk-${id} small { position: absolute; top: 8px; left: 10px; color: rgba(255, 255, 255, .7); font: 600 10px/1 system-ui, sans-serif; letter-spacing: .04em; }
@keyframes mk-${id} { 0% { opacity: 0; transform: translateY(5px); } 10%, 88% { opacity: 1; transform: none; } 100% { opacity: 0; } }`;
const F = [
  // id, 이름, 쓰임, CSS 주소, font 값, 예시 문장
  ["cf-pretendard", "Pretendard", "기본 자막·설명 자막, 가장 무난함", PRETENDARD, "600 14px/1.35 Pretendard, 'Pretendard Variable', system-ui, sans-serif", "홍수 지도를 만들어 볼게요"],
  ["cf-noto", "Noto Sans KR", "기본 자막, 다국어 영상", GF("Noto+Sans+KR:wght@500;700"), "700 14px/1.35 'Noto Sans KR', sans-serif", "계약서를 다시 확인해 주세요"],
  ["cf-nanumgothic", "나눔고딕", "발표·교육 영상", GF("Nanum+Gothic:wght@700;800"), "800 14px/1.35 'Nanum Gothic', sans-serif", "먼저 데이터를 불러옵니다"],
  ["cf-gothica1", "Gothic A1", "정보 전달, 깔끔한 쇼츠", GF("Gothic+A1:wght@700;800"), "800 14px/1.35 'Gothic A1', sans-serif", "핵심만 3가지로 정리했어요"],
  ["cf-blackhan", "검은고딕(Black Han Sans)", "썸네일·제목·강조 자막", GF("Black+Han+Sans"), "400 22px/1.15 'Black Han Sans', sans-serif", "마감 1시간 전"],
  ["cf-dohyeon", "도현(Do Hyeon)", "예능·리액션 자막", GF("Do+Hyeon"), "400 20px/1.2 'Do Hyeon', sans-serif", "이게 된다고?!"],
  ["cf-jua", "주아(Jua)", "귀여운 브이로그·홍보 영상", GF("Jua"), "400 19px/1.25 'Jua', sans-serif", "같이 해 볼까요?"],
  ["cf-dongle", "동글(Dongle)", "말랑한 일상 자막", GF("Dongle:wght@700"), "700 26px/1 'Dongle', sans-serif", "오늘도 수고했어요"],
  ["cf-gowun", "고운돋움(Gowun Dodum)", "잔잔한 인터뷰·내레이션", GF("Gowun+Dodum"), "400 15px/1.35 'Gowun Dodum', sans-serif", "그날 물이 무릎까지 찼어요"],
  ["cf-pen", "나눔손글씨 펜(Nanum Pen Script)", "속마음·메모 느낌 자막", GF("Nanum+Pen+Script"), "400 24px/1.1 'Nanum Pen Script', cursive", "이건 꼭 기억해 두기"],
];
M.push(...F.map(([id, name, use, href, font, text]) => ({
  id, cat: "자막 글꼴", name, use, meta: OFL,
  html: `<link rel="stylesheet" href="${href}"><div class="mk-${id}"><small>${name}</small><p>${text}</p></div>`,
  css: `${scene(id)}
.mk-${id} p { font: ${font}; }`,
})));
})();
