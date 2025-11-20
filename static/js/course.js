// // var a=0;
// function course() {
//     if (a==0) {
//         var drop=document.querySelector(".course-li");
//         drop.style.display="block";
//         a=a+1
//     }
//     else{
//         var drop=document.querySelector(".course-li");
//         drop.style.display="none";
//         a=0
//     }
// }
// function country() {
//     if (a==0) {
//         var drop=document.querySelector(".country-li");
//         drop.style.display="block";
//         a=a+1
//     }
//     else{
//         var drop=document.querySelector(".country-li");
//         drop.style.display="none";
//         a=0
//     }
// }
// function budget() {
//     if (a==0) {
//         var drop=document.querySelector(".range-li");
//         drop.style.display="block";
//         a=a+1
//     }
//     else{
//         var drop=document.querySelector(".range-li");
//         drop.style.display="none";
//         a=0
//     }
// }
// function university() {
//     if (a==0) {
//         var drop=document.querySelector(".uniType-li");
//         drop.style.display="block";
//         a=a+1
//     }
//     else{
//         var drop=document.querySelector(".uniType-li");
//         drop.style.display="none";
//         a=0
//     }
// }

//  // *********** for filter button
//  function filter() {
//     if (a==0) {
//         var show = document.querySelector(".filter_sect");
//     show.style.left="0";
//     a=a+1
//     }
//     else{
//         var show = document.querySelector(".filter_sect");
//     show.style.left="-120%";
//     a=0
//     }
//  }





// //  =? RANGE INPUT JS

// const rangeInput = document.querySelectorAll(".range-inputAD input"),
// priceInput = document.querySelectorAll(".price-inputAD input"),
// range = document.querySelector(".sliderAD .progressAD");
// let priceGap = 1000;

// priceInput.forEach(input =>{
//     input.addEventListener("input", e =>{
//         let minPrice = parseInt(priceInput[0].value),
//         maxPrice = parseInt(priceInput[1].value);

//         if((maxPrice - minPrice >= priceGap) && maxPrice <= rangeInput[1].max){
//             if(e.target.className === "input-min"){
//                 rangeInput[0].value = minPrice;
//                 range.style.left = ((minPrice / rangeInput[0].max) * 100) + "%";
//             }else{
//                 rangeInput[1].value = maxPrice;
//                 range.style.right = 100 - (maxPrice / rangeInput[1].max) * 100 + "%";
//             }
//         }
//     });
// });

// rangeInput.forEach(input =>{
//     input.addEventListener("input", e =>{
//         let minVal = parseInt(rangeInput[0].value),
//         maxVal = parseInt(rangeInput[1].value);

//         if((maxVal - minVal) < priceGap){
//             if(e.target.className === "range-min"){
//                 rangeInput[0].value = maxVal - priceGap
//             }else{
//                 rangeInput[1].value = minVal + priceGap;
//             }
//         }else{
//             priceInput[0].value = minVal;
//             priceInput[1].value = maxVal;
//             range.style.left = ((minVal / rangeInput[0].max) * 100) + "%";
//             range.style.right = 100 - (maxVal / rangeInput[1].max) * 100 + "%";
//         }
//     });
// });


// // =========================Course Filter ===============================



// // =========================End Filter ===============================

// const allcarddata=Array.from(document.querySelectorAll('.clg_detail'))
// let tempAllCard=allcarddata


// // window.onload(checkValueFunc())
// const checkValueFunc=()=>{

//     let courseArticle=document.getElementById('mainArticle')
//     let courseList=courseArticle.children


//     // console.log('me hu checkbox')
//     let dataToSend=[]
//     let checkBtn=document.querySelectorAll('.checkbox');
//     Array.from(checkBtn).forEach((each)=>{
//         if(each.checked){
//             dataToSend.push(each.value)
//         }
//     })
//     console.log(dataToSend);

//     if(dataToSend.length !== 0){
//         tempAllCard.forEach((ele)=>{
//             // console.log(dataToSend.length)
//             // console.log('executed the temp loop')
//                 ele.style.display = "none";


//             for(a of dataToSend){
//                 // console.log(ele.querySelector('.checkCourse').innerHTML.trim() !=a);
//                 if (ele.querySelector('.checkCourse').innerHTML.trim() == a) {
//                     console.log('if block')
//                     ele.style.display='flex'
//                     count++
//                     // ele.classList.add('showCard')
//                 }
//                 if (ele.querySelector('.checkPlace').innerHTML.trim() ==a ) {

//                     // console.log(a);
//                     console.log('executed!')
//                     // console.log(ele.querySelector('.place').innerHTML.trim());
//                     ele.style.display='flex'
//                     count++

//                     // ele.classList.add('showCard')
//                 }
//                 if (ele.querySelector('.checkUnType').innerHTML.trim() ==a ) {

//                     // console.log(a);
//                     console.log('executed!')
//                     // console.log(ele.querySelector('.place').innerHTML.trim());
//                     ele.style.display='flex'
//                     count++
//                     // ele.classList.add('showCard')
//                 }

//             }
//         })
//     }

//     else{
//         tempAllCard.forEach((ele)=>{
//             console.log('runn ho')
//             ele.classList.add('showCard')
//         })
//     }

//     let count=0
//     Array.from(courseList).forEach((ele)=>{
//         if(ele.style.display=='none'){

//             count=count+1
//         }
//     })



//     // if(dataToSend.length !== 0){
//     //     tempAllCard.forEach((ele)=>{
//     //         // console.log(dataToSend.length)
//     //         for(a of dataToSend){
//     //             // console.log(a);

//     //             if (ele.querySelector('.checkPlace').innerHTML.trim() !=a ) {
//     //                 console.log(a);
//     //                 // console.log(ele.querySelector('.place').innerHTML.trim());
//     //                 ele.classList.add('showCard')
//     //             }
//     //             else{
//     //                 ele.classList.remove('showCard')
//     //             }
//     //         }
//     //     })
//     // }

//     // else{
//     //     tempAllCard.forEach((ele)=>{
//     //         console.log('runn ho')
//     //         ele.classList.remove('showCard')
//     //     })
//     // }







// //     fetch('/adnan/',{
// //         method: 'POST',
// //         credentials:'same-origin',
// //         headers: {'Accept':'application/json','X-CSRFToken':document.getElementById('hiddenCsrfToken').value,},
// //         body:JSON.stringify(dataToSend) 
// //     }).then(res=>{
// //         return res.json();
// //     }).then(data=>{
// //         switch (data.status) {
// //             case 'failed':
// //                 alert('Something went wrong! Please try again after some time...')
// //                 break;
// //                 default:
// //                     alert('Filter ho gaya')
// //         }
// //     })
// // }
// }




// // = MODAL


// let modal=document.querySelector("[data-modal]")

// const openModal=(e)=>{
//     console.log('me hu apply now')
//     modal.showModal()
// }


// const closeModalFunc=()=>{
//     modal.close()
// }




// ************************* POPUP **********************
// function open_popup(){
//     let box=document.getElementById('pop_up');
//     box.style.display='block';
// }
// function close_popup(){
//     // alert('hi')
//     let box=document.getElementById('pop_up');
//     box.style.display='none';
// }





// ************** Ashwani ***********

// var a=0;
function course() {
    if (a == 0) {
        var drop = document.querySelector(".course-li");
        drop.style.display = "block";
        a = a + 1
    }
    else {
        var drop = document.querySelector(".course-li");
        drop.style.display = "none";
        a = 0
    }
}
function country() {
    if (a == 0) {
        var drop = document.querySelector(".country-li");
        drop.style.display = "block";
        a = a + 1
    }
    else {
        var drop = document.querySelector(".country-li");
        drop.style.display = "none";
        a = 0
    }
}
function budget() {
    if (a == 0) {
        var drop = document.querySelector(".range-li");
        drop.style.display = "block";
        a = a + 1
    }
    else {
        var drop = document.querySelector(".range-li");
        drop.style.display = "none";
        a = 0
    }
}
function university() {
    if (a == 0) {
        var drop = document.querySelector(".uniType-li");
        drop.style.display = "block";
        a = a + 1
    }
    else {
        var drop = document.querySelector(".uniType-li");
        drop.style.display = "none";
        a = 0
    }
}

// ***** for filter button
function filter() {
    if (a == 0) {
        var show = document.querySelector(".filter_sect");
        show.style.left = "0";
        a = a + 1
    }
    else {
        var show = document.querySelector(".filter_sect");
        show.style.left = "-120%";
        a = 0
    }
}





//  =? RANGE INPUT JS

const rangeInput = document.querySelectorAll(".range-inputAD input"),
    priceInput = document.querySelectorAll(".price-inputAD input"),
    range = document.querySelector(".sliderAD .progressAD");
let priceGap = 1000;

priceInput.forEach(input => {
    input.addEventListener("input", e => {
        let minPrice = parseInt(priceInput[0].value),
            maxPrice = parseInt(priceInput[1].value);

        if ((maxPrice - minPrice >= priceGap) && maxPrice <= rangeInput[1].max) {
            if (e.target.className === "input-min") {
                rangeInput[0].value = minPrice;
                range.style.left = ((minPrice / rangeInput[0].max) * 100) + "%";
            } else {
                rangeInput[1].value = maxPrice;
                range.style.right = 100 - (maxPrice / rangeInput[1].max) * 100 + "%";
            }
        }
    });
});

rangeInput.forEach(input => {
    input.addEventListener("input", e => {
        let minVal = parseInt(rangeInput[0].value),
            maxVal = parseInt(rangeInput[1].value);

        if ((maxVal - minVal) < priceGap) {
            if (e.target.className === "range-min") {
                rangeInput[0].value = maxVal - priceGap
            } else {
                rangeInput[1].value = minVal + priceGap;
            }
        } else {
            priceInput[0].value = minVal;
            priceInput[1].value = maxVal;
            range.style.left = ((minVal / rangeInput[0].max) * 100) + "%";
            range.style.right = 100 - (maxVal / rangeInput[1].max) * 100 + "%";
        }
    });
});


// =========================Course Filter ===============================



// =========================End Filter ===============================

const allcarddata = Array.from(document.querySelectorAll('.clg_detail'))
let tempAllCard = allcarddata
let w=0;
const checkValueFunc = () => {
    // let country=document.getElementById("co")
    // country.style.display="none";
    // window.location('#location')
    

    let dataToSend = []
    
    let checkBtn = document.querySelectorAll('.checkbox');
    Array.from(checkBtn).forEach((each) => {
        if (each.checked) {
            dataToSend.push(each.value)
        }
    })
    console.log(dataToSend);
    console.log(dataToSend[0]);
    let check_counrty_name = dataToSend[0];

    let Russia = document.getElementById('russia_conten')
    let Russia_ = document.getElementById('russia_content')
    let China = document.getElementById('china_content')
    let China_ = document.getElementById('china_conten')
    let Georgia = document.getElementById('georgia_content')
    let Georgia_ = document.getElementById('georgia_conten')
    let America = document.getElementById('america_content')
    let America_ = document.getElementById('america_conten')

    let RussiaName = document.getElementById('name_russia')
    let ChinaName = document.getElementById('name_china')
    let GeorgiaName = document.getElementById('name_georgia')
    let AmericaName = document.getElementById('name_america')

    if (check_counrty_name == 'Russia') {
        console.log("russia in")
        if (Russia) {
            Russia.style.display = 'block';
            Russia_.style.display = 'block';
            RussiaName.style.display = 'block';
        }
    }
    else if (check_counrty_name == 'China') {
        console.log("china in")
        if(China){
            China.style.display = 'block';
            China_.style.display = 'block';
            ChinaName.style.display = 'block';
        }
        
    }
    else if (check_counrty_name == 'Georgia') {
        if(Georgia){
            Georgia.style.display = 'block';
            Georgia_.style.display = 'block';
            GeorgiaName.style.display = 'block';
        }
        
    }
    else if (check_counrty_name == 'America') {
        if(America){
            America.style.display = 'block';
            America_.style.display = 'block';
            AmericaName.style.display = 'block';
        }
        
    }

    if (check_counrty_name != 'Russia') {
        if (Russia) {
            Russia.style.display = 'none'; 
            Russia_.style.display = 'none'; 
            RussiaName.style.display='none';
        }
    }
    if (check_counrty_name != 'China') {
        if(China){
            China.style.display = 'none';
            China_.style.display = 'none'; 
            ChinaName.style.display='none';
        }
    }
    if (check_counrty_name != 'Georgia') {
        if(Georgia){
            Georgia.style.display = 'none';
            Georgia_.style.display = 'none'; 
            GeorgiaName.style.display='none';
        } 
    }
    if (check_counrty_name != 'America') {
        if(America){
            America.style.display = 'none';
            America_.style.display = 'none'; 
            AmericaName.style.display='none';
        } 
    }


    if (dataToSend.length !== 0) {
        tempAllCard.forEach((ele) => {
            // console.log(dataToSend.length)
            // console.log('executed the temp loop')
            ele.style.display = "none";


            for (a of dataToSend) {
                // console.log(ele.querySelector('.checkCourse').innerHTML.trim() !=a);
                if (ele.querySelector('.checkCourse').innerHTML.trim() == a) {
                    console.log('if block')
                    ele.style.display = 'flex'
                    // ele.classList.add('showCard')

                }


                if (ele.querySelector('.checkPlace').innerHTML.trim() == a) {

                    // console.log(a);
                    // console.log('executed!')
                    // console.log(ele.querySelector('.place').innerHTML.trim());
                    ele.style.display = 'flex'

                    // ele.classList.add('showCard')
                }

                if (ele.querySelector('.checkUnType').innerHTML.trim() == a) {

                    // console.log(a);
                    console.log('executed!')
                    // console.log(ele.querySelector('.place').innerHTML.trim());
                    ele.style.display = 'flex'

                    // ele.classList.add('showCard')
                }

            }
        })
    }

    else {
        tempAllCard.forEach((ele) => {
            // console.log('runn ho')
            ele.classList.add('showCard')
        })
    }

    // if(dataToSend.length !== 0){
    //     tempAllCard.forEach((ele)=>{
    //         // console.log(dataToSend.length)
    //         for(a of dataToSend){
    //             // console.log(a);

    //             if (ele.querySelector('.checkPlace').innerHTML.trim() !=a ) {
    //                 console.log(a);
    //                 // console.log(ele.querySelector('.place').innerHTML.trim());
    //                 ele.classList.add('showCard')
    //             }
    //             else{
    //                 ele.classList.remove('showCard')
    //             }
    //         }
    //     })
    // }

    // else{
    //     tempAllCard.forEach((ele)=>{
    //         console.log('runn ho')
    //         ele.classList.remove('showCard')
    //     })
    // }







    //     fetch('/adnan/',{
    //         method: 'POST',
    //         credentials:'same-origin',
    //         headers: {'Accept':'application/json','X-CSRFToken':document.getElementById('hiddenCsrfToken').value,},
    //         body:JSON.stringify(dataToSend) 
    //     }).then(res=>{
    //         return res.json();
    //     }).then(data=>{
    //         switch (data.status) {
    //             case 'failed':
    //                 alert('Something went wrong! Please try again after some time...')
    //                 break;
    //                 default:
    //                     alert('Filter ho gaya')
    //         }
    //     })
    // }
    if(w!=0)
    document.querySelector('#location').scrollIntoView()
    
    w=1;
}



// ****** MODAL ******
let modal = document.querySelector("[data-modal]")


// This code for data-status change 
let freeCounsellingbtn=document.getElementById('freeCounsellingbtn')

freeCounsellingbtn.addEventListener('click', function(event) {
  // Prevent the default form submission behavior
  event.preventDefault();

  // Change the value of the data-status attribute
    let freeCounsellingStatus=document.getElementById('modalStatusBtn')
    freeCounsellingStatus.dataset.status = 'freeCounsellingbtn';
});

// This code for mbbs page apply button click then modal submit button status change
let applyBtn=document.getElementById('mbbsModalApplyBtn')
applyBtn.addEventListener('click', function(event) {
  // Prevent the default form submission behavior
  event.preventDefault();
  // Change the value of the data-status attribute
    let freeCounsellingStatus=document.getElementById('modalStatusBtn')
    freeCounsellingStatus.dataset.status = 'mbbsPage';
});



const openModal = (e,id) => {
    console.log(id)
    document.getElementById('universityInfoDocId').value = id;
    // console.log('me hu apply now')
    modal.showModal()
    document.querySelector('html').style.overflow='hidden'
}


const closeModalFunc = () => {
    document.querySelector('html').style.overflow='scroll'
    modal.close()
}


// // This code for course page

// // Get the current URL
// var currentUrl = window.location.href;
// console.log(currentUrl)

// // // Define the URL pattern to match
// // var urlPattern = /example\.com/;

// // Check if the current URL matches the pattern
// if (currentUrl) {
//   // Execute your desired function here
//   console.log("first")
//   yourFunction();
// }

// // Your function to be executed
// function yourFunction() {
//   // Perform your desired actions here
//   console.log("URL matched, executing function...");
//   const h=document.getElementById('russia_content')
//   console.log(h)
//   h.style.display='none'

// }
