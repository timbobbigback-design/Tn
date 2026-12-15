const movies = [
  {title:"Spider-Man: Into the Spider-Verse",genre:"Animation",year:2018,emoji:"🕷️",colors:["#ec4899","#312e81"],desc:"A bold animated superhero adventure."},
  {title:"The Martian",genre:"Sci-Fi",year:2015,emoji:"🚀",colors:["#f97316","#7c2d12"],desc:"A stranded astronaut tries to survive."},
  {title:"Paddington 2",genre:"Comedy",year:2017,emoji:"🐻",colors:["#f59e0b","#9a3412"],desc:"A warm, funny family adventure."},
  {title:"How to Train Your Dragon",genre:"Adventure",year:2010,emoji:"🐉",colors:["#0ea5e9","#164e63"],desc:"An unlikely friendship takes flight."},
  {title:"Kubo and the Two Strings",genre:"Animation",year:2016,emoji:"🎎",colors:["#8b5cf6","#312e81"],desc:"A magical quest full of heart."},
  {title:"Guardians of the Galaxy",genre:"Sci-Fi",year:2014,emoji:"🌌",colors:["#7c3aed","#be185d"],desc:"A team of misfits saves the galaxy."},
  {title:"The LEGO Movie",genre:"Comedy",year:2014,emoji:"🧱",colors:["#facc15","#ea580c"],desc:"An ordinary minifigure has an extraordinary day."},
  {title:"Jumanji: Welcome to the Jungle",genre:"Adventure",year:2017,emoji:"🌴",colors:["#16a34a","#14532d"],desc:"Players get pulled into a wild game."}
];
let activeFilter = "All";
const grid = document.getElementById("movieGrid");
function renderMovies(){
  const query = document.getElementById("movieSearch").value.toLowerCase().trim();
  const filtered = movies.filter(m => (activeFilter==="All" || m.genre===activeFilter) && (m.title.toLowerCase().includes(query) || m.genre.toLowerCase().includes(query)));
  grid.innerHTML = filtered.length ? filtered.map(m => `
    <article class="movie-card">
      <div class="movie-art" style="background:radial-gradient(circle at 50% 30%,${m.colors[0]},${m.colors[1]})"><span>${m.emoji}</span></div>
      <div class="movie-info"><h3>${m.title}</h3><p>${m.year} · ${m.genre}</p><span class="tag">${m.desc}</span></div>
    </article>`).join("") : '<p class="fine-print">No movies found. Try another search.</p>';
}
renderMovies();
document.getElementById("movieSearch").addEventListener("input",renderMovies);
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelector(".filter.active").classList.remove("active");
  btn.classList.add("active"); activeFilter=btn.dataset.filter; renderMovies();
}));

// Click Dash
let score=0, seconds=10, active=false, tick=null;
const target=document.getElementById("target");
const startClick=document.getElementById("startClick");
function endClick(){
  active=false; clearInterval(tick); target.disabled=true;
  document.getElementById("clickMessage").textContent=`Time! Final score: ${score}`;
  startClick.textContent="Play again";
}
startClick.addEventListener("click",()=>{
  clearInterval(tick); score=0; seconds=10; active=true;
  document.getElementById("score").textContent=score;
  document.getElementById("time").textContent=seconds;
  document.getElementById("clickMessage").textContent="Go, go, go!";
  target.disabled=false; startClick.textContent="Game running…";
  tick=setInterval(()=>{seconds--;document.getElementById("time").textContent=seconds;if(seconds<=0)endClick()},1000);
});
target.disabled=true;
target.addEventListener("click",()=>{if(!active)return;score++;document.getElementById("score").textContent=score;});

// Number Guess
let secret=Math.floor(Math.random()*20)+1, tries=0;
function resetGuess(){secret=Math.floor(Math.random()*20)+1;tries=0;document.getElementById("guessMessage").textContent="New number picked. Good luck!";document.getElementById("guessInput").value="";}
document.getElementById("newNumber").addEventListener("click",resetGuess);
document.getElementById("guessForm").addEventListener("submit",e=>{
  e.preventDefault();const n=Number(document.getElementById("guessInput").value);if(n<1||n>20)return;
  tries++;const msg=document.getElementById("guessMessage");
  if(n===secret){msg.textContent=`You got it in ${tries} ${tries===1?"guess":"guesses"}! 🎉`;secret=Math.floor(Math.random()*20)+1;tries=0;}
  else msg.textContent=n<secret?"Too low — try higher!":"Too high — try lower!";
});

// Reaction Test
const pad=document.getElementById("reactionPad"), reactionMessage=document.getElementById("reactionMessage");
let reactionState="idle", startAt=0, timeout=null, best=null;
pad.addEventListener("click",()=>{
  if(reactionState==="idle"||reactionState==="done"){
    clearTimeout(timeout);reactionState="waiting";pad.className="reaction-pad waiting";pad.textContent="Wait for green…";reactionMessage.textContent="Don't click too early!";
    timeout=setTimeout(()=>{reactionState="go";startAt=performance.now();pad.className="reaction-pad go";pad.textContent="CLICK NOW!"},1200+Math.random()*2800);
  } else if(reactionState==="waiting"){
    clearTimeout(timeout);reactionState="done";pad.className="reaction-pad";pad.textContent="Too soon! Try again";reactionMessage.textContent="Jumped the gun — click to restart.";
  } else if(reactionState==="go"){
    const ms=Math.round(performance.now()-startAt);best=best===null?ms:Math.min(best,ms);reactionState="done";pad.className="reaction-pad";pad.textContent=`${ms} ms — play again`;reactionMessage.textContent=`Your best time: ${best} ms`;
  }
});
