import"./main-9cfe06b1.js";const S="https://rickandmortyapi.com/api",p=document.querySelector(".list_characters_form_js"),f=document.querySelector(".list_characters_js"),y=document.querySelector(".list_characters_error_js"),n=document.querySelector(".list_characters_div_button");let d=1,g={},c=!1,r=!0,i=0;const v=(e,t)=>{let s;return(...a)=>{clearTimeout(s),s=setTimeout(()=>{e(...a)},t)}},w=async()=>{const e=new URLSearchParams({page:d,...g}),t=await fetch(`${S}/character?${e}`);if(!t.ok)throw new Error(t.status);return t.json()},_=()=>{y.classList.remove("is-hidden")},j=()=>{y.classList.add("is-hidden")},L=e=>{const t=e.map(s=>`
        <div
          class="list_characters_card"
          data-action="open-modal"
          data-id="${s.id}"
        >
          <img src="${s.image}" alt="${s.name}">

          <p class="list_characters_card_name">
            ${s.name}
          </p>

          <p class="list_characters_card_origin">
            <span class="list_characters_card_origin-span">
              Origin:
            </span>
            ${s.origin.name}
          </p>

          <p class="list_characters_card_location">
            <span class="list_characters_card_location-span">
              Location:
            </span>
            ${s.location.name}
          </p>
        </div>
      `).join("");f.insertAdjacentHTML("beforeend",t)},q=()=>{const e=new FormData(p),t={};for(const[s,a]of e.entries()){const o=a.trim();o&&o.toLowerCase()!=="all"&&(t[s]=o)}return t},u=async()=>{d=1,g=q();const e=++i;f.innerHTML="",j(),n.classList.add("is-hidden"),r=!1,c=!0;try{const t=await w();if(e!==i)return;if(!t.results||t.results.length===0){_();return}L(t.results),r=!!t.info.next,r&&n.classList.remove("is-hidden")}catch(t){if(e!==i)return;console.error(t),_()}finally{e===i&&(c=!1)}},C=v(u,500),b=async()=>{if(!(c||!r)){c=!0,n.disabled=!0;try{d+=1;const e=await w();L(e.results),r=!!e.info.next,r||n.classList.add("is-hidden")}catch(e){d-=1,console.error(e)}finally{c=!1,n.disabled=!1}}},M=async()=>{await u()};p.addEventListener("input",C);p.addEventListener("change",u);n.addEventListener("click",b);M();const k="https://rickandmortyapi.com/api",A=document.querySelector(".list_characters_js"),B=document.querySelector(".modal_characters_episodes_list"),E=document.querySelector(".js-backdrop"),I=document.querySelector('button[data-action="close-modal"]'),h=document.querySelector(".modal_characters_info-img"),x=document.querySelectorAll("[data-info]");let l={};const T=async e=>{const t=await fetch(`${k}/character/${e}`);if(!t.ok)throw new Error(t.status);return await t.json()},U=async e=>{const t=e.map(a=>a.split("/").pop()),s=t.filter(a=>!l[a]);if(s.length){const a=await fetch(`${k}/episode/${s.join(",")}`);if(!a.ok)throw new Error(a.status);const o=await a.json();(Array.isArray(o)?o:[o]).forEach(m=>{l[m.id]=m})}return t.map(a=>l[a])},D=async e=>{h.src=e.image,h.alt=e.name;const t={status:e.status,species:e.species,gender:e.gender,origin:e.origin.name,location:e.location.name,episodes:e.episode.length,type:e.type||"Unknown"};x.forEach(s=>{const a=s.dataset.info;s.textContent=t[a]||"Unknown"});try{const a=(await U(e.episode)).map(o=>`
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
      `).join("");B.innerHTML=a,document.body.classList.add("show-modal")}catch(s){console.log(s)}},$=()=>{document.body.classList.remove("show-modal")},F=async e=>{const t=e.target.closest("[data-id]");if(!t)return;const s=t.dataset.id;try{const a=await T(s);D(a)}catch(a){console.log(a)}},R=e=>{e.target===E&&$()};A.addEventListener("click",F);I.addEventListener("click",$);E.addEventListener("click",R);
