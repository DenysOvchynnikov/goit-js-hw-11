import"./assets/styles-DA_BLfGy.js";import{a as s,S as m,i as l}from"./assets/vendor-BwJ01-pp.js";function y(e){return s.defaults.baseURL="https://pixabay.com/api/",s.get("",{params:{key:"50295834-c918df4fa87d72bde5e1e5104",q:e,image_type:"photo",orientation:"horizontal",safesearch:!0,per_page:9}}).then(function(r){if(r.status!==200)throw new Error(`HTTP error! status: ${r.status}`);return r.data}).catch(function(r){console.log(r)}).finally(function(){})}const c=document.querySelector(".gallery");let d=new m(".gallery a",{captionsData:"alt",captionDelay:250});function p(e){return e&&e.charAt(0).toUpperCase()+e.slice(1).toLowerCase()}function f(e){const r=e.map(t=>{const u=["likes","views","comments","downloads"].map(n=>`<p class="info-item">${p(n)}:<span class="info">${t[n]}</span></p>`).join("");return`<li class="image-item">
    <a href="${t.largeImageURL}" title="${t.tags}">
    <img src="${t.webformatURL}" 
    alt="${t.tags}"
    />
    </a>
    <div class="gallery-info">
    ${u}
    </div>
    </li>`}).join("");c.insertAdjacentHTML("beforeend",r),d.refresh()}function h(){c.innerHTML=""}function g(){const e=document.querySelector(".loader");e&&(e.style.display="inline-block")}function o(){const e=document.querySelector(".loader");e&&(e.style.display="none")}const b=document.querySelector(".form"),a=document.querySelector('input[name="search-text"]'),i=document.querySelector('button[type="submit"]');i.disabled=a.value.trim()==="";a.addEventListener("input",()=>{i.disabled=a.value.trim()===""});b.addEventListener("submit",e=>{e.preventDefault();const r=a.value.trim();if(r===""){i.disabled=!0;return}h(),g(),y(r).then(t=>{o(),t.hits&&t.hits.length>0?f(t.hits):l.error({title:"Error",message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"})}).catch(t=>{l.error({title:"Error",message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"}),console.error(t),o()})});o();
//# sourceMappingURL=index.js.map
