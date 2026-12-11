/* 심리학 기초 모션 노트 장면들 — build-motion.mjs(MOTION.psy)가 물리학Ⅰ 모션 노트의 플레이어 엔진 뒤에 붙인다(이 파일 → psy-scenes-1.js … -5.js, sort:true 로 장 순서 정렬).
   전제(엔진): W=960, H=540, TAU, C, SANS, MONO, SERIF, DISP, UNITS, S, clamp, lerp, ease, seg, rnd, fm, T, arrow, poly, dot, box, axes, wavy, label, M 이 이미 정의되어 있다.
   이 파일: 공통 도구 + 인트로 + 1장. 조각 파일의 최상위 이름은 접두사를 붙인다(-1: PA_, -2: PB_, -3: PC_, -4: PD_, -5: PE_). 단원 색은 UC[u].
   내용은 장 노트(scripts/psy/content/chNN.mjs)에 있는 개념만 쓴다. fx 칸은 모두 w:1(수식 서식이 글자를 기울이지 않게).
   엔진·플레이어의 전역 이름(frame, go, t, cnt, idx, Q, $, loop, speed, stage, render …)은 쓰지 않는다. */
const UC=['#B69CFF','#4FD1E8','#7BE07F','#F4B544','#FF7A8A'];   // 단원 색(UNITS 와 같은 순서)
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
function flow(c,pts,tt,col,n=4,r=5,sp=.25){ // 경로를 따라 흐르는 입자(신호·정보·사람의 이동)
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
function person(c,x,y,s,col,o={}){ // 단순한 사람 모양(머리 + 몸통). s = 키(px)
  const a=o.alpha??1;if(a<=0)return;c.save();c.globalAlpha*=a;
  dot(c,x,y-s*.78,s*.16,col);box(c,x-s*.2,y-s*.58,s*.4,s*.58,s*.16,col,null,0);c.restore();}
function brain(c,x,y,r,col,o={}){ // 옆에서 본 뇌 실루엣(테두리 + 주름 몇 줄)
  const a=o.alpha??1;if(a<=0)return;c.save();c.globalAlpha*=a;c.strokeStyle=col;c.lineWidth=o.lw||2.5;
  c.beginPath();c.ellipse(x,y,r,r*.72,0,0,TAU);if(o.fill){c.fillStyle=o.fill;c.fill();}c.stroke();
  c.lineWidth=(o.lw||2.5)*.7;c.globalAlpha*=.7;
  [[-.55,-.2,-.1,-.45],[-.1,-.5,.35,-.15],[.1,.05,.6,.15],[-.6,.25,-.05,.3],[-.2,.0,.2,.45]].forEach(([a1,b1,a2,b2])=>{
    c.beginPath();c.moveTo(x+a1*r,y+b1*r);c.quadraticCurveTo(x+(a1+a2)/2*r,y+(b1+b2)/2*r-r*.18,x+a2*r,y+b2*r);c.stroke();});
  c.restore();}

/* ───────── 0. 인트로 ───────── */
S.push({u:-1,ch:'시작',title:'심리학, 움직이며 기초부터',
  sub:'다섯 단원, 스무 장. 연구 방법과 뇌에서 출발해 지각 · 학습 · 기억 · 정서 · 발달 · 성격 · 사회 · 마음의 건강까지 차례로 쌓습니다.',
  fx:[{w:1,f:'Ⅰ 심리학의 기초',n:'정의 · 연구 방법 · 뇌와 신경계'},{w:1,f:'Ⅱ 마음의 작동',n:'지각 · 의식 · 학습 · 기억 · 사고 · 지능 · 정서'},{w:1,f:'Ⅲ 사람과 개인차',n:'발달 · 성격 · 심리검사'},{w:1,f:'Ⅳ 사회 속의 나',n:'사회심리 · 대인관계'},{w:1,f:'Ⅴ 마음의 건강',n:'스트레스 · 이상심리 · 치료 · 습관 · 긍정심리'}],
  pts:['장면마다 <em>무엇을 관찰했고</em> → <em>왜 그렇게 되는지</em>를 먼저 보세요. 실험은 조건이 달라지는 순간에 집중하면 됩니다.',
    '재생 중에는 약 15초마다 다음 개념으로 넘어갑니다. 아래 막대를 눌러 원하는 장면으로 갈 수 있어요.',
    '단축키: L 반복 · S 느리게 · F 크게 보기.'],
  dur:14,still:5,
  draw(c,t){
    label(c,'5 UNITS · 20 CHAPTERS',480,46,C.dim,{size:14});
    const names=['심리학의 기초','마음의 작동','사람과 개인차','사회 속의 나','마음의 건강'],rom=['Ⅰ','Ⅱ','Ⅲ','Ⅳ','Ⅴ'],cx=[110,295,480,665,850],cy=240;
    names.forEach((nm,i)=>{const x0=cx[i],k=fin(t,.2+i*.3,.7);
      al(c,k,()=>{
        dot(c,x0,cy,66,'rgba(255,255,255,.03)',{stroke:ra(UC[i],.55),lw:1.6});
        if(i===0){brain(c,x0,cy,38,UC[0]);for(let j=0;j<3;j++){const a=t*1.4+j*TAU/3;dot(c,x0+Math.cos(a)*50,cy+Math.sin(a)*36,4,UC[0],{glow:8});}}
        else if(i===1){dot(c,x0,cy,22,null,{stroke:UC[1],lw:2.5});dot(c,x0,cy,9+2*Math.sin(t*2),UC[1]);poly(c,[[x0-48,cy],[x0-28,cy]],UC[1],2);poly(c,[[x0+28,cy],[x0+48,cy]],UC[1],2);
          [0,1,2].forEach(j=>{const r=30+((t*16+j*10)%30);dot(c,x0,cy,r,null,{stroke:ra(UC[1],.5*(1-(r-30)/30)),lw:1.5});});}
        else if(i===2){[[-26,1.0],[0,1.3],[26,.8]].forEach(([dx,s],j)=>person(c,x0+dx,cy+34,54*s*(1+.04*Math.sin(t*2+j)),ra(UC[2],.85)));}
        else if(i===3){person(c,x0-24,cy+30,56,UC[3]);person(c,x0+24,cy+30,56,ra(UC[3],.7));arc(c,x0,cy-34,22,Math.PI*1.15,Math.PI*1.85,ra(UC[3],.8),2.5);
          flow(c,[[x0-18,cy-14],[x0,cy-24],[x0+18,cy-14]],t,UC[3],2,3.5,.5);}
        else{const s=1+.08*Math.sin(t*2.4);c.save();c.translate(x0,cy+4);c.scale(s,s);c.beginPath();c.moveTo(0,22);c.bezierCurveTo(-46,-6,-24,-44,0,-20);c.bezierCurveTo(24,-44,46,-6,0,22);c.fillStyle=ra(UC[4],.25);c.fill();c.strokeStyle=UC[4];c.lineWidth=2.5;c.stroke();c.restore();
          poly(c,[[x0-40,cy+4],[x0-18,cy+4],[x0-10,cy-12],[x0,cy+18],[x0+10,cy+4],[x0+40,cy+4]],ra('#E6EDF5',.8),2);}
      });
      al(c,k,()=>{T(c,rom[i],x0,cy+108,{font:DISP,size:30,color:UC[i],align:'center',w:400});T(c,nm,x0,cy+144,{size:14.5,align:'center',w:600});});});
    al(c,fin(t,2.4,.8),()=>K(c,'앞 장이 뒤 장의 바탕 — 순서대로 쌓아 올립니다',480,470,{size:15,color:C.muted}));
  }});

/* ───────── 1장 ① 같은 행동, 일곱 관점 ───────── */
const P1_V=[
  {n:'생물학적',q:'뇌 · 호르몬 · 유전은?',a:'편도체가 위협에 반응해 코르티솔이 오른다',c:'#7BE07F'},
  {n:'진화적',q:'왜 이런 반응이 살아남았나?',a:'위험에 민감한 조상이 더 오래 살아남았다',c:'#4FD1E8'},
  {n:'정신역동',q:'무의식의 갈등은?',a:'평가받는 것에 대한 오래된 두려움이 올라온다',c:'#FF7A8A'},
  {n:'행동주의',q:'무엇을 배웠고 무엇이 강화되나?',a:'깨물면 잠깐 진정 → 그 행동이 강화된다',c:'#F4B544'},
  {n:'인지',q:'머릿속에서 어떻게 해석하나?',a:'“망치면 끝이다”라는 생각이 불안을 키운다',c:'#B69CFF'},
  {n:'인본주의',q:'그 사람이 바라는 것은?',a:'인정받고 성장하고 싶은 마음이 크다',c:'#FF9A4D'},
  {n:'사회문화적',q:'주변 사람 · 문화의 영향은?',a:'성적을 중시하는 분위기가 압박을 준다',c:'#6EA8FF'}];
S.push({u:0,ch:'심리학이란?',title:'같은 행동, 일곱 개의 관점',file:'ch01.html',
  sub:'‘시험 전날 밤 손톱을 깨문다’는 한 행동을 일곱 관점이 서로 다른 질문으로 설명합니다. 어느 하나가 정답이 아니라, 겹쳐 볼수록 설명이 두꺼워집니다.',
  fx:[{w:1,f:'생물학적 · 진화적',n:'몸(뇌 · 호르몬 · 유전) / 왜 이런 마음이 살아남았나'},{w:1,f:'정신역동 · 행동주의 · 인지',n:'무의식 갈등 / 학습과 강화 / 생각과 해석'},{w:1,f:'인본주의 · 사회문화적',n:'성장 욕구와 선택 / 주변 사람과 문화'},{w:1,f:'생물심리사회 모델',n:'생물 + 심리 + 사회를 함께 본다'}],
  pts:['관점은 ‘어디를 보느냐’입니다. <em>질문이 다르면</em> → 찾는 원인과 해결책도 달라집니다.',
    '실제 연구와 치료는 관점을 섞습니다. 몸 · 마음 · 환경을 함께 보는 틀이 <em>생물심리사회 모델</em>입니다.',
    '함정: 행동주의는 마음이 ‘없다’고 한 것이 아니라 <em>관찰할 수 없는 것은 연구 대상에서 뺐다</em>는 입장입니다.'],
  dur:17,still:16,
  draw(c,t){
    const cx=480,cy=250,R=190;
    // 가운데 행동
    rr(c,cx-120,cy-34,240,68,16,'#13243A',ra('#E6EDF5',.5),1.5);
    K(c,'시험 전날 밤',cx,cy-12,{size:14,color:C.muted});K(c,'손톱을 깨문다',cx,cy+13,{size:19,w:600});
    const T0=.8,DT=1.9;
    P1_V.forEach((v,i)=>{const a=-Math.PI/2+i*TAU/7,x=cx+Math.cos(a)*R*1.25,y=cy+Math.sin(a)*R*.98,on=fin(t,T0+i*DT,.5),cur=win(t,T0+i*DT,T0+(i+1)*DT+.1,.25);
      const ex=cx+Math.cos(a)*128,ey=cy+Math.sin(a)*44;
      arw(c,x-Math.cos(a)*58,y-Math.sin(a)*22,ex,ey,on>.5?v.c:C.line,2,8,.3+.7*on);
      rr(c,x-66,y-20,132,40,12,ra(v.c,.05+.15*on),on>.5?v.c:C.line,cur>.1?2.6:1.5);
      K(c,v.n,x,y+.5,{size:15,w:600,color:on>.5?v.c:C.muted});
      if(cur>0){al(c,cur,()=>{rr(c,cx-250,452,500,64,12,'#0E1B2A',v.c,1.5);K(c,v.n+' — '+v.q,cx,472,{size:14,color:v.c,w:600});K(c,v.a,cx,497,{size:15});});}});
    al(c,fin(t,T0+7*DT+.2,.6),()=>{rr(c,cx-250,452,500,64,12,'#0E1B2A',ra('#E6EDF5',.6),1.5);K(c,'생물 + 심리 + 사회를 함께 → 생물심리사회 모델',cx,484,{size:16,w:600});});
  }});

/* ───────── 1장 ② 심리학의 네 가지 목표 ───────── */
S.push({u:0,ch:'심리학이란?',title:'기술 → 설명 → 예측 → 통제',file:'ch01.html',
  sub:'고소공포가 있는 사람을 예로, 심리학의 네 목표가 한 단계씩 쌓입니다. 앞 단계가 없으면 다음 단계도 할 수 없습니다.',
  fx:[{w:1,f:'기술(무엇이?)',n:'정확히 관찰하고 측정해 적는다'},{w:1,f:'설명(왜?)',n:'원인을 이론으로 묶고 검증한다'},{w:1,f:'예측(언제?)',n:'조건이 주어지면 결과를 미리 맞힌다'},{w:1,f:'통제(어떻게 바꾸나?)',n:'원인을 바꿔 행동을 돕는다'}],
  pts:['<em>기술</em>이 정확해야 → <em>설명</em>할 거리가 생기고 → 설명이 맞으면 <em>예측</em>이 맞고 → 원인을 알면 <em>통제(변화)</em>할 수 있습니다.',
    '심리학에서 ‘통제’는 사람을 조종한다는 뜻이 아니라 <em>문제 행동을 줄이고 바라는 변화를 돕는다</em>는 뜻입니다.',
    '함정: 예측이 맞는다고 원인을 안 것은 아닙니다. 예측은 <em>상관</em>만으로도 가능하지만 설명(원인)은 실험이 필요합니다.'],
  dur:16,still:15,
  draw(c,t){
    const G=[['기술','무엇이?','10m 위에서 심박 120 · 손이 떨린다'],['설명','왜?','어릴 때 추락 경험 → 공포가 학습됐다'],['예측','언제?','다리 · 옥상 · 영상에서도 불안할 것이다'],['통제','어떻게?','낮은 곳부터 단계적으로 노출 → 공포가 준다']];
    const col='#B69CFF',X=[150,370,590,810],Y=[400,310,220,130];
    K(c,'예: 높은 곳을 무서워하는 A',480,40,{size:15,color:C.muted});
    G.forEach((g,i)=>{const on=fin(t,.8+i*3,.6),x=X[i],y=Y[i];
      if(i)arw(c,X[i-1]+92,Y[i-1]-6,x-94,y+6,on>.5?col:C.dim,2,9,.3+.7*on);
      al(c,.25+.75*on,()=>{rr(c,x-90,y-30,180,60,12,ra(col,.05+.12*on),on>.5?col:C.line,1.8);
        K(c,(i+1)+'. '+g[0],x,y-8,{size:18,w:600,color:on>.5?C.text:C.muted});K(c,g[1],x,y+15,{size:13,color:on>.5?col:C.dim});});
      al(c,fin(t,1.3+i*3,.6),()=>{c.save();c.textAlign='center';para(c,g[2],x,y+50,200,20,{size:13.5,align:'center',color:C.text});c.restore();});});
    al(c,fin(t,13.2,.6),()=>K(c,'앞 단계가 탄탄해야 다음 단계가 선다',700,470,{size:15,color:C.muted}));
  }});

/* ───────── 1장 ③ 심리학 역사 한 줄 ───────── */
const P1_H=[[1879,'분트','첫 심리학 실험실 — 내성법','#B69CFF'],[1890,'제임스','기능주의 — 마음은 무엇을 위해 있나','#4FD1E8'],[1900,'프로이트','정신분석 — 무의식','#FF7A8A'],[1913,'왓슨','행동주의 — 보이는 행동만','#F4B544'],[1950,'로저스 · 매슬로','인본주의 — 성장과 자아실현','#FF9A4D'],[1956,'인지 혁명','마음 = 정보 처리','#7BE07F'],[1990,'뇌 영상 · 진화','신경과학 · 진화심리학','#6EA8FF'],[1998,'셀리그만','긍정심리학 — 잘 사는 법','#E6EDF5']];
S.push({u:0,ch:'심리학이란?',title:'철학에서 과학으로 — 심리학 140년',file:'ch01.html',
  sub:'1879년 실험실에서 시작해, 앞 학파의 한계를 다음 학파가 메우며 흘러왔습니다. 각 점이 켜질 때 ‘무엇에 반대해서 나왔나’를 보세요.',
  fx:[{w:1,f:'1879 분트',n:'측정하는 심리학의 출발점'},{w:1,f:'정신분석 ↔ 행동주의',n:'보이지 않는 무의식 vs 보이는 행동'},{w:1,f:'인지 혁명(1950년대)',n:'다시 마음 안으로 — 컴퓨터 비유'},{w:1,f:'오늘',n:'여러 관점을 통합 · 뇌 영상 · 재현성 강조'}],
  pts:['흐름은 <em>반작용</em>입니다. 내성법은 주관적이다 → <em>행동주의</em>, 행동만으론 생각을 설명 못 한다 → <em>인지주의</em>.',
    '인본주의는 정신분석(어두운 무의식)과 행동주의(기계적 반응) 둘 다에 반대한 <em>‘제3세력’</em>입니다.',
    '함정: 프로이트는 실험실 심리학의 창시자가 아닙니다. 과학적 심리학의 출발은 <em>분트(1879)</em>입니다.'],
  dur:17,still:16,
  draw(c,t){
    const x0=70,x1=890,y=260,yr=v=>x0+(v-1870)/(2010-1870)*(x1-x0);
    poly(c,[[x0,y],[x1,y]],C.line,3);
    [1880,1900,1920,1940,1960,1980,2000].forEach(v=>{poly(c,[[yr(v),y-5],[yr(v),y+5]],C.dim,1.5);K(c,String(v),yr(v),y+22,{size:12,color:C.dim,font:MONO});});
    const head=lerp(x0,x1,seg(t,.5,14.5));poly(c,[[x0,y],[head,y]],ra('#B69CFF',.7),3);
    P1_H.forEach((h,i)=>{const x=yr(h[0]),up=i%2===0,on=t>.5+(x-x0)/(x1-x0)*14,k=fin(t,.5+(x-x0)/(x1-x0)*14,.5);
      dot(c,x,y,on?7:4,on?h[3]:C.dim,on?{glow:10}:{});
      al(c,k,()=>{const ty=up?y-58-(i%4===0?50:0):y+66+(i%4===1?50:0);poly(c,[[x,y+(up?-8:8)],[x,ty+(up?16:-16)]],ra(h[3],.5),1.2,{dash:[3,4]});
        K(c,h[0]+' '+h[1],x,ty-6,{size:14.5,w:600,color:h[3]});K(c,h[2],x,ty+14,{size:12.5,color:C.muted});});});
  }});
