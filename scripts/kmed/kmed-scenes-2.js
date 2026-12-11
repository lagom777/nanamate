/* 한의학 기초 6~9장(경락과 경혈 · 병인 · 병기 · 사진) 장면 — 최상위 이름은 KB_ 로 시작한다. 도구(fin, win, rr, K, kw, arw, al, flow, smooth, para, pill, chain, person, body, WX, YIN, YANG, UC, ra …)는 kmed-scenes.js 에 있다.
   내용은 장 노트 content/ch06~ch09.mjs 에 있는 개념만 쓴다. */
const KB_W='#E6EDF5';
function KB_card(c,x,y,w,h,col,on){rr(c,x,y,w,h,12,ra(col,.03+.11*on),on>.5?ra(col,.85):C.line,1.6);}   // 칸 상자(on 0→1 로 색이 켜짐)
function KB_stick(c,x,y,s,col,lw=3){ // 막대 사람 (x,y)=발 밑, s=키
  dot(c,x,y-s*.86,s*.1,null,{stroke:col,lw});
  poly(c,[[x,y-s*.75],[x,y-s*.38]],col,lw);
  poly(c,[[x-s*.24,y-s*.36],[x-s*.18,y-s*.54],[x,y-s*.68],[x+s*.18,y-s*.54],[x+s*.24,y-s*.36]],col,lw);
  poly(c,[[x-s*.14,y],[x-s*.1,y-s*.19],[x,y-s*.38],[x+s*.1,y-s*.19],[x+s*.14,y]],col,lw);}
function KB_beat(u,k){ // 맥 한 번의 모양(u: 0→1). n 보통 · x 현(팽팽, 평평한 꼭대기) · h 활(둥글고 매끄러움)
  if(k==='x')return u<.1?u/.1:u<.5?1-.14*(u-.1)/.4:Math.max(0,.86*(1-(u-.5)/.2));
  if(k==='h')return u<.62?Math.pow(Math.sin(Math.PI*u/.62),1.4):0;
  return u<.16?Math.sin(u/.16*Math.PI/2):Math.exp(-(u-.16)*7)*(1-u)+.14*Math.exp(-Math.pow((u-.46)/.06,2));}
function KB_wave(c,xa,xb,yc,amp,per,k,col,lw=2.5,rev=1,ph=0){ // 맥 파형(왼쪽 → 오른쪽), rev = 그려진 비율
  const P=[],xe=xa+(xb-xa)*clamp(rev);for(let x=xa;x<=xe;x+=2){const u=(((x-xa)/per+ph)%1+1)%1;P.push([x,yc-amp*KB_beat(u,k)]);}
  if(P.length>1)poly(c,P,col,lw);}
function KB_tpath(c,cx,top,w,h){c.beginPath();c.moveTo(cx-w*.42,top+h*.06);c.quadraticCurveTo(cx,top-h*.03,cx+w*.42,top+h*.06);
  c.bezierCurveTo(cx+w*.6,top+h*.4,cx+w*.38,top+h,cx,top+h);c.bezierCurveTo(cx-w*.38,top+h,cx-w*.6,top+h*.4,cx-w*.42,top+h*.06);c.closePath();}
function KB_half(w,h,f){ // 혀 윤곽에서 높이 f(0 뿌리 → 1 끝)일 때의 반폭
  const B=(u,a,b,c2,d)=>(1-u)**3*a+3*(1-u)**2*u*b+3*(1-u)*u*u*c2+u**3*d;let lo=0,hi=1;
  for(let k=0;k<30;k++){const m=(lo+hi)/2;if(B(m,.06,.4,1,1)<f)lo=m;else hi=m;}return w*B(lo,.42,.6,.38,0);}
function KB_tongue(c,cx,top,w,h,o={}){ // 위에서 본 혀(뿌리가 위, 끝이 아래). o: body 혀 색 · coat 태 진하기 · coatCol · thick · peel · greasy · teeth · crack · spots
  const body=o.body||'#E59AA6';c.save();if(o.alpha!=null)c.globalAlpha*=o.alpha;
  KB_tpath(c,cx,top,w,h);c.fillStyle=body;c.fill();c.strokeStyle='rgba(70,20,35,.75)';c.lineWidth=Math.max(1.2,w/110);c.stroke();
  c.save();KB_tpath(c,cx,top,w,h);c.clip();
  if(o.coat){c.save();c.globalAlpha*=o.coat;c.fillStyle=o.coatCol||'#F6F2EA';c.beginPath();c.ellipse(cx,top+h*.4,w*(o.thick?.42:.32),h*(o.thick?.4:.3),0,0,TAU);c.fill();c.restore();
    if(o.greasy)[-.16,-.05,.06,.17].forEach(dx=>poly(c,[[cx+dx*w,top+h*.22],[cx+dx*w*1.1,top+h*.58]],'rgba(255,255,240,.55)',Math.max(1,w/70)));
    if(o.peel){c.fillStyle=body;[[-.13,.33,.09],[.11,.45,.075],[-.03,.56,.06]].forEach(([dx,dy,r])=>{c.beginPath();c.ellipse(cx+dx*w,top+dy*h,r*w,r*w*.75,0,0,TAU);c.fill();});}}
  if(o.crack)[[[0,.3],[-.05,.38],[.02,.46],[-.04,.55]],[[.12,.36],[.06,.42]],[[-.13,.44],[-.06,.5]],[[.1,.52],[.04,.58]]].forEach(L=>poly(c,L.map(([a,b])=>[cx+a*w,top+b*h]),'rgba(90,10,25,.85)',Math.max(1.2,w/90)));
  if(o.spots)[[-.4,.4],[-.38,.52],[.41,.46],[.36,.6],[-.3,.64]].forEach(([a,b])=>dot(c,cx+a*w,top+b*h,Math.max(2,w*.035),'#4A1F5C'));
  c.restore();
  poly(c,[[cx,top+h*.14],[cx,top+h*.68]],'rgba(80,25,40,.4)',Math.max(1,w/100));
  if(o.teeth)[.3,.39,.48,.57,.66].forEach((f,i)=>{const hw=KB_half(w,h,f);[-1,1].forEach(sg=>{c.save();c.strokeStyle='rgba(70,20,35,.8)';c.lineWidth=Math.max(1.2,w/120);c.beginPath();c.arc(cx+sg*(hw-1),top+f*h,w*.035,sg>0?Math.PI*.5:-Math.PI*.5,sg>0?Math.PI*1.5:Math.PI*.5);c.stroke();c.restore();});});
  c.restore();}

/* ───────── 6장 ① 12경맥 이름 읽기 ───────── */
const KB_RC=['#4FD1E8','#B69CFF','#FF7A8A'];   // 앞 · 가운데 · 뒤(같은 색 = 표리 짝)
const KB_MER=[['손 · 앞','수태음폐경','수양명대장경'],['손 · 가운데','수궐음심포경','수소양삼초경'],['손 · 뒤','수소음심경','수태양소장경'],
  ['발 · 앞','족태음비경','족양명위경'],['발 · 가운데','족궐음간경','족소양담경'],['발 · 뒤','족소음신경','족태양방광경']];
function KB_arm(c,x,y,names,t,t0,inward){ // 팔 그림: 왼쪽이 팔꿈치, 오른쪽이 손, 위가 엄지 쪽. names = 위 · 가운데 · 아래 경맥 이름
  const g=ra(KB_W,.06),s=ra(KB_W,.35);
  rr(c,x,y-30,200,60,26,g,s,1.5);rr(c,x+192,y-32,64,64,18,g,s,1.5);
  [[-21,40],[-7,46],[7,44],[21,36]].forEach(([dy,L])=>rr(c,x+252,y+dy-6,L,12,6,ra(KB_W,.05),ra(KB_W,.3),1.2));
  rr(c,x+206,y-50,34,16,8,ra(KB_W,.05),ra(KB_W,.3),1.2);
  T(c,'엄지 쪽',x-8,y-20,{size:12,color:C.dim,align:'right'});T(c,'새끼 쪽',x-8,y+20,{size:12,color:C.dim,align:'right'});
  names.forEach((nm,i)=>{const yy=y-18+i*18,on=fin(t,t0+i*.5,.4),cc=KB_RC[i];
    al(c,on,()=>{flow(c,inward?[[x+290,yy],[x+12,yy]]:[[x+12,yy],[x+290,yy]],t,cc,3,3.5,.3);T(c,nm,x+306,yy,{size:13.5,w:600,color:cc});});});}
S.push({u:1,ch:'경락과 경혈',title:'12경맥 이름 읽기 — 손발 · 음양 · 장부',file:'ch06.html',
  sub:'열두 경맥의 긴 이름은 ‘손이냐 발이냐 + 음양의 이름 + 속한 장부’를 이어 붙인 것입니다. 음경은 팔다리 안쪽, 양경은 바깥쪽을 지나고, 같은 줄(앞 · 가운데 · 뒤)에 놓인 음경과 양경이 표리 짝이 됩니다.',
  fx:[{w:1,f:'이름 = 수/족 + 음양 + 장부',n:'수태음폐경 = 손 · 태음 · 폐'},{w:1,f:'음경 — 오장 + 심포',n:'팔다리 안쪽: 태음(앞) · 궐음(가운데) · 소음(뒤)'},{w:1,f:'양경 — 육부',n:'팔다리 바깥쪽: 양명(앞) · 소양(가운데) · 태양(뒤)'},{w:1,f:'표리 짝',n:'폐-대장 · 심포-삼초 · 심-소장 · 비-위 · 간-담 · 신-방광'}],
  pts:['이름을 <em>세 조각</em>으로 끊어 읽으면 외울 것이 줄어듭니다: 수/족 · 음양 · 장부.',
    '같은 줄에 있는 음경과 양경은 <em>표리 짝</em>입니다 — 그림에서 같은 색입니다.',
    '함정: 양경은 대체로 바깥쪽이지만 <em>족양명위경</em>은 몸통 앞을 지나는 예외입니다.'],
  dur:16.5,still:15.5,
  draw(c,t){
    // 위: 이름 풀기
    const parts=[['수','손 (발이면 족)',KB_W,60],['태음','음양의 이름','#6EA8FF',100],['폐','속한 장부','#7BE07F',60],['경','경맥',C.muted,60]];
    let x=480-(280+42)/2;
    parts.forEach(([s,d,cc,w],i)=>{const on=fin(t,.5+i*.6,.45),cx=x+w/2;
      al(c,.3+.7*on,()=>{rr(c,x,36,w,48,10,ra(cc,.05+.1*on),on>.5?cc:C.line,2);K(c,s,cx,61,{size:26,w:700,color:on>.5?C.text:C.muted});});
      al(c,on,()=>K(c,d,cx,102,{size:13,color:cc}));x+=w+14;});
    al(c,fin(t,3.1,.5),()=>K(c,'음의 셋: 태음 · 궐음 · 소음      양의 셋: 양명 · 소양 · 태양',480,136,{size:14,color:C.muted}));
    // 왼쪽: 팔 안쪽 · 바깥쪽
    al(c,fin(t,4.2,.5),()=>{T(c,'팔 안쪽(손바닥 쪽) — 음경 · 가슴 → 손',40,186,{size:14,w:600,color:'#6EA8FF'});KB_arm(c,60,250,['수태음폐경','수궐음심포경','수소음심경'],t,4.6,false);});
    al(c,fin(t,6.2,.5),()=>{T(c,'팔 바깥쪽(손등 쪽) — 양경 · 손 → 머리',40,330,{size:14,w:600,color:'#F4B544'});KB_arm(c,60,394,['수양명대장경','수소양삼초경','수태양소장경'],t,6.6,true);});
    al(c,fin(t,8.2,.5),()=>T(c,'다리도 같은 규칙: 안쪽 = 족삼음, 바깥쪽 = 족삼양',40,458,{size:13,color:C.muted}));
    // 오른쪽: 열두 경맥 표
    const TX=[548,672,852];
    al(c,fin(t,8.6,.5),()=>{K(c,'음경(장) · 안쪽',TX[1],190,{size:14,w:600,color:'#6EA8FF'});K(c,'양경(부) · 바깥쪽',TX[2],190,{size:14,w:600,color:'#F4B544'});});
    KB_MER.forEach(([r,a,b],i)=>{const y=226+i*40,on=fin(t,9+i*.45,.4),cc=KB_RC[i%3];
      al(c,on,()=>{K(c,r,TX[0],y,{size:13.5,color:C.muted});rr(c,604,y-15,136,30,8,ra(cc,.12),cc,1.5);K(c,a,TX[1],y,{size:14,w:600});
        K(c,'↔',757,y,{size:15,w:700,color:cc});rr(c,777,y-15,150,30,8,ra(cc,.12),cc,1.5);K(c,b,TX[2],y,{size:14,w:600});});});
    al(c,fin(t,10.4,.4),()=>poly(c,[[504,326],[930,326]],C.line,1.2,{dash:[3,5]}));
    al(c,fin(t,12.4,.6),()=>K(c,'같은 줄(앞 · 가운데 · 뒤)의 음경과 양경 = 표리 짝 — 같은 색으로 표시',480,505,{size:15,w:600}));
  }});

/* ───────── 6장 ② 12경맥 유주 ───────── */
const KB_LZ=[['폐','수태음',0],['대장','수양명',1],['위','족양명',2],['비','족태음',3],['심','수소음',0],['소장','수태양',1],['방광','족태양',2],['신','족소음',3],['심포','수궐음',0],['삼초','수소양',1],['담','족소양',2],['간','족궐음',3]];
const KB_GC=['#6EA8FF','#F4B544','#FF9A4D','#4FD1E8'],KB_GN=[['수삼음','가슴 → 손'],['수삼양','손 → 머리'],['족삼양','머리 → 발'],['족삼음','발 → 가슴']];
function KB_dense(P,n){const o=[];for(let i=0;i<P.length-1;i++)for(let k=0;k<n;k++)o.push([lerp(P[i][0],P[i+1][0],k/n),lerp(P[i][1],P[i+1][1],k/n)]);o.push(P[P.length-1]);return o;}   // 꺾은선을 잘게 나눈 점들
const KB_LP=[ // 무리마다 몸 위의 길(그림의 오른쪽 반에만 그림)
  smooth([[232,214],[240,190],[249,167],[279,111],[309,55]],8),
  KB_dense([[327,65],[272,168],[262,160],[249,138]],12),
  smooth([[250,140],[264,154],[274,190],[272,290],[262,320],[268,466]],8),
  smooth([[244,466],[238,330],[234,296],[236,250],[232,216]],8)];
S.push({u:1,ch:'경락과 경혈',title:'12경맥 유주 — 기혈이 도는 한 바퀴',file:'ch06.html',
  sub:'한의학에서는 열두 경맥이 한 줄로 이어진 고리라고 봅니다. 기혈은 폐경에서 출발해 네 경맥씩 세 바퀴를 돌아 간경에서 다시 폐경으로 돌아옵니다. 한 바퀴마다 가슴 → 손 → 머리 → 발 → 가슴의 같은 길을 밟습니다.',
  fx:[{w:1,f:'순서',n:'폐 → 대장 → 위 → 비 → 심 → 소장 → 방광 → 신 → 심포 → 삼초 → 담 → 간 → 폐'},{w:1,f:'수삼음 · 수삼양',n:'가슴 → 손 · 손 → 머리'},{w:1,f:'족삼양 · 족삼음',n:'머리 → 발 · 발 → 배 · 가슴'},{w:1,f:'만나는 곳',n:'음→양 손발 끝 · 양→양 머리 · 음→음 가슴'}],
  pts:['네 경맥이 한 묶음: <em>수음 → 수양 → 족양 → 족음</em>. 이 묶음이 세 번 되풀이됩니다.',
    '팔을 들고 서면 <em>음경은 모두 오르고 양경은 모두 내립니다</em> — 방향 규칙을 한 번에 외우는 법.',
    '함정: 짝(표리) 경맥끼리는 <em>손발 끝</em>에서, 같은 이름의 양경끼리는 <em>머리</em>에서 이어집니다.'],
  dur:17,still:16,
  draw(c,t){
    const T0=1.4,D=.95,act=Math.floor((t-T0)/D),done=t>=T0+12*D,bodyC=ra(KB_W,.14);
    // 팔을 든 사람(정면)
    poly(c,[[202,172],[142,60]],bodyC,30);poly(c,[[258,172],[318,60]],bodyC,30);
    rr(c,196,156,68,146,24,bodyC,null,0);dot(c,230,122,24,bodyC);
    poly(c,[[214,296],[204,468]],bodyC,30);poly(c,[[246,296],[256,468]],bodyC,30);
    K(c,'가슴',160,214,{size:13,color:C.muted});K(c,'손끝',352,46,{size:13,color:C.muted});K(c,'머리 · 얼굴',230,80,{size:13,color:C.muted});K(c,'발끝',230,494,{size:13,color:C.muted});
    KB_LP.forEach((P,g)=>{const lit=t>=T0+g*D;if(!lit)return;
      const cur=!done&&act>=0&&act<12&&KB_LZ[act][2]===g;
      poly(c,P,ra(KB_GC[g],cur?.95:.6),cur?3.5:2.5);
      if(cur||done)flow(c,P,t,KB_GC[g],cur?5:3,cur?5.5:4,cur?.95:.35);
      const a=P[P.length-3],b=P[P.length-1];arw(c,a[0],a[1],b[0],b[1],KB_GC[g],2.2,9,cur?1:.6);});
    // 오른쪽: 세 바퀴 × 네 경맥
    const CX=[548,654,760,866],RY=[228,300,372];
    al(c,fin(t,.5,.5),()=>{K(c,'열두 경맥 = 네 경맥씩 세 바퀴',708,40,{size:16,w:600,color:UC[1]});
      KB_GN.forEach(([a,b],g)=>{K(c,a,CX[g],154,{size:14,w:600,color:KB_GC[g]});K(c,b,CX[g],174,{size:12.5,color:C.muted});});});
    KB_LZ.forEach(([z,m,g],i)=>{const r=Math.floor(i/4),x=CX[g],y=RY[r],on=t>=T0+i*D,cur=!done&&i===act;
      const cc=KB_GC[g];
      if(on)box(c,x-44,y-25,88,50,10,ra(cc,cur?.32:.14),cc,cur?2.6:1.6,cur?{glow:16}:{});
      else box(c,x-44,y-25,88,50,10,null,C.line,1.2);
      K(c,z,x,y-7,{size:18,w:700,color:on?C.text:C.dim});K(c,m,x,y+14,{size:12,color:on?cc:C.dim});
      if(g<3)arw(c,x+46,y,x+62,y,t>=T0+(i+1)*D?cc:C.line,1.8,6);});
    [0,1].forEach(r=>{const y=RY[r],on=t>=T0+(r*4+4)*D;poly(c,[[912,y],[924,y],[924,y+36],[494,y+36],[494,y+72]],on?ra(KB_W,.6):C.line,1.6);arw(c,494,y+72,502,y+72,on?ra(KB_W,.6):C.line,1.6,6);});
    al(c,fin(t,T0+12*D,.5),()=>{poly(c,[[912,372],[924,372],[924,410],[486,410],[486,228]],UC[1],1.8);arw(c,486,228,502,228,UC[1],1.8,7);K(c,'간 → 다시 폐: 끊기지 않는 고리',708,428,{size:13.5,w:600,color:UC[1]});});
    al(c,fin(t,13.6,.5),()=>{rr(c,486,450,444,40,10,'#0E1B2A',ra(KB_W,.4),1.2);K(c,'만나는 곳 — 음→양은 손발 끝, 양→양은 머리, 음→음은 가슴',708,470,{size:13.5});});
    al(c,fin(t,14.2,.5),()=>K(c,'팔을 들고 서면: 음경은 모두 오르고(발→가슴→손), 양경은 모두 내린다(손→머리→발)',480,520,{size:14,w:600}));
  }});

/* ───────── 6장 ③ 대표 경혈 여섯 자리 ───────── */
const KB_PT=[ // [이름 · 번호, 경맥, 위치(쉬운 말), 점, 상자 x, 상자 y]
  ['백회 GV20','독맥','정수리, 앞머리 경계에서 5촌 뒤',[315,60],20,40],
  ['내관 PC6','수궐음심포경','손목 주름 2촌 위, 힘줄 사이',[245,233],20,200],
  ['합곡 LI4','수양명대장경','엄지 · 검지 사이 손등의 볼록한 곳',[388,252],410,220],
  ['족삼리 ST36','족양명위경','무릎 아래 바깥 오목에서 3촌 아래',[350,400],410,334],
  ['삼음교 SP6','족태음비경','안쪽 복사뼈 위 3촌, 정강이뼈 뒤',[302,440],20,400],
  ['태충 LR3','족궐음간경','엄지 · 둘째 발가락뼈 사이 오목',[340,466],410,436]];
S.push({u:1,ch:'경락과 경혈',title:'대표 경혈 여섯 자리',file:'ch06.html',
  sub:'경혈은 경락 위에서 침 · 뜸을 놓는 자리입니다. 자주 나오는 여섯 자리를 몸 위에 찍고, 위치를 ‘촌’ — 그 사람의 몸에 비례한 자 — 로 잡는 법을 봅니다. 361개 경혈의 위치는 WHO 서태평양지역 표준(2008)으로 맞췄습니다.',
  fx:[{w:1,f:'합곡 LI4 · 내관 PC6',n:'손등 엄지 · 검지 사이 · 손목 주름 2촌 위 두 힘줄 사이'},{w:1,f:'족삼리 ST36 · 삼음교 SP6',n:'무릎 아래 바깥 3촌 · 안쪽 복사뼈 위 3촌'},{w:1,f:'태충 LR3 · 백회 GV20',n:'발등 첫째 · 둘째 발가락뼈 사이 · 정수리'},{w:1,f:'촌(寸)',n:'골도분촌(팔꿈치~손목 12촌) · 엄지 너비 1촌 · 네 손가락 3촌'}],
  pts:['경혈 위치는 cm가 아니라 <em>촌</em>으로 잽니다 — 키가 크면 같은 3촌도 길어집니다.',
    '이름에 뜻이 있습니다: <em>삼음교</em>는 비 · 간 · 신 세 음경이 만나는 곳입니다.',
    '함정: 경혈은 장기와 이어진 버튼이 아닙니다. 전통적인 쓰임과 <em>확인된 효과</em>는 따로 따집니다(→ 17장).'],
  dur:17,still:16,
  draw(c,t){
    const col=UC[1];
    body(c,315,58,420,ra(KB_W,.6),{fill:ra(KB_W,.05)});
    KB_PT.forEach(([nm,mer,loc,[px,py],bx,by],i)=>{const ta=1+i*1.5,on=fin(t,ta,.5);if(on<=0)return;
      const right=bx>300,ex=right?bx:bx+200,ey=by+33;
      al(c,on,()=>{poly(c,[[px,py],[ex,ey]],ra(col,.6),1.3,{dash:[3,4]});
        KB_card(c,bx,by,200,66,col,1);T(c,nm,bx+12,by+18,{size:15,w:700});T(c,mer,bx+12,by+37,{size:12.5,color:col});T(c,loc,bx+12,by+54,{size:12.5,color:C.muted});});
      const fl=win(t,ta,ta+1.4);
      dot(c,px,py,6,col,{glow:10,alpha:on});if(fl>0)dot(c,px,py,8+16*seg(t,ta,ta+1.4),null,{stroke:col,lw:2,alpha:fl});});
    // 오른쪽: 촌으로 재기
    const X0=650;
    al(c,fin(t,10.2,.5),()=>{T(c,'자리는 ‘촌’으로 잰다',X0,52,{size:16,w:600,color:col});
      T(c,'팔꿈치 주름',X0+10,92,{size:12.5,color:C.muted});T(c,'손목 주름',X0+270,92,{size:12.5,color:C.muted,align:'right'});
      poly(c,[[X0+10,116],[X0+270,116]],ra(KB_W,.7),3);for(let k=0;k<=12;k++){const xx=X0+10+k*260/12;poly(c,[[xx,110],[xx,122]],ra(KB_W,k%6?.4:.8),1.5);}
      K(c,'= 12촌',X0+140,142,{size:13,w:600});
      const xn=X0+270-2*260/12;dot(c,xn,116,6,col,{glow:8});K(c,'내관: 손목에서 2촌',X0+222,166,{size:12.5,color:col});});
    al(c,fin(t,11.6,.5),()=>{
      rr(c,X0+30,206,24,62,11,ra(KB_W,.1),ra(KB_W,.6),1.5);arw(c,X0+30,282,X0+54,282,C.muted,1.2,5);arw(c,X0+54,282,X0+30,282,C.muted,1.2,5);K(c,'엄지 너비 1촌',X0+42,300,{size:12.5});
      [0,1,2,3].forEach(k=>rr(c,X0+150+k*21,200+(k===0||k===3?10:0),19,k===3?54:66,9,ra(KB_W,.1),ra(KB_W,.6),1.5));
      arw(c,X0+150,282,X0+234,282,C.muted,1.2,5);arw(c,X0+234,282,X0+150,282,C.muted,1.2,5);K(c,'네 손가락 3촌',X0+192,300,{size:12.5});});
    al(c,fin(t,13,.5),()=>para(c,'같은 ‘3촌’도 키가 큰 사람은 길다 — 그 사람의 몸에 비례한 자이기 때문',X0,342,280,20,{size:13.5}));
    al(c,fin(t,14,.5),()=>{rr(c,X0-6,400,292,70,12,ra(col,.08),ra(col,.6),1.5);T(c,'WHO 서태평양지역 표준(2008)',X0+8,424,{size:14,w:600});T(c,'361개 경혈 위치 통일 · LI4 같은 국제 표기',X0+8,449,{size:12.5,color:C.muted});});
  }});

/* ───────── 7장 ① 육기가 육음이 될 때 ───────── */
const KB_SIX=[['風','풍 · 바람 · 봄','#7BE07F'],['寒','한 · 추위 · 겨울','#6EA8FF'],['暑','서 · 더위 · 여름','#FF9A4D'],['濕','습 · 습기 · 늦여름','#F4B544'],['燥','조 · 건조 · 가을',KB_W],['火','화 · 뜨거움(열)','#FF7A8A']];
S.push({u:1,ch:'병인 — 병은 어디서 오나',title:'육기가 육음이 될 때 — 겉에서 속으로',file:'ch07.html',
  sub:'바람 · 추위 · 더위 · 습기 · 건조 · 뜨거움은 원래 계절의 정상 기후(육기)입니다. 지나치거나, 때가 아니거나, 몸(정기)이 약할 때 병을 일으키는 사기(육음)가 되어 피부와 입 · 코로 들어오고, 겉(표)에서 속(리)으로 깊어질 수 있다고 봅니다.',
  fx:[{w:1,f:'육기 → 육음',n:'지나침 · 때 아님 · 정기 약함'},{w:1,f:'들어오는 길',n:'피부(피모) · 입과 코'},{w:1,f:'표 → 리',n:'오한 · 발열 · 콧물(표) → 고열 · 갈증 · 변비(리)'},{w:1,f:'함께 오고, 바뀐다',n:'풍한 · 풍열 · 습열 / 한이 열로 바뀌기도'}],
  pts:['같은 날씨에도 병드는 사람만 병듭니다 — 날씨는 <em>조건</em>, 몸의 정기가 <em>바탕</em>입니다(→ 8장).',
    '육음은 처음엔 <em>겉(표)</em>의 증상으로 시작합니다. 정기가 밀리면 <em>속(리)</em>으로 들어갑니다.',
    '함정: 실제 감기 · 독감의 원인은 바이러스 · 세균입니다. 육음은 <em>조건과 증상의 모양</em>을 정리한 분류입니다.'],
  dur:17,still:16,
  draw(c,t){
    const bad=fin(t,5.2,.8),red='#FF7A8A';
    al(c,1-bad,()=>T(c,'육기(六氣) — 계절의 정상 기후',30,26,{size:15,w:600,color:UC[1]}));
    al(c,bad,()=>T(c,'육음(六淫) — 병을 일으키는 사기',30,26,{size:15,w:600,color:red}));
    KB_SIX.forEach(([h,nm,cc],i)=>{const x=90+i*156,on=fin(t,.4+i*.35,.4);
      al(c,on,()=>{dot(c,x,76,27,ra(cc,.1+.08*bad),{stroke:bad>.5?red:cc,lw:2+bad});K(c,h,x,77,{size:22,w:700,font:SERIF,color:cc});K(c,nm,x,122,{size:13,color:C.muted});});});
    ['① 지나치다','② 때가 아니다(봄인데 춥다)','③ 몸(정기)이 약하다'].forEach((s,i)=>al(c,fin(t,3.2+i*.6,.4),()=>pill(c,s,[170,450,750][i],166,red,1,14)));
    // 아래 왼쪽: 몸의 층
    const cx=250,cy=372;
    al(c,fin(t,6,.6),()=>{
      dot(c,cx,cy,128,ra('#7BE07F',.08),{stroke:ra('#7BE07F',.7),lw:2});dot(c,cx,cy,86,ra('#F4B544',.08),{stroke:ra('#F4B544',.6),lw:2});dot(c,cx,cy,44,ra(red,.1),{stroke:ra(red,.7),lw:2});
      [[128,'피모(피부 · 털) — 표','#7BE07F',-.55],[86,'경락 · 근육','#F4B544',-.3],[44,'장부 — 리',red,.4]].forEach(([r,s,cc,a])=>{const px=cx+Math.cos(a)*r,py=cy+Math.sin(a)*r;
        poly(c,[[px,py],[392,py]],ra(cc,.5),1,{dash:[2,4]});T(c,s,396,py,{size:13,color:cc});});});
    const P0=[72,236],P1=[cx-128*.7071,cy-128*.7071],P2=[cx-6,cy-4];
    const k1=ease(seg(t,7,8.4)),k2=ease(seg(t,10,11.6));
    al(c,fin(t,6.8,.4),()=>T(c,'풍이 한을 싣고(풍한)',30,214,{size:13,color:C.muted}));
    if(k1>=1)arw(c,P0[0],P0[1],P1[0]-6,P1[1]-6,ra(KB_W,.5),1.6,8);
    if(k2>=1)arw(c,P1[0],P1[1],P2[0]-22,P2[1]-22,ra(red,.6),1.8,9);
    if(t>=6.8){const p=k2>0?[lerp(P1[0],P2[0],k2),lerp(P1[1],P2[1],k2)]:[lerp(P0[0],P1[0],k1),lerp(P0[1],P1[1],k1)];
      dot(c,p[0]-8,p[1]+6,7,'#7BE07F',{glow:10});dot(c,p[0]+7,p[1]-5,7,k2>.3?red:'#6EA8FF',{glow:10});}
    al(c,fin(t,8,.4),()=>{arw(c,cx+22,212,cx+14,240,ra(KB_W,.5),1.6,8);T(c,'입 · 코로도',cx+30,212,{size:13,color:C.muted});});
    // 오른쪽: 단계
    const X=548;
    al(c,fin(t,8.6,.5),()=>{KB_card(c,X,216,382,76,'#7BE07F',1);T(c,'① 표(겉)에 머묾',X+16,238,{size:15,w:600,color:'#7BE07F'});T(c,'오한 · 발열 · 두통 · 콧물 · 맥이 뜬다(부맥)',X+16,266,{size:13});});
    al(c,fin(t,11.8,.5),()=>{arw(c,X+191,296,X+191,318,ra(KB_W,.6),2,8);KB_card(c,X,324,382,76,red,1);T(c,'② 리(속)로 들어감',X+16,346,{size:15,w:600,color:red});T(c,'오한은 사라지고 고열 · 갈증 · 변비 — 한이 열로',X+16,374,{size:13});});
    al(c,fin(t,13.4,.5),()=>{para(c,'정기가 이기면 땀이 나며 밖으로, 밀리면 속으로 깊어진다(→ 8장)',X,432,382,20,{size:13.5,color:C.muted});});
  }});

/* ───────── 7장 ② 여섯 사기의 성질 ───────── */
const KB_XQ=[
  ['풍(風) — 위로 · 잘 움직인다','#7BE07F','머리 · 얼굴 · 피부 증상이 먼저, 옮겨 다니는 통증, 왔다 사라지는 두드러기'],
  ['한(寒) — 엉기고 오그라든다','#6EA8FF','한곳에 박힌 심한 통증(따뜻하면 덜함), 땀이 안 남, 근육이 당김'],
  ['서(暑) — 뜨겁고 땀으로 흩어진다','#FF9A4D','고열 · 갈증, 땀이 많아 기운이 빠짐, 습을 끼면 몸이 무겁고 메슥거림'],
  ['습(濕) — 무겁고 끈적, 아래로','#F4B544','몸 · 머리가 무거움, 다리 부종, 끈적한 분비물 · 묽은 변, 오래 끔'],
  ['조(燥) — 메마르게 한다',KB_W,'입 · 코 · 피부가 마름, 가래 없는 마른기침(폐를 상함), 변비'],
  ['화(火) — 타오르고 진액을 태운다','#FF7A8A','얼굴 붉음 · 입안이 헒 · 갈증 · 변비, 심하면 출혈 · 경련']];
S.push({u:1,ch:'병인 — 병은 어디서 오나',title:'여섯 사기의 성질 — 증상으로 원인을 읽는다',file:'ch07.html',
  sub:'한의학은 자연에서 보이는 성질을 몸에 그대로 옮깁니다. 바람은 움직이니 ‘움직이는 증상은 풍’, 습기는 무거우니 ‘무거운 증상은 습’ — 원인을 직접 보지 않고 증상의 모양에서 거꾸로 읽어 냅니다(심증구인).',
  fx:[{w:1,f:'풍 · 한',n:'위로 · 돌아다님 / 엉김 · 오그라듦'},{w:1,f:'서 · 습',n:'뜨겁고 흩어짐 · 습을 낌 / 무겁고 끈적 · 아래로'},{w:1,f:'조 · 화',n:'메마름 · 폐를 상함 / 타오름 · 진액을 태움'},{w:1,f:'심증구인(審症求因)',n:'증상의 성질에서 원인을 추론한다'}],
  pts:['같은 관절통도 <em>옮겨 다니면 풍, 한곳이 차게 아프면 한, 무겁고 부으면 습</em>으로 읽습니다.',
    '풍은 ‘모든 병의 우두머리’ — 다른 사기를 <em>싣고 옵니다</em>(풍한 · 풍열 · 풍습).',
    '함정: 몸 안에서 생긴 풍(내풍)도 있습니다. 이름이 같다고 <em>원인이 날씨</em>인 것은 아닙니다.'],
  dur:16.5,still:15.5,
  draw(c,t){
    const CAP=['통증이 옮겨 다님 · 위로 오름','모여서 엉김 → 막혀서 아픔','위로 오르고 땀으로 흩어짐','가라앉아 고이고 잘 안 빠짐','물기가 줄어 마르고 갈라짐','위로 타오르고 진액을 졸임'];
    KB_XQ.forEach(([ti,cc,sy],i)=>{const x0=20+(i%3)*310,y0=28+Math.floor(i/3)*246,cx=x0+150,cy=y0+94,on=fin(t,.6+i*2.2,.5);
      al(c,.25+.75*on,()=>KB_card(c,x0,y0,300,234,cc,on));
      if(on<=0)return;
      al(c,on,()=>{T(c,ti,x0+14,y0+24,{size:15.5,w:600,color:cc});K(c,CAP[i],cx,y0+164,{size:12.5,w:600,color:cc});para(c,sy,x0+14,y0+192,272,19,{size:13});
        if(i===0){const x=cx-62,y=cy+46,s2=94;KB_stick(c,x,y,s2,ra(KB_W,.6),2.5);
          const J=[[x,y-s2*.86],[x-s2*.18,y-s2*.54],[x+s2*.18,y-s2*.54],[x-s2*.1,y-s2*.19],[x+s2*.1,y-s2*.19]],j=J[Math.floor(t*1.6)%J.length];
          dot(c,j[0],j[1],7,'#FF7A8A',{glow:12});
          [0,1,2].forEach(k=>{const q=((t*.5+k/3)%1),yy=cy+40-q*90;al(c,Math.sin(q*Math.PI),()=>{const P=[];for(let s3=0;s3<=60;s3+=3)P.push([cx+18+s3,yy-s3*.35+Math.sin(s3/9+t*4)*3]);poly(c,P,cc,2);});});}
        else if(i===1){const q=(t*.35)%1,r=lerp(44,16,ease(Math.min(1,q*1.6)));
          box(c,cx-r-12,cy-r-12,2*r+24,2*r+24,8,null,ra(cc,.5),1.5,{dash:[4,4]});
          for(let k=0;k<10;k++){const a=k/10*TAU+t*.2;dot(c,cx+Math.cos(a)*r,cy+Math.sin(a)*r*.85,5,cc);}
          dot(c,cx,cy,5+9*ease(Math.min(1,q*1.6)),ra(cc,.5),{glow:10});}
        else if(i===2){dot(c,cx,cy+34,20,ra(cc,.3),{glow:20});
          for(let k=0;k<8;k++){const q=((t*.45+k/8)%1),xx=cx+(rnd(k)-.5)*60+(rnd(k+9)-.5)*90*q,yy=cy+30-q*85;al(c,1-q,()=>dot(c,xx,yy,4.5,cc));}
          for(let k=0;k<4;k++){const q=((t*.6+k/4)%1),sx=k%2?cx+70:cx-70;al(c,1-q,()=>dot(c,sx+(k%2?1:-1)*q*20,cy-14+q*56,3.5,'#4FD1E8'));}}
        else if(i===3){const q=(t*.22)%1,n=Math.floor(q*14);
          for(let k=0;k<n;k++)dot(c,cx-60+(k%7)*20,cy+44-Math.floor(k/7)*13,6,ra(cc,.85));
          for(let k=0;k<3;k++){const p=((t*.3+k/3)%1);dot(c,cx-40+k*40,cy-46+p*80,6.5,cc);}
          arw(c,cx+100,cy-40,cx+100,cy+40,ra(cc,.6),2.5,10);}
        else if(i===4){const q=(t*.3)%1,s2=lerp(1,.35,ease(q));
          c.save();c.translate(cx-40,cy);c.scale(s2,s2);poly(c,[[0,-34],[16,-6],[18,8],[10,22],[0,26],[-10,22],[-18,8],[-16,-6],[0,-34]],'#4FD1E8',2.5,{fill:ra('#4FD1E8',.25)});c.restore();
          al(c,q,()=>{poly(c,[[cx+10,cy+38],[cx+120,cy+38]],ra(cc,.6),2);[[[cx+34,cy+38],[cx+42,cy+22],[cx+38,cy+10]],[[cx+70,cy+38],[cx+65,cy+20],[cx+75,cy+6]],[[cx+100,cy+38],[cx+106,cy+24]]].forEach(L=>poly(c,L,cc,2));});}
        else{const fx=cx-20,fb=cy+44,f=Math.sin(t*7)*4,g=Math.sin(t*9+1)*3;
          const flame=(w2,h2,col2,a2)=>{c.save();c.globalAlpha*=a2;c.beginPath();c.moveTo(fx+f,fb-h2);c.bezierCurveTo(fx+w2*.3+g,fb-h2*.6,fx+w2,fb-h2*.45,fx+w2*.8,fb-h2*.15);
            c.bezierCurveTo(fx+w2*.65,fb,fx+w2*.2,fb,fx,fb);c.bezierCurveTo(fx-w2*.2,fb,fx-w2*.65,fb,fx-w2*.8,fb-h2*.15);c.bezierCurveTo(fx-w2,fb-h2*.45,fx-w2*.3+g,fb-h2*.6,fx+f,fb-h2);
            c.closePath();c.fillStyle=col2;c.fill();c.restore();};
          flame(38,96,ra(cc,.55),1);flame(22,58,'#FFD27A',.85);
          for(let k=0;k<6;k++){const q=((t*.6+k/6)%1);al(c,1-q,()=>dot(c,fx+(rnd(k+3)-.5)*50,fb-50-q*40,3,'#FFD27A'));}
          const q=(t*.3)%1;dot(c,cx+70,cy+20,lerp(12,3,q),ra('#4FD1E8',.7));al(c,q,()=>T(c,'진액 ↓',cx+88,cy+20,{size:12,color:C.muted}));}
      });});
  }});

/* ───────── 7장 ③ 칠정 ───────── */
const KB_QJ=[['노 怒','분노','기가 치솟는다','간 肝','#7BE07F','얼굴이 붉어지고 머리가 아픔'],['희 喜','기쁨','기가 느슨해진다','심 心','#FF7A8A','지나치면 정신이 흩어짐'],
  ['사 思','생각','기가 뭉친다','비 脾','#F4B544','밥맛이 없고 더부룩함'],['우 · 비 憂 · 悲','근심 · 슬픔','기가 사그라진다','폐 肺',KB_W,'숨이 짧고 기운이 없음'],
  ['공 恐','두려움','기가 아래로 꺼진다','신 腎','#4FD1E8','심하면 대소변을 지림'],['경 驚','놀람','기가 어지러워진다','심 心','#FF7A8A','가슴이 두근거리고 불안함']];
S.push({u:1,ch:'병인 — 병은 어디서 오나',title:'칠정 — 감정이 기를 움직인다',file:'ch07.html',
  sub:'일곱 감정(희 · 노 · 우 · 사 · 비 · 공 · 경)은 누구에게나 있는 정상 반응입니다. 한의학은 감정이 갑자기 아주 강하거나 오래 이어지면 기의 움직임이 흐트러지고, 오행으로 짝지어진 장부가 상한다고 봅니다.',
  fx:[{w:1,f:'노 → 간 · 희 → 심 · 사 → 비',n:'기가 치솟음 · 느슨해짐 · 뭉침'},{w:1,f:'우 · 비 → 폐 · 공 → 신',n:'기가 사그라짐 · 아래로 꺼짐'},{w:1,f:'경 → 심',n:'기가 어지러워짐'},{w:1,f:'육음과 다른 점',n:'겉(표)이 아니라 처음부터 속(장부)을 상한다'}],
  pts:['핵심은 <em>기의 방향</em>입니다: 위(노) · 아래(공) · 뭉침(사) · 흩어짐(희) · 사그라짐(비) · 어지러움(경).',
    '감정이 <em>지나치거나 오래갈 때만</em> 병인입니다. 정상 감정은 병이 아닙니다.',
    '함정: ‘분노 = 간’ 같은 짝은 <em>오행 배속에서 나온 이론의 틀</em>입니다. 스트레스가 몸에 영향을 준다는 관찰과는 따로 봅니다.'],
  dur:16.5,still:15.5,
  draw(c,t){
    KB_QJ.forEach(([nm,ko,dir,org,oc,sy],i)=>{const x=88+i*157,cx=x,cy=168,on=fin(t,.6+i*1.3,.5),on2=fin(t,1.2+i*1.3,.5),cc=UC[1];
      al(c,.3+.7*on,()=>{pill(c,nm,x,48,cc,on,15);K(c,ko,x,80,{size:12.5,color:C.muted});rr(c,x-68,98,136,140,12,ra(cc,.03+.05*on),on>.5?ra(cc,.5):C.line,1.4);});
      if(on<=0)return;
      al(c,on,()=>{
        if(i===0){arw(c,cx,cy+50,cx,cy-56,ra(cc,.25),10,22);for(let k=0;k<4;k++){const q=((t*.8+k/4)%1);dot(c,cx+(k%2?10:-10),cy+50-q*100,5.5,cc,{alpha:1-q*.6});}}
        else if(i===1){for(let k=0;k<9;k++){const q=((t*.25+k/9)%1),a=k*2.4;dot(c,cx+Math.cos(a)*q*58,cy+Math.sin(a)*q*58,5,cc,{alpha:1-q});}}
        else if(i===2){const q=(t*.4)%1;for(let k=0;k<9;k++){const a=k/9*TAU+q*4,r=lerp(58,10,ease(q));dot(c,cx+Math.cos(a)*r,cy+Math.sin(a)*r,4.5,cc);}
          dot(c,cx,cy,10,null,{stroke:ra(cc,.8),lw:2});poly(c,[[cx-7,cy-7],[cx+7,cy+7]],ra(cc,.8),2);poly(c,[[cx+7,cy-7],[cx-7,cy+7]],ra(cc,.8),2);}
        else if(i===3){const q=(t*.35)%1;dot(c,cx,cy,lerp(34,4,q),ra(cc,.5*(1-q)+.1),{glow:12});dot(c,cx,cy,lerp(34,4,q),null,{stroke:cc,lw:1.5,alpha:1-q});}
        else if(i===4){arw(c,cx,cy-56,cx,cy+56,ra(cc,.25),10,22);for(let k=0;k<4;k++){const q=((t*1.1+k/4)%1);dot(c,cx+(k%2?10:-10),cy-50+q*100,5.5,cc,{alpha:1-q*.6});}}
        else{const st=Math.floor(t*4),P=[];for(let k=0;k<6;k++){const s2=st-k;P.push([cx+(rnd(s2)-.5)*100,cy+(rnd(s2+50)-.5)*110]);}
          poly(c,P,ra(cc,.35),1.5);dot(c,P[0][0],P[0][1],6,cc,{glow:10});}
        K(c,dir,x,258,{size:13.5,w:600,color:cc});});
      al(c,on2,()=>{pill(c,org,x,294,oc,1,15);para(c,sy,x,330,140,18,{size:12.5,align:'center',color:C.muted});});});
    al(c,fin(t,9.4,.5),()=>{KB_card(c,40,404,420,58,'#91A5BA',1);K(c,'육음 — 밖에서 들어와 겉(표)부터 시작',250,433,{size:15,w:600,color:C.muted});});
    al(c,fin(t,10.2,.5),()=>{KB_card(c,500,404,420,58,UC[1],1);K(c,'칠정 — 안에서 생겨 처음부터 속(장부)을 상함',710,433,{size:15,w:600});});
    al(c,fin(t,11.6,.6),()=>K(c,'정상 감정은 병이 아니다 — 갑자기 아주 강하거나 오래갈 때만 병인이 된다',480,500,{size:15,w:600,color:UC[1]}));
  }});

/* ───────── 8장 ① 정기와 사기의 줄다리기 ───────── */
const KB_CASE=[{s:[.9,.25],tx:'정기 > 사기 → 사기가 밀려난다',w:0},{s:[.9,.9],tx:'정기도 강하고 사기도 강하다 → 격렬한 싸움',w:1},{s:[.3,.3],tx:'정기가 약하다 → 힘없이 오래 끈다',w:2},{s:[.3,.9],tx:'정기 약 + 사기 강 → 사기가 깊이 들어간다',w:3}];
const KB_CELL=[[380,302,'병이 안 생기거나 금방 낫는다','정기존내 사불가간',''],[720,302,'실증 — 싸움이 격렬하다','고열 · 심한 통증 · 누르면 더 아픔','힘 있는 맥 → 덜어 낸다(사)'],
  [380,412,'허증 — 싸울 힘이 약하다','피로 · 식은땀 · 은근한 통증','약한 맥 · 오래감 → 채운다(보)'],[720,412,'허실협잡 · 위중','사기가 깊이 들어가 병이 무거워짐','덜어 내며 채운다(공보겸시)']];
S.push({u:1,ch:'병기 — 병은 어떻게 진행되나',title:'정기와 사기의 줄다리기 — 허와 실',file:'ch08.html',
  sub:'한의학은 병을 정기(몸을 지키고 회복하는 힘)와 사기(병을 일으키는 것)의 힘겨루기로 봅니다. 두 힘이 어떻게 맞서느냐에 따라 병이 안 생기기도 하고, 격렬한 실증이 되기도 하고, 힘없이 오래 끄는 허증이 되기도 합니다.',
  fx:[{w:1,f:'정기존내 사불가간',n:'정기가 안에 있으면 사기가 범하지 못한다'},{w:1,f:'사기성즉실',n:'사기가 성하면 실 — 덜어 낸다(사법)'},{w:1,f:'정기탈즉허',n:'정기가 빠지면 허 — 채운다(보법)'},{w:1,f:'허실협잡',n:'허와 실이 함께 있다'}],
  pts:['같은 사기라도 <em>정기의 강약</em>에 따라 결과가 갈립니다.',
    '실증은 ‘튼튼하다’가 아니라 <em>싸움이 격렬하다</em>는 뜻입니다. 고열 · 심한 통증처럼 급할 수 있습니다.',
    '함정: 사기가 아주 세면(독한 역려 · 큰 외상) <em>정기가 튼튼해도</em> 병이 납니다.'],
  dur:17,still:16,
  draw(c,t){
    const TS=[.8,3.9,7,10.1],G='#7BE07F',R='#FF7A8A';
    let ci=0;for(let i=0;i<4;i++)if(t>=TS[i])ci=i;
    const pv=KB_CASE[Math.max(0,ci-1)],cv=KB_CASE[ci],k=ci?ease(seg(t,TS[ci],TS[ci]+.8)):1;
    const sz=lerp(pv.s[0],cv.s[0],k),ss=lerp(pv.s[1],cv.s[1],k);
    const wob=ci===1?Math.sin(t*9)*18*k:ci===2?Math.sin(t*1.6)*8:0,off=clamp((ss-sz)*130+wob,-110,110)*fin(t,.8,.8);
    T(c,'정기(正氣) — 지키는 힘',135,40,{size:14,w:600,color:G,align:'center'});T(c,'사기(邪氣) — 병을 일으키는 것',825,40,{size:14,w:600,color:R,align:'center'});
    bar(c,60,64,150,12,sz,G);bar(c,750,64,150,12,ss,R);
    poly(c,[[480,82],[480,152]],C.line,1.5,{dash:[4,5]});
    poly(c,[[236+off,118],[724+off,118]],'#C8A878',4);
    box(c,474+off,110,12,16,3,ci===0?G:ci===3?R:KB_W,null,0);
    [0,1,2].forEach(j=>{const aL=j?clamp((sz-.3)/.5):1,aR=j?clamp((ss-.3)/.5):1;
      person(c,230-j*34+off,156,62,G,{alpha:aL});person(c,730+j*34+off,156,62,R,{alpha:aR});});
    al(c,fin(t,.8,.4),()=>K(c,cv.tx,480,192,{size:15,w:600}));
    // 아래: 2 × 2 표
    K(c,'사기 약함',380,234,{size:14,w:600,color:R});K(c,'사기 강함',720,234,{size:14,w:600,color:R});
    K(c,'정기 강함',120,302,{size:14,w:600,color:G});K(c,'정기 약함',120,412,{size:14,w:600,color:G});
    KB_CELL.forEach(([x,y,a,b,d],i)=>{const seen=t>=TS[i],cur=i===ci,cc=i===0?G:i===1?R:i===2?'#F4B544':'#B69CFF';
      box(c,x-165,y-50,330,100,12,ra(cc,cur?.16:seen?.07:.02),cur?cc:seen?ra(cc,.5):C.line,cur?2.4:1.4,cur?{glow:12}:{});
      al(c,seen?1:.25,()=>{K(c,a,x,y-24,{size:16,w:700,color:seen?C.text:C.dim});K(c,b,x,y+4,{size:13,color:C.muted});if(d)K(c,d,x,y+26,{size:13,color:cc});});});
    al(c,fin(t,13.2,.6),()=>K(c,'사기가 성하면 실, 정기가 빠지면 허 — 실은 덜어 내고(사), 허는 채운다(보)',480,494,{size:15,w:600,color:UC[1]}));
  }});

/* ───────── 8장 ② 음양실조 ───────── */
const KB_YY=[['정상','음양이 고르다',150,150,'평형','#7BE07F',''],['양성 陽盛','양이 넘침',150,215,'실열','#FF7A8A','고열 · 얼굴 붉음 · 심한 갈증 · 변비'],
  ['음성 陰盛','음이 넘침',215,150,'실한','#6EA8FF','배가 차고 아픔 · 설사 · 오한'],['음허 陰虛','음이 모자람',85,150,'허열','#FF9A8A','오후 미열 · 손발바닥 화끈 · 잘 때 식은땀'],
  ['양허 陽虛','양이 모자람',150,85,'허한','#8FB8FF','추위를 탐 · 손발이 참 · 묽은 변']];
S.push({u:1,ch:'병기 — 병은 어떻게 진행되나',title:'음양실조 — 넘쳐서 생긴 열, 모자라서 생긴 열',file:'ch08.html',
  sub:'한의학은 한(차가움)과 열(뜨거움)을 음양의 기울기로 설명합니다. 한쪽이 넘쳐서(편성) 생긴 것은 실, 한쪽이 모자라서(편쇠) 상대편이 드러난 것은 허입니다. 그래서 같은 ‘열’도 실열과 허열로 갈립니다.',
  fx:[{w:1,f:'양승즉열 · 음승즉한',n:'양이 넘치면 실열, 음이 넘치면 실한'},{w:1,f:'음허즉내열',n:'음이 모자라면 속에서 열 — 허열'},{w:1,f:'양허즉외한',n:'양이 모자라면 겉이 차다 — 허한'},{w:1,f:'치료 방향',n:'실열은 식히고(청열), 허열은 음을 채운다(자음)'}],
  pts:['막대 두 개만 기억하세요: <em>넘친 쪽</em>이 있으면 실, <em>모자란 쪽</em>이 있으면 허.',
    '음허의 열은 양이 늘어난 게 아니라 <em>음이 줄어 양이 드러난 것</em>입니다 — 오후 미열 · 손발바닥 화끈 · 도한.',
    '함정: 실열과 허열을 헷갈려 반대로 다루면 해롭다고 봅니다. <em>여러 신호를 모아</em> 가릅니다(→ 9장 · 10장).'],
  dur:16.5,still:15.5,
  draw(c,t){
    const base=330,YC='#6EA8FF';
    al(c,fin(t,2.5,.5),()=>{poly(c,[[214,48],[214,40],[554,40],[554,48]],ra('#FF7A8A',.7),1.6);K(c,'편성(넘침) → 실',384,24,{size:14,w:600,color:'#FF7A8A'});});
    al(c,fin(t,6.7,.5),()=>{poly(c,[[598,48],[598,40],[938,40],[938,48]],ra('#8FB8FF',.7),1.6);K(c,'편쇠(모자람) → 허',768,24,{size:14,w:600,color:'#8FB8FF'});});
    KB_YY.forEach(([nm,d,hy,hg,res,rc,sy],i)=>{const cx=96+i*192,ta=.4+i*2.1,on=fin(t,ta,.5);if(on<=0)return;
      const k=ease(seg(t,ta+.5,ta+1.4)),yh=lerp(150,hy,k),gh=lerp(150,hg,k);
      al(c,on,()=>{
        K(c,nm,cx,72,{size:15.5,w:700});K(c,d,cx,96,{size:12.5,color:C.muted});
        poly(c,[[cx-62,base],[cx+62,base]],C.dim,1.5);poly(c,[[cx-58,base-150],[cx+58,base-150]],ra(KB_W,.35),1.2,{dash:[4,4]});
        box(c,cx-48,base-yh,42,yh,5,ra(YC,.75),YC,1.5);box(c,cx+6,base-gh,42,gh,5,ra(YANG,.8),YANG,1.5);
        if(hy<150)box(c,cx-48,base-150,42,150-yh,5,null,ra(YC,.6),1.2,{alpha:k});
        if(hg<150)box(c,cx+6,base-150,42,150-gh,5,null,ra(YANG,.6),1.2,{alpha:k});
        if(hy>150)box(c,cx-48,base-yh,42,yh-150,5,null,'#FFFFFF',1.5,{glow:12,alpha:k});
        if(hg>150)box(c,cx+6,base-gh,42,gh-150,5,null,'#FFFFFF',1.5,{glow:12,alpha:k});
        K(c,'음',cx-27,base+16,{size:13,color:YC});K(c,'양',cx+27,base+16,{size:13,color:YANG});});
      al(c,fin(t,ta+1.4,.4),()=>{pill(c,res,cx,382,rc,1,15);if(sy)para(c,sy,cx,420,170,18,{size:12.5,align:'center',color:C.muted});});});
    al(c,fin(t,12,.6),()=>K(c,'같은 열 — 실열은 식히고(청열), 허열은 모자란 음을 채운다(자음)',480,505,{size:15,w:600,color:UC[1]}));
  }});

/* ───────── 8장 ③ 기혈실조 ───────── */
function KB_pipe(c,x1,x2,y,col,hw=11){poly(c,[[x1,y-hw],[x2,y-hw]],ra(col,.45),1.5);poly(c,[[x1,y+hw],[x2,y+hw]],ra(col,.45),1.5);}
S.push({u:1,ch:'병기 — 병은 어떻게 진행되나',title:'기혈실조 — 모자람 · 막힘 · 거스름 · 꺼짐',file:'ch08.html',
  sub:'기의 이상은 ‘양’과 ‘방향’으로 나눠 봅니다. 양이 모자라면 기허, 흐름이 막히면 기체, 방향이 거꾸로 오르면 기역, 받쳐 주지 못해 꺼지면 기함입니다. 혈은 모자라면 혈허, 막혀 고이면 혈어이고, 기와 혈은 서로 끌고 간다고 봅니다.',
  fx:[{w:1,f:'기허 · 기체',n:'양이 모자람 · 흐름이 막힘'},{w:1,f:'기역 · 기함',n:'거슬러 오름 · 꺼져 내려감'},{w:1,f:'혈허 · 혈어',n:'혈이 모자람 · 막혀 고임(어혈)'},{w:1,f:'기는 혈의 장수, 혈은 기의 어머니',n:'기체혈어 · 기불섭혈 · 기수혈탈'}],
  pts:['기허는 <em>양</em>의 문제, 기체 · 기역 · 기함은 <em>방향과 흐름</em>의 문제입니다.',
    '기역은 장부마다 모양이 다릅니다: 폐 — 기침, 위 — 구역 · 딸꾹질, 간 — 두통 · 어지럼.',
    '함정: 혈허는 한의학의 판단이지 <em>빈혈 검사 결과와 같은 말이 아닙니다</em>.'],
  dur:16.5,still:15.5,
  draw(c,t){
    const QC='#4FD1E8',BC='#FF6B7A',PN=[
      ['기허 — 모자람',QC,'피로 · 숨이 짧음 · 말하기 싫음 · 저절로 나는 땀'],['기체 — 막힘',QC,'부풀듯 답답한 통증 · 한숨 · 스트레스로 심해짐'],
      ['기역 — 거스름',QC,'폐: 기침 · 위: 구역 · 딸꾹질 · 간: 두통 · 어지럼'],['기함 — 꺼짐',QC,'아래로 처짐 — 위하수 · 탈항 · 오랜 설사'],
      ['혈허 — 혈이 모자람',BC,'얼굴 · 입술 · 손톱이 창백 · 어지럼 · 손발 저림'],['혈어 — 혈이 막혀 고임',BC,'찌르고 고정된 통증 · 덩어리 · 자줏빛 혀'],['기와 혈은 함께 움직인다',UC[1],'']];
    PN.forEach(([ti,cc,sy],i)=>{const r1=i<4,x0=r1?20+i*232:20+(i-4)*310,y0=r1?28:282,w=r1?222:300,h=r1?232:228,cx=x0+w/2,cy=r1?y0+104:y0+98,on=fin(t,.5+i*1.5,.5);
      al(c,.25+.75*on,()=>KB_card(c,x0,y0,w,h,cc,on));
      if(on<=0)return;
      al(c,on,()=>{T(c,ti,x0+14,y0+24,{size:15.5,w:600,color:cc});if(sy)para(c,sy,x0+14,y0+(r1?182:174),w-28,18,{size:12.5,color:C.muted});
        if(i===0||i===4){const lx=x0+14,a=cx-56,b=x0+w-14;
          T(c,'정상',lx,cy-26,{size:12.5,color:C.muted});KB_pipe(c,a,b,cy-26,cc,10);flow(c,[[a+4,cy-26],[b-4,cy-26]],t,cc,6,4.5,.5);
          T(c,i?'혈허':'기허',lx,cy+22,{size:12.5,w:600,color:cc});KB_pipe(c,a,b,cy+22,cc,i?5:10);flow(c,[[a+4,cy+22],[b-4,cy+22]],t,ra(cc,i?.45:.55),i?3:2,i?2.5:3.5,i?.5:.18);}
        else if(i===1){const a=x0+18,b=x0+w-18;KB_pipe(c,a,cx-14,cy,cc);KB_pipe(c,cx+14,b,cy,cc);poly(c,[[cx-14,cy-11],[cx,cy-3],[cx+14,cy-11]],ra(cc,.6),1.5);poly(c,[[cx-14,cy+11],[cx,cy+3],[cx+14,cy+11]],ra(cc,.6),1.5);
          for(let k=0;k<5;k++){const q=((t*.5+k/5)%1);dot(c,lerp(a+6,cx-26,q),cy,4,cc);}
          for(let k=0;k<7;k++)dot(c,cx-22-(k%3)*8+Math.sin(t*7+k)*1.5,cy-6+Math.floor(k/3)*6,3.8,cc);
          dot(c,cx-26,cy,24+3*Math.sin(t*3),null,{stroke:ra('#FF9A4D',.7),lw:1.5,dash:[3,3]});K(c,'막혀서 부풂',cx-26,cy-40,{size:12,color:'#FF9A4D'});
          dot(c,lerp(cx+20,b-6,(t*.15)%1),cy,3.5,ra(cc,.6));}
        else if(i===2){poly(c,[[cx-11,cy-56],[cx-11,cy+56]],ra(cc,.45),1.5);poly(c,[[cx+11,cy-56],[cx+11,cy+56]],ra(cc,.45),1.5);
          for(let k=0;k<4;k++){const q=((t*.7+k/4)%1);dot(c,cx,cy+50-q*100,4.5,'#FF9A4D');}
          arw(c,cx-40,cy-40,cx-40,cy+40,C.dim,2,9);K(c,'원래',cx-72,cy-8,{size:12,color:C.dim});K(c,'아래로',cx-72,cy+10,{size:12,color:C.dim});
          arw(c,cx+38,cy+40,cx+38,cy-40,'#FF9A4D',2.5,10);K(c,'거슬러',cx+74,cy-8,{size:12,color:'#FF9A4D'});K(c,'오름',cx+74,cy+10,{size:12,color:'#FF9A4D'});}
        else if(i===3){const sag=ease(seg(t,5.6,7.4)),oy=lerp(cy-12,cy+28,sag);
          poly(c,[[cx-50,cy-58],[cx+50,cy-58]],C.dim,2);
          poly(c,[[cx-30,cy-58],[cx-22,oy-14]],ra(cc,1-.7*sag),3-1.8*sag);poly(c,[[cx+30,cy-58],[cx+22,oy-14]],ra(cc,1-.7*sag),3-1.8*sag);
          c.save();c.beginPath();c.ellipse(cx,oy,34,17,0,0,TAU);c.fillStyle=ra('#F4B544',.25);c.fill();c.strokeStyle='#F4B544';c.lineWidth=2;c.stroke();c.restore();
          K(c,'위',cx,oy+1,{size:13,w:600});
          al(c,sag,()=>{c.save();c.setLineDash([4,4]);c.beginPath();c.ellipse(cx,cy-12,34,17,0,0,TAU);c.strokeStyle=C.dim;c.lineWidth=1.5;c.stroke();c.restore();K(c,'원래 자리',cx,cy-12,{size:11.5,color:C.dim});});
          al(c,sag,()=>{for(let k=0;k<3;k++){const q=((t*.8+k/3)%1);dot(c,cx-60+k*6,cy-30+q*70,3.5,cc,{alpha:1-q});}arw(c,cx+60,cy-20,cx+60,cy+40,ra(cc,.7),2,8);});}
        else if(i===5){const a=x0+18,b=x0+w-18;KB_pipe(c,a,b,cy,cc);
          for(let k=0;k<5;k++){const q=((t*.5+k/5)%1);dot(c,lerp(a+6,cx-30,q),cy,4,cc);}
          for(let k=0;k<9;k++)dot(c,cx-18+(k%3)*12,cy-8+Math.floor(k/3)*8,5,'#6B2F7A');
          const sp=(a2,r)=>[cx+Math.cos(a2)*r,cy-44+Math.sin(a2)*r],S2=[];for(let k=0;k<=10;k++)S2.push(sp(k/10*TAU,k%2?6:15));poly(c,S2,'#FF9A4D',2,{fill:ra('#FF9A4D',.3)});
          T(c,'찌르는 통증 · 자리 고정',cx+24,cy-44,{size:12,color:'#FF9A4D'});}
        else if(i===6){K(c,'기는 혈의 장수, 혈은 기의 어머니',cx,y0+50,{size:12.5,color:C.muted});
          [['기 막힘','혈 막힘','기체혈어'],['기 약함','피가 샘','기불섭혈'],['피를 잃음','기도 빠짐','기수혈탈']].forEach(([a,b,nm],j)=>{const yy=y0+92+j*48,o2=fin(t,9.8+j*.8,.4);
            al(c,o2,()=>{pill(c,a,x0+52,yy,QC,1,13);arw(c,x0+97,yy,x0+114,yy,ra(KB_W,.7),1.8,7);pill(c,b,x0+160,yy,BC,1,13);T(c,nm,x0+212,yy,{size:13,w:600,color:UC[1]});});});}
      });});
  }});

/* ───────── 9장 ① 설진 ───────── */
const KB_TB=[['담백','허 · 한','#F0CFCF'],['담홍','정상','#E59AA6'],['홍','열','#E0566A'],['강','열이 깊음','#B3243A'],['자','어혈','#8E5A9E']];
const KB_TC=[['얇은 백태','정상 · 초기',{coat:.45}],['두꺼운 태','깊음 · 담습',{coat:.9,thick:1}],['황태','열',{coat:.8,coatCol:'#E6C35C'}],['니태','습 · 담',{coat:.75,coatCol:'#EFE8C8',thick:1,greasy:1}],['박락','위음 부족',{coat:.8,peel:1}]];
const KB_TS=[['잇자국','비허 · 습',{body:'#EBC0C4',coat:.5,teeth:1}],['갈라짐','음허 · 열',{body:'#D8485E',crack:1}],['멍 같은 점','어혈',{body:'#B87090',spots:1,coat:.3}]];
S.push({u:2,ch:'사진 — 네 가지 진찰',title:'설진 — 혀의 자리, 혀의 몸, 혀의 태',file:'ch09.html',
  sub:'한의학은 혀를 자리(어느 장부를 보나), 설질(혀의 몸 — 색과 모양), 설태(혀 위에 낀 층 — 색과 두께)로 나눠 봅니다. 대체로 설질은 기혈과 장부의 허실을, 설태는 사기의 성질과 깊이를 보여 준다고 봅니다.',
  fx:[{w:1,f:'혀의 자리',n:'끝 — 심 · 폐 · 가운데 — 비 · 위 · 양옆 — 간 · 담 · 뿌리 — 신'},{w:1,f:'설질 색',n:'담백 허 · 한 · 담홍 정상 · 홍 열 · 강 열이 깊음 · 자 어혈'},{w:1,f:'설태',n:'흰 태 표 · 한 · 누런 태 열 · 두꺼움 깊음 · 끈적 습 · 담'},{w:1,f:'정상 혀',n:'담홍설 박백태 — 연분홍 혀에 얇고 흰 태'}],
  pts:['먼저 <em>설질</em>(정기 · 기혈)을, 다음에 <em>설태</em>(사기)를 봅니다.',
    '1장의 비기허 환자는 <em>크고 희며 잇자국 있는 혀</em>였습니다 — 비허 · 습의 신호입니다.',
    '함정: 커피 · 사탕 · 약은 태를 물들입니다(염태). 혀만 보고 판단하지 않고 <em>맥 · 문진과 맞춥니다</em>.'],
  dur:17,still:16,
  draw(c,t){
    const cx=240,top=78,w=270,h=380,col=UC[2];
    let o={body:'#E59AA6',coat:.45},ph='',hi=-1;
    if(t>=5.6&&t<9.1){hi=Math.min(4,Math.floor((t-5.6)/.7));o={body:KB_TB[hi][2],coat:.35};ph='b';}
    else if(t>=9.4&&t<12.65){hi=Math.min(4,Math.floor((t-9.4)/.65));o=Object.assign({body:'#E59AA6'},KB_TC[hi][2]);ph='c';}
    else if(t>=12.9&&t<14.7){hi=Math.min(2,Math.floor((t-12.9)/.6));o=Object.assign({},KB_TS[hi][2]);ph='s';}
    KB_tongue(c,cx,top,w,h,Object.assign({alpha:fin(t,.2,.6)},o));
    // 자리 나누기
    al(c,fin(t,.6,.5),()=>{poly(c,[[cx-118,top+112],[cx+118,top+112]],'rgba(20,10,20,.45)',1.5,{dash:[5,5]});poly(c,[[cx-96,top+h-104],[cx+96,top+h-104]],'rgba(20,10,20,.45)',1.5,{dash:[5,5]});
      poly(c,[[cx-58,top+118],[cx-58,top+h-110]],'rgba(20,10,20,.45)',1.5,{dash:[5,5]});poly(c,[[cx+58,top+118],[cx+58,top+h-110]],'rgba(20,10,20,.45)',1.5,{dash:[5,5]});});
    const lab=(s,x,y,on)=>al(c,on,()=>{const ww=kw(c,s,13,600)+18;rr(c,x-ww/2,y-13,ww,26,8,'rgba(14,27,42,.85)',col,1.2);K(c,s,x,y,{size:13,w:600});});
    lab('뿌리 · 신',cx,top+62,fin(t,.8,.4));lab('가운데 · 비위',cx,top+h*.5,fin(t,1.8,.4));lab('옆 · 간담',cx-90,top+h*.5,fin(t,2.8,.4));lab('옆 · 간담',cx+90,top+h*.5,fin(t,2.8,.4));lab('끝 · 심폐',cx,top+h-48,fin(t,3.8,.4));
    // 오른쪽: 설질 · 설태 · 모양
    const XS=[520,605,690,775,860];
    al(c,fin(t,5.2,.5),()=>{T(c,'설질 — 혀의 몸 색',478,46,{size:15,w:600,color:col});
      KB_TB.forEach(([n,m,cc],i)=>{const on=ph==='b'&&hi===i;box(c,XS[i]-30,72,60,36,9,cc,on?KB_W:'rgba(0,0,0,.3)',on?2.6:1,on?{glow:12}:{});K(c,n,XS[i],128,{size:13.5,w:600});K(c,m,XS[i],148,{size:12,color:C.muted});});});
    al(c,fin(t,9.1,.5),()=>{T(c,'설태 — 혀 위에 낀 층',478,186,{size:15,w:600,color:col});
      KB_TC.forEach(([n,m,oo],i)=>{const on=ph==='c'&&hi===i;KB_tongue(c,XS[i],208,44,56,Object.assign({body:'#E59AA6'},oo));if(on)dot(c,XS[i],236,34,null,{stroke:KB_W,lw:2,glow:10});K(c,n,XS[i],282,{size:13.5,w:600});K(c,m,XS[i],302,{size:12,color:C.muted});});});
    al(c,fin(t,12.7,.5),()=>{T(c,'모양',478,340,{size:15,w:600,color:col});
      KB_TS.forEach(([n,m,oo],i)=>{const x=[560,700,840][i],on=ph==='s'&&hi===i;KB_tongue(c,x,360,52,64,oo);if(on)dot(c,x,392,40,null,{stroke:KB_W,lw:2,glow:10});K(c,n,x,442,{size:13.5,w:600});K(c,m,x,462,{size:12,color:C.muted});});});
    al(c,fin(t,14.9,.5),()=>K(c,'정상: 연분홍 혀 + 얇고 흰 태(담홍설 박백태) — 혀만으로 끝내지 않고 맥 · 문진과 맞춘다',480,510,{size:14,w:600}));
  }});

/* ───────── 9장 ② 맥진 ───────── */
const KB_MJ=[['환자의 왼손',40,[['심','','#FF7A8A'],['간','(담)','#7BE07F'],['신','신음','#4FD1E8']]],['환자의 오른손',400,[['폐','','#E6EDF5'],['비','(위)','#F4B544'],['신','신양 · 명문','#4FD1E8']]]];
S.push({u:2,ch:'사진 — 네 가지 진찰',title:'맥진 — 촌 · 관 · 척과 좌우 배속',file:'ch09.html',
  sub:'맥은 손목 엄지 쪽의 요골 동맥에서 짚습니다. 손목 엄지 쪽 튀어나온 뼈 안쪽에 가운뎃손가락(관)을 먼저 놓고, 손 쪽에 검지(촌), 팔꿈치 쪽에 약지(척)를 놓습니다. 세 자리를 가볍게 · 중간 · 세게 눌러 가며 느끼고, 자리마다 장부를 짝지어 봅니다.',
  fx:[{w:1,f:'관 → 촌 → 척',n:'튀어나온 뼈 안쪽 가운뎃손가락 · 손 쪽 검지 · 팔꿈치 쪽 약지'},{w:1,f:'왼손',n:'촌 심 · 관 간(담) · 척 신(신음)'},{w:1,f:'오른손',n:'촌 폐 · 관 비(위) · 척 신(신양 · 명문)'},{w:1,f:'세 깊이',n:'부(가볍게) · 중 · 침(세게) — 세 자리 × 세 깊이'}],
  pts:['자리 잡기의 기준은 <em>관</em>입니다 — 손목 엄지 쪽에 튀어나온 뼈(요골 경상돌기) 안쪽.',
    '왼손은 <em>심 · 간 · 신</em>, 오른손은 <em>폐 · 비 · 명문</em> — 오장 배속은 오늘날 교과서에서 가장 널리 쓰는 것입니다.',
    '함정: 육부의 배속은 책마다 조금씩 다르고, 맥 하나로 병명을 맞히는 것이 아닙니다(사진합참).'],
  dur:17,still:16,
  draw(c,t){
    const col=UC[2],g=ra(KB_W,.06),s=ra(KB_W,.35),AY=92;
    // 손바닥이 위로 향한 팔: 왼쪽이 손, 오른쪽이 팔꿈치, 위쪽이 엄지 쪽
    al(c,fin(t,.3,.5),()=>{
      rr(c,342,58,540,104,46,g,s,1.5);rr(c,160,52,196,118,40,g,s,1.5);
      [[64,62],[90,84],[116,80],[142,66]].forEach(([y,L])=>rr(c,164-L,y,L+8,22,11,ra(KB_W,.05),ra(KB_W,.3),1.2));
      rr(c,232,24,96,30,15,ra(KB_W,.05),ra(KB_W,.3),1.2);
      poly(c,[[350,90],[350,130]],ra(KB_W,.25),1.2,{dash:[3,3]});
      const P=[];for(let x=360;x<=870;x+=3){const xp=870-((t*600)%720);P.push([x,AY-7*Math.exp(-Math.pow((x-xp)/26,2))]);}poly(c,P,'#FF6B7A',3);
      T(c,'팔꿈치 쪽 →',878,190,{size:12.5,color:C.dim,align:'right'});T(c,'손목 주름',350,190,{size:12.5,color:C.dim,align:'center'});});
    al(c,fin(t,1.4,.5),()=>{c.save();c.beginPath();c.arc(445,60,14,Math.PI,0);c.strokeStyle='#F4B544';c.lineWidth=2.5;c.stroke();c.restore();
      poly(c,[[458,48],[476,36]],ra('#F4B544',.7),1.2);T(c,'손목 엄지 쪽 튀어나온 뼈(요골 경상돌기)',480,32,{size:13,color:'#F4B544'});});
    [['관','가운뎃손가락',445,2.6],['촌','검지',385,3.4],['척','약지',505,4.2]].forEach(([n,f,x,ta])=>al(c,fin(t,ta,.5),()=>{
      dot(c,x,AY,22,ra(col,.18),{stroke:col,lw:2.2});K(c,n,x,206,{size:17,w:700,color:col});K(c,f,x,228,{size:12.5,color:C.muted});}));
    // 아래: 좌우 배속
    KB_MJ.forEach(([hd,x0,cells],j)=>{const on=fin(t,8+j*1.6,.5);
      al(c,on,()=>{T(c,hd,x0,262,{size:15,w:600,color:col});
        cells.forEach(([org,sb,oc],k)=>{const x=x0+k*112;KB_card(c,x,280,104,96,oc,1);K(c,['촌','관','척'][k],x+52,298,{size:13,color:C.muted});K(c,org,x+52,330,{size:22,w:700,color:oc});if(sb)K(c,sb,x+52,358,{size:12,color:C.muted});});});});
    al(c,fin(t,12.4,.5),()=>T(c,'육부 배속은 책마다 조금씩 다르다',400,398,{size:12.5,color:C.dim}));
    // 오른쪽 아래: 누르는 깊이
    const GX=850,lv=Math.floor((t*.8)%3),dep=[0,28,56][lv];
    al(c,fin(t,5.4,.5),()=>{K(c,'누르는 깊이',GX,246,{size:14,w:600,color:col});
      poly(c,[[790,300],[910,300]],ra('#E59AA6',.8),2);poly(c,[[790,404],[910,404]],C.dim,3);K(c,'뼈',GX,418,{size:11.5,color:C.dim});
      c.save();c.beginPath();c.ellipse(GX,340,14+lv*3,Math.max(5,14-lv*4),0,0,TAU);c.fillStyle=ra('#FF6B7A',.35);c.fill();c.strokeStyle='#FF6B7A';c.lineWidth=2;c.stroke();c.restore();
      rr(c,GX-16,266+dep,32,34,12,ra(KB_W,.15),KB_W,1.5);
      ['부','중','침'].forEach((s2,i)=>{const y=300+i*28;poly(c,[[796,y],[804,y]],i===lv?col:C.dim,2);T(c,s2,786,y,{size:13,w:i===lv?700:500,color:i===lv?col:C.dim,align:'right'});});
      K(c,'부 가볍게 · 중 중간 · 침 세게',GX,440,{size:12,color:C.muted});});
    al(c,fin(t,11.2,.6),()=>K(c,'세 자리 × 세 깊이(부 · 중 · 침)를 차례로 느낀다 — 삼부구후',390,470,{size:14.5,w:600}));
  }});

/* ───────── 9장 ③ 대표 맥 여덟 ───────── */
const KB_MB=[
  ['① 부맥 · 침맥 — 어느 깊이에서 잡히나',[['부맥','→ 표증','#F4B544'],['침맥','→ 리증','#6EA8FF']],'살짝 대도 잡힘(부) / 세게 눌러야 잡힘(침)'],
  ['② 지맥 · 삭맥 — 빠르기',[['지맥','→ 한증','#6EA8FF'],['삭맥','→ 열증','#FF7A8A']],'정상은 한 호흡에 네다섯 번 — 빠르기는 시계로 잴 수 있다'],
  ['③ 허맥 · 실맥 — 힘',[['허맥','→ 허증','#91A5BA'],['실맥','→ 실증','#FF7A8A']],'세 자리 모두 힘없이 빈 듯(허) / 힘 있게(실)'],
  ['④ 현맥 · 활맥 — 모양',[['현맥','→ 간담 · 통증','#7BE07F'],['활맥','→ 담음 · 체함',KB_W]],'팽팽한 거문고 줄(현) / 쟁반 위를 구르는 구슬(활)']];
S.push({u:2,ch:'사진 — 네 가지 진찰',title:'대표 맥 여덟 — 부침 · 지삭 · 허실 · 현활',file:'ch09.html',
  sub:'대표 맥은 짝으로 외우면 쉽습니다. 깊이(부 · 침), 빠르기(지 · 삭), 힘(허 · 실), 모양(현 · 활)의 네 축입니다. 부침은 병의 자리(표 · 리), 지삭은 한열, 허실은 정기와 사기를 가리킨다고 봅니다.',
  fx:[{w:1,f:'부 · 침',n:'가볍게 잡힘 → 표증 / 세게 눌러야 → 리증'},{w:1,f:'지 · 삭',n:'한 호흡 네 번 미만 → 한증 / 다섯 번 넘음 → 열증'},{w:1,f:'허 · 실',n:'힘없음 → 허증 / 힘 있음 → 실증'},{w:1,f:'현 · 활',n:'팽팽한 줄 → 간담 · 통증 / 구르는 구슬 → 담음 · 체함'}],
  pts:['맥은 <em>네 축의 짝</em>으로 봅니다: 깊이 · 빠르기 · 힘 · 모양.',
    '지 · 삭은 맥박수와 같아 잴 수 있지만, <em>현 · 활 같은 느낌의 맥</em>은 한의사마다 판단이 갈리기 쉽습니다.',
    '함정: 활맥은 임신 중에는 <em>정상</em>으로도 봅니다. 맥 하나로 결론 내리지 않습니다.'],
  dur:17,still:16,
  draw(c,t){
    KB_MB.forEach(([ti,rows,cap],i)=>{const x0=i%2?490:20,y0=i<2?28:280,ta=.5+i*3.4,on=fin(t,ta,.5),xa=x0+124,xb=x0+432;
      al(c,.25+.75*on,()=>KB_card(c,x0,y0,450,232,UC[2],on));
      if(on<=0)return;
      al(c,on,()=>{T(c,ti,x0+16,y0+22,{size:15.5,w:600,color:UC[2]});K(c,cap,x0+225,y0+212,{size:12.5,color:C.muted});});
      rows.forEach(([nm,mn,cc],r)=>{const y=y0+(i===0?84:88)+r*(i===0?78:72),rv=seg(t,ta+.3+r*1,ta+1.3+r*1);if(rv<=0)return;
        T(c,nm,x0+16,y-9,{size:15,w:700,color:cc});T(c,mn,x0+16,y+11,{size:12.5,color:C.muted});
        const mv=(t*.9)%1,dx=xa+mv*(xb-xa);
        if(i===0){['부','중','침'].forEach((s,l)=>{const ly=y-24+l*24;poly(c,[[xa+14,ly],[xb,ly]],C.line,1,{dash:[2,4]});T(c,s,xa,ly,{size:11.5,color:C.dim});});
          const ly=r===0?y-24:y+24;KB_wave(c,xa+14,xb,ly,14,78,'n',cc,2.5,rv);}
        else if(i===1){const per=r===0?(xb-xa)/3:(xb-xa)/6;poly(c,[[xa,y-34],[xa,y-38],[xb,y-38],[xb,y-34]],ra(KB_W,.4),1.2);
          K(c,r===0?'한 호흡에 3번':'한 호흡에 6번',(xa+xb)/2,y-48+(r===0?0:4),{size:12,color:cc});KB_wave(c,xa,xb,y+14,24,per,'n',cc,2.5,rv);}
        else if(i===2)KB_wave(c,xa,xb,y+12,r===0?7:26,78,'n',cc,r===0?1.6:3.4,rv);
        else KB_wave(c,xa,xb,y+12,22,90,r===0?'x':'h',cc,2.6,rv);
        if(rv>=1&&i>0){const per=i===1?(r===0?(xb-xa)/3:(xb-xa)/6):i===2?78:90,amp=i===1?24:i===2?(r===0?7:26):22,k=i===3?(r===0?'x':'h'):'n',yc=i===1?y+14:y+12;
          dot(c,dx,yc-amp*KB_beat((((dx-xa)/per)%1+1)%1,k),4,KB_W,{glow:8});}});});
  }});
