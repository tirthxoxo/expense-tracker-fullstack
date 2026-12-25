let token=localStorage.token;
async function auth(url){const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:email.value,password:pass.value})});
const d=await r.json();if(d.token){token=d.token;localStorage.token=token;show()}else alert(d.error)}
function show(){document.getElementById('auth').style.display='none';document.getElementById('app').style.display='block';load()}
async function load(){const r=await fetch('/api/transactions',{headers:{Authorization:'Bearer '+token}});const ts=await r.json();
bal.textContent=ts.reduce((s,t)=>s+ +t.amount,0);
list.innerHTML=ts.map(t=>`<li><span>${t.text} (${t.category})</span><span class="${t.amount>=0?'pos':'neg'}">₹${t.amount} <a href="#" onclick="del(${t.id});return false">✕</a></span></li>`).join('')}
async function add(){await fetch('/api/transactions',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},
body:JSON.stringify({text:text.value,amount:+amount.value,category:cat.value})});load()}
async function del(id){await fetch('/api/transactions/'+id,{method:'DELETE',headers:{Authorization:'Bearer '+token}});load()}
function logout(){localStorage.removeItem('token');location.reload()}
if(token)show();