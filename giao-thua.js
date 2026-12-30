(() => {
  const box = $('#dreamBox');
  const input = $('#dreamText');
  const flight = $('#flight');
  const page = $('.site');
  let opener;
  $('#fireworks').setAttribute('aria-label','Bắn pháo hoa');
  $('#fireworks').title='Bắn pháo hoa';
  $('[data-open="dream"]').onclick = () => { opener=document.activeElement; box.showModal(); };
  $('#cancelDream').onclick = () => box.close();
  box.onclose = () => { input.value=''; input.setCustomValidity(''); };
  input.oninput = () => input.setCustomValidity('');
  document.getElementById("skipFlight").onclick=()=>finish(false);
  let finishTimer;
  function finish(celebrate){
    if(flight.hidden) return;
    clearTimeout(finishTimer);
    flight.hidden=true;
    flight.querySelectorAll('.distant').forEach(el=>el.remove());
    flight.getAnimations({subtree:true}).forEach(animation=>animation.cancel());
    flight.querySelector('p').textContent='';
    page.inert=false;
    opener.focus({preventScroll:true});
    if(celebrate && !reduced.matches){
      launch(w*.5,h*.18,0,1);
      launch(w*.24,h*.24,180,0);
      launch(w*.78,h*.25,370,2);
    }
  }
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape') finish(false);
  });
  $('#dreamForm').onsubmit = e => {
    e.preventDefault();
    const wish=input.value.trim();
    if(!wish){
      input.setCustomValidity('Hãy viết điều ước của bạn.');
      input.reportValidity();
      return;
    }
    box.close();
    page.inert=true;
    flight.hidden=false;
    document.getElementById("skipFlight").focus({preventScroll:true});
    const words=flight.querySelector('p');
    words.textContent=wish;
    const duration=Math.max(5100, wish.length*82);
    finishTimer=setTimeout(()=>finish(true),duration);
    if(reduced.matches) return;
    const timing={duration,fill:'both',easing:'ease-in-out'};
    flight.animate([{opacity:0},{opacity:1,offset:.12},{opacity:1,offset:.81},{opacity:0}],timing);
    flight.querySelector('.paperLight').animate([
      {transform:'translateY(80vh) scale(.4)'},
      {transform:'translateY(4vh) rotate(-6deg)',offset:.25},
      {transform:'translateY(-4vh) rotate(5deg)',offset:.56},
      {transform:'translateY(-44vh) scale(.16)'}
    ],timing);
    words.animate([{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none',offset:.29},{opacity:1,offset:.77},{opacity:0}],timing);
    for(let i=0;i<20;i++){
      const light=document.createElement('div');
      light.className='paperLight distant';
      const scale=.09+Math.random()*.32;
      const drift=Math.random()*80-40;
      light.style.left=(i%2?68+Math.random()*30:Math.random()*28)+'%';
      flight.prepend(light);
      light.animate([
        {transform:'translate(-50%,0) scale('+scale+') rotate(-9deg)'},
        {transform:'translate(calc(-50% + '+drift+'px),-135vh) scale('+scale*.55+') rotate(8deg)'}
      ],{duration:duration*(.8+Math.random()),delay:duration*(Math.random()-.5),fill:'both'});
    }
  };
})();
