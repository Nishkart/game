import * as THREE from 'three'
import { Colors } from './Colors'
import { Road } from './Road'
import { Car } from './Car'
import { Traffic } from './Traffic'
import type { InputState } from './Input'

export class Game {
  renderer: THREE.WebGLRenderer
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
  light: THREE.DirectionalLight

  road: Road
  car: Car
  traffic: Traffic

  input: InputState = { left: false, right: false, boost: false }
  lastTime = 0
  speed = 0.6 // world units/frame
  z = 0
  score = 0
  boost = 0

  canvas: HTMLCanvasElement

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.setSize(window.innerWidth, window.innerHeight)
    this.renderer.shadowMap.enabled = true

    this.scene = new THREE.Scene()
    this.scene.background = new THREE.Color(Colors.deepNavy)

    this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 200)
    this.camera.position.set(0, 2.5, 4)

    // lighting
    const hemi = new THREE.HemisphereLight(0x3355aa, 0x081020, 0.6)
    this.scene.add(hemi)
    this.light = new THREE.DirectionalLight(0xffffff, 0.8)
    this.light.position.set(5, 10, 5)
    this.light.castShadow = true
    this.scene.add(this.light)

    // fog for depth
    this.scene.fog = new THREE.FogExp2(new THREE.Color(Colors.deepNavy).getHex(), 0.05)

    // road + car + traffic
    this.road = new Road()
    this.scene.add(this.road.group)

    this.car = new Car()
    this.car.mesh.position.set(0, 0, 2)
    this.scene.add(this.car.mesh)

    this.traffic = new Traffic(10)
    this.scene.add(this.traffic.group)

    // background neon billboards
    const billG = new THREE.PlaneGeometry(4, 2)
    const redMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(Colors.spiderRed), transparent: true, opacity: 0.15 })
    const blueMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(Colors.neonBlue), transparent: true, opacity: 0.15 })
    const b1 = new THREE.Mesh(billG, redMat); b1.position.set(-6, 2, -10); b1.lookAt(this.camera.position); this.scene.add(b1)
    const b2 = new THREE.Mesh(billG, blueMat); b2.position.set(6, 2, -30); b2.lookAt(this.camera.position); this.scene.add(b2)

    window.addEventListener('resize', () => this.onResize())
    this.onResize()
  }

  onResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(window.innerWidth, window.innerHeight)
  }

  update(t: number) {
    const dt = Math.min(0.05, (t - this.lastTime) / 1000 || 0)
    this.lastTime = t

    // input -> lane change
    if (this.input.left) this.car.setLane(this.car.lane - 1)
    if (this.input.right) this.car.setLane(this.car.lane + 1)

    // speed & boost
    const baseSpeed = 0.6 + Math.min(0.8, this.score / 50000) // ramps up with score
    if (this.input.boost && this.boost > 0) {
      this.speed = baseSpeed * 2.0
      this.boost -= 40 * dt
      this.setBoostBar(this.boost)
    } else {
      this.speed = baseSpeed
      this.boost = Math.min(100, this.boost + 10 * dt) // trickle refill
      this.setBoostBar(this.boost)
    }

    // move world towards camera
    this.z += this.speed
    this.road.update(this.speed)
    this.car.update(dt * (this.speed*1.5))

    // traffic
    this.traffic.update(dt, this.car.mesh.position.z)

    // collision
    if (this.traffic.collides(this.car.mesh.position)) {
      this.gameOver()
      return
    }

    // camera follow
    const targetCamZ = this.car.mesh.position.z + 4
    this.camera.position.lerp(new THREE.Vector3(this.car.mesh.position.x*0.4, 2.5, targetCamZ), 0.08)
    this.camera.lookAt(this.car.mesh.position.x, 0.5, this.car.mesh.position.z - 4)

    // score
    this.score += Math.floor(this.speed * 10)
    const speedKmh = Math.floor(this.speed * 280)
    const scoreEl = document.getElementById('score'); if (scoreEl) scoreEl.textContent = String(this.score)
    const speedEl = document.getElementById('speed'); if (speedEl) speedEl.textContent = String(speedKmh)

    // render
    this.renderer.render(this.scene, this.camera)
  }

  setBoostBar(val: number) {
    const el = document.getElementById('boostbar') as HTMLDivElement | null
    if (el) el.style.width = Math.max(0, Math.min(100, val)) + '%'
  }

  gameOver() {
    // simple reset for MVP
    alert('Crashed! Score: ' + this.score)
    window.location.reload()
  }
}
