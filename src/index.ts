
const combatants: Enemy[] = []

abstract class Enemy {
    constructor(
        private name: string,
        private health: number,
        private maxHealth: number,
        private isAlive: boolean,
        private damage: number
    ) {}


get currentHealth(): number {
    return this.health
}
get maxHeatlh(): number {
    return this.maxHealth
}
set receiveDamage(value: number) {
      if (value > 0) {
        this.health = this.health - value
    }
    if(this.health < 0) {
        this.isAlive = false;
    }
}




}