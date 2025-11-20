
const images = document.getElementsByClassName("sec6img");

const buttonPressed = e => {
  bigImage = document.getElementsByClassName('bigimg')[0];
  temp = bigImage.src
  bigImage.src = e.target.src
  document.getElementById(e.target.id).src = temp;

  temp_id = bigImage.id
  bigImage.id = e.target.id
  e.target.id = temp_id

  updateCircle(bigImage.id)
  updateText(bigImage.id)

  // console.log(e.target.id)
}


function updateCircle(id)
{

  let allCircle = document.getElementsByClassName('circle')
  console.log(allCircle)
  Array.from(allCircle).forEach(cir=>{
    cir.classList.remove("circle-active")
  })
  let curCir = document.getElementById(`cr${id}`)
  curCir.classList.add('circle-active')
}

function updateText(id)
{
  let allText=document.getElementsByClassName('hide-sec')
  Array.from(allText).forEach(txt=>{
    txt.classList.remove("show")
  })
  let text=document.getElementById(`tr${id}`)
  text.classList.add('show')
}

for (let button of images) {
  button.addEventListener("click", buttonPressed);
}





const courseFunc=(e)=>{
  let country=document.getElementById('country').value.trim()
  console.log(country)


  location.assign(`/course/${country}`)
  



}



// ***********  APPLICATION FORM ***********  

const applicatioinForm=(e)=>{
  // console.log('why')
  let currentBtn=e.currentTarget
  currentStatus=currentBtn.getAttribute('data-status')
  // console.log(currentStatus)
  let name=document.getElementById('enquiryName').value.trim()
  let email=document.getElementById('enquiryEmail').value.trim()
  let phone=document.getElementById('enquiryPhone').value.trim()
  let course=document.getElementById('enquiryCourse').value.trim()
  // let state=document.getElementById('enquiryState').value.trim()

// Data get from mbbs page
  let universityName = "";
  let universityCourse = "";
  let universityCountry = "";
  let universityDegree = "";
  let universityType="";
  let universityEstdYear="";
  let universityEcfmgStatus="";
  let universityGrade="";
  let universityFee = "";
  let universityMediumofCourse="";
  let universityWorldRank="";
  let universityAvailableIntake="";
  let universityCourseDuration="";
  let universitySpecilizarion="";

  if(currentStatus == 'mbbsPage'){
  const currentUniversityId=document.getElementById('universityInfoDocId').value
    if (document.querySelector(`.universityName-${currentUniversityId}`)) {
      universityName = document.querySelector(`.universityName-${currentUniversityId}`).innerText;
      console.log("Name",universityName)
    }
    if (document.querySelector(`.universityCourse-${currentUniversityId}`)) {
      universityCourse = document.querySelector(`.universityCourse-${currentUniversityId}`).innerText;
    }
    if (document.querySelector(`.universityCountry-${currentUniversityId}`)) {
      universityCountry = document.querySelector(`.universityCountry-${currentUniversityId}`).innerText;
    }
    if (document.querySelector(`.unDegree-${currentUniversityId}`)) {
      universityDegree = document.querySelector(`.unDegree-${currentUniversityId}`).innerText;
    }
    if (document.querySelector(`.universityType-${currentUniversityId}`)) {
      universityType = document.querySelector(`.universityType-${currentUniversityId}`).innerText;
    }
    if (document.querySelector(`.estdyear-${currentUniversityId}`)) {
      universityEstdYear = document.querySelector(`.estdyear-${currentUniversityId}`).innerText;
    }
    if (document.querySelector(`.ecfmgstatus-${currentUniversityId}`)) {
      universityEcfmgStatus = document.querySelector(`.ecfmgstatus-${currentUniversityId}`).innerText;
    }
    if (document.querySelector(`.universitiesgrid-${currentUniversityId}`)) {
      universityGrade = document.querySelector(`.universitiesgrid-${currentUniversityId}`).innerText;
    }
    if (document.querySelector(`.coursefee-${currentUniversityId}`)) {
      universityFee = document.querySelector(`.coursefee-${currentUniversityId}`).innerText;
    }
    if (document.querySelector(`.mediumofcourse-${currentUniversityId}`)) {
      universityMediumofCourse = document.querySelector(`.mediumofcourse-${currentUniversityId}`).innerText;
    }
    if (document.querySelector(`.worldrank-${currentUniversityId}`)) {
      universityWorldRank = document.querySelector(`.worldrank-${currentUniversityId}`).innerText;
    }
    if (document.querySelector(`.intake-${currentUniversityId}`)) {
      universityAvailableIntake = document.querySelector(`.intake-${currentUniversityId}`).innerText;
    }
    if (document.querySelector(`.courseduration-${currentUniversityId}`)) {
      universityCourseDuration = document.querySelector(`.courseduration-${currentUniversityId}`).innerText;
    }
    if (document.querySelector(`.special-${currentUniversityId}`)) {
      universitySpecilizarion = document.querySelector(`.special-${currentUniversityId}`).innerText;
    }
  }
  
    let stickyFname=""
    let stickyEmail=""
    let stickyPhone=""
    let stickyCourse=""
  if(currentStatus == 'stickyFormright'){
     stickyFname=document.getElementById('sticky-fname').value.trim()
     stickyEmail=document.getElementById('sticky-email').value.trim()
     stickyPhone=document.getElementById('sticky-contact').value.trim()
     stickyCourse=document.getElementById('stiky-course').value.trim()
  }

  if(name.length == 0){
    // console.log(name);
    alert('Please enter your name')
  }
  else if(email.length==0){
    alert('Please enter your email')
  }
  else if(phone.length==0){
    alert('Please enter your phone number')
  }
  else if(course.length==0){
    alert('Please enter your course')
  }
  
  else{
    let dataTosend={}
    if (currentStatus == 'homePage'){
      dataTosend={
        'name':name,
        'email':email,
        'phone':phone,
        'course':course,
        'status':'homePage'
      }
    }
    else if (currentStatus == 'mbbsPage'){
      dataTosend={
        'name':name,
        'email':email,
        'phone':phone,
        'course':course,
        'status':'mbbsPage',
        'universityName':universityName,
        'universityCourse':universityCourse,
        'universityCountry':universityCountry,
        'universityDegree':universityDegree,
        'universityType':universityType,
        'universityEstdYear':universityEstdYear,
        'universityEcfmgStatus':universityEcfmgStatus,
        'universityGrade':universityGrade,
        'universityFee':universityFee,
        'universityMediumofCourse':universityMediumofCourse,
        'universityWorldRank':universityWorldRank,
        'universityAvailableIntake':universityAvailableIntake,
        'universityCourseDuration':universityCourseDuration,
        'universitySpecilizarion':universitySpecilizarion,
      }
    }
    else if (currentStatus == 'contactUs'){
      dataTosend={
        'name':name,
        'email':email,
        'phone':phone,
        'course':course,
        'status':'homePage',
        'state':document.getElementById('enquiryState')
      }
    }
    else if (currentStatus == 'freeCounsellingbtn'){
      dataTosend={
        'name':name,
        'email':email,
        'phone':phone,
        'course':course,
        'status':'freeCounsellingbtn',
      }
    }
    else if (currentStatus == 'stickyFormright'){
      dataTosend={
        'name':stickyFname,
        'email':stickyEmail,
        'phone':stickyPhone,
        'course':stickyCourse,
        'status':'stickyFormright',
      }
    }
    else{
      dataTosend={
        'name':name,
        'email':email,
        'phone':phone,
        'course':course,
        'extra':document.getElementById('enquiryState').value.trim()
      }
    }
  
    // console.log(dataTosend) 

  fetch('/applicationForm/', {
    method: 'POST',
    credentials: 'same-origin',
    headers: {
      'Accept': 'application/json', 'X-CSRFToken': document.getElementById('hiddenCsrfToken').value,
    },
    body: JSON.stringify(dataTosend)
  }).then(res => {
    return res.json();
  }).then(data => {
    switch (data.status) {
      case 'failed':
        alert('Something went wrong! Please try again after some time...');
        break;
      default:
        document.getElementById('enquiryName').value=''
        document.getElementById('enquiryEmail').value=''
        document.getElementById('enquiryPhone').value=''
        document.getElementById('enquiryCourse').value=''
        
        alert('Thank you for your response , we will get back to you soon')


    }
  })
}
}

const applicatioinForm2=(e)=>{
  // console.log('why')
  let currentBtn=e.currentTarget
  currentStatus=currentBtn.getAttribute('data-status')

  let number=document.getElementById('CourseEnqPhone').value
  console.log(number,"This is a number form a courses page")
  

  if(number.length==0){
    alert('Please enter your phone number')
  }

  
  else{
    let dataTosend={}
    if (currentStatus == 'CoursePageNumber'){
      dataTosend={
        'phone':number,
        'status':'CoursePageNumber'
      }
    }
  
    // console.log(dataTosend) 

  fetch('/applicationForm/', {
    method: 'POST',
    credentials: 'same-origin',
    headers: {
      'Accept': 'application/json', 'X-CSRFToken': document.getElementById('hiddenCsrfToken2').value,
    },
    body: JSON.stringify(dataTosend)
  }).then(res => {
    return res.json();
  }).then(data => {
    switch (data.status) {
      case 'failed':
        alert('Something went wrong! Please try again after some time...');
        break;
      default:
        alert('Thank you for your response , we will get back to you soon')

    }
  })
}
}

const stickyapplicatioinForm=(e)=>{
  e.preventDefault()
    let stickyFname=document.getElementById('sticky-fname').value.trim()
    let stickyEmail=document.getElementById('sticky-email').value.trim()
    let stickyPhone=document.getElementById('sticky-contact').value.trim()
    let stickyCourse=document.getElementById('stiky-course').value.trim()
  

  if(stickyFname.length == 0){
    // console.log(name);
    alert('Please enter your name')
  }
  else if(stickyEmail.length==0){
    alert('Please enter your email')
  }
  else if(stickyPhone.length==0){
    alert('Please enter your phone number')
  }
  else if(stickyCourse.length==0){
    alert('Please enter your course')
  }
  

    dataTosend={
      'name':stickyFname,
      'email':stickyEmail,
      'phone':stickyPhone,
      'course':stickyCourse,
      'status':'stickyFormright',
    }

  
    // console.log(dataTosend) 

  fetch('/applicationForm/', {
    method: 'POST',
    credentials: 'same-origin',
    headers: {
      'Accept': 'application/json', 'X-CSRFToken': document.getElementById('hiddenCsrfToken').value,
    },
    body: JSON.stringify(dataTosend)
  }).then(res => {
    return res.json();
  }).then(data => {
    switch (data.status) {
      case 'failed':
        alert('Something went wrong! Please try again after some time...');
        break;
      default:
        alert('Thank you for your response , we will get back to you soon')

    }
  })
}
