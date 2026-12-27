(function(){
  const DATA=window.KARYLITE_DATA||{};
  const BASE=document.documentElement.dataset.base||'./';
  const RAW='https://raw.githubusercontent.com/Karylite/pool-robot/main/';
  const asset=p=>/^(https?:|data:|mailto:|tel:)/.test(p)?p:(p.startsWith('assets/')?RAW+p:p);
  const slides=[
    {title:'Karylite Pool Cleaning Solutions',text:'Wireless robots, wired robots, suction cleaners and surface collectors for residential and commercial pools.',img:'assets/img/factory-film/01-brand-opening.jpg',tag:'Brand opening'},
    {title:'R&D and Assembly',text:'Product development, component inspection, sealing, filtration and assembly are organized around reliable pool-cleaning performance.',img:'assets/img/factory-film/02-rd-assembly.jpg',tag:'Research & development'},
    {title:'Testing and Quality Control',text:'Waterproofing, operation, suction, wall-climbing and waterline-cleaning checks support consistent product delivery.',img:'assets/img/factory-film/03-testing-qc.jpg',tag:'Quality control'},
    {title:'Multi-Scenario Applications',text:'Solutions for private villas, hotels, resorts, commercial pools and small spas, with cleaning modes adapted to different environments.',img:'assets/img/factory-film/04-applications.jpg',tag:'Applications'},
    {title:'OEM and ODM Customization',text:'Custom branding, packaging, manuals, accessories and multilingual export materials can be prepared for distributor and brand partners.',img:'assets/img/factory-film/05-oem-odm.jpg',tag:'OEM / ODM'},
    {title:'Packaging and Global Delivery',text:'Product, manual, accessories and export packaging are coordinated for distributor orders and global shipment.',img:'assets/img/factory-film/06-packaging-delivery.jpg',tag:'Global delivery'}
  ];
  const host=document.getElementById('factoryShowcase');
  if(!host)return;
  host.innerHTML=`
  <div class="factory-film" id="factoryFilm" aria-label="Karylite factory concept showcase">
    <div class="film-stage">
      ${slides.map((s,i)=>`
      <figure class="film-slide ${i===0?'active':''}" data-index="${i}">
        <img src="${asset(s.img)}" alt="${s.title}" loading="${i===0?'eager':'lazy'}">
        <div class="film-shade"></div>
        <figcaption>
          <span class="film-tag">${s.tag}</span>
          <h3>${s.title}</h3>
          <p>${s.text}</p>
        </figcaption>
      </figure>`).join('')}
      <div class="film-brand"><img src="${asset('assets/img/brand/logo-word.png')}" alt="Karylite"></div>
      <div class="film-controls">
        <button type="button" id="filmPlay" aria-label="Play or pause">Pause</button>
        <div class="film-progress"><span id="filmBar"></span></div>
        <span id="filmTime">00:00 / 01:30</span>
      </div>
    </div>
    <div class="film-chapters">
      ${slides.map((s,i)=>`<button type="button" class="chapter ${i===0?'active':''}" data-slide="${i}"><b>0${i+1}</b><span>${s.tag}</span></button>`).join('')}
    </div>
    <p class="film-note">Concept showcase based on generated visual scenes and Karylite product catalog information. It is not a recorded factory tour and does not represent verified factory area, staff count, certifications, capacity or customer data.</p>
  </div>`;
  let current=0, elapsed=0, timer=null, playing=true;
  const DURATION=15, TOTAL=slides.length*DURATION;
  const slidesEls=[...host.querySelectorAll('.film-slide')];
  const chapters=[...host.querySelectorAll('.chapter')];
  const bar=host.querySelector('#filmBar');
  const time=host.querySelector('#filmTime');
  const play=host.querySelector('#filmPlay');
  const fmt=n=>`${String(Math.floor(n/60)).padStart(2,'0')}:${String(Math.floor(n%60)).padStart(2,'0')}`;
  function render(){
    slidesEls.forEach((el,i)=>el.classList.toggle('active',i===current));
    chapters.forEach((el,i)=>el.classList.toggle('active',i===current));
    bar.style.width=(elapsed/TOTAL*100)+'%';
    time.textContent=`${fmt(elapsed)} / ${fmt(TOTAL)}`;
  }
  function tick(){
    elapsed+=1;
    if(elapsed>=TOTAL){elapsed=TOTAL;pause();render();return;}
    const next=Math.floor(elapsed/DURATION);
    if(next!==current){current=next;render();}
    else render();
  }
  function playFilm(){if(elapsed>=TOTAL){elapsed=0;current=0;}playing=true;play.textContent='Pause';clearInterval(timer);timer=setInterval(tick,1000);}
  function pause(){playing=false;play.textContent='Play';clearInterval(timer);}
  play.addEventListener('click',()=>playing?pause():playFilm());
  chapters.forEach(btn=>btn.addEventListener('click',()=>{current=Number(btn.dataset.slide);elapsed=current*DURATION;render();if(playing)playFilm();}));
  render();playFilm();
})();