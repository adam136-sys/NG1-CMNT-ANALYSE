const teams=[
 {team:"NG1 ALPHA",kills:32,placement:1,points:44,booyah:"YES"},
 {team:"NG1 OMEGA",kills:27,placement:2,points:38,booyah:"NO"},
 {team:"NG1 RUSH",kills:24,placement:3,points:34,booyah:"YES"},
 {team:"NG1 ELITE",kills:19,placement:4,points:29,booyah:"NO"},
 {team:"NG1 WARRIORS",kills:17,placement:5,points:25,booyah:"NO"},
 {team:"NG1 PRIME",kills:14,placement:6,points:21,booyah:"NO"}
];
const players=[
 ["ZERO","NG1 ALPHA",11,2450,"MVP"],
 ["NG1 X","NG1 OMEGA",9,2190,"ACTIVE"],
 ["RAYZ","NG1 RUSH",8,2030,"ACTIVE"],
 ["K1NG","NG1 ELITE",7,1880,"ACTIVE"],
 ["NERO","NG1 WARRIORS",6,1710,"ACTIVE"],
 ["S7","NG1 PRIME",5,1600,"ACTIVE"]
];

function render(){
 const tb=document.querySelector("#teamsTable tbody");tb.innerHTML="";
 teams.forEach((t,i)=>tb.innerHTML+=`<tr><td>${i+1}</td><td><b>${t.team}</b></td><td>${t.kills}</td><td>${t.placement}</td><td><b>${t.points}</b></td><td>${t.booyah}</td></tr>`);
 const pb=document.querySelector("#playersTable tbody");pb.innerHTML="";
 players.forEach((p,i)=>pb.innerHTML+=`<tr><td>${i+1}</td><td><b>${p[0]}</b></td><td>${p[1]}</td><td>${p[2]}</td><td>${p[3].toLocaleString()}</td><td>${p[4]}</td></tr>`);
 document.getElementById("teamCount").textContent=teams.length;
 document.getElementById("playerCount").textContent=players.length;
 document.getElementById("totalKills").textContent=teams.reduce((a,b)=>a+b.kills,0);
 document.getElementById("totalPoints").textContent=teams.reduce((a,b)=>a+b.points,0);
 document.getElementById("logoGrid").innerHTML=teams.map(t=>`<div class="logo">${t.team}</div>`).join("");
}
function copyTable(id){
 const table=document.getElementById(id);const text=[...table.rows].map(r=>[...r.cells].map(c=>c.innerText).join("\\t")).join("\\n");
 navigator.clipboard.writeText(text);alert("Table copied!");
}
function downloadCSV(){
 let csv="Rank,Team,Kills,Placement,Points,Booyah\\n"+teams.map((t,i)=>`${i+1},${t.team},${t.kills},${t.placement},${t.points},${t.booyah}`).join("\\n");
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="NG1_CMNT_ANALYSE.csv";a.click();
}
document.querySelectorAll('input[type=color]').forEach(x=>x.addEventListener("input",e=>{
 if(e.target.id==="bgColor")document.body.style.background=e.target.value;
 if(e.target.id==="textColor")document.body.style.color=e.target.value;
 if(e.target.id==="accentColor")document.documentElement.style.setProperty("--red",e.target.value);
 if(e.target.id==="tableColor")document.documentElement.style.setProperty("--panel",e.target.value);
}));
document.getElementById("sampleBtn").onclick=()=>{render();document.getElementById("fileStatus").textContent="Sample results loaded.";};
document.getElementById("clearBtn").onclick=()=>{document.querySelector("#teamsTable tbody").innerHTML="";document.querySelector("#playersTable tbody").innerHTML="";document.getElementById("fileStatus").textContent="Tables cleared.";};
document.getElementById("fileInput").onchange=e=>{if(e.target.files[0])document.getElementById("fileStatus").textContent="Loaded: "+e.target.files[0].name;};
render();
