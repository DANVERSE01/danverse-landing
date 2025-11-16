// ===== Three.js Setup =====
let scene, camera, renderer;
let particles = [];

function initThreeJS() {
    // Scene
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x001a33);

    // Camera
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    // Renderer
    renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('canvas'), antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffff00, 1);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    // Create 3D Elements
    createGlassBox();
    createFloatingOrbs();
    createParticles();

    // Animation Loop
    animate();

    // Handle Resize
    window.addEventListener('resize', onWindowResize);
}

function createGlassBox() {
    const geometry = new THREE.BoxGeometry(2, 2, 2);
    const material = new THREE.MeshPhongMaterial({
        color: 0x00d9ff,
        emissive: 0x00d9ff,
        shininess: 100,
        wireframe: false,
        transparent: true,
        opacity: 0.2
    });
    const box = new THREE.Mesh(geometry, material);
    box.rotation.x = 0.5;
    box.rotation.y = 0.5;
    scene.add(box);

    // Animate box
    setInterval(() => {
        box.rotation.x += 0.001;
        box.rotation.y += 0.002;
    }, 50);
}

function createFloatingOrbs() {
    const colors = [0xffff00, 0xff0000, 0x00d9ff];
    for (let i = 0; i < 3; i++) {
        const geometry = new THREE.SphereGeometry(0.5, 32, 32);
        const material = new THREE.MeshPhongMaterial({
            color: colors[i],
            emissive: colors[i],
            shininess: 100,
            transparent: true,
            opacity: 0.7
        });
        const orb = new THREE.Mesh(geometry, material);
        orb.position.x = (Math.random() - 0.5) * 10;
        orb.position.y = (Math.random() - 0.5) * 10;
        orb.position.z = (Math.random() - 0.5) * 10;
        scene.add(orb);

        particles.push({
            mesh: orb,
            vx: (Math.random() - 0.5) * 0.02,
            vy: (Math.random() - 0.5) * 0.02,
            vz: (Math.random() - 0.5) * 0.02
        });
    }
}

function createParticles() {
    const geometry = new THREE.BufferGeometry();
    const positions = [];
    for (let i = 0; i < 500; i++) {
        positions.push((Math.random() - 0.5) * 20);
        positions.push((Math.random() - 0.5) * 20);
        positions.push((Math.random() - 0.5) * 20);
    }
    geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(positions), 3));

    const material = new THREE.PointsMaterial({
        color: 0x00d9ff,
        size: 0.05,
        transparent: true,
        opacity: 0.5
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);
}

function animate() {
    requestAnimationFrame(animate);

    // Update particles
    particles.forEach(particle => {
        particle.mesh.position.x += particle.vx;
        particle.mesh.position.y += particle.vy;
        particle.mesh.position.z += particle.vz;

        // Bounce off boundaries
        if (Math.abs(particle.mesh.position.x) > 5) particle.vx *= -1;
        if (Math.abs(particle.mesh.position.y) > 5) particle.vy *= -1;
        if (Math.abs(particle.mesh.position.z) > 5) particle.vz *= -1;
    });

    renderer.render(scene, camera);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// ===== Modal Functions =====
function openModal() {
    document.getElementById('modal').classList.add('active');
}

function closeModal() {
    document.getElementById('modal').classList.remove('active');
}

function handleSubmit(event) {
    event.preventDefault();
    alert('Welcome to DANVERSE! Check your email to confirm your account.');
    closeModal();
}

// ===== Scroll Functions =====
function scrollTo(id) {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// ===== Close Modal on Escape =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// ===== Close Modal on Outside Click =====
document.getElementById('modal').addEventListener('click', (e) => {
    if (e.target.id === 'modal') {
        closeModal();
    }
});

// ===== Initialize on Load =====
window.addEventListener('load', () => {
    initThreeJS();
});
