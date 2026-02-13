const canvas = document.getElementById("bg");

// Scene
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(
  70,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 7;

// Renderer
const renderer = new THREE.WebGLRenderer({
  canvas,
  alpha: true,
  antialias: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

// Mouse
const mouse = new THREE.Vector2(9999, 9999);
window.addEventListener("mousemove", e => {
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
});

// Raycaster
const raycaster = new THREE.Raycaster();

// Particles
const COUNT = 140;
const particles = [];
const velocities = [];
const positions = [];

for (let i = 0; i < COUNT; i++) {
  const v = new THREE.Vector3(
    (Math.random() - 0.5) * 14,
    (Math.random() - 0.5) * 14,
    (Math.random() - 0.5) * 6
  );

  particles.push(v);

  velocities.push(
    new THREE.Vector3(
      (Math.random() - 0.5) * 0.01,
      (Math.random() - 0.5) * 0.01,
      0
    )
  );

  positions.push(v.x, v.y, v.z);
}

const geometry = new THREE.BufferGeometry();
geometry.setAttribute(
  "position",
  new THREE.Float32BufferAttribute(positions, 3)
);

// Dots
const points = new THREE.Points(
  geometry,
  new THREE.PointsMaterial({
    color: 0x38bdf8,
    size: 0.045,
    opacity: 0.9,
    transparent: true
  })
);
scene.add(points);

// Lines
const lines = new THREE.Group();
scene.add(lines);

const lineMaterial = new THREE.LineBasicMaterial({
  color: 0x8b5cf6,
  opacity: 0.35,
  transparent: true
});

// Animate
function animate() {
  requestAnimationFrame(animate);

  // 🔥 Remove all previous lines every frame
  lines.clear();

  // Mouse → 3D space
  raycaster.setFromCamera(mouse, camera);
  const mousePoint = raycaster.ray.origin
    .clone()
    .add(raycaster.ray.direction.clone().multiplyScalar(7));

  for (let i = 0; i < COUNT; i++) {
    // Move dots
    particles[i].add(velocities[i]);

    // Bounce inside screen
    if (Math.abs(particles[i].x) > 7) velocities[i].x *= -1;
    if (Math.abs(particles[i].y) > 7) velocities[i].y *= -1;

    // Cursor attraction (optional but smooth)
    if (particles[i].distanceTo(mousePoint) < 1.8) {
      particles[i].lerp(mousePoint, 0.04);
    }

    let connections = 0;

    for (let j = i + 1; j < COUNT; j++) {
      if (connections >= 5) break; // 🔒 STRICT LIMIT

      const dist = particles[i].distanceTo(particles[j]);

      // Draw line ONLY if close
      if (dist < 1.4) {
        connections++;

        const geo = new THREE.BufferGeometry().setFromPoints([
          particles[i],
          particles[j]
        ]);

        lines.add(new THREE.Line(geo, lineMaterial));
      }
    }
  }

  geometry.attributes.position.needsUpdate = true;
  renderer.render(scene, camera);
}

animate();

// Resize
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
