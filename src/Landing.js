
let bar = document.getElementById('nav-toggle')
let app = document.getElementById('main')
let close = document.getElementById('close-btn')
let menu = document.getElementById('mobile-menu')


bar.addEventListener('click', () => {
    app.classList.add('hidden')
    menu.classList.remove('hidden')
})

close.addEventListener('click', () => {
    app.classList.remove('hidden')
    menu.classList.add('hidden')
})
