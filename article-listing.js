/* Shared ArticleListingTemplate for Tin tức and Kiến thức nha khoa. */
(()=>{
 const root=document.querySelector('[data-article-page]'); if(!root)return;
 const all=(window.THAI_MINH_ARTICLES||{})[root.dataset.articlePage]||[];
 const list=document.getElementById('article-list'),pages=document.getElementById('article-pagination'),featured=document.getElementById('featured-list'),query=document.getElementById('article-query'),clear=document.getElementById('article-clear'),dialog=document.getElementById('article-notice');
 const normalize=s=>s.toLocaleLowerCase('vi').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let page=1; const pageSize=8;
 function link(a,label){return `<a href="#${a.id}" data-article-id="${a.id}">${label}</a>`}
 function render(){
  const term=normalize(query.value.trim()); const filtered=all.filter(a=>normalize(a.title+' '+a.description).includes(term));
  const count=Math.ceil(filtered.length/pageSize);page=Math.min(Math.max(page,1),Math.max(count,1));
  list.innerHTML=filtered.length?filtered.slice((page-1)*pageSize,page*pageSize).map(a=>`<article class="article-card"><div class="article-image">${link(a,`<img src="${escape(a.image)}" alt="${escape(a.alt)}" loading="lazy">`)}</div><div class="article-copy"><time>${escape(a.date)}</time><h2>${link(a,escape(a.title))}</h2><p>${escape(a.description)}</p>${link(a,'Xem chi tiết <span aria-hidden="true">→</span>')}</div></article>`).join(''):'<p class="article-empty">Không tìm thấy bài viết phù hợp.</p>';
  pages.innerHTML=count>1?`<button type="button" data-go="${page-1}" ${page===1?'disabled':''} aria-label="Trang trước">←</button>${Array.from({length:count},(_,i)=>`<button type="button" data-go="${i+1}" class="${page===i+1?'active':''}" ${page===i+1?'aria-current="page"':''}>${i+1}</button>`).join('')}<button type="button" data-go="${page+1}" ${page===count?'disabled':''} aria-label="Trang sau">→</button>`:'';
  clear.hidden=!query.value;
 }
 featured.innerHTML=all.slice(0,7).map(a=>`<article class="featured-card">${link(a,`<img src="${escape(a.image)}" alt="${escape(a.alt)}" loading="lazy">`)}<div><h3>${link(a,escape(a.title))}</h3><time>${escape(a.date)}</time></div></article>`).join('');
 query.addEventListener('input',()=>{page=1;render()});clear.addEventListener('click',()=>{query.value='';page=1;render();query.focus()});
 pages.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b||b.disabled)return;page=Number(b.dataset.go);render();document.getElementById('article-top').scrollIntoView({behavior:'smooth'})});
 document.addEventListener('click',e=>{const a=e.target.closest('[data-article-id]');if(!a)return;e.preventDefault();const item=all.find(x=>x.id===a.dataset.articleId);if(!item)return;document.getElementById('notice-title').textContent=item.title;dialog.showModal()});
 document.getElementById('notice-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});render();
})();
