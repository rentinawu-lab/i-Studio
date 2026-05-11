import { useEffect } from 'react';

export const useOwlCarousel = () => {
  useEffect(() => {
    const $ = window.$;
    if ($ && $.fn.owlCarousel) {
      // Header carousel
      $(".header-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        loop: true,
        dots: true,
        items: 1
      });

      // Testimonials carousel
      $(".testimonial-carousel").owlCarousel({
        items: 1,
        autoplay: true,
        smartSpeed: 1000,
        animateIn: 'fadeIn',
        animateOut: 'fadeOut',
        dots: true,
        loop: true,
        nav: false
      });
    }
  }, []);
};
