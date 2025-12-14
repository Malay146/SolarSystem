// Import the entire Three.js library as THREE
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/Addons.js";
import { Pane } from "tweakpane";

import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';


// Create a new Three.js scene
const scene = new THREE.Scene();

//add textureLoader
const textureLoader = new THREE.TextureLoader();
const cubeTextureLoader = new THREE.CubeTextureLoader();
cubeTextureLoader.setPath('/textures/cubeMap/');

//adding textures
const sunTexture = textureLoader.load('/textures/2k_sun.jpg');
const mercuryTexture = textureLoader.load('/textures/2k_mercury.jpg');
const venusTexture = textureLoader.load('/textures/2k_venus_surface.jpg');
const earthTexture = textureLoader.load('/textures/2k_earth_daymap.jpg');
const marsTexture = textureLoader.load('/textures/2k_mars.jpg');

// Set color space for all textures (CRITICAL for proper rendering)
sunTexture.colorSpace = THREE.SRGBColorSpace;
mercuryTexture.colorSpace = THREE.SRGBColorSpace;
venusTexture.colorSpace = THREE.SRGBColorSpace;
earthTexture.colorSpace = THREE.SRGBColorSpace;
marsTexture.colorSpace = THREE.SRGBColorSpace;

// scene.background = backgroundTexture;
const backgroundCubeMap = cubeTextureLoader.load([
  'px.png',
  'nx.png',
  'py.png',
  'ny.png',
  'pz.png',
  'nz.png',
])
scene.background = backgroundCubeMap;
scene.environment = backgroundCubeMap;


// adding geometry 
const sphereGeometry = new THREE.SphereGeometry(1, 32, 32); 

// adding Material
const sunMaterial =  new THREE.MeshBasicMaterial({          
  map: sunTexture,
});
const mercuryMaterial =  new THREE.MeshStandardMaterial({          
  map: mercuryTexture,
});
const venusMaterial =  new THREE.MeshStandardMaterial({          
  map: venusTexture,
});
const earthMaterial =  new THREE.MeshStandardMaterial({          
  map: earthTexture,
});
const marsMaterial =  new THREE.MeshStandardMaterial({          
  map: marsTexture,
});
// Jupiter - Orange with bands
const jupiterMaterial = new THREE.MeshStandardMaterial({
  color: 0xc88b3a,
});
// Saturn - Pale yellow
const saturnMaterial = new THREE.MeshStandardMaterial({
  color: 0xfad5a5,
});
// Uranus - Cyan/light blue
const uranusMaterial = new THREE.MeshStandardMaterial({
  color: 0x4fd0e7,
});
// Neptune - Deep blue
const neptuneMaterial = new THREE.MeshStandardMaterial({
  color: 0x4166f5,
});


const sun = new THREE.Mesh(sphereGeometry, sunMaterial);    // Create a Mesh by combining the cube geometry and material
sun.scale.setScalar(5);

// Responsive scale factor for planets based on screen size
let scaleFactor = 1;
if (window.innerWidth < 768) {
  scaleFactor = 1.5; // 50% larger on mobile/tablet
} else if (window.innerWidth < 1024) {
  scaleFactor = 1.25; // 25% larger on smaller desktops
}

// Sun info object
const sunInfo = {
  name: 'The Sun',
  info: {
    type: 'G-type Main-Sequence Star (Yellow Dwarf)',
    diameter: '1,391,000 km',
    distanceFromSun: '0 km (Center of Solar System)',
    orbitalPeriod: 'N/A',
    dayLength: '25-35 days (rotation period)',
    moons: 'N/A',
    description: 'The Sun is the star at the center of our Solar System. It accounts for about 99.86% of the total mass of the Solar System. The Sun is primarily composed of hydrogen (73%) and helium (25%). Nuclear fusion in its core converts hydrogen to helium, releasing enormous amounts of energy that reaches Earth as sunlight. Without the Sun, there would be no life on Earth.'
  }
};

// Planets array with UX-optimized sizes, distances, and speeds
const planets = [
  {
    name: 'Mercury',
    radius: 0.6 * scaleFactor,  // Increased for visibility
    distance: 10,  // Closer for better framing
    speed: 0.02,   // Smoother speed
    material: mercuryMaterial,
    info: {
      type: 'Terrestrial Planet',
      diameter: '4,879 km',
      distanceFromSun: '57.9 million km',
      orbitalPeriod: '88 Earth days',
      dayLength: '59 Earth days',
      moons: '0',
      description: 'Mercury is the smallest planet in our solar system and closest to the Sun. It has a rocky surface covered with craters, similar to our Moon. Despite being closest to the Sun, it\'s not the hottest planet due to lack of atmosphere.'
    }
  },
  {
    name: 'Venus',
    radius: 1.1 * scaleFactor,  // Larger for visibility
    distance: 15,
    speed: 0.012,  // Smoother animation
    material: venusMaterial,
    info: {
      type: 'Terrestrial Planet',
      diameter: '12,104 km',
      distanceFromSun: '108.2 million km',
      orbitalPeriod: '225 Earth days',
      dayLength: '243 Earth days',
      moons: '0',
      description: 'Venus is the second planet from the Sun and is Earth\'s closest planetary neighbor. It\'s the hottest planet in our solar system with surface temperatures hot enough to melt lead. Venus rotates backwards compared to most planets and has a thick, toxic atmosphere.'
    }
  },
  {
    name: 'Earth',
    radius: 1.2 * scaleFactor,  // Reference size - larger for visibility
    distance: 20,
    speed: 0.008,  // Balanced speed
    material: earthMaterial,
    info: {
      type: 'Terrestrial Planet',
      diameter: '12,742 km',
      distanceFromSun: '149.6 million km',
      orbitalPeriod: '365.25 days',
      dayLength: '24 hours',
      moons: '1 (The Moon)',
      description: 'Earth is our home planet and the only known planet to harbor life. It has a perfect distance from the Sun, liquid water, and a protective atmosphere. About 71% of Earth\'s surface is covered by water, which is essential for life as we know it.'
    }
  },
  {
    name: 'Mars',
    radius: 0.8 * scaleFactor,  // Larger for better visibility
    distance: 26,
    speed: 0.006,  // Smoother motion
    material: marsMaterial,
    info: {
      type: 'Terrestrial Planet',
      diameter: '6,779 km',
      distanceFromSun: '227.9 million km',
      orbitalPeriod: '687 Earth days',
      dayLength: '24.6 hours',
      moons: '2 (Phobos, Deimos)',
      description: 'Mars is known as the Red Planet due to iron oxide on its surface. It has the largest volcano in the solar system (Olympus Mons) and a massive canyon system. Mars has polar ice caps and evidence suggests it once had liquid water on its surface.'
    }
  },
  {
    name: 'Jupiter',
    radius: 3.2 * scaleFactor,  // Largest but not overwhelming
    distance: 38,  // Closer for better visibility
    speed: 0.003,  // Visible but calm
    material: jupiterMaterial,
    info: {
      type: 'Gas Giant',
      diameter: '139,820 km',
      distanceFromSun: '778.5 million km',
      orbitalPeriod: '12 Earth years',
      dayLength: '10 hours',
      moons: '95+ known moons',
      description: 'Jupiter is the largest planet in our solar system, more massive than all other planets combined. It has a famous Great Red Spot, a massive storm that has been raging for hundreds of years. Jupiter has faint rings and acts as a cosmic vacuum cleaner, protecting inner planets from asteroids.'
    }
  },
  {
    name: 'Saturn',
    radius: 2.7 * scaleFactor,  // Second largest
    distance: 50,
    speed: 0.0015,  // Gentle movement
    material: saturnMaterial,
    info: {
      type: 'Gas Giant',
      diameter: '116,460 km',
      distanceFromSun: '1.43 billion km',
      orbitalPeriod: '29 Earth years',
      dayLength: '10.7 hours',
      moons: '146+ known moons',
      description: 'Saturn is best known for its spectacular ring system, made of billions of pieces of ice and rock. It\'s the least dense planet and would float in water if there was an ocean big enough. Saturn has the most extensive ring system of any planet in our solar system.'
    }
  },
  {
    name: 'Uranus',
    radius: 1.8 * scaleFactor,  // Ice giant - visible size
    distance: 62,
    speed: 0.0008,  // Slow but noticeable
    material: uranusMaterial,
    info: {
      type: 'Ice Giant',
      diameter: '50,724 km',
      distanceFromSun: '2.87 billion km',
      orbitalPeriod: '84 Earth years',
      dayLength: '17.2 hours',
      moons: '27+ known moons',
      description: 'Uranus rotates on its side, making it unique among planets. It appears blue-green due to methane in its atmosphere. Uranus is the coldest planet in our solar system and has faint rings. It was the first planet discovered with a telescope in 1781.'
    }
  },
  {
    name: 'Neptune',
    radius: 1.7 * scaleFactor,  // Farthest but still visible
    distance: 72,  // Brought closer
    speed: 0.0005,  // Very slow but perceptible
    material: neptuneMaterial,
    info: {
      type: 'Ice Giant',
      diameter: '49,244 km',
      distanceFromSun: '4.50 billion km',
      orbitalPeriod: '165 Earth years',
      dayLength: '16 hours',
      moons: '14+ known moons',
      description: 'Neptune is the farthest planet from the Sun and has the strongest winds in the solar system, reaching speeds of 2,000 km/h. It has a beautiful deep blue color due to methane in its atmosphere. Neptune was discovered in 1846 through mathematical predictions.'
    }
  }
];


const createPlanet = (planet) => {
  const planetMesh = new THREE.Mesh(sphereGeometry, planet.material);
  planetMesh.scale.setScalar(planet.radius);
  planetMesh.position.x = planet.distance;
  return planetMesh;
}

//adding meshes
const planetMeshes = planets.map((planet) => {
  const planetMesh = createPlanet(planet);
  scene.add(planetMesh);
  return planetMesh;
});

// Add the Mesh to the scene
scene.add(sun);

//adding lights
const ambientLight = new THREE.AmbientLight(0xffffff, 0.3); // Balanced ambient light
scene.add(ambientLight);
const pointLight = new THREE.PointLight(0xffffff, 3); // Proper sun intensity
scene.add(pointLight);
pointLight.position.copy(sun.position); // Make the sun a light source


//initialize the camera
const camera = new THREE.PerspectiveCamera(
  45,  // Wider field of view
  window.innerWidth / window.innerHeight,
  0.1,
  2000
);

//position the camera - responsive to screen size
if (window.innerWidth < 768) {
  camera.position.z = 55;  // Closer on mobile
  camera.position.y = 20;
} else if (window.innerWidth < 1024) {
  camera.position.z = 65;  // Medium distance on tablets
  camera.position.y = 22;
} else {
  camera.position.z = 75;  // Further on desktop for full view
  camera.position.y = 25;
}

// adding the camera to the scene because it also a three js object
scene.add(camera);

//initialize the render
const canvas = document.querySelector("canvas.threejs");
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
  antialias: true,
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Optimize for high-DPI screens

// Color management (CRITICAL for proper lighting and materials)
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1;

// Set up the EffectComposer
const composer = new EffectComposer(renderer);
composer.setSize(window.innerWidth, window.innerHeight);

// Render pass (renders the scene normally)
const renderPass = new RenderPass(scene, camera);
composer.addPass(renderPass);

// Bloom pass (adds glow effect)
const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  1.2,  // strength - balanced glow
  0.6,  // radius - tighter bloom
  0.8   // threshold - what gets bloom
);
composer.addPass(bloomPass);


//initialize the controls
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.enablePan = false; // Disable panning/dragging
// Responsive zoom limits
if (window.innerWidth < 768) {
  controls.minDistance = 10;   // Can zoom closer on mobile
  controls.maxDistance = 120;  // Adjusted for smaller system
} else {
  controls.minDistance = 15;
  controls.maxDistance = 150;
}
controls.autoRotate = false;
controls.autoRotateSpeed = 0.5;

// Focus mode state
let focusMode = false;
let focusTarget = null;
let focusTargetIndex = -1;
let originalCameraPosition = new THREE.Vector3();
let originalControlsTarget = new THREE.Vector3();

// Raycaster for detecting clicks on planets
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

// Get overlay elements
const overlay = document.getElementById('planetOverlay');
const closeBtn = document.getElementById('closeBtn');
const planetNameEl = document.getElementById('planetName');
const planetTypeEl = document.getElementById('planetType');
const planetDiameterEl = document.getElementById('planetDiameter');
const planetDistanceEl = document.getElementById('planetDistance');
const planetOrbitalEl = document.getElementById('planetOrbital');
const planetDayEl = document.getElementById('planetDay');
const planetMoonsEl = document.getElementById('planetMoons');
const planetDescriptionEl = document.getElementById('planetDescription');

// Function to show planet info
function showPlanetInfo(planetData, mesh, index) {
  planetNameEl.textContent = planetData.name;
  planetTypeEl.textContent = planetData.info.type;
  planetDiameterEl.textContent = planetData.info.diameter;
  planetDistanceEl.textContent = planetData.info.distanceFromSun;
  planetOrbitalEl.textContent = planetData.info.orbitalPeriod;
  planetDayEl.textContent = planetData.info.dayLength;
  planetMoonsEl.textContent = planetData.info.moons;
  planetDescriptionEl.textContent = planetData.info.description;
  
  // Store current planet for focus mode
  focusTarget = mesh;
  focusTargetIndex = index;
  
  overlay.classList.add('active');
}

// Focus mode functions
function enterFocusMode() {
  if (!focusTarget) return;
  
  focusMode = true;
  
  // Store original camera and controls state
  originalCameraPosition.copy(camera.position);
  originalControlsTarget.copy(controls.target);
  
  // Disable user controls
  controls.enabled = false;
  
  // Close overlay
  overlay.classList.remove('active');
  
  // Show exit button
  document.getElementById('exitFocusBtn').style.display = 'block';
  
  // Animate camera to planet
  const targetDistance = focusTarget.scale.x * 5; // Distance based on planet size
  const targetPosition = focusTarget.position.clone();
  targetPosition.z += targetDistance;
  targetPosition.y += targetDistance * 0.5;
  
  animateCamera(camera.position, targetPosition, controls.target, focusTarget.position, 1500);
}

function exitFocusMode() {
  if (!focusMode) return;
  
  focusMode = false;
  focusTarget = null;
  focusTargetIndex = -1;
  
  // Animate camera back to original position
  animateCamera(camera.position, originalCameraPosition, controls.target, originalControlsTarget, 1500, () => {
    // Re-enable controls after animation
    controls.enabled = true;
  });
  
  // Hide exit button
  document.getElementById('exitFocusBtn').style.display = 'none';
}

// Camera animation helper
function animateCamera(startPos, endPos, startTarget, endTarget, duration, callback) {
  const startTime = Date.now();
  
  function animate() {
    const elapsed = Date.now() - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeInOutCubic(progress);
    
    camera.position.lerpVectors(startPos, endPos, eased);
    controls.target.lerpVectors(startTarget, endTarget, eased);
    controls.update();
    
    if (progress < 1) {
      requestAnimationFrame(animate);
    } else if (callback) {
      callback();
    }
  }
  
  animate();
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// Close button handler
closeBtn.addEventListener('click', () => {
  overlay.classList.remove('active');
});

// Focus planet button handler
const focusPlanetBtn = document.getElementById('focusPlanetBtn');
focusPlanetBtn.addEventListener('click', () => {
  enterFocusMode();
});

// Exit focus mode button handler
const exitFocusBtn = document.getElementById('exitFocusBtn');
exitFocusBtn.addEventListener('click', () => {
  exitFocusMode();
});

// Close on clicking outside overlay
overlay.addEventListener('click', (e) => {
  if (e.target === overlay) {
    overlay.classList.remove('active');
  }
});

// Click handler for planets
canvas.addEventListener('click', (event) => {
  // Calculate mouse position in normalized device coordinates
  const rect = canvas.getBoundingClientRect();
  mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  
  // Update raycaster
  raycaster.setFromCamera(mouse, camera);
  
  // Check for intersections with planets and sun
  const intersects = raycaster.intersectObjects([sun, ...planetMeshes]);
  
  if (intersects.length > 0) {
    const clickedObject = intersects[0].object;
    
    // Check if it's the sun
    if (clickedObject === sun) {
      showPlanetInfo(sunInfo, sun, -1);
    } else {
      // Check if it's a planet
      const planetIndex = planetMeshes.indexOf(clickedObject);
      if (planetIndex !== -1) {
        showPlanetInfo(planets[planetIndex], clickedObject, planetIndex);
      }
    }
  }
});

// Hover effect - change cursor
canvas.addEventListener('mousemove', (event) => {
  const rect = canvas.getBoundingClientRect();
  mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  
  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects([sun, ...planetMeshes]);
  
  if (intersects.length > 0) {
    canvas.style.cursor = 'pointer';
  } else {
    canvas.style.cursor = 'grab';
  }
});

// Update cursor when dragging
controls.addEventListener('start', () => {
  canvas.style.cursor = 'grabbing';
});

controls.addEventListener('end', () => {
  canvas.style.cursor = 'grab';
});

// Mobile Gesture Controls
let touchStartDistance = 0;
let touchStartPositions = [];

// Touch start - initialize gesture tracking
canvas.addEventListener('touchstart', (event) => {
  if (event.touches.length === 2) {
    // Pinch gesture initialization
    const touch1 = event.touches[0];
    const touch2 = event.touches[1];
    touchStartDistance = Math.hypot(
      touch2.clientX - touch1.clientX,
      touch2.clientY - touch1.clientY
    );
  }
  
  // Store initial touch positions for swipe detection
  touchStartPositions = Array.from(event.touches).map(touch => ({
    x: touch.clientX,
    y: touch.clientY
  }));
}, { passive: true });

// Touch move - handle pinch zoom
canvas.addEventListener('touchmove', (event) => {
  if (event.touches.length === 2 && !focusMode) {
    // Pinch to zoom
    const touch1 = event.touches[0];
    const touch2 = event.touches[1];
    const currentDistance = Math.hypot(
      touch2.clientX - touch1.clientX,
      touch2.clientY - touch1.clientY
    );
    
    if (touchStartDistance > 0) {
      const delta = currentDistance - touchStartDistance;
      const zoomSpeed = 0.1;
      
      // Adjust camera distance
      const direction = camera.position.clone().sub(controls.target).normalize();
      const newPosition = camera.position.clone().add(direction.multiplyScalar(-delta * zoomSpeed));
      
      // Apply zoom limits
      const distance = newPosition.distanceTo(controls.target);
      const minDist = window.innerWidth < 768 ? 10 : 15;
      const maxDist = window.innerWidth < 768 ? 120 : 150;
      
      if (distance >= minDist && distance <= maxDist) {
        camera.position.copy(newPosition);
      }
      
      touchStartDistance = currentDistance;
    }
  }
}, { passive: true });

// Touch end - detect tap for planet selection
canvas.addEventListener('touchend', (event) => {
  const changedTouch = event.changedTouches[0];
  
  // Check if it was a tap (not a drag)
  if (touchStartPositions.length > 0) {
    const startPos = touchStartPositions[0];
    const distance = Math.hypot(
      changedTouch.clientX - startPos.x,
      changedTouch.clientY - startPos.y
    );
    
    // If movement was minimal, treat as tap
    if (distance < 10) {
      const rect = canvas.getBoundingClientRect();
      mouse.x = ((changedTouch.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((changedTouch.clientY - rect.top) / rect.height) * 2 + 1;
      
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects([sun, ...planetMeshes]);
      
      if (intersects.length > 0) {
        const clickedObject = intersects[0].object;
        
        if (clickedObject === sun) {
          showPlanetInfo(sunInfo, sun, -1);
        } else {
          const planetIndex = planetMeshes.indexOf(clickedObject);
          if (planetIndex !== -1) {
            showPlanetInfo(planets[planetIndex], clickedObject, planetIndex);
          }
        }
      }
    }
  }
  
  touchStartDistance = 0;
  touchStartPositions = [];
}, { passive: true });

//it calls this function whenever we resize the window, this function update the size and aspect ratio
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  composer.setSize(window.innerWidth, window.innerHeight);
  
  // Update bloom pass resolution
  bloomPass.resolution.set(window.innerWidth, window.innerHeight);
})

//renderloop
const renderloop = () => {
  planetMeshes.forEach((planet, planetIndex) => {
    // Rotate planet on its own axis
    planet.rotation.y += planets[planetIndex].speed;
    // Orbital movement around the sun
    planet.position.x = Math.sin(planet.rotation.y) * planets[planetIndex].distance;  
    planet.position.z = Math.cos(planet.rotation.y) * planets[planetIndex].distance;
  });
  
  // Focus mode: track planet
  if (focusMode && focusTarget) {
    const offset = new THREE.Vector3(0, focusTarget.scale.x * 2.5, focusTarget.scale.x * 5);
    const targetPos = focusTarget.position.clone().add(offset);
    camera.position.lerp(targetPos, 0.05);
    controls.target.lerp(focusTarget.position, 0.05);
  }
  
  controls.update();
  composer.render();
  window.requestAnimationFrame(renderloop);
};
renderloop();