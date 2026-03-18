const mobileMenu = document.querySelector(".aside-categories")
const btnMobileMenu = document.querySelector(".btn-menu")
const closeMenu = document.querySelector(".btn-close-menu")

btnMobileMenu.addEventListener("click", () => {
    mobileMenu.classList.toggle("open")
})

closeMenu.addEventListener("click", () => {

    mobileMenu.classList.remove("open")
})



