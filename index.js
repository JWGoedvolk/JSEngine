// Canvas set up
const canvas = document.querySelector('canvas');
const c = canvas.getContext('2d');

canvas.width = 1024
canvas.height = 576

c.fillRect(0, 0, canvas.width, canvas.height);

// Class Definitions
class Sprite{
    constructor({position, velocity, size, color}){
        this.position = position;
        this.velocity = velocity;
        this.size = size;
        this.lastKey;
        this.attackBox = {
            position: this.position,
            width: 100,
            height: 50
        }
        this.color = color;
    }
    
    draw(){
        // Character box
        c.fillStyle = this.color;
        c.fillRect(this.position.x, this.position.y, this.size.width, this.size.height);
        
        // Attack box
        c.fillStyle = 'green';
        c.fillRect(this.attackBox.position.x, this.attackBox.position.y, this.attackBox.width, this.attackBox.height);
    }
    
    update(){
        this.draw()
        
        // Move the sprite's position based on velocity
        this.position.y += this.velocity.y;
        this.position.x += this.velocity.x;
        
        if (this.position.y + this.size.height + this.velocity.y >= canvas.height) { // If we are grounded/on the bottom of the canvas
            this.velocity.y = 0 // Stop moving down
        }
        else { // We are not grounded
            this.velocity.y += physics.gravity // Speed up downwards
        }
    }
}

// Variables
const physics = {
    gravity: 0.7
}

const keys = {
    a: {
        pressed: false,
    },
    d: {
        pressed: false,
    },
    w: {
        pressed: false,
    },
    ArrowRight: {
        pressed: false,
    },
    ArrowLeft: {
        pressed: false,
    },
}

const player = new Sprite({
    position: {
        x: 0,
        y: 0,
    },
    velocity: {
        x: 0,
        y: 0,
    },
    size: {
        width: 50,
        height: 150
    },
    color: 'red'
})
const enemy = new Sprite({
    position: {
        x: 400,
        y: 100,
    },
    velocity: {
        x: 0,
        y: 0,
    },
    size: {
        width: 50,
        height: 150
    },
    color: 'blue'
})

// Start the game logic from here
function animate() {
    requestAnimationFrame(animate)
    
    // Clear background
    c.fillStyle = 'black'
    c.fillRect(0, 0, canvas.width, canvas.height);
    
    // Update player and enemy positions
    player.update()
    enemy.update()
    
    // Player movement
    player.velocity.x = 0
    if (keys.a.pressed && player.lastKey === 'a'){
        player.velocity.x = -5
    } 
    else if (keys.d.pressed && player.lastKey === 'd'){
        player.velocity.x = 5
    }
    
    // Enemy movement
    enemy.velocity.x = 0
    if (keys.ArrowLeft.pressed && enemy.lastKey === 'ArrowLeft'){
        enemy.velocity.x = -5
    }
    else if (keys.ArrowRight.pressed && enemy.lastKey === 'ArrowRight'){
        enemy.velocity.x = 5
    }
}

animate()

window.addEventListener('keydown', (event) => {
    // Player inputs
    switch (event.key) {
        case 'a':
            keys.a.pressed = true
            player.lastKey = 'a'
            break;
        case 'd':
            keys.d.pressed = true
            player.lastKey = 'd'
            break;
        case 'w':
            player.velocity.y = -20
            break
    }
    
    // Enemy inputs
    switch (event.key) {
        case 'ArrowLeft':
            keys.ArrowLeft.pressed = true
            enemy.lastKey = 'ArrowLeft'
            break;
        case 'ArrowRight':
            keys.ArrowRight.pressed = true
            enemy.lastKey = 'ArrowRight'
            break;
        case 'ArrowUp':
            enemy.velocity.y = -20
            break
    }
})

window.addEventListener('keyup', (event) => {
    // Player inputs
    switch (event.key) {
        case 'a':
            keys.a.pressed = false
            break;
        case 'd':
            keys.d.pressed = false
            break;
    }

    // Enemy inputs
    switch (event.key) {
        case 'ArrowLeft':
            keys.ArrowLeft.pressed = false
            enemy.lastKey = 'ArrowLeft'
            break;
        case 'ArrowRight':
            keys.ArrowRight.pressed = false
            enemy.lastKey = 'ArrowRight'
            break;
    }
})