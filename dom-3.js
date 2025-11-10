/**
 * 다음 버튼을 누르면 1->2->3->4->5
 * 5번에서 멈추도록
 * 변수 선언: count
 * 변수명: elem, e, $btn
 */
//전역변수 선언
let count = 1;
//1. 다음 버튼의 요소를 선택
const $nextBtn = document.querySelector(".next");
const $prevBtn = document.querySelector(".prev");
//실행 하자마자 이전버튼 비활성화 상태
$prevBtn.disabled = true;
const $img = document.querySelector('img');
//2. 다음 버튼을 클릭을 하면
$nextBtn.onclick = ()=>{
    //이전 버튼 활성화
    $prevBtn.disabled = false;
    //count값이 1씩 증가
    count++;
    //count값이 5보다 커지면 count = 5가 되어야 함.
    if( count >= 5 ){
        count=5;
        //더이상 다음 버튼이 눌리지 않게 disabled처리가 되어야 함.
        $nextBtn.disabled = true;
    }
    
    //이미지의 src속성을 변경
    $img.src = `./images/img-0${count}.png`;
}

//2. 이전 버튼을 클릭했을 때
$prevBtn.onclick = ()=>{
    //다음 버튼 활성화
    $nextBtn.disabled = false;
    count--;
    if( count <=1 ){
        count=1;
        $prevBtn.disabled = true;
    }
    $img.src = `./images/img-0${count}.png`;
}

// const btnrElem = document.querySelector(".next");
// const btnlElem = document.querySelector(".prev");
// const imgElem = document.querySelector("img");
// let count = 1;
// const handleClickr = () => {
//     count++;
//     if(count >= 6){
//         count=5;
//     }
//     imgElem.src = `./images/img-0${count}.png`;
// };
// btnrElem.onclick = handleClickr;
// const handleClickl =() => {
//     count--;
//     if(count <= 0){
//         count=1;
//     }
//     imgElem.src = `./images/img-0${count}.png`;
// }
// btnlElem.onclick = handleClickl