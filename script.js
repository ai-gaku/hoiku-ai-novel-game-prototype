
(() => {
 const state={id:"title",timer:null};
 const $=id=>document.getElementById(id);
 const title=$("title"), bg=$("bg"), chars=$("chars"), speaker=$("speaker"), text=$("text"),
       special=$("special"), controls=$("controls");

 $("restart").addEventListener("click",()=>go("title"));

 function go(id){
   if(state.timer) clearTimeout(state.timer);
   state.id=id; render();
   window.scrollTo({top:0,behavior:"smooth"});
 }

 function render(){
   const s=S[state.id];
   title.textContent=s.title;
   bg.textContent="背景："+s.bg+"（仮表示）";
   chars.innerHTML="";
   (s.chars||[]).forEach(([label,x,w])=>{
     const e=document.createElement("div");
     e.className="char"; e.style.left=x+"%"; e.style.width=w+"%";
     const b=document.createElement("div"); b.className="charbox"; b.textContent=label;
     e.appendChild(b); chars.appendChild(e);
   });

   if(s.speaker){speaker.hidden=false;speaker.textContent=s.speaker.replaceAll("ましろ",CONFIG.protagonist)}
   else speaker.hidden=true;

   text.classList.toggle("thought",!!s.thought);
   text.textContent=(s.text||"").replaceAll("ましろ",CONFIG.protagonist);

   special.innerHTML="";
   renderSpecial(s.special);

   controls.innerHTML=""; controls.className="controls";
   if(s.choices){
     controls.classList.add("choices");
     s.choices.forEach((c,i)=>{
       const b=document.createElement("button"); b.className="choice"; b.type="button";
       b.textContent=(i+1)+". "+c[0]; b.addEventListener("click",()=>go(c[1]));
       controls.appendChild(b);
     });
   }else if(s.auto){
     state.timer=setTimeout(()=>go(s.auto),1200);
   }else{
     const b=document.createElement("button"); b.className="primary"; b.type="button";
     b.textContent=s.button||"次へ"; b.addEventListener("click",()=>go(s.next));
     controls.appendChild(b);
   }
 }

 function renderSpecial(kind){
   if(kind==="records"){
     const hint=document.createElement("div"); hint.className="scroll-hint";
     hint.innerHTML="<span>↓</span><strong>記録は下まで続きます</strong>"; special.appendChild(hint);
     Object.entries(RECORDS).forEach(([k,v])=>{
       const c=document.createElement("article"); c.className="record-card";
       c.innerHTML=`<h3>${k}ちゃん・昨日の記録</h3><p>${v}</p>`; special.appendChild(c);
     });
     const n=document.createElement("p"); n.className="note";
     n.textContent="※試作版では、AI利用場面の回答は教材用にあらかじめ設定した内容を表示します。";
     special.appendChild(n);
   }
   if(kind==="notice"){
     const c=document.createElement("div"); c.className="notice";
     c.innerHTML="<strong>生成AIを実際に使うときの注意</strong><p>実際の利用では、名前を置き換えるだけでは不十分な場合があります。所属園のルールやAIサービスの情報管理方法を確認し、個人が特定できる情報や機微な情報を安易に入力しないようにしましょう。</p>";
     special.appendChild(c);
   }
   if(kind==="loading"){
     const l=document.createElement("div");l.className="loader";l.innerHTML="<i></i><i></i><i></i>";special.appendChild(l);
   }
   if(kind==="summary"){
     Object.entries(AI_SUMMARY).forEach(([k,v])=>{
       const c=document.createElement("article");c.className="ai-card";
       c.innerHTML=`<h3>${k}ちゃん</h3><p>${v}</p>`;special.appendChild(c);
     });
   }
 }
 render();
})();
