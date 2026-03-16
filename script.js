


let currentSong = new Audio()
let songs = []
let currentIndex = 0

function formatTime(seconds){

let minutes = Math.floor(seconds / 60)
let secs = Math.floor(seconds % 60)

if(secs < 10){
secs = "0" + secs
}

return minutes + ":" + secs

}


async function getSongs(){

// let a = await fetch("https://fluffy-beijinho-1366dd.netlify.app/songs/")
// let a = await fetch("http://127.0.0.1:3000/songs/")
let songs = [
  "songs/Akon - Right Now (Na Na Na).mp3",
  "songs/Akon - Smack That ft. Eminem.mp3",
  "songs/Alex Warren - Ordinary.mp3",
  "songs/Charlie Puth - Attention.mp3",
  "songs/Chris Grey - LET THE WORLD BURN.mp3",
  "songs/Follow You - Noizy.mp3",
  "songs/I Wanna Be Yours - Arctic Monkeys.mp3",
  "songs/Jhol - Coke Studio Pakistan.mp3",
  "songs/Prabh Singh Ft Jay Trak - 945.mp3",
  "songs/The Neighbourhood - Sweater Weather.mp3",
  "songs/The Weeknd - Starboy ft. Daft Punk.mp3",
  "songs/yung kai - blue.mp3"
];




return songs
}


function playMusic(index){

currentIndex = index

currentSong.src = songs[index]
currentSong.play()

// song name
let songName = decodeURIComponent(songs[index])
songName = songName.split("/").pop().split("\\").pop()
songName = songName.replace(".mp3","")
songName = songName.replace("(Official Video)","")

let parts = songName.split(" - ")
songName = parts[0] + " - " + parts[1]

document.querySelector(".songtitle").innerText = songName


// card ki image lena
let cards = document.querySelectorAll(".song-card")
let imgSrc = cards[index].querySelectorAll("img")[1].src

// play bar me image set
document.querySelector(".songimg").src = imgSrc

document.getElementById("play").src = "pause.svg"

}

async function main(){

songs = await getSongs()

let cards = document.querySelectorAll(".song-card")

cards.forEach((card,index)=>{

card.addEventListener("click", ()=>{

playMusic(index)

})

})

}

main()



// PLAY / PAUSE BUTTON

document.getElementById("play").addEventListener("click",()=>{

if(currentSong.paused){

currentSong.play()
document.getElementById("play").src="pause.svg"

}

else{

currentSong.pause()
document.getElementById("play").src="play.svg"

}

})



// TIME UPDATE

currentSong.addEventListener("timeupdate", ()=>{

let percent = (currentSong.currentTime / currentSong.duration) * 100

document.querySelector(".circle").style.left = percent + "%"

document.querySelector(".songtime").innerHTML =
formatTime(currentSong.currentTime) + " / " + formatTime(currentSong.duration)

})



// SEEK BAR CLICK

document.querySelector(".seek-bar").addEventListener("click", e=>{

let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100

document.querySelector(".circle").style.left = percent + "%"

currentSong.currentTime = (currentSong.duration * percent) / 100

})



// NEXT BUTTON


document.getElementById("next").addEventListener("click", ()=>{

currentIndex++

if(currentIndex >= songs.length){

currentIndex = 0

}

playMusic(currentIndex)

})



// PREVIOUS BUTTON



document.getElementById("previous").addEventListener("click", ()=>{

currentIndex--

if(currentIndex < 0){

currentIndex = songs.length - 1

}

playMusic(currentIndex)


})