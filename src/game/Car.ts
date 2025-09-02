import * as THREE from 'three'
import { Colors } from './Colors'

export class Car {
  mesh: THREE.Group
  lane = 0 // -1, 0, 1
  hue = 210 // default blueish hue

  constructor() {
    this.mesh = new THREE.Group()

    // body
    const bodyGeo = new THREE.BoxGeometry(0.9, 0.3, 1.8)
    const bodyMat = new THREE.MeshStandardMaterial({ color: new THREE.Color('hsl(' + this.hue + ', 80%, 55%)') })
    const body = new THREE.Mesh(bodyGeo, bodyMat)
    body.castShadow = true
    body.position.y = 0.25
    this.mesh.add(body)

    // canopy
    const cabGeo = new THREE.BoxGeometry(0.6, 0.25, 0.8)
    const cabMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(0x111122), metalness: 0.3, roughness: 0.2 })
    const cab = new THREE.Mesh(cabGeo, cabMat)
    cab.position.set(0, 0.45, 0.1)
    cab.castShadow = true
    this.mesh.add(cab)

    // underglow
    const glow = new THREE.PointLight(Colors.neonBlue, 0.8, 3, 2)
    glow.position.set(0, 0.2, 0)
    this.mesh.add(glow)
  }

  setLane(n: number) {
    this.lane = Math.max(-1, Math.min(1, n))
  }

  update(dt: number) {
    // smooth x target based on lane
    const targetX = this.lane * 1.6
    this.mesh.position.x += (targetX - this.mesh.position.x) * Math.min(1, dt*10)
  }

  setHue(h: number) {
    this.hue = h
    const body = this.mesh.children.find(m => (m as any).isMesh) as THREE.Mesh
    if (body && (body.material as THREE.MeshStandardMaterial)) {
      (body.material as THREE.MeshStandardMaterial).color = new THREE.Color('hsl(' + this.hue + ', 80%, 55%)')
      ;(body.material as THREE.MeshStandardMaterial).needsUpdate = true
    }
  }
}
