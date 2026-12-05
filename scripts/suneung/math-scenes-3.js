/* 수학 모션 노트 장면 — 미적분Ⅰ(함수의 극한과 연속 · 미분 · 적분) 장 노트 전체 보기용 보탬 장면.
   math-scenes.js 뒤에 붙는다: 엔진 도구(W, H, TAU, C, S, clamp, lerp, ease, seg, T, arrow, poly, dot, box, label)와
   math-scenes.js 의 F, FB, PL, AX, CV, FN, nf, VIO, GRN, PINK 를 그대로 쓴다. 이 파일의 최상위 이름은 모두 MC_ 로 시작한다.
   수치는 content/math-2.mjs 본문의 예시와 같고 모두 검산했다. */
const MC_BG='#0B1724';
const MC_n=v=>v.toFixed(2).replace('-','−'); // 소수 둘째 자리, 빼기 부호는 −
/* [a, b]에서 g(x) = 0의 근(부호가 바뀌는 곳)을 이분법으로 찾는다 */
function MC_roots(g,a,b,n=240){const out=[];let x0=a,y0=g(a);
  for(let i=1;i<=n;i++){const x1=a+(b-a)*i/n,y1=g(x1);
    if(y0===0)out.push(x0);else if(y0*y1<0){let lo=x0,hi=x1;for(let k=0;k<40;k++){const m=(lo+hi)/2;(g(lo)*g(m)<=0)?hi=m:lo=m;}out.push((lo+hi)/2);}
    x0=x1;y0=y1;}
  return out;}
/* 꺾은선 시간표 [[t, 값], …]를 따라 부드럽게 옮긴다 */
const MC_path=(K,t)=>{for(let i=1;i<K.length;i++)if(t<=K[i][0])return lerp(K[i-1][1],K[i][1],ease(seg(t,K[i-1][0],K[i][0])));return K[K.length-1][1];};

/* ───────── Ⅱ-1a 0/0 꼴과 약분 ───────── */
S.push({u:1,ch:'함수의 극한과 연속',title:'0/0 꼴 — 약분하면 구멍이 보인다',file:'04-limit.html',
  sub:'x = 1을 넣으면 분자도 분모도 0이라 값이 없습니다. 하지만 1 옆의 값은 2로 모입니다. 공통 인수 (x − 1)을 약분하면 그래프는 직선 y = x + 1에서 점 하나가 빠진 모양, 그 구멍의 높이가 극한값입니다.',
  fx:[{f:'(x^2 − 1)/(x − 1) = x + 1  (x ≠ 1)',n:'극한은 x ≠ 1만 보므로 약분해도 된다'},{f:'lim_{x→1} (x^2 − 1)/(x − 1) = 2',n:'약분한 식에 x = 1을 넣은 값'},{w:1,f:'분모 → 0인데 극한이 실수 → 분자 → 0',n:'미정계수 문제의 첫 식'}],
  pts:['0/0은 답이 0이라는 뜻이 아닙니다. <em>지금 식으로는 안 보인다</em>는 신호입니다.','약분은 x ≠ 1에서만 성립합니다. 그래서 원래 함수에는 <em>(1, 2)에 구멍</em>이 남고, f(1)은 정의되지 않습니다.','제곱근이 있으면 켤레식을 곱해 유리화합니다. lim<sub>x→0</sub> (√(1 + x) − 1)/x = <em>1/2</em>.','lim<sub>x→2</sub> (x<sup>2</sup> + ax + b)/(x − 2) = 5 → 분자 → 0에서 b = −2a − 4, 약분 뒤 a + 4 = 5 → <em>a = 1, b = −6</em>.'],
  dur:16,still:14,
  draw(c,t){
    const CY=C.u2,G=C.u1,s=ease(seg(t,.5,6)),d=.03+.82*(1-s),xl=1-d,xr=1+d;
    const P=PL(60,60,470,420,-.4,2.4,-.4,3.6),X=P.X,Y=P.Y;
    AX(c,P);
    poly(c,[[X(1),Y(0)],[X(1),Y(2)]],C.dim,1.2,{dash:[4,5]});poly(c,[[X(0),Y(2)],[X(1),Y(2)]],C.dim,1.2,{dash:[4,5]});
    label(c,'1',X(1),Y(0)+18,C.muted,{size:15});label(c,'2',X(0)-14,Y(2),C.muted,{size:15});
    FN(c,P,x=>x+1,-.4,2.4,C.text,3.5);
    poly(c,[[X(0),Y(xl+1)],[X(xl),Y(xl+1)]],CY,1.5,{dash:[3,4],alpha:.7});poly(c,[[X(0),Y(xr+1)],[X(xr),Y(xr+1)]],VIO,1.5,{dash:[3,4],alpha:.7});
    dot(c,X(xl),Y(xl+1),6,CY,{glow:12});dot(c,X(xr),Y(xr+1),6,VIO,{glow:12});
    const k4=seg(t,12,13);
    dot(c,X(1),Y(2),9,MC_BG,{stroke:k4>.5?GRN:C.text,lw:2.5,glow:k4>.5?14:0,gc:GRN});
    FB(c,'(1, 2)',X(1)+16,Y(2)+34,{size:17,color:k4>.5?GRN:C.muted});
    // 오른쪽: 다가가는 값 → 대입 → 약분 → 극한
    const R=590;
    F(c,'f(x) = (x^2 − 1)/(x − 1)',R,70,{size:24});
    F(c,'x = '+xl.toFixed(2)+'  →  f(x) = '+(xl+1).toFixed(2),R,130,{size:21,color:CY});
    F(c,'x = '+xr.toFixed(2)+'  →  f(x) = '+(xr+1).toFixed(2),R,168,{size:21,color:VIO});
    const k1=seg(t,6,7),k2=seg(t,8,9),ks=seg(t,9.5,10.5),k3=seg(t,10.5,11.5);
    F(c,'x = 1 대입  →  0/0',R,226,{size:21,color:PINK,alpha:k1});
    T(c,'함숫값 f(1)은 없다',R,258,{size:17,color:C.muted,alpha:k1});
    let x=R;const y=316,cut=w=>poly(c,[[x-2,y+11],[x+w+2,y-11]],PINK,2.5,{alpha:ks});
    let w=F(c,'(x − 1)',x,y,{size:22,alpha:k2});cut(w);x+=w+6;
    w=F(c,'(x + 1)',x,y,{size:22,alpha:k2});x+=w+6;
    w=F(c,'/',x,y,{size:22,alpha:k2});x+=w+6;
    w=F(c,'(x − 1)',x,y,{size:22,alpha:k2});cut(w);
    F(c,'= x + 1   (x ≠ 1)',R,362,{size:22,alpha:k3});
    F(c,'lim_{x→1} f(x) = 1 + 1 = 2',R,424,{size:23,color:GRN,alpha:k4});
    T(c,'구멍의 높이 = 극한값',R,470,{size:18,w:600,alpha:k4});
    T(c,'약분은 x ≠ 1일 때만 → 구멍은 그대로 남는다',R,504,{size:16,color:C.muted,alpha:k4});
  }});

/* ───────── Ⅱ-1b ∞/∞ 꼴 ───────── */
S.push({u:1,ch:'함수의 극한과 연속',title:'∞/∞ — 최고차항만 남는다',file:'04-limit.html',
  sub:'x가 1에서 1000까지 커지는 동안 분자·분모에서 최고차항이 차지하는 몫이 거의 100%가 됩니다. 나머지 항은 몫이 0으로 사라지고, 극한값은 최고차항 계수의 비 2/1 = 2입니다.',
  fx:[{f:'(2x^2 + 3x)/(x^2 + 1) = (2 + 3/x)/(1 + 1/x^2)',n:'분모의 최고차항 x²으로 위아래를 나눈다'},{f:'lim_{x→∞} 1/x = 0',n:'낮은 차수의 조각은 사라진다'},{w:1,f:'차수 같음 → 계수의 비 · 분모가 높음 → 0 · 분자가 높음 → ±∞',n:'x → −∞이면 차수 차가 홀수일 때 부호가 반대'}],
  pts:['막대의 주황 부분이 <em>최고차항의 몫</em>입니다. x = 10이면 분자에서 약 87%, x = 1000이면 99.85%입니다.','그래프는 한때 2보다 높이 올라가지만, x가 커지면 결국 <em>y = 2</em>에 붙습니다. 극한은 끝에서 모이는 값입니다.','lim<sub>x→∞</sub> (3x<sup>2</sup> − x + 1)/(6x<sup>2</sup> + 5) = 3/6 = <em>1/2</em>, lim<sub>x→∞</sub> (x + 1)/(x<sup>2</sup> + 1) = <em>0</em>.','∞ − ∞도 정해지지 않은 꼴입니다. lim<sub>x→∞</sub> (√(x<sup>2</sup> + x) − x)는 유리화하면 <em>1/2</em>.'],
  dur:16,still:14,
  draw(c,t){
    const CY=C.u2,G=C.u1,f=x=>(2*x*x+3*x)/(x*x+1),xs=Math.pow(10,3*ease(seg(t,.5,10)));
    const P=PL(70,60,400,200,0,30,0,3.4),X=P.X,Y=P.Y;
    poly(c,[[P.x,Y(2)],[P.x+P.w,Y(2)]],GRN,2,{dash:[7,6]});AX(c,P,'','');
    FN(c,P,f,0,30,C.text,3);label(c,'2',P.x-14,Y(2),GRN,{size:15});
    [10,20,30].forEach(v=>label(c,String(v),X(v),Y(0)+18,C.muted,{size:14}));
    const xd=Math.min(xs,30);dot(c,X(xd),Y(f(xd)),7,G,{glow:14});
    // 최고차항이 차지하는 몫
    const bar=(y,name,expr,fr)=>{T(c,name,70,y,{size:17,w:700});F(c,expr,124,y,{size:19,color:C.muted});
      box(c,70,y+18,400,26,4,'rgba(255,122,138,.42)',null);box(c,70,y+18,400*fr,26,4,'rgba(244,181,68,.6)',null);box(c,70,y+18,400,26,4,null,C.dim,1.5);
      T(c,fr>.9999?'≈ 100%':(fr*100).toFixed(fr>.99?2:1)+'%',480,y+31,{size:16,color:G,w:700});};
    bar(314,'분자','2x^2 + 3x',2*xs*xs/(2*xs*xs+3*xs));
    bar(396,'분모','x^2 + 1',xs*xs/(xs*xs+1));
    box(c,70,482,16,14,3,'rgba(244,181,68,.6)',null);T(c,'최고차항의 몫',94,489,{size:15,color:C.muted});
    box(c,240,482,16,14,3,'rgba(255,122,138,.42)',null);T(c,'나머지 항의 몫',264,489,{size:15,color:C.muted});
    // 오른쪽
    const R=560,k1=seg(t,10.5,11.5),k2=seg(t,11.5,12.5),k3=seg(t,12.5,13.5);
    F(c,'x = '+(xs<10?xs.toFixed(1):String(Math.round(xs))),R,76,{size:30,color:G});
    F(c,'f(x) = '+f(xs).toFixed(3),R,130,{size:26,color:CY});
    F(c,'(2x^2 + 3x)/(x^2 + 1)',R,204,{size:21,alpha:k1});
    F(c,'= (2 + 3/x)/(1 + 1/x^2)',R,244,{size:21,alpha:k1});
    F(c,'→ (2 + 0)/(1 + 0) = 2',R,290,{size:22,color:GRN,alpha:k2});
    T(c,'차수가 같다 → 최고차 계수의 비',R,370,{size:17,alpha:k3});
    T(c,'분모 차수가 높다 → 0',R,406,{size:17,alpha:k3});
    T(c,'분자 차수가 높다 → ±∞로 발산',R,442,{size:17,alpha:k3});
  }});

/* ───────── Ⅱ-1c 사잇값 정리 ───────── */
S.push({u:1,ch:'함수의 극한과 연속',title:'사잇값 정리 — 끊기지 않으면 사이 높이를 지난다',file:'04-limit.html',
  sub:'수평선 y = k를 f(a)와 f(b) 사이에서 오르내려 봅니다. 연속인 왼쪽 곡선은 언제나 그 선을 지나고, 끊긴 오른쪽 곡선은 끊긴 틈의 높이를 건너뛰어 한 번도 만나지 않을 수 있습니다.',
  fx:[{w:1,f:'[a, b]에서 연속, f(a) &lt; k &lt; f(b) → f(c) = k인 c가 (a, b)에 적어도 하나',n:'사잇값 정리'},{f:'f(a)f(b) &lt; 0 → (a, b)에 근',n:'k = 0인 경우 · 근의 존재'},{f:'f(x) = g(x) ⟷ f(x) − g(x) = 0',n:'교점 문제는 차를 한 함수로'}],
  pts:['정리는 <em>적어도 하나</em>만 보장합니다. 왼쪽 곡선은 k에 따라 1개 또는 3개에서 만납니다.','연속이 빠지면 성립하지 않습니다. 오른쪽처럼 끊긴 틈의 높이는 <em>한 번도 지나지 않을 수</em> 있습니다.','f(x) = x<sup>3</sup> + x − 3: f(1) = −1 &lt; 0, f(2) = 7 &gt; 0 → <em>(1, 2)에 근</em>. 가운데 값을 넣어 부호가 바뀌는 절반만 남기면 근이 좁혀집니다.','f(a)f(b) &gt; 0이어도 근이 없다는 뜻은 아닙니다. x<sup>2</sup> − 1은 f(−2) = f(2) = 3이지만 근 ±1이 있습니다.'],
  dur:16,still:8,
  draw(c,t){
    const k=2.5-.5*Math.cos(TAU*t/8),a=.5,b=4;
    const f=x=>1+.5*x+.8*Math.sin(1.6*x),gl=x=>.5*x+.8,gr=x=>.5*x+2;
    const P1=PL(40,100,400,320,0,4.3,0,4.4),P2=PL(520,100,400,320,0,4.3,0,4.4);
    T(c,'연속 → 반드시 지난다',240,52,{size:20,align:'center',w:700,color:GRN});
    T(c,'끊김 → 건너뛸 수 있다',720,52,{size:20,align:'center',w:700,color:PINK});
    [P1,P2].forEach(P=>{AX(c,P,'','');
      box(c,P.X(a),P.y,P.X(b)-P.X(a),P.h,0,'rgba(255,255,255,.025)',null);
      F(c,'a',P.X(a),P.Y(0)+20,{size:18,color:C.muted,align:'center'});F(c,'b',P.X(b),P.Y(0)+20,{size:18,color:C.muted,align:'center'});
      poly(c,[[P.x,P.Y(k)],[P.x+P.w,P.Y(k)]],C.u1,2.5);F(c,'k',P.x-10,P.Y(k),{size:19,color:C.u1,align:'right'});});
    // 왼쪽: 연속
    FN(c,P1,f,a,b,C.u2,3.5);dot(c,P1.X(a),P1.Y(f(a)),6,C.u2);dot(c,P1.X(b),P1.Y(f(b)),6,C.u2);
    const r1=MC_roots(x=>f(x)-k,a,b);
    r1.forEach(x=>{poly(c,[[P1.X(x),P1.Y(k)],[P1.X(x),P1.Y(0)]],GRN,1.5,{dash:[3,4]});dot(c,P1.X(x),P1.Y(k),7,GRN,{glow:14});});
    T(c,'y = k와 만나는 점 '+r1.length+'개',240,470,{size:18,align:'center',w:700,color:GRN});
    // 오른쪽: x = 2에서 끊긴 함수
    FN(c,P2,gl,a,2,C.u2,3.5);FN(c,P2,gr,2,b,C.u2,3.5);
    poly(c,[[P2.X(2)-14,P2.Y(1.8)],[P2.X(2)-14,P2.Y(3)]],PINK,3,{alpha:.75});
    dot(c,P2.X(2),P2.Y(1.8),7,MC_BG,{stroke:C.u2,lw:2.5});dot(c,P2.X(2),P2.Y(3),7,C.u2);
    dot(c,P2.X(a),P2.Y(gl(a)),6,C.u2);dot(c,P2.X(b),P2.Y(gr(b)),6,C.u2);
    const r2=[(k-.8)/.5,(k-2)/.5].filter((x,i)=>i?x>=2&&x<=b:x>=a&&x<2);
    r2.forEach(x=>dot(c,P2.X(x),P2.Y(k),7,GRN,{glow:14}));
    T(c,r2.length?'만나는 점 '+r2.length+'개':'만나는 점 0개 — 틈을 건너뛰었다',720,470,{size:18,align:'center',w:700,color:r2.length?GRN:PINK});
    T(c,'[a, b]에서 연속이고 f(a) < k < f(b) → f(c) = k인 c가 (a, b)에 적어도 하나',480,512,{size:16,align:'center',color:C.muted});
  }});

/* ───────── Ⅱ-2a 평균값 정리 ───────── */
S.push({u:1,ch:'미분',title:'평균값 정리 — 할선과 평행한 접선',file:'05-diff.html',
  sub:'양 끝 A, B를 잇는 할선의 기울기는 6입니다. 곡선을 따라 접선을 밀어 보면 기울기가 6보다 작다가 커지므로, 그 사이 어딘가에서 할선과 꼭 평행해집니다. 그 점이 c = √3입니다.',
  fx:[{w:1,f:'f′(c) = (f(b) − f(a))/(b − a)',n:'[a, b]에서 연속, (a, b)에서 미분가능 → c가 (a, b)에 적어도 하나'},{f:'f(a) = f(b) → f′(c) = 0',n:'롤의 정리 · 수평 접선'},{f:'f(x) = x^3 − 3x,  [0, 3]',n:'할선 기울기 18/3 = 6 · 3c² − 3 = 6 → c = √3'}],
  pts:['정리는 c가 <em>있다</em>만 말합니다. 어디인지는 f′(c) = (할선 기울기)를 풀어야 압니다. −√3은 구간 밖이라 버립니다.','미분가능 조건이 빠지면 깨집니다. |x|는 [−1, 1]에서 양 끝 높이가 같지만 <em>f′ = 0인 점이 없습니다</em>.','이차함수는 c가 언제나 구간의 <em>가운데</em>입니다. x<sup>2</sup>을 [1, 3]에서 보면 c = 2.','모든 x에서 f′(x) ≤ 3, f(0) = 1이면 f(2) − f(0) = 2f′(c) ≤ 6 → <em>f(2) ≤ 7</em>.'],
  dur:16,still:13,
  draw(c,t){
    const CY=C.u2,f=x=>x*x*x-3*x,df=x=>3*x*x-3,rc=Math.sqrt(3);
    const xs=t<7?lerp(.1,2.9,ease(seg(t,2,7))):lerp(2.9,rc,ease(seg(t,7,9.5))),m=df(xs),lock=seg(t,9.5,10.3),hit=Math.abs(m-6)<.15;
    const P=PL(60,40,500,460,-.4,3.3,-3,19.5),X=P.X,Y=P.Y;
    AX(c,P);FN(c,P,f,-.4,3.3,C.text,3.5);
    const k0=seg(t,.5,1.5);
    FN(c,P,x=>6*x,0,3,CY,3,{alpha:k0});
    dot(c,X(0),Y(0),7,CY,{alpha:k0});dot(c,X(3),Y(18),7,CY,{alpha:k0});
    F(c,'A',X(0)-16,Y(0)-18,{size:19,color:CY,align:'center',alpha:k0});F(c,'B',X(3)+18,Y(18),{size:19,color:CY,alpha:k0});
    label(c,'3',X(3),Y(0)+18,C.muted,{size:15});
    if(lock>0)FN(c,P,x=>6*(x-rc),-.4,3.3,GRN,2.5,{dash:[7,5],alpha:lock});
    if(t>1.8&&lock<1)FN(c,P,x=>f(xs)+m*(x-xs),xs-.55,xs+.55,hit?GRN:VIO,3.5,{alpha:1-lock});
    dot(c,X(xs),Y(f(xs)),7,hit?GRN:VIO,{glow:14,alpha:seg(t,1.8,2.2)});
    if(lock>0){poly(c,[[X(rc),Y(0)],[X(rc),Y(0)+8]],GRN,2,{alpha:lock});F(c,'c = √3',X(rc)+6,Y(0)+24,{size:18,color:GRN,alpha:lock});}
    // 오른쪽
    const R=600;
    F(c,'f(x) = x^3 − 3x',R,60,{size:22});
    T(c,'구간 [0, 3]',R,100,{size:17,color:C.muted});
    F(c,'할선 기울기 = 18/3 = 6',R,160,{size:21,color:CY,alpha:k0});
    F(c,"f′(x) = 3x^2 − 3",R,222,{size:20});
    F(c,'x = '+MC_n(xs)+'  →  f′(x) = '+MC_n(m),R,262,{size:20,color:hit?GRN:VIO,alpha:seg(t,1.8,2.2)});
    F(c,'f′(c) = 6  →  c = √3',R,330,{size:22,color:GRN,alpha:lock});
    T(c,'c는 열린 구간 (0, 3) 안의 점',R,370,{size:17,color:C.muted,alpha:lock});
    T(c,'롤의 정리 = 할선이 수평인 경우',R,440,{size:17,w:700});
    F(c,'f(a) = f(b)  →  f′(c) = 0',R,476,{size:19,color:C.muted});
  }});

/* ───────── Ⅱ-2b 방정식 f(x) = k의 실근 ───────── */
S.push({u:1,ch:'미분',title:'f(x) = k의 실근 — 수평선 y = k 올리기',file:'05-diff.html',
  sub:'곡선 y = x³ − 3x는 그대로 두고 수평선 y = k만 아래에서 위로 올립니다. 극솟값 −2와 극댓값 2 사이에서는 언덕과 골짜기를 모두 잘라 교점이 3개, 극값과 같은 높이에서는 접해서 2개입니다.',
  fx:[{f:'x^3 − 3x = k',n:'실근의 개수 = y = x³ − 3x와 y = k의 교점 수'},{w:1,f:'−2 &lt; k &lt; 2 → 3개 · k = ±2 → 2개 · |k| &gt; 2 → 1개',n:'극솟값 −2, 극댓값 2가 경계'},{f:'x^3 − 3x − 2 = (x + 1)^2(x − 2)',n:'k = 2 · x = −1은 중근(접점)'}],
  pts:['k가 섞인 방정식은 먼저 <em>k만 한쪽으로</em> 옮깁니다. 곡선은 고정, 수평선만 움직이게 만드는 것이 원칙입니다.','‘서로 다른 실근 2개’가 되는 k는 <em>극댓값과 극솟값</em>입니다. k = 2이면 x = −1에서 접하고 x = 2에서 만납니다.','x<sup>3</sup> − 3x<sup>2</sup> = k도 같습니다. 극댓값 0, 극솟값 −4 → 세 실근은 <em>−4 &lt; k &lt; 0</em>, 정수 k는 3개.','두 곡선의 교점은 차 h(x) = f(x) − g(x)를 만들어 h(x) = 0의 실근으로 셉니다.'],
  dur:16,still:7.5,
  draw(c,t){
    const CY=C.u2,G=C.u1,f=x=>x*x*x-3*x;
    const k=MC_path([[0,-3.2],[.5,-3.2],[3,-2],[4.5,-2],[7,.8],[8,.8],[10.5,2],[12,2],[14.5,3.2],[16,3.2]],t);
    const P=PL(60,40,520,460,-2.6,2.6,-4.2,4.2),X=P.X,Y=P.Y;
    [2,-2].forEach(v=>{poly(c,[[P.x,Y(v)],[P.x+P.w,Y(v)]],C.dim,1.2,{dash:[5,6]});label(c,v>0?'2':'−2',X(0)-16,Y(v)+(v>0?-12:12),C.muted,{size:15});});
    AX(c,P);FN(c,P,f,-2.6,2.6,CY,3.5);
    dot(c,X(-1),Y(2),5,C.text);dot(c,X(1),Y(-2),5,C.text);
    poly(c,[[P.x,Y(k)],[P.x+P.w,Y(k)]],G,2.5);FB(c,'y = k',P.x+P.w-4,Y(k)+(k>3?20:-20),{size:18,color:G,align:'right'});
    const tan=Math.abs(Math.abs(k)-2)<.03;
    let rs,dbl=null;
    if(tan){dbl=k>0?-1:1;rs=k>0?[-1,2]:[-2,1];}else rs=MC_roots(x=>f(x)-k,-2.6,2.6);
    rs.forEach(x=>{const d=x===dbl;dot(c,X(x),Y(k),d?9:7,GRN,{glow:14,stroke:d?C.text:null,lw:2});});
    const n=rs.length,cls=n===3?2:n===2?1:0;
    // 오른쪽
    const R=620;
    F(c,'x^3 − 3x = k',R,60,{size:24});
    F(c,'k = '+nf(k,2),R,108,{size:28,color:G});
    T(c,'서로 다른 실근',R,166,{size:18,color:C.muted});
    T(c,n+'개'+(tan?' (접함)':''),R,208,{size:34,w:800,color:GRN});
    [['k > 2 또는 k < −2  →  1개',0],['k = 2 또는 k = −2  →  2개',1],['−2 < k < 2  →  3개',2]].forEach(([s,i],j)=>{const y=290+j*44;
      if(i===cls)box(c,R-10,y-18,330,36,6,'rgba(244,181,68,.14)',null);
      T(c,s,R,y,{size:18,w:i===cls?700:500,color:i===cls?C.text:C.muted});});
    T(c,'극댓값 2 · 극솟값 −2가 경계',R,446,{size:17,color:C.muted});
    F(c,'f′(x) = 3(x + 1)(x − 1)',R,486,{size:18,color:C.muted});
  }});

/* ───────── Ⅱ-3a 부정적분과 적분상수 ───────── */
S.push({u:1,ch:'적분',title:'원시함수의 모임 — C만큼 위아래로',file:'06-integral.html',
  sub:'미분해서 2x가 되는 함수는 x² + C 꼴로 끝없이 많습니다. 같은 x에서 어느 곡선이든 접선이 평행하고, 곡선 위의 점 하나가 주어져야 C가 하나로 정해집니다.',
  fx:[{f:'∫ 2x dx = x^2 + C',n:'원시함수끼리는 상수만큼 다르다'},{f:'(x^2 + C)′ = 2x',n:'상수의 도함수는 0 · 그래서 C를 되찾을 수 없다'},{f:'F(1) = 3 → 1 + C = 3 → C = 2',n:'조건 하나가 곡선 하나를 고른다'}],
  pts:['원시함수들은 서로 <em>위아래 평행이동</em>입니다. 같은 x에서 접선의 기울기는 모두 같습니다.','∫ {d/dx f(x)} dx = f(x) + <em>C</em>, d/dx {∫ f(x) dx} = f(x). 미분한 뒤 적분하면 상수가 되살아나지 않습니다.','f′(x) = 3x<sup>2</sup> − 2, f(1) = 4 → f(x) = x<sup>3</sup> − 2x + C에서 <em>C = 5</em>.','정적분에서는 F(b) − F(a)를 하면 C가 지워지므로 답에 C를 붙이지 않습니다.'],
  dur:16,still:13,
  draw(c,t){
    const G=C.u1,P=PL(60,40,520,460,-2.2,2.2,-2.6,6.2),X=P.X,Y=P.Y,pick=seg(t,10,11),s=lerp(-1.6,1.6,ease(seg(t,3,9)));
    AX(c,P);
    [-2,-1,0,1,2].forEach((C0,i)=>{const k=seg(t,.3+i*.4,.9+i*.4),me=C0===2,col=me&&pick>0?G:C.muted;
      FN(c,P,x=>x*x+C0,-2.2,2.2,col,me?3+pick:2.5,{alpha:k*(me?1:1-.6*pick)});
      T(c,'C = '+(C0<0?'−'+(-C0):C0),X(0)-8,Y(C0)+16,{size:15,align:'right',color:me&&pick>0?G:C.muted,alpha:k*(me?1:1-.6*pick)});
      // 같은 x에서의 접선: 기울기 2s로 모두 같다
      const sw=seg(t,3,3.4)*(1-seg(t,9.5,10));if(sw>0)FN(c,P,x=>s*s+C0+2*s*(x-s),s-.35,s+.35,VIO,3,{alpha:sw*k});});
    const sw=seg(t,3,3.4)*(1-seg(t,9.5,10));
    poly(c,[[X(s),P.y],[X(s),P.y+P.h]],C.muted,1.2,{dash:[2,4],alpha:sw});
    dot(c,X(1),Y(3),8,G,{glow:16,alpha:pick});FB(c,'(1, 3)',X(1)+16,Y(3),{size:17,color:G,alpha:pick});
    // 오른쪽
    const R=620;
    F(c,'∫ 2x dx = x^2 + C',R,60,{size:24});
    T(c,'같은 x에서 기울기는 모두 같다',R,110,{size:17,color:C.muted});
    F(c,'x = '+MC_n(s)+'  →  기울기 '+MC_n(2*s),R,150,{size:20,color:VIO,alpha:sw});
    F(c,'점 (1, 3)을 지나면',R,230,{size:19,alpha:pick});
    F(c,'1 + C = 3  →  C = 2',R,270,{size:21,color:G,alpha:pick});
    F(c,'F(x) = x^2 + 2',R,322,{size:24,color:G,alpha:seg(t,11,12)});
    T(c,'도함수만으로는 C를 모른다',R,420,{size:17,color:C.muted,alpha:seg(t,11.5,12.5)});
    T(c,'점 하나가 곡선 하나를 고른다',R,452,{size:17,color:C.muted,alpha:seg(t,11.5,12.5)});
  }});

/* ───────── Ⅱ-3b 넓이 함수와 미분 ───────── */
S.push({u:1,ch:'적분',title:'넓이 함수 S(x)를 미분하면 f(x)',file:'06-integral.html',
  sub:'0부터 x까지의 넓이 S(x)는 x가 h만큼 늘 때 폭 h, 높이 약 f(x)인 띠만큼 늘어납니다. 띠를 얇게 할수록 (늘어난 넓이) ÷ h가 f(x)에 붙으므로 S′(x) = f(x)입니다.',
  fx:[{f:'d/dx ∫_a^x f(t) dt = f(x)',n:'위끝까지의 넓이를 위끝으로 미분'},{f:'S(x + h) − S(x) ≈ f(x) · h',n:'새로 붙는 가는 띠의 넓이'},{f:'∫_a^b f(x) dx = F(b) − F(a)',n:'S가 원시함수라서 넓이가 원시함수의 차'}],
  pts:['아래 그래프 S(x)의 <em>접선 기울기</em>가 위 그래프의 <em>높이 f(x)</em>와 같습니다. 높이가 낮은 곳에서는 S가 천천히 늡니다.','x = 2에서 h를 줄이면 (S(2 + h) − S(2))/h가 <em>f(2) = 2</em>로 다가갑니다.','∫<sub>a</sub><sup>x</sup> f(t) dt = x<sup>2</sup> − 3x + 2이면 미분해서 f(x) = 2x − 3, x = a를 넣어 <em>a = 1 또는 2</em>.','적분 안에 x가 섞인 ∫(x − t)f(t) dt는 x를 밖으로 꺼낸 뒤 곱의 미분을 합니다.'],
  dur:16,still:13.5,
  draw(c,t){
    const CY=C.u2,G=C.u1,f=x=>x*x-2*x+2,Sx=x=>x*x*x/3-x*x+2*x;
    const x=t<5.5?.3+2.1*ease(seg(t,.5,5)):lerp(2.4,2,ease(seg(t,5.5,7.5))),h=lerp(.35,.03,ease(seg(t,8,12.5)));
    const P1=PL(60,36,500,220,0,3.3,0,5.4),P2=PL(60,300,500,200,0,3.3,0,6.6);
    // 위: 넓이와 새로 붙는 띠
    const reg=(P,a,b,col)=>{const pts=[[P.X(a),P.Y(0)]];for(let i=0;i<=60;i++){const s=a+(b-a)*i/60;pts.push([P.X(s),P.Y(f(s))]);}pts.push([P.X(b),P.Y(0)]);poly(c,pts,null,0,{fill:col,close:true});};
    reg(P1,0,x,'rgba(79,209,232,.28)');reg(P1,x,x+h,'rgba(244,181,68,.55)');
    box(c,P1.X(x),P1.Y(f(x)),P1.X(x+h)-P1.X(x),P1.Y(0)-P1.Y(f(x)),0,null,C.text,1.5);
    AX(c,P1,'t','');FN(c,P1,f,0,3.3,C.text,3);
    F(c,'y = f(t)',P1.X(.12),P1.Y(4.7),{size:18});
    if(x>.8)T(c,'S(x)',P1.X(x/2),P1.Y(.55),{size:17,align:'center',w:700,color:CY});
    F(c,'x',P1.X(x),P1.Y(0)+18,{size:17,color:G,align:'center'});
    F(c,'x + h',P1.X(x+h)+8,P1.Y(0)+18,{size:17,color:G,alpha:clamp((h-.15)/.1)});
    // 아래: S(x)의 그래프와 접선
    AX(c,P2,'x','');FN(c,P2,Sx,0,3.3,C.muted,2,{dash:[5,5],alpha:.5});FN(c,P2,Sx,0,x,VIO,3.5);
    FN(c,P2,s=>Sx(x)+f(x)*(s-x),x-.4,x+.4,G,3);dot(c,P2.X(x),P2.Y(Sx(x)),7,VIO,{glow:14});
    F(c,'y = S(x)',P2.X(.12),P2.Y(5.8),{size:18,color:VIO});
    // 오른쪽
    const R=600,r=(Sx(x+h)-Sx(x))/h,k=seg(t,12,13);
    F(c,'f(t) = t^2 − 2t + 2',R,60,{size:21});
    F(c,'S(x) = ∫_0^x f(t) dt',R,104,{size:21,color:CY});
    F(c,'x = '+x.toFixed(2)+',   h = '+h.toFixed(2),R,162,{size:21,color:G});
    T(c,'띠의 넓이 ≈ 높이 f(x) × 폭 h',R,212,{size:17,color:C.muted});
    F(c,'(S(x + h) − S(x)) / h',R,258,{size:20});
    F(c,'= '+r.toFixed(3),R,296,{size:22,color:VIO});
    F(c,'f(x) = '+f(x).toFixed(3),R,342,{size:22,color:G});
    F(c,'h → 0 :  S′(x) = f(x)',R,410,{size:22,color:GRN,alpha:k});
    T(c,'넓이의 기울기 = 그 끝의 높이',R,456,{size:17,color:C.muted,alpha:k});
  }});
