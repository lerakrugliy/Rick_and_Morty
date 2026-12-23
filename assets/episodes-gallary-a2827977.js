const v="/Rick_and_Morty/assets/season-1-f8e60b8c.png",C="/Rick_and_Morty/assets/season-2-117157c8.png",_="/Rick_and_Morty/assets/season-3-7f8ce513.png",E="/Rick_and_Morty/assets/season-4-cb424866.png",b="/Rick_and_Morty/assets/season-5-0cbf7cc5.png",w="/Rick_and_Morty/assets/season-6-f6bb5b7e.png",q=[v,C,_,E,b,w];function L(t){const e=document.createElement("li");e.className="ep-card",e.innerHTML=`
    <h2 class="ep-card-title"></h2>
    <div class="ep-card-info">
      <div>
        <span>Season</span>
        <p class="ep-card-season"></p>
      </div>
      <div>
        <span>Air date</span>
        <p class="ep-card-date"></p>
      </div>
    </div>
  `;const n=Number(t.episode.slice(1,3)),s=q[n-1];return s&&e.style.setProperty("--episode-image",'url("'+s+'")'),e.querySelector(".ep-card-title").textContent=t.name,e.querySelector(".ep-card-season").textContent=n,e.querySelector(".ep-card-date").textContent=t.air_date,e}const k=document.querySelector(".ep-filters"),h=document.querySelector("#episode-search"),a=document.querySelector("#episode-season"),f=document.querySelector(".ep-grid"),m=document.querySelector(".ep-empty"),y=document.querySelector(".ep-no-results"),o=document.querySelector(".ep-load"),l=20;let i=[],c=l,r=!1;function d(t){m.textContent=t,m.hidden=!t}function u(){const t=h.value.trim().toLowerCase(),e=a.value,n=i.filter(function(s){const S=String(Number(s.episode.slice(1,3)));return s.name.toLowerCase().includes(t)&&(e==="all"||S===e)});f.replaceChildren(),n.slice(0,c).forEach(function(s){f.append(L(s))}),d(""),y.hidden=n.length>0,o.textContent="Load more",o.hidden=n.length<=c}function M(){const t=new Set(i.map(function(e){return Number(e.episode.slice(1,3))}));t.add(6),a.replaceChildren(new Option("All seasons","all")),Array.from(t).sort(function(e,n){return e-n}).forEach(function(e){const n=document.createElement("option");n.value=String(e),n.textContent="Season "+e,a.append(n)})}async function g(){r=!1,y.hidden=!0,o.hidden=!0,d("Loading episodes...");try{let t="https://rickandmortyapi.com/api/episode";const e=[];for(;t;){const n=await fetch(t);if(!n.ok)throw new Error("Could not load episodes");const s=await n.json();e.push(...s.results),t=s.info.next}i=e,M(),u()}catch{r=!0,d("Could not load episodes. Please try again."),o.textContent="Try again",o.hidden=!1}}function p(){c=l,!r&&i.length&&u()}k.addEventListener("submit",function(t){t.preventDefault(),p()});h.addEventListener("input",p);a.addEventListener("change",p);o.addEventListener("click",function(){if(r){g();return}c+=l,u()});g();
