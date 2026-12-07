(function () {
  'use strict';
  const M = ResearchModels;
  const programs = [
    ['C', 'genesis', '인과관계 전파 한계의 기원', '왜 유한하고 불변인 인과관계 전파 한계가 존재하는가?', '#37c6e5', [1, 2, 3, 11], 'C04 · 실제 관측 제약 연동'],
    ['S', 'genesis-s', '시공간의 창발과 근본 구조', '거리와 차원은 더 근본적인 관계에서 나타나는가?', '#a999ff', [3, 4, 5], 'S03 · 얽힘 네트워크의 기하 비교'],
    ['I', 'genesis-i', '정보와 물리적 실재의 관계', '정보는 물리적 실재를 기술하는가, 구성하는가?', '#ffd17d', [4, 5, 6, 7], 'I04 · 상관관계에서 거리 재구성'],
    ['V', 'genesis-v', '시뮬레이션 우주 가설의 검증', '내부 관측으로 자연적 우주와 인공 시뮬레이션을 구별할 수 있는가?', '#ef91ca', [2, 8, 9, 10], 'V04 · 실제 관측 데이터와 모형 제약']
  ].map(([code, route, title, question, color, sources, future]) => ({code, route, title, question, color, sources, future}));
  const references = [
    ['Bravyi et al. (2006)', '10.1103/PhysRevLett.97.050401'], ['Abdo et al. (2009)', '10.1038/nature08574'],
    ['Surya (2019)', '10.1007/s41114-019-0023-1'], ['Van Raamsdonk (2010)', 'https://arxiv.org/abs/1005.3035'],
    ['Ryu & Takayanagi (2006)', '10.1103/PhysRevLett.96.181602'], ['Shannon (1948)', '10.1002/j.1538-7305.1948.tb01338.x'],
    ['Bérut et al. (2012)', '10.1038/nature10872'], ['Bostrom (2003)', '10.1111/1467-9213.00309'],
    ['Kipping (2020)', 'https://arxiv.org/abs/2008.12254'], ['Beane et al. (2014)', '10.1140/epja/i2014-14148-0'],
    ['Udrescu & Tegmark (2020)', '10.1126/sciadv.aay2631']
  ].map(([label, id]) => [label, id.startsWith('https:') ? id : 'https://doi.org/' + id]);
  const background = {
    C: ['특수상대론에서 시공간 간격은 관성계 변환에 대해 불변이야.', '국소 갱신 규칙과 더 근본적인 대칭 원리를 경쟁 설명으로 비교해. 동일한 물리 파수에서 격자 간격을 바꿔 연속 극한을 확인할 수 있어.'],
    S: ['그래프에서 간선 수로 거리를 정의할 수 있어. 간선이 달라지면 같은 노드의 거리도 변해.', '시공간 기하를 기본 구조로 두는 모형과, 인과 관계에서 기하가 나타난다고 보는 가설을 비교해. 아래 실험은 좌표와 인과 조건을 입력으로 사용해.'],
    I: ['Shannon 엔트로피, 열역학적 비트 소거, 양자 얽힘은 각각 다르게 측정할 수 있어.', '정보를 물리 상태의 기술로 보는 설명과 정보 관계를 더 근본적인 구조로 보는 가설을 비교해. 이 실험은 정해진 모형에서 정보량을 계산해.'],
    V: ['베이즈 추론은 사전확률과 관측 모형이 주어졌을 때 사후확률을 계산해.', '연속 법칙, 자연적인 이산 법칙, 가상의 생성 규칙이 같은 데이터를 낼 수 있어. 관측 분포가 같으면 그 데이터로는 모형을 구별할 수 없어.']
  };
  const number = (id, title, value, min, max, step = 1) => ({id, title, value, min, max, step});
  const select = (id, title, value, options) => ({id, title, value, options});
  const wave = [
    number('k', '물리 파수 |k|', 1.8, 0, Math.PI, 0.01),
    number('a', '격자 간격 a', 0.7, 0.001, 1, 0.001),
    number('v', '장파장 속도 v', 1, 0.01, 100, 0.01),
    number('angle', '방향 (도)', 35, 0, 90)
  ];
  function waveResult({k, a, v, angle}) {
    const at = (q, degrees) => M.wave(q, a, v, degrees * Math.PI / 180);
    const result = at(k, angle);
    const axes = [0, 45, 90].map(degrees => at(k, degrees));
    const series = Array.from({length: 41}, (_, i) => at(Math.PI * i / 40, angle));
    return {
      metrics: {'연속 각주파수': result.continuous, '격자 각주파수': result.discrete,
        '군속도 크기': result.group, '상대 오차 (%)': result.error === null ? null : result.error * 100,
        '축 군속도': axes[0].group, '대각선 군속도': axes[1].group,
        '군속도 방향 차이 (%)': axes[0].group === null ? null :
          100 * Math.abs(axes[0].group - axes[1].group) / Math.max(axes[0].group, axes[1].group)},
      lines: [['연속', series.map(x => x.continuous)], ['격자', series.map(x => x.discrete)]],
      surfaces: Array.from({length: 9}, (_, i) =>
        Array.from({length: 9}, (_, j) => (at(Math.PI * i / 8, j * 90 / 8).error ?? 0) * 4))
    };
  }

  const experiments = {
    C02: ['격자파와 연속 극한', 'ω = (2v/a)√(sin²(kₓa/2)+sin²(kᵧa/2)). v는 입력 가정이야. |k|를 고정하고 a를 줄여봐. 군속도는 0 모드에서 정의하지 않아.', wave, waveResult],
    S01: ['관계 그래프의 거리와 유효 차원', '각 노드의 BFS 거리 r에서 N(r)은 r 이내의 노드 수야. r=0 및 경계 도달·포화 자료를 제외한 log N 대 log r 기울기를 사용해. 좌표는 그래프 생성과 표현에 사용해.', [
      select('dimension', '차원', '2', [['1','1차원'],['2','2차원'],['3','3차원']]),
      number('radius', '격자 반경', 4, 1, 6),
      select('topology', '연결 규칙', 'grid', [['grid','격자'],['ring','링 (1차원)'],['shortcut','단축 간선']])
    ], ({dimension, radius, topology}) => {
      const g = M.graph(Number(dimension), radius, topology);
      return {metrics: {'노드': g.nodes.length, '첫 경계 도달 단계': g.boundary ?? '링에는 경계 없음',
        '회귀 표본 수': g.sampleCount, '유효 차원': g.effectiveDimension ?? '경계 전 유효 표본 부족'},
        graph: {...g, nodes: g.nodes.map((p,i) => {
          if (topology !== 'ring') return p.map(x => x / radius * 1.6);
          const angle = 2 * Math.PI * i / g.nodes.length;
          return [1.6*Math.cos(angle),1.6*Math.sin(angle),0];
        })},
        lines: [['N(r)', g.counts], ['log N(r) · 로그 반경 축', g.counts.slice(1).map(Math.log), g.counts.slice(1).map((_, i) => Math.log(i + 1))]]};
    }],
    S02: ['인과집합과 최대 사슬', '민코프스키 빛 원뿔 조건을 먼저 사용해 사건을 비교해. Hasse 간선은 중간 사건 없이 직접 연결되는 쌍이야.', [
      number('seed', '난수 시드', 42, 0, 4294967295), number('n', '사건 수', 32, 2, 100)
    ], ({seed, n}) => {
      const g = M.causal(seed, n);
      return {metrics: {'직접 간선': g.links.length, '비교 가능 쌍 비율': g.fraction, '최대 사슬 길이 (사건 수)': g.longestChain},
        graph: {nodes: g.events.map(([x,t,z]) => [x * 0.6, (t - 3) * 0.65, z * 0.6]), edges: g.links,
          distances: g.events.map(([,t]) => Math.floor(t)), directed: true}};
    }],
    I01: ['Shannon 엔트로피와 비트 소거', '편향 비트의 H₂(p)와 등확률 1비트 소거 하한 kBT ln 2를 각각 계산해. 가역 연산은 입력을 복원할 수 있고, 소거는 두 입력을 같은 상태로 보내.', [
      number('p','1이 나올 확률',0.5,0,1,0.01), number('temperature','절대온도 (K)',300,0.01,1e9,0.01)
    ], ({p, temperature}) => {
      const r = M.erasure(p, temperature);
      return {metrics: {'편향 비트 엔트로피 (bit)': r.entropy, '등확률 소거 하한 (J/bit)': r.joulesPerBit},
        diagram: ['가역 NOT  0 → 1, 1 → 0', '비가역 소거  0 → 0, 1 → 0'],
        lines: [['H₂(p)', Array.from({length: 41}, (_, i) => M.entropy(i / 40))]]};
    }],
    I02: ['이진 대칭 채널', '입력 0과 1은 등확률이야. 뒤집힘 확률 q에서 I(X;Y)=1−H₂(q). q=1은 정보를 잃지 않는 완전 반상관이야.', [
      number('q','뒤집힘 확률 q',0.2,0,1,0.01)
    ], ({q}) => {
      const r = M.channel(q);
      return {metrics: {'상호정보 (bit)': r.information}, matrix: r.joint};
    }],
    I03: ['두 큐비트의 얽힘과 국소 측정', 'cos θ|00⟩ + sin θ|11⟩에서 A는 Z 방향으로 측정해. B의 측정축을 바꿔 결합확률과 B의 결과를 합한 A의 주변분포를 비교해. 얽힘으로 초광속 신호를 보낼 수 없어.', [
      number('theta','상태 각도 θ (도)',30,0,45), number('remoteAngle','B 측정축 (도)',45,0,180)
    ], ({theta, remoteAngle}) => {
      const r = M.entanglement(theta * Math.PI / 180, remoteAngle * Math.PI / 180);
      return {metrics: {'얽힘 엔트로피 (bit)': r.entropy, 'A 주변확률 P(0)': r.marginal[0],
        'A 주변확률 P(1)': r.marginal[1], '상관 텐서 Txx': r.correlation[0], 'Tyy': r.correlation[1], 'Tzz': r.correlation[2]},
        matrix: r.joint, bloch: r.bloch};
    }],
    V01: ['가상 관측자의 조건부 비율', '가상의 관측자가 의식을 갖고 생성 가능하며 모든 관측자를 같은 확률로 선택한다고 가정해. 이 비율을 실제 우리가 시뮬레이션에 살 확률로 해석할 수 없어.', [
      number('original','원본 관측자 수',1,0,1e12), number('simulated','가상 관측자 수',100,0,1e12),
      select('conscious','가상 관측자의 의식','yes',[['yes','의식이 있다고 가정'],['unknown','미정']]),
      select('possible','가상 관측자의 생성 가능성','yes',[['yes','생성 가능하다고 가정'],['unknown','미정']]),
      select('sampling','관측자 선택 규칙','uniform',[['uniform','모두 동등하게 선택'],['unknown','미정']])
    ], ({original, simulated, conscious, possible, sampling}) => {
      const fraction = M.observers(original, simulated);
      return {metrics: {'가상 관측자 조건부 비율': conscious === 'yes' && possible === 'yes' && sampling === 'uniform' ? fraction : '가정 부족으로 산정 불가'},
        bars: [['원본',original],['가상',simulated]]};
    }],
    V02: ['연속·격자 분산 비교', '가로 방향은 물리 파수, 깊이는 파수 방향, 높이는 상대 오차야. 이산 구조를 자연계 모형에서도 가정할 수 있어. 파수 0에서는 지도에 장파장 극한값을 표시해.', wave, waveResult],
    V03: ['두 생성 모형의 베이즈 비교', '모형별 성공 확률과 합성 관측값 k/n으로 조건부 사후확률을 계산해. 이름만 다른 두 모형은 같은 확률을 입력하면 구별되지 않아.', [
      number('p0','모형 A의 성공 확률',0.4,0,1,0.01), number('p1','모형 B의 성공 확률',0.6,0,1,0.01),
      number('prior','모형 B의 사전확률',0.3,0,1,0.01), number('k','성공 횟수 k',6,0,1e9), number('n','전체 시행 n',10,0,1e9)
    ], ({p0,p1,prior,k,n}) => {
      const posterior = M.posterior(p0,p1,prior,k,n);
      const series = n => Array.from({length: 21}, (_, i) => {
        const successes = Math.round(k * i / 20);
        return (successes - n * i / 20) / Math.max(1, n);
      });
      const observedPath = series(n);
      return {metrics: {'모형 B의 사전확률': prior, '모형 B의 사후확률': posterior},
        comparison: [observedPath, [...observedPath]],
        diagram: ['동일 입력과 관측 규칙을 A, B라는 이름으로 표시한 비교야. 각 점은 같은 합성 성공 궤적의 편차를 나타내.']};
    }]
  };

  const alt = {
    c:'빛 원뿔의 청록색 3D 개념도', s:'사건 네트워크와 보라색 곡면',
    i:'두 양자 상태를 나타낸 금빛 구', v:'격자형 우주와 은하를 나란히 그린 개념도',
    hub:'네 연구 프로그램의 개념도를 묶은 그림'
  };
  const image = p => `<img src="assets/research/genesis-${p}.webp" alt="${alt[p]}" width="1920" height="1080" loading="lazy">`;
  const ids = p => Object.keys(experiments).filter(id => id.startsWith(p.code));
  function cards() {
    return `<div class="program-grid">${programs.map(p => `<article class="program-card" style="--program:${p.color}">
      <a href="#${p.route}" aria-label="GENESIS-${p.code} ${p.title}">${image(p.code.toLowerCase())}</a>
      <div class="body"><small>개념 렌더링</small><h3>GENESIS-${p.code} · ${p.title}</h3><p>${p.question}</p>
      <div class="actions"><a class="btn" href="#${p.code === 'C' ? 'genesis3d/lattice' : p.route + '/' + ids(p)[0]}">실험</a>
      <a class="btn" href="#${p.route}">가설·문헌</a><a class="btn" href="#agents/${p.code}">연구 기록</a></div></div></article>`).join('')}</div>`;
  }

  function programDetails(p) {
    return `<section class="panel"><h2>쉬운 설명</h2><p>${background[p.code][0]}</p>
      <details open><summary>경쟁 가설과 검증 범위</summary><p>${background[p.code][1]}</p></details>
      <p class="hint">후속 계획 · ${p.future}</p></section>`;
  }

  function sources(p) {
    return `<section class="panel sources"><h2>참고문헌</h2><ul>${p.sources.map(i => {
      const [title, url] = references[i - 1];
      return `<li><a href="${url}" target="_blank" rel="noopener noreferrer">${title}</a></li>`;
    }).join('')}</ul><a href="docs/REFERENCES.md">문헌별 적용 범위</a></section>`;
  }

  function mount(route, root) {
    if (route === 'genesis-hub') {
      root.innerHTML = `<div class="program-header"><div><h1>GENESIS 연구소</h1><p>네 가지 질문에서 출발해 경쟁 가설과 합성 실험을 비교해.</p></div>${image('hub')}</div><small>개념 렌더링</small>` + cards();
      return;
    }
    const [base, selected] = route.split('/');
    const p = programs.find(p => p.route === base);
    if (base === 'genesis' && !selected) {
      const intro = document.createElement('div');
      intro.innerHTML = programDetails(p) + '<p><a href="#genesis/C02">C02 · 격자파와 연속 극한</a> · <a href="#genesis3d/lattice">C01 · 격자 전파</a> · <a href="#discovery">규칙 비교·회귀</a> · <a href="#genesis3d/boost">C03 · 로런츠 간격 검산</a></p>';
      root.querySelector('.gen-hero').after(intro);
      return;
    }
    const id = selected || ids(p)[0];
    root.innerHTML = `<a href="#genesis-hub">← GENESIS 연구소</a><div class="program-header"><div><h1>GENESIS-${p.code}</h1>
      <h2>${p.title}</h2><p class="lede">${p.question}</p></div>${image(p.code.toLowerCase())}</div><small>개념 렌더링</small>
      ${programDetails(p)}<nav class="gen-tabs" aria-label="연구 실험 선택">${ids(p).map(key =>
        `<a class="btn" href="#${p.route}/${key}" ${id === key ? 'aria-current="page"' : ''}>${key} · ${experiments[key][0]}</a>`).join('')}</nav>
      <section id="program-experiment" class="panel"></section>
      <p><a class="btn" href="#agents/${p.code}">AI 연구 의뢰 및 기록</a></p>${sources(p)}`;
    return ResearchView.mount(root.querySelector('#program-experiment'), p, id, experiments[id]);
  }

  function matches(route) {
    const [base, id, extra] = route.split('/');
    const p = programs.find(p => p.route === base);
    return route === 'genesis-hub' || Boolean(p && extra === undefined &&
      (id === undefined ? base !== 'genesis' : ids(p).includes(id)));
  }
  window.ResearchPrograms = {programs, references, cards, mount, matches};
})();
