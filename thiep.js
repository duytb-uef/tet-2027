(() => {
  const studio = $('#studio');
  const card = $('#card');
  const c = card.getContext('2d');
  const colors = [
    ['#580310','#bf2115','#ff832c','#8f0810'],
    ['#090d32','#303568','#ce6a68','#171733'],
    ['#012829','#00665b','#ffaf48','#023436'],
    ['#601531','#a33755','#ffb899','#6c1032'],
    ['#592107','#a54509','#fac039','#72340e'],
    ['#3c041d','#950a3a','#fe7e7e','#631432'],
    ['#662008','#a93411','#f7ae42','#6b1305'],
    ['#100f0d','#362a21','#aa782b','#211910']
  ];
  let theme = 0;
  const gold = '#ffdc87';
  function line(x,y,u,v,color=gold,weight=2){
    c.beginPath(); c.moveTo(x,y); c.lineTo(u,v);
    c.strokeStyle=color; c.lineWidth=weight; c.stroke();
  }
  function oval(x,y,rx,ry,color){
    c.beginPath(); c.ellipse(x,y,rx,ry,0,0,tau);
    c.fillStyle=color; c.fill();
  }
  function lantern(x,y,k){
    c.save();
    c.translate(x,y); c.scale(k,k);
    const lit = c.createRadialGradient(0,10,2,0,10,145);
    lit.addColorStop(0,'#ffd463bb'); lit.addColorStop(1,'#ff800000');
    c.fillStyle=lit; c.fillRect(-160,-160,320,320);
    line(0,-650,0,190);
    for(let j=-5;j<=5;j++) line(j,118,j*1.8,186-Math.abs(j),gold,2);
    oval(0,110,10,12,'#ff7624');
    const silk=c.createRadialGradient(-6,18,5,0,0,98);
    silk.addColorStop(0,'#ffe281');silk.addColorStop(.48,'#ff6f18');silk.addColorStop(1,'#9c0010');
    oval(0,0,94,76,silk);
    for(const r of [27,63,83,94]){
      c.beginPath();c.ellipse(0,0,r,76,0,0,tau);
      c.strokeStyle='#ffde7daa';c.lineWidth=2;c.stroke();
    }
    for(const y of [-79,67]){
      c.fillStyle=gold;c.fillRect(-38,y,76,12);
      c.fillStyle='#9a4115';c.fillRect(-30,y+4,60,4);
    }
    c.restore();
  }
  function flower(x,y,r){
    c.save();c.translate(x,y);c.rotate(x);
    for(let i=0;i<5;i++){
      c.rotate(tau/5);oval(0,-r*.58,r*.4,r*.55,theme===3?(i%2?'#ffe8ee':'#ffadcc'):(i%2?gold:'#ffb64a'));
    }
    oval(0,0,r*.23,r*.23,'#b52e0b');
    c.restore();
  }
  function label(text,y,font,color=gold,width=840){
    c.font=font;c.fillStyle=color;c.fillText(text,540,y,width);
  }
  function wrap(text){
    const rows=[];
    let current='';
    for(const word of text.trim().split(/\s+/u)){
      const candidate=current+word;
      if(current && c.measureText(candidate).width>820){
        rows.push(current); current='';
      }
      for(const ch of word){
        if(c.measureText(current+ch).width>820){rows.push(current);current='';}
        current+=ch;
      }
      current+=' ';
    }
    if(current)rows.push(current.trim());
    return rows;
  }
  const fontOptions=['"Times New Roman"','"Times New Roman"','Arial'];
  const inkOptions=['#fff7df','#ffdf82','#ffd2df'];
  let portrait=null,signed=false,revision=0;
  const pad=$('#signature');
  const pen=pad.getContext('2d');
  function decorate(){
    c.save();
    if(theme===0){
      lantern(135,211,1);lantern(266,117,.48);lantern(946,164,.83);lantern(837,93,.4);
    }else if(theme===1){
      oval(905,168,86,86,'#fff2be');
      for(let i=0;i<3;i++) lantern(90+i*84,110+(i%2)*76,.43);
      for(let i=0;i<65;i++) oval((i*123)%1000+40,(i*i*17)%880+50,i%4+1,i%4+1,'#fffcebb0');
    }else if(theme===2){
      for(const x of [120,960]){
        line(x,35,x,239,gold,3);
        for(let i=0;i<3;i++){
          c.beginPath();c.arc(x,226,54+i*9,0,tau);c.strokeStyle=gold;c.stroke();
        }
        flower(x,226,42);
        for(let k=-3;k<=3;k++) line(x+k*2,299,x+k*4,400-Math.abs(k)*8,gold,3);
      }
    }else if(theme===3){
      for(let side=0;side<2;side++){
        c.save();if(side){c.translate(1080,0);c.scale(-1,1);}
        for(let i=0;i<7;i++){
          const x=77+i*35,y=290-i*38;
          line(x-35,y+38,x,y,'#6a2834',12);
          line(x,y,x+42,y+9,'#6a2834',5);
          flower(x+41,y+9,24+i%2*11);
          flower(x-22,y-33,17);
        }
        c.restore();
      }
    }else if(theme===4){
      for(const x of [115,965]){
        line(x,35,x,338);
        for(let i=0;i<3;i++){
          oval(x,126+i*110,51,51,'#e8a123');
          oval(x,126+i*110,42,42,gold);
          c.fillStyle='#85390d';c.fillRect(x-15,111+i*110,30,30);
        }
      }
    }else if(theme===5){
      for(let i=0;i<10;i++){
        const x=i%2?956-i*8:85+i*12,y=98+(i*139)%365;
        c.save();c.translate(x,y);c.rotate(i%2?.28:-.28);
        const s=i%3+2;c.scale(s,s);
        c.beginPath();c.moveTo(0,10);c.bezierCurveTo(-26,-5,-8,-20,0,-9);c.bezierCurveTo(8,-20,26,-5,0,10);
        c.fillStyle=i%2?'#ffb6b9':gold;c.fill();c.restore();
      }
    }else if(theme===6){
      lantern(151,158,.9);lantern(929,158,.9);
      for(const x of [270,493,716]){
        c.fillStyle='#70200e';c.fillRect(x,1120,103,79);
        c.fillStyle='#ffdc80';c.fillRect(x+36,1140,33,59);
        c.beginPath();c.moveTo(x-24,1120);c.lineTo(x+50,1060);c.lineTo(x+129,1120);c.closePath();c.fillStyle='#9b2514';c.fill();c.strokeStyle=gold;c.stroke();
      }
    }else{
      for(let i=0;i<5;i++){
        c.beginPath();c.arc(540,390,394-i*14,Math.PI*1.04,Math.PI*1.96);
        c.strokeStyle='#f7c3599c';c.lineWidth=i===2?7:2;c.stroke();
      }
      for(const x of [125,955])flower(x,156,52);
    }
    c.restore();
  }
  function personalArt(signature){
    if(portrait){
      const s=Math.min(portrait.width,portrait.height);
      c.save();
      oval(540,145,94,94,gold);
      c.beginPath();c.arc(540,145,87,0,tau);c.clip();
      c.drawImage(portrait,(portrait.width-s)/2,(portrait.height-s)/2,s,s,453,58,174,174);
      c.restore();
    }else label('X U Â N   Đ I N H   M Ù I',173,'bold 29px Arial');
    if(signature){
      c.save();
      c.shadowColor='#390201';c.shadowBlur=10;
      c.drawImage(signature,320,995,440,110);
      c.restore();
    }
  }
  function showSamples(){
    if($('.themes canvas')) return;
    const original = theme;
    for(const btn of studio.querySelectorAll('[data-theme]')){
      theme=Number(btn.dataset.theme);
      paintCard(false,null,true);
      const sample=document.createElement('canvas');
      sample.width=120;
      sample.height=150;
      sample.setAttribute('aria-hidden','true');
      sample.getContext('2d').drawImage(card,0,0,120,150);
      btn.prepend(sample);
    }
    theme=original;
    paintCard();
  }
  function selectPanel(name){
    if(name==='design') showSamples();
    for(const btn of studio.querySelectorAll('[data-panel]')){
      const active=btn.dataset.panel===name;
      btn.setAttribute('aria-pressed',String(active));
      $('#'+btn.dataset.panel).hidden=!active;
    }
  }
  for(const btn of studio.querySelectorAll('[data-panel]')) btn.onclick=()=>selectPanel(btn.dataset.panel);
  $('#choosePortrait').onclick=()=>$('#portraitFile').click();
  $('#portraitFile').onchange=async event=>{
    const file=event.target.files[0];
    if(!file)return;
    event.target.value='';
    const src=URL.createObjectURL(file);
    $('#linkCard').disabled=true;
    try{
      const img=new Image();
      img.src=src;await img.decode();
      portrait=img;paintCard();
    }catch{
      $('#notice').textContent='Không đọc được ảnh. Hãy thử JPEG, PNG hoặc WebP.';
    }finally{URL.revokeObjectURL(src);$('#linkCard').disabled=false;}
  };
  $('#clearPortrait').onclick=()=>{portrait=null;paintCard();};
  let pointer=null;
  function sign(e){
    if(e.pointerId!==pointer)return;
    const r=pad.getBoundingClientRect();
    const x=(e.clientX-r.left)*pad.width/r.width,y=(e.clientY-r.top)*pad.height/r.height;
    if(e.type==='pointerdown'){
      pen.beginPath();pen.moveTo(x-.1,y);
    }
    pen.lineWidth=7;pen.lineCap='round';pen.lineJoin='round';pen.strokeStyle='#fff1ba';
    pen.lineTo(x,y);pen.stroke();pen.beginPath();pen.moveTo(x,y);
    if(e.type==='pointerdown'){signed=true;paintCard();}
  }
  pad.onpointerdown=e=>{
    if(pointer!==null)return;
    pointer=e.pointerId;pad.setPointerCapture(pointer);sign(e);
  };
  pad.onpointermove=sign;
  pad.onlostpointercapture=()=>{pointer=null;paintCard();};
  function erase(){pen.clearRect(0,0,pad.width,pad.height);signed=false;}
  $('#erase').onclick=()=>{erase();paintCard();};
  card.onpointermove=e=>{
    if(reduced.matches||e.pointerType!=='mouse')return;
    const rect=card.getBoundingClientRect();
    card.style.setProperty('--ry',((e.clientX-rect.left)/rect.width-.5)*10+'deg');
    card.style.setProperty('--rx',(.5-(e.clientY-rect.top)/rect.height)*10+'deg');
  };
  card.onpointerleave=()=>{card.style.removeProperty('--rx');card.style.removeProperty('--ry');};
  const guestMessages=[
    [],
    [wishes[2][1],wishes[10][1],wishes[11][1]],
    [wishes[6][1],wishes[12][1],'Chúc cậu năm mới đi thật xa, cười thật nhiều và nhớ dành một buổi cà phê cho mình nhé!'],
    ['Chúc chúng mình thêm một năm cùng nhau ngắm pháo hoa, đi những chuyến thật xa và trở về một nhà.','Cảm ơn vì đã cùng mình đi qua năm cũ. Mong năm mới, mỗi ngày bình thường của hai đứa đều thật đáng nhớ.'],
    ['Chúc bạn năm mới nhiều sáng kiến hay, những dự án thuận lợi và thật nhiều niềm vui bên gia đình.',wishes[7][1],wishes[16][1]]
  ];
  function paintCard(receiving=false,signature=signed?pad:null,sample=false){
    revision++;
    const [dark,mid,sunset,base]=colors[theme];
    const bg=c.createLinearGradient(0,0,0,1350);
    bg.addColorStop(0,dark);bg.addColorStop(.65,mid);bg.addColorStop(1,sunset);
    c.fillStyle=bg;c.fillRect(0,0,1080,1350);
    c.textAlign='center';
    for(let j=1;j<140;j++){
      const r=1+j%3;
      oval((j*431)%1080,(j*j*37)%1350,r,r,'#ffda865a');
    }
    for(const [x,y,r] of [[38,426,184],[997,625,176],[690,86,134]]){
      for(let i=0;i<60;i++){
        const a=i*tau/60;
        const len=r*(i%2?.71:1);
        line(x+Math.cos(a)*40,y+Math.sin(a)*40,x+Math.cos(a)*len,y+Math.sin(a)*len,'#ffdf7438');
      }
    }
    oval(540,1135,128,128,'#fff1a9');
    for(let j=0;j<4;j++){
      c.beginPath();c.moveTo(0,1350);
      for(let x=0;x<=1080;x+=3){
        c.lineTo(x,1060+j*62+Math.sin(x/148+j)*57+Math.cos(x/57-j)*17);
      }
      c.lineTo(1080,1350);c.closePath();
      c.fillStyle=[mid,base,dark,base][j];c.fill();
      c.strokeStyle=gold;c.lineWidth=2;c.stroke();
    }
    for(let i=0;i<2;i++){c.strokeStyle=gold;c.lineWidth=i?1:3;c.strokeRect(34+i*10,34+i*10,1012-i*20,1282-i*20);}
    decorate();
    for(let i=0;i<9;i++){
      flower(50+i*31,1210+48*Math.sin(i*2),17+i%3*10);
      flower(1030-i*31,1210+48*Math.cos(i*2),17+i%3*10);
    }
    if(!sample) personalArt(signature);
    label('Chúc Mừng',325,'italic bold 112px "Times New Roman"','#fff3c7',640);
    label('Năm Mới',457,'italic bold 151px "Times New Roman"',gold);
    line(250,530,407,530);line(673,530,830,530);
    label('2027',553,'bold 75px "Times New Roman"');
    const to=sample?'':$('#recipient').value.trim();
    const from=sample?'':$('#sender').value.trim();
    label(to?'Gửi '+to:'Gửi người thân yêu',655,'italic bold 59px "Times New Roman"','#fff3c7');
    const face=$('#typeface').selectedIndex,ink=inkOptions[$('#inkColor').selectedIndex];
    let size=48,rows;
    do {
      c.font=(face===1?'italic ':'')+size+'px '+fontOptions[face];
      rows=wrap(sample ? greetings[1] : $('#message').value);
      if(rows.length*size*1.24<=235 || size<=28) break;
      size-=2;
    }while(true);
    if(receiving){
      const layer=$('#writing').getContext('2d');
      layer.clearRect(0,0,1080,1350);
      layer.drawImage(card,0,673,1080,265,0,673,1080,265);
    }
    rows.forEach((s,i)=>label(s.trim(),810+(i-(rows.length-1)/2)*size*1.24,c.font,ink));
    if(from)label(from,982,'italic bold 48px "Times New Roman"');
    else flower(540,968,23);
    label('T Ế T    V I Ệ T',1280,'bold 26px Arial');
    if(sample) return;
    $('#clearPortrait').hidden=!portrait;
    $('#privacy').textContent=signed||portrait?
      'Khi tạo liên kết, thiệp được mã hóa và lưu trên Supabase. Ai có liên kết đều xem và tải được thiệp.'+(local?' Liên kết thử chỉ dùng trên máy này.':''):privacyText;
    $('#notice').textContent='';
    $('#manualLink').hidden=true;
  }
  function openStudio(){
    paintCard(); studio.showModal(); studio.scrollTop=0;
  }
  document.querySelectorAll('[data-open="compose"]').forEach(button => button.onclick = openStudio);
  const messageField = $('#message');
  const undoWish = $('#undoWish');
  const previousWishes = [];
  function replaceWish(text){
    if(text === messageField.value) return saveDraft();
    previousWishes.push(messageField.value);
    if(previousWishes.length > 20) previousWishes.shift();
    messageField.value = text;
    saveDraft();
    undoWish.hidden = false;
  }
  undoWish.onclick = () => {
    messageField.value = previousWishes.pop();
    saveDraft();
    undoWish.hidden = !previousWishes.length;
    paintCard();
    messageField.focus();
  };
  for(const button of document.querySelectorAll('#fromWish, .fromGame')){
    button.onclick = () => {
      replaceWish(button.value || $('#wish').textContent);
      button.closest('dialog').close();
      selectPanel('content');
      openStudio();
    };
  }
  $('#leave').onclick=()=>studio.close();
  studio.oninput=()=>{
    paintCard();
    saveDraft();
  };
  for(const btn of studio.querySelectorAll('[data-theme]')){
    btn.onclick=()=>{
      studio.querySelector('[data-theme][aria-pressed=true]').setAttribute('aria-pressed','false');
      btn.setAttribute('aria-pressed','true');
      theme=Number(btn.dataset.theme);paintCard();saveDraft();
      if(!reduced.matches) card.animate([{transform:'rotateY(60deg)',opacity:.45},{transform:'none',opacity:1}],320);
    };
  }
  let swipeStart;
  card.addEventListener('pointerdown',event=>{
    if(event.pointerType!=='touch' || !event.isPrimary) return;
    swipeStart={x:event.clientX,y:event.clientY};
    card.setPointerCapture(event.pointerId);
  });
  card.addEventListener('pointercancel',()=>{swipeStart=null;});
  card.addEventListener('pointerup',event=>{
    if(!swipeStart || !event.isPrimary) return;
    const dx=event.clientX-swipeStart.x,dy=event.clientY-swipeStart.y;
    swipeStart=null;
    if(Math.abs(dx)<45 || Math.abs(dx)<Math.abs(dy)*1.5)return;
    const next=(theme+(dx<0?1:-1)+colors.length)%colors.length;
    studio.querySelector('[data-theme="'+next+'"]').click();
  });
  $('#suggest').onclick=()=>{
    const group=guestMessages[$('#audience').selectedIndex];
    const available=(group.length?group:wishes.map(w=>w[1])).filter(w=>w!==$('#message').value);
    replaceWish(available[Math.floor(Math.random()*available.length)]);
    paintCard();
  };
  function download(src){
    const link=document.createElement('a');
    link.download='Thiep-Tet-2027.png';
    link.href=src;
    link.click();
  }
  $('#download').onclick=()=>{
    download(card.toDataURL('image/png'));
    $('#notice').textContent='Thiệp PNG · 1080 × 1350 px';
  };
  const share = $('#shareCard');
  if(navigator.share && navigator.canShare?.({files:[new File([''],'test.png',{type:'image/png'})]})){
    share.hidden=false;
    share.onclick=()=>card.toBlob(async blob=>{
      try{
        if(!blob) throw new Error();
        await navigator.share({files:[new File([blob],'Thiep-Tet-2027.png',{type:'image/png'})]});
      }catch(error){
        if(error.name!=='AbortError') $('#notice').textContent='Bạn có thể tải ảnh PNG rồi gửi từ thư viện ảnh.';
      }
    });
  }
  const local = location.protocol==='file:';
  const fields=['recipient','sender','message'];
  const draftKey='tet-2027.draft';
  const draftToggle=$('#saveDraft');
  const draftStyle=[$('#typeface'),$('#inkColor')];
  function saveDraft(){
    if(!draftToggle.checked) return;
    try{
      localStorage.setItem(draftKey,JSON.stringify({
        values:fields.map(id=>$('#'+id).value),theme,
        style:draftStyle.map(select=>select.selectedIndex)
      }));
    }catch{
      draftToggle.checked=false;
      $('#draftNote').textContent='Không lưu được bản nháp. Hãy kiểm tra bộ nhớ trình duyệt.';
    }
  }
  draftToggle.onchange=()=>{
    if(draftToggle.checked) return;
    try{localStorage.removeItem(draftKey);}
    catch{$('#draftNote').textContent='Không xóa được bản nháp. Hãy xóa dữ liệu trang trong trình duyệt.';}
  };
  function restoreDraft(){
    let draft;
    try{draft=JSON.parse(localStorage.getItem(draftKey));}catch{return;}
    if(!draft || !Number.isInteger(draft.theme) || !colors[draft.theme] ||
      !fields.every((id,i)=>typeof draft.values?.[i]==='string' && draft.values[i].length<=$('#'+id).maxLength) ||
      !draftStyle.every((select,i)=>Number.isInteger(draft.style?.[i]) && select.options[draft.style[i]])) return;
    fields.forEach((id,i)=>$('#'+id).value=draft.values[i]);
    draftStyle.forEach((select,i)=>select.selectedIndex=draft.style[i]);
    theme=draft.theme;
    for(const btn of studio.querySelectorAll('[data-theme]')){
      btn.setAttribute('aria-pressed',String(Number(btn.dataset.theme)===theme));
    }
    draftToggle.checked=true;
  }
  restoreDraft();
  if(local){
    $('#linkCard').textContent='Sao chép liên kết thử trên máy';
    $('#privacy').textContent='Liên kết này chỉ mở trên máy này. Để gửi ngay, hãy dùng ảnh PNG.';
  }
  const privacyText=$('#privacy').textContent;
  // Keep the original default text stable even if the editor changes later.
  const greetings = {
    1:'Chúc năm mới bình an, vạn sự như ý và thật nhiều khoảnh khắc sum vầy bên người thân.'
  };
  const replyText='Cảm ơn lời chúc đầu năm! Chúc bạn và gia đình một năm thật nhiều sức khỏe và niềm vui.';
  // Existing template codes are permanent. Append new wishes after these.
  const templates=[greetings[1],replyText,...wishes.map(w=>w[1])];
  const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  const accents='àáảãạăằắẳẵặâầấẩẫậđèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵ';
  function base64url(bytes){
    let binary='';
    for(let i=0;i<bytes.length;i+=8192)binary+=String.fromCharCode(...bytes.slice(i,i+8192));
    return btoa(binary).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  }
  function bytesOf(token){
    return Uint8Array.from(atob(token.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
  }
  // Store common Vietnamese letters in one byte. Escape other UTF-8 sequences.
  function pack(text){
    const bytes=[];
    for(const char of text){
      const index=accents.indexOf(char);
      if(index>=0 && index<66) bytes.push(128+index);
      else if(char.charCodeAt(0)<128) bytes.push(char.charCodeAt(0));
      else bytes.push(...new TextEncoder().encode(char));
    }
    return base64url(bytes);
  }
  function expand(token){
    const bytes=bytesOf(token);
    const decoder=new TextDecoder('utf-8',{fatal:true});
    let text='';
    for(let i=0;i<bytes.length;){
      const byte=bytes[i++];
      if(byte<128) text+=String.fromCharCode(byte);
      else if(byte<194){
        if(!accents[byte-128]) throw new Error('Invalid letter');
        text+=accents[byte-128];
      }else{
        const end=i+(byte<224?1:byte<240?2:3);
        text+=decoder.decode(bytes.slice(i-1,end));
        i=end;
      }
    }
    return text;
  }
  // Detect shortened or altered fragments before displaying a partial message.
  function check(text){
    let sum=0;
    for(const ch of text) sum=(sum*31+ch.charCodeAt(0))%3844;
    return alphabet[Math.floor(sum/62)]+alphabet[sum%62];
  }
  const letters=accents+accents.toUpperCase();
  function namePart(name,marks){
    if(!name) return '_';
    if(![...name].every(ch=>/[A-Za-z0-9 ]/.test(ch)||letters.includes(ch))) return '_'+pack(name);
    return [...name].map((ch,index)=>{
      if(ch===' ') return '-';
      if(!letters.includes(ch)) return ch;
      marks.push(index,letters.indexOf(ch));
      return ch.normalize('NFD')[0].replace('Đ','D').replace('đ','d');
    }).join('');
  }
  function encodeCard(){
    const [to,from,text]=fields.map(name=>$('#'+name).value.trim());
    const marks=[];
    const recipient=namePart(to,marks);
    marks.push(255);
    const sender=namePart(from,marks);
    const preset=templates.indexOf(text);
    const style=theme+8*$('#typeface').selectedIndex+24*$('#inkColor').selectedIndex;
    const code=alphabet[preset+1];
    const extra=marks.length===1?'':base64url(marks);
    const body=['t'+style.toString(36),recipient,sender,code+extra];
    if(preset<0) body.push(pack(text));
    const payload=body.join('/');
    return payload+check(payload);
  }
  function readShort(hash){
    const body=hash.slice(0,-2);
    if(hash.length>3500 || !/^[a-zA-Z0-9_/-]+$/.test(hash) || check(body)!==hash.slice(-2)) throw new Error('Incomplete card');
    const parts=body.split('/');
    const code=parts[3]||'';
    const key=alphabet.indexOf(code[0]);
    if(key<0 || key>=63 || parts.length!==(key%21===0?5:4)) throw new Error('Invalid template');
    const marks=code.length>1?[...bytesOf(code.slice(1))]:[255];
    function readName(part){
      const chars=part.startsWith('_')?[...expand(part.slice(1))]:[...part.replace(/-/g,' ')];
      while(marks.length){
        const pos=marks.shift();
        if(pos===255) break;
        const letter=letters[marks.shift()];
        if(!letter || pos>=chars.length) throw new Error('Invalid name');
        chars[pos]=letter;
      }
      return chars.join('');
    }
    const values=[readName(parts[1]),readName(parts[2]),key%21?templates[key%21-1]:expand(parts[4])];
    if(values.some((v,i)=>v.length>$('#'+fields[i]).maxLength)) throw new Error('Invalid length');
    if(parts[0]==='gui')return {id:Math.floor(key/21),values};
    const style=parseInt(parts[0].slice(1),36);
    if(style>=72 || key>=21) throw new Error('Invalid style');
    return {id:style%8,face:Math.floor(style/8)%3,ink:Math.floor(style/24),values};
  }
  function decodeCard(hash){
    if(hash.startsWith('gui/') || /^t[a-z0-9]{1,2}\//.test(hash)) return readShort(hash);
    if(hash.startsWith('t2-')){
      if(hash.length>3500 || !/^t2-[A-Za-z0-9_-]+Z$/.test(hash)) throw new Error('Incomplete card');
      const binary=atob(hash.slice(3,-1).replace(/-/g,'+').replace(/_/g,'/'));
      const bytes=Uint8Array.from(binary,ch=>ch.charCodeAt(0));
      const data=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
      if(!Array.isArray(data) || data.length!==4 || ![0,1,2].includes(data[0])) throw new Error('Invalid card');
      const [id,...values]=data;
      if(values[2]===1) values[2]=greetings[1];
      if(!values.every((v,i)=>typeof v==='string' && v.length<=$('#'+fields[i]).maxLength)) throw new Error('Invalid text');
      return {id,values};
    }
    const params=new URLSearchParams(hash);
    if(!params.has('thiep')) return;
    const id=params.get('thiep');
    if(hash.length>3500 || !/^[012]$/.test(id) || !fields.every(name=>params.has(name))) throw new Error('Invalid legacy card');
    const values=fields.map(name=>params.get(name).slice(0,$('#'+name).maxLength));
    if(values.some(value=>value.includes('\uFFFD'))) throw new Error('Broken encoding');
    return {id:Number(id),values};
  }

  async function cardRpc(action,body){
    const response=await fetch('https://yxeatkqsikzitxqqdfvc.supabase.co/rest/v1/rpc/tet2027_'+action,{
      method:'POST',headers:{'Content-Type':'application/json',apikey:'sb_publishable_PrBvWZ44-iPDPAp9yu0n2A_JrQSX4to'},
      body:JSON.stringify(body),referrerPolicy:'no-referrer',signal:AbortSignal.timeout(20000)
    });
    if(!response.ok)throw new Error('Card service unavailable');
    return response.json();
  }
  function avatar(){
    if(!portrait)return null;
    const canvas=document.createElement('canvas');
    canvas.width=canvas.height=256;
    const ctx=canvas.getContext('2d');
    const s=Math.min(portrait.width,portrait.height);
    ctx.beginPath();ctx.arc(128,128,128,0,tau);ctx.clip();
    ctx.drawImage(portrait,(portrait.width-s)/2,(portrait.height-s)/2,s,s,0,0,256,256);
    return canvas.toDataURL('image/webp',.9);
  }
  let lastShare;
  async function saveMedia(code){
    const json=JSON.stringify({code,photo:avatar(),signature:signed?pad.toDataURL():null});
    if(lastShare?.json===json)return lastShare.hash;
    // A fresh key per card stays in the URL fragment. Only ciphertext reaches storage.
    const raw=crypto.getRandomValues(new Uint8Array(32));
    const iv=crypto.getRandomValues(new Uint8Array(12));
    const key=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['encrypt']);
    const encrypted=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(json));
    const payload=base64url(iv)+base64url(new Uint8Array(encrypted));
    const id=await cardRpc('save',{payload});
    if(!/^[a-f0-9-]{36}$/.test(id))throw new Error('Invalid card ID');
    const hash='m1/'+id+'/'+base64url(raw);
    lastShare={json,hash};
    return hash;
  }
  async function loadImage(src){
    if(!src)return null;
    if(!/^data:image\/(png|webp);base64,/.test(src))throw new Error('Invalid image');
    const img=new Image();
    img.src=src;await img.decode();
    return img;
  }
  async function readMedia(hash){
    const match=/^m1\/([a-f0-9-]{36})\/([\w-]{43})$/.exec(hash);
    if(!match)throw new Error('Invalid link');
    const payload=await cardRpc('read',{card_id:match[1]});
    const key=await crypto.subtle.importKey('raw',bytesOf(match[2]),'AES-GCM',false,['decrypt']);
    const data=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytesOf(payload.slice(0,16))},key,bytesOf(payload.slice(16)));
    const {code,photo,signature}=JSON.parse(new TextDecoder().decode(data));
    return {...readShort(code),photo:await loadImage(photo),signature:await loadImage(signature)};
  }
  const linkButton=$('#linkCard');
  const qrButton=$('#qrCard');
  function showQr(url){
    const qr=qrcode(0,'M');
    qr.addData(url);
    qr.make();
    const n=qr.getModuleCount();
    const canvas=document.createElement('canvas');
    const unit=8;
    canvas.width=canvas.height=(n+8)*unit;
    const ctx=canvas.getContext('2d');
    ctx.fillStyle='white';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle='#230507';
    for(let y=0;y<n;y++) for(let x=0;x<n;x++){
      if(qr.isDark(y,x)) ctx.fillRect((x+4)*unit,(y+4)*unit,unit,unit);
    }
    $('#saveQr').href=$('#qrImage').src=canvas.toDataURL();
    $('#qrBox').showModal();
  }
  linkButton.onclick=()=>shareLink(false);
  qrButton.onclick=()=>shareLink(true);
  async function shareLink(asQr){
    if(asQr && (local || ['localhost','127.0.0.1','[::1]'].includes(location.hostname))){
      $('#notice').textContent='Hãy mở trang công khai để tạo mã QR dùng được trên điện thoại khác.';
      return;
    }
    const snapshot=revision;
    const url=new URL(location.href);
    url.search='';
    $('#manualLink').hidden=true;
    const code=encodeCard();
    if(portrait||signed){
      qrButton.disabled=linkButton.disabled=true;
      $('#notice').textContent='Đang tạo liên kết…';
      try{
        url.hash=await saveMedia(code);
        if(snapshot!==revision || !studio.open)return;
      }catch{
        $('#notice').textContent='Không lưu được thiệp. Hãy kiểm tra mạng, dùng HTTPS hoặc tải ảnh PNG.';
        return;
      }finally{qrButton.disabled=linkButton.disabled=false;}
    }else url.hash=code;
    if(asQr){
      $('#notice').textContent='';
      try{showQr(url.href);}
      catch{$('#notice').textContent='Không tạo được mã QR. Hãy sao chép liên kết thiệp.';}
      return;
    }
    try{
      await navigator.clipboard.writeText(url.href);
      $('#notice').textContent='Đã sao chép liên kết ✓';
    }catch{
      const input=$('#manualLink');
      input.hidden=false;
      input.value=url.href;
      input.focus();
      input.select();
      $('#notice').textContent='Sao chép liên kết trong ô phía trên.';
    }
  }
  const received=$('#received');
  const gift=$('#gift');
  const envelope=$('#openEnvelope'), opened=$('#openedCard'), writing=$('#writing');
  let timer, penFrame;
  function stopReveal(){
    clearTimeout(timer);cancelAnimationFrame(penFrame);
    envelope.classList.remove('opening-mail');
    opened.classList.remove('celebrating');
    writing.hidden=true;
    received.querySelectorAll('.spark').forEach(el=>el.remove());
  }
  function preview(isPreview){
    stopReveal();
    envelope.hidden=isPreview;
    opened.hidden=!isPreview;
    $('#reply').hidden=isPreview;
    $('#getLuck').hidden=isPreview;
    if(!received.open)received.showModal();
    received.scrollTop=0;
    if(!isPreview)envelope.focus({preventScroll:true});
  }
  $('#preview').onclick=()=>{
    paintCard();gift.src=card.toDataURL();gift.alt='Xem trước thiệp của bạn';
    preview(true);
  };
  function burst(x,y){
    for(let i=0;i<28;i++){
      const dot=document.createElement('span');
      dot.className='spark';
      dot.style.left=x+'%';dot.style.top=y+'%';
      received.append(dot);
      const angle=i*tau/28,radius=40+Math.random()*85;
      const dx=radius*Math.cos(angle),dy=radius*Math.sin(angle);
      dot.animate([{opacity:1,transform:'translate(0,0)'},{opacity:.9,transform:'translate('+dx+'px,'+dy+'px)',offset:.6},
        {opacity:0,transform:'translate('+dx*1.14+'px,'+(dy+42)+'px)'}],
        {duration:1000,delay:Math.random()*160,fill:'both'}).onfinish=()=>dot.remove();
    }
  }
  function reveal(){
    envelope.hidden=true;opened.hidden=false;
    $('#keep').focus({preventScroll:true});
    if(reduced.matches)return;
    opened.classList.add('celebrating');
    burst(16,18);burst(82,26);
    writing.hidden=false;
    const layer=writing.getContext('2d');
    const begin=performance.now();
    function sweep(now){
      const t=Math.max(0,Math.min(1,(now-begin-320)/1300));
      layer.clearRect(0,0,1080*t,1350);
      if(t<1)penFrame=requestAnimationFrame(sweep);
      else writing.hidden=true;
    }
    penFrame=requestAnimationFrame(sweep);
  }
  envelope.onclick=()=>{
    if(envelope.classList.contains('opening-mail'))return;
    envelope.classList.add('opening-mail');
    if(reduced.matches)reveal();
    else timer=setTimeout(reveal,550);
  };
  received.onclose=stopReveal;
  $('#getLuck').onclick=()=>{received.close();openPackets();};
  let loadVersion=0;
  async function unpack(){
    const version=++loadVersion;
    const hash=location.hash.slice(1);
    let payload;
    try{
      if(hash.startsWith('m1/')){
        $('#loadingCard').hidden=false;
        payload=await readMedia(hash);
      }else payload=decodeCard(hash);
      if(version!==loadVersion)return;
    }catch{
      if(version!==loadVersion)return;
      if(received.open) received.close();
      $('#brokenTitle').textContent=hash.startsWith('m1/')?'Không mở được thiệp. Hãy kiểm tra mạng và thử lại.':'Thiệp chưa đầy đủ';
      if(!$('#brokenCard').open) $('#brokenCard').showModal();
      return;
    }finally{
      if(version===loadVersion)$('#loadingCard').hidden=true;
    }
    if($('#brokenCard').open) $('#brokenCard').close();
    if(!payload){
      if(received.open)received.close();
      return;
    }
    const {id,values,face=0,ink=0}=payload;
    const original=fields.map(name=>$('#'+name).value);
    const originalTheme=theme,originalFace=$('#typeface').selectedIndex,originalInk=$('#inkColor').selectedIndex;
    const localPortrait=portrait,localSignature=signed;
    try{
      fields.forEach((name,i)=>$('#'+name).value=values[i]);
      theme=Number(id);portrait=payload.photo||null;signed=false;
      $('#typeface').selectedIndex=face;
      $('#inkColor').selectedIndex=ink;
      paintCard(true,payload.signature);
      gift.src=card.toDataURL();
      gift.alt=['Chúc mừng năm mới 2027',...values.filter(Boolean)].join(' · ');
    }finally{
      fields.forEach((name,i)=>$('#'+name).value=original[i]);
      theme=originalTheme;portrait=localPortrait;signed=localSignature;
      $('#typeface').selectedIndex=originalFace;
      $('#inkColor').selectedIndex=originalInk;
      paintCard();
    }
    $('#reply').onclick=()=>{
      received.close();
      $('#recipient').value=values[1];
      $('#sender').value=values[0];
      replaceWish(replyText);
      selectPanel('content');
      openStudio();
    };
    preview(false);
  }
  $('#keep').onclick=()=>download(gift.src);
  $('#closeReceived').onclick=()=>received.close();
  window.addEventListener('hashchange',unpack);
  unpack();
})();
