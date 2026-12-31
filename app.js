const $ = selector => document.querySelector(selector);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const midnight = Date.parse('2027-02-06T00:00:00+07:00');
const digits = document.querySelectorAll('.clock b');
let counting = false;
let tickTimer;
function updateFinalMinute(seconds){
  const active = seconds > 0 && seconds <= 60;
  const page = $('.page');
  if(active && !page.classList.contains('last-minute')){
    $('#caption').textContent = 'Phút cuối đón giao thừa';
  }
  page.classList.toggle('last-minute', active);
  const overlay = $('#finalSeconds');
  overlay.hidden = !active || seconds > 10;
  if (!overlay.hidden) overlay.querySelector('strong').textContent = seconds;
}
function tick() {
  const t = Math.ceil((midnight - Date.now()) / 1000);
  updateFinalMinute(t);
  if (t <= 0) {
    $('#caption').textContent = 'Chúc mừng năm mới Đinh Mùi!';
    $('.clock').style.display = 'none';
    $('#caption').style.marginBottom = '28px';
    if (!document.hidden && (counting || Date.now()-midnight < 10000)) celebrateMidnight();
    counting = false;
    return;
  }
  counting = true;
  [Math.floor(t/86400),Math.floor(t/3600)%24,Math.floor(t/60)%60,t%60]
    .forEach((v,i) => {
      const next = String(v).padStart(2,'0');
      if (digits[i].textContent === next) return;
      digits[i].textContent = next;
      if (!reduced.matches && !document.hidden && heroVisible) {
        digits[i].animate([
          {opacity:.65,transform:'translateY(-.12em)'},
          {opacity:1,transform:'none'}
        ],{duration:220,easing:'ease-out'});
      }
    });
  tickTimer = setTimeout(tick, 1000 - Date.now()%1000);
}

const wishes = [
  ['Bình an','Chúc bạn một năm lòng nhẹ như mây, đi xa có người mong, trở về có người đợi.'],
  ['Tài lộc','Chúc bạn năm mới làm ăn thuận lợi, tiền đầy túi, niềm vui đầy nhà.'],
  ['Sum vầy','Chúc nhà mình năm nay có thêm nhiều bữa cơm đông đủ, nhiều chuyện vui để kể cho nhau.'],
  ['Như ý','Chúc bạn đủ can đảm để bắt đầu điều mình ấp ủ và đủ bền lòng để thấy ngày đơm hoa.'],
  ['Sức khỏe','Chúc bạn sáng dậy đầy năng lượng, tối ngủ thật ngon, cả năm khỏe mạnh và yêu đời.'],
  ['Duyên lành','Chúc bạn đi đâu cũng gặp người tử tế, đến đâu cũng có bạn hiền.'],
  ['May mắn','Chúc bạn năm mới gặp nhiều bất ngờ dễ thương, mở cửa đón xuân, mở lòng đón hỷ.'],
  ['Khởi sắc','Mong công việc của bạn có thêm những khởi đầu thú vị, mỗi tháng lại có một tin vui để kể.'],
  ['Hạnh phúc','Chúc hai người luôn dành cho nhau những buổi hẹn thật vui, cả trong những ngày bận rộn nhất.'],
  ['Đỗ đạt','Chúc bạn học đâu nhớ đó, vào phòng thi thật bình tĩnh, ra về với nụ cười thật tươi.'],
  ['An khang','Kính chúc ông bà năm mới mạnh khỏe, mỗi mùa xuân lại cùng con cháu chụp thêm một tấm hình.'],
  ['Yêu thương','Chúc ba mẹ luôn khỏe, ít lo toan và có thêm thời gian làm những điều mình thích.'],
  ['Hội ngộ','Mong năm nay những cuộc hẹn còn dang dở đều thành những bữa gặp mặt rộn tiếng cười.'],
  ['Tự tại','Mong bạn có những sớm mai thong thả, đủ thời gian uống hết tách trà khi còn ấm.'],
  ['Vững vàng','Chúc bạn vững tay lái qua những khúc quanh, phía trước luôn có con đường mình muốn đi.'],
  ['Thảnh thơi','Chúc năm nay lịch có thêm ngày nghỉ, căn bếp có thêm món ngon và những chuyến đi có thêm bạn đồng hành.'],
  ['Bội thu','Chúc những hạt giống bạn âm thầm gieo suốt năm qua mùa này đã kịp trổ hoa, kết trái.'],
  ['Cát tường','Chúc gia đình bạn đón xuân ấm áp, trong nhà hòa thuận, ngoài ngõ rộn ràng tin vui.']
];
const luckyAmounts = [2027, 16888, 68686, 88888, 168000, 202700, 686868, 999999];
const modal = $('#luck');
const packetNames = ['Phúc','Lộc','Thọ','An','Tài','Hỷ'];
const luckKey = 'tet-2027.daily-envelope';
const vietnamDate = new Intl.DateTimeFormat('en-CA',{
  timeZone:'Asia/Ho_Chi_Minh', year:'numeric',month:'2-digit',day:'2-digit'
});
let memoryPick, revealTimer;
function today(){return vietnamDate.format(Date.now());}
function readPick(){
  let pick;
  try { pick=JSON.parse(localStorage.getItem(luckKey)); } catch {}
  for(const p of [pick,memoryPick]){
    if(p?.date===today() && Number.isInteger(p.slot) && packetNames[p.slot] &&
      Number.isInteger(p.wish) && wishes[p.wish] && luckyAmounts.includes(p.amount)) return p;
  }
}
function showPick(p,fresh=false){
  clearTimeout(revealTimer);
  $('#picker').hidden=true;
  $('#prize').hidden=false;
  modal.classList.remove('choosing');
  modal.setAttribute('aria-labelledby','fortune');
  $('#selectedPacket').textContent='Bao '+packetNames[p.slot];
  $('#fortune').textContent=wishes[p.wish][0];
  $('#amount').textContent=p.amount.toLocaleString('vi-VN')+' ₫';
  $('#wish').textContent=wishes[p.wish][1];
  $('#copy').textContent='Sao chép lời chúc';
  $('#nextTurn').textContent='Lượt mới lúc 0 giờ ngày mai theo giờ Việt Nam.';
  try {
    if(!localStorage.getItem(luckKey)) throw new Error();
  } catch { $('#nextTurn').textContent='Trình duyệt chỉ giữ kết quả trong lần mở trang này.'; }
  if(!modal.open) modal.showModal();
  modal.scrollTop=0;
  $('#close').focus({preventScroll:true});
  if(fresh){
    modal.classList.add('reveal');
    celebrateFortune();
  }
}
function deal(pool){
  const entries=[...pool];
  return packetNames.map(()=>entries.splice(Math.floor(Math.random()*entries.length),1)[0]);
}
function openPackets(){
  modal.classList.remove('reveal');
  const existing=readPick();
  if(existing) return showPick(existing);
  const amounts=deal(luckyAmounts);
  const messages=deal(wishes.map((_,i)=>i));
  const grid=$('#packets');
  grid.replaceChildren();
  $('#picker').hidden=false;
  $('#prize').hidden=true;
  modal.classList.add('choosing');
  modal.setAttribute('aria-labelledby','pickTitle');
  packetNames.forEach((name,slot)=>{
    const button=document.createElement('button');
    button.className='packet';
    button.setAttribute('aria-label','Mở bao '+name);
    button.style.setProperty('--order',slot);
    button.innerHTML='<span class="fold"></span><span class="stamp">'+name+'</span><span class="yearMark">2027</span>';
    button.onclick=()=>{
      const saved=readPick();
      if(saved) return showPick(saved);
      const result={date:today(),slot,wish:messages[slot],amount:amounts[slot]};
      memoryPick=result;
      try {localStorage.setItem(luckKey,JSON.stringify(result));} catch {}
      for(const item of grid.children) item.disabled=true;
      button.classList.add('chosen');
      if(reduced.matches) showPick(result,true);
      else revealTimer=setTimeout(()=>showPick(result,true),560);
    };
    grid.append(button);
  });
  modal.showModal();
  modal.scrollTop=0;
}
document.querySelectorAll('[data-open="draw"]').forEach(button => button.onclick = openPackets);
modal.onclose=()=>{
  clearTimeout(revealTimer);
  modal.querySelectorAll('.confetti').forEach(piece=>piece.remove());
};
window.addEventListener('storage',e=>{
  if(e.key===luckKey && modal.open && !$('#picker').hidden){
    const result=readPick();
    if(result) showPick(result);
  }
});
$('#close').onclick = () => modal.close();
modal.onclick = e => {
  if (e.target !== modal) return;
  const r = modal.getBoundingClientRect();
  if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) modal.close();
};
$('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('#wish').textContent);
    $('#copy').textContent = 'Đã sao chép ✓';
  } catch {
    window.getSelection().selectAllChildren($('#wish'));
    $('#copy').textContent = 'Chọn Sao chép trên thiết bị';
  }
};

// Draw in CSS pixels. Cache the glow once for each spark colour.
const sky = $('#sky').getContext('2d');
const show = $('#show').getContext('2d');
const random = Math.random;
const tau = Math.PI*2;
const lights = ['#ffbe39','#ff5234','#ff9cce','#80e7ff','#ffe596'].map(color => {
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 48;
  const c = sprite.getContext('2d');
  const glow = c.createRadialGradient(24,24,0,24,24,24);
  glow.addColorStop(0,'white');
  glow.addColorStop(.12,color);
  glow.addColorStop(.33,color+'60');
  glow.addColorStop(1,color+'00');
  c.fillStyle = glow;
  c.fillRect(0,0,48,48);
  return sprite;
});
function shine(c,x,y,r,tint=0){
  c.drawImage(lights[tint],x-r,y-r,2*r,2*r);
}
let w,h,halo;
const compact = matchMedia('(max-aspect-ratio:1/1),(max-width:599px)');
const lightMode = navigator.hardwareConcurrency <= 4 || navigator.deviceMemory <= 4 || navigator.connection?.saveData;
function resize(){
  const scale = Math.min(lightMode ? 1 : 1.5, devicePixelRatio);
  w = sky.canvas.clientWidth;
  h = sky.canvas.clientHeight;
  // Align the light trails with the sun in the different background crops.
  const scene = $('.scene');
  let width=w, height=h, center=false;
  if(compact.matches || matchMedia('(min-aspect-ratio:19/10)').matches){
    height=scene.offsetHeight;
    width=height*1.6;
  }else if(matchMedia('(max-aspect-ratio:13/10)').matches){
    width=w*1.08;
    height=width/1.6;
    center=true;
  }
  halo={
    x:center ? .697*w : w-.303*width,
    y:scene.offsetTop+(scene.offsetHeight-height)/2+.372*height,
    rx:width*.232,ry:height*.371
  };
  for (const context of [sky,show]){
    context.canvas.width = w*scale;
    context.canvas.height = h*scale;
    context.setTransform(scale,0,0,scale,0,0);
    context.globalCompositeOperation = 'lighter';
  }
}
resize();
new ResizeObserver(resize).observe($('.page'));

const dust = Array.from({length:115},()=>({
  x:random(),y:random(),size:random(),phase:random()*tau
}));
const trail = [];
const pollen=Array.from({length:lightMode?42:95},()=>({
  age:random(),offset:random()-.5,frequency:3+random()*5
}));

function goldTrail(t,angle,length){
  const {x,y,rx,ry}=halo;
  sky.save();
  sky.translate(x,y);
  const r=Math.min(1,rx/260);
  const hx=Math.cos(angle)*rx, hy=Math.sin(angle)*ry;
  for(let i=0;i<48;i++){
    const u=i/48;
    sky.globalAlpha=.92*(1-u)**2;
    sky.beginPath();
    sky.ellipse(0,0,rx,ry,0,angle-(u+1/48)*length,angle-u*length+.001);
    sky.strokeStyle='#ffda67';
    sky.lineWidth=r*(3-u*2);
    sky.stroke();
  }
  for(const p of pollen){
    const u=(p.age+t*.53)%1;
    const a=angle-u*length;
    const d=(6+u*60)*p.offset*r;
    sky.globalAlpha=(1-u)*(.63+.36*Math.sin(t*p.frequency+p.age*40));
    shine(sky,(rx+d)*Math.cos(a),(ry+d)*Math.sin(a),r*(4+9*p.age),4);
  }
  sky.globalAlpha=.95;
  shine(sky,hx,hy,50*r,0);
  sky.translate(hx,hy);
  sky.rotate(angle*.5);
  sky.scale(r,r);
  sky.fillStyle='#fffdd2';
  sky.beginPath();
  sky.moveTo(0,-23);
  for(let i=0;i<4;i++){
    sky.quadraticCurveTo(1,-1,23,0);
    sky.rotate(Math.PI/2);
  }
  sky.fill();
  sky.restore();
}

function blossom(t,i){
  const speed=8+i%5;
  const u=(t/speed+i*.618)%1;
  const size=(compact.matches? .72 : 1)*(9+i%4*3);
  let x=w*((i*.382+.09)%1)+Math.sin(t*.95+i*2)*38;
  const y=u*(h+70)-35;
  // Leave the countdown unobstructed.
  const edge=(i%2? (compact.matches?w:w*.465)-22:20)+Math.sin(t+i)*16;
  const blend=compact.matches ? Math.max(0,Math.min(1,(y-halo.y+halo.ry)/160)) : (i<5?0:1);
  x=edge+(x-edge)*blend;
  sky.save();
  sky.globalCompositeOperation='source-over';
  sky.translate(x,y);
  sky.rotate(t*.8+i);
  sky.scale(size*(.65+.35*Math.sin(t*2+i)),size);
  sky.globalAlpha=.75+.23*Math.sin(t+i);
  sky.fillStyle=i%3?'#ffc33b':'#ffe6a1';
  for(let j=0;j<5;j++){
    sky.beginPath();
    sky.ellipse(0,-.55,.39,.51,0,0,tau);
    sky.fill();
    sky.rotate(tau/5);
  }
  sky.fillStyle='#cf4510';
  sky.beginPath();
  sky.arc(0,0,.22,0,tau);
  sky.fill();
  sky.restore();
}

function celebrateFortune(){
  modal.querySelectorAll('.confetti').forEach(piece=>piece.remove());
  if(reduced.matches) return;
  for(let i=0;i<38;i++){
    const piece=document.createElement('span');
    piece.className='confetti';
    const x=(random()-.5)*420;
    const y=140+random()*250;
    piece.style.background=['#ffdb56','#e94a25','#fff4b2'][i%3];
    if(i%3===0) piece.classList.add("coin");
    modal.append(piece);
    const motion=piece.animate([
      {transform:'translate(0,0) scale(0)',opacity:0},
      {transform:'translate('+x*.75+'px,-'+y+'px) rotate(240deg)',opacity:1,offset:.4},
      {transform:'translate('+x+'px,60px) rotate(620deg)',opacity:0}
    ],{duration:1100+random()*550,delay:160+random()*180,easing:'ease-out',fill:'both'});
    motion.onfinish=()=>piece.remove();
  }
}
let lastMove = 0;
$('.page').addEventListener('pointermove',e=>{
  if(reduced.matches || document.querySelector("dialog[open]") || e.timeStamp-lastMove<18) return;
  lastMove=e.timeStamp;
  if(e.pointerType==='mouse'){
    $('.scene').style.translate=((e.clientX/w-.5)*8)+'px '+((e.pageY/h-.5)*6)+'px';
  }
  trail.push({x:e.pageX,y:e.pageY,t:performance.now(),drift:random()-.5});
});
let heroVisible=true;
new IntersectionObserver(([entry])=>{
  if(heroVisible === entry.isIntersecting) return;
  heroVisible=entry.isIntersecting;
  toggleMotion();
}).observe($('.page'));
let ambientFrame,previous=0;
function ambient(now){
  if (reduced.matches || document.hidden || !heroVisible) return;
  ambientFrame=requestAnimationFrame(ambient);
  if(now-previous<(lightMode?48:30) || document.querySelector('dialog[open]') || $('.site').inert) return;
  previous=now;
  const t=now/1000;
  sky.clearRect(0,0,w,h);
  goldTrail(t,t*.78-2.8,1.8);
  goldTrail(t,t*.78+.34,1.15);
  for(let i=0;i<(compact.matches?7:11);i++) blossom(t,i);
  autoFireworks(now);
  dust.forEach(({x,y,size,phase},i)=>{
    if(w<600 && i>65) return;
    const wave=Math.sin(t*1.4+phase);
    const px=x*w+wave*18;
    if(i<14){
      const py=((y+t*(.026+size*.045))%1)*(h+40)-20;
      sky.save();
      sky.translate(px+Math.sin(t+phase)*28,py);
      sky.rotate(phase+t*.95);
      sky.scale(.3+.7*Math.abs(wave),1);
      sky.globalAlpha=.35+.45*size;
      sky.fillStyle='#ffb22b';
      sky.beginPath();
      sky.ellipse(0,0,2+size*2,4+size*5,0,0,tau);
      sky.fill();
      sky.restore();
    }else{
      sky.globalAlpha=.36+.3*wave;
      shine(sky,px,((y+1-t*.01)%1+1)%1*h,2+size*6);
    }
  });
  while(trail.length && now-trail[0].t>550) trail.shift();
  for(const p of trail){
    const u=Math.max(0,(now-p.t)/550);
    sky.globalAlpha=1-u;
    shine(sky,p.x+u*p.drift*40,p.y+u*u*38,10-u*8,4);
  }
}
function toggleMotion(){
  cancelAnimationFrame(ambientFrame);
  sky.clearRect(0,0,w,h);
  trail.length=0;
  backgroundShells.length=0;
  nextLaunch=0;
  if(!reduced.matches && heroVisible && !document.hidden) ambientFrame=requestAnimationFrame(ambient);
}
// Each shell follows a timed ascent, then its sparks slow down under drag.
let shells=[],frame=0;
let backgroundShells=[],nextLaunch=0,launchIndex=0;
function autoFireworks(now){
  if(document.querySelector("dialog[open]") || document.querySelector(".site").inert || shells.length) return;
  if(now>=nextLaunch){
    const spots=compact.matches
      ? [[.9,.17],[.12,.58],[.09,.16],[.88,.68]]
      : [[.41,.15],[.1,.8],[.93,.39],[.055,.3],[.51,.76]];
    const [x,y]=spots[launchIndex%spots.length];
    launch(x*w,y*h,0,launchIndex%3,true);
    nextLaunch=now+(launchIndex===0?650:1850+random()*700);
    launchIndex++;
  }
  backgroundShells=backgroundShells.filter(s=>now-s.t<2050);
  sky.save();
  paintShells(sky,backgroundShells,now);
  sky.restore();
}
// Unit coordinates for the three finale shapes.
const yearDots=[];
const two=['111','001','111','100','111'];
const zero=['111','101','101','101','111'];
const seven=['111','001','010','010','010'];
[two,zero,two,seven].forEach((digit,n)=>digit.forEach((row,y)=>{
  [...row].forEach((bit,x)=>{if(bit==='1')yearDots.push([(4*n+x-7)/7,(y-2)/7]);});
}));
function launch(x,y,delay=0,kind=0,automatic=false){
  const radius=automatic ? Math.min(w*.23,h*.17) : Math.min(w*.36,h*.29)*(random()*.34+.75);
  const tint=automatic ? [0,1,4][kind] : Math.floor(random()*lights.length);
  const count=kind===5?yearDots.length:lightMode?45:w<600?68:108;
  const sparks=Array.from({length:count},(_,i)=>{
    if(kind>=3){
      const t=tau*i/count;
      const r=.72+.25*Math.cos(5*t);
      const [dx,dy]=kind===5?yearDots[i]:kind===4?[r*Math.sin(t),-r*Math.cos(t)]:
        [Math.sin(t)**3,(-13*Math.cos(t)+5*Math.cos(2*t)+2*Math.cos(3*t)+Math.cos(4*t))/16];
      return {vx:dx*radius,vy:dy*radius,life:1.85,color:4,phase:0};
    }
    const a=i*2.39996;
    const speed=kind===1?1:Math.sqrt(random());
    return {vx:Math.cos(a)*speed*radius,vy:Math.sin(a)*speed*radius,
      life:1.15+random()*.85,color:i%4?tint:4,phase:random()*tau};
  });
  const flight=reduced.matches?0:automatic?510:650;
  const shell={x,y,sparks,t:performance.now()+delay+flight,flight,kind};
  if(automatic) return backgroundShells.push(shell);
  shells.push(shell);
  if(shells.length>10) shells.shift();
  if(!frame) frame=requestAnimationFrame(paint);
}
function paint(now){
  show.clearRect(0,0,w,h);
  shells=shells.filter(s=>now-s.t<(reduced.matches?420:2100));
  paintShells(show,shells,now);
  frame=shells.length?requestAnimationFrame(paint):0;
}
function paintShells(show,active,now){
  for (const {x,y,sparks,t,flight,kind} of active){
    const elapsed=(now-t)/1000;
    if(elapsed<0){
      if(now<t-flight || !flight) continue;
      for(let j=0;j<26;j++){
        const u=(t-now)/flight+j*.009;
        show.globalAlpha=(1-j/26)**2;
        shine(show,x+u*28+Math.sin(u*16)*2,y+(h-y)*u**1.6,j?6:17);
      }
      continue;
    }
    show.globalAlpha=Math.max(0,1-elapsed*4)*.72;
    shine(show,x,y,115);
    for(const s of sparks){
      const age=elapsed/(reduced.matches ? .42 : s.life);
      if(age>=1) continue;
      const time=reduced.matches ? .42 : elapsed;
      const drag=1-Math.exp(-time*2.6);
      const gravity=kind===2?90:46;
      const px=x+s.vx*drag,py=y+s.vy*drag+gravity*time*time;
      show.globalAlpha=(1-age)*(.77+.23*Math.sin(s.phase+elapsed*26));
      shine(show,px,py,8-age*4,s.color);
      if(reduced.matches) continue;
      const past=Math.max(0,time-.07);
      const before=1-Math.exp(-past*2.6);
      show.beginPath();
      show.moveTo(px,py);
      show.lineTo(x+s.vx*before,y+s.vy*before+gravity*past*past);
      show.strokeStyle='#ffe5a2';
      show.lineWidth=1.35-age;
      show.stroke();
    }
  }
}
toggleMotion();
reduced.addEventListener('change',toggleMotion);
document.addEventListener('visibilitychange',()=>{
  toggleMotion();
  clearTimeout(tickTimer);
  if (!document.hidden && counting) {
    if(Date.now()-midnight >= 10000) counting=false;
    tick();
  }
});
$('#fireworks').onclick=()=>{
  if(reduced.matches) return launch(w*.5,h*.25);
  [[.25,.26],[.75,.32],[.49,.18],[.12,.41],[.84,.2],[.36,.3],[.6,.34],[.5,.29],[.5,.22]]
    .forEach(([x,y],i)=>launch(x*w,y*h,i*395+(i===8?880:0),i===8?5:i===7?3:i===2?4:i%3));
};
$('.page').addEventListener('click',e=>{
  if(!e.target.closest('button,a,input') && !window.getSelection().toString()) launch(e.pageX,e.pageY,0,Math.floor(random()*3));
});

function celebrateMidnight(){
  const banner = $('#midnightShow');
  if(!banner.hidden) return;
  banner.hidden=false;
  if(!reduced.matches){
    for(let i=0;i<20;i++){
      const x=[.17,.82,.5,.29,.7][i%5];
      setTimeout(()=>launch(w*x,h*(.12+random()*.28),0,i%3),i*360);
    }
  }
  setTimeout(()=>{banner.hidden=true;},9000);
}
tick();

// Start on load, or on the first gesture when audible autoplay is blocked.
const audio = $('#soundtrack');
const musicButton = $('#music');
const volume = $('#volume');
const volumeKey = 'tet-2027.volume';
try {
  const saved=Number(localStorage.getItem(volumeKey));
  if(saved>=1 && saved<=100)volume.value=saved;
} catch {}
function applyVolume(){
  audio.volume=Number(volume.value)/100 * ($('#studio').open ? .45 : 1);
}
volume.oninput=applyVolume;
volume.onchange=()=>{
  try{localStorage.setItem(volumeKey,volume.value);}catch{}
};
new MutationObserver(applyVolume).observe($('#studio'),{attributes:true,attributeFilter:['open']});
applyVolume();
const musicKey = 'tet-2027.music';
let musicEnabled = true;
try { musicEnabled = localStorage.getItem(musicKey) !== 'off'; } catch {}

function syncMusic() {
  const playing = !audio.paused;
  musicButton.classList.toggle('playing', playing);
  musicButton.title = playing ? 'Tắt nhạc' : 'Phát nhạc';
  musicButton.setAttribute('aria-label', musicButton.title);
}
function stopRetrying() {
  document.removeEventListener('click', retryMusic, true);
  document.removeEventListener('touchend', retryMusic, true);
  document.removeEventListener('keydown', retryMusic, true);
}
function retryMusic(event) {
  if (musicButton.contains(event.target) || event.repeat || event.ctrlKey || event.altKey || event.metaKey) return;
  if (audio.paused) playMusic();
}
function playMusic() {
  audio.play().catch(syncMusic);
}
audio.onplaying = () => {
  stopRetrying();
  syncMusic();
};
audio.onpause = syncMusic;
musicButton.onclick = () => {
  stopRetrying();
  musicEnabled = audio.paused;
  try { localStorage.setItem(musicKey, musicEnabled ? 'on' : 'off'); } catch {}
  if (audio.paused) playMusic();
  else audio.pause();
  syncMusic();
};
if (musicEnabled && audio.paused) {
  document.addEventListener('click', retryMusic, true);
  document.addEventListener('touchend', retryMusic, {capture:true, passive:true});
  document.addEventListener('keydown', retryMusic, true);
  playMusic();
} else {
  syncMusic();
}
