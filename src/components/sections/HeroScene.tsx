'use client';

import { Component, ReactNode, Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { EffectComposer, N8AO } from '@react-three/postprocessing';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import * as THREE from 'three';

export interface SculptureInput { x: number; y: number; active: boolean; pressed: boolean; dragX: number; dragY: number }
type Props = {
    active: boolean; reducedMotion: boolean; onReady: () => void; onFailure: () => void;
    impulse: number; scroll: { current: number }; input: { current: SculptureInput };
};

// Original geometry built here, not a model extracted from the reference site.
// Three bevelled hollow cylinders form a six-way architectural connector.
function connectorGeometry() {
    const ring = new THREE.Shape();
    ring.absarc(0, 0, .54, 0, Math.PI * 2, false);
    const bore = new THREE.Path();
    bore.absarc(0, 0, .18, 0, Math.PI * 2, true);
    ring.holes.push(bore);
    const axis = new THREE.ExtrudeGeometry(ring, {
        depth: 2.38, bevelEnabled: true, bevelSegments: 3,
        bevelSize: .045, bevelThickness: .045, curveSegments: 40, steps: 1,
    });
    axis.center();
    const axes = [axis, axis.clone().rotateX(Math.PI / 2), axis.clone().rotateY(Math.PI / 2)];
    const result = mergeGeometries(axes)!;
    axes.forEach(geometry => geometry.dispose());
    result.deleteAttribute('normal');
    const smooth = mergeVertices(result, .0001);
    smooth.computeVertexNormals();
    smooth.computeBoundingSphere();
    result.dispose();
    return smooth;
}

function Sculpture({ reducedMotion, impulse, scroll, input }: Pick<Props, 'reducedMotion' | 'impulse' | 'scroll' | 'input'>) {
    const root = useRef<THREE.Group>(null);
    const meshes = useRef<(THREE.Mesh | null)[]>([]);
    const { viewport } = useThree();
    const narrow = viewport.aspect < 1.1;
    const geometry = useMemo(connectorGeometry, []);
    const bodies = useMemo(() => Array.from({ length: 18 }, (_, i) => {
        const y = 1 - (i / 17) * 2;
        const radius = Math.sqrt(1 - y * y);
        const theta = i * Math.PI * (3 - Math.sqrt(5));
        const home = new THREE.Vector3(Math.cos(theta) * radius * (narrow ? 2.7 : 5.15), y * (narrow ? 4.7 : 3.8), Math.sin(theta) * radius * 2.1);
        if (i >= 15) home.set(Math.sin(i * 2) * 1.7, Math.cos(i * 1.5) * 1.4, (i - 16) * .8);
        return { home, position: home.clone(), velocity: new THREE.Vector3(), angles: new THREE.Vector3(i * .62, i * .41, i * .93) };
    }), [narrow]);
    const seenImpulse = useRef(impulse);
    const time = useRef(0);
    const pointer = useRef(new THREE.Vector2());
    const targetPointer = useMemo(() => new THREE.Vector2(), []);
    const localPointer = useMemo(() => new THREE.Vector3(), []);
    const ray = useMemo(() => new THREE.Raycaster(), []);
    const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), []);
    useEffect(() => () => geometry.dispose(), [geometry]);

    useFrame((state, delta) => {
        if (!root.current) return;
        const dt = Math.min(delta, 1 / 30);
        time.current += dt;
        const t = time.current;
        const burst = seenImpulse.current !== impulse;
        seenImpulse.current = impulse;
        const controls = input.current;
        targetPointer.set(controls.x, controls.y);
        pointer.current.lerp(targetPointer, 1 - Math.exp(-8 * dt));
        const scale = narrow ? .94 : Math.min(1.12, viewport.width / 13);
        root.current.scale.setScalar(scale);
        const rx = reducedMotion ? -.12 : -.12 + controls.dragY + (controls.active ? pointer.current.y * .1 : 0) + scroll.current * .12;
        const ry = reducedMotion ? .15 : controls.dragX + Math.sin(t * .13) * .16 + (controls.active ? pointer.current.x * .12 : 0);
        root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, rx, 4, dt);
        root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, ry, 4, dt);
        root.current.rotation.z = -.12 + (reducedMotion ? 0 : Math.sin(t * .09) * .05);
        root.current.updateMatrixWorld();
        ray.setFromCamera(pointer.current, state.camera);
        ray.ray.intersectPlane(plane, localPointer);
        root.current.worldToLocal(localPointer);

        // A small sphere-separation solve gives the cluster volume without
        // introducing a physics engine or a continuously allocated object graph.
        if (!reducedMotion) for (let a = 0; a < bodies.length; a++) for (let b = a + 1; b < bodies.length; b++) {
            const one = bodies[a], two = bodies[b];
            const dx = one.position.x - two.position.x, dy = one.position.y - two.position.y, dz = one.position.z - two.position.z;
            const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
            if (distance > .01 && distance < 1.8) {
                const force = (1.8 - distance) * 9 * dt / distance;
                one.velocity.x += dx * force; one.velocity.y += dy * force; one.velocity.z += dz * force;
                two.velocity.x -= dx * force; two.velocity.y -= dy * force; two.velocity.z -= dz * force;
            }
        }

        bodies.forEach((body, i) => {
            const mesh = meshes.current[i]; if (!mesh) return;
            if (reducedMotion) {
                mesh.position.copy(body.home);
                mesh.rotation.set(body.angles.x + impulse * .3, body.angles.y, body.angles.z + impulse * .2);
                return;
            }
            const expansion = 1 + scroll.current * .07;
            body.velocity.x += (body.home.x * expansion - body.position.x) * 5.5 * dt;
            body.velocity.y += (body.home.y + Math.sin(t * .45 + i) * .14 - body.position.y) * 5.5 * dt;
            body.velocity.z += (body.home.z + Math.cos(t * .35 + i) * .2 - body.position.z) * 5.5 * dt;
            if (controls.active) {
                const dx = body.position.x - localPointer.x, dy = body.position.y - localPointer.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                const force = Math.max(0, 2.45 - distance) * (controls.pressed ? 17 : 6) * dt / (distance + .15);
                body.velocity.x += dx * force; body.velocity.y += dy * force;
            }
            if (burst) { body.velocity.x += Math.sin(i * 2.4) * 4; body.velocity.y += Math.cos(i * 1.7) * 4; body.velocity.z += Math.sin(i) * 3; }
            body.velocity.multiplyScalar(Math.exp(-3.1 * dt));
            body.position.addScaledVector(body.velocity, dt);
            mesh.position.copy(body.position);
            const speed = .09 + (i % 4) * .025;
            mesh.rotation.set(body.angles.x + t * speed * .6 + body.velocity.y * .06, body.angles.y + t * speed, body.angles.z + Math.sin(t * .18 + i) * .2);
        });
        state.camera.position.z = reducedMotion ? 11.5 : THREE.MathUtils.damp(state.camera.position.z, 11.5 - scroll.current * .7, 4, dt);
    });

    return <group ref={root}>
        {bodies.map((_, i) => <mesh key={i} ref={node => { meshes.current[i] = node; }} geometry={geometry}>
            <meshPhysicalMaterial color={['#1426cb', '#dededc', '#25262e'][i % 3]} metalness={i % 3 === 2 ? .32 : .1}
                roughness={i % 3 === 2 ? .15 : .38} clearcoat={i % 3 === 2 ? 1 : .45} clearcoatRoughness={.2} envMapIntensity={1.5} />
        </mesh>)}
    </group>;
}

function Ready({ onReady, onFailure }: Pick<Props, 'onReady' | 'onFailure'>) {
    const gl = useThree(state => state.gl);
    const done = useRef(false);
    useFrame(() => { if (!done.current) { done.current = true; onReady(); } });
    useEffect(() => {
        const canvas = gl.domElement;
        const lost = () => { if (canvas.isConnected) onFailure(); };
        canvas.addEventListener('webglcontextlost', lost);
        return () => canvas.removeEventListener('webglcontextlost', lost);
    }, [gl, onFailure]);
    return null;
}

class SceneBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
    state = { failed: false };
    static getDerivedStateFromError() { return { failed: true }; }
    componentDidCatch() { this.props.onFailure(); }
    render() { return this.state.failed ? null : this.props.children; }
}

function ContactDepth() {
    const width = useThree(state => state.size.width);
    return <EffectComposer multisampling={width < 760 ? 0 : 2}>
        <N8AO quality={width < 760 ? 'performance' : 'medium'} halfRes aoRadius={.75} intensity={1.6} distanceFalloff={1.2} />
    </EffectComposer>;
}

export default function HeroScene(props: Props) {
    return <SceneBoundary onFailure={props.onFailure}>
        <Canvas aria-label="Interactive 3D connector sculpture. Move to push the objects, drag to turn, or use Rearrange sculpture."
            camera={{ position: [0, 0, 11.5], fov: 42 }} dpr={[1, 1.75]}
            frameloop={!props.active ? 'never' : props.reducedMotion ? 'demand' : 'always'} gl={{ antialias: true, alpha: false }}>
            <color attach="background" args={['#14151c']} />
            <ambientLight intensity={.65} />
            <directionalLight position={[-5, 7, 6]} intensity={2.2} />
            <directionalLight position={[4, -3, 3]} intensity={.6} />
            <Suspense fallback={null}>
                <Environment frames={1} resolution={128}>
                    <Lightformer intensity={4} position={[-4, 5, 5]} rotation={[0, Math.PI / 5, 0]} scale={[8, 3, 1]} />
                    <Lightformer intensity={2} position={[5, 1, 4]} rotation={[0, -Math.PI / 4, 0]} scale={[2, 10, 1]} />
                    <Lightformer intensity={1.5} position={[0, -5, 3]} rotation={[Math.PI / 4, 0, 0]} scale={[8, 2, 1]} />
                </Environment>
                <Sculpture {...props} />
                <ContactDepth />
                <Ready onReady={props.onReady} onFailure={props.onFailure} />
            </Suspense>
        </Canvas>
    </SceneBoundary>;
}
