/* Planet Smasher on phones: open with the planet and the weapon row in view, and keep the
   picked weapon visible in the swipe row. */
(function(){
  const K=window.KidsSDK;if(!K)return;
  addEventListener('load',()=>setTimeout(()=>K.focusStage(),250));
  document.addEventListener('click',e=>{const w=e.target.closest('.wb');if(w)w.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'});
    if(e.target.closest('.pb,#fix,#again'))setTimeout(()=>K.focusStage(),60)});
})();
