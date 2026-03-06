const canvas = document.getElementById("gameCanvas")
const ctx = canvas.getContext("2d")

canvas.width = 400
canvas.height = 600

let bird = {x:80,y:200,velocity:0}
let gravity = 0.5

let pipes = []

let score = 0
let highScore = localStorage.getItem("highScore") || 0

let gameRunning = false

let birdFrame = 0

const birdImgs = [new Image(), new Image()]

birdImgs[0].src = "assets/bird1.png"
birdImgs[1].src = "assets/bird2.png"

const pipeImg = new Image()
pipeImg.src = "assets/pipe.png"

const bg = new Image()
bg.src = "assets/bg.png"

const scoreSound = new Audio("assets/score.wav")
const gameoverSound = new Audio("assets/gameover.wav")

function startGame(){
document.getElementById("menu").style.display="none"
gameRunning=true
loop()
}

function restartGame(){

pipes=[]
score=0
bird.y=200
bird.velocity=0

document.getElementById("gameover").style.display="none"

gameRunning=true

loop()
}

function spawnPipe(){

let height = Math.random()*250 + 120

pipes.push({
x:400,
height:height
})

}

setInterval(()=>{

if(gameRunning){

spawnPipe()

}

},2000)

document.addEventListener("keydown",()=>{

bird.velocity = -8

})

function update(){

bird.velocity += gravity
bird.y += bird.velocity

pipes.forEach(pipe=>{

pipe.x -= 3

if(pipe.x < bird.x && !pipe.passed){
    pipe.passed = true
    score++
    scoreSound.play()
}

if(

bird.x < pipe.x + 70 &&
bird.x + 40 > pipe.x &&
(bird.y < pipe.height || bird.y + 40 > pipe.height + 160)

){

gameOver()

}

})

if(bird.y > canvas.height || bird.y < 0){

gameOver()

}

}

function draw(){

ctx.drawImage(bg,0,0,400,600)

pipes.forEach(pipe=>{

ctx.drawImage(pipeImg,pipe.x,pipe.height+160,70,400)

ctx.save()
ctx.scale(1,-1)

ctx.drawImage(pipeImg,pipe.x,-pipe.height,70,400)

ctx.restore()

})

birdFrame += 0.2

let frame = Math.floor(birdFrame) % 2

ctx.drawImage(birdImgs[frame],bird.x,bird.y,40,40)

ctx.fillStyle="white"
ctx.font="30px Arial"

ctx.fillText("Score: "+score,10,40)

ctx.fillText("High: "+highScore,10,80)

}

function gameOver(){

gameRunning=false

gameoverSound.play()

if(score > highScore){

highScore = score

localStorage.setItem("highScore",highScore)

}

document.getElementById("gameover").style.display="block"

document.getElementById("finalScore").innerText="Score: "+score

}

function loop(){

if(!gameRunning) return

update()
draw()

requestAnimationFrame(loop)

}
