/* 통합과학 보탠 장면(4) — 최상위 이름은 SD_ 로 시작한다. 도구는 첫 파일(intsci-scenes.js)에 있다. 빌드할 때 장 순서대로 제자리에 놓인다(build-motion sort). */
const SD_BL='#6EA8FF',SD_GR='#7BE07F',SD_HOT='#FF9A4D',SD_PK='#FF7A8A',SD_YL='#FFE38A',SD_BR='#B98B5E';
function SD_al(c,a,fn){if(a<=.02)return;c.save();c.globalAlpha*=clamp(a);fn();c.restore();}   // 투명도를 걸고 그리기
function SD_spring(c,x,y1,y2,col,n=9,w=13){const P=[[x,y1]],h=(y2-y1)/(n+1);for(let i=1;i<=n;i++)P.push([x+(i%2?w:-w),y1+h*i]);P.push([x,y2]);poly(c,P,col,2.2);}   // 용수철(지그재그)
function SD_steps(c,list,x,y,dy,k,o={}){ // 차례로 켜지는 문장 목록(k = 켜진 수, 소수 부분은 페이드)
  list.forEach((s,i)=>{const a=clamp(k-i);if(a<=.02)return;const on=k-i<1.6&&k<list.length+.5;
    SD_al(c,a,()=>T(c,s,x,y+i*dy,{size:o.size||14.5,w:on?700:500,color:on?(o.hi||C.text):(o.col||C.muted)}));});}
function SD_turb(c,x,y,r,ang,col){dot(c,x,y,r+6,null,{stroke:ra(col,.35),lw:1.5});for(let k=0;k<3;k++){const a=ang+k*TAU/3;poly(c,[[x,y],[x+Math.cos(a)*r,y+Math.sin(a)*r]],col,4);}dot(c,x,y,4,col);}   // 도는 터빈

/* ───────── Ⅲ-4a 질량과 무게 ───────── */
S.push({u:2,ch:'역학 시스템',title:'질량과 무게 — 장소가 바뀌면',file:'04-mechanics.html',
  sub:'질량 6 kg인 상자를 지구와 달에서 두 가지 저울로 잽니다. 용수철저울은 무게(중력의 크기)를, 윗접시저울은 질량을 잽니다.',
  fx:[{f:'무게 = mg',n:'질량 × 중력 가속도(단위 `N`)'},{f:'질량 `kg` · 무게 `N`',n:'단위부터 다르다'},{w:1,f:'달의 중력 ≈ 지구의 1/6 → 무게만 1/6',n:'6 `kg` × 10 = 60 `N` → 약 10 `N`'}],
  pts:['달은 지구보다 질량이 훨씬 작다 → 표면에서 당기는 중력이 약하다 → 같은 물체의 <em>무게만</em> 작아집니다. 물질의 양인 질량은 그대로입니다.','용수철저울은 늘어난 길이로 당기는 힘을 재므로 달에서 눈금이 작아집니다.','윗접시저울은 양쪽 접시의 중력을 비교합니다. 달에서는 양쪽이 똑같이 1/6로 약해지므로 <em>균형이 그대로</em>입니다.','함정: ‘달에서 질량이 1/6이 된다’는 틀린 문장입니다. 일상의 ‘몸무게 60 kg’은 사실 질량을 말한 것입니다.'],
  dur:14,still:7.2,
  draw(c,t){
    const P=[{x:30,nm:'지구',g:10,col:SD_BL,a:1,s0:.5},{x:500,nm:'달 — 중력 약 1/6',g:10/6,col:'#C9D3DD',a:fin(t,2.4,.8),s0:3}];
    P.forEach(p=>SD_al(c,p.a,()=>{
      rr(c,p.x,26,430,392,16,'rgba(255,255,255,.03)',C.line,1.4);dot(c,p.x+400,56,15,ra(p.col,.5),{stroke:p.col,lw:2});
      T(c,p.nm,p.x+22,56,{size:17,w:700,color:p.col});
      const W=6*p.g,k=ease(seg(t,p.s0,p.s0+1.4)),ext=W*2.4*k,sx=p.x+110;
      poly(c,[[sx-44,100],[sx+44,100]],C.dim,4);SD_spring(c,sx,100,128+ext,C.text);
      box(c,sx-32,128+ext,64,52,6,ra(IC[2],.3),IC[2],2);K(c,'6 kg',sx,154+ext,{size:15,w:700});
      for(let m=0;m<=60;m+=20){const yy=128+m*2.4;poly(c,[[sx+44,yy],[sx+52,yy]],C.dim,1.5);label(c,m+'',sx+68,yy,C.dim,{size:11});}
      K(c,'용수철저울',sx,352,{size:14,color:C.muted});K(c,'눈금 '+Math.round(W*k)+' N',sx,382,{size:17,w:700,color:SD_HOT});
      const bx=p.x+310,wob=.18*Math.sin(t*5)*Math.exp(-Math.max(0,t-p.s0)*1.4)*(t>p.s0?1:0),dx=Math.cos(wob)*78,dy=Math.sin(wob)*78;
      poly(c,[[bx,300],[bx,214]],C.dim,4);poly(c,[[bx-30,300],[bx+30,300]],C.dim,4);poly(c,[[bx-dx,214-dy],[bx+dx,214+dy]],C.text,3);dot(c,bx,214,5,C.text);
      [[-1,'6 kg',IC[2]],[1,'추 6 kg',SD_YL]].forEach(([s,l,col])=>{const ex=bx+s*dx,ey=214+s*dy;poly(c,[[ex,ey],[ex,ey+36]],C.dim,1.5);poly(c,[[ex-30,ey+36],[ex+30,ey+36]],C.text,3);
        box(c,ex-24,ey+6,48,28,4,ra(col,.3),col,1.5);K(c,l,ex,ey+20,{size:s<0?13:11.5,w:600});});
      K(c,'윗접시저울',bx,352,{size:14,color:C.muted});K(c,'6 kg (균형)',bx,382,{size:17,w:700,color:SD_GR});
    }));
    SD_al(c,fin(t,5,.6),()=>K(c,'질량은 어디서나 6 kg · 무게만 60 N → 약 10 N',480,456,{size:17,w:700}));
    SD_al(c,fin(t,5.8,.6),()=>K(c,'용수철저울은 무게(중력의 크기)를, 윗접시저울은 질량을 잰다',480,490,{size:14,color:C.muted}));
  }});

/* ───────── Ⅲ-6a 관성 ───────── */
S.push({u:2,ch:'역학 시스템',title:'관성 — 급정거할 때 몸이 앞으로',file:'04-mechanics.html',
  sub:'달리던 차가 갑자기 멈춥니다. 바닥과 함께 멈추지 못한 윗몸은 원래 속도로 계속 앞으로 갑니다. 안전띠는 몸을 붙잡아 차와 함께 멈추게 합니다.',
  fx:[{f:'관성',n:'운동 상태를 유지하려는 성질'},{f:'질량이 클수록 관성이 크다'},{w:1,f:'알짜힘 = 0 → 정지는 정지, 운동은 등속 직선 운동'}],
  pts:['차가 멈춘다 → 발과 바닥은 함께 멈춘다 → 윗몸에는 멈추게 하는 힘이 바로 오지 않는다 → 윗몸은 <em>원래 속도로 계속</em> 앞으로 간다.','함정: 앞으로 <em>미는 힘이 새로 생긴 것이 아닙니다.</em> 몸이 원래 운동을 이어 가는 것이 관성입니다.','급출발 때는 반대로 윗몸이 멈춰 있으려 해서 뒤로 쏠립니다.','안전띠는 몸을 붙잡아 차와 함께 멈추게 하고, 에어백은 멈추는 시간을 늘려 힘을 줄입니다.'],
  dur:13,still:7,
  draw(c,t){
    const p=Math.min(t,8.5),v=95,stop=3,cx=p<stop?50+v*p:50+v*stop;
    [[205,'안전띠 없음',SD_PK,0],[420,'안전띠 있음',SD_GR,1]].forEach(([y,nm,col,belt])=>{
      T(c,nm,30,y-138,{size:15,w:700,color:col});poly(c,[[20,y+22],[560,y+22]],C.line,3);
      const rel=p<stop?0:belt?10*Math.sin(Math.min(1,(p-stop)/.35)*Math.PI*.5)*Math.max(.4,1-(p-stop)*.6):Math.min(62,v*(p-stop));
      box(c,cx,y-80,210,84,14,ra(IC[2],.14),IC[2],2);poly(c,[[cx+180,y-80],[cx+180,y+4]],IC[2],2);
      dot(c,cx+48,y+8,15,'#1B2A3A',{stroke:C.dim,lw:3});dot(c,cx+166,y+8,15,'#1B2A3A',{stroke:C.dim,lw:3});
      box(c,cx+30,y-46,26,44,5,'#2A3B4F',C.dim,1.5);
      const hx=cx+76+rel,hy=y-58;poly(c,[[cx+72,y-12],[hx-4,hy+12]],C.text,6);dot(c,hx,hy,12,'#E6EDF5');
      if(belt)poly(c,[[cx+60,y-50],[cx+86,y-8]],SD_GR,4);
      if(p<stop)arw(c,cx+214,y-40,cx+256,y-40,C.text,3,9);
      if(p>=stop&&!belt&&rel<62)arw(c,hx+16,hy,hx+48,hy,SD_PK,3,9);
      if(p>=stop+.7&&!belt)K(c,'쾅 — 앞으로 쏠려 부딪힘',cx+110,y-104,{size:13.5,w:700,color:SD_PK});
      if(p>=stop+.7&&belt)K(c,'몸이 차와 함께 멈춤',cx+110,y-104,{size:13.5,w:700,color:SD_GR});
    });
    SD_al(c,fin(t,stop,.3),()=>K(c,'급정거!',cx+105,26,{size:15,w:700,color:SD_HOT}));
    rr(c,600,40,330,400,14,'rgba(255,255,255,.03)',C.line,1.4);T(c,'왜 앞으로 쏠리나',620,70,{size:16,w:700,color:IC[2]});
    SD_steps(c,['차가 멈춘다','발·바닥은 함께 멈춘다','윗몸에는 멈추는 힘이','바로 전달되지 않는다','윗몸은 원래 속도로 계속 간다','→ 앞으로 쏠린다 = 관성'],624,112,34,clamp((t-3.2)/.7,0,7));
    SD_al(c,fin(t,8,.6),()=>{para(c,'새로 생긴 힘이 아니다. 안전띠가 몸을 붙잡아 멈추게 한다.',624,334,280,24,{size:14,color:SD_GR,w:600});});
    SD_al(c,fin(t,8.6,.6),()=>K(c,'질량이 클수록 관성이 커서 멈추기 어렵다',765,412,{size:13,color:C.muted}));
  }});

/* ───────── Ⅲ-10a 세포 소기관의 역할 분담 ───────── */
S.push({u:2,ch:'생명 시스템',title:'세포 소기관 — 단백질이 만들어져 나가는 길',file:'05-life-system.html',
  sub:'핵의 DNA 정보가 RNA로 베껴져 리보솜에서 단백질이 되고, 소포체와 골지체를 거쳐 세포 밖으로 나갑니다. 미토콘드리아는 이 일에 필요한 에너지를 댑니다.',
  fx:[{f:'핵 → 리보솜 → 소포체 → 골지체 → 세포막',n:'단백질이 나가는 길'},{f:'엽록체 · 미토콘드리아',n:'포도당을 만든다 · 분해해 에너지를 꺼낸다'},{w:1,f:'식물 세포에만: 엽록체 · 세포벽 · 큰 액포',n:'미토콘드리아는 동물·식물 세포 모두'}],
  pts:['막으로 나뉜 소기관마다 따로 공간을 두므로 → 서로 다른 반응이 섞이지 않고 동시에 일어납니다.','한 소기관의 결과물이 다음 소기관의 재료가 됩니다. 하나가 고장 나면 그 뒤가 모두 멈춥니다.','단백질을 많이 분비하는 세포에는 리보솜·소포체·골지체가, 에너지를 많이 쓰는 세포에는 미토콘드리아가 많습니다.','함정: 식물 세포에도 미토콘드리아가 있습니다. 동물 세포에 없는 것은 엽록체와 세포벽입니다.'],
  dur:15,still:9.5,
  draw(c,t){
    const G=IC[2];c.save();c.strokeStyle=G;c.lineWidth=3;c.fillStyle='rgba(79,209,232,.06)';c.beginPath();c.ellipse(300,270,272,215,0,0,TAU);c.fill();c.stroke();c.restore();
    dot(c,180,260,72,'rgba(182,156,255,.16)',{stroke:'#B69CFF',lw:2.5});K(c,'핵',180,236,{size:16,w:700,color:'#B69CFF'});K(c,'DNA',180,262,{size:13,color:C.muted});
    [0,1,2].forEach(j=>{const P=[];for(let x=290;x<=400;x+=4)P.push([x,200+j*30+Math.sin(x/12)*5]);poly(c,P,SD_YL,2.5);for(let x=296;x<=400;x+=18)dot(c,x,200+j*30+Math.sin(x/12)*5-6,3,SD_PK);});
    K(c,'소포체',345,300,{size:13,color:SD_YL});T(c,'리보솜',296,168,{size:13,color:SD_PK});
    [0,1,2,3].forEach(j=>arc(c,480,250+j*14,40-j*3,Math.PI*1.15,Math.PI*1.85,SD_GR,4));K(c,'골지체',480,300,{size:13,color:SD_GR});
    c.save();c.strokeStyle=SD_HOT;c.lineWidth=2.5;c.fillStyle='rgba(255,154,77,.14)';c.beginPath();c.ellipse(300,410,58,26,-.15,0,TAU);c.fill();c.stroke();c.restore();
    poly(c,[[258,412],[275,400],[290,420],[305,398],[320,420],[338,404]],SD_HOT,1.5);K(c,'미토콘드리아',300,450,{size:13,color:SD_HOT});
    const path=[[230,230],[296,188],[360,215],[440,232],[480,236],[530,250],[572,262],[606,262]];
    const ph=clamp((t%11)/8),seg2=path.length-1,kk=ph*seg2,i0=Math.min(seg2-1,Math.floor(kk)),u=kk-i0;
    poly(c,path,'rgba(150,175,205,.28)',2,{dash:[3,6]});
    const px=lerp(path[i0][0],path[i0+1][0],u),py=lerp(path[i0][1],path[i0+1][1],u),stage=Math.floor(ph*5.01);
    if(t%11<8.4){dot(c,px,py,stage<1?5:8,stage<1?'#B69CFF':stage<4?SD_YL:SD_GR,{glow:10});if(stage>=3)dot(c,px,py,13,null,{stroke:SD_GR,lw:1.5});}
    if(t%11>=8.4)SD_al(c,win(t%11,8.4,11),()=>{dot(c,612,262,8,SD_GR,{glow:10});K(c,'분비',612,236,{size:13,color:SD_GR});});
    flow(c,[[340,396],[380,320],[430,270]],t,SD_HOT,3,3.5,.35);
    const L=['① 핵 — DNA 정보를 RNA로 베낌(전사)','② 리보솜 — 단백질 합성(번역)','③ 소포체 — 단백질 운반','④ 골지체 — 막으로 싸서 분비 준비','⑤ 세포막 — 세포 밖으로'];
    rr(c,650,50,290,250,12,'rgba(255,255,255,.03)',C.line,1.2);
    L.forEach((s,i)=>{const on=t%11<8.4&&stage===i;para(c,s,664,80+i*44,266,18,{size:13,w:on?700:500,color:on?C.text:C.muted});});
    SD_al(c,fin(t,1,.6),()=>{para(c,'미토콘드리아가 세포호흡으로 이 모든 일에 필요한 에너지를 댑니다.',664,350,270,22,{size:13.5,color:SD_HOT});});
    SD_al(c,fin(t,2,.6),()=>{para(c,'식물 세포라면 엽록체·세포벽·큰 액포가 더 있습니다.',664,430,270,22,{size:13,color:C.muted});});
  }});

/* ───────── Ⅲ-10b 카탈레이스 실험 ───────── */
S.push({u:2,ch:'생명 시스템',title:'카탈레이스 실험 — 기포가 멈춘 까닭',file:'05-life-system.html',
  sub:'과산화 수소수에 증류수, 생간, 삶은 간을 넣습니다. 생간에서만 기포(산소)가 생기다 멈추고, 과산화 수소수를 더 넣으면 다시 생깁니다.',
  fx:[{f:'2H_2O_2 → 2H_2O + O_2',n:'카탈레이스가 분해를 빠르게 함'},{f:'최종량은 기질이, 빠르기는 효소가 정한다'},{w:1,f:'삶은 간 → 단백질 구조 변화 → 효소 기능 상실',n:'기포 거의 없음'}],
  pts:['기포가 멈춘 것은 <em>기질(과산화 수소)이 다 쓰였기</em> 때문입니다. 효소는 반응 전후에 변하지 않고 남아 있습니다.','그래서 과산화 수소수를 더 넣으면 기포가 다시 생기고, 간을 더 넣으면 생기지 않습니다.','증류수 시험관은 ‘효소가 없을 때’와 비교하는 대조군입니다.','그래프에서 처음 기울기는 반응 속도, 평평해진 높이는 최종 산소량입니다.'],
  dur:15,still:10,
  draw(c,t){
    const tau=Math.min(t,11),add=6,r=tau<add?Math.exp(-tau/1.1):Math.exp(-(tau-add)/1.1);
    const tubes=[[90,'Ⅰ 증류수',C.muted,0],[210,'Ⅱ 생간',SD_PK,1],[330,'Ⅲ 삶은 간',SD_BR,0]];
    tubes.forEach(([x,nm,col,live])=>{box(c,x-26,110,52,250,22,'rgba(110,168,255,.07)',C.dim,2);box(c,x-24,190,48,168,20,'rgba(110,168,255,.22)',null,0);
      if(x!==90)box(c,x-14,318,28,24,5,ra(col,.6),col,1.5);
      if(live){const n=14;for(let j=0;j<n;j++){const q=(t*.9+rnd(j)*1)%1,a=r*(.4+.6*rnd(j+7));if(a>.05)dot(c,x-14+rnd(j+3)*28,330-q*136,2.5+rnd(j+5)*3,null,{stroke:'#E6EDF5',lw:1.3,alpha:a});}}
      K(c,nm,x,384,{size:14,w:700,color:col});});
    const sub=tau<add?'기포 활발 → 점점 줄어듦':'다시 기포';
    SD_al(c,clamp(1-Math.abs(tau-add)*1.4)+(tau>=add&&tau<add+1.4?1:0),()=>{arw(c,250,70,222,104,SD_YL,2.5,9);T(c,'과산화 수소수 추가',256,62,{size:13.5,w:700,color:SD_YL});});
    K(c,tau<4.2?'Ⅱ: '+sub:tau<add?'Ⅱ: 기포가 멈춤':tau<add+3?'Ⅱ: 다시 기포가 생김':'Ⅱ: 다시 생기다 멈춤',210,418,{size:13.5,color:C.text});
    const x0=520,y0=400,gx=s=>x0+s*36,O=s=>s<add?1-Math.exp(-s/1.1):2-Math.exp(-(s-add)/1.1),gy=v=>y0-v*120;
    axes(c,x0,y0,400,300,'시간','산소의 양');poly(c,[[x0,gy(1)],[x0+400,gy(1)]],C.dim,1,{dash:[4,6]});poly(c,[[x0,gy(2)],[x0+400,gy(2)]],C.dim,1,{dash:[4,6]});
    label(c,'1',x0-14,gy(1),C.dim,{size:12});label(c,'2',x0-14,gy(2),C.dim,{size:12});
    const P=[];for(let s=0;s<=tau+1e-6;s+=.05)P.push([gx(s),gy(O(s))]);poly(c,P,SD_PK,3);if(P.length)dot(c,P[P.length-1][0],P[P.length-1][1],5,SD_PK,{glow:8});
    poly(c,[[x0,y0-2],[gx(10.5),y0-2]],C.muted,2,{alpha:fin(t,.5,.5)});T(c,'Ⅰ·Ⅲ: 거의 0',gx(7.3),y0-16,{size:12.5,color:C.muted,alpha:fin(t,.5,.5)});
    SD_al(c,fin(t,4.3,.5),()=>T(c,'평평 = 기질이 다 쓰임',gx(2.1),gy(1)-16,{size:13,color:C.text}));
    SD_al(c,fin(t,8.2,.5),()=>T(c,'기질 2배 → 최종량 2배',gx(7.4),gy(2)-16,{size:13,color:C.text}));
    SD_al(c,fin(t,8.8,.6),()=>K(c,'효소는 소모되지 않는다 — 간을 더 넣으면? 기질이 없으니 기포 없음',480,470,{size:15,w:700,color:SD_GR}));
    SD_al(c,fin(t,9.4,.6),()=>K(c,'삶은 간: 열로 효소 단백질의 구조가 변해 기능을 잃음',480,502,{size:13.5,color:C.muted}));
  }});

/* ───────── Ⅳ-2a 산소와 오존층, 육상 진출 ───────── */
S.push({u:3,ch:'지질 시대와 생물 다양성',title:'산소가 쌓여 생물이 육지로',file:'06-earth-history-diversity.html',
  sub:'선캄브리아 시대의 남세균이 광합성으로 산소를 내놓고, 그 산소로 오존층이 만들어져 자외선을 막자 고생대에 생물이 육지로 올라옵니다.',
  fx:[{w:1,f:'남세균 광합성 → 산소 증가 → 오존층 → 자외선 차단 → 육상 진출',n:'선캄브리아 시대 → 고생대'},{f:'자외선',n:'DNA를 손상시킨다'},{f:'스트로마톨라이트',n:'남세균이 쌓아 만든 구조'}],
  pts:['오존층이 생기기 전에는 강한 자외선이 육지에 그대로 닿았습니다 → 물이 자외선을 어느 정도 막아 주는 <em>바다 속에서만</em> 생물이 살 수 있었습니다.','남세균의 광합성 → 산소가 바다와 대기에 쌓임 → 높은 하늘에 <em>오존층</em> 형성.','오존층이 자외선을 막자 → 고생대에 식물과 동물이 육지로 진출했습니다. 생물이 환경을 바꾸고, 바뀐 환경이 생물의 서식지를 넓힌 예입니다.','함정: 순서가 뒤집힌 보기(육상 진출 → 오존층 형성)는 틀립니다.'],
  dur:15,still:11.5,
  draw(c,t){
    const k=clamp(t/2.1,0,5.2),oz=clamp((k-2.6)/1),blk=oz>.55;
    box(c,0,0,W,330,0,SD_sky(t),null,0);
    box(c,0,330,640,150,0,'rgba(60,120,200,.35)',null,0);box(c,640,322,320,158,0,'rgba(185,139,94,.35)',null,0);poly(c,[[640,322],[960,322]],SD_BR,2);poly(c,[[0,330],[640,330]],SD_BL,2);
    T(c,'바다',20,352,{size:14,w:700,color:SD_BL});T(c,'육지',900,344,{size:14,w:700,color:SD_BR});
    for(let j=0;j<9;j++){const x=40+j*66,y=462;dot(c,x,y,7,'rgba(123,224,127,.8)');dot(c,x+12,y-4,5,'rgba(123,224,127,.6)');}
    T(c,'남세균',20,446,{size:12.5,color:SD_GR});
    const nb=Math.floor(clamp(k)*10);for(let j=0;j<nb+2;j++){const q=(t*.4+rnd(j))%1;dot(c,40+rnd(j+11)*560,460-q*125,3,'#CFE8FF',{alpha:.7});}
    const na=Math.floor(clamp(k-1)*60);for(let j=0;j<na;j++){dot(c,20+rnd(j+40)*920,110+rnd(j+90)*200+Math.sin(t+j)*4,2.6,'#CFE8FF',{alpha:.55});}
    SD_al(c,clamp(k-1),()=>label(c,'O₂',600,128,'#CFE8FF',{size:13}));
    SD_al(c,oz,()=>{box(c,0,62,W,24,0,'rgba(182,156,255,.35)',null,0);T(c,'오존층',860,74,{size:14,w:700,color:'#B69CFF'});});
    for(let j=0;j<5;j++){const x=170+j*160+(j===4?-10:0),stopY=blk?62:(x>640?322:330);wavy(c,x,6,x+14,stopY,SD_PK,14,5,t*6+j,2.2);if(blk)crs(c,x+14,74,7,SD_PK,oz);}
    T(c,'자외선',20,24,{size:13.5,w:700,color:SD_PK});
    SD_al(c,clamp(k-4),()=>{[[700,322],[760,322],[830,322],[880,322]].forEach(([x,y],i)=>{const h=30+i%2*16;poly(c,[[x,y],[x,y-h]],SD_GR,3);poly(c,[[x,y-h*.6],[x-12,y-h*.85]],SD_GR,2.5);poly(c,[[x,y-h*.75],[x+12,y-h]],SD_GR,2.5);});
      K(c,'고생대 — 생물이 육지로',800,262,{size:15,w:700,color:SD_GR});});
    const L=['남세균 광합성','바다에 산소','대기에 산소','오존층 형성','자외선 차단','육지로 진출'];
    L.forEach((s,i)=>{const x=80+i*160,on=Math.floor(k)===i||(i===5&&k>=5),a=clamp(k-i+1);SD_al(c,.25+.75*a,()=>{K(c,s,x,510,{size:13.5,w:on?700:500,color:on?C.text:C.muted});});if(i<5)arw(c,x+58,510,x+100,510,C.dim,1.5,7);});
  }});
function SD_sky(t){const k=clamp((t-4)/6);return `rgba(${Math.round(20+k*20)},${Math.round(30+k*40)},${Math.round(50+k*60)},.35)`;}   // 하늘 색(산소가 쌓일수록 푸르게)

/* ───────── Ⅳ-2b 소행성 충돌 가설 ───────── */
S.push({u:3,ch:'지질 시대와 생물 다양성',title:'소행성 충돌 가설 — 증거에서 멸종까지',file:'06-earth-history-diversity.html',
  sub:'중생대 말, 거대한 소행성이 떨어져 먼지가 하늘을 덮습니다. 햇빛이 줄어 광합성이 줄고, 먹이 관계가 아래에서부터 무너집니다. 경계 지층의 이리듐이 증거입니다.',
  fx:[{w:1,f:'충돌 → 먼지 → 햇빛 차단 → 기온·광합성 감소 → 생산자 감소 → 먹이 관계 붕괴'},{f:'이리듐',n:'지각에 드물고 운석에 많다'},{f:'증거 ↔ 가설',n:'이리듐·충돌 흔적 = 충돌 / 용암 대지 = 화산'}],
  pts:['먼지가 햇빛을 가린다 → 기온이 내려가고 <em>광합성이 줄어든다</em> → 생산자가 줄어 초식 동물이 굶는다 → 육식 동물까지 사라진다.','중생대와 신생대 경계 지층에 <em>이리듐</em>이 유난히 많다 → 그 시기에 지구 밖 물체가 대량으로 떨어졌다고 추리합니다.','멕시코 유카탄반도의 거대한 충돌 흔적이 같은 시기로 확인되어 가설을 뒷받침합니다.','함정: 넓은 용암 대지는 화산 분출 가설의 증거입니다. 하나의 대멸종에 여러 원인이 함께 작용했을 수도 있습니다.'],
  dur:15,still:10.5,
  draw(c,t){
    const hit=1.6,dk=clamp((t-hit)/2.5)*.75,sunA=1-dk*.85;
    box(c,30,30,450,280,12,'rgba(40,60,90,.35)',C.line,1.2);
    dot(c,400,80,24,SD_YL,{glow:20*sunA,alpha:sunA});
    if(t<hit){const q=t/hit;arw(c,lerp(80,240,q)-40,lerp(40,270,q)-60,lerp(80,240,q),lerp(40,270,q),SD_HOT,4,12);dot(c,lerp(80,240,q),lerp(40,270,q),9,SD_HOT,{glow:16});}
    else{SD_al(c,clamp(1-(t-hit)*1.5),()=>dot(c,240,270,40*(t-hit)+10,null,{stroke:SD_YL,lw:3}));}
    c.save();c.beginPath();c.rect(30,30,450,280);c.clip();
    for(let j=0;j<40;j++){const a=rnd(j)*Math.PI,rr2=clamp((t-hit)/2.5)*(120+rnd(j+3)*200);if(t>hit)dot(c,240+Math.cos(a)*rr2*1.1,270-Math.sin(a)*rr2*.8,10+rnd(j+9)*14,'rgba(120,110,100,.45)',{alpha:clamp((t-hit)*.8)});}
    c.restore();
    box(c,30,270,450,40,0,'rgba(185,139,94,.4)',null,0);
    for(let j=0;j<7;j++){const x=60+j*62,wl=clamp((t-4.2)/2),col=SD_wilt(wl);poly(c,[[x,270],[x,248+wl*10]],col,3);poly(c,[[x,256+wl*6],[x-9,246+wl*14]],col,2.5);poly(c,[[x,252+wl*8],[x+9,242+wl*16]],col,2.5);}
    T(c,'햇빛',380,120,{size:13,color:SD_YL,alpha:sunA});
    const L=['충돌 → 먼지가 하늘을 덮음','햇빛 차단 → 기온 하강','광합성 감소 → 생산자 감소','초식 동물이 먹이를 잃음','육식 동물까지 먹이 관계 붕괴'];
    T(c,'멸종에 이르는 사슬',520,52,{size:16,w:700,color:IC[3]});SD_steps(c,L,520,88,32,clamp((t-hit)/1.1,0,5.5),{size:14});
    [['생산자',SD_GR,3.8],['초식 동물',SD_YL,5.2],['육식 동물',SD_PK,6.4]].forEach(([nm,col,t0],i)=>{const y=278+i*34;T(c,nm,520,y,{size:13.5,color:col});bar(c,610,y-8,300,16,1-.82*ease(seg(t,t0,t0+1.4)),col);});
    box(c,30,350,450,46,0,'rgba(255,154,77,.16)',null,0);T(c,'신생대 지층',44,373,{size:13.5,color:C.muted});
    box(c,30,396,450,10,0,SD_YL,null,0,{alpha:.4+.5*fin(t,7.5,.6)});
    box(c,30,406,450,60,0,'rgba(123,224,127,.14)',null,0);T(c,'중생대 지층 (공룡·암모나이트)',44,440,{size:13.5,color:C.muted});
    SD_al(c,fin(t,7.5,.6),()=>{arw(c,520,401,486,401,SD_YL,2.5,9);T(c,'경계 지층에 이리듐이 많다 — 지각에는 드물고 운석에 많다',526,401,{size:13.5,w:700,color:SD_YL});});
    SD_al(c,fin(t,8.6,.6),()=>T(c,'+ 유카탄반도의 충돌 흔적 → 충돌 가설의 증거',526,436,{size:13.5,color:C.text}));
    SD_al(c,fin(t,9.4,.6),()=>K(c,'넓은 용암 대지는 화산 분출 가설의 증거 — 증거와 가설을 짝지어 판단한다',480,500,{size:14,color:C.muted}));
  }});
function SD_wilt(k){const a=[123,224,127],b=[150,110,70];return 'rgb('+a.map((v,i)=>Math.round(lerp(v,b[i],clamp(k)))).join(',')+')';}   // 초록 → 갈색(시듦)

/* ───────── Ⅳ-4a 서식지 단편화와 생태 통로 ───────── */
S.push({u:3,ch:'지질 시대와 생물 다양성',title:'서식지 단편화와 생태 통로',file:'06-earth-history-diversity.html',
  sub:'숲 한가운데로 도로가 나면 동물 집단이 둘로 나뉩니다. 작은 집단 안에서만 짝을 찾게 되어 유전적 다양성이 줄어듭니다. 생태 통로가 조각을 다시 잇습니다.',
  fx:[{w:1,f:'도로 → 서식지 조각남 → 집단이 작아짐 → 유전적 다양성 감소'},{f:'생태 통로',n:'끊어진 서식지를 다시 잇는다'},{f:'넓이의 합이 같아도',n:'조각나면 더 불리'}],
  pts:['도로가 숲을 나눈다 → 동물이 오가지 못하거나 길에서 사고를 당한다 → 조각마다 <em>집단이 작아진다</em>.','작은 집단 안에서만 짝짓기 → <em>유전적 다양성이 줄어</em> 병이나 환경 변화에 약해집니다.','조각이 잘아질수록 가장자리 비율이 커져 숲 안쪽 환경이 필요한 생물이 살 곳이 줄어듭니다.','보전 방안은 원인과 짝: 단편화에는 <em>생태 통로·보호 구역</em>, 남획에는 포획 규제, 외래생물에는 유입 관리.'],
  dur:15,still:11,
  draw(c,t){
    const road=fin(t,2,.6),eco=fin(t,6.4,.7);
    box(c,40,70,420,360,16,'rgba(123,224,127,.16)',SD_GR,2);
    for(let j=0;j<26;j++){const x=60+rnd(j+50)*380,y=90+rnd(j+80)*320;if(Math.abs(x-250)<34&&road>.5)continue;poly(c,[[x,y+8],[x-7,y+8],[x,y-8],[x+7,y+8],[x,y+8]],ra(SD_GR,.5),1.5,{close:true,fill:ra(SD_GR,.18)});}
    SD_al(c,road,()=>{box(c,228,70,44,360,0,'#3A4654',null,0);for(let y=82;y<430;y+=30)poly(c,[[250,y],[250,y+14]],'#E6EDF5',2);label(c,'도로',250,56,C.muted,{size:13});});
    SD_al(c,eco,()=>{box(c,220,222,60,56,8,'rgba(123,224,127,.55)',SD_GR,2);label(c,'생태 통로',250,300,SD_GR,{size:13,w:700});});
    for(let j=0;j<14;j++){const side=j<7?0:1,hx=side?380:120,a=t*.7+j*1.7,free=60+rnd(j)*380;
      let x=lerp(free+Math.sin(a)*30,hx+Math.sin(a)*70*rnd(j+5)+(rnd(j+2)-.5)*60,road),y=110+rnd(j+30)*290+Math.cos(a*.8)*18;x=clamp(x,58,442);
      dot(c,x,y,6,side?SD_YL:SD_HOT);}
    if(road>.9&&eco<.5){const q=((t-2.6)*.5)%1;if(t>2.6){const x=lerp(200,236,clamp(q*1.6));dot(c,x,180,6,SD_HOT);if(q>.55)crs(c,244,180,9,SD_PK,clamp((q-.55)*4));}}
    if(eco>.6){flow(c,[[150,250],[250,250],[350,250]],t,SD_HOT,2,6,.25);flow(c,[[350,262],[250,262],[150,262]],t,SD_YL,2,6,.25);}
    T(c,'동물 집단',60,456,{size:13,color:C.muted});dot(c,140,456,6,SD_HOT);dot(c,158,456,6,SD_YL);
    rr(c,500,50,430,330,14,'rgba(255,255,255,.03)',C.line,1.4);T(c,'도로가 생기면',520,80,{size:16,w:700,color:IC[3]});
    SD_steps(c,['숲이 두 조각으로 나뉜다','오가지 못하거나 길에서 사고','조각마다 집단이 작아진다','작은 집단 안에서만 짝짓기','→ 유전적 다양성 감소'],524,118,34,clamp((t-2.4)/.8,0,5.4));
    SD_al(c,eco,()=>{T(c,'생태 통로',520,302,{size:16,w:700,color:SD_GR});T(c,'끊어진 조각을 다시 이어 오가게 한다',520,334,{size:14,color:C.text});});
    SD_al(c,fin(t,8.6,.6),()=>{para(c,'넓이의 합이 같아도 조각나면 가장자리가 늘고 집단이 작아져 더 불리합니다.',520,420,410,24,{size:14,color:C.muted});});
  }});

/* ───────── Ⅴ-5a 수소 핵융합 ───────── */
S.push({u:4,ch:'에너지',title:'수소 핵융합 — 줄어든 질량이 에너지로',file:'09-energy.html',
  sub:'태양 중심부에서 수소 원자핵 4개가 합쳐져 헬륨 원자핵 1개가 됩니다. 헬륨 원자핵의 질량이 조금 작고, 그 줄어든 질량이 빛과 열 에너지가 됩니다.',
  fx:[{w:1,f:'수소 원자핵 4개 → 헬륨 원자핵 1개 + 에너지'},{f:'질량: 반응 전 > 반응 후',n:'줄어든 질량 → 에너지'},{f:'약 1500만 `K`',n:'태양 중심부 온도'}],
  pts:['원자핵은 모두 (+)전하라 서로 밀어낸다 → 아주 높은 온도에서 매우 빠르게 움직여야 <em>밀어내는 힘을 이기고</em> 부딪쳐 합쳐진다.','헬륨 원자핵 1개의 질량 &lt; 수소 원자핵 4개의 질량 합 → <em>줄어든 질량이 에너지</em>로 바뀝니다. 줄어드는 비율은 1 %도 안 됩니다(그림은 과장).','그래서 태양의 질량은 아주 조금씩 줄어듭니다.','함정: 핵융합은 연소가 아닙니다. 지금의 핵발전소는 무거운 원자핵이 쪼개지는 핵분열을 씁니다.'],
  dur:15,still:9.5,
  draw(c,t){
    const cx=240,cy=250,mg=clamp((t-1.6)/1.6),fl=t>3.2?Math.exp(-(t-3.2)*1.4):0,he=t>=3.2;
    dot(c,cx,cy,190,'rgba(255,154,77,.07)');dot(c,cx,cy,130,'rgba(255,154,77,.08)');
    T(c,'태양 중심부 · 약 1500만 K',40,46,{size:15,w:700,color:SD_HOT});
    if(!he){for(let i=0;i<4;i++){const a=i*TAU/4+.6,r=lerp(120,18,ease(mg)),jx=Math.sin(t*23+i*3)*6*(1-mg),jy=Math.cos(t*19+i*5)*6*(1-mg),x=cx+Math.cos(a)*r+jx,y=cy+Math.sin(a)*r+jy;
      dot(c,x,y,17,SD_PK,{glow:8});K(c,'H',x,y+1,{size:14,w:700,color:'#1B2A3A'});}
      if(mg<.5)SD_al(c,1-mg*2,()=>K(c,'(+)끼리 밀어내지만 아주 빠르게 부딪친다',cx,cy+178,{size:13.5,color:C.muted}));}
    else{dot(c,cx,cy,28,SD_YL,{glow:20+fl*40});K(c,'He',cx,cy+1,{size:16,w:700,color:'#1B2A3A'});
      for(let j=0;j<8;j++){const a=j*TAU/8+.2,r0=40,r1=40+((t-3.2)*70+j*10)%130;if(r1-r0>18)wavy(c,cx+Math.cos(a)*r0,cy+Math.sin(a)*r0,cx+Math.cos(a)*r1,cy+Math.sin(a)*r1,SD_YL,12,4,t*8,2);}
      if(fl>.05)dot(c,cx,cy,60+80*(1-fl),null,{stroke:'#fff',lw:3,alpha:fl});
      SD_al(c,fin(t,3.6,.5),()=>K(c,'빛과 열 에너지',cx,cy+178,{size:15,w:700,color:SD_YL}));}
    const bx=520,bw=360,k1=fin(t,4.4,.6),k2=fin(t,5.2,.6),k3=fin(t,6.4,.6);
    T(c,'질량 비교',bx,110,{size:16,w:700,color:IC[4]});
    SD_al(c,k1,()=>{T(c,'반응 전: 수소 원자핵 4개',bx,150,{size:14});box(c,bx,166,bw,26,6,ra(SD_PK,.5),SD_PK,1.5);for(let i=1;i<4;i++)poly(c,[[bx+i*bw/4,166],[bx+i*bw/4,192]],'#1B2A3A',2);});
    SD_al(c,k2,()=>{T(c,'반응 후: 헬륨 원자핵 1개',bx,222,{size:14});box(c,bx,238,bw*.86,26,6,ra(SD_YL,.5),SD_YL,1.5);
      box(c,bx+bw*.86,238,bw*.14,26,0,null,SD_HOT,1.5);poly(c,[[bx+bw*.86,272],[bx+bw,272]],SD_HOT,2);K(c,'줄어든 질량',bx+bw*.93,290,{size:13,w:700,color:SD_HOT});});
    SD_al(c,k3,()=>{arw(c,bx+bw*.93,302,bx+bw*.93,336,SD_HOT,2.5,9);K(c,'→ 에너지(빛·열)로 바뀜',bx+bw*.62,352,{size:15,w:700,color:SD_YL});
      T(c,'(실제 차이는 1 %도 안 됨 — 그림은 과장)',bx,386,{size:12.5,color:C.muted});});
    SD_al(c,fin(t,7.6,.6),()=>K(c,'이 반응이 계속되면 태양의 질량은 아주 조금씩 줄어든다',480,460,{size:15.5,w:700}));
    SD_al(c,fin(t,8.4,.6),()=>K(c,'연소(산소와 결합) ✕ · 핵분열(무거운 원자핵이 쪼개짐) ✕ → 가벼운 원자핵이 합쳐지는 핵융합 ○',480,494,{size:13,color:C.muted}));
  }});

/* ───────── Ⅴ-6a 발전 방식 비교 ───────── */
S.push({u:4,ch:'에너지',title:'발전 방식 비교 — 터빈과 이산화 탄소',file:'09-energy.html',
  sub:'다섯 가지 발전 방식을 한 줄씩 비교합니다. 대부분은 무언가로 터빈을 돌려 발전기에서 전기를 만들고, 태양광만 빛을 바로 전기로 바꿉니다.',
  fx:[{w:1,f:'터빈이 돈다 → 발전기가 돈다 → 자기장 변화 → 전자기 유도 → 전기'},{f:'화력 · 핵',n:'열원만 다르고 그 뒤는 같다'},{f:'태양광',n:'터빈·발전기 없음'}],
  pts:['화력과 핵발전은 열로 물을 끓여 <em>증기로 터빈을</em> 돌립니다. 다른 것은 열원(화석 연료 / 핵분열)뿐입니다.','수력은 물의 위치 에너지, 풍력은 바람의 운동 에너지로 터빈을 돌립니다.','태양광은 태양 전지가 <em>빛에너지를 바로 전기 에너지로</em> 바꿉니다. 전자기 유도 단계가 없습니다.','함정: 발전 중 이산화 탄소를 많이 내는 것은 화력입니다. 핵발전은 거의 없지만 방사성 폐기물 관리가 문제입니다.'],
  dur:15,still:9,
  draw(c,t){
    const R=[['화력','화학 → 열 → 운동 → 전기',1,'많음'],['핵','핵 → 열 → 운동 → 전기',1,'거의 없음 · 폐기물'],['수력','위치 → 운동 → 전기',1,'거의 없음'],['풍력','운동 → 전기',1,'거의 없음'],['태양광','빛 → 전기',0,'거의 없음']];
    T(c,'방식',40,52,{size:14,color:C.muted});T(c,'에너지 전환',140,52,{size:14,color:C.muted});K(c,'터빈·발전기',600,52,{size:14,color:C.muted});T(c,'발전 중 이산화 탄소',730,52,{size:14,color:C.muted});
    poly(c,[[30,70],[930,70]],C.line,1.5);
    R.forEach(([nm,ch,tb,co],i)=>{const y=110+i*72,a=fin(t,.4+i*.9,.6);SD_al(c,a,()=>{
      rr(c,30,y-28,900,58,10,'rgba(255,255,255,.025)',null,0);T(c,nm,40,y,{size:17,w:700,color:IC[4]});T(c,ch,140,y,{size:15,font:MONO});
      if(tb)SD_turb(c,600,y,20,t*4*(i===3?1.3:1),SD_BL);else{box(c,574,y-18,52,36,4,'rgba(110,168,255,.25)',SD_BL,1.5);for(let g=1;g<3;g++)poly(c,[[574+g*17,y-18],[574+g*17,y+18]],SD_BL,1);crs(c,646,y,7,SD_PK);}
      if(i===0){T(c,co,730,y,{size:15,w:700,color:SD_PK});for(let j=0;j<4;j++){const q=(t*.5+j/4)%1;dot(c,840+j*16,y+8-q*30,6+q*4,'rgba(170,182,196,.5)',{alpha:1-q});}}
      else T(c,co,730,y,{size:14,color:i===1?C.text:C.muted});});});
    SD_al(c,fin(t,5.6,.6),()=>{K(c,'터빈이 있으면 → 전자기 유도로 전기를 만든다 · 태양광만 예외',480,474,{size:15,w:700,color:SD_YL});});
    SD_al(c,fin(t,6.6,.6),()=>K(c,'화력과 핵은 열로 증기를 만들어 터빈을 돌린다 — 다른 것은 열원뿐',480,506,{size:13.5,color:C.muted}));
  }});

/* ───────── Ⅴ-7a 신재생 에너지의 출렁임 ───────── */
S.push({u:4,ch:'에너지',title:'신재생 에너지 — 날씨에 따라 출렁이는 발전량',file:'09-energy.html',
  sub:'맑은 날 하루 동안 태양광 발전량과 전기 사용량을 따라갑니다. 낮에는 전기가 남고 저녁에는 모자랍니다. 남는 전기를 저장했다가 꺼내 씁니다.',
  fx:[{f:'태양광',n:'낮 12시 무렵 최대, 밤에는 0'},{f:'풍력',n:'바람에 따라 시시각각 변함'},{w:1,f:'남을 때 저장 → 모자랄 때 꺼내 씀',n:'에너지 저장 장치 · 양수 발전'}],
  pts:['해가 진다 → 태양광 발전량이 0이 된다. 그런데 사용량은 저녁에 오히려 늘어난다 → <em>만드는 때와 쓰는 때가 어긋난다</em>.','남을 때 저장 장치에 저장하고, 모자랄 때 꺼내 씁니다. 저장도 전환이라 그때마다 일부가 열로 흩어집니다.','여러 방식·여러 지역을 함께 쓰면 한쪽이 줄어도 다른 쪽이 메웁니다.','함정: ‘신재생 에너지는 언제나 일정한 전기를 만든다’는 틀린 문장입니다.'],
  dur:15,still:11,
  draw(c,t){
    const x0=70,y0=420,w=520,X=h=>x0+h/24*w,Y=v=>y0-v*44,H=clamp((t-.5)/8)*24;
    const sol=h=>h<6||h>18.5?0:6*Math.sin(Math.PI*(h-6)/12.5),dem=h=>h<16.5?2:h<18?2+2*(h-16.5)/1.5:h<22?4:h<23.5?4-2*(h-22)/1.5:2,wind=h=>1.5+.8*Math.sin(h*.9)+.45*Math.sin(h*2.3+1);
    axes(c,x0,y0,w+52,300,'시각','전력');[0,6,12,18,24].forEach(h=>{poly(c,[[X(h),y0],[X(h),y0+5]],C.dim,1.5);label(c,h+'시',X(h),y0+18,C.muted,{size:12});});
    for(let h=0;h<H;h+=.25){const s=sol(h),d=dem(h);box(c,X(h),Y(Math.max(s,d)),w/96+.5,Math.abs(s-d)*44,0,s>d?'rgba(123,224,127,.3)':'rgba(255,122,138,.28)',null,0);}
    const cur=(f,col,wd,o)=>{const P=[];for(let h=0;h<=H+1e-6;h+=.2)P.push([X(h),Y(f(h))]);poly(c,P,col,wd,o||{});};
    cur(dem,C.text,2.5);cur(sol,SD_YL,3);cur(wind,SD_BL,2,{dash:[5,5]});
    T(c,'사용량',X(1),Y(2)-16,{size:13,color:C.text});SD_al(c,clamp((H-9)/2),()=>T(c,'태양광',X(12)-24,Y(6)-18,{size:13,color:SD_YL}));T(c,'풍력',X(1),Y(wind(1))+20,{size:13,color:SD_BL,alpha:clamp(H/2)});
    if(H>0&&H<24)poly(c,[[X(H),y0],[X(H),y0-290]],C.dim,1,{dash:[3,4]});
    let L=6;for(let h=0;h<H;h+=.25){L=clamp(L+(sol(h)-dem(h))*.25,0,30);}const ch=H>0&&H<24?sol(H)-dem(H):0;
    const bx=660,by=96;box(c,bx,by,200,70,10,'#13263a',C.muted,2);box(c,bx+200,by+22,10,26,2,C.muted,null,0);box(c,bx+6,by+6,188*L/30,58,6,ra(SD_GR,.7),null,0);
    K(c,'저장 장치',bx+100,by-20,{size:14,w:700});K(c,ch>0.05?'충전 중 ▲':ch<-.05?'꺼내 쓰는 중 ▼':H>=24?'낮에 채우고 저녁에 씀':'',bx+100,by+96,{size:14,w:700,color:ch>0?SD_GR:SD_PK});
    SD_al(c,fin(t,3.4,.5),()=>para(c,'낮: 발전량 > 사용량 → 남는 전기를 저장',640,250,300,22,{size:14,color:SD_GR}));
    SD_al(c,fin(t,6.4,.5),()=>para(c,'저녁: 해가 지고 사용량은 늘어남 → 저장한 전기를 꺼내 씀',640,310,300,22,{size:14,color:SD_PK}));
    SD_al(c,fin(t,9,.5),()=>para(c,'바람도 시시각각 변함 → 여러 방식·지역을 함께 쓴다',640,384,300,22,{size:14,color:C.muted}));
    SD_al(c,fin(t,9.6,.6),()=>K(c,'(그래프 수치는 개념 설명용 예시)',330,500,{size:12.5,color:C.dim}));
  }});

/* ───────── Ⅵ-4a 상관과 인과 ───────── */
S.push({u:5,ch:'과학과 미래 사회',title:'함께 변한다고 원인은 아니다',file:'10-future.html',
  sub:'월별 아이스크림 판매량과 물놀이 사고 건수가 함께 오르내립니다. 하나가 다른 하나의 원인일까요? 둘 뒤에 기온이라는 공통 원인이 숨어 있습니다.',
  fx:[{f:'상관 ≠ 인과',n:'함께 변한다 ≠ 원인이다'},{w:1,f:'기온 ↑ → 아이스크림 판매 ↑ · 기온 ↑ → 물놀이 ↑ → 사고 ↑'},{f:'원인 확인',n:'다른 조건을 같게 두고 하나만 바꿔 비교'}],
  pts:['두 값이 함께 늘고 준다고 해서 <em>하나가 다른 하나의 원인</em>이라고 단정할 수 없습니다.','기온이 오른다 → 아이스크림을 많이 산다 / 기온이 오른다 → 물놀이를 많이 간다 → 사고가 는다. <em>숨은 공통 원인</em>이 있습니다.','기온이 비슷한 날끼리 묶어 비교하면, 아이스크림과 사고의 관계가 사라지는지 확인할 수 있습니다.','함정: 데이터가 아무리 많아도 상관을 인과로 바꾸어 주지는 않습니다.'],
  dur:15,still:11,
  draw(c,t){
    const x0=60,y0=410,w=440,mx=m=>x0+(m-.5)/12*w,Tm=m=>13+12*Math.sin(Math.PI*(m-4)/6),k=clamp((t-.3)/2.6)*12;
    axes(c,x0,y0,w+20,300,'월','');for(let m=1;m<=12;m+=1)label(c,m+'',mx(m),y0+16,C.muted,{size:11});
    for(let m=1;m<=Math.min(12,Math.ceil(k));m++){const a=clamp(k-m+1),h=(Tm(m)/25)*220*a;box(c,mx(m)-12,y0-h,24,h,3,ra(SD_YL,.55),SD_YL,1);}
    const P=[];for(let m=1;m<=Math.min(12,Math.floor(k));m++)P.push([mx(m),y0-(Tm(m)/25)*190-28+(rnd(m)-.5)*14]);if(P.length>1)poly(c,P,SD_PK,3);P.forEach(p=>dot(c,p[0],p[1],4.5,SD_PK));
    box(c,x0+10,96,14,14,3,ra(SD_YL,.55),SD_YL,1);T(c,'아이스크림 판매량',x0+32,103,{size:13,color:SD_YL});poly(c,[[x0+210,103],[x0+234,103]],SD_PK,3);T(c,'물놀이 사고',x0+242,103,{size:13,color:SD_PK});
    const tv=fin(t,7.2,.8);if(tv>.02){const Q=[];for(let m=1;m<=12;m+=.25)Q.push([mx(m),y0-(Tm(m)/25)*250]);poly(c,Q,SD_HOT,2.5,{dash:[6,5],alpha:tv});SD_al(c,tv,()=>T(c,'기온',mx(7)+16,y0-250-6,{size:13.5,w:700,color:SD_HOT}));}
    const nx=[[650,330,'아이스크림 판매',SD_YL],[860,330,'물놀이 사고',SD_PK]];
    nx.forEach(([x,y,s,col])=>SD_al(c,fin(t,3,.5),()=>{rr(c,x-82,y-24,164,48,12,ra(col,.18),col,1.6);K(c,s,x,y,{size:14,w:700});}));
    const q1=fin(t,3.6,.5),bad=fin(t,5.4,.5);
    SD_al(c,q1,()=>{arw(c,736,330,772,330,C.text,3,10);K(c,'원인?',754,302,{size:14,w:700});});crs(c,754,330,12,SD_PK,bad);
    SD_al(c,bad,()=>K(c,'함께 변할 뿐, 원인이라는 증거가 아니다',755,394,{size:13.5,color:SD_PK}));
    SD_al(c,tv,()=>{rr(c,700,92,110,48,12,ra(SD_HOT,.2),SD_HOT,1.8);K(c,'기온',755,116,{size:16,w:700,color:SD_HOT});arw(c,728,142,662,302,SD_HOT,2.5,10);arw(c,782,142,848,302,SD_HOT,2.5,10);});
    SD_al(c,fin(t,8.2,.6),()=>K(c,'숨은 공통 원인',755,70,{size:13,color:SD_HOT}));
    SD_al(c,fin(t,9,.6),()=>K(c,'원인 확인 → 기온이 비슷한 날끼리 묶어 비교한다(조건 통제)',480,470,{size:15,w:700}));
    SD_al(c,fin(t,9.8,.6),()=>K(c,'빅데이터가 많아도 상관이 인과가 되지는 않는다 (그래프 수치는 예시)',480,502,{size:13,color:C.muted}));
  }});

/* ───────── Ⅵ-5 사실과 가치 ───────── */
S.push({u:5,ch:'과학과 미래 사회',title:'사실과 가치 — 쟁점 문장 가르기',file:'10-future.html',
  sub:'과학 관련 사회적 쟁점의 문장을 하나씩 가릅니다. 측정과 관찰로 참·거짓을 확인할 수 있으면 사실, 무엇이 더 중요한지에 대한 판단이면 가치입니다.',
  fx:[{f:'사실',n:'측정·관찰로 확인'},{f:'가치',n:'무엇이 옳은가·중요한가'},{w:1,f:'과학 지식으로 판정하는 것은 사실 문장뿐',n:'가치 문장은 근거와 주장의 연결을 본다'}],
  pts:['같은 사실을 보고도 <em>무엇을 더 무겁게 보는가</em>에 따라 결론이 갈립니다. 그래서 쟁점에는 과학적 정답 하나가 없습니다.','“이산화 탄소를 거의 내지 않는다”는 사실, “그러므로 늘려야 한다”는 가치가 들어간 주장입니다.','대화 자료는 학생마다 사실인지 가치인지 표시하고, 사실 부분만 과학 내용으로 참·거짓을 가립니다.','함정: 주장에 동의하지 않아도, 그 근거가 사실로 맞으면 그 보기는 옳습니다.'],
  dur:15,still:12,
  draw(c,t){
    const cards=[['핵발전은 발전 중 이산화 탄소를 거의 내지 않는다',0],['그러므로 핵발전을 늘려야 한다',1],['자율 주행 차의 센서는 폭우에 오작동할 수 있다',0],['사고가 나면 제조사가 책임져야 한다',1],['접촉자 추적은 전파 속도를 늦춘다',0],['공공의 안전이 사생활보다 중요하다',1]];
    K(c,'이 문장은 측정·관찰로 참·거짓을 가릴 수 있는가?',480,40,{size:16,w:700});
    [[50,'사실 — 측정·관찰로 확인',SD_BL],[510,'가치 — 무엇이 옳은가·중요한가',SD_HOT]].forEach(([x,nm,col])=>{rr(c,x,296,400,190,14,ra(col,.08),col,1.6);K(c,nm,x+200,274,{size:15,w:700,color:col});});
    const cnt=[0,0];
    cards.forEach(([s,v],i)=>{const t0=.6+i*1.6,k=ease(seg(t,t0+.7,t0+1.4)),slot=cnt[v]++,a=fin(t,t0,.4);if(a<=.02)return;
      const x=lerp(480,v?710:250,k),y=lerp(140+(i%2)*0,324+slot*54,k),col=k>.98?(v?SD_HOT:SD_BL):C.muted;
      SD_al(c,a,()=>{rr(c,x-190,y-20,380,40,10,'#13263a',col,1.6);K(c,s,x,y,{size:13.5,w:k>.98?500:700});});
      if(k<.98&&t>t0+.3)SD_al(c,fin(t,t0+.3,.3),()=>K(c,v?'→ 가치':'→ 사실',x,y+36,{size:13,w:700,color:v?SD_HOT:SD_BL}));});
    SD_al(c,fin(t,10.6,.6),()=>K(c,'과학으로 판정하는 것은 왼쪽 상자 — 오른쪽은 근거와 주장이 이어지는지를 본다',480,528,{size:13,color:C.muted}));
  }});
