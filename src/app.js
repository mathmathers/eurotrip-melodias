/* ====== helpers ====== */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf=(min,max)=>new Intl.NumberFormat('pt-BR',{minimumFractionDigits:min,maximumFractionDigits:max});
const brl=v=>'R$ '+nf(2,2).format(v), brl0=v=>'R$ '+nf(0,0).format(Math.round(v));
const SYM={'Real':'R$','Euro':'€','Dólar':'US$','Franco Suíço':'CHF'};
const money=(cur,v)=>(SYM[cur]||cur)+' '+nf(2,2).format(v);
const norm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const WD=['dom','seg','ter','qua','qui','sex','sáb'], MO=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const addD=(d,n)=>new Date(d.getTime()+n*864e5);
const pd=iso=>{const [y,m,d]=iso.split('-').map(Number);return new Date(Date.UTC(y,m-1,d))};
const dm=d=>d.getUTCDate()+' '+MO[d.getUTCMonth()];
const hm=m=>{m=Math.round(m);const h=Math.floor(m/60);return String(h).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const hdur=m=>{m=Math.round(m);return Math.floor(m/60)+'h '+String(m%60).padStart(2,'0')+'min'};
/* ====== sun (NOAA) ====== */
function sunTimes(y,m,d,lat,lon,tz,zen){
  zen=zen||90.833;const rad=Math.PI/180,deg=180/Math.PI;
  const jd0=Date.UTC(y,m-1,d)/86400000+2440587.5, jc=(jd0+0.5-lon/360-2451545)/36525;
  const L0=(280.46646+jc*(36000.76983+jc*0.0003032))%360, M=357.52911+jc*(35999.05029-0.0001537*jc);
  const e=0.016708634-jc*(0.000042037+0.0000001267*jc);
  const C=Math.sin(M*rad)*(1.914602-jc*(0.004817+0.000014*jc))+Math.sin(2*M*rad)*(0.019993-0.000101*jc)+Math.sin(3*M*rad)*0.000289;
  const om=125.04-1934.136*jc, lam=L0+C-0.00569-0.00478*Math.sin(om*rad);
  const eps=23+(26+(21.448-jc*(46.815+jc*(0.00059-jc*0.001813)))/60)/60+0.00256*Math.cos(om*rad);
  const decl=Math.asin(Math.sin(eps*rad)*Math.sin(lam*rad)), yy=Math.pow(Math.tan(eps*rad/2),2);
  const eq=4*deg*(yy*Math.sin(2*L0*rad)-2*e*Math.sin(M*rad)+4*e*yy*Math.sin(M*rad)*Math.cos(2*L0*rad)-0.5*yy*yy*Math.sin(4*L0*rad)-1.25*e*e*Math.sin(2*M*rad));
  const cosH=Math.cos(zen*rad)/(Math.cos(lat*rad)*Math.cos(decl))-Math.tan(lat*rad)*Math.tan(decl);
  if(cosH>1||cosH<-1)return null;
  const ha=Math.acos(cosH)*deg;
  return {rise:720-4*(lon+ha)-eq+tz*60, set:720-4*(lon-ha)-eq+tz*60};
}
/* ====== state ====== */
let S0=DATA, SD=DATA;
const rateOf=(cur,SS)=>{const r=(SS||SD).rates.find(x=>x.cur===cur);return r?r.rate:1};
function finance(SS){
  const items=SS.expenses.map(e=>{const tot=e.qty*e.unit;return {...e,tot,brl:tot*rateOf(e.cur,SS),pending:!e.unit}});
  const sum=f=>items.filter(f).reduce((a,x)=>a+x.brl,0);
  const total=sum(()=>true), paid=sum(x=>x.paid);
  const cats=['Hospedagem','Transporte','Atividades e Passeios','Alimentação','Outros'].map(c=>({c,total:sum(x=>x.cat===c),paid:sum(x=>x.cat===c&&x.paid)}));
  const methods=SS.methods.map(m=>({m,total:sum(x=>x.method===m),paid:sum(x=>x.method===m&&x.paid)}));
  const curs=SS.rates.map(r=>({cur:r.cur,v:items.filter(x=>x.cur===r.cur).reduce((a,x)=>a+x.tot,0),brl:sum(x=>x.cur===r.cur)})).filter(x=>x.v>0);
  return {items,total,paid,left:total-paid,cats,methods,curs};
}
function stays(SS){
  const base=pd(SS.base); let cur=addD(base,2); const out=[];
  for(const key of ['lisboa','roma','florenca','veneza','milao','paris']){
    const ex=SS.expenses.find(e=>e.cat==='Hospedagem'&&norm(e.name).startsWith(key.slice(0,4)));
    const nights=ex?ex.qty:3, start=cur, end=addD(cur,nights);
    out.push({key,nights,start,end,ex}); cur=end;
  }
  return out;
}
function dayList(st){
  const content=DAYS[st.key], n=st.nights+1; let list=content.slice();
  while(list.length<n){list.splice(list.length-1,0,{t:'Dia livre',it:[['Dia','Tempo livre ou passeio opcional',S]]})}
  while(list.length>n&&list.length>2){list.splice(list.length-2,1)}
  return list.map((d,i)=>({...d,date:addD(st.start,i)}));
}
/* ====== render: hero ====== */
function renderHero(){
  const st=stays(SD), F=finance(SD), last=st[st.length-1];
  $('#heroSub').textContent='Famílias Melo e Dias, 4 viajantes. '+dm(addD(pd(SD.base),1))+' a '+dm(last.end)+' de 2027, '+st.reduce((a,s)=>a+s.nights,0)+' noites em 3 países.';
  const t=new Date(), today=Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()), dep=addD(pd(SD.base),1).getTime();
  const days=Math.round((dep-today)/864e5);
  $('#countdown').innerHTML=days>0?'<b class="num">'+days+'</b><span>dias para o embarque</span>':(days===0?'<b>Hoje</b><span>é dia de embarque</span>':'<span>Boa viagem!</span>');
  let h='<div class="bh" role="row"><span>Chegada</span><span>Cidade</span><span style="text-align:right">Noites</span></div>';
  st.forEach((s,i)=>{h+='<div class="br" role="row" style="--i:'+i+'"><span class="d num flip" style="animation-delay:'+(i*70)+'ms">'+dm(s.start)+'</span><span class="flip" style="animation-delay:'+(i*70+40)+'ms">'+CITIES[s.key].name+'<span class="ctry">'+CITIES[s.key].country+'</span></span><span class="n num flip" style="animation-delay:'+(i*70+80)+'ms">'+s.nights+'</span></div>'});
  $('#board').innerHTML=h;
  $('#kpis').innerHTML=[['Custo total',brl0(F.total),'por casal '+brl0(F.total/2)],['Já pago',brl0(F.paid),Math.round(F.paid/F.total*100)+'% do total'],['Falta pagar',brl0(F.left),'por casal '+brl0(F.left/2)],['Por pessoa',brl0(F.total/4),'custo total ÷ 4']]
    .map(k=>'<div class="kpi"><div class="l">'+k[0]+'</div><div class="v">'+k[1]+'</div><div class="s">'+k[2]+'</div></div>').join('');
}
/* ====== render: roteiros ====== */
let curCountry=0;
function renderRoteiros(){
  const st=stays(SD), by=Object.fromEntries(st.map(s=>[s.key,s]));
  $('#ctabs').innerHTML=COUNTRIES.map((c,i)=>{const ss=c.cities.map(k=>by[k]);const n=ss.reduce((a,s)=>a+s.nights,0);
    return '<button type="button" role="tab" aria-selected="'+(i===curCountry)+'" data-i="'+i+'">'+c.name+' <span class="small" style="font-weight:400">'+dm(ss[0].start)+' a '+dm(ss[ss.length-1].end)+' · '+n+' noites</span></button>'}).join('');
  const rate=k=>SD.expenses;
  const legs=LEGS.map(l=>{const ex=l.key?SD.expenses.find(e=>e.cat==='Transporte'&&e.name.indexOf(l.key)>=0):null;
    const val=ex?(ex.qty===1?money(ex.cur,ex.unit)+' para os 4':money(ex.cur,ex.unit)+' por pessoa'):'';
    return '<tr><td>'+l.from+' → '+l.to+(l.time?'<br><span class="small muted">'+l.time+'</span>':'')+'</td><td>'+l.how+'</td><td>'+(ex?(ex.paid?'<span class="chip ok">Comprado</span> ':'')+val:'<span class="chip todo">Ainda a definir</span>')+'</td></tr>'}).join('');
  $('#legs').innerHTML='<details style="margin-bottom:18px"><summary>Trechos entre as cidades</summary><div class="dbody"><div class="tw"><table><thead><tr><th>Trecho</th><th>Como</th><th>Situação</th></tr></thead><tbody>'+legs+'</tbody></table></div></div></details>';
  const c=COUNTRIES[curCountry]; let h='';
  for(const k of c.cities){
    const s=by[k], city=CITIES[k], days=dayList(s);
    if(k==='lisboa') days.unshift({...FLIGHT_DAY,date:addD(s.start,-1)});
    h+='<div class="city"><div class="city-h"><h3>'+city.name+'</h3><span class="chip">'+dm(s.start)+' a '+dm(s.end)+'</span><span class="chip">'+s.nights+' noites</span><span class="chip">Check-in '+CHECKIN[k]+'h</span>'+(s.ex&&s.ex.paid?'<span class="chip ok">Hospedagem paga</span>':'<span class="chip todo">Hospedagem a pagar</span>')+'</div>';
    h+=days.map(d=>{const dn=Math.round((d.date-pd(SD.base))/864e5);
      return '<div class="day"><div class="dt"><b class="num">'+d.date.getUTCDate()+'</b>'+WD[d.date.getUTCDay()]+' · '+MO[d.date.getUTCMonth()]+'<span>Dia '+dn+'</span></div><div><h4>'+esc(d.t)+'</h4>'+
        d.it.map(i=>'<div class="it"><span class="dot '+(i[2]===P?'plan':'')+'" title="'+(i[2]===P?'Na planilha':'Sugestão')+'"></span><span class="hr">'+esc(i[0])+'</span><span>'+esc(i[1])+'</span></div>').join('')+'</div></div>'}).join('')+'</div>';
  }
  $('#croteiro').innerHTML=h;
}
/* ====== render: financeiro ====== */
let exFilter='all';
const CATC={'Hospedagem':'var(--c1)','Transporte':'var(--c2)','Atividades e Passeios':'var(--c3)','Alimentação':'var(--c4)','Outros':'var(--c5)'};
function renderFin(){
  const F=finance(SD);
  $('#paidPct').textContent=nf(0,0).format(F.paid/F.total*100)+'% pago';
  $('#progBar').innerHTML='<i style="width:'+(F.paid/F.total*100)+'%"></i>';
  $('#progLeg').innerHTML='<span><b>'+brl(F.paid)+'</b> pagos</span><span><b>'+brl(F.left)+'</b> a pagar</span><span>Total <b>'+brl(F.total)+'</b></span>';
  const mx=Math.max(...F.cats.map(c=>c.total),1);
  $('#catBars').innerHTML=F.cats.map(c=>{const w=c.total/mx*100,pp=c.total?c.paid/c.total:0;
    return '<div class="bar-row"><span class="lab">'+c.c+'</span><div class="track" style="width:'+Math.max(w,0.5)+'%" title="Pago '+brl(c.paid)+' · A pagar '+brl(c.total-c.paid)+'">'+
      (c.paid>0?'<i style="flex:'+pp+';background:'+CATC[c.c]+'"></i>':'')+(c.total-c.paid>0.005?'<i class="rest" style="flex:'+(1-pp)+';background:'+CATC[c.c]+'"></i>':'')+'</div><span class="num" style="text-align:right;font-weight:600">'+brl0(c.total)+'</span></div>'}).join('');
  $('#methods').innerHTML=F.methods.map(m=>'<div class="plan-row" style="grid-template-columns:1fr auto"><span>'+esc(m.m)+'</span><span class="num"><b>'+brl(m.total)+'</b> <span class="muted small">(pago '+brl(m.paid)+')</span></span></div>').join('');
  $('#curs').innerHTML=F.curs.map(c=>'<div class="plan-row" style="grid-template-columns:1fr auto"><span>'+esc(c.cur)+'</span><span class="num"><b>'+money(c.cur,c.v)+'</b>'+(c.cur!=='Real'?' <span class="muted small">≈ '+brl(c.brl)+'</span>':'')+'</span></div>').join('');
  let rows='';
  for(const cat of Object.keys(CATC)){
    const its=F.items.filter(x=>x.cat===cat&&(exFilter==='all'||(exFilter==='paid'?x.paid:!x.paid)));
    if(!its.length)continue;
    rows+='<tr class="grp"><td colspan="5"><span class="sw" style="background:'+CATC[cat]+'"></span>'+cat+'</td></tr>';
    rows+=its.map(x=>'<tr><td>'+esc(x.name)+(x.obs?'<div class="small muted">'+esc(x.obs)+'</div>':'')+'</td><td class="r">'+(x.pending?'—':x.qty+' × '+money(x.cur,x.unit))+'</td><td class="r">'+(x.pending?'a definir':brl(x.brl))+'</td><td>'+esc(x.method)+'</td><td>'+(x.paid?'<span class="chip ok">Pago</span>':'<span class="chip todo">A pagar</span>')+'</td></tr>').join('');
  }
  $('#exBody').innerHTML=rows||'<tr><td colspan="5" class="muted">Nenhum item neste filtro.</td></tr>';
  $('#ratesNote').textContent='Cotações usadas: '+SD.rates.filter(r=>r.cur!=='Real').map(r=>r.cur+' R$ '+nf(2,2).format(r.rate)).join(' · ')+'.';
}
/* ====== acerto ====== */
function acerto(SS){
  const A=SS.acerto,P=A.people,rules=A.rules.filter(r=>r.name);
  const rows=A.ledger.map(l=>{const total=l.val*rateOf(l.cur,SS), r=rules.find(x=>x.name===(l.split||rules[0].name))||rules[0], sum=r.w.reduce((a,b)=>a+b,0);
    return {...l,total,n:Math.max(1,l.parc||1),shares:P.map((p,i)=>(l.payer&&sum>0)?total*r.w[i]/sum:0)}});
  const paid=P.map(p=>rows.filter(r=>r.payer===p).reduce((a,r)=>a+r.total,0)), owed=P.map((p,i)=>rows.reduce((a,r)=>a+r.shares[i],0));
  const bal=paid.map((v,i)=>v-owed[i]);
  const cb=[1,2].map(n=>bal.reduce((a,b,i)=>a+(A.casal[i]===n?b:0),0));
  const owe=(i,j)=>rows.filter(r=>r.payer===P[j]).reduce((a,r)=>a+r.shares[i],0);
  const mat=P.map((_,i)=>P.map((_,j)=>i===j?null:Math.max(0,owe(i,j)-owe(j,i))));
  const missing=rows.filter(r=>!r.payer&&r.val>0);
  const ym=s=>{const [y,m]=s.split('-').map(Number);return y*12+m-1};
  const ms=ym(A.monthStart||'2026-07-01'), months=[];
  for(let k=0;k<14;k++){const mi=ms+k, fat=P.map(()=>0), par=P.map(()=>0); let tot=0;
    rows.forEach(r=>{const st=r.first||r.date; if(!st)return; const s0=ym(st); if(mi<s0||mi>=s0+r.n)return; tot+=r.total/r.n;
      if(r.payer){const pi=P.indexOf(r.payer); if(pi>=0)fat[pi]+=r.total/r.n; r.shares.forEach((v,i)=>par[i]+=v/r.n)}});
    const s1=P.reduce((a,_,i)=>a+(A.casal[i]===1?fat[i]-par[i]:0),0);
    months.push({mi,y:Math.floor(mi/12),m:mi%12,tot,fat,par,s1})}
  const noStart=rows.filter(r=>r.n>1&&!(r.first||r.date));
  return {P,rows,paid,owed,bal,cb,mat,missing,months,noStart,couples:A.couples,casal:A.casal};
}
function renderAcerto(){
  const R=acerto(SD), g=R.cb[0], c=R.couples;
  const head=!R.rows.some(r=>r.payer)?'Ainda não há pagamentos com “quem pagou” preenchido; o acerto aparece assim que houver.':Math.abs(g)<0.005?'Tudo acertado entre os casais: nenhum pagamento pendente.':(g<0?c[0]+' deve '+brl(-g)+' para '+c[1]+'.':c[1]+' deve '+brl(g)+' para '+c[0]+'.');
  const mxb=Math.max(...R.bal.map(Math.abs),1);
  let h='<div class="headline" role="status">'+esc(head)+'</div>';
  if(R.missing.length){const v=R.missing.reduce((a,r)=>a+r.total,0);
    h+='<div class="callout">'+R.missing.length+' lançamento'+(R.missing.length>1?'s':'')+' ('+brl(v)+') ainda sem “quem pagou”. Eles só entram no saldo depois de preenchidos na aba Acerto de Contas da planilha.</div>'}
  h+='<div class="pcards" id="pcards">'+R.P.map((p,i)=>{const b=R.bal[i],w=Math.abs(b)/mxb*50;
    return '<div class="card pcard"><span class="nm">'+esc(p)+'</span><span class="cp">'+esc(c[R.casal[i]-1])+'</span><div class="div" aria-hidden="true"><i style="'+(b>=0?'left:50%':'right:50%')+';width:'+w+'%;background:'+(b>=0?'var(--pos)':'var(--neg)')+';border-radius:'+(b>=0?'0 7px 7px 0':'7px 0 0 7px')+'"></i></div>'+
    '<b class="num '+(Math.abs(b)<0.005?'':(b>0?'pos':'neg'))+'" style="font-size:1.3rem">'+brl(b)+'</b><span class="small muted">'+(Math.abs(b)<0.005?'Em dia':(b>0?'A receber':'A pagar'))+'</span>'+
    '<span class="small muted">Pagou '+brl(R.paid[i])+' · parte '+brl(R.owed[i])+'</span></div>'}).join('')+'</div>';
  h+='<div class="grid2"><div><h3 style="margin-bottom:8px">Quem deve a quem</h3><div class="tw"><table><thead><tr><th>Deve ↓ / a quem →</th>'+R.P.map(p=>'<th class="r">'+esc(p)+'</th>').join('')+'</tr></thead><tbody>'+
    R.P.map((p,i)=>'<tr><td><b>'+esc(p)+'</b></td>'+R.P.map((q,j)=>'<td class="r">'+(i===j?'—':(R.mat[i][j]>0.005?brl(R.mat[i][j]):'–'))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'+
    '<p class="small muted" style="margin-top:8px">Já compensa débitos cruzados. O acerto prático costuma ser entre os casais (frase acima).</p></div>'+
    '<div><h3 style="margin-bottom:8px">Lançamentos</h3><div class="tw" style="max-height:340px;overflow:auto"><table><thead><tr><th>Descrição</th><th>Pagou</th><th class="r">Valor</th></tr></thead><tbody>'+
    (R.rows.length?R.rows.map(r=>'<tr><td>'+esc(r.desc)+'<div class="small muted">'+esc(r.split||'Todos (4 pessoas)')+(r.n>1?' · '+r.n+'x':'')+(r.date?' · '+r.date.split('-').reverse().join('/'):'')+'</div></td><td>'+(r.payer?esc(r.payer):'<span class="chip todo">a informar</span>')+'</td><td class="r">'+brl(r.total)+'</td></tr>').join(''):'<tr><td colspan="3" class="muted">Nenhum lançamento ainda.</td></tr>')+
    '</tbody></table></div></div></div>';
  h+=monthlyHTML(R);
  $('#acBody').innerHTML=h;
}
function monthlyHTML(R){
  const c=R.couples, t=new Date(), nowMi=t.getFullYear()*12+t.getMonth();
  const used=R.months.filter(m=>m.tot>0.005);
  let h='<h3 style="margin:26px 0 6px">Mês a mês: parcelas e repasses</h3><p class="small muted" style="max-width:72ch">Cada compra parcelada vence uma parcela por mês no cartão de quem pagou. “Fatura” é o que vence no cartão de cada um; o repasse é o que o outro casal precisa devolver nesse mês, de acordo com a divisão de cada compra.</p>';
  if(R.noStart.length)h+='<div class="callout">'+R.noStart.map(r=>esc(r.desc)).join(', ')+': parcelado, mas sem o mês da 1ª parcela. Informe na planilha para entrar nesta tabela.</div>';
  if(!used.length)return h+'<p class="muted">Nenhuma parcela com data informada ainda.</p>';
  let T={tot:0,fat:R.P.map(()=>0),s1:0};
  const rows=used.map(m=>{T.tot+=m.tot;m.fat.forEach((v,i)=>T.fat[i]+=v);T.s1+=m.s1;
    const txt=Math.abs(m.s1)<0.5?'Sem repasse':(m.s1<0?c[0]+' repassa '+brl(-m.s1)+' a '+c[1]:c[1]+' repassa '+brl(m.s1)+' a '+c[0]);
    return '<tr class="'+(m.mi===nowMi?'cur':'')+'"><td><b>'+MO[m.m]+'/'+String(m.y).slice(2)+'</b>'+(m.mi===nowMi?' <span class="chip ok">este mês</span>':(m.mi<nowMi?' <span class="chip">passado</span>':''))+'</td><td class="r"><b>'+brl(m.tot)+'</b></td>'+m.fat.map(v=>'<td class="r">'+(v>0.005?brl(v):'–')+'</td>').join('')+'<td>'+esc(txt)+'</td></tr>'}).join('');
  const tt=Math.abs(T.s1)<0.5?'Sem repasse':(T.s1<0?c[0]+' repassa '+brl(-T.s1)+' a '+c[1]:c[1]+' repassa '+brl(T.s1)+' a '+c[0]);
  return h+'<div class="tw"><table><thead><tr><th>Mês</th><th class="r">Total das parcelas</th>'+R.P.map(p=>'<th class="r">Fatura '+esc(p)+'</th>').join('')+'<th>Repasse do mês</th></tr></thead><tbody>'+rows+
    '<tr class="grp"><td>Total</td><td class="r">'+brl(T.tot)+'</td>'+T.fat.map(v=>'<td class="r">'+brl(v)+'</td>').join('')+'<td>'+esc(tt)+'</td></tr></tbody></table></div>';
}
/* ====== sol e clima ====== */
const r5=m=>Math.round(m/5)*5;
function renderSun(){
  const st=stays(SD); const by=Object.fromEntries(st.map(s=>[s.key,s]));
  const mn=Math.min(...Object.values(CLIMATE).map(c=>c.tmin))-2, mxx=Math.max(...Object.values(CLIMATE).map(c=>c.tmax))+2;
  $('#climChart').innerHTML=st.map(s=>{const c=CLIMATE[s.key];
    return '<div class="climrow"><b>'+CITIES[s.key].name+'</b><div class="rng" title="'+c.tmin+'° a '+c.tmax+'°"><i style="left:'+((c.tmin-mn)/(mxx-mn)*100)+'%;width:'+((c.tmax-c.tmin)/(mxx-mn)*100)+'%"></i></div><span class="num"><b>'+nf(1,1).format(c.tmin)+'° – '+nf(1,1).format(c.tmax)+'°</b></span></div>'}).join('')+
    '<div class="climrow small muted"><span></span><span class="num" style="display:flex;justify-content:space-between"><span>'+Math.round(mn)+'°C</span><span>'+Math.round(mxx)+'°C</span></span><span></span></div>';
  const mid=s=>addD(s.start,Math.floor(s.nights/2));
  const cards=st.map(s=>sunCard({name:CITIES[s.key].name,country:CITIES[s.key].country,c:CITIES[s.key],d:mid(s),tip:CITIES[s.key].spot,clim:CITIES[s.key].clim},CLIMATE[s.key])).join('');
  const ex=EXTRA_SUN.map(e=>sunCard({name:e.name,country:'',c:e,d:addD(by[e.from].start,e.offset),tip:e.tip,clim:''},null)).join('');
  $('#sunCards').innerHTML=cards+ex;
  $('#climSrc').textContent=CLIM_SRC;
}
function sunCard(l,cl){
  const d=l.d,y=d.getUTCFullYear(),m=d.getUTCMonth()+1,dd=d.getUTCDate(), s=sunTimes(y,m,dd,l.c.lat,l.c.lon,l.c.tz), g=sunTimes(y,m,dd,l.c.lat,l.c.lon,l.c.tz,84);
  return '<div class="card suncard"><h3>'+esc(l.name)+'</h3><span class="small muted">'+(l.country?l.country+' · ':'')+'em torno de '+dm(d)+'</span>'+
   '<div class="sunbig"><div><span>Nascer (aprox.)</span><b>'+hm(r5(s.rise))+'</b></div><div><span>Pôr do sol (aprox.)</span><b>'+hm(r5(s.set))+'</b></div><div><span>Luz dourada (aprox.)</span><b>'+hm(r5(g.set))+'</b></div></div>'+
   (cl?'<p class="small" style="margin-bottom:6px"><b>Maio:</b> '+nf(1,1).format(cl.tmin)+'° a '+nf(1,1).format(cl.tmax)+'° · chuva '+nf(0,0).format(cl.rain)+' mm'+(cl.days?' em '+nf(0,1).format(cl.days)+' dias':'')+'</p>':'')+
   '<p class="small muted" style="margin-bottom:4px"><b>Melhor pôr do sol:</b> '+esc(l.tip)+'</p>'+(l.clim?'<p class="small muted" style="margin:0">'+esc(l.clim)+'</p>':'')+'</div>';
}
/* ====== passeios ====== */
let pCity='all';
function renderPasseios(){
  const keys=['lisboa','roma','florenca','veneza','milao','paris'];
  $('#pFilter').innerHTML='<button type="button" data-c="all" aria-pressed="'+(pCity==='all')+'">Todos</button>'+keys.map(k=>'<button type="button" data-c="'+k+'" aria-pressed="'+(pCity===k)+'">'+CITIES[k].name+'</button>').join('');
  const nameKey={'Roma':'roma','Florença':'florenca','Milão':'milao','Paris':'paris','Veneza':'veneza','Lisboa':'lisboa'};
  const sheet=SD.passeios.map(p=>({k:nameKey[p.city]||'roma',name:p.name,p}));
  let h='';
  for(const k of keys){ if(pCity!=='all'&&pCity!==k)continue;
    sheet.filter(x=>x.k===k).forEach(x=>{const p=x.p,tot=p.qty*p.unit;
      h+='<div class="pc"><span class="small muted">'+CITIES[k].name+'</span><h4>'+esc(p.name)+'</h4><div class="meta">'+(p.paid?'<span class="chip ok">Pago</span>':'<span class="chip todo">A pagar</span>')+'<span class="chip">Na planilha</span></div>'+
        '<span class="num"><b>'+(tot?money(p.cur,tot):'Grátis / sem valor')+'</b>'+(tot&&p.qty?' <span class="muted small">('+p.qty+' × '+money(p.cur,p.unit)+')</span>':'')+'</span>'+(p.method?'<span class="small muted">'+esc(p.method)+(p.obs?' · '+esc(p.obs):'')+'</span>':(p.obs?'<span class="small muted">'+esc(p.obs)+'</span>':''))+'</div>'});
    PASSEIOS_EXTRA.filter(x=>x[0]===k).forEach(x=>{h+='<div class="pc"><span class="small muted">'+CITIES[k].name+'</span><h4>'+esc(x[1])+'</h4><div class="meta"><span class="chip">Sugestão</span>'+(x[3]?'<span class="chip book">Reserva recomendada</span>':'')+'</div><span class="small muted">'+esc(x[2])+'</span></div>'});
  }
  $('#pGrid').innerHTML=h;
}
/* ====== estudos ====== */
let chk={}; try{chk=JSON.parse(localStorage.getItem('eurotrip-estudo')||'{}')}catch(e){}
function saveChk(){try{localStorage.setItem('eurotrip-estudo',JSON.stringify(chk))}catch(e){}}
function renderStudy(){
  $('#studyPlan').innerHTML=STUDY_PLAN.map(r=>'<div class="plan-row"><b>'+r[0]+'</b><span class="muted">'+esc(r[1])+'</span></div>').join('');
  $('#studyBody').innerHTML=['lisboa','roma','florenca','veneza','milao','paris'].map(k=>{const s=STUDY[k], done=s.sites.filter((_,i)=>chk[k+i]).length;
    return '<details'+(k==='roma'?' open':'')+'><summary><span>'+CITIES[k].name+' <span class="chip" data-prog="'+k+'">'+done+' de '+s.sites.length+'</span></span></summary><div class="dbody">'+
    s.sites.map((x,i)=>'<div class="site"><label><input type="checkbox" data-k="'+k+'" data-i="'+i+'"'+(chk[k+i]?' checked':'')+'><span>'+esc(x[0])+'</span></label><ul>'+x[1].map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul></div>').join('')+
    '<div class="refs" style="grid-template-columns:1fr"><div><h5>Vídeos no YouTube</h5><ul class="vid">'+VIDEOS[k].map(v=>'<li><a href="'+YT(v[1])+'" target="_blank" rel="noopener">'+esc(v[0])+'</a> <span class="chip">'+v[2]+'</span></li>').join('')+'</ul></div></div>'+
    '<div class="refs"><div><h5>Para ler</h5><ul>'+s.read.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul></div><div><h5>Para assistir</h5><ul>'+s.film.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul></div><div><h5>Para falar</h5><ul>'+s.say.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul></div></div></div></details>'}).join('');
}
/* ====== pendências ====== */
let pchk={}; try{pchk=JSON.parse(localStorage.getItem('eurotrip-pend')||'{}')}catch(e){}
function renderPend(){
  const F=finance(SD); let h='';
  for(const g of [...new Set(PEND.map(p=>p.g))]){
    h+='<div class="card" style="margin-bottom:14px"><h3 style="margin-bottom:6px">'+g+'</h3>';
    PEND.filter(p=>p.g===g).forEach(p=>{
      const ex=p.match?SD.expenses.find(e=>p.match.test(norm(e.name))):null;
      let chip=ex?(ex.paid?'<span class="chip ok">Pago na planilha</span>':'<span class="chip todo">'+(ex.unit?'A pagar · '+brl(ex.unit*ex.qty*rateOf(ex.cur)):'A definir')+'</span>'):(p.g==='Reservas e contratações'?'<span class="chip todo">Fora da planilha</span>':'');
      h+='<div class="pend'+(pchk[p.id]?' done':'')+'"><input type="checkbox" data-p="'+p.id+'" aria-label="Resolvido: '+esc(p.t)+'"'+(pchk[p.id]?' checked':'')+'><div><div class="t"><span>'+esc(p.t)+'</span>'+chip+'</div><div class="w">'+esc(p.w)+'</div><div class="small muted">Prazo sugerido: '+esc(p.when)+'</div></div></div>'});
    h+='</div>';
  }
  const open=F.items.filter(x=>!x.paid&&x.cat!=='Alimentação'&&x.cat!=='Outros'||(!x.paid&&x.cat==='Outros'&&x.unit>0));
  h+='<h3 style="margin:18px 0 8px">Itens da planilha ainda não pagos</h3><div class="tw"><table><thead><tr><th>Item</th><th>Categoria</th><th class="r">Valor</th><th>Forma</th></tr></thead><tbody>'+
    open.map(x=>'<tr><td>'+esc(x.name)+'</td><td>'+esc(x.cat)+'</td><td class="r">'+(x.pending?'a definir':brl(x.brl))+'</td><td>'+esc(x.method)+'</td></tr>').join('')+
    '<tr class="grp"><td colspan="2">Total a pagar nestas categorias</td><td class="r">'+brl(open.reduce((a,x)=>a+x.brl,0))+'</td><td></td></tr></tbody></table></div><p class="small muted" style="margin-top:8px">A alimentação (R$ '+nf(0,0).format(F.cats[3].total)+') é gasto na viagem, então não entra aqui.</p>';
  $('#pendBody').innerHTML=h;
}

/* ====== comer e apps ====== */
let fCity='all', aMode='all';
function renderFood(){
  const keys=['lisboa','roma','florenca','veneza','milao','paris'];
  $('#fFilter').innerHTML='<button type="button" data-c="all" aria-pressed="'+(fCity==='all')+'">Todos</button>'+keys.map(k=>'<button type="button" data-c="'+k+'" aria-pressed="'+(fCity===k)+'">'+CITIES[k].name+'</button>').join('');
  let d='',c='';
  for(const k of keys){ if(fCity!=='all'&&fCity!==k)continue;
    DISHES[k].forEach(x=>{d+='<div class="pc"><span class="small muted">'+CITIES[k].name+'</span><h4>'+esc(x[0])+'</h4><p class="small">'+esc(x[1])+'</p>'+(x[2]?'<div class="meta"><span class="chip book">'+esc(x[2])+'</span></div>':'')+'</div>'});
    CHEAP[k].forEach(x=>{c+='<div class="pc"><span class="small muted">'+CITIES[k].name+' · '+esc(x[1])+'</span><h4>'+esc(x[0])+'</h4><p class="small">'+esc(x[2])+'</p><div class="meta">'+(x[3]?'<span class="chip ok">'+esc(x[3])+'</span>':'')+'</div>'+(x[4]?'<span class="small muted">'+esc(x[4])+'</span>':'')+'</div>'});
  }
  $('#dishGrid').innerHTML=d; $('#cheapGrid').innerHTML=c;
}
function renderApps(){
  const base=addD(pd(SD.base),1), fm=d=>d.toLocaleDateString('pt-BR',{day:'numeric',month:'short'}).replace('.','');
  let h='';
  APPS.filter(a=>aMode==='all'||(aMode==='skip')===!!a.skip).sort((x,y)=>(!!x.skip-!!y.skip)||(y.when-x.when)).forEach(a=>{
    const when=a.skip?'':'Baixar até '+fm(addD(base,-a.when));
    h+='<div class="pc"><span class="small muted">'+esc(a.where)+'</span><h4>'+esc(a.n)+'</h4><p class="small">'+esc(a.use)+'</p><div class="meta"><span class="chip '+(a.skip?'':a.tag==='Essencial'?'ok':'book')+'">'+esc(a.tag)+'</span>'+(when?'<span class="chip todo">'+when+'</span>':'')+'</div></div>'});
  $('#appGrid').innerHTML=h;
}
/* ====== events ====== */
function renderAll(){renderHero();renderRoteiros();renderPend();renderFin();renderAcerto();renderSun();renderPasseios();renderFood();renderApps();renderStudy()}
document.addEventListener('click',e=>{
  const t=e.target.closest('button'); if(!t)return;
  if(t.closest('#ctabs')){curCountry=+t.dataset.i;renderRoteiros()}
  else if(t.closest('#exFilter')){exFilter=t.dataset.f;$$('#exFilter button').forEach(b=>b.setAttribute('aria-pressed',b===t));renderFin()}
  else if(t.closest('#pFilter')){pCity=t.dataset.c;renderPasseios()}
  else if(t.closest('#fFilter')){fCity=t.dataset.c;renderFood()}
  else if(t.closest('#aFilter')){aMode=t.dataset.a;$$('#aFilter button').forEach(b=>b.setAttribute('aria-pressed',b===t));renderApps()}
});
document.addEventListener('change',e=>{
  const i=e.target;if(i.matches('input[data-p]')){pchk[i.dataset.p]=i.checked;try{localStorage.setItem('eurotrip-pend',JSON.stringify(pchk))}catch(er){}i.closest('.pend').classList.toggle('done',i.checked)}
  if(i.matches('input[data-k]')){chk[i.dataset.k+i.dataset.i]=i.checked;saveChk();const k=i.dataset.k,n=STUDY[k].sites.filter((_,x)=>chk[k+x]).length;$('[data-prog="'+k+'"]').textContent=n+' de '+STUDY[k].sites.length}
});
$('#themeBtn').addEventListener('click',()=>{const r=document.documentElement,dark=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;r.dataset.theme=dark?'light':'dark'});
const secs=$$('main section'), links=$$('nav.top a[href^="#"]:not(.brand)');
{const io=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+en.target.id))})},{rootMargin:'-40% 0px -55% 0px'});secs.forEach(s=>io.observe(s))}
function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,5000)}
/* ====== carregar planilha ====== */
function loadScript(src){return new Promise((ok,no)=>{if(window.XLSX)return ok();const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('Sem acesso à internet para carregar o leitor de planilhas.'));document.head.appendChild(s)})}
function parseWorkbook(wb){
  const g=(n)=>{const ws=wb.Sheets[n];if(!ws)throw new Error('Aba "'+n+'" não encontrada.');ws['!ref']='A1:AB1000';return XLSX.utils.sheet_to_json(ws,{header:1,raw:true,defval:null})};
  const cell=(a,r,c)=>{const row=a[r-1];return row?row[c-1]:null}; // 1-indexed
  const D=g('Despesas'),T=g('Tabelas'),A=g('Acerto de Contas'),PS=g('Todos os Passeios'),I=g('Itinerário');
  const out={rates:[],methods:[],expenses:[],passeios:[],acerto:{}};
  for(let r=3;r<=6;r++)out.rates.push({cur:cell(T,r,2),rate:cell(T,r,3)});
  for(let r=3;r<=5;r++)out.methods.push(cell(T,r,5));
  [['Hospedagem',5,12],['Transporte',16,25],['Atividades e Passeios',29,38],['Alimentação',42,47],['Outros',51,60]].forEach(([cat,a,b])=>{
    for(let r=a;r<=b;r++){const n=cell(D,r,2);if(!n)continue;if(!cell(D,r,5)&&/genebra|suíça|suica|atenas|santorini/i.test(n))continue;out.expenses.push({cat,name:String(n).trim().replace('Commmo','Como').replace('Senna','Sena'),qty:cell(D,r,4)||0,unit:cell(D,r,5)||0,cur:cell(D,r,6)||'Real',method:cell(D,r,10)||'',paid:cell(D,r,11)===true,obs:cell(D,r,12)||''})}});
  const cityOf=n=>/duomo|academia|piccolomini/i.test(n)?'Florença':/como/i.test(n)?'Milão':/sena|senna|eiffel|louvre/i.test(n)?'Paris':'Roma';
  const seen=new Set();
  for(let r=3;r<=17;r++){const n=cell(PS,r,1);if(!n||seen.has(n))continue;seen.add(n);
    out.passeios.push({name:String(n).replace('Commo','Como').replace('Senna','Sena'),city:cityOf(n),qty:cell(PS,r,3)||0,unit:cell(PS,r,4)||0,cur:cell(PS,r,5)||'Euro',method:cell(PS,r,9)||'',paid:cell(PS,r,10)===true,obs:cell(PS,r,11)||''})}
  const ac=out.acerto;
  ac.people=[11,12,13,14].map(c=>cell(A,5,c)); ac.casal=[11,12,13,14].map(c=>cell(A,6,c)); ac.couples=[cell(A,7,11),cell(A,8,11)];
  ac.rules=[];for(let r=11;r<=19;r++)ac.rules.push({name:cell(A,r,10),w:[11,12,13,14].map(c=>cell(A,r,c)||0)});
  ac.ledger=[];
  ac.monthStart=(()=>{let v=cell(A,31,3);if(typeof v==='number')v=new Date(Math.round((v-25569)*864e5));return v instanceof Date&&!isNaN(v)?v.toISOString().slice(0,10):'2026-07-01'})();
  const dt=v=>{if(typeof v==='number')v=new Date(Math.round((v-25569)*864e5));return v instanceof Date&&!isNaN(v)?v.toISOString().slice(0,10):null};
  for(let r=52;r<=251;r++){if(cell(A,r,3)==null&&cell(A,r,7)==null)continue;
    ac.ledger.push({date:dt(cell(A,r,2)),parc:cell(A,r,11)||1,first:dt(cell(A,r,12)),desc:cell(A,r,3)||'',cat:cell(A,r,4)||'',payer:cell(A,r,5)||'',cur:cell(A,r,6)||'Real',val:cell(A,r,7)||0,split:cell(A,r,10)||'',obs:cell(A,r,17)||''})}
  let b=cell(I,4,8); if(typeof b==='number')b=new Date(Math.round((b-25569)*864e5));
  out.base=b instanceof Date&&!isNaN(b)?b.toISOString().slice(0,10):DATA.base;
  if(!ac.people.every(Boolean))throw new Error('A aba "Acerto de Contas" não está no formato esperado.');
  return out;
}
$('#loadBtn').addEventListener('click',()=>$('#fileIn').click());
$('#fileIn').addEventListener('change',async e=>{
  const f=e.target.files[0];if(!f)return;
  try{
    $('#loadInfo').textContent='Lendo '+f.name+'…';
    await loadScript('https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js');
    const wb=XLSX.read(await f.arrayBuffer(),{type:'array',cellDates:false});
    SD=parseWorkbook(wb); renderAll(); $('#resetBtn').hidden=false;
    const t=new Date();$('#loadInfo').textContent='Dados de “'+f.name+'” carregados às '+String(t.getHours()).padStart(2,'0')+':'+String(t.getMinutes()).padStart(2,'0')+'. Só vale neste aparelho; os outros continuam vendo a versão original do site.';
    toast('Planilha carregada');
  }catch(err){$('#loadInfo').textContent='Não foi possível ler a planilha: '+err.message;toast('Erro ao ler a planilha')}
  e.target.value='';
});
$('#resetBtn').addEventListener('click',()=>{SD=S0;renderAll();$('#resetBtn').hidden=true;$('#loadInfo').textContent='Mostrando os dados originais do site.'});
renderAll();
try{if(DATA.updated){$('#upd').textContent='Dados da planilha atualizados em '+new Date(DATA.updated).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo',dateStyle:'short',timeStyle:'short'})+' (Brasília).'}}catch(e){}

/* ===== Botão "Atualizar": dispara o workflow no GitHub e recarrega quando o site novo estiver no ar ===== */
(function(){
  const REPO='mathmathers/eurotrip-melodias', WF='atualizar-site.yml', KEY='eurotrip_gh_token';
  const toast=(m,keep)=>{const t=$('#toast');t.innerHTML=m;t.hidden=false;clearTimeout(toast.t);if(!keep)toast.t=setTimeout(()=>t.hidden=true,6000)};
  const BUILT='__SYNC_TOKEN__';const built=()=>BUILT.startsWith('github_pat_')||BUILT.startsWith('ghp_')?BUILT:'';
  const get=()=>built()||(()=>{try{return localStorage.getItem(KEY)||''}catch(e){return ''}})();
  const set=v=>{try{v?localStorage.setItem(KEY,v):localStorage.removeItem(KEY)}catch(e){}};
  const api=(p,o={})=>fetch('https://api.github.com/repos/'+REPO+p,Object.assign({},o,{headers:{Accept:'application/vnd.github+json','Authorization':'Bearer '+get(),'X-GitHub-Api-Version':'2022-11-28'}}));
  let busy=false;
  async function sync(){
    if(busy)return;
    if(location.protocol==='file:'){toast('Esta função só funciona no site publicado (endereço github.io).');return}
    if(!get()){
      const t=prompt('Primeiro uso neste aparelho.\nCole o token do GitHub (permissão "Actions: Read and write" só neste repositório).\nEle fica guardado apenas neste navegador:');
      if(!t)return; set(t.trim());
    }
    busy=true;$$('#syncBtn,#syncBtn2').forEach(b=>b.disabled=true);
    try{
      const t0=Date.now()-5000;
      toast('Pedindo atualização ao GitHub…',true);
      const r=await api('/actions/workflows/'+WF+'/dispatches',{method:'POST',body:JSON.stringify({ref:'main'})});
      if(r.status===401||r.status===403||r.status===404){if(built())throw new Error('O token do site foi recusado (expirou?). Avise o Matheus para renovar.');set('');throw new Error('Token recusado ou sem permissão. Clique de novo para informar outro.')}
      if(!r.ok)throw new Error('GitHub respondeu '+r.status);
      toast('Lendo a planilha e gerando o site… (cerca de 1 minuto)',true);
      let id=null,tries=0;
      while(tries++<60){
        await new Promise(s=>setTimeout(s,5000));
        const l=await api('/actions/workflows/'+WF+'/runs?event=workflow_dispatch&per_page=5');
        if(!l.ok)continue;
        const j=await l.json();
        const run=(j.workflow_runs||[]).find(x=>new Date(x.created_at).getTime()>=t0);
        if(!run)continue;
        id=run.id;
        if(run.status==='completed'){
          if(run.conclusion==='success'){toast('Pronto! Recarregando…',true);setTimeout(()=>{location.href=location.pathname+'?v='+Date.now()+location.hash},1500);return}
          throw new Error('A atualização falhou. Veja o erro em <a href="'+run.html_url+'" target="_blank" rel="noopener">Actions</a>.');
        }
      }
      throw new Error('Demorou mais que o esperado. Recarregue a página em alguns minutos.');
    }catch(e){toast(e.message)}
    finally{busy=false;$$('#syncBtn,#syncBtn2').forEach(b=>b.disabled=false)}
  }
  $('#syncBtn').addEventListener('click',sync);$('#syncBtn2').addEventListener('click',sync);
})();
