// =========================
// FORMULARIO DE RESERVA
// =========================

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    alert("Reserva enviada correctamente. Pronto nos comunicaremos contigo.");

    formulario.reset();

});


// =========================
// EFECTO NAVBAR AL HACER SCROLL
// =========================

window.addEventListener("scroll", function(){

    const navbar = document.querySelector(".navbar");

    if(window.scrollY > 50){

        navbar.classList.add("shadow");

    }else{

        navbar.classList.remove("shadow");

    }

});