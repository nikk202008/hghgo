
const music=document.getElementById("bgm");
function nextPage(n){
document.querySelector(".active").classList.remove("active");
document.getElementById("page"+n).classList.add("active");
music.play();
}
function loadImage(e){
const img=document.getElementById("preview");
img.src=URL.createObjectURL(e.target.files[0]);
img.style.display="block";
}
