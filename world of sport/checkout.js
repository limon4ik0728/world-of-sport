function cartPage(){
 let rows=products.filter(p=>cart[p.id]>0),total=rows.reduce((n,p)=>n+p.price*cart[p.id],0),discount=Math.round(total*.1);
 app.innerHTML='<section class="section page"><div class="crumb"><a href="#home">Главная</a> / Корзина</div><h1 class="page-title">Корзина</h1>'+(rows.length?'<div class="cart-layout"><div>'+rows.map(p=>'<article class="cart-item"><div class="cart-body"><img src="'+p.img+'" alt=""><div><h3>'+p.name+'</h3><div class="qty"><button data-qty="'+p.id+'" data-delta="-1">−</button>'+cart[p.id]+'<button data-qty="'+p.id+'" data-delta="1">+</button></div></div></div><div class="ice-strip"><span>Стоимость</span><span>'+money(p.price*cart[p.id])+'</span></div></article>').join('')+'</div><div class="summary"><h2>Итого</h2><div class="summary-line"><span>Товары</span><b>'+money(total)+'</b></div><div class="summary-line"><span>Скидка 10%</span><b>−'+money(discount)+'</b></div><hr><div class="summary-line"><strong>К оплате</strong><strong>'+money(total-discount)+'</strong></div><a class="primary" href="#payment">Оплатить →</a></div></div>':'<p>Корзина пока пуста.</p><a class="primary" href="#sports">Выбрать спорт ↓</a>')+'</section>';
}
function paymentPage(){
 if(!products.some(p=>cart[p.id]>0)){location.hash='cart';return}
 app.innerHTML='<section class="section page"><div class="crumb"><a href="#cart">Корзина</a> / Демооплата</div><div class="payment-box"><h1>Демооплата</h1><p><b>Напишите любые цифры.</b> Используйте только вымышленные данные. Деньги не списываются.</p><form id="demo-pay" autocomplete="off"><label>Номер тестовой карты<input name="demo-number" inputmode="numeric" pattern="[0-9 ]{16,19}" maxlength="19" placeholder="0000 0000 0000 0000" required></label><label>Срок действия<input name="demo-date" inputmode="numeric" pattern="[0-9]{4}" placeholder="0000" maxlength="4" required></label><label>Тестовый код<input name="demo-code" inputmode="numeric" pattern="[0-9]{3}" maxlength="3" placeholder="000" required></label><button class="primary" type="submit">Подтвердить демооплату</button></form></div></section>';
 const form=document.querySelector('#demo-pay');
 form.noValidate=true;
 const fields=[...form.querySelectorAll('input')];
 const number=fields.find(field=>field.name==='demo-number');
 number.addEventListener('input',()=>{
  const digits=number.value.replace(/\D/g,'').slice(0,16);
  number.value=digits.replace(/(.{4})/g,'$1 ').trim();
 });
 const valid=field=>{
  const value=field.value.trim();
  if(field.name==='demo-number')return /^[0-9 ]+$/.test(value)&&value.replace(/ /g,'').length===16;
  if(field.name==='demo-date')return /^[0-9]{4}$/.test(value);
  return /^[0-9]{3}$/.test(value);
 };
 function validate(field){
  const error=document.getElementById(field.name+'-error'),ok=valid(field);
  field.setAttribute('aria-invalid',String(!ok));error.hidden=ok;return ok;
 }
 fields.forEach(field=>{
  const error=document.createElement('span');error.id=field.name+'-error';error.className='field-error';error.textContent='Заполните поле';error.hidden=true;field.after(error);
  field.setAttribute('aria-describedby',error.id);
  field.addEventListener('blur',()=>validate(field));
  field.addEventListener('input',()=>{if(field.hasAttribute('aria-invalid'))validate(field)});
 });
 form.addEventListener('submit',e=>{
  e.preventDefault();const invalid=fields.filter(field=>!validate(field));
  if(invalid.length){invalid[0].focus();return}
  form.reset();cart={};save();successPage();
 });
}
function successPage(){app.innerHTML='<section class="section page success"><div class="success-icon"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 33l15 15 30-32"/></svg></div><h1 class="page-title">Успешно</h1><p>Демонстрационная оплата завершена.</p><a class="primary" href="#home">Продолжить</a></section>'}
document.addEventListener('click',e=>{let b=e.target.closest('[data-qty]');if(!b)return;let k=b.dataset.qty;cart[k]=Math.max(0,(cart[k]||0)+Number(b.dataset.delta));if(!cart[k])delete cart[k];save();cartPage()});
document.querySelector('#bag').onclick=()=>{location.hash='cart'};

