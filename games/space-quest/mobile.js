/* Space Quest on phones: keep the chosen level button in view and show its picture after switching. */
(function(){
  const K=window.KidsSDK;if(!K)return;
  document.querySelectorAll('.lvbtn').forEach(b=>b.addEventListener('click',()=>{
    b.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'});
    if(K.isPhoneLayout()){const lv=document.getElementById('lv'+b.dataset.lv);if(lv)setTimeout(()=>{const top=lv.getBoundingClientRect().top+scrollY-(document.querySelector('.levels').offsetHeight+(parseInt(getComputedStyle(document.documentElement).getPropertyValue('--kgbar'))||62)+6);scrollTo({top,behavior:'smooth'})},60)}
  }));
})();
