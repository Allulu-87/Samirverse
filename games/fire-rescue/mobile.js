/* Fire Rescue: on phones, show the whole game window as soon as the page opens and again after Start. */
(function(){
  const K=window.KidsSDK;if(!K)return;
  const focus=()=>K.focusStage();
  addEventListener('load',()=>setTimeout(focus,250));
  const go=document.getElementById('go');if(go)go.addEventListener('click',()=>setTimeout(focus,60));
  // stop the page from scrolling while a finger is on a driving or water button
  document.querySelectorAll('.ctl').forEach(b=>b.addEventListener('touchstart',e=>{if(b.dataset.k)e.preventDefault()},{passive:false}));
})();

/* phones: pin the game window to the visible screen once the game starts, so the GO button is never cut off */
(function(){
  const K=window.KidsSDK,vv=window.visualViewport;
  const setVV=()=>document.documentElement.style.setProperty('--vvh',Math.round(vv?vv.height:innerHeight)+'px');setVV();
  (vv||window).addEventListener('resize',setVV);addEventListener('orientationchange',()=>setTimeout(setVV,300));
  const go=document.getElementById('go');
  if(go)go.addEventListener('click',()=>{if(K&&K.isPhoneLayout&&!K.isPhoneLayout())return;window.scrollTo(0,0);document.body.classList.add('kg-playing');setVV()});
})();
