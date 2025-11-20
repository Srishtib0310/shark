
let modal = document.querySelector("[data-modal]")


const openModal = (e) => {
    modal.showModal()
    document.querySelector('html').style.overflow='hidden'
}



const closeModalFunc = () => {
    modal.close()
    document.querySelector('html').style.overflow=''

}

