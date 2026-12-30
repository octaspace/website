"use client";

import { useTr } from "@/components/site/ai-t";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "meshoptimizer";

// An animated mesh that starts as wireframe and then has its texture painted on, feet first.
export default function OctaTrex() {
  const label = useTr();
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return; // No WebGL: leave the panel empty.
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.localClippingEnabled = true;
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block";
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(28, 1, 0.01, 100);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x33113f, 2.2));
    const key = new THREE.DirectionalLight(0xffffff, 2.4);
    key.position.set(3, 4, 5);
    const rim = new THREE.DirectionalLight(0xe100e1, 4);
    rim.position.set(-4, 2, -3);
    scene.add(key, rim);

    // Texture shows below `below`, wireframe above `above`.
    const below = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);
    const above = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const wire = new THREE.MeshBasicMaterial({ color: 0xc98cff, wireframe: true, transparent: true, opacity: 0.4, clippingPlanes: [above] });
    const clock = new THREE.Clock();
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pivot = new THREE.Group();
    scene.add(pivot);
    let mixer: THREE.AnimationMixer | undefined;
    const size = new THREE.Vector3();
    const box = new THREE.Box3();
    const center = new THREE.Vector3();
    let posed: ((out: THREE.Box3) => THREE.Box3) | undefined;
    let elapsed = 0, frame = 0, visible = true, gone = false;

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    loader.load("/inference/trex.glb", (gltf) => {
      if (gone) return;
      const meshes: THREE.SkinnedMesh[] = [];
      gltf.scene.traverse((o) => { if ((o as THREE.SkinnedMesh).isSkinnedMesh) meshes.push(o as THREE.SkinnedMesh); });
      for (const mesh of meshes) {
        mesh.frustumCulled = false;
        (mesh.material as THREE.Material).clippingPlanes = [below];
        const lines = new THREE.SkinnedMesh(mesh.geometry, wire);
        lines.bind(mesh.skeleton, mesh.bindMatrix);
        lines.position.copy(mesh.position);
        lines.quaternion.copy(mesh.quaternion);
        lines.scale.copy(mesh.scale);
        lines.frustumCulled = false;
        mesh.parent!.add(lines);
      }
      mixer = new THREE.AnimationMixer(gltf.scene);
      const clip = gltf.animations[0];
      if (clip) mixer.clipAction(clip).play();
      // The animation walks the body around, so measure single poses and follow the body below.
      const model = gltf.scene;
      posed = (out) => {
        model.updateMatrixWorld(true);
        const inverse = model.matrixWorld.clone().invert();
        out.makeEmpty();
        for (const mesh of meshes) {
          mesh.skeleton.update();
          mesh.computeBoundingBox();
          out.union(mesh.boundingBox!.clone().applyMatrix4(mesh.matrixWorld).applyMatrix4(inverse));
        }
        return out;
      };
      for (let i = 0; i < 12; i++) {
        mixer.setTime(((clip?.duration ?? 0) * i) / 12);
        size.max(posed(box).getSize(new THREE.Vector3()));
      }
      mixer.setTime(0);
      posed(box).getCenter(model.position).negate();
      pivot.add(gltf.scene);
    });

    const watch = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    watch.observe(el);

    const draw = () => {
      frame = requestAnimationFrame(draw);
      const dt = Math.min(clock.getDelta(), 0.05);
      const w = el.clientWidth, h = el.clientHeight;
      if (!visible || !w || !h || !mixer) return;
      if (renderer.domElement.width !== Math.floor(w * renderer.getPixelRatio()) || camera.aspect !== w / h) {
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
      if (!still && posed) {
        elapsed += dt;
        mixer.update(dt);
        // Ease the body back to the middle as it moves.
        const model = pivot.children[0];
        posed(box).getCenter(center).negate();
        model.position.lerp(center, 1 - Math.exp(-dt * 12));
      }
      // Fit the side profile, whatever the panel's shape.
      const tan = Math.tan((camera.fov * Math.PI) / 360);
      const distance = Math.max(size.y / 2 / tan, size.z / 2 / (tan * camera.aspect)) * 0.9;
      camera.position.set(0, 0, distance + size.x * 0.4);
      camera.lookAt(0, 0, 0);
      pivot.rotation.y = -1.25 + Math.sin(elapsed * 0.5) * 0.3;
      // Loop: 2.6 s of bare mesh, 1.8 s painting on, 4 s textured, 1.2 s peeling back.
      const t = elapsed % 9.6;
      const k = still ? 1 : t < 8.4 ? Math.min(1, Math.max(0, (t - 2.6) / 1.8)) : 1 - (t - 8.4) / 1.2;
      const level = -size.y * 0.7 + k * size.y * 1.5;
      below.constant = level;
      above.constant = -level;
      renderer.render(scene, camera);
    };
    draw();

    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      watch.disconnect();
      scene.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (!mesh.isMesh) return;
        mesh.geometry.dispose();
        const material = mesh.material as THREE.MeshStandardMaterial;
        material.map?.dispose();
        material.dispose();
      });
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} role="img" aria-label={label("A T-rex 3D mesh being textured")} className="size-full" />;
}
