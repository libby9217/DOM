const MAX_LEN = 10;
//요소선택
//p태그 요소
const pElem = document.querySelector('.product>p');
const minusElem = document.querySelector(".minus");
const plusElem = document.querySelector(".plus");
const imgElem = document.querySelectorAll("aside>img");

//처음값이 1이면 -버튼은 비활성화
minusElem.disabled = true;
//변수선언
let count = 1;
//+버튼을 눌렀을 때 p태그에 있는 숫자가 1씩 증가
plusElem.onclick = ()=>{
    minusElem.disabled = false;
    //1씩증가: count
    count++;
    pElem.textContent = (`${count}`);
    //count값이 증가되다가 MAX_LEN과 같다면 +버튼 비활성화
    if(count === MAX_LEN){
        plusElem.disabled = true;
    }
}
//-버튼을 누르면 count값이 1씩 감소
minusElem.onclick = ()=>{
    plusElem.disabled = false;
    count--;
    pElem.textContent = (`${count}`);
    if(count === 1){
        minusElem.disabled = true;
    }
}

/**
 * imgElem: img객체를 가지고 왔음.
 * imgElem은 배열: 0~2번까지 하나씩 읽어들여서 onclick처리
 */
for(let i=0; i<imgElem.length; i++){
    imgElem[i].onclick = ()=>{
        //1번 이미지의 src가 바뀌어야함.
        const elem = document.querySelector("main>img");
        elem.src = `./images/img-0${i+2}.png`;
        elem.setAttribute('src', `./images/img-0${i+2}.png`);
    }
}
/**
 * 상세설명보기 버튼을 누르면 아래 내용 보이기
 */
const detailBtn = document.querySelector("#detail>button");
const detailTxt = document.querySelector("#detail>.txt");

detailBtn.onclick = ()=>{
    // detailTxt.style.display = "block";
    detailTxt.classList.toggle("hide");
    //버튼에 글씨가 '상세설명보기'면 '상세설명닫기'로 변경,
    //'상세설명닫기'면 '상세설명보기'로 변경
    const btnTxt = detailBtn.textContent;
    if(btnTxt === "상세설명보기"){
        detailBtn.textContent = "상세설명닫기";
    } else{
        detailBtn.textContent = "상세설명보기";
    }
}