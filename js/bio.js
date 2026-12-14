/* ===== 計算層（與視覺 DQS 蒙皮解耦）：解剖 MTU 路徑長度、應變、速度、加速度 ===== */

/* ===== 解剖關節圓柱面螺旋測地繞行（OpenSim 標準算法，2D 截面連續相位解捲，全角度 C1 連續零跳變） ===== */
function wrapCylLen(p1, p2, C, R, ax, nSide, stRef) {
  const u1x = p1[0] - C[0], u1y = p1[1] - C[1], u1z = p1[2] - C[2];
  const u2x = p2[0] - C[0], u2y = p2[1] - C[1], u2z = p2[2] - C[2];
  const ex = p2[0] - p1[0], ey = p2[1] - p1[1], ez = p2[2] - p1[2];
  const Lstr = Math.hypot(ex, ey, ez);
  if (Lstr < 1e-6) return Lstr;

  // 投影到垂直於圓柱軸 ax 的 2D 截面（e1 = nSide 方向，e2 = ax × e1）
  const nsDot = nSide[0] * ax[0] + nSide[1] * ax[1] + nSide[2] * ax[2];
  let e1x = nSide[0] - nsDot * ax[0], e1y = nSide[1] - nsDot * ax[1], e1z = nSide[2] - nsDot * ax[2];
  const e1l = Math.hypot(e1x, e1y, e1z) || 1;
  e1x /= e1l; e1y /= e1l; e1z /= e1l;
  const e2x = ax[1] * e1z - ax[2] * e1y, e2y = ax[2] * e1x - ax[0] * e1z, e2z = ax[0] * e1y - ax[1] * e1x;

  const x1 = u1x * e1x + u1y * e1y + u1z * e1z, y1 = u1x * e2x + u1y * e2y + u1z * e2z;
  const x2 = u2x * e1x + u2y * e1y + u2z * e1z, y2 = u2x * e2x + u2y * e2y + u2z * e2z;
  const dz = (u2x - u1x) * ax[0] + (u2y - u1y) * ax[1] + (u2z - u1z) * ax[2];

  const r1 = Math.hypot(x1, y1), r2 = Math.hypot(x2, y2);
  const dx = x2 - x1, dy = y2 - y1, L2 = Math.hypot(dx, dy);
  if (L2 < 1e-6 || r1 < 1e-5 || r2 < 1e-5) return Lstr;
  const Re = Math.min(R, 0.96 * Math.min(r1, r2));
  if (Re < 1e-4) return Lstr;

  // 2D 截面內沿 +e1 (φ=0) 連續量測夾角並跨幀相位解捲，杜絕任何 ±π 分支跳變
  let dphi = Math.atan2(y1, x1) - Math.atan2(y2, x2);
  if (stRef) {
    if (stRef.p !== null) {
      while (dphi - stRef.p > Math.PI) dphi -= 2 * Math.PI;
      while (dphi - stRef.p < -Math.PI) dphi += 2 * Math.PI;
    }
    stRef.p = dphi;
  }
  const th = Math.abs(dphi);

  // 2D 截面中：直線段最近點到圓心距離 h 與是否位於解剖正側 (wx >= 0)
  const t = Math.max(0, Math.min(1, -(x1 * dx + y1 * dy) / (L2 * L2)));
  const wx = x1 + t * dx, wy = y1 + t * dy;
  const h = Math.hypot(wx, wy);
  if (h >= Re && wx >= 0 && th < Math.PI) return Lstr;

  const a1 = Math.acos(Math.max(-1, Math.min(1, Re / r1)));
  const a2 = Math.acos(Math.max(-1, Math.min(1, Re / r2)));
  const thW = Math.max(0, th - a1 - a2);
  const t1 = Math.sqrt(Math.max(0, r1 * r1 - Re * Re));
  const t2 = Math.sqrt(Math.max(0, r2 * r2 - Re * Re));
  const L2w = t1 + t2 + Re * thW;
  return Math.hypot(L2w, dz);
}

function mtuWrapSpec(key, side) {
  if (side !== 'R' && side !== 'L') return null;
  const k = key.toLowerCase();
  const w = [];
  // 髖關節（股骨頭／坐骨／恥骨梳）
  if (k === 'gluteus maximus' || k === 'piriformis' || k.includes('gemellus') || k.includes('obturator') || k === 'quadratus femoris')
    w.push({ j: 'hip', r: 0.056, dir: 'post' });
  else if (k === 'gluteus medius' || k === 'gluteus minimus' || k === 'tensor fasciae latae')
    w.push({ j: 'hip', r: 0.050, dir: 'latpost' });
  else if (k === 'iliacus' || k === 'psoas major' || k === 'rectus femoris' || k === 'pectineus' || k === 'sartorius')
    w.push({ j: 'hip', r: 0.044, dir: 'ant' });
  else if (k === 'long head of biceps femoris' || k === 'semitendinosus' || k === 'semimembranosus')
    w.push({ j: 'hip', r: 0.050, dir: 'post' });

  // 膝關節（股骨後髁）
  if (k.includes('biceps femoris') || k === 'semitendinosus' || k === 'semimembranosus' || k === 'gracilis' || k === 'sartorius' || k === 'popliteus' || k.includes('gastrocnemius') || k === 'plantaris')
    w.push({ j: 'knee', r: 0.032, dir: 'post' });

  // 肩關節（肱骨頭）
  if (k === 'supraspinatus' || k === 'acromial part of deltoid')
    w.push({ j: 'sh', r: 0.032, dir: 'sup' });
  else if (k === 'infraspinatus' || k === 'infraspinatus muscle' || k === 'teres minor' || k === 'spinal part of deltoid')
    w.push({ j: 'sh', r: 0.032, dir: 'post' });
  else if (k === 'subscapularis' || k === 'clavicular part of deltoid' || k.includes('pectoralis major') || k === 'coracobrachialis' || k.includes('biceps brachii'))
    w.push({ j: 'sh', r: 0.032, dir: 'ant' });
  else if (k === 'teres major' || k === 'latissimus dorsi' || k === 'long head of triceps brachii')
    w.push({ j: 'sh', r: 0.032, dir: 'infpost' });

  // 肘關節（鷹嘴／滑車）
  if (k.includes('triceps brachii') || k === 'anconeus')
    w.push({ j: 'el', r: 0.024, dir: 'post' });
  else if (k.includes('biceps brachii') || k === 'brachialis' || k === 'brachioradialis' || k === 'humeral head of pronator teres' || k === 'flexor carpi radialis' || k === 'palmaris longus' || k === 'humeral head of flexor carpi ulnaris' || k === 'humeroulnar head of flexor digitorum superficialis')
    w.push({ j: 'el', r: 0.020, dir: 'ant' });

  // 踝關節（跟腱後繞／伸肌支持帶前繞）
  if (k.includes('gastrocnemius') || k === 'soleus' || k === 'plantaris')
    w.push({ j: 'ank', r: 0.024, dir: 'post' });
  else if (k === 'tibialis anterior' || k === 'extensor digitorum longus' || k === 'extensor hallucis longus')
    w.push({ j: 'ank', r: 0.022, dir: 'ant' });

  return w.length ? w : null;
}

function resolveWrapCyl(ws, side, po, sc) {
  const sgn = side === 'R' ? 1 : -1;
  if (ws.j === 'hip') {
    const F = po.pelvis.F, C = po[side + '_femur'].O, R = ws.r * sc.pel;
    if (ws.dir === 'latpost') return [C, R, F.x, V.mul(F.z, sgn)];
    return [C, R, F.z, ws.dir === 'ant' ? F.x : V.mul(F.x, -1)];
  }
  if (ws.j === 'knee') {
    const F = po[side + '_femur'].F, C = po[side + '_tibia'].O, R = ws.r * sc.cs;
    return [C, R, F.z, V.mul(F.x, -1)];
  }
  if (ws.j === 'sh') {
    const F = po[side + '_scap'].F, C = po[side + '_humerus'].O, R = ws.r * sc.cs;
    if (ws.dir === 'sup') return [C, R, F.x, F.y];
    if (ws.dir === 'ant') return [C, R, F.y, F.x];
    if (ws.dir === 'post') return [C, R, F.y, V.mul(F.x, -1)];
    return [C, R, F.z, V.norm(V.add(V.mul(F.y, -1), V.mul(F.x, -0.5)))];
  }
  if (ws.j === 'el') {
    const F = po[side + '_humerus'].F, C = po[side + '_ulna'].O, R = ws.r * sc.cs;
    return [C, R, F.z, ws.dir === 'ant' ? F.x : V.mul(F.x, -1)];
  }
  const F = po[side + '_tibia'].F, C = po[side + '_foot'].O, R = ws.r * sc.cs;
  return [C, R, F.z, ws.dir === 'ant' ? F.x : V.mul(F.x, -1)];
}

function evalMtuPts(mtu, A, outPts, wraps, side, po, sc, wStates) {
  const n = mtu.length;
  if (outPts) outPts.length = 0;
  let L = 0, px = 0, py = 0, pz = 0;
  const pts = wraps ? new Array(n) : null;
  for (let i = 0; i < n; i++) {
    const p = mtu[i];
    const o = p[0] * 12;
    const b = BIND[MAN.segs[p[0]].n];
    // p[1..3] are in segment bind-local coords -> convert to bind world pos first
    const wx0 = b.Ob[0] + b.Fx[0] * p[1] + b.Fy[0] * p[2] + b.Fz[0] * p[3];
    const wy0 = b.Ob[1] + b.Fx[1] * p[1] + b.Fy[1] * p[2] + b.Fz[1] * p[3];
    const wz0 = b.Ob[2] + b.Fx[2] * p[1] + b.Fy[2] * p[2] + b.Fz[2] * p[3];
    const x = A[o] * wx0 + A[o + 1] * wy0 + A[o + 2] * wz0 + A[o + 9];
    const y = A[o + 3] * wx0 + A[o + 4] * wy0 + A[o + 5] * wz0 + A[o + 10];
    const z = A[o + 6] * wx0 + A[o + 7] * wy0 + A[o + 8] * wz0 + A[o + 11];
    if (outPts) outPts.push([x, y, z]);
    if (pts) pts[i] = [x, y, z];
    if (i > 0) L += Math.hypot(x - px, y - py, z - pz);
    px = x; py = y; pz = z;
  }
  if (wraps && n >= 2 && po && sc) {
    const p1 = pts[0], p2 = pts[n - 1];
    const Lstr = Math.hypot(p2[0] - p1[0], p2[1] - p1[1], p2[2] - p1[2]);
    let extra = 0;
    for (let k = 0; k < wraps.length; k++) {
      const [C, R, ax, nSide] = resolveWrapCyl(wraps[k], side, po, sc);
      extra += Math.max(0, wrapCylLen(p1, p2, C, R, ax, nSide, wStates ? wStates[k] : null) - Lstr);
    }
    L += extra;
  }
  return L;
}

async function computeBio(pr) {
  const P = st.P, N = P.N, times = P.fr.map(f => f.t), pass = st.smooth, sc = P.ctx.sc;
  const bio = {};
  if (!P._raw) P._raw = {};
  let ti = 0;
  if (!P.wraps) {
    P.wraps = P.poses.map(po => poseWraps(po, MAN.meta));
    P.wrapsN = poseWraps(P.pn, MAN.meta);
    initMeshWraps(TIS, P.pn, P.matsN, MAN.meta);
    initMeshWraps(TENDS, P.pn, P.matsN, MAN.meta);
  }
  const safeS = (side, peak) => Math.max(side, peak * 0.01, 1e-6);
  for (const t of TIS) {
    let entry = P._raw[t.id];
    const fromRaw = !!entry;
    if (!entry) {
      const raw = new Float64Array(N);
      let L0;
      if (t.kind === 'm') {
        const mtu = t.m.mtu;
        const ws = mtuWrapSpec(t.key, t.side);
        t.mtuWraps = ws;
        const wStates = ws ? ws.map(() => ({ p: null })) : null;
        L0 = evalMtuPts(mtu, P.matsN.A, null, ws, t.side, P.pn, sc, wStates) * 100;
        for (let i = 0; i < N; i++) raw[i] = evalMtuPts(mtu, P.mats[i].A, null, ws, t.side, P.poses[i], sc, wStates) * 100;
      } else {
        for (let i = 0; i < N; i++) raw[i] = uclLen(MAN.uclTab, P.poses[i][t.side + '_elbowFlex'])[t.tab] / 10;
        L0 = uclLen(MAN.uclTab, 0)[t.tab] / 10;
      }
      let rMin = Infinity, rMax = -Infinity;
      for (let i = 0; i < N; i++) { if (raw[i] < rMin) rMin = raw[i]; if (raw[i] > rMax) rMax = raw[i]; }
      const iso = (rMax - rMin) < 1e-3 || (t.kind === 'm' && t.rigid);
      if (iso) raw.fill(L0);
      entry = P._raw[t.id] = { raw, L0, iso };
    }
    const { raw, L0, iso } = entry;
    const L = iso ? raw : binom(raw, Math.min(pass, 2));
    const v = iso ? new Float64Array(N) : binom(cdiff(L, times), pass);
    const a = iso ? new Float64Array(N) : binom(cdiff(v, times), pass);
    let vPos = 0, vNeg = 0, aEcc = 0, aCon = 0, mA = 0;
    let lMin = Infinity, lMax = -Infinity;
    const invL0 = 100 / (L0 || 1);
    for (let i = 0; i < N; i++) {
      const li = L[i], vi = v[i], ai = a[i];
      if (li < lMin) lMin = li;
      if (li > lMax) lMax = li;
      if (vi > vPos) vPos = vi; else if (-vi > vNeg) vNeg = -vi;
      const aa = Math.abs(ai);
      if (aa > mA) mA = aa;
      if (vi > 0) { if (aa > aEcc) aEcc = aa; }
      else if (vi < 0) { if (aa > aCon) aCon = aa; }
    }
    const mV = Math.max(vPos, vNeg);
    const sMin = iso ? 0 : (lMin - L0) * invL0;
    const sMax = iso ? 0 : (lMax - L0) * invL0;
    const sMid = 0.5 * (sMin + sMax);
    const sHalf = Math.max(0.5 * (sMax - sMin), 1e-6);
    const mS = Math.max(Math.abs(sMin), Math.abs(sMax));
    bio[t.id] = {
      L, v, a, L0, iso,
      vPos, vNeg, aEcc, aCon, sMin, sMax, sMid, sHalf,
      mV: Math.max(mV, 1e-6), mA: Math.max(mA, 1e-6), mS: Math.max(mS, 1e-6),
      vPosS: safeS(vPos, mV), vNegS: safeS(vNeg, mV),
      aEccS: safeS(aEcc, mA), aConS: safeS(aCon, mA),
      min: lMin, max: lMax
    };
    if (pr && !fromRaw && (++ti % 32 === 0)) await pr(0.3 + 0.65 * ti / TIS.length, '計算肌肉 MTU 長度與速度 ' + ti + '/' + TIS.length);
  }
  P.bio = bio;
}

function sample(id, f) {
  const d = st.P.bio[id], N = d.L.length - 1;
  f = Math.max(0, Math.min(N, f));
  const i0 = Math.floor(f), i1 = Math.min(N, i0 + 1), u = f - i0;
  const g = a => a[i0] + (a[i1] - a[i0]) * u;
  const L = g(d.L);
  return { L, v: g(d.v), a: g(d.a), strain: (L - d.L0) / (d.L0 || 1) * 100, d };
}
