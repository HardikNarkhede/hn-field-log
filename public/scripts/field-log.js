(function(){
  var root=document.documentElement;
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function isDark(){return root.getAttribute('data-theme')!=='light';}
  try{if(localStorage.getItem('fl-theme')==='light')root.setAttribute('data-theme','light');}catch(e){}
  var btn=document.getElementById('themeBtn'),ico=document.getElementById('themeIcon');
  var SUN='<circle cx="12" cy="12" r="5"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>';
  var MOON='<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>';
  function syncBtn(){
    var d=isDark();ico.innerHTML=d?SUN:MOON;
    btn.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode');
  }
  syncBtn();
  btn.addEventListener('click',function(){
    if(isDark())root.setAttribute('data-theme','light');else root.removeAttribute('data-theme');
    try{localStorage.setItem('fl-theme',isDark()?'dark':'light');}catch(e){}
    syncBtn();applyPalette();
  });

  var PAL=[
    {id:'rhinev',  g:'Rhine Lab',name:'Rhine Inverse',  note:'Lime, orange, sand',          t:['#3FC7C7','#FF7A26','#D9BE82','#9ACB2E']},
    {id:'cobalt', g:'Blue', name:'Cobalt', note:'Cobalt, periwinkle, cyan', t:['#5FD0E0','#46C2E8','#93A5F5','#4F7CFF']}
  ];
  function hx(h){var n=parseInt(h.slice(1),16);return[n>>16&255,n>>8&255,n&255];}
  function toHex(c){return '#'+c.map(function(v){return ('0'+Math.round(v).toString(16)).slice(-2);}).join('');}
  function lum(c){var a=c.map(function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4);});return .2126*a[0]+.7152*a[1]+.0722*a[2];}
  function ratio(a,b){var x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
  function fit(h,bg,need,toward){
    var c=hx(h),b=hx(bg),k=0;
    while(ratio(c,b)<need&&k<1){k+=.04;var base=hx(h);c=base.map(function(v){return v+(toward-v)*k;});}
    return toHex(c);
  }
  function rgbaOf(h,a){var c=hx(h);return 'rgba('+c[0]+','+c[1]+','+c[2]+','+a+')';}
  function shade(h,k){return toHex(hx(h).map(function(v){return v*(1-k);}));}
  var curPal='cobalt';
  try{var sp0=document.getElementById('pal')&&localStorage.getItem('fl-pal');if(sp0&&PAL.some(function(x){return x.id===sp0;}))curPal=sp0;}catch(e){}
  function swatch(t){return 'linear-gradient(90deg,'+t[1]+','+t[2]+','+t[3]+')';}
  function applyPalette(){
    var p=PAL.filter(function(x){return x.id===curPal;})[0]||PAL[0],d=isDark(),st=root.style;
    var bg=d?'#16191B':'#F1F2EF',toward=d?255:0;
    st.setProperty('--a1',fit(p.t[3],bg,4.5,toward));st.setProperty('--a2',fit(p.t[1],bg,4.5,toward));st.setProperty('--a3',fit(p.t[2],bg,4.5,toward));
    var al=d?.14:.13;
    st.setProperty('--a1-soft',rgbaOf(p.t[3],al));st.setProperty('--a2-soft',rgbaOf(p.t[1],al));st.setProperty('--a3-soft',rgbaOf(p.t[2],d?.13:.2));
    st.setProperty('--cyan',fit(p.t[0],bg,3,toward));
    var tk=d?0:.1;
    st.setProperty('--t0',shade(p.t[0],tk));st.setProperty('--t1',shade(p.t[1],tk));st.setProperty('--t2',shade(p.t[2],tk));st.setProperty('--t3',shade(p.t[3],tk));
    st.setProperty('--on-a1',lum(hx(shade(p.t[3],tk)))>.3?'#15171A':'#FFFFFF');
    st.setProperty('--foot-accent',fit(p.t[3],d?'#0E1012':'#1C1F1E',4.5,255));
    try{localStorage.setItem('fl-css',st.cssText);}catch(e){}
    palDD.show(p.id,p.name,swatch(p.t));
    readColors();
  }

  function dropdown(o){
    if(!document.getElementById(o.wrap))return {show:function(){}};
    var wrap=document.getElementById(o.wrap),b=wrap.querySelector('.pal-btn'),menu=wrap.querySelector('.pal-menu');
    var last='',html='';
    o.items.forEach(function(it){
      if(it.g!==last){html+='<div class="pal-group" role="presentation">'+it.g+'</div>';last=it.g;}
      html+='<button type="button" class="pal-opt" role="menuitemradio" aria-checked="false" data-id="'+it.id+'">'+o.lead(it)+
        '<span>'+it.name+'<small>'+it.note+'</small></span>'+
        '<svg class="tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5 10 17 19 7"/></svg></button>';
    });
    menu.innerHTML=html;
    function open(v){
      if(v)document.querySelectorAll('.pal-menu').forEach(function(m){if(m!==menu){m.hidden=true;m.parentNode.querySelector('.pal-btn').setAttribute('aria-expanded','false');}});
      menu.hidden=!v;b.setAttribute('aria-expanded',v?'true':'false');
      if(v){var c=menu.querySelector('[aria-checked="true"]')||menu.querySelector('.pal-opt');if(c)c.focus();}
    }
    b.addEventListener('click',function(){open(menu.hidden);});
    menu.addEventListener('click',function(e){var x=e.target.closest('.pal-opt');if(!x)return;o.pick(x.getAttribute('data-id'));open(false);b.focus();});
    menu.addEventListener('keydown',function(e){
      var opts=[].slice.call(menu.querySelectorAll('.pal-opt')),i=opts.indexOf(document.activeElement);
      if(e.key==='ArrowDown'){e.preventDefault();opts[(i+1)%opts.length].focus();}
      else if(e.key==='ArrowUp'){e.preventDefault();opts[(i-1+opts.length)%opts.length].focus();}
    });
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!menu.hidden){open(false);b.focus();}});
    document.addEventListener('click',function(e){if(!menu.hidden&&!wrap.contains(e.target))open(false);});
    return {show:function(id,name,sw){
      wrap.querySelector('.dd-name').textContent=name.toUpperCase();
      var s=wrap.querySelector('.dd-lead');if(s&&sw)s.style.background=sw;
      menu.querySelectorAll('.pal-opt').forEach(function(x){x.setAttribute('aria-checked',x.getAttribute('data-id')===id?'true':'false');});
    }};
  }
  var palDD=dropdown({wrap:'pal',items:PAL,lead:function(p){return '<span class="sw" style="background:'+swatch(p.t)+'"></span>';},
    pick:function(id){curPal=id;try{localStorage.setItem('fl-pal',id);}catch(e){}applyPalette();}});

  var peaks=[
    {x:.62,y:.38,h:1.0,s:.16,ax:.035,ay:.025,f:.07,p:0},
    {x:.30,y:.62,h:.75,s:.14,ax:.03,ay:.04,f:.05,p:1.7},
    {x:.78,y:.74,h:.6,s:.11,ax:.04,ay:.03,f:.06,p:3.1},
    {x:.18,y:.24,h:.5,s:.12,ax:.03,ay:.03,f:.045,p:4.4},
    {x:.48,y:.86,h:.45,s:.10,ax:.035,ay:.02,f:.055,p:2.3}
  ];
  function peaksH(u,v,t){
    var h=0;
    for(var i=0;i<peaks.length;i++){var k=peaks[i];
      var cx=k.x+Math.sin(t*k.f+k.p)*k.ax,cy=k.y+Math.cos(t*k.f*.8+k.p)*k.ay,dx=u-cx,dy=v-cy;
      h+=k.h*Math.exp(-(dx*dx+dy*dy)/(2*k.s*k.s));}
    return h+.06*Math.sin(u*9+t*.05)*Math.cos(v*7-t*.04);
  }
  function contours(N,levels,fn,t,emit){
    var M=N+1,g=new Float32Array(M*M),i,j;
    for(j=0;j<=N;j++)for(i=0;i<=N;i++)g[j*M+i]=fn(i/N,j/N,t);
    for(var l=0;l<levels.length;l++){var L=levels[l];
      for(j=0;j<N;j++)for(i=0;i<N;i++){
        var a=g[j*M+i],b=g[j*M+i+1],c=g[(j+1)*M+i+1],d=g[(j+1)*M+i];
        var idx=(a>L?8:0)|(b>L?4:0)|(c>L?2:0)|(d>L?1:0);
        if(idx===0||idx===15)continue;
        var tx=i+(L-a)/(b-a),ty=j,rx=i+1,ry=j+(L-b)/(c-b),bx=i+(L-d)/(c-d),by=j+1,lx=i,ly=j+(L-a)/(d-a);
        switch(idx){
          case 1:case 14:emit(lx,ly,bx,by,l);break;
          case 2:case 13:emit(bx,by,rx,ry,l);break;
          case 3:case 12:emit(lx,ly,rx,ry,l);break;
          case 4:case 11:emit(tx,ty,rx,ry,l);break;
          case 6:case 9:emit(tx,ty,bx,by,l);break;
          case 7:case 8:emit(lx,ly,tx,ty,l);break;
          case 5:emit(lx,ly,tx,ty,l);emit(bx,by,rx,ry,l);break;
          case 10:emit(tx,ty,rx,ry,l);emit(lx,ly,bx,by,l);break;
        }
      }
    }
    return g;
  }

  function drawFlat(){
    var cv=document.getElementById('footCv');if(!cv)return;
    var r=cv.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);
    cv.width=Math.max(1,r.width*dpr);cv.height=Math.max(1,r.height*dpr);
    var ctx=cv.getContext('2d');ctx.clearRect(0,0,cv.width,cv.height);
    ctx.strokeStyle='rgba(255,255,255,0.12)';ctx.lineWidth=1*dpr;ctx.beginPath();
    var N=70,lv=[];for(var q=1;q<16;q++)lv.push(q*.07);
    var sx=cv.width/N,sy=cv.height/N;
    contours(N,lv,peaksH,88,function(x0,y0,x1,y1){ctx.moveTo(x0*sx,y0*sy);ctx.lineTo(x1*sx,y1*sy);});
    ctx.stroke();
  }

  var col=null,renderer=null,scene,camera,cur=null;
  function cssVar(n){return getComputedStyle(root).getPropertyValue(n).trim();}
  function readColors(){
    drawFlat();
    if(!window.THREE)return;
    col={t0:new THREE.Color(cssVar('--t0')),t1:new THREE.Color(cssVar('--t1')),t2:new THREE.Color(cssVar('--t2')),t3:new THREE.Color(cssVar('--t3')),
         ink:new THREE.Color(cssVar('--ink')),alpha:parseFloat(cssVar('--t-alpha'))||.6,mesh:parseFloat(cssVar('--mesh-alpha'))||.25};
    if(cur&&cur.recolor)cur.recolor();
    staticDirty=true;
  }
  function levelColor(k,out){
    if(k<.08)out.copy(col.t0).lerp(col.t1,k/.08);
    else if(k<.5)out.copy(col.t1).lerp(col.t2,(k-.08)/.42);
    else out.copy(col.t2).lerp(col.t3,Math.min(1,(k-.5)/.38));
    return out;
  }
  function V(x,y,z){return new THREE.Vector3(x,y,z);}
  function dynLine(n,material,segments){
    var g=new THREE.BufferGeometry(),p=new Float32Array(n*3),c=new Float32Array(n*4);
    g.setAttribute('position',new THREE.BufferAttribute(p,3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('color',new THREE.BufferAttribute(c,4).setUsage(THREE.DynamicDrawUsage));
    var m=material||new THREE.LineBasicMaterial({vertexColors:true,transparent:true,depthWrite:false});
    var l=segments?new THREE.LineSegments(g,m):new THREE.Line(g,m);l.frustumCulled=false;
    return {obj:l,pos:p,clr:c,geo:g,mat:m,
      flush:function(count){g.setDrawRange(0,count);g.attributes.position.needsUpdate=true;g.attributes.color.needsUpdate=true;}};
  }
  function rimAlpha(X,Z,R,pw){var r=Math.min(1,Math.sqrt(X*X+Z*Z)/R);return 1-Math.pow(r,pw||2.2);}

  var SCENES={};

  function heightGrid(fn,N,t){var M=N+1,g=new Float32Array(M*M);for(var j=0;j<=N;j++)for(var i=0;i<=N;i++)g[j*M+i]=fn(i/N,j/N,t);
    return function(u,v){var fi=Math.max(0,Math.min(N-1e-6,u*N)),fj=Math.max(0,Math.min(N-1e-6,v*N)),i0=Math.floor(fi),j0=Math.floor(fj),di=fi-i0,dj=fj-j0;
      return g[j0*M+i0]*(1-di)*(1-dj)+g[j0*M+i0+1]*di*(1-dj)+g[(j0+1)*M+i0]*(1-di)*dj+g[(j0+1)*M+i0+1]*di*dj;};}

  var SLV=[];for(var sq=1;sq<=24;sq++)SLV.push(sq*.042);

  SCENES.survey=function(){
    var seedT=0,fn=function(u,v){return peaksH(u,v,seedT);};
    var N=110,LV=[];for(var q=1;q<=24;q++)LV.push(q*.042);
    var grp=new THREE.Group(),L=dynLine(N*N*8,null,true);L.obj.renderOrder=1;grp.add(L.obj);
    var scan=dynLine(400);scan.obj.renderOrder=3;grp.add(scan.obj);
    var mp=new Float32Array(400*3),mgeo=new THREE.BufferGeometry();mgeo.setAttribute('position',new THREE.BufferAttribute(mp,3).setUsage(THREE.DynamicDrawUsage));
    var mm=new THREE.PointsMaterial({size:.42,transparent:true,depthWrite:false}),marks=new THREE.Points(mgeo,mm);marks.frustumCulled=false;grp.add(marks);
    var segs=[],segL=[],hg=null,x=-34,pause=0,tmp=new THREE.Color();
    function survey(){
      hg=heightGrid(fn,120,0);segs=[];segL=[];
      contours(N,LV,fn,0,function(x0,y0,x1,y1,l){segs.push(x0/N*60-30,y0/N*60-30,x1/N*60-30,y1/N*60-30);segL.push(l);});
      x=-34;pause=0;
    }
    survey();
    return {group:grp,target:V(.12*60,3,-.12*60),rad:58,ht:30,
      update:function(t,dt){
        dt=dt||0;
        if(x>34)pause+=dt;else x+=dt*7.5;
        var er=x>34?-38+Math.max(0,pause-1.2)*11:-1e9;
        if(er>40){seedT+=37;survey();er=-1e9;}
        var n=0,m=0,fade=1;
        for(var s=0,c=0;s<segs.length;s+=4,c++){
          var X0=segs[s],Z0=segs[s+1],X1=segs[s+2],Z1=segs[s+3],mxX=Math.max(X0,X1),mnX=Math.min(X0,X1);
          if(mnX>x)continue;
          var behind=x-mxX,lev=segL[c],y=LV[lev]*9,a=(behind<0?1:Math.max(.62,1-behind/70))*fade*Math.max(0,Math.min(1,(mnX-er)/5));
          if(a<=0)continue;
          levelColor(lev/(LV.length-1),tmp);if(behind<2.5)tmp.lerp(col.ink,.55*(1-Math.max(0,behind)/2.5));
          var r0=rimAlpha(X0,Z0,29.4),r1=rimAlpha(X1,Z1,29.4);
          var P=[[X0,Z0,r0],[X1,Z1,r1]];
          if(mxX>x){var f=(x-X0)/(X1-X0);P[mxX===X0?0:1]=[x,Z0+(Z1-Z0)*f,rimAlpha(x,Z0+(Z1-Z0)*f,29.4)];
            if(m<400){var mz=Z0+(Z1-Z0)*f;mp[m*3]=x;mp[m*3+1]=y+.15;mp[m*3+2]=mz;m++;}}
          for(var e=0;e<2;e++){var k3=n*3,k4=n*4;L.pos[k3]=P[e][0];L.pos[k3+1]=y;L.pos[k3+2]=P[e][1];L.clr[k4]=tmp.r;L.clr[k4+1]=tmp.g;L.clr[k4+2]=tmp.b;L.clr[k4+3]=a*P[e][2];n++;}
        }
        L.flush(n);mgeo.setDrawRange(0,m);mgeo.attributes.position.needsUpdate=true;
        var sn=0;if(x<=34){for(var i=0;i<=120;i++){var z=-30+i*.5,u=(x+30)/60,v=(z+30)/60,k3=sn*3,k4=sn*4;
          scan.pos[k3]=x;scan.pos[k3+1]=hg(Math.max(0,Math.min(1,u)),v)*9+.25;scan.pos[k3+2]=z;
          scan.clr[k4]=col.t3.r;scan.clr[k4+1]=col.t3.g;scan.clr[k4+2]=col.t3.b;scan.clr[k4+3]=.9*rimAlpha(x,z,29.4);sn++;}}
        scan.flush(sn);mm.opacity=fade;
      },
      recolor:function(){L.mat.opacity=col.alpha*1.1;scan.mat.opacity=1;mm.color.copy(col.t3).lerp(col.ink,.3);},
      dispose:function(){L.geo.dispose();scan.geo.dispose();mgeo.dispose();mm.dispose();}};
  };

  if(window.THREE){
    try{renderer=new THREE.WebGLRenderer({canvas:document.getElementById('terrain'),antialias:true,alpha:true});}catch(e){renderer=null;}
  }
  var staticDirty=true,camT=null,radS=58,htS=30;
  if(!renderer){window.addEventListener('resize',drawFlat);applyPalette();return;}

  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
  scene=new THREE.Scene();
  camera=new THREE.PerspectiveCamera(38,1,.1,400);
  camT=V(0,0,0);
  var t=0,last=performance.now();
  cur=SCENES.survey();scene.add(cur.group);
  camT.copy(cur.target);radS=cur.rad;htS=cur.ht;
  applyPalette();

  var mx=0,my=0,tmx=0,tmy=0;
  window.addEventListener('pointermove',function(e){tmx=e.clientX/window.innerWidth-.5;tmy=e.clientY/window.innerHeight-.5;},{passive:true});
  function resize(){
    var w=window.innerWidth,h=window.innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;
    camera.fov=w<700?52:38;
    if(w>=900)camera.setViewOffset(w,h,-Math.round(w*.2),Math.round(h*.04),w,h);else camera.clearViewOffset();
    camera.updateProjectionMatrix();drawFlat();staticDirty=true;
  }
  window.addEventListener('resize',resize);resize();

  function place(time,ease){
    mx+=(tmx-mx)*.04;my+=(tmy-my)*.04;
    camT.lerp(cur.target,ease);radS+=(cur.rad-radS)*ease;htS+=(cur.ht-htS)*ease;
    var scr=window.scrollY/Math.max(1,document.body.scrollHeight-window.innerHeight);
    var ang=-.55+Math.sin(time*.035)*.32+mx*.35+scr*.9,rad=radS-scr*10,ht=htS+my*-6-scr*8;
    camera.position.set(camT.x+Math.sin(ang)*rad,camT.y+ht,camT.z+Math.cos(ang)*rad);
    camera.lookAt(camT.x,camT.y,camT.z);
  }
  function loop(now){
    var dt=Math.min(.05,(now-last)/1000);last=now;
    if(!document.hidden){
      if(reduce){
        if(staticDirty){cur.update(0,0);place(0,1);renderer.render(scene,camera);staticDirty=false;}
      }else{
        t+=dt;cur.update(t,dt);place(t,.05);renderer.render(scene,camera);
      }
    }
    requestAnimationFrame(loop);
  }
  if(reduce)window.addEventListener('scroll',function(){staticDirty=true;},{passive:true});
  requestAnimationFrame(loop);
})();
