// Set up the scene, camera, and renderer (uses a canvas)
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement); // adds the canvas to the page

// Create a line
const material = new THREE.LineBasicMaterial({ color: 0x00ff00 });

const points = [
  new THREE.Vector3(-2, -1, 0),
  new THREE.Vector3(2, 1, 0)
];

const geometry = new THREE.BufferGeometry().setFromPoints(points);
const line = new THREE.Line(geometry, material);
scene.add(line);

// Render the scene
renderer.render(scene, camera);
