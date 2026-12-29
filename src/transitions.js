    let motionMode="smooth";
  try{motionMode=localStorage.getItem("sunroom-motion-v55")||"smooth"}catch{}
  const motionOff=()=>motionMode==="off"||(motionMode==="system"&&matchMedia("(prefers-reduced-motion: reduce)").matches);
  const durationFor=ms=>motionOff()?0:ms*(motionMode==="quick"?.62:1);
  const glide="cubic-bezier(.37,.04,.24,1)";
  // Copy the visible selection, leaving all other pixels in the receding scene.
    const openingTime = ms => durationFor(ms * .85);
  const exteriorTime = ms => openingTime(ms * .65);
  async function approachModel(estate,hero,camera,id){
    const tower=id===0,lot=ca[tower?1:id-1],w=innerWidth,h=innerHeight;
    const flight=document.createElement("canvas"),ctx=flight.getContext("2d");
    const ratio=Math.min(devicePixelRatio*1.25,Math.sqrt(2100000/(w*h)),tt.maxSize/w,tt.maxSize/h);
    flight.width=Math.round(w*ratio);flight.height=Math.round(h*ratio);
    flight.className="liftedFloor flyCamera";
    Object.assign(flight.style,{inset:"0",width:"100%",height:"100%",zIndex:"7"});
    const [cx,cy,cz,sin,cos,negPitch,pitchCos]=camera.args;
    const yaw=Math.atan2(sin,cos),tilt=Math.atan2(-negPitch,pitchCos),d=174;
    const start=[cx+d*sin*pitchCos,cy-d*(-negPitch),cz-d*cos*pitchCos];
    const aim=[lot.x,lot.h*.5,lot.z+(id===4?2.5:.5)];
    const finalTilt=tower?.26:id===3?.64:.51;
    const targetYaw=(tower?.37:id===4?-.46:.48);
    let turn=Math.atan2(Math.sin(targetYaw-yaw),Math.cos(targetYaw-yaw));
    if(Math.abs(turn)<.25)turn+=turn<0?-.31:.31;
    const finalScale=Math.min(w*.77/(tower?19:id===4?25:20),h*.70/(tower?27:id===4?20:16));
    const lamps=new Int32Array(7),mix=(a,b,t)=>a+(b-a)*t;
    let elapsed=0,last=0;
    try{
      while(true){
        const now=await new Promise(resolve=>requestAnimationFrame(resolve));
        if(last)elapsed+=Math.min(96,Math.max(0,now-last));last=now;
        const t=Math.min(1,elapsed/Math.max(1,exteriorTime(1080))),f=t*t*(3-2*t);
        const a=yaw+turn*f,b=mix(tilt,finalTilt,f)+Math.sin(t*Math.PI)*.1;
        const X=mix(start[0],aim[0],f),Y=mix(start[1],aim[1],f)-Math.sin(t*Math.PI)*1.7,Z=mix(start[2],aim[2],f);
        const A=Math.sin(a),B=Math.cos(a),C=Math.sin(b),D=Math.cos(b);
        const focal=d*mix(camera.scale,finalScale,f)*flight.width/w;
        tt.render(ctx,flight.width,flight.height,[X-d*A*D,Y+d*C,Z+d*B*D,A,B,-C,D],focal,-4,[-.53,.77,.354],7.4,82,[1,1,1],lamps,false,[tower?11:id,0,0]);
        flight.style.translate=(camera.ox*(1-f))+"px "+(camera.oy*(1-f))+"px";
        if(!flight.isConnected){
          estate.prepend(flight);
          hero.style.visibility="hidden";
        }
        if(t===1)break;
      }
      return flight;
    }catch(err){
      flight.remove();hero.style.visibility="";console.warn("Using the layered transition",err);return null;
    }
  }

  function isolateEstate(engine,estate,canvas,id,camera){
    canvas.getAnimations().forEach(j=>j.finish()); const w=canvas.width,h=canvas.height,rect=canvas.getBoundingClientRect();
    let layer;
    try{layer=Mi(tt?.layer(canvas.getContext("2d"))||engine,w,h,id)}catch{}
    const jobs=[],ctx=canvas.getContext("2d"),hero=document.createElement("canvas");
    const sx=rect.width/w,sy=rect.height/h;
    const add=(el,frames,ms,delay=0)=>{
      const timing=camera&&(el===canvas||el===hero||el.closest("#estate")&&el!==estate)?exteriorTime:openingTime;const job=el.animate(frames,{duration:timing(ms),delay:timing(delay),easing:glide,fill:"both"});
      jobs.push(job);return job;
    };
    let width=innerWidth*.58,main;
    if(layer){
      const {l,t,width:W,height:H,layer:rgba,rest}=layer;
      hero.width=W;hero.height=H;
      hero.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(rgba.buffer),W,H),0,0);
      ctx.putImageData(new ImageData(new Uint8ClampedArray(rest.buffer,rest.byteOffset,rest.byteLength),w,h),0,0);
      const x=rect.x+l*sx,y=rect.y+t*sy,dx=innerWidth/2-x-W*sx/2,dy=innerHeight*.49-y-H*sy/2;
      const zoom=Math.min(3.4,innerWidth*.68/(W*sx),innerHeight*.66/(H*sy));
      width=W*sx*zoom;
      hero.className="liftedFloor";
      Object.assign(hero.style,{left:x+"px",top:y+"px",width:W*sx+"px",height:H*sy+"px",zIndex:6});
      estate.append(hero);
      const pose=(x,y,z)=>"translate3d("+x+"px,"+y+"px,0) scale("+z+")";
      main=add(hero,[{transform:pose(0,0,1)},{transform:pose(dx*.5,dy*.5-14,1+(zoom-1)*.5),offset:.5},{transform:pose(dx,dy,zoom)}],860);
      add(canvas,[{opacity:1,scale:1},{opacity:0,scale:.89}],545);
    }else{
      main=add(canvas,[{opacity:1,scale:1},{opacity:.45,scale:1.26}],740);
    }
    for(const el of estate.querySelectorAll("header,#deck,#towerCopy,#lots,#estateCopy,#estateTools,#hint,#motionBadge"))
      add(el,[{opacity:getComputedStyle(el).opacity},{opacity:0,translate:"0 -12px"}],295);
    let activeCamera;const ready=Promise.all([main.finished.catch(()=>{}),camera&&tt?approachModel(estate,hero,camera,id).then(f=>activeCamera=f):null]);
    return {ready,width,reveal(){add(estate,[{opacity:1},{opacity:0}],480);if(hero.isConnected)add(hero,[{opacity:1,scale:1},{opacity:0,scale:1.12,translate:"0 -34px"}],490)},
      clean(){activeCamera?.remove();hero.remove();jobs.forEach(j=>j.cancel())}};
  }
  // Each storey moves independently. Use one readback for all seven masks.
  async function fanTower(engine,estate,canvas,prepare,camera){
    if(rr)return;
    er(true);
    let outgoing,cover,items=[],jobs=[];
    try{
      outgoing=isolateEstate(engine,estate,canvas,0,camera);
      await outgoing.ready;
      cover=document.createElement("canvas");
      const hero=estate.querySelector(".liftedFloor");
      if(hero){
        const r=hero.getBoundingClientRect();cover.width=hero.width;cover.height=hero.height;
        cover.getContext("2d").drawImage(hero,0,0);
        Object.assign(cover.style,{position:"fixed",left:r.left+"px",top:r.top+"px",width:r.width+"px",height:r.height+"px",zIndex:18,pointerEvents:"none",filter:"drop-shadow(0 14px 15px #1f393831)"});
        document.body.append(cover);
      }
      outgoing.clean();prepare();
      const w=canvas.width,h=canvas.height,r=canvas.getBoundingClientRect(),src=tt?.layer(canvas.getContext("2d"))||engine;
      const play=(el,frames,ms,delay=0)=>jobs.push(el.animate(frames,{duration:openingTime(ms),delay:openingTime(delay),easing:glide,fill:"both"}));
      for(let i=0;i<7;i++){
        const part=Mi(src,w,h,11+i,true);
        if(!part)continue;
        const c=document.createElement("canvas"),W=part.width*r.width/w,H=part.height*r.height/h,x=r.x+part.l*r.width/w,y=r.y+part.t*r.height/h;
        c.className="liftedFloor";c.width=part.width;c.height=part.height;
        c.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(part.layer.buffer),c.width,c.height),0,0);
        Object.assign(c.style,{left:x+"px",top:y+"px",width:W+"px",height:H+"px",zIndex:1});
        estate.append(c);items.push(c);
        const dx=innerWidth/2-x-W/2,dy=innerHeight*.49+(3-i)*innerHeight*.077-y-H/2;
        c.dataset.storey=i+1;
        c.dataset.start="translate3d("+dx+"px,"+dy+"px,0) scale(1.13)";
      }
      if(items.length===7){
        canvas.style.visibility="hidden";
        items.forEach((c,i)=>play(c,[{opacity:0,transform:c.dataset.start},{opacity:1,offset:.32},{opacity:1,transform:"none"}],820,42*i));
      }else{
        items.forEach(c=>c.remove());play(canvas,[{opacity:0,scale:".78 .48"},{opacity:1,scale:"1 1"}],870)
      }
      if(cover.isConnected)play(cover,[{opacity:1},{opacity:0,scale:1.04}],475);
      estate.querySelectorAll("#deck button").forEach((b,i)=>play(b,[{opacity:0,translate:"-32px 0"},{opacity:1,translate:"0 0"}],380,455+44*i));
      await Promise.allSettled(jobs.map(j=>j.finished));
    }finally{
      cover?.remove();outgoing?.clean();canvas.style.visibility="";items.forEach(c=>c.remove());jobs.forEach(j=>j.cancel());er(false);
    }
  }
  async function reopenPair(){
    if(rr)return;
    if(motionOff()){lt("pair");return}
    const focus=G;
    er(true);
    try{
      lt("pair");Ro(false);xs=false;
      const jobs=Array.from(y("twoModels").children).map((el,i)=>{
        const r=el.getBoundingClientRect();
        return el.animate([{opacity:i===focus?1:0,transform:"translate("+(innerWidth/2-r.x-r.width/2)+"px,"+(innerHeight/2-r.y-r.height/2)+"px) scale("+(i===focus?1.32:.66)+")"},{opacity:1,transform:"none"}],{duration:durationFor(690),easing:glide,fill:"backwards"})
      });await Promise.allSettled(jobs.map(j=>j.finished));
    }finally{er(false);Ue()}
  }

  function Mi(e, t, o, a,only=false) {
    const hit=k=>a===0?k>=11&&k<=17:k===a;
    let r = e.rgba || new Uint32Array(e.memory.buffer, e.pixels(), t * o),
      s = t,
      i = -1,
      f = o,
      d = -1;
    for (let M = 0; M < r.length; M++) {
      if (!r[M] || !hit(e.pick(M))) continue;
      let P = M % t,
        B = Math.floor(M / t);
      (P < s && (s = P), P > i && (i = P), B < f && (f = B), B > d && (d = B));
    }
    if (i < s) return null;
    let m = i - s + 1,
      g = d - f + 1,
      S = new Uint32Array(m * g),
      k = only ? r : r.slice();
    for (let M = f; M <= d; M++)
      for (let P = s; P <= i; P++) {
        let B = M * t + P;
        k[B] &&
          hit(e.pick(B)) &&
          ((S[(M - f) * m + P - s] = k[B]), (!only && (k[B] = 0)));
      }
    return { l: s, t: f, width: m, height: g, layer: S, rest: k };
  }
  function Va(e, t, o, a, r = !1) {
    let s = o.width,
      i = o.height,
      f = tt?.layer(o.getContext("2d")),
      d = Mi(f || e, s, i, 11 + a);
    if (!d) return null;
    let { l: m, t: g, width: S, height: k, layer: M, rest: P } = d,
      B = o.getBoundingClientRect(),
      $ = B.width / s,
      ae = B.height / i,
      D = B.left + m * $,
      O = B.top + g * ae,
      V = innerWidth,
      Q = innerHeight,
      Se = V < 761 && V < Q ? -30 : Q < 520 ? -21 : -14.5,
      ke = V / 2 - D - (S * $) / 2,
      q = Q / 2 + Se - O - (k * ae) / 2,
      N = Math.min(1.38, (V * 0.8) / (S * $)),
      X = document.createElement("canvas");
    ((X.width = S),
      (X.height = k),
      (X.className = "liftedFloor"),
      Object.assign(X.style, {
        width: S * $ + "px",
        height: k * ae + "px",
        left: D + "px",
        top: O + "px",
      }));
    let I = o.getContext("2d"),
      Pe = (C, v, c) =>
        new ImageData(
          new Uint8ClampedArray(C.buffer, C.byteOffset, C.byteLength),
          v,
          c,
        );
    (X.getContext("2d").putImageData(Pe(M, S, k), 0, 0),
      I.putImageData(Pe(P, s, i), 0, 0),
      t.append(X));
    let Le = [];
    function K(C, v, c, p = 0, F = "ease-in-out") {
      let H = C.animate(v, { duration: c, delay: p, fill: "both", easing: F });
      return (Le.push(H), H);
    }
    let Z = "translate3d(" + ke + "px," + q + "px,0) scale(" + N + ")",
      te = "translate3d(0,0,0) scale(1)",
      A = K(
        X,
        r
          ? [{ transform: Z }, { transform: te }]
          : [{ transform: te }, { transform: Z }],
        r ? 545 : 640,
        r ? 115 : 0,
        "cubic-bezier(.36,.02,.15,1)",
      );
    for (let C of [
      o,
      t.querySelector("header"),
      t.querySelector("#deck"),
      t.querySelector("#towerCopy"),
      t.querySelector("#lots"),
      t.querySelector("#estateCopy"),
      t.querySelector("#estateTools"),
      t.querySelector("#hint"),
    ])
      K(
        C,
        r ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }],
        r ? 355 : 270,
        r ? 300 : 0,
      );
    return (
      r && K(t, [{ opacity: 0 }, { opacity: 1 }], 190),
      {
        width: S * $ * N,
        ready: A.finished,
        reveal() {
          K(t, [{ opacity: 1 }, { opacity: 0 }], 235);
        },
        clean() {
          (r &&
            I.putImageData(
              f
                ? Pe(f.rgba, s, i)
                : new ImageData(
                    new Uint8ClampedArray(
                      e.memory.buffer,
                      e.pixels(),
                      s * i * 4,
                    ),
                    s,
                    i,
                  ),
              0,
              0,
            ),
            X.remove());
          for (let C of Le) C.cancel();
        },
      }
    );
  }
