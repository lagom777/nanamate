/* 수학 모션 노트 장면 — 대수(지수·로그 · 삼각함수 · 수열) 장 노트 전체 보기용 보탬 장면.
   math-scenes.js 뒤에 붙는다: 엔진 도구(W, H, TAU, C, S, clamp, lerp, ease, seg, T, arrow, poly, dot, box, label)와
   math-scenes.js 의 F, FB, PL, AX, CV, FN, nf, VIO, GRN, PINK 를 그대로 쓴다. 이 파일의 최상위 이름은 모두 MB_ 로 시작한다.
   수치는 content/math-1.mjs 본문의 예시와 같고 모두 검산했다. */

/* 분수 막대 등 작은 도구: 글자를 alpha 0일 때는 아예 그리지 않는다(정지 화면 겹침 점검에서 빠지게) */
const MB_on=a=>a==null||a>.05;

/* ───────── Ⅰ-1 로그는 곱을 덧셈으로 ───────── */
S.push({u:0,ch:'지수와 로그',title:'로그는 곱을 덧셈으로 바꾼다',file:'01-exp-log.html',
  sub:'2를 한 번 곱할 때마다 지수 눈금은 한 칸 오른쪽으로 갑니다. 그래서 곱하기는 칸 수를 더하는 일, 나누기는 칸 수를 빼는 일, 거듭제곱은 칸 수를 여러 번 더하는 일이 됩니다. 이것이 로그의 세 성질입니다.',
  fx:[{f:'log_a (MN) = log_a M + log_a N',n:'곱의 로그 = 로그의 합'},{f:'log_a (M/N) = log_a M − log_a N',n:'몫의 로그 = 로그의 차'},{f:'log_a M^k = k log_a M',n:'진수의 지수는 앞으로 나온다'}],
  pts:['log<sub>2</sub> M은 “2를 몇 번 곱해야 M이 되는가”, 곧 <em>지수 눈금에서 몇 칸째인가</em>입니다.','4 × 8 = 32는 2칸 + 3칸 = 5칸입니다. 그래서 log<sub>2</sub> 32 = <em>5</em>.','log(M + N)은 칸을 더하는 일이 아닙니다. 칸이 더해지는 것은 <em>진수끼리 곱할 때</em>뿐입니다.','밑이 달라도 같은 이야기입니다. 밑이 10이면 10을 곱할 때마다 한 칸입니다.'],
  dur:19,still:7,
  draw(c,t){
    const G=C.u1,CY=C.u2,X=k=>120+k*120,TY=215,EY=320;
    const ph=t<8?0:t<12.5?1:2;
    T(c,'2를 한 번 곱할 때마다 지수 눈금 한 칸',480,52,{size:20,align:'center',w:700,color:G});
    // 두 눈금: 위는 2^k의 값, 아래는 지수 k
    poly(c,[[X(0)-20,TY],[X(6)+30,TY]],C.dim,2);poly(c,[[X(0)-20,EY],[X(6)+30,EY]],C.dim,2);
    F(c,'2^k',X(0)-40,TY,{size:22,align:'right',color:C.muted});F(c,'k',X(0)-40,EY,{size:22,align:'right',color:C.muted});
    for(let k=0;k<=6;k++){poly(c,[[X(k),TY-7],[X(k),TY+7]],C.muted,2);poly(c,[[X(k),EY-7],[X(k),EY+7]],C.muted,2);
      poly(c,[[X(k),TY+30],[X(k),EY-28]],C.line,1,{dash:[3,5]});
      label(c,String(2**k),X(k),TY+26,C.text,{size:17});label(c,String(k),X(k),EY-22,C.muted,{size:17});}
    // 위: 곱하기 화살(호), 아래: 더하기 화살
    const hop=(a,b,g,col,txt,up)=>{if(g<=0)return;const e=a+(b-a)*g,pts=[];
      for(let i=0;i<=40;i++){const k=a+(e-a)*i/40,s=(k-a)/(b-a);pts.push([X(k),TY-14-58*Math.sin(Math.PI*s)]);}
      poly(c,pts,col,3);if(g>.98){const p=pts[pts.length-1],q=pts[pts.length-4];arrow(c,q[0],q[1],p[0],p[1]+2,col,3,11);}
      if(g>.3)T(c,txt,X((a+b)/2),TY-90,{size:20,align:'center',w:700,color:col,alpha:seg(g,.3,.7)});
      arrow(c,X(a),EY+30,X(e),EY+30,col,3,11);
      if(g>.3)T(c,up,X((a+b)/2),EY+58,{size:20,align:'center',w:700,color:col,alpha:seg(g,.3,.7)});};
    let eq,why,end;
    if(ph===0){const g1=ease(seg(t,.8,2.8)),g2=ease(seg(t,3.2,5.2));
      dot(c,X(0),TY,6,C.text);hop(0,2,g1,CY,'× 4','+ 2');hop(2,5,g2,GRN,'× 8','+ 3');end=g2>.98?5:null;
      eq='log_2 (4 × 8) = log_2 4 + log_2 8 = 2 + 3 = 5';why='곱하기 4, 곱하기 8  →  2칸, 3칸  →  곱은 칸 수의 합';}
    else if(ph===1){const g=ease(seg(t,8.6,10.4));dot(c,X(5),TY,7,C.text,{glow:10});hop(5,3,g,PINK,'÷ 4','− 2');end=g>.98?3:null;
      eq='log_2 (32 ÷ 4) = log_2 32 − log_2 4 = 5 − 2 = 3';why='나누기  →  왼쪽으로 칸을 되돌린다  →  몫은 칸 수의 차';}
    else{const g1=ease(seg(t,13,14.6)),g2=ease(seg(t,15,16.6));dot(c,X(0),TY,6,C.text);
      hop(0,3,g1,CY,'× 8','+ 3');hop(3,6,g2,CY,'× 8','+ 3');end=g2>.98?6:null;
      eq='log_2 8^2 = 2 log_2 8 = 2 × 3 = 6';why='같은 수를 두 번 곱하기  →  같은 칸 수를 두 번  →  지수가 앞으로';}
    if(end!=null){dot(c,X(end),TY,9,G,{glow:16});dot(c,X(end),EY,9,G,{glow:16});}
    F(c,eq,480,440,{size:24,align:'center',color:end!=null?G:C.text});
    T(c,why,480,486,{size:17,align:'center',color:C.muted});
  }});

/* ───────── Ⅰ-1 상용로그와 자릿수 ───────── */
S.push({u:0,ch:'지수와 로그',title:'상용로그로 자릿수 세기',file:'01-exp-log.html',
  sub:'2를 계속 곱하면 수는 길어지고, 상용로그 값은 0.3010씩 오른쪽으로 갑니다. 로그 값이 정수 k를 넘어 k + 1 앞에 머무는 동안 그 수는 k + 1자리입니다.',
  fx:[{f:'log 2^n = n log 2 ≈ 0.3010n',n:'log 2 ≈ 0.3010 (교과서 근삿값)'},{f:'k ≤ log N &lt; k + 1 → N은 k + 1자리',n:'N ≥ 1, k는 정수 부분'},{f:'10^k ≤ N &lt; 10^{k+1}',n:'같은 말을 지수로 쓴 것'}],
  pts:['log N의 정수 부분이 k이면 10<sup>k</sup> ≤ N &lt; 10<sup>k+1</sup>이라 N은 <em>k + 1자리</em>입니다.','2<sup>10</sup> = 1024 → log = 3.010 → 정수 부분 3 → <em>4자리</em>.','2<sup>30</sup> = 1073741824 → log ≈ 9.03 → <em>10자리</em>. 직접 곱하지 않아도 자릿수가 나옵니다.','로그 값이 정수로 딱 떨어지면(log 1000 = 3) 그 정수에 1을 더한 4자리입니다.'],
  dur:16,still:4.4,
  draw(c,t){
    const G=C.u1,CY=C.u2,n=1+Math.floor(seg(t,.5,13)*29.999),v=n*0.3010,k=Math.floor(v),val=String(2n**BigInt(n)),d=val.length;
    // 위: 2^n의 값을 칸에 한 자리씩
    F(c,'2^{'+n+'} =',250,112,{size:32,align:'right'});
    for(let i=0;i<d;i++){box(c,270+i*30,88,26,48,4,'rgba(79,209,232,.10)',CY,1.5);label(c,val[i],283+i*30,112,C.text,{size:24});}
    T(c,d+'자리',270+d*30+14,112,{size:22,w:700,color:G});
    // 가운데: 상용로그 값의 수직선 0 ~ 10
    const XN=u=>80+u*80,NY=290;
    box(c,XN(k),NY-30,80,60,0,'rgba(244,181,68,.14)',null);
    poly(c,[[XN(0)-10,NY],[XN(10)+10,NY]],C.dim,2);
    for(let u=0;u<=10;u++){poly(c,[[XN(u),NY-8],[XN(u),NY+8]],C.muted,2);label(c,String(u),XN(u),NY+24,u===k||u===k+1?G:C.muted,{size:16});}
    const px=XN(v);dot(c,px,NY,9,G,{glow:16});
    FB(c,'log 2^{'+n+'} ≈ '+v.toFixed(3),clamp(px,150,810),NY-58,{size:20,align:'center',color:G});
    T(c,'상용로그 값',XN(0)-10,NY+56,{size:15,color:C.muted});
    // 아래: 읽는 법
    F(c,'log 2^n = n log 2 ≈ n × 0.3010',480,384,{size:22,align:'center'});
    T(c,'정수 부분 '+k+'  →  '+(k+1)+'자리',480,430,{size:24,align:'center',w:700,color:G});
    F(c,'10^{'+k+'} ≤ 2^{'+n+'} < 10^{'+(k+1)+'}',480,478,{size:20,align:'center',color:C.muted});
  }});

/* ───────── Ⅰ-1 밑이 1보다 작으면 부등호가 뒤집힌다 ───────── */
S.push({u:0,ch:'지수와 로그',title:'밑이 1보다 작으면 부등호가 뒤집힌다',file:'01-exp-log.html',
  sub:'증가함수는 x의 크기 순서를 그대로 지키고, 감소함수는 순서를 뒤집습니다. 그래서 같은 “≥ 4”라도 밑이 2이면 x ≥ 2, 밑이 1/2이면 x ≤ −2가 됩니다.',
  fx:[{f:'a &gt; 1 : a^f &gt; a^g ⟺ f &gt; g',n:'증가 · 순서를 지킨다'},{f:'0 &lt; a &lt; 1 : a^f &gt; a^g ⟺ f &lt; g',n:'감소 · 순서를 뒤집는다'},{f:'log_a f &gt; log_a g',n:'로그부등식도 같은 규칙 · 진수 f, g &gt; 0 먼저'}],
  pts:['두 점 a &lt; b를 잡고 높이를 비교해 보세요. 밑 2에서는 오른쪽이 높고, 밑 1/2에서는 <em>오른쪽이 낮습니다</em>.','(1/2)<sup>x</sup> ≥ 4 = (1/2)<sup>−2</sup> → 감소라서 x ≤ <em>−2</em>. 부등호가 반대로 갑니다.','2<sup>x</sup> ≥ 4 = 2<sup>2</sup> → 증가라서 x ≥ <em>2</em>.','로그부등식은 진수 조건(진수 &gt; 0)을 먼저 적고, 밑을 보고 방향을 정합니다.'],
  dur:18,still:13,
  draw(c,t){
    const G=C.u1,CY=C.u2,B=seg(t,8.6,9.6),A=1-B;
    const P1=PL(70,92,360,290,-3,3,-.5,8.5),P2=PL(530,92,360,290,-3,3,-.5,8.5);
    F(c,'y = 2^x   (밑 2 > 1)',P1.x+P1.w/2,52,{size:22,align:'center',color:G});
    F(c,'y = (1/2)^x   (밑 1/2 < 1)',P2.x+P2.w/2,52,{size:22,align:'center',color:VIO});
    [[P1,x=>2**x,G],[P2,x=>.5**x,VIO]].forEach(([P,f,col],j)=>{
      // 둘째 장면: y = 4 위쪽만 남는 x의 범위
      if(B>0){poly(c,[[P.x,P.Y(4)],[P.x+P.w,P.Y(4)]],PINK,2,{dash:[6,5],alpha:B});
        const lo=j?-3:2,hi=j?-2:3;box(c,P.X(lo),P.Y(0)-6,P.X(hi)-P.X(lo),12,3,'rgba(123,224,127,.55)',null,0,{alpha:B});
        FN(c,P,f,lo,hi,GRN,7,{alpha:.5*B});if(MB_on(B))FB(c,'y = 4',P.x+P.w-6,P.Y(4)-18,{size:16,align:'right',color:PINK,alpha:B});}
      AX(c,P);FN(c,P,f,-3,3,col,3.5);
      // 첫째 장면: a < b의 높이 비교
      if(A>0){const a=-2.3+.9*(1-Math.cos(t*.8)),b=a+1.5;
        [[a,CY,'a'],[b,PINK,'b']].forEach(([x,cl,nm])=>{const y=f(x);
          poly(c,[[P.X(x),P.Y(0)],[P.X(x),P.Y(y)]],cl,2,{dash:[4,4],alpha:A});poly(c,[[P.X(0),P.Y(y)],[P.X(x),P.Y(y)]],cl,1.5,{dash:[2,4],alpha:A});
          dot(c,P.X(x),P.Y(y),7,cl,{glow:12,alpha:A});if(MB_on(A))F(c,nm,P.X(x),P.Y(0)+20,{size:19,color:cl,align:'center',alpha:A});});}
    });
    if(MB_on(A)){F(c,'a < b  →  2^a < 2^b',P1.x+P1.w/2,428,{size:22,align:'center',alpha:A});
      F(c,'a < b  →  (1/2)^a > (1/2)^b',P2.x+P2.w/2,428,{size:22,align:'center',alpha:A});
      T(c,'증가함수는 순서를 지키고, 감소함수는 순서를 뒤집는다',480,488,{size:19,align:'center',w:700,alpha:A});}
    if(MB_on(B)){F(c,'2^x ≥ 4 = 2^2  →  x ≥ 2',P1.x+P1.w/2,428,{size:21,align:'center',color:GRN,alpha:B});
      F(c,'(1/2)^x ≥ 4 = (1/2)^{−2}  →  x ≤ −2',P2.x+P2.w/2,428,{size:21,align:'center',color:GRN,alpha:B});
      T(c,'같은 “≥ 4”인데 밑이 1보다 작으면 x의 부등호 방향이 바뀐다',480,488,{size:19,align:'center',w:700,alpha:B});}
  }});

/* ───────── Ⅰ-2 호도법: 1라디안 ───────── */
S.push({u:0,ch:'삼각함수',title:'1라디안 — 반지름만큼의 호',file:'02-trig.html',
  sub:'반지름 길이의 실을 원에 감으면 그 호의 중심각이 1라디안입니다. 반원에는 반지름이 약 3.14개, 곧 π개 들어가므로 180° = π입니다. 각을 길이로 재니 호의 길이는 rθ, 넓이는 ½r²θ가 됩니다.',
  fx:[{f:'180° = π rad',n:'1 rad = 180°/π ≈ 57.3°'},{f:'l = rθ',n:'호의 길이 · θ는 라디안'},{f:'S = ½r^2θ = ½rl',n:'부채꼴의 넓이'}],
  pts:['라디안은 <em>“호가 반지름의 몇 배인가”</em>입니다. 그래서 호의 길이가 곧 r × θ입니다.','반원의 호는 πr입니다. 반지름 π개가 들어가므로 <em>180° = π</em>.','반지름 6, 중심각 π/3 → l = 6 × π/3 = <em>2π</em>, S = ½ × 36 × π/3 = <em>6π</em>.','l = rθ에 60을 그대로 넣으면 안 됩니다. 도는 π/180을 곱해 라디안으로 바꿉니다.'],
  dur:16,still:7.5,
  draw(c,t){
    const G=C.u1,cx=250,cy=300,R=150,P=(a,r=R)=>[cx+r*Math.cos(a),cy-r*Math.sin(a)];
    const arcPts=(a,b,r=R)=>{const p=[];for(let i=0;i<=40;i++)p.push(P(a+(b-a)*i/40,r));return p;};
    const fadeAB=1-seg(t,9,10),C3=seg(t,9.6,10.6);
    poly(c,[[cx-R-30,cy],[cx+R+30,cy]],C.dim,1.5);dot(c,cx,cy,R,null,{stroke:C.muted,lw:2});dot(c,cx,cy,4,C.text);
    if(fadeAB>0){c.save();c.globalAlpha*=fadeAB;
      poly(c,[[cx,cy],P(0)],G,4);if(MB_on(fadeAB))F(c,'r',cx+R/2,cy+20,{size:20,color:G,align:'center'});
      // 반지름 길이의 실을 감는다: 호 부분(0 → s) + 남은 직선 부분(접선 방향)
      const s=ease(seg(t,.8,3.8)),e=P(s),tg=[-Math.sin(s),Math.cos(s)];
      if(s>0)poly(c,arcPts(0,s),PINK,6);
      if(s<1)poly(c,[e,[e[0]+tg[0]*R*(1-s),e[1]-tg[1]*R*(1-s)]],PINK,6);
      if(s>.98){poly(c,[[cx,cy],P(1)],C.muted,2,{dash:[5,4]});
        c.save();c.strokeStyle=PINK;c.lineWidth=2.5;c.beginPath();c.arc(cx,cy,36,0,-1,true);c.stroke();c.restore();
        if(MB_on(fadeAB))T(c,'1 rad',cx+56,cy-26,{size:16,w:700,color:PINK});}
      // 두 번째, 세 번째 반지름, 그리고 남은 0.14
      [[1,2,GRN],[2,3,PINK],[3,Math.PI,C.u2]].forEach(([a,b,col],i)=>{const g=ease(seg(t,4.3+i*1.3,5.3+i*1.3));if(g<=0)return;
        poly(c,arcPts(a,a+(b-a)*g),col,6);});
      [[.5,'1'],[1.5,'2'],[2.5,'3']].forEach(([m,s2],i)=>{const k=i?seg(t,4.6+(i-1)*1.3,5.2+(i-1)*1.3):seg(t,3.8,4.2);
        if(MB_on(k)){const q=P(m,R+24);T(c,s2,q[0],q[1],{size:18,w:700,align:'center',color:C.text,alpha:k});}});
      const k4=seg(t,7,7.4);if(MB_on(k4)){const q=P(3.07,R+30);T(c,'0.14…',q[0]-14,q[1]+22,{size:15,align:'center',color:C.u2,alpha:k4});}
      c.restore();}
    // 셋째: 부채꼴 r = 6, θ: 0 → π/3
    if(C3>0){const th=Math.PI/3*ease(seg(t,10.4,13)),pts=[[cx,cy],...arcPts(0,th)];
      poly(c,pts,null,0,{fill:'rgba(244,181,68,.22)',close:true,alpha:C3});poly(c,[[cx,cy],P(0)],G,3,{alpha:C3});poly(c,[[cx,cy],P(th)],G,3,{alpha:C3});
      poly(c,arcPts(0,th),PINK,6,{alpha:C3});
      if(MB_on(C3)){F(c,'r = 6',cx+R/2,cy+22,{size:19,color:G,align:'center',alpha:C3});
        if(th>.15)F(c,'θ',cx+46*Math.cos(th/2),cy-46*Math.sin(th/2),{size:20,align:'center',alpha:C3});}}
    // 오른쪽 글
    const RX=500;
    T(c,'호의 길이 = 반지름  →  중심각 1 rad',RX,92,{size:19,w:700,color:PINK});
    F(c,'반원의 호 = πr  →  180° = π 라디안',RX,142,{size:21});
    F(c,'1라디안 = 180°/π ≈ 57.3°',RX,188,{size:21,color:C.muted});
    if(MB_on(C3)){const th=Math.PI/3*ease(seg(t,10.4,13)),dn=th>Math.PI/3-.001;
      F(c,'l = rθ,   S = ½r^2θ',RX,272,{size:24,color:G,alpha:C3});
      F(c,'θ = '+(dn?'π/3':th.toFixed(2)),RX,322,{size:22,alpha:C3});
      F(c,'l = 6 × θ = '+(dn?'2π':(6*th).toFixed(2)),RX,372,{size:22,color:PINK,alpha:C3});
      F(c,'S = ½ × 36 × θ = '+(dn?'6π':(18*th).toFixed(2)),RX,422,{size:22,color:G,alpha:C3});
      T(c,'각을 길이로 재니 공식에 π/180이 없다',RX,476,{size:17,color:C.muted,alpha:C3});}
  }});

/* ───────── Ⅰ-2 sin x = k의 해 세기 ───────── */
S.push({u:0,ch:'삼각함수',title:'sin x = k의 해 — 수평선과 만나는 점 세기',file:'02-trig.html',
  sub:'방정식 sin x = k의 해는 곡선 y = sin x와 수평선 y = k가 만나는 점의 x좌표입니다. 수평선을 위아래로 움직이면 해의 개수가 0개, 1개, 2개로 바뀝니다. sin 2x는 같은 구간에 물결이 두 번 들어가 해가 두 배입니다.',
  fx:[{f:'|k| &lt; 1 : 한 주기에 2개',n:'|k| = 1이면 1개, |k| &gt; 1이면 0개'},{f:'0 ≤ x &lt; 2π에서 sin bx = k',n:'|k| &lt; 1이면 해 2b개 (b는 양의 정수)'},{f:'t = bx → 0 ≤ t &lt; 2πb',n:'치환하면 범위도 b배로 늘린다'}],
  pts:['해의 개수 = <em>교점의 개수</em>. 식을 풀기 전에 수평선부터 그어 보면 개수가 먼저 보입니다.','0 ≤ x &lt; 2π에서 sin x = 1/2의 해는 π/6, 5π/6의 <em>2개</em>.','sin 2x = 1/2은 t = 2x로 두면 0 ≤ t &lt; 4π라 <em>4개</em>: π/12, 5π/12, 13π/12, 17π/12.','끝점 2π는 빠져 있습니다(열린 동그라미). k = 0이면 sin x = 0의 해는 0과 π의 2개입니다.'],
  dur:17,still:1.59,
  draw(c,t){
    const G=C.u1,b=t<8.5?1:2,u=t<8.5?t:t-8.5,k=1.3*Math.cos(TAU*u/8.5),ak=Math.abs(k),eps=.02;
    const P=PL(70,90,600,330,0,TAU+.35,-1.6,1.6),X=P.X,Y=P.Y;
    AX(c,P);
    FN(c,P,x=>Math.sin(b*x),0,TAU,C.u2,3.5);
    dot(c,X(0),Y(0),5,C.u2);dot(c,X(TAU),Y(0),6,'#0B1724',{stroke:C.u2,lw:2.5});
    [[Math.PI/2,'π/2'],[Math.PI,'π'],[1.5*Math.PI,'3π/2'],[TAU,'2π']].forEach(([v,s])=>{poly(c,[[X(v),Y(0)-6],[X(v),Y(0)+6]],C.muted,2);label(c,s,X(v),Y(0)+22,C.muted,{size:15});});
    [[1,'1'],[-1,'−1']].forEach(([v,s])=>{poly(c,[[P.x,Y(v)],[X(TAU),Y(v)]],C.line,1,{dash:[3,5]});label(c,s,X(0)-16,Y(v),C.muted,{size:15,align:'right'});});
    // 수평선 y = k와 교점
    poly(c,[[P.x,Y(k)],[P.x+P.w,Y(k)]],PINK,2.5);
    const sol=[];if(ak<=1+eps){const al=Math.asin(clamp(k,-1,1)),base=ak>=1-eps?[al]:[al,Math.PI-al];
      base.forEach(v=>{v=((v%TAU)+TAU)%TAU;for(let m=0;m<b;m++)sol.push((v+TAU*m)/b);});}
    sol.forEach(x=>{poly(c,[[X(x),Y(0)],[X(x),Y(k)]],G,1.5,{dash:[3,4]});dot(c,X(x),Y(clamp(k,-1,1)),8,G,{glow:14});});
    F(c,'y = sin '+(b===1?'':'2')+'x',X(TAU),P.y-8,{size:22,color:C.u2,align:'right'});
    // 오른쪽
    const RX=720;
    F(c,'k = '+nf(k,2),RX,112,{size:26,color:PINK});
    T(c,'해 '+sol.length+'개',RX,178,{font:DISP,size:44,w:400,color:G});
    const rule=ak>1+eps?2:ak>=1-eps?1:0;
    [['|k| < 1 → 2b개',0],['|k| = 1 → b개',1],['|k| > 1 → 0개',2]].forEach(([s,i])=>F(c,s,RX,250+i*40,{size:20,color:i===rule?G:C.muted}));
    F(c,'b = '+b,RX,392,{size:24,color:C.u2});
    T(c,b===1?'한 주기(2π)가 한 번 들어감':'주기 π → 같은 구간에 두 번',RX,432,{size:16,color:C.muted});
    T(c,'0 ≤ x < 2π',RX,468,{size:16,color:C.muted});
  }});

/* ───────── Ⅰ-3 합의 차이로 항 꺼내기 ───────── */
S.push({u:0,ch:'수열',title:'합의 차이로 항 꺼내기',file:'03-sequence.html',
  sub:'Sₙ은 첫째항부터 제n항까지 쌓은 탑입니다. 한 탑과 바로 앞 탑의 높이 차가 새로 얹힌 한 층 aₙ입니다. 단, 맨 처음 탑은 앞 탑이 없어서 a₁ = S₁로 따로 읽습니다.',
  fx:[{f:'a_n = S_n − S_{n−1}  (n ≥ 2)',n:'이웃한 합의 차 = 새로 얹힌 한 층'},{f:'a_1 = S_1',n:'첫째항은 따로 · 차이 식에 n = 1을 넣어 비교'},{f:'S_n = n^2 + n → a_n = 2n',n:'n = 1에도 맞아 한 식으로'}],
  pts:['S<sub>n</sub> = n<sup>2</sup> + n이면 n ≥ 2에서 a<sub>n</sub> = 2n이고, n = 1에도 2 = S<sub>1</sub>로 맞아 <em>모든 n에서 a<sub>n</sub> = 2n</em>.','S<sub>n</sub> = 2<sup>n</sup>이면 n ≥ 2에서 a<sub>n</sub> = 2<sup>n−1</sup>이지만, n = 1을 넣으면 1이라 <em>S<sub>1</sub> = 2와 다릅니다</em>.','그래서 답은 a<sub>1</sub> = 2, a<sub>n</sub> = 2<sup>n−1</sup> (n ≥ 2)로 나누어 적습니다. 항은 2, 2, 4, 8, 16.','S<sub>n</sub>에 상수항이 붙어 있으면(예: n<sup>2</sup> + 1) 첫째항이 어긋날 수 있다는 신호입니다.'],
  dur:17,still:6.6,
  draw(c,t){
    const G=C.u1,two=t>=8.5,tt=two?t-8.5:t,Sf=two?n=>2**n:n=>n*n+n,af=n=>Sf(n)-(n>1?Sf(n-1):0),u=two?9.5:10,base=462,X=n=>70+(n-1)*104,bw=64;
    F(c,two?'S_n = 2^n':'S_n = n^2 + n',70,52,{size:26,color:G});
    T(c,two?'둘째 예: 첫째항이 어긋나는 경우':'첫째 예: 한 식으로 합쳐지는 경우',300,52,{size:17,color:C.muted});
    for(let n=1;n<=5;n++){const g=seg(tt,.4+(n-1)*1.3,1.4+(n-1)*1.3);if(g<=0)continue;
      let y=base;
      for(let j=1;j<=n;j++){const h=af(j)*u,top=j===n,drop=top?(1-ease(g))*90:0,al=top?ease(g):1;
        const col=two&&j===1?PINK:top?GRN:G;
        box(c,X(n),y-h-drop,bw,h,3,top?'rgba(123,224,127,.30)':two&&j===1?'rgba(255,122,138,.26)':'rgba(244,181,68,.16)',col,1.5,{alpha:al});
        if(top&&h>=18&&!(two&&n===1)&&MB_on(al))F(c,'a_'+n+' = '+af(n),X(n)+bw/2,y-h/2-drop,{size:15,align:'center',color:C.text,alpha:al});
        y-=h;}
      if(MB_on(g))F(c,'S_'+n+' = '+Sf(n),X(n)+bw/2,y-16,{size:16,align:'center',color:G,alpha:g});
      label(c,'n = '+n,X(n)+bw/2,base+20,C.muted,{size:14});}
    // 둘째 예: n = 1에 2^{n−1}을 넣으면 높이 1 (점선 상자)
    if(two){const k=seg(tt,1.6,2.4);if(k>0){const x0=X(1)-6,x1=X(1)+bw+6,y0=base-u;poly(c,[[x0,base],[x0,y0],[x1,y0],[x1,base]],C.text,2,{dash:[4,3],alpha:k});if(MB_on(k))F(c,"2^{n−1} → 1",X(1)+bw/2,y0-48,{size:14,align:"center",color:PINK,alpha:k});}}
    const RX=620;
    F(c,'a_n = S_n − S_{n−1}',RX,170,{size:24});
    T(c,'이웃한 탑의 높이 차 = 새로 얹힌 한 층',RX,212,{size:16,color:C.muted});
    if(!two){F(c,'n ≥ 2 : (n^2 + n) − {(n − 1)^2 + (n − 1)}',RX,272,{size:17});
      F(c,'= 2n',RX+150,306,{size:20,color:GRN});
      F(c,'n = 1 : 2 × 1 = 2 = S_1   맞음',RX,356,{size:18,color:GRN});
      F(c,'→ 모든 n에서 a_n = 2n',RX,402,{size:19,color:G});}
    else{F(c,'n ≥ 2 : 2^n − 2^{n−1} = 2^{n−1}',RX,272,{size:19});
      F(c,'n = 1 : 2^0 = 1 ≠ S_1 = 2',RX,322,{size:19,color:PINK});
      F(c,'a_1 = 2,  a_n = 2^{n−1} (n ≥ 2)',RX,372,{size:19,color:G});
      T(c,'점선 = 식이 주는 높이 1, 실제 첫 층은 2',RX,418,{size:15,color:C.muted});}
  }});

/* ───────── Ⅰ-3 부분분수: 가운데가 지워지는 합 ───────── */
S.push({u:0,ch:'수열',title:'부분분수 — 가운데가 지워지는 합',file:'03-sequence.html',
  sub:'1/(k(k + 1))을 1/k − 1/(k + 1)로 쪼개면, 한 항의 뺄셈과 다음 항의 덧셈이 서로 지워집니다. 남는 것은 맨 앞 1과 맨 끝 −1/(n + 1)뿐입니다. 수직선에 놓으면 조각들이 빈틈없이 이어져 1/(n + 1)부터 1까지를 채웁니다.',
  fx:[{f:'1/(k(k + 1)) = 1/k − 1/(k + 1)',n:'분모의 두 인수 차가 1일 때'},{f:'∑_{k=1}^n 1/(k(k + 1)) = 1 − 1/(n + 1)',n:'= n/(n + 1)'},{f:'1/(k(k + 2)) = ½{1/k − 1/(k + 2)}',n:'차가 2이면 앞에 ½'}],
  pts:['쪼갠 뒤 괄호를 <em>옆으로 길게 써 보면</em> 지워지는 짝이 보입니다: −1/2와 +1/2, −1/3과 +1/3, …','n = 5이면 1 − 1/6 = <em>5/6</em>. 직접 더해도 1/2 + 1/6 + 1/12 + 1/20 + 1/30 = 5/6.','수직선의 조각 1/(k(k + 1))은 1/(k + 1)에서 1/k까지의 길이라서 <em>이어 붙이면 1/(n + 1)부터 1까지</em>입니다.','분모의 두 인수 차가 2이면 1/k − 1/(k + 2) = 2/(k(k + 2))라서 <em>½을 곱해야</em> 합니다.'],
  dur:15,still:11,
  draw(c,t){
    const G=C.u1,CY=C.u2,TY=118,cxs=[0,1,2,3,4].map(i=>118+i*181);
    T(c,'∑ 1/(k(k + 1)) 를 k = 1부터 5까지 쪼개어 쓰기',480,50,{size:19,align:'center',w:700,color:G});
    // 위: 다섯 괄호와 지워지는 짝
    const gone=j=>seg(t,2+j*1.2,2.8+j*1.2); // j번째 괄호의 −1/(j+2)와 j+1번째 괄호의 +1/(j+2)
    cxs.forEach((cx,i)=>{const k=i+1,L=k===1?'1':'1/'+k,R='1/'+(k+1),aL=i>0?1-.7*gone(i-1):1,aR=i<4?1-.7*gone(i):1;
      T(c,'(',cx-66,TY,{size:26,color:C.dim,align:'center'});T(c,')',cx+70,TY,{size:26,color:C.dim,align:'center'});
      const end=seg(t,7,7.8),hl=x=>x?G:C.text;
      F(c,L,cx-34,TY,{size:22,align:'center',alpha:aL,color:hl(i===0&&end>0)});T(c,'−',cx,TY,{size:22,align:'center',alpha:Math.min(aR,1)});
      F(c,R,cx+38,TY,{size:22,align:'center',alpha:aR,color:hl(i===4&&end>0)});
      if(i<4)T(c,'+',cx+90,TY,{size:22,align:'center',color:C.dim});
      if(i<4){const g=gone(i);if(g>0){const x1=cx+38,x2=cxs[i+1]-34,pts=[];
        for(let s=0;s<=20;s++){const q=s/20;pts.push([lerp(x1,x2,q),TY-24-26*Math.sin(Math.PI*q)]);}poly(c,pts,PINK,2,{alpha:g});
        poly(c,[[x1-18,TY],[x1+18,TY]],PINK,2.5,{alpha:g});poly(c,[[x2-14,TY],[x2+14,TY]],PINK,2.5,{alpha:g});}}
    });
    const e=seg(t,7.6,8.4);if(MB_on(e))F(c,'=  1 − 1/6  =  5/6',480,186,{size:26,align:'center',color:G,alpha:e});
    // 아래: 수직선 0 ~ 1에 조각을 이어 붙인다
    const XN=v=>80+v*800,NY=356;
    poly(c,[[XN(0)-10,NY],[XN(1)+14,NY]],C.dim,2);
    [[0,'0'],[1/6,'1/6'],[1,'1']].forEach(([v,s])=>{poly(c,[[XN(v),NY-8],[XN(v),NY+8]],C.muted,2);label(c,s,XN(v),NY+66,C.muted,{size:16});});
    for(let k=1;k<=5;k++){const g=ease(seg(t,.6+k*.9,1.3+k*.9));if(g<=0)continue;const a=1/(k+1),b=1/k,col=k%2?GRN:CY;
      box(c,XN(a)+1,NY-11,(XN(b)-XN(a)-2)*g,22,3,col,null,0,{alpha:.85});
      const up=k%2===1,lx=(XN(a)+XN(b))/2;
      if(MB_on(g)){poly(c,[[lx,up?NY-14:NY+14],[lx,up?NY-28:NY+28]],col,1.5,{alpha:g});F(c,'1/'+(k*(k+1)),lx,up?NY-42:NY+42,{size:16,align:'center',color:col,alpha:g});}}
    const br=seg(t,7.6,8.4);if(br>0){poly(c,[[XN(1/6),NY+92],[XN(1/6),NY+100],[XN(1),NY+100],[XN(1),NY+92]],G,2,{alpha:br});
      if(MB_on(br))F(c,'조각을 이으면 1/6부터 1까지  →  길이 1 − 1/6',XN(7/12),NY+124,{size:18,align:'center',color:G,alpha:br});}
    T(c,'조각 1/(k(k + 1)) = 1/k − 1/(k + 1) = 1/(k + 1)에서 1/k까지의 길이',480,246,{size:16,align:'center',color:C.muted});
  }});

/* ───────── Ⅰ-3 수학적 귀납법 ───────── */
S.push({u:0,ch:'수열',title:'수학적 귀납법 — 첫 도미노와 다음 도미노',file:'03-sequence.html',
  sub:'첫 도미노가 넘어지고(① n = 1에서 참), 어떤 도미노가 넘어지면 다음 것도 넘어진다면(② k에서 참이면 k + 1에서도 참) 모든 도미노가 넘어집니다. 아래 정사각형은 1 + 3 + … + (2n − 1) = n²의 ② 단계를 보여 줍니다.',
  fx:[{f:'① P(1) 참',n:'시작 · 가장 작은 n에서 확인'},{f:'② P(k) 참 → P(k + 1) 참',n:'이어짐 · 가정은 n = k'},{f:'k^2 + (2k + 1) = (k + 1)^2',n:'다음 홀수를 더하면 다음 제곱수'}],
  pts:['①만 있으면 첫 도미노만 넘어지고, ②만 있으면 <em>아무것도 시작되지 않습니다</em>. 둘 다 있어야 모든 자연수입니다.','②에서 가정하는 것은 <em>n = k일 때</em>입니다. 보여야 할 n = k + 1을 가정하면 증명이 아닙니다.','k × k 정사각형에 ㄱ자 띠 2k + 1칸을 두르면 (k + 1) × (k + 1) 정사각형이 됩니다.','명제가 n ≥ 2처럼 시작하면 ①은 그 시작 번호에서 확인합니다.'],
  dur:14,still:9,
  draw(c,t){
    const G=C.u1,N=6,base=196,dw=18,dh=92,gap=80,X0=150,xs=i=>X0+i*gap;
    const stop=Math.asin(clamp((gap-dw)/dh)),fall=i=>ease(seg(t,1.5+i*.9,2.1+i*.9)),m=[...Array(N)].reduce((s,_,i)=>s+(fall(i)>.98?1:0),0);
    // 밀어 주는 손 = ①
    const pu=seg(t,.4,1.5);if(pu>0&&t<2.4)arrow(c,xs(0)-90+40*pu,base-dh+16,xs(0)-26+20*pu,base-dh+16,PINK,3,11);
    T(c,'① n = 1 확인',xs(0)-dw,48,{size:18,w:700,color:PINK,align:'center'});
    poly(c,[[60,base],[xs(N-1)+150,base]],C.dim,2);
    for(let i=0;i<N;i++){const g=fall(i),ang=g*(i<N-1?stop:Math.PI/2*.92),on=g>.02;
      c.save();c.translate(xs(i),base);c.rotate(ang);box(c,-dw,-dh,dw,dh,3,on?'rgba(244,181,68,.75)':'rgba(255,255,255,.10)',on?G:C.muted,2);c.restore();
      F(c,'P('+(i+1)+')',xs(i)-dw/2,base+22,{size:17,align:'center',color:g>.98?G:C.muted});}
    if(m>=1&&m<N){const i=m-1;arrow(c,xs(i)+4,base+50,xs(i+1)-24,base+50,GRN,2.5,9);}
    T(c,'② k가 넘어지면 k + 1도 넘어진다',xs(3)+40,48,{size:18,w:700,color:GRN,align:'center'});
    // 아래 왼쪽: k × k 정사각형 + ㄱ자 띠 2k + 1
    const n=Math.max(1,m),cs=36,gx=90,gy=270;
    for(let r=0;r<n;r++)for(let q=0;q<n;q++){const nw=r===n-1||q===n-1;
      box(c,gx+q*cs+1,gy+r*cs+1,cs-2,cs-2,3,nw?'rgba(123,224,127,.45)':'rgba(244,181,68,.22)',nw?GRN:G,1.2);}
    // 오른쪽 아래
    const RX=420,sq=n*n,prev=(n-1)*(n-1),odd=2*n-1;
    F(c,'1 + 3 + 5 + … + (2n − 1) = n^2',RX,292,{size:22});
    F(c,n===1?'n = 1 :  1 = 1^2':(n-1)+'^2 + '+odd+' = '+prev+' + '+odd+' = '+sq+' = '+n+'^2',RX,346,{size:22,color:GRN});
    F(c,n===1?'시작이 참이다':'k^2에 다음 홀수 2k + 1을 두르면 (k + 1)^2',RX,392,{size:17,color:C.muted});
    T(c,'① + ② = 모든 자연수에서 참',RX,452,{size:20,w:700,color:G});
  }});
