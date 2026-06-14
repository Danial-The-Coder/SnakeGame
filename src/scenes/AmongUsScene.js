import Phaser from 'phaser'
import { Scene } from 'phaser';

export class AmongUsScene extends Scene {
    constructor() {
        super('among-us-scene')
    }
    preload() {
        this.load.image("Cyan", "assets/Cyan.png")
        this.load.image("Maps", "assets/Maps.png")
    }
    create() {
        this.add.image(960, 540, "Maps")
        this.add.image(1000, 200, "Cyan").setScale(0.5)
    }
}