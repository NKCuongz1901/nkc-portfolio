"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, extend, useFrame, useThree, type ThreeElement, type ThreeEvent } from "@react-three/fiber";
import { Environment, Lightformer, useGLTF, useTexture } from "@react-three/drei";
import { BallCollider, CuboidCollider, Physics, RigidBody, useRopeJoint, useSphericalJoint, type RapierRigidBody, type RigidBodyProps } from "@react-three/rapier";
import { MeshLineGeometry, MeshLineMaterial } from "meshline";
import * as THREE from "three";

extend({ MeshLineGeometry, MeshLineMaterial });
declare module "@react-three/fiber" {
  interface ThreeElements {
    meshLineGeometry: ThreeElement<typeof MeshLineGeometry>;
    meshLineMaterial: ThreeElement<typeof MeshLineMaterial>;
  }
}

interface LanyardProps {
  active: boolean;
  mobile: boolean;
  onReady: () => void;
  onError: () => void;
}

function SceneStatus({ onReady, onError }: Pick<LanyardProps, "onReady" | "onError">) {
  const gl = useThree((state) => state.gl);
  useEffect(() => {
    onReady();
    const canvas = gl.domElement;
    canvas.addEventListener("webglcontextlost", onError);
    return () => canvas.removeEventListener("webglcontextlost", onError);
  }, [gl, onReady, onError]);
  return null;
}

export default function Lanyard({ active, mobile, onReady, onError }: LanyardProps) {
  return (
    <div className="lanyard-canvas" aria-hidden="true" style={{ pointerEvents: mobile ? "none" : "auto" }}>
      <Canvas camera={{ position: [0, 0, mobile ? 22 : 20], fov: 26 }} dpr={mobile ? 1 : [1, 1.5]} frameloop={active ? "always" : "demand"} gl={{ alpha: true, antialias: !mobile, powerPreference: "low-power" }} fallback={<span>Khac Cuong — Software engineer</span>}>
        <Suspense fallback={null}>
          <ambientLight intensity={Math.PI} />
          <Physics gravity={[0, -30, 0]} timeStep={1 / 60} paused={!active}>
            <Band active={active} mobile={mobile} />
          </Physics>
          <Environment resolution={mobile ? 128 : 256}>
            <Lightformer intensity={2} color="white" position={[0, -1, 5]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
            <Lightformer intensity={3} color="white" position={[-1, -1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
            <Lightformer intensity={3} color="#b9ffd8" position={[1, 1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
            <Lightformer intensity={8} color="white" position={[-10, 0, 14]} rotation={[0, Math.PI / 2, Math.PI / 3]} scale={[100, 10, 1]} />
          </Environment>
          <SceneStatus onReady={onReady} onError={onError} />
        </Suspense>
      </Canvas>
    </div>
  );
}

function Band({ active, mobile }: Pick<LanyardProps, "active" | "mobile">) {
  const band = useRef<THREE.Mesh<MeshLineGeometry>>(null!);
  const fixed = useRef<RapierRigidBody>(null!);
  const j1 = useRef<RapierRigidBody>(null!);
  const j2 = useRef<RapierRigidBody>(null!);
  const j3 = useRef<RapierRigidBody>(null!);
  const card = useRef<RapierRigidBody>(null!);
  const gl = useThree((state) => state.gl);
  const size = useThree((state) => state.size);
  const lineOptions = useMemo(() => ({ resolution: new THREE.Vector2(size.width, size.height) }), [size.width, size.height]);
  const { nodes, materials } = useGLTF("/assets/lanyard/card.glb") as unknown as {
    nodes: Record<"card" | "clip" | "clamp", THREE.Mesh>;
    materials: { base: THREE.MeshStandardMaterial; metal: THREE.MeshStandardMaterial };
  };
  const texture = useTexture("/assets/lanyard/lanyard.png");
  const [dragged, setDragged] = useState<THREE.Vector3 | null>(null);
  const [hovered, setHovered] = useState(false);
  const { vec, dir, curve, smooth1, smooth2 } = useMemo(() => ({
    vec: new THREE.Vector3(), dir: new THREE.Vector3(), smooth1: new THREE.Vector3(), smooth2: new THREE.Vector3(),
    curve: new THREE.CatmullRomCurve3(Array.from({ length: 4 }, () => new THREE.Vector3()), false, "chordal"),
  }), []);
  const initialized = useRef(false);
  const segmentProps: RigidBodyProps = { type: "dynamic", canSleep: true, colliders: false, angularDamping: 4, linearDamping: 4 };

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 1]);
  useSphericalJoint(j3, card, [[0, 0, 0], [0, 1.45, 0]]);

  useEffect(() => { texture.wrapS = texture.wrapT = THREE.RepeatWrapping; texture.needsUpdate = true; }, [texture]);
  useEffect(() => {
    gl.domElement.style.cursor = !mobile && active && hovered ? (dragged ? "grabbing" : "grab") : "auto";
    return () => { gl.domElement.style.cursor = "auto"; };
  }, [gl, hovered, dragged, active, mobile]);
  useEffect(() => { if (!active || mobile) setDragged(null); }, [active, mobile]);

  useFrame((state, delta) => {
    if (!active || !fixed.current || !j1.current || !j2.current || !j3.current || !card.current || !band.current) return;
    if (dragged) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach((ref) => ref.current.wakeUp());
      card.current.setNextKinematicTranslation({ x: vec.x - dragged.x, y: vec.y - dragged.y, z: vec.z - dragged.z });
    }
    if (!initialized.current) {
      smooth1.copy(j1.current.translation());
      smooth2.copy(j2.current.translation());
      initialized.current = true;
    }
    const step = Math.min(delta, 1 / 30);
    [smooth1, smooth2].forEach((smooth, index) => {
      const translation = (index === 0 ? j1 : j2).current.translation();
      const distance = Math.max(0.1, Math.min(1, smooth.distanceTo(translation)));
      smooth.lerp(translation, Math.min(1, step * distance * 50));
    });
    curve.points[0].copy(j3.current.translation());
    curve.points[1].copy(smooth2);
    curve.points[2].copy(smooth1);
    curve.points[3].copy(fixed.current.translation());
    band.current.geometry.setPoints(curve.getPoints(mobile ? 16 : 32));
    const angularVelocity = card.current.angvel();
    const rotation = card.current.rotation();
    card.current.setAngvel({ x: angularVelocity.x, y: angularVelocity.y - rotation.y * 0.25, z: angularVelocity.z }, false);
  });

  function release(event: ThreeEvent<PointerEvent>) {
    const target = event.target as Element;
    if (target.hasPointerCapture?.(event.pointerId)) target.releasePointerCapture(event.pointerId);
    setDragged(null);
  }

  return <>
    <group position={[0, 4, 0]}>
      <RigidBody ref={fixed} {...segmentProps} type="fixed" />
      <RigidBody ref={j1} position={[0.5, 0, 0]} {...segmentProps}><BallCollider args={[0.1]} /></RigidBody>
      <RigidBody ref={j2} position={[1, 0, 0]} {...segmentProps}><BallCollider args={[0.1]} /></RigidBody>
      <RigidBody ref={j3} position={[1.5, 0, 0]} {...segmentProps}><BallCollider args={[0.1]} /></RigidBody>
      <RigidBody ref={card} position={[2, 0, 0]} {...segmentProps} type={dragged ? "kinematicPosition" : "dynamic"}>
        <CuboidCollider args={[0.8, 1.125, 0.01]} />
        <group scale={2.25} position={[0, -1.2, -0.05]} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)} onPointerUp={release} onPointerCancel={release} onPointerDown={(event) => {
          if (!active || mobile) return;
          event.stopPropagation();
          (event.target as Element).setPointerCapture(event.pointerId);
          setDragged(new THREE.Vector3().copy(event.point).sub(vec.copy(card.current.translation())));
        }}>
          <mesh geometry={nodes.card.geometry}><meshPhysicalMaterial map={materials.base.map} map-anisotropy={mobile ? 4 : 8} clearcoat={mobile ? 0 : 1} clearcoatRoughness={0.2} roughness={0.9} metalness={0.6} /></mesh>
          <mesh geometry={nodes.clip.geometry} material={materials.metal} material-roughness={0.3} />
          <mesh geometry={nodes.clamp.geometry} material={materials.metal} />
        </group>
      </RigidBody>
    </group>
    <mesh ref={band}>
      <meshLineGeometry />
      <meshLineMaterial args={[lineOptions]} color="white" depthTest={false} resolution={[size.width, size.height]} useMap={1} map={texture} repeat={[-4, 1]} lineWidth={1} />
    </mesh>
  </>;
}
