//  HAMBURGER
function showMenu() {
    var m=document.querySelector('.menu');
    // console.log(m)
    // m.classList.add('smenu');
    m.style.right="0%"
    let contact=document.getElementById('contact_p')
    contact.style.display = "block"
}
function clearMenu() {
   console.log('ji');
    var m=document.querySelector('.menu');
    // m.classList.remove('smenu');
    m.style.right="-100%"
    let contact=document.getElementById('contact_p')
    contact.style.display = "none"
}

// Send contact form data
function contactForm(e) {
    
}

// nav menu drop-Down
// a=0
// function course() {
//  if(a==0){
//     let drop=document.querySelector('.course-drop');
//    drop.style.display='grid';
//    a=a+1
//  }
//  else{
//     let drop=document.querySelector('.course-drop');
//  drop.style.display='none';
//  a=0    
//  }
// }
// function country() {
//  if(a==0){
//     let drop=document.querySelector('.country-drop');
//  drop.style.display='grid';
//  a=a+1
//  }
//  else{
//     let drop=document.querySelector('.country-drop');
//  drop.style.display='none';
//  a=0    
//  }
// }
// function abroad() {
//  if(a==0){
//     let drop=document.querySelector('.abroad-drop');
//  drop.style.display='grid';
//  a=a+1
//  }
//  else{
//     let drop=document.querySelector('.abroad-drop');
//  drop.style.display='none';
//  a=0    
//  }
// }
// function india() {
//  if(a==0){
//     let drop=document.querySelector('.india-drop');
//  drop.style.display='grid';
//  a=a+1
//  }
//  else{
//     let drop=document.querySelector('.india-drop');
//  drop.style.display='none';
//  a=0    
//  }

// }

// drop down
let ulList=Array.from(document.querySelectorAll('.drop-ul'))

let a=0
function drop(e){
    console.log('hii')
   let currentLi= e.currentTarget
   // let currentUl=currentLi.querySelector('.drop-ul')
//    console.log(currentLi.lastElementChild)
//    console.log(currentLi.querySelectorAll(':nth-child(2)'))
   let icon=currentLi.firstElementChild.nextElementSibling
   if (currentLi.getAttribute('data-count')=='0') {
    console.log(currentLi)
    currentLi.lastElementChild.style.display="grid"
    icon.style.transform='rotate(180deg)'
    currentLi.setAttribute('data-count','1')
   }
   else{
    console.log(currentLi)
    currentLi.lastElementChild.style.display="none"
    icon.style.transform='rotateY(0deg)'
    currentLi.setAttribute('data-count','0')
   }
}

const onscrollFunc = () => {
    document.querySelectorAll('.desableOnscroll').forEach((ele) => {
        ele.style.display = 'none'
    })
}

const Showfunc1 = () => {
    console.log('hiii')
    document.querySelectorAll('.desableOnscroll1').forEach((ele) => {
        ele.style.display = 'block'
    })
}