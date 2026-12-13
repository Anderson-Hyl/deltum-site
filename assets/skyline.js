// The homepage plays a fixed score. No microphone, samples or network requests.
(() => {
  const city = document.querySelector('#city');
  const ctx = city.getContext('2d');
  if (!ctx) return;
  const towers = document.createElement('canvas');
  towers.setAttribute('aria-hidden', 'true');
  towers.id = 'towers';
  city.after(towers);
  const front = towers.getContext('2d');
  const hero = document.querySelector('#hero');
  const player = hero.querySelector('.sound');
  const play = player.querySelector('button');
  const action = player.querySelector('#action');
  const clock = player.querySelector('.time');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  // Semitones above C3. A rest leaves a street.
  const notes = [7,12,16,19,14,9,4,null,7,9,12,7,4,2,null,7,4,0,null,12,16,21,19,12];
  const beat = 0.5;
  const duration = beat * notes.length;
  const bars = notes.map(note => {
    const bar = document.createElement('i');
    bar.style.height = (note === null ? 3 : 7 + note * .96) + 'px';
    player.querySelector('.wave').append(bar);
    return bar;
  });

  function paint() {
    const w = city.clientWidth;
    const h = city.clientHeight;
    // Embeds may begin with a collapsed viewport before layout settles.
    if (!w || h < 160) return;
    const scale = Math.min(devicePixelRatio || 1, 2, 4096 / Math.max(w,h));
    for (const layer of [city, towers]) {
      layer.width = Math.round(w * scale);
      layer.height = Math.round(h * scale);
      layer.getContext('2d').scale(scale, scale);
    }
    const horizon = h - (w > 560 ? 144 : 126);
    const space = horizon - hero.querySelector('.hero-actions').getBoundingClientRect().bottom + hero.getBoundingClientRect().top;
    const height = Math.max(1, Math.min(space * .9, 350));
    const sx = w * .721;
    const sy = horizon - height * .49;
    const radius = Math.min(w * .122, height * .35);
    let seed = 42;
    function random() {
      seed = seed * 16807 % 2147483647;
      return seed / 2147483647;
    }
    function rect(c, x,y,width,depth,color) {
      c.fillStyle = color;
      c.fillRect(x,y,width,depth);
    }
    function gradient(c,top,bottom,stops) {
      const fill = c.createLinearGradient(0,top,0,bottom);
      for (const [point,color] of stops) fill.addColorStop(point,color);
      return fill;
    }
    function glow(x,y,r,color) {
      const halo = ctx.createRadialGradient(x,y,0,x,y,r);
      halo.addColorStop(0,color);
      halo.addColorStop(1,color.slice(0,7)+'00');
      rect(ctx,x-r,y-r,r*2,r*2,halo);
    }
    // Twilight, a field of stars and the warm band at the waterline.
    rect(ctx,0,0,w,h,gradient(ctx,0,horizon,[
      [0,'#080e20'],[.35,'#121b39'],[.56,'#242b56'],[.72,'#55416e'],
      [.87,'#c76d77'],[.96,'#ff9968'],[1,'#ffb97a']
    ]));
    glow(sx,sy,radius * 4.4,'#ff895f8c');
    glow(sx,sy,radius * 1.8,'#ff9f68a8');
    for (let i = 0; i < w*h/1280; i++) {
      const x = random()*w, y = random()*horizon*.9;
      const size = .55+random()**3*1.45;
      ctx.globalAlpha = (.22 + random()*.67) * (Math.abs(x/w-.5)<.32 && y<.55*horizon ? .39 : 1);
      rect(ctx,x,y,size,size,'#fff7e1');
      if (size > 1.89) {
        rect(ctx,x-2,y+.5,6,.8,'#fff7dfaa');
        rect(ctx,x+.5,y-2,.8,6,'#fff7dfaa');
        glow(x,y,8,'#fff5dd55');
      }
    }
    ctx.globalAlpha = 1;
    for (const [px,py,len] of (w > 820 ? [[.855,.18,83],[.16,.55,52]] : [[.84,.14,47],[.045,.56,26]])) {
      const x = px*w, y = horizon*py;
      const tail = ctx.createLinearGradient(x,y,x+len,y-len*.43);
      tail.addColorStop(0,'#ffdfbcbb');
      tail.addColorStop(1,'#ffdfbc00');
      ctx.fillStyle = tail;
      ctx.beginPath();
      ctx.moveTo(x,y);
      ctx.lineTo(x+len,y-len*.43);
      ctx.lineTo(x+1,y+1.5);
      ctx.fill();
    }
    ctx.save();
    ctx.beginPath();
    ctx.arc(sx,sy,radius,0,Math.PI*2);
    ctx.clip();
    rect(ctx,sx-radius,sy-radius,2*radius,2*radius,gradient(ctx,sy-radius,sy+radius,[[0,'#fff1bf'],[1,'#ffac63']]));
    for(let i=1;i<9;i++) rect(ctx,sx-radius,sy+i*radius/9,radius*2,i*radius/170,'#eb7866ac');
    ctx.restore();
    for (let i=0;i<75;i++) {
      const x = random()*w, y = horizon-random()*height*.57;
      rect(ctx,x,y,random()*w*.08,random()*2,'#ffd99827');
    }
    // Successive layers get darker as the shore draws closer.
    for (let layer=0;layer<3;layer++) {
      for (let x=0;x<w;) {
        const width = 4+random()*Math.min(w/30,32);
        const top = horizon - (.08+random()**1.6*.35)*(1-layer*.19)*height;
        const color = ['#873f5e77','#502e55a6','#251f40d9'][layer];
        rect(ctx,x,top,width,horizon-top,color);
        if(random()>.58) rect(ctx,x+width/4,top-4,width/2,4,color);
        for(let y=top+4;y<horizon;y+=5) {
          if(random()>.58) rect(ctx,x+2,y,width*.56,1,'#ffae7155');
        }
        x += width+random()*2;
      }
    }
    rect(ctx,0,horizon,w,h-horizon,gradient(ctx,horizon,h,[[0,'#683b59'],[.35,'#242240'],[1,'#080e20']]));
    for(let i=0;i<w*3;i++) {
      const x = random()*w, t = random(), y=horizon+t*(h-horizon);
      ctx.globalAlpha = (1-t)**2 * random() * .9;
      rect(ctx,x,y,random()*14+2,random()*2+.4,Math.abs(sx-x) < radius*(1+t) ? '#ffcd89':'#f29580');
    }
    ctx.globalAlpha = 1;

    const width = w/notes.length;
    const face = gradient(front,horizon-height,horizon,[[0,'#252143'],[1,'#0a1023']]);
    notes.forEach((pitch,index) => {
      if (pitch === null) return;
      const count = Math.max(1,Math.round(width/22));
      for (let i=0;i<count;i++) {
        const left = (index+i/count)*width;
        const bw = width/count-1;
        const bh = Math.round(height * (.18 + .037*pitch) * (i===0 ? 1 : .67+random()*.29));
        const top = horizon-bh;
        rect(front,left,top,bw+1,bh,face);
        rect(front,left+bw*.8,top,bw*.2+1,bh,'#090d23a8');
        rect(front,left,top,bw,1,'#ffae79cc');
        if(random()>.48) rect(front,left+bw*.2,top-4,bw*.52,4,'#201c32');
        if(i===0 && [3,10,16,21].includes(index)) {
          const y = top-bh*.12;
          rect(front,left+bw/2,y,1.5,top-y,'#17172d');
          rect(front,left+bw/2-.5,y,2.5,2.5,'#ff9f75');
        }
        const grid = bw<18 ? 3.4 : 4.4;
        const occupancy = .27+random()*.55;
        for(let y=top+4;y<horizon-2;y+=grid) {
          for(let x=left+2;x<left+bw-1;x+=grid) {
            front.globalAlpha = .48+random()*.52;
            const light = random() < occupancy;
            rect(front,x,y,grid*.53,grid*.5,light ? ['#fff0bd','#ff9b67','#ffce80','#fcbe97'][Math.floor(random()*4)] : '#444363');
          }
        }
        front.globalAlpha=1;
      }
    });
    rect(front,0,horizon-2,w,4,'#0a0e22');
    for(let i=0;i<w*2;i++){
      const x=random()*w, t=random();
      if(notes[Math.floor(x/width)]===null) continue;
      front.globalAlpha=(1-t)**2 * random();
      rect(front,x,horizon+2+t*102,random()*12,random()*2+.5,random()>.8?'#ffa76e':'#080d22');
    }
    front.globalAlpha=1;
  }

  let audio, bus, frame, start, drawn;
  function stop() {
    cancelAnimationFrame(frame);
    if (bus) bus.disconnect();
    bus = null;
    towers.style.clipPath = '';
    play.classList.remove('playing');
    action.textContent = 'Play the skyline';
    drawn = -1;
    clock.textContent = '0:12';
    bars.forEach(bar => bar.classList.remove('lit'));
  }
  function animate() {
    const elapsed = Math.max(0,audio.currentTime-start);
    if (elapsed >= duration) return stop();
    const current = Math.floor(elapsed/beat);
    if (current !== drawn) {
      bars.forEach((bar,i) => bar.classList.toggle('lit',i <= current));
      clock.textContent = '0:' + String(Math.ceil(duration-elapsed)).padStart(2,'0');
      const remaining = 100 - 100*(current+1)/notes.length;
      towers.style.clipPath = reduced.matches ? '' : 'inset(0 ' + remaining + '% 0 0)';
      drawn = current;
    }
    frame = requestAnimationFrame(animate);
  }
  function tone(pitch,at) {
    const osc = audio.createOscillator();
    const env = audio.createGain();
    osc.type = 'triangle';
    osc.frequency.value = 130.81 * 2**(pitch/12);
    env.gain.setValueAtTime(0,at);
    env.gain.linearRampToValueAtTime(.12,at+.023);
    env.gain.exponentialRampToValueAtTime(.0001,at+.96);
    osc.connect(env).connect(bus);
    osc.start(at);
    osc.stop(at+1);
  }
  play.addEventListener('click',async () => {
    if (bus) return stop();
    try {
      audio ??= new AudioContext();
      await audio.resume();
      if (bus || document.hidden) return;
      bus = audio.createGain();
      bus.connect(audio.destination);
      start = audio.currentTime+.04;
      notes.forEach((pitch,i) => {
        if(pitch!==null) tone(pitch,start+i*beat);
      });
      play.classList.add('playing');
      action.textContent = 'Stop skyline';
      animate();
    } catch {
      stop();
      player.querySelector('p').textContent = 'Sound unavailable. Watch the film instead.';
    }
  });
  window.addEventListener('pagehide',stop);
  document.addEventListener('visibilitychange', () => { if(document.hidden) stop(); });
  document.querySelector('#watch').addEventListener('click',stop);
  document.querySelector('#skyline').addEventListener('play',stop);
  if (window.AudioContext) player.hidden = false;
  new ResizeObserver(paint).observe(hero);
})();
