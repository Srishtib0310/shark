//  HAMBURGER
function showMenu() {
    var m = document.querySelector('.menu');
    m.style.right = "0%"
    let contact = document.getElementById('contact_p')
    contact.style.display = "block"
}
function clearMenu() {
    var m = document.querySelector('.menu');
    m.style.right = "-100%"
    let contact = document.getElementById('contact_p')
    contact.style.display = "none"
}





// drop down
let a = 0
function drop(e) {
    let ulList = Array.from(document.querySelectorAll('.drop-ul'))
    let currentLi = e.currentTarget
    let icon = currentLi.firstElementChild.nextElementSibling
    if (currentLi.getAttribute('data-count') == '0') {
        ulList.forEach((ele) => {
            if (ele.style.display == 'grid') {
                let currIcon = ele.previousElementSibling
                currIcon.style.transform = 'rotateY(0deg)'
                ele.parentElement.setAttribute('data-count', '0')
                ele.style.display = 'none'
            }
        })
    }
    if (currentLi.getAttribute('data-count') == '0') {
        currentLi.lastElementChild.style.display = "grid"
        icon.style.transform = 'rotate(180deg)'
        currentLi.setAttribute('data-count', '1')
    }
    else {
        currentLi.lastElementChild.style.display = "none"
        icon.style.transform = 'rotateY(0deg)'
        currentLi.setAttribute('data-count', '0')
    }
}







