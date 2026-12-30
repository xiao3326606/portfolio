import * as THREE from "three";

/* ------------------------------------------------------------------ *
 * Config
 * ------------------------------------------------------------------ */
const IMG_URL = "./portrait.jpg?v=2";
const MASK_URL = "./portrait-mask.png?v=2";
const isPhone = innerWidth < 700;
const N = isPhone ? 80 : 120;          // voxel grid resolution (N x N)
const SIZE = 8;                         // portrait size in world units
const CELL = SIZE / N;
// square crop centered on the subject in the 1024x1024 portrait
const CROP_REF = { w: 1024, h: 1024, x: 96, y: 108, s: 912 };

const smooth = (a, b, x) => { const t = Math.min(Math.max((x - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;

/* ------------------------------------------------------------------ *
 * Renderer / scene / camera
 * ------------------------------------------------------------------ */
const canvas = document.getElementById("gl");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(devicePixelRatio, isPhone ? 1.5 : 1.6));
renderer.setSize(innerWidth, innerHeight, false);
renderer.setClearColor(0x000000, 1);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, innerWidth / innerHeight, 0.1, 100);

function isMobileView() {
  return innerWidth <= 700;
}

function fitZ() {
  const half = THREE.MathUtils.degToRad(camera.fov / 2);
  if (isMobileView()) {
    // Frame the portrait snugly below HELLO and above the bottom info block
    const zv = (SIZE * 1.88) / 2 / Math.tan(half);
    const zh = (SIZE * 1.05) / 2 / (Math.tan(half) * camera.aspect);
    return Math.max(zv, zh);
  }
  const zv = (SIZE * 1.15) / 2 / Math.tan(half);
  const zh = (SIZE * 1.25) / 2 / (Math.tan(half) * camera.aspect);
  return Math.max(zv, zh);
}

/* ------------------------------------------------------------------ *
 * Sample the photo into per-voxel data (lum / depth / mask / color)
 * ------------------------------------------------------------------ */
async function sampleImage() {
  const img = new Image();
  img.src = IMG_URL;
  const maskImg = new Image();
  maskImg.src = MASK_URL;
  await Promise.all([img.decode(), maskImg.decode()]);
  const kx = img.naturalWidth / CROP_REF.w, ky = img.naturalHeight / CROP_REF.h;
  const mkx = maskImg.naturalWidth / CROP_REF.w, mky = maskImg.naturalHeight / CROP_REF.h;

  const cv = document.createElement("canvas");
  cv.width = cv.height = N;
  const ctx = cv.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(img, CROP_REF.x * kx, CROP_REF.y * ky, CROP_REF.s * kx, CROP_REF.s * ky, 0, 0, N, N);
  const px = ctx.getImageData(0, 0, N, N).data;

  const mcv = document.createElement("canvas");
  mcv.width = mcv.height = N;
  const mctx = mcv.getContext("2d", { willReadFrequently: true });
  mctx.drawImage(maskImg, CROP_REF.x * mkx, CROP_REF.y * mky, CROP_REF.s * mkx, CROP_REF.s * mky, 0, 0, N, N);
  const mpx = mctx.getImageData(0, 0, N, N).data;

  const bcv = document.createElement("canvas");
  bcv.width = bcv.height = N;
  const bctx = bcv.getContext("2d", { willReadFrequently: true });
  bctx.filter = `blur(${N / 40}px)`;
  bctx.drawImage(cv, 0, 0);
  const blur = bctx.getImageData(0, 0, N, N).data;

  const count = N * N;
  const out = {
    uv: new Float32Array(count * 2), rand: new Float32Array(count),
    lum: new Float32Array(count), depth: new Float32Array(count),
    mask: new Float32Array(count), col: new Float32Array(count * 3),
    maskTex: new Uint8Array(count * 4),
  };

  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const i = y * N + x, p = i * 4;
      const u = (x + 0.5) / N, v = (y + 0.5) / N;
      const r = px[p] / 255, g = px[p + 1] / 255, b = px[p + 2] / 255;
      const raw = 0.299 * r + 0.587 * g + 0.114 * b;
      const bl = (0.299 * blur[p] + 0.587 * blur[p + 1] + 0.114 * blur[p + 2]) / 255;
      const lum = Math.pow(Math.min(Math.max((raw - 0.02) / 0.92, 0), 1), 0.90);

      // pixel-accurate silhouette from person segmentation mask (keeps hair strands, drops street background)
      const rawMask = mpx[p] / 255;
      const m = rawMask > 0.25 ? smooth(0.25, 0.72, rawMask) : 0;

      // sculpted 3D depth tailored to this portrait: face pops forward, hair frames behind, shoulders/arms curve forward
      const face = Math.sqrt(Math.max(0, 1 - ((u - 0.5) / 0.19) ** 2 - ((v - 0.34) / 0.23) ** 2));
      const hair = Math.sqrt(Math.max(0, 1 - ((u - 0.5) / 0.28) ** 2 - ((v - 0.36) / 0.31) ** 2));
      const body = v > 0.54 ? 0.42 * Math.sqrt(Math.max(0, 1 - ((u - 0.5) / 0.46) ** 2)) : 0;
      const arms = v > 0.78 ? 0.16 * smooth(0.78, 0.94, v) * Math.sqrt(Math.max(0, 1 - ((u - 0.5) / 0.42) ** 2)) : 0;
      const depth = Math.min(1, Math.max(0.62 * face, 0.36 * hair) + body + arms + 0.26 * bl) * m;

      out.uv[i * 2] = u; out.uv[i * 2 + 1] = v;
      out.rand[i] = Math.random();
      out.lum[i] = lum; out.depth[i] = depth; out.mask[i] = m;
      // balanced color curve so warm skin & light-grey sweatshirt stay natural without clipping
      out.col[i * 3] = Math.min(1, Math.pow(r, 0.92) * 1.06);
      out.col[i * 3 + 1] = Math.min(1, Math.pow(g, 0.92) * 1.05);
      out.col[i * 3 + 2] = Math.min(1, Math.pow(b, 0.92) * 1.05);
      const mt = Math.round(m * 255);
      out.maskTex[p] = out.maskTex[p + 1] = out.maskTex[p + 2] = mt;
      out.maskTex[p + 3] = 255;
    }
  }
  return out;
}

/* ------------------------------------------------------------------ *
 * Pointer
 * ------------------------------------------------------------------ */
const pointer = { x: 0, y: 0, sx: 0, sy: 0, moved: 0 };
addEventListener("pointermove", (e) => {
  const rect = canvas.getBoundingClientRect();
  pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  pointer.moved = 0.15;
});

/* ------------------------------------------------------------------ *
 * Hero: instanced voxel portrait + quadtree backdrop
 * ------------------------------------------------------------------ */
function makeHero(d) {
  // pointer trail painted into a small 2D canvas, used as a texture
  const TR = 128;
  const trailCv = document.createElement("canvas");
  trailCv.width = trailCv.height = TR;
  const tctx = trailCv.getContext("2d");
  tctx.fillStyle = "#000"; tctx.fillRect(0, 0, TR, TR);
  const trailTex = new THREE.CanvasTexture(trailCv);

  const maskTex = new THREE.DataTexture(d.maskTex, N, N, THREE.RGBAFormat);
  maskTex.magFilter = maskTex.minFilter = THREE.LinearFilter;
  maskTex.needsUpdate = true;

  const box = new THREE.BoxGeometry(1, 1, 1);
  box.translate(0, 0, 0.5);
  const geo = new THREE.InstancedBufferGeometry();
  geo.index = box.index;
  geo.setAttribute("position", box.getAttribute("position"));
  geo.setAttribute("normal", box.getAttribute("normal"));
  geo.setAttribute("aUv", new THREE.InstancedBufferAttribute(d.uv, 2));
  geo.setAttribute("aRand", new THREE.InstancedBufferAttribute(d.rand, 1));
  geo.setAttribute("aLum", new THREE.InstancedBufferAttribute(d.lum, 1));
  geo.setAttribute("aDepth", new THREE.InstancedBufferAttribute(d.depth, 1));
  geo.setAttribute("aMask", new THREE.InstancedBufferAttribute(d.mask, 1));
  geo.setAttribute("aCol", new THREE.InstancedBufferAttribute(d.col, 3));
  geo.instanceCount = N * N;

  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uCell: { value: CELL }, uSize: { value: SIZE }, uTime: { value: 0 },
      uIntro: { value: 0 }, uExplode: { value: 0 }, uLight: { value: 1 },
      uTrail: { value: trailTex },
    },
    vertexShader: /* glsl */ `
      attribute vec2 aUv; attribute float aRand, aLum, aDepth, aMask; attribute vec3 aCol;
      uniform float uCell, uSize, uTime, uIntro, uExplode; uniform sampler2D uTrail;
      varying float vLum, vTr, vDepth; varying vec3 vN, vCol; varying vec2 vP;
      mat3 rotX(float a){ float c = cos(a), s = sin(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); }
      mat3 rotY(float a){ float c = cos(a), s = sin(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); }
      void main(){
        float tr = texture2D(uTrail, vec2(aUv.x, 1.0 - aUv.y)).r;
        vec3 p = position;
        float zlen = 0.06 + aDepth * 0.9;
        p.xy *= uCell * 0.86;
        p.z *= zlen;
        // pointer trail: each block twists in place
        float ph = uTime * 2.0 + (aUv.x * 0.7 + aUv.y) * 26.0 + aRand * 0.6;
        mat3 R = rotX(tr * 1.1 * sin(ph)) * rotY(tr * 1.1 * cos(ph * 0.9 + aUv.x * 9.0));
        vec3 piv = vec3(0.0, 0.0, zlen * 0.5);
        p = R * (p - piv) + piv;
        // dark voxels (hair) stay fuller so the silhouette reads cleanly while the face still leads
        p *= aMask * mix(0.64, 1.0, smoothstep(0.0, 0.26, aLum));

        vec3 base = vec3((aUv.x - 0.5) * uSize, (0.5 - aUv.y) * uSize, 0.0);
        // intro: rows assemble top to bottom, flying in from depth
        float t = clamp(uIntro * 1.6 - aUv.y * 0.6 - aRand * 0.25, 0.0, 1.0);
        t = 1.0 - pow(1.0 - t, 3.0);
        base.z += (1.0 - t) * (-14.0 - aRand * 10.0);
        base.y += (1.0 - t) * (aRand - 0.5) * 2.0;
        // scroll: blow apart
        base += vec3((fract(aRand * 31.1) - 0.5) * 9.0, (fract(aRand * 7.7) - 0.5) * 6.0, aRand * 7.0) * uExplode * uExplode;
        base.z += sin(uTime * 0.6 + aUv.y * 6.0) * 0.015;

        vLum = aLum; vTr = tr; vDepth = aDepth; vCol = aCol; vP = base.xy;
        vN = normalize(normalMatrix * (R * normal));
        gl_Position = projectionMatrix * modelViewMatrix * vec4(base + p, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform float uTime, uLight;
      varying float vLum, vTr, vDepth; varying vec3 vN, vCol; varying vec2 vP;
      void main(){
        vec3 L = normalize(vec3(-0.45, 0.55, 0.75));
        float diff = max(dot(vN, L), 0.0);
        float front = step(0.5, vN.z);
        float l = pow(vLum, 1.05);
        vec3 tint = vec3(0.76, 0.82, 0.90) * l;
        vec3 base = mix(tint, vCol, 0.78);
        vec3 col = base * (0.24 + 0.96 * diff) * mix(0.55, 1.0, front);
        col *= 0.86 + 0.24 * vDepth;
        // holographic thin-film foil under the pointer
        float ang = 1.0 - max(vN.z, 0.0);
        float spec = pow(max(dot(reflect(-L, vN), vec3(0.0, 0.0, 1.0)), 0.0), 28.0);
        float band = ang * 1.8 + (vP.x * 0.35 + vP.y * 0.5) + uTime * 0.12;
        vec3 film = 0.55 + 0.45 * cos(6.2831 * (band + vec3(0.0, 0.18, 0.42)));
        film = mix(vec3(dot(film, vec3(0.33))), film, 0.6) * vec3(0.78, 0.95, 1.12);
        vec3 holo = film * (0.18 + 0.9 * diff) * (0.45 + 0.55 * l) + spec * vec3(0.7, 0.85, 1.0) * 0.8;
        col = mix(col, holo, smoothstep(0.03, 0.5, vTr));
        gl_FragColor = vec4(col * uLight, 1.0);
      }`,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  scene.add(mesh);

  // backdrop: grid that subdivides (quadtree) along the silhouette
  const wallMat = new THREE.ShaderMaterial({
    uniforms: { uMask: { value: maskTex }, uSize: { value: SIZE }, uLight: { value: 1 } },
    vertexShader: `varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMask; uniform float uSize, uLight; varying vec2 vP;
      float maskAt(vec2 p){
        vec2 uv = vec2(p.x / uSize + 0.5, 0.5 - p.y / uSize);
        if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return 0.0;
        return texture2D(uMask, uv).r;
      }
      void main(){
        float cs = 1.0;
        for (int l = 0; l < 3; l++) {
          vec2 c0 = floor(vP / cs) * cs;
          float m = maskAt(c0 + cs * 0.5) + maskAt(c0 + cs * vec2(0.08)) + maskAt(c0 + cs * vec2(0.92, 0.08))
                  + maskAt(c0 + cs * vec2(0.08, 0.92)) + maskAt(c0 + cs * vec2(0.92));
          if (m < 0.5 || m > 4.5) break;
          cs *= 0.5;
        }
        vec2 g = abs(fract(vP / cs - 0.5) - 0.5) * cs / fwidth(vP);
        float line = 1.0 - clamp(min(g.x, g.y) / 1.1, 0.0, 1.0);
        float fade = (1.0 - smoothstep(4.5, 11.0, length(vP * vec2(0.8, 1.0)))) * (1.0 - maskAt(vP));
        gl_FragColor = vec4(vec3(0.62, 0.7, 0.78) * line * 0.42 * fade * uLight, 1.0);
      }`,
  });
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(48, 28), wallMat);
  wall.position.z = -1.6;
  scene.add(wall);

  // trail painting: raycast onto the portrait plane (in mesh-local space)
  const ray = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -0.3);
  const inv = new THREE.Matrix4(), localRay = new THREE.Ray(), hit = new THREE.Vector3(), ndc = new THREE.Vector2();
  let last = null;
  function paintTrail(dt) {
    tctx.globalCompositeOperation = "source-over";
    tctx.fillStyle = "rgba(0,0,0,0.04)";
    tctx.fillRect(0, 0, TR, TR);
    pointer.moved -= dt;
    if (pointer.moved <= 0) { last = null; return; }
    ndc.set(pointer.x, pointer.y);
    ray.setFromCamera(ndc, camera);
    inv.copy(mesh.matrixWorld).invert();
    localRay.copy(ray.ray).applyMatrix4(inv);
    if (!localRay.intersectPlane(plane, hit)) return;
    const cur = { x: (hit.x / SIZE + 0.5) * TR, y: (0.5 - hit.y / SIZE) * TR };
    const from = last || cur;
    const steps = Math.max(1, Math.ceil(Math.hypot(cur.x - from.x, cur.y - from.y) / 2));
    tctx.globalCompositeOperation = "lighter";
    const R = TR * 0.08;
    for (let i = 1; i <= steps; i++) {
      const x = lerp(from.x, cur.x, i / steps), y = lerp(from.y, cur.y, i / steps);
      const gr = tctx.createRadialGradient(x, y, 0, x, y, R);
      gr.addColorStop(0, "rgba(255,255,255,0.22)");
      gr.addColorStop(1, "rgba(255,255,255,0)");
      tctx.fillStyle = gr;
      tctx.fillRect(x - R, y - R, R * 2, R * 2);
    }
    last = cur;
  }


  return {
    update(local, t, dt, intro) {
      mat.uniforms.uTime.value = t;
      mat.uniforms.uIntro.value = intro;

      // (left/right head turn removed — portrait stays facing forward)

      const out = smooth(0.15, 1.3, local);
      const fadeOut = smooth(0.55, 1.25, local);
      mat.uniforms.uExplode.value = out;
      mat.uniforms.uLight.value = 1 - fadeOut;
      wallMat.uniforms.uLight.value = 1 - smooth(0.1, 0.75, local);

      pointer.sx += (pointer.x - pointer.sx) * Math.min(1, dt * 3);
      pointer.sy += (pointer.y - pointer.sy) * Math.min(1, dt * 3);
      // On mobile portrait, shift camera down so the voxel portrait sits nicely below HELLO
      const mobileShiftY = isMobileView() ? -2.1 * (1 - out) : 0;
      camera.position.set(pointer.sx * 0.35, pointer.sy * 0.22 + mobileShiftY + out * 1.6, fitZ() - out * 5);
      camera.lookAt(0, mobileShiftY - out * 0.8, 0);
      camera.rotation.z = out * 0.12;

      mesh.updateMatrixWorld();
      paintTrail(dt);
      trailTex.needsUpdate = true;
    },
  };
}

/* ------------------------------------------------------------------ *
 * Post-processing: barrel, chromatic split, scanlines, vignette, grain, glitch
 * ------------------------------------------------------------------ */
const rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType });
const postScene = new THREE.Scene();
const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const postMat = new THREE.ShaderMaterial({
  uniforms: { tDiffuse: { value: rt.texture }, uRes: { value: new THREE.Vector2() }, uTime: { value: 0 }, uGlitch: { value: 0 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uTime, uGlitch; varying vec2 vUv;
    float hash(float n){ return fract(sin(n) * 43758.5453); }
    float hash2(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec2 c = vUv - 0.5; float r2 = dot(c, c);
      vec2 uv = 0.5 + c * (1.0 + 0.035 * r2);
      float band = floor(uv.y * 70.0), tt = floor(uTime * 24.0);
      float g = uGlitch * step(1.0 - uGlitch * 0.9, hash(band * 13.1 + tt));
      uv.x += (hash(band + tt * 7.3) - 0.5) * 0.25 * g;
      vec2 dir = normalize(c + 1e-5);
      float ca = 0.0012 + 0.004 * r2 + g * 0.012;
      vec3 col = vec3(texture2D(tDiffuse, uv + dir * ca).r, texture2D(tDiffuse, uv).g, texture2D(tDiffuse, uv - dir * ca).b);
      col *= 0.93 + 0.07 * sin(vUv.y * uRes.y * 1.6);
      col *= 1.0 - smoothstep(0.35, 0.95, length(c * vec2(1.1, 1.0))) * 0.75;
      col += (hash2(vUv * uRes + fract(uTime) * 100.0) - 0.5) * 0.045;
      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }`,
});
postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMat));

function resize() {
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  const v = renderer.getDrawingBufferSize(new THREE.Vector2());
  rt.setSize(v.x, v.y);
  postMat.uniforms.uRes.value.copy(v);
}
addEventListener("resize", resize);
resize();

/* ------------------------------------------------------------------ *
 * Smooth scroll helper + navigation + reveal
 * ------------------------------------------------------------------ */
const heroEl = document.getElementById("hero");
const heroContactBtn = document.getElementById("heroContactBtn");
const guideEl = document.getElementById("guide");
const navEl = document.getElementById("nav");
const runwayEl = document.getElementById("top");
const aboutEl = document.getElementById("about");
const solidEl = document.getElementById("solid");
const contactEl = document.getElementById("contact");
const contactModal = document.getElementById("contactModal");
const galleryModal = document.getElementById("galleryModal");
const galleryImg = document.getElementById("galleryImg");
const galleryLong = document.getElementById("galleryLong");
const galleryCaption = document.getElementById("galleryCaption");
const galleryCount = document.getElementById("galleryCount");
const galleryDots = document.getElementById("galleryDots");
const galleryPrev = document.getElementById("galleryPrev");
const galleryNext = document.getElementById("galleryNext");

const GALLERIES = {
  agents: [
    { src: "assets/agents/01.jpg", caption: "新任务 · 报价机器人任务发起" },
    { src: "assets/agents/02.jpg", caption: "智能体广场 · 组织级智能体管理" },
    { src: "assets/agents/03.jpg", caption: "智能任务执行 · 评估报告与交付物预览" },
    { src: "assets/agents/04.jpg", caption: "资源中心 · 技能 / 工具 / MCP 统一管理" },
    { src: "assets/agents/05.jpg", caption: "平台管理 · 运行仪表盘与用量监控" },
  ],
  zhiyan: [
    { src: "assets/zhiyan/01.jpg", caption: "知识问答 · 文献共识分析与可追溯引用" },
    { src: "assets/zhiyan/02.jpg", caption: "知识图谱 · 实体关系可视化与文献趋势" },
    { src: "assets/zhiyan/03.jpg", caption: "矩阵阅读 · 多文献对比与 AI 研读对话" },
    { src: "assets/zhiyan/04.jpg?v=2", caption: "文献概览 · 摘要拆解与智能对话研读" },
  ],
  acaflow: [
    { src: "assets/acaflow/01.jpg", caption: "速递今日生成 · 研究画像构建、召回筛选与状态反馈" },
    { src: "assets/acaflow/02.jpg", caption: "今日速递 · 个性化论文精选与 AI 关联解读" },
    { src: "assets/acaflow/03.jpg", caption: "关注的学者 · PI 与课题组发文动态追踪" },
    { src: "assets/acaflow/04.jpg", caption: "领域全景 · 技术分支树图与发文趋势洞察" },
  ],
  saas: [
    { src: "assets/saas/01.jpg", caption: "爱乐·幼 / 三味书屋 SaaS · 数据概览、招生管理与代理商列表" },
    { src: "assets/saas/02.jpg", caption: "SaaS 业务流程 · 每周食谱、机构审核、绘本包导入与排班配置" },
    { src: "assets/saas/03.jpg", caption: "B 端 PC 组件库规范 · 选择器、表单校验、通知、组织树与空状态" },
  ],
  miniprogram: [
    { src: "assets/miniprogram/01.jpg", caption: "三味书屋绘本馆 · 项目背景与设计思考" },
    { src: "assets/miniprogram/02.jpg", caption: "三味书屋绘本馆 · 色彩与图标设计规范" },
    { src: "assets/miniprogram/07.jpg", caption: "三味书屋绘本馆 · 移动端组件库规范概览" },
    { src: "assets/miniprogram/03.jpg", caption: "三味书屋绘本馆 · 首页、详情、榜单与分类界面" },
    { src: "assets/miniprogram/04.jpg", caption: "三味书屋绘本馆 · 登录、会员、借书与分享流程" },
    { src: "assets/miniprogram/05.jpg", caption: "爱乐·幼 · 园务统计、动态、考勤与幼儿管理" },
    { src: "assets/miniprogram/06.jpg", caption: "德汇好物商城小程序 · 新年礼遇季主题首页与商城界面" },
    { src: "assets/miniprogram/08.jpg", caption: "中秋小活动 · 玉兔归月互动 H5 与抽奖分享流程" },
    { src: "assets/miniprogram/09.jpg", caption: "点鞭炮过大年 · 麦子金服春节运营活动界面" },
  ],
  branding: [
    { src: "assets/branding/01.jpg", caption: "玖茉 Jeau Morn · 品牌视觉方案（反黑应用）" },
    { src: "assets/branding/02.jpg", caption: "玖茉 JEAU MORN · 品牌视觉方案（反白应用）" },
    { src: "assets/branding/03.jpg", caption: "玖茉 JOMOL · 吊牌与手袋物料延展" },
    { src: "assets/branding/04.jpg", caption: "玖茉品牌 VI · 茉莉花抽象辅助图形设计" },
    { src: "assets/branding/05.jpg", caption: "玖茉 JOMOL · 中英文组合与品牌色彩规范" },
    { src: "assets/branding/06.jpg", caption: "品牌与创意视觉 · 公益插画、TECH 海报与多品牌 Logo" },
    { src: "assets/branding/07.jpg", caption: "运营活动海报 · 地产节庆、麦子e家与 3.8 女神节插画" },
    { src: "assets/branding/08.jpg", caption: "友邦活动宣发手册 · 保险态度互动活动全案视觉" },
    { src: "assets/branding/09.jpg", caption: "友邦相关活动 · 春运互动 H5 与线下宣传物料" },
    { src: "assets/branding/10.jpg", caption: "金融产品海报 · 浦银安盛、华夏 ETF、海富通与华安基金" },
    { src: "assets/branding/11.jpg", caption: "友邦直播间 · CEO 与嘉宾访谈视频宣发海报" },
    { src: "assets/branding/12.jpg", caption: "上海农商行 · 火锅节活动出街国潮插画主视觉" },
    {
      pair: true,
      title: "部分创意",
      subtitle: "上海农商银行活动手提袋物料设计",
      caption: "上海农商银行 · 积存未来 / 积存金 & 柜台债 系列手提袋物料设计",
      images: [
        { src: "assets/branding/19.jpg", label: "积存未来 赢“债”今朝 插画风手提袋" },
        { src: "assets/branding/20.jpg", label: "积存金 & 柜台债 漫画风手提袋" },
      ],
    },
    {
      pair: true,
      title: "部分创意",
      subtitle: "上海农商银行鑫e贷 3D 活动海报",
      caption: "上海农商银行 · 鑫e贷「“鑫”动盛惠」「用鑫创造价值」3D 活动海报",
      images: [
        { src: "assets/branding/21.jpg", label: "鑫e贷 · “鑫”动盛惠 礼遇时光" },
        { src: "assets/branding/22.png", label: "鑫e贷 · 用鑫创造价值 美好指日可贷" },
      ],
    },
    {
      long: true,
      caption: "品牌活动与推文长图（1/2）· 上海农商银行分期活动、逸刻苏州开业与金明洙快闪（各自可上下滚动）",
      images: [
        { src: "assets/branding/23.jpg?v=2", label: "农商行 · 分期享好礼" },
        { src: "assets/branding/24.jpg?v=2", label: "逸刻 · 苏州新店开业" },
        { src: "assets/branding/25.jpg?v=2", label: "逸刻 · 金明洙快闪" },
      ],
    },
    {
      long: true,
      caption: "品牌活动与推文长图（2/2）· 逸刻 EGO 日常餐饮与秋冬换季系列推文（4 张各自可上下滚动）",
      images: [
        { src: "assets/branding/26.jpg?v=2", label: "逸周 FOTD" },
        { src: "assets/branding/27.jpg?v=2", label: "温暖逸整个秋" },
        { src: "assets/branding/28.jpg?v=2", label: "秋冬·宝藏清单" },
        { src: "assets/branding/29.jpg?v=2", label: "美味早晚逸见" },
      ],
    },
    { src: "assets/branding/13.jpg", caption: "钛度科技 · 电竞外设、电竞馆与电竞教育产品手册" },
    { src: "assets/branding/14.jpg", caption: "钛度科技 · 中秋、台北展、WE 战队与 3.15 创意海报" },
    { src: "assets/branding/15.jpg", caption: "钛度科技 · 黑晶主机发布会主视觉、导视与会场全案" },
    { src: "assets/branding/16.jpg", caption: "麦子金服 · 节庆运营活动与公益品牌视觉" },
    { src: "assets/branding/17.jpg", caption: "德汇好物 · 公众号生鲜新品推文视觉设计" },
    { src: "assets/branding/18.jpg", caption: "德汇好物 · 节日插画海报与热销产品创意九宫格" },
  ],
};

/* ------------------------------------------------------------------ *
 * Analytics (Umami custom events)
 * ------------------------------------------------------------------ */
const GALLERY_LABELS = {
  agents: "场景级智能体",
  zhiyan: "知本智研",
  acaflow: "AcaFlow",
  saas: "B 端 SaaS",
  miniprogram: "C 端小程序 · 运营活动",
  branding: "运营 / 品牌视觉",
};

function track(eventName, payload) {
  try {
    if (typeof window.umami?.track === "function") {
      if (payload) window.umami.track(eventName, payload);
      else window.umami.track(eventName);
    }
  } catch {
    // Ignore analytics errors
  }
}

let activeGallery = null;
let activeIndex = 0;
let galleryViewedSlides = new Set();

function renderGallerySlide() {
  if (!activeGallery) return;
  const items = GALLERIES[activeGallery];
  const item = items[activeIndex];
  if (item.pair && Array.isArray(item.images)) {
    galleryImg.hidden = true;
    galleryLong.hidden = false;
    galleryLong.classList.remove("is-single", "is-three");
    galleryLong.classList.add("is-pair");
    const headHtml = item.title
      ? `<div class="board-head"><h4>${item.title}</h4>${item.subtitle ? `<p>${item.subtitle}</p>` : ""}</div>`
      : "";
    galleryLong.innerHTML = `
      ${headHtml}
      <div class="pair-body">
        ${item.images.map((img) => `<div class="pair-item"><img src="${img.src}" alt="${img.label}" /></div>`).join("")}
      </div>
    `;
    galleryLong.scrollTop = 0;
  } else if (item.long && Array.isArray(item.images)) {
    galleryImg.hidden = true;
    galleryLong.hidden = false;
    galleryLong.classList.remove("is-pair");
    galleryLong.classList.toggle("is-single", item.images.length === 1);
    galleryLong.classList.toggle("is-three", item.images.length === 3);
    galleryLong.style.setProperty("--cols", String(item.images.length));
    galleryLong.innerHTML = item.images.map((img) => `
      <div class="long-col">
        <div class="long-col-head"><strong>${img.label}</strong><span>↕ 滚动查看</span></div>
        <div class="long-scroll"><img src="${img.src}" alt="${img.label}" /></div>
      </div>
    `).join("");
    galleryLong.scrollTop = 0;
  } else {
    galleryLong.hidden = true;
    galleryLong.classList.remove("is-pair", "is-single", "is-three");
    galleryLong.innerHTML = "";
    galleryImg.hidden = false;
    galleryImg.src = item.src;
    galleryImg.alt = item.caption;
  }
  galleryCaption.textContent = item.caption;
  galleryCount.textContent = `${activeIndex + 1} / ${items.length}`;
  galleryViewedSlides.add(activeIndex);
  galleryDots.querySelectorAll("button").forEach((dot, i) => {
    dot.classList.toggle("active", i === activeIndex);
  });
}

function openGallery(name, startIndex = 0) {
  const items = GALLERIES[name];
  if (!items || !items.length) return;
  activeGallery = name;
  activeIndex = startIndex;
  galleryViewedSlides = new Set([startIndex]);
  track("gallery_open", {
    project: name,
    title: GALLERY_LABELS[name] || name,
    total: items.length,
  });
  galleryDots.innerHTML = items.map((_, i) => `<button type="button" aria-label="第 ${i + 1} 张"></button>`).join("");
  galleryDots.querySelectorAll("button").forEach((dot, i) => {
    dot.addEventListener("click", () => { activeIndex = i; renderGallerySlide(); });
  });
  renderGallerySlide();
  galleryModal?.classList.add("open");
  galleryModal?.setAttribute("aria-hidden", "false");
}

function closeGallery() {
  if (activeGallery) {
    const items = GALLERIES[activeGallery] || [];
    track("gallery_close", {
      project: activeGallery,
      title: GALLERY_LABELS[activeGallery] || activeGallery,
      viewed: galleryViewedSlides.size,
      total: items.length,
    });
  }
  galleryModal?.classList.remove("open");
  galleryModal?.setAttribute("aria-hidden", "true");
  activeGallery = null;
  galleryViewedSlides.clear();
}

function stepGallery(delta) {
  if (!activeGallery) return;
  const len = GALLERIES[activeGallery].length;
  activeIndex = (activeIndex + delta + len) % len;
  renderGallerySlide();
}

document.addEventListener("click", (e) => {
  const openBtn = e.target.closest("[data-gallery]");
  if (openBtn) {
    e.preventDefault();
    openGallery(openBtn.dataset.gallery, Number(openBtn.dataset.galleryIndex || 0));
    return;
  }
  if (e.target.closest("[data-close-gallery]")) {
    closeGallery();
  }
});
galleryPrev?.addEventListener("click", () => stepGallery(-1));
galleryNext?.addEventListener("click", () => stepGallery(1));

const isModalOpen = () => contactModal?.classList.contains("open") || galleryModal?.classList.contains("open");

// Contact modal open / close
function setContactModal(open) {
  contactModal?.classList.toggle("open", open);
  contactModal?.setAttribute("aria-hidden", String(!open));
}
document.querySelectorAll("[data-open-contact]").forEach((btn) => {
  btn.addEventListener("click", () => {
    setContactModal(true);
    track("contact_modal_open", { source: btn.id || "hero" });
  });
});
document.querySelectorAll("[data-close-contact]").forEach((btn) => {
  btn.addEventListener("click", () => setContactModal(false));
});
document.querySelectorAll("[data-copy]").forEach((btn) => {
  const defaultTitle = btn.getAttribute("title") || "复制";
  let timer = null;
  btn.addEventListener("click", async () => {
    const text = btn.dataset.copy;
    if (!text) return;
    track("contact_copy", { type: text.includes("@") ? "email" : "phone" });
    try {
      await navigator.clipboard.writeText(text);
      btn.classList.add("copied");
      btn.setAttribute("title", "已复制");
      clearTimeout(timer);
      timer = setTimeout(() => {
        btn.classList.remove("copied");
        btn.setAttribute("title", defaultTitle);
      }, 1800);
    } catch {
      btn.setAttribute("title", "请手动复制");
    }
  });
});

// Direct phone / email link clicks (contact section & modal)
document.querySelectorAll('a[href^="mailto:"], a[href^="tel:"]').forEach((link) => {
  link.addEventListener("click", () => {
    const href = link.getAttribute("href") || "";
    const type = href.startsWith("mailto:") ? "email" : "phone";
    const source = link.closest("#contactModal") ? "modal" : "contact_section";
    track("contact_link_click", { type, source });
  });
});

// Live Design System fullscreen button
document.querySelector(".spec-open-btn")?.addEventListener("click", () => {
  track("design_system_fullscreen", { target: "design-system/index.html" });
});

const getDocTop = (el) => Math.round(el.getBoundingClientRect().top + scrollY);

let scrollAnim = null;
let enteredPortfolio = false;
let lastAboutTop = getDocTop(aboutEl);
function setEnteredPortfolio(entered) {
  if (enteredPortfolio === entered) return;
  enteredPortfolio = entered;
  if (runwayEl) {
    runwayEl.style.height = entered ? `${Math.round(runwayEl.getBoundingClientRect().height)}px` : "";
  }
  lastAboutTop = getDocTop(aboutEl);
}
function smoothScrollTo(targetY, duration = 1100, onDone) {
  if (scrollAnim) cancelAnimationFrame(scrollAnim);
  const startY = scrollY;
  const clampedTarget = Math.max(0, targetY);
  const diff = clampedTarget - startY;
  if (Math.abs(diff) < 2) {
    onDone?.();
    return;
  }
  const startTime = performance.now();
  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  function step(now) {
    const p = Math.min((now - startTime) / duration, 1);
    window.scrollTo(0, startY + diff * easeInOutCubic(p));
    if (p < 1) {
      scrollAnim = requestAnimationFrame(step);
    } else {
      scrollAnim = null;
      onDone?.();
    }
  }
  scrollAnim = requestAnimationFrame(step);
}

// Cancel programmatic scroll if user grabs scrollbar or touches
addEventListener("pointerdown", () => { if (scrollAnim) { cancelAnimationFrame(scrollAnim); scrollAnim = null; } });
addEventListener("touchstart", () => { if (scrollAnim) { cancelAnimationFrame(scrollAnim); scrollAnim = null; } }, { passive: true });

// Guide button click -> jump to personal intro (#about)
guideEl?.addEventListener("click", () => {
  smoothScrollTo(getDocTop(aboutEl), 1150, () => { setEnteredPortfolio(true); });
});

// Mouse wheel on hero portrait -> smoothly jump to #about; once entered, do not scroll back up to portrait
let wheelLockedUntil = 0;
addEventListener("wheel", (e) => {
  if (isModalOpen()) return;
  const now = performance.now();
  const aboutTop = getDocTop(aboutEl);

  // Already entered portfolio: prevent scrolling back up into the voxel portrait
  if (enteredPortfolio && scrollY <= aboutTop + 4 && e.deltaY < 0) {
    e.preventDefault();
    if (scrollY < aboutTop) window.scrollTo(0, aboutTop);
    return;
  }

  // Currently in hero / portrait stage, scrolling down -> glide to #about
  if (!enteredPortfolio && scrollY < aboutTop - 40 && e.deltaY > 4) {
    e.preventDefault();
    if (now > wheelLockedUntil) {
      wheelLockedUntil = now + 900;
      smoothScrollTo(aboutTop, 1150, () => { setEnteredPortfolio(true); });
    }
  }
}, { passive: false });

// Keyboard: Escape closes modal, Left/Right switches gallery, ArrowDown / Space / PageDown on hero -> jump to #about
addEventListener("keydown", (e) => {
  if (galleryModal?.classList.contains("open")) {
    if (e.key === "Escape") closeGallery();
    else if (e.key === "ArrowLeft") stepGallery(-1);
    else if (e.key === "ArrowRight") stepGallery(1);
    return;
  }
  if (e.key === "Escape" && contactModal?.classList.contains("open")) {
    setContactModal(false);
    return;
  }
  if (isModalOpen()) return;
  if (!enteredPortfolio && scrollY < innerHeight * 0.3 && (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ")) {
    e.preventDefault();
    smoothScrollTo(getDocTop(aboutEl), 1150, () => { setEnteredPortfolio(true); });
  }
});

// Nav & anchor jump links
document.querySelectorAll("[data-jump]").forEach((a) => {
  a.addEventListener("click", (e) => {
    const href = a.getAttribute("href");
    if (!href || !href.startsWith("#")) return;
    e.preventDefault();
    const source = a.closest(".nav-links") ? "nav" : "footer";
    track("nav_click", { target: href.slice(1), label: a.textContent.trim(), source });
    if (href === "#top") {
      // Explicit click on Logo returns to the voxel portrait
      setEnteredPortfolio(false);
      smoothScrollTo(0, 950);
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      const y = href === "#about" ? getDocTop(target) : getDocTop(target) - 24;
      smoothScrollTo(y, 850, () => { setEnteredPortfolio(true); });
    }
  });
});

// Reveal on scroll
const revealObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add("in");
      revealObserver.unobserve(entry.target);
    }
  }
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// Section view tracking (fires once per section per session)
const viewedSections = new Set();
const sectionObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    const id = entry.target.id;
    if (id && !viewedSections.has(id)) {
      viewedSections.add(id);
      track("section_view", { section: id });
      sectionObserver.unobserve(entry.target);
    }
  }
}, { threshold: 0.25 });
document.querySelectorAll("main section[id]").forEach((sec) => sectionObserver.observe(sec));

// Active nav link tracking
const navLinks = [...document.querySelectorAll(".nav-links a")];
const trackedSections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

function updateNavState() {
  const aboutTop = getDocTop(aboutEl);
  if (!scrollAnim) {
    if (scrollY >= aboutTop - 2) {
      setEnteredPortfolio(true);
    } else if (enteredPortfolio) {
      // Clamp native/momentum scroll so it stays on the personal intro page
      window.scrollTo(0, aboutTop);
      return;
    }
  }
  navEl?.classList.toggle("nav-scrolled", scrollY >= aboutTop - 40);
  const inLight = scrollY >= aboutTop - 56 && (!contactEl || scrollY < getDocTop(contactEl) - 56);
  navEl?.classList.toggle("nav-light", inLight);

  const probe = scrollY + innerHeight * 0.35;
  let currentId = "top";
  for (const sec of trackedSections) {
    if (sec.id !== "top" && getDocTop(sec) <= probe) currentId = sec.id;
  }
  navLinks.forEach((a) => {
    const isActive = a.getAttribute("href") === `#${currentId}`;
    const wasActive = a.classList.contains("active");
    a.classList.toggle("active", isActive);
    if (isActive && !wasActive && isMobileView()) {
      a.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    }
  });
}
addEventListener("scroll", updateNavState, { passive: true });
addEventListener("resize", () => {
  const newAboutTop = getDocTop(aboutEl);
  if (enteredPortfolio && scrollY < newAboutTop) {
    window.scrollTo(0, newAboutTop);
  }
  lastAboutTop = newAboutTop;
  updateNavState();
});
updateNavState();

/* ------------------------------------------------------------------ *
 * Boot + loop
 * ------------------------------------------------------------------ */
const bootStart = performance.now();
const MIN_LOADER_MS = 1150;
const loaderEl = document.getElementById("loader");

const fontsReady = Promise.race([
  document.fonts?.ready ?? Promise.resolve(),
  new Promise((r) => setTimeout(r, 400)),
]);
const [data] = await Promise.all([sampleImage(), fontsReady]);
const hero = makeHero(data);

const remaining = Math.max(0, MIN_LOADER_MS - (performance.now() - bootStart));
if (remaining > 0) await new Promise((r) => setTimeout(r, remaining));

loaderEl?.classList.add("done");
document.body.classList.remove("is-loading");
heroEl.classList.add("on");

const clock = new THREE.Clock();
const introStart = performance.now() + 180;
let guideShown = false;

function frame() {
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;
  const intro = Math.min(Math.max((performance.now() - introStart) / 2600, 0), 1);
  const local = enteredPortfolio ? 2 : scrollY / innerHeight;

  if (!guideShown && intro > 0.72) {
    guideShown = true;
    guideEl?.classList.add("ready");
  }

  // Fade out WebGL canvas completely after voxels blow apart so #about has a pure dark background
  const canvasAlpha = 1 - smooth(0.85, 1.35, local);
  canvas.style.opacity = canvasAlpha;

  if (canvasAlpha > 0.001) {
    hero.update(local, t, dt, intro);

    // glitch: decays during intro, flares around the scene transition, fades with canvas
    const trans = Math.max(0, 1 - Math.abs(local - 0.85) / 0.2);
    postMat.uniforms.uGlitch.value = ((1 - intro) * 0.5 + trans * 0.5) * canvasAlpha;
    postMat.uniforms.uTime.value = t;

    renderer.setRenderTarget(rt);
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    renderer.render(postScene, postCam);
  }

  const heroAlpha = heroEl.classList.contains("on") ? 1 - smooth(0.05, 0.5, local) : 0;
  heroEl.style.opacity = heroAlpha;
  if (heroContactBtn) heroContactBtn.style.pointerEvents = heroAlpha > 0.1 ? "auto" : "none";
  if (guideEl && guideShown) {
    const guideAlpha = 1 - smooth(0.02, 0.35, local);
    guideEl.style.opacity = guideAlpha;
    guideEl.style.pointerEvents = guideAlpha > 0.1 ? "auto" : "none";
  }

  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
