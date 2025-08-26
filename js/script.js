<<<<<<< HEAD
document.addEventListener('DOMContentLoaded', function() {
    const options = {
=======
document.addEventListener('DOMContentLoaded', function () {
    const typedOptions = {
>>>>>>> 27831e0 (atualização das páignas)
        // Array com todas as variações que você quer mostrar
        strings: [
            'Plataformas Digitais',
            'Sites de Alta Performance',
            'Landing Page',
            'E-commerce'
        ],
        typeSpeed: 70,     // Velocidade de digitação
        backSpeed: 90,      // Velocidade para apagar
        backDelay: 2000,    // Pausa de 2s antes de começar a apagar
        startDelay: 500,    // Pausa antes de iniciar a primeira frase
        loop: true,         // Faz a animação repetir infinitamente
        showCursor: true,
        cursorChar: '|',
        contentType: null,  // Essencial para ler os caracteres especiais
    };

    // Inicia a animação no elemento com o id 'titulo-digitando'
<<<<<<< HEAD
    const typed = new Typed('#titulo-digitando', options); 
=======
    // Apenas inicializa se o elemento existir na página
    if (document.getElementById('titulo-digitando')) {
        const typed = new Typed('#titulo-digitando', typedOptions);
    }

    // Inicialização do Swiper para a seção de reviews
    const swiper = new Swiper('.reviews-swiper', {
        // Parâmetros
        loop: true, // Carrossel infinito
        grabCursor: true,

        // Autoplay com pausa no hover
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
        },

        // Paginação (bolinhas)
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },

        // Design responsivo (slides por view)
        breakpoints: {
            768: { slidesPerView: 2, spaceBetween: 20 },
            992: { slidesPerView: 3, spaceBetween: 30 },
        }
    });

    // Inicialização do Swiper para a seção de serviços (scroll infinito 2 colunas)
    const servicesSwiper = new Swiper('.services-swiper', {
        loop: true,

        // Autoplay com pausa no hover
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true, // Pausa quando o mouse está sobre os cards
        },

        // Paginação (bolinhas)
        pagination: {
            el: '.services-swiper .swiper-pagination',
            clickable: true,
        },

        // Responsividade para 2 colunas em telas maiores e 1 em telas menores
        breakpoints: {
            0: { // Para telas menores que 768px
                slidesPerView: 1,
                spaceBetween: 20
            },
            768: { // Para telas de 768px e maiores
                slidesPerView: 2,
                spaceBetween: 30
            }
        }
    });

    // Inicialização do Swiper para a seção de parceiros (scroll infinito)
    const partnersSwiper = new Swiper('.partners-swiper', {
        loop: true,
        slidesPerView: 'auto', // Mostra quantos slides couberem na tela
        spaceBetween: 50,      // Espaço entre os logos
        freeMode: true,        // Permite que o carrossel deslize livremente

        // Autoplay contínuo
        autoplay: {
            delay: 0, // Sem pausa entre os slides
            disableOnInteraction: false,
            pauseOnMouseEnter: true, // Pausa quando o mouse está sobre os logos
        },
        speed: 6000, // Velocidade do scroll contínuo (maior = mais lento)
    });

>>>>>>> 27831e0 (atualização das páignas)
});