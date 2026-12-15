import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { Activity, Brain, Rotate3d, Sparkles, Zap } from 'lucide-react';
import brainZoneMapRaw from '../data/brainZoneMap.json';

export type BrainZoneId = 'all' | 'prefrontal' | 'hippocampus' | 'sensorimotor' | 'limbic';
type MappedZone = Exclude<BrainZoneId, 'all'> | 'cortex_base';

const BRAIN_ZONE_MAP = brainZoneMapRaw as Record<string, MappedZone>;

interface BrainZoneInfo {
  id: Exclude<BrainZoneId, 'all'>;
  name: string;
  subtitle: string;
  colorHex: string;
  rgb: [number, number, number];
  badgeBg: string;
  techniques: string[];
  whyImportant: string;
  bookReference: string;
}

const BRAIN_ZONES: BrainZoneInfo[] = [
  {
    id: 'prefrontal',
    name: 'Córtex Pré-Frontal',
    subtitle: 'Memória de Trabalho, Foco Executivo e Metacognição',
    colorHex: '#FF4757',
    rgb: [1.0, 0.22, 0.28],
    badgeBg: 'border-[#FF4757]/50 bg-[#FF4757]/15 text-[#FF7B87]',
    techniques: [
      'Técnica de Feynman (explicar de forma simples)',
      'Perguntas ativas durante a leitura',
      'Estudo Reverso (começar por questões)',
      'Blocos de foco Pomodoro',
    ],
    whyImportant:
      'É a central executiva que filtra distrações, manipula informações na Memória de Trabalho e desmonta a "Ilusão de Competência" — evitando que você ache que aprendeu só porque releu o texto.',
    bookReference: 'Fundamentado nos capítulos sobre Memória de Trabalho e Metacognição do manual.',
  },
  {
    id: 'hippocampus',
    name: 'Hipocampo e Lobo Temporal',
    subtitle: 'Consolidação na Memória de Longa Duração',
    colorHex: '#25B8FF',
    rgb: [0.1, 0.72, 1.0],
    badgeBg: 'border-[#25B8FF]/50 bg-[#25B8FF]/15 text-[#72D2FF]',
    techniques: [
      'Active Recall (Evocação Ativa)',
      'Flashcards e algoritmo do Anki',
      'Repetição Espaçada em intervalos crescentes',
      'Sono reparador pós-estudo',
    ],
    whyImportant:
      'Transforma registros temporários e frágeis em Memória de Longa Duração (MLD) por reconsolidação sináptica, vencendo a Curva do Esquecimento de Ebbinghaus.',
    bookReference: 'Fundamentado nos capítulos sobre Consolidação Sináptica, Revisão Espaçada e Flashcards.',
  },
  {
    id: 'sensorimotor',
    name: 'Córtex Sensório-Motor, Parietal e Cerebelo',
    subtitle: 'Codificação Profunda, Escrita Manual e Mapas Espaciais',
    colorHex: '#1EE88A',
    rgb: [0.08, 0.94, 0.52],
    badgeBg: 'border-[#1EE88A]/50 bg-[#1EE88A]/15 text-[#6FF5B5]',
    techniques: [
      'Método Cornell de anotação estruturada',
      'Anotação autoral à mão ou com caneta digital (S Pen)',
      'Mapas Mentais (associação visuoespacial)',
      'Leituras Intercaladas (Interleaving)',
    ],
    whyImportant:
      'Estudos com eletroencefalograma mostram que sintetizar e escrever com as próprias palavras recruta redes motoras, visuais e cerebelares muito mais amplas do que copiar mecanicamente.',
    bookReference: 'Fundamentado nos capítulos sobre Anotação Ativa, Método Cornell e Mapas Mentais.',
  },
  {
    id: 'limbic',
    name: 'Sistema Límbico e Circuito Dopaminérgico',
    subtitle: 'Motivação, Carga Emocional e Recompensa Sináptica',
    colorHex: '#F5B942',
    rgb: [1.0, 0.72, 0.16],
    badgeBg: 'border-[#F5B942]/50 bg-[#F5B942]/15 text-[#F9D47E]',
    techniques: [
      'Mindset de Crescimento e curiosidade ativa',
      'Imersão em Estado de Fluxo (Flow)',
      'Sistema de pausas e micro-recompensas',
      'Mnemônicos com visualização criativa',
    ],
    whyImportant:
      'Libera dopamina e noradrenalina, neurotransmissores que sinalizam ao cérebro que aquela informação tem alto valor de sobrevivência e não deve sofrer extinção sináptica.',
    bookReference: 'Fundamentado nos capítulos sobre Dopamina, Engajamento e Mindset de Crescimento.',
  },
];

function createGlowTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.35, 'rgba(255,255,255,0.75)');
  grad.addColorStop(0.7, 'rgba(255,255,255,0.18)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

export function BrainExplorer3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [selectedZone, setSelectedZone] = useState<BrainZoneId>('all');
  const selectedZoneRef = useRef<BrainZoneId>('all');
  const [modelReady, setModelReady] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);
  const [hotspotCoords, setHotspotCoords] = useState<
    Record<string, { x: number; y: number; visible: boolean }>
  >({});

  selectedZoneRef.current = selectedZone;

  const activeInfo =
    selectedZone === 'all'
      ? null
      : BRAIN_ZONES.find((z) => z.id === selectedZone) ?? BRAIN_ZONES[0];

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglSupported(false);
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 0.12, 3.35);
    camera.lookAt(0, 0, 0);

    // Iluminação de estúdio 360° para nenhuma face ou sulco ficar preto
    const ambient = new THREE.AmbientLight(0xffffff, 0.95);
    scene.add(ambient);

    const hemiLight = new THREE.HemisphereLight(0xfff5e0, 0x3b4863, 1.15);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff0cc, 1.9);
    keyLight.position.set(3.2, 4.0, 3.5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xc2dcff, 1.15);
    fillLight.position.set(-3.5, 1.5, 3.0);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x70b8ff, 1.25);
    rimLight.position.set(-3.0, -1.5, -3.5);
    scene.add(rimLight);

    const brainGroup = new THREE.Group();
    brainGroup.rotation.y = 1.45;
    brainGroup.rotation.x = 0.06;
    scene.add(brainGroup);

    const modelGroup = new THREE.Group();
    brainGroup.add(modelGroup);

    const glowTex = createGlowTexture();
    const clickableMeshes: THREE.Mesh[] = [];
    const zoneAnchors: Record<Exclude<BrainZoneId, 'all'>, THREE.Vector3> = {
      prefrontal: new THREE.Vector3(0, 0.2, 0.6),
      hippocampus: new THREE.Vector3(0.5, -0.1, 0),
      sensorimotor: new THREE.Vector3(-0.3, 0.45, -0.2),
      limbic: new THREE.Vector3(-0.2, 0.05, -0.45),
    };

    const fmriUniforms = {
      uTime: { value: 0 },
      uActiveZone: { value: -1 },
      uBrainInvMat: { value: new THREE.Matrix4() },
      uAnchors: {
        value: [
          zoneAnchors.prefrontal.clone(),
          zoneAnchors.hippocampus.clone(),
          zoneAnchors.sensorimotor.clone(),
          zoneAnchors.limbic.clone(),
        ],
      },
      uZoneColors: {
        value: BRAIN_ZONES.map((z) => new THREE.Color(z.rgb[0], z.rgb[1], z.rgb[2])),
      },
    };

    const fmriMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x464b57),
      roughness: 0.62,
      metalness: 0.04,
      emissive: new THREE.Color(0x090b10),
      emissiveIntensity: 1.0,
    });

    fmriMaterial.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = fmriUniforms.uTime;
      shader.uniforms.uActiveZone = fmriUniforms.uActiveZone;
      shader.uniforms.uBrainInvMat = fmriUniforms.uBrainInvMat;
      shader.uniforms.uAnchors = fmriUniforms.uAnchors;
      shader.uniforms.uZoneColors = fmriUniforms.uZoneColors;

      shader.vertexShader =
        `varying vec3 vFmriPos;\nuniform mat4 uBrainInvMat;\n` +
        shader.vertexShader.replace(
          '#include <project_vertex>',
          `#include <project_vertex>\nvec4 fmriWorldPos = modelMatrix * vec4( transformed, 1.0 );\nvFmriPos = ( uBrainInvMat * fmriWorldPos ).xyz;`
        );

      shader.fragmentShader =
        `varying vec3 vFmriPos;\nuniform float uTime;\nuniform float uActiveZone;\nuniform vec3 uAnchors[4];\nuniform vec3 uZoneColors[4];\n` +
        shader.fragmentShader.replace(
          '#include <emissivemap_fragment>',
          `#include <emissivemap_fragment>
          vec3 fmriGlow = vec3(0.0);
          float maxHeat = 0.0;
          for (int i = 0; i < 4; i++) {
            float fi = float(i);
            bool isAll = uActiveZone < -0.5;
            bool isSelected = abs(uActiveZone - fi) < 0.25;
            float zoneWeight = isAll ? 1.0 : (isSelected ? 1.25 : 0.08);
            float sigma = isAll ? 0.34 : (isSelected ? 0.42 : 0.24);
            float pulse = isAll
              ? (0.88 + 0.16 * sin(uTime * 2.4 - fi * 1.35))
              : (isSelected ? (0.95 + 0.18 * sin(uTime * 3.4)) : 0.7);
            vec3 delta = vFmriPos - uAnchors[i];
            float organic = 0.024 * sin(vFmriPos.x * 13.0 + vFmriPos.y * 10.0 + uTime * 1.4)
                          + 0.018 * cos(vFmriPos.z * 14.0 - uTime * 1.1);
            float dist = max(0.0, length(delta) + organic);
            float heat = exp(-(dist * dist) / (sigma * sigma)) * pulse * zoneWeight;
            maxHeat = max(maxHeat, heat);

            vec3 baseCol = uZoneColors[i];
            vec3 hotCore = mix(baseCol, vec3(1.0, 0.94, 0.76), smoothstep(0.62, 1.05, heat));
            vec3 zoneContrib = hotCore * pow(clamp(heat, 0.0, 1.25), 1.1) * 1.35;
            fmriGlow = max(fmriGlow, zoneContrib);
          }
          diffuseColor.rgb = mix(diffuseColor.rgb, clamp(fmriGlow, 0.0, 1.0), clamp(maxHeat * 0.65, 0.0, 0.80));
          totalEmissiveRadiance += fmriGlow;`
        );
    };
    fmriMaterial.customProgramCacheKey = () => 'fmri-brain-v1';
    const anatomicalMeshes: { mesh: THREE.Mesh; zone: MappedZone }[] = [];

    let nodeGeo: THREE.BufferGeometry | null = null;
    let nodeMat: THREE.PointsMaterial | null = null;
    let nodeColors: Float32Array | null = null;
    let nodeZones: MappedZone[] = [];
    let nodePhases: number[] = [];

    let sparkGeo: THREE.BufferGeometry | null = null;
    let sparkMat: THREE.PointsMaterial | null = null;
    let sparkColors: Float32Array | null = null;
    let sparkPos: Float32Array | null = null;
    let pulses: { start: THREE.Vector3; end: THREE.Vector3; speed: number; offset: number; zoneIdx: number }[] = [];

    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('/draco/');
    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);

    let disposed = false;

    gltfLoader.load(
      '/models/brain.glb',
      (gltf) => {
        if (disposed) return;

        const root = gltf.scene;
        modelGroup.add(root);

        const coreBox = new THREE.Box3();
        let hasCore = false;

        const sampledVertices: { pos: THREE.Vector3; zone: MappedZone }[] = [];
        const keepCats = new Set(['cortex', 'cerebellum', 'brainstem', 'deep_grey', 'diencephalon']);

        root.traverse((obj) => {
          if (!(obj instanceof THREE.Mesh)) return;
          const ownUd = obj.userData as { bx_id?: number; bx_cat?: string; bx_core?: number | boolean };
          const parentUd = obj.parent?.userData as { bx_id?: number; bx_cat?: string; bx_core?: number | boolean } | undefined;
          const ud = ownUd?.bx_cat != null ? ownUd : parentUd?.bx_cat != null ? parentUd : ownUd || {};
          const idKey = ud?.bx_id != null ? String(ud.bx_id) : '';
          const cat = ud?.bx_cat || '';
          const mappedZone = BRAIN_ZONE_MAP[idKey] || (keepCats.has(cat) ? 'cortex_base' : undefined);

          if (!mappedZone) {
            obj.visible = false;
            return;
          }

          if (ud?.bx_core === 1 || ud?.bx_core === true || cat === 'cortex' || cat === 'cerebellum') {
            coreBox.expandByObject(obj);
            hasCore = true;
          }

          obj.material = fmriMaterial;
          obj.userData.zone = mappedZone;

          anatomicalMeshes.push({ mesh: obj, zone: mappedZone });
          clickableMeshes.push(obj);
        });

        // Centralizar no core anatômico e escalar exatamente como no Brain Project
        if (!hasCore) coreBox.setFromObject(root);
        const center = coreBox.getCenter(new THREE.Vector3());
        const sphere = coreBox.getBoundingSphere(new THREE.Sphere());
        const radius = sphere.radius || 1;

        root.position.sub(center);
        modelGroup.scale.setScalar(1.35 / radius);
        modelGroup.rotation.y = Math.PI;
        brainGroup.updateMatrixWorld(true);

        // Coletar centróides reais dos lobos e amostras de superfície no espaço de brainGroup
        const vTemp = new THREE.Vector3();
        for (const entry of anatomicalMeshes) {
          const posAttr = entry.mesh.geometry.attributes.position;
          if (!posAttr) continue;
          const step = Math.max(1, Math.floor(posAttr.count / 16));
          for (let i = 0; i < posAttr.count; i += step) {
            vTemp.fromBufferAttribute(posAttr, i).applyMatrix4(entry.mesh.matrixWorld);
            brainGroup.worldToLocal(vTemp);
            if (sampledVertices.length < 1800 && i % (step * 2) === 0) {
              sampledVertices.push({ pos: vTemp.clone().multiplyScalar(1.015), zone: entry.zone });
            }
          }
        }

        // Posicionar os 4 pontos âncora sobre os giros externos da superfície cortical lateral
        if (sampledVertices.length > 0) {
          const idealDirs: Record<Exclude<BrainZoneId, 'all'>, THREE.Vector3> = {
            prefrontal: new THREE.Vector3(0.55, 0.05, 0.83).normalize(),
            hippocampus: new THREE.Vector3(0.88, -0.24, 0.06).normalize(),
            sensorimotor: new THREE.Vector3(0.70, 0.70, -0.05).normalize(),
            limbic: new THREE.Vector3(0.54, 0.22, -0.81).normalize(),
          };

          (Object.keys(idealDirs) as Exclude<BrainZoneId, 'all'>[]).forEach((zKey) => {
            const dir = idealDirs[zKey];
            let best = sampledVertices[0].pos;
            let bestScore = -Infinity;
            for (const sv of sampledVertices) {
              const len = sv.pos.length() || 1;
              if (len < 0.75) continue;
              const score = sv.pos.dot(dir) / len + len * 0.35;
              if (score > bestScore) {
                bestScore = score;
                best = sv.pos;
              }
            }
            zoneAnchors[zKey].copy(best);
          });
        }
        fmriUniforms.uAnchors.value[0].copy(zoneAnchors.prefrontal);
        fmriUniforms.uAnchors.value[1].copy(zoneAnchors.hippocampus);
        fmriUniforms.uAnchors.value[2].copy(zoneAnchors.sensorimotor);
        fmriUniforms.uAnchors.value[3].copy(zoneAnchors.limbic);

        // Criar luzinhas sinápticas piscando sobre o córtex real
        if (sampledVertices.length > 0) {
          const nCount = sampledVertices.length;
          const nPos = new Float32Array(nCount * 3);
          nodeColors = new Float32Array(nCount * 3);
          nodeZones = sampledVertices.map((s) => s.zone);
          nodePhases = sampledVertices.map((_, idx) => idx * 0.41);

          sampledVertices.forEach((s, idx) => {
            nPos[idx * 3] = s.pos.x;
            nPos[idx * 3 + 1] = s.pos.y;
            nPos[idx * 3 + 2] = s.pos.z;
          });

          nodeGeo = new THREE.BufferGeometry();
          nodeGeo.setAttribute('position', new THREE.BufferAttribute(nPos, 3));
          nodeGeo.setAttribute('color', new THREE.BufferAttribute(nodeColors, 3));
          nodeMat = new THREE.PointsMaterial({
            size: 0.045,
            map: glowTex,
            vertexColors: true,
            transparent: true,
            opacity: 0.92,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          });
          brainGroup.add(new THREE.Points(nodeGeo, nodeMat));

          // Impulsos nervosos viajando sobre a superfície anatômica real
          const pCount = 70;
          pulses = Array.from({ length: pCount }, (_, p) => {
            const a = sampledVertices[(p * 23) % nCount];
            const b = sampledVertices[(p * 71 + 19) % nCount];
            return {
              start: a.pos,
              end: b.pos,
              speed: 0.45 + (p % 6) * 0.12,
              offset: (p / pCount) * 3.0,
              zoneIdx: p % 4,
            };
          });

          sparkPos = new Float32Array(pCount * 3);
          sparkColors = new Float32Array(pCount * 3);
          sparkGeo = new THREE.BufferGeometry();
          sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
          sparkGeo.setAttribute('color', new THREE.BufferAttribute(sparkColors, 3));
          sparkMat = new THREE.PointsMaterial({
            size: 0.13,
            map: glowTex,
            vertexColors: true,
            transparent: true,
            opacity: 1,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          });
          brainGroup.add(new THREE.Points(sparkGeo, sparkMat));
        }

        setModelReady(true);
      },
      undefined,
      () => {
        if (!disposed) setWebglSupported(false);
      }
    );

    // Interação de arraste 360° + clique direto no lobo via Raycaster
    let isDragging = false;
    let movedDist = 0;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = 1.45;
    let targetRotX = 0.06;
    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2();

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      movedDist = 0;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      movedDist += Math.hypot(dx, dy);
      prevX = e.clientX;
      prevY = e.clientY;
      targetRotY += dx * 0.008;
      targetRotX = Math.max(-0.65, Math.min(0.65, targetRotX + dy * 0.006));
    };
    const onPointerUp = (e: PointerEvent) => {
      if (isDragging && movedDist < 6 && clickableMeshes.length > 0) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointerNDC, camera);
        const hits = raycaster.intersectObjects(clickableMeshes, false);
        if (hits.length > 0) {
          const hitZone = hits[0].object.userData.zone as MappedZone | undefined;
          if (hitZone && hitZone !== 'cortex_base') {
            setSelectedZone(hitZone);
          }
        }
      }
      isDragging = false;
    };

    const domEl = renderer.domElement;
    domEl.style.touchAction = 'pan-y';
    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    let animId = 0;
    let frameCounter = 0;
    const tempVec = new THREE.Vector3();

    const animate = (timeMs: number) => {
      const t = timeMs * 0.001;
      const currentMode = selectedZoneRef.current;

      if (!isDragging && !prefersReducedMotion) {
        targetRotY += 0.0022;
      }

      brainGroup.rotation.y += (targetRotY - brainGroup.rotation.y) * 0.08;
      brainGroup.rotation.x += (targetRotX - brainGroup.rotation.x) * 0.08;

      const selectedIdx =
        currentMode === 'all' ? -1 : BRAIN_ZONES.findIndex((z) => z.id === currentMode);

      // 1. Atualizar shader fMRI com matriz inversa do grupo, tempo e zona ativa
      brainGroup.updateMatrixWorld();
      fmriUniforms.uBrainInvMat.value.copy(brainGroup.matrixWorld).invert();
      fmriUniforms.uTime.value = prefersReducedMotion ? 0.0 : t;
      fmriUniforms.uActiveZone.value = selectedIdx;

      // 2. Atualizar luzinhas sinápticas piscando
      if (nodeGeo && nodeColors) {
        for (let i = 0; i < nodeZones.length; i++) {
          const blink = prefersReducedMotion
            ? 0.75
            : 0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(t * 4.4 + nodePhases[i]), 2);

          const zKey = nodeZones[i];
          const zIdx = BRAIN_ZONES.findIndex((z) => z.id === zKey);

          let r = 0.1 * blink;
          let g = 0.09 * blink;
          let b = 0.07 * blink;

          if (zIdx >= 0 && (currentMode === 'all' || zKey === currentMode)) {
            const [zr, zg, zb] = BRAIN_ZONES[zIdx].rgb;
            const boost = currentMode === 'all' ? 1.0 : 1.35;
            r = zr * blink * boost;
            g = zg * blink * boost;
            b = zb * blink * boost;
          }

          nodeColors[i * 3] = Math.min(1, r);
          nodeColors[i * 3 + 1] = Math.min(1, g);
          nodeColors[i * 3 + 2] = Math.min(1, b);
        }
        nodeGeo.attributes.color.needsUpdate = true;
      }

      // 3. Atualizar impulsos nervosos viajando sobre a superfície real
      if (sparkGeo && sparkPos && sparkColors) {
        for (let p = 0; p < pulses.length; p++) {
          const pulse = pulses[p];
          const prog = prefersReducedMotion ? 0.5 : (t * pulse.speed + pulse.offset) % 1;
          tempVec.lerpVectors(pulse.start, pulse.end, prog);
          tempVec.multiplyScalar(1 + 0.06 * Math.sin(prog * Math.PI));

          sparkPos[p * 3] = tempVec.x;
          sparkPos[p * 3 + 1] = tempVec.y;
          sparkPos[p * 3 + 2] = tempVec.z;

          const cZone = selectedIdx >= 0 ? selectedIdx : pulse.zoneIdx;
          const [sr, sg, sb] = BRAIN_ZONES[cZone].rgb;
          const flash = Math.sin(prog * Math.PI);
          sparkColors[p * 3] = Math.min(1, sr * flash * 1.4 + 0.28 * flash);
          sparkColors[p * 3 + 1] = Math.min(1, sg * flash * 1.4 + 0.28 * flash);
          sparkColors[p * 3 + 2] = Math.min(1, sb * flash * 1.4 + 0.28 * flash);
        }
        sparkGeo.attributes.position.needsUpdate = true;
        sparkGeo.attributes.color.needsUpdate = true;
      }

      renderer.render(scene, camera);

      // 4. Projetar hotspots sobre os lobos anatômicos reais
      frameCounter++;
      if (frameCounter % 3 === 0 && anatomicalMeshes.length > 0) {
        const w = container.clientWidth;
        const h = container.clientHeight;
        brainGroup.updateMatrixWorld();
        camera.updateMatrixWorld();
        const nextCoords: Record<string, { x: number; y: number; visible: boolean }> = {};
        for (const zone of BRAIN_ZONES) {
          tempVec.copy(zoneAnchors[zone.id]);
          tempVec.applyMatrix4(brainGroup.matrixWorld);
          const inFront = tempVec.z > -0.35;
          tempVec.project(camera);
          nextCoords[zone.id] = {
            x: (tempVec.x * 0.5 + 0.5) * w,
            y: (-tempVec.y * 0.5 + 0.5) * h,
            visible: inFront,
          };
        }
        setHotspotCoords(nextCoords);
      }

      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(animId);
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      dracoLoader.dispose();
      anatomicalMeshes.forEach((e) => {
        e.mesh.geometry.dispose();
      });
      fmriMaterial.dispose();
      nodeGeo?.dispose();
      nodeMat?.dispose();
      sparkGeo?.dispose();
      sparkMat?.dispose();
      glowTex.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section
      id="neurociencia-3d"
      className="reveal-section relative overflow-hidden bg-[#090909] px-4 py-6 sm:px-6 sm:py-8"
    >
      <div className="mx-auto max-w-6xl rounded-3xl border-2 border-[#C9A44C]/35 bg-[#0D0D10]/90 px-5 py-12 shadow-[0_0_50px_-24px_rgba(201,164,76,0.2)] sm:px-8 sm:py-16">
        {/* Cabeçalho */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#C9A44C]/30 bg-[#141414] px-3.5 py-1 text-xs font-semibold tracking-[0.2em] text-[#E5C76B] uppercase">
            <Activity className="h-3.5 w-3.5 text-[#E5C76B]" aria-hidden="true" />
            <span>Atlas Neural 3D Anatômico</span>
          </p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            O QUE ACONTECE NO SEU CÉREBRO DURANTE O{' '}
            <span className="gold-text-gradient">ESTUDO ATIVO</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#B5B2A8]">
            Gire o modelo anatômico 3D e clique diretamente nos lobos ou nos pontos iluminados para
            entender quais áreas o método ativa — e por que cada uma delas é decisiva para
            transformar leitura em memória duradoura.
          </p>
        </div>

        {/* Seletor rápido de zonas */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => setSelectedZone('all')}
            className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-bold tracking-wide transition-all ${
              selectedZone === 'all'
                ? 'border-[#E5C76B] bg-[#C9A44C]/20 text-white shadow-[0_0_20px_rgba(201,164,76,0.3)]'
                : 'border-white/10 bg-[#141414] text-[#B5B2A8] hover:border-white/25 hover:text-white'
            }`}
          >
            ⚡ Todas as Áreas Pulso Completo
          </button>

          {BRAIN_ZONES.map((zone) => {
            const isSelected = selectedZone === zone.id;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => setSelectedZone(zone.id)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-all ${
                  isSelected
                    ? `${zone.badgeBg} scale-[1.02] shadow-lg`
                    : 'border-white/10 bg-[#141414] text-[#B5B2A8] hover:border-white/25 hover:text-white'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{
                    backgroundColor: zone.colorHex,
                    boxShadow: `0 0 10px ${zone.colorHex}`,
                  }}
                />
                <span>{zone.name.split(' e ')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Grid principal: Palco 3D + Painel Científico */}
        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
          <div className="relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-2xl border-2 border-white/10 bg-[radial-gradient(circle_at_50%_45%,#171510_0%,#0B0B0B_65%,#070707_100%)] sm:min-h-[450px] lg:col-span-7">
            <div className="pointer-events-none relative z-10 flex flex-wrap items-center justify-between gap-2 px-5 pt-4 text-[11px] text-[#B5B2A8]">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-black/50 px-2.5 py-1 backdrop-blur-sm">
                <Rotate3d className="h-3.5 w-3.5 text-[#E5C76B]" aria-hidden="true" />
                Arraste para girar em 360° ou clique direto nos lobos
              </span>
              <span className="rounded-md bg-black/50 px-2.5 py-1 font-mono text-[10px] tracking-wider text-[#E5C76B] uppercase">
                Anatomia Real + Luz Neon
              </span>
            </div>

            {webglSupported ? (
              <div className="relative h-[340px] w-full sm:h-[400px]">
                {!modelReady && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-xs font-medium text-[#B5B2A8]">
                    Carregando modelo anatômico 3D...
                  </div>
                )}
                <div
                  ref={mountRef}
                  className="h-full w-full cursor-grab active:cursor-grabbing"
                  aria-label="Modelo anatômico 3D do cérebro humano com lobos ativados em neon e impulsos neurais"
                />
                {modelReady &&
                  BRAIN_ZONES.map((zone) => {
                    const coord = hotspotCoords[zone.id];
                    if (!coord) return null;
                    const isSelected = selectedZone === zone.id;
                    return (
                      <button
                        key={zone.id}
                        type="button"
                        onClick={() => setSelectedZone(zone.id)}
                        aria-label={`Inspecionar ${zone.name}`}
                        style={{
                          left: `${coord.x}px`,
                          top: `${coord.y}px`,
                          opacity: coord.visible ? 1 : 0.35,
                        }}
                        className="group absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-opacity focus:outline-none"
                      >
                        <span
                          className="absolute -inset-2 animate-ping rounded-full opacity-55"
                          style={{ backgroundColor: zone.colorHex }}
                        />
                        <span
                          className={`relative flex h-5 w-5 items-center justify-center rounded-full border-2 border-white transition-transform group-hover:scale-125 ${
                            isSelected ? 'scale-125' : ''
                          }`}
                          style={{
                            backgroundColor: zone.colorHex,
                            boxShadow: `0 0 16px ${zone.colorHex}`,
                          }}
                        />
                      </button>
                    );
                  })}
              </div>
            ) : (
              <div className="flex h-[340px] items-center justify-center p-6 text-center text-sm text-[#B5B2A8]">
                Selecione uma das áreas acima para explorar como cada circuito neural atua no
                aprendizado.
              </div>
            )}

            <div className="relative z-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 border-t border-white/[0.06] bg-black/50 px-4 py-3 text-[11px] text-[#B5B2A8]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#FF4757]" /> Foco & Metacognição
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#25B8FF]" /> Memória de Longa Duração
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#1EE88A]" /> Escrita & Síntese
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#F5B942]" /> Dopamina & Motivação
              </span>
            </div>
          </div>

          {/* Painel Lateral */}
          <div className="flex flex-col justify-between rounded-2xl border-2 border-white/10 bg-[#121212] p-6 sm:p-8 lg:col-span-5">
            {activeInfo ? (
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold ${activeInfo.badgeBg}`}
                  >
                    <Brain className="h-3.5 w-3.5" aria-hidden="true" />
                    Região Ativada
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedZone('all')}
                    className="cursor-pointer text-xs text-[#B5B2A8] underline-offset-4 hover:text-white hover:underline"
                  >
                    Ver todas pulsando
                  </button>
                </div>

                <h3 className="mt-4 text-2xl font-extrabold text-white">{activeInfo.name}</h3>
                <p className="mt-1 text-sm font-medium" style={{ color: activeInfo.colorHex }}>
                  {activeInfo.subtitle}
                </p>

                <div className="mt-5 rounded-xl border border-white/[0.08] bg-[#0B0B0B] p-4">
                  <p className="text-xs font-bold tracking-wider text-white uppercase">
                    Por que isso é importante?
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#B5B2A8]">
                    {activeInfo.whyImportant}
                  </p>
                </div>

                <div className="mt-5">
                  <p className="text-xs font-bold tracking-wider text-[#E5C76B] uppercase">
                    Técnicas do livro que estimulam esta área:
                  </p>
                  <ul className="mt-3 space-y-2">
                    {activeInfo.techniques.map((tech) => (
                      <li key={tech} className="flex items-center gap-2.5 text-sm text-[#F7F6F2]">
                        <Zap
                          className="h-3.5 w-3.5 shrink-0"
                          style={{ color: activeInfo.colorHex }}
                          aria-hidden="true"
                        />
                        <span>{tech}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-6 border-t border-white/10 pt-4 text-xs italic text-[#7E7B72]">
                  {activeInfo.bookReference}
                </p>
              </div>
            ) : (
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#C9A44C]/40 bg-[#C9A44C]/10 px-3 py-1 text-xs font-bold text-[#E5C76B]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Sinergia Neural Completa
                </span>

                <h3 className="mt-4 text-2xl font-extrabold text-white">
                  Estudo Passivo usa um atalho fraco. O Estudo Ativo acende o cérebro inteiro.
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#B5B2A8]">
                  Quando você apenas lê ou copia um texto mecanicamente, o estímulo passa de forma
                  superficial e se perde em poucas horas. Ao aplicar o{' '}
                  <strong className="text-white">Estudo Ativo</strong>, você recruta quatro sistemas
                  complementares ao mesmo tempo:
                </p>

                <div className="mt-5 space-y-3">
                  {BRAIN_ZONES.map((zone) => (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => setSelectedZone(zone.id)}
                      className="flex w-full cursor-pointer items-start gap-3 rounded-xl border border-white/[0.07] bg-[#0C0C0C] p-3.5 text-left transition-colors hover:border-white/25"
                    >
                      <span
                        className="mt-1 h-3 w-3 shrink-0 rounded-full"
                        style={{
                          backgroundColor: zone.colorHex,
                          boxShadow: `0 0 10px ${zone.colorHex}`,
                        }}
                      />
                      <div>
                        <p className="text-sm font-bold text-white">{zone.name}</p>
                        <p className="text-xs text-[#B5B2A8]">{zone.subtitle}</p>
                      </div>
                    </button>
                  ))}
                </div>

                <p className="mt-5 text-xs text-[#7E7B72]">
                  Clique em qualquer região acima (ou direto nos lobos do cérebro 3D) para
                  inspecionar sua função detalhada.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
