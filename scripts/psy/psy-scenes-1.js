/* 심리학 기초 2~5장(연구 방법과 통계 · 뇌와 신경계 · 감각과 지각 · 의식) 장면 — 최상위 이름은 PA_ 로 시작한다. 공통 도구(fin · win · rr · K · al · arw · chain …)와 단원 색 UC 는 psy-scenes.js 에 있다. */
const PA_nrm=i=>(rnd(i)+rnd(i+71.3)+rnd(i+143.7)+rnd(i+215.1)-2)*1.732;   // 고정된 정규분포 비슷한 수(평균 0, SD 1)
function PA_phi(z){const k=1/(1+.2316419*Math.abs(z)),d=.3989423*Math.exp(-z*z/2),p=d*k*(.3193815+k*(-.3565638+k*(1.781478+k*(-1.821256+k*1.330274))));return z>0?1-p:p;}   // 표준정규 누적확률
function PA_key(K0,t){let v=K0[0][1];for(let i=1;i<K0.length;i++){const a=K0[i-1],b=K0[i];if(t>=a[0])v=lerp(a[1],b[1],ease(seg(t,a[0],b[0])));}return v;}   // [[시각, 값], …] 사이를 부드럽게
function PA_mix(a,b,k){const h=(s,i)=>parseInt(s.slice(1+2*i,3+2*i),16),q=i=>Math.round(lerp(h(a,i),h(b,i),clamp(k)));return 'rgb('+q(0)+','+q(1)+','+q(2)+')';}   // 두 색 사이

/* ───────── 2장 ① 상관 — r 읽기와 제3의 변인 ───────── */
const PA_RP=Array.from({length:40},(_,i)=>[PA_nrm(i*3+1),PA_nrm(i*3+2)]);   // 점 40개의 바탕값
const PA_RK=[[0,.8],[2.7,.8],[3.4,.3],[4.9,.3],[5.6,0],[7.1,0],[7.8,-.7],[9.3,-.7],[10,.7]];
const PA_RC=[[.6,'+.8','강한 정적 상관','예: 키 ↔ 신발 크기'],[3.05,'+.3','약한 정적 상관','점이 넓게 퍼진다'],[5.25,'0','상관 없음','예: 혈액형 ↔ 성격'],[7.45,'−.7','부적 상관','예: 결석 일수 ↔ 성적'],[9.65,'+.7','정적 상관','아이스크림 판매량 ↔ 물놀이 사고']];
S.push({u:0,ch:'연구 방법과 통계',title:'상관 — r 읽기와 제3의 변인',file:'ch02.html',
  sub:'점 하나가 한 사람입니다. 점이 선에 모이는 모양이 바뀌면 r도 바뀝니다. 마지막에는 함께 오르는 두 변인 뒤에 숨은 제3의 변인을 찾습니다.',
  fx:[{w:1,f:'r : −1 ~ +1',n:'부호는 방향, 0에서 먼 만큼 강하다'},{w:1,f:'정적 · 부적 · 0',n:'같이 오른다 / 엇갈린다 / 관계없다'},{w:1,f:'제3의 변인',n:'숨어서 두 변인을 함께 움직이는 요인'},{w:1,f:'상관 ≠ 인과',n:'원인은 실험으로 확인한다'}],
  pts:['점이 오른쪽 위로 오르는 선에 <em>바짝 모일수록</em> r은 +1에, 오른쪽 아래로 내려가는 선에 모이면 −1에 가까워집니다. 둥글게 퍼지면 0입니다.',
    '아이스크림 판매와 물놀이 사고가 함께 느는 것은 <em>기온</em>이 둘 다 올리기 때문입니다. 상관은 예측에는 쓰지만 원인은 말해 주지 않습니다.',
    '함정: r = −.7은 r = +.3보다 <em>강한</em> 관계입니다. 부호는 방향일 뿐 크기가 아닙니다.'],
  dur:17,still:16.4,
  draw(c,t){
    const col=UC[0],AMB='#F4B544',r=PA_key(PA_RK,t),q=Math.sqrt(Math.max(0,1-r*r)),X0=80,Y0=400,cx=250,cy=255;
    arw(c,X0,Y0,X0+350,Y0,C.dim,1.5,8);arw(c,X0,Y0,X0,Y0-300,C.dim,1.5,8);
    const a2=fin(t,9.4,.6);
    al(c,1-a2,()=>{T(c,'변인 X →',X0+350,Y0+18,{size:13,color:C.muted,align:'right'});T(c,'변인 Y',X0+10,Y0-296,{size:13,color:C.muted});});
    al(c,a2,()=>{T(c,'아이스크림 판매량 →',X0+350,Y0+18,{size:13,color:C.muted,align:'right'});T(c,'물놀이 사고',X0+10,Y0-296,{size:13,color:C.muted});});
    PA_RP.forEach(([u,e],i)=>{const v=r*u+q*e,x=clamp(cx+u*58,X0+12,X0+338),y=clamp(cy-v*48,Y0-288,Y0-12);dot(c,x,y,4.5,ra(col,.85),{alpha:fin(t,.3+i*.02,.4)});});
    al(c,fin(t,1,.5),()=>poly(c,[[cx-2.4*58,cy+r*2.4*48],[cx+2.4*58,cy-r*2.4*48]],ra('#E6EDF5',.55),2,{dash:[6,5]}));
    // 지금 r 의 이름과 예
    const k=PA_RC.filter(x=>t>=x[0]).length-1;
    if(k>=0){const cap=(z,a)=>al(c,a,()=>{K(c,'r = '+z[1]+'  ·  '+z[2],cx,50,{size:17,w:600,color:col});K(c,z[3],cx,76,{size:13.5,color:C.muted});});
      if(k>0)cap(PA_RC[k-1],1-fin(t,PA_RC[k][0],.3));cap(PA_RC[k],fin(t,PA_RC[k][0],.3));}
    // r 눈금자
    const mx=v=>250+v*150,my=462;
    poly(c,[[mx(-1),my],[mx(1),my]],C.line,3);
    [[-1,'−1'],[-.5,'−.5'],[0,'0'],[.5,'+.5'],[1,'+1']].forEach(([v,s])=>{poly(c,[[mx(v),my-5],[mx(v),my+5]],C.dim,1.5);K(c,s,mx(v),my+19,{size:13,color:C.dim,font:MONO});});
    T(c,'상관계수 r',mx(-1)-12,my,{size:13,color:C.muted,align:'right'});
    const rs=Math.abs(r)<.005?'0':(r>0?'+':'−')+Math.abs(r).toFixed(2).slice(1);
    dot(c,mx(r),my,7,col,{glow:10});K(c,'r = '+rs,mx(r),my-20,{size:14,w:600});
    // 오른쪽: 읽는 법
    T(c,'상관계수 r 읽는 법',510,56,{size:15,color:C.muted,w:600});
    [['① 부호(+ / −)는 방향 — 같이 오르나, 엇갈리나',1.2],['② 0에서 멀수록 강하다 — 점이 선에 바짝 붙는다',3.6],['③ r = −.7 이 r = +.3 보다 강한 관계',8.0]].forEach(([s,a],i)=>al(c,fin(t,a,.5),()=>T(c,s,510,92+i*34,{size:15})));
    poly(c,[[500,186],[930,186]],C.line,1.5);
    // 오른쪽 아래: 제3의 변인
    al(c,fin(t,10.0,.5),()=>K(c,'왜 함께 오를까?',715,206,{size:14,color:C.muted}));
    al(c,fin(t,10.4,.6),()=>{rr(c,615,226,200,52,12,ra(AMB,.14),AMB,2);K(c,'기온 · 여름 더위',715,245,{size:16,w:600});K(c,'제3의 변인',715,266,{size:13,color:AMB});});
    [[600,'아이스크림 판매 ↑',11.0],[830,'물놀이 사고 ↑',11.8]].forEach(([x,s,a])=>{const k2=fin(t,a,.5);
      arw(c,715+(x-715)*.25,280,x+(715-x)*.08,348,AMB,2.2,9,k2);
      al(c,k2,()=>{rr(c,x-90,350,180,44,10,ra(col,.12),col,1.8);K(c,s,x,372,{size:15,w:600});});});
    al(c,fin(t,12.8,.5),()=>{poly(c,[[692,372],[738,372]],C.muted,2,{dash:[4,4]});crs(c,715,372,7,'#FF7A8A');});
    al(c,fin(t,13.2,.5),()=>K(c,'서로가 원인은 아니다',715,418,{size:14,color:'#FF7A8A'}));
    al(c,fin(t,14.0,.6),()=>K(c,'같이 움직여도 원인은 따로 있을 수 있다',715,460,{size:16,w:600}));
    al(c,fin(t,14.8,.6),()=>K(c,'상관 ≠ 인과 → 원인은 실험으로 확인한다',715,492,{size:14.5,color:col}));
  }});

/* ───────── 2장 ② 실험 — 무선 배정에서 결론까지 ───────── */
const PA_EH=[1,0,0,1,1,0,1,0,0,1,0,1,1,0,1,0];   // 1 = 원래 집중력이 높은 사람
const PA_EG=[0,1,0,1,1,0,0,1,1,0,1,1,0,0,1,0];   // 제비뽑기 결과(0 실험 집단, 1 통제 집단) — 높은 사람이 4명씩 갈렸다
S.push({u:0,ch:'연구 방법과 통계',title:'실험 — 무선 배정에서 결론까지',file:'ch02.html',
  sub:'“카페인이 집중력을 높일까?” 참가자를 제비뽑기로 두 집단에 나누고 카페인만 다르게 준 뒤 점수를 비교합니다. 원래 차이가 고르게 나뉘었으니 남은 차이는 카페인 탓으로 볼 수 있습니다.',
  fx:[{w:1,f:'무선 배정',n:'제비뽑기로 나눠 원래 차이를 두 집단에 고르게'},{w:1,f:'독립변인 → 종속변인',n:'카페인 있음 · 없음 → 집중 과제 점수'},{w:1,f:'위약 · 이중맹검',n:'같은 맛 가짜 음료 · 참가자도 연구자도 모름'},{w:1,f:'혼입 변인',n:'독립변인과 함께 변해 결과를 오염시키는 변인'}],
  pts:['핵심은 무선 배정입니다. 원래 집중력이 높은 사람이 <em>두 집단에 비슷하게</em> 나뉘므로, 두 집단의 차이는 독립변인(카페인) 하나만 남습니다.',
    '통제 집단에도 똑같이 생긴 <em>위약</em>을 주고, 누가 무엇을 마셨는지 참가자도 연구자도 모르게 합니다(<em>이중맹검</em>). 기대가 결과를 바꾸지 못하게 하려는 것입니다.',
    '함정: 무선 <em>표집</em>(누구를 뽑나 → 일반화)과 무선 <em>배정</em>(어느 집단에 넣나 → 인과)은 다른 말입니다.'],
  dur:18,still:17.2,
  draw(c,t){
    const col=UC[0],LO=ra(col,.36),AMB='#F4B544',GY='#91A5BA';
    K(c,'질문: 카페인이 집중력을 높일까?',480,36,{size:17,w:600});
    al(c,fin(t,2.8,.5),()=>{rr(c,60,196,360,190,14,ra(col,.06),ra(col,.6),1.6);rr(c,540,196,360,190,14,ra(GY,.05),ra(GY,.6),1.6);
      K(c,'실험 집단',240,218,{size:16,w:600,color:col});K(c,'통제 집단',720,218,{size:16,w:600,color:'#C9D4E0'});});
    al(c,fin(t,8.0,.5),()=>{K(c,'카페인 음료',240,242,{size:14,color:AMB});K(c,'위약 — 같은 맛, 카페인 없음',720,242,{size:14,color:C.muted});});
    // 참가자 16명: 줄 → 제비뽑기로 두 집단
    const slot=[0,0],pos=PA_EG.map(g=>slot[g]++);
    PA_EH.forEach((h,i)=>{const g=PA_EG[i],k=ease(seg(t,3.3+i*.14,4.2+i*.14)),
      x0=180+i*40,y0=128,x1=(g?630:150)+(pos[i]%4)*60,y1=300+Math.floor(pos[i]/4)*58,
      x=lerp(x0,x1,k),y=lerp(y0,y1,k)-40*Math.sin(Math.PI*k);
      person(c,x,y,34,h?col:LO,{alpha:fin(t,.4+i*.03,.4)});
      if(k>=1)al(c,fin(t,8.2+i*.03,.4),()=>rr(c,x+11,y-16,8,11,2,g?'#5E738B':AMB,null,0));});
    al(c,win(t,.6,6.2),()=>K(c,'참가자 16명 — 원래 집중력이 높은 사람(진한 색)과 낮은 사람(옅은 색)이 섞여 있다',480,172,{size:14,color:C.muted}));
    al(c,fin(t,6.4,.5),()=>K(c,'진한 색 = 원래 집중력 높음 · 옅은 색 = 낮음 → 제비뽑기로 나눴더니 두 집단에 4명씩',480,172,{size:14,color:C.muted}));
    al(c,fin(t,6.4,.4),()=>chain(c,[[190,'① 무선 배정'],[370,'② 독립변인만 다르게'],[570,'③ 종속변인 측정'],[760,'④ 비교 → 인과']],128,t,6.6,2.1,col,14));
    al(c,fin(t,9.0,.5),()=>{rr(c,426,250,108,84,12,'#0E1B2A',AMB,1.6);K(c,'이중맹검',480,272,{size:15,w:600,color:AMB});K(c,'참가자도',480,296,{size:13,color:C.muted});K(c,'연구자도 모름',480,316,{size:13,color:C.muted});});
    // 종속변인
    const kb=ease(seg(t,10.9,12.2));
    al(c,fin(t,10.7,.4),()=>[[80,72,col,240],[560,60,GY,720]].forEach(([x,s,cl,m])=>{bar(c,x,402,320,16,kb*s/100,cl);K(c,'집중 과제 점수 평균 '+Math.round(kb*s)+'점',m,436,{size:14,w:600});}));
    al(c,fin(t,13.2,.6),()=>K(c,'다른 조건은 고르게, 다른 것은 카페인뿐 → 점수 차이는 카페인 때문(인과)',480,474,{size:16,w:600}));
    al(c,fin(t,14.4,.6),()=>K(c,'스스로 고르게 했다면? 원래 집중 잘하는 사람이 한쪽에 몰려 원인을 가를 수 없다(혼입 변인)',480,506,{size:14,color:C.muted}));
  }});

/* ───────── 2장 ③ 정규분포 — 평균 · 표준편차 · 68-95-99.7 ───────── */
S.push({u:0,ch:'연구 방법과 통계',title:'정규분포 — 평균 · 표준편차 · 68-95-99.7',file:'ch02.html',
  sub:'많은 사람의 점수를 쌓으면 종 모양이 됩니다. 평균에서 표준편차(SD) 한 칸, 두 칸, 세 칸 안에 몇 %가 드는지 차례로 칠하고, 끝에는 한쪽으로 치우친 분포에서 평균이 끌려가는 모습을 봅니다.',
  fx:[{w:1,f:'평균 · 중앙값 · 최빈값',n:'좌우 대칭이면 셋이 같다'},{w:1,f:'표준편차(SD)',n:'평균에서 평균적으로 떨어진 거리 = 퍼짐'},{w:1,f:'68 · 95 · 99.7',n:'±1SD · ±2SD · ±3SD 안에 드는 비율'},{w:1,f:'편포',n:'꼬리 쪽으로 평균이 끌려간다 → 중앙값이 대표값'}],
  pts:['IQ는 평균 100, SD 15로 맞춘 점수입니다. 그래서 <em>85~115에 약 68%</em>, 70~130에 약 95%가 들어갑니다.',
    '평균이 같아도 SD가 다르면 다른 집단입니다. SD가 작으면 고르게 모여 있고, 크면 들쭉날쭉합니다.',
    '함정: 소득처럼 꼬리가 긴 자료에서 평균은 소수의 큰 값에 끌려갑니다. 이때는 <em>중앙값</em>이 ‘보통’을 더 잘 나타냅니다.'],
  dur:17,still:16.4,
  draw(c,t){
    const col=UC[0],AMB='#F4B544',cx=480,sg=110,B=400,HH=230,X=z=>cx+z*sg,Y=z=>B-HH*Math.exp(-z*z/2);
    for(let i=0;i<12;i++){const z0=-3+i*.5,h=(B-Y(z0+.25))*ease(seg(t,.4+i*.07,1.3+i*.07));
      if(h>0)box(c,X(z0)+3,B-h,sg*.5-6,h,3,ra(col,.35),null,0,{alpha:1-.75*fin(t,3,.6)});}
    const pc=seg(t,2.1,3.1);if(pc>0){const P=[];for(let z=-3.3;z<=-3.3+6.6*pc+1e-6;z+=.05)P.push([X(z),Y(z)]);poly(c,P,'#E6EDF5',2.5);}
    [[3,.08,8.8],[2,.16,6.6],[1,.3,4.4]].forEach(([s,a,t0])=>{const k=fin(t,t0,.8);if(k<=0)return;const P=[[X(-s),B]];for(let z=-s;z<=s+1e-6;z+=.05)P.push([X(z),Y(z)]);P.push([X(s),B]);poly(c,P,null,0,{fill:ra(col,a),alpha:k,close:true});});
    poly(c,[[X(-3.4),B],[X(3.4),B]],C.dim,1.5);
    al(c,fin(t,3.4,.5),()=>{poly(c,[[cx,B],[cx,Y(0)-6]],'#E6EDF5',1.5,{dash:[4,4]});K(c,'평균 = 중앙값 = 최빈값',cx,Y(0)-22,{size:14,w:600});});
    [-3,-2,-1,0,1,2,3].forEach(z=>al(c,fin(t,z===0?3.4:[4.4,6.6,8.8][Math.abs(z)-1],.5),()=>{poly(c,[[X(z),B-5],[X(z),B+5]],C.dim,1.5);
      K(c,String(100+15*z),X(z),B+18,{size:13,font:MONO});K(c,z?(z>0?'+':'−')+Math.abs(z)+'SD':'평균',X(z),B+36,{size:13,color:C.dim});}));
    [[1,'±1SD 안 약 68%',4.8],[2,'±2SD 안 약 95%',7.0],[3,'±3SD 안 약 99.7%',9.2]].forEach(([s,lab,t0],i)=>{const y=462+i*26;al(c,fin(t,t0,.5),()=>{
      poly(c,[[X(-s),y-6],[X(-s),y],[X(s),y],[X(s),y-6]],ra(col,.9),1.8);const w=kw(c,lab,14,600)+18;rr(c,cx-w/2,y-11,w,22,8,'#0E1B2A',ra(col,.9),1.2);K(c,lab,cx,y+.5,{size:14,w:600});});});
    al(c,fin(t,3.8,.6),()=>{rr(c,28,40,292,114,12,'#0E1B2A',ra(col,.6),1.4);T(c,'표준편차 (SD)',44,64,{size:16,w:600,color:col});
      T(c,'점수가 평균에서 평균적으로',44,90,{size:14});T(c,'얼마나 떨어져 있나 = 퍼짐의 크기',44,112,{size:14});T(c,'예: IQ 평균 100 · SD 15',44,138,{size:13.5,color:C.muted});});
    // 편포
    al(c,fin(t,10.6,.6),()=>{rr(c,628,40,304,224,12,'#0E1B2A',ra(AMB,.6),1.4);T(c,'한쪽 꼬리(편포) — 예: 소득',644,62,{size:14.5,w:600,color:AMB});
      const f=u=>Math.pow(u,.9)*Math.exp(-u*5.5),fm=f(.9/5.5),bx=650,bw=265,by=196,hy=u=>by-92*f(u)/fm,P=[];
      for(let u=0;u<=1.0001;u+=.01)P.push([bx+u*bw,hy(u)]);poly(c,P.concat([[bx+bw,by],[bx,by]]),AMB,2,{fill:ra(AMB,.15),close:true});
      [[690,'최빈값',11.4],[748,'중앙값',12.2],[806,'평균',13.0]].forEach(([x,s,a])=>al(c,fin(t,a,.4),()=>{poly(c,[[x,by],[x,hy((x-bx)/bw)]],'#E6EDF5',1.8,{dash:[3,3]});K(c,s,x,by+20,{size:13});}));
      al(c,fin(t,13.8,.5),()=>K(c,'평균이 꼬리로 끌려감 → 중앙값이 대표값',780,244,{size:13.5}));});
  }});

/* ───────── 3장 ① 활동전위 — 문턱을 넘으면 끝까지 간다 ───────── */
const PA_MY=[[160,250],[272,362],[384,474],[496,586],[608,698],[720,810]];   // 미엘린 마디
const PA_ND=[138,261,373,485,597,709,821,900];                                 // 신호가 서는 곳: 축삭 둔덕 · 랑비에 결절 · 축삭 종말
const PA_SP=[smooth([[3.8,-69],[3.92,-56],[4.0,-47],[4.28,30],[4.5,0],[4.75,-60],[4.95,-78],[5.2,-80],[5.7,-73],[6.0,-70]],8),
  smooth([[8.3,-70],[8.36,-56],[8.43,-45],[8.7,30],[8.92,0],[9.17,-60],[9.37,-78],[9.62,-80],[10.0,-73]],8)];
function PA_mv(x){ // 그래프 시간(0~10) → 막전위(mV): 약한 자극 둘(문턱 아래) + 활동전위 둘(보통 · 센 자극)
  for(const P of PA_SP)if(x>=P[0][0]&&x<=P[P.length-1][0])for(let i=1;i<P.length;i++)if(x<=P[i][0]){const a=P[i-1],b=P[i];return lerp(a[1],b[1],clamp((x-a[0])/((b[0]-a[0])||1)));}
  const b=(t0,a)=>x<t0?0:a*(1-Math.exp(-(x-t0)/.08))*Math.exp(-(x-t0)/.55);
  return -70+b(1,10)+b(2.4,16);}
S.push({u:0,ch:'뇌와 신경계',title:'활동전위 — 문턱을 넘으면 끝까지 간다',file:'ch03.html',
  sub:'세포체에 들어온 자극이 문턱(−55mV)을 넘는 순간 나트륨이 쏟아져 들어오며 전압이 뒤집힙니다. 아래 그래프는 한 지점의 전압, 위 그림은 그 신호가 미엘린 사이를 뛰어 축삭 끝까지 가는 모습입니다.',
  fx:[{w:1,f:'안정 전위 −70mV',n:'안쪽이 바깥보다 음(−)'},{w:1,f:'문턱 약 −55mV',n:'넘으면 발화, 못 넘으면 사라진다'},{w:1,f:'Na⁺ 유입 → K⁺ 유출',n:'탈분극 → 재분극 → 불응기'},{w:1,f:'도약 전도',n:'미엘린 사이 결절에서 결절로 — 빠르다'}],
  pts:['문턱을 넘으면 언제나 <em>같은 크기</em>로 끝까지 갑니다(전부 아니면 전무). 센 자극은 높이가 아니라 <em>발화 횟수</em>로 전해집니다.',
    '한 번 발화한 자리는 잠깐 쉬어야 합니다(<em>불응기</em>). 그래서 신호는 뒤로 가지 않고 한 방향으로만 달립니다.',
    '함정: 그래프의 네 번째 자극은 세 번째보다 훨씬 셌지만 활동전위의 <em>높이는 똑같습니다</em>.'],
  dur:18,still:17.3,
  draw(c,t){
    const col=UC[0],YEL='#FFD27A',NA='#FF9A4D',KC='#4FD1E8',Yv=v=>490-(v+80)/120*215,Xs=x=>120+x*50;
    const tau=t<4?3.9*seg(t,.8,4):t<6.4?lerp(3.9,5.3,seg(t,4,6.4)):lerp(5.3,10,seg(t,6.4,9.6));   // 활동전위 부분은 느리게
    // ── 위: 뉴런
    [[-46,-40],[-58,-4],[-44,40]].forEach(([dx,dy])=>poly(c,[[80,130],[80+dx,130+dy]],ra(col,.7),2.5));
    dot(c,80,130,32,'#141F33');dot(c,80,130,32,ra(col,.22),{stroke:col,lw:2});
    rr(c,108,122,778,16,8,'#16263A',C.line,1.5);
    [[906,106],[912,130],[906,154]].forEach(([x,y])=>{poly(c,[[884,130],[x,y]],C.line,3);dot(c,x,y,9,'#16263A',{stroke:col,lw:1.8});});
    PA_MY.forEach(([a,b])=>rr(c,a,113,b-a,34,14,ra(col,.18),ra(col,.6),1.5));
    K(c,'세포체',80,186,{size:13,color:C.muted});K(c,'축삭 종말',900,186,{size:13,color:C.muted});
    K(c,'미엘린 수초',429,92,{size:13,color:C.muted});poly(c,[[429,100],[429,112]],C.dim,1);
    K(c,'랑비에 결절',485,172,{size:13,color:C.muted});poly(c,[[485,149],[485,163]],C.dim,1);
    poly(c,[[138,80],[138,116]],'#C9D4E0',2);dot(c,138,118,3,'#C9D4E0');K(c,'여기서 전압을 잰다',138,70,{size:13,color:C.muted});
    const v=PA_mv(tau);if(tau<10&&v>-55)dot(c,138,130,13,ra(YEL,.5),{glow:18});
    const na=win(t,4.0,5.3,.25),kk=win(t,5.0,6.5,.25);
    for(let i=0;i<3;i++){const f=(t*1.6+i/3)%1;
      if(na>0)dot(c,128+i*9,lerp(86,126,f),3.5,NA,{alpha:na*(1-f*.5)});
      if(kk>0)dot(c,128+i*9,lerp(134,174,f),3.5,KC,{alpha:kk*(1-f*.5)});}
    al(c,fin(t,4.0,.3)*(na>0?1:.8),()=>T(c,'Na⁺ 들어옴',156,100,{size:13,color:NA,w:600}));
    al(c,fin(t,5.0,.3)*(kk>0?1:.8),()=>T(c,'K⁺ 나감',156,164,{size:13,color:KC,w:600}));
    const tr=t-10.4;
    if(tr>0){const hop=.62,j=Math.min(PA_ND.length-1,Math.floor(tr/hop)),f=(tr-j*hop)/hop;
      PA_ND.forEach((x,i)=>{if(i<j)dot(c,x,130,6,ra('#91A5BA',.45));});
      if(j>0&&f<.5){const x0=PA_ND[j-1],x1=PA_ND[j],P=[];for(let s=0;s<=1.0001;s+=.1)P.push([lerp(x0,x1,s),130-18*Math.sin(Math.PI*s)]);poly(c,P.slice(0,Math.max(2,Math.round(f/.5*10)+1)),ra(YEL,.7),2,{dash:[4,4]});}
      dot(c,PA_ND[j],130,j===PA_ND.length-1?11:9,YEL,{glow:16});}
    al(c,fin(t,10.4,.5),()=>K(c,'결절에서 결절로 뛰어 전달(도약 전도) — 크기는 끝까지 그대로',480,214,{size:14,color:YEL}));
    // ── 아래: 한 지점의 막전위
    arw(c,120,500,630,500,C.dim,1.5,8);arw(c,120,500,120,262,C.dim,1.5,8);
    T(c,'막전위 (mV)',128,262,{size:13,color:C.muted});T(c,'시간 →',626,516,{size:13,color:C.muted,align:'right'});
    [[30,'+30'],[0,'0'],[-55,'−55'],[-70,'−70']].forEach(([m,s])=>T(c,s,112,Yv(m),{size:13,color:C.dim,font:MONO,align:'right'}));
    poly(c,[[120,Yv(-55)],[620,Yv(-55)]],'#FF7A8A',1.5,{dash:[6,5]});T(c,'문턱 −55mV',436,Yv(-55)-10,{size:13,color:'#FF7A8A'});
    T(c,'안정 전위 −70mV',126,Yv(-70)+14,{size:13,color:C.muted});
    if(tau>0){const P=[];for(let x=0;x<=tau+1e-6;x+=.02)P.push([Xs(x),Yv(PA_mv(x))]);poly(c,P,YEL,2.5);dot(c,Xs(tau),Yv(PA_mv(tau)),4.5,YEL,{glow:10});}
    [[1,'약'],[2.4,'약'],[3.8,'충분'],[8.3,'강']].forEach(([x,s])=>{if(tau>=x){arw(c,Xs(x),522,Xs(x),505,'#C9D4E0',1.8,6);T(c,s,Xs(x)+6,516,{size:13,color:C.muted});}});
    const A=a=>clamp((tau-a)*4);
    al(c,A(2.6),()=>{T(c,'약한 자극 → 문턱 아래',128,408,{size:13});T(c,'그냥 사라진다',128,426,{size:13});});
    al(c,A(4.05),()=>T(c,'Na⁺ 유입 → 탈분극',316,300,{size:13,color:NA,align:'right'}));
    al(c,A(4.25),()=>T(c,'+30mV',344,282,{size:13,color:YEL,font:MONO}));
    al(c,A(4.6),()=>T(c,'K⁺ 유출 → 회복',378,372,{size:13,color:KC}));
    al(c,A(5.0),()=>T(c,'잠깐 더 내려감 = 불응기',378,392,{size:13,color:C.muted}));
    al(c,A(8.75),()=>K(c,'더 센 자극 → 높이는 그대로',560,276,{size:13,color:YEL}));
    // 오른쪽: 순서
    [['① 안정 전위 −70mV','안쪽이 바깥보다 음(−) · Na⁺는 바깥에 많다',.8],['② 약한 자극은 사라진다','문턱(−55mV)을 못 넘으면 발화 없음',2.0],['③ 문턱을 넘으면 Na⁺ 통로가 열린다','Na⁺가 들어와 순간 +30mV로 뒤집힌다',4.1],['④ K⁺가 나가며 회복 · 불응기','잠깐 다시 발화 못 함 → 한 방향으로만',5.0],['⑤ 같은 크기로 끝까지 — 전부 아니면 전무','미엘린 사이 결절에서 결절로 뛴다',10.4]]
      .forEach(([a,b,s],i)=>{const on=fin(t,s,.4),y=290+i*46;al(c,.3+.7*on,()=>{T(c,a,652,y,{size:14.5,w:600,color:on>.5?C.text:C.muted});T(c,b,652,y+19,{size:13,color:on>.5?C.muted:C.dim});});});
  }});

/* ───────── 3장 ② 시냅스 — 방출 · 결합 · 재흡수, 그리고 SSRI ───────── */
const PA_VS=[[205,110],[255,150],[300,105],[345,150],[395,110]];   // 소포
const PA_RCP=[220,270,330,380];                                      // 수용체 x
const PA_TR=[215,385];                                               // 재흡수 통로 x
S.push({u:0,ch:'뇌와 신경계',title:'시냅스 — 방출 · 결합 · 재흡수, 그리고 SSRI',file:'ch03.html',
  sub:'활동전위가 축삭 종말에 닿으면 신경전달물질이 틈을 건너 수용체에 붙고, 남은 물질은 재흡수 통로로 돌아갑니다. 뒤에서는 SSRI가 그 통로를 막아 세로토닌이 틈에 오래 머무는 모습을 봅니다.',
  fx:[{w:1,f:'방출',n:'소포가 막과 합쳐져 물질을 틈으로 내보낸다'},{w:1,f:'결합',n:'맞는 수용체에만 붙어 흥분 · 억제 신호'},{w:1,f:'재흡수',n:'보낸 쪽이 남은 물질을 회수 → 신호 끝'},{w:1,f:'작용제 · 길항제 · 재흡수 차단',n:'약물이 끼어드는 세 방식'}],
  pts:['뉴런 안은 전기, 뉴런 사이는 <em>화학</em>입니다. 활동전위가 도착해야 물질이 나오고, 수용체에 붙어야 다음 뉴런에 신호가 생깁니다.',
    'SSRI는 세로토닌의 <em>재흡수 통로</em>를 막아 틈 안에 오래 남게 합니다. 코카인은 같은 방식으로 도파민의 재흡수를 막습니다.',
    '함정: SSRI는 첫날부터 틈의 세로토닌을 늘리지만 기분이 나아지기까지는 보통 <em>몇 주</em>가 걸립니다. ‘세로토닌 부족 = 우울’은 지나친 단순화입니다.'],
  dur:18,still:17.2,
  draw(c,t){
    const col=UC[0],YEL='#FFD27A',RD='#FF7A8A',CY='#4FD1E8';
    rr(c,278,-6,44,62,10,'#16263A',C.line,1.5);
    const ap=seg(t,.4,1.3);if(ap>0&&ap<1)dot(c,300,lerp(0,50,ap),7,YEL,{glow:14});
    const fl=win(t,1.2,2.0,.25);
    box(c,150,40,300,160,56,'#141F33',fl>0?YEL:col,2,fl>0?{glow:20*fl,gc:YEL}:{});box(c,150,40,300,160,56,ra(col,.1),null,0);
    K(c,'보내는 뉴런 · 축삭 종말',300,70,{size:13.5,color:C.muted});
    PA_VS.forEach(([x,y],j)=>{let vx=x,vy=y,a=1;
      if(j===1||j===3){vy=lerp(y,184,ease(seg(t,2.0,2.7)));a=1-seg(t,2.7,3.1);}
      if(j===0||j===4){const k=ease(seg(t,9.9,10.5));vx=lerp(x,j?375:225,k);vy=lerp(y,184,k);a=1-seg(t,10.5,10.9);}
      if(a<=0)return;dot(c,vx,vy,17,ra(col,.18),{stroke:ra(col,.8),lw:1.5,alpha:a});
      for(let m=0;m<4;m++)dot(c,vx+Math.cos(m*1.57+.6)*7,vy+Math.sin(m*1.57+.6)*7,3.2,YEL,{alpha:a});});
    box(c,150,252,300,128,40,ra('#91A5BA',.08),ra('#91A5BA',.6),2);
    K(c,'받는 뉴런 · 수상돌기',300,352,{size:13.5,color:C.muted});
    T(c,'시냅스 틈',462,226,{size:13,color:C.muted});
    const lit=Math.max(win(t,3.8,6.9,.3),fin(t,11.3,.4));
    PA_RCP.forEach(x=>{rr(c,x-12,250,24,14,5,ra(YEL,.08+.45*lit),lit>.3?YEL:ra('#E6EDF5',.6),1.6);
      if(lit>0)for(let m=0;m<2;m++){const q=10+((t*28+m*14)%28);arc(c,x,266,q,.15*Math.PI,.85*Math.PI,ra(YEL,.5*lit*(1-(q-10)/28)),2);}});
    PA_TR.forEach(x=>{rr(c,x-9,190,6,20,2,CY,null,0);rr(c,x+3,190,6,20,2,CY,null,0);});
    T(c,'재흡수 통로',140,202,{size:13,color:CY,align:'right'});poly(c,[[144,202],[204,200]],ra(CY,.5),1);
    T(c,'수용체',140,258,{size:13,color:YEL,align:'right'});poly(c,[[144,258],[206,257]],ra(YEL,.5),1);
    const bump=win(t,12.9,13.4,.15);
    PA_TR.forEach(x=>al(c,fin(t,9.8,.5),()=>{rr(c,x-14,186,28,26,7,RD,bump>0?'#FFFFFF':null,2);K(c,'SSRI',x,172,{size:13,w:700,color:RD});}));
    // 신경전달물질 알갱이: 앞 = 정상(방출 → 결합 → 재흡수), 뒤 = SSRI(통로가 막혀 틈에 남는다)
    const tgt=i=>i%3===2?[205+rnd(i+3)*190,214+rnd(i+7)*24]:[PA_RCP[i%4]+(rnd(i)-.5)*8,244];
    for(let i=0;i<12;i++){const src=i<6?[255,200]:[345,200],tA=2.9+i*.03,lv=5.9+i*.07,g=tgt(i),tp=[PA_TR[i%2],206];
      if(t<tA||t>lv+1.8)continue;let a=1;const k1=ease(seg(t,tA,tA+.9));let p=[lerp(src[0],g[0],k1)+Math.sin(t*5+i)*3*(1-k1),lerp(src[1],g[1],k1)];
      if(t>lv){const k2=ease(seg(t,lv,lv+1.1));p=[lerp(g[0],tp[0],k2),lerp(g[1],tp[1],k2)];}
      if(t>lv+1.1){p=[tp[0],lerp(tp[1],176,ease(seg(t,lv+1.1,lv+1.6)))];a=1-seg(t,lv+1.4,lv+1.8);}
      dot(c,p[0],p[1],4,YEL,{alpha:a,glow:6});}
    for(let i=0;i<14;i++){const src=i%2?[375,200]:[225,200],tA=10.5+i*.03,g=tgt(i+20),tp=[PA_TR[i%2],206];
      if(t<tA)continue;const k1=ease(seg(t,tA,tA+.9));let p=[lerp(src[0],g[0],k1),lerp(src[1],g[1],k1)];
      if(t>11.4){const w2=Math.sin(t*1.3+i*1.9),bk=win(t,12.3,13.6,.5)*.6;p=[g[0]+14*w2,g[1]+(g[1]>240?-6*Math.abs(w2):6*w2)];p=[lerp(p[0],tp[0],bk),lerp(p[1],tp[1],bk)];}
      dot(c,p[0],p[1],4,YEL,{glow:6});}
    // 오른쪽: 순서와 약물
    T(c,'신호가 시냅스를 건너는 순서',610,40,{size:14,color:C.muted});
    [['① 활동전위가 축삭 종말에 도착','전기 신호가 끝까지 달려온다',.6],['② 소포가 열리며 물질 방출','신경전달물질이 틈으로 쏟아진다',2.2],['③ 수용체에 결합 → 다음 뉴런 신호','열쇠와 자물쇠처럼 맞는 자리에만',3.8],['④ 남은 물질은 재흡수로 회수','보낸 쪽이 다시 빨아들여 신호를 끝낸다',6.0],['⑤ SSRI: 재흡수 통로를 막는다','세로토닌이 틈에 더 오래 남는다',9.8]]
      .forEach(([a,b,s],i)=>{const on=fin(t,s,.4),y=76+i*56;al(c,.3+.7*on,()=>{T(c,a,610,y,{size:15,w:600,color:on>.5?(i===4?RD:C.text):C.muted});T(c,b,610,y+21,{size:13,color:on>.5?C.muted:C.dim});});});
    al(c,fin(t,14.0,.5),()=>{rr(c,600,352,335,118,12,'#0E1B2A',C.line,1.4);T(c,'약물이 끼어드는 세 가지 방식',614,374,{size:14,w:600});
      T(c,'작용제 — 수용체를 켠다 (모르핀)',614,400,{size:13.5});T(c,'길항제 — 수용체를 막는다 (날록손)',614,424,{size:13.5});T(c,'재흡수 차단 — SSRI · 코카인',614,448,{size:13.5});});
    al(c,win(t,6.0,9.8,.4),()=>K(c,'정상: 쓰고 남은 물질은 재흡수 통로로 돌아가 신호가 끝난다',300,420,{size:15}));
    al(c,fin(t,10.2,.5),()=>{K(c,'SSRI가 통로를 막으면 → 세로토닌이 틈에 오래 남아',300,420,{size:15,w:600});K(c,'수용체를 더 오래 자극한다',300,446,{size:15,w:600});});
    al(c,fin(t,14.8,.5),()=>K(c,'단, 기분이 나아지기까지는 보통 몇 주 — ‘세로토닌 부족 = 우울’은 지나친 단순화',300,490,{size:13,color:C.muted}));
  }});

/* ───────── 3장 ③ 분리뇌 실험 — 말하는 뇌, 아는 손 ───────── */
function PA_keyI(c,x,y){c.save();c.strokeStyle='#F4B544';c.lineWidth=3;c.lineCap='round';c.beginPath();c.arc(x-9,y,6,0,TAU);c.moveTo(x-3,y);c.lineTo(x+13,y);c.moveTo(x+8,y);c.lineTo(x+8,y+5);c.moveTo(x+12,y);c.lineTo(x+12,y+5);c.stroke();c.restore();}   // 열쇠
S.push({u:0,ch:'뇌와 신경계',title:'분리뇌 실험 — 말하는 뇌, 아는 손',file:'ch03.html',
  sub:'뇌량을 자른 환자가 화면 가운데를 보는 동안 한쪽 시야에만 단어를 비춥니다. 오른쪽 시야는 왼쪽 반구로, 왼쪽 시야는 오른쪽 반구로만 갑니다. 말을 하는 쪽은 왼쪽 반구입니다.',
  fx:[{w:1,f:'엇갈린 연결',n:'왼쪽 시야 · 왼손 ↔ 오른쪽 반구'},{w:1,f:'좌반구',n:'대부분의 사람에게 말 · 언어'},{w:1,f:'우반구',n:'공간 · 얼굴 — 말은 못 해도 이해한다'},{w:1,f:'뇌량',n:'두 반구를 잇는 신경섬유 다발'}],
  pts:['왼쪽 시야의 ‘열쇠’는 오른쪽 반구에만 닿습니다. 말하는 왼쪽 반구는 몰라서 “못 봤다”고 하지만 <em>왼손은 열쇠를 집습니다</em>.',
    '뇌량이 멀쩡하면 두 반구는 늘 정보를 나눕니다. 이 실험은 뇌량을 잘라야만 <em>각 반구가 따로 아는 것</em>이 드러난다는 것을 보여 줍니다.',
    '함정: 이 연구에서 ‘좌뇌형 · 우뇌형 인간’이 나온 것이 아닙니다. 보통 사람에게 <em>한쪽 반구를 주로 쓰는 성격 유형은 없습니다</em>.'],
  dur:18,still:17.2,
  draw(c,t){
    const col=UC[0],RD='#FF7A8A',AMB='#F4B544',GR='#7BE07F',HL=[432,248],HR=[528,248];
    T(c,'환자를 뒤에서 내려다본 그림',20,30,{size:13,color:C.dim});
    rr(c,250,18,460,84,10,'#0E1B2A',C.line,1.5);poly(c,[[480,24],[480,38]],ra('#91A5BA',.25),1,{dash:[3,4]});
    K(c,'왼쪽 시야',330,88,{size:13,color:C.dim});K(c,'오른쪽 시야',630,88,{size:13,color:C.dim});
    al(c,fin(t,1.6,.4),()=>{K(c,'+',480,52,{size:22,w:600});K(c,'가운데 + 를 본다',480,82,{size:13,color:C.muted});});
    const wA=win(t,2.4,3.1,.08),wB=win(t,7.0,7.7,.08);
    K(c,'컵',630,52,{size:24,w:700,color:AMB,alpha:Math.max(wA,t>3.1?.3:0)});
    K(c,'열쇠',330,52,{size:24,w:700,color:AMB,alpha:Math.max(wB,t>7.7?.3:0)});
    // 머리와 두 반구
    al(c,fin(t,.3,.5),()=>{
      c.save();c.beginPath();c.ellipse(480,248,108,112,0,0,TAU);c.fillStyle='rgba(255,255,255,.03)';c.fill();c.strokeStyle=ra('#E6EDF5',.4);c.lineWidth=2;c.stroke();c.restore();
      dot(c,452,140,5,'#E6EDF5');dot(c,508,140,5,'#E6EDF5');
      const gA=win(t,2.9,6.6,.3),gB=fin(t,7.5,.4);
      [[HL,gA,'좌반구','말 · 언어'],[HR,gB,'우반구','공간 · 왼손']].forEach(([p,g,n,d])=>{
        c.save();c.beginPath();c.ellipse(p[0],p[1],44,92,0,0,TAU);c.fillStyle=ra(col,.1+.3*g);c.fill();c.strokeStyle=g>.3?col:ra(col,.6);c.lineWidth=2;c.stroke();c.restore();
        if(g>0)dot(c,p[0],p[1]-24,24,ra(col,.25*g),{glow:24});
        K(c,n,p[0],292,{size:14,w:600});K(c,d,p[0],312,{size:13,color:C.muted});});});
    al(c,fin(t,1.0,.5),()=>{rr(c,466,226,28,44,8,ra(col,.4),null,0);poly(c,[[480,214],[480,282]],RD,2.5,{dash:[5,4]});crs(c,480,248,8,RD);K(c,'뇌량 절단',480,382,{size:13,color:RD,w:600});});
    const pL=[[340,102],[480,142],[528,192]],pR=[[620,102],[480,142],[432,192]];
    al(c,fin(t,1.6,.4),()=>{poly(c,pL,ra('#91A5BA',.3),1.5);poly(c,pR,ra('#91A5BA',.3),1.5);});
    const fA=win(t,2.5,3.9,.2),fB=win(t,7.1,8.6,.2);
    if(fA>0)al(c,fA,()=>flow(c,pR,t,AMB,3,4,.8));if(fB>0)al(c,fB,()=>flow(c,pL,t,AMB,3,4,.8));
    // 말풍선 — 말은 좌반구가 한다
    const bub=(s,a)=>al(c,a,()=>{rr(c,640,132,290,46,14,'#13243A',ra('#E6EDF5',.6),1.5);poly(c,[[660,178],[600,206],[684,178]],ra('#E6EDF5',.6),1.5,{fill:'#13243A',close:true});K(c,s,785,155,{size:16,w:600});});
    T(c,'환자의 말',644,120,{size:13,color:C.dim,alpha:fin(t,3.8,.4)});
    bub('“컵이요”',win(t,3.8,6.6,.3));bub('“아무것도 못 봤어요”',fin(t,8.8,.4));
    al(c,fin(t,4.2,.5),()=>{T(c,'시행 1 · 오른쪽 시야에 ‘컵’',620,232,{size:15,w:600,color:AMB});T(c,'→ 좌반구(말)에 도착',620,256,{size:14});T(c,'입: “컵이요”',620,278,{size:14});chk(c,722,278,7,GR);});
    [['시행 2 · 왼쪽 시야에 ‘열쇠’',8.0,15,600,AMB],['→ 우반구에만 도착',8.4,14,500,C.text],['입: “아무것도 못 봤어요”',9.0,14,500,C.text],['왼손: 열쇠를 집는다',12.0,14,500,C.text]]
      .forEach(([s,a,z,w,cl],i)=>al(c,fin(t,a,.5),()=>T(c,s,30,160+i*24,{size:z,w,color:cl})));
    al(c,fin(t,12.0,.5),()=>chk(c,182,232,7,GR));
    al(c,fin(t,12.6,.5),()=>{T(c,'본 것은 우반구, 말하는 것은 좌반구',30,268,{size:13.5,color:C.muted});T(c,'→ 말로는 몰라도 손은 안다',30,290,{size:13.5,color:C.muted});});
    // 가려진 물건과 두 손
    al(c,fin(t,1.2,.5),()=>{rr(c,140,440,280,62,12,'#0E1B2A',C.line,1.4);T(c,'가려진 물건',130,471,{size:13,color:C.muted,align:'right'});
      if(t<11)PA_keyI(c,192,471);
      poly(c,[[268,460],[292,460],[288,484],[272,484]],'#C9D4E0',2,{close:true});poly(c,[[350,482],[392,460]],'#C9D4E0',4);});
    const k1=ease(seg(t,10,11)),k2=ease(seg(t,11,12)),hx=lerp(110,192,k1),hy=lerp(lerp(400,462,k1),412,k2);
    al(c,fin(t,1.2,.5),()=>{rr(c,hx-14,hy-11,28,22,10,ra('#E6EDF5',.85),null,0);K(c,'왼손',hx,hy-24,{size:13});if(t>=11)PA_keyI(c,hx+2,hy+4);
      rr(c,836,389,28,22,10,ra('#E6EDF5',.85),null,0);K(c,'오른손',850,376,{size:13});});
    al(c,fin(t,13.6,.6),()=>K(c,'평소엔 뇌량이 두 반구를 늘 잇는다 — ‘좌뇌형 · 우뇌형 인간’은 근거 없음',480,524,{size:15,w:600}));
  }});

/* ───────── 4장 ① 신호 탐지 — 적중 · 오경보 · 판단 기준 ───────── */
const PA_DC=[[0,.75],[8.2,.75],[9.0,0],[10.8,0],[11.6,1.6],[13.4,1.6],[14.6,1.3]];   // 판단 기준(잡음 SD 단위)
const PA_DD=[[0,1.5],[13.6,1.5],[14.8,2.6]];                                          // 민감도 d′
const PA_MD=[[4.6,'중립 기준','두 가지 실수가 비슷하게 나온다'],[8.2,'느슨한 기준 — 놓치면 큰일일 때','적중 ↑  오경보도 ↑ (암 검진 · 공항 검색)'],[11.0,'엄격한 기준 — 헛경보가 비쌀 때','오경보 ↓  놓침 ↑'],[13.6,'민감도 d′ ↑ — 훈련 · 좋은 장비','두 분포가 멀어져 놓침 · 오경보 모두 ↓']];
S.push({u:1,ch:'감각과 지각',title:'신호 탐지 — 적중 · 오경보 · 판단 기준',file:'ch04.html',
  sub:'희미한 신호를 ‘있다’고 할지 말지는 감각의 민감도와 판단 기준이 함께 정합니다. 기준선을 옮길 때와 두 분포가 멀어질 때 네 칸의 비율이 어떻게 바뀌는지 보세요.',
  fx:[{w:1,f:'적중 · 놓침',n:'신호가 있을 때 “있다” / “없다”'},{w:1,f:'오경보 · 정기각',n:'신호가 없을 때 “있다” / “없다”'},{w:1,f:'판단 기준',n:'기대와 실수의 대가가 정한다'},{w:1,f:'민감도 d′',n:'두 분포가 떨어진 정도 — 훈련 · 장비'}],
  pts:['기준을 낮추면(느슨하게) <em>적중과 오경보가 함께</em> 늘고, 높이면(엄격하게) 둘 다 줄어듭니다. 한 실수를 줄이면 다른 실수가 늘어납니다.',
    '두 실수를 함께 줄이는 길은 <em>민감도</em>를 높이는 것뿐입니다. 신호와 잡음의 분포가 멀어지면 겹치는 부분이 줄어듭니다.',
    '함정: “못 느꼈다”가 꼭 감각이 둔하다는 뜻은 아닙니다. <em>기준이 엄격해서</em> “없다”고 답했을 수도 있습니다.'],
  dur:18,still:17.2,
  draw(c,t){
    const SG=UC[1],NZ='#91A5BA',GR='#7BE07F',RD='#FF7A8A',AM='#F4B544',B=320,HH=190,X=z=>70+(z+3.2)*55,Y=(z,m)=>B-HH*Math.exp(-(z-m)*(z-m)/2);
    const cr=PA_key(PA_DC,t),d=PA_key(PA_DD,t),xc=X(cr);
    const area=(m,z0,z1,fill,a)=>{if(z1<=z0||a<=0)return;const P=[[X(z0),B]];for(let z=z0;z<=z1+1e-6;z+=.05)P.push([X(z),Y(z,m)]);P.push([X(z1),B]);poly(c,P,null,0,{fill,alpha:a,close:true});};
    const ka=fin(t,4.0,.8);
    area(0,-3.2,cr,ra(NZ,.14),ka);area(0,cr,5.6,ra(RD,.38),ka);area(d,-3.2,cr,ra(AM,.22),ka);area(d,cr,5.6,ra(GR,.36),ka);
    const curve=(m,cl,p)=>{if(p<=0)return;const P=[];for(let z=-3.2;z<=-3.2+8.8*p+1e-6;z+=.05)P.push([X(z),Y(z,m)]);poly(c,P,cl,2.4);};
    curve(0,NZ,seg(t,.4,1.6));curve(d,SG,seg(t,2.0,3.2));
    arw(c,60,B,566,B,C.dim,1.5,8);
    al(c,fin(t,1.2,.4),()=>K(c,'잡음만',X(0),B-HH-16,{size:14,w:600,color:NZ}));
    al(c,fin(t,2.8,.4),()=>K(c,'신호 + 잡음',X(d),B-HH-16,{size:14,w:600,color:SG}));
    al(c,fin(t,3.6,.5),()=>{poly(c,[[xc,92],[xc,B+8]],'#E6EDF5',2.2);K(c,'판단 기준',xc,82,{size:14,w:600});
      T(c,'← “없다”',xc-8,340,{size:13.5,align:'right',color:C.muted});T(c,'“있다” →',xc+8,340,{size:13.5});});
    T(c,'느껴진 감각의 세기 →',556,364,{size:13,color:C.muted,align:'right'});
    // 네 칸 표
    al(c,fin(t,4.6,.5),()=>{const Hh=1-PA_phi(cr-d),Ff=1-PA_phi(cr);
      K(c,'“있다” 응답',750,85,{size:13.5,color:C.muted});K(c,'“없다” 응답',870,85,{size:13.5,color:C.muted});
      K(c,'신호 있음',645,135,{size:14,w:600});K(c,'신호 없음',645,205,{size:14,w:600});
      [[690,100,'적중',Hh,GR],[810,100,'놓침',1-Hh,AM],[690,170,'오경보',Ff,RD],[810,170,'정기각',1-Ff,NZ]].forEach(([x,y,n,v,cl])=>{
        rr(c,x+3,y+3,114,64,10,ra(cl,.12),ra(cl,.7),1.5);K(c,n,x+60,y+24,{size:14.5,w:600,color:cl});K(c,Math.round(v*100)+'%',x+60,y+50,{size:20,font:MONO,w:600});});});
    al(c,fin(t,4.6,.5),()=>rr(c,600,262,330,70,12,'#0E1B2A',C.line,1.4));
    const mi=PA_MD.filter(m=>t>=m[0]).length-1;
    if(mi>=0){const show=(m,j,a)=>al(c,a,()=>{K(c,m[1],765,284,{size:15,w:600,color:j===3?SG:C.text});K(c,m[2],765,310,{size:13.5,color:C.muted});});
      if(mi>0)show(PA_MD[mi-1],mi-1,1-fin(t,PA_MD[mi][0],.3));show(PA_MD[mi],mi,fin(t,PA_MD[mi][0],.3));}
    al(c,fin(t,12.4,.6),()=>K(c,'① 기준을 옮기면 적중과 오경보가 함께 오르내린다 — 한 실수를 줄이면 다른 실수가 는다',480,416,{size:16,w:600}));
    al(c,fin(t,15.0,.6),()=>K(c,'② 둘 다 줄이려면 민감도(d′)를 높여야 한다 — 두 분포가 멀어진다',480,452,{size:16,w:600,color:SG}));
    al(c,fin(t,15.8,.6),()=>K(c,'예: 영상의학과 판독 · 공항 검색 · 화재 경보기 · 밤중의 아기 울음',480,492,{size:13.5,color:C.muted}));
  }});

/* ───────── 4장 ② 게슈탈트 — 점이 묶여 형태가 되는 규칙 ───────── */
const PA_GN=[['근접성','가까운 것끼리 묶는다','→ 세로 세 묶음'],['유사성','비슷한 것끼리 묶는다','→ 가로줄로 보인다'],['폐쇄성','빈틈을 메워 완성한다','→ 없는 삼각형이 보인다'],['연속성','부드럽게 이어 본다','→ 교차하는 두 선'],['전경–배경','형태와 바탕을 가른다','→ 꽃병? 마주 본 얼굴?']];
const PA_VZ=smooth([[50,0],[44,12],[30,34],[17,52],[27,64],[19,76],[24,84],[20,92],[29,108],[24,122],[33,138],[50,156],[52,168],[44,176]],6);   // 루빈의 꽃병 오른쪽 윤곽 [가운데에서 거리, 아래로]
S.push({u:1,ch:'감각과 지각',title:'게슈탈트 — 점이 묶여 형태가 되는 규칙',file:'ch04.html',
  sub:'같은 점과 조각인데 거리 · 색 · 방향 · 이어짐만 바뀌면 뇌가 묶는 방식이 달라집니다. 다섯 칸에서 규칙이 작동하는 순간을 차례로 보세요.',
  fx:[{w:1,f:'근접성 · 유사성',n:'가까운 것끼리 / 비슷한 것끼리 묶는다'},{w:1,f:'폐쇄성 · 연속성',n:'빈틈을 메운다 / 부드럽게 이어 본다'},{w:1,f:'전경–배경',n:'형태와 바탕을 가른다 — 한 번에 하나만'},{w:1,f:'게슈탈트',n:'전체는 부분의 합과 다르다'}],
  pts:['첫 칸의 점은 개수도 크기도 그대로입니다. <em>사이 거리</em>만 바뀌었는데 세로 세 묶음으로 보입니다.',
    '셋째 칸에는 삼각형이 그려져 있지 않습니다. 뇌가 끊긴 모서리를 <em>이어 붙여</em> 없는 형태를 봅니다.',
    '함정: 꽃병과 두 얼굴은 <em>동시에</em> 보이지 않습니다. 자극은 그대로인데 무엇을 전경으로 삼느냐가 번갈아 바뀝니다.'],
  dur:18,still:17.2,
  draw(c,t){
    const col=UC[1],AMB='#F4B544',WH='#E6EDF5',T0=[.4,3.4,6.4,9.4,12.4];
    PA_GN.forEach(([n,a,b],i)=>{const px=22+i*186,cx=px+86,cy=180,on=fin(t,T0[i],.5),k=ease(seg(t,T0[i]+.9,T0[i]+2.1));
      al(c,.25+.75*on,()=>{rr(c,px,70,172,220,14,'#0E1B2A',on>.5?ra(col,.7):C.line,1.5);K(c,n,cx,50,{size:16,w:600,color:on>.5?col:C.muted});});
      if(on<=0)return;
      al(c,on,()=>{
        if(i===0){const A=[-60,-36,-12,12,36,60],G=[-62,-46,-8,8,46,62];
          for(let q=0;q<6;q++)for(let r=0;r<4;r++)dot(c,cx+lerp(A[q],G[q],k),cy-45+r*30,5,WH);
          if(k>.95)[-54,0,54].forEach(dx=>poly(c,[[cx+dx-18,cy-60],[cx+dx+18,cy-60],[cx+dx+18,cy+60],[cx+dx-18,cy+60]],ra(col,.6),1.2,{dash:[3,4],close:true}));}
        else if(i===1){for(let q=0;q<5;q++)for(let r=0;r<5;r++){const x=cx-52+q*26,y=cy-52+r*26;
          if(r%2===0)dot(c,x,y,6,PA_mix('#91A5BA','#4FD1E8',k));else{dot(c,x,y,6,'#91A5BA',{alpha:1-k});dot(c,x,y,5.5,null,{stroke:WH,lw:2,alpha:k});}}}
        else if(i===2){[-Math.PI/2,Math.PI/6,Math.PI*5/6].forEach((ang,j)=>{const vx=cx+Math.cos(ang)*58,vy=cy+8+Math.sin(ang)*58,th=Math.atan2(cy+8-vy,cx-vx)+(1-k)*(1.6+j*1.3);
          c.save();c.fillStyle=WH;c.beginPath();c.moveTo(vx,vy);c.arc(vx,vy,27,th+Math.PI/6,th-Math.PI/6+TAU);c.closePath();c.fill();c.restore();});}
        else if(i===3){for(let j=0;j<11;j++){const s=-1+j*.2,x=cx+s*66;dot(c,x,cy+s*58,5,PA_mix('#91A5BA','#4FD1E8',k));if(j!==5)dot(c,x,cy-50*Math.sin(s*Math.PI/2),5,PA_mix('#91A5BA',AMB,k));}}
        else{const p=k*(.5+.5*Math.sin((t-T0[i]-1.4)*2.2)),bg=PA_mix('#1B2B40',WH,p),fg=PA_mix('#4FD1E8','#0E1B2A',p);
          box(c,px+8,78,156,204,10,bg,null,0);
          c.save();c.fillStyle=fg;c.beginPath();PA_VZ.forEach(([dx,dy],j)=>j?c.lineTo(cx+dx,92+dy):c.moveTo(cx+dx,92+dy));for(let j=PA_VZ.length-1;j>=0;j--)c.lineTo(cx-PA_VZ[j][0],92+PA_VZ[j][1]);c.closePath();c.fill();c.restore();}
      });
      al(c,fin(t,T0[i]+2.2,.5),()=>{K(c,a,cx,312,{size:13.5});K(c,b,cx,334,{size:13,color:col});});});
    al(c,fin(t,15.6,.6),()=>K(c,'낱개 점이 아니라 묶인 ‘전체 형태’를 먼저 본다 — 전체는 부분의 합과 다르다',480,400,{size:17,w:600}));
    al(c,fin(t,16.0,.6),()=>K(c,'쓰임: 화면 디자인 — 관련 버튼은 가까이 · 같은 색으로, 다른 기능은 떨어뜨려 놓는다',480,436,{size:14.5,color:C.muted}));
    al(c,fin(t,16.3,.5),()=>K(c,'지나치면 착각도 — 구름 속 얼굴 · 별자리처럼 없는 형태를 본다',480,470,{size:14,color:C.muted}));
  }});

/* ───────── 5장 ① 보이지 않는 고릴라 — 무주의 맹시 ───────── */
const PA_PL=[[150,165,0],[330,250,1.3],[420,140,2.6],[220,262,3.9],[285,128,5.2],[440,268,.7]];   // 선수 [x, y, 위상] — 앞 셋이 흰 팀
const PA_PS=[0,1,2,0,2,1,0,1,2,1,0,2,1,0,2,0];                                                   // 공을 가진 흰 팀 선수 순서(패스 15번)
function PA_pp(i,t){const p=PA_PL[i];return [p[0]+34*Math.sin(t*.9+p[2]),p[1]+20*Math.sin(t*1.3+p[2]*1.7)];}
function PA_ball(t){const s=Math.min(t,10.5),k=Math.floor((s-1.2)/.62),hand=j=>{const p=PA_pp(PA_PS[j],t);return [p[0]+9,p[1]-12];};
  if(s<1.2)return {p:hand(0),n:0};if(k>=15)return {p:hand(15),n:15};
  const u=(s-1.2-k*.62)/.45;if(u>=1)return {p:hand(k+1),n:k+1};
  const a=hand(k),b=hand(k+1);return {p:[lerp(a[0],b[0],u),lerp(a[1],b[1],u)-28*Math.sin(Math.PI*u)],n:k};}
function PA_gor(c,x,y,th,a=1){c.save();c.globalAlpha*=a;c.fillStyle='#5B4B42';c.strokeStyle='#A08C7C';c.lineWidth=1.5;   // 고릴라(th: 가슴 두드리기)
  c.beginPath();c.ellipse(x,y,22,30,0,0,TAU);c.fill();c.stroke();c.beginPath();c.arc(x,y-40,13,0,TAU);c.fill();c.stroke();
  c.lineCap='round';c.lineWidth=8;c.strokeStyle='#5B4B42';
  [-1,1].forEach(s=>{c.beginPath();c.moveTo(x+s*18,y-18);c.lineTo(x+s*(th?10:30),y+(th?-6+6*th*s:10));c.stroke();});
  c.beginPath();c.moveTo(x-10,y+24);c.lineTo(x-12,y+44);c.moveTo(x+10,y+24);c.lineTo(x+12,y+44);c.stroke();c.restore();}
S.push({u:1,ch:'의식 — 주의 · 수면 · 꿈',title:'보이지 않는 고릴라 — 무주의 맹시',file:'ch05.html',
  sub:'흰 셔츠 팀의 패스를 세는 동안 주의는 공만 따라갑니다(밝은 원). 그 사이 화면 가운데로 고릴라가 지나가는데, 실제 실험에서는 약 절반이 보지 못했습니다.',
  fx:[{w:1,f:'선택적 주의',n:'많은 자극 중 일부에만 의식을 모은다'},{w:1,f:'무주의 맹시',n:'다른 데 주의를 쏟으면 눈앞의 것도 못 본다'},{w:1,f:'변화 맹시',n:'바뀌는 순간을 놓치면 큰 변화도 모른다'},{w:1,f:'전환 비용',n:'멀티태스킹 = 빠른 전환, 바꿀 때마다 손해'}],
  pts:['고릴라는 망막에 분명히 맺혔습니다. 그래도 주의가 공에 묶여 있으면 <em>의식에 오르지 않습니다</em>. 눈에 맺혔다 ≠ 보았다.',
    '같은 원리로 핸즈프리 통화 중인 운전자도 앞의 보행자를 놓칩니다. 문제는 손이 아니라 <em>주의</em>입니다.',
    '함정: “나라면 봤을 것”이라는 확신은 근거가 되지 못합니다. 고릴라를 놓친 사람들도 대부분 <em>자기가 놓쳤다는 것을 믿기 어려워했습니다</em>.'],
  dur:17,still:16.4,
  draw(c,t){
    const col=UC[1],AMB='#F4B544';
    rr(c,50,40,470,290,12,'#0E1B2A',C.line,1.5);
    PA_PL.forEach((p,i)=>{const [x,y]=PA_pp(i,t);person(c,x,y+20,42,i<3?'#E6EDF5':'#56606E');});
    const gx=t<6.8?lerp(560,290,seg(t,4.4,6.8)):t<8?290:lerp(290,-30,seg(t,8,10.4)),th=t>6.8&&t<8?Math.sin(t*18):0;
    if(t>4.4&&t<10.5){c.save();c.beginPath();c.roundRect(50,40,470,290,12);c.clip();PA_gor(c,gx,232,th);c.restore();}
    const Bl=PA_ball(t);dot(c,Bl.p[0],Bl.p[1],5,AMB,{glow:8});
    const sp=win(t,1.0,10.7,.4);
    if(sp>0){c.save();c.beginPath();c.roundRect(50,40,470,290,12);c.clip();c.globalAlpha*=sp;c.beginPath();c.rect(50,40,470,290);c.arc(Bl.p[0],Bl.p[1],64,0,TAU);c.fillStyle='rgba(4,9,16,.68)';c.fill('evenodd');c.restore();
      dot(c,Bl.p[0],Bl.p[1],64,null,{stroke:ra(AMB,.45),lw:1.5,alpha:sp});}
    al(c,fin(t,.8,.4),()=>T(c,'흰 팀 패스 : '+Bl.n,66,62,{size:15,w:600,color:AMB}));
    al(c,fin(t,11.6,.6),()=>{arw(c,505,300,72,300,ra(AMB,.8),2,10);PA_gor(c,290,232,0,.55);});
    al(c,fin(t,10.8,.5),()=>K(c,'패스 15번 — 그런데 고릴라를 보셨나요?',285,356,{size:16,w:600}));
    al(c,fin(t,11.8,.5),()=>K(c,'고릴라가 화면 가운데에 멈춰 가슴을 두드리고 지나갔다',285,384,{size:14.5,color:AMB}));
    // 오른쪽
    T(c,'과제',570,60,{size:13,color:C.dim});T(c,'흰 셔츠 팀의 패스 횟수를 세어라',570,84,{size:15,w:600});
    al(c,fin(t,12.2,.5),()=>{T(c,'고릴라를 못 본 사람',570,132,{size:14});bar(c,570,146,300,20,.5*ease(seg(t,12.4,13.4)),AMB);T(c,'약 절반',880,156,{size:14,w:600,color:AMB});T(c,'사이먼스와 채브리스 (1999)',570,188,{size:13,color:C.dim});});
    poly(c,[[566,210],[930,210]],C.line,1.2);
    al(c,fin(t,13.2,.5),()=>{T(c,'왜? 주의는 손전등',570,238,{size:16,w:600,color:col});T(c,'패스(과제)에 주의를 쏟으면',570,264,{size:14});T(c,'비추지 않은 곳은 의식에 오르지 않는다',570,286,{size:14});});
    al(c,fin(t,14.0,.5),()=>T(c,'눈에 맺혔다 ≠ 보았다 (무주의 맹시)',570,322,{size:15,w:600}));
    poly(c,[[566,346],[930,346]],C.line,1.2);
    al(c,fin(t,14.6,.5),()=>T(c,'변화 맹시: 대화 상대가 바뀌어도 약 절반이 모른다',570,374,{size:13.5}));
    al(c,fin(t,15.2,.5),()=>K(c,'생활 속: 운전 중 통화(핸즈프리도) → 앞의 보행자를 ‘보고도 못 본다’',480,446,{size:15,w:600}));
    al(c,fin(t,15.6,.5),()=>K(c,'멀티태스킹은 ‘동시에’가 아니라 빠른 전환 — 바꿀 때마다 시간과 실수가 늘어난다',480,480,{size:13.5,color:C.muted}));
  }});

/* ───────── 5장 ② 빛 → 시교차상핵 → 멜라토닌 ───────── */
function PA_mel(h){const s=h<27?3.8:2.8;return .04+.96*Math.exp(-Math.pow((h-27)/s,2));}   // 시각(6~30시) → 멜라토닌(0~1), 새벽 3시 무렵 최고
S.push({u:1,ch:'의식 — 주의 · 수면 · 꿈',title:'빛 → 시교차상핵 → 멜라토닌',file:'ch05.html',
  sub:'망막이 받은 빛 신호가 몸속 시계(시교차상핵)로 가고, 시계는 송과선의 멜라토닌을 조절합니다. 아래는 하루 동안의 멜라토닌 — 낮엔 눌리고 밤엔 오릅니다. 밤늦은 화면 빛은 이 곡선을 뒤로 밉니다.',
  fx:[{w:1,f:'시교차상핵(SCN)',n:'시상하부의 몸속 시계 — 빛으로 맞춘다'},{w:1,f:'멜라토닌',n:'송과선이 어두울 때 내는 ‘밤’ 신호'},{w:1,f:'일주기 리듬',n:'약 24시간(실제로는 약 24.2시간) 주기'},{w:1,f:'밤의 빛',n:'멜라토닌을 늦춰 잠드는 시각을 미룬다'}],
  pts:['빛 → 망막 → <em>SCN</em> → 송과선 순서입니다. 빛이 있으면 멜라토닌이 눌리고, 어두워지면 올라 몸이 ‘밤’을 압니다.',
    '몸속 시계는 24시간보다 조금 깁니다. 그래서 <em>아침 햇빛</em>이 매일 시계를 앞당겨 맞춰 줍니다. 밤의 화면 빛은 반대로 늦춥니다.',
    '함정: 멜라토닌은 잠을 ‘강제로 재우는’ 약이 아니라 <em>밤이 왔다는 신호</em>입니다. 사춘기에는 이 신호가 늦게 와서 올빼미형이 됩니다.'],
  dur:17,still:16.4,
  draw(c,t){
    const col=UC[1],AMB='#F4B544',OR='#FF9A4D',MEL='#C9A0FF',HX=h=>100+(h-6)*31.667,GY=m=>480-m*168;
    const h=6+24*seg(t,3,10),night=h>=19&&h<29.9&&t>3,day=!night;
    // 하늘
    if(day){dot(c,110,72,18,AMB,{glow:16});for(let j=0;j<8;j++){const a=j*TAU/8+t*.3;poly(c,[[110+Math.cos(a)*25,72+Math.sin(a)*25],[110+Math.cos(a)*33,72+Math.sin(a)*33]],AMB,2.5);}}
    else{dot(c,110,72,16,'#C9D4E0');dot(c,118,66,14,'#0B1522');}
    // 눈 · 뇌
    dot(c,290,160,16,'#0E1B2A',{stroke:'#E6EDF5',lw:2});dot(c,283,156,6,col);K(c,'망막',290,192,{size:13.5,color:C.muted});
    K(c,'뇌',450,36,{size:13,color:C.muted});
    c.save();c.beginPath();c.ellipse(450,138,120,86,0,0,TAU);c.fillStyle=ra(col,.05);c.fill();c.strokeStyle=ra(col,.7);c.lineWidth=2.2;c.stroke();c.restore();
    poly(c,[[306,162],[386,190]],C.line,3);poly(c,[[403,186],[475,138]],C.line,2);
    dot(c,395,192,9,col,{glow:12});poly(c,[[395,202],[395,238]],C.dim,1);K(c,'시교차상핵(SCN) · 몸속 시계',395,250,{size:13.5,color:col,w:600});
    dot(c,482,132,8,night?MEL:'#5E738B',night?{glow:16}:{});K(c,'송과선',482,108,{size:13.5,color:C.muted});
    if(day&&t>3)al(c,fin(t,3.2,.4),()=>{flow(c,[[128,82],[276,152]],t,AMB,3,3.5,.5);flow(c,[[306,162],[386,190]],t,AMB,2,3,.6);crs(c,482,132,9,'#FF7A8A');});
    if(night){flow(c,[[403,186],[475,138]],t,col,2,3,.6);flow(c,[[492,132],[652,132]],t,MEL,4,4,.35);}
    al(c,fin(t,6.9,.5),()=>K(c,'멜라토닌 → 혈액',600,114,{size:13,color:MEL}));
    al(c,fin(t,10.8,.5),()=>{rr(c,218,190,16,28,4,'#1A2A40',OR,1.5);K(c,'밤의 화면 빛',226,236,{size:13,color:OR});});
    al(c,win(t,10.8,14.4,.3),()=>flow(c,[[236,196],[278,168]],t,OR,2,3,.7));
    // 설명 상자
    al(c,fin(t,.4,.5),()=>rr(c,660,36,275,200,12,'#0E1B2A',C.line,1.4));
    [['낮 (빛)','빛 → SCN → 송과선 멜라토닌 ↓ → 깸',AMB,3.2],['밤 (어둠)','멜라토닌 ↑ → 혈액을 타고 → 졸림',MEL,6.9],['밤의 화면 빛','SCN이 ‘아직 낮’ → 멜라토닌 지연',OR,10.8]]
      .forEach(([a,b,cl,s],i)=>al(c,fin(t,s,.5),()=>{T(c,a,676,62+i*62,{size:15,w:600,color:cl});T(c,b,676,86+i*62,{size:13});}));
    // 하루 동안의 멜라토닌
    box(c,HX(6),300,HX(19)-HX(6),180,0,'rgba(244,181,68,.05)',null,0);box(c,HX(19),300,HX(30)-HX(19),180,0,'rgba(70,90,170,.16)',null,0);
    poly(c,[[100,480],[866,480]],C.dim,1.5);
    [[6,'6시'],[12,'12시'],[18,'18시'],[24,'24시'],[30,'6시']].forEach(([hh,s])=>{poly(c,[[HX(hh),476],[HX(hh),484]],C.dim,1.5);K(c,s,HX(hh),498,{size:13,color:C.dim});});
    T(c,'멜라토닌',104,290,{size:13,color:C.muted});
    if(h>6){const P=[];for(let x=6;x<=h+1e-6;x+=.1)P.push([HX(x),GY(PA_mel(x))]);poly(c,P,MEL,2.6);}
    al(c,win(t,3,10.2,.3),()=>poly(c,[[HX(h),300],[HX(h),480]],ra('#E6EDF5',.5),1.5,{dash:[3,4]}));
    al(c,fin(t,4.6,.5),()=>K(c,'낮 — 빛이 멜라토닌을 누른다',300,420,{size:13.5,color:AMB}));
    al(c,fin(t,7.6,.5),()=>K(c,'밤 — 어두워지면 오른다',560,372,{size:13.5,color:MEL}));
    al(c,fin(t,9.0,.5),()=>K(c,'새벽에 가장 높다',HX(27),298,{size:13,color:C.muted}));
    al(c,fin(t,11.2,.8),()=>{const P=[];for(let x=6;x<=30;x+=.1)P.push([HX(x),GY(PA_mel(x-1.6)*.92)]);poly(c,P,OR,2,{dash:[6,5]});T(c,'점선: 밤 11시까지 밝은 화면을 본 날',700,330,{size:13,color:OR,align:'right'});});
    al(c,fin(t,13.6,.6),()=>K(c,'아침 햇빛은 시계를 앞당기고 밤의 빛은 늦춘다 — 몸속 시계는 약 24.2시간이라 매일 빛으로 맞춘다',480,524,{size:14,w:600}));
  }});

/* ───────── 5장 ③ 하룻밤의 수면 — 90분 주기와 단계 ───────── */
const PA_LV={W:80,R:130,1:180,2:230,3:285};   // 단계 → 높이
const PA_HY=[[0,'W'],[.12,'1'],[.22,'2'],[.48,'3'],[1.05,'2'],[1.25,'R'],[1.42,'2'],[1.7,'3'],[2.25,'2'],[2.55,'R'],[2.85,'2'],[3.2,'3'],[3.45,'2'],[4.0,'R'],[4.45,'W'],[4.52,'1'],[4.6,'2'],[5.45,'R'],[6.0,'2'],[6.85,'R'],[7.7,'1'],[7.85,'W'],[8,'W']];   // [잠든 뒤 시간, 단계]
const PA_CY=[0,1.42,2.85,4.45,6.0,7.7];   // 주기 경계(REM 끝)
S.push({u:1,ch:'의식 — 주의 · 수면 · 꿈',title:'하룻밤의 수면 — 90분 주기와 단계',file:'ch05.html',
  sub:'잠든 순간부터 8시간 동안의 수면 단계도입니다. N1 → N2 → N3로 내려갔다가 REM으로 올라오는 한 바퀴가 약 90분마다 되풀이되고, 바퀴마다 구성이 달라집니다.',
  fx:[{w:1,f:'N1 · N2',n:'막 잠듦 / 수면 방추 — 밤의 약 절반'},{w:1,f:'N3 (서파 수면)',n:'가장 깊은 잠 — 몸 회복 · 성장 호르몬'},{w:1,f:'REM',n:'뇌는 활발, 몸은 마비 — 생생한 꿈'},{w:1,f:'약 90분 주기',n:'하룻밤 4~5바퀴, 새벽일수록 REM이 길다'}],
  pts:['밤 <em>초반</em>에는 깊은 잠(N3)이 몰려 있고, <em>새벽</em>으로 갈수록 N3는 사라지고 REM이 길어집니다.',
    '그래서 늦게 자고 일찍 일어나면 새벽의 긴 REM이 가장 많이 깎입니다. 잠의 앞부분과 뒷부분은 하는 일이 다릅니다.',
    '함정: 꿈은 REM에서만 꾸는 것이 아닙니다. NREM에서 깨워도 꿈을 이야기하지만 <em>짧고 덜 생생합니다</em>.'],
  dur:18,still:17.3,
  draw(c,t){
    const col=UC[1],PU='#B69CFF',X=hh=>200+hh*87.5,H=8*seg(t,.8,11);
    T(c,'수면 단계도 — 하룻밤 예시',24,30,{size:13,color:C.dim});
    [['W','깸',''],['R','REM','꿈 · 몸은 마비'],['1','N1','막 잠듦'],['2','N2','수면 방추'],['3','N3','서파 · 가장 깊음']].forEach(([k,n,d])=>{const y=PA_LV[k];
      poly(c,[[200,y],[900,y]],'rgba(150,175,205,.12)',1);
      T(c,n,188,d?y-8:y,{size:15,w:600,align:'right',color:k==='R'?col:k==='3'?PU:C.text});if(d)T(c,d,188,y+10,{size:13,align:'right',color:C.muted});});
    poly(c,[[200,312],[900,312]],C.dim,1.5);
    for(let hh=0;hh<=8;hh++){poly(c,[[X(hh),308],[X(hh),316]],C.dim,1.5);K(c,hh+'h',X(hh),330,{size:13,font:MONO,color:C.dim});}
    T(c,'잠든 뒤',182,330,{size:13,color:C.muted,align:'right'});
    // 단계도를 시간 순서로 그린다
    const sg=[];for(let i=0;i<PA_HY.length-1;i++){const h0=PA_HY[i][0];if(h0>=H)break;sg.push([h0,Math.min(PA_HY[i+1][0],H),PA_HY[i][1]]);}
    const g3=fin(t,11.8,.6),gR=fin(t,13.4,.6);
    sg.forEach(([h0,h1,s],j)=>{const y=PA_LV[s];
      if(j>0)poly(c,[[X(h0),PA_LV[sg[j-1][2]]],[X(h0),y]],ra('#E6EDF5',.55),1.5);
      if(s==='3'&&g3>0)rr(c,X(h0)-4,y-11,X(h1)-X(h0)+8,22,8,ra(PU,.22*g3),ra(PU,g3),1.5);
      if(s==='R'&&gR>0)rr(c,X(h0)-4,y-11,X(h1)-X(h0)+8,22,8,ra(col,.22*gR),ra(col,gR),1.5);
      poly(c,[[X(h0),y],[X(h1),y]],s==='R'?col:s==='3'?PU:'#E6EDF5',s==='R'||s==='3'?5:2.2);});
    al(c,win(t,.8,11.3,.3),()=>{poly(c,[[X(H),64],[X(H),300]],ra(col,.6),1.5,{dash:[3,4]});K(c,H.toFixed(1)+'시간',X(H),50,{size:13,font:MONO,color:col});});
    for(let i=0;i<5;i++){const a=PA_CY[i],b=PA_CY[i+1];al(c,clamp((H-b)*4),()=>{poly(c,[[X(a)+3,346],[X(a)+3,352],[X(b)-3,352],[X(b)-3,346]],ra(col,.8),1.6);K(c,(i+1)+'주기',X((a+b)/2),370,{size:13,color:C.muted});});}
    al(c,fin(t,11.3,.5),()=>K(c,'한 바퀴 ≈ 90분 · 하룻밤 4~5바퀴',550,398,{size:14.5,w:600}));
    al(c,g3,()=>{K(c,'밤 초반 — 깊은 잠 N3가 몰려 있다',380,432,{size:15,w:600,color:PU});K(c,'몸 회복 · 성장 호르몬',380,456,{size:13.5,color:C.muted});});
    al(c,gR,()=>{K(c,'새벽 — REM이 점점 길어진다',720,432,{size:15,w:600,color:col});K(c,'첫 REM 10분 남짓 → 새벽엔 30분 넘게',720,456,{size:13.5,color:C.muted});});
    al(c,fin(t,15.0,.6),()=>K(c,'늦게 자고 일찍 일어나면 새벽 REM이 가장 많이 깎인다 · 꿈은 NREM에서도 꾼다(덜 생생)',480,500,{size:14.5}));
  }});
