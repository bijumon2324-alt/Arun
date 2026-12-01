window.addEventListener('load', () => {
    document.getElementById('preloader').style.opacity = '0';

    setTimeout(() => {
        document.getElementById('preloader').remove();
    }, 700);
});


const observer = new IntersectionObserver(
    entries => entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
        }
    }),
    { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
});


// Lightweight Three.js particle field for a premium depth effect.
const canvas = document.getElementById('scene');

if (window.THREE) {

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        55,
        innerWidth / innerHeight,
        0.1,
        100
    );

    const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true
    });

    renderer.setPixelRatio(
        Math.min(devicePixelRatio, 2)
    );

    renderer.setSize(
        innerWidth,
        innerHeight
    );

    camera.position.z = 5;


    const geo = new THREE.BufferGeometry();

    const count = 420;

    const positions = new Float32Array(
        count * 3
    );


    for (let i = 0; i < count; i++) {

        positions[i * 3] =
            (Math.random() - 0.5) * 11;

        positions[i * 3 + 1] =
            (Math.random() - 0.5) * 7;

        positions[i * 3 + 2] =
            (Math.random() - 0.5) * 7;
    }


    geo.setAttribute(
        'position',
        new THREE.BufferAttribute(
            positions,
            3
        )
    );


    const mat = new THREE.PointsMaterial({
        color: 0xc99b45,
        size: 0.018,
        transparent: true,
        opacity: 0.65
    });


    const points = new THREE.Points(
        geo,
        mat
    );

    scene.add(points);


    let mx = 0;
    let my = 0;


    addEventListener('pointermove', e => {

        mx =
            (e.clientX / innerWidth - 0.5) *
            0.25;

        my =
            (e.clientY / innerHeight - 0.5) *
            0.18;
    });


    addEventListener('resize', () => {

        camera.aspect =
            innerWidth / innerHeight;

        camera.updateProjectionMatrix();

        renderer.setSize(
            innerWidth,
            innerHeight
        );
    });


    function tick(t) {

        points.rotation.y =
            t * 0.00003 + mx;

        points.rotation.x =
            t * 0.00002 + my;

        renderer.render(
            scene,
            camera
        );

        requestAnimationFrame(tick);
    }


    tick(0);
}


// Mobile navigation
const menuBtn =
    document.querySelector('.menu-btn');


menuBtn?.addEventListener('click', () => {

    const nav =
        document.querySelector('nav');

    nav.style.display =
        nav.style.display === 'flex'
            ? 'none'
            : 'flex';

    nav.style.position = 'absolute';

    nav.style.top = '70px';

    nav.style.right = '6vw';

    nav.style.flexDirection = 'column';

    nav.style.padding = '20px';

    nav.style.background =
        '#fbfaf6f5';

    nav.style.border =
        '1px solid #ded8cc';

    nav.style.borderRadius =
        '16px';
});
