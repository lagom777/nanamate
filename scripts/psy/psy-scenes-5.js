/* 심리학 기초 17~20장(이상심리 · 심리치료 · 습관과 중독 · 긍정심리학) 장면 — 최상위 이름은 PE_ 로 시작한다. 공통 도구(fin · win · rr · K · kw · al · pill · arw · chk · crs · flow · bar · arc · ra · UC)는 psy-scenes.js 에 있다. */
const PE_P='#FF7A8A',PE_PU='#B69CFF',PE_G='#7BE07F',PE_Y='#F4B544',PE_B='#4FD1E8',PE_O='#FF9A4D';
function PE_node(c,x,y,w,h,col,on,a,b,o={}){ // 두 줄 상자(가운데 x,y): a 굵게, b 작게. on 0→1 로 색이 켜진다
  rr(c,x-w/2,y-h/2,w,h,12,ra(col,.05+.13*on),on>.5?col:C.line,on>.5?(o.lw||2):1.5);
  if(b){K(c,a,x,y-10,{size:o.size||15.5,w:700,color:on>.5?C.text:C.muted});K(c,b,x,y+13,{size:o.sub||13,color:on>.5?(o.sc||col):C.dim});}
  else K(c,a,x,y+.5,{size:o.size||15.5,w:700,color:on>.5?C.text:C.muted});}
function PE_arcA(c,cx,cy,r,a0,a1,col,w=2.5,a=1){ // 원호 화살표(a0 → a1, 라디안, a0<a1 이면 시계 방향)
  if(a<=0)return;c.save();c.globalAlpha*=a;arc(c,cx,cy,r,Math.min(a0,a1),Math.max(a0,a1),col,w);
  const d=a1>a0?1:-1,ex=cx+Math.cos(a1)*r,ey=cy+Math.sin(a1)*r,tx=-Math.sin(a1)*d,ty=Math.cos(a1)*d;
  arrow(c,ex-tx*12,ey-ty*12,ex+tx*2,ey+ty*2,col,w,11);c.restore();}
function PE_ax(c,x0,y0,w,h,xl,yl){ // 그래프 축(왼쪽 아래 원점) + 한글 축 이름
  arrow(c,x0,y0,x0+w,y0,C.dim,1.5,8);arrow(c,x0,y0,x0,y0-h,C.dim,1.5,8);
  T(c,yl,x0,y0-h-14,{size:13.5,color:C.muted});T(c,xl,x0+w,y0+24,{size:13.5,color:C.muted,align:'right'});}
function PE_fn(c,f,x0,x1,col,w=3,o={}){ // y=f(x) 를 x0~x1 사이에 그린다
  if(x1<=x0+.5)return;const P=[];for(let x=x0;x<x1;x+=2)P.push([x,f(x)]);P.push([x1,f(x1)]);poly(c,P,col,w,o);}
const PE_D2R=d=>d*Math.PI/180;

/* ───────── 17장 ① 취약성-스트레스 ───────── */
const PE_VS=[['시험 실패',.15,3.4],['이별',.2,5.4],['가족의 병',.15,7.4]];
const PE_VST=[['① 취약성','유전 · 뇌의 민감성 · 어린 시절 역경',1],['② 스트레스가 쌓인다','두 사람이 같은 사건을 겪는다',3.4],['③ 합이 문턱을 넘으면 증상','A는 두 번째 사건에서 넘는다',6.2],['④ 보호 요인이 수위를 낮춘다','사회적 지지 · 대처 기술 · 치료',10.4]];
S.push({u:4,ch:'이상심리',title:'취약성-스트레스 — 물통이 넘칠 때',file:'ch17.html',
  sub:'같은 일을 겪어도 누구는 무너지고 누구는 버팁니다. 타고나거나 일찍 생긴 취약성 위에 스트레스가 쌓여 문턱을 넘을 때 증상이 나타난다는 모델입니다.',
  fx:[{w:1,f:'취약성(소인, diathesis)',n:'유전 · 뇌의 민감성 · 어린 시절 역경 · 굳은 사고 습관'},{w:1,f:'스트레스',n:'상실 · 실패 · 갈등 · 오래 이어지는 압박'},{w:1,f:'취약성 + 스트레스 > 문턱',n:'→ 증상(장애)이 나타난다'},{w:1,f:'보호 요인',n:'사회적 지지 · 대처 기술 · 치료가 수위를 낮춘다'}],
  pts:['취약성이 큰 사람은 <em>작은 스트레스에도</em> 문턱을 넘고, 취약성이 작은 사람은 <em>큰 스트레스</em>가 겹쳐야 넘습니다.',
    '그래서 “유전이냐 환경이냐”가 아니라 <em>둘의 합(상호작용)</em>으로 봅니다. 생물심리사회 모델의 핵심 그림입니다.',
    '함정: 취약성이 있다고 반드시 발병하는 것이 아니고, 증상은 <em>의지가 약해서</em> 생기는 것도 아닙니다. 보호 요인이 수위를 낮춥니다.'],
  dur:17,still:16.4,
  draw(c,t){
    const bw=180,top=110,bot=420,Hh=bot-top,th=.75,thy=bot-Hh*th;
    const BK=[{x:110,v:.45,n:'A — 취약성이 큰 사람'},{x:390,v:.15,n:'B — 취약성이 작은 사람'}];
    PE_VS.forEach(([n,h,ta])=>{const a=win(t,ta,ta+1.5,.3);if(a>0)al(c,a,()=>pill(c,'스트레스: '+n,340,60,PE_O,1,14.5));
      const k=seg(t,ta+.25,ta+.8);if(k>0&&k<1)BK.forEach(b=>dot(c,lerp(340,b.x+bw/2,k),lerp(82,top+30,k),6,PE_O,{glow:10}));});
    const drn=ease(seg(t,10.6,13.2));
    BK.forEach((b,bi)=>{
      const dr=bi===0?drn:0,ks=1-.7*dr,lv=b.v*fin(t,1,1.2);
      const L=PE_VS.map(([n,h,ta])=>[n,h*ease(seg(t,ta+.6,ta+1.3))*ks]);
      const lvl=lv+L.reduce((s,l)=>s+l[1],0),over=lvl>th+.002;
      al(c,fin(t,.2,.6),()=>{
        if(lv*Hh>1){box(c,b.x+3,bot-lv*Hh,bw-6,lv*Hh,4,ra(PE_PU,.42),null,0);if(lv*Hh>26)K(c,'취약성',b.x+bw/2,bot-lv*Hh/2,{size:14,w:600});}
        let y=bot-lv*Hh;const y0=y;
        L.forEach(([n,h])=>{const hp=h*Hh;if(hp<1)return;box(c,b.x+3,y-hp,bw-6,hp,2,ra(PE_O,.4),null,0);poly(c,[[b.x+3,y-hp],[b.x+bw-3,y-hp]],ra(PE_O,.9),1.2);
          if(hp>26&&dr<.15)K(c,n,b.x+bw/2,y-hp/2,{size:13.5});y-=hp;});
        if(dr>=.15&&y0-y>26)K(c,'남은 스트레스',b.x+bw/2,(y0+y)/2,{size:13.5});
        poly(c,[[b.x,top],[b.x,bot],[b.x+bw,bot],[b.x+bw,top]],over?PE_P:C.muted,over?3.2:2.5);
        poly(c,[[b.x-6,thy],[b.x+bw+6,thy]],PE_P,2,{dash:[7,5],alpha:over?1:.7});
        T(c,'문턱',b.x+bw+10,thy,{size:13,color:PE_P});
        K(c,b.n,b.x+bw/2,bot+30,{size:14.5,w:600});});
      if(bi===0){
        if(over)K(c,'문턱을 넘음 → 증상',b.x+bw/2,90,{size:14.5,w:700,color:PE_P});
        else if(dr>.5)K(c,'보호 요인 → 다시 문턱 아래',b.x+bw/2,90,{size:14.5,w:700,color:PE_G});
      } else al(c,fin(t,8.8,.5),()=>K(c,'같은 일을 겪어도 문턱 아래',b.x+bw/2,90,{size:14.5,w:700,color:C.muted}));
    });
    al(c,fin(t,10.2,.5),()=>{const P=[[290,bot-16],[345,bot-16],[345,446]];poly(c,P,ra(PE_G,.35),9);if(t<13.6)flow(c,P,t,PE_G,4,4,.7);
      K(c,'보호 요인: 사회적 지지 · 대처 기술 · 치료',200,482,{size:14,w:600,color:PE_G});});
    PE_VST.forEach(([a,b,ta],i)=>{const on=fin(t,ta,.5),y=135+i*84,col=i===3?PE_G:PE_P;
      al(c,.3+.7*on,()=>{rr(c,630,y-31,300,62,10,ra(col,.04+.1*on),on>.5?col:C.line,1.5);T(c,a,646,y-11,{size:15.5,w:700,color:on>.5?C.text:C.muted});T(c,b,646,y+14,{size:13.5,color:C.muted});});});
    al(c,fin(t,14,.6),()=>K(c,'같은 스트레스, 다른 결과 — 취약성과 스트레스의 합으로 본다',480,518,{size:15.5,w:600}));
  }});

/* ───────── 17장 ② 공황의 악순환 ───────── */
const PE_PN=[['몸의 감각','심장이 빨리 뛴다'],['파국적 해석','“심장마비인가?”'],['불안 · 공포 ↑','“죽을 것 같다”'],['각성 ↑','아드레날린 · 숨 가쁨']];
const PE_ARC=[[-56,-14],[14,56],[124,166],[194,236]];   // 네 칸 고리의 원호(도) — 상자를 피해서
S.push({u:4,ch:'이상심리',title:'공황 발작의 악순환',file:'ch17.html',
  sub:'심장이 빨리 뛰는 감각을 ‘심장마비’로 해석하면 불안이 각성을 키우고, 각성이 감각을 더 키웁니다. 고리가 돌수록 세지다가 대개 10분 안팎에 정점을 찍고 가라앉습니다.',
  fx:[{w:1,f:'공황 발작',n:'갑자기 몰려와 몇 분 안에 정점에 이르는 강한 공포 + 신체 증상'},{w:1,f:'파국적 해석(클라크, 1986)',n:'몸의 감각 → “죽는다 · 미친다”로 읽는다'},{w:1,f:'회피 → 안도',n:'잠깐 편해져 회피가 강화된다(부적 강화)'},{w:1,f:'치료',n:'인지 재구성 + 내부 감각 노출(→ 18장)'}],
  pts:['고리의 핵심은 감각 자체가 아니라 <em>감각을 읽는 방식</em>입니다. 같은 심장 박동을 ‘뛰어서 그래’로 읽으면 고리가 돌지 않습니다.',
    '발작이 무서워 장소를 피하면 <em>잠깐 안도</em>하지만 → ‘피해서 살았다’고 배워 다음에도 두렵습니다.',
    '함정: 공황 발작은 매우 괴롭지만 <em>그 자체로 위험하지는 않습니다</em>. 다만 처음이라면 신체 질환이 아닌지 진료로 확인합니다.'],
  dur:17,still:16.4,
  draw(c,t){
    const cx=280,cy=270,R=150,RA=178;
    const NP=[[cx,cy-R],[cx+R,cy],[cx,cy+R],[cx-R,cy]],LT=[1.6,4.0,5.9,7.4];
    let ang=null;for(let i=0;i<3;i++)if(t>=LT[i]&&t<LT[i+1]){ang=-Math.PI/2+TAU*(t-LT[i])/(LT[i+1]-LT[i]);break;}
    const heat=clamp((t-LT[0])/(LT[3]-LT[0])),brk=fin(t,12.4,.6);
    al(c,fin(t,.3,.5),()=>{K(c,'계기: 계단을 뛰어 올라왔다 (또는 뚜렷한 이유 없이)',cx,50,{size:13.5,color:C.muted});arw(c,cx,64,cx,86,C.dim,2,8);});
    PE_ARC.forEach(([a0,a1],k)=>{const on=fin(t,LT[0]+.6*k+.3,.4);
      PE_arcA(c,cx,cy,RA,PE_D2R(a0),PE_D2R(a1),ra(PE_P,.45+.55*heat),2+2.5*heat,on*(k===0?1:1-.55*brk));});
    PE_PN.forEach(([a,b],k)=>{const on=fin(t,LT[0]+.6*k,.4);PE_node(c,NP[k][0],NP[k][1],180,60,PE_P,on,a,b,{lw:2+2*heat});});
    if(ang!=null)dot(c,cx+Math.cos(ang)*RA,cy+Math.sin(ang)*RA,6+4*heat,PE_P,{glow:14});
    al(c,fin(t,2,.5),()=>{K(c,'악순환',cx,cy-10,{size:22,w:700,color:PE_P});K(c,'돌수록 세진다',cx,cy+17,{size:13,color:C.muted});});
    // 불안 그래프
    const gx=m=>610+15*m,A=m=>95*(m/10)**2*Math.exp(1-(m/10)**2),gy=m=>370-A(m)*2.5,me=20*seg(t,1.6,9.6);
    al(c,fin(t,1.2,.5),()=>{PE_ax(c,610,370,300,250,'시간(분)','불안');[0,5,10,15].forEach(m=>K(c,String(m),gx(m),386,{size:12.5,color:C.dim}));});
    PE_fn(c,x=>gy((x-610)/15),610,gx(me),PE_P,3);
    if(me>0&&me<20)dot(c,gx(me),gy(me),5,PE_P,{glow:10});
    al(c,fin(t,6.6,.5),()=>{dot(c,gx(10),gy(10),5,PE_P);T(c,'정점: 대개 10분 안팎',gx(10)+14,gy(10)-4,{size:13.5,color:PE_P,w:600});});
    al(c,fin(t,9,.5),()=>K(c,'그리고 저절로 가라앉는다',760,330,{size:13.5,color:C.muted}));
    al(c,fin(t,10,.5),()=>K(c,'매우 괴롭지만 발작 자체가 위험한 것은 아니다',760,422,{size:13.5,color:C.text}));
    // 치료: 해석의 고리를 끊는다
    if(brk>0){const xa=cx+Math.cos(PE_D2R(-35))*RA,ya=cy+Math.sin(PE_D2R(-35))*RA;crs(c,xa,ya,10,C.pos,brk);
      al(c,brk,()=>{K(c,'다른 해석',490,96,{size:13,color:PE_G,w:600});pill(c,'“뛰어서 그래”',490,122,PE_G,1,14);});}
    al(c,fin(t,10.2,.5),()=>K(c,'피하면 → 잠깐 안도 → ‘피해서 살았다’고 배워 두려움이 남는다 (부적 강화 → 6장)',480,486,{size:14,color:C.muted}));
    al(c,fin(t,13.2,.5),()=>K(c,'치료: 해석을 바꾸고(인지 재구성) 감각에 일부러 다가간다(내부 감각 노출) → 18장',480,516,{size:14.5,w:600,color:PE_G}));
  }});

/* ───────── 17장 ③ 우울의 하강 나선 ───────── */
const PE_DN=[['기분이 가라앉는다','의욕 · 에너지 ↓'],['활동을 줄인다','만남 · 운동 · 취미 ↓'],['보상 경험 ↓','즐거움 · 성취감이 없다'],['부정적 생각 ↑','나 · 세상 · 미래']];
const PE_TRI=[['나','“나는 쓸모없어”'],['세상','“다들 날 귀찮아해”'],['미래','“앞으로도 똑같을 거야”']];
S.push({u:4,ch:'이상심리',title:'우울의 하강 나선',file:'ch17.html',
  sub:'기분이 가라앉으면 활동을 줄이고, 즐거움과 성취 경험이 줄어 생각이 어두워지며, 기분은 더 가라앉습니다. 고리가 돌 때마다 한 칸씩 내려가지만, 어느 칸에서든 끊을 수 있습니다.',
  fx:[{w:1,f:'행동의 고리',n:'기분 저하 → 활동 줄임 → 보상 경험 ↓'},{w:1,f:'벡의 인지 삼제',n:'나 · 세상 · 미래를 부정적으로 본다'},{w:1,f:'학습된 무력감 · 반추',n:'“해도 소용없다” · 같은 생각을 곱씹는다'},{w:1,f:'끊는 지점',n:'행동 활성화 · 인지치료 · 약물 · 수면 · 운동'}],
  pts:['우울은 스스로를 유지합니다. <em>쉬면 나아질 것 같아</em> 활동을 줄이면 → 즐거움을 느낄 기회 자체가 줄어듭니다.',
    '생각은 세 방향으로 어두워집니다 — <em>나</em>(쓸모없다), <em>세상</em>(아무도 신경 안 쓴다), <em>미래</em>(나아지지 않는다).',
    '함정: 우울은 ‘마음이 약해서’도, 단순히 ‘세로토닌이 모자라서’도 아닙니다. 여러 요인이 <em>고리</em>를 이룹니다.'],
  dur:17,still:16.4,
  draw(c,t){
    const cx=275,cy=265,R=145,RA=175,NP=[[cx,cy-R],[cx+R,cy],[cx,cy+R],[cx-R,cy]],LT=[1.2,4.4,6.6,8.6];
    let ang=null;for(let i=0;i<3;i++)if(t>=LT[i]&&t<LT[i+1]){ang=-Math.PI/2+TAU*(t-LT[i])/(LT[i+1]-LT[i]);break;}
    const g=.85-.2*seg(t,4.4,4.8)-.17*seg(t,6.6,7)-.15*seg(t,8.6,9)+.15*ease(seg(t,12.5,14.5)),down=clamp((t-LT[0])/(LT[3]-LT[0]));
    al(c,fin(t,.3,.5),()=>{K(c,'계기: 실패 · 상실 · 오래 이어진 스트레스 (+ 취약성)',cx,52,{size:13.5,color:C.muted});arw(c,cx,64,cx,86,C.dim,2,8);});
    PE_ARC.forEach(([a0,a1],k)=>PE_arcA(c,cx,cy,RA,PE_D2R(a0),PE_D2R(a1),ra(PE_PU,.45+.5*down),2+2*down,fin(t,LT[0]+.8*k+.4,.4)));
    PE_DN.forEach(([a,b],k)=>PE_node(c,NP[k][0],NP[k][1],170,60,PE_PU,fin(t,LT[0]+.8*k,.4),a,b,{size:15,sc:C.muted}));
    if(ang!=null)dot(c,cx+Math.cos(ang)*RA,cy+Math.sin(ang)*RA,7,PE_PU,{glow:14});
    al(c,fin(t,.8,.5),()=>{K(c,'기분',cx,196,{size:13,color:C.muted});box(c,cx-12,210,24,110,8,'#0E1B2A',C.line,1.5);
      box(c,cx-12,320-110*g,24,110*g,8,g<.45?ra(PE_B,.7):ra(PE_G,.7),null,0);});
    // 인지 삼제
    const V=[[735,135],[615,320],[855,320]];
    al(c,fin(t,5,.5),()=>{K(c,'벡의 인지 삼제 — 생각이 세 방향으로 어두워진다',735,62,{size:15,w:700});K(c,'자동적 사고',735,262,{size:13.5,color:C.muted});
      [[0,1],[1,2],[2,0]].forEach(([i,j])=>{const a=Math.atan2(V[j][1]-V[i][1],V[j][0]-V[i][0]);poly(c,[[V[i][0]+Math.cos(a)*32,V[i][1]+Math.sin(a)*32],[V[j][0]-Math.cos(a)*32,V[j][1]-Math.sin(a)*32]],ra(PE_PU,.6),2);});});
    PE_TRI.forEach(([n,s],i)=>{const on=fin(t,5.6+i,.5);al(c,.2+.8*on,()=>{dot(c,V[i][0],V[i][1],30,ra(PE_PU,.08+.15*on),{stroke:on>.5?PE_PU:C.line,lw:2});K(c,n,V[i][0],V[i][1]+.5,{size:16,w:700,color:on>.5?C.text:C.muted});});
      al(c,on,()=>{if(i===0)T(c,s,V[0][0]+42,V[0][1],{size:14.5});else K(c,s,V[i][0],V[i][1]+52,{size:14.5});});});
    // 끊는 지점
    const BR=[['① 활동부터 조금씩 (행동 활성화)',170,[cx+Math.cos(PE_D2R(-35))*RA,cy+Math.sin(PE_D2R(-35))*RA]],['② 생각을 점검 (인지치료)',480,[cx+Math.cos(PE_D2R(-145))*RA,cy+Math.sin(PE_D2R(-145))*RA]],['③ 약물 · 수면 · 운동',790,[cx+30,212]]];
    BR.forEach(([s,x,[mx,my]],i)=>{const on=fin(t,11.2+i*.6,.4);al(c,on,()=>{pill(c,s,x,468,PE_G,1,14);dot(c,mx,my,11,'#0B1522',{stroke:PE_G,lw:2});K(c,String(i+1),mx,my+.5,{size:13,w:700,color:PE_G});});});
    al(c,fin(t,13.4,.5),()=>K(c,'고리는 어디서든 끊을 수 있다 — 한 칸이 바뀌면 나선이 위로 돈다 (→ 18장)',480,514,{size:15,w:600}));
  }});

/* ───────── 18장 ① 노출 치료의 불안 곡선 ───────── */
const PE_LAD=['사진 보기','영상 보기','엘리베이터 앞에 서기','1층만 타기','10층까지 타기'];
S.push({u:4,ch:'심리치료',title:'노출 치료 — 피하면 남고, 머물면 줄어든다',file:'ch18.html',
  sub:'무서운 상황에서 도망치면 불안이 바로 내려가 회피가 보상을 받습니다. 안전한 상황에 머물면 불안은 정점을 지나 저절로 내려가고, 회기를 거듭할수록 정점이 낮아집니다.',
  fx:[{w:1,f:'회피 → 안도 → 회피 강화',n:'두려움은 그대로 남는다(부적 강화)'},{w:1,f:'회기 안 습관화',n:'머물수록 불안이 내려간다'},{w:1,f:'회기 사이 학습',n:'다음 회기의 정점이 낮아진다'},{w:1,f:'불안 위계 · 체계적 둔감화(울프)',n:'쉬운 장면부터 한 칸씩'}],
  pts:['도망치면 불안이 <em>바로</em> 내려가므로 뇌는 ‘피해서 살았다’고 배웁니다. 그래서 피할수록 두려움이 유지됩니다.',
    '노출은 <em>합의한 순서대로, 안전하게</em> 다가갑니다. 머무는 동안 ‘생각보다 견딜 만하고 위험하지 않다’를 새로 배웁니다.',
    '함정: 노출은 무작정 들이미는 것이 아니고, 불안이 매번 0까지 내려가야만 효과가 있는 것도 아닙니다.'],
  dur:17,still:16.4,
  draw(c,t){
    // 왼쪽: 회피
    const lx=s=>70+s*36,ly=a=>370-a*2.5;
    const ep=(s,s0,pk)=>{const u=s-s0;if(u<0)return 15;if(u<2.6)return 15+(pk-15)*Math.pow(u/2.6,1.6);if(u<3.3)return pk-(pk-15)*ease((u-2.6)/.7);return 15;};
    const av=s=>s<5?ep(s,.4,85):ep(s,5.6,88),se=10*seg(t,.6,5);
    al(c,fin(t,.2,.5),()=>{K(c,'피하면 — 잠깐 편하고, 다음에도 그대로',250,74,{size:16,w:700,color:PE_P});PE_ax(c,70,370,360,250,'시간','불안');
      K(c,'첫날',lx(3),388,{size:12.5,color:C.dim});K(c,'다음 날',lx(8.2),388,{size:12.5,color:C.dim});});
    PE_fn(c,x=>ly(av((x-70)/36)),70,lx(se),PE_P,3);
    al(c,fin(t,1.4,.4),()=>T(c,'다가갈수록 불안 ↑',80,205,{size:13.5,color:C.muted}));
    al(c,fin(t,2.4,.4),()=>{T(c,'도망친다 → 바로 안도',192,140,{size:13.5,w:600,color:PE_P});T(c,'= 부적 강화 (→ 6장)',192,162,{size:12.5,color:C.muted});});
    al(c,fin(t,4.6,.4),()=>K(c,'다음 날에도 그대로',lx(8.2),116,{size:13.5,w:600,color:PE_P}));
    // 오른쪽: 머물기(노출)
    const rx=m=>530+m*380/60,ry=a=>370-a*2.5,PK=[85,62,42],SC=[PE_P,PE_Y,PE_G],T0=[5.4,8.2,10.2],TD=[2.6,1.8,1.8];
    const sc=(m,P)=>m<6?12+(P-12)*Math.sin(m/6*Math.PI/2):12+(P-12)*Math.exp(-(m-6)/16);
    al(c,fin(t,5,.5),()=>{K(c,'머물면 — 불안이 저절로 내려간다',720,74,{size:16,w:700,color:PE_G});PE_ax(c,530,370,380,250,'시간(분)','불안');[0,20,40].forEach(m=>K(c,String(m),rx(m),388,{size:12.5,color:C.dim}));});
    PK.forEach((P,k)=>{const me=60*seg(t,T0[k],T0[k]+TD[k]);PE_fn(c,x=>ry(sc((x-530)*60/380,P)),530,rx(me),SC[k],3);
      al(c,fin(t,T0[k],.4),()=>{poly(c,[[780,132+k*24],[806,132+k*24]],SC[k],3);T(c,(k+1)+'회기',814,132+k*24,{size:13.5,color:C.text});});});
    al(c,fin(t,7.4,.4),()=>T(c,'회기 안: 머물수록 내려간다',636,205,{size:13.5,w:600,color:PE_P}));
    al(c,fin(t,11.6,.5),()=>{arw(c,552,168,552,258,C.text,2,8);T(c,'회기마다 정점 ↓',585,150,{size:13.5,w:600,color:PE_G});});
    // 불안 위계
    al(c,fin(t,12.6,.5),()=>K(c,'불안 위계 — 쉬운 칸부터 한 칸씩 올라간다 (체계적 둔감화 · 점진적 노출)',480,432,{size:14,w:600}));
    const ws=PE_LAD.map(s=>kw(c,s,13.5,600)+26),gap=34,tot=ws.reduce((a,b)=>a+b,0)+gap*(ws.length-1);let x=480-tot/2;
    PE_LAD.forEach((s,i)=>{const on=fin(t,13+i*.45,.35),cxp=x+ws[i]/2;if(i)arw(c,x-gap+4,476,x-4,476,on>.5?PE_G:C.dim,2,7,fin(t,12.6,.5));
      al(c,fin(t,12.6,.5),()=>pill(c,s,cxp,476,PE_G,on,13.5));x+=ws[i]+gap;});
    al(c,fin(t,15,.5),()=>K(c,'불안이 꼭 0까지 내려가야 하는 것은 아니다 — ‘견딜 수 있고 안전하다’를 새로 배우는 것이 핵심',480,516,{size:13.5,color:C.muted}));
  }});

/* ───────── 18장 ② ABC 모델 ───────── */
const PE_ABC=[[180,'친구가 복도에서','내 인사를 안 받았다',PE_Y],[480,'“날 싫어하나 봐.”','“난 늘 이런 식이야.”',PE_P],[780,'우울 · 창피함','연락을 끊는다',PE_P]];
S.push({u:4,ch:'심리치료',title:'ABC — 사건이 아니라 해석이 감정을 만든다',file:'ch18.html',
  sub:'같은 일(A)을 겪어도 그 일을 어떻게 해석하느냐(B)에 따라 감정과 행동(C)이 달라집니다. 해석을 증거 앞에 세워 따져 묻고(D) 새 해석(E)을 세우면 결과도 바뀝니다.',
  fx:[{w:1,f:'A 사건 → B 믿음 → C 결과',n:'엘리스의 ABC 모델(REBT)'},{w:1,f:'D 반박',n:'증거는? 다른 설명은? 친구라면 뭐라 할까?'},{w:1,f:'E 새 해석',n:'더 현실적이고 쓸모 있는 생각'},{w:1,f:'자동적 사고(벡)',n:'저절로 떠올라 사실처럼 느껴지는 생각'}],
  pts:['우리는 보통 ‘A 때문에 C’라고 느끼지만, 실제로 C를 만드는 것은 사이의 <em>B(해석)</em>입니다. A는 바꾸기 어려워도 B는 점검할 수 있습니다.',
    '반박은 생각을 <em>가설</em>로 보고 증거를 모으는 일입니다. “친구가 나라면 뭐라고 해 줄까?”가 좋은 출발점입니다.',
    '함정: 인지치료의 목표는 ‘무조건 좋게 생각하기’가 아니라 <em>정확하게 생각하기</em>입니다. 진짜 문제라면 해결 행동으로 이어집니다.'],
  dur:17,still:16.4,
  draw(c,t){
    const bx=(x,y,col,on,l1,l2,o={})=>al(c,o.a??1,()=>{rr(c,x-120,y-36,240,72,12,ra(col,.04+.12*on),on>.5?col:C.line,on>.5?2:1.5);
      if(o.dash)poly(c,[[x-120,y-36],[x+120,y-36],[x+120,y+36],[x-120,y+36]],ra(col,.6),1.5,{dash:[5,5],close:true});
      K(c,l1,x,y-12,{size:15,w:600,color:on>.5?C.text:C.muted});K(c,l2,x,y+13,{size:15,w:600,color:on>.5?C.text:C.muted});});
    const y1=150,y2=355,bOn=fin(t,3.8,.5);
    // 머리글
    [['A  사건',180,PE_Y,.5],['B  믿음 · 해석',480,PE_P,3.8],['C  결과 — 감정 · 행동',780,PE_B,1.4]].forEach(([s,x,col,ta])=>al(c,fin(t,ta,.4),()=>K(c,s,x,96,{size:15.5,w:700,color:col})));
    // 1줄: A → (B) → C
    bx(180,y1,PE_Y,1,PE_ABC[0][1],PE_ABC[0][2],{a:fin(t,.5,.5)});
    bx(780,y1,PE_P,1,PE_ABC[2][1],PE_ABC[2][2],{a:fin(t,1.4,.5)});
    const nv=fin(t,1.6,.5)*(1-fin(t,3.8,.5));   // 흔한 착각: A가 곧 C
    if(nv>0){arw(c,304,y1,654,y1,C.muted,2,9,nv);al(c,nv,()=>K(c,'사건이 감정을 만든다?',480,y1-20,{size:14,color:C.muted}));crs(c,480,y1+4,11,C.pos,nv*fin(t,3,.4));}
    if(bOn>0){bx(480,y1,PE_P,1,PE_ABC[1][1],PE_ABC[1][2],{a:bOn});arw(c,304,y1,354,y1,PE_Y,2.5,9,bOn);arw(c,604,y1,654,y1,PE_P,2.5,9,bOn);}
    al(c,fin(t,4.6,.5),()=>K(c,'흔한 착각 ‘A 때문에 C’ → 실제로는 A → B → C',480,42,{size:15,w:600}));
    // D 반박
    const dOn=fin(t,6.2,.5);
    al(c,dOn,()=>{arw(c,480,190,480,231,PE_G,2.5,9);rr(c,380,233,200,44,12,ra(PE_G,.14),PE_G,2);K(c,'D  반박 — 따져 묻기',480,255.5,{size:15,w:700});});
    ['증거는 무엇인가?','다른 설명은 없나?','친구가 이랬다면 뭐라 해 줄까?'].forEach((s,i)=>al(c,fin(t,6.6+i*.6,.4),()=>T(c,'· '+s,610,232+i*24,{size:13.5,color:PE_G})));
    al(c,fin(t,9.6,.5),()=>{poly(c,[[180,190],[180,240]],C.dim,1.5,{dash:[4,5]});K(c,'같은 사건 그대로',180,256,{size:13,color:C.dim});poly(c,[[180,272],[180,315]],C.dim,1.5,{dash:[4,5]});});
    // 2줄: 같은 A → E 새 해석 → 새 C
    bx(180,y2,PE_Y,.3,PE_ABC[0][1],PE_ABC[0][2],{a:fin(t,9.6,.5),dash:true});
    al(c,fin(t,8.8,.5),()=>{arw(c,480,279,480,317,PE_G,2.5,9);bx(480,y2,PE_G,1,'“못 봤을 수도 있지.”','“이따 물어보자.”');K(c,'E  새 해석',480,y2+50,{size:13.5,w:700,color:PE_G});});
    al(c,fin(t,10.4,.5),()=>{arw(c,304,y2,354,y2,C.dim,2,9);arw(c,604,y2,654,y2,PE_G,2.5,9);bx(780,y2,PE_G,1,'살짝 서운함','먼저 말을 건다');K(c,'새 C',780,y2+50,{size:13.5,w:700,color:PE_G});});
    al(c,fin(t,12,.5),()=>K(c,'A는 그대로 — B 하나를 바꿨더니 C가 달라졌다',480,444,{size:16.5,w:700}));
    al(c,fin(t,13,.5),()=>K(c,'엘리스의 REBT: ‘반드시 ~해야 한다’ 같은 비합리적 신념을 따져 묻는다',480,476,{size:13.5,color:C.muted}));
    al(c,fin(t,13.8,.5),()=>K(c,'벡의 인지치료: 자동적 사고를 사실이 아닌 가설로 보고 증거로 점검한다',480,502,{size:13.5,color:C.muted}));
  }});

/* ───────── 18장 ③ SSRI 와 시냅스 ───────── */
const PE_SST=[['① 세로토닌을 내보낸다','소포가 터져 틈으로 쏟아진다',1.4],['② 수용체에 붙어 신호 전달','받는 뉴런의 활동이 바뀐다',2.6],['③ 남은 것은 다시 빨아들인다','재흡수 — 신호를 끝내고 재활용',4.6],['④ SSRI가 재흡수 통로를 막는다','선택적 세로토닌 재흡수 억제제',8.8]];
S.push({u:4,ch:'심리치료',title:'SSRI — 시냅스에서 일어나는 일',file:'ch18.html',
  sub:'세로토닌은 시냅스 틈으로 나와 수용체에 붙은 뒤 재흡수 통로로 되돌아갑니다. SSRI는 이 통로를 막아 세로토닌이 틈에 더 오래 남게 합니다. 그런데 기분이 나아지기까지는 몇 주가 걸립니다.',
  fx:[{w:1,f:'방출 → 결합 → 재흡수',n:'신호를 보내고, 끝내고, 재활용한다'},{w:1,f:'SSRI',n:'선택적 세로토닌 재흡수 억제제(예: 플루옥세틴)'},{w:1,f:'시냅스 변화는 몇 시간',n:'기분 호전은 대개 2~6주'},{w:1,f:'느린 적응',n:'수용체 조정 · 신경 가소성이 관여한다고 본다'}],
  pts:['SSRI는 세로토닌을 새로 만들지 않습니다. <em>되돌아가는 길을 막아</em> 틈에 남은 양을 늘립니다.',
    '틈의 변화는 몇 시간 안에 일어나지만 효과는 <em>몇 주 뒤</em>에 나타납니다 → 단순히 ‘모자란 것을 채운다’로는 설명이 안 됩니다.',
    '함정: 효과가 늦다고 바로 끊거나 좋아졌다고 갑자기 끊지 않습니다. 중단 증상과 재발을 막으려면 <em>의사와 함께 천천히</em> 줄입니다.'],
  dur:17,still:16.4,
  draw(c,t){
    const RX=[150,220,290,360],TX=395,VS=[[150,150],[250,160],[350,150]],blk=ease(seg(t,9.2,10.2)),st=fin(t,.2,.5);
    // 보내는 뉴런
    al(c,st,()=>{c.save();c.beginPath();c.moveTo(225,0);c.lineTo(225,52);c.quadraticCurveTo(70,58,70,135);c.lineTo(70,200);c.lineTo(430,200);c.lineTo(430,135);c.quadraticCurveTo(430,58,305,52);c.lineTo(305,0);
      c.fillStyle='#13283E';c.fill();c.strokeStyle=ra(PE_B,.8);c.lineWidth=2;c.stroke();c.restore();
      K(c,'보내는 뉴런 (시냅스 앞)',250,98,{size:13.5,color:C.muted});
      VS.forEach(([x,y],i)=>{dot(c,x,y,20,ra(PE_B,.08),{stroke:ra(PE_B,.7),lw:1.5});[[-7,-5],[6,-6],[0,7]].forEach(([dx,dy])=>dot(c,x+dx,y+dy,4,PE_Y));});
      box(c,70,280,360,112,24,'#13283E',ra(PE_B,.8),2);K(c,'받는 뉴런 (시냅스 뒤)',250,352,{size:13.5,color:C.muted});
      K(c,'시냅스 틈',38,240,{size:13,color:C.dim});
      box(c,TX-12,190,8,22,3,PE_G,null,0);box(c,TX+4,190,8,22,3,PE_G,null,0);T(c,'← 재흡수 통로',446,202,{size:13,color:PE_G,w:600});});
    // 세로토닌 알갱이
    const P=[],N=16,per=3.6,t0=1.4;
    for(let i=0;i<N;i++){let u=(t-t0)/per-i/N;if(u<0)continue;u%=1;const v=VS[i%3],rl=v[0]+(rnd(i+3)-.5)*40,j=i%4,wx=RX[j]+30*Math.sin(i*1.7);
      const wand=[clamp(wx+40*Math.sin(t*1.3+i),90,410),240+14*Math.sin(t*1.7+i*2)];let p;
      if(u<.15){const k=ease(u/.15);p=[lerp(v[0],rl,k),lerp(v[1],212,k)];}
      else if(u<.3){const k=ease((u-.15)/.15);p=[lerp(rl,RX[j],k),lerp(212,266,k)];}
      else if(u<.45)p=[RX[j],266];
      else{let q;if(u<.62){const k=ease((u-.45)/.17);q=[lerp(RX[j],wx,k),lerp(266,240,k)];}
        else if(u<.8){const k=ease((u-.62)/.18);q=[lerp(wx,TX,k),lerp(240,214,k)];}
        else{const k=ease((u-.8)/.2);q=[TX,lerp(214,180,k)];}
        p=[lerp(q[0],wand[0],blk),lerp(q[1],wand[1],blk)];}
      P.push([p[0],p[1],Math.min(1,u/.04,(1-u)/.04)]);}
    for(let i=0;i<7;i++){const a=blk*fin(t,9.6+i*.3,.4);if(a>0)P.push([100+i*45+18*Math.sin(t*1.1+i),236+16*Math.sin(t*1.5+i*1.3),a]);}
    P.forEach(([x,y,a])=>dot(c,x,y,5,PE_Y,{glow:8,alpha:a*st}));
    // 수용체
    al(c,st,()=>RX.forEach(x=>{const on=P.some(([px,py])=>Math.abs(px-x)<14&&Math.abs(py-266)<14);
      poly(c,[[x-11,262],[x-11,281],[x+11,281],[x+11,262]],on?PE_P:ra(PE_P,.6),3,{fill:on?ra(PE_P,.45):null});}));
    // SSRI 마개
    const fl=ease(seg(t,8.4,9.3));
    if(fl>0){const x=lerp(760,TX,fl),y=lerp(470,201,fl);rr(c,x-24,y-12,48,24,8,ra(PE_P,.85),PE_P,1.5);K(c,'SSRI',x,y+.5,{size:12.5,w:700,color:'#0B1522'});}
    // 오른쪽 단계
    PE_SST.forEach(([a,b,ta],i)=>{const on=fin(t,ta,.5),y=82+i*64,col=i===3?PE_P:PE_B;
      al(c,.3+.7*on,()=>{rr(c,575,y-27,355,54,10,ra(col,.04+.1*on),on>.5?col:C.line,1.5);T(c,a,591,y-9,{size:15,w:700,color:on>.5?C.text:C.muted});T(c,b,591,y+13,{size:13,color:C.muted});});});
    al(c,fin(t,2,.5),()=>{T(c,'틈에 남은 세로토닌',591,350,{size:13.5,color:C.muted});bar(c,591,364,320,14,.34+.5*blk,PE_Y);});
    // 시간 비교
    al(c,fin(t,12.2,.5),()=>{const g=ease(seg(t,12.4,14.2));T(c,'시냅스 변화',60,438,{size:14,w:600});box(c,190,431,60*Math.min(1,g*5),14,7,PE_B,null,0);T(c,'몇 시간 안',262,438,{size:13.5,color:C.muted});
      T(c,'기분이 나아짐',60,468,{size:14,w:600});box(c,190,461,Math.max(14,330*g),14,7,PE_P,null,0);T(c,'대개 2~6주',532,468,{size:13.5,color:C.muted,alpha:fin(t,14,.4)});});
    al(c,fin(t,14.6,.5),()=>K(c,'‘모자란 것을 채운다’만으로는 설명이 안 된다 — 수용체 조정 · 신경 가소성 같은 느린 적응이 함께 일어난다고 본다',480,514,{size:13.5,color:C.text}));
  }});

/* ───────── 19장 ① 습관 고리와 자동화 ───────── */
const PE_HL=[[230,105,'신호 (cue)','식사 후 · 알림 진동'],[365,330,'행동 (routine)','휴대폰을 집는다'],[95,330,'보상 (reward)','새 소식 · 지루함 해소']];
S.push({u:4,ch:'습관과 중독',title:'습관 고리 — 반복이 자동을 만든다',file:'ch19.html',
  sub:'같은 장소 · 같은 때에 신호 → 행동 → 보상이 반복되면 연결이 굵어지고, 행동은 ‘생각해서 하는 것’에서 ‘신호만 오면 하는 것’으로 넘어갑니다. 그 속도는 사람과 행동마다 크게 다릅니다.',
  fx:[{w:1,f:'신호 → 행동 → 보상',n:'반복할수록 신호와 행동의 연결이 굵어진다'},{w:1,f:'목표 지향 → 습관',n:'통제가 배내측에서 배외측 선조체로 넘어간다'},{w:1,f:'랠리 등(2010)',n:'자동화까지 중앙값 대략 66일, 18~254일'},{w:1,f:'평가절하에도 지속',n:'결과가 시시해져도 신호만 오면 한다'}],
  pts:['습관의 핵심은 ‘자주’가 아니라 <em>자동</em>입니다. 신호가 오면 결과를 따지기 전에 행동이 시작됩니다.',
    '그래서 습관을 바꿀 때는 결심보다 <em>신호를 바꾸거나 없애는 것</em>이 잘 통합니다.',
    '함정: ‘21일이면 습관’은 근거 없는 속설입니다. 하루 빠져도 곡선은 거의 꺾이지 않으니 <em>다시 이어 가면</em> 됩니다.'],
  dur:17,still:16.4,
  draw(c,t){
    const day=130*seg(t,3,11),au=d=>1-Math.exp(-d/22),A=au(day),col=PE_O;
    // 고리
    const E=[[[275,135],[335,300]],[[282,330],[178,330]],[[125,300],[185,135]]];
    E.forEach(([p,q],k)=>arw(c,p[0],p[1],q[0],q[1],ra(col,.4+.6*A),2+6*A,12+4*A,fin(t,.6+k*.6+.3,.4)));
    PE_HL.forEach(([x,y,a,b],k)=>PE_node(c,x,y,165,60,col,fin(t,.6+k*.6,.4),a,b,{size:15,sc:C.muted}));
    al(c,fin(t,2.4,.4),()=>{K(c,'반복할수록',230,248,{size:13,color:C.muted});K(c,'고리가 굵어진다',230,268,{size:13,color:C.muted});});
    al(c,fin(t,3,.4),()=>K(c,'같은 때 · 같은 곳에서 반복 — '+Math.round(day)+'일째',230,398,{size:14,w:600}));
    // 자동성 곡선(랠리 등, 2010)
    const gx=d=>540+d*370/260,gy=a=>370-225*a;
    al(c,fin(t,2.6,.5),()=>{PE_ax(c,540,370,370,250,'날짜(일)','자동성 — 얼마나 저절로 하나');K(c,'0',540,388,{size:12.5,color:C.dim});
      K(c,'21',gx(21),388,{size:12.5,color:C.pos,w:700});K(c,'‘21일’은 속설',gx(21),408,{size:12.5,color:C.pos});});
    PE_fn(c,x=>gy(au((x-540)*260/370)),540,gx(day+130*seg(t,11,12)),col,3.2);
    if(t<11)dot(c,gx(day),gy(A),6,col,{glow:12});
    al(c,fin(t,6.6,.4),()=>{poly(c,[[gx(66),gy(au(66))],[gx(66),370]],ra(col,.7),1.5,{dash:[4,4]});dot(c,gx(66),gy(au(66)),5,col);K(c,'66',gx(66),388,{size:12.5,color:col,w:700});});
    const fs=fin(t,11.6,.6);
    al(c,fs,()=>{PE_fn(c,x=>gy(1-Math.exp(-(x-540)*260/370/6)),540,910,PE_B,2.2);PE_fn(c,x=>gy(1-Math.exp(-(x-540)*260/370/85)),540,910,PE_PU,2.2);});
    const LG=[[PE_B,'물 한 컵 마시기 — 빨리',fs],[col,'중앙값 — 66일에 95%',fin(t,6.6,.4)],[PE_PU,'윗몸일으키기 50번 — 느림',fs]];
    LG.forEach(([cl,s,a],i)=>al(c,a,()=>{poly(c,[[712,262+i*28],[736,262+i*28]],cl,3);T(c,s,744,262+i*28,{size:13.5});}));
    al(c,fin(t,12.4,.4),()=>T(c,'같은 연구 안에서도 18~254일',712,346,{size:13,color:C.muted}));
    // 목표 지향 → 습관
    al(c,fin(t,4,.5),()=>{T(c,'생각해서 한다 — 목표 지향',150,444,{size:14,w:700});T(c,'신호만 오면 한다 — 습관',810,444,{size:14,w:700,color:col,align:'right'});
      bar(c,150,462,660,12,A,ra(col,.55));dot(c,150+660*A,468,9,col,{glow:12});
      T(c,'결과를 따진다 · 전전두엽 + 배내측 선조체',150,492,{size:12.5,color:C.muted});T(c,'결과와 상관없이 · 배외측 선조체(기저핵)',810,492,{size:12.5,color:C.muted,align:'right'});});
    al(c,fin(t,13.4,.5),()=>K(c,'그래서 결과가 시시해져도 계속한다 — 극장에선 눅눅한 팝콘도 먹는다 (닐 등, 2011)',480,520,{size:13.5,color:C.text}));
  }});

/* ───────── 19장 ② 보상 예측 오류 ───────── */
const PE_RW=[['① 처음','예상 못 한 주스',0,'＋ 오차','예상보다 좋다',PE_G,'주스가 올 줄 몰랐다 → 주스에 발화'],
  ['② 배운 뒤','불빛 → 주스',1,'0','예상대로다',C.muted,'반응이 주스에서 불빛으로 옮겨 갔다'],
  ['③ 배운 뒤','불빛 → 주스 없음',2,'− 오차','예상보다 나쁘다',PE_P,'주스가 와야 할 때 안 오자 발화가 끊겼다']];
S.push({u:4,ch:'습관과 중독',title:'보상 예측 오류 — 슐츠의 원숭이',file:'ch19.html',
  sub:'도파민 뉴런은 보상 자체가 아니라 ‘예상과의 차이’에 반응합니다. 예상 못 한 주스에 터지던 발화가 학습 뒤에는 주스를 알리는 불빛으로 옮겨 가고, 예고된 주스가 안 오면 발화가 끊깁니다.',
  fx:[{w:1,f:'보상 예측 오류',n:'실제 보상 − 예상한 보상'},{w:1,f:'＋ 오차 → 발화 ↑',n:'예상보다 좋다 → 그 신호 · 행동을 더 배운다'},{w:1,f:'0 → 변화 없음 · − 오차 → 발화 ↓',n:'예상대로 / 예상보다 나쁘다'},{w:1,f:'중변연계 경로',n:'복측 피개 영역(VTA) → 측좌핵'}],
  pts:['같은 주스인데 ①에서는 반응하고 ②에서는 반응하지 않습니다. 도파민은 <em>‘좋다’가 아니라 ‘예상보다 좋다’</em>를 알립니다.',
    '학습이 끝나면 반응이 <em>보상을 예고하는 신호</em>(불빛 · 알림음 · 로고)로 옮겨 갑니다. 그래서 신호만 봐도 끌립니다.',
    '함정: 도파민은 ‘쾌락 물질’이 아닙니다. 쾌감(좋아함)보다 <em>예측과 원함</em>에 가깝습니다.'],
  dur:17,still:16.4,
  draw(c,t){
    const LX=380,JX=580,YC=[128,272,416],T0=[.6,4.6,8.6];
    al(c,fin(t,.2,.5),()=>K(c,'도파민 뉴런의 발화 — 원숭이 실험 (슐츠, 1990년대)',480,30,{size:13.5,color:C.muted}));
    PE_RW.forEach(([n,s,r,f1,f2,fc,note],i)=>{const yc=YC[i],t0=T0[i],on=fin(t,t0,.5);if(on<=0)return;
      al(c,on,()=>{
        rr(c,30,yc-38,200,76,12,ra(PE_O,.08),ra(PE_O,.7),1.5);K(c,n,130,yc-12,{size:15.5,w:700});K(c,s,130,yc+14,{size:13.5,color:PE_O});
        if(r>0){dot(c,LX,yc-48,8,PE_Y,{glow:12});for(let k=0;k<8;k++){const a=k*TAU/8;poly(c,[[LX+Math.cos(a)*11,yc-48+Math.sin(a)*11],[LX+Math.cos(a)*15,yc-48+Math.sin(a)*15]],PE_Y,1.5);}
          T(c,'불빛',LX+22,yc-48,{size:12.5,color:PE_Y});poly(c,[[LX,yc-34],[LX,yc+32]],ra(PE_Y,.4),1.2,{dash:[3,4]});}
        c.save();c.beginPath();c.moveTo(JX,yc-58);c.quadraticCurveTo(JX+9,yc-46,JX+8,yc-42);c.arc(JX,yc-42,8,0,Math.PI);c.quadraticCurveTo(JX-9,yc-46,JX,yc-58);
        if(r<2){c.fillStyle=PE_B;c.fill();}else{c.setLineDash([3,3]);c.strokeStyle=PE_B;c.lineWidth=1.5;c.stroke();}c.restore();
        T(c,r<2?'주스':'주스 없음',JX+16,yc-46,{size:12.5,color:PE_B});poly(c,[[JX,yc-30],[JX,yc+32]],ra(PE_B,.4),1.2,{dash:[3,4]});
        poly(c,[[260,yc+18],[700,yc+18]],ra(C.dim,.5),1,{dash:[2,4]});});
      const xe=lerp(260,700,seg(t,t0+.3,t0+2.9)),bump=(x,x0)=>46*Math.exp(-(((x-x0-12)/9)**2)),dip=x=>16*clamp(Math.min((x-JX-4)/8,(JX+48-x)/8));
      const f=x=>{const nz=(rnd(Math.floor(x/5)+i*97)-.5)*7;let v=nz;if(r===0)v+=bump(x,JX);else{v+=bump(x,LX);if(r===2&&x>JX)v=v*(1-dip(x)/16)-dip(x);}return yc+18-v;};
      PE_fn(c,f,260,xe,PE_O,2.2);
      al(c,fin(t,t0+2.9,.4),()=>{K(c,note,480,yc+48,{size:13,color:C.muted});rr(c,730,yc-34,200,68,12,ra(fc,.1),fc,1.5);K(c,f1,830,yc-9,{size:20,w:700,color:fc});K(c,f2,830,yc+17,{size:13.5});});});
    al(c,fin(t,12.8,.5),()=>K(c,'도파민 = ‘좋다’가 아니라 ‘예상과의 차이(보상 예측 오류)’ → 무엇이 보상을 예고하는지 배운다',480,512,{size:14.5,w:600}));
  }});

/* ───────── 19장 ③ 내성과 금단 ───────── */
const PE_DX=[150,300,450,600,750],PE_DA=[120,95,75,60,50],PE_DB=[18,30,42,52,60];
function PE_dose(x){const g=u=>u<=0?0:(u/18)*Math.exp(1-u/18),h=u=>u<=0?0:Math.pow(u/80,2)*Math.exp(2*(1-u/80));
  let y=250;PE_DX.forEach((d,k)=>{y-=PE_DA[k]*g(x-d)-PE_DB[k]*h(x-d);y+=6*clamp((x-d)/150);});return y;}
S.push({u:4,ch:'습관과 중독',title:'내성과 금단 — 같은 양, 줄어드는 효과',file:'ch19.html',
  sub:'물질을 쓰면 기분이 오르고(a 과정), 몸은 그 반대 방향으로 맞서는 반응(b 과정)을 키웁니다. 같은 양을 거듭 쓰면 오르는 폭은 줄고(내성) 가라앉는 폭은 깊어집니다(금단).',
  fx:[{w:1,f:'대립 과정 이론(솔로몬, 1974)',n:'a 과정(효과) 뒤에 b 과정(반대 반응)'},{w:1,f:'내성',n:'같은 양에 효과가 줄어 더 많이 쓰게 된다'},{w:1,f:'금단',n:'끊으면 반대 방향의 괴로운 상태'},{w:1,f:'조건화된 내성(시겔)',n:'익숙한 장소 · 도구가 대비 반응을 부른다'}],
  pts:['반복할수록 b 과정이 커집니다 → 같은 양에 <em>덜 좋아지고</em>(내성), 끊으면 <em>더 나빠집니다</em>(금단).',
    '결국 ‘좋아지려고’가 아니라 <em>‘나빠지지 않으려고’</em> 쓰게 됩니다. 불쾌함을 없애는 부적 강화가 사용을 붙잡습니다.',
    '함정: 내성은 의지의 문제가 아니라 몸의 적응입니다. 술 · 항불안제(벤조디아제핀)처럼 <em>금단이 위험한 물질</em>은 혼자 갑자기 끊지 말고 의료 도움을 받습니다.'],
  dur:17,still:16.4,
  draw(c,t){
    const xe=lerp(80,900,seg(t,.8,11.8));
    al(c,fin(t,.2,.5),()=>{K(c,'같은 양을 거듭 쓰면 — 대립 과정 이론 (솔로몬, 1974)',480,40,{size:13.5,color:C.muted});PE_ax(c,80,400,820,305,'시간 →','기분 · 상태');
      poly(c,[[80,250],[900,250]],C.dim,1.5,{dash:[6,6]});T(c,'평소',88,236,{size:13,color:C.muted});});
    PE_fn(c,PE_dose,80,xe,PE_O,3);
    PE_DX.forEach((d,k)=>{const on=xe>d?1:0;if(!on)return;arw(c,d,426,d,408,PE_O,2,7);pill(c,'같은 양',d,442,PE_O,1,12.5);});
    const lab=(x,s,dy,col,cxp,th)=>{if(xe<th)return;al(c,clamp((xe-th)/40),()=>K(c,s,cxp??x,PE_dose(x)+dy,{size:13.5,w:600,color:col}));};
    lab(PE_DX[0]+18,'처음: 크게 좋아진다',-22,C.text,null,200);
    lab(PE_DX[0]+100,'조금 가라앉는다',26,C.muted,null,270);
    lab(PE_DX[3]+18,'같은 양인데 덜 좋아진다 → 내성',-24,PE_Y,null,650);
    lab(PE_DX[4]+100,'더 깊고 길게 가라앉는다 → 금단',30,PE_B,790,830);
    al(c,fin(t,12.4,.5),()=>K(c,'좋아지려고 쓰던 것이 → 나빠지지 않으려고 쓰는 것이 된다 (부적 강화 → 6장)',480,482,{size:14.5,w:600}));
    al(c,fin(t,13.6,.5),()=>K(c,'익숙한 장소 · 도구가 몸의 대비 반응을 미리 부른다 → 낯선 곳에서는 같은 양이 더 위험하다 (조건화된 내성)',480,512,{size:13.5,color:C.muted}));
  }});

/* ───────── 20장 ① 쾌락 적응 ───────── */
S.push({u:4,ch:'긍정심리학',title:'쾌락 적응 — 큰 일 뒤에 돌아오는 행복',file:'ch20.html',
  sub:'복권 당첨 같은 큰 기쁨도, 사고 같은 큰 불행도 시간이 지나면 행복감이 평소 수준 쪽으로 돌아옵니다. 다만 돌아오는 정도는 사건과 사람에 따라 다르고, 늘 완전히 돌아오지는 않습니다.',
  fx:[{w:1,f:'쾌락 적응',n:'좋은 일 · 나쁜 일 모두에 익숙해진다'},{w:1,f:'쾌락 쳇바퀴',n:'기준이 따라 올라 더 많이 원하게 된다'},{w:1,f:'충격 편향(정서 예측)',n:'감정이 얼마나 오래갈지 과대평가한다'},{w:1,f:'설정점은 고정이 아니다',n:'장애 · 실직 뒤 다 돌아오지 않는 경우도'}],
  pts:['새 물건의 기쁨이 금방 식는 이유: 뇌는 <em>변화</em>에 크게 반응하고, 그대로인 것에는 점점 덜 반응합니다.',
    '우리는 사건 뒤 감정이 <em>얼마나 오래갈지</em> 크게 잘못 예측합니다. 좋은 일도 나쁜 일도 생각보다 빨리 옅어집니다.',
    '함정: ‘무슨 일이 있어도 결국 다 돌아온다’도 과장입니다. 장기 추적 연구에서는 <em>완전히 회복하지 않는 사람</em>도 많았습니다.'],
  dur:17,still:16.4,
  draw(c,t){
    const X=yr=>90+(yr+1)*133.3,Y=s=>390-(s-2)*35,yrOf=x=>(x-90)/133.3-1;
    const lot=yr=>yr<0?7:7+2.2*Math.exp(-yr/.6),pre=yr=>yr<0?7:7+2.2*Math.exp(-yr/6),acc=yr=>yr<0?7:7-3.4*Math.exp(-yr/1.2)-.9*(1-Math.exp(-yr/1.2));
    al(c,fin(t,.2,.5),()=>{PE_ax(c,90,390,800,280,'시간','삶의 만족');['−1년','사건','1년','2년','3년','4년'].forEach((s,i)=>K(c,s,X(i-1),410,{size:12.5,color:i===1?C.text:C.dim}));
      poly(c,[[X(0),110],[X(0),390]],C.dim,1.2,{dash:[3,5]});poly(c,[[90,Y(7)],[890,Y(7)]],ra('#E6EDF5',.35),1.5,{dash:[6,6]});T(c,'평소 수준',95,Y(7)-12,{size:13,color:C.muted});});
    const f=fn=>x=>{const yr=yrOf(x);return Y(yr>=0&&yr<.02?fn(0):fn(yr));};
    PE_fn(c,f(pre),X(0),lerp(X(0),890,seg(t,2.6,5)),ra(PE_Y,.8),2,{dash:[7,6]});
    PE_fn(c,f(lot),90,lerp(90,890,seg(t,1.2,5)),PE_Y,3);
    PE_fn(c,f(acc),90,lerp(90,890,seg(t,5.4,9)),PE_B,3);
    al(c,fin(t,1.8,.4),()=>T(c,'복권 당첨',240,124,{size:14,w:700,color:PE_Y}));
    al(c,fin(t,3.6,.4),()=>T(c,'예상: 오래 행복할 것',700,150,{size:13.5,color:PE_Y}));
    al(c,fin(t,4.6,.4),()=>T(c,'실제: 1~2년이면 평소 근처',430,192,{size:13.5,w:600,color:C.text}));
    al(c,fin(t,6,.4),()=>T(c,'큰 사고 · 장애',245,352,{size:14,w:700,color:PE_B}));
    al(c,fin(t,9.4,.4),()=>{T(c,'부분 회복 —',690,280,{size:13.5,w:600,color:PE_B});T(c,'완전히 돌아오지 않기도 한다',690,300,{size:13.5,color:PE_B});});
    al(c,fin(t,10.8,.5),()=>K(c,'브릭먼(1978): 복권 당첨자는 보통 사람보다 뚜렷이 더 행복하지 않았다 — 다만 표본이 작고 한 번만 잰 연구',480,448,{size:13.5,color:C.muted}));
    al(c,fin(t,12,.5),()=>K(c,'장기 추적 연구: 장애 · 실직 뒤에는 평소 수준으로 다 돌아오지 않는 사람도 많다 — 설정점은 고정이 아니다',480,478,{size:13.5,color:C.muted}));
    al(c,fin(t,13.4,.5),()=>K(c,'적응을 늦추는 법: 변화 주기 · 음미 · 감사 · 물건보다 경험에 쓰기',480,510,{size:15,w:600,color:PE_G}));
  }});

/* ───────── 20장 ② 몰입 채널 ───────── */
const PE_FC=[[2.4,'A1 — 테니스를 처음 배운다','공을 넘기기만 해도 빠져든다 → 몰입'],[4.5,'A2 — 실력이 늘었는데 같은 연습만','쉬워서 지루하다'],[7,'A4 — 더 센 상대를 찾는다','도전을 올리자 다시 몰입'],
  [9.5,'A3 — 처음부터 너무 센 상대','실력보다 도전이 커서 불안하다'],[11,'A3 → A4 — 연습해서 실력을 키운다','다시 몰입 채널로'],[13.5,'몰입 → 성장','실력이 크면 도전을 올리고, 도전이 크면 실력을 키운다']];
S.push({u:4,ch:'긍정심리학',title:'몰입 채널 — 도전과 실력의 균형',file:'ch20.html',
  sub:'도전이 실력보다 크면 불안, 실력이 도전보다 크면 지루함, 둘이 맞물리면 몰입입니다. 테니스를 배우는 사람이 지루함과 불안을 오가며 한 단계 높은 몰입으로 올라가는 길을 따라갑니다.',
  fx:[{w:1,f:'몰입(flow, 칙센트미하이)',n:'시간 가는 줄 모르는 깊은 집중'},{w:1,f:'도전 > 실력 → 불안',n:'실력을 키우면 다시 채널로'},{w:1,f:'실력 > 도전 → 지루함',n:'도전을 올리면 다시 채널로'},{w:1,f:'조건',n:'분명한 목표 · 즉각적 피드백 · 균형'}],
  pts:['몰입은 쉬운 일에서 오지 않습니다. <em>지금 실력으로 겨우 해낼 만한</em> 도전에서 옵니다.',
    '실력은 계속 늘기 때문에 같은 자리에 머물면 지루해집니다 → 몰입을 유지하려면 <em>조금씩 더 어려운 쪽</em>으로 가야 하고, 그것이 성장입니다.',
    '함정: 도전과 실력이 <em>둘 다 낮으면</em> 몰입이 아니라 무관심에 가깝다고 보는 후기 모형도 있습니다. 몰입은 게임 · 도박에서도 일어나 늘 좋은 것만은 아닙니다.'],
  dur:17,still:16.4,
  draw(c,t){
    const X=s=>90+400*s,Y=v=>460-380*v,P=(s,v)=>[X(s),Y(v)],A1=[.15,.15],A2=[.55,.15],A3=[.15,.55],A4=[.55,.55];
    al(c,fin(t,.2,.5),()=>{
      poly(c,[P(0,.13),P(.87,1),P(0,1)],null,0,{close:true,fill:ra(PE_P,.12)});poly(c,[P(.13,0),P(1,0),P(1,.87)],null,0,{close:true,fill:ra(PE_B,.12)});
      poly(c,[P(0,0),P(.13,0),P(1,.87),P(1,1),P(.87,1),P(0,.13)],ra(PE_G,.7),1.5,{close:true,fill:ra(PE_G,.16)});
      PE_ax(c,90,460,400,380,'실력 →','도전(난이도) ↑');});
    al(c,fin(t,1.2,.5),()=>{K(c,'불안',X(.22),Y(.8),{size:18,w:700,color:PE_P});K(c,'도전 > 실력',X(.22),Y(.8)+22,{size:12.5,color:C.muted});
      K(c,'지루함',X(.78),Y(.2),{size:18,w:700,color:PE_B});K(c,'실력 > 도전',X(.78),Y(.2)+22,{size:12.5,color:C.muted});
      K(c,'몰입 채널',X(.72),Y(.72),{size:16,w:700,color:PE_G});});
    const mv=(a,b,t0,t1,dash,col)=>{const k=ease(seg(t,t0,t1));if(k<=0)return null;const p=P(...a),q=P(...b),e=[lerp(p[0],q[0],k),lerp(p[1],q[1],k)];
      const L=Math.hypot(e[0]-p[0],e[1]-p[1]);if(L>16){if(dash){const ux=(e[0]-p[0])/L,uy=(e[1]-p[1])/L;poly(c,[p,[e[0]-ux*8,e[1]-uy*8]],col,2.5,{dash:[7,6]});arw(c,e[0]-ux*14,e[1]-uy*14,e[0],e[1],col,2.5,10);}else arw(c,p[0],p[1],e[0],e[1],col,2.5,10);}return k<1?e:null;};
    const tk=[mv(A1,A2,4.5,6,0,PE_Y),mv(A2,A4,7,8.5,0,PE_Y),mv(A1,A3,9.5,10.5,1,PE_PU),mv(A3,A4,11,12.5,1,PE_PU)].filter(Boolean);
    [[A1,'A1',2.4],[A2,'A2',5.6],[A4,'A4',8.2],[A3,'A3',10.2]].forEach(([p,s,ta])=>al(c,fin(t,ta,.4),()=>{const [x,y]=P(...p);dot(c,x,y,7,'#0B1522',{stroke:C.text,lw:2.5});T(c,s,x+12,y-14,{size:13.5,w:700});}));
    tk.forEach(([x,y])=>dot(c,x,y,7,PE_Y,{glow:14}));
    // 설명 상자
    rr(c,540,80,390,110,12,'#0E1B2A',C.line,1.5);
    PE_FC.forEach(([ta,a,b],i)=>{const te=i<PE_FC.length-1?PE_FC[i+1][0]:99,a1=win(t,ta,te,.3);if(a1>0)al(c,a1,()=>{K(c,a,735,118,{size:16,w:700,color:i===5?PE_G:C.text});K(c,b,735,152,{size:14,color:C.muted});});});
    al(c,fin(t,12.6,.5),()=>{rr(c,540,214,390,180,12,ra(PE_G,.06),ra(PE_G,.6),1.5);T(c,'몰입의 조건 (칙센트미하이)',560,242,{size:15,w:700,color:PE_G});
      ['분명한 목표','즉각적인 피드백','도전과 실력이 맞물림 (실력보다 조금 높게)'].forEach((s,i)=>{chk(c,570,276+i*28,6,PE_G);T(c,s,588,276+i*28,{size:14});});
      T(c,'몰입하면: 시간 감각이 바뀌고 자의식이 사라진다',560,368,{size:13.5,color:C.muted});});
    al(c,fin(t,13.6,.5),()=>{T(c,'둘 다 낮으면 몰입보다 무관심 (후기 모형)',560,424,{size:13,color:C.muted});T(c,'연구 방법: 하루 여러 번 호출해 그 순간을 기록(경험 표집)',560,450,{size:13,color:C.muted});});
    al(c,fin(t,14.4,.5),()=>K(c,'몰입은 쉬운 일이 아니라 ‘겨우 해낼 만한’ 일에서 온다',735,500,{size:14.5,w:600}));
  }});

/* ───────── 20장 ③ 설명 양식 ───────── */
const PE_EX=[['영속성','언제나 ↔ 이번만','“난 원래 머리가 나빠.”','언제나 그럴 것 (영구적)','“이번엔 준비가 부족했어.”','이번만 그렇다 (일시적)'],
  ['만연성','전부 ↔ 이것만','“난 뭘 해도 안 돼.”','삶 전체로 번진다 (전반적)','“이 단원이 약했어.”','이 일에만 해당 (특정적)'],
  ['개인화','내 탓 ↔ 상황 탓','“다 내 탓이야.”','전부 나 때문 (내부)','“문제가 유난히 어려웠어.”','상황의 몫도 본다 (외부)']];
S.push({u:4,ch:'긍정심리학',title:'설명 양식 — 낙관과 비관의 세 갈래',file:'ch20.html',
  sub:'같은 나쁜 일도 ‘언제나 · 모든 일에서 · 다 내 탓’으로 설명하면 무력감으로, ‘이번만 · 이 일만 · 상황도 있다’로 설명하면 다시 시도하는 쪽으로 이어집니다.',
  fx:[{w:1,f:'영속성',n:'언제나 그렇다 ↔ 이번만 그렇다'},{w:1,f:'만연성',n:'모든 일이 그렇다 ↔ 이 일만 그렇다'},{w:1,f:'개인화',n:'다 내 탓 ↔ 상황의 몫도 있다'},{w:1,f:'학습된 낙관성(셀리그만)',n:'설명 방식은 연습으로 바꿀 수 있다'}],
  pts:['비관적 설명은 나쁜 일을 <em>영속적 · 전반적 · 내 탓</em>으로 봅니다 → “해도 소용없다”는 학습된 무력감으로 이어집니다(→ 17장).',
    '낙관적인 사람은 좋은 일은 반대로 <em>늘 · 여러 일에 · 내 덕</em>으로 설명하는 경향이 있습니다.',
    '함정: 낙관은 현실 부정이나 남 탓이 아닙니다. <em>고칠 수 있는 원인을 정확히 찾는 것</em>이 핵심이고, 내 몫은 인정합니다.'],
  dur:17,still:16.4,
  draw(c,t){
    const YR=[150,245,340];
    al(c,fin(t,.3,.5),()=>pill(c,'나쁜 일: 시험을 망쳤다',480,46,PE_Y,1,16));
    al(c,fin(t,1,.5),()=>{K(c,'비관적 설명',215,98,{size:16,w:700,color:PE_P});K(c,'낙관적 설명',745,98,{size:16,w:700,color:PE_G});K(c,'세 갈래',480,98,{size:13.5,color:C.muted});});
    PE_EX.forEach(([d,ds,l1,l2,r1,r2],i)=>{const y=YR[i],a=1.5+i*2.5,kl=fin(t,a,.5),kr=fin(t,a+1,.5);
      al(c,fin(t,a-.3,.4),()=>{K(c,d,480,y-10,{size:16,w:700});K(c,ds,480,y+14,{size:13,color:C.muted});});
      al(c,kl,()=>{rr(c,40,y-33,350,66,12,ra(PE_P,.1),PE_P,1.5);K(c,l1,215,y-11,{size:16,w:600});K(c,l2,215,y+15,{size:13,color:PE_P});arw(c,402,y,392,y,PE_P,2,7);});
      al(c,kr,()=>{rr(c,570,y-33,350,66,12,ra(PE_G,.1),PE_G,1.5);K(c,r1,745,y-11,{size:16,w:600});K(c,r2,745,y+15,{size:13,color:PE_G});arw(c,558,y,568,y,PE_G,2,7);});});
    al(c,fin(t,9.4,.5),()=>{rr(c,40,398,350,44,12,ra(PE_P,.16),PE_P,2);K(c,'→ 무력감 · 포기 (학습된 무력감 → 17장)',215,420.5,{size:14.5,w:700});});
    al(c,fin(t,10.4,.5),()=>{rr(c,570,398,350,44,12,ra(PE_G,.16),PE_G,2);K(c,'→ 원인을 고쳐 다시 시도한다',745,420.5,{size:14.5,w:700});});
    al(c,fin(t,12,.5),()=>K(c,'좋은 일에는 반대로 — 낙관적인 사람은 ‘내 덕 · 늘 · 여러 일에’로 설명한다',480,470,{size:13.5,color:C.muted}));
    al(c,fin(t,13.4,.5),()=>K(c,'함정: 낙관 = 현실 부정이나 남 탓이 아니다 — 고칠 수 있는 원인을 정확히 찾는 것',480,506,{size:14.5,w:600}));
  }});
