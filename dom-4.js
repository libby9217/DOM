const liElem = document.querySelectorAll("ul>li");
const showImg = (num) => {
  //이미지 태그의 src경로를 바꿔야 함.
  //1. 요소를 가져오기
  const imgElem = document.querySelector("img");
  imgElem.src = `./images/img-0${num}.png`;
  //모든 li에서 백그라운들르 원상복귀
  for (let i = 0; i < liElem.length; i++) {
    liElem[i].style.backgroundColor = "#ddd";
  }
  //입력된 num-1의 list의 백그라운드를 바꿔야함.
  liElem[num - 1].style.backgroundColor = "#222";
};
const init = () => {
  liElem[0].style.backgroundColor = "#222";
};
init(); //처음 실행되는 함수
