/* 국어 문학(06~10장) 보탠 장면 — 최상위 이름은 KC_ 로 시작한다. 도구(KC, ra, fin, win, rr, K, kw, mark, hiText, arw, chk, crs, smooth, upto, along, fig, thought)는 첫 파일(korean-scenes.js)에 있다.
   그림 속 시구·문장은 노트(content/ko-2.mjs)의 학습용 예이다. 작품은 이름과 특징만 쓴다. */
function KC_bird(c,x,y,s,col,fl,dir=1){c.save();c.translate(x,y);c.scale(dir*s,s); // 작은 새: fl = 날갯짓(-1~1)
  c.beginPath();c.ellipse(0,0,15,9,0,0,TAU);c.fillStyle=col;c.fill();dot(c,12,-7,6,col);
  poly(c,[[17,-8],[25,-6],[17,-4]],null,0,{fill:'#F4B544',close:true});dot(c,13,-8,1.6,'#09131F');
  poly(c,[[-4,-3],[4,-3],[-2,-3-14*fl]],null,0,{fill:col,close:true});poly(c,[[-13,0],[-24,-5],[-22,4]],null,0,{fill:col,close:true});c.restore();}
function KC_part(P,k){const L=[];let tot=0;for(let i=1;i<P.length;i++){const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);L.push(d);tot+=d;} // 꺾은선 P 의 앞쪽 k(0~1)만큼
  let q=clamp(k)*tot;const o=[P[0]];for(let i=0;i<L.length;i++){if(q>=L[i]){o.push(P[i+1]);q-=L[i];}else{const u=q/L[i];o.push([lerp(P[i][0],P[i+1][0],u),lerp(P[i][1],P[i+1][1],u)]);break;}}return o;}
function KC_house(c,x,y,s,col){box(c,x-12*s,y-16*s,24*s,16*s,2,col);poly(c,[[x-16*s,y-16*s],[x,y-28*s],[x+16*s,y-16*s]],null,0,{fill:col,close:true});}

/* ───────── Ⅰ-6 감정이입과 객관적 상관물 ───────── */
S.push({u:0,ch:'감정이입',title:'감정이입과 객관적 상관물',file:'06-poetry.html',
  sub:'정서를 사물에 실어 불러오는 것이 객관적 상관물이고, 그 사물이 화자와 같은 감정을 가진 것처럼 그리면 감정이입입니다.',
  fx:[{w:1,f:'객관적 상관물 ⊃ 감정이입',n:'감정이입이면 객관적 상관물, 거꾸로는 늘 아님'},
      {w:1,f:'같은 감정을 옮김 → 감정이입',n:'임 떠난 밤, 저 새도 밤새 운다'},
      {w:1,f:'반대 처지로 맞세움 → 대비',n:'짝지어 나는 새를 보니 나는 더 외롭다'}],
  pts:['기준은 하나입니다. <em>대상이 화자와 같은 감정을 가진 것처럼</em> 그려졌는가.',
       '왜 쓰는가: ‘슬프다’고 말하는 대신 사물에 실으면 → 독자가 그 사물을 보며 정서를 스스로 느낌 → 절제되면서도 구체적.',
       '단골 오답: 화자와 처지가 반대인 대상(짝지은 새, 즐거운 꽃)을 ‘감정을 이입했다’고 하는 선지.',
       '의인과는 다른 축입니다. ‘웃는 꽃’은 의인이지만 화자가 슬프면 감정이입이 아니라 대비입니다.'],
  dur:16,still:13.5,
  draw(c,t){
    const col=KC[0],SAD='#6EA8FF',JOY='#F4B544';
    // 왼쪽: 감정이입
    const aL=fin(t,.2);rr(c,30,56,430,322,16,'#0E1B2A',C.line,1.4,aL);
    K(c,'감정이입',245,82,{size:17,w:700,color:col,alpha:aL});
    K(c,'임 떠난 밤, 저 새도 밤새 운다',245,116,{size:18,alpha:aL});
    const P=[140,336],B=[360,226],flow=seg(t,1,3.6),tint=ease(seg(t,1.8,3.8));
    c.save();c.globalAlpha*=aL;
    dot(c,P[0],P[1]-118*.78,46,ra(SAD,.12+.1*tint));
    fig(c,P[0],P[1],'#9FB3C8',.78);
    poly(c,[[300,236],[420,236]],'#6B5A45',4);KC_bird(c,B[0],B[1],1.1,`rgb(${Math.round(lerp(170,110,tint))},${Math.round(lerp(182,168,tint))},${Math.round(lerp(196,255,tint))})`,.3*Math.sin(t*3));
    c.restore();
    const CV=smooth([[P[0]+20,P[1]-130],[240,170],[330,200],[B[0]-14,B[1]-4]],10);
    if(flow>0&&flow<1)for(let j=0;j<5;j++){const s=clamp(flow*1.3-j*.08);if(s>0&&s<1){const q=along(CV,s);dot(c,q[0],q[1],5,SAD,{glow:10});}}
    if(t>3.8)for(let j=0;j<3;j++){const s=((t-3.8)*.7+j/3)%1;c.save();c.globalAlpha*=(1-s)*aL;c.beginPath();c.arc(B[0]+26,B[1]-8,10+s*30,-.7,.5);c.strokeStyle=SAD;c.lineWidth=2;c.stroke();c.restore();}
    K(c,'화자의 슬픔 → 새에게 옮김',245,352,{size:16,w:600,color:SAD,alpha:fin(t,4)});
    // 오른쪽: 대비
    const aR=fin(t,5);rr(c,500,56,430,322,16,'#0E1B2A',C.line,1.4,aR);
    K(c,'대비 (감정이입 ✕)',715,82,{size:17,w:700,color:KC[1],alpha:aR});
    K(c,'짝지어 나는 새를 보니 나는 더 외롭다',715,116,{size:18,alpha:aR});
    const Q=[600,336],lone=ease(seg(t,6.4,9.4));
    c.save();c.globalAlpha*=aR;
    dot(c,Q[0],Q[1]-118*.78,30+30*lone,ra('#9FB3C8',.08+.12*lone),{stroke:ra('#9FB3C8',.25),lw:1.5});
    fig(c,Q[0],Q[1],'#9FB3C8',.78);
    const ph=t*1.6;[0,Math.PI].forEach(o=>{const a=ph+o;KC_bird(c,810+Math.cos(a)*58,214+Math.sin(a)*24,.9,JOY,Math.sin(t*9+o),Math.sin(a)>0?-1:1);});
    c.restore();
    const ca=fin(t,6.4);arw(c,760,262,640,262,KC[1],2,9,ca);arw(c,640,262,760,262,KC[1],2,9,ca);
    K(c,'반대 처지',700,284,{size:14,color:C.muted,alpha:ca});
    K(c,'반대 처지가 외로움을 키움',715,352,{size:16,w:600,color:KC[1],alpha:fin(t,9.4)});
    // 아래: 포함 관계
    const sa=fin(t,10.8,.7);c.save();c.globalAlpha*=sa;
    c.beginPath();c.ellipse(480,456,330,58,0,0,TAU);c.fillStyle=ra(KC[1],.07);c.fill();c.strokeStyle=ra(KC[1],.6);c.lineWidth=1.6;c.stroke();
    c.beginPath();c.ellipse(300,456,130,38,0,0,TAU);c.fillStyle=ra(SAD,.16);c.fill();c.strokeStyle=SAD;c.lineWidth=2;c.stroke();c.restore();
    K(c,'감정이입',300,446,{size:18,w:700,color:SAD,alpha:sa});K(c,'같은 감정을 옮김',300,470,{size:14,color:C.muted,alpha:sa});
    K(c,'객관적 상관물',640,446,{size:18,w:700,color:KC[1],alpha:sa});K(c,'정서를 불러오는 사물 전체',640,470,{size:14,color:C.muted,alpha:sa});
  }});

/* ───────── Ⅱ-4 액자식 구성 ───────── */
S.push({u:1,ch:'액자식 구성',title:'액자식 구성 — 밖 이야기와 안 이야기',file:'07-novel.html',
  sub:'바깥 이야기의 인물이 들은 사연을 전하면 그것이 안 이야기가 되고, 층마다 서술자가 다를 수 있습니다.',
  fx:[{w:1,f:'외화(바깥 이야기) ⊃ 내화(안 이야기)',n:'바깥이 액자처럼 안을 둘러쌈'},
      {w:1,f:'효과: 신빙성 · 거리',n:'직접 들은 이야기라 그럴듯함 + 바깥 인물의 반응으로 안 이야기를 평가'},
      {w:1,f:'회상 ≠ 액자',n:'한 인물이 제 과거를 떠올리면 회상, 바깥 이야기가 따로 서 있으면 액자'}],
  pts:['층마다 <em>서술자</em>를 적습니다. 바깥의 ‘나’와 안 이야기의 ‘나’는 다른 사람일 수 있습니다.',
       '‘작품 전체가 하나의 시점’이라는 선지는 층을 나누어 다시 봅니다.',
       '마지막에 바깥으로 돌아온 장면은 사연을 들은 인물의 반응 — 안 이야기의 의미를 비추는 자리입니다.',
       '김동인의 배따라기: 바깥의 ‘나’가 뱃사람에게 그의 지난 사연을 듣는 액자식 구성의 예.'],
  dur:16,still:7,
  draw(c,t){
    const col=KC[1],oa=fin(t,.2,.6);
    rr(c,40,52,880,370,18,ra(col,.04),ra(col,.7),2.2,oa);
    T(c,'바깥 이야기 (외화)',62,76,{size:16,w:700,color:col,alpha:oa});
    T(c,'서술자: 바깥의 ‘나’',898,76,{size:14,color:C.muted,align:'right',alpha:oa});
    const back=ease(seg(t,9.6,10.6)),ia=ease(seg(t,1.6,2.6)),dimIn=lerp(1,.35,back);
    // 바깥의 두 사람: 나 · 사공
    c.save();c.globalAlpha*=oa;
    poly(c,[[60,392],[300,392]],C.dim,2);
    fig(c,110,392,'#9FB3C8',.62);fig(c,200,392,'#C9B79C',.66);c.restore();
    K(c,'나',110,408,{size:14,color:C.muted,alpha:oa});K(c,'사공',200,408,{size:14,color:C.muted,alpha:oa});
    // 사공이 이야기를 꺼냄 → 안 이야기 틀이 열린다
    const sp=seg(t,1.2,2.2);if(sp>0&&t<10){const x=lerp(222,330,sp),y=lerp(300,250,sp);c.save();c.globalAlpha*=fin(t,1.2,.3)*(1-back);poly(c,[[222,300],[x,y]],col,2,{dash:[4,5]});c.restore();}
    if(ia>0){
      const X0=lerp(230,330,ia),Y0=lerp(290,104,ia),W=lerp(20,560,ia),H=lerp(14,276,ia);
      c.save();c.globalAlpha*=dimIn;
      rr(c,X0,Y0,W,H,14,'#091420',KC[3],2,ia);
      c.beginPath();c.roundRect(X0+2,Y0+2,Math.max(0,W-4),Math.max(0,H-4),12);c.clip();c.globalAlpha*=ia;
      T(c,'안 이야기 (내화)',X0+20,Y0+24,{size:16,w:700,color:KC[3]});
      T(c,'서술자: 사공 자신',X0+W-20,Y0+24,{size:14,color:C.muted,align:'right'});
      const wy=Y0+H-58;box(c,X0,wy,W,58,0,'rgba(79,209,232,.12)');for(let j=0;j<3;j++)wavy(c,X0+40+j*170,wy+20+j*10,X0+150+j*170,wy+20+j*10,'rgba(79,209,232,.35)',22,3,t*3+j,1.5);
      box(c,X0,wy-6,150,6,2,'#6B5A45');
      fig(c,X0+80,wy-6,'#C9B79C',.6);K(c,'젊은 날의 사공',X0+80,wy-104,{size:13,color:C.muted});
      const go=ease(seg(t,4,8)),bx=X0+200+go*260,by=wy+6+Math.sin(t*2)*2;
      poly(c,[[bx-40,by],[bx+40,by],[bx+28,by+16],[bx-28,by+16]],null,0,{fill:'#8A6A4A',close:true});
      fig(c,bx,by,'#E6EDF5',.5);K(c,'동생',bx,by-80,{size:13,color:C.text});
      c.restore();}
    // 다시 바깥: 사공이 강 쪽을 오래 본다
    if(back>0){c.save();c.globalAlpha*=back;poly(c,[[214,322],[400,250]],col,1.5,{dash:[3,5]});c.restore();}
    const ph=t<2.6?0:t<9.6?1:2,cap=['① 바깥: ‘나’가 나루터에서 사공을 만난다','② 안: 사공이 들려준 젊은 날의 사연','③ 다시 바깥: 사연을 마친 사공의 침묵, 그것을 본 ‘나’'];
    const pa=ph===0?win(t,.3,2.6):ph===1?win(t,2.6,9.6):fin(t,9.6,.4);
    K(c,cap[ph],480,462,{size:18,w:600,color:ph===1?KC[3]:col,alpha:pa});
    K(c,'바깥이 안을 감싸 → 직접 들은 이야기라 그럴듯함 · 바깥 인물의 반응으로 안 이야기를 비춤',480,500,{size:15,color:C.muted,alpha:fin(t,3)});
  }});

/* ───────── Ⅲ-5 선경후정 ───────── */
const KC_SG=[['물가 갈대는 희게 흔들리고',0],['앞산 단풍은 붉게 타오른다',0],['올가을도 이렇게 저무는데',1],['어느 날에야 고향에 돌아갈까',1]];
S.push({u:2,ch:'선경후정',title:'선경후정 — 경치 뒤에 마음',file:'08-classic-poetry.html',
  sub:'앞에서 경치를 그리고 뒤에서 그 경치가 부른 마음을 드러내면, 마음이 경치에서 자라난 것처럼 들립니다.',
  fx:[{w:1,f:'선경(先景) → 후정(後情)',n:'먼저 경치, 뒤에 마음'},
      {w:1,f:'한시 절구: 1·2구 경치 → 3·4구 정서',n:'시조: 초·중장 경치 → 종장 마음'},
      {w:1,f:'고운 경치 ↔ 돌아가지 못하는 처지',n:'경치가 아름다울수록 그리움이 아프다'}],
  pts:['왜 경치를 먼저 두는가: 독자가 그 장면에 함께 선 뒤 마음이 나오면, 그 마음은 경치에서 자라난 것처럼 들립니다.',
       '그림의 네 구는 학습용입니다. 앞 두 구는 흰 갈대와 붉은 단풍, 뒤 두 구는 한 해가 저묾과 귀향의 그리움입니다.',
       '함정: 경치 부분만 보고 ‘가을의 즐거움을 노래한다’고 닫으면 뒤의 그리움을 놓칩니다.',
       '확인: 앞부분이 정말 경치인지, 뒷부분이 정말 화자의 마음인지 나눕니다. 처음부터 마음을 말하면 선경후정이 아닙니다.'],
  dur:15,still:10,
  draw(c,t){
    const col=KC[2],X=40,Y=60,W=470,H=340,dusk=ease(seg(t,4.2,7.4));
    // 그림: 하늘이 저문다
    c.save();c.beginPath();c.roundRect(X,Y,W,H,14);c.clip();
    box(c,X,Y,W,H,0,`rgb(${Math.round(lerp(28,22,dusk))},${Math.round(lerp(54,24,dusk))},${Math.round(lerp(88,44,dusk))})`);
    if(dusk>0)box(c,X,Y+H*.45,W,H*.25,0,ra('#FF9A4D',.18*Math.sin(dusk*Math.PI)));
    const sy=lerp(120,300,dusk);dot(c,410,sy,24,'#FFD48A',{glow:24,gc:'#FF9A4D',alpha:1-.6*dusk});
    const ma=fin(t,1.4,.8);c.save();c.globalAlpha*=ma;
    poly(c,[[X,300],[110,210],[190,250],[280,170],[380,240],[460,200],[X+W,236],[X+W,320],[X,320]],null,0,{fill:'#7A2E2A',close:true});
    for(let i=0;i<14;i++){const x=X+20+i*33,y=262+Math.sin(i*1.7)*22;dot(c,x,y,10,i%3?'#D9534A':'#F07A3A',{alpha:.85});}
    c.restore();
    box(c,X,320,W,80,0,'#16324A');
    const ra0=fin(t,.4,.8);c.save();c.globalAlpha*=ra0;
    for(let i=0;i<22;i++){const x=X+12+i*21,sw=Math.sin(t*2+i*.7)*6;poly(c,[[x,330],[x+sw,296]],'#C8CFD6',2);dot(c,x+sw,294,3.4,'#F2F4F6');}
    c.restore();
    const fa=fin(t,7.6,.6);c.save();c.globalAlpha*=fa;fig(c,130,392,'#9FB3C8',.5);
    KC_house(c,470,150,1,ra('#E6EDF5',.7));poly(c,[[150,318],[300,230],[456,146]],col,1.6,{dash:[4,6]});c.restore();
    K(c,'고향',470,172,{size:14,color:C.text,alpha:fa});
    c.restore();rr(c,X,Y,W,H,14,null,C.line,1.4);
    // 시 네 줄
    const LX=560,LY=[132,176,282,326];
    [['앞 두 구 — 경치(景)',96,0],['뒤 두 구 — 마음(情)',246,1]].forEach(([h,y,g])=>{const a=fin(t,g?4:.3);
      T(c,h,LX,y,{size:15,w:700,color:g?KC[1]:col,alpha:a});
      c.save();c.globalAlpha*=a;poly(c,[[LX-14,y+20],[LX-22,y+20],[LX-22,y+92],[LX-14,y+92]],g?KC[1]:col,2);c.restore();});
    KC_SG.forEach(([s,g],i)=>{const a=fin(t,i<2?.6+i*.8:4.4+(i-2)*1.6);
      if(i===3)mark(c,LX,LY[i],kw(c,s,20),32,ra(KC[1],.22),a*fin(t,7.6));
      T(c,s,LX,LY[i],{size:20,alpha:a,color:g?C.text:'#D8E8D9'});});
    const aa=fin(t,8.6);arw(c,520,230,548,280,col,2.5,10,aa);
    K(c,'경치가 아름다울수록 → 돌아가지 못하는 처지가 더 아프다',480,454,{size:18,w:600,color:col,alpha:fin(t,9)});
    K(c,'경치 부분만 보고 주제를 닫지 않기',480,492,{size:15,color:C.muted,alpha:fin(t,9.4)});
  }});

/* ───────── Ⅳ-5 환몽 구조 ───────── */
const KC_DR=[['벼슬',360],['부귀',470],['여덟 인연',590]];
S.push({u:3,ch:'환몽 구조',title:'환몽 구조 — 꿈에 들어갔다 나오기',file:'09-classic-prose.html',
  sub:'현실에서 꿈으로 들어가 욕망을 다 누려 본 뒤 깨어나면, 그 덧없음을 겪어 본 사람의 깨달음이 남습니다.',
  fx:[{w:1,f:'현실 → 입몽 → 꿈 → 각몽 → 현실',n:'꿈에 드는 것 = 입몽, 깨는 것 = 각몽'},
      {w:1,f:'구운몽(김만중): 성진 → 양소유 → 성진',n:'꿈속 부귀·사랑 → 덧없음 → 불도의 깨달음'},
      {w:1,f:'뿌리: 삼국유사의 조신 설화',n:'꿈속 고생 끝에 욕망의 덧없음을 깨달음'}],
  pts:['왜 꿈을 쓰는가: 꿈에서 욕망을 다 이루게 하므로 → 깨어난 뒤의 깨달음이 빈말이 아니라 <em>겪어 본</em> 깨달음이 됩니다.',
       '꿈속 수십 년이 현실에서는 하룻밤일 수 있습니다. 두 층의 시간과 인물을 섞지 않습니다.',
       '선지마다 그 일이 <em>꿈 층</em>인지 <em>현실 층</em>인지 표시합니다. 양소유와 성진의 스승을 한 장면에 놓으면 오답입니다.',
       '깨어난 뒤 인물의 생각이 꿈 이전과 어떻게 달라졌는지 비교하면 주제가 나옵니다.'],
  dur:16,still:13.6,
  draw(c,t){
    const col=KC[3],TY=118,DY=318,P=[[70,TY],[230,TY],[280,DY],[680,DY],[730,TY],[890,TY]];
    const k=clamp((t-.6)/10.4),q=along(P,k),inDream=q[1]>TY+40,fade=ease(seg(t,9.2,10.6)),wake=fin(t,11.2,.6);
    // 두 층
    [[60,240,TY],[720,900,TY]].forEach(([a,b,y])=>{poly(c,[[a,y],[b,y]],C.text,3,{alpha:fin(t,.2)});});
    K(c,'현실',150,TY+26,{size:16,w:700,color:C.muted,alpha:fin(t,.2)});K(c,'현실',810,TY+26,{size:16,w:700,color:C.muted,alpha:fin(t,.2)});
    c.save();c.globalAlpha*=fin(t,.4);box(c,270,DY-6,420,92,14,ra(col,.08),ra(col,.4),1.4);c.restore();
    K(c,'꿈',480,DY+56,{size:20,font:DISP,w:400,color:col,alpha:fin(t,.4)});
    poly(c,P,ra(col,.35),2,{dash:[5,6],alpha:fin(t,.3)});
    if(k>0)poly(c,KC_part(P,k),col,3.5);
    K(c,'입몽',212,218,{size:15,w:600,color:col,alpha:fin(t,1.6)});K(c,'각몽',748,218,{size:15,w:600,color:col,alpha:fin(t,10)});
    // 꿈속에서 쌓이는 것들 → 덧없음
    KC_DR.forEach(([n,x],i)=>{if(q[0]<x-6)return;const w=kw(c,n,16,600)+26,y=DY-64-(i===1?10:0);
      c.save();c.globalAlpha*=lerp(1,.25,fade);rr(c,x-w/2,y-17,w,34,17,ra('#F4B544',.22),'#F4B544',1.6);K(c,n,x,y,{size:16,w:600});c.restore();
      if(fade>0)crs(c,x+w/2-2,y-16,6,KC[1],fade);});
    K(c,'덧없음',480,DY-130,{size:17,w:700,color:KC[1],alpha:fade});
    // 나그네 점과 이름
    dot(c,q[0],q[1],9,C.text,{glow:16,gc:col});
    const nm=inDream?'양소유':'성진',la=fin(t,.6);
    K(c,nm,q[0],q[1]-28,{size:16,w:700,color:inDream?'#F4B544':C.text,alpha:la});
    if(wake>0){rr(c,800,40,120,36,18,ra(col,.25),col,2,wake);K(c,'깨달음',860,58,{size:16,w:700,alpha:wake});}
    // 시간의 크기 비교
    const ba=fin(t,12);c.save();c.globalAlpha*=ba;
    T(c,'꿈속: 한평생',120,438,{size:15,color:C.muted,align:'right'});box(c,136,430,500,16,8,ra(col,.55));
    T(c,'현실: 하룻밤',120,470,{size:15,color:C.muted,align:'right'});box(c,136,462,26,16,8,C.text);c.restore();
    K(c,'욕망을 다 누려 봄 → 덧없음을 앎 → 현실로 돌아와 깨달음',480,512,{size:17,w:600,color:col,alpha:fin(t,12.4)});
  }});

/* ───────── Ⅳ-6 설(說) ───────── */
const KC_SOL=[['집','새는 재목을 미루면 썩는다',132],['사람','잘못을 미루면 크게 망가진다',252],['나라','해치는 일을 미루면 바로잡기 어렵다',372]];
S.push({u:3,ch:'설',title:'설(說) — 경험에서 이치로',file:'09-classic-prose.html',
  sub:'설은 일상의 경험에서 비슷한 점을 따라 삶과 세상의 이치로 넓혀 가는 글이고, 그 다리가 유추입니다.',
  fx:[{w:1,f:'경험(사물) → 이치(사람 · 세상)',n:'앞은 겪은 일, 뒤는 깨달음'},
      {w:1,f:'유추 = 공통점을 따라 옮기기',n:'새는 재목을 미룸 = 잘못을 미룸'},
      {w:1,f:'이규보의 이옥설',n:'행랑채 수리 → 사람의 잘못 → 나라의 정치'}],
  pts:['읽는 법: 경험 부분과 깨달음 부분의 <em>경계</em>를 표시합니다. ‘사람도 이와 같다’ 같은 말이 다리입니다.',
       '두 부분을 잇는 <em>공통점</em>을 한 줄로 적습니다. 공통점이 없는 연결은 유추가 아닙니다.',
       '선지 표현: ‘구체적 경험에서 보편적 깨달음을 이끌어 낸다’, ‘유추를 통해 주장을 펼친다’.',
       '함정: 경험만 요약하고 깨달음을 빼면 설의 중심을 놓칩니다.'],
  dur:15,still:12.4,
  draw(c,t){
    const col=KC[3],a0=fin(t,.2);
    // 왼쪽: 행랑채의 두 재목
    c.save();c.globalAlpha*=a0;poly(c,[[60,150],[240,70],[420,150]],'#8A6A4A',4);poly(c,[[60,150],[420,150]],'#8A6A4A',3);c.restore();
    K(c,'경험 — 행랑채를 고치다',240,46,{size:16,w:700,color:col,alpha:a0});
    for(let j=0;j<9;j++){const s=((t*.9)+((j*4)%9)/9)%1,x=80+j*38;if(t<7)dot(c,x,lerp(160,190,s),2.4,'#6EA8FF',{alpha:(1-s)*a0*(1-fin(t,6.4))});}
    const rotA=ease(seg(t,1.4,5.2)),rotB=ease(seg(t,1.4,2.4))*(1-ease(seg(t,2.6,3.4)));
    [[214,'샌 줄 알고도 오래 둠',rotA,0],[314,'새자마자 바로 고침',rotB,1]].forEach(([y,n,r,ok])=>{
      box(c,80,y-16,250,32,6,'#B08A5A',null,0,{alpha:a0});
      if(r>0)box(c,80,y-16,250*r*(ok?.25:1),32,6,'#4A3524',null,0,{alpha:a0*(ok?r:1)});
      if(ok)box(c,80,y-16,64,32,6,ra(C.green,.35),C.green,1.5,{alpha:fin(t,2.6)});
      T(c,n,80,y+32,{size:15,color:C.muted,alpha:a0});
      const ra2=fin(t,ok?3.4:5.2);
      if(ok){chk(c,352,y,8,C.green,ra2);T(c,'다시 씀',368,y,{size:16,w:600,color:C.green,alpha:ra2});}
      else{crs(c,352,y,7,KC[1],ra2);T(c,'다 갈아야 함',368,y,{size:16,w:600,color:KC[1],alpha:ra2});}});
    // 오른쪽: 이치가 넓어진다
    arw(c,470,214,520,150,col,2.5,10,fin(t,5.8));
    KC_SOL.forEach(([h,s,y],i)=>{const a=fin(t,6+i*1.4,.6);
      rr(c,530,y-40,390,80,14,i?'#0E1B2A':ra(col,.1),i?ra(col,.55):col,1.8,a);
      T(c,h,550,y-14,{size:18,font:DISP,w:400,color:col,alpha:a});
      T(c,s,550,y+16,{size:17,alpha:a});
      if(i<2)arw(c,725,y+42,725,y+78,col,2.5,9,fin(t,6.6+i*1.4));});
    const ba=fin(t,10.6,.6);
    rr(c,90,436,780,48,24,ra(col,.16),col,2,ba);
    hiText(c,'공통점: 알고도 미루면 번진다 → 이것이 유추의 다리',480,460,{size:18,w:600,align:'center',alpha:ba},['알고도 미루면 번진다'],ra('#F4B544',.3),ba);
    K(c,'집 → 사람 → 나라로 이치가 넓어진다',480,512,{size:15,color:C.muted,alpha:fin(t,11.2)});
  }});

/* ───────── Ⅳ-7 극적 아이러니 ───────── */
S.push({u:3,ch:'극적 아이러니',title:'극적 아이러니 — 관객만 아는 것',file:'10-drama-essay.html',
  sub:'방백이나 앞 장면으로 관객이 먼저 진실을 알면, 모르는 인물의 같은 대사가 관객에게는 다른 뜻으로 들립니다.',
  fx:[{w:1,f:'관객 ○ · 인물 ✕',n:'정보의 차이가 아이러니를 만든다'},
      {w:1,f:'방백 = 관객에게만',n:'같은 무대의 다른 인물은 못 듣는 약속'},
      {w:1,f:'같은 대사, 두 겹의 뜻',n:'인물에게는 기쁨, 관객에게는 불길한 예고'}],
  pts:['사슬: 관객이 먼저 앎 → 인물은 모른 채 반대로 말함 → 그 말이 관객에게 다른 뜻 → 비극이면 안타까움, 희극이면 웃음.',
       '그림의 장면(학습용): 집사가 방백으로 표를 팔았다고 털어놓고, 모르는 도련님은 배를 기다리며 기뻐합니다.',
       '선지 검사: 그 정보를 관객이 <em>어디서</em> 얻었는가(방백·앞 장면), 상대 인물은 그것을 <em>아는가</em>.',
       '방백으로 드러난 속셈을 상대 인물이 이미 아는 것으로 쓰면 약속을 어긴 오답입니다.'],
  dur:16,still:12,
  draw(c,t){
    const col=KC[3],FL=342;
    rr(c,40,52,560,310,10,'#0B1420',C.line,1.5);box(c,40,52,560,20,4,'#5B2B3A');poly(c,[[60,FL],[580,FL]],'#8A6A4A',4);
    const ax=lerp(150,210,ease(seg(t,.8,1.6))),bx=470;
    fig(c,ax,FL,'#C9B79C',.78);fig(c,bx,FL,'#E6EDF5',.78);
    K(c,'집사',ax,FL+14,{size:13,color:C.muted});K(c,'도련님',bx,FL+14,{size:13,color:C.muted});
    // 관객석
    const know=ease(seg(t,3.2,4.2));
    for(let i=0;i<9;i++){const x=90+i*57;dot(c,x,410,11,know>0?`rgba(244,181,68,${(.15+.55*know).toFixed(3)})`:'#2A3B52',{stroke:C.dim,lw:1});}
    K(c,'관객',40,410,{size:13,color:C.muted,align:'left'});
    // 1) 방백
    const s1=win(t,1.4,6,.35);
    rr(c,70,110,300,62,14,'rgba(230,237,245,.08)',KC[1],1.5,s1);
    K(c,'(방백) 표는 내가 팔아 버렸지',220,141,{size:17,w:600,alpha:s1});
    const fl=seg(t,2.2,3.4);if(fl>0&&fl<1)for(let j=0;j<4;j++){const s=clamp(fl*1.2-j*.06);dot(c,lerp(220,330,s),lerp(176,398,s),4,'#F4B544',{glow:10});}
    // 도련님은 모른다
    thought(c,bx+56,FL-112,false,col,fin(t,3));
    // 2) 도련님의 대사
    const s2=fin(t,6.4,.5);
    rr(c,260,96,330,58,14,'rgba(230,237,245,.08)',C.text,1.5,s2);
    K(c,'오늘 배만 타면 새로 시작이야!',425,125,{size:17,w:600,alpha:s2});
    const r1=fin(t,8),r2=fin(t,9);
    arw(c,520,156,520,186,'#7BE07F',2,8,r1);T(c,'도련님에게: 기쁨',530,190,{size:15,w:600,color:'#7BE07F',alpha:r1});
    arw(c,380,156,300,384,'#F4B544',2,9,r2);T(c,'관객에게: 불길한 예고',210,452,{size:15,w:600,color:'#F4B544',alpha:r2});
    // 오른쪽: 누가 아는가
    const ta=fin(t,3.6);
    K(c,'표가 팔린 것을',780,92,{size:16,w:700,color:col,alpha:ta});
    [['관객',1,4.2],['집사',1,4.5],['도련님',0,4.8]].forEach(([n,ok,t0],i)=>{const y=150+i*64,a=fin(t,t0);
      rr(c,650,y-24,260,48,12,'#0E1B2A',C.line,1.2,ta);T(c,n,672,y,{size:17,alpha:ta});
      if(ok){dot(c,870,y,11,null,{stroke:C.green,lw:3,alpha:a});}else crs(c,870,y,9,KC[1],a);});
    K(c,'안다 ○ · 모른다 ✕',780,352,{size:14,color:C.muted,alpha:ta});
    K(c,'같은 대사가 두 겹의 뜻 → 극적 아이러니',480,500,{size:18,w:700,color:col,alpha:fin(t,10)});
  }});

/* ───────── Ⅳ-8 갈래 복합 비교 ───────── */
const KC_CMP=[['소재','꺼진 등불','꺼진 등불',1],['마지막 행동','신발 벗고 앉음','신발 신고 떠남',0],['말의 세기','단정','~일지도 모른다',0],['갈래 · 말하는 이','운문 · 화자','수필 · 글쓴이',0]];
S.push({u:3,ch:'갈래 복합',title:'갈래 복합 — 따로 적고 나서 비교',file:'10-drama-essay.html',
  sub:'(가)와 (나)를 하나씩 따로 한 줄로 적은 뒤에 같은 칸끼리 비교하면, 소재는 같아도 태도가 갈리는 자리가 보입니다.',
  fx:[{w:1,f:'① (가)만 요약 → ② (나)만 요약 → ③ 같은 칸끼리 비교',n:'번갈아 읽으면 앞 작품의 인상이 번진다'},
      {w:1,f:'같은 소재 ≠ 같은 태도',n:'공통 소재 · 다른 마지막 행동'},
      {w:1,f:'차이점 선지 = 양쪽 모두 확인',n:'(가)만 맞고 (나)가 반대면 오답'}],
  pts:['왜 따로 적는가: 번갈아 읽으면 → 앞 작품의 인상이 뒤 작품에 스며듦 → 소재가 같으면 태도까지 같다고 착각.',
       '그림의 두 작품(학습용): (가)는 꺼진 등불 자리에 앉는 시, (나)는 꺼진 방을 비우고 떠나는 수필입니다.',
       '갈래에 맞는 말: 시의 화자, 소설의 서술자, 극의 인물, 수필의 글쓴이. 갈래 말을 섞은 선지는 그것만으로 틀립니다.',
       '빈칸을 다른 작품의 내용으로 채우지 않습니다.'],
  dur:15,still:12.6,
  draw(c,t){
    const col=KC[4],CX=[150,385,620,830],RY=[178,232,286,340];
    [['항목',0],['(가) 시',.3],['(나) 수필',.3],['판정',5.6]].forEach(([h,t0],j)=>K(c,h,CX[j],120,{size:17,w:700,color:j===1?KC[0]:j===2?KC[1]:j===3?col:C.muted,alpha:fin(t,t0)}));
    c.save();c.globalAlpha*=fin(t,.2);poly(c,[[60,142],[900,142]],C.line,1.5);
    poly(c,[[268,104],[268,366]],C.line,1);poly(c,[[502,104],[502,366]],C.line,1);poly(c,[[738,104],[738,366]],C.line,1);c.restore();
    // 칸막이: (가)를 적는 동안 (나) 칸은 닫혀 있다
    const wall=1-ease(seg(t,3,3.6));
    if(wall>0)box(c,506,148,228,214,8,'rgba(11,20,32,.92)',C.line,1,{alpha:wall});
    if(wall>.3)K(c,'(가)를 다 적을 때까지 닫아 둠',620,255,{size:14,color:C.muted,alpha:wall});
    KC_CMP.forEach(([n,a,b,same],i)=>{const y=RY[i],ra1=fin(t,.6+i*.5,.4),ra2=fin(t,3.6+i*.45,.4),rj=fin(t,6+i*.8,.4);
      K(c,n,CX[0],y,{size:16,color:C.muted,alpha:fin(t,.4)});
      T(c,a,CX[1]-(1-ra1)*20,y,{size:17,align:'center',alpha:ra1});
      T(c,b,CX[2]-(1-ra2)*20,y,{size:17,align:'center',alpha:ra2});
      if(rj>0){const cc=same?C.green:KC[1];rr(c,CX[3]-46,y-17,92,34,17,ra(cc,.18),cc,1.6,rj);K(c,same?'= 공통':'≠ 차이',CX[3],y,{size:16,w:700,color:cc,alpha:rj});}});
    K(c,'소재가 같아도 마지막 행동과 말의 세기는 다를 수 있다',480,410,{size:18,w:600,color:col,alpha:fin(t,9.4)});
    // 선지 시험: ‘둘 다 신발을 벗고 앉는다’
    const sa=fin(t,10.6,.5),bad=fin(t,11.6,.4);
    rr(c,200,442,560,44,22,'#0E1B2A',C.line,1.4,sa);
    K(c,'선지: (가)와 (나) 모두 신발을 벗고 앉는다',480,464,{size:17,alpha:sa});
    if(bad>0){crs(c,728,464,8,KC[1],bad);
      rr(c,CX[2]-82,RY[1]-19,164,38,10,null,KC[1],2.4,bad);T(c,'(나)는 신고 떠남',780,512,{size:15,w:600,color:KC[1],align:'center',alpha:bad});}
  }});
