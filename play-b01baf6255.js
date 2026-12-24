const EP = {"qtes": [{"title": "PROTECT HER", "op": "SWIPE DOWN", "kind": "down", "confirm": "DODGED", "a": 113, "b": 121, "n": 53, "accept": 46, "show": 2, "timeout": 60, "ystart": 1254, "yend": 1504, "start": 113, "stop": 166, "id": 0, "startUI": 115, "hit": 159, "result": 191}, {"title": "RETURN FIRE", "op": "TAP", "kind": "tap", "confirm": "DIRECT HIT", "a": 215, "b": 236, "n": 48, "accept": 43, "show": 1, "timeout": 57, "ystart": 1362, "yend": 1362, "start": 260, "stop": 308, "id": 1, "startUI": 261, "hit": 303, "result": 340}, {"title": "BLOCK THE BLADE", "op": "SWIPE UP", "kind": "up", "confirm": "BLOCKED", "a": 422, "b": 436, "n": 50, "accept": 44, "show": 0, "timeout": 56, "ystart": 1488, "yend": 1238, "start": 494, "stop": 544, "id": 2, "startUI": 494, "hit": 538, "result": 550}, {"title": "DISARM HIM", "op": "TAP RAPIDLY", "kind": "multi", "confirm": "DISARMED", "a": 491, "b": 515, "n": 60, "accept": 54, "show": 0, "timeout": 69, "ystart": 1340, "yend": 1340, "start": 599, "stop": 659, "id": 3, "startUI": 599, "hit": 653, "result": 670}], "end": 724, "total": 764};
// Single deterministic drawing clock. Coordinates are in the 1080×1920 safe area.
const cvs=document.querySelector('#fx'), c=cvs.getContext('2d',{alpha:true,willReadFrequently:true});
const W=1080,H=1920, C=540,TAU=2*Math.PI,PI=Math.PI;
const serif='"Georgia","Times New Roman",serif',sans='"Arial","Helvetica Neue",sans-serif';
function wordWidth(txt,sz,style,space,bold=700) {
 c.save();c.font=bold+' '+sz+'px '+style;c.letterSpacing=space+'px';
 let m=c.measureText(txt);
 c.restore();return Math.max(m.width,m.actualBoundingBoxLeft+m.actualBoundingBoxRight);
}
function fit(txt,sz,f,space,width,bold=700){
 const w=wordWidth(txt,sz,f,space,bold);
 return w>width?Math.floor(sz*(width-space*txt.length)/(w-space*txt.length)):sz
}
const clamp=x=>Math.max(0,Math.min(1,x)), sm=x=>(x=clamp(x),x*x*(3-2*x)), out=x=>1-(1-clamp(x))**3;
const rand=i=>{let z=Math.sin(i*127.1+311.7)*82742.1353;return z-Math.floor(z)};
const ivory='#fff5dc', champagne='#f3cd8b',pale='#fff2cf',copper='#d89a4d';
const rgb=(r,g,b,a)=>'rgba('+r+','+g+','+b+','+clamp(a)+')';
function layer(x,y,opacity=1,scale=1){c.save();c.translate(x,y);c.globalAlpha*=clamp(opacity);c.scale(scale,scale)}
function pop(){c.restore()}
function stops(g,v){v.forEach((a,i)=>{if(typeof a==='string')g.addColorStop(i/(v.length-1),a);else g.addColorStop(a[0],a[1])});return g}
function lin(x,y,u,v,...p){return stops(c.createLinearGradient(x,y,u,v),p)}
function rad(x,y,r,...p){return stops(c.createRadialGradient(x,y,0,x,y,r),p)}
function gradMetal(y,r){return lin(0,y-r,0,y+r,'#fffaed','#f7dcac','#fff8db','#d7ac71','#fff2c1')}
function box(x,y,w,h,fill){c.fillStyle=fill;c.fillRect(x,y,w,h)}
function disk(x,y,r,col){if(r<=0)return;c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=col;c.fill()}
function arc(x,y,r,col,l=2,a=0,b=TAU){if(b-a<=.001||r<=0)return;c.beginPath();c.arc(x,y,r,a,b);c.strokeStyle=col;c.lineWidth=l;c.stroke()}
function seg(x,y,X,Y,col,l=2){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=l;c.stroke()}
function poly(points,fill,stroke,width=1,closed=true){
 c.beginPath();c.moveTo(...points[0]);for(const p of points.slice(1))c.lineTo(...p);if(closed)c.closePath();
 if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
}
function gem(x,y,w,h,f,s,l=2){poly([[x,y-h],[x+w,y],[x,y+h],[x-w,y]],f,s,l)}
function shadow(blur=0,col='#000',dy=0){c.shadowBlur=blur;c.shadowColor=col;c.shadowOffsetY=dy}
function type(str,x,y,size,font,col,spacing=0,stroke=0,weight=400){
 c.save();c.font=weight+' '+size+'px '+font;c.textBaseline='alphabetic';c.textAlign='center';c.letterSpacing=spacing+'px';
 const m=c.measureText(str), xx=x+(m.actualBoundingBoxLeft-m.actualBoundingBoxRight)/2,yy=y+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)*.5;
 if(stroke){c.strokeStyle=col;c.lineWidth=stroke;c.lineJoin='round';c.strokeText(str,xx,yy)}
 c.fillStyle=col;c.fillText(str,xx,yy);c.restore();
}
function haze(x,y,rx,ry,color,a){
 if(a<=0)return;layer(x,y,a);c.scale(rx/100,ry/100);
 disk(0,0,100,rad(0,0,100,color+'ff',color+'73',color+'00'));pop()
}
function star(x,y,s,a=1,col='#ffce76'){
 layer(x,y,a,s);haze(0,0,38,38,col,.55);haze(0,0,102,5,col,.7);haze(0,0,5,65,col,.35);
 poly([[-39,0],[-3,-2],[0,-21],[3,-2],[39,0],[3,2],[0,21],[-3,2]],'#fff9df');disk(0,0,3,'white');pop()
}
function fineLines(x,y,span,side,l=1){
 layer(x,y);c.scale(side,1);
 gem(0,0,6.8,9,null,'#f9db9f',2);gem(0,0,2.4,4.2,'#ffdfa2');
 poly([[11,0],[24,-1.9*l],[span,0],[24,1.9*l]],lin(5,0,span,0,'#fbe7baf0','#efcd83c6','#ffdc9b00'));
 seg(19,6,span*.69,6,lin(19,0,span*.69,0,'#e6b66caa','#e6b66c00'),1.35);
 pop()
}
function title(q,age,ttl,hide){
 const y=q.kind==='tap'?1105:q.kind==='multi'?1082:1000;
 const enter=out((age+.5)/7);
 layer(C,y+23*(1-enter)-24*hide,enter*(1-hide),.971+.029*enter);
 const spread=out(age/11),fontSize=fit(q.title,72,serif,2.1,716);
 const len=wordWidth(q.title,fontSize,serif,2.1)/2+22;
 haze(0,-38,550,168,'#040912',q.id===2?.78:.44);
 shadow(10,'#020305f5',4);
 type(q.title,0,0,fontSize,serif,lin(0,-36,0,37,'#fffdf5','#fff7e1','#f7dfb3'),2.1,.45,700);
 shadow();
 for(let d of [-1,1])fineLines(d*(len+9*spread),0,Math.max(35,Math.min(139,488-len))*spread+9,d);
 layer(0,-86,sm(age/6));
 shadow(6,'#000a',2);
 type('QTE',-57,0,33,'"Arial", sans-serif','#f1ce93',5,.4,600);
 gem(0,0,4,6,'#dca961');
 const isLow=ttl<q.timeout*.36/30;
 const re= Math.max(0,Math.ceil(ttl*10-.00001)/10).toFixed(1);
 type(re,49,-.5,38,'"Arial", sans-serif',isLow?'#ff9275':'#ffefd3',1,0,600);
 type('s',92,3,30,'"Arial", sans-serif',isLow?'#ff9275':'#ffefd3',0,.5,500);
 pop();pop()
}
function shade(q,age,d,warning){
 let a=sm((age+1)/7)*(1-sm(d/8));if(a<.001)return;
 layer(0,0,a);
 box(0,0,W,H,lin(0,480,0,H,[0,'#060c1800'],[.22,'#04091328'],[.48,'#02060d82'],[.76,'#0307128c'],[1,'#060a1682']));
 layer(540,790);c.scale(1,1.78);
 box(-540,-500,W,1220,rad(0,-70,875,'#02081000','#050b1318','#020611ab'));pop();
 const pb=.58+.34*Math.cos((age-10)*TAU/18);
 for(let dx of [-1,1]){
    layer(540+dx*540,0, .12+.23*warning+.075*pb);
    c.scale(-dx,1);
    box(0,0,275,H,lin(0,0,275,0,'#be2d28d0','#8617223b','#5c0c1c00'));
    haze(0,1050,110,920,'#ff3416',.35+.57*pb);
    pop();
 }
 haze(C,q.kind==='tap'?1350:1230,490,510,'#04060e',.39);
 pop();
}
function chevron(y,s,col){
 poly([[-40*s,y-17*s],[0,y+3*s],[40*s,y-17*s],[40*s,y-2*s],[0,y+24*s],[-40*s,y-2*s]],col)
}
function runway(q,age,u,a){
 const dir=Math.sign(q.yend-q.ystart),len=Math.abs(q.yend-q.ystart);
 if(!dir)return;
 layer(C,q.ystart,a);c.scale(1,dir);
 const tint=lin(0,35,0,len+60,'#f7bc6212','#eda44541','#efaf5518','#fad68c00');
 poly([[-93,4],[-62,len-5],[0,len+62],[62,len-5],[93,4]],tint);
 for(let d of [-1,1]){
   const ln=lin(0,95,0,len+56,'#e4bd7977','#ffdf9bea','#ffe6aa00');
   poly([[d*85,85],[d*60,len+2],[0,len+61],[d*57,len+2]],ln);
   seg(d*81,107,d*55,len,ln,1.7)
 }
 for(let n=0;n<3;n++){
    const ph=((age/19-n*.21)%1+1)%1;
    const px=Math.pow(.5-.5*Math.cos(ph*TAU),2);
    layer(0,149+n*44+6*Math.sin(age/3),(.35+.65*px)*(1-sm((u-.35)/.55)));
    shadow(15,'#ffb849');chevron(0,.98-.045*n,ivory);pop()
 }
 if(u>0){
   let gap=len*u;
   box(-66,0,132,gap,lin(0,0,0,gap,'#fff0c100','#ffc25833','#ffdc93a3'));
   for(let d of [-1,1])seg(d*68,0,d*64,gap,lin(0,0,0,gap,'#fff0c100','#ffeda2'),4)
 }
 pop()
}
function pictogram(q,age,press){
 const fill=gradMetal(-30,55);
 layer(0,q.kind==='tap'?-30:-46,1,q.kind==='tap'?1:.80);
 if(q.kind==='tap'){
    const delta=3+2*Math.sin(age*.26);
    c.lineCap='round';
    for(let i=0;i<4;i++){
        layer(0,0);c.rotate(i*PI/2);
        arc(0,0,35+delta*.5,fill,7,.19,PI/2-.19);
        seg(24+delta,0,47+delta,0,fill,6);
        pop()
    }
    disk(0,0,8,ivory);arc(0,0,13,'#fff3b983',1.6)
 }else if(q.kind==='multi'){
    // The action is driven by sustained fast tapping. No numbered stages.
    const k=(age/6)%1;
    disk(0,-3,11+3*press,ivory);
    arc(0,-3,23+5*press,fill,4);
    arc(0,-3,30+15*k,rgb(255,231,176,.85*(1-k)),4);
    for(const dir of [-1,1]){
      layer(0,-3,.72+.25*Math.sin(age*1.03));c.scale(dir,1);
      for(const dy of [-1,1]){
          seg(39,dy*6,55+8*press,dy*12,fill,3.8);
      }
      pop()
    }
 }else{
    if(q.kind==='up')c.scale(1,-1);
    c.translate(0,3.3*Math.sin(age/3.1));
    poly([[-44,-9],[0,16],[44,-9],[44,9],[0,43],[-44,9]],fill);
    poly([[-44,-45],[0,-20],[44,-45],[44,-28],[0,5],[-44,-28]],fill);
    poly([[0,16],[44,-9],[44,9],[0,43]],'#c68c4e58');
    poly([[0,-20],[44,-45],[44,-28],[0,5]],'#c68c4e58');
 }
 pop();
 if(q.kind==='tap') {
    type('TAP',0,47,49,sans,ivory,2,0,700)
 }else{
    const rows=q.op.split(' ');
    type(rows[0],0,12,q.kind==='multi'?46:40,sans,ivory,1,0,700);
    type(rows[1],0,58,q.kind==='multi'?33:37,sans,ivory,1,0,700);
 }
}
// Pressure is the integral of recent cadence in real time. A hold or isolated taps cannot sustain it.
// Touch events may arrive a frame or two late on a busy phone.
const liveInput=!!document.getElementById('movie');
function pressureAt(taps,t) {
 let value=0;
 for(let j=0;j<taps.length && taps[j]<=t;j++){
    const dt=(Math.min(t, taps[j+1]??t)-taps[j])/30;
    const gap=j?(taps[j]-taps[j-1])/30:1;
    const pace=liveInput?sm((.43-gap)/.255):sm((.385-gap)/.223);
    const drive=j===0 ? .38:pace-.09*(1-pace);
    value=clamp(value+drive*Math.min(liveInput?.22:.196,dt));
    if(value>=1)return 1;
    value=clamp(value-Math.max(0,dt-(liveInput?.26:.235))*1.22);
 }
 return value
}
function meter(q,hist,t,age,hide){
 const power=pressureAt(hist,t),track=214,edge=-track+2*track*power;
 const since=t-hist.filter(x=>x<=t).at(-1);
 const ping=Number.isFinite(since)?1-sm(since/4.5):0;
 layer(C,q.ystart+211,sm((age-2)/6)*(1-hide));
 shadow(10,'#050508bb',5);
 poly([[-237,0],[-216,-15],[216,-15],[237,0],[216,15],[-216,15]],'#090e18e8',gradMetal(0,24),2.8);
 shadow();
 if(power>0){
   c.save();
   c.beginPath();c.rect(-track,-11,edge+track,22);c.clip();
   box(-track,-10,2*track,20,lin(-track,0,track,0,'#ad6431','#e9b65c','#fff0c0'));
   box(-track,-9,2*track,6,'#fff4c786');
   c.restore();
   star(edge,0,.72+.78*ping,1,'#ffbd4e');
   haze(edge,0,66+22*ping,29,'#ffd773',.66);
   seg(edge,-9,edge,9,'#fffde5',4);
 }
 pop()
}
function speedPulse(q,hist,t,hide){
 const p=pressureAt(hist,t);
 layer(C,q.ystart,1-hide);
 for(const st of hist){
    const dt=t-st;
    if(dt<0||dt>10)continue;
    const a=dt/10;
    arc(0,0,134+108*out(a),rgb(255,232,169,(1-a)**2*.97),5-3*a);
    arc(0,0,150+70*a,rgb(255,177,83,.52*(1-a)**2),3);
    for(const dir of [-1,1]){
      layer(0,0,(1-a)**2);c.scale(dir,1);
      haze(155+47*a,0,68,31,'#ffcb65',.45+.25*p);
      seg(159+44*a,0,206+78*a,0,lin(150,0,246,0,'#ffe9a7','#ffc55900'),4);pop()
    }
 }
 pop()
}
function tapMark(q,hist,t,d) {
 for(let i=0;i<hist.length;i++){
    const dt=t-hist[i];
    if(dt<0||dt>8)continue;
    const x=C+82+6*Math.sin(i*1.91),y=q.ystart-17+8*Math.cos(i*2.17);
    const a=dt/8;
    layer(x,y,(1-sm((d-1)/4)));
    arc(0,0,39+90*out(a),rgb(255,255,241,(1-a)**2*.94),4);
    if(dt<3.6){
      layer(0,0,1-sm((dt-1.5)/2.1),.88+.12*sm(dt/2));
      haze(0,0,69,69,'#fff2d8',.72);
      shadow(9,'#180f05cc',4);disk(0,0,37,'#ffffffcf');shadow();
      arc(0,0,40,'#fffffa',3.5);
      pop()
    }
    pop()
 }
}

function dial(q,y,age,ratio,t,press,hide,entrance){
 const p=.5+.5*Math.sin(age*.33+.7);
 const hit=1-.115*press;
 const grow=1-.28*(1-entrance)+.042*Math.sin(PI*sm((age-2)/8));
 layer(C,y,entrance*(1-hide),grow*hit);
 const active=ratio>=.36;
 const tone=active?'#ffc775':'#ff5d35';
 haze(0,0,203,207,tone,.21+.14*p);
 const pulse=(age%23)/23;
 arc(0,0,150+40*pulse,rgb(255,224,170,(1-pulse)**2*.65),2.4);
 shadow(20,'#000b',8);disk(0,0,142,'#0c1017dc');shadow();
 arc(0,0,145,'#e5c7898c',1.75);
 // Metallic rim with a directional reflection, smoked crystal center.
 const rim=stops(c.createConicGradient(age*.012,0,0),['#977555','#ffeba7','#fff6e4','#c5a163','#866b4c','#fff2cb','#aa7546','#eed6a0','#977555']);
 disk(0,0,124,rim);disk(0,0,121,'#14161c');
 arc(0,0,116,'#ffda9d75',1.65);
 disk(0,0,113,lin(-27,-105,30,112,'#4a4d51','#25252b','#10121a','#211d1c','#51402f'));
 c.save();c.beginPath();c.arc(0,0,112,0,TAU);c.clip();
 c.rotate(-.36);
 box(-146,-160,292,132,lin(0,-100,0,-29,'#fff9de02','#fff0da10'));
 box(-146,-29,292,2,'#fff7d60c');c.restore();
 arc(0,0,111,gradMetal(0,124),1.6);
 for(let j=0;j<60;j++){
    let a=j*TAU/60,cs=Math.cos(a),sn=Math.sin(a),l=j%5?4:8;
    seg(129*cs,129*sn,(129+l)*cs,(129+l)*sn,j%5?'#ffffe554':'#f7d297a3',j%5?1.1:2)
 }
 c.lineCap='round';
 let start=-PI/2,end=start+TAU*Math.max(0,ratio);
 arc(0,0,137,'#804d2755',8);
 shadow(15,tone);arc(0,0,137,active?'#e7ac5b':'#fb5d39',9,start,end);shadow();
 arc(0,0,137,active?'#fff2b7':'#ffbf93',4,start,end);
 star(137*Math.cos(end),137*Math.sin(end),1.02+.21*p,1,tone);
 for(let d of [-1,1]){
    gem(150*d,0,9,6,champagne,'#fff9d8',1.35);
    seg(167*d,0,182*d,0,lin(167*d,0,182*d,0,'#fff5cdbb','#efb95b00'),2);
 }
 haze(0,0,116,116,'#ffbc67',press*.68);
 shadow(7,'#030309d8',3);pictogram(q,age,press);shadow();
 pop()
}


function finger(x,y,d,alpha=1){
 if(d<0||d>12)return;
 layer(x,y,alpha*(1-sm((d-7)/5)),.92+.08*out(d/4));
 let p=clamp(d/10);
 arc(0,0,42+134*out(p),rgb(255,251,235,.88*(1-p)),5-3*p);
 haze(0,0,91,91,'#fff9e8',.47);
 const radius=40-6*Math.sin(sm(d/5)*PI);
 shadow(14,'#0009',2);
 disk(0,0,radius,'#ffffffae');shadow();
 arc(0,0,radius,'#ffffffed',3.8);arc(0,0,radius+8,'#fff8eb88',2.6);
 pop()
}
function successBlast(q,d){
 if(d<0||d>24)return;
 let p=clamp(d/19),r=out(p),y=q.yend;
 layer(C,y,1-sm((d-9)/14));
 haze(0,0,568,18,'#ffbe64',.9*(1-p)**3);
 haze(0,0,236,225,'#ffbb62',.77*(1-p)**4);
 arc(0,0,142+r*180,rgb(255,238,175,.94*(1-p)**3),6-4*p);
 arc(0,0,141+r*104,rgb(255,231,157,.82*(1-p)**3),2.6);
 for(let n=1;n<=44;n++){
    let a=rand(n)*TAU, b=rand(n+382),f=rand(n+98);
    const l=107+(.1+f)*r*283,theta=a+.12*b*r;
    layer(Math.cos(theta)*l,Math.sin(theta)*l+53*p*p,(.4+b*.6)*(1-sm((p-.19)/.8)));
    c.rotate(theta);
    if(n%4!==0)seg(0,0,2+26*f*(1-p)**2,0,b>.5?ivory:champagne,1+2.6*b);
    else star(0,0,.21+.32*b,.85);
    pop()
 }
 layer(0,0,sm(d/2)*(1-sm((d-6)/7)),.7+.34*out(d/5));
 disk(0,0,102,rad(0,0,102,'#483725f5','#211e1afa','#352a20f9'));arc(0,0,102,pale,4);
 arc(0,0,113,'#ffdfa0a9',1.6);
 shadow(16,'#ed9527');
 poly([[-54,-4],[-44,-13],[-12,9],[53,-43],[61,-35],[-13,45]],'#fff4be');shadow();
 star(63,-39,.83,1-sm((d-4)/6));pop();pop()
}
function confirmLine(q,t){
 let d=t-q.result;
 if(d<-1||d>32)return;
 let width=q.id===3?22:31;
 let op=sm((d+1)/4)*(1-sm((d-width+9)/9));
 let y=[1438,1390,1416,918][q.id],a=out((d+1)/7);
 layer(540,y+16*(1-a)-13*sm((d-17)/13),op,.94+.06*a);
 const bg=lin(-410,0,410,0,'#05070a00','#07090ec7','#0c0c10d5','#080a0fc7','#05070a00');
 box(-410,-51,820,102,bg);
 haze(0,0,337,96,'#150f0d',.4);
 for(let sy of [-1,1]){
    const xl=335*a;
    box(-xl,sy*51-1.2,xl*2,2.25,lin(-xl,0,xl,0,'#f4cc8100','#ecc278ad','#fff6df','#ecc278ad','#f4cc8100'));
 }
 const size=fit(q.confirm,54,serif,2.2,482);
 const offset=wordWidth(q.confirm,size,serif,2.2)*.5;
 shadow(11,'#0e0d10ee',2);type(q.confirm,48,0,size,serif,gradMetal(0,37),2.2,.5,700);shadow();
 layer(-offset-12,0,1,.91);
 gem(0,0,40,40,'#252321','#ffdba0',2.8);
 gem(0,0,32,32,null,'#e9c18481',1.35);
 poly([[-18,-2],[-14,-6],[-3,3],[17,-13],[20,-10],[-4,15]],ivory);
 pop();
 star(-208+410*out((d+1)/15),-51,.95,(1-sm((d-6)/11))*.91);
 pop()
}
function crown(y,t){
 layer(540,y);
 shadow(15,'#d9ab5680');
 const mesh=lin(-79,0,79,0,'#ffdd89','#fff7d3','#c7944c','#fff5db','#eac885','#f0c482');
 poly([[-76,-22],[-40,6],[-34,-19],[-17,3],[0,-43],[17,3],[34,-19],[40,6],[76,-22],[54,32],[32,9],[0,35],[-32,9],[-54,32]],mesh);
 poly([[-45,16],[0,40],[45,16],[0,54]],mesh);
 gem(0,-51,8,11,mesh);gem(0,-5,9,16,'#674320');gem(0,-5,4.5,9,ivory);
 for(let d of [-1,1]){
    gem(d*79,-27,4,5,pale);fineLines(d*114,12,181,d)
 }
 shadow();star(0,-54,1.2,.75+.25*Math.cos(t*.28));pop()
}
function ending(t){
 const d=t-EP.end;
 if(d<0)return;
 let enter=sm(d/8);
 layer(0,0,enter);
 box(0,0,W,H,lin(0,360,0,1920,'#07091700','#060c1520','#090b13ae','#06060dea','#040510bb'));
 haze(540,1314,564,188,'#c58239',.19);
 for(let i=0;i<52;i++){
    let a=rand(i+77), b=rand(i+414);
    const x=540+(a-.5)*(947+3*d),y=1620-b*394-(1+rand(i+525)*3.3)*d;
    layer(x,y,(.35+.5*rand(i))*(.65+.35*Math.cos(d*.29+a*6)));
    if(i%3===0)star(0,0,.21+rand(i+50)*.26,.93);else disk(0,0,1.5+1.6*rand(i+494),champagne);
    pop()
 }
 crown(1186+34*(1-out(d/11)),t);
 layer(C,1336+22*(1-out((d-3)/9)),sm((d-3)/7));
 shadow(11,'#000a',3);
 const endText="SHE’S SAFE";
 type(endText,0,0,fit(endText,94,serif,8,800),serif,lin(0,-45,0,48,'#fffdf0','#fff3d1','#f1c17f'),6+5*(1-out(d/19)),.65,700);
 shadow();
 layer(0,106,sm((d-5)/6));
 for(let dir of [-1,1])fineLines(dir*30,0,164,dir)
 star(0,0,1.2,.9);pop();
 pop();pop();
 box(0,0,W,H,rgb(1,3,7,sm((t-(EP.total-7))/6)));
}
function interactiveLayer(q,t,history,hit,gesture,automatic){
 const age=t-q.startUI,d=t-hit;
 if(age<0||d>24)return;
 const a=out((age+.3)/7),ttl=(q.timeout-age)/30,ratio=clamp(1-age/q.timeout);
 const rise=sm((age+1)/7),hide=sm(d/5);
 let done=history.filter(x=>x<=t).length;
 const last=done>0?history[done-1]:-10000;
 const since=done?t-last:-888;
 const sw=q.kind==='up'||q.kind==='down';
 const u=sw?(automatic?sm((since-1)/9):clamp(gesture)):0;
 let y=q.ystart+(q.yend-q.ystart)*u;
 if(d<10)shade(q,age,d,sm((.63-ratio)/.48));
 if(d<7){
    title(q,age,ttl,hide);
    let ph=sw?sm(since/3):sm((since+1)/3)*(1-sm((since-2)/4));if(automatic&&!sw&&q.kind==="tap")ph=sm((d+2)/3);
    runway(q,age,u,a*(1-hide));
    if(q.kind==='multi'){
       ph=since<0?0:(1-sm((since-.45)/3.45))*.93;
       speedPulse(q,history,t,hide)
    }
    dial(q,y,age,ratio,t,ph,hide,a);
    if(q.kind==='multi')meter(q,history,t,age,sm((d-1)/5));
    if(automatic){
       if(q.kind==='multi')tapMark(q,history,t,d);
       else if(sw&&since>=0){
          if(u>0) {
             const len=y-q.ystart;
             layer(C+88,q.ystart-30,.96*(1-hide));
             poly([[-4,0],[4,0],[31,len],[-31,len]],lin(0,0,0,len,'#fff2b500','#ffecb95e','#ffebb4ba'));
             pop()
          }
          finger(628,y-30,since,1-sm(d/4));
       }else{
          history.forEach(st=>finger(626,y-17,t-st+2.25,1-sm((d-1)/5)))
       }
    }
 }
 successBlast(q,d)
}

const mov=document.querySelector('#movie'),action=document.querySelector('#action'),poster=document.querySelector('#poster'),say=document.querySelector('#spoken');
function bytes(s){
 const raw=atob(s.trim()),u=new Uint8Array(raw.length);
 for(let i=0;i<u.length;i++)u[i]=raw.charCodeAt(i);return u
}
const rawAudio={tap:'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+P/w/+n/9P8OACIALQAwACMABgDi/8r/yv/i/wEAHgAxADMAJgAUAAEA6f/d/+D/7P/9/wwAGQAhABwAEgAKAAAA9v/4/wgAFgAXAA4A+v/o/+T/6//9/xcAJAAfABQADQAKAAkACQD///L/7P/t//D/7//4/xAAJgArABwADAADAPn/9P/8/wsAFgATAAYA9//o/+T/7f/+/xQAKwA1ACUABwDy/+n/6v/z////BwAHAAMA/v///wMADwAaABgACgD9//v/+v/7////AgAEAAEA+P/v/+7/9f8IABsAJwAoABoABgD4/+//7P/v//r/AAD9////BwAQABMADAANAA4ABgD7//D/7v/z//7/BgAFAAgAFwAhABgAAADr/+j/8f8DABIAGgAVAAIA8f/t/+7/9/8EAA4AFwAcABcABQDw/+b/6P/6/xQAJQAlABgACgD8/+v/4v/s/wAADQASABQAEwAMAAMA//8CAAEA/v/+/wQACgAOAA0AAgD0//D/9P/6/wEADQAbAB8AGgAOAAMA/v/4//X/9P/1//r/AQAPACIAJQAWAP3/6P/i/+z///8SAB0AIAAXAP//5//c/+P/8v8DABsALwAyAB0AAADv/+v/7P/0/wIADwAVABIACAD7//X//P8EAAgACwATABUACwD5/+v/5//s//P/+P///wcAFQAhACIAHwAbAAwA9P/i/+P/8P///woAEAAVABAA+f/n/+r///8UACMAKgAeAAUA8P/m/+n/8v/9/wwAGAAZABMADAAHAAIAAwAKAA4ADQAJAAEA+P/4/wQADQAGAPT/7P/0/wAADgAZABkAEwALAAYAAAD6//z/CQAWABMAAgD6//f/8//x//L/AAATACEAJQAbAA0AAADy/+7/9/8HABQAEwANAAYA///6//j/+/8DAA4AFQASAAgAAwD///z//v8FAA4ADwALAAwADgANAAwACgAIAAMA/P/5//n//v8HAA0ACQADAAQACgAMAAsADAAQAA4ABAD//wIABQAIAAcABQD9//T/+P8HABQAGwAUAAkA+//z//n/BQAKAAsACwANAAgAAAD4//X/+f8FABYAIQAfABIABQD5//L/8v/4//7//v8EABMAHwAgABUACwAEAP3/+f/4//r/AQAJAA4ADQAJAAUAAgD+//3/AQAIABIAGQAbABUABwD4/+7/7f/6/wkAFAAbABYADQACAPb/7//x//3/DQAVABYAEQAMAAsABwAAAP3/BAAMAA8ADAAHAAIAAgADAAcABQD+//z//v8CAAgADwAUABIACAABAP/////7//j/+/8GABMAGgASAP3/7v/t//X///8NAB4AJgAgAAsA9//u//D/9/8GABYAHwAYAAUA9f/u//H//v8LABQAGAAYABIABwD8//H/7P/t//X/AgAOABQAEgASABIADAADAAEAAQAEAAcABAAAAAAABgAMAA8ADgAFAPb/7//2/wUAEQAWABUADwAEAPb/6//r//X/BgAYACEAHgASAAYA/f/0//L/+f8JABcAGQAUAAgA/f/2//L/+P8HABUAFwAPAAgABgADAPn/9f/4//7/CAATABoAEwAFAP//BAANABMAFgARAAUA/v/9//z/+////wwAFgARAAkAAwACAAEAAgAMABIACwABAPr/+f/6//7/AwAIAA0AEAAQAA4ADQALAAoACAAHAAQA+v/w/+7/8//+/wYACQAPABYAHgAdABEAAAD1//n/AQABAAEABwAJAAMA/f/+/wQACAAIAAoACAADAAEABQAKAA0ADwAPAAkA/v/3//r//f8CAAwAFAAYABMACQD+//L/7f/1//7/BwAOABUAFQAQAAwABwACAP3//P8DAA0AEwARAAsAAwD//wMABwAEAP3//P8EAA8AEgAUABEACwABAPr/9//3//n/AAALABAAFAAQAAkA/v/7////AQACAAYAEAAVAA8ABAD/////BAAHAAsADQANAAYA+f/0//f//f///wQADQAVABQACwABAP3/AQAJABEAEwASAA4ACQD///L/7//2//7/BwALAAsACwAMABAAFAARAAcA+//5////CAAPABEADwAIAP///P8AAAEABAAKABMAFgAVABIABQD4//D/9P/8/wMADAARABEADgAGAPz/9v/2//r/BQARABwAHwAYAA4AAwD4//P/8//+/w0AGAAZABMACAD///b/9////wcAEAAUABMADwALAAUA/f/3//j///8IAAwADgARABMADwAFAPv/+P/6////CgAQABEAEQAQAAwAAwD6//b/9v/9/wgAEQAZABsAEAAEAPv/9//5//v/AgANABEADwAIAPz/8//z//r/BwASABsAHgAaAA8AAAD0/+//9P/+/woAEAAQAA4ACwAHAAIAAAADAAQAAgADAAgACgAIAAUABAAAAP7/AwAJAAsACwAMAA0ADgAMAAQA/f/8//7////+//7/BQANAA8ACwAIAAYABwAFAAIAAgADAAQABwAJAAcACAAKAAoABQACAAYACwAMAAkACAAHAAUAAAD+/wEAAAD///7/AAAGAAoADgAUABgAFQARAAwABwD///n/+f/6//7/AgAFAAcACAALAA0ADAAMAAwACgAJAAcABAAEAAAA/f/9/wIACgAOABEAEwAQAAwABwADAAIABQAHAAMAAAACAAIAAgACAAIABAAGAAwAEAANAAcAAwAAAP//AAAHAAsADgAPABAADAAGAAEA/v/9//3/AQAIAA0ADQAMAAgABQAEAAIAAAACAAUACQAMAAoAAwD9//r/+////wEABAAHAAoADAANAAoAAQD8//z//f///wYACwAPAA8ADQAJAAIA+v/2//j/AAAHAA4AEQAOAAkAAwD+//r/+f/+/wUACwANAA0ACwAIAAQAAgACAAIAAQAFAAsADwAQAAoAAwD9//v///8DAAQABAAHAA8AFQAQAAgAAgD+//r/+P/8/wUADQAQAAwABgABAPr/9f/1//z/BwAMAA8ADgAOAAwACQAFAAEABAADAP///f///wEAAgABAAIABQAHAAgADAARABMAEAALAAMA/P/8//7///8AAAMABgALAA0ADAALAAgABgAIAAoACwAKAAkACAAHAAcABwADAAMABgAJAAcABgAGAAMAAAACAAkADwAQAA4ADwAPAAkABAACAAIABAAGAAQAAwACAAUACgANAA8ADgAMAAkABAAEAAUAAwABAAEA//8CAAYACgAKAAkACgAGAAEA//8BAAYABwAEAAQACAAMAA0ADQAKAAQA/v/7//z/AQAIABAAEgAPAAoABgAAAPr/+v/6/wAACAANAA8ADwAKAAUAAQABAAYADwATABUAEwAJAP7/+v/7//3/AwAJAA8AEgASABIADAAHAAIAAQABAAIABQAKAAsADAANAAsACQAGAAMAAAD//wIABwALAAsABwACAP///f/7//7/AwAJAA8AEgARAAoAAgD+//3//v8CAAYACgALAAoACAAEAAEA/f/8////BQAGAAcABwAFAAMA/f/6//7/BAAIAA0ADwAPAA0ACgAFAP//AQAFAAgACgALAAoACAADAAAA//8AAAUABwALAA4AEAARAA4ACwAGAAEAAAD//wEABgANAA8ADwAMAAkABQAEAAMABAAHAAwAEAARAAwABQACAAEAAgADAAoAEAARAA8ADAAGAAEA///+/wAABgAMABAADQAJAAUAAwABAAIAAwACAAEAAwAFAAkADQAOAA0ACwAKAAUAAQAEAAcACQAMAA0ACgAHAAQAAwADAAgADAAOAA4ADQAMAAoABQABAP//AgAHAAwADgAQABAADAAIAAQAAwAFAAsADwAOAAwADAAJAAQAAgABAAAAAAABAAQACQAIAAgACQAKAAkABgAGAAYABwAIAAYABAAAAAAAAAD+//7/AgAEAAYABwAHAAsACwAKAAUAAAD9//3/AAAGAAsADgAQABEADAAEAAEA//8AAAQACAALAA0ACgAIAAcAAQD//wAABAAIAAoADAAOAA4ACgAHAAUABAADAAIAAwAFAAcACgALAAcABgACAP//AAAFAAkACgALAAwACgAIAAMA///9/wEABgAJAAkACwALAAsABwACAAEAAQADAAcACgANABAADgALAAUAAQAAAAEABAAHAAoACgANAA8ACQAFAAIAAQAFAAgACgALAAoABwAFAAYABgAFAAcACQAMAA0ADAAJAAYABAADAAQAAgAEAAcABwAGAAgACQAJAAYABAADAAUABQAHAAgACgAKAAgABgABAAAAAAACAAUABwALAA0ADgAMAAsACAADAAEABAAFAAgACQAIAAcABgAEAAMABQAGAAgACQAJAAsACQAIAAcAAwACAAUABwAJAAoACQAMAAsACQAFAAQAAwAEAAYABwAIAAoACQAHAAYACAAIAAcABwAKAAoACAAIAAcACAAIAAgACQAHAAcABwAGAAkACAAHAAcABgAFAAYACAAKAAwADgAMAAsACQAHAAgABwAGAAkACgAKAAgAAwACAAIABAAGAAcACgANAAsACgAGAAMAAgAAAAEABgAJAAsACwAJAAUABAAEAAUABwAJAAoACwAKAAcABwAGAAYABAAEAAQAAwADAAUACAAJAAgABwAIAAYABgAEAAMAAwAFAAcACAAIAAcABAAEAAUABwAIAAgACgAJAAkABwAEAAMAAgAEAAYABwAGAAYABwAIAAcABwAFAAMAAwAFAAUABQAGAAkACgALAAgABgAGAAQABQAGAAgACAAHAAYABgAFAAgABgAGAAYABwAGAAUABgADAAMAAgADAAUABgAIAAYABwAIAAgABgACAAIABAADAAQABgAIAAgABgAFAAQABAAGAAgABgAGAAgACAAHAAgAAwADAAYABwAKAAwACwAJAAcABgAGAAgACAAHAAkADAALAAkABgAFAAYACAAEAAQABAAIAAkACQANAAwABwAHAAYABwAHAAYABwAKAAoACgAIAAgACAAHAAgACAAIAAgACAAFAAMAAwAEAAQAAwAFAAcACAAIAAsACwAJAAgABgAEAAQABAAHAAkACwAJAAgACQAGAAQAAQADAAQABgAJAAgACQALAAcABgAHAAYACQAHAAgACgALAAoACAAGAAQAAwAHAAkACQAMAAwACwAKAAcABQAFAAMABgAJAAkACAAKAAkACAAGAAUAAwACAAQABgAGAAkACwAMAAoACAAGAAUABgAGAAUABgAFAAcABwAGAAQAAgABAAMABgAHAAgACAAGAAMAAwADAAMAAwAFAAYABQAGAAkACQAIAAUABAADAAQABAAGAAkACwAMAAsACgAGAAQABAAFAAcABgAIAAsACwAJAAgABQAFAAYACQAIAAkACAAJAAgABwAHAAgACAAIAAsACwAJAAgACgAHAAYABgAFAAYACQAIAAsACwAKAAkACAAHAAUABQAGAAQABgAJAAkACAAJAAcABAAEAAIABgAJAAkACwAIAAYABQAFAAQABgAGAAcACwAIAAgACAAJAAcABQAEAAQABAAHAAcABgAGAAUABwAFAAMAAwAEAAcACAAIAAsACQAGAAQABAAEAAUAAwAFAAYABgAIAAcACQAIAAcABAAEAAcABwAIAAkACQAJAAcABgAFAAUABwAIAAgACQAHAAYABgAGAAQAAgACAAUACAAKAAsABwAGAAcABwAIAAcACAAGAAkACAAFAAQABgAGAAUABgAFAAcACQALAAoACAAFAAUABgACAAUAAwAEAAgACAAKAAkACAAIAAQABAAEAAYABQAGAAUABAAGAAgACQAHAAcABgAHAAkACQAJAAkACAAJAAcABQACAAMABwAKAAsACgAJAAYABgAEAAQABAADAAUACAAIAAoADAALAAkABgAGAAgABwAHAAkACQAJAAkACQAHAAcABwAGAAcACQAJAAkACQAGAAUABgAGAAQAAwAHAAkACAAHAAoACQAHAAYABgAGAAUABgAHAAoACwALAAkACQAFAAQACAAGAAYACAAIAAkABwAIAAgABwAGAAcABgAJAAkACwALAAkACgALAAoACQAKAAsACgALAAcABQAGAAcACgAJAAgACQALAAoACwANAAoACgAJAAkACgAJAAkACAAJAAkABwAJAA0ACgAJAAcABgAHAAkACwAKAAwACgAIAAkACQAJAAoACgALAAoACQAKAAkACAAKAAkACQAJAAoADAAMAAsACgAJAAgACQAJAAgACgAMAAsACQAJAAoACgAMAAsACQALAAcACQAJAAgACQAHAAYACQAJAAkACgAJAAkACQAKAAsACgAKAAsACQAJAAkACQAIAAgACwAMAAcABwAIAAYABwAJAAsADAAKAAkACAAJAAYABwAGAAgACgALAAwACQAMAA0ADAAKAAkACAAIAAkACAAHAAgABwAGAAsACgAKAAsADAAKAAwACwAJAAoACQAHAAUABwAKAAoADAAMAAkABwAIAAgABwAGAAQACAAKAAsACQAKAAcABwAIAAUACAAKAAgACQAGAAgACgAJAAkACQAKAAgACAAJAAgABwAHAAgABgAHAAgABwAMAAsACwAJAAgABwAHAAcABwAIAAgACQAIAAkACAAKAAkABgAIAAgACAAKAAgABwAHAAcACAAHAAgACgAFAAcABwAJAAoABgAHAAcABgAHAAgACAAGAAkACgAIAAcACAAHAAYABwAEAAYABgAJAAoACQAHAAYABgAHAAgABgAIAAgABwAJAAkABgAGAAgABgAGAAcABgAJAAkACAAGAAcABwAEAAYABgAFAAYABwAJAAcABwAIAAYABQABAAMAAwAEAAkACQAHAAYABQAFAAcABgAHAAcACAAGAAgABwAFAAYACAAGAAcABAAEAAcABgAIAAUABAAGAAUACAAIAAkACAAIAAcABwAFAAQACAAFAAYACAAIAAoACAAGAAkABwAGAAcABwAIAAYABwAGAAcACgAJAAcABgAIAAgABgAIAAQABAAIAAcABwAIAAcABwAJAAcACAALAAkABwAHAAcABwAGAAcACAAJAAwACQAKAAgACAAHAAYABwAGAAUABQAIAAkACwAJAAcACgAIAAgABgAIAAgACQAKAAoABwAHAAgABQAGAAkABwAKAAoACAAKAAcABgAIAAoACgALAAgABwAIAAUABwAGAAgABQAGAAkACAAIAAgACAAIAAgACQAGAAYACgAIAAgACgAKAAwACQAKAAkACwAKAAsACgAHAAgACQAJAAgACAAKAAoADAAKAAsACgAKAAsACgAJAAkACQAIAAsACwAKAAsACwAKAAoABgAHAAkACwAKAAkACQAKAAwACgAHAAgABQAGAAkACQAHAAcACQAHAAcABwAHAAcACAAJAAoACwAJAAoACAAIAAgABwAIAAkACQAJAAsACgAKAAgABgAHAAgACQAKAAwACQAJAAoACAAHAAYACAAKAAkACQAKAAgACgAKAAgABQAGAAYACAALAAsACwAKAAkACQAJAAcACAAHAAgABwAJAAkACAAKAAgABQAHAAcACQAJAAgACgAKAAkACQAHAAgACgAKAAoACgAKAAkACwAKAAkACQAHAAkACQAJAAkACwALAAoACgAJAAoACAAKAAsADAALAAsACgAKAAoACQAJAAgACQAJAAkACAAIAAkACQAKAAgACAAKAAoACAAJAAkACgALAAgABwAHAAYABwAJAAoACQAJAAgABwAIAAYABgAGAAgACQAIAAoACQAJAAoACAAFAAgABgAHAAoACwAKAAkACAAIAAcABwAKAAgACQAKAAkACwAJAAgABgAHAAcABQAHAAoACwAKAAgABgAFAAUABwAJAAgACAAKAA0ACAAJAAcABwAIAAcACAAFAAYACgAHAAcABwAIAAgABgAGAAcACQAKAAgACAAHAAYABwAGAAcACAAHAAgACwALAAoABwAGAAcABgAHAAcABwAHAAgACAAJAAoACAAIAAgACAAHAAkACAAJAAcACQAKAAcABgAGAAgACQAKAAoACAAJAAkACAAGAAYABwAIAAkACQAIAAoACAAHAAQABgAIAAcACAAMAAwACQAKAAgACAAHAAUABQAIAAgACwAKAAoACAAHAAkABgAFAAcABgAIAAgABwAJAAgABwAIAAUACAAJAAgACgAJAAkACgAIAAYABwAHAAcACQAIAAkACQAIAAoABQAFAAYABwAGAAcACQAIAAsACQAIAAoABwAGAAUABQAGAAUACAALAAkACgAJAAcABwAJAAoABwALAAkACAAJAAkACQAIAAgACAAJAAoACwAJAAcACQAIAAkABwAIAAoACwALAAsACgAKAAkACAAHAAgACQAIAAgACAAJAAgACgAKAAkACgAGAAkACQAIAAkACAAFAAcACQAJAAoACgAJAAgACQALAAcABgAHAAcACAAHAAkACQAJAAsADgAJAAgACQAFAAcACQAJAAwACgAJAAkACQAHAAcABgAHAAoACgALAAcACwALAAgACQAJAAcACQAKAAkACgAJAAgABgAJAAcACAAHAAgACQALAAkACAAKAAgABgAGAAQACAAJAAoACwAJAAkABwAIAAcABgAFAAgACgALAAoACQAIAAcACAAHAAgACQAJAAoACQALAAsACgAJAAoACgAJAAkACwALAAsACQALAAgABgAIAAcACgAKAAwACwALAAsACgAJAAoACgAKAAkACAAKAAkACgAIAAgACQAIAAkACQAIAAgACAAJAAkABgAGAAgABAAHAAgACQAMAAcABwAIAAYABwAHAAcABQAHAAoACQAIAAoACgAJAAkABwAGAAYACAAIAAkACAAGAAYACAAJAAcABwAHAAgACwAKAAgACAAIAAcACAAIAAkACgAJAAoACAAKAAgABQAHAAgACAAIAAkACwAKAAoACwAJAAcABQAHAAYABwAKAAoACQAJAAkACAAIAAgACgAKAAoACAAJAAoACAAIAAkACQAKAAcACQALAAkACgAIAAYABgAHAAkACgALAAsACwAIAAgABwAFAAcABQAHAAkACgALAAkACAAJAAcABgAHAAcACAAIAAgACAAIAAoACgAIAAYACAAJAAcACgAHAAUACQAIAAgACQAIAAcACAAHAAcACAAIAAcACQAJAAgABQAGAAgACAANAAoACQAIAAgACQAGAAgACAAGAAYACAAJAAoACgAJAAsACAAIAAYACQAKAAoACgAJAAgACQAJAAUABQAIAAkACwAKAAkACwAJAAgACAAJAAgACgAJAAoACgAHAAkACAALAAgABwAKAAkACAAIAAkACAAJAAsACAAHAAsACgAKAAsACwAMAAkACQAKAAwACgALAAwACgAJAAwADAALAAsADAAKAAsACgALAAsACgALAAsACwAKAAoACQAJAAkACgAJAAkACgAMAAkACgAKAAsACgAJAAgACAAKAAkACAAJAAcACAAJAAgACQAJAAoACQAJAAoACAAIAAgABwAKAAwACgALAAkACQAIAAYACAAIAAcACAALAAoADAAJAAgACAAIAAcABwAKAAcACAAJAAoACwAJAAkACgAKAAgACQAIAAkACwAKAAcACQAIAAkACgALAAoACgAJAAgACgAKAAgABwAJAAcACAAJAAgACgAJAAYACAAIAAkACAAIAAkACQAJAAgABQAIAAkACAAIAAgACQAIAAoACQAJAAgABwAIAAcABgAGAAkACQAKAAkACAAJAAcABwAIAAkACQAIAAkACQAIAAgACAAFAAcACAAIAAgABwAIAAgACQAIAAcABwAJAAcACAAIAAoADQAKAAgACQAHAAYACAAIAAgACAAJAAoACwAKAAsACgAJAAkABwAIAAcACQAMAAsACAALAAgACAAIAAgACQAIAAgACwAKAAsADQAIAAoACQAJAAsACgALAAkACgAJAAYACAAKAAkACwAJAAoACQAIAAoACwAIAAgACQAMAAkACgAJAAoACgAKAAoABgAHAAgABwAIAAgACwAJAAcABwAGAAYACAAIAAgABgAGAAgABwAGAAgABwAHAAoACgAKAAYACAAIAAUABgAGAAcABgAGAAYABwAIAAgACQAHAAYABQAGAAcABgAGAAgADAAJAAcABwAJAAkABwAIAAcACAAHAAcACAAIAAgACAAIAAcABwAJAAoABwAFAAcACQAGAAYACQAJAAcACAAIAAgACAAGAAUACQAJAAoACQAKAAcABgALAAgACAAHAAgACQAIAAgACgALAAkACgAHAAkACAAIAAkACAAKAAwACgAIAAgACgAIAAkABwAFAAgACgALAAgACAAJAAkABgAIAAoABwAKAAoACgALAAoACQAHAAYABwAEAAUACwAJAAoACgAIAAgACAAJAAgACgAIAAgACgAKAAoACgAJAAkACQAJAAkACgAJAAwACgAKAAgABwAKAAsACgAKAAsACwALAAoABwAJAAoACQAKAAkACgAKAAwACwAKAA0ABgAJAAoACQAKAAkACAAJAAkACQAKAAgABwAJAAoACwAKAAoACwAKAAkACAAIAAgABwAJAAoABwAHAAkABgAHAAcABwAIAAcABgAHAAkABgAHAAYABwAIAAgACgAGAAkACQAJAAgABwAHAAYABwAHAAgABwAHAAYACgAIAAcACAAIAAYACQAHAAcACAAHAAcABQAGAAkABwAIAAgABgAFAAYACAAGAAUABgAIAAgACQAHAAgABgAGAAgABAAGAAkABwAIAAYACAAJAAkACAAIAAkABwAHAAgABwAHAAgACQAHAAgACAAGAAoACAAJAAgACAAIAAgACQAKAAoACQAJAAYABwAHAAkACAAGAAkABwAGAAkABwAHAAcABwAIAAYABwAKAAUABwAIAAgACgAHAAYACAAHAAgACAAHAAUABwAIAAgABwAIAAgACAAJAAYABgAHAAcABwAIAAYABgAGAAcACAAGAAcACAAIAAkACQAGAAcACAAHAAcACAAGAAkACAAHAAcACQAJAAgACQAIAAcACAAHAAkABwAIAAoACAAHAAUABwAGAAYACQAIAAcACAAIAAgACQAHAAcACAAIAAYABwAIAAYACQALAAkACQAHAAcACQAGAAgABwAGAAcACAAJAAgACAAIAAgABwAHAAcABwALAAcACAAKAAkACgAHAAcACQAHAAYABwAIAAkABwAIAAgACAAKAAoACAAHAAkACQAIAAoABgAGAAgABwAHAAkACAAHAAoACAAIAAoACQAIAAgACQAIAAcABwAIAAkADAAIAAgABwAIAAgABwAJAAgABwAHAAcACAAJAAgABwALAAkACQAHAAkACQAJAAoACQAIAAkACgAHAAcACgAIAAoACgAIAAoACQAIAAgACwALAAsACQAJAAkABwAJAAkADAAIAAgACwAIAAkACAAIAAgACQALAAgABwALAAkACQAKAAkACwAJAAgACQALAAoACgAKAAcACAAJAAoACQAJAAoACgAMAAkACgAKAAkACgAKAAgACAAIAAcACAAKAAoACwAJAAoADAAHAAgACQANAAsACAAIAAkADAAKAAcACQAIAAgACQAJAAcABwAIAAgACAAJAAkACQAJAAYACAAJAAgACAAHAAcACAAIAAcABwAIAAgACAAJAAkABgAGAAgACAAIAAgACgAHAAYABwAHAAcABgAIAAkACAAHAAgABQAHAAkACAAFAAcABwAIAAoACQAJAAcABwAIAAkACAAJAAYACAAGAAcABwAGAAgACAAFAAgACQAIAAgABgAIAAgACAAHAAYABwAIAAgACAAIAAcABgAJAAkACQAIAAYACgAHAAcABgAHAAgACAAIAAgACQAHAAkACAAKAAkACAAIAAkACQAJAAcABgAIAAgACQAHAAgACAAIAAkACAAGAAoACgAIAAcABwAJAAwACAAIAAkABwAGAAcACQAHAAYABwAIAAoACAAHAAkACAAIAAcACAAHAAgACQAIAAYACAAGAAcACAAHAAgACAAGAAgABwAHAAsACAAHAAkACAALAAgACQAGAAgABwAFAAgACQAJAAoACAAJAAcABQAJAAgACQAJAAkADAAHAAoABwAHAAkACQAIAAgACQAKAAcACQAIAAoABwAIAAkABwAJAAkACgAKAAgACAAIAAgABwAJAAkACAAKAAoACgAJAAcACAAKAAkABwAIAAgABgAHAAoACQAIAAkACAAJAAoACgAJAAgACgALAAgABwAIAAkACQAJAAoACgAIAAgABwAIAAoACwAIAAcACQAKAAoACgAHAAYABwAJAAcACAAIAAkACgAHAAgACwAKAAcACQAIAAYABwAKAAkACQAKAAkACQAJAAcACQAIAAYACQAIAAoACQAHAAkACQAHAAoACQAMAAkACQAKAAcACAAJAAoACgAIAAcACAAKAAkACwAKAAgACAAJAAoACQAJAAoACQAHAAsACQAKAAkACQAJAAkACQAGAAgACAAKAAkACQAIAAgACgAJAAoACAAJAAwACgAIAAkACAAHAAcABwAHAAkADAAKAAcACAAKAAgABwAKAAoACQAIAAgACQAJAAkACgAKAAgACQAJAAkACAAJAAoACQALAAsACQAJAAkACgALAAoACQAHAAgACQALAAsACQALAAoACAAIAAsACwAJAAoACwAIAAkACgAIAAgABwAIAAgACAAJAAgABwAIAAkABwAIAAsACQAIAAcACAAIAAgACQAIAAkACgAJAAkACQAKAAgACAAJAAgABgAHAAkACAAKAAgACQAJAAgABwAIAAoACQAJAAoACAAHAAcACAAKAAoABwAIAAkACAAKAAoACQAIAAcACQAHAAcACQAIAAgACgAHAAgACgAHAAkABwAIAAkABgAGAAkABwAKAAkACAAHAAYABgAIAAcABgAHAAkABwAIAAgABgAIAAkACgAIAAUABgAHAAgACAAIAAgACgAGAAcABwAGAAcABgAJAAgABgAIAAkACQAIAAYABQAGAAgABQAGAAgACAALAAcABQAHAAgACAAHAAgABwAKAAkACAALAAgABwAKAAkABwAJAAcABwAHAAgACAAGAAoACAAJAAoACAAJAAcACgAJAAkACAAGAAgACAAGAAoACgAIAAkACgAKAAoABwAJAAkACAAJAAcACAAGAAkACAAJAAkACAAIAAcACQAHAAoACwAIAAgACAAJAAgABwAKAAgABwAIAAcABwAIAAsABwAHAAkACAAJAAgACAAIAAYACAAJAAgABwAIAAgACQAJAAoACQAJAAcABwAHAAcABwAJAAkABQAIAAkACQAKAAgABwAGAAkABwAFAAgACQAJAAgACAAHAAUABAAJAAoACQAKAAgACAAGAAcACQAHAAUACQAJAAcACgAIAAcABwAGAAgABwAJAAYABwAJAAcACAAJAAcACAAIAAgACQAHAAkACQAJAAkACQAHAAoACAAJAAsACQAFAAYABwAHAAgABwAIAAcABwAKAAkACAAHAAYABwAKAAkACAAIAAgACAAHAAYACAAIAAgACAAGAAkACAAHAAYABwAKAAgABwAIAAgACAAJAAoABgAJAAoABgAGAAcABwAJAAkACAAJAAgABwAFAAgACQAHAAoACAAGAAgACAAJAAcABQAGAAgACQAIAAkACgAIAAkACgAIAAgABwAIAAkACQAJAAcABwAIAAkABwAJAAkACQAJAAgACQAJAAkACAAKAAoACAAHAAoACQAIAAsACAAIAAgACAAIAAgACQAIAAgACgAIAAgACgAKAAgACwAIAAcABwAHAAgACAALAAoACgAKAAkACAAKAAkABgAJAAoACAAJAAgACAAJAAkACwAJAAcACgAJAAgACQAHAAkACAAKAAgACAAKAAgACAAKAAkACQAFAAcACQALAAgACwALAAYABwAIAAkABgAJAAoACgAIAAcACgAIAAkABQAIAAgABwAHAAgACAAIAAkACAAJAAkACAAHAAYACAAIAAoACgAHAAgACAAJAAgACAAJAAcACQAKAAgACQAIAAgACAAHAAkACgAIAAcABwAIAAcACQAJAAgACAAJAAgABgAHAAYACgAGAAYABgAHAAgACQAKAAcACQAHAAkABQAHAAkACgAIAAkACAAKAAcACAAIAAkADAAJAAkACAAJAAgACAAJAAkABwAJAAgACAAHAAoACgAIAAgACgAIAAoACgAJAAgABwALAAoABwAFAAkACAAIAAcABwAJAAgACAAIAAkACAAJAAgABQAGAAcACQAIAAgABwAIAAcACAAKAAgABgAIAAcABwAIAAcACAAGAAgABwAEAAcABwAGAAgABwAGAAcABwAHAAYACAAIAAgACAAIAAgABwAHAAcABQAFAAcABwAHAAcABwAFAAcABwAFAAUABwAIAAYABAAGAAcABQAHAAYABgAGAAUABgAHAAYABAAFAAUABQAEAAQABAAEAAYABQAGAAQABAAEAAMABQAEAAQABAAEAAQABQAFAAUAAwADAAQAAwAEAAQABAAEAAMABQADAAIAAwADAAQABAAEAAQABAADAAMABAADAAMAAwADAAMAAwACAAMAAwACAAIAAgADAAMAAgACAAIAAgADAAMAAQADAAIAAQACAAIAAgACAAIAAgABAAIAAQABAAEAAgACAAEAAgABAAEAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAAABAAEAAQABAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',ok:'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AQAAANT/CwAjAOz/GwAsABgA9v8MAOb/zP8ZACUAxv8IADMA7v8FAA8ABADc/yMAMwD1/xwAHQDk/+T/AQD9/+z/IgA8AAoACAAHAOb/2//9//T/FgAyABgAJwATAPv/9v8NAOf/7f8iABgABAAIAPP/6v8VAAsADgAJABIABAAoACcABAD1/+n/9P/y/wYAFwAiABUAKgAIAPP/zf/p/yYA8f8EAEYAJgD4//P/BgARAOb/FAARAPD/AAAIANf/0f8iABQA+/8dADYA7f/9/x8A4f/v/xwA8f/P/w4AAADn/woAKQAPAAIABQAKAAIA+P8QABIAIAD1/9z/+P8UAAUAAAARAA0A7v8IAA8A3v8PACcACQDv/xEABwDq/xAADwDw/wgAEwD5/w0ACAD2/w0APgAeAPz/GgAFANX/6v8JAOf/AAAtACEABgAhACcA///z//T/5//x/zQALAAMABIAAgDn//f/9v/k/xUAMwAhABgAFgD2//r/GAAEAOj/CgARAPD/8f8CAAwAAwAZABsAAwAJABMAAgD4/wQAEwAQAPv/AAAHAAoA//8LABgAAwDs/wUADgDx/wkAIgAYAP//CgACAPn/DwAnAB0AAgAGAPf/6f/u//j/BAASAAwAIgAaAAcACgAJAAAA9f8NAPL/9f8TAAAA9P8RAAoA8/8GABgAAQDw/xIA/v/v/wwAEgD3/xcALgAGAPj/BQADAPv/BQD1/woAHAAdABIACwD7//H/AgDw/+7/+v8gACgAGwAWAPz/9P8AAAcA+f/8/xMAFwD8//z/+//9/wQADwABAPb/GwARAAQABQAKAPX///8HAN3/6f8aABIABwAnABMA7P/3/xkA/f8FACcAGAADAAAA9//z/wQAFAAKAPn/CgD8/wUABgD9/wcAGgAZAPf/BgAIAPb/8/8FAP3//P8ZACEADgAMABIA9v/2//3//f/8/w0AGQATABoAHwARAPz/AQDv//3/HAAUAP7/EgAQAPX/9P/n//T/DAAaACYAJAAOAAQABAD9//H/AgD7//n/GgANAPj/8v/8/+//AQAoABQABQAIAAwA//8MABYAAwAFAAcA7/8EABMAAAD7/wkAGQD8//z/EAALAAgAJwAbAPv/BQANAOX/4f8OAAkAFAAeABEA//8IAAYADwAkABUACwAcABEA3f/j//n/+v/8/xEAFwASACsAOwASAP//EwD4/+X/+/8CAPz/HwAZAPj/AAAQAPj//f8iABIACQAcABcA7v/3/wwA/v/7/xQAEQD//wsAEgAGAPf///8QABoABgAPABMAAgD8//n/8v/y/xkAHAAOAAkADwD4//n/EwAIAPT///8dAA4ABgACAP3//f8EAAMAAwAIABMAGgAWABAABwAGAOj/5P8OAB0ACQAYAB4AAQD7/wQAAAACAB8ACwDy//j/FAAAAPL/IQARAO3/BAAVAOL/8v8hABYACgAiABcA9v8KABkAAQDs/wQABwAFAAMABAASACwALAARAAUA7P/j//X/EQAOABIAJAAfAAYA/P/2/+n/CAAeABAADAAeABcACgALAAUA+v8CAAYA6v///xkAFwAUACQAGgANABAAAADt/+T/AgAUAAUA//8QAAwACwASAP//7v8FABkAGAATABkAGQAIAAIA9f/4/wUACwAEAP////8IAA0ABwAPACIAHgD4/+r/7//4//z/DQAaABMAHQAeABoA/P/o//f/+f/t//f/AAD+/xEAKAAWAAIABwD///D/9/8RAAwAGwAwAAgA4f/6/wAA8f8KABsADgASAD4AIQDq//n/AgDe/97/AwAQADEANwAjAA0A8f/k/wQACwDl/wEAEwAGAPf/CgAMAAUAEwAfABEA//8UAAoAAAD//wsA9/8AABEAAQD5/wYABwD2/xEADQD+/wcAGAAHAA4AGgAFAP7//f/j/+P/EgANAAQACAACAP3/GAAPAP//EQAdAA8A+//9//H//v8IAPv/+/8SABgAFwAHAAAA+v/z/wwADwD9////GQAbAAUA6P/3/wIA8f8EABsADAAIACMABQDn/wcAHgD+/wQAGADu/+n/DAAHAAQAHwAUAAYADAAOAPL/9P8dAB8ACgANAAYA5v/5/wkA7//c//b/BQAFABsAIwAQAAoAFADs/9//8P/x//H/HQAhAPn/DgAeAPz/9P8dABIA/v8UABMA7f/4/xkAAQD1/woACgD2/wEAEAD3//n/HQAUAP//CgASAAEABgAXAPX/5f8DAAoABQARABkAFQARAA4A8v/i//T/AQD///f/FAAtACwAGwAAAPH/5P/0/wEACAAOACMAHwAFAPj/7//x//b/CwAPABIAFAAYABEA+v/8/wgAAgACAAwA+f/v/wMAHQAFAP3/EQAGAAUAIAAdAPb//v8OAOz/4/8SAA4ABgAeABgA9v/z/wEABQANABUAIAAMAP3/8f/v//r/EQAXAAUA8P/m//H/AgAPAAcAFwAeAAsA/v8RAA0AAgAVAP3/4//w////9/8BABUAGwAiAC0AFQD7/wAA8v/o/wAACADw/wAAJQAZAPr/DQACAOz/BQAUAAkADAAnABQA8v/s/wIADgAYABkABQDv/+X/8f/6/w0AFAAlACoADQDt/+//8f/t/wQACgAXABgAHwATAAAA+f/r//P/CAAaABsAGAAQAAIA9f8DAPj/9v8TABkADAAQABcA9v/y/wIACAD9//z/BwARABAAFAAjAA8AAQAMAAUA5//1/w4AAQAGACgAEQD5/w8ADADy//H/CAD7//r/AAD//w0AHAAOAAEAAwD//wAA+v8BAAAAAQAUABkADAAVABsACQD5//r/+P/1/wkAEwAXAAwACgAPAAkA9//v/w0AEgD///z/EgAHAP//HQAnAAoAAgAMAOX/1v8CABYABAAdADEAEgD8/wQA9//r/wkADwANAAgA/P/x//n/9f/0/xIAGgALAAcAFwALAAUABwAAAPH/AAAbABIAFAASAAkAAwAKAAQA+f8AABUAFAAJAAsA+f/0/xMAEwD7/wcADgAAAPz/CQD9//3/HwAfAAgADQARAPv/+//2/+3/8v8EAAwAEwAZAA8ADAAPAAUA8v8CABYAEQAJAA8AAwDw//b/+P/1//7/FQAaAAwABgAKAAIAAAAEAA4ADAD9/wAA/v8AAAAACAAFAAcADAAHAAYABgAOAAoABgD7//T/AQALAAMAEwAdAAUA9v/9/wsADQAXACUAFwD5//T/6//p//f/BwASABoAGQAPAAcA5v/k/wMADgAIABsAHgAKAAwAEwD8/+j/BAAGAAIADwAKAAQADwAXAAoA+v8CAA0ACQAHAAIA+f/6/wsABgAFABUAJwAZAAAA/P/2//P/+f8GAAUAFQAcAA8A+f/u/+//8/8KABsAIQAbABAADwANAPL/7v8AAAwABAADAAoAAQATAB4ADQD2//z//P8AABYAFAAJAAsABAD0//v/+f/1/wgAGAAIAPv/BQAIAPz/BQAXABEAFAASAPb/+P8bABkABAD//w0ACQAHABAA///0/wcAEgD9/w4AFQD+/wIAFAAFAPb/BwAEAP7/BwAPAP3/BgAQAAsADQASAAEA+P8KAPP/8f8NAA4ABQAkACIAAwAJAAIA5v/z/xsACwAGAB4AIQAJAAUA/f/o//j/CAADABAALQAbAAsAEAAIAPX//P8BAPT/AQAKAAcACwAZAAsABAAYABkABAD9/w8AEQAKAAoADAD//wAABwAAAPX/BgAQAAQABAAJAAsABwAKABAAGgAPAPv/9//t/+f//P8DAPv/DAAjABsABQABAP3/AQAKAAUA/f8JABMADQANAAYA9v/z//7/AAAAAAMACgAWABQAAAD+/wIA9//8/wgABQD7/woACwDz//j/CgACAAgAGgABAPf/CwARAPz///8SAAMA+P8IAAcA9/8TACgAFQAEABcACwD2/wYABgD2//v/EQAIAAQABgAKAAsABwACAAMACAACAAkABwADAP7/CwALAAcADQAMAAUAAgAJAPv/9v8FABIADwAbABwA///y//z/9//1/w8AGAAIAP7/AgADAAcACQAFAP3//f/8//v/BQAPABcAGwAdAAsAAgACAPT/4//6/wwACgAhACYACgD6/wkA/f/5/wwAEQAKAA8ABwD4/wQACgAGAAUAFgAVAA4ADgADAO7/7/8AAP//DAAkACMACwALAAwA/v/4//r/8v/y/wkACQAAAAIAFAARAAAABgAIAAEACgAOAAIA+P///w8ABQD8/wIA+v/0/wYAEQAJAAMADgANAPf/BgAcAA0ABQASAP3/7v8AAAIA9v/+/xQAFAAKAAYADgAGAAYAFQAOAPv/BAANAP//BQAKAP7/+f8LAAsAAQANABIACQAIAAQA9f/3//7/AAADAB0AHgAFAP///P/8/wMADQAMABQAEgAEAAAACQABAP7/FAD+/+z/BAARAAcAEQAbAAsAAAD7//T/+f8EAAMAAQAAAAcABwAFAA0ACwACAAEABwD8//z/CwABAPn/EgAXAAUAAQAHAAAA7P/z/xIADQD6/wsAGgAPAAcAEAAFAPz/BAD9//L/9/8BAAcAFgAQAAoACQD6/+r/9P////X/+v8HABcAEgAPABEA/f/v//n/9f/w//z/BQANABIAEwALAAcA/v/4/wkADAD8/wgADAD+/wUABAD3/wMAFgABAPj/EQATAPz/DQAVAO7/5f8DAAUA8P8HAB0AFQAJAAoA/v/0//n/AQD7/+//AgALAAgA+f8EAAsA+f8FABAA//8EABgABgD5//7/BwD//wEABwD9//T///8QAAQAAwAaAB8ABwADAAkA/P/2/wEADAABAPj/CAAMAPv/BAAbAAkA9v8MAP7/4//5/xQACQAFAB4AFQD2//T/+f/0/wYACwAHAA4AEwAWAAcA+v/w//r/CwAFAAMAEgAPAAsADgD7/+r//v8SAAIADQATAAEAAQAPAPn/7f8WAB4ACgANABQA+v/1/wcA///5/wsAFAD6//D/AAACAP//DQANAAwAEQAVABcAAgDz/+///v8BAP3/DAAQAAQABwAGAPT/8//+/xAAEAAJAAcAEgAZABEACgAJAAUA9//7/wEA+v/3/xIAGAADAAoAEAD5/+v/9v/3//v/FwAnABQACwD///f/9v/y//P/9v/9/xIAGwAWABsAFQAKAAoABQDq//T/GQAPAPz/BgD9/+f/AgAeABgADgAfABcA+v/1//X/9f///xQAGAAPAA8AFAAFAPT/+/8OAA4AAwASAA0A9f///xEA7v/r/xgADgD0/w8AGgD9/w0AFwD0/+n////9/w0AHwAEAPT/CQAMAPf/+/8KAAgADAAfAAYA8P8EAA4A9v/w////BAAGAAMABgAIAAUADgAiABkAAgANABoAAQDu//n//f8DABQACgD//w4AGgASAAQABgANAA4ADwALAP3/+f8KAA4A/f/7/xIAFAAOABEADgD6//D/AwADAPH/CAAyAB8A/f8MAAsA6//x/w8A/f/0/xoAJwAFAP3/DAAEAPb/AwAPAP//AgAUAA4A+f/5/wIABwAPABIAEwAUABQACwABAPn/AQAMAAYABgAMAAQA/f8GAAkABgAEABAAEgAIABEAIwAVAP7////+//f/AwARAAAA/f8NAAgA8/8CAAgA/v8LABsADwADAAwABgD//wcAEQAAAPv/BwAHAAoAEgAPAAIABQALAAsACQAMAAwAEQAMAAEAAwABAP//DAAaAA0ACQANAAkA+f/5//j/8/8FABIADAAKABYAEwAFAP7/AAD8/wQABwD+/wQADAAHAAAABwAFAAMADgAQAAcABQANABAABAD+/wIAAgALAA8ABQACAA0ADQAIAAYABAAIABIAEAADAAAAAgD7//X/9v/8/w4AFgAOAAsAEAAEAPf//f8KABMAGAAcABAACQAAAPf/+v/9/wAABQAPABsAGAAOAA8ACQAEAPz/9//6//v/BQASABgAEwASABEABAD6//7/+v/9/w8ADAAEAAEACQAJAAoAFAATAP7/8P/1////DgAUABkAFQAOAAEA+P/7//3/AQAFAA0AFQAUAAkADAAKAAIABAALAAEA8/8HAA4ABwAOABMACQAIAAsA///1/wMAFAAWAAsAAAADAAQABwAIABUAFwAMAAEA///8//n/DQARAAAAAAAJAAEABQAGAAEADwAWAAsACQASAP7/8/8FAAcA+/8KAA4ADwAVAA4ABQD+//z/+/8EAA4ADQAMABAACgADAP//AAACAP7/DgAYAA0ABQAPAAwAAAACAAQA/P/2/wAACQAEAP3/CgASAAwACAAHAAAA/v8KABAABgD2//f/AgAEAAYAEgARABAAFQAOAAUA/v8AAAMACQAFAPn/AAAPAAkADQASAPz/9/8AAP//+P8FABAACQAWABgA/f/y/wYACgAIABQAEgD//wIADwAGAAYAEgAQAAUABgAFAAMACgAHAAcAEAAQAAcABgAIAAEABAAJAAQA//8EAA0AEQAUABIAEAAOAAkABAAFAAIAAgANAA8ACAAOABcADQAGAAsABgD5//z/DQAOABIAFgAMAAEA+v/7//v/AAADAAcADAAMAAQABAAHAAoAFgAWAAsABAAIAAQAAgAIAAYA+/8EAAUA+v8CAAwADgAKAAQA+P/8/wgACgANABUAEQALAAQA8P/s/wAAFQAUAA8ADQAGAP7/AQD9//L//f8MAAQAAgAOAA8AEwAVAAoA9v/y//r//P8HABcAFwATABIAAgD2//n/CAALAAkAEAALAAEAAAAAAPz/BgATAA8ACAANAAYA+////wgACgADAAYAFQASAP//BQAPAAIA9f8AAAQABQAWABMA/v/9/wYA+v/7/w8AFAAIAAEABwD//+7/9P8DAAkADwAIAAIABQAEAAAA//8AAAQACQAIAAUABAABAAUAEwAUAAoABgAFAAAA//8GAAcACQASABQABgD9/wAACAAEAAEAEAANAAMAAwAHAP3/+f8EAAsADwAQAAcA/v8EAAgA/P/u//n/BwAKAA4ACwAMABcAHAAJAPn/+P8CAA0AEgARABcAFgAFAAMA9f/e//P/HQAVAAEAFQAlABYADQAGAPn/9v8DAAMA9f8AABcAFwAJAAYAAQD9/wwAHgATAAcAEAAOAAIA+P/3//z/BAALAAkA/v8EAAsABAAAAAkADwAJAAsACgAGAAUACgAIAAAA9f/5/w4AEwAKABAAFgAHAAEABQAGAAUAFgAbAAMA8//5//////8HAA0ACQALABQACQD//wsADAD+//v//f/6/wIAEwAXAAUAAQALAAcABAAPABQADwAWABAA+P/w/wAADQALAAsADwAHAPz/CQARAAUABAANAAIA9f8LABcAFAAfAB0AAwD7/wQA+v/0/wMADwAMAAsABQD5/wIAFAARAAsACwACAPz/AQAFAAEACAARAA0ACAALAAkADQAXABEACgAIAAAA+v8EAAwADgARAAwAAwD//wMABgAAAP3////8/wQAFgAZAA8AEgAOAPv/8//2//L/+/8UABgADQAOAA0ABAAEAAoACgAFAAgACQAGAAgACQAIAAcACgAHAAAA+v/5//7/BgABAAEABQAAAAcAEgASAAcADQALAPf/+P8JAAgACAAPAAAA+P8DAAYA/f8HABUACwAJABgAEwAFAAgACQD8//7/AwD5/wMAEwATABEAGQANAP3//f8AAAIACQANAAYADAAQAAYA/P8AAP7//P8KABEACwAHAAwACAAKAA8ACAAIAA8ACAD9/wEA+v/1/wcAEQAJAA4AGgAQAAsAEwAGAPj//f8EAAYADQAPAAwAFgAVAAIA+v/+//r/AAAaACAAEgATABAA+f/8/wkAAAAJABkADAD4//3/BAAEABYAHQAKAAQACAD///v/BwAKAAEACAAQAAIA9/8JABMACwAFAAUAAwAHABAADQAPAAsAAgD9//r/+P8EABAABwALAA8ABwAEAAoA/f/4/wwADgAFAAMA///4/wkAGQAHAPv/CAABAPv/BwAMAAQAEAAYAAMAAQANAAkA//8FAP7/+v8JAA4ABAAPABoACwAGAAUA+P/0/wgADQAIAAwAEAAGAAQABgD8////CgAFAPX//v8MAAwACAAHAAMABQAJAAkACgAMAA4ACgAGAP3/+f///wMACAAMAAoABwAJAAoADAAQABQACwAAAAMABQAAAAMABgD/////DQAPAAUACQAPABAADgAGAPr//f8FAA8AEgAKAAIABQAKAAEA+/8CAA4ADAAOAA0ABAAEAAoACgD//wAABQAIAA8AEAACAAAAAgD9//z/AwAQABkAFwAOAAgAAgD7//r//v/9/wMADgATABEAEAAPAAwADQAGAPr/+v8GABEAEQAQABAACAAFAAQA/P/7/wwAFQAMAAQACgAJAAYAEAAQAAcAAwADAP//AQAGAAwAEQATABIADgAMAAoADAAEAAMABgAFAAAAAQAHAAkABQACAAMA/f8EABIAFwARABAACQABAAAAAwAAAAEACgAMAA8ADAAKAAoAEAATAAoA/v8BAAYABQAJABAADwAMAAsABAD8//j/AAAEAAYADAAVABEADwAQAAkAAwD+//3/AQAFAAUAEQAXAA0ACAAPAA8ABAAGAAkABgAEAAoAAwAAAAsAEgARAAsAAQD4/wAACAAGAAUACQAFAAcAEgAOAAMABQALAAIABwAOAAYACwAUAA4AAAD+//3//v8JAAsACQAQABMACQACAP3/+//4/wIAEQALAAAABAAMAAkACQAHAAQACAAOAAUAAAAJAAoACAALAAgACAALAAAA+f///wIA//8EAAsADAARABcAEwAHAAAA+v/0//r/BAAIABAAHwAdABAABQD8//n//v8FAAgAEAAVAA8ABwD///7/CwARAAgACwAOAAQA/v8CAAEA+/8JABcAEgAMABAACwAIAAUA/v/5//3/CQAIAAkAEQAQAAYAAgACAAEAAAAJABIAEQAPAAgAAgD+//3/AQAGAAwADQAFAAEABwANAAwABgAMABAACAABAP3//v8BAAcADwAOAA0ADwATABEACAD+//X/9v8CAAkABwARABcACwD5//X/+f/4/wAADgAVABUAEwAGAP////////z/+/8CAAIACAASABYAFQAUAAsABAD///v//P8IABMACwAHAAUA/v8AAAcACQAIAAgAAAD6//7/CQAMAA0AEwAPAAUA+//7//7/BAALABAADgALAAoACgANABIACwD8//7/AQAAAAIACAAJAAUAAgD9//j/AAAMAAwACwALAAYA/f/5/wEADAASABMADgADAPv//P8IAAsABwAMAAoAAAAAAAQA/v8CABMAEwADAAEABAD+/wAABAACAAQACAAHAAEACAAMAAkACQAEAP7//v8BAP//BwAPAA8ACwALAAYA//8LABoAFAAHAAUA///7/wEA///7/wQAEAAUABIADQAGAP////8FAAsACgAHAAkADAAQAA0ABAD4//j/AwAHAAMAAwAMAAwACAAQAA0A///+/wMAAQD7/wEABgAIABMAGQAQAAoACwADAP//AgAHAAgABQD/////AwAIAA8ADAAIAAsACwABAAIABAACAAcAEgAOAAEAAAAJAA8ADAADAAQACAAAAAMABgACAAgAEQAJAPv//P8CAAUADgAYABMADgAHAP////8AAAQACwARAA4ADAAKAAcAAQAAAAMABAAJAA0AEwASAA8ADwAMAP7/+v8BAAoADwAQABEADAAGAAQAAgD7////CgARABEAEAAOAAcABAAEAAIA+v/+/wsADAAHAAsADgAFAAIABgAGAAUADgAQAAMAAQAHAAQAAAAHAAwABwAIAAsABAABAAYACAAHAA4ADgAGAAgADQACAPT/9//5//j/BQAXABcAEwAPAAYA+f/5/wIAAgAFAA0AEwAJAAMAAwAGAAkAEAAUAAsAAwAFAAkABAAHAAkAAwD+/wMAAwD+/wkAEgAKAAQACgACAPj/BAASAAoABwAJAPz//v8NAAwABgAOABAAAwD8//7/AAADAA4AFgAPAAMAAAD/////AQACAAQACgANABAAEAALAAgABAAAAAAACAAMAAcAAQAAAP//AAAAAAMADgAXABUACwAAAPf/+f8BAAYABwAPABIADAAMAAcA/P/9/wMA///5//r/BAAQABUAEQAKAAcAAwD8//3/BAAEAAYACwAGAAEABgAKAAkADgANAAQA/v8CAP7///8MABEACwAKAAwACgAQABAACAACAAYABAAEAAwACQAHAAsACgABAPz/AQAMABIAEQALAAYABQACAAcADQALAAkADwALAAIAAwADAP//BwATABAACwAOAAoABAAGAAMA+v/6//7/AAAMABUADwALAAwAAgD7/wAAAgAFAA0AFAARAAoAAgD+/////P/7/wMADQATABUAEAAOAAgAAQAAAPz/9v/8/w0AEAASABEADQAJAAMAAQAHAAwACAAHAAUAAQAGABEACwD//wMABQD+/wAABwAMABAAEAAOAAYAAQACAAMABAADAAQABQAHAAoADwANAAsADgAGAPr/+v8AAAYACgAOAA0ACQALAAkA/f/9/woACwAFAAUAAwD9/wQAEgARAAoADAAOAAMA/P8AAAYADAATABAACAAGAAkABQACAAcABgAAAP7/BgALAA4AEwARAAUA+v/4//v//P8CAAoADgARABEACQAFAAcABwACAAYACwAIAAcADAANAAgABwAIAAUABQANAAkAAAAFAAkAAgD9/wcADgALAAoAEAAOAAYABgALAAoABQAFAAEA//8FAAkABwAKABEADQAEAAUACQAGAAcACgACAAAACAAHAAMACAAOAA4ADAAGAAYABwAKABAADgAKAAgABwAEAAYACgAOAAoABgAEAAUACAAKAA0ACwAFAAQACwAIAAUACwAKAAYACgAKAAMABwATABQADwAQAAwAAwAGAAgAAgACAAYABgAJAA4AEgAQAA8ADgAIAAQAAQAAAAYADwAMAAoABwAEAAYACgAKAAYABgAFAAcACQAJAAcADQASAAoABAADAAMAAgAHAAkACgAKAAwACgAFAAsADwAKAAQABgALAAsABwAJAAsACgAJAAQAAQADAAkADAALAAoACgAHAAkACwAGAAMABgAJAAYABQAIAAkACwAKAAQAAAAGAAwADgAPAA4ADgAKAAMA/P/6/wAABAAEAAUACQAMAA0ADAAPAA4ACAAEAP7/+//7/wIADQASAA4AEQAQAAYAAgAHAAgABwAMAAkABgAFAAoADgALAAYABAAGAAEAAQAGAAoACgALAAwACgAKAAkABQD//wIABgAGAAoADAAJAAwAEAAJAAMACAALAAgADAAOAAIA/P8BAP7/+P8EABEADwANABAACgABAAIAAgD+/wIACwANAAwACgAKAA0AEgAPAAYA//8BAAoADAAFAAEABgALAA0ADwANAAoADgAQAAIA+f8AAAUABQAJAA0ACwAMAA0ABAAAAAYACgAHAAkACgAIAAcABgAFAAEABgAOAA0ABQAIAAkABQABAP//AQADAA4AFwASAAgABgAGAAAA/f8DAAcACQASABEACgADAAEAAAABAAYABgADAAQADAAMAAwADgAJAAQAAwACAAUACwAJAAkADAALAAUAAQAFAAoADwASAA4ACwAKAAQA/f8BAAYABQAHAAgABgALAA0ABgAFAAwADAAHAAYABwABAP//AwAFAAUACQARABIADgAKAAIA/v8DAAkACwALAAoACgAHAAIACAARABYAFAAQAAwABAABAAQABwALAA4ADgAOAAYA/v/9/wQADQAMAAsADQAPAA8ADgAHAAEAAwAEAAEAAAAKABMAEAAJAAMAAAAAAAMADQATAA0ACwANAAkAAAACAAcABAAFAAYAAAAAAA0AEAALAAwACwABAP//BAAEAAgAFQAZAAwAAAACAAQABAAHAAgACAAJAAsACAAIAAsADAANAAkA///+/wYAAwACAAgACgAFAAYABwAEAAkADwALAAIAAgAFAAgACwANAAsADgALAAYACAAGAAYADwATAAsABQADAAEABAAHAAgACgANAAkABwAFAAQABwAHAAQABgAJAAYAAwADAAQAAgADAAgABgADAAoAEgAMAAYABgAIAAcABAAFAAYABgAJAAUA/P/9/wUAAwAGAA8AEQAJAAYAAwAAAAUADQAJAAEA//8BAAIAAAABAAYADQAQAAsAAgD8/wAAAwAHAAoADQANAAsADAAHAAEAAgAHAAYABAABAAAACQARAA4ACwAKAAYAAgAAAAIAAwAIAAgAAwAAAAEAAwAKABAACwAIAAkABgD//wAACgAKAAwAFAAPAAYADAAQAAcABAAIAAQABQARABEACgAKAAsAAgD8//7/AgAHAA4AFAAQAAkAAgABAAIAAwAHAA8ADwAKAAkABQAAAAcAEQAQAAsADgAPAAcAAgAFAAgACQAJAAYAAwABAP//BAAHAAcABwAMAA0ACAADAAIAAgACAAQABgAGAAMABwAMAAoACQAMAAcABwALAAYAAAADAAsACAADAAgADQAIAAoADwAJAAMACAAFAPv/AQALAAgACAAOAAoAAwAFAAQA/v8AAAkADQANAAoACAAJAAgABAD///3//P///wYADAAJAAoADAAIAAYABQABAAQACQAGAAEA/v///wMACwAMAP///P8FAAQAAgAHAAoACAAGAAQA///+/wgADwAPAAwABwAAAP7/BAAKAAsADQAQAAwABgAEAAMABAAJAAwADgAPAA8ADQADAP3/AgAGAAQABQAMAA4ADQAMAAYAAwAGAAwAEQAPAAgABwAKAAQAAgAKAA8ADwAUABIABwADAAoABwACAAsAEgAKAAQABwABAP//BQAJAAsADAAOAAoABQAEAAYAAwACAAUABgAGAAsADwALAAgACQAIAAoADQAJAAYABQAGAAcACgAKAAgACgAKAAUAAwALAA8AEgAPAAgABgAHAAYAAgACAAMABAAFAAMAAwAGAAkADgAOAAoACwAMAAMA//8BAAIABgANAA0ACQALAAwABQADAAcAAwABAAUACAAEAAMACgAKAAgADwAPAAYAAwACAP3//f8IAA4ADAANAA4ABQD9////AgABAAUADAAJAAYADAANAAcAAwAFAAYABgAIAAcABQAHAAsACAAHAAkACAADAP//AwAGAAcACgANAAoABwAEAAIAAAAAAAkAEAAMAAkACQAFAAIABgAKAAoADgARAAsABAAEAAQABgANAA8ACgAJAAoAAwAAAAYACwAKAAoADQAIAAMAAwAEAAIABAAFAAcADAAMAAYAAwAFAAYAAwAAAAMACAANAAwACgAMAA8ADQAIAAYABAD//wEABwAHAAkADAAIAAQAAgACAAQACgANAAkABgAGAAUAAQABAAYACwALAAcAAgACAAQACAAMAA0ADAAMAAwADQAJAAMABAAGAAgABwAFAAcABwAHAAUAAQABAAUACAAKAA0ACwAJAAMA/v8AAAgADwAQABAADAAEAAIAAwAAAAUAEAARAAgABgAJAAgACAALAAcAAQACAAUABAAEAAkACwAJAAkABAD+/wEACgAMAAkABwAFAAEA//8AAAMACAAOABEADwAHAAMABgAHAAUACAAKAAcABgAEAAIAAwAKAA0ADAALAAsACgAGAAUABAAHAAkACAAHAAUABQAJAAsABwAGAAcABgAHAAgABAACAAcACwAKAAoACQAGAAUABwAFAAQABwANAA8ACwAKAAoABwAJAAwACgAJAAgAAAD+/wQACAAJAAsACgAFAAcACgAHAAUACgANABEAEQALAAQABAAFAAUABwALAAwACwALAAoABQAEAAYABAAFAA4AEQAMAAwADAAHAAYACQAHAAYACwALAAcABgAHAAYACQAMAAsABwADAAQABQAGAAgADQARAA4ACQAIAAYABAAEAAEABAALAA0ACwAKAAcAAwAFAAsACgAIAAkACQAHAAcABAABAAYACgAIAAkACwAHAAEA/P/8/wIACgANAAsADAAMAAcAAAD8//z/AgAIAAsADAANAAwACQAJAAgABAAHAA0ACwAHAAcAAgD//wUABgADAAgADwAOAAoADAAJAAMAAgAEAAMABgAKAAsADQAQAA4ACQAGAAQAAgAHAA0ADAAMAA0ACgAGAAUABAAGAAoADQANAAsACAAEAAQABQAFAAgACwAJAAYAAQD+////BAAGAAcADAAPAAwACgAKAAYAAQAEAAkACgALAA0ADQAJAAQAAQADAAcACgANAA4ADAAJAAIA/P/9/wcADAAOAA0ABgABAAMABQADAAQACQAHAAQABgAHAAQACQAOAAsACAANAA4ACgAKAAsABwAEAAMAAAACAAgADgAPAAwACQAFAAQAAQAEAAsACgAHAAcABQABAAMACQAIAAIAAgAIAAgACgAMAAsADAAMAAcAAwAJAA0ADAAOAA4ACQAGAAYAAgD//wMABwAGAAYACQAOAA8ACwAGAAMAAgAGAAoABgAEAAkACwAFAAIAAgAFAAoADgAKAAYACAAJAAgACQAJAAUACAALAAMA//8DAAcABQAHAAoABwAJAA4ADQAFAP///v///wEABwALAAsADQALAAAA+P/8/wIABQAJAA0ADAAKAAsACQAEAAYADAAOAAsACgAKAAgABwAHAAIAAAAIAA4ADAANAAwABQACAAMAAgAFAAsADwAKAAIAAgAFAAQABQAJAAoABwAEAAYABQACAAIABwAKAAgACQAOAA8ADQALAAkABgADAAIABAAHAAwADgAMAAcAAwD/////AgAEAAQACQANAAoACAAIAAUAAwAEAAcABgAHAAkACQAKAAkACAAKAAsACgAMAAsABgAEAAUABAAEAAQABgAHAAcABgAFAAYACAAIAAYAAwAAAAAABQAHAAUABgAIAAMAAAAEAAcACAAMABAADgAMAAkAAgD//wIABwAKAAwADwAOAAkABgABAP3///8EAAoADwAOAAgAAgD+//7/AQAEAAgACwALAAUAAAABAAQACAANAA0ACgAHAAQAAwADAAQABwAJAA0AEAAMAAgABgAEAAIAAgAEAAYACgARABAACQAFAAAA/P/8/wMACgAMAAkACAAHAAMAAQADAAMABAAKAA0ACwAJAAoADAAKAAgABgADAAYACgAIAAQAAwADAAIABwALAAoADAAPAAwABQAAAAEABQAIAAoACAAGAAYABQACAAEAAgAHAAsADQANAAkABwAGAAYABQAEAAcACwALAAsADQAKAAcABgADAAAABAAJAAoADAARAA4ACAACAP7//v8BAAYACAAHAAYABgAFAAMABQAJAAwADgAKAAYACQAMAAsACwALAAgABAAFAAcABgAGAAsACwAJAAkABwAHAAoACwAIAAUABQACAAIABgAHAAcABwABAP3/AQAEAAYACQAIAAMABAAIAAgADAAQAA8ACwAFAAAA//8DAAoADAAKAAgABgAEAAMAAwAFAAcACAAGAAUABgAGAAUABQAFAAQAAgACAAUACAAGAAIAAQD/////BgANABIAEQANAAkABgADAAMAAwAEAAUABgADAAIACAAJAAcACAAIAAMAAgAGAAYABgAIAAgAAwABAAAA//8AAAUACAAFAAUACAALAAwACwALAAwACwAJAAoACwAJAAkACAAFAAYACQAKAAsADwANAAYABQADAAEABgAOAA8ACgAHAAIA/f/7////BwAOABMADwAIAAMAAgABAAMACAAOABAAEAAPAAsABAABAAQABQAFAAoADgAMAAoACAABAP7///8BAAUADAAOAAgABAACAAEAAgAFAAcABwAFAAQAAgACAAQABQAIAAoACQAIAAgACAAKAAwACgAGAAYABQACAAQACQAJAAYAAwD+////AwAGAAcACAAIAAUAAQABAAIAAwAFAAkACQAGAAcACgAGAAEA/v/7//7/BwAPABMAFQATAAsAAAD7//3/AgAIAA0AEAANAAcAAwACAAIAAwAIAAkAAwAAAAIAAgAEAAgACAAFAAcACQAJAAYABQAEAAEAAQADAAQABwAMAA8ADwAMAAgABwAHAAkACgAJAAkABgADAAMAAgADAAcABwAEAAgACgAIAAYACAAHAAUABgAGAAYACAALAAcAAgABAAMAAwAHAAwADQANAA8ADgAJAAkACAAFAAcACQAIAAkACwAGAAEAAwAHAAcACQAMAAoABgAHAAQA//8BAAgACwAMAAwACwAKAAkABgAFAAMAAQAGAA0ADgANAA8ADQAHAAQAAwAEAAwAEQAOAAwACwAHAAEA//8BAAQABwAGAAIAAwAGAAgACwALAAkACQAJAAcAAwACAAQABAAEAAYABgAKABEAEAAMAAoABgABAAQACAAKAA0ADgAKAAYABQAIAAoACQAHAAYABQABAAEABwAMAA0ACgAEAAAA//8BAAQACQANAAwACQAHAAYABAAHAAoACAAFAAUABwAKAA4ADQALAAkABQACAAMABQAFAAkACwAIAAUABQAFAAYACQAJAAcABgAGAAQAAwAFAAYABAAEAAYACQANAA0ACAAFAAgACAAIAAsADQAMAAwACQAGAAQABQAKAAwACAAFAAUABAAEAAYACAAJAAoADAAJAAYABgAEAAEAAgAGAAcABgAIAAoACgAMAAwACAAGAAgACAAIAAoACAAHAAkACgAJAAgABwAIAAgACgAMAAkABQAEAAEA//8BAAkADwAPAAwABAD9//v//f8BAAYACQANAAwACAAFAAYACAAKAA0ADAAJAAgABwAFAAYACQAHAAYABgAFAAUACQAMAAkABgAIAAgABQAGAAoACgAHAAQAAQABAAQABgAHAAkACgAJAAgACQAJAAsADAAOAA0ACgAKAAoABwAFAAUABAACAAQACwAOABAAEAAJAAIAAQAFAAgACgAMAAwABwADAAEAAAACAAgADgANAAkABgAHAAcACgAMAAsACQAKAAkABwAGAAcACAAKAAcABQAHAAoACwAKAAcAAgACAAUABAAHAAwADAAJAAYAAgD//wEABgAJAAkACwAJAAQABAAIAAsADAAOAA4ADAANAAwACQAIAAcABQACAAIABwANAA4ADQALAAYAAQABAAMABgALAA0ADQALAAkABwACAAEABQAHAAQABQAIAAkACAALAAwACQAIAAsADQANAA0ACgAGAAYABwAGAAcACQAKAAgABgAEAAUABwAJAAgACAAIAAIAAQADAAUABwAMAAwACAAHAAkACAAHAAkACAAIAAgACAAJAAgACAAMAA4ACAAFAAgACgALAA0ADQAIAAgACQAFAAEABAAIAAgACQAJAAUABQAIAAYAAgACAAUACQANAA0ACgAIAAcABAADAAYACQAMAA0ACgAHAAcACgAKAAkACwAMAAkABgAFAAUABgAHAAcABAACAAQACAAKAAgABwAHAAQAAQABAAUACQAKAAsACgAFAAQABwAKAAoADAANAAoACQAJAAYABQAKAA0ACwALAA0ACwAIAAYABAADAAMAAwAFAAoADQAMAAoABgACAAMABwAJAAkACwAJAAUAAwACAAUACgAQABAADgALAAcABQAGAAYABgAKAAsACgALAAsACgAHAAYABQADAAUABgAGAAYABwAEAAMABAAFAAgADgAOAAsACQAHAAIAAgAHAAkACQAMAA0ABwAFAAgACQAGAAcACgAKAAoADQAOAAoACgAIAAMAAAADAAYACAALAAoABAAAAAEABAAGAAkADQANAAoABwAFAAUABgAGAAUABwAKAA0ADgAOAA0ADAAIAAMAAAACAAkADQAOAA0ACwAHAAUABQADAAQACAALAAcABQAFAAcACQAJAAYABAAFAAYABwAJAAoADgAPAAoABQAHAAkABwAHAAgABwAHAAkACgALABAAEAALAAYAAwAAAAIABwAIAAcACAAHAAYABwAGAAQACAALAAcABQAGAAcACAAKAAgABgAIAAoABgAEAAkADAALAAoACAAGAAUABwAHAAYABwAJAAkACgAIAAQABAAGAAQAAgADAAcACQAHAAYABQAFAAYACQAHAAUABwAHAAQABgAKAA0ADgAOAAwABwAEAAMABAAGAAkACwALAAgABQAFAAYACQALAAgABAADAAMAAgAEAAcACgAJAAUAAwACAAIABAAHAAsACwAJAAkACgAIAAUABgAIAAoACQAIAAkACgAIAAgABgAFAAcACQAKAAoACgAIAAQAAgACAAUACQALAAwACgAIAAUABAAEAAYACgAMAAsACgAKAAkACAAJAAcABQAHAAoACQAIAAwADQAJAAcABgAGAAkADAAKAAYABQAEAAMAAgAEAAYACAAIAAcABgAFAAcACwANAAsACQAJAAcABQAFAAUABQAJAAsACQAJAAwACgAHAAYABgAFAAgADAAKAAsADQAIAAIAAgABAAEABgALAAsACwALAAoABgAEAAYACQAKAAkABwAGAAgACAAHAAkADAANAA0ADAAKAAoACQAGAAQABQAKAAwACgAHAAUABAAEAAUABQAHAAwADQAIAAUABQAFAAUABgAGAAcACgAMAAwACQAGAAQABQAFAAQABQAJAAsACwALAAkACAALAA0ACQAGAAgABgADAAQABQAEAAcACgAFAAMABgAIAAgACQAKAAsADAANAAsACAAIAAgABQACAAMABQAHAAwADgAMAAkACAAIAAYACAANAA4ADAAIAAUAAwACAAUABgAHAAcABwAHAAkACwAKAAgABgAEAAQABgAKAA4ADQAKAAgAAwABAAQACQALAAwACwAKAAkABgAGAAoACwAJAAcACAAHAAUAAgAFAAgACAAJAAoACAAHAAYAAwAAAAAABAAJAA4AEAAOAAoABgADAAEAAgAFAAcACgAMAAkABQAFAAgABwAHAAkABgAFAAcACQAHAAcACAAGAAIAAAAAAAIABAAGAAYABgAHAAkACAAKAAwACQADAAAAAQABAAIABwALAAkACQAHAAMAAQAFAAkACwALAAsACQAHAAcAAwABAAMABgAGAAQABAAGAAkACQAIAAcABgAHAAoACgAJAAcABgAFAAQABgAIAAwADQAJAAUABgAGAAYABwAKAAsADQAOAAwACQAGAAYABQADAAUACQALAAsACgAHAAMAAwAGAAgACgAOABAADAAHAAcABQABAAIABQAHAAkADAALAAkACgALAAsACgAKAAoACAAGAAQABAAHAAoADAAMAAkABwAFAAQABAAFAAcACAALAA0ACwAKAAkABQACAAEAAwAHAAoADQAOAAwACAAGAAQAAQACAAYACgALAAsACgAJAAcABgAEAAUABgAGAAYABgAHAAgACAAJAAoACQAGAAUAAwACAAUABQADAAIABAAFAAgACQAJAAYABQAEAAIAAQAGAAsADgANAAkABQACAAIAAgACAAUACAAHAAgACQAHAAQABgAIAAUAAwAHAAkACQAIAAYAAQABAAQABQAGAAkACgAJAAYABQAHAAcACAALAAsACAAHAAcABQAFAAkACgAJAAgABwAFAAMABAAFAAYACQAOAA0ACAAGAAYAAwABAAEAAQACAAcACgAJAAkACgAIAAYABwAIAAUABgAIAAUAAwAFAAgACwAMAAgAAwADAAQAAwADAAUABwAKAAsACQAJAAkACQAFAAIAAQABAAMACAAKAAkACgAMAAkABAADAAcACwANAAsACwAOAA4ACgAIAAcABwAHAAQAAgAEAAcACQANAA8ADAAKAAgABQABAAAAAwAIAAoACQAIAAcABgAFAAQABQAFAAcACwAMAAwACwALAAkABAABAAMABgAHAAoACwAIAAcABgAFAAQABgAJAAgABQAFAAQAAQADAAYABwAJAAwACwAGAAIAAQACAAQABgAJAAoADAALAAkABwAFAAQABQAFAAUACAAKAAkACAAGAAIAAgAFAAYABgAIAAkABwAFAAMAAwAEAAUABwAIAAcABgAGAAUABgAIAAgABwAHAAcABgAGAAcACAAIAAcACAAJAAkABwAEAAQABAADAAMABgAIAAkACgAJAAYABAAFAAUABQAHAAgABwAHAAcABgAGAAcABgADAAMABQAHAAgACgALAAsACQAHAAYABwAIAAoADAAKAAYABAADAAIABQAKAAwADAANAAoABwAGAAQAAwAFAAgACgAKAAkACAAGAAMAAwAFAAYACgAMAAsACAAHAAgACAAIAAkACgAJAAYABAAEAAQABwAKAAoACAAIAAgABwAFAAQABQAHAAgABwAHAAcABwAIAAkACAAGAAgACQAJAAgABwAFAAUABgAHAAgACwAMAAgABQAEAAYACAAJAAgACQAKAAkABwAGAAYACAAKAAcABQAEAAUABwAKAAkABwAHAAcABQAFAAcACQAKAAsACQAGAAcACQAHAAgACgAJAAcABwAHAAgACAAIAAYABgAIAAkACgAKAAkABwAFAAYABgAIAAkACQAHAAQAAgACAAYACwANAA4ACwAGAAMAAQD//wQACwAOAA4ADgAJAAUABQAEAAIAAwAGAAgACQAKAAoACgAKAAkABgAEAAQABwAIAAYABwAIAAcACQAKAAoACQAKAAcAAwADAAcACgANAA4ACwAIAAYABQAEAAYACgAMAAsADAALAAkACgALAAcABQAGAAUABAAGAAkACgAKAAsACQAGAAYACQAHAAUABQAFAAYABwAIAAsADAALAAkABgADAAUACgALAAgABwAIAAUABQAGAAgACgANAAwACAAHAAcABgAFAAYABgAHAAkACgAHAAYABgAEAAMABAAIAAoADAANAAsACQAGAAYABgAHAAkACwAKAAcABAAEAAcACAAJAAsADAAIAAUABAAEAAQABwAJAAgABwAIAAcABAADAAQABAAFAAkACwAKAAsACwAIAAUABAADAAQABwAKAAoACQAJAAkABgAEAAUABwAHAAgACgAJAAgABgAEAAMAAwADAAUABwAIAAgACgALAAkABgAGAAYABgAHAAkACQAIAAgACAAGAAYACQAJAAcABwAHAAYABwAKAAwADAALAAgABAACAAQABAAEAAcACQAKAAsACwAJAAcABAADAAMABQAIAAwADwAOAAsACQAGAAMAAwAGAAcACAAJAAoACAAIAAoACQAIAAgACAAIAAcABwAHAAcABwAHAAgABwAHAAgACQAHAAQAAwAGAAkADAAPAA8ADQAKAAYAAgABAAQACQAMAAwACwAJAAcABgAGAAcACAAKAAsACwALAAkABgACAAIABAAGAAgADAAOAAwACAADAAEAAgAGAAoADgAOAA0ACQAFAAMAAwAFAAUACAAKAAkACQAJAAsACwAMAAsABwAFAAYABQAFAAcABgAFAAkADAAJAAcABgAGAAUABQAFAAgACwANAAwACQAHAAYABQAEAAYACQAJAAgABwAIAAgACAAJAAgABwAHAAgACAAJAAoACwAKAAYABAADAAQACAAKAAsACQAIAAgABwAHAAgACQALAAwACgAIAAYABwAJAAcABgAHAAgACgALAAkABwAHAAcACAAKAAwADQANAAsABgACAAMABQAHAAsADQALAAkABwAFAAMABgAJAAoACwANAAwACgAHAAYABQAFAAYABAAEAAYACQALAAsACgAIAAcABgAFAAUABwAKAAoACgAIAAYABgAIAAgABgAGAAcACAAKAAsACQAHAAkACQAGAAcACQAHAAcABwAGAAYACQALAAoACgAJAAcABQAFAAYACAAMAAwACQAIAAUABAAFAAUABgAJAAsACQAJAAkABgAFAAcABwAGAAgACQAKAAkACAAFAAQABAAFAAcACQAKAAkACAAGAAYABgAIAAkACQAJAAcABAADAAQABAAFAAgACAAHAAcABwAGAAYACQAKAAcABgAHAAYABgAIAAkACAAIAAkABwAGAAgACQAKAAoACAAGAAYABgAHAAcACAAJAAsACwAJAAUABAADAAIAAwAGAAkADQANAAsACQAHAAYABAADAAUACAAJAAkACgAJAAcABwAHAAUABgAKAAwACgAKAAoACQAIAAcABgAFAAUABwAGAAUABgAJAAoACgALAAsACgAIAAYABgAGAAcABgAFAAcACgAKAAkACAAHAAUABgAGAAYABgAGAAgACAAHAAYABwAKAAsACQAHAAYABgAGAAcABwAHAAcACAAGAAQABwAKAAkABwAHAAYABQAGAAgACQAKAAsACwAJAAYABAAFAAcABwAIAAoADAALAAgABwAGAAcACAAHAAcABwAIAAgACAAIAAkACgAJAAoACgAIAAYABQAFAAUABgAJAAsACgAIAAcABgAFAAUABwAIAAkACgAJAAYABQAFAAYABQAGAAYABQAFAAcABwAGAAYACAAJAAgACAAIAAcABwAGAAQABAAFAAYABwAGAAgACQAKAAoACQAIAAYABQAGAAYACAAMAAwACgAIAAUABAAEAAUABwAKAAwADAAKAAkACAAHAAcACAAIAAgACQAJAAYABwAJAAoACgAMAAsACgAIAAcABQAFAAcACQALAAsACgAIAAcABQAFAAYABwAJAAwACwAJAAkACAAFAAUABQAFAAYACQAJAAkACQAIAAUABAAFAAYACQAMAA0ADAAKAAYAAwADAAUABgAIAAkACgAKAAkACAAHAAUABQAGAAgACAAIAAkACQAHAAYABwAHAAgACQAJAAgABgAGAAUABAAHAAoACwAKAAcABQADAAQABwAJAAoADAAMAAkABgAFAAUABAAFAAcABwAJAAsADAAKAAcABQAEAAQABAAHAAoACgAIAAYABQADAAUABwAIAAkACwAJAAYABgAHAAYABwAHAAcABgAIAAkABwAGAAcABwAHAAgABwAHAAkACQAGAAQABAADAAUABwAIAAkACQAJAAgABgAGAAgACgAKAAgABgAEAAMABQAGAAgACwANAAsACQAJAAgABQADAAQABQAHAAsADAAMAAsACAAFAAQABAAGAAoADAAMAAsACAAGAAYABwAIAAkACgAJAAgABgAEAAYACwAMAAsACgAJAAYABQAEAAMABAAGAAoACwALAAoACQAIAAYABQAFAAcACAAKAAoACQAIAAcABQAEAAUABwAKAAsACgALAAoABwAHAAgABwAGAAcABwAHAAkACQAIAAgABwAHAAcACQAJAAoACwAKAAgABwAGAAYABgAHAAgACQAIAAgACAAHAAgACgAJAAkACgAKAAgABgAGAAYABwAJAAsACgAJAAkABwAFAAUABwAJAAsADAAKAAcABQAEAAQABgAHAAgACgALAAoACAAIAAgACAAHAAYABwAIAAcABgAGAAcACAAIAAkACwALAAoACQAIAAYABgAHAAYABwAIAAkACQAIAAgACAAIAAcABwAHAAcACAAJAAkACQAJAAcABgAFAAUABQAGAAkACgALAAoACQAHAAYABQAEAAQABgAIAAgACAAHAAcABgAHAAgACAAIAAkACAAGAAUABQAFAAYACQAKAAkABwAHAAYABQAGAAkACwALAAsACgAHAAQABAAEAAYACAAKAAkACAAIAAcABgAFAAYABwAIAAoACwAJAAcABwAHAAYABgAHAAkACQAIAAgABwAHAAoACwAJAAcACAAHAAQABQAHAAgACQAMAA0ACgAIAAcABwAGAAcABgAHAAkACAAIAAgACQAIAAcABQAFAAUABwAKAAwADAANAAsACAAFAAQABQAGAAgACgAKAAoACgAJAAgABwAIAAcABQAGAAgACQAJAAgACAAHAAcACQAKAAsACgAJAAYABQAGAAYACAAKAAoACAAFAAQABAAFAAgADAAOAA0ADAAJAAcABgAFAAUABQAGAAcACQAJAAgACAAIAAcABgAGAAcACQALAAsACQAGAAQAAwADAAQABwAKAAoACAAHAAcABgAHAAgACAAHAAUABQAFAAYABwAHAAcABgAGAAcACAAJAAcABgAGAAUABwAIAAcACAAJAAYAAwACAAUABwAGAAcACAAIAAgABwAHAAcABwAHAAcABwAGAAcACAAIAAcABQAFAAcACAAJAAkACQAIAAYABQAFAAYABwAIAAgABwAHAAcABwAHAAYACAAIAAYABQAFAAcABwAHAAkACQAHAAgACAAHAAcACAAIAAYABAAFAAgACQAJAAgABgAFAAYABQAGAAcACQALAAoACAAIAAkABwAFAAUABQAFAAcACAAIAAgACAAHAAcABgAHAAoACgAKAAgABgAEAAUABwAHAAgACwAKAAcABgAGAAUABgAJAAkACQAJAAgABQAFAAcACAAIAAoACQAIAAkACAAHAAcABwAHAAcACAAJAAkACQAJAAcABAAFAAcACAAJAAkACgAJAAgABwAGAAUABgAHAAcACAAJAAkACAAHAAcABwAGAAYABwAHAAcACAAIAAYABQAGAAgACAAJAAkACAAHAAcABgAFAAYABwAHAAYABgAFAAUABgAIAAoACgAKAAkABwAHAAYABgAIAAgACAAIAAgACAAIAAcABgAGAAYABgAHAAoACwALAAoABwAFAAQABQAGAAcACQAJAAkACAAIAAcACAAJAAgABwAHAAcABgAGAAcABwAJAAoACQAHAAgACAAHAAYABgAHAAgACgAKAAkACAAHAAUABAAFAAgACgAKAAoACAAGAAUABwAJAAkACwALAAgABgAEAAQABQAIAAkACQAIAAkACgAIAAgACQAJAAcABQAFAAUABwAJAAkACAAHAAcACAAIAAgABwAGAAYABAADAAUABgAJAAkACQAHAAcABgAFAAYABgAEAAQABQAGAAcACAAIAAYABQAFAAQABQAHAAkACQAHAAQAAwACAAQABwAIAAkACAAGAAMAAgADAAUABwAJAAoACQAGAAUABQAEAAQABQAFAAYABgAIAAgABwAIAAgABgAEAAUABgAGAAYABgAFAAUABgAHAAcACQAIAAYABQAFAAYABwAKAAkACQAIAAYABAADAAQABgAHAAcACAAIAAgABwAIAAcABgAGAAYABgAHAAgACAAIAAgABgAEAAQABgAHAAgACgAJAAcABQAFAAUABgAIAAgACAAHAAYABQAFAAUABQAGAAYABQAGAAYABgAHAAgABwAGAAUABAAFAAUABgAGAAYABwAHAAcACAAIAAcABgAEAAMAAwAEAAYABwAIAAgACAAHAAUABAAEAAUABQAGAAcABwAHAAcABgAEAAQABQAFAAYACAAJAAgABgAFAAQABAAFAAcACAAIAAcABgAFAAUABgAHAAgABwAGAAUABQAFAAUABwAHAAcABwAGAAUABAAEAAMAAwAFAAcACAAIAAkACgAGAAMAAgADAAUACAALAAsACgAHAAUAAwACAAQABwAJAAkACQAIAAcABgAGAAYABQAFAAUABQAGAAcACAAHAAgABwAFAAUABgAGAAcABwAIAAgACAAJAAgABwAGAAUABQAFAAUABwAIAAoACgAJAAgABgAFAAUABgAHAAcABwAHAAYABQAFAAYABgAFAAYABgAHAAgACQAJAAkACAAGAAUABQAFAAYABgAFAAYACAAIAAgACAAHAAUABgAHAAUABQAHAAgABwAGAAUABAAFAAYABgAFAAYABwAHAAcACAAJAAcABQAEAAQABAAFAAcACQAKAAkACQAIAAcABQAFAAYABQAGAAgACgAJAAkABwAFAAQABAAGAAcACAAJAAgABgAGAAQAAwAGAAcABwAGAAYABwAHAAcACAAHAAYABwAGAAYABwAIAAcABwAGAAYABgAGAAcABwAHAAYABgAGAAYABwAHAAgACAAGAAUABgAFAAUABgAHAAgACAAGAAYABgAGAAcACAAHAAgACAAIAAgABwAIAAkACAAHAAcABwAIAAkACAAGAAYABwAIAAkACgAKAAcABgAFAAQABAAGAAgACAAIAAgACAAHAAcABwAHAAYABgAHAAcABwAIAAgABwAGAAcABwAIAAgACQAIAAcABgAFAAUABwAIAAkACgAJAAcABAAFAAUABgAHAAgABwAGAAYABgAGAAYABgAGAAYABwAIAAgABwAHAAYABQAEAAQABgAHAAgACAAHAAYABQAGAAUABQAGAAYABQADAAQABQAGAAcABwAHAAYABgAFAAUABgAGAAcABwAGAAUABQAGAAQAAwAEAAUABwAJAAoACgAJAAgABgAEAAMABAAFAAcABwAIAAgABwAHAAUABQAFAAUABQAGAAcABgAHAAYABgAFAAYABgAGAAcABwAHAAYABgAGAAcABwAIAAgABwAFAAUABQAFAAYACAAJAAgABwAGAAUABAAEAAQABQAHAAgACAAHAAcABgAFAAQABQAFAAYACAAJAAoACAAHAAcABgAFAAYABwAIAAkACQAJAAkACAAHAAcABQAFAAYABgAHAAcACAAHAAgACAAHAAUABQAFAAUABwAIAAkACQAJAAcABgAGAAUABAAFAAYACAAIAAkACAAHAAcABwAFAAYABwAIAAcACAAIAAYABAAEAAMAAwAFAAcACAAHAAcABgAFAAQABAAFAAYABwAHAAYABQAFAAUABgAGAAYABgAFAAYABwAIAAgACAAJAAgABgAFAAUABQAFAAUABQAFAAYABwAIAAgACAAHAAYABQAFAAUABQAFAAYABwAHAAcABwAGAAUABgAGAAYABwAJAAkACAAHAAYABQAGAAYABwAHAAYABQAFAAQABAAHAAgACAAHAAYABQAEAAUABgAGAAYABwAHAAUABQAFAAUABQAGAAgACQAKAAsACgAIAAYABQAFAAUABwAJAAoACgAJAAYABQAFAAYABwAIAAkACQAIAAcABgAGAAYABgAFAAUABQAGAAcABgAGAAYABwAIAAkACQAJAAkABwAGAAQABAAFAAcACAAJAAkABwAFAAUABQAFAAcACQAHAAYABgAFAAQABAAEAAYABgAHAAcABwAHAAcABQAFAAYABgAGAAgACAAHAAYABgAHAAcABwAIAAgABgAFAAQABQAGAAcACQAJAAcABgAFAAQAAwAFAAUABgAHAAYABQAFAAUABQAFAAUABQAFAAYABgAHAAcABwAGAAUABgAGAAYABwAHAAcABgAGAAYABgAGAAYABgAFAAYABQAFAAYABgAGAAUABgAHAAcACAAHAAYABAACAAIABAAGAAcACQAJAAcABQAFAAQABQAHAAgACAAIAAcABQAFAAYABwAGAAUABAAEAAQABgAHAAcABwAGAAUABAAFAAYABQAGAAYABQAFAAYABgAGAAcABwAHAAYABgAHAAcABgAHAAcABgAGAAcABwAHAAcABwAHAAcABwAIAAgABgAEAAQABAAFAAcACAAJAAcABgAEAAIAAwAFAAUABwAIAAgACAAHAAcACAAHAAcABgAFAAQABAAEAAUABgAGAAYABgAGAAYACAAHAAUABAAEAAMABAAHAAgABwAHAAYABAACAAIABAAGAAgACAAIAAcABgAGAAUABQAGAAYABwAHAAcABwAHAAYABgAFAAYACAAIAAcABgAGAAUABQAFAAYABgAGAAUABQAEAAQABgAIAAkACAAHAAYABQAFAAYABwAHAAcABwAIAAcABwAHAAYABQAGAAYABwAJAAkACgAJAAcABAAEAAMABAAGAAgACQAIAAcABgAFAAUABQAGAAYABwAHAAcABwAGAAYABgAGAAcACAAIAAgACAAGAAUABgAHAAcACAAIAAgABgAEAAQABgAHAAgACQAIAAcABQAEAAUABQAHAAgACAAHAAYABwAHAAYABgAHAAYABgAGAAUABgAHAAcABwAHAAYABgAHAAcABwAHAAcABgAGAAUABgAGAAYABgAGAAYABgAGAAcABwAGAAYABgAHAAgACAAHAAYABQAEAAQABAAGAAgABwAHAAYABQAGAAUABgAHAAgABwAFAAUABAAFAAYABgAGAAYABgAGAAYABgAGAAUABQAFAAUABgAHAAgABwAHAAUABAAEAAUABQAGAAcABwAHAAcABwAGAAcABwAGAAUABgAGAAYABgAHAAgABwAHAAYABgAGAAYABQAEAAQABQAHAAkACQAJAAgABQADAAMAAwAFAAgACQAJAAcABQAEAAMABAAGAAgACQAJAAgABwAGAAQABQAFAAYABgAGAAYABgAGAAUABQAFAAYABwAHAAYABgAFAAQABAAFAAcABwAHAAYABQADAAQABQAFAAYACAAIAAgABwAGAAYABgAGAAYABgAGAAcABwAHAAYABQADAAMABAAFAAYACAAHAAcABgAEAAQABAAGAAcABwAHAAcABgAFAAUABQAGAAYABwAGAAYABgAFAAUABgAHAAcABwAGAAQAAwADAAUABQAGAAYABgAGAAUABQAFAAUABgAHAAcABgAHAAcABgAGAAYABQAFAAUABQAFAAcABwAHAAgABwAHAAcABgAGAAYABgAGAAYABQAFAAUABgAGAAYABgAHAAcABgAFAAYABgAGAAcABwAGAAYABgAEAAQABQAGAAgACAAIAAgABwAGAAUABQAFAAcACAAHAAYABQAFAAQABQAFAAUABwAHAAcABwAIAAgABwAGAAQAAwAEAAYABgAHAAcABwAHAAYABwAHAAcABgAGAAYABQAGAAcABwAHAAcABgAFAAUABQAFAAYABgAGAAYABwAHAAgABwAGAAUABQAEAAUABwAIAAgACAAHAAYABAAEAAUABgAHAAkACQAHAAYABQAEAAQABAAFAAcABwAIAAgABwAGAAQAAwAEAAUABQAHAAgACAAHAAYABAAFAAYABgAHAAcABgAFAAYABgAHAAcACAAIAAUABQAFAAUABgAGAAcABwAGAAYABgAGAAYABQAEAAQABQAGAAYABwAGAAUABAADAAQABQAHAAgACAAGAAUAAwADAAQABgAGAAYABgAGAAUABQAGAAcABwAFAAUABQAFAAYABgAGAAUABQAGAAYABgAGAAYABgAEAAQABQAFAAcACAAJAAcABwAGAAUABAAFAAYABgAGAAYABwAHAAcABgAGAAUABQAFAAYACAAIAAgABwAFAAQABAAFAAUABgAHAAYABQAEAAQABQAGAAcABwAGAAQABAAEAAQABQAFAAYABgAGAAUABQAFAAYABwAGAAUABgAGAAYABgAGAAUABQAEAAQABgAGAAcABwAGAAUABQAFAAYABwAHAAcABwAGAAUABAAFAAQABAAGAAcACAAJAAkABwAGAAUABAAFAAUABwAHAAYABgAFAAQABAAGAAYABwAHAAYABQADAAMABAAFAAcABwAHAAYABAADAAMABAAFAAcABwAHAAYABQAEAAUABQAGAAYABgAGAAUABQAFAAUABQAGAAYABgAGAAYABQAEAAQAAwAEAAUABgAGAAcABgAGAAUABQAEAAQABQAGAAYABgAGAAYABgAFAAQABQAGAAYABwAHAAYABQAFAAUABAAFAAYABgAGAAYABQAEAAQABAAFAAYABwAHAAcABQAFAAQAAwAEAAUABgAHAAYABQAFAAUABQAGAAcABwAHAAUABQAEAAQABQAGAAcABwAHAAcABQAFAAUABQAEAAQABgAHAAcABwAGAAQABAAEAAUABwAHAAcABwAGAAYABgAGAAcABwAHAAYABQAFAAUABQAGAAYABwAHAAcABgAGAAUABQAFAAQABQAGAAYABQAGAAYABgAFAAUABgAGAAYABgAGAAUABAAEAAUABgAGAAcABwAGAAUABAAFAAUABQAGAAYABgAHAAYABgAEAAMABAAEAAUABgAHAAYABgAGAAUABAADAAQABgAHAAcABgAFAAUABQAFAAUABgAIAAcABgAGAAUABQAEAAUABQAGAAYABgAFAAQABAAEAAQABAAFAAYABwAHAAcABgAEAAQABAAEAAUABQAFAAYABQAFAAUABQAGAAYABgAGAAYABgAEAAQABAAFAAYABgAGAAUABAAEAAQABAAFAAYABgAGAAYABgAFAAQABAADAAQABQAGAAcABwAGAAUABAAEAAQABQAGAAcABwAGAAYABQAEAAQABAAEAAQABgAHAAcABgAFAAQAAwADAAQABgAHAAcABgAEAAQAAwADAAQABQAGAAYABgAGAAUABQAFAAUABQAFAAUABgAFAAUABgAGAAYABgAFAAUABgAGAAUABAAEAAQABgAHAAcACAAHAAYABAADAAIABAAGAAYABwAHAAYABAAEAAQABAAFAAUABgAGAAcABwAGAAUABQAEAAQABAAFAAcABwAGAAYABQAEAAQABQAGAAcABgAGAAQAAwADAAQABAAFAAYABQAFAAUABQAEAAUABQAFAAUABgAGAAUABQAFAAQAAwAEAAUABgAHAAcABgAEAAMAAwAEAAUABgAGAAcABQADAAMAAwAEAAQABQAGAAcABgAGAAYABAAEAAQAAwAEAAUABwAHAAYABgAEAAQAAwAEAAUABgAGAAYABQAFAAQABQAFAAUABgAGAAUABQAFAAQABAAEAAUABgAGAAYABgAGAAUAAwADAAQABQAGAAgACAAGAAUAAwADAAMABAAGAAYABgAFAAQAAwADAAQABQAHAAcABgAFAAQAAwADAAMABAAFAAYABgAGAAUABQAEAAQABQAEAAQABQAGAAUABQAGAAYABgAFAAUABQAFAAUABQAFAAYABgAFAAUABgAFAAUABQAFAAQABAAEAAQABAAFAAYABgAGAAUABAAEAAQABAAEAAUABgAGAAYABQAEAAMAAwAEAAUABQAGAAcABQAEAAQAAwAFAAYABwAHAAYAAwACAAIAAgAEAAUABgAGAAYABQAFAAUABQAFAAUABAAFAAUABQAGAAYABQAFAAUABQAFAAUABQAFAAUABQAGAAYABwAHAAYABgAEAAMAAwAEAAUABgAHAAYABgAFAAUABQAFAAYABgAGAAUABQAGAAYABgAHAAYABQAFAAUABQAGAAcABgAGAAUABQAFAAYABgAGAAUABAAEAAQABAAGAAYABQAFAAUABAAFAAUABgAGAAYABQAFAAQABAAEAAUABAAEAAQABQAGAAUABgAEAAQABAAEAAQABQAGAAYABQAEAAMAAgADAAQABQAFAAYABQAEAAUABAAFAAUABQAFAAUABQAFAAUABQAFAAQABAAEAAUABgAGAAUABAADAAQABQAFAAYABwAHAAUABAADAAMAAwAFAAYABgAHAAYABQAEAAQABQAFAAQABAAFAAUABgAGAAUABQAEAAQABAAEAAUABQAFAAQAAwADAAUABQAGAAYABgAGAAUABAAEAAUABQAFAAYABQAFAAUABAAEAAQABAAEAAUABgAGAAYABQAFAAQABAAEAAUABgAHAAcABgAFAAQABAAEAAUABwAHAAcABgAFAAMAAwADAAUABgAHAAcABwAGAAQAAwADAAQABQAGAAcABwAGAAQABAADAAQABgAGAAcABgAFAAUABAAEAAUABgAGAAYABgAGAAUABQAFAAQABAAEAAUABQAGAAYABgAFAAQAAwADAAQABAAFAAYABgAGAAUABAAEAAQABQAFAAYABQAFAAUABAAEAAUABgAIAAgABwAFAAQAAwADAAMABQAGAAcACAAHAAUABAADAAMABAAFAAYABwAHAAUABAADAAMAAwAEAAUABgAHAAYABgAFAAUABQAFAAUABQAGAAYABgAFAAUABQAFAAUABgAGAAYABgAFAAUABQAFAAYABgAGAAUABQAFAAQABAAEAAQABQAGAAcABgAFAAUABQAEAAUABQAGAAYABwAGAAUABQAFAAQABAAFAAYABgAGAAYABgAFAAQABAAEAAQABQAFAAYABQAFAAQABQAFAAUABQAFAAYABQAFAAQABAAEAAUABQAFAAUABgAFAAUABAAEAAQABQAFAAUABQAFAAUABAAEAAMAAwAEAAUABgAGAAYABQAEAAQAAwAFAAUABgAGAAUABQAEAAQABAAEAAUABQAGAAUABQAFAAUABAAEAAQABAAFAAUABAAEAAMABAAEAAUABgAFAAUABQAEAAQAAwADAAQABQAEAAUABQAFAAUABQAEAAQABQAFAAYABgAGAAYABQAEAAQAAwAEAAUABQAFAAUABQAEAAQABAAFAAYABgAGAAYABAAEAAMAAwAEAAQABQAGAAYABQAFAAUABQAFAAUABgAGAAYABgAGAAUABAAEAAQABAAGAAYABgAFAAQABAAEAAUABgAHAAYABQAEAAMAAwADAAQABQAGAAYABgAGAAUABAAEAAMABAAEAAUABQAGAAYABQAFAAQAAwAEAAQABAAFAAUABQAEAAQABAAFAAUABQAEAAQABAAEAAMABQAFAAUABQAFAAUABQAEAAQABAADAAMABAAFAAUABgAGAAQAAwADAAMABAAFAAYABgAFAAQAAwADAAQABAAFAAUABQAFAAQABAADAAMABAAEAAQABAAFAAUABQAFAAQABAAEAAQAAwAEAAQABAAEAAQABAAFAAUABQAFAAUABAAEAAMABAAFAAUABgAGAAUABAAEAAMAAwADAAQABAAFAAUABQAFAAUABAADAAMAAwAEAAUABgAGAAUABAAEAAQABAAFAAYABQAEAAMAAwAEAAUABQAFAAUABQAEAAQABAAEAAQABAAFAAUABQAFAAQABAADAAMAAwAEAAQABQAHAAYABgAFAAQABAAEAAQABAAFAAUABQAFAAQABAAEAAQABAAFAAUABgAGAAUABQAEAAMAAwADAAQABQAFAAUABAAEAAQABAAFAAUABQAGAAUABAAEAAQABAAEAAQABQAFAAQABAAEAAMABAAEAAQABQAGAAYABQAEAAMAAgACAAMAAwAEAAYABgAFAAQAAwAEAAQABAAFAAUABQAFAAUABAADAAMAAwAEAAQABQAFAAUABQAFAAQABAAEAAQABQAFAAUABQADAAMAAwAEAAQABQAFAAUABQAEAAQABAAFAAUABQAGAAUABQAEAAQABAAEAAQABQAFAAUABQAGAAYABgAFAAQABQAFAAYABgAFAAQAAwADAAMABAAFAAYABgAGAAUABAADAAMABAAFAAUABgAGAAUABAAEAAQAAwADAAQABQAFAAYABgAFAAUABAAEAAUABQAFAAYABQAEAAMAAwADAAQABQAFAAYABQAEAAQAAwAEAAMABAAFAAUABQAFAAUABQAEAAQABAAEAAUABgAFAAUABQADAAMAAwAEAAYABgAFAAQAAwADAAIAAwAEAAUABgAGAAQABAADAAMABAAEAAUABQAGAAYABQAEAAMAAwADAAQABQAFAAUABgAFAAQAAwADAAMABAAEAAUABQAEAAMAAwACAAMABAAEAAUABQAFAAQAAwADAAMABAAEAAUABQAFAAUABAADAAMAAwAEAAUABQAFAAUABAAEAAMABAAEAAUABQAFAAUABAAEAAMAAwADAAQABAAFAAUABQAFAAQABAAEAAQABQAGAAYABgAFAAQABAADAAQABAAEAAUABQAFAAUABQAFAAQABAAFAAUABQAFAAUAAwADAAMAAwAEAAUABgAFAAUABQAEAAQABAAFAAYABwAGAAUABQADAAMAAwADAAQABQAFAAUABQAFAAUABQAEAAQABQAFAAQABQAEAAQAAwADAAMABAAFAAUABgAFAAUABAADAAQABQAFAAYABgAEAAQAAwADAAMABAAFAAUABQAFAAYABQAFAAQABAAEAAQABQAFAAUABAAEAAMAAwAEAAQABgAGAAUABQAEAAQABAAEAAQABQAFAAQABAAEAAMAAwAEAAUABQAGAAUABQAFAAQABAAEAAQABAAFAAUABQAFAAQAAwADAAMABQAFAAYABgAGAAUABAAEAAMAAwAEAAUABQAFAAUABQAEAAQABAAEAAQABAAFAAUABQAEAAQABAAEAAUABQAFAAUABQAEAAMABAAFAAUABgAGAAUABAAEAAMAAwAEAAUABgAGAAYABQAEAAQAAwADAAQABAAFAAUABgAFAAUABQADAAMABAAFAAUABQAFAAUABAAEAAQABAAFAAUABQAFAAUABQAEAAUABQAFAAYABgAGAAQABAAEAAQABAAFAAUABQAFAAUABQAEAAQABAAEAAQABQAFAAYABQAFAAQAAwADAAQABQAFAAUABQAEAAQAAwADAAMAAwAEAAUABQAFAAQABAAEAAMABAAEAAUABQAFAAQABAAEAAQAAwAEAAQABQAFAAQABAAEAAMAAwAEAAUABQAFAAQABAAEAAIAAwADAAQABAAEAAQABAAEAAQABAADAAMABAAFAAUABQAFAAQABAADAAMABAAEAAUABQAFAAQABAADAAMAAwAEAAQABQAFAAQABAAEAAQABAAFAAUABAAEAAMAAwADAAMABAAEAAQABQAFAAQABAAEAAMAAwADAAQABQAFAAYABQAEAAMAAgADAAMABQAGAAUABQAEAAMAAwADAAQABAAFAAQABAAEAAMABAAEAAQABAAFAAQABAAEAAQABAADAAMABAAEAAUABQAEAAQAAwADAAMABAAFAAQABAAEAAQAAwADAAMAAwAEAAQABAAFAAQABAAEAAQABAADAAQABQAFAAUABAAEAAQAAwADAAQABAAFAAUABQAFAAUABAADAAQABAAEAAUABAAEAAQAAwAEAAQABAAEAAQABAAFAAQABAAEAAQABAAEAAQABAAFAAQABAAEAAMAAwADAAQABQAFAAUABAAEAAMAAwADAAQABAAEAAQABQAEAAQABAAEAAQABAAEAAQABAADAAMAAwAEAAQABAAEAAUABQAEAAQAAwAEAAQABAAEAAQABAAFAAMAAwAEAAQABAAFAAQABAAEAAQAAwADAAQABQAEAAQABAAEAAQAAwAEAAQABAAEAAQABQAFAAQABAADAAMAAwADAAQABAAFAAUABAAEAAMAAwADAAQABAAEAAQAAwAEAAQAAwADAAQAAwAEAAQABAAEAAQABQAFAAQABAAEAAQABAAEAAMAAwAEAAMABAAEAAQABQAFAAQABAAEAAQABAAEAAQABAAEAAQAAwAEAAQABAAEAAQABAAEAAUABAAEAAQABAADAAMAAwAEAAUABAAEAAQAAwADAAQABAAEAAUABQAEAAUABAAEAAQABAADAAMAAwADAAQABQAFAAUABAAEAAQAAwADAAQABAAEAAQABAAEAAQABAAEAAMAAwADAAMAAwAEAAQABAAFAAQABAADAAMABAADAAMAAwAEAAMABAAEAAQABAAEAAMAAwADAAMABAAEAAUABAAEAAMAAwADAAMAAwADAAMABAAFAAUABQAEAAMAAwACAAMABAAEAAQABAADAAMAAgADAAMABAAEAAQABAAEAAMAAwAEAAQABAADAAMAAwADAAMAAwAEAAQAAwAEAAQAAwAEAAQABAADAAMAAwAEAAQABAAEAAQAAwADAAIAAwADAAQABAAEAAQAAwADAAIAAgADAAMAAwAEAAQABAAEAAQAAwADAAMAAwAEAAQABAADAAMAAwADAAMAAwAEAAQABAAEAAMABAADAAQABAAEAAQABAAEAAMAAwADAAMABAAEAAQABAAEAAQAAwADAAMABAADAAQABQAFAAQABAADAAIAAgADAAMABAAEAAQABQAEAAQAAwADAAMAAwAEAAQABAADAAMAAwACAAIABAAEAAQABAAEAAQAAwADAAMAAwAEAAUABAAEAAQAAwADAAIAAgADAAMABAAEAAQABAAEAAMAAgADAAMAAwAEAAQABAADAAMAAwADAAQAAwAEAAQABAAEAAMAAgADAAMAAwADAAQABAAEAAMAAwADAAMAAwAEAAQABAAEAAMAAwADAAIAAwADAAQABAAEAAMAAwADAAMAAwAEAAQABAAEAAMAAwADAAMAAwAEAAQABAAEAAQABAADAAMAAwADAAMABAAEAAQABAAEAAMAAwADAAQABAAEAAQABAADAAMAAwADAAMABAAEAAQAAwADAAMAAwADAAMAAwADAAQABAAEAAQAAwADAAMAAwADAAMABAAEAAQAAwADAAIAAwADAAMAAwAEAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMABAAEAAQABAAEAAMAAwADAAMAAwAEAAQABAADAAMAAgADAAMAAwAEAAQABAADAAMAAwADAAQABAADAAMAAwADAAMAAwADAAMAAwADAAQABAAEAAMAAwADAAIAAgADAAQAAwAEAAQAAwADAAMAAwADAAMABAAEAAMAAwADAAMAAgADAAMAAwADAAMAAwACAAMAAwACAAMAAwAEAAQABAAEAAMAAwACAAIAAwADAAMAAwADAAIAAwADAAMAAwAEAAQAAwADAAMAAgACAAIAAwADAAMAAwADAAMAAwACAAIAAgADAAMAAwAEAAQAAwADAAMAAgACAAMAAwADAAMABAADAAMAAgADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwACAAIAAgACAAIAAwADAAMAAwADAAMAAgACAAIAAgADAAQABAAEAAIAAwACAAIAAgADAAQAAwADAAMAAwADAAMAAgADAAMAAwADAAMAAwADAAIAAgADAAMAAwADAAMAAwADAAIAAgACAAIAAwADAAMAAwACAAMAAgACAAIAAwADAAMAAwADAAMAAgACAAIAAwADAAMAAwADAAMAAwACAAIAAwADAAMABAADAAMAAwADAAIAAwADAAMAAwADAAQAAwADAAMAAwACAAIAAgADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAIAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAgACAAIAAgADAAMAAwADAAMAAwACAAIAAgADAAMAAwADAAMAAwACAAIAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwACAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAgACAAIAAwADAAMAAwADAAMAAwADAAMAAgACAAMAAwADAAMAAwADAAMAAgACAAIAAgACAAIAAgACAAIAAwACAAIAAwACAAIAAgADAAMAAwACAAMAAgACAAIAAwADAAMAAgACAAIAAgACAAMAAwADAAMAAwACAAMAAgADAAIAAwADAAMAAwADAAIAAgACAAIAAgADAAMAAwADAAIAAgACAAMAAgACAAMAAwADAAMAAwADAAIAAgACAAMAAwADAAMAAwACAAIAAgACAAIAAwACAAMAAwADAAMAAgADAAMAAgADAAIAAgACAAIAAgACAAIAAgADAAMAAwACAAIAAgACAAIAAgACAAIAAwACAAIAAgACAAIAAgACAAIAAgACAAIAAgABAAEAAQACAAIAAgACAAIAAQABAAIAAgACAAIAAgACAAIAAQABAAEAAgACAAEAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgABAAEAAQACAAIAAgABAAIAAgABAAEAAQABAAEAAQABAAIAAgACAAEAAQABAAEAAQABAAIAAgACAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=='}, buffers={};
let ac=null;
function unlock(){
 try{
   if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();
     for(let key in rawAudio) ac.decodeAudioData(bytes(rawAudio[key]).buffer).then(b=>buffers[key]=b).catch(()=>{});
   }if(ac.state==='suspended')ac.resume().catch(()=>{});
 }catch(e){}
}
function cue(key,speed=1){
 if(!ac||!buffers[key])return;
 const src=ac.createBufferSource();src.buffer=buffers[key];src.playbackRate.value=speed;
 src.connect(ac.destination);src.start();
}
let phase='intro',next=0,mark=0,historyQ=[],fingerId=null,sy=0,sx=0,slide=0,pausedFrame=0;
let age=0,wasLive=false,posterDone=false,feedback=null;
function now(){return performance.now()}
function frame(){return mov.currentTime*30}
function clearFilm(){
 c.setTransform(cvs.width/W,0,0,cvs.height/H,0,0);
 c.clearRect(0,0,W,H)
}
function card(title,sub,button,isCover=false){
 clearFilm();
 box(0,0,W,H,lin(0,0,0,H,'#0c0f1994','#05050c00','#050a128c','#060913ef','#030610f7'));
 if(!isCover)box(0,0,W,H,'#03060ca8');
 crown(1004,0);
 shadow(15,'#01030fba',5);
 const size=fit(title,isCover?88:85,serif,3,930);
 type(title,540,1160,size,serif,gradMetal(1160,59),3,.65,700);
 shadow();type(sub,540,1320,fit(sub,45,sans,.25,900,500),sans,'#ffeccd',.25,.25,500);
 action.textContent=button;action.hidden=false;
 say.textContent=title+'. '+sub;
}
function waitForAction(){
 const q=EP.qtes[next];
 phase='qte';mark=now();age=0;historyQ=[];fingerId=null;slide=0;
 say.textContent=q.title+'. '+q.op;
}
function run(){
 const p=mov.play();if(p)p.catch(err=>{
    if(err.name==='AbortError')return;
    pausedFrame=frame();phase='paused';
    card('PAUSED','Ready to jump back in?','RESUME');
 })
}
function begin(){
 unlock();
 action.hidden=true;
 if(phase==='intro'||phase==='win'){
    next=0;feedback=null;mov.currentTime=0;phase='film';posterDone=false;poster.hidden=false
 }else if(phase==='miss'||phase==='paused'){
    mov.currentTime=phase==='miss'?Math.max(0,(EP.qtes[next].start-20)/30):pausedFrame/30;
    feedback=null;phase='film';poster.hidden=true
 }else return;
 clearFilm();run();
}
mov.addEventListener('playing',()=>{if(phase==='film'){poster.hidden=true;posterDone=true}});
function miss(){
 mov.pause();phase='miss';fingerId=null;slide=0;
 const q=EP.qtes[next];
 const hint=['Swipe down on the button.','Tap the crosshairs.','Swipe up on the button.','Keep tapping fast to fill the bar.'][next];
 card('TIME’S UP',hint,'TRY AGAIN');
}
function win(){
 mov.pause();phase='win';poster.hidden=false;posterDone=false;
 card('SHE’S SAFE','You protected her.','PLAY AGAIN');
}
function ok(){
 const q=EP.qtes[next];if(phase!=='qte')return;
 phase='film';fingerId=null;slide=0;next++;
 feedback={q,stamp:now()};
 if(Math.abs(frame()-q.hit)>.62)mov.currentTime=q.hit/30;
 cue('ok',[1.14,1.31,1,1.09][q.id]);say.textContent=q.confirm;run();
}
function pause(){
 if(phase!=='film'&&phase!=='qte')return;
 mov.pause();pausedFrame=frame();
 if(phase==='qte')pausedFrame=Math.max(0,EP.qtes[next].start-17);
 phase='paused';fingerId=null;
 card('PAUSED','Ready to jump back in?','RESUME');
}
function cycle(t){
 if(phase==='film'||phase==='qte'){
    const f=frame(),q=EP.qtes[next];
    if(!posterDone&&f>1&&!mov.seeking){poster.hidden=true;posterDone=true}
    if(phase==='film'&&q&&!mov.seeking&&f>=q.startUI-.12)waitForAction();
    clearFilm();
    if(phase==='qte'){
      age=Math.max(0,(now()-mark)*.03);
      if(!mov.paused&&f>=q.hit-2.6){
        mov.pause();if(f>=q.hit)mov.currentTime=(q.hit-2)/30
      }
      if(q.kind==='multi' && pressureAt(historyQ,q.startUI+Math.min(age,q.timeout))>=1) {
        ok();
        successBlast(q,0)
      } else if(age>=q.timeout)miss();
      else interactiveLayer(q,q.startUI+age,historyQ,1e8,slide,false)
    }else if(phase==='film'){
      if(feedback&&now()-feedback.stamp<830)successBlast(feedback.q,(now()-feedback.stamp)*.03);
      for(let k=0;k<next;k++)confirmLine(EP.qtes[k],f);
      if(next===4&&f>=EP.end)ending(Math.min(f,EP.total-7));
      if(f>EP.total-1.2&&next===4)win()
    }
 }
 requestAnimationFrame(cycle)
}
function coord(e){
 const r=cvs.getBoundingClientRect();
 return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]
}
function down(e){
 e.preventDefault();
 if(!e.isPrimary||e.button!==0)return;
 if(phase==='film'){if(coord(e)[1]<H*.25)pause();return}
 if(phase!=='qte'||fingerId!==null)return;
 const q=EP.qtes[next], [x,y]=coord(e);
 if(Math.hypot(x-C,y-q.ystart)>201)return;
 const played=(now()-mark)*.03;
 if(played>=q.timeout){miss();return}
 const stamp=q.startUI+played;
 const gap=historyQ.length?(stamp-historyQ[historyQ.length-1])/30:1;
 historyQ.push(stamp);
 if(q.kind==='multi') {
   cue('tap',.96+.17*sm((.34-gap)/.23));
   return
 }
 cue('tap');
 if(q.kind==='tap'){ok();return}
 sx=x;sy=y;fingerId=e.pointerId;
 try{cvs.setPointerCapture(fingerId)}catch(e){}
}
function drag(e){
 if(e.pointerId!==fingerId||phase!=='qte')return;
 e.preventDefault();
 let q=EP.qtes[next],[x,y]=coord(e),v=(y-sy)*Math.sign(q.yend-q.ystart);
 slide=clamp(v/196);
 if(v>=148&&Math.abs(x-sx)<v*1.32){if((now()-mark)*.03<q.timeout)ok();else miss()}
}
function release(e){
 if(e.pointerId!==fingerId)return;
 if(e.type==='pointerup')drag(e);
 if(phase==='qte'){slide=0;historyQ=[]}
 fingerId=null
}
cvs.addEventListener('pointerdown',down);cvs.addEventListener('pointermove',drag);
cvs.addEventListener('pointerup',release);cvs.addEventListener('pointercancel',release);
cvs.addEventListener('contextmenu',e=>e.preventDefault());
action.addEventListener('click',begin);
document.addEventListener('keydown',e=>{
 if(e.repeat)return;
 if(e.key==='Escape')pause();
 if(e.key===' '&&action.hidden){e.preventDefault();if(phase==='film')pause()}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
mov.addEventListener('ended',()=>{if(next===4&&phase==='film')win()});
mov.addEventListener('error',()=>{phase='error';card('PLAYBACK ERROR','Open in a browser that plays H.264.','RELOAD');action.onclick=()=>location.reload()});
card('THE FATED QUEEN','React in time to protect her.','PLAY',true);
function preloadScene(){
 const request=new XMLHttpRequest();
 action.disabled=true;
 action.textContent='LOADING 0%';
 request.open('GET','scene-4b1a509276.mp4',true);
 request.responseType='blob';
 request.timeout=150000;
 request.onprogress=(e)=>{
   const size=e.lengthComputable?e.total:7834392;
   const progress=Math.min(99,Math.floor(e.loaded*100/size));
   action.textContent='LOADING '+progress+'%';
   action.style.setProperty('--loaded',progress+'%')
 };
 function fail(){
   action.disabled=false;
   phase='error';
   card('CONNECTION LOST','Check your connection and try again.','RELOAD');
   action.onclick=()=>location.reload();
 }
 request.onerror=fail;
 request.ontimeout=fail;
 request.onload=()=>{
   const data=request.response;
   if(request.status<200||request.status>=300||!data||data.size!==7834392){fail();return}
   // Keep every frame locally seekable, including on hosts that supply only full responses.
   mov.src=URL.createObjectURL(new Blob([data],{type:'video/mp4'}));
   mov.load();
   action.style.removeProperty('--loaded');
   action.textContent='PLAY';action.disabled=false;
 };
 request.send()
}
preloadScene();

requestAnimationFrame(cycle);