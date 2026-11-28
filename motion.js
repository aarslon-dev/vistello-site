(() => {
  const story=document.querySelector('.transform-story');if(!story)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const narrow=matchMedia('(max-width: 760px)');
  const toggle=document.querySelector('.motion-toggle');
  const chapters=[...document.querySelectorAll('[data-chapter]')];
  const cards=[...document.querySelectorAll('.stack-panel')];
  const steps=[...document.querySelectorAll('[data-day-style]')];
  let paused=false,queued=false,mobileProgress=0,lastChapter=-1,lastStyle='';
  const clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));
  function paint(progress){
    const merge=clamp((progress-.08)/.35),assembled=clamp((progress-.25)/.25),screen=clamp((progress-.65)/.25);
    story.style.setProperty('--progress',progress);story.style.setProperty('--merge',merge);story.style.setProperty('--assembled',assembled);story.style.setProperty('--device-scale',.75+.25*assembled);story.style.setProperty('--screen',screen);story.style.setProperty('--ring-scale',1+.08*assembled);
    const chapter=progress<.34?0:progress<.7?1:2;
    if(chapter!==lastChapter){lastChapter=chapter;chapters.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===chapter)));document.querySelector('#assembly-caption').textContent=['A few too many places to look.','One little companion beside your monitor.','Everything that needs you, at a glance.'][chapter]}
  }
  function render(){
    queued=false;
    document.querySelector('.story-hint').textContent=narrow.matches?'TAP A MOMENT TO BRING IT TOGETHER':'SCROLL TO BRING IT TOGETHER';
    if(paused||reduced.matches){paint(1);return}
    const rect=story.getBoundingClientRect();
    paint(narrow.matches?mobileProgress:clamp((100-rect.top)/(story.offsetHeight-(innerHeight-100))));
    if(!narrow.matches){
      cards.forEach((card,i)=>{const next=cards[i+1];let coverage=0;if(next){const target=parseFloat(getComputedStyle(next).top)||112;coverage=clamp((innerHeight-next.getBoundingClientRect().top)/(innerHeight-target))}card.style.transform=`scale(${1-coverage*.035})`;});
      let active=null,distance=Infinity;steps.forEach(step=>{const r=step.getBoundingClientRect(),d=Math.abs(r.top+r.height/2-innerHeight*.52);step.classList.toggle('is-active',d<innerHeight*.5);if(d<distance){distance=d;active=step}});
      const day=document.querySelector('.day-story').getBoundingClientRect();
      if(active&&day.top<innerHeight*.5&&day.bottom>innerHeight*.5&&active.dataset.dayStyle!==lastStyle){lastStyle=active.dataset.dayStyle;const option=document.querySelector(`[data-style="${lastStyle}"]`);option?.click();document.querySelector('.style-preview').style.background={vistello:'#deebe0',light:'#efd5e2',dark:'#98beaa'}[lastStyle]}
    }else cards.forEach(card=>card.style.transform='');
  }
  function schedule(){if(!queued){queued=true;requestAnimationFrame(render)}}
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);reduced.addEventListener('change',schedule);
  chapters.forEach((button,i)=>button.addEventListener('click',()=>{const progress=[0,.53,1][i];if(narrow.matches||paused||reduced.matches){mobileProgress=progress;paint(progress)}else{const top=scrollY+story.getBoundingClientRect().top-100;scrollTo({top:top+progress*(story.offsetHeight-(innerHeight-100)),behavior:'smooth'})}}));
  toggle.addEventListener('click',()=>{paused=!paused;document.body.classList.toggle('motion-paused',paused);toggle.setAttribute('aria-pressed',String(paused));toggle.textContent=paused?'Resume motion':'Pause motion';cards.forEach(card=>card.style.transform='');schedule()});
  toggle.hidden=reduced.matches;
  document.querySelectorAll('[data-style]').forEach(button=>button.addEventListener('click',()=>{lastStyle=button.dataset.style}));
  // Sticky panels change their painted position. Anchor links use the normal
  // document flow so each use can still be reached directly from an ad or menu.
  function navigatePanel(hash,smooth){
    const index=cards.findIndex(card=>`#${card.id}`===hash);if(index<0)return false;
    const stack=document.querySelector('.feature-stack');
    let top=stack.getBoundingClientRect().top+scrollY;
    for(let i=0;i<index;i++)top+=cards[i].offsetHeight+parseFloat(getComputedStyle(cards[i]).marginBottom);
    top-=narrow.matches?140:169;
    scrollTo({top,behavior:smooth&&!reduced.matches?'smooth':'instant'});return true;
  }
  document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',event=>{const hash=link.getAttribute('href');if(navigatePanel(hash,true)){event.preventDefault();history.replaceState(null,'',hash)}}));
  addEventListener('load',()=>requestAnimationFrame(()=>requestAnimationFrame(()=>navigatePanel(location.hash,false))));
  render();
})();
