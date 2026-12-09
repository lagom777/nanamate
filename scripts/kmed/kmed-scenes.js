/* 한의학 기초 모션 노트 장면들 — build-motion.mjs(MOTION.kmed)가 물리학Ⅰ 모션 노트의 플레이어 엔진 뒤에 붙인다(이 파일 → kmed-scenes-1.js … -4.js, sort:true 로 장 순서 정렬).
   전제(엔진): W=960, H=540, TAU, C, SANS, MONO, SERIF, DISP, UNITS, S, clamp, lerp, ease, seg, rnd, fm, T, arrow, poly, dot, box, axes, wavy, label, M 이 이미 정의되어 있다.
   이 파일: 공통 도구 + 인트로 + 1장. 조각 파일의 최상위 이름은 접두사를 붙인다(-1: KA_, -2: KB_, -3: KC_, -4: KD_). 단원 색은 UC[u].
   내용은 장 노트(scripts/kmed/content/chNN.mjs)에 있는 개념만 쓴다. fx 칸은 모두 w:1(수식 서식이 글자를 기울이지 않게).
   엔진·플레이어의 전역 이름(frame, go, t, cnt, idx, Q, $, loop, speed, stage, render …)은 쓰지 않는다. */
const UC=['#F4B544','#7BE07F','#4FD1E8','#FF7A8A','#B69CFF'];   // 단원 색(UNITS 와 같은 순서)
const ra=(h,a)=>`rgba(${parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)},${a})`;
const fin=(t,a,d=.5)=>ease(seg(t,a,a+d));                    // a초부터 d초 동안 나타남(0→1)
const win=(t,a,b,f=.35)=>clamp(Math.min((t-a)/f,(b-t)/f));    // a~b 동안 켜졌다 꺼짐(앞뒤 f초 페이드)
function rr(c,x,y,w,h,r,fill,stroke,lw,a){box(c,x,y,w,h,r,fill,stroke,lw||2,a==null?{}:{alpha:a});}
function K(c,s,x,y,o={}){T(c,s,x,y,Object.assign({size:17,align:'center'},o));}       // 가운데 정렬 글자
function kw(c,s,size,w=500,font=SANS){c.save();c.font=`${w} ${size}px ${font}`;const v=c.measureText(s).width;c.restore();return v;}
function arc(c,x,y,r,a0,a1,col,w=6,o={}){c.save();c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';if(o.alpha!=null)c.globalAlpha*=o.alpha;c.beginPath();c.arc(x,y,r,a0,a1);c.stroke();c.restore();}
function arw(c,x1,y1,x2,y2,col,w=2.5,hd=10,a=1){if(a<=0)return;c.save();c.globalAlpha*=a;arrow(c,x1,y1,x2,y2,col,w,hd);c.restore();}
function chk(c,x,y,s,col,a=1){if(a<=0)return;c.save();c.globalAlpha*=a;poly(c,[[x-s,y],[x-s*.3,y+s*.7],[x+s,y-s*.8]],col,3.5);c.restore();}   // ✓
function crs(c,x,y,s,col,a=1){if(a<=0)return;c.save();c.globalAlpha*=a;poly(c,[[x-s,y-s],[x+s,y+s]],col,3.5);poly(c,[[x+s,y-s],[x-s,y+s]],col,3.5);c.restore();}   // ✕
function al(c,a,f){if(a<=.01)return;c.save();c.globalAlpha*=clamp(a);f();c.restore();}   // 투명도를 묶어서 그리기
function flow(c,pts,tt,col,n=4,r=5,sp=.25){ // 경로를 따라 흐르는 입자(기 · 혈 · 진액의 흐름)
  poly(c,pts,'rgba(150,175,205,.22)',2,{dash:[2,5]});
  const L=[];let tot=0;for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);L.push(d);tot+=d;}
  for(let k=0;k<n;k++){let q=((tt*sp+k/n)%1)*tot,i=0;while(i<L.length-1&&q>L[i]){q-=L[i];i++;}
    const u=q/L[i],x=lerp(pts[i][0],pts[i+1][0],u),y=lerp(pts[i][1],pts[i+1][1],u);dot(c,x,y,r,col,{glow:8});}}
function smooth(P,n=14){const o=[];for(let i=0;i<P.length-1;i++){const p0=P[Math.max(0,i-1)],p1=P[i],p2=P[i+1],p3=P[Math.min(P.length-1,i+2)];   // 점들을 지나는 부드러운 곡선
  for(let k=0;k<n;k++){const u=k/n,u2=u*u,u3=u2*u,f=j=>.5*(2*p1[j]+(p2[j]-p0[j])*u+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*u2+(3*p1[j]-p0[j]-3*p2[j]+p3[j])*u3);o.push([f(0),f(1)]);}}
  o.push(P[P.length-1]);return o;}
function para(c,s,x,y,maxW,lh,o={}){ // 긴 글을 maxW 에 맞춰 여러 줄로(띄어쓰기에서 끊음) → 줄 수
  const size=o.size||15,w=o.w||500,words=String(s).split(' '),lines=[];let cur='';
  words.forEach(wd=>{const nx=cur?cur+' '+wd:wd;if(cur&&kw(c,nx,size,w,o.font)>maxW){lines.push(cur);cur=wd;}else cur=nx;});if(cur)lines.push(cur);
  lines.forEach((l,i)=>T(c,l,x,y+i*lh,o));return lines.length;}
function bar(c,x,y,w,h,k,col,o={}){ // 가로 막대(k = 0~1 채움)
  box(c,x,y,w,h,h/2,'#0E1B2A',C.line,1.5);if(k>0)box(c,x,y,Math.max(h,w*clamp(k)),h,h/2,col,null,0,o);}
function pill(c,s,x,y,col,on=1,size=14.5){ // 가운데 (x,y)에 글자 알약. on 0→1 로 색이 켜진다 → 폭
  const w=kw(c,s,size,600)+26;rr(c,x-w/2,y-size/2-9,w,size+18,10,ra(col,.04+.14*on),on>.5?col:C.line,1.5);
  K(c,s,x,y+.5,{size,w:600,color:on>.5?C.text:C.muted});return w;}
function chain(c,its,y,t,t0,dt,col,size=14.5){ // 원인 → 결과 알약이 차례로 켜진다. its=[[가운데 x,글],…]
  const ws=its.map(it=>kw(c,it[1],size,600)+26);
  its.forEach((it,i)=>{const on=fin(t,t0+i*dt,.4);
    if(i)arw(c,its[i-1][0]+ws[i-1]/2+5,y,it[0]-ws[i]/2-5,y,on>.5?col:C.dim,2,8,.4+.6*on);
    pill(c,it[1],it[0],y,col,on,size);});}
function person(c,x,y,s,col,o={}){ // 단순한 사람 모양(머리 + 몸통). s = 키(px), (x,y) = 발 밑
  const a=o.alpha??1;if(a<=0)return;c.save();c.globalAlpha*=a;
  dot(c,x,y-s*.78,s*.16,col);box(c,x-s*.2,y-s*.58,s*.4,s*.58,s*.16,col,null,0);c.restore();}
/* 한의학용 도구 */
const YANG='#F2D68A',YIN='#24364F';                          // 양(밝고 따뜻함) · 음(어둡고 차가움)
function taiji(c,x,y,r,rot=0,o={}){ // 태극(음양 문양). rot = 회전(라디안). 오른쪽 위가 음, 아래쪽이 양으로 감기는 S 모양
  const a=o.alpha??1;if(a<=0)return;c.save();c.globalAlpha*=a;c.translate(x,y);c.rotate(rot);
  c.beginPath();c.arc(0,0,r,0,TAU);c.fillStyle=YIN;c.fill();
  c.beginPath();c.arc(0,0,r,-Math.PI/2,Math.PI/2,false);c.arc(0,r/2,r/2,Math.PI/2,Math.PI*1.5,false);c.arc(0,-r/2,r/2,Math.PI/2,-Math.PI/2,true);c.closePath();c.fillStyle=YANG;c.fill();
  dot(c,0,-r/2,r*.13,YANG);dot(c,0,r/2,r*.13,YIN);              // 음 속의 양, 양 속의 음
  c.beginPath();c.arc(0,0,r,0,TAU);c.strokeStyle=o.stroke||'rgba(230,237,245,.55)';c.lineWidth=o.lw||2;c.stroke();c.restore();}
const WX=[{n:'목',h:'木',c:'#7BE07F',z:'간'},{n:'화',h:'火',c:'#FF7A8A',z:'심'},{n:'토',h:'土',c:'#F4B544',z:'비'},{n:'금',h:'金',c:'#E6EDF5',z:'폐'},{n:'수',h:'水',c:'#4FD1E8',z:'신'}];   // 오행(상생 순서) · 배속 장
const wxPos=(i,cx,cy,R)=>{const a=-Math.PI/2+(i-1)*TAU/5;return [cx+Math.cos(a)*R,cy+Math.sin(a)*R];};   // 화가 맨 위, 상생은 시계 방향
function body(c,x,y,s,col,o={}){ // 앞에서 본 사람 윤곽(경락 · 장부 위치용). (x,y) = 정수리, s = 키(px)
  const a=o.alpha??1;if(a<=0)return;c.save();c.globalAlpha*=a;c.strokeStyle=col;c.lineWidth=o.lw||2.2;c.lineJoin='round';c.lineCap='round';
  const hr=s*.065,sh=s*.2,hip=s*.52,w=s*.13;
  c.beginPath();c.arc(x,y+hr,hr,0,TAU);c.stroke();
  c.beginPath();c.moveTo(x-w*.35,y+hr*2);c.lineTo(x-w*.35,y+sh-s*.03);c.lineTo(x-w*1.25,y+sh);c.lineTo(x-w*1.5,y+s*.48);c.lineTo(x-w*1.2,y+s*.48);c.lineTo(x-w*.95,y+s*.28);
  c.lineTo(x-w*.9,y+hip);c.lineTo(x-w*.75,y+s*.98);c.lineTo(x-w*.2,y+s*.98);c.lineTo(x,y+s*.6);c.lineTo(x+w*.2,y+s*.98);c.lineTo(x+w*.75,y+s*.98);c.lineTo(x+w*.9,y+hip);
  c.lineTo(x+w*.95,y+s*.28);c.lineTo(x+w*1.2,y+s*.48);c.lineTo(x+w*1.5,y+s*.48);c.lineTo(x+w*1.25,y+sh);c.lineTo(x+w*.35,y+sh-s*.03);c.lineTo(x+w*.35,y+hr*2);
  if(o.fill){c.fillStyle=o.fill;c.fill();}c.stroke();c.restore();}

/* ───────── 0. 인트로 ───────── */
S.push({u:-1,ch:'시작',title:'한의학, 움직이며 기초부터',
  sub:'다섯 단원, 열일곱 장. 음양 · 오행 · 기라는 말에서 출발해 몸과 병, 진찰과 변증, 치료, 동의보감과 사상의학, 과학적 근거까지 차례로 쌓습니다.',
  fx:[{w:1,f:'Ⅰ 한의학의 바탕',n:'한의학이란 · 음양 · 오행 · 정기신혈진액'},{w:1,f:'Ⅱ 몸과 병',n:'장부 · 경락 · 병인 · 병기'},{w:1,f:'Ⅲ 진단',n:'사진(망문문절) · 변증'},{w:1,f:'Ⅳ 치료',n:'치료 원칙 · 본초 · 방제 · 침 · 뜸 · 부항'},{w:1,f:'Ⅴ 한국 한의학과 오늘',n:'동의보감 · 사상의학 · 양생 · 과학으로 본 한의학'}],
  pts:['장면마다 <em>무엇을 관찰했고</em> → <em>그것을 어떤 틀(음양 · 오행 · 기혈)로 묶었는지</em>를 보세요.',
    '한의학의 설명 틀과 과학적으로 확인된 사실은 다를 수 있습니다. 장 노트의 <em>🔬 과학의 눈</em>에서 따로 짚습니다.',
    '단축키: L 반복 · S 느리게 · F 크게 보기.'],
  dur:14,still:5,
  draw(c,t){
    label(c,'5 UNITS · 17 CHAPTERS',480,46,C.dim,{size:14});
    const names=['한의학의 바탕','몸과 병','진단','치료','한국 한의학과 오늘'],rom=['Ⅰ','Ⅱ','Ⅲ','Ⅳ','Ⅴ'],cx=[110,295,480,665,850],cy=240;
    names.forEach((nm,i)=>{const x0=cx[i],k=fin(t,.2+i*.3,.7);
      al(c,k,()=>{
        dot(c,x0,cy,66,'rgba(255,255,255,.03)',{stroke:ra(UC[i],.55),lw:1.6});
        if(i===0)taiji(c,x0,cy,40,t*.6);
        else if(i===1){body(c,x0,cy-50,104,UC[1]);flow(c,[[x0,cy-24],[x0,cy+8],[x0-18,cy+48]],t,UC[1],3,3.5,.5);}
        else if(i===2){c.save();c.beginPath();c.ellipse(x0,cy+4,24,34,0,0,TAU);c.fillStyle=ra('#FF9AA8',.25);c.fill();c.strokeStyle=UC[2];c.lineWidth=2.2;c.stroke();c.restore();
          const P=[];for(let k2=0;k2<=40;k2++){const xx=x0-50+k2*2.5,ph=(k2/40)*TAU*2-t*3;P.push([xx,cy-48+Math.max(0,Math.sin(ph))**3*-14]);}poly(c,P,UC[2],2);}
        else if(i===3){poly(c,[[x0-30,cy+34],[x0+26,cy-36]],UC[3],2.5);dot(c,x0+28,cy-38,4,UC[3]);
          [0,1,2].forEach(j=>{const yy=cy+30-((t*18+j*16)%48);al(c,1-((t*18+j*16)%48)/48,()=>dot(c,x0-28+j*6,yy,3,ra('#E6EDF5',.6)));});
          rr(c,x0+4,cy+14,32,22,6,ra(UC[3],.25),UC[3],1.6);}
        else{rr(c,x0-26,cy-34,52,68,6,ra(UC[4],.12),UC[4],2);[0,1,2,3].forEach(j=>poly(c,[[x0-16,cy-18+j*13],[x0+16,cy-18+j*13]],ra(UC[4],.7),1.5));
          dot(c,x0+30,cy+30,14,null,{stroke:'#E6EDF5',lw:2});poly(c,[[x0+40,cy+40],[x0+50,cy+50]],'#E6EDF5',2.5);}
      });
      al(c,k,()=>{T(c,rom[i],x0,cy+108,{font:DISP,size:30,color:UC[i],align:'center',w:400});T(c,nm,x0,cy+144,{size:14.5,align:'center',w:600});});});
    al(c,fin(t,2.4,.8),()=>K(c,'앞 장의 말이 뒤 장의 도구 — 순서대로 쌓아 올립니다',480,470,{size:15,color:C.muted}));
  }});

/* ───────── 1장 ① 같은 증상, 두 개의 눈 ───────── */
S.push({u:0,ch:'한의학이란?',title:'같은 소화불량, 두 개의 눈',file:'ch01.html',
  sub:'오래된 소화불량 환자 한 명을 두 의학이 봅니다. 서양의학은 원인이 있는 곳을 좁혀 들어가 병명을 붙이고, 한의학은 몸 전체의 신호를 모아 ‘증(證)’을 세웁니다.',
  fx:[{w:1,f:'서양의학',n:'국소 · 원인 → 검사로 확인 → 병명 → 원인을 없앤다'},{w:1,f:'한의학',n:'전체 신호 → 하나의 증으로 묶는다 → 균형을 되돌린다'},{w:1,f:'예: 비기허(脾氣虛)',n:'밥맛 없음 · 피로 · 묽은 변 · 잇자국 혀 · 약한 맥'},{w:1,f:'변증시치',n:'증을 가려(변증) 그에 맞춰 치료한다(시치)'}],
  pts:['서양의학은 <em>어디가 · 왜</em> 고장 났는지 좁혀 갑니다. 한의학은 <em>몸 전체가 어떤 상태인지</em>를 한 단어(증)로 요약합니다.',
    '증은 병명이 아니라 <em>지금 이 사람의 상태 묶음</em>입니다. 같은 위염이라도 증이 다르면 처방이 다릅니다.',
    '함정: 두 방식은 같은 몸을 다른 말로 설명합니다. <em>비(脾)</em>는 해부학의 지라(비장)와 같은 장기가 아니라 소화 · 흡수 기능을 묶은 이름입니다.'],
  dur:17,still:16,
  draw(c,t){
    const L=250,R=710,cy=250,col=UC[0];
    poly(c,[[480,70],[480,440]],C.line,1.5,{dash:[4,6]});
    K(c,'서양의학 — 좁혀 들어간다',L,64,{size:16,w:600,color:'#6EA8FF'});K(c,'한의학 — 모아서 묶는다',R,64,{size:16,w:600,color:col});
    // 왼쪽: 사람 → 위 → 검사 → 병명
    body(c,L-120,110,200,ra('#E6EDF5',.6));
    const zoom=fin(t,1,.8);
    al(c,zoom,()=>{dot(c,L-114,205,13,null,{stroke:'#6EA8FF',lw:2.5});arw(c,L-96,200,L-20,170,'#6EA8FF',2,8);
      c.save();c.beginPath();c.ellipse(L+30,160,44,26,-.3,0,TAU);c.fillStyle=ra('#6EA8FF',.12);c.fill();c.strokeStyle='#6EA8FF';c.lineWidth=2;c.stroke();c.restore();
      K(c,'위(胃)',L+30,165,{size:14,color:C.text});});
    al(c,fin(t,2.6,.5),()=>{arw(c,L+30,194,L+30,232,'#6EA8FF',2,8);pill(c,'내시경 · 피검사',L+30,252,'#6EA8FF',1,14);});
    al(c,fin(t,4.2,.5),()=>{arw(c,L+30,274,L+30,312,'#6EA8FF',2,8);rr(c,L-50,322,160,48,12,ra('#6EA8FF',.14),'#6EA8FF',2);K(c,'병명: 만성 위염',L+30,351,{size:16,w:600});});
    al(c,fin(t,5.6,.5),()=>K(c,'→ 원인(염증 · 균)을 없앤다',L+30,398,{size:14.5,color:C.muted}));
    // 오른쪽: 신호 여섯 개 → 선으로 모여 증 하나
    const cx=715,by=262,sig=[['밥맛이 없다',560,128],['쉽게 지친다',715,128],['배가 더부룩',870,128],['변이 묽다',560,184],['혀가 희고 잇자국',715,184],['맥이 약하다',870,184]];
    sig.forEach(([s,x,y],i)=>{const on=fin(t,1+i*.75,.45);
      al(c,on*fin(t,6.2,.6),()=>poly(c,[[x,y+16],[cx+(x-cx)*.35,by-30]],ra(col,.45),1.3,{dash:[3,4]}));
      al(c,on,()=>pill(c,s,x,y,col,1,13.5));});
    al(c,fin(t,7.2,.7),()=>{rr(c,cx-100,by-28,200,58,14,ra(col,.18),col,2.4);K(c,'증: 비기허(脾氣虛)',cx,by-3,{size:17,w:700});K(c,'소화 기능의 기가 부족',cx,by+18,{size:12.5,color:C.muted});});
    al(c,fin(t,9,.5),()=>{arw(c,cx,by+34,cx,by+68,col,2,8);rr(c,cx-115,by+76,230,46,12,ra(col,.1),col,1.8);K(c,'기를 보한다(보기) — 사군자탕',cx,by+104,{size:15,w:600});});
    al(c,fin(t,12,.6),()=>{rr(c,180,452,600,58,12,'#0E1B2A',ra('#E6EDF5',.5),1.5);K(c,'병명은 ‘무엇이 고장 났나’, 증은 ‘지금 몸이 어떤 상태인가’',480,477,{size:15.5,w:600});K(c,'한국 한의원에서는 둘을 함께 적는다(진단명 + 변증)',480,499,{size:13,color:C.muted});});
  }});

/* ───────── 1장 ② 동병이치 · 이병동치 ───────── */
S.push({u:0,ch:'한의학이란?',title:'같은 병 다른 치료, 다른 병 같은 치료',file:'ch01.html',
  sub:'변증시치가 실제로 어떻게 작동하는지 봅니다. 병명이 같아도 증이 다르면 처방이 갈리고(동병이치), 병명이 달라도 증이 같으면 같은 처방을 씁니다(이병동치).',
  fx:[{w:1,f:'동병이치(同病異治)',n:'같은 불면증 → 심화 / 심비양허 → 다른 처방'},{w:1,f:'이병동치(異病同治)',n:'위하수 · 탈항 · 자궁하수 → 같은 중기하함 → 보중익기탕'},{w:1,f:'치료의 단위',n:'병명이 아니라 증'}],
  pts:['한의학의 처방은 <em>병명</em>이 아니라 <em>증</em>에 붙습니다. 그래서 같은 병에도 처방이 여럿입니다.',
    '이병동치의 예: 아래로 처지는 병들을 <em>‘기가 아래로 꺼졌다(중기하함)’</em>는 하나의 증으로 묶어 같은 처방을 씁니다.',
    '함정: 증은 한의사가 증상을 묶어 내리는 판단이라, <em>한의사마다 다르게 묶을 수 있다</em>는 점이 연구 과제입니다(→ 10장 · 17장).'],
  dur:17,still:16,
  draw(c,t){
    const col=UC[0],c2='#FF7A8A',c3='#7BE07F';
    K(c,'동병이치 — 같은 병, 다른 치료',250,56,{size:16,w:600,color:col});K(c,'이병동치 — 다른 병, 같은 치료',710,56,{size:16,w:600,color:col});
    poly(c,[[480,80],[480,430]],C.line,1.5,{dash:[4,6]});
    // 왼쪽
    al(c,fin(t,.6,.5),()=>{rr(c,170,92,160,46,12,ra(col,.16),col,2);K(c,'불면증',250,120,{size:17,w:700});});
    const A=[[140,'얼굴 붉음 · 입 마름 · 가슴 답답',"심화(心火)",'열을 내린다(청열)',c2],[360,'쉽게 지침 · 잘 놀람 · 꿈 많음','심비양허','기혈을 보한다 — 귀비탕',c3]];
    A.forEach(([x,s,z,tx,cc],i)=>{const t0=1.6+i*2.6;
      al(c,fin(t,t0,.5),()=>{arw(c,250,140,x,180,cc,2,8);c.save();para(c,s,x,200,190,18,{size:13,align:'center',color:C.muted});c.restore();});
      al(c,fin(t,t0+.8,.5),()=>{rr(c,x-82,250,164,44,12,ra(cc,.16),cc,2);K(c,'증: '+z,x,277,{size:15,w:600});});
      al(c,fin(t,t0+1.6,.5),()=>{arw(c,x,296,x,330,cc,2,8);c.save();para(c,tx,x,350,180,19,{size:14,align:'center',w:600});c.restore();});});
    // 오른쪽
    const B=['위하수','탈항','자궁하수'];
    B.forEach((s,i)=>{const x=590+i*120,on=fin(t,7.4+i*.5,.5);al(c,on,()=>{rr(c,x-52,92,104,44,12,ra('#E6EDF5',.06),C.line,1.6);K(c,s,x,119,{size:15,w:600});
      arw(c,x,138,710,206,col,2,8,fin(t,9,.5));});});
    al(c,fin(t,9.4,.5),()=>{rr(c,620,212,180,52,12,ra(col,.18),col,2.4);K(c,'증: 중기하함',710,236,{size:16,w:700});K(c,'기가 아래로 꺼짐',710,255,{size:12.5,color:C.muted});});
    al(c,fin(t,10.4,.5),()=>{arw(c,710,268,710,304,col,2,8);rr(c,610,312,200,46,12,ra(col,.12),col,1.8);K(c,'보중익기탕',710,341,{size:16,w:600});});
    const sink=fin(t,7.4,.6)*(1-fin(t,10.4,.6));
    B.forEach((s,i)=>{const x=590+i*120,yy=172+((t*22+i*10)%22);al(c,sink,()=>arw(c,x,yy-12,x,yy+6,ra('#E6EDF5',.6),1.6,6));});
    al(c,fin(t,12.2,.6),()=>{rr(c,200,452,560,52,12,'#0E1B2A',ra('#E6EDF5',.5),1.5);K(c,'처방은 병명이 아니라 ‘증’을 따라간다 = 변증시치',480,483,{size:16,w:600});});
  }});

/* ───────── 1장 ③ 역사 한 줄 ───────── */
const K1_H=[[-100,'황제내경','음양 · 오행 · 장부 · 경락 이론의 뿌리',UC[0]],[200,'상한잡병론','장중경 — 병의 단계별 처방(육경)',UC[0]],[1433,'향약집성방','우리 땅의 약재(향약)로 엮은 처방집',UC[1]],[1477,'의방유취','동아시아 의서를 모은 대백과(1445 편찬)',UC[1]],[1613,'동의보감','허준 — 1610 완성, 1613 간행',UC[3]],[1894,'동의수세보원','이제마 — 사상의학',UC[3]],[1951,'한의사 제도','국민의료법 — 의사 · 한의사 이원화',UC[2]],[2009,'세계기록유산','유네스코가 동의보감을 등재',UC[4]]];
S.push({u:0,ch:'한의학이란?',title:'황제내경에서 오늘까지 — 한의학 2천 년',file:'ch01.html',
  sub:'중국 고전 의학의 틀(황제내경 · 상한론) 위에, 조선은 우리 약재와 체계로 자기 의학을 세웠습니다. 동의보감과 사상의학이 그 정점이고, 1951년부터 한의사는 의사와 따로 면허를 받습니다.',
  fx:[{w:1,f:'황제내경(한나라 무렵)',n:'이론의 뿌리 — 소문 · 영추 두 부분'},{w:1,f:'향약 → 동의보감',n:'우리 약재와 체계로 정리한 조선 의학'},{w:1,f:'사상의학(1894)',n:'이제마 — 사람을 네 체질로 나눔'},{w:1,f:'1951 이원화',n:'의사와 한의사가 따로 면허 · 따로 교육'}],
  pts:['흐름은 <em>받아들이고 → 우리 것으로 고친다</em>입니다. 향약(우리 약재)을 모은 것이 그 시작입니다.',
    '동의보감은 조선의 <em>의학 백과사전</em>입니다. 사상의학은 같은 병도 <em>체질</em>에 따라 다르게 본 한국만의 이론입니다.',
    '함정: 한국의 한의학은 중국 의학(중의학)과 뿌리가 같지만, <em>동의보감 · 사상의학</em>처럼 따로 발전한 부분이 있습니다.'],
  dur:17,still:16,
  draw(c,t){
    // 시간 축은 앞(고대)을 줄이고 조선 이후를 넓게: 구간마다 따로 늘인다
    const segs=[[-200,0,70,170],[0,1400,170,250],[1400,2030,250,890]],yr=v=>{for(const [a,b,x0,x1] of segs)if(v<=b)return x0+(v-a)/(b-a)*(x1-x0);return 890;};
    const y=250;poly(c,[[70,y],[890,y]],C.line,3);
    [[0,'기원'],[1400,'1400'],[1600,'1600'],[1800,'1800'],[2000,'2000']].forEach(([v,s])=>{poly(c,[[yr(v),y-5],[yr(v),y+5]],C.dim,1.5);K(c,s,yr(v),y+22,{size:12,color:C.dim,font:MONO});});
    K(c,'(기원 ~ 1400년은 줄여 그림)',215,y-28,{size:11.5,color:C.dim});
    const head=lerp(70,890,seg(t,.5,14.5));poly(c,[[70,y],[head,y]],ra(UC[0],.7),3);
    K1_H.forEach((h,i)=>{const x=yr(h[0]),up=i%2===0,tt=.5+(x-70)/(890-70)*14,on=t>tt,k=fin(t,tt,.5);
      dot(c,x,y,on?7:4,on?h[3]:C.dim,on?{glow:10}:{});
      al(c,k,()=>{const ty=up?y-60-(i%4===0?62:0):y+92+(i%4===1?62:0);poly(c,[[x,y+(up?-8:8)],[x,ty+(up?16:-18)]],ra(h[3],.5),1.2,{dash:[3,4]});
        const yrS=h[0]<0?'기원전':h[0]===200?'약 200':String(h[0]);
        K(c,yrS+' '+h[1],x,ty-6,{size:14.5,w:600,color:h[3]});K(c,h[2],x,ty+14,{size:12,color:C.muted});});});
  }});
