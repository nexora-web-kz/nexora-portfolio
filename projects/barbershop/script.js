(() => {
  const toggle=document.getElementById('menuToggle'); const nav=document.getElementById('navigation');
  toggle?.addEventListener('click',()=>{const opened=nav.classList.toggle('is-open');toggle.setAttribute('aria-expanded',String(opened));toggle.setAttribute('aria-label',opened?'Закрыть меню':'Открыть меню');});
  nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('is-open');toggle?.setAttribute('aria-expanded','false');}));
  const toast=document.getElementById('toast'); let timer;
  function notice(text){toast.textContent=text;toast.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('show'),5200);}
  const select=document.getElementById('serviceSelect');
  document.querySelectorAll('[data-service]').forEach(btn=>btn.addEventListener('click',()=>{if(select){const phrase=btn.dataset.service.split(' / ')[0];const option=[...select.options].find(o=>o.text.includes(phrase));if(option)select.value=option.value;}document.getElementById('booking')?.scrollIntoView({behavior:'smooth'});notice('Услуга выбрана. Это демонстрация формы записи.');}));
  const date=document.getElementById('dateInput');if(date){const now=new Date();now.setMinutes(now.getMinutes()-now.getTimezoneOffset());date.min=now.toISOString().slice(0,10);}
  document.getElementById('bookingForm')?.addEventListener('submit',e=>{e.preventDefault();if(!e.currentTarget.reportValidity())return;const d=new FormData(e.currentTarget);notice(`Демо-запись: ${d.get('service')}, ${d.get('date')} в ${d.get('time')}. Заявка не отправлена — это портфолио.`);});
})();
