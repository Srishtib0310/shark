
// let ulList=Array.from(document.querySelectorAll('.drop-ul'))

window.onscroll=function (){
    ulList.forEach((ele)=>{
        let currIcon=ele.previousElementSibling
        currIcon.style.transform='rotateY(0deg)'
        ele.parentElement.setAttribute('data-count','0')
        ele.style.display='none'
})
}


