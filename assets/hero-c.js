/* 메인 첫 화면 사진 넘김: 6초 간격, 멈춤 버튼, 동작 줄이기 설정이면 첫 장만 */
(()=>{const h=document.querySelector('.hc');if(!h)return;const ims=[...h.querySelectorAll('.hc-bg img')];let i=0,t=null;
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const go=()=>{ims[i].classList.remove('on');i=(i+1)%ims.length;ims[i].loading='eager';ims[i].classList.add('on')};
const play=()=>{t=setInterval(go,6000)};const stop=()=>{clearInterval(t);t=null};
const btn=h.querySelector('.hc-toggle');
if(rm){btn.hidden=true;return}
play();btn.addEventListener('click',()=>{const p=!!t;p?stop():play();h.classList.toggle('paused',p);btn.setAttribute('aria-pressed',p)});})();
