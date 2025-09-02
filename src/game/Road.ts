import * as THREE from 'three'
import { Colors } from './Colors'

export class Road {
  group: THREE.Group
  segments: THREE.Mesh[] = []
  length = 60
  segmentCount = 8

  constructor() {
    this.group = new THREE.Group()
    const geom = new THREE.PlaneGeometry(6, this.length)
    geom.rotateX(-Math.PI / 2)

    // Road material with subtle blue tint
    const mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x0b0b14),
      metalness: 0.1,
      roughness: 0.8
    })

    for (let i = 0; i < this.segmentCount; i++) {
      const m = new THREE.Mesh(geom, mat)
      m.position.z = -i * this.length
      m.receiveShadow = true
      this.group.add(m)
      this.segments.push(m)
    }

    // lane lines
    const lineGeom = new THREE.PlaneGeometry(0.05, this.length)
    lineGeom.rotateX(-Math.PI/2)
    const lineMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xccccff) })
    for (let i=-1;i<=1;i++){
      if(i===0) continue
      for (let j=0;j<this.segmentCount;j++){
        const l = new THREE.Mesh(lineGeom, lineMat)
        l.position.set(i*1.0, 0.01, -j * this.length)
        this.group.add(l)
      }
    }

    // guard rails glow
    const railGeom = new THREE.PlaneGeometry(0.1, this.length)
    railGeom.rotateX(-Math.PI/2)
    const left = new THREE.Mesh(railGeom, new THREE.MeshBasicMaterial({ color: new THREE.Color(Colors.spiderRed) }))
    left.position.set(-3.2, 0.02, 0)
    this.group.add(left)
    const right = new THREE.Mesh(railGeom, new THREE.MeshBasicMaterial({ color: new THREE.Color(Colors.neonBlue) }))
    right.position.set(3.2, 0.02, 0)
    this.group.add(right)
  }

  update(speed: number) {
    for (const s of this.segments) {
      s.position.z += speed
      if (s.position.z > this.length) {
        s.position.z -= this.length * this.segmentCount
      }
    }
  }
}
