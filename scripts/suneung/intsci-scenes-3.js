/* 통합과학 보탠 장면(3) — 최상위 이름은 SC_ 로 시작한다. 도구는 첫 파일(intsci-scenes.js)에 있다. 빌드할 때 장 순서대로 제자리에 놓인다(build-motion sort).
   1·2·3·7·8장 상세 본문의 빈 절을 채운다: 규모·시간 측정 / 규산염·DNA·도체 / 지구시스템 에너지원·상호작용 / 산염기·중화 온도 / 적응·대기 대순환. */
const SC_INK='#0E1B2A',SC_O='#FF7A8A',SC_SI='#6EA8FF',SC_HOT='#FF9A4D',SC_BL='#6EA8FF',SC_GR='#7BE07F';
function SC_g(c,a,fn){if(a<=.02)return;c.save();c.globalAlpha*=clamp(a);fn();c.restore();}   // 투명도를 걸고 그리기
function SC_pill(c,x,y,s,col,o={}){const sz=o.size||13,w=kw(c,s,sz,600)+18;box(c,x-w/2,y-12,w,24,12,ra(col,.22),col,1.6);T(c,s,x,y+.5,{size:sz,align:'center',w:600,color:o.color||C.text});}   // 알약 모양 이름표
function SC_tri(c,x,y,s,hl,k){ // 규산염 사면체(위에서 본 모양): 밑변 왼쪽 (x,y), 한 변 s. hl = 이웃과 함께 쓰는 꼭짓점 표시
  const h=s*.866,P=[[x,y],[x+s,y],[x+s/2,y-h]],cx=x+s/2,cy=y-h/3;
  poly(c,P,ra(SC_O,.55),1.4,{close:true,fill:ra(SC_SI,.08)});P.forEach(p=>poly(c,[[cx,cy],p],ra(SC_SI,.35),1));
  dot(c,cx,cy,s*.16,null,{stroke:SC_O,lw:1.4});dot(c,cx,cy,s*.07,SC_SI);
  P.forEach((p,i)=>dot(c,p[0],p[1],s*.13,hl&&hl[i]?'#FFE08A':SC_O,hl&&hl[i]?{glow:6+4*(k||0)}:{}));}

/* ───────── Ⅰ-0 시간과 공간의 규모 ───────── */
S.push({u:0,ch:'과학의 기초',title:'10의 지수로 본 자연의 규모',file:'01-basics.html',
  sub:'원자핵에서 1광년까지, 원자가 내는 빛의 진동에서 우주의 나이까지. 눈금 한 칸이 10배인 자 위에 놓으면 규모의 차이가 지수의 차이로 읽힙니다.',
  fx:[{w:1,f:'a × 10ⁿ  (1 ≤ a < 10)',n:'과학적 표기법'},{w:1,f:'10ᵃ × 10ᵇ = 10ᵃ⁺ᵇ · 10ᵃ ÷ 10ᵇ = 10ᵃ⁻ᵇ',n:'곱하면 지수를 더하고, 나누면 뺀다'},{w:1,f:'지수 차 n → 10ⁿ배',n:'n배가 아님'}],
  pts:['대상의 크기 차이가 너무 커서 → 0을 늘어놓으면 자릿수를 틀리기 쉽습니다 → <em>10의 지수</em>로 쓰면 비교가 지수의 뺄셈 한 번으로 끝납니다.','원자핵(10⁻¹⁵ m)과 수소 원자(10⁻¹⁰ m)는 지수 차가 5이므로 <em>10⁵배</em>, 곧 10만 배 차이입니다.','함정: 눈금 사이 간격이 같아도 값은 <em>10배씩</em> 커집니다. 칸 3개 차이는 1000배입니다.','지수가 음수일 때는 숫자가 클수록 작은 값입니다. 10⁻¹⁵ &lt; 10⁻¹⁰.'],
  dur:16,still:14,
  draw(c,t){
    const G=IC[0],X1=e=>70+(e+15)/32*820,X2=e=>70+(e+10)/28*820,Y1=130,Y2=350;
    const L=[[-15,'원자핵','10⁻¹⁵ m'],[-10,'수소 원자','10⁻¹⁰ m'],[-5,'적혈구','10⁻⁵ m'],[.2,'사람의 키','1~2 m'],[7.11,'지구의 지름','1.3×10⁷ m'],[11.18,'태양–지구 거리','1.5×10¹¹ m'],[15.98,'1광년','9.5×10¹⁵ m']];
    const Q=[[-9.96,'세슘 빛 1번 진동','1.1×10⁻¹⁰ s'],[-8.48,'빛이 1 m 가는 시간','3.3×10⁻⁹ s'],[0,'심장 박동 1번','약 1 s'],[4.94,'하루','8.64×10⁴ s'],[7.5,'1년','3.2×10⁷ s'],[17.18,'지구의 나이','1.5×10¹⁷ s'],[17.64,'우주의 나이','4.4×10¹⁷ s']];
    T(c,'길이 (m) — 눈금 한 칸 = 10배',60,40,{size:15,w:700,color:G});
    const ruler=(X,y,a,b)=>{poly(c,[[X(a)-12,y],[X(b)+12,y]],C.line,3);for(let e=Math.ceil(a);e<=b;e++){const big=e%5===0;poly(c,[[X(e),y-(big?7:4)],[X(e),y+(big?7:4)]],big?C.muted:C.dim,big?2:1.2);}};
    ruler(X1,Y1,-15,17);
    const sw=X1(-15)+820*clamp((t-.2)/4.4);if(t<4.8)dot(c,sw,Y1,7,'#FFF3B0',{glow:16});
    const mark=(X,y,list,t0,step,col)=>list.forEach((m,i)=>{const a=fin(t,t0+i*step,.4),x=X(m[0]),up=i%2===0;if(a<=0)return;
      SC_g(c,a,()=>{dot(c,x,y,6,col,{glow:8});poly(c,[[x,y+(up?-8:8)],[x,y+(up?-15:20)]],ra(col,.6),1.2);
        const ny=up?y-42:y+30;T(c,m[1],x,ny,{size:13,w:600,align:'center'});T(c,m[2],x,ny+16,{size:12,align:'center',font:MONO,color:col});});});
    mark(X1,Y1,L,.4,.6,G);
    const br=(x1,x2,y,s,a,col)=>SC_g(c,a,()=>{poly(c,[[x1,y-8],[x1,y],[x2,y],[x2,y-8]],col,2);T(c,s,x1,y+21,{size:14,w:600,color:col});});
    br(X1(-15),X1(-10),205,'원자핵 → 수소 원자: 지수 차 −10 − (−15) = 5 → 10⁵배(10만 배)',win(t,4.6,8.6),G);
    br(X1(-10),X1(7.11),205,'지구의 지름 ÷ 수소 원자 = 1.3×10⁷ ÷ 10⁻¹⁰ = 1.3×10¹⁷배',fin(t,9,.6),C.u2);
    SC_g(c,fin(t,5.4,.6),()=>{T(c,'시간 (s) — 아주 짧은 시간에서 아주 긴 시간까지',60,268,{size:15,w:700,color:C.u2});ruler(X2,Y2,-10,18);});
    mark(X2,Y2,Q,5.8,.45,C.u2);
    const bx=['곱하면 지수끼리 더한다','나누면 지수끼리 뺀다','지수 차 n → 10ⁿ배'],fx=['10ᵃ × 10ᵇ = 10ᵃ⁺ᵇ','10ᵃ ÷ 10ᵇ = 10ᵃ⁻ᵇ','n배가 아니다 · 한 칸 = 10배'];
    bx.forEach((s,i)=>SC_g(c,fin(t,11.6+i*.5,.5),()=>{const x=40+i*300;rr(c,x,430,280,72,12,ra(i===2?SC_O:G,.1),i===2?SC_O:G,1.6);
      K(c,s,x+140,454,{size:15,w:700});K(c,fx[i],x+140,482,{size:14,font:MONO,color:i===2?SC_O:G});}));
  }});

/* ───────── Ⅰ-0 시간으로 거리 재기 ───────── */
S.push({u:0,ch:'과학의 기초',title:'빛이 걸린 시간으로 거리 재기',file:'01-basics.html',
  sub:'레이저 거리 측정은 빛이 갔다가 돌아온 시간, GPS는 위성 신호가 한 번 오는 데 걸린 시간에 빛의 속력을 곱합니다. 그래서 정밀한 시계가 곧 정밀한 자입니다.',
  fx:[{w:1,f:'거리 = 빛의 속력 × 왕복 시간 ÷ 2',n:'레이저 거리 측정'},{w:1,f:'거리 = 빛의 속력 × 편도 시간',n:'GPS — 2로 나누지 않음'},{w:1,f:'10⁻⁶ s × 3×10⁸ m/s = 300 m',n:'시계 오차가 거리 오차로'}],
  pts:['달 반사판까지 레이저가 <em>왕복</em>하는 데 2.56 s → 3.0×10⁵ km/s × 2.56 s ÷ 2 = 3.84×10⁵ km.','GPS 신호는 위성에서 수신기로 <em>한 번</em> 옵니다. 0.07 s × 3×10⁵ km/s = 21 000 km. 여러 위성까지의 거리로 위치가 한 점으로 정해집니다.','빛은 10⁻⁶ s 동안에도 300 m를 갑니다 → 시계가 조금만 틀려도 거리가 크게 틀립니다 → 그래서 위성에 <em>원자시계</em>를 싣습니다.','함정: 왕복이면 ÷ 2, 편도면 그대로. 섞으면 답이 2배 차이 납니다.'],
  dur:16,still:14,
  draw(c,t){
    const G=IC[0],P=2.4;
    SC_g(c,fin(t,.2,.6),()=>{rr(c,30,36,440,264,14,ra(G,.05),ra(G,.5),1.5);K(c,'① 레이저 거리 측정 — 왕복',250,60,{size:16,w:700,color:G});
      dot(c,96,180,36,'#24507E',{stroke:'#6EA8FF',lw:2});T(c,'지구',96,180,{size:14,align:'center',w:600});
      dot(c,420,180,20,'#9AA6B2',{stroke:'#DDE5EE',lw:1.5});T(c,'달',420,222,{size:13,align:'center',color:C.muted});box(c,398,172,6,16,2,'#FFE08A');
      poly(c,[[134,180],[396,180]],ra(C.line,.9),2,{dash:[5,5]});
      const u=((t-.6)%P+P)%P/P,x=u<.5?lerp(136,396,u*2):lerp(396,136,(u-.5)*2);if(t>.6){dot(c,x,180,6,'#FF5A5A',{glow:14});
        arw(c,x+(u<.5?-34:34),180,x+(u<.5?-10:10),180,ra('#FF5A5A',.7),2,8);}
      T(c,u<.5?'가는 중 →':'← 돌아오는 중',250,150,{size:13,align:'center',color:'#FF8A8A'});
      T(c,'갔다가 돌아온 시간 = 2.56 s',250,262,{size:14,align:'center',color:C.muted});});
    SC_g(c,fin(t,1.6,.6),()=>{K(c,'거리 = 3.0×10⁵ km/s × 2.56 s ÷ 2',250,326,{size:15,font:MONO});K(c,'= 3.84×10⁵ km (약 38만 km)',250,354,{size:16,w:700,color:G});});
    SC_g(c,fin(t,4.4,.6),()=>{rr(c,490,36,440,264,14,ra(C.u2,.05),ra(C.u2,.5),1.5);K(c,'② GPS — 위성에서 수신기로 한 번',710,60,{size:16,w:700,color:C.u2});
      c.save();c.beginPath();c.rect(490,36,440,264);c.clip();dot(c,710,470,190,'#1E4E7A',{stroke:'#6EA8FF',lw:2});c.restore();
      dot(c,710,282,7,'#FFE08A',{glow:10});T(c,'수신기',740,282,{size:12,color:C.muted});
      [[570,118],[710,96],[850,124]].forEach((s,k)=>{box(c,s[0]-10,s[1]-7,20,14,3,'#B8C4D0');box(c,s[0]-28,s[1]-4,14,8,1,'#4F7FB8');box(c,s[0]+14,s[1]-4,14,8,1,'#4F7FB8');
        poly(c,[[s[0],s[1]+9],[710,276]],ra(C.u2,.35),1.4,{dash:[4,5]});const u=((t*.55+k/3)%1);dot(c,lerp(s[0],710,u),lerp(s[1]+9,276,u),4.5,C.u2,{glow:10});});
      T(c,'원자시계 탑재',710,76,{size:12,align:'center',color:C.u2});});
    SC_g(c,fin(t,5.6,.6),()=>{K(c,'거리 = 3×10⁵ km/s × 0.07 s',710,326,{size:15,font:MONO});K(c,'= 21 000 km (편도라 ÷ 2 없음)',710,354,{size:16,w:700,color:C.u2});});
    const ch=['빛은 1초에 3×10⁸ m','10⁻⁶ s 동안에도 300 m','시계가 10⁻⁶ s 틀리면 위치가 300 m 틀림','그래서 위성에 원자시계'];
    SC_g(c,fin(t,8.4,.5),()=>K(c,'왜 시간이 중요한가 — 정밀한 시계가 곧 정밀한 자',480,396,{size:15,w:700}));
    ch.forEach((s,i)=>{const a=fin(t,9+i*.9,.5),x=30+i*228;SC_g(c,a,()=>{rr(c,x,420,210,58,10,ra(i===2?SC_O:G,.1),i===2?SC_O:ra(G,.7),1.5);
      para(c,s,x+105,442,190,18,{size:13.5,w:600,align:'center'});});if(i<3)arw(c,x+212,449,x+226,449,C.muted,2,7,a);});
    SC_g(c,fin(t,12.6,.6),()=>K(c,'함정: 레이저는 왕복(÷ 2), GPS는 편도(그대로)',480,506,{size:14,color:SC_O,w:600}));
  }});

/* ───────── Ⅱ-5 규산염 사면체 ───────── */
S.push({u:1,ch:'물질과 규칙성',title:'규산염 사면체가 이어지는 방식',file:'02-matter.html',
  sub:'규소 1개와 산소 4개가 이룬 사면체가 이웃과 산소를 몇 개 함께 쓰느냐에 따라 독립형 · 사슬형 · 판상 · 망상 구조가 되고, 광물의 성질이 달라집니다.',
  fx:[{w:1,f:'단위체: SiO₄ 사면체',n:'가운데 Si 1 · 꼭짓점 O 4 · 공유 결합'},{w:1,f:'독립형 → 단사슬형 → 판상 → 망상',n:'함께 쓰는 산소가 늘어남'},{w:1,f:'감람석 · 휘석 · 흑운모 · 석영',n:'대표 광물'}],
  pts:['함께 쓰는 산소가 많아질수록 → 여러 방향으로 강하게 이어져 → <em>단단</em>해지고 잘 쪼개지지 않습니다.','판상 구조(흑운모)는 판 안은 강하지만 <em>판과 판 사이가 약해서</em> 한 방향으로 얇게 쪼개집니다.','함정: 꼭짓점이 <em>산소</em>, 가운데가 <em>규소</em>입니다. 거꾸로 적으면 원자 수부터 틀립니다.','지각에 산소와 규소가 가장 많다는 사실과 이 단위체가 맞아떨어집니다.'],
  dur:16,still:14,
  draw(c,t){
    const P=IC[1],cur=clamp(Math.floor((t-1)/2.6),-1,3),pk=.5+.5*Math.sin(t*4);
    SC_g(c,fin(t,.2,.6),()=>{SC_tri(c,40,104,76,null,0);T(c,'O',30,112,{size:12,color:SC_O,align:'center'});T(c,'O',126,112,{size:12,color:SC_O,align:'center'});T(c,'O',78,30,{size:12,color:SC_O,align:'center'});
      T(c,'규산염 사면체 = 가운데 규소(Si) 1개 + 꼭짓점 산소(O) 4개, 공유 결합',160,56,{size:16,w:700});
      T(c,'위에서 내려다본 모양 — 가운데 파란 점이 규소, 그 바로 위에 네 번째 산소',160,82,{size:13,color:C.muted});
      T(c,'이웃 사면체와 함께 쓰는(공유하는) 산소 = 노란 점',160,104,{size:13,color:'#FFE08A'});});
    const N=[['독립형','감람석','0개','쪼개짐이 뚜렷하지 않음'],['단사슬형','휘석','2개','사슬 방향으로 쪼개짐'],['판상','흑운모','3개','판 사이가 약해 얇게 쪼개짐'],['망상(입체)','석영 · 장석','4개 모두','단단함 · 석영은 불규칙하게 깨짐']];
    N.forEach((n,i)=>{const a=fin(t,1+i*2.6,.6),x0=24+i*234,on=i===cur;if(a<=0)return;
      SC_g(c,a,()=>{rr(c,x0,134,222,262,14,on?ra(P,.12):SC_INK,on?P:C.line,on?2.4:1.4);
        K(c,n[0],x0+111,158,{size:17,w:700,color:on?P:C.text});K(c,n[1],x0+111,182,{size:14,color:C.muted});
        const k=on?pk:0;
        if(i===0){[[x0+30,306],[x0+92,266],[x0+154,306]].forEach(p=>SC_tri(c,p[0],p[1],38,null,0));[[x0+80,316],[x0+140,278],[x0+118,326],[x0+56,278]].forEach(p=>dot(c,p[0],p[1],5,'#AAB6C4'));
          T(c,'Fe · Mg 이온이 잇는다',x0+111,208,{size:12,color:'#AAB6C4',align:'center'});}
        if(i===1){for(let j=0;j<4;j++)SC_tri(c,x0+31+j*40,296,40,[j>0,j<3,0],k);T(c,'꼭짓점 2개를 이웃과 함께 씀',x0+111,208,{size:12,color:'#FFE08A',align:'center'});}
        if(i===2||i===3){const s=36,h=s*.866;const rows=[[x0+21,318,5],[x0+39,318-h,4],[x0+57,318-2*h,3]];
          rows.forEach((r,ri)=>{for(let j=0;j<r[2];j++){const x=r[0]+j*s;SC_tri(c,x,r[1],s,[j>0||ri>0,j<r[2]-1||ri>0,ri<2],k);}});
          if(i===3){rows.forEach((r,ri)=>{for(let j=0;j<r[2]-1;j++){const x=r[0]+j*s+s/2,y=r[1]-h/3;poly(c,[[x,y],[x+s,y]],ra('#FFE08A',.7),1.4,{dash:[3,3]});}});
            T(c,'네 번째 산소까지 이웃과 → 입체 그물',x0+111,208,{size:12,color:'#FFE08A',align:'center'});}
          else{const lift=on?4*Math.sin(t*3)+4:0;poly(c,[[x0+14,331+lift],[x0+208,331+lift]],ra('#FFE08A',.6),1.4,{dash:[6,4]});T(c,'판과 판 사이는 약하다',x0+111,208,{size:12,color:'#FFE08A',align:'center'});}}
        K(c,'함께 쓰는 산소: '+n[2],x0+111,350,{size:14,w:600,color:on?'#FFE08A':C.text});K(c,n[3],x0+111,376,{size:13,color:C.muted});});});
    SC_g(c,fin(t,11.6,.6),()=>{arw(c,60,418,900,418,P,3,12);T(c,'함께 쓰는 산소가 많아진다 → 여러 방향으로 강하게 이어진다 → 단단해진다',480,440,{size:14,w:600,align:'center'});});
    SC_g(c,fin(t,12.6,.6),()=>K(c,'구조가 성질을 정한다 — 같은 단위체도 잇는 방식이 다르면 다른 광물',480,476,{size:15,w:700,color:P}));
    SC_g(c,fin(t,13.2,.6),()=>K(c,'함정: 꼭짓점이 산소(4개), 가운데가 규소(1개)',480,506,{size:14,color:SC_O,w:600}));
  }});

/* ───────── Ⅱ-5 DNA 상보 결합 ───────── */
S.push({u:1,ch:'물질과 규칙성',title:'DNA 염기의 상보 결합',file:'02-matter.html',
  sub:'DNA 두 가닥의 염기는 A는 T와, G는 C와만 짝을 이룹니다. 그래서 한 가닥의 순서가 다른 가닥을 정하고, 이중 나선에서는 A = T, G = C가 됩니다.',
  fx:[{w:1,f:'A–T · G–C',n:'상보적 결합'},{w:1,f:'뉴클레오타이드 = 인산 1 + 당 1 + 염기 1',n:'핵산의 단위체'},{w:1,f:'이중 나선: A = T, G = C → (A + G) / (T + C) = 1'}],
  pts:['짝이 정해져 있으므로 → 한 가닥의 순서를 알면 다른 가닥의 순서가 정해지고 → <em>똑같은 DNA를 다시 만들 수</em> 있습니다.','염기 수 = 뉴클레오타이드 수 = 인산 수 = 당 수. 하나의 뉴클레오타이드에 셋이 하나씩 들어 있기 때문입니다.','함정: A = T, G = C는 <em>두 가닥을 합친</em> 이중 나선에서만 성립합니다. 한 가닥 안에서나 한 가닥인 RNA에서는 아닙니다.','비율로 주어져도 같습니다. A가 20%면 T 20%, G와 C가 30%씩.'],
  dur:16,still:14,
  draw(c,t){
    const S1='ATGCGACG',PAIR={A:'T',T:'A',G:'C',C:'G'},COL={A:'#FF7A8A',T:'#F4B544',G:'#7BE07F',C:'#6EA8FF'},xs=i=>150+i*80,P=IC[1];
    const n=[0,1,2,3,4,5,6,7].filter(i=>t>=1.6+i*.8+.5).length;
    T(c,'가닥 ①',40,214,{size:14,w:600,color:C.muted});SC_g(c,fin(t,1.2,.5),()=>T(c,'가닥 ②',40,318,{size:14,w:600,color:C.muted}));
    const strand=(y,dir,a)=>SC_g(c,a,()=>{poly(c,[[110,y],[750,y]],'#B8C4D0',3);for(let i=0;i<8;i++){const x=xs(i);
      dot(c,x-40,y,6,'#F4D35E',{stroke:SC_INK,lw:1});poly(c,[[x-9,y-7],[x+9,y-7],[x+12,y+5],[x,y+12],[x-12,y+5]],'#DDE5EE',1.4,{close:true,fill:'#4A5D73'});}});
    const base=(x,y0,y1,b,a)=>SC_g(c,a,()=>{const top=Math.min(y0,y1);box(c,x-17,top,34,Math.abs(y1-y0),6,ra(COL[b],.3),COL[b],2);T(c,b,x,(y0+y1)/2,{size:18,w:700,align:'center',font:MONO});});
    strand(170,1,fin(t,.2,.5));for(let i=0;i<8;i++)base(xs(i),182,240,S1[i],fin(t,.4+i*.08,.4));
    strand(370,-1,fin(t,1.2,.5));
    for(let i=0;i<8;i++){const a=fin(t,1.6+i*.8,.5),dy=(1-a)*40;base(xs(i),300+dy,358,PAIR[S1[i]],a);
      SC_g(c,fin(t,1.9+i*.8,.3),()=>{for(let q=0;q<3;q++)poly(c,[[xs(i)-8+q*8,244],[xs(i)-8+q*8,296]],ra('#E6EDF5',.6),1.2,{dash:[3,4]});});}
    const cnt={A:0,T:0,G:0,C:0};for(let i=0;i<8;i++)cnt[S1[i]]++;for(let i=0;i<n;i++)cnt[PAIR[S1[i]]]++;   // 가닥 ① 전체 + 지금까지 짝지은 가닥 ②
    SC_g(c,fin(t,1.4,.5),()=>{rr(c,790,150,150,236,12,SC_INK,C.line,1.4);K(c,'두 가닥 합계',865,174,{size:14,w:700});
      ['A','T','G','C'].forEach((b,j)=>{const y=210+j*36;dot(c,814,y,11,ra(COL[b],.3),{stroke:COL[b],lw:1.6});T(c,b,814,y+.5,{size:13,w:700,align:'center',font:MONO});
        T(c,String(cnt[b])+'개',920,y,{size:16,w:700,align:'right',font:MONO,color:COL[b]});});});
    SC_g(c,fin(t,8.6,.6),()=>{K(c,'A = T = 3',865,358,{size:14,w:700,color:SC_GR});chk(c,804,358,5,SC_GR);});
    SC_g(c,fin(t,9.2,.6),()=>K(c,'G = C = 5',865,378,{size:14,w:700,color:SC_GR}));
    SC_g(c,fin(t,10,.6),()=>{poly(c,[[96,158],[178,158],[178,250],[96,250]],'#FFE08A',1.6,{close:true,dash:[5,4]});T(c,'뉴클레오타이드 1개 = 인산 + 당 + 염기',190,140,{size:13,w:600,color:'#FFE08A'});});
    SC_g(c,fin(t,11,.6),()=>K(c,'A–T, G–C로만 짝 → 한 가닥의 순서를 알면 다른 가닥이 정해진다 → 정확한 복제',480,430,{size:15,w:700,color:P}));
    SC_g(c,fin(t,12,.6),()=>K(c,'염기 16개 = 뉴클레오타이드 16개 = 인산 16개 = 당 16개',480,464,{size:14,color:C.text}));
    SC_g(c,fin(t,12.8,.6),()=>K(c,'함정: A = T, G = C는 두 가닥을 합친 이중 나선에서만 — 한 가닥 안에서는 아니다',480,500,{size:14,color:SC_O,w:600}));
  }});

/* ───────── Ⅱ-6 도체 · 반도체 · 절연체 ───────── */
S.push({u:1,ch:'물질과 규칙성',title:'도체 · 반도체 · 절연체',file:'02-matter.html',
  sub:'전압을 걸면 움직일 수 있는 전자가 많은 도체에는 전류가 잘 흐르고, 전자가 묶여 있는 절연체에는 거의 흐르지 않습니다. 반도체는 불순물로 그 정도를 조절합니다.',
  fx:[{w:1,f:'전류 = 전하를 띤 입자의 이동',n:'움직일 수 있는 전자가 많을수록 잘 흐름'},{w:1,f:'도체: 구리 · 반도체: 규소 · 절연체: 고무',n:'전선 속심 · 소자 · 전선 피복'},{w:1,f:'반도체 + 불순물 → 전기적 성질 조절',n:'다이오드 · LED · 태양 전지'}],
  pts:['도체에는 원자에 매이지 않은 <em>자유 전자</em>가 많아 → 전압을 걸면 한쪽으로 흘러 → 전류가 잘 흐릅니다.','절연체의 전자는 원자와 결합에 묶여 → 전압을 걸어도 제자리에서 흔들릴 뿐 → 전류가 거의 흐르지 않습니다.','반도체는 그 중간입니다. 특정한 <em>불순물</em>을 조금 넣으면 움직일 수 있는 전하가 늘어 전류가 잘 흐르게 됩니다.','함정: 반도체는 ‘전기가 반만 흐르는 물질’이 아니라 <em>조건에 따라 전기 전도성을 조절할 수 있는</em> 물질입니다.'],
  dur:16,still:14,
  draw(c,t){
    const P=IC[1],dp=fin(t,8,1.2),R=[['도체','구리 · 전선 속심',.95,'#F4B544'],['반도체','규소 · 반도체 소자',lerp(.14,.62,dp),P],['절연체','고무 · 전선 피복',.03,'#AAB6C4']];
    R.forEach((r,i)=>{const y0=62+i*134,a=fin(t,.3+i*1.6,.6);if(a<=0)return;
      SC_g(c,a,()=>{T(c,r[0],30,y0+36,{size:20,w:700,color:r[3]});T(c,r[1],30,y0+64,{size:13,color:C.muted});
        rr(c,180,y0,560,110,12,SC_INK,ra(r[3],.6),1.6);T(c,'−',192,y0+55,{size:20,w:700,color:C.muted,align:'center'});T(c,'+',728,y0+55,{size:20,w:700,color:C.muted,align:'center'});
        for(let col=0;col<10;col++)for(let row=0;row<3;row++){const x=222+col*52,y=y0+22+row*33,imp=i===1&&dp>0&&(col*3+row)%7===3;
          dot(c,x,y,9,imp?ra('#FFE08A',.25+.35*dp):'#2A3D52',{stroke:imp?ra('#FFE08A',dp):'#4A5D73',lw:1.4});
          if(i===2){const a2=t*5+col+row*2;dot(c,x+Math.cos(a2)*13,y+Math.sin(a2)*13,3,C.el);}}
        const nE=i===0?26:i===1?Math.round(4+12*dp):0,sp=i===0?70:24+40*dp;
        for(let k=0;k<nE;k++){const x=200+((rnd(k+i*40)*520+t*sp)%520),y=y0+12+rnd(k+i*40+17)*86;dot(c,x,y,3.6,C.el,{glow:6});}
        if(i<2)arw(c,600,y0+122,700,y0+122,ra(C.el,.8),2,8);
        rr(c,768,y0+20,160,70,10,SC_INK,C.line,1.2);T(c,'전류',782,y0+40,{size:13,color:C.muted});bar(c,782,y0+58,132,14,r[2],r[3]);});});
    SC_g(c,fin(t,1.2,.5),()=>T(c,'전자가 + 쪽으로 이동',590,184,{size:12,color:C.el,align:'right'}));
    SC_g(c,fin(t,8,.6),()=>T(c,'불순물을 조금 넣는다 → 움직일 수 있는 전하 증가',180,318,{size:13,w:600,color:'#FFE08A'}));
    SC_g(c,fin(t,4,.6),()=>T(c,'전자가 원자에 묶여 제자리에서만 흔들린다',460,450,{size:13,color:C.muted,align:'center'}));
    SC_g(c,fin(t,11,.6),()=>K(c,'전류 = 전하를 띤 입자의 이동 → 움직일 수 있는 전자가 많을수록 잘 흐른다',480,482,{size:15,w:700}));
    SC_g(c,fin(t,12,.6),()=>K(c,'반도체는 불순물 · 온도 · 빛으로 성질을 조절 → 다이오드 · LED · 태양 전지 · 집적 회로',480,510,{size:13.5,color:P}));
  }});

/* ───────── Ⅳ-6 산과 염기 ───────── */
S.push({u:3,ch:'화학 변화',title:'산과 염기 — 공통 이온과 지시약',file:'07-chemical-change.html',
  sub:'산은 종류가 달라도 물에 녹아 H⁺을, 염기는 OH⁻을 내놓습니다. 공통 이온이 공통 성질을 만들고, 지시약은 그 성질을 색으로 보여 줍니다.',
  fx:[{w:1,f:'산 → H⁺ + 음이온 · 염기 → 양이온 + OH⁻',n:'물에 녹아 내놓는 이온'},{w:1,f:'BTB: 노랑 · 초록 · 파랑',n:'산성 · 중성 · 염기성'},{w:1,f:'페놀프탈레인: 염기성에서만 붉은색',n:'무색 = 산성 또는 중성'}],
  pts:['산마다 음이온은 다르지만 <em>H⁺이 공통</em> → 그래서 산은 공통된 성질(신맛, 금속과 반응해 수소 기체)을 보입니다.','염기는 <em>OH⁻이 공통</em> → 쓴맛, 단백질을 녹여 미끈거림, 페놀프탈레인을 붉게.','함정: 페놀프탈레인이 무색이라고 산성으로 단정하지 않습니다. <em>중성일 수도</em> 있습니다. 세 액성을 한 번에 가르는 것은 BTB입니다.','H가 들어 있다고 모두 산이 아닙니다. 기준은 ‘물에 녹아 H⁺을 내놓는가’입니다.'],
  dur:16,still:14,
  draw(c,t){
    const G=IC[3],HC='#FF6B6B',OC='#6EA8FF';
    const AC=[['HCl',1,'Cl⁻'],['H₂SO₄',2,'SO₄²⁻'],['CH₃COOH',1,'CH₃COO⁻']],BS=[['NaOH','Na⁺',1],['KOH','K⁺',1],['Ca(OH)₂','Ca²⁺',2]];
    SC_g(c,fin(t,.2,.5),()=>K(c,'산 — 물에 녹아 H⁺을 내놓는다',250,40,{size:16,w:700,color:HC}));
    AC.forEach((m,i)=>{const y=82+i*52,a=fin(t,.5+i*.7,.5),k=fin(t,.8+i*.7,.6);SC_g(c,a,()=>{T(c,m[0],40,y,{size:16,font:MONO,w:600});arw(c,150,y,190,y,C.muted,2,8);
      for(let j=0;j<m[1];j++)SC_pill(c,lerp(160,228+j*50,k),y,'H⁺',HC);SC_pill(c,lerp(160,380,k),y,m[2],'#AAB6C4');});});
    SC_g(c,fin(t,3,.6),()=>{poly(c,[[204,58],[300,58],[300,214],[204,214]],HC,2,{close:true,dash:[5,4]});T(c,'공통: H⁺ → 산성',252,232,{size:14,w:700,color:HC,align:'center'});});
    SC_g(c,fin(t,3.6,.5),()=>K(c,'염기 — 물에 녹아 OH⁻을 내놓는다',710,40,{size:16,w:700,color:OC}));
    BS.forEach((m,i)=>{const y=82+i*52,a=fin(t,3.9+i*.7,.5),k=fin(t,4.2+i*.7,.6);SC_g(c,a,()=>{T(c,m[0],500,y,{size:16,font:MONO,w:600});arw(c,610,y,650,y,C.muted,2,8);
      SC_pill(c,lerp(620,700,k),y,m[1],'#AAB6C4');for(let j=0;j<m[2];j++)SC_pill(c,lerp(620,786+j*60,k),y,'OH⁻',OC);});});
    SC_g(c,fin(t,6.4,.6),()=>{poly(c,[[752,58],[880,58],[880,214],[752,214]],OC,2,{close:true,dash:[5,4]});T(c,'공통: OH⁻ → 염기성',816,232,{size:14,w:700,color:OC,align:'center'});});
    const IND=[['BTB',[['#E8C93A','노란색'],['#3FAE5A','초록색'],['#3E6FD0','파란색']]],['페놀프탈레인',[[null,'무색'],[null,'무색'],['#E8457A','붉은색']]],['메틸 오렌지',[['#E2463C','붉은색'],['#F0B73A','노란색'],['#F0B73A','노란색']]]],CX=[400,600,800];
    SC_g(c,fin(t,7.4,.6),()=>{['산성','중성','염기성'].forEach((s,j)=>K(c,s,CX[j],276,{size:15,w:700,color:[HC,G,OC][j]}));});
    const sel=t<9?-1:Math.floor((t-9)/1.4)%3;
    if(sel>=0)SC_g(c,fin(t,9,.4),()=>box(c,CX[sel]-88,292,176,168,12,ra('#FFFFFF',.05),'#FFE08A',2));
    IND.forEach((r,i)=>{const y=318+i*52,a=fin(t,7.8+i*.5,.5);SC_g(c,a,()=>{T(c,r[0],60,y,{size:15,w:600});
      r[1].forEach((s,j)=>{if(s[0])box(c,CX[j]-78,y-17,156,34,8,s[0]);else box(c,CX[j]-78,y-17,156,34,8,null,C.muted,1.4,{});
        T(c,s[1],CX[j],y+.5,{size:14,w:700,align:'center',color:s[0]?'#0B1722':C.muted});});});});
    SC_g(c,fin(t,11.6,.6),()=>K(c,'지시약 하나로는 정해지지 않을 수 있다 — 페놀프탈레인 무색 = 산성 또는 중성',480,486,{size:14,w:600,color:SC_O}));
    SC_g(c,fin(t,12.4,.6),()=>K(c,'세 액성을 한 번에 가르는 것은 BTB · H가 있다고 모두 산은 아니다(물에 녹아 H⁺을 내놓는가)',480,512,{size:13,color:C.muted}));
  }});

/* ───────── Ⅳ-6 중화 반응의 온도 ───────── */
S.push({u:3,ch:'화학 변화',title:'중화 반응의 온도 — 완전히 중화될 때 가장 높다',file:'07-chemical-change.html',
  sub:'전체 부피를 30 mL로 같게 하고 비율만 바꿔 섞습니다. 물이 가장 많이 생기는 비율, 곧 H⁺과 OH⁻이 남지 않고 중화되는 비율에서 최고 온도가 가장 높습니다.',
  fx:[{w:1,f:'생성된 물 = H⁺과 OH⁻ 가운데 적은 쪽의 수',n:'1 : 1로 반응'},{w:1,f:'물 1개마다 일정한 열 → 물이 많을수록 온도 ↑',n:'전체 부피가 같을 때'},{w:1,f:'염산 10 mL에 H⁺ 2N · NaOH 10 mL에 OH⁻ N',n:'예시 → 10 : 20에서 최고'}],
  pts:['H⁺ 1개와 OH⁻ 1개가 물 1개가 될 때마다 일정한 열이 나옵니다 → 물이 많을수록 열이 많고 → 전체 부피가 같으면 <em>온도가 더 많이 오릅니다</em>.','염산이 같은 부피에 이온을 2배 가지므로, 염산 : 수산화 나트륨 수용액 = <em>1 : 2</em>로 섞어야 남는 것이 없습니다.','함정: 최고점은 같은 부피(15 : 15)가 아니라 <em>이온 수가 같은 비율</em>(10 : 20)입니다.','최고점 양쪽은 남는 이온이 있습니다. 왼쪽은 OH⁻(염기성), 오른쪽은 H⁺(산성).'],
  dur:16,still:14,
  draw(c,t){
    const G=IC[3],HC='#FF6B6B',OC='#6EA8FF',D=[[5,25,1,2.5,23],[10,20,2,2,26],[15,15,3,1.5,24.5],[20,10,4,1,23],[25,5,5,.5,21.5]];
    const Px=v=>560+v*12,Py=T0=>330-(T0-20)*36;
    T(c,'염산 : NaOH(mL)',40,46,{size:13,color:C.muted});T(c,'H⁺ / OH⁻ 수',156,46,{size:13,color:C.muted});T(c,'물',334,46,{size:13,color:C.muted,align:'center'});T(c,'최고 온도',510,46,{size:13,color:C.muted,align:'right'});
    D.forEach((d,i)=>{const y=86+i*58,a=fin(t,.5+i*1.3,.5);if(a<=0)return;const best=i===1;
      SC_g(c,a,()=>{if(best)rr(c,30,y-26,490,52,10,ra(G,.12),G,2);
        T(c,d[0]+' : '+d[1],44,y,{size:16,font:MONO,w:600});
        box(c,156,y-14,d[2]*24,10,4,HC);box(c,156,y+4,d[3]*24,10,4,OC);
        const w=Math.min(d[2],d[3])*24;box(c,156,y-16,w,32,5,null,'#FFE08A',1.4);
        T(c,Math.min(d[2],d[3])+'N',334,y,{size:15,w:700,align:'center',color:'#FFE08A'});
        T(c,d[4]+'℃',510,y,{size:16,w:700,align:'right',font:MONO,color:best?G:C.text});
        T(c,best?'중성':d[2]>d[3]?'산성':'염기성',410,y,{size:12,align:'center',color:best?G:d[2]>d[3]?HC:OC});});});
    SC_g(c,fin(t,.3,.5),()=>{poly(c,[[Px(0),Py(20)],[Px(31),Py(20)]],C.dim,1.5);poly(c,[[Px(0),Py(20)],[Px(0),Py(27.3)]],C.dim,1.5);
      [0,10,20,30].forEach(v=>{poly(c,[[Px(v),Py(20)],[Px(v),Py(20)+5]],C.dim,1.2);T(c,String(v),Px(v),346,{size:12,align:'center',font:MONO,color:C.muted});});
      [20,22,24,26].forEach(v=>{poly(c,[[Px(0)-5,Py(v)],[Px(0),Py(v)]],C.dim,1.2);T(c,v+'℃',Px(0)-9,Py(v),{size:12,align:'right',font:MONO,color:C.muted});});
      T(c,'염산의 부피 (mL)',Px(30),368,{size:13,align:'right',color:C.muted});T(c,'최고 온도',Px(0)+8,58,{size:13,color:C.muted});});
    SC_g(c,fin(t,7.2,.8),()=>{poly(c,[[Px(0),Py(20)],[Px(10),Py(26)],[Px(30),Py(20)]],G,2.5,{dash:[6,4]});});
    D.forEach((d,i)=>{const a=fin(t,.9+i*1.3,.4);SC_g(c,a,()=>dot(c,Px(d[0]),Py(d[4]),i===1?8:6,i===1?G:'#E6EDF5',{glow:i===1?12:0}));});
    SC_g(c,fin(t,8,.6),()=>{T(c,'남는 것 없이 중화',Px(10)+14,Py(26)-4,{size:13,w:700,color:G});T(c,'← OH⁻ 남음',Px(4)+6,Py(21.2),{size:12,color:OC});T(c,'H⁺ 남음 →',Px(24),Py(22.6),{size:12,color:HC,align:'center'});});
    SC_g(c,fin(t,1,.5),()=>T(c,'전체 부피는 모두 30 mL',245,386,{size:13,color:C.muted,align:'center'}));
    const ch=['H⁺ + OH⁻ → 물 1개마다 일정한 열','물이 많을수록 나온 열이 많다','전체 부피가 같으면 온도가 더 오른다','최고점 = 남는 것 없이 중화'];
    ch.forEach((s,i)=>{const a=fin(t,9.4+i*.7,.5),x=30+i*228;SC_g(c,a,()=>{rr(c,x,412,210,52,10,ra(G,.1),ra(G,.6),1.4);para(c,s,x+105,432,190,18,{size:13.5,w:600,align:'center'});});if(i<3)arw(c,x+212,438,x+226,438,C.muted,2,7,a);});
    SC_g(c,fin(t,12.6,.6),()=>K(c,'함정: 같은 부피(15 : 15)가 아니라 이온 수가 같은 비율(10 : 20)에서 가장 높다',480,500,{size:14,w:600,color:SC_O}));
  }});

/* ───────── Ⅲ-1 지구시스템의 에너지원 ───────── */
S.push({u:2,ch:'지구시스템',title:'지구시스템의 에너지원 세 가지',file:'03-earth-system.html',
  sub:'지구시스템을 움직이는 에너지는 태양 에너지, 지구 내부 에너지, 조력 에너지 세 가지입니다. 양은 자릿수가 다를 만큼 차이가 납니다.',
  fx:[{w:1,f:'태양 에너지 ≫ 지구 내부 에너지 > 조력 에너지',n:'양의 순서'},{w:1,f:'태양: 날씨 · 물의 순환 · 광합성',n:'지구 내부: 판 · 화산 · 지진 · 조력: 밀물과 썰물'},{w:1,f:'1초에 약 10¹⁷ J · 10¹³ J · 그보다 작음',n:'대략의 규모'}],
  pts:['태양 에너지는 태양 중심의 <em>핵융합</em>에서, 지구 내부 에너지는 <em>방사성 원소의 붕괴열</em>과 지구가 생길 때 남은 열에서, 조력 에너지는 <em>달과 태양의 인력</em>에서 옵니다.','지표 위와 대기의 일은 태양, 땅속에서 올라오는 일은 지구 내부, 바닷물의 오르내림은 조력으로 가릅니다.','함정: 조력은 빛이 아니라 인력 때문입니다. 주된 원인은 <em>달</em>입니다. 또 바람은 땅 위에서 불어도 에너지원은 태양입니다.','태양 에너지는 지구 내부 에너지의 수천 배입니다. 눈금 한 칸이 10배인 막대로 비교합니다.'],
  dur:16,still:14,
  draw(c,t){
    const B=IC[2],X=[165,480,795],COL=['#FFC94D','#FF8A4D','#B8C4D0'];
    const nm=[['태양 에너지','태양 중심의 핵융합',['날씨 · 바람 · 물의 순환','풍화와 침식 · 광합성']],['지구 내부 에너지','방사성 원소의 붕괴열 등',['맨틀 대류 · 판의 운동','화산 활동 · 지진']],['조력 에너지','달과 태양의 인력',['밀물과 썰물','갯벌 · 해안 지형']]];
    nm.forEach((m,i)=>{const a=fin(t,.3+i*1.8,.6),x=X[i],y=104;SC_g(c,a,()=>{
      if(i===0){for(let j=0;j<12;j++){const an=j*TAU/12+t*.4;poly(c,[[x+Math.cos(an)*50,y+Math.sin(an)*50],[x+Math.cos(an)*64,y+Math.sin(an)*64]],'#FFC94D',3);}dot(c,x,y,40,'#FFC94D',{glow:24+6*Math.sin(t*3)});}
      if(i===1){c.save();c.beginPath();c.rect(x-60,y-60,120,62);c.clip();dot(c,x,y,52,'#2D5A8A');dot(c,x,y,42,'#B5643C');dot(c,x,y,24,'#E8913A');dot(c,x,y,12,'#FFD36B',{glow:10});
          for(let k=0;k<2;k++){const s=k?1:-1,an=t*1.6;arc(c,x+s*32,y-2,10,an,an+4,'#FFE0B0',2);}c.restore();
        poly(c,[[x-56,y+2],[x+56,y+2]],'#DDE5EE',1.5);T(c,'내핵 · 외핵 · 맨틀',x,y+20,{size:12,align:'center',color:C.muted});}
      if(i===2){const b=8*Math.sin(t*1.8);c.save();c.fillStyle=ra('#6EA8FF',.35);c.beginPath();c.ellipse(x-30,y,38+b,30-b*.3,0,0,TAU);c.fill();c.restore();
        dot(c,x-30,y,26,'#24507E',{stroke:'#6EA8FF',lw:1.5});dot(c,x+62,y,13,'#B8C4D0');T(c,'달',x+62,y+26,{size:12,align:'center',color:C.muted});arw(c,x+8,y-34,x+44,y-14,ra('#B8C4D0',.7),1.6,7);}
      K(c,m[0],x,184,{size:18,w:700,color:COL[i]});K(c,m[1],x,208,{size:13,color:C.muted});m[2].forEach((s,j)=>K(c,s,x,236+j*22,{size:13.5}));});});
    const x0=250,dk=66,BR=[['태양 에너지',17.2,'약 10¹⁷ J'],['지구 내부 에너지',13.7,'약 10¹³ J'],['조력 에너지',12.6,'그보다 작음']];
    SC_g(c,fin(t,6,.6),()=>{T(c,'1초에 드나드는 에너지의 대략적인 규모 — 눈금 한 칸 = 10배',x0,300,{size:14,w:600,color:B});
      for(let e=11;e<=18;e++){poly(c,[[x0+(e-11)*dk,410],[x0+(e-11)*dk,416]],C.dim,1.2);T(c,'10'+['¹¹','¹²','¹³','¹⁴','¹⁵','¹⁶','¹⁷','¹⁸'][e-11],x0+(e-11)*dk,428,{size:11,align:'center',font:MONO,color:C.dim});}
      poly(c,[[x0,410],[x0+7*dk,410]],C.dim,1.2);});
    BR.forEach((b,i)=>{const a=fin(t,6.6+i*.9,.6),y=328+i*28,w=(b[1]-11)*dk*ease(a);SC_g(c,a,()=>{T(c,b[0],x0-12,y+9,{size:13,align:'right',w:600});box(c,x0,y,Math.max(4,w),18,5,COL[i]);T(c,b[2],x0+w+10,y+9,{size:13,font:MONO,color:COL[i]});});});
    SC_g(c,fin(t,9.6,.6),()=>K(c,'태양 에너지 ≫ 지구 내부 에너지 > 조력 에너지',480,466,{size:18,w:700,color:B}));
    SC_g(c,fin(t,10.6,.6),()=>K(c,'함정: 밀물과 썰물은 빛이 아니라 인력 — 주된 원인은 달 · 바람의 에너지원은 지구 내부가 아니라 태양',480,500,{size:13.5,color:SC_O,w:600}));
  }});

/* ───────── Ⅲ-1 권역 사이의 상호작용 ───────── */
S.push({u:2,ch:'지구시스템',title:'권역 사이의 상호작용 — 원인에서 결과로',file:'03-earth-system.html',
  sub:'한 권역의 변화는 다른 권역으로 번집니다. 사례마다 원인이 된 권역에서 결과가 나타난 권역으로 화살표 하나를 긋고, 연쇄면 단계마다 따로 긋습니다.',
  fx:[{w:1,f:'원인 권역 → 결과 권역',n:'깎인 쪽이 아니라 깎은 쪽에서 출발'},{w:1,f:'지권 · 수권 · 기권 · 생물권 · 외권',n:'다섯 권역'},{w:1,f:'화산재 → 햇빛 감소 → 광합성 감소',n:'지권 → 기권, 기권 → 생물권'}],
  pts:['문장에서 ‘~때문에’, ‘~하여’ 앞쪽이 <em>원인 권역</em>입니다. 파도가 해안을 깎으면 수권 → 지권.','연쇄는 한 번에 묶지 않습니다. 화산재가 햇빛을 가려 광합성이 줄면 <em>지권 → 기권</em>, <em>기권 → 생물권</em> 두 화살표.','함정: 깎인 지권을 출발점으로 잡는 것. 화살표는 <em>영향을 준 쪽</em>에서 출발합니다.','같은 권역 안에서도 상호작용이 있습니다. 판의 운동(지권 안), 먹이 사슬(생물권 안).'],
  dur:15,still:13.5,
  draw(c,t){
    const B=IC[2],cx=300,cy=262,R=160,NM=['외권','기권','수권','생물권','지권'],NC=['#F4B544','#A9D8F5','#4F9BE8','#7BE07F','#C98A5B'];
    const pos=NM.map((s,i)=>{const an=-Math.PI/2+i*TAU/5;return [cx+Math.cos(an)*R,cy+Math.sin(an)*R];}),id=s=>NM.indexOf(s);
    const EX=[['지권','기권','화산 가스 · 화산재가 대기로 퍼진다'],['기권','수권','바람이 해수를 섞고 해류를 일으킨다'],['수권','지권','파도가 해안 절벽을 깎는다'],['생물권','기권','식물의 증산 작용으로 수증기가 대기로'],['외권','수권','달의 인력으로 밀물과 썰물이 생긴다'],['지권','기권','화산재 → 햇빛 감소 → 광합성 감소','생물권']];
    const cur=clamp(Math.floor((t-.8)/1.9),-1,5);
    const link=(a,b,col,w,al)=>{const p=pos[id(a)],q=pos[id(b)],L=Math.hypot(q[0]-p[0],q[1]-p[1]),ux=(q[0]-p[0])/L,uy=(q[1]-p[1])/L;arw(c,p[0]+ux*52,p[1]+uy*52,q[0]-ux*56,q[1]-uy*56,col,w,13,al);};
    for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)poly(c,[pos[i],pos[j]],ra(C.line,.6),1);
    if(cur>=0){const e=EX[cur],k=fin(t,.8+cur*1.9,.4);link(e[0],e[1],'#FFE08A',4,k);if(e[3])link(e[1],e[3],'#FFE08A',4,fin(t,.8+cur*1.9+.8,.4));}
    NM.forEach((s,i)=>{const p=pos[i],e=cur>=0?EX[cur]:null,on=e&&(e[0]===s||e[1]===s||e[3]===s);dot(c,p[0],p[1],46,ra(NC[i],on?.32:.14),{stroke:NC[i],lw:on?3:1.6,glow:on?12:0,gc:NC[i]});
      T(c,s,p[0],p[1]+.5,{size:16,w:700,align:'center'});});
    EX.forEach((e,i)=>{const y=52+i*62,a=fin(t,.8+i*1.9,.4),on=i===cur;SC_g(c,Math.max(a,.0)*(on?1:.55)+0,()=>{rr(c,570,y,364,52,10,on?ra('#FFE08A',.1):SC_INK,on?'#FFE08A':C.line,on?2:1.2);
      T(c,e[0]+' → '+e[1]+(e[3]?' → '+e[3]:''),586,y+17,{size:13,w:700,color:on?'#FFE08A':B});T(c,e[2],586,y+38,{size:14});});});
    SC_g(c,fin(t,12,.6),()=>K(c,'화살표는 원인 권역 → 결과 권역 · ‘깎인 쪽’이 아니라 ‘깎은 쪽’에서 출발',480,470,{size:15,w:700,color:B}));
    SC_g(c,fin(t,12.6,.6),()=>K(c,'연쇄면 화살표를 단계마다 따로 긋는다 — 지권 → 기권, 기권 → 생물권',480,502,{size:14,color:C.muted}));
  }});

/* ───────── Ⅴ-2 생물과 환경 — 적응 ───────── */
S.push({u:4,ch:'생태계와 환경',title:'빛 · 온도 · 물에 맞춘 생물의 모습',file:'08-ecosystem-environment.html',
  sub:'환경에서 무엇이 모자라거나 넘치는지가 몸의 구조를 정합니다. 빛의 세기에 따라 잎의 두께가, 온도에 따라 귀의 크기가, 물에 따라 잎의 모양이 달라집니다.',
  fx:[{w:1,f:'빛이 약함 → 잎을 얇고 넓게(음엽)',n:'강한 빛을 받는 잎은 두껍고 좁음(양엽)'},{w:1,f:'추움 → 귀가 작음(북극여우)',n:'더움 → 귀가 큼(사막여우)'},{w:1,f:'건조함 → 잎이 가시, 줄기에 물 저장',n:'선인장'}],
  pts:['빛이 약한 곳 → 빛을 많이 받아야 하므로 → 잎을 <em>얇고 넓게</em> 펼칩니다. 빛이 강한 잎은 울타리 조직이 여러 겹이라 두껍습니다.','추운 곳 → 몸의 끝부분으로 열이 빠져나가므로 → 귀가 <em>작습니다</em>. 더운 곳은 반대로 귀가 커서 열을 잘 내보냅니다.','건조한 곳 → 증발로 물을 잃으므로 → 잎을 <em>가시</em>로 줄이고 줄기에 물을 저장합니다.','함정: ‘빛의 세기’(양엽·음엽)와 ‘빛의 파장’(해조류의 깊이별 분포)은 다른 요인입니다.'],
  dur:16,still:14,
  draw(c,t){
    const O=IC[4],X0=[20,333,646],W=294;
    const head=(i,s,col)=>{rr(c,X0[i],36,W,368,14,SC_INK,ra(col,.55),1.5);K(c,s,X0[i]+W/2,60,{size:17,w:700,color:col});};
    SC_g(c,fin(t,.3,.6),()=>{const x0=X0[0],cx=x0+W/2;head(0,'빛의 세기','#FFC94D');
      for(let k=0;k<5;k++){const x=cx-50+k*25,u=((t*.9+k*.2)%1);poly(c,[[x,78+u*10],[x,92+u*10]],ra('#FFC94D',.8-u*.5),2);}
      const leaf=(y,w,layers,lbl,sub2)=>{const x=cx-w/2,h=12+layers*20+22;box(c,x,y,w,h,8,ra('#3FAE5A',.18),'#7BE07F',1.5);
        for(let L=0;L<layers;L++)for(let q=0;q<Math.floor((w-12)/16);q++)box(c,x+8+q*16,y+6+L*20,11,17,5,ra('#7BE07F',.55));
        for(let q=0;q<Math.floor((w-14)/22);q++)dot(c,x+14+q*22,y+h-12,6,ra('#7BE07F',.3));K(c,lbl,cx,y+h+18,{size:14,w:700});K(c,sub2,cx,y+h+38,{size:12.5,color:C.muted});};
      leaf(104,150,3,'양엽: 두껍고 좁다','울타리 조직이 여러 겹');
      leaf(258,250,1,'음엽: 얇고 넓다','약한 빛을 넓게 받는다');
      K(c,'빛이 약하면 → 넓게 펼쳐 빛을 많이 받는다',cx,384,{size:12.5,color:'#FFC94D'});});
    SC_g(c,fin(t,3.3,.6),()=>{const x0=X0[1],cx=x0+W/2;head(1,'온도',C.u2);
      box(c,x0+12,78,W-24,150,10,ra('#6EA8FF',.08));box(c,x0+12,236,W-24,150,10,ra('#FF9A4D',.08));
      const fox=(y,r,ear,col,big)=>{poly(c,[[cx-r*.75,y-r*.45],[cx-r*.75-ear*.35,y-r*.45-ear],[cx-r*.2,y-r*.85]],col,2,{close:true,fill:ra(col,.35)});
        poly(c,[[cx+r*.75,y-r*.45],[cx+r*.75+ear*.35,y-r*.45-ear],[cx+r*.2,y-r*.85]],col,2,{close:true,fill:ra(col,.35)});
        dot(c,cx,y,r,ra(col,.3),{stroke:col,lw:2});dot(c,cx-r*.35,y-r*.1,3,'#0B1722');dot(c,cx+r*.35,y-r*.1,3,'#0B1722');dot(c,cx,y+r*.3,4,'#0B1722');
        if(big)for(let s=-1;s<=1;s+=2)for(let k=0;k<2;k++){const u=((t*.8+k*.5)%1),bx=cx+s*(r*.75+ear*.35),by=y-r*.45-ear*.6;wavy(c,bx+s*6,by,bx+s*(22+u*16),by-6-u*8,ra('#FF9A4D',1-u),8,3,t*6,1.6);}};
      for(let k=0;k<6;k++){const u=((t*.3+k/6)%1);dot(c,x0+30+k*45,90+u*60,2.2,ra('#DDE5EE',.7));}
      fox(160,40,18,'#E6EDF5',0);K(c,'북극여우: 귀가 작다',cx,214,{size:14,w:700});
      fox(318,30,44,'#F0C27A',1);K(c,'사막여우: 귀가 크다',cx,366,{size:14,w:700});
      K(c,'추우면 열을 덜 잃게 · 더우면 잘 내보내게',cx,390,{size:12.5,color:C.u2});});
    SC_g(c,fin(t,6.3,.6),()=>{const x0=X0[2],cx=x0+W/2;head(2,'물','#7BE07F');
      const kx=x0+86,ky=330,wl=ease(seg(t,7,10));box(c,kx-26,ky-170,52,170,26,ra('#3FAE5A',.35),'#7BE07F',2);
      c.save();c.beginPath();c.roundRect(kx-26,ky-170,52,170,26);c.clip();box(c,kx-26,ky-170*wl*.8,52,170,0,ra('#6EA8FF',.35));c.restore();
      for(let k=0;k<7;k++){const y=ky-150+k*22;poly(c,[[kx-26,y],[kx-36,y-4]],'#E6EDF5',1.4);poly(c,[[kx+26,y+8],[kx+36,y+4]],'#E6EDF5',1.4);}
      T(c,'물 저장',kx,ky-40,{size:12,align:'center',color:'#BFD8FF'});
      const px=x0+214;poly(c,[[px,ky],[px,ky-150]],'#7BE07F',3);for(let k=0;k<4;k++){const y=ky-40-k*32,s=k%2?1:-1;c.save();c.fillStyle=ra('#3FAE5A',.6);c.beginPath();c.ellipse(px+s*26,y,24,10,s*.4,0,TAU);c.fill();c.restore();
        const u=((t*.7+k*.25)%1);wavy(c,px+s*30,y-10,px+s*(36+u*10),y-30-u*24,ra('#6EA8FF',1-u),7,2.5,t*6,1.4);}
      poly(c,[[x0+20,ky],[x0+W-20,ky]],'#C9A46A',2);
      K(c,'선인장: 잎 → 가시, 줄기에 물 저장',cx,ky+26,{size:13.5,w:700});K(c,'증발하는 면이 줄어 물을 덜 잃는다',cx,ky+48,{size:12.5,color:'#7BE07F'});});
    SC_g(c,fin(t,10.4,.6),()=>K(c,'환경에서 무엇이 모자라거나 넘치는가 → 그래서 몸이 어떻게 되었는가',480,438,{size:16,w:700,color:O}));
    SC_g(c,fin(t,11.2,.6),()=>K(c,'빛의 세기: 양엽·음엽 · 빛의 파장: 해조류의 깊이별 분포 · 온도: 여우의 귀 · 물: 선인장의 가시',480,470,{size:13,color:C.muted}));
    SC_g(c,fin(t,12,.6),()=>K(c,'함정: ‘빛의 세기’와 ‘빛의 파장’은 다른 요인',480,502,{size:14,w:600,color:SC_O}));
  }});

/* ───────── Ⅴ-6 대기 대순환과 표층 해류 ───────── */
S.push({u:4,ch:'생태계와 환경',title:'대기 대순환과 표층 해류',file:'08-ecosystem-environment.html',
  sub:'적도에서 데워진 공기가 올라가 위도 30° 부근에서 내려오며 세 개의 순환을 이룹니다. 지표의 바람이 바닷물을 밀어 표층 해류가 큰 원을 그립니다.',
  fx:[{w:1,f:'적도~30° 무역풍 · 30°~60° 편서풍 · 60°~극 극동풍',n:'지표의 바람'},{w:1,f:'상승 → 비가 많음 · 하강 → 건조(사막)',n:'적도·60° 상승, 30°·극 하강'},{w:1,f:'북태평양: 북적도 해류 → 쿠로시오 → 북태평양 해류 → 캘리포니아 해류',n:'시계 방향'}],
  pts:['적도 가열 → 공기 상승 → 높은 곳에서 극 쪽으로 → 지구 자전의 영향으로 <em>30° 부근에서 하강</em> → 지표를 따라 적도로 돌아오며 무역풍.','공기가 내려오는 30° 부근은 구름이 생기지 않아 <em>건조</em>합니다. 사막이 많은 까닭입니다.','바람이 바닷물을 밉니다 → 무역풍대는 서쪽으로, 편서풍대는 동쪽으로 → 대륙에 막혀 북태평양에서는 <em>시계 방향</em>으로 돕니다.','함정: 편서풍은 서쪽에서 <em>불어오는</em> 바람입니다. 그래서 편서풍대의 해류는 동쪽으로 흐릅니다.'],
  dur:16,still:14,
  draw(c,t){
    const O=IC[4],cx=190,cy=285,R=165,lat=d=>cy-R*Math.sin(d*Math.PI/180),hw=d=>R*Math.cos(d*Math.PI/180);
    K(c,'대기 대순환 — 세 개의 순환',cx,46,{size:16,w:700,color:O});
    dot(c,cx,cy,R,'#123A5C',{stroke:'#6EA8FF',lw:2});
    [30,60,-30,-60].forEach(d=>poly(c,[[cx-hw(d),lat(d)],[cx+hw(d),lat(d)]],ra('#DDE5EE',.35),1.2,{dash:[4,4]}));poly(c,[[cx-R,cy],[cx+R,cy]],ra('#FFE08A',.6),1.5);
    SC_g(c,fin(t,1.6,.6),()=>[30,-30].forEach(d=>{poly(c,[[cx-hw(d)+20,lat(d)],[cx+hw(d)-20,lat(d)]],ra('#D9B36C',.75),5);}));
    const W=[[15,-1,'무역풍'],[45,1,'편서풍'],[75,-1,'극동풍'],[-15,-1,''],[-45,1,''],[-75,-1,'']];
    W.forEach((w,i)=>{const a=fin(t,.4+(i%3)*.6,.5);if(a<=0)return;const y=lat(w[0]),h=hw(Math.abs(w[0]))-18;
      SC_g(c,a,()=>{for(let k=0;k<3;k++){const u=((t*.35+k/3)%1),x=cx-h+20+(w[1]>0?u:1-u)*(2*h-60);arw(c,x-w[1]*16,y,x+w[1]*16,y,'#E6EDF5',2.2,8);}
        if(w[2])T(c,w[2],w[0]===75?cx-hw(75)-10:cx-h+6,w[0]===75?y:y-12,{size:12,w:600,color:'#FFE08A',align:w[0]===75?'right':'left'});});});
    const V=[[0,1,'상승 · 비 많음'],[30,-1,'하강 · 건조(사막)'],[60,1,'상승'],[90,-1,'하강']];
    V.forEach((v,i)=>{const a=fin(t,3+i*.5,.5),x=v[0]===90?cx+44:cx+hw(v[0])+12,y=lat(v[0]);SC_g(c,a,()=>{const u=((t*.8)%1)*6;arw(c,x,y+v[1]*(9-u*.3),x,y-v[1]*(9+u),v[1]>0?'#FF9A4D':'#6EA8FF',2.4,8);
      T(c,v[2],x+12,y,{size:12,w:600,color:v[1]>0?'#FF9A4D':'#6EA8FF'});});});
    SC_g(c,fin(t,5.6,.6),()=>{K(c,'북태평양 표층 해류 — 시계 방향',705,46,{size:16,w:700,color:O});box(c,480,70,450,330,12,'#0F3354',C.line,1.4);
      poly(c,[[480,74],[514,90],[506,170],[520,240],[508,330],[514,396],[480,396]],null,0,{close:true,fill:'#3A4A3A'});poly(c,[[930,74],[900,100],[908,200],[896,300],[912,396],[930,396]],null,0,{close:true,fill:'#3A4A3A'});
      T(c,'아시아',494,110,{size:11,color:C.muted,align:'center'});T(c,'북아메리카',918,128,{size:11,color:C.muted,align:'right'});
      poly(c,[[520,240],[896,240]],ra('#DDE5EE',.25),1,{dash:[4,5]});T(c,'30°N',700,232,{size:11,color:C.dim,align:'center',font:MONO});});
    const segs=[[[[860,330],[545,330]],'#FFB36B'],[[[540,325],[540,160]],'#FF6B6B'],[[[545,152],[860,152]],'#B8C4D0'],[[[866,160],[866,322]],'#6EA8FF']];
    segs.forEach((s,i)=>SC_g(c,fin(t,6.4+i*.5,.6),()=>{flow(c,s[0],t,s[1],5,4.5,.28);const p=s[0];arw(c,lerp(p[0][0],p[1][0],.45),lerp(p[0][1],p[1][1],.45),lerp(p[0][0],p[1][0],.6),lerp(p[0][1],p[1][1],.6),s[1],3,12);}));
    SC_g(c,fin(t,8.6,.6),()=>{T(c,'북적도 해류',700,352,{size:13,w:600,color:'#FFB36B',align:'center'});T(c,'쿠로시오 해류(난류)',556,206,{size:13,w:600,color:'#FF6B6B'});
      T(c,'북태평양 해류',700,132,{size:13,w:600,color:'#DDE5EE',align:'center'});T(c,'캘리포니아 해류(한류)',852,280,{size:13,w:600,color:'#6EA8FF',align:'right'});});
    SC_g(c,fin(t,9.4,.6),()=>{for(let k=0;k<2;k++){const u=((t*.4+k/2)%1);arw(c,780-u*180,378,750-u*180,378,'#FFE08A',2,7);arw(c,600+u*180,98,630+u*180,98,'#FFE08A',2,7);}
      T(c,'무역풍 ←',850,378,{size:12,w:600,color:'#FFE08A',align:'center'});T(c,'편서풍 →',530,98,{size:12,w:600,color:'#FFE08A',align:'left'});});
    SC_g(c,fin(t,11,.6),()=>K(c,'적도 가열 → 상승 → 30° 부근에서 하강 → 지표를 따라 적도로 돌아오며 무역풍',480,474,{size:14.5,w:700}));
    SC_g(c,fin(t,12,.6),()=>K(c,'바람이 바닷물을 민다 → 무역풍대는 서쪽, 편서풍대는 동쪽 → 대륙에 막혀 시계 방향으로 돈다',480,504,{size:13.5,color:C.muted}));
  }});
