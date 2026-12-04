import fs from "node:fs";
import path from "node:path";
import * as THREE from "three";

const ROOT = process.cwd();
const ORIG_GLB = path.join(ROOT, "docs/research/source-reference/server.orig.glb");
const TARGET_GLB = path.join(ROOT, "public/assets/hardware/server.glb");
const PREVIEW_SVG = path.join(ROOT, "docs/design-references/qa/glb-vertex-preview.svg");

// Preserve untouched original backup before patching
if (!fs.existsSync(ORIG_GLB)) {
  fs.copyFileSync(TARGET_GLB, ORIG_GLB);
}

// Crisp Inter-Tight-proportioned uppercase geometric glyph shapes
// Coordinate system per glyph: x in [0, advance], y in [0, 1] (0 = baseline, 1 = cap top)
function makeGlyphShapes(ch, stroke = 0.20) {
  const s = stroke;
  const shapes = [];

  const rect = (x0, y0, x1, y1) => {
    const sh = new THREE.Shape();
    sh.moveTo(x0, y0);
    sh.lineTo(x1, y0);
    sh.lineTo(x1, y1);
    sh.lineTo(x0, y1);
    sh.closePath();
    return sh;
  };

  const poly = (pts, holes = []) => {
    const sh = new THREE.Shape();
    pts.forEach(([x, y], i) => (i === 0 ? sh.moveTo(x, y) : sh.lineTo(x, y)));
    sh.closePath();
    for (const hpts of holes) {
      const h = new THREE.Path();
      hpts.forEach(([x, y], i) => (i === 0 ? h.moveTo(x, y) : h.lineTo(x, y)));
      h.closePath();
      sh.holes.push(h);
    }
    return sh;
  };

  switch (ch) {
    case "V": {
      const w = 0.78;
      shapes.push(
        poly([
          [0, 1],
          [s * 1.06, 1],
          [w * 0.5, s * 1.15],
          [w - s * 1.06, 1],
          [w, 1],
          [w * 0.5 + s * 0.52, 0],
          [w * 0.5 - s * 0.52, 0],
        ]),
      );
      return { advance: w, shapes };
    }
    case "E": {
      const w = 0.66;
      const midY = 0.51;
      const ms = s * 0.9;
      shapes.push(
        poly([
          [0, 0],
          [w, 0],
          [w, ms],
          [s, ms],
          [s, midY - ms * 0.5],
          [w * 0.88, midY - ms * 0.5],
          [w * 0.88, midY + ms * 0.5],
          [s, midY + ms * 0.5],
          [s, 1 - ms],
          [w, 1 - ms],
          [w, 1],
          [0, 1],
        ]),
      );
      return { advance: w, shapes };
    }
    case "R": {
      const w = 0.72;
      const bowlBot = 0.44;
      const rOuter = (1 - bowlBot) * 0.5;
      const cy = 1 - rOuter;
      const cx = w - rOuter;
      const pts = [
        [0, 0],
        [s, 0],
        [s, bowlBot],
        [w * 0.44, bowlBot],
        [w - s * 1.08, 0],
        [w, 0],
        [w * 0.65, bowlBot + 0.02],
      ];
      // Outer curve of R bowl from -65 deg to +90 deg
      const steps = 12;
      for (let i = 0; i <= steps; i++) {
        const a = -0.32 * Math.PI + (0.82 * Math.PI * i) / steps;
        pts.push([cx + Math.cos(a) * rOuter, cy + Math.sin(a) * rOuter]);
      }
      pts.push([0, 1]);

      // Inner hole of R bowl
      const rInner = Math.max(0.06, rOuter - s * 0.86);
      const hole = [
        [s, bowlBot + s * 0.86],
        [cx - 0.02, bowlBot + s * 0.86],
      ];
      for (let i = 0; i <= 10; i++) {
        const a = -0.5 * Math.PI + (Math.PI * i) / 10;
        hole.push([cx - 0.02 + Math.cos(a) * rInner, cy + Math.sin(a) * rInner]);
      }
      hole.push([s, 1 - s * 0.86]);
      shapes.push(poly(pts, [hole]));
      return { advance: w, shapes };
    }
    case "T": {
      const w = 0.70;
      const ms = s * 0.92;
      shapes.push(
        poly([
          [0, 1],
          [w, 1],
          [w, 1 - ms],
          [w * 0.5 + s * 0.5, 1 - ms],
          [w * 0.5 + s * 0.5, 0],
          [w * 0.5 - s * 0.5, 0],
          [w * 0.5 - s * 0.5, 1 - ms],
          [0, 1 - ms],
        ]),
      );
      return { advance: w, shapes };
    }
    case "X": {
      const w = 0.76;
      const hw = s * 0.62;
      const cx = w * 0.5;
      const cy = 0.5;
      shapes.push(
        poly([
          [0, 0],
          [s * 1.12, 0],
          [cx, cy - hw * 0.92],
          [w - s * 1.12, 0],
          [w, 0],
          [cx + hw * 0.95, cy],
          [w, 1],
          [w - s * 1.12, 1],
          [cx, cy + hw * 0.92],
          [s * 1.12, 1],
          [0, 1],
          [cx - hw * 0.95, cy],
        ]),
      );
      return { advance: w, shapes };
    }
    case "-": {
      const w = 0.44;
      const ms = s * 0.85;
      shapes.push(rect(0.03, 0.5 - ms * 0.5, w - 0.03, 0.5 + ms * 0.5));
      return { advance: w, shapes };
    }
    case "/": {
      const w = 0.48;
      shapes.push(
        poly([
          [0, 0],
          [s * 0.82, 0],
          [w, 1],
          [w - s * 0.82, 1],
        ]),
      );
      return { advance: w, shapes };
    }
    case "0": {
      const w = 0.68;
      const rx = w * 0.5;
      const ry = 0.5;
      const outer = [];
      const inner = [];
      const steps = 20;
      for (let i = 0; i < steps; i++) {
        const a = (2 * Math.PI * i) / steps;
        const c = Math.cos(a);
        const sn = Math.sin(a);
        // Squircle for modern Inter Tight look
        const ex = Math.sign(c) * Math.pow(Math.abs(c), 0.78);
        const ey = Math.sign(sn) * Math.pow(Math.abs(sn), 0.78);
        outer.push([rx + ex * rx, ry + ey * ry]);
        inner.push([rx + ex * (rx - s * 0.94), ry + ey * (ry - s * 0.86)]);
      }
      shapes.push(poly(outer, [inner]));
      return { advance: w, shapes };
    }
    case "1": {
      const w = 0.48;
      const xR = w * 0.76;
      const xL = xR - s;
      shapes.push(
        poly([
          [xL, 0],
          [xR, 0],
          [xR, 1],
          [xL + 0.02, 1],
          [0.04, 0.78],
          [0.04, 0.62],
          [xL, 0.76],
        ]),
      );
      return { advance: w, shapes };
    }
    case "M": {
      const w = 0.86;
      shapes.push(
        poly([
          [0, 0],
          [s * 0.9, 0],
          [s * 0.9, 0.72],
          [w * 0.5 - s * 0.32, 0],
          [w * 0.5 + s * 0.32, 0],
          [w - s * 0.9, 0.72],
          [w - s * 0.9, 0],
          [w, 0],
          [w, 1],
          [w - s * 1.15, 1],
          [w * 0.5, 0.3],
          [s * 1.15, 1],
          [0, 1],
        ]),
      );
      return { advance: w, shapes };
    }
    case "O": {
      const w = 0.74;
      const rx = w * 0.5;
      const ry = 0.5;
      const outer = [];
      const inner = [];
      const steps = 20;
      for (let i = 0; i < steps; i++) {
        const a = (2 * Math.PI * i) / steps;
        const c = Math.cos(a);
        const sn = Math.sin(a);
        const ex = Math.sign(c) * Math.pow(Math.abs(c), 0.82);
        const ey = Math.sign(sn) * Math.pow(Math.abs(sn), 0.82);
        outer.push([rx + ex * rx, ry + ey * ry]);
        inner.push([rx + ex * (rx - s * 0.94), ry + ey * (ry - s * 0.88)]);
      }
      shapes.push(poly(outer, [inner]));
      return { advance: w, shapes };
    }
    case "D": {
      const w = 0.72;
      const outer = [[0, 0], [w * 0.45, 0]];
      const inner = [[s, s * 0.88], [w * 0.44, s * 0.88]];
      for (let i = 0; i <= 12; i++) {
        const a = -0.5 * Math.PI + (Math.PI * i) / 12;
        outer.push([w * 0.45 + Math.cos(a) * (w * 0.55), 0.5 + Math.sin(a) * 0.5]);
        inner.push([w * 0.44 + Math.cos(a) * (w * 0.55 - s * 0.95), 0.5 + Math.sin(a) * (0.5 - s * 0.88)]);
      }
      outer.push([0, 1]);
      inner.push([s, 1 - s * 0.88]);
      shapes.push(poly(outer, [inner]));
      return { advance: w, shapes };
    }
    case "U": {
      const w = 0.70;
      const pts = [[0, 1], [s, 1], [s, 0.36]];
      for (let i = 0; i <= 10; i++) {
        const a = Math.PI + (Math.PI * i) / 10;
        pts.push([w * 0.5 + Math.cos(a) * (w * 0.5 - s), 0.36 + Math.sin(a) * (0.36 - s * 0.88)]);
      }
      pts.push([w - s, 1], [w, 1], [w, 0.36]);
      for (let i = 10; i >= 0; i--) {
        const a = Math.PI + (Math.PI * i) / 10;
        pts.push([w * 0.5 + Math.cos(a) * (w * 0.5), 0.36 + Math.sin(a) * 0.36]);
      }
      shapes.push(poly(pts));
      return { advance: w, shapes };
    }
    case "L": {
      const w = 0.58;
      shapes.push(poly([[0, 0], [w, 0], [w, s * 0.9], [s, s * 0.9], [s, 1], [0, 1]]));
      return { advance: w, shapes };
    }
    case "A": {
      const w = 0.74;
      const cx = w * 0.5;
      const outer = [
        [0, 0],
        [s * 1.02, 0],
        [s * 1.48, 0.24],
        [w - s * 1.48, 0.24],
        [w - s * 1.02, 0],
        [w, 0],
        [cx + s * 0.56, 1],
        [cx - s * 0.56, 1],
      ];
      const hole = [
        [s * 1.75, 0.24 + s * 0.82],
        [w - s * 1.75, 0.24 + s * 0.82],
        [cx, 1 - s * 1.15],
      ];
      shapes.push(poly(outer, [hole]));
      return { advance: w, shapes };
    }
    case "S": {
      const w = 0.66;
      const pts = [];
      // Clean polygonal S stroke via thick polyline
      const spine = [
        [w * 0.88, 0.82],
        [w * 0.72, 0.91],
        [w * 0.36, 0.91],
        [w * 0.16, 0.79],
        [w * 0.16, 0.64],
        [w * 0.34, 0.54],
        [w * 0.66, 0.46],
        [w * 0.84, 0.35],
        [w * 0.84, 0.19],
        [w * 0.66, 0.09],
        [w * 0.28, 0.09],
        [w * 0.12, 0.20],
      ];
      const half = s * 0.48;
      const left = [];
      const right = [];
      for (let i = 0; i < spine.length; i++) {
        const pPrev = spine[Math.max(0, i - 1)];
        const pNext = spine[Math.min(spine.length - 1, i + 1)];
        const dx = pNext[0] - pPrev[0];
        const dy = pNext[1] - pPrev[1];
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;
        left.push([spine[i][0] + nx * half, spine[i][1] + ny * half]);
        right.push([spine[i][0] - nx * half, spine[i][1] - ny * half]);
      }
      pts.push(...left, ...right.reverse());
      shapes.push(poly(pts));
      return { advance: w, shapes };
    }
    case "Y": {
      const w = 0.72;
      const cx = w * 0.5;
      shapes.push(
        poly([
          [cx - s * 0.5, 0],
          [cx + s * 0.5, 0],
          [cx + s * 0.5, 0.44],
          [w, 1],
          [w - s * 1.08, 1],
          [cx, 0.58],
          [s * 1.08, 1],
          [0, 1],
          [cx - s * 0.5, 0.44],
        ]),
      );
      return { advance: w, shapes };
    }
    case " ":
      return { advance: 0.34, shapes: [] };
    default:
      return { advance: 0.5, shapes: [] };
  }
}

function buildTextTriangles2D(text, { tracking = 0.10, stroke = 0.20 } = {}) {
  let cursor = 0;
  const tris = []; // each: [[x0,y0],[x1,y1],[x2,y2]]
  for (let idx = 0; idx < text.length; idx++) {
    const ch = text[idx];
    const { advance, shapes } = makeGlyphShapes(ch, stroke);
    for (const sh of shapes) {
      const { shape, holes } = sh.extractPoints(12);
      const contour = shape.map((v) => new THREE.Vector2(v.x + cursor, v.y));
      const holePts = holes.map((h) => h.map((v) => new THREE.Vector2(v.x + cursor, v.y)));
      // Remove duplicate closing point if present
      if (contour.length > 1 && contour[0].distanceTo(contour[contour.length - 1]) < 1e-6) {
        contour.pop();
      }
      for (const hp of holePts) {
        if (hp.length > 1 && hp[0].distanceTo(hp[hp.length - 1]) < 1e-6) hp.pop();
      }
      const allPts = [...contour];
      for (const hp of holePts) allPts.push(...hp);
      const faces = THREE.ShapeUtils.triangulateShape(contour, holePts);
      for (const [a, b, c] of faces) {
        tris.push([
          [allPts[a].x, allPts[a].y],
          [allPts[b].x, allPts[b].y],
          [allPts[c].x, allPts[c].y],
        ]);
      }
    }
    cursor += advance + (idx < text.length - 1 ? tracking : 0);
  }
  return { width: cursor, tris };
}

// Map 2D text (u in [0..width], v in [0..1]) onto a 3D quantized plane
function mapTextToPlane(text, opts) {
  const { plane, planeVal, minX, maxX, minOther, maxOther, tracking = 0.10, stroke = 0.20, align = "left", flipV = false } = opts;
  const { width, tris } = buildTextTriangles2D(text, { tracking, stroke });
  const targetH = maxOther - minOther;
  const maxW = maxX - minX;
  const scale = Math.min(targetH, maxW / Math.max(0.01, width));
  const actualW = width * scale;
  const xOffset = align === "center" ? minX + (maxW - actualW) * 0.5 : minX;

  const desiredNormal = plane === "Y" ? [0, 1, 0] : [0, 0, 1];
  const normalByte = plane === "Y" ? [0, 127, 0] : [0, 0, 127];

  const outTris = [];
  for (const tri of tris) {
    const pts3 = tri.map(([u, v]) => {
      const x = Math.round(xOffset + u * scale);
      const vMapped = flipV ? 1 - v : v;
      const o = Math.round(minOther + vMapped * scale);
      return plane === "Y" ? [x, planeVal, o] : [x, o, planeVal];
    });
    // Ensure cross product aligns with desiredNormal (CCW front-facing)
    const ab = [pts3[1][0] - pts3[0][0], pts3[1][1] - pts3[0][1], pts3[1][2] - pts3[0][2]];
    const ac = [pts3[2][0] - pts3[0][0], pts3[2][1] - pts3[0][1], pts3[2][2] - pts3[0][2]];
    const cx = ab[1] * ac[2] - ab[2] * ac[1];
    const cy = ab[2] * ac[0] - ab[0] * ac[2];
    const cz = ab[0] * ac[1] - ab[1] * ac[0];
    const dot = cx * desiredNormal[0] + cy * desiredNormal[1] + cz * desiredNormal[2];
    if (dot < 0) {
      outTris.push({ pts: [pts3[0], pts3[2], pts3[1]], n: normalByte });
    } else if (dot > 0) {
      outTris.push({ pts: pts3, n: normalByte });
    }
  }
  return outTris;
}

// Read original GLB
const origBuf = fs.readFileSync(ORIG_GLB);
const jsonLen = origBuf.readUInt32LE(12);
const gltf = JSON.parse(origBuf.subarray(20, 20 + jsonLen).toString("utf8"));
const binChunkHeaderOffset = 20 + jsonLen;
const binLen = origBuf.readUInt32LE(binChunkHeaderOffset);
const origBin = origBuf.subarray(binChunkHeaderOffset + 8, binChunkHeaderOffset + 8 + binLen);

function readPrimTriangles(meshIdx, primIdx) {
  const prim = gltf.meshes[meshIdx].primitives[primIdx];
  const posAcc = gltf.accessors[prim.attributes.POSITION];
  const normAcc = gltf.accessors[prim.attributes.NORMAL];
  const idxAcc = gltf.accessors[prim.indices];

  const posBv = gltf.bufferViews[posAcc.bufferView];
  const normBv = gltf.bufferViews[normAcc.bufferView];
  const idxBv = gltf.bufferViews[idxAcc.bufferView];

  const posOff = (posBv.byteOffset || 0) + (posAcc.byteOffset || 0);
  const normOff = (normBv.byteOffset || 0) + (normAcc.byteOffset || 0);
  const idxOff = (idxBv.byteOffset || 0) + (idxAcc.byteOffset || 0);
  const posStride = posBv.byteStride || 6;
  const normStride = normBv.byteStride || 3;

  const verts = [];
  for (let i = 0; i < posAcc.count; i++) {
    const p = posOff + i * posStride;
    const n = normOff + i * normStride;
    verts.push({
      pos: [origBin.readUInt16LE(p), origBin.readUInt16LE(p + 2), origBin.readUInt16LE(p + 4)],
      norm: [origBin.readInt8(n), origBin.readInt8(n + 1), origBin.readInt8(n + 2)],
    });
  }

  const tris = [];
  for (let t = 0; t < idxAcc.count; t += 3) {
    const i0 = origBin.readUInt16LE(idxOff + t * 2);
    const i1 = origBin.readUInt16LE(idxOff + (t + 1) * 2);
    const i2 = origBin.readUInt16LE(idxOff + (t + 2) * 2);
    tris.push({
      pts: [verts[i0].pos, verts[i1].pos, verts[i2].pos],
      norms: [verts[i0].norm, verts[i1].norm, verts[i2].norm],
    });
  }
  return tris;
}

const extraChunks = [];
let currentBinLen = origBin.length;
function align4(n) {
  return (n + 3) & ~3;
}

function appendBufferView(buf, target, byteStride) {
  const paddedStart = align4(currentBinLen);
  if (paddedStart > currentBinLen) {
    extraChunks.push(Buffer.alloc(paddedStart - currentBinLen));
    currentBinLen = paddedStart;
  }
  const bvIndex = gltf.bufferViews.length;
  const bv = { buffer: 0, byteOffset: currentBinLen, byteLength: buf.length, target };
  if (byteStride) bv.byteStride = byteStride;
  gltf.bufferViews.push(bv);
  extraChunks.push(buf);
  currentBinLen += buf.length;
  return bvIndex;
}

function replacePrimitive(meshIdx, primIdx, tris) {
  // Pack vertices (stride 8 for U16 VEC3, stride 4 for I8 VEC3) and U16 indices
  const vertCount = tris.length * 3;
  const posBuf = Buffer.alloc(vertCount * 8);
  const normBuf = Buffer.alloc(vertCount * 4);
  const idxBuf = Buffer.alloc(vertCount * 2);
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];

  for (let t = 0; t < tris.length; t++) {
    const tr = tris[t];
    for (let k = 0; k < 3; k++) {
      const vi = t * 3 + k;
      const p = tr.pts[k];
      const n = tr.norms ? tr.norms[k] : tr.n;
      for (let c = 0; c < 3; c++) {
        min[c] = Math.min(min[c], p[c]);
        max[c] = Math.max(max[c], p[c]);
      }
      posBuf.writeUInt16LE(p[0], vi * 8);
      posBuf.writeUInt16LE(p[1], vi * 8 + 2);
      posBuf.writeUInt16LE(p[2], vi * 8 + 4);
      normBuf.writeInt8(n[0], vi * 4);
      normBuf.writeInt8(n[1], vi * 4 + 1);
      normBuf.writeInt8(n[2], vi * 4 + 2);
      idxBuf.writeUInt16LE(vi, vi * 2);
    }
  }

  const posBv = appendBufferView(posBuf, 34962, 8);
  const normBv = appendBufferView(normBuf, 34962, 4);
  const idxBv = appendBufferView(idxBuf, 34963);

  const posAcc = gltf.accessors.length;
  gltf.accessors.push({ bufferView: posBv, byteOffset: 0, componentType: 5123, count: vertCount, type: "VEC3", min, max });
  const normAcc = gltf.accessors.length;
  gltf.accessors.push({ bufferView: normBv, byteOffset: 0, componentType: 5120, count: vertCount, type: "VEC3", normalized: true });
  const idxAcc = gltf.accessors.length;
  gltf.accessors.push({ bufferView: idxBv, byteOffset: 0, componentType: 5123, count: vertCount, type: "SCALAR" });

  const prim = gltf.meshes[meshIdx].primitives[primIdx];
  prim.attributes.POSITION = posAcc;
  prim.attributes.NORMAL = normAcc;
  prim.indices = idxAcc;
}

// 1) Mesh 2 prim 6 (Ivory enamel): replace ALL 3 clusters (NODAROO -> VERTEX, top NR-01 -> VX-01, front NR-01 -> VX-01)
const topWordmarkTris = mapTextToPlane("VERTEX", {
  plane: "Y",
  planeVal: 3756,
  minX: 1888,
  maxX: 6600,
  minOther: 6147,
  maxOther: 6891,
  tracking: 0.08,
  stroke: 0.21,
  flipV: true, // On top deck looking down (+Z is down), baseline is maxZ (6891), top is minZ (6147)
});
const topCornerTris = mapTextToPlane("VX-01", {
  plane: "Y",
  planeVal: 3771,
  minX: 1870,
  maxX: 2800,
  minOther: 9576,
  maxOther: 9782,
  tracking: 0.08,
  stroke: 0.20,
  flipV: true,
});
const frontBadgeTris = mapTextToPlane("VX-01", {
  plane: "Z",
  planeVal: 11707,
  minX: 9833,
  maxX: 11120,
  minOther: 2052,
  maxOther: 2391,
  tracking: 0.09,
  stroke: 0.20,
  flipV: false, // On front bezel (+Y is up), baseline is minY (2052), top is maxY (2391)
});
replacePrimitive(2, 6, [...topWordmarkTris, ...topCornerTris, ...frontBadgeTris]);

// 2) Mesh 2 prim 7 (Screen print): keep untouched clusters (top-back, top-front-edge line, front-mid NODE / ARRAY), replace ONLY top subtext NR / MODULAR SYSTEM -> VX / MODULAR SYSTEM
const origMesh2Prim7 = readPrimTriangles(2, 7);
const keptMesh2Prim7 = origMesh2Prim7.filter((tr) => {
  const minY = Math.min(tr.pts[0][1], tr.pts[1][1], tr.pts[2][1]);
  const minZ = Math.min(tr.pts[0][2], tr.pts[1][2], tr.pts[2][2]);
  const maxZ = Math.max(tr.pts[0][2], tr.pts[1][2], tr.pts[2][2]);
  const isOldSubtext = minY > 3700 && minZ >= 7200 && maxZ <= 7800;
  return !isOldSubtext;
});
const topSubtextTris = mapTextToPlane("VX / MODULAR SYSTEM", {
  plane: "Y",
  planeVal: 3756,
  minX: 1861,
  maxX: 5200,
  minOther: 7405,
  maxOther: 7537,
  tracking: 0.14,
  stroke: 0.18,
  flipV: true,
});
replacePrimitive(2, 7, [...keptMesh2Prim7, ...topSubtextTris]);

// 3) Mesh 1 prim 7 (Middle Ivory enamel): replace N / R -> V / X
const midBadgeTris = mapTextToPlane("V / X", {
  plane: "Z",
  planeVal: 11635,
  minX: 13547,
  maxX: 14255,
  minOther: 2026,
  maxOther: 2234,
  tracking: 0.12,
  stroke: 0.20,
  flipV: false,
});
replacePrimitive(1, 7, midBadgeTris);

// Assemble final GLB (4-byte aligned JSON + BIN chunks)
const paddedBinLen = align4(currentBinLen);
if (paddedBinLen > currentBinLen) {
  extraChunks.push(Buffer.alloc(paddedBinLen - currentBinLen));
}
const finalBin = Buffer.concat([origBin, ...extraChunks]);
gltf.buffers[0].byteLength = finalBin.length;

let jsonBuf = Buffer.from(JSON.stringify(gltf), "utf8");
const jsonPad = (4 - (jsonBuf.length % 4)) % 4;
if (jsonPad > 0) {
  jsonBuf = Buffer.concat([jsonBuf, Buffer.alloc(jsonPad, 0x20)]);
}

const totalLength = 12 + 8 + jsonBuf.length + 8 + finalBin.length;
const header = Buffer.alloc(12);
header.writeUInt32LE(0x46546c67, 0); // "glTF"
header.writeUInt32LE(2, 4);          // version 2
header.writeUInt32LE(totalLength, 8);

const jsonHeader = Buffer.alloc(8);
jsonHeader.writeUInt32LE(jsonBuf.length, 0);
jsonHeader.writeUInt32LE(0x4e4f534a, 4); // "JSON"

const binHeader = Buffer.alloc(8);
binHeader.writeUInt32LE(finalBin.length, 0);
binHeader.writeUInt32LE(0x004e4942, 4); // "BIN\0"

fs.writeFileSync(TARGET_GLB, Buffer.concat([header, jsonHeader, jsonBuf, binHeader, finalBin]));
console.log(`Patched server.glb cleanly (${totalLength.toLocaleString()} bytes)`);

// Also emit a crisp SVG preview of the 3D top deck + front bezels so we can visually inspect the geometry
const svgLines = [
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 680" width="1100" height="680" style="background:#1c1f24">`,
  `<text x="20" y="28" fill="#8fa8d8" font-family="monospace" font-size="14">TOP DECK (X/Z plane from patched server.glb)</text>`,
  `<g transform="translate(20,40) scale(0.062)">`,
  `<rect x="0" y="218" width="16383" height="11336" fill="#292d34" stroke="#475166" stroke-width="40"/>`,
];
for (const tr of [...topWordmarkTris, ...topCornerTris]) {
  svgLines.push(`<polygon points="${tr.pts.map(p => `${p[0]},${p[2]}`).join(" ")}" fill="#e8e7e1"/>`);
}
for (const tr of topSubtextTris) {
  svgLines.push(`<polygon points="${tr.pts.map(p => `${p[0]},${p[2]}`).join(" ")}" fill="#9fa4ae"/>`);
}
svgLines.push(`</g>`);
svgLines.push(`<text x="20" y="540" fill="#8fa8d8" font-family="monospace" font-size="14">TOP FRONT BEZEL (VX-01) &amp; MIDDLE RIGHT BADGE (V / X)</text>`);
svgLines.push(`<g transform="translate(20,560) scale(0.18)">`);
for (const tr of frontBadgeTris) {
  svgLines.push(`<polygon points="${tr.pts.map(p => `${p[0] - 9700},${2500 - p[1]}`).join(" ")}" fill="#e8e7e1"/>`);
}
for (const tr of midBadgeTris) {
  svgLines.push(`<polygon points="${tr.pts.map(p => `${p[0] - 11500},${2500 - p[1]}`).join(" ")}" fill="#e8e7e1"/>`);
}
svgLines.push(`</g></svg>`);
fs.mkdirSync(path.dirname(PREVIEW_SVG), { recursive: true });
fs.writeFileSync(PREVIEW_SVG, svgLines.join("\n"));
console.log(`Saved 3D geometry preview -> ${PREVIEW_SVG}`);
