/* Six-dimensional bodies as solid tubes in real 3D space. Each body is four loops wound through six axes; the
   vertex shader projects the six axes onto three, so every body is drawn in one call and can be lit, overlapped
   and walked around. Shared by the "Many-timed colony" page and Nested Dimensions. */
export function makeBodies(THREE, { max = 64, segs = 180, sides = 5 } = {}) {
  // each loop: two of the six axes, and how many times it winds. One row of four loops for each of the five forms.
  const LOOP = [[0, 1, 1], [2, 3, 2], [4, 5, 3], [0, 3, 5], [1, 4, 4], [2, 3, 2], [4, 5, 3], [0, 3, 5], [0, 1, 1], [0, 5, 6], [4, 5, 3], [0, 3, 5],
    [0, 1, 1], [2, 3, 2], [1, 2, 7], [0, 3, 5], [0, 1, 1], [2, 3, 2], [1, 2, 7], [3, 4, 4]];
  const geo = new THREE.InstancedBufferGeometry(), v = [], ix = [];
  for (let i = 0; i <= segs; i++) for (let j = 0; j < sides; j++) v.push(i / segs, j / sides, 0);
  for (let i = 0; i < segs; i++) for (let j = 0; j < sides; j++) {
    const a = i * sides + j, b = i * sides + (j + 1) % sides; ix.push(a, b, a + sides, b, b + sides, a + sides);
  }
  geo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); geo.setIndex(ix);
  const at = {};
  for (const k of ['iPos', 'iSz', 'iPh', 'iCol', 'iMisc']) {
    at[k] = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4); at[k].setUsage(THREE.DynamicDrawUsage); geo.setAttribute(k, at[k]);
  }
  const mat = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { uA: { value: [0, 1, 2, 3, 4, 5].map(() => new THREE.Vector3()) }, uL: { value: LOOP.map((l) => new THREE.Vector3(...l)) }, uGlow: { value: 0 }, uBack: { value: new THREE.Vector3() } },
    vertexShader: `
      uniform vec3 uA[6]; uniform vec3 uL[20];
      attribute vec4 iPos, iSz, iPh, iCol, iMisc;   // place + size, loop sizes, loop phases, colour + form, thickness + solidity
      varying vec3 vN, vC, vV; varying float vS;
      vec3 curve(float th) {
        vec3 p = vec3(0.0); int f = int(iCol.w + 0.5) * 4;
        vec4 w = iSz * vec4(1.0, 0.62, 0.42, 0.3);
        for (int k = 0; k < 4; k++) { vec3 l = uL[f + k]; float a = l.z * th + iPh[k]; p += w[k] * (cos(a) * uA[int(l.x)] + sin(a) * uA[int(l.y)]); }
        return p;
      }
      void main() {
        float th = position.x * 6.2831853, a = position.y * 6.2831853;
        vec3 c = curve(th), t = normalize(curve(th + 0.012) - c + vec3(1e-6));
        vec3 n = normalize(cross(t, abs(t.y) < 0.92 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0))), b = cross(t, n), o = cos(a) * n + sin(a) * b;
        vec4 mv = modelViewMatrix * vec4(iPos.xyz + iPos.w * (c + o * iMisc.x), 1.0);
        vN = normalize(mat3(modelViewMatrix) * o); vV = -mv.xyz; vC = iCol.rgb; vS = iMisc.y;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform float uGlow; uniform vec3 uBack; varying vec3 vN, vC, vV; varying float vS;
      void main() {
        vec3 n = normalize(vN), v = normalize(vV);
        float d = max(0.0, dot(n, normalize(vec3(0.4, 0.8, 0.5)))), e = max(0.0, dot(n, v));
        vec3 c = vC * (0.5 + 0.6 * d) + vec3(0.5) * pow(max(0.0, dot(reflect(-v, n), normalize(vec3(0.4, 0.8, 0.5)))), 18.0);
        c = mix(c, vC * 1.15, uGlow) * mix(0.72 + 0.28 * e, 1.0, uGlow);
        gl_FragColor = vec4(mix(uBack, c, vS), 1.0);   // a body far off in hidden directions sinks toward the background
      }`,
  });
  const mesh = new THREE.Mesh(geo, mat); mesh.frustumCulled = false; geo.instanceCount = 0;
  /* list: { x, y, z, s (size), sz[4], ph[4], f (form 0-4), c [r,g,b], w (thickness), a (solidity 0-1) }
     M: rows of an orthonormal 6x6 matrix; its first three rows are the three directions you can see */
  function update(list, M) {
    const n = Math.min(max, list.length);
    for (let i = 0; i < 6; i++) mat.uniforms.uA.value[i].set(M[0][i], M[1][i], M[2][i]);
    for (let i = 0; i < n; i++) {
      const b = list[i], j = i * 4;
      at.iPos.array.set([b.x, b.y, b.z, b.s], j); at.iSz.array.set(b.sz, j); at.iPh.array.set(b.ph, j);
      at.iCol.array.set([b.c[0], b.c[1], b.c[2], b.f], j); at.iMisc.array.set([b.w, b.a, 0, 0], j);
    }
    for (const k in at) at[k].needsUpdate = true;
    geo.instanceCount = n;
  }
  return { mesh, mat, update };
}
