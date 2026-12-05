/* 수능 영어 1~3장(듣기 · 글의 핵심 · 세부 내용)에 보탠 장면 — 최상위 이름은 EB_ 로 시작한다. 도구(rich · pill · rr · mk · strike · bend …)는 첫 파일(english-scenes.js)에 있다.
   그림 속 영어 문장은 장 노트(content/en-1.mjs)에 직접 만든 예문을 그대로 또는 짧게 줄여 쓴 것이다. */
function EB_g(c,a,fn){if(a<=.02)return;c.save();c.globalAlpha*=clamp(a);fn();c.restore();}   // 투명도를 걸고 그리기
function EB_arrow(c,x1,y1,x2,y2,col,a,w,hd){EB_g(c,a,()=>arrow(c,x1,y1,x2,y2,col,w||2.5,hd||10));}
function EB_path(c,P,k,col,w,o){const L=[];let tot=0;for(let i=1;i<P.length;i++){const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);L.push(d);tot+=d;}   // 꺾은선의 앞쪽 k만큼 + 화살촉
  let q=clamp(k)*tot;const o2=[P[0]];let ang=0;
  for(let i=0;i<L.length;i++){const dx=P[i+1][0]-P[i][0],dy=P[i+1][1]-P[i][1];ang=Math.atan2(dy,dx);
    if(q>=L[i]){o2.push(P[i+1]);q-=L[i];}else{const u=q/L[i];o2.push([P[i][0]+dx*u,P[i][1]+dy*u]);break;}}
  if(k<=.01)return;poly(c,o2,col,w||2.2,o||{});const e=o2[o2.length-1];head(c,e[0],e[1],ang,col,10,(o||{}).alpha);}

/* ───────── Ⅰ-4 응답 화행 거르기 ───────── */
S.push({u:0,ch:'11~15번 응답',title:'응답 — 마지막 말의 화행으로 거른다',file:'01-listening.html',
  sub:'마지막 말이 하는 일(질문·제안·거절·감사)을 먼저 적고, 화행 → 앞 대화 → 새 계획의 세 체로 선지를 거릅니다.',
  fx:[{w:1,f:'질문 → 대답 · 제안 → 수락 · 거절 · 조건',n:'나쁜 소식 → 공감 · 감사 → Don’t mention it'},
      {w:1,f:'체 ① 화행이 맞나',n:'질문을 감사 인사로 받으면 탈락'},
      {w:1,f:'체 ② 앞 대화와 모순 없나',n:'Ben은 못 온다고 이미 말했다'},
      {w:1,f:'체 ③ 새 계획을 만들지 않나',n:'대화에 없는 영화 · 모임 취소는 탈락'}],
  pts:['응답은 <em>문법이 자연스러운 문장</em>을 고르는 일이 아닙니다. 마지막 말이 하는 일에 맞는 말입니다.',
       '<em>I wish I could, but…</em>은 거절입니다. but 뒤가 실제 대답입니다.',
       '화행이 맞아도 대명사(it · that · then)가 가리키는 대상이 어긋나면 버립니다.'],
  dur:16,still:14,
  draw(c,t){
    const a0=ease(seg(t,.2,.8)),a1=ease(seg(t,.8,1.4)),a2=ease(seg(t,1.9,2.5));
    T(c,'앞 대화: Ben은 못 온다 · 셋은 그대로 간다',40,40,{size:16,color:C.muted,alpha:a0});
    rr(c,40,64,540,50,16,'#132538','#3A5470',1.5,{alpha:a1});
    rich(c,'W: {Should I change} the reservation to three?',60,89,{size:19,hl:K.cy,alpha:a1});
    pill(c,'화행 = 질문 + 제안 → 수락 · 거절 · 조건',772,89,K.amb,{size:15,alpha:a2});
    const G=[470,620,770],GL=['① 화행','② 앞 대화','③ 새 계획'],ga=ease(seg(t,3,3.6));
    G.forEach((x,j)=>{EB_g(c,ga,()=>poly(c,[[x,178],[x,462]],C.dim,1.6,{dash:[5,5]}));pill(c,GL[j],x,158,K.amb,{size:15,alpha:ga});});
    const R=[{s:'You’re welcome.',f:0,tag:'감사가 아님'},{s:'Ben will join us at six.',f:1,tag:'모순'},
             {s:'Yes, please. Three is enough.',f:-1},{s:'Let’s see a movie, too.',f:2,tag:'새 계획'},
             {s:'Let’s cancel the dinner.',f:2,tag:'목적 바꿈'}];
    const ca=ease(seg(t,2.4,3)),V=130,T0=4.2,p=400+Math.max(0,t-T0)*V;
    R.forEach((r,j)=>{const y=206+j*58,stop=r.f<0?900:G[r.f]-16,x=Math.min(p,stop),tS=T0+(stop-400)/V,fk=ease(seg(t,tS,tS+.5));
      const good=r.f<0;
      if(good&&fk>0)rr(c,28,y-22,900,44,12,'rgba(123,224,127,.10)',K.ok,1.5,{alpha:fk});
      T(c,r.s,40,y,{size:18,w:good&&fk>0?700:500,color:good&&fk>0?K.ok:C.text,alpha:ca*(good?1:lerp(1,.5,fk))});
      if(!good)strike(c,40,40+tw(c,r.s,18),y,fk,K.no,2.5);
      if(t>T0)dot(c,x,y,7,good?K.ok:(fk>0?K.no:K.cy),{glow:8});
      if(!good&&fk>0){mk(c,G[r.f],y,false,8,fk);pill(c,r.tag,G[r.f]+64,y,K.pk,{size:14,alpha:fk});}
      if(good)mk(c,880,y,true,10,fk);});
    rich(c,'답 = {화행이 맞고} · {모순이 없고} · {새 계획이 없는} 말',480,512,{size:19,align:'center',hl:K.ok,alpha:ease(seg(t,9.4,10))});
  }});

/* ───────── Ⅰ-5 할 일 — 시간 · 사람 ───────── */
S.push({u:0,ch:'5번 할 일',title:'할 일 — 앞으로 · 그 사람 · 하기로 한 일',file:'01-listening.html',
  sub:'대화에 나온 일을 이미 끝난 쪽과 앞으로 할 쪽으로 나누고, 발문이 지목한 사람의 앞으로 할 일만 남깁니다.',
  fx:[{w:1,f:'I’ve already · I did → 이미 끝남',n:'끝난 일은 할 일이 아니다'},
      {w:1,f:'I’ll · Let me · I need to → 앞으로',n:'말한 사람이 하기로 한 일'},
      {w:1,f:'Could you · Why don’t you → 상대에게 넘김',n:'상대가 받아들여야 그 사람의 일'},
      {w:1,f:'발문의 남자 / 여자',n:'다른 사람의 할 일은 매력적인 오답'}],
  pts:['할 일 문항의 오답은 대개 <em>대화에 실제로 나온 일</em>입니다. 다만 이미 끝났거나 다른 사람의 일입니다.',
       '부탁(Could you…?)은 상대가 받아들여야 상대의 일이 됩니다. 이미 했다고 답하면 할 일에서 빠집니다.',
       '대화가 끝난 때를 기준선으로 그어 두면, 시제가 일의 자리를 정해 줍니다.'],
  dur:16,still:14.5,
  draw(c,t){
    const L=[{s:'[M:] I’ve {already} booked the bus.',at:.3},{s:'[W:] Then {I’ll} print the maps now.',at:2.1},
             {s:'[M:] Could {you} call the museum?',at:3.9},{s:'[W:] I {called} them this morning.',at:5.7},
             {s:'[M:] And {I’ll} pack the snacks.',at:7.5}];
    const ends=[];
    L.forEach((l,j)=>{const y=52+j*44,a=ease(seg(t,l.at,l.at+.5)),sp=l.s.startsWith('[M')?K.cy:K.pk;
      const r=rich(c,l.s,40,y,{size:18,hl:K.amb,mk:sp,alpha:a});ends.push([r.x1,y]);});
    const TY=380,ta=ease(seg(t,.4,1));
    EB_g(c,ta,()=>{poly(c,[[60,TY],[900,TY]],C.dim,2);poly(c,[[480,TY-52],[480,TY+40]],K.amb,2.5);});
    T(c,'대화가 끝난 때',480,TY-66,{size:15,align:'center',color:K.amb,alpha:ta});
    T(c,'← 이미 끝난 일',270,TY+66,{size:16,align:'center',color:C.muted,alpha:ta});
    T(c,'앞으로 할 일 →',690,TY+66,{size:16,align:'center',color:C.muted,alpha:ta});
    const fin=ease(seg(t,10,10.6));
    const CD=[{s:'버스 예약 · 남',from:0,at:1,to:[180,TY-28],who:'M'},
              {s:'지도 인쇄 · 여',from:1,at:2.8,to:[610,TY-28],who:'W',ans:1},
              {s:'박물관 전화 · 여',from:2,at:4.6,to:[800,TY-28],who:'W',move:[6.4,[370,TY-28]]},
              {s:'간식 챙기기 · 남',from:4,at:8.2,to:[760,TY+24],who:'M'}];
    CD.forEach(d=>{const k=ease(seg(t,d.at,d.at+.8));if(k<=0)return;const e=ends[d.from];
      let x=lerp(e[0]+70,d.to[0],k),y=lerp(e[1],d.to[1],k);
      if(d.move){const m=ease(seg(t,d.move[0],d.move[0]+.9));x=lerp(x,d.move[1][0],m);y=lerp(y,d.move[1][1],m);}
      const col=d.who==='M'?K.cy:K.pk,good=d.ans&&fin>0,dim=!d.ans?lerp(1,.4,fin):1;
      const pr=pill(c,d.s,x,y,good?K.ok:col,{size:15,alpha:dim,fill:good?'rgba(123,224,127,.18)':undefined});
      if(fin>0&&!d.ans)mk(c,pr.x1+12,y,false,6,fin);
      if(good)mk(c,pr.x1+14,y,true,9,fin);});
    const qa=ease(seg(t,9.4,10));
    rr(c,600,40,320,96,14,'rgba(255,122,138,.08)',K.pk,1.5,{alpha:qa});
    T(c,'발문: 여자가 할 일',620,70,{size:19,w:700,alpha:qa});
    rich(c,'→ {앞으로} · {여자} · 하기로 한 일',620,108,{size:17,hl:[K.ok,K.pk],alpha:qa});
    rich(c,'끝난 일 ✕ · 남자의 일 ✕ → 답 {지도 인쇄}',480,512,{size:19,align:'center',hl:K.ok,alpha:ease(seg(t,11.2,11.8))});
  }});

/* ───────── Ⅱ-3 심경 변화 — 전환점 ───────── */
S.push({u:1,ch:'19번 심경',title:'심경 변화 — 전환점에서 잘라 양쪽을 따로 읽는다',file:'02-main-idea.html',
  sub:'감정은 행동으로 보여 주므로, 전환점에서 글을 자르고 앞쪽 행동은 앞 감정어로, 뒤쪽 행동은 뒤 감정어로 옮깁니다.',
  fx:[{w:1,f:'행동 → 감정어로 번역',n:'손이 떨림 · 가만히 못 있음 → nervous'},
      {w:1,f:'전환 = but · when · later · 새 소식 · 결과',n:'그 앞과 뒤를 따로 읽는다'},
      {w:1,f:'앞 감정 → 뒤 감정',n:'순서가 반대면 같은 두 낱말이라도 오답'}],
  pts:['글은 대개 「불안하다」고 쓰지 않고 <em>손이 떨렸다</em>고 씁니다. 행동이 감정의 증거입니다.',
       '글 전체의 평균 감정 하나를 고르지 않습니다. 두 칸이고, 각 칸은 자기 구간의 증거만 봅니다.',
       'confident → proud는 그럴듯하지만, 앞 구간에 <em>손 떨림</em>이 있으면 confident가 성립하지 않습니다.'],
  dur:15,still:13.5,
  draw(c,t){
    const LC=[{s:'kept folding the corner of her score',y:92},{s:'could not sit still',y:146},{s:'hands shook · missed the first note',y:200}];
    const RC=[{s:'the judges nodded',y:119},{s:'shoulders dropped · smiled',y:173}];
    const cut=ease(seg(t,3.7,4.5)),split=ease(seg(t,4.4,5.2));
    LC.forEach((q,j)=>{const a=ease(seg(t,.3+j*.7,.9+j*.7)),x=60-14*split;
      rr(c,x,q.y-20,360,40,12,K.card,split>0?K.amb+'88':C.line,1.5,{alpha:a});T(c,q.s,x+180,q.y,{size:16,align:'center',alpha:a});});
    RC.forEach((q,j)=>{const a=ease(seg(t,2.4+j*.7,3+j*.7)),x=540+14*split;
      rr(c,x,q.y-20,360,40,12,K.card,split>0?K.ok+'88':C.line,1.5,{alpha:a});T(c,q.s,x+180,q.y,{size:16,align:'center',alpha:a});});
    if(cut>0){EB_g(c,1,()=>poly(c,[[480,64],[480,lerp(64,232,cut)]],K.amb,3,{dash:[8,6]}));}
    pill(c,'전환점: 다시 시작해 끝까지 연주',480,258,K.amb,{size:15,alpha:ease(seg(t,4.4,5))});
    const ar=ease(seg(t,5.4,6.1));
    EB_arrow(c,226,224,226,300,K.amb,ar);EB_arrow(c,734,197,734,300,K.ok,ar);
    const fa=ease(seg(t,6.1,6.8));
    T(c,'nervous',226,328,{size:30,w:700,align:'center',color:K.amb,alpha:fa});
    T(c,'relieved',734,328,{size:30,w:700,align:'center',color:K.ok,alpha:fa});
    T(c,'불안 · 긴장',226,362,{size:15,align:'center',color:C.muted,alpha:fa});
    T(c,'걱정이 풀림 · 안도',734,362,{size:15,align:'center',color:C.muted,alpha:fa});
    const ma=ease(seg(t,6.8,7.4));EB_arrow(c,330,328,620,328,C.muted,ma,2,10);
    const O=[{s:'{nervous → relieved}',good:1,at:8},{s:'relieved → nervous',why:'순서가 반대',at:9},{s:'confident → proud',why:'앞 구간에 손 떨림',at:10}];
    O.forEach((o,j)=>{const y=414+j*42,a=ease(seg(t,o.at,o.at+.5));if(a<=0)return;
      rich(c,o.s,300,y,{size:19,hl:K.ok,alpha:a,color:o.good?C.text:C.muted});
      mk(c,276,y,!!o.good,8,a);
      if(o.why)T(c,o.why,560,y,{size:16,color:K.pk,alpha:a});});
  }});

/* ───────── Ⅱ-4 함축 의미 — 앞 상황 + 뒤 결과 ───────── */
S.push({u:1,ch:'21번 함축',title:'함축 의미 — 직역을 지우고 앞뒤 장면으로 채운다',file:'02-main-idea.html',
  sub:'밑줄을 글자 그대로 옮긴 장면이 글에 없으면 비유입니다. 그 뜻은 사전이 아니라 밑줄 앞의 상황과 뒤의 결과가 정합니다.',
  fx:[{w:1,f:'직역한 장면이 글에 있나?',n:'없으면 비유 — 직역 선지는 지운다'},
      {w:1,f:'앞 문장 = 누가 무엇을 했나',n:'잡초를 뽑고 토마토를 지지대에 묶음'},
      {w:1,f:'뒤 문장 = 결과 · 평가',n:'looking at the neat rows'},
      {w:1,f:'함축 = 앞 상황 + 뒤 결과의 환언',n:'방치된 정원을 다시 가꾸어 제 모습을 찾음'}],
  pts:['정원이 실제로 말하는 장면은 글에 없습니다. 그래서 <em>voice</em>는 소리가 아니라 정원의 본모습을 가리키는 비유입니다.',
       'voice를 방송·노래처럼 <em>새 분야</em>로 넓힌 선지도 직역과 같은 실수입니다.',
       '선지를 보기 전에 밑줄 자리에 자기 말 한 줄을 넣어 보고, 그 한 줄과 같은 선지만 남깁니다.'],
  dur:15,still:13.5,
  draw(c,t){
    const a0=ease(seg(t,.2,.8));
    const r=rich(c,'“We finally {gave the garden its voice back},” Mr. Patel said.',480,50,{size:20,align:'center',hl:K.amb,alpha:a0});
    ul(c,r.spans[0],K.amb,15,2.5,ease(seg(t,.8,1.6)));
    const la=ease(seg(t,1.6,2.2)),ls=ease(seg(t,2.9,3.4));
    const lit='직역: 정원이 목소리를 되찾아 노래한다?';
    T(c,lit,380,104,{size:17,align:'center',color:C.muted,alpha:la*lerp(1,.55,ls)});
    const lw=tw(c,lit,17);strike(c,380-lw/2,380+lw/2,104,ls,K.no,2.5);
    pill(c,'장면에 없음 → 비유',760,104,K.pk,{size:15,alpha:ls});
    const ba=ease(seg(t,3.8,4.4)),aa=ease(seg(t,7.6,8.2));
    rr(c,40,150,280,190,14,K.card,K.cy+'99',1.5,{alpha:ba});
    T(c,'앞 문장 — 상황',180,176,{size:16,w:700,align:'center',color:K.cy,alpha:ba});
    ['full of weeds since spring','neighbors pulled the weeds','tied the tomato plants'].forEach((s,j)=>T(c,s,180,220+j*38,{size:16,align:'center',alpha:ease(seg(t,4+j*.4,4.5+j*.4))}));
    rr(c,640,150,280,190,14,K.card,K.ok+'99',1.5,{alpha:aa});
    T(c,'뒤 문장 — 결과',780,176,{size:16,w:700,align:'center',color:K.ok,alpha:aa});
    T(c,'looking at the neat rows',780,236,{size:16,align:'center',alpha:aa});
    T(c,'→ 정돈된 모습',780,276,{size:16,align:'center',color:C.muted,alpha:aa});
    // 가운데 정원: 잡초가 걷히고 줄 맞춘 토마토가 선다
    const gx=350,gy=150,gw=260,gh=190,ga=ease(seg(t,3.8,4.4)),wk=seg(t,5,7.2),tk=seg(t,6.4,8.4);
    rr(c,gx,gy,gw,gh,14,'#14201A','#3E5A44',1.5,{alpha:ga});
    for(let i=0;i<16;i++){const gone=clamp((wk*1.3-i/16)*5);if(gone>=1)continue;
      const x=gx+22+rnd(i+3)*(gw-44),b=gy+gh-22-rnd(i+40)*60,h=24+rnd(i+9)*30,up=gone*30;
      const P=[];for(let q=0;q<=4;q++)P.push([x+(q%2?6:-6),b-up-q*h/4]);
      poly(c,P,'#6E9C5A',2.2,{alpha:ga*(1-gone)});}
    for(let row=0;row<3;row++)for(let col=0;col<4;col++){const i=row*4+col,k=ease(clamp((tk-i/14)*4));if(k<=0)continue;
      const x=gx+44+col*58,y=gy+50+row*54;
      poly(c,[[x,y+20],[x,y+20-34*k]],'#A88B5C',2.5);dot(c,x+6,y-2,7*k,'#FF6B6B',{alpha:k});dot(c,x-7,y+8,5*k,'#7BE07F',{alpha:k});}
    const ca=ease(seg(t,8.8,9.4)),ra=ease(seg(t,9.6,10.2));
    EB_arrow(c,180,344,330,406,K.cy,ca);EB_arrow(c,780,344,630,406,K.ok,ca);
    rr(c,150,412,660,52,14,'rgba(123,224,127,.12)',K.ok,2,{alpha:ra});
    T(c,'방치된 정원을 다시 가꾸어 제 모습을 되찾게 했다',480,438,{size:19,w:700,align:'center',color:K.ok,alpha:ra});
    rich(c,'함축 = {앞 상황} + {뒤 결과}의 환언 · 직역은 ✕',480,506,{size:18,align:'center',hl:[K.cy,K.ok],alpha:ease(seg(t,10.8,11.4))});
  }});

/* ───────── Ⅱ-5 퍼센트포인트 ───────── */
S.push({u:1,ch:'25번 도표',title:'퍼센트포인트 — 빼면 %p, 곱하면 %',file:'03-details.html',
  sub:'두 비율의 차이는 빼서 %p로 말하고, 「기준의 몇 %」는 기준에 곱해서 구하며, 몇 명이 몇 %인지는 전체로 나누어 봅니다.',
  fx:[{w:1,f:'40% − 35% = 5%p',n:'두 비율의 차이 = 퍼센트포인트'},
      {w:1,f:'40의 5% = 40 × 0.05 = 2',n:'「5% 낮다」면 38 — 35와 다르다'},
      {w:1,f:'50명 ÷ 전체 120명 ≈ 42%',n:'표의 50은 50%가 아니다'}],
  pts:['선지가 <em>%p</em>라고 하면 빼기, <em>몇 %</em>라고 하면 기준에 곱하기입니다. 낱말 하나가 계산을 바꿉니다.',
       '인원수 칸의 숫자는 퍼센트가 아닙니다. 전체 합으로 나눈 값만 비율입니다.',
       '그림의 수치는 개념 설명용 예시입니다.'],
  dur:15,still:13.5,
  draw(c,t){
    T(c,'동아리 선택 비율 (예시)',40,40,{size:15,color:C.muted,alpha:ease(seg(t,.2,.7))});
    const X0=130,PX=8,g=ease(seg(t,.3,1.5));
    const row=(lab,v,y,col,a)=>{T(c,lab,120,y,{size:17,align:'right',alpha:a});if(v>0)rr(c,X0,y-15,v*PX,30,6,col,null,0,{alpha:a});};
    row('독서',40*g,96,'#7F9BBB',1);row('체육',35*g,150,'#5D7591',1);
    T(c,'40%',X0+320+10,96,{size:17,w:700,alpha:seg(t,1.3,1.6)});
    const s1=ease(seg(t,2,2.6));
    if(s1>0){EB_g(c,s1,()=>{poly(c,[[X0+320,80],[X0+320,170]],K.amb,1.6,{dash:[4,4]});rr(c,X0+280,135,40,30,4,'rgba(244,181,68,.35)',K.amb,1.5);});
      T(c,'차 5%p',X0+300,190,{size:16,w:700,align:'center',color:K.amb,alpha:s1});}
    T(c,'35%',X0+280+52,150,{size:17,w:700,alpha:seg(t,1.3,1.6)});
    const s2=ease(seg(t,4.6,5.4)),sh=ease(seg(t,5.4,6.4));
    if(s2>0){T(c,'5% 낮다면',120,244,{size:15,align:'right',color:K.pk,alpha:s2});
      dbox(c,X0,229,(40-2*sh)*PX,30,6,K.pk,s2,'rgba(255,122,138,.10)');
      T(c,sh>.95?'38%':'',X0+304+10,244,{size:17,w:700,color:K.pk,alpha:s2});}
    const RX=540;
    rich(c,'두 비율의 차이 → {빼기}',RX,84,{size:18,hl:K.amb,alpha:ease(seg(t,2.4,3))});
    T(c,'40 − 35 = 5%p ✓',RX,114,{size:17,color:C.muted,alpha:ease(seg(t,2.8,3.4))});
    rich(c,'「기준의 몇 %」 → {곱하기}',RX,174,{size:18,hl:K.pk,alpha:ease(seg(t,4.6,5.2))});
    T(c,'40 × 0.05 = 2 → 40 − 2 = 38',RX,204,{size:17,color:C.muted,alpha:ease(seg(t,5.2,5.8))});
    rich(c,'35 ≠ 38 → 「5% 낮다」는 {거짓}',RX,240,{size:17,hl:K.no,alpha:ease(seg(t,6.4,7))});
    const s3=ease(seg(t,8,8.6)),hk=ease(seg(t,9,9.6)),rk=ease(seg(t,10,10.6));
    T(c,'오전 방문자 120명 (예시): 사진 40 · 코딩 30 · 요리 50',40,318,{size:15,color:C.muted,alpha:s3});
    const B0=60,BP=5,SG=[[40,'#5D7591'],[30,'#7F9BBB'],[50,K.cy]];let bx=B0;
    SG.forEach(([v,col],j)=>{const w=v*BP;rr(c,bx,346,w-3,38,6,j===2?col+'55':col,j===2&&hk>0?K.cy:null,2,{alpha:s3,glow:j===2?hk*10:0});
      T(c,String(v),bx+w/2,365,{size:17,w:700,align:'center',alpha:s3});bx+=w;});
    EB_g(c,hk,()=>poly(c,[[B0+60*BP,336],[B0+60*BP,396]],K.amb,2,{dash:[5,4]}));
    T(c,'절반 = 60명',B0+60*BP,414,{size:15,align:'center',color:K.amb,alpha:hk});
    rich(c,'50 ÷ 120 ≈ {42%}',700,352,{size:18,hl:K.cy,alpha:rk});
    rich(c,'50명 ≠ {50%}',700,384,{size:18,hl:K.no,alpha:rk});
    rich(c,'{%p}는 빼기 · {몇 %}는 곱하기 · {몇 명}은 전체로 나누기',480,486,{size:18,align:'center',hl:[K.amb,K.pk,K.cy],alpha:ease(seg(t,11,11.6))});
  }});

/* ───────── Ⅱ-6 안내문 일곱 칸 ───────── */
S.push({u:1,ch:'27~28번 안내문',title:'안내문 — 일곱 칸에 나누고 선지는 한 칸씩',file:'03-details.html',
  sub:'안내문 줄마다 언제·어디·누구·얼마·마감·필수·선택 칸에 나눠 두면, 선지는 해당 칸 하나만 다시 읽어 판정합니다.',
  fx:[{w:1,f:'언제 · 어디 · 누구 · 얼마 · 마감 · 필수 · 선택',n:'안내문의 일곱 칸'},
      {w:1,f:'선지 → 그 칸만 다시 읽기',n:'맞으면 ✓, 한 칸이 바뀌었으면 불일치'},
      {w:1,f:'not the auditorium',n:'제외 장소도 어디 칸에 같이 적는다'}],
  pts:['불일치 선지는 문장 대부분이 맞고 <em>한 칸</em>만 바뀌어 있습니다. 칸을 나눠 두면 그 한 칸이 바로 보입니다.',
       '행사일(4월 12일)과 마감(4월 8일)은 다른 칸입니다. 날짜가 둘이면 칸 이름을 붙여 적습니다.',
       '칸 밖의 정보를 말하는 선지는 글에 없는 내용입니다.'],
  dur:16,still:14.5,
  draw(c,t){
    const na=ease(seg(t,.2,.8));
    rr(c,40,52,420,282,14,K.card,C.line,1.5,{alpha:na});
    T(c,'Photography Workshop',250,80,{size:18,w:700,align:'center',alpha:na});
    const NL=['When: Sat, April 12, 9:30–12:30','Where: Art Room 2, not the auditorium','Who: grades 10 and 11',
              'Fee: $8, due by April 8','Bring: a camera or a phone','Optional: editing hour, 1 p.m.'];
    NL.forEach((s,j)=>T(c,s,60,118+j*36,{size:15,alpha:na}));
    const SL=[['언제','4/12 토 · 9:30–12:30'],['어디','미술실 2 (강당 아님)'],['누구','10·11학년만'],['얼마','8달러'],
              ['마감','4월 8일까지'],['필수','카메라 또는 폰'],['선택','오후 1시 편집']];
    const MAP=[[0],[1],[2],[3,4],[5],[6]],sy=i=>70+i*40;
    const sa=ease(seg(t,.6,1.2));
    SL.forEach((q,i)=>{pill(c,q[0],556,sy(i),K.amb,{size:15,alpha:sa});});
    MAP.forEach((slots,j)=>{const at=1.4+j*.85,k=ease(seg(t,at,at+.6)),fa=ease(seg(t,at+.5,at+.9));
      slots.forEach(i=>{if(k>0&&k<1)dot(c,lerp(60+tw(c,NL[j],15)+8,600,k),lerp(118+j*36,sy(i),k),5,K.amb,{glow:10});
        T(c,SL[i][1],600,sy(i),{size:16,alpha:fa});});});
    const o1=ease(seg(t,7.2,7.8)),p1=ease(seg(t,7.8,8.8)),c1=ease(seg(t,8.8,9.2));
    const s1='③ 참가비 8달러는 4월 8일까지 낸다.',w1=tw(c,s1,17);
    T(c,s1,40,392,{size:17,alpha:o1});
    if(p1>0)EB_path(c,[[48+w1,392],[486,392],[486,sy(4)],[512,sy(4)]],p1,K.ok,2.2);
    mk(c,24,392,true,8,c1);
    const o2=ease(seg(t,9.6,10.2)),p2=ease(seg(t,10.2,11.2)),c2=ease(seg(t,11.2,11.6));
    const s2='② 장소는 강당이다.',w2=tw(c,s2,17);
    T(c,s2,40,440,{size:17,alpha:o2});
    if(p2>0)EB_path(c,[[48+w2,440],[498,440],[498,sy(1)],[512,sy(1)]],p2,K.no,2.2);
    mk(c,24,440,false,8,c2);
    pill(c,'한 칸이 바뀜 → 불일치',700,440,K.no,{size:15,alpha:c2});
    EB_g(c,c2,()=>rr(c,520,sy(1)-18,400,36,10,'rgba(255,107,107,.10)',K.no,1.5));
    rich(c,'안내문은 {칸}으로 · 선지는 {그 칸만} 다시 읽기',480,500,{size:18,align:'center',hl:K.amb,alpha:ease(seg(t,12,12.6))});
  }});

/* ───────── Ⅱ-7 금지 · 필수 아님 ───────── */
S.push({u:1,ch:'27~28번 안내문',title:'금지와 필수 아님 — must not ≠ don’t have to',file:'03-details.html',
  sub:'안내문 문장을 「반드시 해야 함 · 해도 되고 안 해도 됨 · 하면 안 됨」 세 칸에 넣으면, 필수 아님을 금지로 읽는 실수가 보입니다.',
  fx:[{w:1,f:'must · required · mandatory',n:'반드시 해야 함'},
      {w:1,f:'optional · don’t have to · not required · will be provided',n:'해도 되고 안 해도 됨'},
      {w:1,f:'must not · not allowed · prohibited',n:'하면 안 됨'}],
  pts:['<em>don’t have to</em>는 「안 해도 된다」입니다. 하면 안 된다는 금지가 아닙니다.',
       '「삼각대는 제공됩니다」는 가져오지 않아도 된다는 뜻입니다. 가져오면 안 된다는 말은 없습니다.',
       '선지가 칸을 한 칸 옮기면(필수 아님 → 금지, 선택 → 필수) 그 선지가 불일치입니다.'],
  dur:16,still:14.5,
  draw(c,t){
    T(c,'이 문장은 어느 칸?',480,40,{size:16,align:'center',color:C.muted,alpha:ease(seg(t,.2,.7))});
    const Z=[{x:40,lab:'반드시 해야 함',sub:'must · required',col:K.cy},{x:334,lab:'해도 되고 안 해도 됨',sub:'optional · don’t have to',col:K.ok},
             {x:628,lab:'하면 안 됨',sub:'must not · not allowed',col:K.no}],ZW=292,ZY=200,za=ease(seg(t,.4,1));
    Z.forEach(z=>{rr(c,z.x,ZY,ZW,190,14,z.col+'12',z.col+'99',1.5,{alpha:za});
      T(c,z.lab,z.x+ZW/2,ZY+24,{size:18,w:700,align:'center',color:z.col,alpha:za});
      T(c,z.sub,z.x+ZW/2,ZY+52,{size:14,align:'center',color:C.muted,alpha:za});});
    const CH=[{s:'You must bring an ID card.',g:'신분증은 꼭 가져와야 한다',z:0,y:290,at:1},
              {s:'Tripods will be provided.',g:'삼각대 제공 → 안 가져와도 된다',z:1,y:290,at:3.4},
              {s:'You don’t have to sign up.',g:'등록하지 않아도 된다',z:1,y:342,at:5.8,trap:1},
              {s:'Pets are not allowed.',g:'반려동물은 데려오면 안 된다',z:2,y:290,at:9.6}];
    CH.forEach(q=>{const ap=ease(seg(t,q.at,q.at+.5));if(ap<=0)return;
      const zx=Z[q.z].x+ZW/2;let x=480,y=100,k=ease(seg(t,q.at+1.3,q.at+2));
      let tx=zx,ty=q.y,bad=0;
      if(q.trap){const k1=ease(seg(t,q.at+1.3,q.at+2)),bk=ease(seg(t,q.at+2.6,q.at+3.4));bad=ease(seg(t,q.at+2,q.at+2.4))*(1-bk);
        const wx=Z[2].x+ZW/2;x=lerp(lerp(480,wx,k1),zx,bk);y=lerp(100,q.y,k1);k=k1;}
      else{x=lerp(480,tx,k);y=lerp(100,ty,k);}
      const size=lerp(21,15,k),col=bad>0?K.no:Z[q.z].col;
      const pr=pill(c,q.s,x,y,col,{size,alpha:ap});
      T(c,q.g,480,146,{size:16,align:'center',color:C.muted,alpha:ap*(1-k)});
      if(bad>0){mk(c,pr.x1+14,y,false,8,bad);T(c,'금지가 아니다!',x,y+34,{size:15,align:'center',color:K.no,alpha:bad});}});
    rich(c,'{will be provided} = 가져오지 않아도 됨 · 가져오면 안 된다는 뜻은 아님',480,506,{size:17,align:'center',hl:K.ok,color:C.muted,alpha:ease(seg(t,12.4,13))});
    rich(c,'{don’t have to} = 안 해도 됨   ≠   {must not} = 하면 안 됨',480,456,{size:19,align:'center',hl:[K.ok,K.no],alpha:ease(seg(t,11.8,12.4))});
  }});
