/* 국어 모션 노트 장면 (2) — 독서 01~05장(단원 Ⅴ 독서·문법). build-motion.mjs 가 korean-scenes.js 뒤에 붙인다.
   korean-scenes.js 의 도구(KC, ra, fin, win, rr, K, kw, mark, hiText, arw, chk, crs …)를 그대로 쓴다. 이 파일의 최상위 이름은 모두 KB_ 로 시작한다.
   그림 속 문장과 수치는 노트(content/ko-1.mjs)의 학습용 예로, 설명용으로 새로 지은 것이다. */
function KB_cell(c,x,y,w,h,col,a,on){rr(c,x,y,w,h,10,on?ra(col,.22):'#0E1B2A',on?col:C.line,on?2.2:1.2,a);}

/* ───────── Ⅴ 독서: 접속어가 정하는 화살표 ───────── */
const KB_CON=[['비용이 크다','그러나','의료비가 준다','vs','뒤가 앞을 제한·전환'],
 ['의료비가 준다','따라서','함께 비교하자','→','뒤는 결과·필자의 정리'],
 ['공개 정보','즉','누구나 보는 정보','=','새 조건이 아닌 같은 말'],
 ['공개 정보','예를 들어','게시판의 글','예시','원리의 한 사례일 뿐'],
 ['장점이 있다','한편','한계도 있다','병치','다른 측면 — 부정 아님']];
S.push({u:4,ch:'독서',title:'접속어가 정하는 화살표',file:'01-reading-strategy.html',
  sub:'접속어는 내용이 아니라 두 문장의 관계를 알리는 표지라서, 표지를 보면 메모에 그을 화살표(대조·결론·환언·예시·병치)가 정해집니다.',
  fx:[{w:1,f:'그러나 → vs',n:'뒤가 앞을 제한하거나 뒤집는다 — 필자의 문장은 전환 뒤에 있는 일이 많다'},
      {w:1,f:'따라서 → 결론 · 즉 → 같은 말',n:'즉 뒤는 새 조건이 아니라 앞 문장의 환언'},
      {w:1,f:'예를 들어 → 사례 · 한편 → 병치',n:'사례는 원리의 전부가 아니고, 한편은 부정이 아니다'}],
  pts:['문단 옆에는 문장을 베끼지 말고 <em>관계</em>만 적습니다: = 정의 · → 인과 · vs 대조 · ※ 예외.',
       '「한편」을 「그러나」로 읽으면, 필자가 함께 인정한 다른 측면이 앞 문단의 부정으로 바뀝니다.',
       '「즉」 뒤를 새 조건으로 세면 조건이 하나 늘어난 오답이 됩니다.',
       '그림의 문장은 노트 예제에서 가져온 학습용 예입니다.'],
  dur:14,still:11,
  draw(c,t){
    const col=KC[4];
    K(c,'접속어는 관계의 표지 — 표지를 보면 메모에 그을 화살표가 정해집니다',480,48,{size:16,color:C.muted,alpha:fin(t,.1)});
    const scan=t>10.5?Math.floor((t-10.5)/.7)%5:-1;
    KB_CON.forEach(([a,cn,b,sym,memo],i)=>{const y=125+i*76,t0=.6+i*1.9,a1=fin(t,t0),a2=fin(t,t0+.3),fly=ease(seg(t,t0+.6,t0+1.3)),a3=fin(t,t0+1.2),a4=fin(t,t0+1.5),on=i===scan;
      KB_cell(c,30,y-28,500,56,col,a1,on);
      T(c,a,225,y,{size:17,align:'right',color:C.muted,alpha:a1});
      const cw=kw(c,cn,17,700)+22;
      rr(c,290-cw/2,y-17,cw,34,10,ra(KC[0],.25),KC[0],1.6,a2);
      K(c,cn,290,y,{w:700,color:KC[0],alpha:a2});
      T(c,b,290+cw/2+10,y,{size:17,color:C.muted,alpha:a1});
      if(fly>0&&fly<1){const x=lerp(290,605,fly);rr(c,x-cw/2,y-17,cw,34,10,ra(KC[0],.18),KC[0],1.2,1-fly);}
      arw(c,515,y,562,y,C.dim,2,9,a3);
      rr(c,570,y-20,70,40,12,ra(col,.25),col,2,a3);
      K(c,sym,605,y,{size:18,w:700,color:col,alpha:a3});
      T(c,memo,660,y,{size:17,alpha:a4});});
    K(c,'메모 기호 — = 정의 · → 인과 · vs 대조 · ※ 예외',480,505,{size:15,color:C.dim,alpha:fin(t,9.8)});
  }});

/* ───────── Ⅴ 독서: 선지를 절로 자르기 ───────── */
S.push({u:4,ch:'독서',title:'선지를 절로 자르기 — 부분 정답 거르기',file:'01-reading-strategy.html',
  sub:'선지는 「~이며」「~므로」로 이어진 절 여러 개라서, 절마다 근거와 대조해 하나라도 어긋나면 선지 전체가 거짓입니다.',
  fx:[{w:1,f:'선지 = 절1 그리고 절2 그리고 …',n:'모든 절이 참이어야 선지가 참'},
      {w:1,f:'부분 정답',n:'앞절은 맞고 뒷절이 어긋난 선지 — 조건 하나를 지운 꼴이 많다'},
      {w:1,f:'절마다 근거 문장',n:'근거를 문단 번호로 짚을 수 없으면 그 절은 글 밖 정보'}],
  pts:['지문의 조건은 <em>날짜 그리고 작성자</em> 두 개입니다. 날짜만 있으면 기준을 채우지 못합니다.',
       '앞절이 맞는 선지가 가장 위험합니다. 맞는 절에서 멈추면 부분 정답을 통째로 고르게 됩니다.',
       '불일치 발문이면 이 선지가 바로 정답 후보입니다. 참·거짓을 적은 뒤 발문을 다시 봅니다.'],
  dur:14,still:12,
  draw(c,t){
    const col=KC[4],good=KC[2],bad=KC[1],a0=fin(t,.1),a1=fin(t,.8),a2=fin(t,1.6);
    rr(c,40,42,880,58,14,ra(KC[0],.1),KC[0],1.5,a0);
    T(c,'지문',62,71,{size:15,w:700,color:KC[0],alpha:a0});
    hiText(c,'기록은 날짜와 작성자가 모두 있어야 한다',480,71,{size:19,align:'center',alpha:a0},['모두'],ra(KC[0],.4),fin(t,.5));
    K(c,'사례 · 이 메모에는 날짜가 있고 작성자는 없다',480,135,{size:17,color:C.muted,alpha:a1});
    const s1='① 메모에 날짜가 있으므로,',s2='이 메모는 기록이다',w1=kw(c,s1,19),w2=kw(c,s2,19),tot=w1+12+w2,
      x1s=480-tot/2,x2s=x1s+w1+12,m=ease(seg(t,4.2,5.4)),x1=lerp(x1s,250-w1/2,m),x2=lerp(x2s,710-w2/2,m),y=lerp(205,295,m);
    rr(c,lerp(150,250-w1/2-16,m),y-28,lerp(660,w1+32,m),56,14,'#0E1B2A',col,1.6,a2);
    if(m>0)rr(c,710-w2/2-16,y-28,w2+32,56,14,'#0E1B2A',col,1.6,m);
    T(c,s1,x1,y,{size:19,alpha:a2});T(c,s2,x2,y,{size:19,alpha:a2});
    const cut=win(t,3,4.8,.3),cx=x1s+w1+6;
    if(cut>0){poly(c,[[cx,170],[cx,242]],KC[0],2.5,{dash:[6,5],alpha:cut});K(c,'절로 자르기',cx,158,{size:14,color:KC[0],alpha:cut});}
    const c1=fin(t,6.2),c2=fin(t,7.6),c3=fin(t,8.6);
    chk(c,128,372,11,good,c1);T(c,'사례에 날짜가 있다 — 참',150,372,{size:16,alpha:c1});
    crs(c,590,372,10,bad,c2);T(c,'작성자가 없다 — 거짓',610,372,{size:16,alpha:c2});
    T(c,'기준은 날짜 그리고 작성자',610,404,{size:15,color:C.muted,alpha:c3});
    const r=fin(t,9.6);
    K(c,'참 그리고 거짓 → 선지 전체 거짓',480,455,{size:20,w:700,color:bad,alpha:r});crs(c,680,455,11,bad,r);
    K(c,'앞절이 맞는 선지가 가장 위험합니다 — 「~이며」「~므로」 뒤까지 대조',480,505,{size:15,color:C.muted,alpha:fin(t,10.6)});
  }});

/* ───────── Ⅴ 독서: 갑·을·필자 — 절충 ───────── */
const KB_CASE=[{k:'ㄱ',l:['거짓말로','피해를 줄였다'],yes:true,v:'규칙 위반 → 옳지 않다',sum:'ㄱ 거짓말로 피해를 줄임 → 금지된 영역 → 을의 기준 → 옳지 않다'},
 {k:'ㄴ',l:['규칙에 없는 방식으로','모두의 이로움을 늘렸다'],yes:false,v:'이로움 증가 → 옳다',sum:'ㄴ 규칙에 없는 방식 → 침묵하는 영역 → 갑의 기준 → 옳다'}];
S.push({u:4,ch:'독서',title:'갑·을·필자 — 절충은 영역을 나눈다',file:'02-humanities.html',
  sub:'절충하는 필자는 두 입장을 섞는 것이 아니라 영역을 나누므로, 사례가 어느 영역인지 먼저 정해야 필자의 판단이 나옵니다.',
  fx:[{w:1,f:'갑: 결과 기준',n:'전체의 이로움이 늘면 옳다'},{w:1,f:'을: 규칙 기준',n:'규칙에 어긋나면 결과가 좋아도 옳지 않다'},
      {w:1,f:'필자: 금지된 영역은 을, 침묵하는 영역은 갑',n:'「필자 = 갑」이나 「필자 = 을」로 쓰면 조건이 사라진 오답'}],
  pts:['사례를 먼저 <em>영역</em>에 넣고, 그 영역의 기준으로 판단합니다. 영역을 정하지 않고 필자를 말하지 않습니다.',
       '「필자는 결과를 보므로 옳다고 본다」는 금지된 영역의 사례에서 틀립니다.',
       '갑·을·필자를 세 칸으로 나눠 두면 선지의 주어만 보고도 칸이 바뀐 선지를 걸러 냅니다.'],
  dur:15,still:14,
  draw(c,t){
    const P=KC[3],A=KC[0],col=KC[4];
    K(c,'필자의 기준: 규칙이 금지한 행위는 을, 규칙이 침묵하는 행위는 갑',480,46,{size:16,color:C.muted,alpha:fin(t,.1)});
    const dx=400,dy=205;
    poly(c,[[dx,dy-58],[dx+72,dy],[dx,dy+58],[dx-72,dy]],col,2,{close:true,fill:ra(col,.08),alpha:fin(t,.3)});
    K(c,'규칙이',dx,dy-12,{size:16,alpha:fin(t,.3)});K(c,'금지했나?',dx,dy+12,{size:16,alpha:fin(t,.3)});
    const bx=[[600,95,P,'을 — 규칙 기준'],[600,235,A,'갑 — 결과 기준']];
    bx.forEach(([x,y,cl,nm])=>{rr(c,x,y,320,92,14,ra(cl,.1),cl,1.6,fin(t,.5));K(c,nm,x+160,y+28,{size:18,w:700,color:cl,alpha:fin(t,.5)});});
    arw(c,472,dy-6,598,145,C.dim,2,9,fin(t,.6));arw(c,472,dy+6,598,280,C.dim,2,9,fin(t,.6));
    T(c,'예',530,158,{size:15,color:P,alpha:fin(t,.6)});T(c,'아니오',512,262,{size:15,color:A,alpha:fin(t,.6)});
    KB_CASE.forEach((e,i)=>{const s0=.4+i*6.6,act=win(t,s0,i?99:s0+6.6,.3),tt=t-s0;
      if(act>0){rr(c,40,150,230,110,14,'#0E1B2A',col,1.6,act);
        T(c,e.k,58,170,{size:15,w:700,color:col,alpha:act});K(c,e.l[0],155,190,{alpha:act});K(c,e.l[1],155,222,{alpha:act});
        let px,py;const m1=ease(seg(tt,1,2)),m2=ease(seg(tt,2.8,3.8)),ty=e.yes?140:281;
        if(tt<2.8){px=lerp(270,328,m1);py=dy;}else{px=lerp(472,598,m2);py=lerp(dy,ty,m2);}
        if(tt>.9&&tt<4.3)dot(c,px,py,8,col,{glow:14,alpha:act});
        if(tt>2&&tt<3.2)poly(c,[[dx,dy-58],[dx+72,dy],[dx,dy+58],[dx-72,dy]],col,3.5,{close:true,alpha:act*win(tt,2,3.2,.2)});
        const vy=e.yes?95:235,va=fin(tt,4)*act;
        K(c,e.v,760,vy+64,{size:17,w:600,color:e.yes?KC[1]:KC[2],alpha:va});}
      const sa=fin(t,s0+4.4);
      K(c,e.sum,480,385+i*44,{size:16,color:C.text,alpha:sa});});
    const fa=fin(t,13);
    crs(c,170,490,9,KC[1],fa);
    T(c,'「필자는 모든 행위를 결과로 판단한다」 — 영역 조건을 지운 오답',190,490,{size:16,color:C.muted,alpha:fa});
  }});

/* ───────── Ⅴ 독서: 필요조건과 대우 ───────── */
S.push({u:4,ch:'독서',title:'필요조건과 대우 — 화살표는 한 방향',file:'02-humanities.html',
  sub:'「선발되려면 성적을 넘어야 한다」는 선발 → 성적 통과이므로, 선발된 사람은 모두 통과했지만 통과한 사람이 모두 선발된 것은 아닙니다.',
  fx:[{w:1,f:'A이면 B : A → B',n:'A는 B의 충분조건, B는 A의 필요조건'},
      {w:1,f:'역 B → A · 이 A가 아니면 B가 아니다',n:'원래 문장과 참·거짓이 다를 수 있다'},
      {w:1,f:'대우 : B가 아니면 A가 아니다',n:'원래 문장과 참·거짓이 늘 같다'}],
  pts:['「A여야 B할 수 있다」는 B → A입니다. 「~려면 ~해야」의 뒤쪽이 필요조건입니다.',
       '역과 이를 깨는 반례는 같은 사람입니다: <em>통과했지만 탈락한 사람</em>.',
       '글이 「넘었다고 모두 선발되는 것은 아니다」라고 하면 충분조건이 아님을 직접 말한 것입니다.'],
  dur:14,still:12.5,
  draw(c,t){
    const B=KC[0],A=KC[4],good=KC[2],bad=KC[1],v=fin(t,.2);
    K(c,'「선발되려면 성적 기준을 넘어야 한다」 = 선발 → 성적 통과',480,56,{size:17,color:C.muted,alpha:fin(t,.1)});
    dot(c,250,300,160,ra(B,.08),{stroke:B,lw:2,alpha:v});
    dot(c,220,330,70,ra(A,.16),{stroke:A,lw:2,alpha:fin(t,.6)});
    K(c,'성적 통과 (필요조건)',250,172,{size:16,color:B,w:600,alpha:v});
    K(c,'선발',220,296,{size:16,color:A,w:700,alpha:fin(t,.6)});
    const P=[[1.5,[60,120],[220,350],'합격',A],[4,[60,120],[330,240],'통과했지만 탈락',B],[8,[60,120],[468,128],'미통과',C.muted]];
    P.forEach(([s,[x0,y0],[x1,y1],nm,cl])=>{const m=ease(seg(t,s,s+1.1)),a=fin(t,s,.3);if(a<=0)return;
      const x=lerp(x0,x1,m),y=lerp(y0,y1,m);dot(c,x,y,9,cl,{glow:10,alpha:a});
      K(c,nm,x1,y1+24,{size:14,color:C.muted,alpha:fin(t,s+1)});});
    const L=[['원래','선발 → 성적 통과',true,2.6,''],['역','성적 통과 → 선발',false,5.2,'반례: 통과했지만 탈락'],
      ['이','탈락 → 성적 미통과',false,6.6,'반례: 통과했지만 탈락'],['대우','성적 미통과 → 탈락',true,9.2,'']];
    L.forEach(([nm,s,ok,ts,note],i)=>{const y=140+i*90,a=fin(t,ts-.4),r=fin(t,ts),ys=note?y-11:y;
      KB_cell(c,505,y-34,425,68,ok?good:bad,a,r>0&&t<ts+1.2);
      T(c,nm,522,y,{size:18,w:700,color:ok?good:bad,alpha:a});T(c,s,585,ys,{size:18,alpha:a});
      if(ok)chk(c,900,y,11,good,r);else crs(c,900,y,10,bad,r);
      if(note)T(c,note,585,y+17,{size:14,color:C.muted,alpha:r});});
    K(c,'참·거짓이 늘 같은 것은 대우뿐 — 역과 이는 글이 따로 말할 때만',480,505,{size:16,color:C.muted,alpha:fin(t,10.4)});
  }});

/* ───────── Ⅴ 독서: 요건과 예외 ───────── */
const KB_REF=[{l:['ㄱ 구매 5일째','미사용 · 하자 없음'],c:[1,1],p:'전액',h:'없음',r:'전액'},
 {l:['ㄴ 구매 5일째','사용함 · 하자 없음'],c:[1,0],p:'불가',h:'없음',r:'불가'},
 {l:['ㄷ 구매 20일째','사용함 · 하자 있음'],c:[0,0],p:'불가',h:'있음',r:'전액'}];
S.push({u:4,ch:'독서',title:'요건과 예외 — 원칙을 보고 예외로 덮어쓴다',file:'03-social.html',
  sub:'원칙의 요건이 「그리고」로 묶이면 하나만 빠져도 효과가 없고, 예외 요건에 들어가는 사례는 마지막에 예외의 효과로 덮어씁니다.',
  fx:[{w:1,f:'원칙: 7일 이내 그리고 미사용 → 전액',n:'AND — 하나라도 실패하면 원칙의 효과 없음'},
      {w:1,f:'다만: 하자 → 날짜·사용을 묻지 않고 전액',n:'예외에 들어가면 예외가 원칙을 이긴다'},
      {w:1,f:'판정 순서',n:'원칙 요건 체크 → 예외 요건 체크 → 해당하면 예외의 효과'}],
  pts:['ㄴ은 5일째라는 공통만 보면 ㄱ과 같아 보이지만, <em>사용함</em>에서 AND가 깨집니다.',
       'ㄷ은 20일째라서 원칙으로는 불가지만, <em>하자</em>라는 예외가 결과를 바꿉니다.',
       '「취지에 맞으니 요건이 빠져도 된다」는 체크가 아닙니다. 예외는 글에 문장으로 있어야 합니다.'],
  dur:14,still:12.8,
  draw(c,t){
    const col=KC[4],good=KC[2],bad=KC[1],X=[330,445,565,685,830];
    K(c,'원칙: 7일 이내 그리고 미사용 → 전액 · 다만 하자가 있으면 날짜·사용을 묻지 않고 전액',480,44,{size:15,color:C.muted,alpha:fin(t,.1)});
    ['7일 이내','미사용','원칙 (AND)','하자 (예외)','결과'].forEach((h,j)=>K(c,h,X[j],100,{size:16,w:600,color:j===3?KC[0]:j===4?col:C.muted,alpha:fin(t,.3)}));
    KB_REF.forEach((e,r)=>{const y=170+r*96,tr=.6+r*2.6,a=fin(t,tr);
      rr(c,30,y-38,900,76,12,'#0E1B2A',C.line,1.2,a);
      K(c,e.l[0],145,y-13,{size:16,w:600,alpha:a});K(c,e.l[1],145,y+15,{size:15,color:C.muted,alpha:a});
      e.c.forEach((ok,j)=>{const q=fin(t,tr+.5+j*.5);if(ok)chk(c,X[j],y,11,good,q);else crs(c,X[j],y,10,bad,q);});
      const pa=fin(t,tr+1.6);rr(c,X[2]-42,y-18,84,36,10,ra(e.p==='전액'?good:bad,.2),null,0,pa);
      K(c,e.p,X[2],y,{w:700,color:e.p==='전액'?good:bad,alpha:pa});
      const ha=fin(t,tr+2.1),hot=e.h==='있음';
      if(hot)rr(c,X[3]-40,y-18,80,36,10,ra(KC[0],.25),KC[0],1.6,ha);
      K(c,e.h,X[3],y,{w:hot?700:500,color:hot?KC[0]:C.muted,alpha:ha});
      const ts=8.6+r*.9,m=ease(seg(t,ts,ts+.6));
      if(t>=ts){
        if(e.r===e.p){const x=lerp(X[2],X[4],m);K(c,e.r,x,y,{size:18,w:700,color:e.r==='전액'?good:bad,alpha:fin(t,ts,.2)});}
        else{const x=lerp(X[2],X[4],m),o=fin(t,ts+.9,.5);
          K(c,e.p,x,y,{size:18,w:700,color:bad,alpha:(1-o)*fin(t,ts,.2)});
          if(o>0)poly(c,[[X[4]-26,y],[X[4]+26,y]],bad,2.5,{alpha:(1-o)*.9});
          arw(c,X[3]+44,y,X[4]-40,y,KC[0],2.5,10,win(t,ts+.7,ts+2.4,.3));
          K(c,e.r,X[4],y,{size:20,w:700,color:good,alpha:o});K(c,'예외가 이김',X[4],y+26,{size:13,color:KC[0],alpha:o});}}});
    K(c,'예외는 마지막에 덮어씁니다 — 해당하면 원칙의 결과를 이깁니다',480,462,{size:17,w:600,alpha:fin(t,11.4)});
    K(c,'ㄴ: 5일째라도 사용함 → AND 실패  ·  ㄷ: 20일째라도 하자 → 예외로 전액',480,503,{size:15,color:C.muted,alpha:fin(t,11.8)});
  }});

/* ───────── Ⅴ 독서: 이상·미만 경계값 ───────── */
const KB_BD=[{m:'180만 원',r:'180/400 = 45%',p:45,v:'×1.5 → 150만 원'},{m:'200만 원',r:'200/400 = 50%',p:50,v:'×1 → 100만 원'},{m:'400만 원',r:'400/400 = 100%',p:100,v:'×0 → 0원'}];
S.push({u:4,ch:'독서',title:'이상·미만 — 경계값은 어느 칸인가',file:'03-social.html',
  sub:'「이상·이하」는 기준 수를 포함하고 「초과·미만」은 빼므로, 기준과 꼭 같은 값은 「이상」 쪽 칸에 들어갑니다.',
  fx:[{w:1,f:'이상·이하 = 기준 포함',n:'50% 이상에는 50%가 들어간다'},{w:1,f:'초과·미만 = 기준 제외',n:'50% 미만에는 50%가 들어가지 않는다'},
      {w:1,f:'비율 = 글이 정한 분자 / 분모',n:'소득 / 기준 소득(400만 원) — 순서를 글의 문장으로 확인'}],
  pts:['기본 지원금 100만 원(예시 규칙): 50% 미만 ×1.5 · 50% 이상 100% 미만 ×1 · 100% 이상 0.',
       '200만 원은 <em>딱 50%</em>입니다. 「미만」에 넣어 150만 원으로 계산하는 것이 경계 실수입니다.',
       '경계에 걸린 사례는 선지의 단골입니다. 옆 경계값(45%, 100%)으로 검산합니다.'],
  dur:14,still:11.5,
  draw(c,t){
    const L=100,R=860,px=p=>L+p*(R-L)/130,y0=300,cl=[KC[2],KC[4],KC[1]],a0=fin(t,.2,.8);
    [[0,50],[50,100],[100,130]].forEach(([p,q],i)=>poly(c,[[px(p),y0],[px(q),y0]],cl[i],7,{alpha:a0}));
    [['50% 미만 · ×1.5',25],['50% 이상 100% 미만 · ×1',75],['100% 이상 · ×0',115]].forEach(([s,p],i)=>K(c,s,px(p),240,{size:15,w:600,color:cl[i],alpha:a0}));
    [[0,'0%'],[50,'50%'],[100,'100%']].forEach(([p,s])=>{T(c,s,px(p),276,{size:14,align:'center',color:C.muted,alpha:a0});
      if(p)dot(c,px(p),y0,8,cl[p===50?1:2],{stroke:C.text,lw:1.5,alpha:a0});});
    KB_BD.forEach((e,i)=>{const cx=200+i*280,tr=1.8+i*2.2,a=fin(t,tr),hl=i===1&&t>9;
      rr(c,cx-80,78,160,44,12,hl?ra(KC[0],.25):'#0E1B2A',hl?KC[0]:C.line,hl?2.4:1.4,a);
      K(c,e.m,cx,100,{size:18,w:700,alpha:a});
      K(c,e.r,cx,148,{size:16,color:C.muted,alpha:fin(t,tr+.4)});
      const m=ease(seg(t,tr+.8,tr+1.5)),lx=px(e.p);
      if(t>tr+.8){const x=lerp(cx,lx,m),y=lerp(172,y0,m);dot(c,x,y,m>=1?9:7,m>=1?cl[e.p<50?0:e.p<100?1:2]:KC[0],{glow:12,stroke:m>=1?C.text:null,lw:2});}
      const ra2=fin(t,tr+1.6);
      poly(c,[[lx,y0+10],[cx,398]],C.dim,1.5,{dash:[4,4],alpha:ra2});
      K(c,e.v,cx,418,{size:17,w:700,color:cl[e.p<50?0:e.p<100?1:2],alpha:ra2});});
    K(c,'200만 원 = 딱 50% → 「미만」이 아니므로 ×1 = 100만 원',480,468,{size:17,w:600,color:KC[0],alpha:fin(t,9.2)});
    K(c,'● 경계값은 「이상」 칸에 들어갑니다 — 이상·이하는 포함, 초과·미만은 제외',480,506,{size:15,color:C.muted,alpha:fin(t,9.8)});
  }});

/* ───────── Ⅴ 독서: 가격의 화살표 두 개 ───────── */
S.push({u:4,ch:'독서',title:'가격의 화살표 두 개 — 지난 방향과 다음 압력',file:'03-social.html',
  sub:'가격이 오르면 수요량은 줄고 공급량은 늘어 초과 공급이 생기고, 초과 공급은 다음 가격을 내리는 압력이 되므로 두 화살표의 방향은 다릅니다.',
  fx:[{w:1,f:'가격↑ → 수요량↓ · 공급량↑',n:'다른 조건이 같을 때 — 가격에서 수량으로 가는 화살표'},
      {w:1,f:'공급량 &gt; 수요량 = 초과 공급',n:'수요량 &gt; 공급량이면 초과 수요'},
      {w:1,f:'초과 공급 → 가격 하락 압력',n:'수량의 차이에서 다음 가격으로 가는 화살표'}],
  pts:['「가격이 이미 올랐으니 오르는 압력이 계속된다」는 지난 방향을 압력으로 늘린 오답입니다.',
       '「다른 조건이 같다면」이 붙은 규칙은 한 변수만 바꿀 때 씁니다. 가격과 소득이 함께 바뀌면 단정하지 않습니다.',
       '그림은 노트의 예시 모형을 움직인 것이고, 실제 시장의 수치가 아닙니다.'],
  dur:14,still:12,
  draw(c,t){
    const col=KC[4],D=KC[3],Sp=KC[0],bad=KC[1];
    K(c,'다른 조건이 같을 때 — 노트의 예시 모형',480,44,{size:15,color:C.muted,alpha:fin(t,.1)});
    const a1=fin(t,.4),up=ease(seg(t,1,2.2));
    rr(c,40,90,250,250,16,'#0E1B2A',C.line,1.3,a1);
    K(c,'① 가격이 오른다',165,118,{size:17,w:700,alpha:a1});
    poly(c,[[165,310],[165,150]],C.dim,2,{alpha:a1});
    const py=lerp(270,180,up);dot(c,165,py,13,col,{glow:14,alpha:a1});
    if(up>0)arw(c,205,270,205,lerp(270,185,up),col,3,11,a1);
    T(c,'가격',120,py,{size:15,align:'right',color:C.muted,alpha:a1});
    arw(c,298,215,340,215,C.dim,2.5,10,fin(t,2.3));
    const a2=fin(t,2.4),m=ease(seg(t,2.8,4.2)),hD=lerp(120,80,m),hS=lerp(120,165,m);
    rr(c,350,90,270,250,16,'#0E1B2A',C.line,1.3,a2);
    K(c,'② 수량이 따라 변한다',485,118,{size:17,w:700,alpha:a2});
    box(c,405,310-hD,60,hD,6,ra(D,.6),D,1.5,{alpha:a2});box(c,505,310-hS,60,hS,6,ra(Sp,.6),Sp,1.5,{alpha:a2});
    K(c,'수요량↓',435,326,{size:15,color:D,alpha:a2});K(c,'공급량↑',535,326,{size:15,color:Sp,alpha:a2});
    arw(c,628,215,670,215,C.dim,2.5,10,fin(t,4.6));
    const a3=fin(t,4.7),gap=fin(t,5.2);
    rr(c,680,90,250,250,16,'#0E1B2A',C.line,1.3,a3);
    K(c,'③ 다음 가격의 압력',805,118,{size:17,w:700,alpha:a3});
    K(c,'공급량 > 수요량',805,170,{size:16,alpha:gap});
    K(c,'= 초과 공급',805,198,{size:17,w:700,color:Sp,alpha:gap});
    const dn=fin(t,6.2),bob=Math.sin(t*3)*4;
    arw(c,805,228+bob,805,292+bob,bad,4,13,dn);
    K(c,'가격 하락 압력',805,318,{size:16,w:700,color:bad,alpha:dn});
    const w1=fin(t,7.6),w2=fin(t,9.2);
    K(c,'앞 화살표: 가격 → 수량   ·   뒤 화살표: 수량의 차이 → 다음 가격',480,392,{size:16,color:C.text,alpha:w1});
    crs(c,170,446,9,bad,w2);
    T(c,'「가격이 이미 올랐으니 오르는 압력이 계속된다」 — 지난 방향을 늘림',190,446,{size:16,color:C.muted,alpha:w2});
    K(c,'지금 초과 공급인지 초과 수요인지로 압력의 방향을 다시 정합니다',480,498,{size:16,w:600,color:KC[2],alpha:fin(t,10.4)});
  }});

/* ───────── Ⅴ 독서: 과정 도식 ───────── */
const KB_PIPE=[['렌즈','빛 → 모인 빛',250],['검출부','빛의 세기 → 전하',480],['회로','전하 → 숫자',710]];
S.push({u:4,ch:'독서',title:'과정 도식 — 앞 칸의 출력이 다음 칸의 입력',file:'04-science-tech.html',
  sub:'과정은 칸마다 입력과 출력을 적고 화살표로 이으며, 앞 칸의 출력이 다음 칸의 입력이 아니면 순서가 끊긴 것입니다.',
  fx:[{w:1,f:'렌즈 → 검출부 → 회로',n:'빛을 모음 → 빛의 세기를 전하로 → 전하를 숫자로 (노트의 예시 센서)'},
      {w:1,f:'단계 생략',n:'처음 입력이 곧 마지막 출력 — 「회로가 빛을 바로 숫자로」'},
      {w:1,f:'순서 전도',n:'출력이 생기기 전에 그것을 입력으로 씀 — 「검출부 전에 회로가 숫자를」'}],
  pts:['선지의 동사를 도식의 칸에 올려 봅니다. 그 동사의 목적어가 그 칸의 <em>입력</em>이 아니면 버립니다.',
       '되먹임(센서가 펌프를 다시 켬)은 다음 칸이 아니라 앞 칸으로 돌아가는 점선으로 따로 그립니다.',
       '그림의 센서는 노트에서 설명용으로 지은 장치입니다.'],
  dur:14,still:12,
  draw(c,t){
    const col=KC[4],Y=KC[0],bad=KC[1];
    K(c,'기술 지문: 부품마다 입력 → 출력을 적고 화살표로 잇는다',480,50,{size:16,color:C.muted,alpha:fin(t,.1)});
    const a=fin(t,.3);
    K(c,'빛',70,220,{size:20,w:700,color:Y,alpha:a});K(c,'숫자',895,220,{size:20,w:700,color:col,alpha:a});
    KB_PIPE.forEach(([nm,io,x],i)=>{const q=fin(t,.4+i*.4);
      rr(c,x-75,175,150,90,16,ra(col,.1),col,1.8,q);K(c,nm,x,220,{size:20,w:700,alpha:q});
      K(c,io,x,292,{size:14,color:C.muted,alpha:fin(t,1.8+i*.5)});});
    [[95,173],[327,403],[557,633],[787,858]].forEach(([x1,x2])=>arw(c,x1,220,x2,220,C.dim,2,9,a));
    const pul=t>4?(Math.floor((t-4)/.9)%2):-1;
    [['모인 빛',365,Y],['전하',595,col]].forEach(([s,x,cl],i)=>{const on=i===pul;
      if(on)rr(c,x-38,176,76,28,8,ra(cl,.25),null,0,1);K(c,s,x,190,{size:15,w:600,color:cl,alpha:fin(t,2.6+i*.4)});});
    for(let j=0;j<12;j++){const p=(t*.07+j/12)%1,x=lerp(100,850,p);
      const inBox=KB_PIPE.some(([,,bx])=>Math.abs(x-bx)<78);if(inBox)continue;
      const al=Math.min(1,a)*clamp(Math.min((x-100)/30,(850-x)/30));
      if(x<175){for(let k=-1;k<=1;k++)dot(c,x,220+k*18*(1-(x-100)/75*.2),3.5,Y,{alpha:al});}
      else if(x<405)dot(c,x,232,5,Y,{glow:10,alpha:al});
      else if(x<635)dot(c,x,232,5,col,{glow:10,alpha:al});
      else T(c,j%2?'1':'0',x,236,{size:14,w:700,align:'center',font:MONO,color:col,alpha:al});}
    const w1=fin(t,7),w2=fin(t,8.6);
    crs(c,90,370,9,bad,w1);T(c,'「회로가 빛을 바로 숫자로 바꾼다」 — 렌즈·검출부를 건너뜀 (단계 생략)',110,370,{size:16,alpha:w1});
    crs(c,90,415,9,bad,w2);T(c,'「검출부보다 회로가 먼저 숫자를 만든다」 — 아직 입력(전하)이 없음 (순서 전도)',110,415,{size:16,alpha:w2});
    K(c,'판정: 각 칸의 출력이 다음 칸의 입력인지 화살표로 잇는다',480,480,{size:17,w:700,color:KC[2],alpha:fin(t,10.2)});
  }});

/* ───────── Ⅴ 독서: 10℃마다 2배 ───────── */
S.push({u:4,ch:'독서',title:'10℃마다 2배 — 배수는 횟수로 센다',file:'04-science-tech.html',
  sub:'「10℃ 오를 때마다 2배」는 온도가 몇 배인지가 아니라 10℃가 몇 번 올랐는지를 세는 규칙이므로, 20℃에서 40℃로 가면 두 번이라 4배입니다.',
  fx:[{w:1,f:'속도 = 처음 속도 × 2<sup>(오른 온도 ÷ 10)</sup>',n:'노트의 예시 규칙 — 글이 준 규칙으로만 계산'},
      {w:1,f:'20℃ → 40℃ : 10℃ × 2번 → ×4',n:'3 → 12 (30℃ 6, 50℃ 24)'},
      {w:1,f:'배수 = 나중 ÷ 처음 · 증가율 = 배수 − 1',n:'12 ÷ 3 = 4배, 증가율 (12 − 3) ÷ 3 = 3'}],
  pts:['섭씨온도가 20에서 40으로 「2배」가 된 것은 규칙과 관계가 없습니다. 규칙은 <em>10℃ 간격의 횟수</em>를 봅니다.',
       '6은 30℃의 값이거나 온도의 배수를 속도에 곱한 값입니다. 24는 50℃의 값입니다.',
       '답 옆에 단위를 붙이세요. 4가 배수인지 증가율인지 적혀 있어야 이웃 선지와 갈립니다.'],
  dur:15,still:13.5,
  draw(c,t){
    const col=KC[4],Y=KC[0],good=KC[2],bad=KC[1],base=440,V=[3,6,12,24],X=[140,260,380,500];
    K(c,'온도 규칙은 「몇 번 올랐나」를 센다 — 온도의 배수와 다르다',480,48,{size:16,color:C.muted,alpha:fin(t,.1)});
    poly(c,[[70,base],[570,base]],C.dim,1.5,{alpha:fin(t,.2)});
    V.forEach((v,i)=>{const g=ease(seg(t,.8+i*1.2,1.6+i*1.2)),h=v*12*g,hi=t>6&&(i===0||i===2);
      box(c,X[i]-36,base-h,72,h,6,ra(hi?Y:col,hi?.7:.5),hi?Y:col,1.5);
      T(c,String(v),X[i],base-h-16,{size:18,w:700,align:'center',alpha:g});
      K(c,`${20+i*10}℃`,X[i],462,{size:15,color:C.muted,alpha:fin(t,.3)});
      if(i){const g2=fin(t,1.4+i*1.2);K(c,'×2',X[i]-60,base-v*12-30,{size:16,w:700,color:Y,alpha:g2});}});
    const br=fin(t,6.2);
    poly(c,[[140,484],[140,492],[380,492],[380,484]],Y,2,{alpha:br});
    K(c,'20℃ 오름 = 10℃ × 2번',260,512,{size:15,color:Y,alpha:br});
    const R=[['규칙: 10℃ 오를 때마다 ×2',150,6.4,{w:700,color:Y}],['20℃ → 40℃ : 20℃ 오름',205,7.2,{}],
      ['= 10℃가 두 번 → ×2×2 = ×4',245,7.9,{}],['속도 3 × 4 = 12',288,8.7,{w:700,color:good,size:20}]];
    R.forEach(([s,y,ts,o])=>T(c,s,610,y,Object.assign({size:17,alpha:fin(t,ts)},o)));
    const w=fin(t,10);crs(c,622,350,9,bad,w);T(c,'온도가 2배니 속도도 2배 → 6',642,350,{size:17,color:bad,alpha:w});
    T(c,'배수 12 ÷ 3 = 4 · 증가율 (12 − 3) ÷ 3 = 3',610,405,{size:16,color:C.muted,alpha:fin(t,11.4)});
  }});

/* ───────── Ⅴ 독서: 차이와 비 ───────── */
S.push({u:4,ch:'독서',title:'차이와 비 — 절반씩 줄면 감소량도 준다',file:'04-science-tech.html',
  sub:'1시간마다 절반이 되는 자료는 비(나눗셈)가 1/2로 일정하지만, 차이(뺄셈)인 감소량은 4, 2, 1로 점점 작아집니다.',
  fx:[{w:1,f:'차이 = 뺄셈 · 비 = 나눗셈',n:'발문이 어느 쪽을 묻는지 먼저 표시'},
      {w:1,f:'8 → 4 → 2 → 1',n:'감소량 4 · 2 · 1 (줄어듦), 비 1/2 · 1/2 · 1/2 (일정)'},
      {w:1,f:'3시 ÷ 0시 = 1 ÷ 8 = 1/8',n:'한 시간의 비 1/2을 세 시간 전체에 쓰지 않는다'}],
  pts:['떨어져 나가는 조각이 <em>감소량</em>입니다. 남은 양이 절반씩 줄면 떼어 낼 절반도 작아집니다.',
       '「감소량이 일정하다」「시간에 비례해 증가한다」는 이 자료에서 모두 거짓입니다.',
       '표 문항은 선지가 집은 두 칸만 계산합니다. 표 밖 시각으로 늘리지 않습니다.'],
  dur:14,still:12.4,
  draw(c,t){
    const col=KC[4],bad=KC[1],Y=KC[0],base=430,u=34,V=[8,4,2,1],X=[140,260,380,500];
    K(c,'1시간마다 절반 — 비는 일정, 감소량(차이)은 줄어든다',480,46,{size:16,color:C.muted,alpha:fin(t,.1)});
    poly(c,[[70,base],[570,base]],C.dim,1.5,{alpha:fin(t,.2)});
    T(c,'차이',60,95,{size:15,w:700,color:bad,alpha:fin(t,1)});T(c,'비',60,125,{size:15,w:700,color:col,alpha:fin(t,1)});
    V.forEach((v,i)=>{const ts=i?1.2+(i-1)*2:0,a=fin(t,ts,.4);if(a<=0)return;
      let h=v*u;
      if(i){const m=ease(seg(t,ts+.5,ts+1.3)),pv=V[i-1];h=lerp(pv,v,m)*u;
        if(m>0&&m<1){const gh=(pv-v)*u;box(c,X[i]-36,base-pv*u-34*m,72,gh,6,ra(bad,.5),bad,1.5,{alpha:1-m});}
        const la=fin(t,ts+1.2);K(c,`−${pv-v}`,X[i]-60,95,{size:16,w:700,color:bad,alpha:la});K(c,'×1/2',X[i]-60,125,{size:16,w:700,color:col,alpha:la});}
      box(c,X[i]-36,base-h,72,h,6,ra(col,.5),col,1.5,{alpha:a});
      T(c,String(v),X[i],base-h-16,{size:18,w:700,align:'center',alpha:a});
      K(c,`${i}시`,X[i],454,{size:15,color:C.muted,alpha:fin(t,.3)});});
    const p1=fin(t,7.4),p2=fin(t,8.2);
    T(c,'차이(뺄셈) 4 → 2 → 1',610,170,{size:17,alpha:p1});T(c,'줄어든다',610,200,{size:16,w:700,color:bad,alpha:p1});
    T(c,'비(나눗셈) 1/2 · 1/2 · 1/2',610,250,{size:17,alpha:p2});T(c,'일정하다',610,280,{size:16,w:700,color:col,alpha:p2});
    const b=fin(t,9.2);
    poly(c,[[140,480],[140,488],[500,488],[500,480]],Y,2,{alpha:b});
    K(c,'3시 ÷ 0시 = 1 ÷ 8 = 1/8',320,508,{size:16,w:700,color:Y,alpha:b});
    T(c,'세 시간 전체의 비는 1/8 (1/2 아님)',610,340,{size:16,color:Y,alpha:fin(t,9.8)});
    const w=fin(t,10.6);crs(c,622,395,9,bad,w);T(c,'「감소량이 일정하다」',642,395,{size:17,color:bad,alpha:w});
  }});

/* ───────── Ⅴ 독서: (가)·(나) 비교표 ───────── */
const KB_ROW=[['화제','과학과 재현','과학과 재현',1],['주장','재현 안 되면 과학 아님','재현 안 되는 전제도 과학 안',0],['전제','재현으로 경계를 가른다','내일도 규칙이 같다',2]];
S.push({u:4,ch:'독서',title:'(가)·(나) 비교표 — 공통은 같은 행만',file:'05-integrated.html',
  sub:'두 글을 행(화제·주장·전제)으로 나란히 놓으면, 두 칸이 같은 행만 공통점이고 한쪽 칸에만 맞는 선지는 공통점이 아닙니다.',
  fx:[{w:1,f:'공통 = 두 칸이 같은 행',n:'화제가 같아도 주장 행은 다를 수 있다'},
      {w:1,f:'차이 = 두 칸이 다른 행',n:'차이 선지는 (가)와 (나)를 모두 말해야 한다'},
      {w:1,f:'전제 = 증명 없이 깔린 가정',n:'결론 칸과 섞지 않는다 — 비판 문항이 자주 겨냥'}],
  pts:['「둘 다 재현되는 주장만 과학으로 본다」는 (가)의 칸만 맞습니다. <em>한쪽 근거</em> 오답입니다.',
       '화제 행이 같다고 주장 행까지 같다고 쓰면 「화제와 주장의 혼동」입니다.',
       '그림의 (가)·(나)는 노트의 예제 글을 줄인 것입니다.'],
  dur:14,still:12.6,
  draw(c,t){
    const col=KC[4],good=KC[2],bad=KC[1],Y=KC[0],X=[105,330,640,865];
    [['(가)',1],['(나)',2],['판정',3]].forEach(([s,j])=>K(c,s,X[j],92,{size:18,w:700,color:j===3?C.muted:col,alpha:fin(t,.2)}));
    KB_ROW.forEach(([nm,a,b,k],i)=>{const y=158+i*74,ts=.8+i*1.5,q=fin(t,ts);
      rr(c,30,y-30,900,60,12,'#0E1B2A',C.line,1.2,q);
      K(c,nm,X[0],y,{size:17,w:700,color:C.muted,alpha:q});
      K(c,a,X[1],y,{size:16,alpha:q});K(c,b,X[2],y,{size:16,alpha:fin(t,ts+.5)});
      const l=fin(t,ts+1);
      if(k===1)poly(c,[[X[1]+70,y+18],[X[2]-70,y+18]],good,2.5,{alpha:l});
      else poly(c,[[X[1]+110,y+20],[X[2]-110,y+20]],k?C.dim:Y,2,{dash:[5,5],alpha:l});
      K(c,k===1?'공통':k===0?'차이':'각자 다름',X[3],y,{size:17,w:700,color:k===1?good:k===0?Y:C.muted,alpha:fin(t,ts+1.2)});});
    const s=fin(t,6.4),ray=fin(t,7.6);
    rr(c,170,376,620,50,14,ra(col,.12),col,1.6,s);
    K(c,'선지: 둘 다 재현되는 주장만 과학으로 본다',480,401,{size:17,w:600,alpha:s});
    rr(c,30,202,900,60,12,null,Y,2.5,ray*win(t,7.6,9.4,.3));
    const c1=fin(t,8.4),c2=fin(t,9.4),v=fin(t,10.4);
    chk(c,262,462,10,good,c1);T(c,'(가)와 맞음',282,462,{size:16,alpha:c1});
    crs(c,572,462,9,bad,c2);T(c,'(나)와 반대',592,462,{size:16,alpha:c2});
    K(c,'공통 아님',X[3],462,{size:17,w:700,color:bad,alpha:v});
    K(c,'한쪽 칸에만 있는 문장은 공통이 아니다 — 두 칸이 같은 행만 공통',480,508,{size:15,color:C.muted,alpha:fin(t,11)});
  }});

/* ───────── Ⅴ 독서: 한 사례, 두 기준 ───────── */
S.push({u:4,ch:'독서',title:'한 사례, 두 기준 — 체크를 복사하지 않는다',file:'05-integrated.html',
  sub:'통합 <보기>는 사례 하나를 (가)의 기준과 (나)의 기준에 따로 넣어야 하므로, 한쪽의 판정을 다른 쪽에 옮기면 오답이 됩니다.',
  fx:[{w:1,f:'(가): 인원이 늘면 성공',n:'40명 → 100명, 100 ÷ 40 = 2.5배 → 성공'},
      {w:1,f:'(나): 참석자의 과반이 이해해야 성공',n:'이해 10명 / 100명 = 10%, 과반은 50명 초과 → 성공 아님'},
      {w:1,f:'선지의 「이고」',n:'(가)의 체크와 (나)의 체크가 모두 맞아야 참'}],
  pts:['2.5배는 (가)의 근거이지 (나)의 근거가 아닙니다. 한쪽 열의 수를 다른 열의 기준으로 쓰지 않습니다.',
       '과반은 절반을 넘는 수입니다. 100명의 절반은 50명이므로 51명 이상이어야 합니다.',
       '보기의 어조(걱정·칭찬)는 판정이 아닙니다. 각 글의 조건으로만 체크합니다.'],
  dur:15,still:13.6,
  draw(c,t){
    const col=KC[4],A=KC[0],good=KC[2],bad=KC[1],a0=fin(t,.1);
    rr(c,200,28,560,52,14,ra(KC[3],.12),KC[3],1.6,a0);
    K(c,'보기: 작년 40명 → 올해 100명 · 올해 이해한 사람 10명',480,54,{size:17,w:600,alpha:a0});
    const sp=fin(t,1);arw(c,440,84,260,122,C.dim,2,9,sp);arw(c,520,84,700,122,C.dim,2,9,sp);
    const la=fin(t,1.6),ra_=fin(t,1.9);
    rr(c,40,126,420,292,16,'#0E1B2A',A,1.4,la);rr(c,500,126,420,292,16,'#0E1B2A',col,1.4,ra_);
    K(c,'(가) 인원이 늘면 성공',250,152,{size:17,w:700,color:A,alpha:la});
    K(c,'(나) 참석자의 과반이 이해해야 성공',710,152,{size:17,w:700,color:col,alpha:ra_});
    const g=ease(seg(t,2.4,3.6)),base=352;
    [[40,170,'작년'],[100,320,'올해']].forEach(([v,x,nm])=>{const h=v*1.6*g;
      box(c,x-40,base-h,80,h,6,ra(A,.55),A,1.5,{alpha:la});
      T(c,String(v),x,base-h-14,{size:17,w:700,align:'center',alpha:g});K(c,nm,x,372,{size:15,color:C.muted,alpha:la});});
    if(g>0)arw(c,215,base-64*g-6,275,base-160*g+20,A,2.5,10,fin(t,3.4));
    const v1=fin(t,4.2);chk(c,200,400,10,good,v1);T(c,'늘었다 → 성공',220,400,{size:17,w:700,color:good,alpha:v1});
    const n=Math.floor(clamp((t-4.4)/1.2)*10+.001);
    for(let r=0;r<10;r++)for(let j=0;j<10;j++){const k=r*10+j,lit=k<n;
      box(c,535+j*14,182+r*14,11,11,2,lit?good:'rgba(255,255,255,.08)',null,0,{alpha:ra_});}
    poly(c,[[528,252],[680,252]],A,2,{dash:[5,4],alpha:fin(t,5.8)});
    const rt=[['이해 10명',205,5.6,{}],['10/100 = 10%',240,6,{}],['과반 = 50명 초과',275,6.4,{color:A}],['10은 50보다 적다',310,6.8,{}]];
    rt.forEach(([s,y,ts,o])=>T(c,s,700,y,Object.assign({size:16,alpha:fin(t,ts)},o)));
    const v2=fin(t,7.4);crs(c,660,400,9,bad,v2);T(c,'성공 아님',680,400,{size:17,w:700,color:bad,alpha:v2});
    const w=fin(t,9),w2=fin(t,10.6);
    arw(c,640,436,330,436,bad,2,10,w*win(t,9,12.5,.4));
    crs(c,485,436,8,bad,w*win(t,9,12.5,.4));
    crs(c,242,466,8,bad,w);
    K(c,'「이해가 적으니 (가)도 실패」 — (나)의 기준을 (가)에 복사한 오답',480,466,{size:16,color:C.muted,alpha:w});
    K(c,'맞는 선지: (가)에서는 성공, (나)에서는 성공이 아니다',480,506,{size:17,w:700,color:good,alpha:w2});
  }});
