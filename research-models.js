/* Deterministic educational models shared by the research views and Node tests. */
(function (root) {
  'use strict';
  const core = typeof module === 'object' ? require('./genesis-models.js') : root.GenesisModels;

  function number(value, min, max, label, integer = false) {
    if (!Number.isFinite(value) || value < min || value > max || (integer && !Number.isInteger(value))) {
      throw new RangeError(label + ' 입력 범위를 확인해.');
    }
    return value;
  }

  function entropy(p) {
    number(p, 0, 1, '확률');
    return p === 0 || p === 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log1p(-p) / Math.LN2;
  }

  function erasure(p, temperature) {
    number(temperature, Number.MIN_VALUE, 1e9, '온도');
    return { entropy: entropy(p), joulesPerBit: 1.380649e-23 * temperature * Math.LN2 };
  }

  function channel(q) {
    return { information: 1 - entropy(q), joint: [[(1 - q) / 2, q / 2], [q / 2, (1 - q) / 2]] };
  }

  function entanglement(theta, remoteAngle) {
    number(theta, 0, Math.PI / 4, '상태 각도');
    number(remoteAngle, 0, Math.PI, '측정 각도');
    const c = Math.cos(theta), s = Math.sin(theta);
    const a = Math.cos(remoteAngle / 2), b = Math.sin(remoteAngle / 2);
    const joint = [[(c * a) ** 2, (c * b) ** 2], [(s * b) ** 2, (s * a) ** 2]];
    const z = Math.cos(2 * theta), t = Math.sin(2 * theta);
    return {
      entropy: entropy(s * s), reduced: [c * c, s * s], bloch: [z, z], correlation: [t, -t, 1],
      joint, marginal: joint.map(row => row[0] + row[1])
    };
  }

  function observers(original, simulated) {
    number(original, 0, 1e12, '원본 관측자', true);
    number(simulated, 0, 1e12, '가상 관측자', true);
    if (original + simulated === 0) throw new RangeError('관측자가 한 명 이상 필요해.');
    return simulated / (original + simulated);
  }

  function posterior(p0, p1, prior, k, n) {
    for (const p of [p0, p1, prior]) number(p, 0, 1, '확률');
    number(n, 0, 1e9, '시행 수', true);
    number(k, 0, n, '성공 횟수', true);
    const logLikelihood = p => (k ? k * Math.log(p) : 0) + (n > k ? (n - k) * Math.log1p(-p) : 0);
    const a = Math.log1p(-prior) + logLikelihood(p0);
    const b = Math.log(prior) + logLikelihood(p1);
    const max = Math.max(a, b);
    if (max === -Infinity) throw new RangeError('사전확률을 반영한 두 모형 모두 이 관측에 확률 0을 부여해.');
    const w0 = Math.exp(a - max), w1 = Math.exp(b - max);
    return w1 / (w0 + w1);
  }

  function graph(dimension, radius, topology) {
    number(dimension, 1, 3, '차원', true);
    number(radius, 1, 6, '격자 반경', true);
    if (!['grid', 'ring', 'shortcut'].includes(topology) || (topology === 'ring' && dimension !== 1)) {
      throw new RangeError('링은 1차원에서 선택할 수 있어.');
    }
    const nodes = [], edges = [], side = 2 * radius + 1;
    const count = side ** dimension;
    for (let i = 0; i < count; i++) {
      const p = [0, 0, 0];
      for (let axis = 0; axis < dimension; axis++) {
        const stride = side ** axis;
        p[axis] = Math.floor(i / stride) % side - radius;
        if (p[axis] < radius) edges.push([i, i + stride]);
      }
      nodes.push(p);
    }
    const origin = (count - 1) / 2;
    if (topology === 'ring') edges.push([0, count - 1]);
    if (topology === 'shortcut') edges.push([origin, count - 1]);
    const distances = core.bfs({ nodes, edges, origin });
    const boundary = topology === 'ring' ? null : nodes.reduce((min, p, i) =>
      p.some(x => Math.abs(x) === radius) ? Math.min(min, distances[i]) : min, Infinity);
    const counts = Array(Math.max(...distances) + 1).fill(0);
    distances.forEach(d => counts[d]++);
    counts.forEach((_, i) => { if (i) counts[i] += counts[i - 1]; });
    const samples = counts.flatMap((n, r) => r > 0 && r < (boundary ?? counts.length - 1) ?
      [[Math.log(r), Math.log(n)]] : []);
    let effectiveDimension = null;
    if (samples.length >= 2) {
      const mean = axis => samples.reduce((sum, p) => sum + p[axis], 0) / samples.length;
      const mx = mean(0), my = mean(1);
      effectiveDimension = samples.reduce((sum, [x, y]) => sum + (x - mx) * (y - my), 0) /
        samples.reduce((sum, [x]) => sum + (x - mx) ** 2, 0);
    }
    return { nodes, edges, distances, boundary, counts, effectiveDimension, sampleCount: samples.length };
  }

  function causal(seed, n) {
    number(seed, 0, 0xffffffff, '시드', true);
    number(n, 2, 100, '사건 수', true);
    const set = core.causalSet(seed, n);
    const chain = Array(n).fill(1);
    for (const [from, to] of set.links) chain[to] = Math.max(chain[to], chain[from] + 1);
    return { ...set, longestChain: Math.max(...chain) };
  }

  function wave(k, a, v, angle) {
    number(k, 0, Math.PI, '물리 파수');
    number(a, 0.001, 1, '격자 간격');
    number(v, 0.01, 100, '파동 속도');
    number(angle, 0, Math.PI / 2, '방향');
    const x = k * Math.cos(angle), z = k * Math.sin(angle);
    const discrete = core.dispersion(x, z, a, v), continuous = v * k;
    const velocity = core.group(x, z, a, v);
    return {
      discrete, continuous, group: velocity ? Math.hypot(...velocity) : null,
      error: continuous ? (discrete - continuous) / continuous : null
    };
  }

  function beforeBoundary(g, distances, step, a, tau) {
    const boundaryStep = g.nodes.reduce((min, p, i) =>
      p.some(x => Math.abs(x) === g.n) ? Math.min(min, distances[i]) : min, Infinity);
    const speeds = g.nodes.flatMap((p, i) =>
      distances[i] > 0 && distances[i] < boundaryStep && distances[i] <= step ?
        [Math.hypot(...p) * a / (distances[i] * tau)] : []);
    return { boundaryStep, speed: speeds.length ? Math.max(...speeds) : null };
  }

  const api = { entropy, erasure, channel, entanglement, observers, posterior, graph, causal, wave, beforeBoundary };
  if (typeof module === 'object') module.exports = api;
  else root.ResearchModels = api;
})(globalThis);
