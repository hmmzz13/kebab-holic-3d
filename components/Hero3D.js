'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function Hero3D() {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    let width = mount.clientWidth || window.innerWidth
    let height = mount.clientHeight || window.innerHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100)
    camera.position.set(0, 0.3, 7)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mount.appendChild(renderer.domElement)

    // ---- Doner spit group ----
    const group = new THREE.Group()
    scene.add(group)

    // Meat (lathe geometry)
    const pts = []
    const seg = 72
    for (let i = 0; i <= seg; i++) {
      const t = i / seg
      const y = -2 + t * 4
      const bulge = 0.72 + 0.42 * Math.sin(Math.PI * Math.min(t * 1.05, 1))
      const taper = 1.18 - t * 1.04
      const ripple = 1 + 0.022 * Math.sin(t * 40)
      const r = Math.max(0.05, taper * bulge * ripple)
      pts.push(new THREE.Vector2(r, y))
    }
    const meatGeo = new THREE.LatheGeometry(pts, 100)
    const meatMat = new THREE.MeshStandardMaterial({ color: 0x82431c, roughness: 0.6, metalness: 0.1 })
    const meat = new THREE.Mesh(meatGeo, meatMat)
    group.add(meat)

    // Skewer
    const skewerMat = new THREE.MeshStandardMaterial({ color: 0xdadada, metalness: 1, roughness: 0.18 })
    const skewer = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 5.4, 20), skewerMat)
    skewer.position.y = 0.25
    group.add(skewer)
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.13, 24, 24), skewerMat)
    knob.position.y = 2.95
    group.add(knob)

    // ---- Lights ----
    scene.add(new THREE.AmbientLight(0xffffff, 1.3))
    const dir = new THREE.DirectionalLight(0xffffff, 3.4)
    dir.position.set(4, 6, 5)
    scene.add(dir)
    const greenL = new THREE.PointLight(0x7cff1e, 40, 24)
    greenL.position.set(-4.5, 1.5, 2.5)
    scene.add(greenL)
    const warmL = new THREE.PointLight(0xff7a2f, 22, 20)
    warmL.position.set(4.5, -1, 2.5)
    scene.add(warmL)
    const greenL2 = new THREE.PointLight(0x39ff7a, 24, 22)
    greenL2.position.set(0, 3.5, -2)
    scene.add(greenL2)

    // ---- Particles ----
    const N = 220
    const positions = new Float32Array(N * 3)
    for (let i = 0; i < N; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6
    }
    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const pMat = new THREE.PointsMaterial({ color: 0x9dff3c, size: 0.045, transparent: true, opacity: 0.65, depthWrite: false })
    const particles = new THREE.Points(pGeo, pMat)
    scene.add(particles)

    // ---- Pointer parallax ----
    let mx = 0, my = 0
    const onMove = (e) => {
      mx = e.clientX / window.innerWidth - 0.5
      my = e.clientY / window.innerHeight - 0.5
    }
    window.addEventListener('pointermove', onMove)

    // ---- Animation loop ----
    let raf
    let last = performance.now()
    const animate = () => {
      raf = requestAnimationFrame(animate)
      const now = performance.now()
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      group.rotation.y += dt * 0.45
      group.position.y = Math.sin(now * 0.0012) * 0.12
      particles.rotation.y += dt * 0.03
      camera.position.x += (mx * 0.9 - camera.position.x) * 0.04
      camera.position.y += (0.3 - my * 0.5 - camera.position.y) * 0.04
      camera.lookAt(0, 0.1, 0)
      renderer.render(scene, camera)
    }
    animate()

    // ---- Resize ----
    const onResize = () => {
      width = mount.clientWidth || window.innerWidth
      height = mount.clientHeight || window.innerHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onMove)
      meatGeo.dispose(); meatMat.dispose(); pGeo.dispose(); pMat.dispose()
      skewerMat.dispose(); renderer.dispose()
      if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={mountRef} className="w-full h-full" />
}
