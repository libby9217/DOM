/**
 * 반복을 이용해서 click 처리
 * class로 list의 백그라운드 컬러 변경
 */
const imgElem = document.querySelector("img");
const liElem = document.querySelectorAll("ul>li");
const numElem = document.querySelector("h1");
console.log(liElem[0]);
const init = ()=>{
    for(let i=1; i<6; i++){
        liElem[i-1].onclick = ()=>{
            imgElem.src = `./images/img-0${i}.png`;
            imgElem.alt = `${i}-이미지`;
            //h1태그 안의 텍스트콘텐츠 변경
            numElem.textContent = `${i}번 이미지`;
            //이전에 이미 show라는 클래스가 들어간 항목을 찾는다.
            const preElem = document.querySelector(".show");
            //첫번째 class show가 없을 경우 발생
            if(preElem){
                // preElem.className="";
                preElem.classList.remove("show");
            }
            // liElem[i-1].className = "show line";
            liElem[i-1].classList.add("show");
        }
    }
}
init();