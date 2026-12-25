import"./main-367ead1e.js";const _="https://rickandmortyapi.com/api";document.querySelector(".list_characters_form_js");const h=document.querySelector(".list_characters_js"),n=document.querySelector(".list_characters_error_js"),u=async()=>{const s=await fetch(`${_}/character`);if(!s.ok)throw new Error(s.status);return await s.json()},y=s=>{const e=s.map(t=>`
        <div class="list_characters_card" data-action="open-modal" data-id="${t.id}">
          <img src="${t.image}" alt="${t.name}">
          <p class="list_characters_card_name">${t.name}</p>
          <p class="list_characters_card_origin"><span class="list_characters_card_origin-span">Origin: </span>${t.origin.name}</p>
          <p class="list_characters_card_location"><span class="list_characters_card_location-span">Location: </span>${t.location.name}</p>
        </div>
      `).join("");h.innerHTML=e};u().then(s=>{n.classList.add("characters_error"),y(s.results)}).catch(s=>{n.classList.remove("characters_error"),console.log(s)});const d="https://rickandmortyapi.com/api",g=document.querySelector(".list_characters_js"),f=document.querySelector(".modal_characters_episodes_list"),l=document.querySelector(".js-backdrop"),w=document.querySelector('button[data-action="close-modal"]'),i=document.querySelector(".modal_characters_info-img"),k=document.querySelectorAll("[data-info]");let p=[],r={};const $=async()=>{const s=await fetch(`${d}/character`);if(!s.ok)throw new Error(s.status);return(await s.json()).results},L=async s=>{const e=s.map(a=>a.split("/").pop()),t=e.filter(a=>!r[a]);if(t.length){const a=await fetch(`${d}/episode/${t.join(",")}`);if(!a.ok)throw new Error(a.status);const o=await a.json();(Array.isArray(o)?o:[o]).forEach(c=>{r[c.id]=c})}return e.map(a=>r[a])},E=async s=>{i.src=s.image,i.alt=s.name;const e={status:s.status,species:s.species,gender:s.gender,origin:s.origin.name,location:s.location.name,episodes:s.episode.length,type:s.type||"Unknown"};k.forEach(t=>{const a=t.dataset.info;t.textContent=e[a]||"Unknown"});try{const a=(await L(s.episode)).map(o=>`
          <li class="modal_characters_episodes_item">
            <p class="modal_characters_episodes_name">${o.name}</p>
            <p class="modal_characters_episodes_text">
              Season <span>${o.episode.slice(1,3)}</span>
            </p>
            <p class="modal_characters_episodes_text">
              Air date: <span>${o.air_date}</span>
            </p>
          </li>
        `).join("");f.innerHTML=a,document.body.classList.add("show-modal")}catch(t){console.log(t)}},m=()=>{document.body.classList.remove("show-modal")},C=s=>{const e=s.target.closest("[data-id]");if(!e)return;const t=Number(e.dataset.id),a=p.find(o=>o.id===t);a&&E(a)},S=s=>{s.target===l&&m()},j=async()=>{try{p=await $(),g.addEventListener("click",C),w.addEventListener("click",m),l.addEventListener("click",S)}catch(s){console.log(s)}};j();
