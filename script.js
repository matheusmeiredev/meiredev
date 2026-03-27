    // ===== MENU =====
    const menu = document.getElementById("menu");

    function toggleMenu() {
    menu.classList.toggle("ativo");
}

    document.addEventListener("click", function(event) {
    const botao = document.querySelector(".menu-btn");

    if (!menu.contains(event.target) &&
    !botao.contains(event.target)) {
    menu.classList.remove("ativo");
}
});

    // ===== CARROSSEL =====
    const track = document.querySelector('.carousel-track');
    const nextBtn = document.querySelector('.next');
    const prevBtn = document.querySelector('.prev');

    let index = 0;
    const totalSlides = document.querySelectorAll('.card').length;

    // ===== BOTÃO PRÓXIMO =====
    nextBtn.addEventListener('click', () => {
    index++;
    if (index >= totalSlides) index = 0;
    track.style.transform = `translateX(-${index * 100}%)`;
});
    // ===== BOTÃO VOLTAR =====
    prevBtn.addEventListener('click', () => {
    index--;
    if (index < 0) index = totalSlides - 1;
    track.style.transform = `translateX(-${index * 100}%)`;
});