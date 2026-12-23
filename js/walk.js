'use strict';
/* 拾字岛 · 找路：给一个“这里能不能站人”的函数，返回绕开房子的走法。秋冬岛（上册）和春夏岛（下册）共用 */
{
  const Y = window.Y;
  Y.walkGrid = ok => {
    /* 格子地图 + A* 找路，再把路拉直 */
    const G = 10, GW = 103, GH = 65, grid = new Uint8Array(GW * GH);
    for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) grid[j * GW + i] = ok(i * G + 5, j * G + 5) ? 1 : 0;
    const cell = (x, y) => [Math.max(0, Math.min(GW - 1, Math.floor(x / G))), Math.max(0, Math.min(GH - 1, Math.floor(y / G)))];
    const los = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(d / 5); for (let i = 1; i < n; i++) { const t = i / n; if (!ok(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)) return false; } return true; };
    const nearestOk = (x, y) => {
      const [ci, cj] = cell(x, y);
      for (let r = 0; r < 30; r++) for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) {
        if (Math.max(Math.abs(di), Math.abs(dj)) !== r) continue;
        const i = ci + di, j = cj + dj; if (i >= 0 && j >= 0 && i < GW && j < GH && grid[j * GW + i]) return [i * G + 5, j * G + 5];
      }
      return null;
    };
    const findPath = (a, b) => {
      if (los(a, b)) return [b];
      const [si, sj] = cell(...a), [ti, tj] = cell(...b), N = GW * GH;
      const gS = new Float32Array(N).fill(1e9), came = new Int32Array(N).fill(-1), closed = new Uint8Array(N), open = [];
      const h = (i, j) => { const dx = Math.abs(i - ti), dy = Math.abs(j - tj); return Math.max(dx, dy) + .41 * Math.min(dx, dy); };
      const s = sj * GW + si; gS[s] = 0; open.push([h(si, sj), s]);
      let found = false, guard = 0;
      while (open.length && guard++ < 9000) {
        let bi = 0; for (let q = 1; q < open.length; q++) if (open[q][0] < open[bi][0]) bi = q;
        const [, cur] = open.splice(bi, 1)[0]; if (closed[cur]) continue; closed[cur] = 1;
        const ci = cur % GW, cj = (cur / GW) | 0;
        if (ci === ti && cj === tj) { found = true; break; }
        for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
          if (!di && !dj) continue; const ni = ci + di, nj = cj + dj; if (ni < 0 || nj < 0 || ni >= GW || nj >= GH) continue;
          const nx = nj * GW + ni; if (!grid[nx] || closed[nx]) continue;
          if (di && dj && (!grid[cj * GW + ni] || !grid[nj * GW + ci])) continue;
          const g2 = gS[cur] + (di && dj ? 1.41 : 1); if (g2 < gS[nx]) { gS[nx] = g2; came[nx] = cur; open.push([g2 + h(ni, nj), nx]); }
        }
      }
      if (!found) return null;
      let pts = [], c = tj * GW + ti; while (c !== -1 && c !== s) { pts.push([(c % GW) * G + 5, ((c / GW) | 0) * G + 5]); c = came[c]; }
      pts.reverse(); pts[pts.length - 1] = b;
      /* 拉直：能直接走到的点就跳过中间的 */
      const out = []; let from = a, i = 0;
      while (i < pts.length) { let j = pts.length - 1; while (j > i && !los(from, pts[j])) j--; out.push(pts[j]); from = pts[j]; i = j + 1; }
      return out;
    };
    return { grid, cell, los, nearestOk, findPath, GW, GH };
  };
}
