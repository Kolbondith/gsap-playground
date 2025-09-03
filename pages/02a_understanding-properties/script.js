import gsap from 'gsap';

gsap.to('.box', {
    opacity: 1,
    y: 100,
    duration: 5,
    rotation: 360,
    borderRadius: '50%',
    ease: 'power1.inOut',
    repeat: -1,
    yoyo: true
})