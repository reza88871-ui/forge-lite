import * as THREE from 'three';
import { OrbitControls } from 'three-stdlib';
import { update } from 'three/examples/jsm/libs/tween.module.js';

// Создаем сцену
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);
// Солнце
const light = new THREE.DirectionalLight(0xffffff, 3);

light.position.set(5, 10, 5);

scene.add(light);

// Мягкий свет
scene.add(new THREE.AmbientLight(0xffffff, 0.5));

// Создаем камеру
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

camera.position.set(0, 8, 10);
camera.lookAt(0, 0, 0);

// Создаем рендерер
const renderer = new THREE.WebGLRenderer({
  antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);
const controls = new OrbitControls(camera, renderer.domElement);

controls.enableDamping = true;
controls.dampingFactor = 0.05;

// Земля
const groundGeometry = new THREE.PlaneGeometry(50, 50, 100, 100);
const vertices = groundGeometry.attributes.position;

for (let i = 0; i < vertices.count; i++) {

    const x = vertices.getX(i);
    const y = vertices.getY(i);

    const height =
        Math.sin(x * 0.3) * 1.2 +
        Math.cos(y * 0.25) * 1.0;

    vertices.setZ(i, height);
}

vertices.needsUpdate = true;
groundGeometry.computeVertexNormals();

const groundMaterial = new THREE.MeshStandardMaterial({
    color: 0x4caf50
});

const ground = new THREE.Mesh(groundGeometry, groundMaterial);

ground.rotation.x = -Math.PI / 2;

scene.add(ground);
// ===== Дерево =====

// Ствол
const trunkGeometry = new THREE.CylinderGeometry(0.2, 0.5, 3, 8);
const trunkMaterial = new THREE.MeshStandardMaterial({
    color: 0x8B5A2B
});

const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
trunk.position.set(0, 1, 0);

scene.add(trunk);

// Крона
const leavesGeometry = new THREE.ConeGeometry(1, 6, 12);
const leavesMaterial = new THREE.MeshStandardMaterial({
    color: 0x1E7A1E
});

const leaves = new THREE.Mesh(leavesGeometry, leavesMaterial);
leaves.position.set(0, 3, 0);

scene.add(leaves);

// Анимация
function animate() {
  requestAnimationFrame(animate);


  renderer.render(scene, camera);
  controls.update();
}

animate();