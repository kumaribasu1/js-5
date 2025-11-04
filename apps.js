let sideBar = document.querySelector('.sideBar');
let menuBar = document.querySelector('.menubar');
let crossBar = document.querySelector('.cross');

menuBar.addEventListener('click', function() {
  sideBar.classList.add('active');
});

crossBar.addEventListener('click', function() {
  sideBar.classList.remove('active');
});


let scroll = document.querySelector('.scroll');

window.addEventListener('scroll' , function(){
    let topToBottomRange = window.scrollY;
    if (topToBottomRange > 200){
        scroll.classList.add('scroll-active');
    }else{
         scroll.classList.remove('scroll-active');
    }

});


let body = document.querySelector('body');
let progressScroll = document.querySelector('.progressScroll');

window.addEventListener('scroll',function() {
  let totalScrollHeight = body.clientHeight - window.innerHeight;
  let topToBottomRange = window.scrollY;
 let result = Math.round(( 100 * topToBottomRange / totalScrollHeight));
 
  progressScroll.style.width = result + '%';
});

