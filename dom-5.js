//a태그 요소를 선택: aElem.href
const aElem = document.querySelector("a");
//버튼 요소 선택
const naverBtn = document.querySelector(".btn-wrap>button:nth-child(1)");
naverBtn.onclick = ()=>{
    aElem.href = "https://naver.com";
}
const daumBtn = document.querySelector(".btn-wrap>button:nth-child(2)");
daumBtn.onclick = ()=>{
    aElem.href = "https://daum.net";
}
const googleBtn = document.querySelector(".btn-wrap>button:nth-child(3)");
googleBtn.onclick = ()=>{
    aElem.href = "https://google.com";
}