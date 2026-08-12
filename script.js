const weddingDate = new Date("2026-08-23T11:00:00+05:30").getTime();

function updateCountdown(){
  const now = Date.now();
  const diff = weddingDate - now;
  const ids = ["days","hours","minutes","seconds"];
  if(diff <= 0){
    document.getElementById("countdown").innerHTML =
      '<div style="width:100%"><strong style="font-size:34px">THE DAY IS HERE</strong></div>';
    return;
  }
  const values = [
    Math.floor(diff / 86400000),
    Math.floor((diff % 86400000) / 3600000),
    Math.floor((diff % 3600000) / 60000),
    Math.floor((diff % 60000) / 1000)
  ];
  values.forEach((v,i)=>document.getElementById(ids[i]).textContent=String(v).padStart(2,"0"));
}
updateCountdown();
setInterval(updateCountdown,1000);

const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{ if(entry.isIntersecting) entry.target.classList.add("visible"); });
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

let player;
window.onYouTubeIframeAPIReady = function(){};
const tag=document.createElement("script");
tag.src="https://www.youtube.com/iframe_api";
document.head.appendChild(tag);

document.getElementById("musicButton").addEventListener("click",()=>{
  const iframe=document.getElementById("youtubePlayer");
  if(!player){
    player = new YT.Player("youtubePlayer");
    setTimeout(()=>{ player.playVideo(); },500);
  }else{
    const state=player.getPlayerState();
    if(state===1){ player.pauseVideo(); }
    else { player.playVideo(); }
  }
});
