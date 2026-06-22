
const secret='0310';
const startDate=new Date('2025-01-01');
const text=`احلي حاجه ف حياتي ❤️
أنا مليش غيرك ❤️
وبحبك اوي اوي اوي 💖🥰
انتي سبب فرحتي ❤️`;

function unlock(){
if(document.getElementById('password').value!==secret){alert('كلمة السر غير صحيحة');return;}
document.getElementById('lock').style.display='none';
document.getElementById('site').classList.remove('hidden');
typeText();
updateDays();
}
function typeText(){
let i=0;const e=document.getElementById('message');
const t=setInterval(()=>{e.textContent+=text[i]||'';i++;if(i>text.length)clearInterval(t)},25);
}
function updateDays(){
const d=Math.floor((new Date()-startDate)/86400000);
document.getElementById('days').innerHTML=`⏳ مع بعض منذ ${d} يوم ❤️`;
}
