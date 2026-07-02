import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const services = [
  {
    icon: "W",
    title: "เว็บไซต์บริษัทและ Landing Page",
    text: "หน้าแนะนำบริการ โปรไฟล์แบรนด์ แคมเปญขาย และหน้าเก็บ lead ที่โหลดไวและรองรับมือถือ",
  },
  {
    icon: "A",
    title: "เว็บแอปและระบบหลังบ้าน",
    text: "แดชบอร์ด ระบบจัดการข้อมูล ระบบอนุมัติ งานเอกสาร และเครื่องมือภายในองค์กร",
  },
  {
    icon: "B",
    title: "ระบบจองและรับออเดอร์",
    text: "เหมาะกับร้านค้า บริการ คลินิก คอร์สเรียน อีเวนต์ และทีมที่ต้องลดงานแอดมินซ้ำ ๆ",
  },
  {
    icon: "AI",
    title: "AI และ Automation",
    text: "เชื่อมต่อฟอร์ม ฐานข้อมูล แชตบอต รายงานอัตโนมัติ และ workflow ที่ช่วยให้ทีมทำงานเร็วขึ้น",
  },
  {
    icon: "UX",
    title: "ปรับ UX/UI ของเว็บเดิม",
    text: "จัดระเบียบหน้าจอ เพิ่มความน่าเชื่อถือ แก้ flow ที่ติดขัด และทำให้ผู้ใช้ตัดสินใจง่ายขึ้น",
  },
  {
    icon: "S",
    title: "ดูแลและต่อยอดระบบ",
    text: "แก้บั๊ก เพิ่มฟีเจอร์ ย้ายโฮสติ้ง ปรับ performance และช่วยวางแผนเทคนิคระยะยาว",
  },
];

const packages = [
  {
    name: "โปรเริ่มขายออนไลน์",
    fit: "เหมาะกับร้านค้า ฟรีแลนซ์ หรือธุรกิจบริการที่ยังไม่มีเว็บจริงจัง",
    price: "เริ่มต้น 12,000+",
    timeline: "7-10 วัน",
    items: ["Landing Page 1 หน้า", "ปุ่มติดต่อ LINE / โทร / อีเมล", "ฟอร์มรับข้อมูลลูกค้า", "ปรับให้ดูดีบนมือถือ"],
  },
  {
    name: "โปรธุรกิจดูน่าเชื่อถือ",
    fit: "เหมาะกับบริษัท ทีมบริการ คลินิก คอร์สเรียน หรือแบรนด์ที่อยากมีเว็บครบขึ้น",
    price: "เริ่มต้น 25,000+",
    timeline: "10-21 วัน",
    items: ["เว็บไซต์ 4-6 หน้า", "หน้าแนะนำบริการและผลงาน", "ฟอร์มขอใบเสนอราคา", "วางโครง SEO พื้นฐาน"],
    featured: true,
  },
  {
    name: "โปรระบบช่วยทีมทำงาน",
    fit: "เหมาะกับทีมที่เริ่มจัดการงานผ่านแชตหรือชีตไม่ไหวแล้ว",
    price: "เริ่มต้น 45,000+",
    timeline: "3-6 สัปดาห์",
    items: ["ระบบหลังบ้านตาม workflow", "จัดการลูกค้า งาน หรือออเดอร์", "Dashboard สรุปสถานะ", "สิทธิ์ผู้ใช้และข้อมูลสำคัญ"],
  },
  {
    name: "โปร Automation รายเดือน",
    fit: "เหมาะกับธุรกิจที่มีงานซ้ำ ๆ และอยากให้ระบบช่วยแจ้งเตือนหรือสรุปรายงาน",
    price: "เริ่มต้น 8,000/เดือน",
    timeline: "เริ่มใน 5-7 วัน",
    items: ["เชื่อมฟอร์ม / Google Sheets / LINE", "แจ้งเตือนงานอัตโนมัติ", "รายงานประจำสัปดาห์", "ดูแลและปรับ flow รายเดือน"],
  },
];

const examples = [
  {
    business: "คลินิกหรือร้านบริการ",
    problem: "ลูกค้าจองผ่านแชตหลายช่องทางจนหลุดคิว",
    solution: "ทำหน้าเว็บจองคิวพร้อมแจ้งเตือนทีม และมีหลังบ้านดูตารางนัด",
  },
  {
    business: "คอร์สเรียนหรือโค้ช",
    problem: "มีคนสนใจเยอะ แต่ตอบคำถามซ้ำและเก็บ lead ไม่เป็นระบบ",
    solution: "ทำ Landing Page เก็บข้อมูลผู้สนใจ พร้อมส่งข้อความบรีฟเข้าช่องทางทีม",
  },
  {
    business: "ทีมขาย B2B",
    problem: "ข้อมูลลูกค้าอยู่ในชีตหลายไฟล์ ตามสถานะดีลยาก",
    solution: "ทำระบบจัดการ lead และ dashboard สถานะงานขายแบบเรียบง่าย",
  },
];

const portfolioItems = [
  {
    name: "PayMap",
    url: "https://paymap.app/",
    type: "Finance Workspace",
    headline: "ระบบช่วยจัดการการเงินสำหรับชีวิต ธุรกิจ และงานขาย",
    summary:
      "PayMap รวมข้อมูลการเงินไว้ใน workspace เดียว เพื่อช่วยติดตามรายจ่าย วางแผนงาน และดู performance ของงาน personal, business และ merchant ได้เป็นระบบ",
    highlights: ["Personal / Business / Merchant", "Dashboard และ workspace", "ออกแบบให้เหมาะกับงานบน PC / Laptop"],
  },
];

const processSteps = [
  ["คุยบรีฟ", "เก็บเป้าหมาย ผู้ใช้ ข้อมูลที่มี และข้อจำกัดของงาน"],
  ["สรุปขอบเขต", "เสนอแนวทาง ราคา ระยะเวลา และสิ่งที่จะส่งมอบ"],
  ["ออกแบบและพัฒนา", "ทำหน้าจอ ระบบ และเชื่อมต่อข้อมูล พร้อมอัปเดตความคืบหน้า"],
  ["ทดสอบและส่งมอบ", "ตรวจบนมือถือ/เดสก์ท็อป ปรับแก้ และส่งไฟล์หรือ deploy ให้พร้อมใช้"],
];

const workItems = [
  {
    tag: "Lead Generation",
    title: "หน้าเว็บขายบริการ",
    text: "ออกแบบหน้าให้คนเข้าใจบริการเร็ว มีจุดติดต่อชัด และวัดผลแคมเปญได้",
  },
  {
    tag: "Operations",
    title: "ระบบหลังบ้านทีมเล็ก",
    text: "รวมข้อมูล ลูกค้า งาน และสถานะไว้ในที่เดียว ลดการตามงานผ่านแชต",
  },
  {
    tag: "Automation",
    title: "ฟอร์มและรายงานอัตโนมัติ",
    text: "รับข้อมูลจากลูกค้า ส่งต่อเข้าระบบ แจ้งเตือน และสรุปรายงานให้ทีม",
  },
];

const leadWebhookUrl = import.meta.env.VITE_LEAD_WEBHOOK_URL;
const leadEmail = import.meta.env.VITE_LEAD_EMAIL || "hello@mellowcodeteam.com";

function createLeadPayload(formData) {
  return {
    source: "mellow-code-website",
    submittedAt: new Date().toISOString(),
    name: formData.get("name"),
    contact: formData.get("contact"),
    contactMethod: formData.get("contactMethod"),
    projectType: formData.get("projectType"),
    budget: formData.get("budget"),
    details: formData.get("details"),
  };
}

function formatLeadMessage(lead) {
  return [
    "บรีฟงานใหม่สำหรับ Mellow Code Team",
    "",
    `ชื่อผู้ติดต่อ: ${lead.name}`,
    `ช่องทางติดต่อกลับ: ${lead.contactMethod}`,
    `ข้อมูลติดต่อ: ${lead.contact}`,
    `ประเภทงาน: ${lead.projectType}`,
    `งบประมาณ: ${lead.budget}`,
    "",
    "รายละเอียดงาน:",
    lead.details,
  ].join("\n");
}

function saveFallbackLead(lead) {
  const key = "mellow-leads-fallback";
  const current = JSON.parse(localStorage.getItem(key) || "[]");
  localStorage.setItem(key, JSON.stringify([lead, ...current].slice(0, 25)));
}

async function sendLead(lead) {
  if (!leadWebhookUrl) {
    saveFallbackLead(lead);
    return { mode: "fallback" };
  }

  const response = await fetch(leadWebhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain;charset=utf-8",
    },
    body: JSON.stringify(lead),
  });

  if (!response.ok) {
    throw new Error(`Lead webhook failed with ${response.status}`);
  }

  return { mode: "webhook" };
}

function openEmailDraft(lead) {
  const subject = encodeURIComponent(`บรีฟงานใหม่จาก ${lead.name} - ${lead.projectType}`);
  const body = encodeURIComponent(formatLeadMessage(lead));
  window.location.href = `mailto:${leadEmail}?subject=${subject}&body=${body}`;
}

function MellowScene() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    const studio = new THREE.Group();
    const pointer = new THREE.Vector2(0, 0);
    const clock = new THREE.Clock();
    const animated = [];
    const geometries = [];
    const materials = [];
    let frameId = 0;

    camera.position.set(0.7, 1.0, 8.8);
    scene.add(studio);

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const ambient = new THREE.HemisphereLight(0xdffcff, 0x101723, 1.35);
    const key = new THREE.DirectionalLight(0xa7fff5, 3.2);
    const rim = new THREE.DirectionalLight(0x5d83ff, 2.1);
    const glow = new THREE.PointLight(0x28c5a6, 70, 16);
    key.position.set(4, 6, 5);
    rim.position.set(-6, 2, -3);
    glow.position.set(3.7, 0.2, 2.4);
    scene.add(ambient, key, rim, glow);

    function makeMaterial(options) {
      const material = new THREE.MeshStandardMaterial(options);
      materials.push(material);
      return material;
    }

    function makeGeometry(geometry) {
      geometries.push(geometry);
      return geometry;
    }

    const darkGlass = makeMaterial({
      color: 0x17202d,
      emissive: 0x07101a,
      roughness: 0.34,
      metalness: 0.62,
    });
    const blueGlass = makeMaterial({
      color: 0x246bfe,
      emissive: 0x071f58,
      emissiveIntensity: 0.6,
      roughness: 0.26,
      metalness: 0.42,
    });
    const mintGlow = makeMaterial({
      color: 0x28c5a6,
      emissive: 0x1fc5a7,
      emissiveIntensity: 1.25,
      roughness: 0.22,
      metalness: 0.34,
    });
    const coralGlow = makeMaterial({
      color: 0xff725e,
      emissive: 0xff422f,
      emissiveIntensity: 0.75,
      roughness: 0.42,
      metalness: 0.12,
    });
    const whiteMat = makeMaterial({
      color: 0xffffff,
      emissive: 0x9fb7ff,
      emissiveIntensity: 0.12,
      roughness: 0.24,
      metalness: 0.35,
    });
    const lineMat = makeMaterial({
      color: 0x93fff0,
      emissive: 0x28c5a6,
      emissiveIntensity: 1.45,
      roughness: 0.2,
      metalness: 0.12,
    });

    const baseGeometry = makeGeometry(new THREE.CylinderGeometry(2.3, 2.8, 0.32, 6, 1));
    const base = new THREE.Mesh(baseGeometry, darkGlass);
    base.position.set(3.65, -2.62, -0.4);
    base.rotation.y = Math.PI / 6;
    base.scale.set(1.45, 1, 0.85);
    studio.add(base);

    const grid = new THREE.GridHelper(13, 26, 0x28c5a6, 0x2a3748);
    grid.position.set(3.65, -2.4, -0.6);
    grid.rotation.x = Math.PI * 0.015;
    studio.add(grid);

    const logoGroup = new THREE.Group();
    logoGroup.position.set(3.45, -0.35, 0.4);
    studio.add(logoGroup);
    animated.push({ object: logoGroup, float: 0.4, speed: 0.72, spin: 0.16 });

    const barGeometry = makeGeometry(new THREE.BoxGeometry(0.34, 2.45, 0.42));
    const diagonalGeometry = makeGeometry(new THREE.BoxGeometry(0.32, 1.72, 0.42));
    [
      [-0.86, 0, 0, 0],
      [0.86, 0, 0, 0],
      [-0.34, 0.33, -0.62, 0.58],
      [0.34, 0.33, 0.62, -0.58],
    ].forEach(([x, y, rotZ, rotY], index) => {
      const mesh = new THREE.Mesh(index < 2 ? barGeometry : diagonalGeometry, index === 0 || index === 3 ? mintGlow : whiteMat);
      mesh.position.set(x, y, 0);
      mesh.rotation.z = rotZ;
      mesh.rotation.y = rotY;
      logoGroup.add(mesh);
    });

    const haloGeometry = makeGeometry(new THREE.TorusGeometry(1.6, 0.03, 12, 96));
    const halo = new THREE.Mesh(haloGeometry, lineMat);
    halo.position.set(0, 0, -0.05);
    halo.rotation.x = Math.PI / 2.55;
    logoGroup.add(halo);

    const cardGeometry = makeGeometry(new THREE.BoxGeometry(1.52, 0.92, 0.08));
    const lineGeometry = makeGeometry(new THREE.BoxGeometry(0.86, 0.035, 0.035));
    const smallLineGeometry = makeGeometry(new THREE.BoxGeometry(0.48, 0.035, 0.035));
    const cards = [
      { position: [1.52, 1.48, -0.65], rotation: [0.18, -0.34, 0.05], color: blueGlass, label: mintGlow },
      { position: [5.28, 0.95, -0.95], rotation: [-0.12, 0.38, -0.04], color: darkGlass, label: coralGlow },
      { position: [5.24, -1.35, -0.78], rotation: [0.12, 0.28, 0.04], color: darkGlass, label: mintGlow },
      { position: [2.0, -1.62, -0.35], rotation: [-0.16, -0.28, -0.08], color: darkGlass, label: blueGlass },
    ];

    cards.forEach((card, index) => {
      const cardGroup = new THREE.Group();
      cardGroup.position.set(...card.position);
      cardGroup.rotation.set(...card.rotation);
      studio.add(cardGroup);
      animated.push({ object: cardGroup, float: index + 1.2, speed: 0.42 + index * 0.08, spin: 0.035 });

      const panel = new THREE.Mesh(cardGeometry, card.color);
      cardGroup.add(panel);

      const accent = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.05), card.label);
      geometries.push(accent.geometry);
      accent.position.set(-0.55, 0.25, 0.08);
      cardGroup.add(accent);

      [0.12, -0.06, -0.24].forEach((y, row) => {
        const line = new THREE.Mesh(row === 2 ? smallLineGeometry : lineGeometry, row === 0 ? whiteMat : card.label);
        line.position.set(0.08, y, 0.08);
        line.scale.x = row === 1 ? 0.76 : 1;
        cardGroup.add(line);
      });
    });

    const curves = [
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(2.1, 1.25, -0.55),
        new THREE.Vector3(2.65, 0.58, 0.15),
        new THREE.Vector3(3.15, 0.1, 0.28),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(4.12, 0.16, 0.24),
        new THREE.Vector3(4.75, 0.36, -0.35),
        new THREE.Vector3(5.2, 0.84, -0.88),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(4.12, -0.7, 0.16),
        new THREE.Vector3(4.72, -1.05, -0.28),
        new THREE.Vector3(5.12, -1.34, -0.72),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(2.35, -1.38, -0.32),
        new THREE.Vector3(2.9, -0.85, 0.12),
        new THREE.Vector3(3.18, -0.42, 0.28),
      ]),
    ];

    const pulseGeometry = makeGeometry(new THREE.SphereGeometry(0.07, 18, 18));
    curves.forEach((curve, index) => {
      const tube = new THREE.Mesh(makeGeometry(new THREE.TubeGeometry(curve, 42, 0.012, 8, false)), lineMat);
      studio.add(tube);

      const pulse = new THREE.Mesh(pulseGeometry, index % 2 ? coralGlow : mintGlow);
      pulse.userData.curve = curve;
      pulse.userData.offset = index * 0.22;
      studio.add(pulse);
      animated.push({ object: pulse, pulse: true });
    });

    const orbGeometry = makeGeometry(new THREE.IcosahedronGeometry(0.22, 1));
    [
      [1.15, 0.2, -1.1, coralGlow],
      [5.9, 1.9, -1.9, mintGlow],
      [4.85, -2.1, -1.6, blueGlass],
      [2.35, 2.28, -1.7, whiteMat],
    ].forEach(([x, y, z, material], index) => {
      const orb = new THREE.Mesh(orbGeometry, material);
      orb.position.set(x, y, z);
      studio.add(orb);
      animated.push({ object: orb, float: index + 3.5, speed: 0.55 + index * 0.1, spin: 0.5 });
    });

    const particleGeometry = makeGeometry(new THREE.BufferGeometry());
    const particleCount = 190;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const color = new THREE.Color();
    for (let i = 0; i < particleCount; i += 1) {
      const i3 = i * 3;
      positions[i3] = 0.6 + Math.random() * 6.2;
      positions[i3 + 1] = -2.2 + Math.random() * 4.9;
      positions[i3 + 2] = -4.2 + Math.random() * 3.6;
      color.setHSL(0.48 + Math.random() * 0.14, 0.7, 0.55 + Math.random() * 0.25);
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;
    }
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const particleMaterial = new THREE.PointsMaterial({
      size: 0.035,
      transparent: true,
      opacity: 0.74,
      vertexColors: true,
      depthWrite: false,
    });
    materials.push(particleMaterial);
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    studio.add(particles);

    studio.position.set(0.35, 0.05, 0);

    function resizeScene() {
      const { clientWidth, clientHeight } = canvas;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(clientWidth, clientHeight, false);
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
    }

    function handlePointerMove(event) {
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
    }

    function animate() {
      const time = clock.getElapsedTime();
      studio.rotation.y += (pointer.x * 0.11 - studio.rotation.y) * 0.028;
      studio.rotation.x += (-pointer.y * 0.055 - studio.rotation.x) * 0.028;
      halo.rotation.z = time * 0.18;
      particles.rotation.y = time * 0.018;
      particles.rotation.x = Math.sin(time * 0.2) * 0.012;

      animated.forEach((item, index) => {
        if (item.pulse) {
          const point = item.object.userData.curve.getPoint((time * 0.18 + item.object.userData.offset) % 1);
          item.object.position.copy(point);
          item.object.scale.setScalar(0.88 + Math.sin(time * 3 + index) * 0.18);
          return;
        }

        item.object.position.y += Math.sin(time * item.speed + item.float) * 0.0019;
        item.object.rotation.y += 0.004 * item.spin;
        item.object.rotation.z += Math.sin(time * 0.3 + index) * 0.0008;
      });

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    }

    resizeScene();
    animate();
    window.addEventListener("resize", resizeScene);
    window.addEventListener("pointermove", handlePointerMove);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resizeScene);
      window.removeEventListener("pointermove", handlePointerMove);
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} id="mellowScene" aria-hidden="true" />;
}

function BrowserMock() {
  return (
    <div className="browser-mock" aria-hidden="true">
      <div className="mock-bar">
        <i />
        <i />
        <i />
      </div>
      <div className="mock-lines">
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

export default function App() {
  const [formNote, setFormNote] = useState(
    leadWebhookUrl
      ? `ส่งแล้วทีม Mellow จะได้รับ lead และมีอีเมลสำรองที่ ${leadEmail}`
      : `โหมดทดลอง: ยังไม่ได้ตั้งค่า Google Sheets / Airtable endpoint ระบบจะเปิดอีเมลถึง ${leadEmail} และเก็บ lead สำรองไว้ในเครื่องนี้`,
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const lead = createLeadPayload(new FormData(form));
    const message = formatLeadMessage(lead);

    setIsSubmitting(true);
    setFormNote("กำลังส่งข้อมูลให้ทีม Mellow...");

    try {
      const result = await sendLead(lead);
      await navigator.clipboard.writeText(message).catch(() => {});

      if (result.mode === "webhook") {
        setFormNote(`ส่งบรีฟเรียบร้อยแล้ว ทีม Mellow จะติดต่อกลับตามช่องทางที่ระบุ และคัดลอกข้อความไว้ให้แล้ว อีเมลรับงาน: ${leadEmail}`);
        form.reset();
      } else {
        openEmailDraft(lead);
        setFormNote(`ยังไม่ได้ตั้งค่า endpoint จึงเปิดอีเมลถึง ${leadEmail}, เก็บ lead สำรองไว้ใน browser นี้ และคัดลอกข้อความบรีฟให้แล้ว`);
      }
    } catch (error) {
      saveFallbackLead(lead);
      await navigator.clipboard.writeText(message).catch(() => {});
      openEmailDraft(lead);
      setFormNote(`ส่งเข้า endpoint ไม่สำเร็จ จึงเปิดอีเมลถึง ${leadEmail}, เก็บ lead สำรองไว้ใน browser นี้ และคัดลอกบรีฟให้แล้ว`);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <header className="topbar">
        <div className="container nav">
          <a className="brand" href="#top" aria-label="Mellow Code Team">
            <span className="brand-mark">M</span>
            <span>Mellow Code Team</span>
          </a>
          <nav className="nav-links" aria-label="เมนูหลัก">
            <a href="#services">บริการ</a>
            <a href="#packages">โปรเริ่มต้น</a>
            <a href="#portfolio">ผลงาน</a>
            <a href="#process">ขั้นตอน</a>
            <a href="#work">ตัวอย่างงาน</a>
            <a className="nav-cta" href="#brief">ส่งบรีฟงาน</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <MellowScene />
          <div className="container hero-content">
            <div>
              <p className="eyebrow">รับงานพัฒนาเว็บไซต์และระบบธุรกิจ</p>
              <h1>ทำไอเดียให้เป็นเว็บที่ใช้งานจริง ดูดี และดูแลง่าย</h1>
              <p className="hero-copy">
                Mellow รับออกแบบและพัฒนาเว็บไซต์ แอปภายใน ระบบจอง ระบบหลังบ้าน และ automation สำหรับทีมที่อยากให้ซอฟต์แวร์ช่วยงานจริง
              </p>
              <div className="actions">
                <a className="btn btn-primary" href="#brief">เริ่มคุยโปรเจกต์</a>
                <a className="btn btn-secondary" href="#services">ดูบริการที่รับทำ</a>
              </div>
            </div>

            <aside className="hero-panel" aria-label="ภาพรวมการรับงาน">
              <div className="panel-title">
                <span>Project Desk</span>
                <span className="status">เปิดรับงาน</span>
              </div>
              <div className="metric-row">
                <div className="metric">
                  <strong>7-14</strong>
                  <span>วันสำหรับหน้าเว็บเริ่มต้น</span>
                </div>
                <div className="metric">
                  <strong>1:1</strong>
                  <span>คุยตรงกับทีมทำงาน</span>
                </div>
              </div>
              <div className="timeline">
                <div className="timeline-item">
                  <span className="dot" aria-hidden="true" />
                  <div><strong>รับบรีฟ</strong><br /><span>เข้าใจเป้าหมาย งานที่ต้องใช้ และงบประมาณ</span></div>
                </div>
                <div className="timeline-item">
                  <span className="dot" aria-hidden="true" />
                  <div><strong>ออกแบบทางออก</strong><br /><span>วางโครงหน้า ระบบ และขอบเขตงานที่ชัดเจน</span></div>
                </div>
                <div className="timeline-item">
                  <span className="dot" aria-hidden="true" />
                  <div><strong>ส่งมอบพร้อมใช้</strong><br /><span>ทดสอบ ปรับแก้ และเตรียมให้ดูแลต่อได้</span></div>
                </div>
              </div>
            </aside>
          </div>
          <div className="next-peek">เลื่อนลงเพื่อดูบริการ</div>
        </section>

        <section className="services" id="services">
          <div className="container">
            <div className="section-head">
              <h2>รับงานตั้งแต่เว็บโปรไฟล์เล็ก ๆ ไปจนถึงระบบที่ทีมใช้ทุกวัน</h2>
              <p>เลือกทำเฉพาะส่วนที่จำเป็นก่อน แล้วค่อยต่อยอดเมื่อธุรกิจเริ่มเห็นผลจริง</p>
            </div>

            <div className="service-grid">
              {services.map((service) => (
                <article className="card" key={service.title}>
                  <div className="icon">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="packages" id="packages">
          <div className="container">
            <div className="section-head">
              <h2>เลือกโปรเริ่มต้นง่าย ๆ ตามเป้าหมายของธุรกิจ</h2>
              <p>ราคานี้เป็นกรอบตั้งต้นสำหรับคุยงานจริง ขอบเขตสุดท้ายจะสรุปหลังดูรายละเอียดและความเร่งของโปรเจกต์</p>
            </div>

            <div className="package-grid">
              {packages.map((pack) => (
                <article className={`package-card ${pack.featured ? "featured" : ""}`} key={pack.name}>
                  {pack.featured ? <span className="badge">แนะนำ</span> : null}
                  <h3>{pack.name}</h3>
                  <p className="package-fit">{pack.fit}</p>
                  <div className="package-meta">
                    <strong>{pack.price}</strong>
                    <span>{pack.timeline}</span>
                  </div>
                  <ul>
                    {pack.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <a className="package-link" href="#brief">ขอประเมินโปรนี้</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="portfolio" id="portfolio">
          <div className="container">
            <div className="section-head">
              <h2>ผลงานที่ทำไว้แล้ว ใช้เป็นภาพอ้างอิงก่อนเริ่มคุยงานได้</h2>
              <p>ตัวอย่าง product จริงช่วยให้คุยเรื่องขอบเขต ฟีเจอร์ และคุณภาพงานได้ชัดขึ้นตั้งแต่ต้น</p>
            </div>

            <div className="portfolio-grid">
              {portfolioItems.map((item) => (
                <article className="portfolio-card" key={item.name}>
                  <div className="portfolio-visual" aria-hidden="true">
                    <div className="paymap-mock">
                      <div className="paymap-sidebar">
                        <i />
                        <i />
                        <i />
                      </div>
                      <div className="paymap-main">
                        <span />
                        <strong />
                        <div className="paymap-chart">
                          <i />
                          <i />
                          <i />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="portfolio-body">
                    <span className="tag">{item.type}</span>
                    <h3>{item.name}</h3>
                    <h4>{item.headline}</h4>
                    <p>{item.summary}</p>
                    <ul>
                      {item.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                    <a className="portfolio-link" href={item.url} target="_blank" rel="noreferrer">
                      ดูงานจริง
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="examples">
          <div className="container">
            <div className="section-head">
              <h2>ตัวอย่างงานแบบเห็นภาพ ไม่ต้องรู้ศัพท์เทคนิคก็เริ่มคุยได้</h2>
              <p>ถ้าปัญหาของคุณคล้ายตัวอย่างเหล่านี้ Mellow ช่วยออกแบบวิธีทำให้ง่ายขึ้นได้</p>
            </div>

            <div className="example-grid">
              {examples.map((example) => (
                <article className="example-card" key={example.business}>
                  <span className="tag">{example.business}</span>
                  <h3>{example.problem}</h3>
                  <p>{example.solution}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="process">
          <div className="container">
            <div className="section-head">
              <h2>ทำงานเป็นขั้น ไม่ปล่อยให้งานคลุมเครือ</h2>
              <p>ทุกโปรเจกต์เริ่มจากการเข้าใจปัญหาก่อนเลือกเทคโนโลยี เพื่อให้สิ่งที่สร้างตอบโจทย์จริง</p>
            </div>

            <div className="process-list">
              {processSteps.map(([title, text], index) => (
                <article className="process-step" key={title}>
                  <span className="step-number">{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="work" id="work">
          <div className="container">
            <div className="section-head">
              <h2>ประเภทงานที่ Mellow ทำได้ดี</h2>
              <p>ถ้างานของคุณอยู่ใกล้เคียงกับตัวอย่างเหล่านี้ ส่งบรีฟมาได้เลย</p>
            </div>

            <div className="work-grid">
              {workItems.map((item) => (
                <article className="work-card" key={item.title}>
                  <div className="work-visual">
                    <BrowserMock />
                  </div>
                  <div className="work-body">
                    <span className="tag">{item.tag}</span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="brief" id="brief">
          <div className="container brief-grid">
            <div>
              <p className="eyebrow">ส่งรายละเอียดงาน</p>
              <h2>เล่าโปรเจกต์ของคุณให้ Mellow ฟัง</h2>
              <p>ใส่ข้อมูลเท่าที่มีได้เลย ทีมจะใช้ข้อมูลนี้ประเมินแนวทางเบื้องต้นและเตรียมคำถามให้คุยต่อได้ไวขึ้น</p>
              <ul>
                <li>ส่งเข้า Google Sheets หรือ Airtable ได้ผ่าน webhook</li>
                <li>มีอีเมลรับงานสำรองที่ {leadEmail}</li>
                <li>ทีมติดต่อกลับตามช่องทางที่คุณเลือก</li>
                <li>ถ้ามีตัวอย่างเว็บหรือไฟล์บรีฟ ใส่ลิงก์ไว้ในช่องรายละเอียดได้เลย</li>
              </ul>
            </div>

            <form className="brief-form" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="name">ชื่อผู้ติดต่อ</label>
                <input id="name" name="name" type="text" placeholder="เช่น คุณมิว" required />
              </div>
              <div className="field">
                <label htmlFor="contactMethod">อยากให้ติดต่อกลับทางไหน</label>
                <select id="contactMethod" name="contactMethod">
                  <option>อีเมล</option>
                  <option>โทรศัพท์</option>
                  <option>Facebook Page</option>
                  <option>Instagram</option>
                  <option>Discord</option>
                  <option>ช่องทางอื่นที่ระบุไว้</option>
                </select>
              </div>
              <div className="field full">
                <label htmlFor="contact">ข้อมูลติดต่อ</label>
                <input id="contact" name="contact" type="text" placeholder="เช่น hello@example.com / 08x-xxx-xxxx / ชื่อเพจ / Discord username" required />
              </div>
              <div className="field">
                <label htmlFor="projectType">ประเภทงาน</label>
                <select id="projectType" name="projectType">
                  <option>เว็บไซต์ / Landing Page</option>
                  <option>เว็บแอป / ระบบหลังบ้าน</option>
                  <option>ระบบจอง / รับออเดอร์</option>
                  <option>ปรับปรุงเว็บเดิม</option>
                  <option>AI / Automation</option>
                  <option>โปรเริ่มขายออนไลน์</option>
                  <option>โปรธุรกิจดูน่าเชื่อถือ</option>
                  <option>โปรระบบช่วยทีมทำงาน</option>
                  <option>โปร Automation รายเดือน</option>
                  <option>ยังไม่แน่ใจ</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="budget">งบประมาณโดยประมาณ</label>
                <select id="budget" name="budget">
                  <option>ยังไม่กำหนด</option>
                  <option>ต่ำกว่า 20,000 บาท</option>
                  <option>20,000 - 50,000 บาท</option>
                  <option>50,000 - 100,000 บาท</option>
                  <option>100,000 บาทขึ้นไป</option>
                </select>
              </div>
              <div className="field full">
                <label htmlFor="details">รายละเอียดงาน</label>
                <textarea id="details" name="details" placeholder="อยากทำอะไร ใครเป็นผู้ใช้ ต้องการเสร็จเมื่อไร มีเว็บตัวอย่างไหม" required />
              </div>
              <button className="btn btn-primary field full" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "กำลังส่งบรีฟ..." : "ส่งบรีฟให้ทีม Mellow"}
              </button>
              <p className="form-note">{formNote}</p>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <strong>Mellow Code Team</strong>
          <span>รับทำเว็บ แอป ระบบธุรกิจ และ automation</span>
        </div>
      </footer>
    </>
  );
}
