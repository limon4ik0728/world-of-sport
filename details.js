function productPage(id){
 const p=products.find(x=>x.id===id);
 if(!p){location.hash='home';return}
 const sport=sports.find(s=>s.id===p.sport);
 const names=['Алексей','Мария','Дмитрий'];
 const comments=[
  'Аккуратная сборка, материалы приятные на ощупь. После нескольких использований заметного износа нет.',
  'Дизайн соответствует фотографиям. Детали хорошо подогнаны, пользоваться удобно.',
  'Понравилась отделка и качество поверхности. Комплект пришёл в заводской упаковке.'
 ];
 const kit=p.name.startsWith('Лыжи')?'Пара лыж':p.name.startsWith('Мячи')?'Набор мячей':p.name;
 const sportDescription={
  s0:'Спортивный инвентарь для горнолыжного спорта',
  s1:'Спортивный инвентарь для футбола',
  s2:'Спортивный инвентарь для волейбола',
  s3:'Спортивный инвентарь для баскетбола',
  s4:'Спортивный инвентарь для гольфа',
  s5:'Спортивный инвентарь для тенниса',
  s6:'Спортивный инвентарь для велоспорта',
  s7:'Спортивный инвентарь для плавания',
  s8:'Спортивный инвентарь для хоккея',
  s9:'Спортивный инвентарь для бадминтона'
 }[sport.id];
 app.innerHTML='<section class="section page"><div class="crumb"><a href="#home">Главная</a> / <a href="#sport/'+sport.id+'">'+sport.name+'</a> / '+p.name+'</div><div class="detail-layout"><div class="detail-photo"><img src="'+p.img+'" alt="'+p.name+'"></div><div class="detail-info"><span class="micro">'+sport.name+'</span><h1 class="page-title">'+p.name+'</h1><p class="product-meta">★ '+p.rating+' · '+p.reviews+' отзывов</p><p>'+sportDescription+'. Подходит для тренировок и любительских занятий.</p><div class="detail-spec"><p><b>Гарантия</b><br>12 месяцев (условия демонстрационные).</p><p><b>Комплект</b><br>'+kit+', заводская упаковка.</p></div><div class="price">'+money(p.price)+'</div><button class="primary" data-add="'+p.id+'">В корзину +</button></div></div><section class="detail-reviews"><h2>Отзывы о товаре</h2><p>Демонстрационные отзывы</p><div class="review-grid">'+names.map((n,i)=>'<article class="review"><span class="stars">★★★★★</span><h3>'+n+'</h3><p>'+comments[i]+'</p></article>').join('')+'</div></section></section>';
}

