import * as THREE from 'three'

class TrafficCar {
  mesh: THREE.Mesh
  lane: number
  z: number
  speed: number

  constructor(lane: number, z: number) {
    this.lane = lane
    this.z = z
    this.speed = 0.25 + Math.random() * 0.5
    const g = new THREE.BoxGeometry(0.9, 0.3, 1.6)
    const m = new THREE.MeshStandardMaterial({ color: new THREE.Color().setHSL(Math.random(), 0.6, 0.5) })
    this.mesh = new THREE.Mesh(g, m)
    this.mesh.castShadow = true
    this.mesh.position.set(lane * 1.6, 0.25, z)
  }

  update(dt: number, playerZ: number) {
    this.z += this.speed * dt * 30
    this.mesh.position.z = this.z

    // recycle ahead of player if passed
    if (this.z > playerZ + 10) {
      this.z -= 80 + Math.random() * 40
      this.mesh.position.z = this.z
    }
  }
}

export class Traffic {
  group: THREE.Group
  cars: TrafficCar[] = []
  lanes = [-1, 0, 1]

  constructor(count = 8) {
    this.group = new THREE.Group()
    for (let i = 0; i < count; i++) {
      const lane = this.lanes[Math.floor(Math.random() * this.lanes.length)]
      const z = -20 - Math.random() * 80
      const tc = new TrafficCar(lane, z)
      this.cars.push(tc)
      this.group.add(tc.mesh)
    }
  }

  update(dt: number, playerZ: number) {
    for (const c of this.cars) c.update(dt, playerZ)
  }

  collides(playerPos: THREE.Vector3): boolean {
    for (const c of this.cars) {
      const dx = Math.abs(c.mesh.position.x - playerPos.x)
      const dz = Math.abs(c.mesh.position.z - playerPos.z)
      if (dx < 0.9 && dz < 1.2) return true
    }
    return false
  }
}
