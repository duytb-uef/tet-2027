(() => {
  const explore = $('#explore');
  // Reserve the URL fragment for personal greeting cards.
  document.querySelectorAll('.discover, .quick a').forEach(link => {
    link.onclick = event => {
      event.preventDefault();
      const destination = $(link.hash);
      destination.tabIndex = -1;
      destination.focus({preventScroll:true});
      destination.scrollIntoView();
    };
  });
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) explore.classList.add('seen');
  }).observe(explore);
  new IntersectionObserver(([entry]) => {
    $('.quick').classList.toggle('visible', entry.intersectionRatio < .4);
  }, {threshold: .4}).observe($('.page'));

  document.querySelectorAll('[data-open]').forEach(button => {
    const target = document.getElementById(button.dataset.open);
    if (target instanceof HTMLDialogElement) button.onclick = () => {
      if(target.id === 'dates') markToday();
      target.showModal();
    };
  });

  const fortunes = [
    ['An','Dành một buổi thảnh thơi bên người thân. Bình an bắt đầu từ những điều nhỏ như thế.'],
    ['Duyên','Một lời hỏi thăm chân thành có thể nối lại một tình bạn cũ.'],
    ['Trí','Điều bạn tò mò hôm nay có thể thành sở trường ngày mai. Hãy thử học một điều mới.'],
    ['Dũng','Việc bạn vẫn chần chừ có thể bắt đầu bằng một bước nhỏ ngay hôm nay.'],
    ['Tâm','Một việc tử tế bạn làm đầu năm sẽ đem niềm vui đến hai người.'],
    ['Thuận','Đừng ngại nhờ người đồng hành. Chặng đường dài sẽ nhẹ hơn khi đi cùng nhau.']
  ];
  const gifts = [
    ['An','Chúc bạn mỗi tối ngủ ngon, mỗi sáng thức dậy nhẹ lòng.'],
    ['Lộc','Chúc bạn gặp nhiều cơ hội và gặt hái thành quả xứng đáng.'],
    ['Vui','Chúc nhà bạn luôn đầy ắp tiếng cười.'],
    ['Khỏe','Chúc bạn dồi dào sức khỏe để đi đến những nơi mình yêu.'],
    ['Phúc','Chúc gia đình bạn thêm nhiều bữa cơm sum họp.'],
    ['Đạt','Chúc những dự định còn dang dở sớm thành hiện thực.'],
    ['Duyên','Chúc bạn gặp những người bạn mới thật hợp ý.'],
    ['May','Chúc bạn đón nhiều bất ngờ dễ thương trong năm mới.']
  ];
  const wheel = $('.wheel');
  gifts.forEach(([label], i) => {
    const span = document.createElement('span');
    span.textContent = label;
    span.style.transform = 'rotate(' + i*45 + 'deg)';
    wheel.append(span);
  });

  function castOracle(label) {
    const tube = $('.oracle-tube');
    const flight = $('.oracle-flight');
    $('.oracle-stick').dataset.label = label;
    flight.hidden = false;
    if (reduced.matches) return [];

    const timing = {duration:2100};
    const tilt = 'translate(-28%,-18%) rotate(119deg)';
    const shake = [0,-11,11,-9,9,-6].map((angle,i) => ({
      offset:i*.055, transform:'translate(0,0) rotate('+angle+'deg)', easing:'ease-in-out'
    }));
    // Both layers pivot around the tube. Clip the part still inside its mouth.
    const slide = (offset, distance) => ({
      offset, transform:tilt+' translateY(-'+distance+'%)',
      clipPath:'inset(0 0 '+(69-distance)+'% 0)'
    });
    return [
      tube.animate([
        ...shake,
        {offset:.56, transform:tilt},
        {offset:.76, transform:tilt, easing:'ease-in-out'},
        {offset:.96, transform:'translate(0,0) rotate(-4deg)'},
        {transform:'translate(0,0) rotate(0deg)'}
      ], timing),
      flight.animate([
        {...slide(0,16),opacity:0},
        {...slide(.56,16),opacity:0,easing:'ease-in'},
        {...slide(.62,28),opacity:1},
        {...slide(.74,59),opacity:1,easing:'ease-in'},
        {offset:.88,transform:'translate(44%,39%) rotate(90deg)',easing:'ease-out'},
        {offset:.93,transform:'translate(46%,35%) rotate(87deg)',easing:'ease-in'},
        {offset:.98,transform:'translate(47%,39%) rotate(90deg)'}
      ], timing)
    ];
  }

  function game(id, options, animate) {
    const dialog = $(id);
    const play = dialog.querySelector('.play');
    const compose = dialog.querySelector('.fromGame');
    const result = dialog.querySelector('[role=status]');
    const hint = result.textContent;
    let animations = [];
    dialog.addEventListener('close', () => {
      compose.hidden = true;
      compose.value = '';
      dialog.classList.remove('won');
      animations.forEach(animation => animation.cancel());
      const flight = dialog.querySelector('.oracle-flight');
      if (flight) flight.hidden = true;
      play.disabled = false;
      result.textContent = hint;
    });
    play.onclick = async () => {
      compose.hidden = true;
      dialog.classList.remove('won');
      play.disabled = true;
      result.textContent = 'Đang xin lộc…';
      const index = Math.floor(Math.random()*options.length);
      const [label, message] = options[index];
      animations = animate(label,index);
      try { await Promise.all(animations.map(animation => animation.finished)); }
      catch { return; }
      result.textContent = label + ' · ' + message;
      dialog.classList.add('won');
      compose.value = message;
      compose.hidden = false;
      play.disabled = false;
    };
  }
  game('#oracle', fortunes, castOracle);
  game('#spin', gifts, (_,i) => {
    const start = wheel.style.transform || 'rotate(0deg)';
    wheel.style.transform = 'rotate('+(-i*45)+'deg)';
    if (reduced.matches) return [];
    return [wheel.animate([
      {transform:start},
      {transform:'rotate('+(1440-i*45)+'deg)'}
    ], {duration:3200,easing:'cubic-bezier(.18,.65,.15,1)'})];
  });
  $('#spin').addEventListener('close', () => { wheel.style.transform = ''; });

  const holidays = {5:'Ông Công ông Táo',11:'Giao thừa',12:'Mùng Một Tết',
    13:'Mùng Hai Tết',14:'Mùng Ba Tết',26:'Rằm tháng Giêng'};
  const grid = $('.dates');
  for (const day of ['T2','T3','T4','T5','T6','T7','CN']) {
    const label = document.createElement('span');
    label.textContent = day;
    grid.append(label);
  }
  const traditions = {
    5:'Cùng gia đình dọn bếp và chuẩn bị lễ tiễn ông Táo.',
    11:'Quây quần bên mâm cơm tất niên và đón giao thừa.',
    12:'Chúc Tết ông bà, cha mẹ và mừng tuổi trẻ nhỏ.',
    13:'Ghé thăm họ hàng, cùng nhau thưởng trà và bánh mứt.',
    14:'Gửi lời tri ân đến thầy cô đầu xuân.',
    26:'Cùng gia đình đón đêm trăng tròn đầu tiên của năm.'
  };
  function markToday(){
    const key = today();
    let current;
    for(const day of grid.querySelectorAll('button')){
      if(day.dataset.date === key){
        day.setAttribute('aria-current','date');
        current = day;
      }else day.removeAttribute('aria-current');
    }
    (current || grid.querySelector('[data-date="2027-02-06"]')).click();
  }
  // Five full weeks starting Monday 25 January. Tết falls on 6 February.
  for (let i=0; i<35; i++) {
    const solar = i<7 ? i+25 : i-6;
    const lunar = i<12 ? i+18 : i-11;
    const description = solar + (i<7?' tháng 1':' tháng 2') + ' · ' +
      lunar + (i<12?' tháng Chạp':' tháng Giêng') + (holidays[i]?' · '+holidays[i]:'');
    const day = document.createElement('button');
    day.dataset.date = new Date(Date.UTC(2027,0,25+i)).toISOString().slice(0,10);
    day.setAttribute('aria-label', description);
    day.setAttribute('aria-pressed','false');
    if (holidays[i]) day.className = 'holiday';
    day.innerHTML = solar + '<small>'+lunar+'</small>';
    day.onclick = () => {
      grid.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed','false');
      day.setAttribute('aria-pressed','true');
      const prefix = day.hasAttribute('aria-current') ? 'Hôm nay · ' : '';
      $('#dates [role=status]').textContent = prefix + description + (traditions[i] ? '\n'+traditions[i] : '');
    };
    grid.append(day);
    if (i===12) day.click();
  }
})();
