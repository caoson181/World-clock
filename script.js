const cities = [
{code:"VN",name:"Hanoi, Vietnam",tz:"Asia/Bangkok"},
{code:"MM",name:"Yangon, Myanmar",tz:"Asia/Yangon"},
{code:"KR",name:"Seoul, Korea",tz:"Asia/Seoul"},
{code:"JP",name:"Tokyo, Japan",tz:"Asia/Tokyo"},
{code:"SG",name:"Singapore",tz:"Asia/Singapore"},
{code:"MY",name:"Kuala Lumpur, Malaysia",tz:"Asia/Kuala_Lumpur"},
{code:"US",name:"New York, USA",tz:"America/New_York"},
{code:"UK",name:"London, UK",tz:"Europe/London"},
{code:"FR",name:"Paris, France",tz:"Europe/Paris"}
];

const container = document.getElementById("clockContainer");

cities.forEach((c,i)=>{

container.innerHTML += `
<div class="card">

<div class="city">${c.code} ${c.name}</div>

<div class="digital" id="digital${i}">00:00:00</div>
<div class="date" id="date${i}"></div>

<div class="clock analog">

<div class="numbers"></div>

<div class="hand hour" id="hour${i}"></div>
<div class="hand minute" id="minute${i}"></div>
<div class="hand second" id="second${i}"></div>

<div class="center"></div>

</div>

</div>
`;
});

function updateClocks(){

cities.forEach((c,i)=>{

let now = new Date();

let time = new Date(
now.toLocaleString("en-US",{timeZone:c.tz})
);

let h = time.getHours();
let m = time.getMinutes();
let s = time.getSeconds();

document.getElementById(`digital${i}`).innerText =
String(h).padStart(2,'0')+" : "+
String(m).padStart(2,'0')+" : "+
String(s).padStart(2,'0');

document.getElementById(`date${i}`).innerText =
time.toDateString();

let hourDeg = (h%12)*30 + m*0.5;
let minDeg = m*6;
let secDeg = s*6;

document.getElementById(`hour${i}`).style.transform =
`translateX(-50%) rotate(${hourDeg}deg)`;

document.getElementById(`minute${i}`).style.transform =
`translateX(-50%) rotate(${minDeg}deg)`;

document.getElementById(`second${i}`).style.transform =
`translateX(-50%) rotate(${secDeg}deg)`;

});

document.querySelectorAll(".numbers").forEach(clock=>{

for(let n=1;n<=12;n++){

let number=document.createElement("div");
number.className="number";

number.style.transform=`rotate(${n*30}deg)`;

number.innerHTML=`<span style="transform:rotate(-${n*30}deg)">${n}</span>`;

clock.appendChild(number);

}

});

}

setInterval(updateClocks,1000);
updateClocks();


document.getElementById("mode").addEventListener("change",function(){

let mode = this.value;

document.querySelectorAll(".digital").forEach(e=>{
e.style.display = (mode=="analog") ? "none" : "block";
});

document.querySelectorAll(".analog").forEach(e=>{
e.style.display = (mode=="digital") ? "none" : "block";
});

});