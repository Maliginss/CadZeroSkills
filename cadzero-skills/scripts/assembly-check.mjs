// Millimetres. Read-only calculations on individual, axis-aligned rectangular parts.
// Supply the actual parts, not the bounding box of an assembly or a cut-out.
const axes = ['x', 'y', 'z'];

function axisKeys(axis) {
  const i = axes.indexOf(axis);
  if (i < 0) throw new RangeError('Expected x, y or z');
  return [axis, axes[(i + 1) % 3], axes[(i + 2) % 3]];
}

function checkVector(value) {
  if (!axes.every(k => Number.isFinite(value?.[k]))) throw new TypeError('Expected finite x, y and z');
}

// Plan the size before creating parts. Use the same factor for gaps and offsets.
// Include the open/extended pose in envelopeMm when it needs space on the scene.
export function practiceScale(workspaceSideMm, envelopeMm) {
  checkVector(envelopeMm);
  if (!Number.isFinite(workspaceSideMm) || workspaceSideMm <= 0 ||
      axes.some(k => envelopeMm[k] <= 0)) throw new RangeError('Expected positive dimensions in mm');
  const limitMm = workspaceSideMm / 5;
  const factor = Math.min(1, limitMm / Math.max(...axes.map(k => envelopeMm[k])));
  const dimensionsMm = Object.fromEntries(axes.map(k => [k, envelopeMm[k] * factor]));
  return { limitMm, factor, percent: factor * 100, dimensionsMm };
}

function spans(part) {
  if (part.type !== 'cube' || part.isHole || axes.some(k => (part.rotationDeg?.[k] ?? 0) !== 0)) {
    throw new TypeError('Only unrotated solid cuboids can be checked by their spans');
  }
  checkVector(part.positionMm);
  checkVector(part.dimensionsMm);
  const out = {};
  for (const k of axes) {
    const center = part.positionMm[k], half = part.dimensionsMm[k] / 2;
    if (half <= 0) throw new RangeError('Dimensions must be positive');
    out[k] = [center - half, center + half];
  }
  return out;
}

// Find the first stop in each direction, including stops crossed en route.
// A face sliding along a guide is a contact, not a blocking overlap.
export function slideLimits(moving, fixed, axis) {
  const [, u, v] = axisKeys(axis);
  const a = spans(moving);
  const result = { minus: null, plus: null, initialOverlaps: [] };
  for (const obstacle of fixed) {
    if (obstacle === moving || (moving.objectId && moving.objectId === obstacle.objectId)) continue;
    const b = spans(obstacle);
    const overlap = k => Math.min(a[k][1], b[k][1]) - Math.max(a[k][0], b[k][0]);
    if (overlap(u) <= 1e-8 || overlap(v) <= 1e-8) continue;
    const name = obstacle.name || obstacle.objectId;
    if (!name) throw new TypeError('Every stop needs a name or ID');
    const plus = b[axis][0] - a[axis][1], minus = a[axis][0] - b[axis][1];
    if (Math.max(plus, minus) < -1e-8) {
      result.initialOverlaps.push(name);
      continue;
    }
    const side = plus >= minus ? 'plus' : 'minus';
    const gap = Math.max(0, plus, minus);
    if (!result[side] || gap < result[side].gapMm) result[side] = { name, gapMm: gap };
  }
  return result;
}

// Rotate any reference point (panel centre, handle, hinge) around the same fixed line.
// Use the original reference point for an absolute angle, or a fresh point for a delta.
export function aroundHinge(positionMm, pivotMm, axis, degrees) {
  const [, u, v] = axisKeys(axis);
  checkVector(positionMm);
  checkVector(pivotMm);
  if (!Number.isFinite(degrees)) throw new TypeError('Expected a finite angle in degrees');
  const angle = degrees * Math.PI / 180;
  const c = Math.cos(angle), s = Math.sin(angle);
  const du = positionMm[u] - pivotMm[u], dv = positionMm[v] - pivotMm[v];
  return { ...positionMm, [u]: pivotMm[u] + du*c - dv*s, [v]: pivotMm[v] + du*s + dv*c };
}

// Tight world bounds of initially axis-aligned boxes over a signed hinge sweep.
// Use as a placement check only. Intersecting bounds do not prove a collision.
export function hingeEnvelope(parts, pivotMm, axis, degrees) {
  const [,u,v] = axisKeys(axis);
  checkVector(pivotMm);
  if (!Array.isArray(parts) || !parts.length || !Number.isFinite(degrees)) {
    throw new TypeError('Expected parts and a finite signed travel in degrees');
  }
  const end = Math.max(-360,Math.min(360,degrees)) * Math.PI / 180;
  const min = {x:Infinity,y:Infinity,z:Infinity}, max = {x:-Infinity,y:-Infinity,z:-Infinity};
  for (const part of parts) {
    const b = spans(part);
    min[axis] = Math.min(min[axis],b[axis][0]);
    max[axis] = Math.max(max[axis],b[axis][1]);
    for (const a of b[u]) for (const c of b[v]) {
      const start = Math.atan2(c-pivotMm[v],a-pivotMm[u]);
      const radius = Math.hypot(a-pivotMm[u],c-pivotMm[v]);
      const lo = Math.min(start,start+end), hi = Math.max(start,start+end);
      const step = Math.PI/2, angles = [lo,hi];
      for (let k=Math.ceil(lo/step); k<=Math.floor(hi/step); ++k) angles.push(k*step);
      for (const angle of angles) {
        const x = pivotMm[u]+radius*Math.cos(angle), y = pivotMm[v]+radius*Math.sin(angle);
        min[u]=Math.min(min[u],x); max[u]=Math.max(max[u],x);
        min[v]=Math.min(min[v],y); max[v]=Math.max(max[v],y);
      }
    }
  }
  return {min,max,dimensionsMm:Object.fromEntries(axes.map(k=>[k,max[k]-min[k]]))};
}
