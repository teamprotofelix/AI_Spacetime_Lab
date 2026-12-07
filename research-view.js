(function () {
  'use strict';
  const palette = ['#69dbef', '#ffd17d', '#bbabff', '#f69bcf', '#78e9ac'];
  const format = v => typeof v === 'number' ? Number(v.toPrecision(6)).toString() : v ?? '정의되지 않음';

  function mount(root, program, id, [title, explanation, controls, compute]) {
    root.innerHTML = `<h2>${id} · ${title}</h2><p class="hint">교육용 모형 · 합성 데이터</p>
      <details open><summary>공식·가정·한계</summary><p>${explanation}</p></details>
      <div class="lab-grid program-lab"><div class="stage">
        <canvas aria-label="${title} 시각화. 계산 수치는 결과 표에서 확인할 수 있어." role="img" width="600" height="390"></canvas>
        <div class="legend"></div><div class="actions program-camera" hidden>
          <button data-camera="left">왼쪽 회전</button><button data-camera="right">오른쪽 회전</button>
          <button data-camera="up">위로 회전</button><button data-camera="in">확대</button><button data-camera="out">축소</button>
        </div></div><div class="control"><form>${controls.map(c => `<label for="research-${c.id}">${c.title}</label>${c.options ?
            `<select id="research-${c.id}" name="${c.id}">${c.options.map(([v,label]) => `<option value="${v}" ${v === c.value ? 'selected' : ''}>${label}</option>`).join('')}</select>` :
            `<input id="research-${c.id}" name="${c.id}" type="number" value="${c.value}" min="${c.min}" max="${c.max}" step="any" required>`}`).join('')}
          <div class="actions"><button class="primary">계산</button><button type="reset">초기화</button></div></form>
          <p class="hint" role="status"></p><dl class="metrics" aria-live="polite"></dl></div></div>
      <div class="program-data"></div><div class="actions"><button data-save>스냅샷 저장</button>
        <button data-export>스냅샷 JSON</button><a class="btn" data-ai href="#agents/${program.code}">AI 검토 요청 →</a></div>`;

    const canvas = root.querySelector('canvas'), ctx = canvas.getContext('2d');
    const form = root.querySelector('form'), status = root.querySelector('[role=status]');
    const metrics = root.querySelector('dl'), data = root.querySelector('.program-data');
    const legend = root.querySelector('.legend'), camera = root.querySelector('.program-camera');
    const save = root.querySelector('[data-save]'), download = root.querySelector('[data-export]');
    const controller = new AbortController();
    const listen = (element, event, fn) => element.addEventListener(event, fn, {signal: controller.signal});
    let az = -0.55, el = 0.35, zoom = 1, drag, result, snapshot, raf = 0;
    let visible = true;

    function draw() {
      raf = 0;
      if (!visible || !ctx) return;
      const {width, height} = canvas.getBoundingClientRect();
      if (!width || !height) return;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#071321';
      ctx.fillRect(0, 0, width, height);
      if (!result) return;
      const text = (value, x, y, color = '#e4f1ff') => {
        ctx.fillStyle = color;
        ctx.font = '13px system-ui';
        ctx.fillText(value, x, y);
      };
      const project = ([x,y,z]) => {
        const a = x * Math.cos(az) - z * Math.sin(az), b = x * Math.sin(az) + z * Math.cos(az);
        const scale = Math.min(width, height) * 0.17 * zoom;
        return [width / 2 + a * scale, height / 2 - (y * Math.cos(el) - b * Math.sin(el)) * scale,
          y * Math.sin(el) + b * Math.cos(el)];
      };
      const line = (points, color, thickness = 1) => {
        ctx.beginPath();
        points.forEach(([x,y],i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
        ctx.strokeStyle = color;
        ctx.lineWidth = thickness;
        ctx.stroke();
      };
      const dot = ([x,y], color, radius) => {
        ctx.beginPath();
        ctx.fillStyle = color;
        ctx.arc(x,y,radius,0,2*Math.PI);
        ctx.fill();
      };
      if (result.comparison) {
        const [a,b] = result.comparison;
        const baseline = height * .35;
        text('A · 동일한 관측 규칙 (2D)',18,24);
        line([[20,baseline],[width-20,baseline]],'#58728a');
        const points = series => series.map((v,i) => [-2+i/5, v, 0]);
        line(points(a).map(([x,y]) => [20+(x+2)*(width-40)/4,baseline-y*height*.25]),palette[0],2);
        text('B · 동일한 관측 규칙 (3D 투영)',18,height*.58);
        const lower = point => {
          const [x,y] = project(point);
          return [x, height*.77 + (y-height*.5)*.45];
        };
        line([lower([-2,0,0]),lower([2,0,0])],'#58728a');
        line(points(b).map(lower),palette[2],2);
      } else if (result.graph) {
        const {nodes, edges, distances, directed} = result.graph;
        const points = nodes.map(project);
        const interval = Math.max(1, Math.ceil(edges.length / 2400));
        edges.forEach(([a,b],i) => {
          if (i % interval) return;
          line([points[a], points[b]], '#57738b80');
          if (directed) {
            const [x,y] = points[a], [u,v] = points[b];
            const dx = u-x, dy = v-y, norm = Math.hypot(dx,dy);
            if (norm > 12) {
              const end = [u-dx*0.15,v-dy*0.15];
              line([[end[0] + (-dx+dy)*4/norm,end[1] + (-dy-dx)*4/norm],
                end,[end[0] + (-dx-dy)*4/norm,end[1] + (-dy+dx)*4/norm]], '#a9bcd0');
            }
          }
        });
        points.map((point,i) => [point,distances[i]]).sort((a,b) => a[0][2]-b[0][2]).forEach(([p,d]) =>
          dot(p, palette[d % palette.length], nodes.length > 600 ? 1.5 : 3));
      } else if (result.bloch) {
        result.bloch.forEach((z,index) => {
          const offset = (index - 0.5) * 2.2;
          const orbit = (plane) => Array.from({length: 65}, (_,i) => {
            const a = i * Math.PI / 32, c = Math.cos(a) * 0.8, s = Math.sin(a) * 0.8;
            return project(plane === 0 ? [offset+c,s,0] : plane === 1 ? [offset+c,0,s] : [offset,c,s]);
          });
          [0,1,2].forEach(plane => line(orbit(plane), '#62829e'));
          const origin = project([offset,0,0]), tip = project([offset,0.8*z,0]);
          line([origin,tip],palette[index],3);
          dot(tip,palette[index],5);
          text(index ? 'B' : 'A',origin[0]+8,origin[1]+15);
        });
      } else if (result.surfaces) {
        const points = result.surfaces.map((row,i) => row.map((v,j) => project([(i-4)*0.45,v,(j-4)*0.45])));
        points.forEach(row => line(row,palette[0],1.4));
        points[0].forEach((_,j) => line(points.map(row=>row[j]),palette[2],1.1));
        text('파수 × 방향 → 상대 오차',16,24);
      } else if (result.matrix) {
        const cell = Math.min(width/4,height/3), x0 = (width-cell*2)/2, y0 = (height-cell*2)/2;
        result.matrix.forEach((row,i) => row.forEach((p,j) => {
          ctx.fillStyle = `rgba(73,176,240,${0.15+p})`;
          ctx.fillRect(x0+j*cell,y0+i*cell,cell-2,cell-2);
          text(format(p),x0+j*cell+8,y0+i*cell+24);
        }));
      } else if (result.bars) {
        const max = Math.max(...result.bars.map(([,v])=>v)) || 1;
        result.bars.forEach(([label,v],i) => {
          const y = 65+i*75;
          text(label + '  ' + format(v),20,y);
          ctx.fillStyle = palette[i];
          ctx.fillRect(20,y+9,(width-40)*v/max,20);
        });
      } else if (result.lines) {
        plotLines(result.lines, width, height);
      }

      function plotLines(series, w, h) {
        // Separate axes for N(r) and log N(r). Comparable dispersion curves share an axis.
        const separate = id === 'S01';
        const groups = separate ? series.map(s => [s]) : [series];
        groups.forEach((group,index) => {
          const top = index*h/groups.length, bottom = (index+1)*h/groups.length-22;
          const max = Math.max(...group.flatMap(([,values])=>values), 0.001);
          line([[28,top+28],[28,bottom],[w-16,bottom]],'#58728a');
          group.forEach(([label, values, xs],i) => {
            text(label,30+i*85,top+20,palette[i]);
            const xMax = xs?.at(-1) || Math.max(1,values.length-1);
            line(values.map((v,j) => [28+(w-46)*(xs?.[j] ?? j)/xMax,bottom-(bottom-top-38)*v/max]),palette[i],2);
          });
        });
      }
    }

    function schedule() {
      if (visible && !raf) raf = requestAnimationFrame(draw);
    }
    function addText(tag, value, parent = data) {
      const element = document.createElement(tag);
      element.textContent = value;
      parent.append(element);
      return element;
    }
    function table(caption, headers, rows) {
      const t = document.createElement('table');
      data.append(t);
      t.createCaption().textContent = caption;
      const head = t.createTHead().insertRow();
      headers.forEach(v => addText('th',v,head).scope = 'col');
      const body = t.createTBody();
      rows.forEach(row => {
        const tr = body.insertRow();
        row.forEach(value => tr.insertCell().textContent = format(value));
      });
    }
    function renderPlot(series) {
      const plot = addText('canvas','');
      plot.width = 600;
      plot.height = id === 'S01' ? 245 : 160;
      plot.setAttribute('role','img');
      plot.setAttribute('aria-label',id === 'S01' ? '노드 수 그래프와 로그-로그 그래프' : '같은 파수에서 연속과 격자의 분산 곡선');
      plot.className = 'program-plot';
      const ink = plot.getContext('2d');
      if (!ink) return;
      ink.fillStyle = '#071321';
      ink.fillRect(0,0,plot.width,plot.height);
      const groups = id === 'S01' ? series.map(line => [line]) : [series];
      const size = plot.height / groups.length;
      groups.forEach((group,index) => {
        const top = index * size, bottom = top + size - 18;
        const max = Math.max(...group.flatMap(([,v])=>v), .001);
        ink.strokeStyle = '#58728a';
        ink.beginPath();
        ink.moveTo(35,top+27); ink.lineTo(35,bottom); ink.lineTo(579,bottom); ink.stroke();
        group.forEach(([label,values,xs],i) => {
          ink.strokeStyle = ink.fillStyle = palette[i];
          ink.font = '14px system-ui';
          ink.fillText(label,35+i*90,top+19);
          const scale = xs?.at(-1) || Math.max(1,values.length-1);
          ink.beginPath();
          values.forEach((v,j) => {
            const x = 35 + (xs?.[j] ?? j) / scale * 544;
            const y = bottom - (size - 50) * v / max;
            if (j === 0) ink.moveTo(x,y);
            else ink.lineTo(x,y);
          });
          ink.stroke();
        });
      });
    }
    function update() {
      const params = Object.fromEntries(controls.map(c => [c.id, c.options ?
        form.elements[c.id].value : form.elements[c.id].valueAsNumber]));
      data.replaceChildren();
      metrics.replaceChildren();
      result = snapshot = null;
      try {
        if (!form.checkValidity()) throw new Error('모든 수치 입력의 범위를 확인해.');
        result = compute(params);
        snapshot = {project: program.code, experiment: id, params, seed: params.seed ?? null,
          modelVersion: '2.1', metrics: result.metrics, provenance: 'synthetic', time: new Date().toISOString()};
        Object.entries(result.metrics).forEach(([label,value]) => {
          addText('dt',label,metrics);
          addText('dd',format(value),metrics);
        });
        if (result.matrix) table('결합확률', ['입력 또는 A','출력 또는 B = 0','출력 또는 B = 1'],
          result.matrix.map((row,i) => [i,...row]));
        if (result.lines && (id === 'S01' || result.surfaces)) renderPlot(result.lines);
        if (id === 'S01') table('반경별 노드 수', ['r','N(r)','log r','log N(r)'],
          result.lines[0][1].map((n,r) => [r,n,r ? Math.log(r) : null,Math.log(n)]));
        if (result.surfaces) {
          const [continuous, lattice] = result.lines.map(([,values])=>values);
          table('선택 방향의 분산 곡선 · 파수별 표본', ['|k|','연속 ω','격자 ω'],
            [0,10,20,30,40].map(i => [Math.PI*i/40,continuous[i],lattice[i]]));
        }
        if (result.diagram) result.diagram.forEach(row => addText('p',row));
        status.textContent = '';
      } catch (error) {
        status.textContent = error.message;
      }
      save.disabled = download.disabled = !snapshot;
      const orbit = Boolean(result && (result.graph || result.bloch || result.surfaces || result.comparison));
      camera.hidden = !orbit;
      canvas.classList.toggle('orbit',orbit);
      legend.textContent = orbit ? '드래그 또는 버튼으로 회전. 확대·축소는 버튼으로 조작할 수 있어.' : '수치 결과는 계산표에서 확인할 수 있어.';
      schedule();
    }

    listen(form,'submit',event => {event.preventDefault();update();});
    listen(form,'input',update);
    listen(form,'reset',event => {
      event.preventDefault();
      controls.forEach(c => {form.elements[c.id].value = c.value;});
      az = -0.55; el = 0.35; zoom = 1;
      update();
    });
    listen(camera,'click',event => {
      switch (event.target.dataset.camera) {
        case 'left': az -= .3; break;
        case 'right': az += .3; break;
        case 'up': el = el < 1 ? el + .25 : -0.4; break;
        case 'in': zoom = Math.min(2.4,zoom*1.2); break;
        case 'out': zoom = Math.max(.5,zoom/1.2); break;
        default: return;
      }
      schedule();
    });
    listen(canvas,'pointerdown',event => {
      if (camera.hidden || drag || event.button !== 0) return;
      drag = [event.pointerId,event.clientX,event.clientY];
      canvas.setPointerCapture(event.pointerId);
    });
    listen(canvas,'pointermove',event => {
      if (!drag || drag[0] !== event.pointerId) return;
      az += (event.clientX-drag[1])*.012;
      el = Math.max(-1.4,Math.min(1.4,el+(event.clientY-drag[2])*.012));
      drag = [event.pointerId,event.clientX,event.clientY];
      schedule();
    });
    listen(canvas,'lostpointercapture',() => {drag = null;});
    function persist() {
      if (!snapshot) return false;
      try {
        ResearchArchive.saveSnapshot(snapshot);
        status.textContent = '스냅샷을 저장했어.';
        return true;
      } catch {
        status.textContent = '브라우저 저장에 실패했어. JSON으로 내보낼 수 있어.';
        return false;
      }
    }
    listen(save,'click',persist);
    listen(root.querySelector('[data-ai]'),'click',event => {
      if (!persist()) event.preventDefault();
    });
    listen(download,'click',() => {
      if (!snapshot) return;
      const url = URL.createObjectURL(new Blob([JSON.stringify(snapshot,null,2)],{type:'application/json'}));
      const link = Object.assign(document.createElement('a'),{href:url,download:id+'.json'});
      link.click();
      setTimeout(() => URL.revokeObjectURL(url),1000);
    });
    const resize = new ResizeObserver(schedule);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
    });
    resize.observe(canvas);
    intersection.observe(canvas);
    update();
    return () => {
      controller.abort();
      cancelAnimationFrame(raf);
      resize.disconnect();
      intersection.disconnect();
    };
  }

  window.ResearchView = {mount};
})();
