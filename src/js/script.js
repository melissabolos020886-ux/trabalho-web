// ======================================================
// ANIMAÇÃO AO CARREGAR
// ======================================================

window.addEventListener("load", () => {
    document.body.classList.add("carregado");
});


// ======================================================
// REVEAL ANIMATION
// ======================================================

const elementos = document.querySelectorAll(".animar");

function revelarElementos() {

    elementos.forEach((elemento) => {

        const topoElemento = elemento.getBoundingClientRect().top;

        const alturaTela = window.innerHeight - 100;

        if (topoElemento < alturaTela) {
            elemento.classList.add("ativo");
        }

    });

}

window.addEventListener("scroll", revelarElementos);

revelarElementos();


// ======================================================
// BOTÃO TOPO
// ======================================================

const topo = document.getElementById("topo");

if (topo) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {
            topo.style.display = "block";
        }

        else {
            topo.style.display = "none";
        }

    });

    topo.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// ======================================================
// MENU MOBILE
// ======================================================

const botaoMenu = document.getElementById("menu-mobile");

const menu = document.querySelector("nav");

if (botaoMenu && menu) {

    botaoMenu.addEventListener("click", () => {

        menu.classList.toggle("ativo");

    });

}