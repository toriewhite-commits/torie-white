import { useEffect, useRef } from "react";
import * as THREE from "three";

export function Scene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x0a0908, 4.5, 13);

    const camera = new THREE.PerspectiveCamera(
      42,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100,
    );
    camera.position.z = 6.5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const outerGeom = new THREE.IcosahedronGeometry(1.9, 1);
    const outerEdges = new THREE.EdgesGeometry(outerGeom);
    const outerWire = new THREE.LineSegments(
      outerEdges,
      new THREE.LineBasicMaterial({
        color: 0xe8e4dc,
        transparent: true,
        opacity: 0.55,
      }),
    );
    group.add(outerWire);

    const innerGeom = new THREE.IcosahedronGeometry(0.95, 0);
    const inner = new THREE.Mesh(
      innerGeom,
      new THREE.MeshBasicMaterial({
        color: 0xc2410c,
        wireframe: true,
        transparent: true,
        opacity: 0.45,
      }),
    );
    group.add(inner);

    const particleCount = 700;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 3 + Math.random() * 3.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const pGeom = new THREE.BufferGeometry();
    pGeom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
      pGeom,
      new THREE.PointsMaterial({
        color: 0xe8e4dc,
        size: 0.014,
        transparent: true,
        opacity: 0.65,
        sizeAttenuation: true,
      }),
    );
    scene.add(particles);

    const mouse = { x: 0, y: 0 };
    const onMouse = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", onMouse);

    let frame = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      const t = clock.getElapsedTime();
      outerWire.rotation.x = t * 0.12;
      outerWire.rotation.y = t * 0.18;
      inner.rotation.x = -t * 0.22;
      inner.rotation.y = -t * 0.28;
      inner.rotation.z = t * 0.1;
      particles.rotation.y = t * 0.03;

      camera.position.x += (mouse.x * 0.6 - camera.position.x) * 0.04;
      camera.position.y += (-mouse.y * 0.35 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };
    animate();

    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("resize", onResize);
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();
      outerGeom.dispose();
      outerEdges.dispose();
      innerGeom.dispose();
      pGeom.dispose();
    };
  }, []);

  return <div ref={mountRef} className="hero__canvas" />;
}
