/* GENESIS-C research workspace. All simulations are explicitly labelled toy models. */
(()=>{'use strict';const M=GenesisModels, P=Physics;const $=(s,p=document)=>p.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const f=(n,d=3)=>Number.isFinite(n)?Number(n).toLocaleString('ko-KR',{maximumFractionDigits:d}):'∞';const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};const store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};const exportFile=(name,content,type='text/markdown')=>{let url=URL.createObjectURL(new Blob([content],{type:type+';charset=utf-8'}));let a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};const refs=[['Surya (2019) · Causal set approach to quantum gravity','https://doi.org/10.1007/s41114-019-0023-1'],['Bravyi et al. (2006) · Lieb–Robinson bounds','https://doi.org/10.1103/PhysRevLett.97.050401'],['Cheneau et al. (2012) · Light-cone-like spreading of correlations','https://doi.org/10.1038/nature10748'],['OpenStax · Lorentz transformation','https://openstax.org/books/university-physics-volume-3/pages/5-5-the-lorentz-transformation'],['Udrescu & Tegmark (2020) · AI Feynman','https://doi.org/10.1126/sciadv.aay2631']];const sources=()=>`<div class="panel sources"><h3>연구의 출발점 · 참고 문헌</h3>${refs.map(([t,u])=>`<p><a href="${u}" target="_blank" rel="noopener noreferrer">${t} ↗</a></p>`).join('')}<p class="hint">관련 연구를 읽기 위한 링크이며 아래 교육 모형이 논문의 연구를 재현하는 것은 아니야.</p></div>`;
const tabs=[['lattice','3D 국소 격자','격자에서 인과 전파의 최대 속도가 나타나는 과정'],['network','인과 네트워크','멀리 연결된 간선이 국소성에 미치는 영향'],['causal','인과집합 모형','사건과 선후 관계의 부분순서'],['wave','격자파 분산관계','장파장 대칭성과 미시 격자의 방향 의존성'],['boost','3D 로런츠 변환','서로 다른 관측계의 시간·공간과 불변 간격'],['expanse','3D 팽창 우주','공변 좌표, 스케일 팩터 및 관측 중심']];
let latest=read('genesis.last',null);
function head(title,sub,tag='GENESIS-C / RESEARCH PROGRAM'){return `<div class="eyebrow">${tag}</div><h1>${title}</h1><p class="lede">${sub}</p>`}function home(main){main.innerHTML=`<div class="gen-hero"><div class="eyebrow">RESEARCH PROJECT 001 · GENESIS-C</div><h1>인과율은 어디에서<br>시작되는가?</h1><p>왜 우리 우주에는 유한하고 불변인 인과 전파 한계가 존재할까? AI와 함께 가설을 세우고 가상 모형으로 시험하며, 반례와 관측 조건을 기록하는 연구실.</p><div class="actions"><a class="btn primary" href="#genesis3d">3D 가상 우주 시작 →</a><a class="btn" href="#agents">AI 연구 시작</a></div><small>개념적 배경 이미지 · 실제 우주 관측 사진 아님</small></div><div class="gen-stat"><div><b>6</b>새로운 3D 실험</div><div><b>7</b>격자 규칙 후보</div><div><b>5</b>AI 연구 역할</div></div><div class="panel"><h2>우리의 연구 목표</h2><p><strong>질문:</strong> 유한한 인과 속도와 로런츠 대칭성이 더 근본적인 규칙에서 함께 나올 수 있는가?</p><p>c의 SI 숫자는 정의값이야. 우리는 숫자의 유래가 아니라 유한한 불변 속도의 존재 이유와 관측 가능한 물리적 차이를 탐구해.</p><div class="gen-cards"><article><span class="tag">확립된 이론</span><h3>상대론과 국소 인과율</h3><p>로런츠 변환, 빛 원뿔, 시공간 간격은 검증된 이론의 구조야.</p></article><article><span class="tag">연구 중인 가설</span><h3>인과집합 및 창발 시공간</h3><p>사건의 인과적 순서에서 기하학이 어떻게 나타나는지 탐구해. 실제 우주의 근본 구조로 입증된 것은 아니야.</p></article><article><span class="tag">교육용 모형</span><h3>국소 규칙과 네트워크</h3><p>유한한 간격과 갱신 시간, 국소 연결을 가정한 결과를 조사해. 그 가정 자체의 기원은 설명하지 못해.</p></article></div></div><h2>3D 연구 주제</h2><div class="cards">${tabs.map(([id,t,d])=>`<a class="lesson-card" href="#genesis3d" data-experiment="${id}"><img src="assets/gen-${id}.webp" alt="${t} 개념 그래픽" loading="lazy"><div class="body"><span class="tag">3D INTERACTIVE</span><h3>${t}</h3><p>${d}</p><span class="card-link">실험 열기 →</span></div></a>`).join('')}</div><section class="panel"><h2>연구의 순환 구조</h2><div class="gen-flow"><span>질문</span><span>가설</span><span>수치 실험</span><span>독립 검증</span><span>수정·기록</span></div><p>자동 규칙 탐색과 기호 회귀는 브라우저에서 실행되며, AI 워크벤치는 사용자가 원하는 AI에 연구 자료를 전달하거나 호환 API로 명시적으로 요청할 수 있어.</p><div class="actions"><a class="btn" href="#discovery">법칙 발견 엔진</a><a class="btn" href="#agents">AI 연구 워크벤치</a></div></section>${sources()}`;main.querySelectorAll('[data-experiment]').forEach(a=>a.onclick=()=>{store('genesis.mode',a.dataset.experiment)})}
const config={lattice:[['rule','연결 규칙','select','axis',[['axis','맨해튼 국소'],['sphere','유클리드 반경'],['cube','정육면체 이웃'],['complete','모든 지점 연결']]],['range','상호작용 거리','range',1,1,2,1,' 칸'],['step','경과 단계','range',2,0,9,1,''],['a','격자 간격 a','range',1,.5,2,.5,' m'],['tau','갱신 시간 τ','range',1,.5,2,.5,' s']],network:[['seed','난수 시드','range',42,1,100,1,''],['shortcuts','비국소 간선 수','range',4,0,20,1,''],['step','경과 단계','range',2,0,6,1,'']],causal:[['seed','난수 시드','range',42,1,100,1,''],['n','사건 수','range',48,12,80,4,''],['time','보이는 시간 비율','range',1,0,1,.05,'']],wave:[['a','격자 간격 a','range',1,.5,2,.1,''],['v','장파장 파동 속도 v','range',1,.5,2,.1,''],['kx','kₓa/π','range',.4,-1,1,.05,''],['kz','kᵧa/π','range',.25,-1,1,.05,'']],boost:[['b','관측자 속도 β','range',.6,-.9,.9,.05,' c'],['t','사건 시간 ct','range',2,-4,4,.25,''],['x','사건 x','range',3,-4,4,.25,''],['y','사건 y','range',1,-4,4,.25,'']],expanse:[['a','스케일 팩터 a','range',.7,.2,1.5,.05,''],['center','기준 은하 번호','range',0,0,9,1,''],['seed','난수 시드','range',42,1,100,1,'']]};
const explanations={lattice:['국소 이웃만 한 단계에 영향을 전달하면 유한한 속도가 생겨. 모든 지점 연결을 선택하면 거리와 무관하게 한 단계 만에 도달해.','유한한 격자, 이산 갱신시간, 연결 규칙을 먼저 가정했어. 국소 규칙만으로 로런츠 대칭이 유도되지는 않아.'],network:['같은 3D 격자에 임의의 장거리 연결을 추가하고 최단 경로를 비교해.','간선당 동일 시간이 필요한 비가중 그래프야. 실제 양자 얽힘이나 웜홀의 물리 모형은 아니야.'],causal:['평탄한 1+2차원 시공간의 인과 다이아몬드에서 사건을 무작위 표본 추출하고, 빛 원뿔로 순서를 정의해. 중간 사건이 없는 직접 순서 관계만 연결해.','이미 민코프스키 계량과 c=1을 가정했으므로 시공간이나 광속의 기원을 도출한 것은 아니야.'],wave:['2차원 정사각 격자의 스칼라 파동 분산관계 ω = (2v/a)√(sin²(kₓa/2)+sin²(kᵧa/2)). 장파장에서는 ω≈v|k|.','비상대론적 고전 격자 모형. 군속도와 정보 전파 한계를 무조건 동일시하지 않아. 양자 다체계 계산은 아님.'],boost:['1+2차원 로런츠 변환으로 사건을 다른 관측계에 표시해. 두 관측계에서 s² = (ct)²−x²−y²는 동일해.','관성계, 평탄한 시공간, c=1 단위를 가정한 정확한 특수상대론 계산. 화면은 3D 투영이야.'],expanse:['3차원 공변 은하 좌표에 스케일 팩터를 곱해 거리 변화를 표시해. 어느 은하를 기준으로 해도 같은 비례 팽창이 나타나.','은하의 고유운동·중력결합·광행시간은 제외한 균일 팽창 개념 모델. 실제 우주 팽창 이력이나 관측 데이터는 아님.']};
function experiment(main,selected){let mode=selected||read('genesis.mode','lattice');if(!config[mode])mode='lattice';let dispose=()=>{};main.innerHTML=head('3D 가상 우주 실험실','직접 회전하고, 규칙과 변수를 바꿔 보고, 결과를 AI 연구 자료로 저장해.','GENESIS-C / EXPERIMENTS')+`<div class="gen-tabs" role="group" aria-label="실험 선택">${tabs.map(([id,t])=>`<button data-mode="${id}">${t}</button>`).join('')}</div><section id="gen-lab"></section>`;function load(id){dispose();mode=id;store('genesis.mode',mode);main.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));dispose=mount3d($('#gen-lab'),mode)}main.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>load(b.dataset.mode));load(mode);return()=>dispose()}
function mount3d(root,mode){let state=Object.fromEntries(config[mode].map(([k,n,t,v])=>[k,v]));let [_,title,desc]=tabs.find(x=>x[0]===mode);root.innerHTML=`<div class="panel"><h2>${title}</h2><p>${explanations[mode][0]}</p><div class="lab-top"><div class="eyebrow">DRAG TO ORBIT · 3D COORDINATES</div><div class="actions"><button id="gen-play">자동 회전</button><button id="gen-turn">회전 +</button><button id="gen-tilt">기울기</button><button id="gen-reset">초기화</button></div></div><div class="lab-grid"><div class="stage gen-stage"><canvas id="gen-canvas" width="900" height="650" role="img" aria-label="${title} 3D 시각화"></canvas><div class="legend" id="gen-legend"></div></div><div class="control" id="gen-controls">${config[mode].map(([k,n,t,v,a,b,c,u])=>t==='select'?`<label for="g-${k}">${n}</label><select id="g-${k}" style="width:100%">${a.map(([v,n])=>`<option value="${v}">${n}</option>`).join('')}</select>`:`<label for="g-${k}">${n}<output id="go-${k}">${v}${u}</output></label><input id="g-${k}" type="range" min="${a}" max="${b}" step="${c}" value="${v}">`).join('')}<div class="metrics" id="gen-metrics" aria-live="polite"></div></div></div><p class="lab-note">${explanations[mode][1]}</p><div class="actions"><button class="primary" id="gen-record">실험 결과 연구로 저장</button><button id="gen-export">JSON 내보내기</button><a class="btn" href="#agents">AI 검증실 →</a></div><p id="gen-status" class="hint" role="status"></p></div>`;let cv=$('#gen-canvas'),ctx=cv.getContext('2d'),W=900,H=650,az=-.65,el=.36,drag=null,playing=false,raf=0,cacheKey='',data,record,prev=0;const col={blue:'#65dcef',gold:'#ffd37d',violet:'#b89cff',green:'#65e3ad',muted:'#a9bfd4',red:'#ff8b9c'};
function project(p){let [x,y,z]=p,xx=x*Math.cos(az)-z*Math.sin(az),zz=x*Math.sin(az)+z*Math.cos(az),yy=y*Math.cos(el)-zz*Math.sin(el),depth=y*Math.sin(el)+zz*Math.cos(el),scale=Math.min(W,H)*.081;return[W/2+xx*scale,H/2-yy*scale,depth]}
function stroke(ps,color,width=1){if(ps.length<2)return;ctx.beginPath();ctx.strokeStyle=color;ctx.lineWidth=width;ps.forEach((p,i)=>{let q=project(p);i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1])});ctx.stroke()}
function point(p,r,color){let q=project(p);ctx.beginPath();ctx.fillStyle=color;ctx.arc(q[0],q[1],r,0,Math.PI*2);ctx.fill()}
function text(t,p,color){let q=project(p);ctx.fillStyle=color;ctx.font=`${Math.max(11,Math.min(17,W/60))}px system-ui`;ctx.fillText(t,q[0]+5,q[1]-4)}
function axes(labels=['x','y','z']){for(let i=0;i<3;i++){let a=[0,0,0],b=[0,0,0];a[i]=-4;b[i]=4;stroke([a,b],'#5d7488',1);text(labels[i],b,col.muted)}}
function bg(){ctx.fillStyle='#071421';ctx.fillRect(0,0,W,H);for(let i=0;i<85;i++){ctx.fillStyle=i%11?'#263b50':'#587087';ctx.fillRect((i*83.17)%W,(i*51.73)%H,i%11?1:2,i%11?1:2)}}
function cone(){for(let t of [-3,-2,-1,1,2,3])stroke(Array.from({length:65},(_,i)=>{let a=i*Math.PI/32;return[Math.abs(t)*Math.cos(a),t,Math.abs(t)*Math.sin(a)]}),'#ffd37d80');for(let i=0;i<12;i++){let a=i*Math.PI/6;stroke([[3*Math.cos(a),-3,3*Math.sin(a)],[0,0,0],[3*Math.cos(a),3,3*Math.sin(a)]],'#ffd37d55')}}
function draw(){bg();let s=state,rows=[],legend='';if(mode==='lattice'||mode==='network'){let key=mode==='lattice'?s.rule+':'+s.range:s.seed+':'+s.shortcuts;if(key!==cacheKey){let g=mode==='lattice'?M.lattice(3,s.rule,s.range):M.network(s.seed,s.shortcuts);data={g,d:M.bfs(g)};cacheKey=key}let {g,d}=data,k=M.stats(g,d,s.step,s.a||1,s.tau||1);axes();g.edges.forEach(([a,b],i)=>{if(g.edges.length>3000&&i%Math.ceil(g.edges.length/3000))return;let active=d[a]<=s.step&&d[b]<=s.step;stroke([g.nodes[a],g.nodes[b]],active?'#47d6e447':'#31455b40',active?1.1:.7)});if(g.rule==='complete'&&s.step>0)g.nodes.forEach((p,i)=>{if(i!==g.origin)stroke([g.nodes[g.origin],p],'#b89cff30')});g.nodes.map((p,i)=>({p,i,z:project(p)[2]})).sort((a,b)=>a.z-b.z).forEach(({p,i})=>point(p,i===g.origin?6:d[i]<=s.step?3.4:2,i===g.origin?col.gold:d[i]<=s.step?col.blue:'#395068'));rows=[['영향 도달',`${k.reached} / ${k.total}`],['최대 도달 반경',f(k.radius)+(mode==='lattice'?' m':' 격자 단위')],['유한 격자 내 최대 평균 전파속도',f(k.maxSpeed)+(mode==='lattice'?' m/s':' 칸/단계')],['모든 노드 도달 단계',k.diameter]];if(mode==='lattice'&&s.rule==='complete')rows.push(['무한 격자로 확장 시','유한한 거리 상한 없음']);if(mode==='lattice'){
const clean=ResearchModels.beforeBoundary(g,d,s.step,s.a,s.tau);
rows.push(['첫 경계 도달 단계',clean.boundaryStep],['경계 도달 전 최대 평균 속도',clean.speed===null?'유효 표본 없음':f(clean.speed)+' m/s']);
}legend='금색: 원인 · 청색: 도달 · 회색: 미도달. 간선이 많으면 일부 생략 표시. 전체 연결은 원점 연결만 시각화.'}
else if(mode==='causal'){let key=s.seed+':'+s.n;if(key!==cacheKey){data=M.causalSet(s.seed,s.n);cacheKey=key}let g=data,visible=p=>p[1]<=s.time*6,center=p=>[p[0],p[1]-3,p[2]];axes(['x','ct','y']);for(let t=0;t<=6;t+=.5){let r=Math.min(t,6-t);stroke(Array.from({length:49},(_,i)=>[r*Math.cos(i*Math.PI/24),t-3,r*Math.sin(i*Math.PI/24)]),'#b89cff35')}g.links.forEach(([a,b])=>{if(visible(g.events[b]))stroke([center(g.events[a]),center(g.events[b])],'#65dcef55')});g.events.filter(visible).map(center).sort((a,b)=>project(a)[2]-project(b)[2]).forEach(p=>point(p,4,col.blue));rows=[['전체 사건 수',g.events.length],['표시 사건 수',g.events.filter(visible).length],['인과 순서쌍',g.pairs],['직접 연결 수',g.links.length],['비교 가능한 사건 쌍 비율',f(g.fraction*100,2)+'%']];legend='보라: 인과 다이아몬드 · 청색: 사건 및 직접 인과 연결. 수치는 전체 표본 기준.'}
else if(mode==='wave'){axes(['kₓa','ω','kᵧa']);let pos=(x,z)=>[x*3,M.dispersion(x*Math.PI/s.a,z*Math.PI/s.a,s.a,s.v)/(2*s.v/s.a*Math.SQRT2)*4-2,z*3];for(let i=-12;i<=12;i++){stroke(Array.from({length:49},(_,j)=>pos(i/12,j/24-1)),i===0?col.gold:'#65dcef65');stroke(Array.from({length:49},(_,j)=>pos(j/24-1,i/12)),i===0?col.gold:'#b89cff65')}let kx=s.kx*Math.PI/s.a,kz=s.kz*Math.PI/s.a,w=M.dispersion(kx,kz,s.a,s.v),v=M.group(kx,kz,s.a,s.v),p=pos(s.kx,s.kz);point(p,6,col.green);text('선택 모드',p,col.green);rows=[['ω',f(w,5)],['군속도 크기',v?f(Math.hypot(...v),5):'원점: 방향별 극한'],['장파장 근사 ω',f(s.v*Math.hypot(kx,kz),5)],['정확식 / 장파장 근사',w?f(w/(s.v*Math.hypot(kx,kz)),5):'극한 1']];legend='청색·보라: 분산 곡면 · 녹색: 선택 파수. ω 높이는 각 매개변수에서 최대 ω에 대해 정규화.'}
else if(mode==='boost'){axes(['x','ct','y']);cone();let q=[s.x,s.t,s.y],r=M.boost(s.t,s.x,s.y,s.b);let tAxis=[s.b*3,3,0],xAxis=[3,s.b*3,0];stroke([tAxis.map(v=>-v),tAxis],col.blue,2);stroke([xAxis.map(v=>-v),xAxis],col.violet,2);point(q,7,col.gold);text('원래 좌표',q,col.gold);point(r,6,col.green);text('변환 좌표값',r,col.green);stroke([q,r],'#65e3ad70');rows=[['γ',f(P.gamma(s.b),5)],['ct′',f(r[1],5)],['x′ / y′',f(r[0],5)+' / '+f(r[2],5)],['s² 원래 / 변환',f(M.invariant(q),5)+' / '+f(M.invariant(r),5)],['불변량 오차',Math.abs(M.invariant(q)-M.invariant(r)).toExponential(2)]];legend='금색: 원래 좌표 · 녹색: 변환된 수치의 별도 표시(같은 사건) · 청색/보라: 이동계 축. 연결선은 실제 이동 아님.'}
else{let key=String(s.seed);if(key!==cacheKey){data=M.galaxies(s.seed);cacheKey=key}let o=data[s.center],points=data.map(p=>p.map((v,i)=>(v-o[i])*s.a)),max=Math.max(...points.map(p=>Math.hypot(...p))),scale=Math.min(1,4.1/((max||1)/s.a*1.5));axes();points.map((p,i)=>({p:p.map(v=>v*scale),i})).sort((a,b)=>project(a.p)[2]-project(b.p)[2]).forEach(({p,i})=>{if(i%3===0)stroke([[0,0,0],p],'#65dcef28');point(p,i===s.center?6:3,i===s.center?col.gold:col.violet)});rows=[['은하 표본 수',data.length],['거리 배율 a',f(s.a)],['현재 기준 적색편이 z (a≤1)',s.a<=1?f(1/s.a-1):'미래 모형'],['기준 은하',s.center],['평균 거리 (모형 단위)',f(points.reduce((n,p)=>n+Math.hypot(...p),0)/(points.length-1))]];legend='금색: 기준 은하 · 보라: 공변 은하. 기준 은하별 고정 화면 배율 적용. 거리 계산과 별개.'}
let next={version:2,mode,title,params:{...s},metrics:Object.fromEntries(rows),limitation:explanations[mode][1]};if(!record||JSON.stringify(next)!==JSON.stringify(record)){$('#gen-metrics').innerHTML=rows.map(([n,v])=>`<div class="metric"><span>${esc(n)}</span><b>${esc(v)}</b></div>`).join('');$('#gen-legend').textContent=legend;record=next}}
function update(){config[mode].forEach(([k,n,t,v,a,b,c,u])=>{let el=$('#g-'+k);state[k]=t==='select'?el.value:Number(el.value);if(t!=='select')$('#go-'+k).textContent=f(state[k])+u});draw()}
config[mode].forEach(([k])=>$('#g-'+k).oninput=update);let ro=new ResizeObserver(()=>{let r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=Math.max(300,Math.round(r.width*d));H=Math.max(240,Math.round(r.height*d));cv.width=W;cv.height=H;draw()});ro.observe(cv);cv.onpointerdown=e=>{drag=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(!drag)return;az+=(e.clientX-drag[0])*.009;el=Math.max(-1.3,Math.min(1.3,el+(e.clientY-drag[1])*.009));drag=[e.clientX,e.clientY];draw()};cv.onpointerup=cv.onpointercancel=()=>drag=null;$('#gen-turn').onclick=()=>{az+=.4;draw()};$('#gen-tilt').onclick=()=>{el=el>.8?-.2:el+.2;draw()};function tick(t){if(!playing)return;if(t-prev>35){az+=.012;draw();prev=t}raf=requestAnimationFrame(tick)}$('#gen-play').onclick=()=>{playing=!playing;$('#gen-play').textContent=playing?'회전 정지':'자동 회전';if(playing)raf=requestAnimationFrame(tick);else cancelAnimationFrame(raf)};$('#gen-reset').onclick=()=>{playing=false;cancelAnimationFrame(raf);$('#gen-play').textContent='자동 회전';config[mode].forEach(([k,n,t,v])=>$('#g-'+k).value=v);az=-.65;el=.36;update()};$('#gen-record').onclick=()=>{latest={...record,date:new Date().toISOString()};$('#gen-status').textContent=store('genesis.last',latest)?'연구 자료를 저장했어. AI 워크벤치에서 불러올 수 있어.':'브라우저 저장 실패: 현재 세션에만 보존했어. JSON으로 내보내 줘.'};$('#gen-export').onclick=()=>exportFile('genesis-'+mode+'.json',JSON.stringify(record,null,2),'application/json');update();return()=>{playing=false;cancelAnimationFrame(raf);ro.disconnect()}}
function discovery(main){main.innerHTML=head('법칙 발견 · 독립 검증','모형을 자동 탐색하고, 알려지지 않은 형태의 관계를 후보 수식으로 비교해. 이 페이지의 알고리즘은 LLM이 아닌 제한된 수치 탐색·기호 회귀야.','GENESIS-C / DISCOVERY ENGINE')+`<section class="panel"><h2>01 · 가상 우주 규칙 탐색</h2><p>7개 규칙 후보의 인과 전파, 방향별 차이, 도달률을 비교한다. 축 방향과 대각선 방향의 동일한 거리 3을 사용해. 방향별 차이가 작다는 것만으로 등방성이나 로런츠 대칭성이 증명되지는 않아.</p><div class="actions"><button id="run-sweep" class="primary">7개 모형 탐색 실행</button><button id="sweep-export" disabled>CSV 내보내기</button></div><div id="sweep-output" class="gen-table"></div></section><section class="panel"><h2>02 · 제한된 기호 회귀 실험</h2><p>첫 경계 도달 단계부터 표본을 제외하고, 나머지 격자 모형 데이터를 학습용과 검증용으로 분리하고, 후보 수식의 계수 K를 최소제곱법으로 추정해. 서로 다른 간격과 갱신 시간을 검증 데이터에 포함해 일반화를 시험해.</p><div class="gen-inline"><label>격자 규칙 <select id="fit-rule"><option value="axis">맨해튼 국소</option><option value="sphere">유클리드 반경</option><option value="cube">정육면체 이웃</option></select></label><label>반경 <select id="fit-range"><option>1</option><option>2</option></select></label></div><div class="actions"><button id="fit" class="primary">후보 수식 학습·검증</button><button id="fit-export" disabled>실험 JSON 저장</button></div><div id="fit-output" class="gen-table"></div><p class="hint">후보 식은 사람이 지정한 다섯 가지로 한정돼. 실제 우주 데이터에서 법칙을 발견한 것이 아니며, 학습 데이터 생성 규칙에 포함된 관계를 다시 추정하는 연습이야.</p></section><section class="panel"><h2>03 · 연구 검증 기준</h2><div class="gen-cards"><article><h3>국소성</h3><p>멀리 떨어진 구성 요소에 영향이 즉시 전달되는가?</p></article><article><h3>등방성</h3><p>방향에 따라 전파 법칙이 달라지는가?</p></article><article><h3>로런츠 대칭</h3><p>관측계 변경에 따라 불변 구조를 유지하는가? 격자 실험만으로는 미검증.</p></article><article><h3>관측과 반증</h3><p>기존 이론과 다른 측정 가능한 예측이 있는가? 실제 우주 데이터는 미연동.</p></article></div><a class="btn" href="#agents">AI에게 반례 검토 요청 →</a></section>${sources()}`;let sweep,fit;let names={axis:'맨해튼',sphere:'유클리드',cube:'정육면체',complete:'전체 연결'};function table(head,rows){return `<table><thead><tr>${head.map(v=>`<th>${esc(v)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(v=>`<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>`}$('#run-sweep').onclick=()=>{sweep=M.sweep();$('#sweep-output').innerHTML=table(['규칙','반경','2단계 도달률','축 속도','대각 속도','방향 차이','최대 속도'],sweep.map(r=>[names[r.rule],r.range,f(r.coverage*100,1)+'%',f(r.axis),f(r.diagonal),f(r.anisotropy*100,1)+'%',f(r.max)]))+'<p class="hint">속도 단위: 격자 간격/갱신 시간. 전체 연결의 최대치는 유한 격자 크기에 의해 제한돼.</p>';$('#sweep-export').disabled=false;latest={version:2,mode:'rule-sweep',date:new Date().toISOString(),results:sweep,limitation:'유한 격자 BFS; 로런츠 대칭 미검증'};store('genesis.last',latest)};$('#sweep-export').onclick=()=>exportFile('genesis-rule-sweep.csv','rule,range,coverage,axis,diagonal,anisotropy,max,steps,local\n'+sweep.map(r=>Object.values(r).join(',')).join('\n'),'text/csv');$('#fit').onclick=()=>{let rule=$('#fit-rule').value,range=Number($('#fit-range').value);fit=M.discover(rule,range);$('#fit-output').innerHTML=table(['후보 수식','K','학습 RMSE','검증 RMSE'],fit.rows.map(r=>[r.name,f(r.k,6),f(r.train,6),f(r.test,6)]))+`<p>최소 검증 오차 후보: <strong>${esc(fit.rows[0].name)}</strong> · 학습 ${fit.data.filter(x=>x.train).length}개 / 검증 ${fit.data.filter(x=>!x.train).length}개</p>`;$('#fit-export').disabled=false;latest={version:2,mode:'symbolic-fit',date:new Date().toISOString(),rule,range,...fit,limitation:'시뮬레이션 합성 데이터·고정 후보군; 독립 실제 데이터 미사용'};store('genesis.last',latest)};$('#fit-export').onclick=()=>exportFile('genesis-symbolic-fit.json',JSON.stringify(fit,null,2),'application/json');return()=>{}}
const roles=[['professor','AI 물리학 교수','기존 물리학과 학술자료를 정리하고 초심자용 직관과 정확한 정의를 분리하라.'],['theorist','AI 이론물리학자','최소 가정에서 대립 가설을 세우고, 순환 논증을 피하며 검증 가능한 예측을 제안하라.'],['math','AI 수학자','변수·단위·정의·공리를 명시하고 단계별 수학 검산, 극한, 대칭성 및 반례를 확인하라.'],['simulator','AI 실험 설계자','재현 가능한 모형과 독립변수, 통제변수, 초기조건, 난수 시드, 데이터 및 판정 기준을 설계하라.'],['reviewer','AI 독립 검증관','선행 AI 답변을 사실로 간주하지 말고 독립적으로 반례, 오류, 가정, 기존 이론과의 충돌 및 반증 가능성을 검토하라.']];
function agents(main, selected = 'C'){
const archive = ResearchArchive, programs = ResearchPrograms.programs;
let legacy = read('genesis.records', []);
legacy = Array.isArray(legacy) ? legacy.filter(r => r && typeof r.question === 'string') : [];
const drafts = new Map();
const draftFields = ['role','hypothesis','prediction','evidence','response','verdict','assessment','gen-prompt'];
let records = [], snapshot = null, activeRequest = null, responseRequest = null, requestId = 0, alive = true;
let currentProject = selected;
let originalPrompt = null;
main.innerHTML=head('AI 공동 연구 워크벤치','역할별 AI를 활용해 가설을 만들고, 검산하며, 비판적으로 평가해. 연구의 결론은 사람과 독립적인 증거가 결정해.','GENESIS / AI WORKBENCH')+`<div class="research-grid"><section class="panel"><h3>01 · 연구 의뢰</h3><label for="research-project">연구 프로그램</label><select id="research-project">${programs.map(p=>`<option value="${p.code}">${p.code} · ${p.title}</option>`).join('')}</select><label for="role">AI 역할</label><select id="role" style="width:100%">${roles.map(([id,t])=>`<option value="${id}">${t}</option>`).join('')}</select><label for="hypothesis">연구 질문 / 가설</label><textarea id="hypothesis">왜 우리 우주에는 유한하고 불변인 인과관계 전파 한계가 존재하는가?</textarea><label for="prediction">검증할 예측과 반증 조건</label><textarea id="prediction" rows="3"></textarea><label for="evidence">실험 자료 / 이전 연구</label><textarea id="evidence" rows="8" placeholder="실험 결과 또는 앞선 AI 응답을 붙여 넣어."></textarea><div class="actions"><button id="load-last">최근 실험 불러오기</button><button id="build" class="primary">연구 프롬프트 생성</button></div><p id="load-status" class="hint" role="status"></p></section><section class="panel"><h3>02 · 역할별 연구 프롬프트</h3><textarea id="gen-prompt" rows="15" readonly aria-label="연구 프롬프트"></textarea><div class="actions"><button id="copy-gen">복사</button><button id="copy-proposal">실험 제안 JSON 저장</button><button id="export-gen">MD 저장</button><a class="btn" href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">ChatGPT 열기 ↗</a></div><p class="hint">외부 AI 사용이 기본 방식이야. 데이터는 자동 전송하지 않아. 별도 AI 모델을 쓰려면 아래 API 설정을 사용해.</p></section></div><details class="panel" id="api-panel"><summary>선택 사항 · OpenAI 호환 API 직접 연결</summary><p class="hint">사용자가 직접 운영하거나 신뢰하는 API의 전체 chat/completions URL을 입력해. 브라우저 CORS 허용이 필요하며, 공개 사이트에는 비밀키를 넣지 마. 키는 현재 화면 메모리에만 유지하고 파일이나 브라우저 저장소에 기록하지 않아. 브라우저에 입력한 키는 완전히 숨길 수 없으므로 전용·제한된 키 또는 로컬 게이트웨이를 권장해. 요청 시 연구 프롬프트와 입력한 키가 지정한 서버에 전달될 수 있고 비용이 발생할 수 있어.</p><label for="endpoint">API 전체 URL</label><input id="endpoint" type="url" placeholder="https://your-gateway.example/v1/chat/completions"><label for="model">모델 ID</label><input id="model" type="text" placeholder="모델명"><label for="api-key">API 키 (선택)</label><input id="api-key" type="password" autocomplete="off" placeholder="현재 화면에서만 사용"><label class="gen-consent"><input type="checkbox" id="send-consent"> 입력한 서버에 현재 프롬프트를 전송하는 데 동의해.</label><div class="actions"><button id="api-send" class="primary">AI 연구 요청</button><button id="api-cancel" disabled>요청 중단</button></div><p id="api-status" role="status" class="hint"></p></details><section class="panel"><h3>03 · AI 응답과 연구 평가</h3><label for="response">AI 연구 결과 / 직접 작성한 결과</label><textarea id="response" rows="9" placeholder="AI 답변을 붙여 넣거나 API 결과를 받아 검토해."></textarea><label for="verdict">검증 상태</label><select id="verdict"><option>미검증 가설</option><option>모형 내부 재현</option><option>반례 발견 / 수정 필요</option><option>검토 완료 (실증 아님)</option></select><label for="assessment">독립 검증 메모 · 반례 · 다음 실험</label><textarea id="assessment" rows="4"></textarea><div class="actions"><button id="review-next">독립 검증관에게 인계 →</button><button id="save-research" class="primary">연구 기록 저장</button></div><p id="research-status" role="status" class="hint"></p></section><section class="panel"><h3>04 · 연구 아카이브</h3><p class="hint">이 브라우저에만 저장돼. AI 답변과 사람의 평가를 구별하며, API 키는 저장하지 않아.</p><div class="actions"><button id="archive-json">전체 JSON 백업</button><button id="archive-md">Markdown 내보내기</button><button id="legacy-json">v2.0 기록 JSON</button><label for="archive-import">v2.1 JSON 가져오기</label><input id="archive-import" type="file" accept=".json,application/json"></div><div class="log" id="archive"></div></section>${sources()}`;
const project = () => programs.find(p => p.code === $('#research-project').value);
function context(){
  return {project:project().code, roleId:$('#role').value, question:$('#hypothesis').value.trim(),
    prediction:$('#prediction').value.trim(), evidence:$('#evidence').value, snapshot:JSON.stringify(snapshot)};
}
function build(input = context()){
  const p=project(), role=roles.find(x=>x[0]===input.roleId);
  const bibliography=p.sources.map(i=>ResearchPrograms.references[i-1].join(' · ')).join('\n');
  $('#gen-prompt').value=`# GENESIS-${p.code} 연구 의뢰
역할: ${role[1]}
역할별 지시: ${role[2]}
연구 질문: ${input.question}
예측·반증 조건: ${input.prediction || '미입력. 검증할 예측과 반증 기준을 제안하라.'}

## 입력 자료
${input.evidence || '실험 자료 없음'}

## 검증
확립 이론·연구 가설·교육용 모형을 구분하라. 합성 자료와 실제 관측을 구별하고 단위, 시드, 재현 절차, 모형 한계와 경쟁 가설을 명시하라.
AI 응답은 검증 전 가설이다. 같은 모델의 역할 분담을 독립 모델의 검증으로 표현하지 말라.
${p.code==='C'?'c의 SI 숫자는 정의값이다. 국소성, 등방성, 로런츠 대칭성, 연속 극한을 각각 검토하고 격자 규칙에 넣은 가정을 명시하라.':''}
실행 코드를 작성할 필요가 없다. 위 실험에 사용할 수 있는 입력과 검증 기준을 제안하고 출처를 확인하라.

## 문헌
${bibliography}`;
  return $('#gen-prompt').value;
}
function loadSnapshot(report = false) {
  $('#send-consent').checked=false;
  snapshot=archive.latest(project().code);
  const prior=project().code==='C'?latest:null;
  const item=!snapshot?prior:!prior||Date.parse(snapshot.time)>=Date.parse(prior.date)?snapshot:prior;
  if (item !== snapshot) snapshot=null;
  $('#evidence').value=item?JSON.stringify(item,null,2):'';
  if(report) $('#load-status').textContent=item?'최근 실험을 불러왔어.':'이 프로그램에 저장된 실험이 없어.';
  build();
}
function clearResults(){
  $('#response').value='';
  $('#assessment').value='';
  $('#verdict').selectedIndex=0;
  responseRequest=null;
}
function saveDraft(){
  drafts.set(currentProject,{
    fields:draftFields.map(id=>$('#'+id).value),
    snapshot,responseRequest,originalPrompt,status:$('#research-status').textContent
  });
}
function selectProject(code){
  currentProject=code;
  $('#research-project').value=code;
  history.replaceState(null,'','#agents/'+code);
}
function invalidateContext(message){
  $('#send-consent').checked=false;
  stopRequest(message);
  originalPrompt=null;
  if(responseRequest){
    clearResults();
    $('#research-status').textContent='요청 조건이 바뀌어 이전 AI 응답과 평가를 비웠어.';
  }
}
$('#research-project').value=selected;
$('#hypothesis').value=project().question;
$('#research-project').onchange=()=>{
  const code=project().code;
  if(code===currentProject)return;
  if(activeRequest)stopRequest('프로그램을 전환해 요청을 중단했어.');
  else $('#api-status').textContent='';
  $('#send-consent').checked=false;
  saveDraft();
  selectProject(code);
  $('#load-status').textContent='';
  const draft=drafts.get(code);
  if(draft){
    draftFields.forEach((id,i)=>{$('#'+id).value=draft.fields[i];});
    ({snapshot,responseRequest,originalPrompt}=draft);
    $('#research-status').textContent=draft.status;
  }else{
    clearResults();
    originalPrompt=null;
    $('#role').selectedIndex=0;
    $('#hypothesis').value=project().question;
    $('#prediction').value='';
    $('#research-status').textContent='';
    loadSnapshot();
  }
};
$('#build').onclick=()=>{originalPrompt=null;build();};
$('#role').onchange=()=>build();
$('#load-last').onclick=()=>{
  invalidateContext('실험 자료를 바꿔 요청을 중단했어.');
  loadSnapshot(true);
};
$('#copy-proposal').onclick=()=>{
  const p=project(), input=snapshot;
  const draft={schemaVersion:1,status:'draft',project:p.code,experiment:input?.experiment??null,
    params:input?.params??{},seed:input?.seed??null,provenance:'synthetic',
    question:$('#hypothesis').value.trim(),predictionAndFalsifier:$('#prediction').value.trim(),
    sources:p.sources.map(i=>ResearchPrograms.references[i-1][1])};
  exportFile('genesis-experiment-proposal.json',JSON.stringify(draft,null,2),'application/json');
};
$('#copy-gen').onclick=async()=>{try{await navigator.clipboard.writeText($('#gen-prompt').value);$('#load-status').textContent='복사 완료.'}catch{$('#gen-prompt').focus();$('#gen-prompt').select();$('#load-status').textContent='자동 복사 권한 없음. 선택된 내용을 직접 복사해.'}};$('#export-gen').onclick=()=>exportFile('genesis-research-prompt.md',originalPrompt??build());
function finishRequest(request,message){
  if(activeRequest?.id!==request.id)return;
  clearTimeout(request.timer);
  activeRequest=null;
  if(!alive)return;
  $('#api-send').disabled=false;
  $('#api-cancel').disabled=true;
  $('#api-status').textContent=message;
}
function stopRequest(message){
  if(!activeRequest)return;
  const request=activeRequest;
  finishRequest(request,message);
  request.controller.abort();
}
$('#api-send').onclick=async()=>{
  if(activeRequest)return;
  let url;
  const model=$('#model').value.trim(), key=$('#api-key').value;
  try{
    url=new URL($('#endpoint').value.trim());
    if(url.username||url.password||url.hash||!(url.protocol==='https:'||
      (url.protocol==='http:'&&['localhost','127.0.0.1','[::1]'].includes(url.hostname))))throw Error();
  }catch{
    $('#api-status').textContent='HTTPS 또는 로컬 HTTP API URL을 입력해.';
    return;
  }
  if(!model||!$('#send-consent').checked){
    $('#api-status').textContent='모델 ID와 전송 동의가 필요해.';
    return;
  }
  originalPrompt=null;
  const input=Object.freeze(context());
  const request=Object.freeze({id:++requestId,input,prompt:build(input),controller:new AbortController(),
    timer:setTimeout(()=>stopRequest('90초 제한을 초과했어. 서버 처리·과금 여부는 별도 확인해.'),90000)});
  activeRequest=request;
  $('#api-send').disabled=true;
  $('#api-cancel').disabled=false;
  $('#api-status').textContent=url.origin+' 서버로 연구 프롬프트를 전송 중…';
  try{
    const res=await fetch(url.href,{method:'POST',headers:{'Content-Type':'application/json',
      ...(key?{Authorization:'Bearer '+key}:{})},
      body:JSON.stringify({model,messages:[{role:'user',content:request.prompt}],stream:false}),
      signal:request.controller.signal,credentials:'omit',redirect:'error',referrerPolicy:'no-referrer'});
    if(!res.ok)throw Error('HTTP '+res.status);
    const data=await res.json(), answer=data?.choices?.[0]?.message?.content;
    if(activeRequest?.id!==request.id)return;
    if(JSON.stringify(request.input)!==JSON.stringify(context())){
      stopRequest('현재 연구 조건과 달라 응답을 반영하지 않았어.');
      return;
    }
    if(typeof answer!=='string'||!answer.trim())throw Error('호환 응답 본문 없음');
    clearResults();
    $('#response').value=key?answer.split(key).join('[삭제된 API 키]'):answer;
    responseRequest=request.id;
    finishRequest(request,'응답 수신 완료. 아직 독립 검증되지 않았어.');
  }catch(error){
    finishRequest(request,'요청 실패: '+(error.message||'네트워크 오류')+' · CORS, URL, 인증, 모델 ID를 확인해.');
  }
};
$('#api-cancel').onclick=()=>stopRequest('요청이 중단됐어. 서버 처리·과금 여부는 별도 확인해.');
for(const id of ['endpoint','model','api-key']){
  $('#'+id).addEventListener('input',()=>{
    $('#send-consent').checked=false;
    stopRequest('API 설정이 바뀌어 요청을 중단했어.');
  });
}
for(const id of ['role','hypothesis','prediction','evidence']){
  $('#'+id).addEventListener('input',()=>invalidateContext('연구 조건이 바뀌어 요청을 중단했어.'));
}
for(const id of ['response','assessment','verdict']){
  $('#'+id).addEventListener('input',()=>stopRequest('연구 결과를 편집해 요청을 중단했어.'));
}
$('#review-next').onclick=()=>{
  const response=$('#response').value;
  if(!response.trim()){$('#research-status').textContent='검증할 연구 결과가 필요해.';return;}
  stopRequest('검증관에게 인계해 요청을 중단했어.');
  originalPrompt=null;
  $('#evidence').value+='\n\n[선행 AI 응답 · 미검증]\n'+response;
  $('#role').value='reviewer';
  $('#send-consent').checked=false;
  clearResults();
  build();
  $('#role').focus();
  $('#research-status').textContent='검증관 프롬프트 생성. 독립적인 AI에 전달해 줘.';
};
function refresh() {
  try {records=archive.records();}
  catch(error) {
    records=[];
    $('#research-status').textContent='v2.1 기록을 읽을 수 없어. 기존 데이터는 보존했어.';
  }
}
function show() {
  const list=$('#archive');
  const items=[...records.map(record=>({record,old:false})),...legacy.map(record=>({record,old:true}))];
  list.innerHTML=items.length?items.map(({record:r,old},i)=>`<article>
    <h3>${esc(r.question)}</h3><small>GENESIS-${old?'C':esc(r.project)} · ${esc(r.date)} · ${esc(r.role)} · ${esc(r.verdict)}${old?' · v2.0':''}</small>
    <details><summary>연구 전체 보기</summary><pre>${esc(JSON.stringify(r,null,2))}</pre></details>
    <div class="actions"><button data-restore="${i}">불러오기</button><button data-remove="${i}">삭제</button></div></article>`).join(''):'<p>아직 연구 기록이 없어.</p>';
  list.querySelectorAll('[data-restore]').forEach(button=>button.onclick=()=>{
    const {record:r,old}=items[Number(button.dataset.restore)];
    stopRequest('연구 기록을 불러와 요청을 중단했어.');
    const code=old?'C':r.project;
    if(code!==currentProject)saveDraft();
    selectProject(code);
    responseRequest=null;
    $('#hypothesis').value=r.question;
    $('#role').value=roles.some(role=>role[0]===r.roleId)?r.roleId:'professor';
    $('#evidence').value=r.evidence??'';
    $('#response').value=r.response??'';
    $('#verdict').value=r.verdict;
    if($('#verdict').selectedIndex<0)$('#verdict').selectedIndex=0;
    $('#assessment').value=r.assessment??'';
    $('#prediction').value=r.prediction??'';
    $('#send-consent').checked=false;
    snapshot=r.snapshot??null;
    if(typeof r.prediction==='string'){
      originalPrompt=null;
      build();
      $('#research-status').textContent='연구 기록을 불러왔어.';
    }else{
      originalPrompt=r.prompt??'';
      $('#gen-prompt').value=originalPrompt;
      $('#research-status').textContent='이 기록에는 별도로 저장된 예측·반증 조건이 없어. 당시 프롬프트에서 확인할 수 있어.';
    }
    $('#hypothesis').focus();
  });
  list.querySelectorAll('[data-remove]').forEach(button=>button.onclick=()=>{
    if(!confirm('이 기록을 삭제할까?'))return;
    const {record,old}=items[Number(button.dataset.remove)];
    try {
      if(old) {
        const next=legacy.filter(r=>r!==record);
        if(!store('genesis.records',next))throw new Error();
        legacy=next;
      } else records=archive.update(items=>items.filter(r=>r.id!==record.id));
      $('#research-status').textContent='기록을 삭제했어.';
      show();
    } catch {$('#research-status').textContent='삭제를 저장하지 못했어.';}
  });
}
$('#save-research').onclick=()=>{
  const question=$('#hypothesis').value.trim(), response=$('#response').value.trim();
  const assessment=$('#assessment').value.trim();
  if(!question||(!response&&!assessment)){
    $('#research-status').textContent='질문과 연구 결과 또는 검증 메모를 입력해.';
    return;
  }
  const prompt=originalPrompt??build();
  const role=roles.find(r=>r[0]===$('#role').value);
  const buffer=new Uint8Array(16);
  crypto.getRandomValues(buffer);
  const id=Array.from(buffer,n=>n.toString(16).padStart(2,'0')).join('');
  const secret=$('#api-key').value;
  const redact=value=>secret?value.split(secret).join('[삭제된 API 키]'):value;
  const record={id,date:new Date().toISOString(),project:project().code,snapshot,question:redact(question),
    roleId:role[0],role:role[1],evidence:redact($('#evidence').value),prompt:redact(prompt),
    response:redact(response),verdict:$('#verdict').value,assessment:redact(assessment)};
  if(originalPrompt===null)record.prediction=redact($('#prediction').value.trim());
  try {
    records=archive.update(items=>[record,...items]);
    $('#research-status').textContent='연구 기록 저장 완료.';
    show();
  } catch (error) {$('#research-status').textContent='연구 기록을 저장하지 못했어. '+error.message;}
};
$('#archive-json').onclick=()=>{
  try{
    exportFile('genesis-v2.1-archive.json',archive.serialize(archive.records()),'application/json');
  }catch(error){
    $('#research-status').textContent='JSON 백업에 실패했어. '+error.message;
  }
};
$('#legacy-json').onclick=()=>exportFile('genesis-v2.0-archive.json',JSON.stringify(legacy,null,2),'application/json');
$('#archive-md').onclick=()=>{
  const md=[...records,...legacy].map(r=>[
    '## '+r.question,'GENESIS-'+(r.project??'C')+' · '+r.date+' · '+r.role+' · '+r.verdict,
    '### 예측·반증 조건',r.prediction??'별도 필드 미기록 · 아래 연구 프롬프트 참조',
    '### 입력 자료',r.evidence,'### 연구 프롬프트',r.prompt,
    '### AI 응답 (미검증 가능)',r.response,'### 사람의 검증 메모',r.assessment
  ].join('\n\n')).join('\n\n---\n\n');
  exportFile('genesis-archive.md','# GENESIS 연구 아카이브\n\n'+md);
};
$('#archive-import').onchange=async event=>{
  const input=event.target, file=input.files[0];
  if(!file)return;
  try {
    if(file.size>archive.maxBytes)throw new Error('JSON 백업은 최대 1 MiB까지 읽을 수 있어.');
    const content=await file.text();
    if(!alive)return;
    records=archive.importRecords(content);
    $('#research-status').textContent='가져오기 완료. 동일한 ID와 내용은 한 번만 저장했어.';
    show();
  } catch(error) {if(alive)$('#research-status').textContent='가져오기를 중단했어. '+error.message;}
  finally {input.value='';}
};
loadSnapshot();
refresh();
show();
return ()=>{alive=false;stopRequest();$('#api-key').value='';};
}
window.Genesis={mount(id,main,detail){if(id==='genesis')return home(main);if(id==='genesis3d')return experiment(main,detail);if(id==='discovery')return discovery(main);if(id==='agents')return agents(main,detail)}};
})();
