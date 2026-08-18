/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import * as POSTPROCESSING from "postprocessing";
import styles from "./NebulaBackground.module.css";

export const NebulaBackground = ({
  className, width, height, opacity,
  transparent, stars, smoke,
  thickness = 30,
  style = {},
  colorSet = [
    {
      color: 0x5deeaf,
      pos: [-200, 300, 100],
      intensity: 35,
    },
    {
      color: 0x9DB8A0,
      pos: [200, 200, 200],
      intensity: 45,
    },
    {
      color: 0xE6D98C,
      pos: [0, 400, 300],
      intensity: 25,
    },
  ],
  colorSmokes = [
    new THREE.Color("#5deeaf"), // xanh rêu dịu (base)
    new THREE.Color("#9DB8A0"), // xanh ngọc sương
    new THREE.Color("#E6D98C"), // vàng champagne
  ]
}
  : {
    className?: string;
    width?: number;
    height?: number;
    opacity?: number;
    colorSet?: any[];
    transparent?: boolean;
    stars?: string;
    smoke?: string;
    colorSmokes?: THREE.Color[];
    thickness?: number;
    style?: React.CSSProperties;
  }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mountNode = mountRef.current;
    if (!mountNode) return;

    /* =====================
      BASIC SETUP
    ===================== */
    const scene = new THREE.Scene();
    scene.fog = transparent ? null : new THREE.FogExp2(0x0f2b1f, 0.0009);

    const camera = new THREE.PerspectiveCamera(
      60,
      (width || window.innerWidth) / (height || window.innerHeight),
      1,
      1000
    );
    camera.position.z = 1;
    camera.rotation.set(1.16, -0.12, 0.27);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
    });
    renderer.autoClear = false;
    renderer.setSize(width || window.innerWidth, height || window.innerHeight);
    if (transparent) {
      renderer.setClearColor(0x000000, 0)
    } else if (scene.fog) {
      renderer.setClearColor(scene.fog.color, opacity || 0.0001);
    }

    mountNode.appendChild(renderer.domElement);

    /* =====================
      POST PROCESSING
    ===================== */
    const composer = new POSTPROCESSING.EffectComposer(renderer);
    const renderPass = new POSTPROCESSING.RenderPass(scene, camera);
    if (transparent) {
      renderPass.clear = false;
    }
    composer.addPass(renderPass);


    /* =====================
      LIGHTS
    ===================== */
    scene.add(new THREE.AmbientLight(0x555555));

    const dirLight = new THREE.DirectionalLight(0xff8c19);
    dirLight.position.set(0, 0, 1);
    scene.add(dirLight);

    const lights: {
      color: number;
      pos: [number, number, number];
      intensity: number;
    }[] = colorSet;

    lights.forEach((l: {
      pos: [number, number, number];
    } & any) => {
      const light = new THREE.PointLight(l.color, 50, 450, 1.7);
      light.position.set(...(l.pos as [number, number, number]));
      scene.add(light);
    });

    /* =====================
      CLOUD PARTICLES
    ===================== */
    const cloudParticles: THREE.Mesh[] = [];
    const loader = new THREE.TextureLoader();

    if (smoke) {
      loader.load(
        smoke,
        texture => {
          const geo = new THREE.PlaneGeometry(width ? width / 10 : 200, height ? height / 10 : 200);
          const mat = new THREE.MeshBasicMaterial({
            map: texture,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
            color: 0x00FF00,
          });

          for (let i = 0; i < thickness; i++) {
            const cloud = new THREE.Mesh(geo, mat.clone());

            cloud.position.set(
              Math.random() * 200,
              200,
              Math.random() * 200 - 100
            );

            cloud.rotation.set(1.16, -0.12, Math.random() * Math.PI * 2);

            // 🔑 pha màu ngẫu nhiên nhưng mượt
            const t = Math.random();
            const mixedColor = colorSmokes.reduce((prev, curr) => prev.clone().lerp(curr, t), colorSmokes[0].clone());
            (cloud.material as unknown as THREE.MeshLambertMaterial).color = mixedColor;

            (cloud.material as unknown as THREE.MeshLambertMaterial).opacity = 0.22;

            cloudParticles.push(cloud);
            scene.add(cloud);
          }
        }
      );
    }


    /* =====================
      STARS + BLOOM
    ===================== */
    if (stars) {
      loader.load(
        stars,
        texture => {
          const blend = transparent
            ? POSTPROCESSING.BlendFunction.SCREEN
            : POSTPROCESSING.BlendFunction.COLOR_DODGE;
          const textureEffect = new POSTPROCESSING.TextureEffect({
            blendFunction: blend,
            texture,
          });
          textureEffect.blendMode.opacity.value = 0.01;

          const bloom = new POSTPROCESSING.BloomEffect({
            blendFunction: blend,
            kernelSize: POSTPROCESSING.KernelSize.SMALL,
            luminanceThreshold: 0.3,
            luminanceSmoothing: 0.75,
          });
          bloom.blendMode.opacity.value = transparent ? 0.7 : 1.5;

          const pass = new POSTPROCESSING.EffectPass(
            camera,
            bloom,
            textureEffect
          );
          pass.renderToScreen = true;
          composer.addPass(pass);
        }
      );
    }

    /* =====================
      ANIMATION LOOP
    ===================== */
    let frameId: number;

    let firstFrame = true;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      cloudParticles.forEach(c => (c.rotation.z -= 0.002)); // 👈 quay chậm hơn
      composer.render(0.1);

      if (firstFrame) {
        firstFrame = false;
        mountNode.classList.add("is-visible");
      }
    };

    animate();

    /* =====================
      RESIZE
    ===================== */
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    /* =====================
      CLEANUP
    ===================== */
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === mountNode) {
        mountNode.removeChild(renderer.domElement);
      }
    };
  }, [width, height, opacity, colorSet, transparent, smoke, stars, colorSmokes, thickness]);

  return (
    <div
      ref={mountRef}
      className={`${styles.nebulaCanvas} ${className || ""}`}
      style={style}
    />
  );
};
