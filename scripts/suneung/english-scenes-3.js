/* 수능 영어 모션 노트 장면 조각 3 — 빈칸(05) · 간접 쓰기(06) · 장문(07)의 장 노트 본문 자리에 놓는 장면.
   english-scenes.js 의 도구(rich, pill, rr, mk, strike, bend, hbox, ul, dbox, sign, head, tw, K, EN)를 그대로 쓴다.
   그림 속 영어 문장은 모두 장 노트(content/en-2.mjs)에 직접 만든 예문이다. 최상위 이름은 EC_ 로 시작한다. */
const EC_PLUS='#7BE07F',EC_MINUS='#FF7A8A';
/* 칸 하나: 이름표 + 부호 원(+/−) */
function EC_slot(c,x,y,name,v,a,col){if(a<=0)return;
  rr(c,x-110,y-34,220,68,14,'#0E1B2A',col||C.line,1.6,{alpha:a});
  T(c,name,x-70,y,{size:22,w:700,align:'center',color:col||C.text,alpha:a});
  if(v)sign(c,x+52,y,v,a);}

/* ───────── Ⅳ-1b (A)(B) 두 칸 빈칸 ───────── */
S.push({u:3,ch:'31~34번 빈칸',title:'(A)(B) 빈칸 — 칸마다 방향을 따로 고정',file:'05-blank.html',
  sub:'앞 문장이 (A)의 부호를 정하고, but이 (B)를 반대로 뒤집고, since절이 (B)를 한 번 더 확인합니다. 짝은 두 칸이 모두 맞아야 남습니다.',
  fx:[{w:1,f:'lost · silence → (A) = −',n:'패배와 침묵이 (A)를 실망 쪽으로 고정'},
      {w:1,f:'but → (B) = (A)의 반대 = +',n:'since it showed what to fix가 + 를 확인'},
      {w:1,f:'짝 = (A) 맞음 그리고 (B) 맞음',n:'한 칸만 맞는 짝이 가장 오래 남는 오답'}],
  pts:['칸이 둘이면 <em>칸마다 부호(+/−)를 따로</em> 적습니다. 한 칸을 정한 느낌으로 짝 전체를 고르지 않습니다.',
       '<em>painful / useless</em>는 (A)만 맞고, <em>welcome / useful</em>은 (B)만 맞습니다. 둘 다 오답입니다.',
       '요약문 40번의 (A)(B)도 같은 검산을 글 전체 단위로 합니다.'],
  dur:16,still:14.5,
  draw(c,t){
    const FS=17,X=58;
    const L=[['The team {lost} the first match by a wide margin.',.2],['Players left the field in {silence}.',.6],
             ['The loss was [   (A)   ], {but} the film of the game was [   (B)   ],',1],['{since} it showed exactly what to fix.',1.4]];
    const R=L.map((l,j)=>{const a=ease(seg(t,l[1],l[1]+.6));
      const hl=j<2?(t>2?EC_MINUS:C.text):j===2?(t>4.6?K.amb:C.text):(t>6.6?EC_PLUS:C.text);
      return rich(c,l[0],X,50+j*34,{size:FS,hl,mk:[K.amb,K.cy],alpha:a});});
    const ba=ease(seg(t,1,1.6));
    R[2].marks.forEach((m,j)=>dbox(c,m.x0-2,m.y-14,m.x1-m.x0+4,28,6,j?K.cy:K.amb,ba));
    // 두 칸
    const AX=250,BX=710,SY=250,sa=ease(seg(t,1.8,2.4)),vA=ease(seg(t,3.4,3.9)),vB=ease(seg(t,5.6,6.1));
    EC_slot(c,AX,SY,'(A)',0,sa,K.amb);EC_slot(c,BX,SY,'(B)',0,sa,K.cy);
    sign(c,AX+52,SY,-1,vA);sign(c,BX+52,SY,1,vB);
    const k1=ease(seg(t,2.4,3.4));
    if(k1>0){poly(c,[[X-8,40],[X-16,40],[X-16,94],[X-8,94]],EC_MINUS,2,{alpha:k1});
      bend(c,X-16,96,AX-110,SY-10,30,EC_MINUS,{k:k1,w:2,dash:[5,4],hs:9});}
    T(c,'실망 · 불쾌 쪽',AX,SY+56,{size:16,align:'center',color:EC_MINUS,alpha:vA});
    const kb=ease(seg(t,4.6,5.6));
    if(kb>0){bend(c,AX+112,SY,BX-112,SY,-34,K.amb,{k:kb,w:2.5,hs:11});
      pill(c,'but = 반대로 뒤집기',(AX+BX)/2,SY+40,K.amb,{size:15,alpha:kb});}
    T(c,'쓸모 있음 쪽',BX,SY+56,{size:16,align:'center',color:EC_PLUS,alpha:vB});
    const ks=ease(seg(t,6.6,7.3));
    if(ks>0){const e=R[3];bend(c,e.x1+8,152,BX+40,SY-38,-30,EC_PLUS,{k:ks,w:2,dash:[5,4],hs:9});
      mk(c,BX+96,SY-26,true,9,ease(seg(t,7.2,7.6)));}
    // 짝 대조
    const P=[['painful','useful',1,1],['painful','useless',1,0],['welcome','useful',0,1],['welcome','useless',0,0]];
    const tag=['',' (B)가 뒤집힘',' (A)가 뒤집힘',' 두 칸 다 반대'];
    P.forEach((p,j)=>{const x=j%2?500:60,y=j<2?360:416,a=ease(seg(t,8+j*.8,8.5+j*.8)),good=p[2]&&p[3];if(a<=0)return;
      if(good)rr(c,x-14,y-22,400,44,10,'rgba(123,224,127,.10)',K.ok,1.5,{alpha:a});
      mk(c,x+6,y,good,8,a);
      const r=rich(c,`{${p[0]}} / {${p[1]}}`,x+28,y,{size:19,hl:[p[2]?EC_PLUS:K.no,p[3]?EC_PLUS:K.no],alpha:a});
      if(!good)T(c,tag[j],r.x1+10,y,{size:15,color:C.muted,alpha:a});});
    rich(c,'한 칸만 맞는 짝은 {오답} — 칸마다 부호를 따로 확인',480,482,{size:18,align:'center',hl:K.no,alpha:ease(seg(t,11.6,12.2))});
  }});

/* ───────── Ⅳ-1c 추상화 ───────── */
S.push({u:3,ch:'31~34번 빈칸',title:'추상화 — 사례 둘의 공통점을 한 칸 위로',file:'05-blank.html',
  sub:'사례 두 장면을 함께 담는 말을 찾으면 빈칸이 채워지고, 사례 속 낱말(bread)만 가져온 선지는 떨어집니다.',
  fx:[{w:1,f:'사례 → 공통점 → 빈칸의 말',n:'한 칸씩 위로 올라간다'},
      {w:1,f:'greets them by name + keeps their favorite bread',n:'공통점 = 손님을 한 사람으로 알아본다'},
      {w:1,f:'a personal bond with the owner',n:'두 사례를 모두 담고, bread라는 낱말은 없어도 된다'}],
  pts:['정답은 사례의 <em>이름</em>이 아니라 사례들이 함께 보여 주는 <em>관계</em>입니다.',
       'though 앞(매주 바뀌는 진열)은 필자가 밀어낸 쪽이라, 그 말을 담은 선지는 반대입니다.',
       '사례 하나만 담는 말은 범위가 모자랍니다. 두 장면이 모두 들어가는지 확인합니다.'],
  dur:16,still:14.5,
  draw(c,t){
    const FS=17,X=40;
    const top=rich(c,'Regular customers, {though}, come back for a different reason.',X,44,{size:FS,hl:t>9?K.no:K.amb,color:C.muted,alpha:ease(seg(t,.2,.8))});
    const bl=rich(c,'For them, loyalty grows out of [                                                              ].',X,80,{size:FS,mk:K.cy,alpha:ease(seg(t,.4,1))});
    const bm=bl.marks[0],fillk=ease(seg(t,6.6,7.3));
    if(bm){dbox(c,bm.x0,bm.y-14,bm.x1-bm.x0,28,6,K.cy,ease(seg(t,.6,1.1))*(1-fillk));
      if(fillk>0){rr(c,bm.x0,bm.y-14,bm.x1-bm.x0,28,6,'rgba(123,224,127,.14)',K.ok,1.5,{alpha:fillk});
        T(c,'a personal bond with the owner',(bm.x0+bm.x1)/2,bm.y,{size:16,w:700,align:'center',color:K.ok,alpha:fillk});}}
    // 사다리: 사례 → 공통점 → 빈칸의 말
    const LX=58,LV=[[160,'빈칸의 말',K.ok],[268,'공통점',K.amb],[384,'사례',K.cy]];
    LV.forEach(([y,s,col],j)=>T(c,s,LX,y,{size:15,w:700,color:col,alpha:ease(seg(t,.8+(2-j)*.3,1.3+(2-j)*.3))}));
    const ca=ease(seg(t,1,1.6));
    rr(c,118,354,220,60,12,K.card,C.line,1.5,{alpha:ca});rr(c,352,354,246,60,12,K.card,C.line,1.5,{alpha:ca});
    const c1=rich(c,'greets them {by name}',228,384,{size:16,align:'center',hl:t>2?K.cy:C.text,alpha:ca});
    const c2=rich(c,'keeps their {favorite bread}',475,384,{size:16,align:'center',hl:t>2.4?K.cy:C.text,alpha:ca});
    const up1=ease(seg(t,3,3.8));
    if(up1>0){bend(c,228,352,330,298,10,K.amb,{k:up1,w:2,hs:9});bend(c,475,352,370,298,-10,K.amb,{k:up1,w:2,hs:9});}
    const ma=ease(seg(t,3.8,4.4));
    rr(c,190,240,320,56,12,'rgba(244,181,68,.10)',K.amb,1.6,{alpha:ma});
    T(c,'손님을 한 사람으로 알아본다',350,268,{size:17,w:600,align:'center',alpha:ma});
    const up2=ease(seg(t,4.8,5.5));if(up2>0){c.save();c.globalAlpha*=up2;arrow(c,350,238,350,190,K.ok,2.5,10);c.restore();}
    const aa=ease(seg(t,5.5,6.1));
    rr(c,170,134,360,52,12,'rgba(123,224,127,.12)',K.ok,1.8,{alpha:aa,glow:aa*10});
    T(c,'a personal bond with the owner',350,160,{size:18,w:700,align:'center',color:K.ok,alpha:aa});
    // 오답 세 개
    const RX=624,W=[['frequent changes in the window','though 앞 — 밀어낸 쪽',8.2],['the choice to stop selling bread','bread만 겹침 · 반대',9.4],['the lowest price in town','지문에 없음',10.6]];
    T(c,'떨어지는 선지',RX,136,{size:15,w:700,color:C.muted,alpha:ease(seg(t,7.6,8.1))});
    W.forEach(([s,why,a0],j)=>{const y=186+j*78,a=ease(seg(t,7.7,8.2)),k=ease(seg(t,a0,a0+.6));if(a<=0)return;
      T(c,s,RX+22,y,{size:16,alpha:a*lerp(1,.6,k)});strike(c,RX+22,RX+22+tw(c,s,16),y,k,K.no,2.5);
      mk(c,RX+6,y,false,7,k);T(c,why,RX+22,y+28,{size:15,color:K.pk,alpha:k});});
    if(c2.spans[0]){const kk=ease(seg(t,9.4,10));if(kk>0){const s=c2.spans[0];bend(c,s.x1+4,s.y-10,RX+20,264+4,30,K.no,{k:kk,w:1.6,dash:[4,4],hs:8,alpha:.7});}}
    rich(c,'사례의 {낱말}이 아니라 사례들이 함께 보여 주는 {관계}',480,484,{size:18,align:'center',hl:[K.cy,K.ok],alpha:ease(seg(t,11.8,12.4))});
  }});

/* ───────── Ⅳ-1d 연결사 빈칸 ───────── */
S.push({u:3,ch:'31~34번 빈칸',title:'연결사 빈칸 — 같은 방향인가, 반대인가',file:'05-blank.html',
  sub:'앞뒤 문장이 맡은 역할을 먼저 적고, 반대인가 · 새 사례인가 · 따라 나온 결론인가를 차례로 물으면 연결어가 하나로 좁혀집니다.',
  fx:[{w:1,f:'반대 → However · In contrast',n:'앞과 평가가 뒤집힐 때만'},
      {w:1,f:'새 사례 → For example · 비슷한 사례 더하기 → Similarly',n:'앞 일반 진술의 구체적 장면'},
      {w:1,f:'앞에서 따라 나온 결론 → Therefore · Thus',n:'예시와 한정이 모여 일반화될 때'}],
  pts:['연결사는 두 문장 사이 <em>관계의 이름</em>입니다. 관계를 먼저 우리말로 적고, 그 이름을 고릅니다.',
       '‘치명적일 필요 없다’와 ‘약한 쓴맛으로 충분하다’는 반대가 아니라 <em>같은 방향</em>입니다.',
       '사례(염소)는 이미 ②에 나왔으므로 ④는 새 사례가 아니라 정리입니다.'],
  dur:16,still:14.5,
  draw(c,t){
    const FS=16,X=40;
    const L=[['① Some wild plants protect themselves with a bitter taste.','일반 진술',K.cy],
             ['② A goat that bites one leaf often refuses the next leaf.','예시',K.vi],
             ['③ The plant does not need to be deadly.','한정',K.amb],
             ['④ [                      ], a mild bitter taste is enough.','?',K.ok]];
    const R=L.map((l,j)=>{const y=46+j*36,a=ease(seg(t,.2+j*.4,.8+j*.4));const r=rich(c,l[0],X,y,{size:FS,mk:K.ok,alpha:a});
      const pa=ease(seg(t,1.8+j*.3,2.2+j*.3)),fz=j===3?ease(seg(t,10.4,11)):0;
      pill(c,l[1],660,y,l[2],{size:14,align:'left',alpha:pa*(1-fz)});if(fz>0)pill(c,'결론',660,y,K.ok,{size:14,align:'left',alpha:fz});return r;});
    const bm=R[3].marks[0],fin=ease(seg(t,10.4,11));
    if(bm){dbox(c,bm.x0,bm.y-13,bm.x1-bm.x0,26,6,K.ok,ease(seg(t,1.4,1.9))*(1-fin));
      if(fin>0)T(c,'Therefore',(bm.x0+bm.x1)/2,bm.y,{size:FS,w:700,align:'center',color:K.ok,alpha:fin});}
    const br=ease(seg(t,3.2,3.8));
    if(br>0){poly(c,[[766,118],[778,118],[778,154],[766,154]],K.amb,2,{alpha:br});pill(c,'같은 방향',792,136,K.amb,{size:14,align:'left',alpha:br});}
    // 세 질문
    const Q=[['④가 앞과 반대인가?','아니오',[['However',1],['In contrast',1]],4.4],
             ['④가 새 사례인가?','아니오',[['For example',1],['Similarly',1]],6.2],
             ['②③에서 따라 나온 결론인가?','예',[['Therefore',0]],8]];
    Q.forEach(([q,ans,cands,a0],j)=>{const y=246+j*78,a=ease(seg(t,a0,a0+.5)),ka=ease(seg(t,a0+.6,a0+1)),kx=ease(seg(t,a0+1,a0+1.6));if(a<=0)return;
      const yes=ans==='예';
      rr(c,X,y-26,380,52,12,K.card,yes&&ka>0?K.ok:C.line,1.5,{alpha:a});
      T(c,q,X+20,y,{size:17,w:600,alpha:a});
      pill(c,ans,470,y,yes?K.ok:K.pk,{size:15,alpha:ka});
      if(ka>0){c.save();c.globalAlpha*=ka;arrow(c,510,y,548,y,C.dim,2,8);c.restore();}
      let cx=566;cands.forEach(([s,bad])=>{const w=tw(c,s,18,700);
        if(bad){T(c,s,cx,y,{size:18,w:700,color:C.muted,alpha:ka*lerp(1,.55,kx)});strike(c,cx,cx+w,y,kx,K.no,2.5);}
        else{if(kx>0)rr(c,cx-10,y-20,w+20,40,10,'rgba(123,224,127,.14)',K.ok,1.6,{alpha:kx,glow:kx*10});T(c,s,cx,y,{size:18,w:700,color:kx>0?K.ok:C.text,alpha:ka});}
        cx+=w+36;});});
    // 질문 사이 흐름
    [[272,300],[350,378]].forEach(([y1,y2],j)=>{const k=ease(seg(t,5.6+j*1.8,6.1+j*1.8));if(k>0){c.save();c.globalAlpha*=k;arrow(c,60,y1,60,y2,C.dim,2,8);c.restore();}});
    rich(c,'관계를 {우리말로 먼저} 적고, 그 관계의 {이름}을 고른다',480,490,{size:18,align:'center',hl:[K.amb,K.ok],alpha:ease(seg(t,11.4,12))});
  }});

/* ───────── Ⅳ-1e 무관한 문장 ───────── */
S.push({u:3,ch:'35번 무관',title:'무관한 문장 — 소재는 남고 화제가 바뀐다',file:'06-indirect.html',
  sub:'같은 낱말(bus)이 있어도 주체와 상황이 바뀐 문장은 화제에서 벗어나고, 그 문장을 빼면 this loop가 ①에 바로 닿습니다.',
  fx:[{w:1,f:'화제 = 이 글이 밀고 가는 주장 한 줄',n:'병원 순환 버스 → 예약 시간 → 저녁 창구'},
      {w:1,f:'소재 = 등장하는 대상의 이름',n:'bus는 ①과 ③에 모두 있다'},
      {w:1,f:'무관 문장 = 소재는 남고 주체·상황이 바뀜',n:'빼면 뒤 문장의 this가 더 또렷해진다'}],
  pts:['같은 단어가 있으니 유관하다는 판단이 35번의 가장 흔한 오답입니다.',
       '<em>역할</em>(소개 · 결과 · 이유 · 예시)이 안 적히는 문장이 후보입니다.',
       '빼 보았을 때 뒤 문장의 this · the가 받을 대상을 잃으면, 그 문장은 남겨야 합니다.'],
  dur:16,still:14.5,
  draw(c,t){
    const FS=17,X=60,out=ease(seg(t,8.4,9.4)),close=ease(seg(t,9.4,10.2));
    const ta=ease(seg(t,.2,.8));
    rr(c,40,24,880,46,12,'#13263B',C.line,1.5,{alpha:ta});
    rich(c,'화제: {병원 순환 버스} → 예약에 늦지 않음 → {저녁 창구 유지}',60,47,{size:17,hl:K.amb,alpha:ta});
    const L=[['① The town added a short {bus} that [loops] past the clinic.','소개',K.cy],
             ['② Riders who used to miss appointments now arrive on time.','결과',K.ok],
             ['③ [Other cities] run night {buses} for [airport workers].','역할 없음',K.no],
             ['④ Because of [this loop], the clinic keeps the evening desk open.','결과',K.ok]];
    const ys=[120,186,252,318],R=[];
    L.forEach((l,j)=>{let y=ys[j],x=X,al=ease(seg(t,.6+j*.4,1.2+j*.4));
      if(j===2){y=lerp(ys[2],372,out);al*=lerp(1,.5,out);}
      if(j===3)y=lerp(ys[3],ys[2],close);
      const mkc=j===0?(t>6?K.amb:C.text):j===2?(t>4?K.no:C.text):(t>6?K.amb:C.text);
      const r=rich(c,l[0],x,y,{size:FS,hl:t>2?K.cy:C.text,mk:mkc,alpha:al});R.push(r);
      const ra=ease(seg(t,j===2?4.6:1.8+j*.3,j===2?5.1:2.3+j*.3));
      pill(c,l[1],900,y,l[2],{size:14,align:'right',alpha:ra});
      if(j===2)strike(c,r.x0,r.x1,y,ease(seg(t,9.4,10)),K.no,2.5);});
    // 같은 소재 표시
    const sa=seg(t,2.2,2.6)*(1-seg(t,3.8,4.3));
    if(R[0].spans[0])hbox(c,R[0].spans[0],FS,K.cy,sa);if(R[2].spans[0])hbox(c,R[2].spans[0],FS,K.cy,sa);
    T(c,'소재(bus)는 같다',X+640,ys[1]+33,{size:15,color:K.cy,alpha:sa});
    T(c,'주체 · 상황이 다르다',X+540,ys[2]+30,{size:15,color:K.no,alpha:ease(seg(t,4.2,4.7))*(1-out)});
    // this loop → loops (③을 건너뛴다)
    const k=ease(seg(t,6.2,7.2)),lp=R[3].marks[0],l1=R[0].marks[0];
    if(lp&&l1&&k>0){const fade=lerp(1,.5,seg(t,11,11.6));
      const y4=lerp(ys[3],ys[2],close);hbox(c,lp,FS,K.amb,seg(t,6,6.3)*(1-seg(t,8,8.4)));hbox(c,l1,FS,K.amb,seg(t,6.8,7.1)*(1-seg(t,8,8.4)));
      bend(c,X-8,y4,X-8,ys[0],lerp(44,34,close),K.amb,{k,w:2.4,hs:10,alpha:fade});}
    pill(c,'this loop → ①의 loops (③을 건너뜀)',X+300,ys[3]+40,K.amb,{size:15,align:'left',alpha:ease(seg(t,7,7.5))*(1-out)});
    rich(c,'③을 빼도 ①②④가 이어진다 → 답 {③}',480,440,{size:20,align:'center',hl:K.ok,alpha:ease(seg(t,10.4,11))});
    rich(c,'단어가 아니라 {주체 · 주장}으로 화제를 확인',480,486,{size:18,align:'center',hl:K.amb,color:C.muted,alpha:ease(seg(t,11.2,11.8))});
  }});

/* ───────── Ⅴ-0a 41번 제목 ───────── */
S.push({u:4,ch:'41번 제목',title:'41번 제목 — not 뒤의 원인은 버린다',file:'07-long.html',
  sub:'마지막 문장이 원인을 because와 not because로 갈라 주면, 앞쪽은 제목의 각도가 되고 not 뒤는 반대 오답이 됩니다.',
  fx:[{w:1,f:'because A, not because B',n:'A = 필자가 고른 원인 · B = 버린 원인'},
      {w:1,f:'제목 = 글 전체 한 줄을 한 각도로',n:'넓음(글에 없는 범위) · 좁음(수단만) · 반대(not 뒤) ✕'},
      {w:1,f:'Passing On the Music Made the Choir Stronger',n:'수단(짝 활동)과 결과(단단한 소리)를 함께 담는다'}],
  pts:['첫 문장 소재(합창)만 보면 <em>학교 음악 교육 전체</em>로 범위가 커집니다.',
       '악보 인쇄 · 짝 활동은 <em>수단</em>이라, 결과가 빠진 제목은 좁습니다.',
       'not 뒤의 원인(더 큰 방)을 제목으로 올리면 글과 <em>반대</em>입니다.'],
  dur:16,still:14.5,
  draw(c,t){
    const FS=17,X=40;
    const L=['The choir sounded thin at first.','The director printed the parts and paired each new singer with an older one.','After a month, the sound filled the hall.'];
    L.forEach((s,j)=>T(c,s,X,40+j*32,{size:FS,color:C.muted,alpha:ease(seg(t,.2+j*.4,.8+j*.4))}));
    const last=rich(c,'It grew stronger {because the music was passed on}, [not because the room was larger].',X,142,{size:FS,hl:t>2.4?K.ok:C.text,mk:t>3.4?K.no:C.text,alpha:ease(seg(t,1.4,2))});
    const g=last.spans[0],b=last.marks[0];
    ul(c,g,K.ok,13,3,ease(seg(t,2.4,3.1)));
    if(b)strike(c,b.x0,b.x1,b.y,ease(seg(t,3.4,4)),K.no,2.5);
    if(b)T(c,'not 뒤 = 버린 원인',(b.x0+b.x1)/2,b.y+28,{size:15,align:'center',color:K.no,alpha:ease(seg(t,3.8,4.3))});
    if(g)T(c,'필자가 고른 원인',(g.x0+g.x1)/2,g.y+28,{size:15,align:'center',color:K.ok,alpha:ease(seg(t,2.8,3.3))});
    const oa=ease(seg(t,4.6,5.2));
    rr(c,X,200,880,46,12,'rgba(244,181,68,.10)',K.amb,1.5,{alpha:oa});
    rich(c,'글 전체 한 줄: {음악을 물려주자} 합창이 {단단해졌다}',X+20,223,{size:18,hl:K.amb,alpha:oa});
    const TT=[['How Schools Should Teach Music','넓음 · 글에 없는 범위',0],['Printing the Harmony Parts','좁음 · 수단만',0],
              ['A Bigger Room Saved the Choir','반대 · not 뒤',0],['Passing On the Music Made the Choir Stronger','',1]];
    const order=[0,1,2,-1];
    TT.forEach(([s,why,good],j)=>{const y=290+j*50,a=ease(seg(t,5.6,6.2)),k=good?ease(seg(t,11,11.6)):ease(seg(t,7+order[j]*1.3,7.6+order[j]*1.3));if(a<=0)return;
      if(good&&k>0)rr(c,X,y-21,600,42,10,'rgba(123,224,127,.12)',K.ok,1.6,{alpha:k,glow:k*10});
      T(c,s,X+34,y,{size:17,w:good&&k>0?700:500,color:good&&k>0?K.ok:C.text,alpha:a*(good?1:lerp(1,.55,k))});
      if(!good){strike(c,X+34,X+34+tw(c,s,17),y,k,K.no,2.5);pill(c,why,920,y,j===2?K.no:K.pk,{size:14,align:'right',alpha:k});}
      mk(c,X+16,y,!!good,8,k);});
    const kk=ease(seg(t,10.4,11));
    if(kk>0)bend(c,720,250,652,436,-24,K.ok,{k:kk,w:2,dash:[5,4],hs:9,alpha:lerp(1,.5,seg(t,12,12.6))});
    rich(c,'제목 = {고른 원인} + {결과}   ·   not 뒤는 반대',480,500,{size:18,align:'center',hl:[K.ok,K.ok],alpha:ease(seg(t,12,12.6))});
  }});

/* ───────── Ⅴ-0b 43번 순서 ───────── */
S.push({u:4,ch:'43번 순서',title:'43번 순서 — 상황 · 문제 · 행동 · 결과',file:'07-long.html',
  sub:'첫 자리에는 앞 일이 필요 없는 블록이 오고, him · still · arrived처럼 앞 사건을 요구하는 말이 다음 블록을 정합니다.',
  fx:[{w:1,f:'상황 → 문제 → 행동 → 결과',n:'이야기 장문의 네 칸'},
      {w:1,f:'him · the boy · still · when … arrived',n:'앞에 그 사건이 있어야 쓸 수 있는 말'},
      {w:1,f:'시간으로 먼저 놓고 대명사로 검산',n:'두 단서가 같은 배열을 가리키면 확정'}],
  pts:['(B)의 <em>still crying</em>은 울 일이 먼저 있어야 하고, <em>Mr. Park arrived</em>는 부른 일이 먼저 있어야 합니다.',
       '(D)의 <em>him</em>은 끌어올릴 사람이 먼저 미끄러져야 받을 수 있습니다.',
       '(C)만 (A)의 Ali · pond를 받고 앞 사건이 필요 없어 첫 자리입니다.'],
  dur:17,still:15.5,
  draw(c,t){
    const FS=17,BX=40,BW=720,TX=106;
    const ga=ease(seg(t,.2,.8));
    rr(c,BX,26,BW,46,12,'#13263B',C.line,1.5,{alpha:ga});pill(c,'(A)',70,49,K.amb,{size:14,alpha:ga});
    const G=rich(c,'Mr. Park asked Dana to watch his nephew {Ali} at the pond.',TX,49,{size:FS,hl:t>3.4?K.ok:C.text,alpha:ga});
    const BL={B:{col:K.pk,s:'{The boy} was {still} crying when {Mr. Park arrived}.',hl:[K.pk,K.pk,K.pk]},
              C:{col:K.ok,s:'{Ali} chased a duck and {slipped} on the wet stones.',hl:[K.ok,K.cy]},
              D:{col:K.cy,s:'Dana pulled {him} back and {called his uncle}.',hl:[K.cy,K.vi]}};
    const H=46,GAP=12,tops=o=>{const r={};o.forEach((k,i)=>r[k]=88+i*(H+GAP));return r;};
    const O0=tops(['B','C','D']),O1=tops(['C','D','B']),m=ease(seg(t,6.2,7.6)),ba=ease(seg(t,.8,1.4)),sp={};
    ['B','C','D'].forEach(k=>{const y=lerp(O0[k],O1[k],m),b=BL[k];if(ba<=0)return;
      rr(c,BX,y,BW,H,12,K.card,C.line,1.5,{alpha:ba});pill(c,`(${k})`,70,y+23,b.col,{size:14,alpha:ba});
      sp[k]=rich(c,b.s,TX,y+23,{size:FS,hl:t>2?b.hl:C.text,alpha:ba}).spans;});
    // 첫 자리 시험
    const fl=(s,col,a0,a1)=>{if(s)hbox(c,s,FS,col,seg(t,a0,a0+.3)*(1-seg(t,a1,a1+.4)));};
    if(ba>0){fl(sp.B[1],K.no,2,4.4);fl(sp.B[2],K.no,2.2,4.4);fl(sp.D[0],K.no,2.6,4.4);fl(sp.C[0],K.ok,3.4,5);}
    const ft=ease(seg(t,2.4,2.9))*(1-ease(seg(t,5.6,6.1)));
    rich(c,'첫 자리? (B) {still} · {arrived} — 앞 사건 필요   (D) {him} — 미끄러진 사람 필요',BX,280,{size:16,hl:K.no,color:C.muted,alpha:ft});
    rich(c,'(C)의 {Ali}는 (A)의 Ali를 받고, 앞 사건이 필요 없다 → 첫 자리',BX,312,{size:16,hl:K.ok,color:C.muted,alpha:ease(seg(t,3.6,4.1))*(1-ease(seg(t,5.6,6.1)))});
    if(ba>0&&G.spans[0]&&sp.C[0]){const k=ease(seg(t,3.4,4))*(1-ease(seg(t,5.6,6.1)));
      if(k>0)bend(c,(G.spans[0].x0+G.spans[0].x1)/2,G.spans[0].y+12,(sp.C[0].x0+sp.C[0].x1)/2,sp.C[0].y-12,-30,K.ok,{k,w:2,hs:8,alpha:k});}
    // 배열 뒤 연결
    const ln=(a,b,col,k)=>{if(a&&b&&k>0)bend(c,(a.x0+a.x1)/2,a.y+11,(b.x0+b.x1)/2,b.y-11,-16,col,{k,w:2.2,hs:9});};
    if(ba>0){ln(sp.C[1],sp.D[0],K.cy,ease(seg(t,8,8.7)));ln(sp.D[1],sp.B[2],K.vi,ease(seg(t,9.2,9.9)));}
    // 네 칸 이름
    const CELL=[['상황','A',49],['문제','C',O1.C+23],['행동','D',O1.D+23],['결과','B',O1.B+23]];
    CELL.forEach(([s,k,y],i)=>{const a=ease(seg(t,10.4+i*.4,10.9+i*.4));pill(c,s,850,y,[K.amb,K.ok,K.cy,K.pk][i],{size:15,alpha:a});
      if(i&&a>0){c.save();c.globalAlpha*=a;arrow(c,850,CELL[i-1][2]+14,850,y-14,C.dim,1.6,7);c.restore();}});
    rich(c,'정답 {(C) → (D) → (B)}   ·   him은 미끄러진 Ali, arrived는 부른 뒤',BX,380,{size:19,hl:K.ok,alpha:ease(seg(t,12,12.6))});
    rich(c,'시간으로 놓고 {대명사 · 정관사}로 검산 — 두 단서가 같은 배열이면 확정',BX,430,{size:17,hl:K.amb,color:C.muted,alpha:ease(seg(t,12.8,13.4))});
  }});
