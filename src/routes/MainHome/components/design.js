//스크롤 퍼센트값 계산

// var per = Math.floor(

//   $(".scroll-container").scrollTop()(

//     $(".scroll-container").prop("scrollHeight") -

//       $(".scroll-container").prop("clientHeight")

//   ) * 100

// );

// // $(".scroll-container").scroll(per);

// console.log(per);

// var document_top = $(window).offset().top;

// var scroll_top = $(".sec1").offset().top;

$("document").ready(function () {





   //   $('html, body').animate({

   //     scrollTop: $('.scroll-container').offset().top  

   // }, 'fast'); //slow



   // scroll_top;

   // 



   $(".scroll-container").scroll(function () {

      // const scrollPosition= $(window).scrollTop();

      // const scrollPosition2 = $(".scroll-container").scrollTop();

      // console.log(scrollPosition2);



      // 전체 스크롤값 4000

      // console.log($('.sec1').offset().top); // 0

      // console.log($('.sec2').offset().top); 

      //이벤트 리스너는 요소에 걸고 scroll의 변화를 기준으로 실행합니다.





      const video1 = $(".main_basic_video1").get(0);

      if ($('.sec2').offset().top <= 5) {

         video1.play();

         // calc(100vw * x / 1920)

      } else {

         video1.currentTime = 0;

      }

      const video2 = $(".main_basic_video2").get(0);

      if ($('.sec3').offset().top <= 5) {

         video2.play();

      } else {

         video2.currentTime = 0;

      }

      const video3 = $(".main_basic_video3").get(0);

      if ($('.sec4').offset().top <= 5) {

         video3.play();

      } else {

         video3.currentTime = 0;

      }



   });



   // 핵심가치 슬라이더

   var swiper = new Swiper(".blog-slider", {

      direction: "vertical",

      // spaceBetween: 30,

      slidesPerView: 5,

      effect: "fade",

      loop: false,

      // slidesOffsetBefore : 50,

      // slidesOffsetAfter : 50,

      // mousewheel: {

      //   invert: false,

      // },

      mousewheel: true,

      pagination: {

         el: ".blog-slider__pagination",

         clickable: true,

      }, // 슬라이드 설정

      on: {

         // 여기서부터 이벤트 할당

         slideChange: function () {

            setTimeout(function () {

               swiper.params.mousewheel.releaseOnEdges = false;

            });

         },

         reachEnd: function () {

            //reachEnd 마지막 슬라이드 도달이벤트

            setTimeout(function () {

               swiper.params.mousewheel.releaseOnEdges = true;

            }, 500);

         },

         reachBeginning: function () {

            //첫번째 슬라이드 도달

            setTimeout(function () {

               swiper.params.mousewheel.releaseOnEdges = true;

            }, 500);

         },

      },

      //   on: {

      //     reachEnd: function () {

      //       swiper.mousewheel.disable(); //마우스 휠 기능 비활성화, 이거때문에 마우스 휠 기능이 다시 활성화 되지않음

      //     }

      //   },



      //   breakpoints : { // 반응형 설정이 가능 width값으로 조정

      //     768 : {

      //       slidesPerView : 5,

      //     },

      //   },

      // });

      // window.addEventListener('wheel', function (event) {

      //   if (event.deltaY < 0) {

      //     swiper.mousewheel.enable();

      //   } else if (event.deltaY > 0) {

      //   }

   });

});

