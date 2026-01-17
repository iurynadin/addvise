// console.log('Vite + Tailwind funcionando!');

import $ from 'jquery'
import 'jquery.easing'

import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import 'slick-carousel'


// Inicializa o Slick uma única vez no carregamento da página
// function initSlickSlider() {
// 	if (!$('.slick-slider-desktop').hasClass('slick-initialized')) {
// 		console.log('slick slider desktop sendo inicializado');
// 		$('.slick-slider-desktop').slick({
// 			dots: false,
// 			infinite: true,
// 			arrows: false,
// 			speed: 300,
// 			slidesToShow: 1,
// 			adaptiveHeight: true
// 		});
// 	}
// }

$(document).ready(function() {

/* 	const $menu = $(".secondary");
	const $menuWrapper = $(".secondary-wrapper");
	const $burger = $(".navbar-burger");

	let laterais = 0;
	let metadeLaterais = 0; */

	// Inicializa o Slick
    // initSlickSlider();
    
    console.log('jQuery funcionando teste re!');

    /* $(".navbar-burger, .closeSecondary").click(function (event) {
		if ($(window).width() >= 782) {
			toggleMenu();
		} else {
			toggleMenuMobile();
		}
		event.preventDefault();
	}); */


	$("nav.secondary ul li a").click(function (event) {
		
		let target = $(event.target).attr('href');

		if(target == '#resultadosSafra') {
			target = ($(window).width() >= 1024) ? '#resultadosSafra' : '#resultadosSafraMobile';
			console.log('resultadosSafra: ', target);
		}

		const diffItem = $(event.target).data('diff');
		let diff = 0;
		
		if (diffItem) {
			diff = diffItem;
		}
		
		toggleMenu();
		setTimeout(() => {
			$('html, body').animate({
				scrollTop: $(target).offset().top - diff
			}, 800, 'easeInOutQuint');
		}, 150);

		event.preventDefault();
	});


	function updateRoundTitleWidths() {
        $('.roundTitle').each(function() {
            // Encontra o h2 dentro do container pai
            const $h2 = $(this).siblings('.h2wrapper').find('h2');
            
            if ($h2.length) {
                // Obtém a largura do h2
                const h2Width = $h2.outerWidth(true);
				console.log('h2Width: ', h2Width);
                
                // Obtém o offset left do h2 em relação ao body da página
                const h2OffsetLeft = $h2.offset().left;
                console.log('h2OffsetLeft: ', h2OffsetLeft);

                // Soma a largura com o offset left
                const totalWidth = h2Width + h2OffsetLeft + 20;
				console.log('totalWidth: ', totalWidth);
                
                // Aplica a largura total no .roundTitle atual
                $(this).css('width', totalWidth + 'px');
            }
        });
    }
    // Executa quando o documento estiver pronto
    updateRoundTitleWidths();
    
    // E também no redimensionamento da janela
    $(window).resize(function() {
        clearTimeout(window.resizeTimer);
        window.resizeTimer = setTimeout(updateRoundTitleWidths, 100); // Debounce de 250ms
    });



	/* $(".menu-secondary li a").click(function (event) {
		
		let target = $(event.target).attr('href');

		if(target == '#resultadosSafra') {
			target = ($(window).width() >= 1024) ? '#resultadosSafra' : '#resultadosSafraMobile';
			console.log('resultadosSafra: ', target);
		}

		console.log('target: ', target);

		const diff = $(event.target).data('diff');
		let diffValue = 0;
		
		if (diff) {
			diffValue = diff;
		}
		toggleMenuMobile();
		setTimeout(() => {
			$('html, body').animate({
				scrollTop: $(target).offset().top - diffValue
			}, 900, 'easeInOutQuint');
		}, 200);

		event.preventDefault();
	}); */

	
	// versão desktop
	/* function toggleMenu() {
		$burger.toggleClass("is-active");

		if ($menu.hasClass("active")) {
			$menu.css('pointer-events', 'none');
			$menu.removeClass("active");
			$menu.css('pointer-events', '');
			setTimeout(() => {
				$menuWrapper.removeClass("active");
			}, 300);
		} else {
			$menu.addClass("active");
			$menuWrapper.addClass("active");
		}
	}
 */

	/* function toggleMenuMobile() {
		$burger.toggleClass("is-active");
		$("header").toggleClass("is-active");
		if ($menu.hasClass("active")) {
			$menu.css('pointer-events', 'none');
			$menu.removeClass("active");
			$menu.css('pointer-events', '');
			setTimeout(() => {
				$menuWrapper.removeClass("active");
			}, 300);
		} else {
			$menu.addClass("active");
			$menuWrapper.addClass("active");
		}
	} */

	
	

	

	$(window).on('resize', function() {
		// calculateMeasures();
		// checkIfMobileMenuisActive();
	});

	

});