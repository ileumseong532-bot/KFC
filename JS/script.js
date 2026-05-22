document.addEventListener('DOMContentLoaded', () => {

    const header = document.querySelector('.header');
  
    window.addEventListener('scroll', () => {
  
      if (window.scrollY > 10) {
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
      } else {
        header.style.boxShadow = 'none';
      }
  
    });
  
  });