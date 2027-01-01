function productPage(id){
 const p=products.find(x=>x.id===id);
 if(!p){location.hash='catalog';return}
 const sport=sports.find(s=>s.id===p.sport);
 app.innerHTML='<section class="section page"><div class="crumb"><a href="#home">Главная</a> / <a href="#sport/'+sport.id+'">'+sport.name+'</a> / '+p.name+'</div><div class="detail-layout"><div class="detail-photo '+(p.id==='p9-1'?'light-item':'')+'"><img src="'+p.img+'" alt="'+p.name+' '+p.model+'"></div><div class="detail-info"><h1 class="page-title">'+p.name+' '+p.model+'</h1><p class="product-meta">'+ratingHTML(p)+'</p><div class="detail-spec"><p><b>Характеристики</b><br>'+p.spec+'</p>'+(p.size?'<p><b>Размеры</b><br>'+p.size+'</p>':'')+'<p><b>Гарантия</b><br>12 месяцев в рамках демонстрационного примера.</p><p><b>Комплект</b><br>'+p.name+', упаковка.</p></div><div class="price">'+money(p.price)+'</div><button class="primary" data-add="'+p.id+'">В корзину +</button></div></div><section class="detail-reviews"><h2>О выборе</h2><p>Перед покупкой сравните характеристики с другими товарами в категории «'+sport.name+'».</p><a class="primary" href="#sport/'+sport.id+'">Вернуться в категорию</a></section></section>';
}
