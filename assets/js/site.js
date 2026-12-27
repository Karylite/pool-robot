const D=window.KARYLITE_DATA;
const base=document.documentElement.dataset.base||'./';
const lang=document.documentElement.dataset.lang||localStorage.getItem('karylite_lang')||document.documentElement.lang||'en';
const I=window.KARYLITE_I18N||{};
const t=k=>(I[lang]&&I[lang][k])||I.en?.[k]||k;
const asset=p=>{if(!p)return '';if(/^(https?:|data:|mailto:|tel:)/.test(p))return p;if(p.startsWith('assets/img/')||p.startsWith('assets/video/'))return `https://raw.githubusercontent.com/Karylite/pool-robot/main/${p}`;return p.startsWith('assets/')?`${base}${p}`:p;};
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const productUrl=id=>`${base}products/${id}.html`;
const caseUrl=id=>`${base}cases/${id}.html`;
function setLang(v){localStorage.setItem('karylite_lang',v);const seg=location.pathname.split('/').filter(Boolean);if(['en','de','fr','es','it','pt','ar'].includes(seg[0])){seg[0]=v;location.href='/'+seg.join('/')+(location.search||'')}else{location.href='/'+v+'/'+(location.search||'')}}
function mobileMenu(){document.getElementById('navLinks')?.classList.toggle('open')}
function toggleDropdown(e){e.preventDefault();e.currentTarget.parentElement.classList.toggle('open')}
function applyI18n(){document.querySelectorAll('[data-i18n]').forEach(el=>{const k=el.dataset.i18n;if(I[lang]?.[k])el.textContent=I[lang][k]})}
function header(active){const cats=Object.entries(D.categories||{}).map(([k,c])=>`<a href="${base}products/?cat=${k}">${esc(c[lang]||c.en)}</a>`).join('');return `<div class="topbar"><div class="container"><span>OEM/ODM & global distributor welcome</span><span>WhatsApp: <a href="${D.company.whatsappHref}" target="_blank" rel="noopener">${D.company.whatsapp}</a> · <a href="mailto:${D.company.email}">${D.company.email}</a></span></div></div><header class="header"><div class="container nav"><a class="brand" href="${base}index.html">Kary<span>lite</span></a><nav class="nav-links" id="navLinks"><a href="${base}index.html" class="${active==='home'?'active':''}">${t('home')}</a><div class="dropdown"><button class="dropdown-trigger ${active==='products'?'active':''}" onclick="toggleDropdown(event)">${t('products')} ▾</button><div class="dropdown-menu">${cats}<a href="${base}products/index.html">${t('all')}</a></div></div><a href="${base}cases/index.html" class="${active==='cases'?'active':''}">${t('cases')}</a><a href="${base}factory.html" class="${active==='factory'?'active':''}">${t('factory')}</a><a href="${base}service.html" class="${active==='service'?'active':''}">${t('service')}</a><a href="${base}contact.html" class="${active==='contact'?'active':''}">${t('contact')}</a><select class="lang-select" onchange="setLang(this.value)" aria-label="Language"><option value="en" ${lang==='en'?'selected':''}>EN</option><option value="de" ${lang==='de'?'selected':''}>DE</option><option value="fr" ${lang==='fr'?'selected':''}>FR</option><option value="es" ${lang==='es'?'selected':''}>ES</option><option value="it" ${lang==='it'?'selected':''}>IT</option><option value="pt" ${lang==='pt'?'selected':''}>PT</option><option value="ar" ${lang==='ar'?'selected':''}>AR</option></select></nav><button class="mobile-toggle" onclick="mobileMenu()" aria-label="Menu">☰</button></div></header>`}
function footer(){return `<footer class="footer"><div class="container"><div class="footer-grid"><div><a class="brand" href="${base}index.html">Kary<span>lite</span></a><p>${t('footerAbout')}</p></div><div><h4>${t('footerProducts')}</h4>${Object.entries(D.categories||{}).map(([k,c])=>`<a href="${base}products/?cat=${k}">${esc(c[lang]||c.en)}</a>`).join('')}</div><div><h4>${t('footerCompany')}</h4><a href="${base}cases/index.html">${t('cases')}</a><a href="${base}factory.html">${t('factory')}</a><a href="${base}service.html">${t('service')}</a><a href="${base}contact.html">${t('contact')}</a></div><div><h4>${t('footerSupport')}</h4><a href="${base}contact.html">${t('dealer')}</a><a href="${base}contact.html">${t('oem')}</a><a href="mailto:${D.company.email}">${D.company.email}</a></div></div><div class="footer-bottom">© 2026 Karylite. ${t('rights')}</div></div></footer><div class="floating"><a class="whatsapp" href="${D.company.whatsappHref}" target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.4A10 10 0 1 0 12 2zm0 18.2c-1.5 0-2.9-.4-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.3-.6.8-.8 1-.1.2-.3.2-.5.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.8-1.6-2.1-.2-.3 0-.5.1-.7l.4-.5c.1-.2.2-.3.3-.5v-.5c0-.1-.6-1.4-.8-1.9-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s1 2.6 1.1 2.8c.1.2 1.9 3 4.7 4.2.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.3-.2-.6-.4z"/></svg></a><a class="email" href="mailto:${D.company.email}" aria-label="Email"><svg viewBox="0 0 24 24"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg></a></div>`}
function productCard(p){const c=D.categories[p.cat]||{};return `<article class="card"><a href="${productUrl(p.id)}"><div class="card-img"><img src="${asset(p.image)}" alt="${esc(p.model)}" loading="lazy"></div><div class="card-body"><span class="tag">${esc(c[lang]||c.en||p.cat)}</span><h3 style="margin:10px 0 8px">${esc(p.model)}</h3><p>${esc(Object.values(p.specs||{})[0]||'')}</p><span class="card-link">${t('viewDetails')} →</span></div></a></article>`}
function caseCard(c){return `<article class="card"><a href="${caseUrl(c.id)}"><div class="card-img"><img src="${asset(c.image)}" alt="${esc(c.title)}" loading="lazy"></div><div class="card-body"><span class="tag">${esc(c.category)}</span><h3 style="margin:10px 0 8px">${esc(c.title)}</h3><p>${esc(c.summary)}</p><span class="card-link">${t('viewDetails')} →</span></div></a></article>`}
function renderHome(){const h=document.querySelector('.hero-media');if(h&&D.heroVideo)h.innerHTML=`<video class="hero-video" autoplay muted loop playsinline poster="${asset(D.heroPoster)}"><source src="${asset(D.heroVideo)}" type="video/mp4"></video>`;const cats=document.getElementById('categoryGrid');if(cats)cats.innerHTML=Object.entries(D.categories||{}).map(([k,c])=>`<article class="card"><a href="${base}products/?cat=${k}"><div class="card-img"><img src="${asset(c.img)}" alt="${esc(c.en)}"></div><div class="card-body"><span class="tag">${D.products.filter(p=>p.cat===k).length} models</span><h3 style="margin:10px 0">${esc(c[lang]||c.en)}</h3><p>${esc(c.desc?.[lang]||c.desc?.en||'')}</p><span class="card-link">${t('viewDetails')} →</span></div></a></article>`).join('');const feats=document.getElementById('featureGrid');if(feats)feats.innerHTML=[1,2,3,4].map(i=>`<div class="card"><div class="card-body"><span class="tag">0${i}</span><h3 style="margin:12px 0">${t('feature'+i)}</h3><p>${t('feature'+i+'d')}</p></div></div>`).join('');const cases=document.getElementById('homeCases');if(cases)cases.innerHTML=(D.cases||[]).slice(0,3).map(caseCard).join('')}
function renderProducts(){const q=new URLSearchParams(location.search).get('cat')||'all';const wrap=document.getElementById('productGrid');if(!wrap)return;const filters=[['all',t('all')],...Object.entries(D.categories||{}).map(([k,c])=>[k,c[lang]||c.en])];document.getElementById('filters').innerHTML=filters.map(([k,v])=>`<button class="filter ${q===k?'active':''}" onclick="location.href='?cat=${k}'">${esc(v)}</button>`).join('');const list=q==='all'?D.products:D.products.filter(p=>p.cat===q);wrap.innerHTML=list.map(productCard).join('')}
function descOf(p){return D.productDescriptions?.[p.cat]?.[lang]||D.productDescriptions?.[p.cat]?.en||D.categories[p.cat]?.desc?.[lang]||D.categories[p.cat]?.desc?.en||'';}
function renderProductDetail(){
  const id=location.pathname.split('/').pop().replace('.html','');
  const p=D.products.find(x=>x.id===id);
  const root=document.getElementById('productDetail');
  if(!p||!root)return;
  const c=D.categories[p.cat]||{};
  const desc=descOf(p);
  const gallery=(p.gallery&&p.gallery.length?p.gallery:[p.image]).filter(Boolean);
  const video=`<div class="product-video"><video controls preload="metadata" playsinline poster="${asset(gallery[0])}"><source src="${asset(p.video||'assets/video/hero.mp4')}" type="video/mp4">Your browser does not support the video tag.</video></div>`;
  const film=`<div class="product-film" data-product="${esc(p.id)}"><div class="film-stage"><img class="film-poster" src="${asset(gallery[0])}" alt="${esc(p.model)}"><div class="film-shade"></div><div class="film-caption"><span class="film-tag">${esc(p.model)}</span><h3>${esc(desc)}</h3><p class="film-line"></p></div><div class="film-controls"><button type="button" class="film-play">Play</button><div class="film-progress"><span></span></div><time>00:00 / 00:48</time></div></div><div class="film-chapters"><button data-step="0">Overview</button><button data-step="1">Features</button><button data-step="2">Specs</button><button data-step="3">Applications</button></div><p class="film-note">Generated product concept presentation based on catalog information. It is not a recorded real-product demonstration.</p></div>`;
  const specs=Object.entries(p.specs||{});
  const features=p.features||[];
  const applications=p.applications||[];
  const faqs=p.faqs||[];
  const galleryHtml=gallery.map((src,i)=>`<button type="button" class="gallery-thumb ${i===0?'active':''}" data-src="${asset(src)}" aria-label="View image ${i+1}"><img src="${asset(src)}" alt="${esc(p.model)} image ${i+1}" loading="${i===0?'eager':'lazy'}"></button>`).join('');
  const specRows=specs.map(([k,v])=>`<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('');
  const featureHtml=features.length?`<ul class="detail-list">${features.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'';
  const appHtml=applications.length?`<ul class="detail-list">${applications.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'';
  const faqHtml=faqs.length?`<div class="faq-list">${faqs.map((f,i)=>`<details class="faq-item" ${i===0?'open':''}><summary>${esc(f.q)}</summary><div>${esc(f.a)}</div></details>`).join('')}</div>`:'';
  document.title=`${p.model} | Karylite`;
  root.innerHTML=`
  <nav class="breadcrumb" aria-label="Breadcrumb"><a href="${base}index.html">${t('home')}</a><span>/</span><a href="${base}products/index.html">${t('products')}</a><span>/</span>${esc(p.model)}</nav>
  <div class="product-detail">
    <div class="gallery">
      <div class="gallery-main"><img id="mainImage" src="${asset(gallery[0])}" alt="${esc(p.model)}"></div>
      <div class="gallery-thumbs">${galleryHtml}</div>
      ${video}
      ${film}
    </div>
    <div class="product-summary">
      <span class="tag">${esc(c[lang]||c.en||p.cat)}</span>
      <h1>${esc(p.model)}</h1>
      <p class="lead">${esc(desc)}</p>
      <div class="product-meta"><span class="tag">${esc(Object.values(p.specs||{})[0]||'')}</span><span class="tag">OEM / ODM</span></div>
      <div class="cta-box"><div><h3>${t('inquire')}</h3><p>${D.company.email} · ${D.company.whatsapp}</p></div><a class="btn btn-primary" href="${base}contact.html?model=${encodeURIComponent(p.model)}">${t('inquire')}</a></div>
    </div>
  </div>
  <section class="detail-section" id="overview"><h2>${t('productOverview')}</h2><p>${esc(desc)}</p>${featureHtml}</section>
  <section class="detail-section" id="specifications"><h2>${t('specs')}</h2><div class="table-wrap"><table class="spec-table"><tbody>${specRows}</tbody></table></div></section>
  ${appHtml?`<section class="detail-section" id="applications"><h2>${t('applications')}</h2>${appHtml}</section>`:''}
  ${faqHtml?`<section class="detail-section" id="faq"><h2>${t('faq')}</h2>${faqHtml}</section>`:''}
  <section class="detail-section related-section"><h2>${t('relatedProducts')}</h2><div class="grid grid-3" id="relatedProducts"></div></section>`;
  root.querySelectorAll('.gallery-thumb').forEach(btn=>btn.addEventListener('click',()=>{
    const img=document.getElementById('mainImage'); img.src=btn.dataset.src;
    root.querySelectorAll('.gallery-thumb').forEach(x=>x.classList.remove('active')); btn.classList.add('active');
  }));
  const related=D.products.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,3);
  const rel=document.getElementById('relatedProducts');
  if(rel) rel.innerHTML=related.map(productCard).join('');
}
function renderCaseDetail(){const id=location.pathname.split('/').pop().replace('.html','');const c=(D.cases||[]).find(x=>x.id===id);const root=document.getElementById('caseDetail');if(!c||!root)return;document.title=`${c.title} | Karylite`;root.innerHTML=`<div class="breadcrumb"><a href="${base}index.html">${t('home')}</a> / <a href="${base}cases/index.html">${t('cases')}</a> / ${esc(c.title)}</div><div class="page-hero" style="border-radius:24px;margin-bottom:36px;padding:54px"><span class="tag">${esc(c.category)}</span><h1 style="color:#fff;margin:14px 0">${esc(c.title)}</h1><p>${esc(c.summary)}</p></div><div class="grid-2"><img src="${asset(c.image)}" alt="${esc(c.title)}" style="border-radius:24px;box-shadow:var(--shadow)"><div>${(c.body||[]).map(x=>`<p style="margin-bottom:18px;color:#475569;font-size:1.05rem">${esc(x)}</p>`).join('')}<a class="btn btn-primary" href="${base}contact.html">${t('inquire')}</a></div></div>`}
function renderContact(){const model=new URLSearchParams(location.search).get('model');const form=document.getElementById('inquiryForm');if(!form)return;if(model)form.message.value=`I am interested in ${model}. Please send quotation, catalog and lead time.`;form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);const subject=`Karylite inquiry - ${data.get('company')||data.get('name')}`;const body=`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nCompany: ${data.get('company')}\nCountry: ${data.get('country')}\n\n${data.get('message')}`;location.href=`mailto:${D.company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`})}
function initProductFilms(){
  document.querySelectorAll('.product-film').forEach(film=>{
    const p=D.products.find(x=>x.id===film.dataset.product); if(!p)return;
    const steps=[
      {title:p.model,text:descOf(p),img:p.gallery?.[0]||p.image},
      {title:t('features'),text:(p.features||[]).slice(0,2).join('  •  '),img:p.gallery?.[1]||p.image},
      {title:t('specs'),text:Object.entries(p.specs||{}).slice(0,3).map(([k,v])=>k+': '+v).join('  •  '),img:p.gallery?.[2]||p.image},
      {title:t('applications'),text:(p.applications||[]).join('  •  '),img:p.gallery?.[3]||p.gallery?.[0]||p.image}
    ];
    let i=0,elapsed=0,timer=null; const DUR=12,TOTAL=steps.length*DUR;
    const img=film.querySelector('.film-poster'),title=film.querySelector('h3'),line=film.querySelector('.film-line'),bar=film.querySelector('.film-progress span'),time=film.querySelector('time'),play=film.querySelector('.film-play');
    const fmt=n=>`${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`;
    function render(){const st=steps[i];img.src=asset(st.img);title.textContent=st.title;line.textContent=st.text;bar.style.width=(elapsed/TOTAL*100)+'%';time.textContent=`${fmt(elapsed)} / ${fmt(TOTAL)}`;film.querySelectorAll('.film-chapters button').forEach((b,j)=>b.classList.toggle('active',j===i));}
    function tick(){elapsed++;if(elapsed>=TOTAL){clearInterval(timer);play.textContent='Replay';return;}const n=Math.floor(elapsed/DUR);if(n!==i){i=n;render();}else render();}
    function start(){if(elapsed>=TOTAL){elapsed=0;i=0;}clearInterval(timer);timer=setInterval(tick,1000);play.textContent='Pause';}
    function pause(){clearInterval(timer);play.textContent='Play';}
    play.addEventListener('click',()=>timer?pause():start());
    film.querySelectorAll('.film-chapters button').forEach(b=>b.addEventListener('click',()=>{i=Number(b.dataset.step);elapsed=i*DUR;render();start();}));
    render();start();
  });
}
document.addEventListener('DOMContentLoaded',()=>{applyI18n();const active=document.body.dataset.page||'';document.getElementById('siteHeader').innerHTML=header(active);document.getElementById('siteFooter').innerHTML=footer();renderHome();renderProducts();renderProductDetail();renderCaseDetail();renderContact();initProductFilms();});