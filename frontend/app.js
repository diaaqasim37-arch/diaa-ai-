const $=id=>document.getElementById(id);
let mode="chat", messages=[], attachments=[];
const labels={
 en:{new:"New conversation",workspace:"WORKSPACE",chat:"AI Assistant",code:"Coding",analysis:"Analysis",email:"Email writer",research:"Research",settings:"Settings"},
 ar:{new:"محادثة جديدة",workspace:"مساحة العمل",chat:"المساعد الذكي",code:"البرمجة",analysis:"التحليل",email:"كاتب الإيميلات",research:"البحث",settings:"الإعدادات"},
 de:{new:"Neues Gespräch",workspace:"ARBEITSBEREICH",chat:"KI-Assistent",code:"Programmierung",analysis:"Analyse",email:"E-Mail-Assistent",research:"Recherche",settings:"Einstellungen"}
};
function t(key){let l=document.documentElement.lang;return (labels[l]||labels.en)[key]||key}
function setLangUI(){let v=$("lang").value;let l=v==="Arabic"?"ar":v==="German"?"de":"en";document.documentElement.lang=l;document.documentElement.dir=l==="ar"?"rtl":"ltr";document.querySelectorAll("[data-i]").forEach(el=>el.textContent=t(el.dataset.i));}
function toast(s){$("toast").textContent=s;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2600)}
function setMode(m){mode=m;document.querySelectorAll(".nav[data-mode]").forEach(b=>b.classList.toggle("active",b.dataset.mode===m));$("modeLabel").textContent=m.toUpperCase();const titles={chat:"What can I help you build?",code:"Let's build something great.",analysis:"Turn information into insight.",email:"Write with clarity and confidence.",research:"Explore beyond the obvious."};$("heading").textContent=titles[m];$("modeHint").textContent="Mode: "+m}
function addMessage(role,content){const wrap=document.createElement("div");wrap.className="msg "+role;const av=document.createElement("div");av.className="avatar";av.textContent=role==="user"?"Y":"D";const b=document.createElement("div");b.className="bubble";b.textContent=content;wrap.append(av,b);$("conversation").append(wrap);$("conversation").scrollTop=$("conversation").scrollHeight;return b}
function showAttachments(){$("attachments").innerHTML="";attachments.forEach(a=>{let s=document.createElement("span");s.className="file-chip";s.textContent="📎 "+a.name;$("attachments").append(s)})}
async function uploadFiles(list){for(const f of list){let fd=new FormData();fd.append("file",f);try{let r=await fetch("/api/upload",{method:"POST",body:fd});let d=await r.json();if(!r.ok)throw Error(d.detail);attachments.push(d);toast("Added "+f.name)}catch(e){toast("Upload failed: "+e.message)}}showAttachments()}
async function send(){const prompt=$("prompt").value.trim();if(!prompt&&!attachments.length)return;const content=prompt||"Please analyze the attached file(s).";$("welcome").classList.add("hidden");messages.push({role:"user",content});addMessage("user",content);$("prompt").value="";$("prompt").style.height="auto";const fileBatch=attachments;attachments=[];showAttachments();const pending=addMessage("assistant","Thinking…");pending.classList.add("typing");$("sendBtn").disabled=true;
try{const r=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages,mode,language:$("lang").value,use_search:mode==="research",attachments:fileBatch})});const d=await r.json();if(!r.ok)throw Error(d.detail||"Request failed");pending.classList.remove("typing");pending.textContent=d.answer||"No response";messages.push({role:"assistant",content:d.answer||""});localStorage.setItem("diaa_ai_last",JSON.stringify(messages));}
catch(e){pending.classList.remove("typing");pending.textContent="I couldn't complete that request.\n\n"+e.message+"\n\nOpen Settings and check your API key, model name and provider URL."}
finally{$("sendBtn").disabled=false;$("prompt").focus()}}
async function check(){try{let r=await fetch("/api/health");let d=await r.json();$("statusText").textContent=d.configured?"AI provider connected":"Setup required";document.querySelector(".status i").style.background=d.configured?"#52d6a5":"#e0ad54"}catch{$("statusText").textContent="Backend unavailable"}}
async function openSettings(){let r=await fetch("/api/settings");let s=await r.json();$("baseUrl").value=s.base_url;$("model").value=s.model;$("apiKey").value=s.api_key;$("tavilyKey").value="";$("temperature").value=s.temperature;$("maxTokens").value=s.max_tokens;$("settingsModal").classList.remove("hidden")}
$("sendBtn").onclick=send;$("prompt").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send()}});$("prompt").addEventListener("input",e=>{e.target.style.height="auto";e.target.style.height=Math.min(e.target.scrollHeight,180)+"px"});
$("attachBtn").onclick=()=>$("fileInput").click();$("fileInput").onchange=e=>uploadFiles(e.target.files);
document.querySelectorAll(".nav[data-mode]").forEach(b=>b.onclick=()=>setMode(b.dataset.mode));document.querySelectorAll(".suggest").forEach(b=>b.onclick=()=>{$("prompt").value=b.dataset.prompt;$("prompt").focus()});
$("newChat").onclick=()=>{messages=[];attachments=[];$("conversation").innerHTML="";$("welcome").classList.remove("hidden");showAttachments();localStorage.removeItem("diaa_ai_last")};
$("settingsBtn").onclick=openSettings;$("closeSettings").onclick=()=>$("settingsModal").classList.add("hidden");$("settingsModal").onclick=e=>{if(e.target===$("settingsModal"))$("settingsModal").classList.add("hidden")};
$("saveSettings").onclick=async()=>{const body={base_url:$("baseUrl").value,model:$("model").value,api_key:$("apiKey").value,tavily_api_key:$("tavilyKey").value,temperature:Number($("temperature").value),max_tokens:Number($("maxTokens").value)};let r=await fetch("/api/settings",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});let d=await r.json();if(!r.ok){$("settingsMessage").textContent=d.detail||"Save failed";return}$("settingsMessage").textContent="Saved successfully";toast("Settings saved");$("settingsModal").classList.add("hidden");check()};
$("lang").onchange=setLangUI;$("themeBtn").onclick=()=>document.body.classList.toggle("light");
check();setMode("chat");setLangUI();

// Installable Android/iOS web app support
let installPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{
  e.preventDefault(); installPrompt=e; const b=document.getElementById('installBtn'); if(b)b.hidden=false;
});
const installButton=document.getElementById('installBtn');
if(installButton) installButton.addEventListener('click',async()=>{
  if(!installPrompt){toast('Use your browser menu and choose Install app / Add to Home Screen');return;}
  installPrompt.prompt(); await installPrompt.userChoice; installPrompt=null; installButton.hidden=true;
});
window.addEventListener('appinstalled',()=>toast('Diaa AI installed successfully'));
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));}

// Private sign-in gate. API keys stay on the server, never in the mobile browser.
async function checkLogin(){
  try{
    const r=await fetch('/api/settings');
    if(r.status===401){document.getElementById('loginModal').classList.remove('hidden');return false;}
    if(r.ok){document.getElementById('loginModal').classList.add('hidden');return true;}
  }catch(e){}
  return false;
}
async function doLogin(){
  const password=document.getElementById('loginPassword').value;
  const msg=document.getElementById('loginMessage');
  msg.textContent='Signing in…';
  try{
    const r=await fetch('/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password})});
    const d=await r.json();
    if(!r.ok)throw Error(d.detail||'Sign-in failed');
    msg.textContent='';document.getElementById('loginPassword').value='';
    document.getElementById('loginModal').classList.add('hidden');check();
  }catch(e){msg.textContent=e.message;}
}
document.getElementById('loginButton').addEventListener('click',doLogin);
document.getElementById('loginPassword').addEventListener('keydown',e=>{if(e.key==='Enter')doLogin();});
const originalOpenSettings=openSettings;
openSettings=async function(){
  await originalOpenSettings();
  const r=await fetch('/api/settings');const s=await r.json();
  if(s.managed_by_host){
    document.getElementById('settingsMessage').textContent='API credentials are securely managed in Render Environment. They are not editable from this phone.';
    document.getElementById('apiKey').disabled=true;
    document.getElementById('tavilyKey').disabled=true;
    document.getElementById('saveSettings').disabled=true;
  }
};
const settingsButton=document.getElementById('settingsBtn'); if(settingsButton) settingsButton.onclick=openSettings;
checkLogin();
