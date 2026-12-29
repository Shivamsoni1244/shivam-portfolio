// Particle scrollbar. Coordinates are measured after ScrollTrigger adds its pin spacers.
function mountRail({navigate,reduce,phoneScreen}){
 const root=document.documentElement,rail=document.querySelector('#rail');
 const canvas=rail.querySelector('canvas'),label=rail.querySelector('span'),ctx=canvas.getContext('2d');
 if(!ctx||matchMedia('(forced-colors: active)').matches)return;
 const sections=[['hero','Home'],['marq','Signature'],['about','About'],['journey','Journey'],['work','Projects'],['uni','Skills'],['edu','Education'],['contact','Contact']];
 let markers=[],max=1,w,h,x,pad,span,raf=0,lastY=scrollY,tail=0,lastTime=0,hover=null,drag=null,previous='',activeUntil=0;
 const clamp=v=>Math.max(0,Math.min(1,v));
 const yAt=v=>pad+span*v;
 const at=v=>markers.reduce((a,b)=>b.p<=v+.0001?b:a,markers[0]);
 function measure(){
   if(phoneScreen.matches)return;
   max=Math.max(1,root.scrollHeight-innerHeight);
   w=rail.clientWidth;h=rail.clientHeight;
   const d=Math.min(2,devicePixelRatio||1);
   canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);
   x=w*.5;pad=Math.min(15,h*.1);span=h-2*pad;
   markers=sections.flatMap(([id,name])=>{
     const el=document.getElementById(id);
     if(!el.offsetHeight)return [];
     const box=el.parentElement.classList.contains('pin-spacer')?el.parentElement:el;
     const y=id==='contact'?max:box.getBoundingClientRect().top+scrollY;
     return [{name,p:clamp(y/max)}];
   });
   request();
 }
 function request(){if(!phoneScreen.matches&&!raf)raf=requestAnimationFrame(paint)}
 function dot(a,b,r,c,alpha=1){
   ctx.fillStyle=c;ctx.globalAlpha=alpha;ctx.beginPath();ctx.arc(a,b,r,0,Math.PI*2);ctx.fill();
 }
 function paint(t){
   raf=0;
   if(!markers.length||document.hidden)return;
   const p=clamp(scrollY/max),y=yAt(p),dt=Math.min(60,t-lastTime);lastTime=t;
   const hot=hover!==null||drag!==null||rail.matches(':focus-visible');
   const fg=getComputedStyle(root).getPropertyValue('--fg').trim(),violet='#8574ff';
   const moved=scrollY-lastY;lastY=scrollY;
   if(moved&&!reduce){activeUntil=t+560;tail=Math.max(-26,Math.min(26,tail-moved*span/max))}
   tail*=Math.exp(-dt/130);
   ctx.clearRect(0,0,w,h);
   const mobile=w<=20,scale=mobile?.63:1;
   for(let i=pad;i<=h-pad;i+=5){
     const near=Math.exp(-Math.abs(i-y)/21);
     const drift=reduce?0:Math.sin(i*.28+t*.004)*near*scale*4;
     dot(x+drift,i,scale*(.9+near*.75),i<=y?violet:fg,i<=y?.9:.32);
   }
   for(const m of markers){
     const my=yAt(m.p);
     dot(x,my,scale*2.2,m.p<=p?violet:fg,.92);
     if(!mobile){dot(x-5,my,1,fg,.45);dot(x+5,my,1,fg,.45)}
   }
   for(let i=0;i<32;i++){
     const a=i*2.4+(reduce?0:t*.003),u=i/32;
     const r=scale*(3+u*(hot?10:6));
     dot(x+Math.cos(a)*r,y+Math.sin(a)*r*1.35+tail*u,scale*(1.45-u*.72),i%3?violet:fg,.95-u*.54);
   }
   dot(x,y,scale*4.5,'#6853f7');dot(x,y,scale*1.9,'#fff');
   const current=at(p),percent=Math.round(p*100),value=current.name+' · '+percent+'%';
   if(previous!==value){rail.setAttribute('aria-valuenow',percent);rail.setAttribute('aria-valuetext',value);previous=value}
   if(hot){
     const probe=hover!==null&&drag===null?hover:p;
     const text=at(probe).name+' · '+Math.round(probe*100)+'%';
     if(label.textContent!==text)label.textContent=text;
     
   }
   if(!reduce&&(hot||t<activeUntil))request();
 }
 function position(e,snap){
   const local=e.clientY-rail.getBoundingClientRect().top;
   if(snap){
     const closest=markers.reduce((a,b)=>Math.abs(yAt(b.p)-local)<Math.abs(yAt(a.p)-local)?b:a);
     if(Math.abs(yAt(closest.p)-local)<8)return closest.p;
   }
   return clamp((local-pad)/span);
 }
 rail.onpointerdown=e=>{
   if(e.button!==0||drag!==null)return;
   e.preventDefault();rail.setPointerCapture(e.pointerId);drag=e.pointerId;
   rail.classList.add('drag');hover=position(e,true);navigate(hover*max,true);request();
 };
 rail.onpointermove=e=>{
   if(drag!==null&&e.pointerId!==drag)return;
   hover=position(e,drag===null);
   if(drag!==null)navigate(hover*max,true);
   request();
 };
 rail.onlostpointercapture=e=>{
   drag=null;rail.classList.remove('drag');hover=e.pointerType==='touch'||!rail.matches(':hover')?null:position(e,true);request();
 };
 rail.onpointerleave=()=>{if(drag===null)hover=null;request()};
 rail.onfocus=rail.onblur=()=>request();
 rail.onkeydown=e=>{
   const targets={ArrowUp:scrollY-60,ArrowDown:scrollY+60,Home:0,End:max,PageUp:scrollY-innerHeight*.85,PageDown:scrollY+innerHeight*.85};
   if(!Object.hasOwn(targets,e.key))return;
   e.preventDefault();hover=null;navigate(Math.max(0,Math.min(max,targets[e.key])),true);request();
 };
 function syncRail(){
   const enabled=!phoneScreen.matches;
   root.classList.toggle('has-rail',enabled);
   rail.hidden=!enabled;
   if(enabled)measure();
   else{cancelAnimationFrame(raf);raf=0;hover=drag=null;rail.classList.remove('drag');}
 }
 phoneScreen.addEventListener('change',syncRail);
 syncRail();
 addEventListener('scroll',request,{passive:true});
 addEventListener('resize',measure);
 ScrollTrigger.addEventListener('refresh',measure);
 new ResizeObserver(measure).observe(document.body);
 document.addEventListener('visibilitychange',request);
}
