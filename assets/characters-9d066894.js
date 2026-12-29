import"./main-b02e760d.js";const $="https://rickandmortyapi.com/api",l=document.querySelector(".list_characters_form_js"),h=document.querySelector(".list_characters_js"),f=document.querySelector(".list_characters_error_js"),n=document.querySelector(".list_characters_div_button");let i=1,y={},r=!1,c=!0;const g=async()=>{const s=new URLSearchParams({page:i,...y}),e=await fetch(`${$}/character?${s}`);if(!e.ok)throw new Error(e.status);return e.json()},u=()=>{f.classList.remove("is-hidden")},S=()=>{f.classList.add("is-hidden")},w=s=>{const e=s.map(t=>`
    <div
      class="list_characters_card"
      data-action="open-modal"
      data-id="${t.id}"
    >
      <img src="${t.image}" alt="${t.name}">

      <p class="list_characters_card_name">
        ${t.name}
      </p>

      <p class="list_characters_card_origin">
        <span class="list_characters_card_origin-span">
          Origin:
        </span>
        ${t.origin.name}
      </p>

      <p class="list_characters_card_location">
        <span class="list_characters_card_location-span">
          Location:
        </span>
        ${t.location.name}
      </p>
    </div>
  `).join("");h.insertAdjacentHTML("beforeend",e)},v=()=>{const s=new FormData(l),e={};for(const[t,a]of s.entries()){const o=a.trim();o&&o.toLowerCase()!=="all"&&(e[t]=o)}return e},p=async()=>{if(!r){i=1,y=v(),h.innerHTML="",S(),n.classList.add("is-hidden"),c=!1,r=!0;try{const s=await g();if(!s.results||s.results.length===0){u();return}w(s.results),c=!!s.info.next,c&&n.classList.remove("is-hidden")}catch(s){console.error(s),u()}finally{r=!1}}},j=async()=>{if(!(r||!c)){r=!0,n.disabled=!0;try{i+=1;const s=await g();w(s.results),c=!!s.info.next,c||n.classList.add("is-hidden")}catch(s){i-=1,console.error(s)}finally{r=!1,n.disabled=!1}}},C=async()=>{await p()};l.addEventListener("input",p);l.addEventListener("change",p);n.addEventListener("click",j);C();const L="https://rickandmortyapi.com/api",q=document.querySelector(".list_characters_js"),M=document.querySelector(".modal_characters_episodes_list"),k=document.querySelector(".js-backdrop"),b=document.querySelector('button[data-action="close-modal"]'),_=document.querySelector(".modal_characters_info-img"),A=document.querySelectorAll("[data-info]");let d={};const B=async s=>{const e=await fetch(`${L}/character/${s}`);if(!e.ok)throw new Error(e.status);return await e.json()},x=async s=>{const e=s.map(a=>a.split("/").pop()),t=e.filter(a=>!d[a]);if(t.length){const a=await fetch(`${L}/episode/${t.join(",")}`);if(!a.ok)throw new Error(a.status);const o=await a.json();(Array.isArray(o)?o:[o]).forEach(m=>{d[m.id]=m})}return e.map(a=>d[a])},U=async s=>{_.src=s.image,_.alt=s.name;const e={status:s.status,species:s.species,gender:s.gender,origin:s.origin.name,location:s.location.name,episodes:s.episode.length,type:s.type||"Unknown"};A.forEach(t=>{const a=t.dataset.info;t.textContent=e[a]||"Unknown"});try{const a=(await x(s.episode)).map(o=>`
        <li class="modal_characters_episodes_item">
          <p class="modal_characters_episodes_name">
            ${o.name}
          </p>

          <p class="modal_characters_episodes_text">
            Season <span>${o.episode.slice(1,3)}</span>
          </p>

          <p class="modal_characters_episodes_text">
            Air date: <span>${o.air_date}</span>
          </p>
        </li>
      `).join("");M.innerHTML=a,document.body.classList.add("show-modal")}catch(t){console.log(t)}},E=()=>{document.body.classList.remove("show-modal")},D=async s=>{const e=s.target.closest("[data-id]");if(!e)return;const t=e.dataset.id;try{const a=await B(t);U(a)}catch(a){console.log(a)}},I=s=>{s.target===k&&E()};q.addEventListener("click",D);b.addEventListener("click",E);k.addEventListener("click",I);
