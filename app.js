const instruments = [
  {symbol:"USTEC", lot:"0.05", desc:"NASDAQ 100"},
  {symbol:"XAUUSD", lot:"0.01", desc:"Gold"},
  {symbol:"EURUSD", lot:"0.02", desc:"Euro / US Dollar"},
  {symbol:"BTCUSD", lot:"0.02", desc:"Bitcoin"}
];
const watchlist = document.getElementById("watchlist");
const marketRows = document.getElementById("marketRows");
function renderMarkets(){
  watchlist.innerHTML = instruments.map(x=>`<div class="market-item"><div><span class="market-name">${x.symbol}</span><span class="market-sub">${x.desc}</span></div><span class="lot">Lot ${x.lot}</span><span class="unavailable">No live quote</span></div>`).join("");
  marketRows.innerHTML = instruments.map(x=>`<tr><td><b>${x.symbol}</b><div class="market-sub">${x.desc}</div></td><td>${x.lot}</td><td class="unavailable">Unavailable</td><td class="unavailable">Unavailable</td><td><span class="lock">WAITING FOR MT5</span></td></tr>`).join("");
}
renderMarkets();
const titles={overview:"Overview",markets:"Markets",signals:"Signals",positions:"Positions",history:"Trade history",risk:"Risk controls",settings:"Settings"};
document.querySelectorAll(".nav").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".nav").forEach(n=>n.classList.remove("active"));
  document.querySelectorAll(".view").forEach(v=>v.classList.remove("active"));
  btn.classList.add("active");
  document.getElementById("view-"+btn.dataset.view).classList.add("active");
  document.getElementById("pageTitle").textContent=titles[btn.dataset.view];
  document.getElementById("sidebar").classList.remove("open");
}));
document.getElementById("menuBtn").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
document.getElementById("saveLots").addEventListener("click",()=>{
  const values={};
  for(const x of instruments){
    const el=document.getElementById("lot-"+x.symbol);
    const v=Number(el.value);
    if(!Number.isFinite(v)||v<=0){document.getElementById("saveMsg").textContent="Enter a valid positive lot size for every instrument.";return;}
    values[x.symbol]=v;
  }
  localStorage.setItem("ict-smc-lots",JSON.stringify(values));
  instruments.forEach(x=>x.lot=values[x.symbol].toFixed(2));
  renderMarkets();
  document.getElementById("saveMsg").textContent="Saved in this browser only. Broker execution remains disabled.";
});
try{
  const saved=JSON.parse(localStorage.getItem("ict-smc-lots")||"{}");
  instruments.forEach(x=>{if(saved[x.symbol]){x.lot=Number(saved[x.symbol]).toFixed(2);document.getElementById("lot-"+x.symbol).value=x.lot;}});
  renderMarkets();
}catch(e){}
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
