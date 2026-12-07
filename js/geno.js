$(function () {



	$.scrollEvent = function(){
		var saTriggerMargin = 200;
        var saElementList = $('.sa');
		const scr_top = $('html,body').scrollTop();
		const win_h = window.innerHeight;

		const idx_01 = $('.land_cont');
        const land_h = $(idx_01).height();
        const h_01 = idx_01.innerHeight();

		if(land_h<scr_top+win_h){
            $('.float_con').hide();
        }else{
			$('.float_con').css('display','flex');
		}

		$(saElementList).each(function(index,item){
            if(!$(item).hasClass('show')){
                var margin = saTriggerMargin;
                if($(item).data('type') == 'main'){
                    margin = 0;
                }
				if(window.innerHeight > item.getBoundingClientRect().top+margin){
                    $(item).addClass('show');
					// if($(item).data('type') == 'turn'){
					// 	$(item).addClass('turn'); 
					// }
                }
            }
        })

	}
	$.scrollEvent();

	// 전체 스크롤 이벤트
    $(window).scroll(function(){
        $.scrollEvent();
    })

	$.float_btn = function(){
		$('.float_btn').on('click',function(){
			const win_h = window.innerHeight;
			const idx_01 = $('.land_cont');
			const land_h = $(idx_01).height();

			const form_move = land_h;
			console.log('form_move='+form_move)

			$('body, html').animate({scrollTop : form_move}, 400);

		})
	}

	// for meta
	$.utm_set_meta = function(){
		const urlParams = new URL(location.href).searchParams;
		const mediaName = urlParams.get('media');
		const landId = urlParams.get('land_id');

		console.log('mediaName ='+mediaName+', landId = '+landId);

		// 매체
		$('#input_txt_05gTv4E4U8').val(mediaName);
		// 랜딩
		$('#input_txt_nNM51c74I6').val(landId);
	}

	$.geno_review_2026 = function(){
		var $reviewList = $('.rw_list');

		if ($reviewList.length && !$reviewList.hasClass('slick-initialized')) {
			$reviewList.slick({
				arrows: false,
				dots: true,
				infinite: true,
				slidesToShow: 1,
				slidesToScroll: 1,
				centerMode: true,
				centerPadding: '72px',
				autoplay: true,
				autoplaySpeed: 2500,
				speed: 500,
				swipe: true,
				touchMove: true,
				draggable: true,
				pauseOnHover: false,
				pauseOnFocus: false,
				responsive: [
					{
						breakpoint: 580,
						settings: {
							centerPadding: '24px'
						}
					}
				]
			});
		}
	}

	

	$.geno_diet_slides = function () {
		$('.inbody_slide_wrap').each(function () {
			var slide = $(this).find('.inbody_slide')[0];
			$(this).find('.inbody_slide_btn').on('click', function () {
				var direction = $(this).hasClass('next') ? 1 : -1;
				var count = slide.children.length;
				var current = Math.round(slide.scrollLeft / slide.clientWidth);
				var target = (current + direction + count) % count;
				slide.scrollTo({ left: target * slide.clientWidth, behavior: 'smooth' });
			});
		});
		$('.diet_review_wrap').each(function () {
			var slide = $(this).find('.diet_review_slide')[0];
			var buttons = $(this).find('.inbody_slide_btn');
			buttons.prop('hidden', slide.children.length < 2);
			buttons.on('click', function () {
				var direction = $(this).hasClass('next') ? 1 : -1;
				var count = slide.children.length;
				var current = Math.round(slide.scrollLeft / slide.clientWidth);
				var target = (current + direction + count) % count;
				slide.scrollTo({ left: target * slide.clientWidth, behavior: 'smooth' });
			});
		});
	};

	$.initView = function () {
		$.float_btn();
		$.utm_set_meta();
		$.geno_review_2026();
		$.geno_diet_slides();

	};
	$.initView();

})

