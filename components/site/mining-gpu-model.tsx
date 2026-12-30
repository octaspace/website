"use client";

import { useTr } from "@/components/site/ai-t";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "meshoptimizer";

// Resting pose in radians: top edge tipped toward the viewer, card turned a little.
const TILT_X = 0.34;
const TILT_Y = -0.48;
const TILT_Z = 0.07;

/** Animated GPU model used in the mining hero illustration. */
export default function MiningGpuModel({
  src = "/mining/GPU_mobile.glb",
  autoOrient = false,
  zoom = 1,
}: {
  src?: string;
  /** Lay an unfamiliar model flat: longest side across, thinnest side toward the camera. */
  autoOrient?: boolean;
  /** Above 1 draws the model larger inside the same box. */
  zoom?: number;
}) {
  const label = useTr();
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let disposed = false;
    let frameId = 0;
    let mixer: THREE.AnimationMixer | undefined;
    let model: THREE.Group | undefined;
    let resizeObserver: ResizeObserver | undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 2, 0.1, 1000);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });

    // 2x keeps the thin edges from shimmering as the card moves.
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.localClippingEnabled = true;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);
    renderer.sortObjects = true;
    renderer.domElement.setAttribute("aria-hidden", "true");
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    host.appendChild(renderer.domElement);

    const resize = () => {
      if (disposed) return;

      const width = Math.max(host.clientWidth, 1);
      const height = Math.max(host.clientHeight, 1);

      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    resize();

    const readCssColor = (cssColor: string, fallback: number) => {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 1;

      const context = canvas.getContext("2d");
      if (!context) return new THREE.Color(fallback);

      context.clearRect(0, 0, 1, 1);
      context.fillStyle = "#000000";
      context.fillStyle = cssColor.trim() || "#000000";
      context.fillRect(0, 0, 1, 1);

      const pixel = context.getImageData(0, 0, 1, 1).data;
      if (pixel[3] === 0) return new THREE.Color(fallback);

      return new THREE.Color(
        pixel[0] / 255,
        pixel[1] / 255,
        pixel[2] / 255,
      );
    };

    // Read the colour the page actually renders here (the host has text-brand).
    // The brand override is not on <html>, which still holds the template default.
    const accentColor = readCssColor(getComputedStyle(host).color, 0xd100d1);
    const edgeColor = accentColor.clone();
    const fillColor = accentColor.clone().multiplyScalar(0.025);

    const disposables: Array<{ dispose: () => void }> = [];

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // The card sits in a rig, so tilting it leaves the model's own transform alone.
    const rig = new THREE.Group();
    rig.rotation.set(TILT_X, TILT_Y, TILT_Z);
    scene.add(rig);

    // Scan-in: only what is left of this plane is drawn.
    const scan = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 1e6);
    let reach = 0;
    let loadedAt = 0;

    // The card leans toward the pointer.
    const pointer = { x: 0, y: 0 };
    const onPointerMove = (event: PointerEvent) => {
      const box = host.getBoundingClientRect();
      pointer.x = THREE.MathUtils.clamp((event.clientX - box.left - box.width / 2) / window.innerWidth, -0.5, 0.5);
      pointer.y = THREE.MathUtils.clamp((event.clientY - box.top - box.height / 2) / window.innerHeight, -0.5, 0.5);
    };
    if (!still) window.addEventListener("pointermove", onPointerMove, { passive: true });

    // No drawing while the hero is scrolled out of view.
    let visible = true;
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    viewObserver.observe(host);

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);

    loader.load(
      src,
      (gltf) => {
        if (disposed) {
          gltf.scene.traverse((object) => {
            const mesh = object as THREE.Mesh;
            if (mesh.isMesh) {
              mesh.geometry?.dispose();
              const materials = Array.isArray(mesh.material)
                ? mesh.material
                : [mesh.material];
              materials.forEach((material) => material?.dispose());
            }
          });
          return;
        }

        model = new THREE.Group();
        model.scale.setScalar(1.18);
        if (autoOrient) {
          const s = new THREE.Box3().setFromObject(gltf.scene).getSize(new THREE.Vector3()).toArray();
          const [thin, mid, long] = [0, 1, 2].sort((a, b) => s[a] - s[b]);
          const axis = (i: number) => new THREE.Vector3().setComponent(i, 1);
          const x = axis(long);
          const y = axis(mid);
          const z = axis(thin);
          // Keep a right-handed basis so the model is never mirrored.
          if (x.clone().cross(y).dot(z) < 0) z.negate();
          model.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z).invert());
        } else {
          model.rotation.z = Math.PI;
        }
        model.add(gltf.scene);

        const meshes: THREE.Mesh[] = [];
        gltf.scene.traverse((object) => {
          const mesh = object as THREE.Mesh;
          if (mesh.isMesh && mesh.geometry) {
            meshes.push(mesh);
          }
        });

        const totalTris = meshes.reduce((sum, mesh) => {
          const idx = mesh.geometry.getIndex();
          const pos = mesh.geometry.getAttribute("position");
          return sum + (idx ? idx.count / 3 : pos ? pos.count / 3 : 0);
        }, 0);

        const isVeryDense = totalTris > 40000;
        const edgeThreshold = isVeryDense ? 48 : 32;
        const edgeOpacity = isVeryDense ? 0.8 : 0.9;

        for (const mesh of meshes) {
          const oldMaterials = Array.isArray(mesh.material)
            ? mesh.material
            : [mesh.material];
          oldMaterials.forEach((material) => material?.dispose());

          const shellMat = new THREE.MeshBasicMaterial({
            color: fillColor,
            transparent: true,
            opacity: 0.86,
            clippingPlanes: [scan],
            depthWrite: true,
            side: THREE.DoubleSide,
            polygonOffset: true,
            polygonOffsetFactor: 1,
            polygonOffsetUnits: 1,
          });
          disposables.push(shellMat);

          mesh.material = shellMat;
          mesh.renderOrder = 1;

          const edges = new THREE.EdgesGeometry(mesh.geometry, edgeThreshold);
          const edgeMat = new THREE.LineBasicMaterial({
            color: edgeColor,
            transparent: true,
            opacity: edgeOpacity,
            depthWrite: false,
            depthTest: true,
            clippingPlanes: [scan],
          });
          disposables.push(edges, edgeMat);

          const edgeLines = new THREE.LineSegments(edges, edgeMat);
          edgeLines.renderOrder = 2;
          edgeLines.name = `${mesh.name || "gpu"}-edges`;
          mesh.add(edgeLines);

        }

        const bounds = new THREE.Box3().setFromObject(model);
        const center = bounds.getCenter(new THREE.Vector3());
        const size = bounds.getSize(new THREE.Vector3());

        const sphere = new THREE.Sphere();
        bounds.getBoundingSphere(sphere);
        const radius = Math.max(sphere.radius, 0.001);

        model.position.sub(center);
        rig.add(model);
        reach = radius * 1.1;
        if (!still) scan.constant = -reach;

        // Pull the camera slightly closer so the card fills the viewport cleanly.
        const fovRad = THREE.MathUtils.degToRad(camera.fov / 2);
        const distance = Math.max(
          (radius / Math.sin(fovRad)) * 0.74,
          size.x * 0.92,
        );

        camera.position.set(0, 0, distance / zoom);
        camera.near = Math.max(distance / 100, 0.01);
        camera.far = distance * 100;
        camera.lookAt(0, 0, 0);
        camera.updateProjectionMatrix();

        if (gltf.animations.length > 0 && !still) {
          mixer = new THREE.AnimationMixer(gltf.scene);
          gltf.animations.forEach((clip) => {
            mixer?.clipAction(clip).play();
          });
        }
      },
      undefined,
      (error) => {
        console.error("Unable to load the mining GPU model:", error);
      },
    );

    const clock = new THREE.Clock();
    let time = 0;
    const animate = () => {
      if (disposed) return;

      frameId = window.requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.05);
      if (!visible) return;

      time += delta;
      mixer?.update(delta);

      if (model && !still) {
        loadedAt ||= time;
        const t = Math.min((time - loadedAt) / 1.6, 1);
        scan.constant = t < 1 ? THREE.MathUtils.lerp(-reach, reach, t * t * (3 - 2 * t)) : 1e6;

        const ease = 1 - Math.exp(-delta * 4);
        rig.rotation.x += (TILT_X + pointer.y * 0.35 - rig.rotation.x) * ease;
        rig.rotation.y += (TILT_Y + pointer.x * 0.7 + Math.sin(time * 0.5) * 0.12 - rig.rotation.y) * ease;
        rig.position.y = Math.sin(time * 0.9) * reach * 0.03;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      resizeObserver?.disconnect();
      viewObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      mixer?.stopAllAction();

      disposables.forEach((disposable) => disposable.dispose());

      model?.traverse((object) => {
        const mesh = object as THREE.Mesh;
        if (mesh.isMesh) {
          mesh.geometry?.dispose();
        }
      });

      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [src, autoOrient, zoom]);

  return (
    <div
      ref={hostRef}
      className="text-brand h-full w-full"
      role="img"
      aria-label={label("Animated 3D graphics card with rotating fans")}
    />
  );
}