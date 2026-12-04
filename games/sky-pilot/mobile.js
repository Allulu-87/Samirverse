/* Sky Pilot on phones: floating buttons on the game window that mirror the main button of
   whichever panel is showing (hangar, flying, arrived), so nothing needs scrolling to play. */
(function(){
  const K=window.KidsSDK,$=s=>document.querySelector(s);
  const stage=$('#stage');if(!stage)return;
  const wrap=document.createElement('div');wrap.className='fabs';
  wrap.innerHTML='<button class="fab small" id="fab-more" type="button"></button><button class="fab" id="fab-main" type="button"></button>';
  stage.appendChild(wrap);
  const main=$('#fab-main'),more=$('#fab-more');
  const focus=()=>K&&K.focusStage();
  const vis=id=>{const el=$(id);return el&&!el.hidden};
  function mode(){return vis('#p-fly')?'fly':vis('#p-done')?'done':'menu'}
  function sync(){const m=mode();
    if(m==='menu'){main.textContent=$('#start').textContent;main.className='fab';more.textContent='Plane & city ↓';more.hidden=false}
    else if(m==='fly'){const g=$('#gear');main.textContent=g.textContent;main.className='fab gear'+(g.classList.contains('up')?' up':'');more.hidden=true}
    else{main.textContent=$('#again').textContent;main.className='fab';more.textContent='New city ↓';more.hidden=false}}
  main.addEventListener('click',()=>{const m=mode();if(m==='menu'){$('#start').click();setTimeout(focus,80)}else if(m==='fly'){$('#gear').click()}else{$('#again').click();setTimeout(focus,80)}sync()});
  more.addEventListener('click',()=>{const p=mode()==='done'?$('#p-done'):$('#p-menu');if(p)p.scrollIntoView({behavior:'smooth',block:'start'})});
  // when a city or plane is picked below, bring the game window back
  document.addEventListener('click',e=>{if(e.target.closest('#start,#again,#tohangar'))setTimeout(()=>{sync();focus()},80)});
  setInterval(sync,300);sync();
  addEventListener('load',()=>setTimeout(focus,250));
})();
