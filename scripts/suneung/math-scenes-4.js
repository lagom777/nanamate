/* 수학 모션 노트 장면 — Ⅲ 확률과 통계(07 경우의 수 · 08 확률 · 09 통계).
   math-scenes.js 의 도구(F, FB, fm, PL, AX, FN, CV, nf, VIO, GRN, PINK)와 엔진 도구(T, label, box, dot, poly, arrow, seg, ease, lerp, clamp, rnd)를 쓴다.
   이 파일의 최상위 이름은 모두 MD_ 로 시작한다. 수치는 content/math-4.mjs 본문의 예와 같다. */
const MD_BC=['#4FD1E8','#F4B544','#B69CFF'];
const MD_phi=z=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI);
const MD_binom=(n,p)=>{const q=1-p,a=[Math.pow(q,n)];for(let r=0;r<n;r++)a.push(a[r]*(n-r)/(r+1)*p/q);return a;};
const MD_qn=p=>{const lo=p<.5,q=lo?p:1-p,u=Math.sqrt(-2*Math.log(q)),z=u-(2.515517+.802853*u+.010328*u*u)/(1+1.432788*u+.189269*u*u+.001308*u*u*u);return lo?-z:z;};
const MD_nC=(n,r)=>{let v=1;for(let k=1;k<=r;k++)v=v*(n-k+1)/k;return Math.round(v);};

/* ───────── Ⅲ-1 중복조합과 칸막이 ───────── */
S.push({u:2,ch:'경우의 수',title:'중복조합 — 공 5개와 칸막이 2개',file:'07-counting.html',
  sub:'같은 공 5개를 서로 다른 상자 3개에 나누어 담는 방법 하나는 ○ 5개와 칸막이 2개를 한 줄로 늘어놓은 것 하나와 꼭 맞습니다. 그래서 개수는 7자리에서 칸막이 자리 2개를 고르는 수입니다.',
  fx:[{f:'_nH_r = _{n+r−1}C_r',n:'○ r개와 칸막이 (n − 1)개를 한 줄로 나열'},{f:'_3H_5 = _7C_5 = _7C_2 = 21',n:'상자 3개 → 칸막이 2개 · 공 5개'},{w:1,f:'x + y + z = 5',n:'음이 아닌 정수해 21개 · 양의 정수해는 _3H_2 = 6개'}],
  pts:['상자마다 담긴 공의 개수 (x, y, z)가 정해지면 줄 하나가 정해지고, 줄 하나를 보면 (x, y, z)를 다시 읽을 수 있습니다. <em>일대일 대응</em>이라 개수가 같습니다.','칸막이 사이가 비어 있으면 그 상자에는 공이 <em>0개</em>입니다. 그래서 이 방법은 ‘음이 아닌 정수해’를 셉니다.','빈 상자가 없게 하려면 상자마다 1개씩 먼저 넣고 남은 2개만 나눕니다: <sub>3</sub>H<sub>2</sub> = <sub>4</sub>C<sub>2</sub> = <em>6</em>.','n은 상자(종류)의 수, r은 공(택하는 횟수)의 수입니다. <sub>3</sub>H<sub>5</sub> = 21과 <sub>5</sub>H<sub>3</sub> = 35는 다릅니다.'],
  dur:20,still:2.2,
  draw(c,t){
    const cfg=[[2,0,3],[1,3,1],[0,0,5],[3,1,1],[0,2,3],[2,2,1],[4,0,1],[1,1,3]],L=2.5;
    const k=Math.min(cfg.length-1,Math.floor(t/L)),e=k?ease(seg(t-k*L,0,.9)):1,A=cfg[k],B=k?cfg[k-1]:cfg[0];
    const BX=j=>60+j*200,BY=70,BW=160,BH=150,SX=s=>100+s*80,SY=360;
    const where=(cf,i)=>{let j=0,s=0;while(i>=s+cf[j]){s+=cf[j];j++;}const q=i-s;
      return {j,box:[BX(j)+30+(q%3)*50,BY+BH-28-Math.floor(q/3)*46],strip:[SX(i+j),SY]};};
    const divS=(cf,d)=>cf.slice(0,d+1).reduce((a,b)=>a+b,0)+d;
    for(let j=0;j<3;j++){box(c,BX(j),BY,BW,BH,10,'rgba(255,255,255,.03)',MD_BC[j],2);
      F(c,['x','y','z'][j]+' = '+A[j],BX(j)+BW/2,BY+BH+26,{size:22,align:'center',color:MD_BC[j]});}
    T(c,'상자 3개',BX(0),BY-22,{size:16,color:C.muted});
    for(let s=0;s<7;s++)box(c,SX(s)-34,SY-34,68,68,8,'rgba(255,255,255,.03)',C.line,1.5);
    T(c,'한 줄 7자리',SX(0)-34,SY-54,{size:16,color:C.muted});
    for(let i=0;i<5;i++){const a=where(B,i),b=where(A,i),col=MD_BC[e>.5?b.j:a.j];
      const bx=lerp(a.box[0],b.box[0],e),by=lerp(a.box[1],b.box[1],e),sx=lerp(a.strip[0],b.strip[0],e);
      dot(c,bx,by,18,col,{glow:8});dot(c,sx,SY,20,null,{stroke:col,lw:4});}
    for(let d=0;d<2;d++){const x=lerp(SX(divS(B,d)),SX(divS(A,d)),e);poly(c,[[x,SY-32],[x,SY+32]],C.text,6);}
    if(e>.99){let s=0;for(let j=0;j<3;j++){if(A[j]){const x0=SX(s+j)-26,x1=SX(s+j+A[j]-1)+26;
        poly(c,[[x0,SY+42],[x0,SY+50],[x1,SY+50],[x1,SY+42]],MD_BC[j],2);F(c,['x','y','z'][j],(x0+x1)/2,SY+70,{size:19,color:MD_BC[j],align:'center'});}s+=A[j];}}
    T(c,'○ 5개와 | 2개를 나열 → | 의 자리 2개만 고르면 끝',340,478,{size:18,align:'center',w:600});
    F(c,'x + y + z = 5',690,100,{size:24});
    F(c,'('+A.join(', ')+')',690,146,{size:26,color:GRN});
    T(c,'칸막이 자리: '+(divS(A,0)+1)+'번, '+(divS(A,1)+1)+'번',690,196,{size:17,color:C.muted});
    F(c,'_3H_5 = _7C_2 = 21',690,290,{size:26,color:GRN});
    T(c,'공이 같으면 상자별 개수만 중요',690,340,{size:16,color:C.muted});
    T(c,(k+1)+'번째 방법 / 모두 21가지',690,400,{size:17});
  }});

/* ───────── Ⅲ-2 최단 경로 ───────── */
S.push({u:2,ch:'경우의 수',title:'최단 경로 = → 4개와 ↑ 3개의 나열',file:'07-counting.html',
  sub:'최단 경로 하나는 → 4개와 ↑ 3개를 한 줄로 적은 것 하나입니다. 같은 것이 있는 순열로 7!/(4!3!) = 35이고, 교차점마다 ‘왼쪽 + 아래’를 더해 가도 같은 35가 나옵니다.',
  fx:[{f:'7! / (4! × 3!) = 35',n:'→ 4개, ↑ 3개 · 같은 것이 있는 순열'},{f:'= _7C_3',n:'7번의 이동 가운데 ↑의 자리 3개 고르기'},{w:1,f:'(그 점의 수) = (왼쪽) + (아래)',n:'그 점에 들어오는 길은 왼쪽 또는 아래에서만'}],
  pts:['최단 경로는 되돌아가지 않으므로 <em>오른쪽과 위로만</em> 움직입니다. 길이 다르다는 것은 →와 ↑의 순서가 다르다는 것입니다.','교차점의 수는 파스칼의 삼각형과 같은 덧셈입니다. B의 35 = 왼쪽 20 + 아래 15.','반드시 P를 지나는 길은 <em>A→P와 P→B를 곱합니다</em>. P가 (2, 1)이면 3 × 6 = 18.','지나면 안 되는 점이 있으면 그 점의 수를 0으로 두고 덧셈을 이어 가면 됩니다.'],
  dur:16,still:15.2,
  draw(c,t){
    const GX=i=>90+i*100,GY=j=>440-j*100,paths=['→→→→↑↑↑','↑↑→→→↑→','→↑→↑→↑→'];
    for(let i=0;i<=4;i++)poly(c,[[GX(i),GY(0)],[GX(i),GY(3)]],C.line,2);
    for(let j=0;j<=3;j++)poly(c,[[GX(0),GY(j)],[GX(4),GY(j)]],C.line,2);
    T(c,'A',GX(0)-26,GY(0)+26,{size:20,w:700,align:'center'});T(c,'B',GX(4)+26,GY(3)-26,{size:20,w:700,align:'center'});
    const ph2=t>=8.6;
    if(!ph2){const pk=Math.min(2,Math.floor(t/2.8)),pr=clamp((t-pk*2.8)/2.2)*7,s=paths[pk],pts=[[GX(0),GY(0)]];let i=0,j=0;
      for(let q=0;q<7;q++){const f=clamp(pr-q);if(f<=0)break;const ni=s[q]==='→'?i+1:i,nj=s[q]==='↑'?j+1:j;
        pts.push([lerp(GX(i),GX(ni),f),lerp(GY(j),GY(nj),f)]);if(f<1)break;i=ni;j=nj;}
      poly(c,pts,GRN,5);const lp=pts[pts.length-1];dot(c,lp[0],lp[1],9,GRN,{glow:14});
      T(c,'경로 '+(pk+1),620,96,{size:18,color:C.muted});
      for(let q=0;q<7;q++){const x=620+q*44;box(c,x,120,38,44,6,'rgba(255,255,255,.04)',C.line,1.5);
        if(pr>q+.5)T(c,s[q],x+19,142,{size:24,align:'center',w:700,color:s[q]==='→'?C.u2:C.u1});}
      T(c,'→ 4개, ↑ 3개를 한 줄로',620,210,{size:18});
      F(c,'7! / (4! × 3!) = 35',620,268,{size:24,color:GRN,alpha:seg(t,3,4)});
      T(c,'길 하나 = 화살표 줄 하나',620,320,{size:16,color:C.muted,alpha:seg(t,3,4)});
    }else{
      const at=(i,j)=>8.8+(i+j)*.75;
      for(let i=0;i<=4;i++)for(let j=0;j<=3;j++){const a=seg(t,at(i,j),at(i,j)+.5);if(a<=0)continue;
        const fresh=1-seg(t,at(i,j)+.5,at(i,j)+1.4);
        if(fresh>0&&(i>0||j>0)){if(i>0)arrow(c,GX(i-1)+16,GY(j),GX(i)-18,GY(j),GRN,2.5,9);if(j>0)arrow(c,GX(i),GY(j-1)-14,GX(i),GY(j)+16,GRN,2.5,9);}
        const end=i===4&&j===3;box(c,GX(i)-19,GY(j)-14,38,28,6,end?'rgba(123,224,127,.25)':'#0B1724',end?GRN:C.muted,1.5,{alpha:a});
        T(c,String(MD_nC(i+j,i)),GX(i),GY(j),{size:17,align:'center',w:700,color:end?GRN:C.text,alpha:a});}
      T(c,'교차점마다 길의 수',620,96,{size:18,color:C.muted});
      T(c,'(그 점) = (왼쪽) + (아래)',620,140,{size:20,w:700});
      T(c,'들어오는 길은 왼쪽 또는 아래뿐',620,180,{size:16,color:C.muted});
      F(c,'B : 20 + 15 = 35',620,268,{size:24,color:GRN,alpha:seg(t,14,14.6)});
      F(c,'= 7! / (4! × 3!)',620,320,{size:21,alpha:seg(t,14,14.6)});
    }
  }});

/* ───────── Ⅲ-3 파스칼의 삼각형 ───────── */
S.push({u:2,ch:'경우의 수',title:'파스칼의 삼각형 — 위의 두 수를 더한다',file:'07-counting.html',
  sub:'(a + b)ⁿ의 계수를 한 줄씩 쌓으면 각 수는 바로 위 두 수의 합이 됩니다. 줄은 좌우 대칭이고, 한 줄을 모두 더하면 2ⁿ입니다.',
  fx:[{f:'_nC_r = _{n−1}C_{r−1} + _{n−1}C_r',n:'특정한 하나를 넣는 경우 + 빼는 경우'},{f:'_nC_r = _nC_{n−r}',n:'뽑을 r개를 정하기 = 남길 n − r개를 정하기'},{f:'_nC_0 + _nC_1 + … + _nC_n = 2^n',n:'(1 + x)^n에 x = 1을 대입'}],
  pts:['n번째 줄의 수는 (a + b)<sup>n</sup>의 계수 <sub>n</sub>C<sub>0</sub>, <sub>n</sub>C<sub>1</sub>, …, <sub>n</sub>C<sub>n</sub>입니다.','<sub>5</sub>C<sub>2</sub> = <sub>4</sub>C<sub>1</sub> + <sub>4</sub>C<sub>2</sub> = 4 + 6 = <em>10</em>. 5개 가운데 특정한 하나를 넣느냐 빼느냐로 갈랐습니다.','줄의 합은 한 줄 내려갈 때마다 2배: 윗줄의 수 하나가 아래 두 수에 한 번씩 들어가기 때문입니다.','x = −1을 넣으면 번갈아 더하고 빼서 0. 그래서 짝수 번째 계수의 합 = 홀수 번째 계수의 합 = 2<sup>n−1</sup>.'],
  dur:16,still:15,
  draw(c,t){
    const row=n=>{const a=[1];for(let k=1;k<=n;k++)a.push(a[k-1]*(n-k+1)/k);return a.map(Math.round);};
    const PX=(n,r)=>320+(r-n/2)*68,PY=n=>66+n*64,ap=n=>.4+n*1.5,fin=seg(t,11,12);
    let nn=-1;
    for(let n=0;n<=6;n++){const a=seg(t,ap(n),ap(n)+.8);if(a<=0)continue;if(a>=1)nn=n;
      T(c,'n = '+n,40,PY(n),{size:15,color:C.dim,alpha:a});
      row(n).forEach((v,r)=>{const hot=fin>0&&n===5&&r===2,par=fin>0&&n===4&&(r===1||r===2);
        if(n>0&&r>0&&r<n){const fresh=Math.max(1-seg(t,ap(n)+.8,ap(n)+1.6),hot?fin:0);
          if(fresh>0){poly(c,[[PX(n-1,r-1),PY(n-1)+13],[PX(n,r)-6,PY(n)-13]],GRN,2.5,{alpha:fresh*a});poly(c,[[PX(n-1,r),PY(n-1)+13],[PX(n,r)+6,PY(n)-13]],GRN,2.5,{alpha:fresh*a});}}
        box(c,PX(n,r)-22,PY(n)-15,44,30,7,hot||par?'rgba(123,224,127,.25)':'rgba(255,255,255,.04)',hot||par?GRN:C.line,1.5,{alpha:a});
        T(c,String(v),PX(n,r),PY(n),{size:17,align:'center',w:700,color:hot?GRN:C.text,alpha:a});});
      T(c,'합 '+Math.pow(2,n),580,PY(n),{size:16,color:C.muted,alpha:a});}
    F(c,'_nC_r = _{n−1}C_{r−1} + _{n−1}C_r',660,90,{size:20});
    T(c,'아래 수 = 바로 위 두 수의 합',660,134,{size:16,color:C.muted});
    if(nn>=1){const v=row(nn);F(c,'n = '+nn+' :  '+v.join(' + '),660,214,{size:16,color:GRN});
      F(c,'= '+Math.pow(2,nn)+' = 2^'+nn,660,252,{size:20,color:GRN});}
    T(c,'줄마다 좌우 대칭',660,320,{size:17});
    F(c,'_nC_r = _nC_{n−r}',660,356,{size:19,color:C.muted});
    F(c,'_5C_2 = _4C_1 + _4C_2 = 4 + 6 = 10',660,440,{size:18,color:GRN,alpha:fin});
  }});

/* ───────── Ⅲ-4 조건부확률 — 전체가 줄어든다 ───────── */
S.push({u:2,ch:'확률',title:'조건부확률 — 조건이 전체를 줄인다',file:'08-probability.html',
  sub:'학생 100명 표에서 ‘여학생일 때’라는 조건이 붙으면 전체가 40명으로 줄고, ‘안경을 쓴 학생일 때’이면 44명으로 줄어듭니다. 분자는 같은 20명이어도 분모가 달라 확률이 달라집니다.',
  fx:[{f:'P(B|A) = P(A∩B) / P(A)',n:'A가 일어났다는 것을 알 때 · 새 전체는 A'},{f:'= n(A∩B) / n(A)',n:'경우의 수로 세어도 같다'},{w:1,f:'P(B|A) ≠ P(A|B)',n:'세로줄 뒤의 사건이 분모'}],
  pts:['‘~일 때’, ‘~인 것을 알았을 때’가 붙은 쪽이 조건입니다. 그 줄(또는 칸)의 <em>합계가 분모</em>입니다.','P(안경 | 여) = 20/40 = <em>1/2</em>, P(여 | 안경) = 20/44 = <em>5/11</em>. 분자 20은 같고 분모만 다릅니다.','조건이 없으면 분모는 전체 100입니다: P(안경 ∩ 여) = 20/100 = 1/5.','조건은 ‘원인’이나 ‘먼저 일어난 일’이 아니라 <em>알게 된 정보</em>입니다.'],
  dur:17,still:16.5,
  draw(c,t){
    const ph=t<3.5?0:t<8.5?1:t<13?2:3,g=(i,j)=>j<6?i<4:i<5,X0=120,Y0=92,D=34;
    const kA=ph===1?seg(t,3.6,4.6)*(1-seg(t,8,8.5)):0,kB=ph===2?seg(t,8.6,9.6)*(1-seg(t,12.5,13)):0;
    box(c,X0-22,Y0-18,10*D+8,6*D,8,'rgba(79,209,232,.08)',null);box(c,X0-22,Y0+6*D-18,10*D+8,4*D,8,'rgba(255,122,138,.09)',null);
    T(c,'남 60',X0-34,Y0+2.5*D,{size:17,align:'right',color:C.u2,w:700});T(c,'여 40',X0-34,Y0+7.5*D,{size:17,align:'right',color:PINK,w:700});
    for(let j=0;j<10;j++)for(let i=0;i<10;i++){const gl=g(i,j),off=Math.max(j<6?kA:0,gl?0:kB);
      dot(c,X0+i*D,Y0+j*D,11,gl?GRN:'rgba(145,165,186,.30)',{alpha:1-.85*off});}
    if(kA>0)box(c,X0-24,Y0+6*D-20,10*D+12,4*D+4,10,null,PINK,3,{alpha:kA});
    dot(c,X0,Y0+10*D+10,9,GRN);T(c,'안경 44명',X0+18,Y0+10*D+10,{size:16});
    dot(c,X0+150,Y0+10*D+10,9,'rgba(145,165,186,.45)');T(c,'안경 아님 56명',X0+168,Y0+10*D+10,{size:16});
    const RX=540,head=['조건 없음 — 전체 100명','조건: 여학생 → 전체가 40명','조건: 안경 → 전체가 44명','같은 20명, 분모가 다르다'][ph];
    T(c,head,RX,70,{size:20,w:700,color:GRN});
    if(ph<3){const lab=['P(안경 ∩ 여)','P(안경 | 여)','P(여 | 안경)'][ph],dd=ph===0?100:Math.round(lerp(100,ph===1?40:44,ph===1?seg(t,3.6,4.6):seg(t,8.6,9.6)));
      F(c,lab+' =',RX,190,{size:24});
      T(c,'20',RX+230,160,{size:30,align:'center',w:700,color:GRN});poly(c,[[RX+190,190],[RX+270,190]],C.text,2.5);
      T(c,String(dd),RX+230,222,{size:30,align:'center',w:700,color:ph?PINK:C.text});
      T(c,['분모 = 전체','분모 = 여학생 줄의 합계','분모 = 안경 칸의 합계'][ph],RX,290,{size:17,color:C.muted});
      T(c,['= 1/5','= 1/2','= 5/11'][ph],RX+296,190,{size:26,w:700,alpha:ph===0?1:ph===1?seg(t,5,5.6):seg(t,10,10.6)});
    }else{
      [['P(안경 ∩ 여)','20 / 100','= 1/5'],['P(안경 | 여)','20 / 40','= 1/2'],['P(여 | 안경)','20 / 44','= 5/11']].forEach(([a,b,v],i)=>{const y=140+i*62;
        F(c,a,RX,y,{size:21});F(c,'= '+b,RX+170,y,{size:21,color:i?PINK:C.text});T(c,v,RX+300,y,{size:21,w:700,color:GRN});});
      T(c,'세로줄 | 뒤의 조건이 새 전체(분모)',RX,350,{size:18,w:600});
    }
    T(c,'표: 남 (안경 24, 아님 36) · 여 (안경 20, 아님 20)',RX,470,{size:15,color:C.dim});
  }});

/* ───────── Ⅲ-5 곱셈정리와 거꾸로 묻는 조건부확률 ───────── */
S.push({u:2,ch:'확률',title:'가지를 곱하고, 흰 공 가지만 모아 나누기',file:'08-probability.html',
  sub:'주머니를 고르고(1/2) 공을 꺼내는(3/5, 1/5) 두 단계를 가지로 그리면, 가지를 따라 곱한 값이 칸의 넓이가 됩니다. ‘흰 공이었을 때’를 물으면 흰 공 칸만 남기고 그 합으로 나눕니다.',
  fx:[{f:'P(A∩B) = P(A) × P(B|A)',n:'곱셈정리 · 가지를 따라 곱한다'},{f:'P(B) = P(A)P(B|A) + P(A^C)P(B|A^C)',n:'갈래끼리는 배반 → 더한다'},{w:1,f:'P(A|흰) = (3/10) / (4/10) = 3/4',n:'흰 공 칸의 합이 분모'}],
  pts:['가지 하나의 확률 = <em>가지 위의 수를 모두 곱한 값</em>. 1/2 × 3/5 = 3/10.','오른쪽 정사각형의 넓이가 1입니다. 가로를 주머니로, 세로를 공의 색으로 자르면 칸의 넓이가 곧 확률입니다.','흰 공일 확률은 흰 칸을 모두 더한 3/10 + 1/10 = <em>2/5</em>입니다.','‘흰 공이었을 때 주머니 A’는 흰 칸만 새 전체로 보고 A의 흰 칸 비율을 읽습니다: <em>3/4</em>.'],
  dur:16,still:15.5,
  draw(c,t){
    const W1='#E6EDF5',BK='#24384F',R0=[70,280],N=[[230,160],[230,400]],LF=[[400,100],[400,220],[400,340],[400,460]];
    const pr=[['1/2','3/5','2/5'],['1/2','1/5','4/5']],val=['3/10','2/10','1/10','4/10'],prod=['1/2 × 3/5 = 3/10','1/2 × 2/5 = 2/10','1/2 × 1/5 = 1/10','1/2 × 4/5 = 4/10'];
    const g1=ease(seg(t,.3,1.6)),g2=ease(seg(t,1.8,3.4)),cond=seg(t,8,9),fin=seg(t,12,13);
    const white=k=>k%2===0,fade=k=>white(k)?1:1-.8*cond;
    N.forEach((p,a)=>{if(g1<=0)return;poly(c,[R0,[lerp(R0[0],p[0],g1),lerp(R0[1],p[1],g1)]],C.muted,2.5);
      if(g1>=1){dot(c,p[0],p[1],17,'#0B1724',{stroke:MD_BC[a?2:0],lw:2.5});T(c,a?'B':'A',p[0],p[1],{size:17,w:700,align:'center',color:MD_BC[a?2:0]});
        FB(c,pr[a][0],(R0[0]+p[0])/2-6,(R0[1]+p[1])/2+(a?14:-14),{size:17,align:'center'});}});
    dot(c,R0[0],R0[1],7,C.text);
    LF.forEach((q,k)=>{const p=N[k>>1];if(g2<=0)return;const al=fade(k),hot=fin>0&&k===0;
      poly(c,[[p[0]+17,p[1]],[lerp(p[0]+17,q[0]-14,g2),lerp(p[1],q[1],g2)]],hot?GRN:C.muted,hot?4:2.5,{alpha:al});
      if(g2>=1){dot(c,q[0],q[1],14,white(k)?W1:BK,{stroke:C.muted,lw:1.5,alpha:al});
        FB(c,pr[k>>1][1+(k&1)],(p[0]+q[0])/2+4,(p[1]+q[1])/2+(k&1?14:-14),{size:16,align:'center',alpha:al});
        const a=seg(t,4+k*.8,4.6+k*.8);F(c,prod[k],430,q[1],{size:17,color:hot?GRN:C.text,alpha:a*al});}});
    // 넓이 모형: 넓이 1인 정사각형
    const SX=640,SY=100,SZ=260,cells=[[0,0,.5,.6],[0,.6,.5,.4],[.5,0,.5,.2],[.5,.2,.5,.8]];
    T(c,'A',SX+SZ/4,SY-18,{size:17,w:700,align:'center',color:MD_BC[0]});T(c,'B',SX+3*SZ/4,SY-18,{size:17,w:700,align:'center',color:MD_BC[2]});
    cells.forEach(([x,y,w,h],k)=>{const a=seg(t,4+k*.8,4.6+k*.8)*fade(k),hot=fin>0&&k===0;
      box(c,SX+x*SZ,SY+y*SZ,w*SZ,h*SZ,0,white(k)?(hot?'rgba(123,224,127,.55)':'rgba(230,237,245,.78)'):'rgba(36,56,79,.95)',C.line,1.5,{alpha:Math.max(.15,a)});
      T(c,val[k],SX+(x+w/2)*SZ,SY+(y+h/2)*SZ,{size:17,w:700,align:'center',color:white(k)?'#0B1724':C.text,alpha:a});});
    box(c,SX,SY,SZ,SZ,0,null,C.muted,2);
    F(c,'P(흰) = 3/10 + 1/10 = 4/10',SX-10,412,{size:19,alpha:cond});
    F(c,'P(A | 흰) = (3/10) / (4/10) = 3/4',SX-10,452,{size:19,color:GRN,alpha:fin});
    T(c,cond>0?'흰 공 칸만 새 전체':'가지를 곱한 값 = 칸의 넓이',SX-10,496,{size:16,color:C.muted});
  }});

/* ───────── Ⅲ-6 독립시행 ───────── */
S.push({u:2,ch:'확률',title:'독립시행 — 순서 하나의 확률 × 순서의 개수',file:'08-probability.html',
  sub:'주사위를 3번 던져 3의 배수(○)가 정확히 2번 나오는 길은 ○○×, ○×○, ×○○의 3가지이고, 길마다 확률이 (1/3)²(2/3)으로 같습니다. 그래서 ₃C₂ × (1/3)² × (2/3) = 2/9입니다.',
  fx:[{f:'_nC_r p^r (1 − p)^{n−r}',n:'n번 가운데 정확히 r번'},{f:'_3C_2 (1/3)^2 (2/3) = 2/9',n:'길 3개 × 길 하나의 확률 2/27'},{w:1,f:'8/27 + 12/27 + 6/27 + 1/27 = 1',n:'○의 횟수 0, 1, 2, 3의 확률을 모두 더하면 1'}],
  pts:['각 던지기는 서로 영향을 주지 않습니다(독립). 그래서 길 하나의 확률은 가지 위의 확률을 <em>곱하기만</em> 하면 됩니다.','○가 2번인 길은 3번 가운데 ○의 자리 2개를 고르는 수, <sub>3</sub>C<sub>2</sub> = 3개입니다. 이 <sub>n</sub>C<sub>r</sub>을 빠뜨리는 실수가 많습니다.','오른쪽 막대는 ○의 횟수 X의 확률분포입니다. 다음 장의 <em>이항분포 B(3, 1/3)</em>가 바로 이것입니다.','꺼낸 공을 다시 넣지 않으면 매번 확률이 달라져 독립시행이 아닙니다.'],
  dur:16,still:15.5,
  draw(c,t){
    const LX=[50,170,290,410],LY=i=>50+i*64,lv=(d,i)=>{const w=8>>d;let s=0;for(let k=0;k<w;k++)s+=LY(i*w+k);return s/w;};
    const grow=d=>ease(seg(t,.3+(d-1)*1.4,1.5+(d-1)*1.4)),hit=[1,2,4],hiT=i=>5+hit.indexOf(i)*1.2;
    const isHot=(d,i)=>hit.some(h=>t>=hiT(h)&&(h>>(3-d))===i);
    for(let d=1;d<=3;d++){const gg=grow(d);if(gg<=0)continue;
      for(let i=0;i<(1<<d);i++){const px=LX[d-1],py=lv(d-1,i>>1),qx=LX[d],qy=lv(d,i),hot=isHot(d,i)&&isHot(d-1,i>>1);
        poly(c,[[px+12,py],[lerp(px+12,qx-12,gg),lerp(py,qy,gg)]],hot?GRN:C.line,hot?4:2);
        if(gg>=1){const ok=(i&1)===0;dot(c,qx,qy,12,'#0B1724',{stroke:ok?GRN:PINK,lw:2});T(c,ok?'○':'×',qx,qy+1,{size:15,w:700,align:'center',color:ok?GRN:PINK});
          if(d===1)T(c,ok?'1/3':'2/3',(px+qx)/2-4,(py+qy)/2+(ok?-12:12),{size:14,color:C.muted,align:'center'});}}}
    dot(c,LX[0],lv(0,0),7,C.text);
    if(grow(3)>=1)for(let i=0;i<8;i++){const s=[2,1,0].map(b=>(i>>b)&1?'×':'○').join(''),on=hit.includes(i)&&t>=hiT(i);
      T(c,s,440,LY(i),{size:17,w:on?700:500,color:on?GRN:C.dim});
      if(on)F(c,'(1/3)^2(2/3) = 2/27',500,LY(i),{size:16,color:GRN,alpha:seg(t,hiT(i),hiT(i)+.5)});}
    const RX=680;
    F(c,'○가 정확히 2번',RX,64,{size:19});
    F(c,'길 3개 × 2/27',RX,104,{size:20,alpha:seg(t,9,9.6)});
    F(c,'= _3C_2 (1/3)^2 (2/3) = 2/9',RX,146,{size:20,color:GRN,alpha:seg(t,9.6,10.2)});
    const pv=[8,12,6,1],BY0=470,bh=v=>v/27*330*ease(seg(t,11,12.5));
    if(t>=11){poly(c,[[RX,BY0],[RX+250,BY0]],C.dim,1.5);
      pv.forEach((v,k)=>{const x=RX+14+k*60,h=bh(v),hot=k===2;box(c,x,BY0-h,40,h,4,hot?'rgba(123,224,127,.55)':'rgba(79,209,232,.30)',hot?GRN:C.u2,1.5);
        label(c,String(k),x+20,BY0+16,C.muted,{size:14});T(c,v+'/27',x+20,BY0-h-14,{size:14,align:'center',color:hot?GRN:C.muted,alpha:seg(t,12.3,12.8)});});
      T(c,'X = ○의 횟수',RX+250,BY0+40,{size:15,align:'right',color:C.muted});}
  }});

/* ───────── Ⅲ-7 이항분포에서 정규분포로 ───────── */
S.push({u:2,ch:'통계',title:'n이 커지면 이항분포가 종 모양으로',file:'09-statistics.html',
  sub:'B(n, 1/3)에서 n을 9, 18, 36, 72로 키우면 막대그래프가 평균 np를 중심으로 좌우 대칭인 종 모양에 가까워집니다. 그래서 n이 충분히 크면 N(np, npq)의 넓이로 확률을 구합니다.',
  fx:[{f:'B(n, p) → N(np, npq)',n:'n이 충분히 클 때 근사 · 둘째 수는 분산'},{f:'E(X) = np,  V(X) = npq',n:'q = 1 − p'},{w:1,f:'B(72, 1/3) ≈ N(24, 4^2)',n:'np = 24, npq = 16, σ = 4'}],
  pts:['p = 1/3이라 n이 작을 때는 오른쪽 꼬리가 길어 <em>비대칭</em>입니다. n이 커질수록 np 양쪽이 대칭에 가까워집니다.','가로 눈금은 장면마다 np를 가운데에 두고 맞춘 것입니다. 실제로는 n이 커질수록 평균은 오른쪽으로 가고 퍼짐도 커집니다.','막대 하나의 넓이(폭 1 × 높이 P(X = r))와 곡선 아래 넓이가 거의 같아집니다. 그래서 여러 막대의 합을 <em>넓이 하나</em>로 바꿉니다.','근사할 때 평균과 분산은 이항분포의 np, npq를 <em>그대로</em> 옮깁니다.'],
  dur:16,still:15.5,
  draw(c,t){
    const ns=[9,18,36,72],k=Math.min(3,Math.floor(t/4)),n=ns[k],p=1/3,m=n*p,v=n*p*(1-p),sd=Math.sqrt(v),pb=MD_binom(n,p);
    const lo=Math.max(-.6,m-4.2*sd),hi=Math.min(n+.6,m+4.2*sd),ymax=Math.max(...pb)*1.25,P=PL(60,70,560,370,lo,hi,0,ymax),gr=ease(seg(t-k*4,0,.9));
    AX(c,P,'r','');
    for(let r=Math.ceil(lo);r<=Math.floor(hi);r++){const h=pb[r]*gr,w=Math.min(26,(P.X(1)-P.X(0))*.86);
      if(r<0||r>n)continue;box(c,P.X(r)-w/2,P.Y(h),w,P.Y(0)-P.Y(h),2,'rgba(79,209,232,.35)',C.u2,1);}
    FN(c,P,x=>MD_phi((x-m)/sd)/sd,lo,hi,GRN,3.5,{alpha:seg(t-k*4,1,1.8)});
    poly(c,[[P.X(m),P.Y(0)+6],[P.X(m),P.y+10]],C.text,1.2,{dash:[4,5]});
    T(c,'np = '+nf(m),P.X(m),P.Y(0)+26,{size:16,align:'center',color:C.text});
    const RX=670;
    F(c,'B('+n+', 1/3)',RX,92,{size:30,color:C.u2});
    F(c,'np = '+nf(m),RX,160,{size:22});F(c,'npq = '+nf(v),RX,202,{size:22});
    F(c,'σ = '+['√2','2','2√2','4'][k],RX,244,{size:22});
    F(c,'≈ N('+nf(m)+', '+nf(v)+')',RX,310,{size:26,color:GRN,alpha:seg(t-k*4,1,1.8)});
    box(c,RX,384,26,16,3,'rgba(79,209,232,.35)',C.u2,1);T(c,'막대 = P(X = r)',RX+36,392,{size:16});
    poly(c,[[RX,432],[RX+26,432]],GRN,3.5);T(c,'곡선 = 정규분포',RX+36,432,{size:16});
    T(c,'n = 9 → 18 → 36 → 72',RX,490,{size:16,color:C.muted});
  }});

/* ───────── Ⅲ-8 표준화 ───────── */
S.push({u:2,ch:'통계',title:'표준화 — 곡선은 하나, 눈금만 바꾼다',file:'09-statistics.html',
  sub:'Z = (X − m)/σ는 ‘평균에서 표준편차 몇 개만큼 떨어졌는가’입니다. N(50, 10²)이든 N(200, 4²)이든 눈금을 Z로 바꾸면 같은 표준정규분포 곡선 하나가 되고, 칠한 넓이는 그대로입니다.',
  fx:[{f:'Z = (X − m) / σ',n:'X가 N(m, σ^2)이면 Z는 N(0, 1)'},{f:'P(−a ≤ Z ≤ b) = P(0 ≤ Z ≤ a) + P(0 ≤ Z ≤ b)',n:'0을 기준으로 둘로 나눠 표의 값을 더한다'},{w:1,f:'P(Z ≥ a) = 0.5 − P(0 ≤ Z ≤ a)',n:'꼬리는 0.5에서 뺀다'}],
  pts:['X 눈금 40과 Z 눈금 −1은 <em>같은 자리</em>입니다. 50에서 σ = 10 하나만큼 왼쪽이기 때문입니다.','넓이는 문제에 준 P(0 ≤ Z ≤ z) 값으로 구합니다. 0의 왼쪽 조각은 대칭으로 오른쪽 값과 같습니다.','N(200, 4<sup>2</sup>)에서 194 → (194 − 200)/4 = <em>−1.5</em>, 208 → <em>2</em>. 0.4332 + 0.4772 = 0.9104.','나누는 수는 분산 σ<sup>2</sup>이 아니라 <em>표준편차 σ</em>입니다. N(50, 100)이면 10으로 나눕니다.'],
  dur:16,still:15.5,
  draw(c,t){
    const ph=t<8?0:1,tau=t-ph*8,cs=[{m:50,s:10,a:40,b:70,va:'0.3413',vb:'0.4772',sum:'0.8185'},{m:200,s:4,a:194,b:208,va:'0.4332',vb:'0.4772',sum:'0.9104'}][ph];
    const za=(cs.a-cs.m)/cs.s,zb=(cs.b-cs.m)/cs.s,P=PL(70,60,540,330,-3.4,3.4,0,.46),X=P.X,Y=P.Y,AY=Y(0);
    const tk=seg(tau,0,1),sh=ease(seg(tau,1.2,3.2)),zk=seg(tau,3.2,4.2),fx=seg(tau,4.4,5.2);
    const reg=(a,b,col)=>{if(Math.abs(b-a)<1e-3)return;const pts=[[X(a),AY]];for(let i=0;i<=50;i++){const z=a+(b-a)*i/50;pts.push([X(z),Y(MD_phi(z))]);}pts.push([X(b),AY]);poly(c,pts,null,0,{fill:col,close:true});};
    reg(za*sh,0,'rgba(79,209,232,.45)');reg(0,zb*sh,'rgba(123,224,127,.45)');
    poly(c,[[P.x-4,AY],[P.x+P.w+4,AY]],C.dim,1.6);FN(c,P,MD_phi,-3.4,3.4,C.text,3.5);
    [za,zb].forEach(z=>poly(c,[[X(z),Y(MD_phi(z))],[X(z),AY+8]],C.muted,1.2,{dash:[4,4],alpha:sh}));
    T(c,cs.va,X(za/2),Y(.1),{size:16,w:700,align:'center',color:'#0B1724',alpha:fx});T(c,cs.vb,X(zb/2),Y(.1),{size:16,w:700,align:'center',color:'#0B1724',alpha:fx});
    T(c,'X',40,AY+24,{size:17,w:700,align:'center',color:C.muted});T(c,'Z',40,AY+56,{size:17,w:700,align:'center',color:GRN,alpha:zk});
    const ticks=[-3,-2,-1,0,1,2,3];if(![...ticks].includes(za))ticks.push(za);
    ticks.forEach(z=>{const b=Math.abs(z-za)<1e-9||Math.abs(z-zb)<1e-9;poly(c,[[X(z),AY-5],[X(z),AY+5]],C.dim,1.5);
      T(c,nf(cs.m+cs.s*z),X(z),AY+24,{size:15,align:'center',color:b?C.u1:C.muted,w:b?700:500,alpha:tk});
      T(c,nf(z,1),X(z),AY+56,{size:15,align:'center',color:b?GRN:C.dim,w:b?700:500,alpha:zk});});
    T(c,'곡선은 하나 — 눈금만 X에서 Z로 바꿔 읽는다',340,505,{size:17,align:'center',color:C.muted});
    const RX=650;
    F(c,'X는 N('+cs.m+', '+cs.s+'^2)',RX,84,{size:22});
    F(c,'Z = (X − '+cs.m+') / '+cs.s,RX,130,{size:22,color:GRN,alpha:zk});
    F(c,'P('+cs.a+' ≤ X ≤ '+cs.b+')',RX,206,{size:21,alpha:sh});
    F(c,'= P('+nf(za,1)+' ≤ Z ≤ '+nf(zb,1)+')',RX,250,{size:21,color:GRN,alpha:zk});
    F(c,'= '+cs.va+' + '+cs.vb,RX,294,{size:21,alpha:fx});
    F(c,'= '+cs.sum,RX,338,{size:24,color:GRN,alpha:fx});
    T(c,'넓이 값은 문제에 주어진 것',RX,410,{size:16,color:C.muted});
  }});

/* ───────── Ⅲ-9 표본평균의 분포 ───────── */
S.push({u:2,ch:'통계',title:'표본평균 — n이 4배면 퍼짐은 절반',file:'09-statistics.html',
  sub:'N(60, 8²)에서 n개를 뽑아 평균을 내면 표본평균은 N(60, 8²/n)을 따릅니다. n이 1, 4, 16으로 커지면 표준편차가 8, 4, 2로 줄어 64 이상이 나올 확률도 작아집니다.',
  fx:[{f:'E(X̄) = m,  V(X̄) = σ^2/n',n:'평균은 그대로, 분산은 n분의 1'},{f:'σ(X̄) = σ/√n',n:'n이 4배 → 표준편차 절반'},{w:1,f:'Z = (64 − 60) / (8/√n)',n:'X̄를 표준화할 때는 σ/√n으로 나눈다'}],
  pts:['여러 개를 평균 내면 큰 값과 작은 값이 서로 상쇄됩니다 → 표본평균은 <em>모평균 가까이</em> 모입니다.','곡선 아래 넓이는 늘 1이므로, 폭이 좁아지면 꼭대기는 높아집니다.','64 이상일 확률: n = 1이면 P(Z ≥ 0.5) = 0.3085, n = 4이면 P(Z ≥ 1) = 0.1587, n = 16이면 P(Z ≥ 2) = <em>0.0228</em>.','같은 64라도 낱개 X는 8로, X̄(n = 16)는 2로 나눕니다. σ/n이나 σ<sup>2</sup>/n으로 나누면 틀립니다.'],
  dur:16,still:15.5,
  draw(c,t){
    const nsd=[8,4,2],k=t<5?0:t<10?1:2,sd=k===0?8:lerp(nsd[k-1],nsd[k],ease(seg(t-k*5,0,1.2))),nn=[1,4,16][k];
    const P=PL(60,60,560,330,36,84,0,.23),X=P.X,Y=P.Y,AY=Y(0),f=x=>MD_phi((x-60)/sd)/sd;
    const tail=[[X(64),AY]];for(let i=0;i<=40;i++){const x=64+20*i/40;tail.push([X(x),Y(f(x))]);}tail.push([X(84),AY]);
    poly(c,tail,null,0,{fill:'rgba(255,122,138,.45)',close:true});
    if(k>0)FN(c,P,x=>MD_phi((x-60)/8)/8,36,84,C.muted,2,{dash:[6,5],alpha:.6});
    poly(c,[[P.x-4,AY],[P.x+P.w+4,AY]],C.dim,1.6);FN(c,P,f,36,84,GRN,3.5);
    [40,50,60,70,80].forEach(v=>{poly(c,[[X(v),AY-5],[X(v),AY+5]],C.dim,1.5);label(c,String(v),X(v),AY+20,C.muted,{size:14});});
    poly(c,[[X(64),AY],[X(64),P.y+20]],PINK,1.5,{dash:[4,4]});T(c,'64',X(64),P.y+8,{size:16,w:700,align:'center',color:PINK});
    // 표본평균 40개: 표준정규분포의 40등분 점(분위수)을 sd만큼 늘이고 줄인다 — 64 이상인 점의 비율이 확률과 맞는다
    let over=0;for(let i=0;i<40;i++){const z=MD_qn((i+.5)/40),x=clamp(60+sd*z,36.5,83.5);
      if(x>=64)over++;dot(c,X(x),AY+52+(rnd(i+91)-.5)*22,5,x>=64?PINK:C.u2,{alpha:.9});}
    T(c,'표본평균 40개: 64 이상 '+over+'개',P.x,AY+86,{size:15,color:C.muted});
    const RX=660,z=4/sd,tp=[['0.1915','0.3085'],['0.3413','0.1587'],['0.4772','0.0228']][k],done=k===0||seg(t-k*5,0,1.2)>=1;
    F(c,'n = '+nn,RX,84,{size:30,color:GRN});
    T(c,'표본평균의 표준편차',RX,140,{size:17,color:C.muted});
    F(c,'σ/√n = 8/√'+nn+' = '+nf(sd),RX,174,{size:22});
    F(c,'Z = (64 − 60) / '+nf(sd)+' = '+nf(z,1),RX,236,{size:21,alpha:done?1:0});
    F(c,'P(Z ≥ '+nf(z,1)+') = 0.5 − '+tp[0],RX,290,{size:19,alpha:done?1:0});
    F(c,'= '+tp[1],RX,330,{size:24,color:PINK,alpha:done?1:0});
    if(k>0)T(c,'점선: 낱개 X의 분포 N(60, 8²)',RX,410,{size:15,color:C.muted});
    T(c,'n = 1 → 4 → 16',RX,450,{size:16,color:C.muted});
  }});
