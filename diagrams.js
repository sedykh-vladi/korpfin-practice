// Interactive worked examples. Inputs are independent of answers and spreadsheet cells.
const lessonDiagrams=(()=>{
 const saved=new Map();
 const fmt=new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2});
 const num=x=>fmt.format(Math.abs(x)<.005?0:x).replace('-','−');
 const sign=x=>(x>=.005?'+':'')+num(x);
 const money=x=>num(x)+' млн ₽';
 const percent=x=>num(x)+'%';
 const days=x=>num(x)+' дн.';
 const fraction=x=>Math.round(x*100000)/1000+'%';
 const scale=(from,to,max)=>`left:${fraction(Math.min(from,to)/max)};width:${fraction(Math.abs(to-from)/max)}`;
 const examples={};
 function define(id,title,description,controls,draw,refs){
  examples[id]={title,description,controls,draw,refs};
 }
 const slider=(key,title,start,min,max,step=1,unit='')=>({key,title,start,min,max,step,unit});
 const one=(...args)=>[slider('diagramInput',...args)];
 const dateText=n=>n===0?'Сегодня':'Год '+n;
 const defaults=id=>examples[id].controls.map(c=>c.start);
 const preset=[
  ['Оплата позже',[25,40,15]],
  ['Та же длина цикла',[15,40,15]],
  ['Клиент платит первым',[25,30,70]]
 ];
 // Purchases and cost of sales are equal in the steady-state examples.
 function turnover(stock,customer,supplier){
  const oc=stock+customer,ccc=oc-supplier;
  const inv=stock,ar=customer*2,ap=supplier;
  const nwc=inv+ar-ap;
  return {oc,ccc,inv,ar,ap,nwc,change:nwc-70};
 }
 function cycle(stock,customer,supplier){
  const {oc,ccc,inv,ar,ap,nwc,change}=turnover(stock,customer,supplier);
  const end=Math.max(80,Math.ceil(Math.max(oc,supplier)/40)*40);
  const tick=end/4;
  const lanes=[
   ['Хранение · DIH',0,stock,'inventory'],
   ['Ждём оплату · DSO',stock,oc,'receivable'],
   ['Отсрочка · DPO',0,supplier,'payable'],
   [ccc<0?'Деньги получены раньше':ccc===0?'Платежи совпали':'Нужны свои деньги или кредит',supplier,oc,ccc>0?'funding':'surplus']
  ];
  const ticks=Array.from({length:5},(_,i)=>'<span>'+num(i*tick)+'</span>').join('');
  const axis=`<div class="time-axis"><span>Дни от поставки</span><div>${ticks}</div></div>`;
  const chart=lanes.map(([title,a,b,kind],i)=>{
   const label=i===3?days(ccc):'дни '+a+'–'+b;
   return `<div class="time-row ${kind}"><div class="time-label"><b>${title}</b><span>${label}</span></div>
    <div class="time-track" aria-hidden="true">
     <i style="${scale(a,b,end)}" class="time-block ${a===b?'coincide':''}"></i>
     ${i===2||i===3?`<span class="time-rule" style="left:${fraction(oc/end)}"></span>`:''}
    </div></div>`;
  }).join('');
  const events=`<div class="time-events"><span>Поставка <b>0</b></span><span>Продажа <b>${stock}</b></span><span>Платёж клиента <b>${oc}</b></span><span>Платёж поставщику <b>${supplier}</b></span></div>`;
  const numbers=`<div class="balance-strip">
    <div><span>Запасы</span><small>${stock} × 1</small><b>${money(inv)}</b></div><i>+</i>
    <div><span>Долги клиентов</span><small>${customer} × 2</small><b id="debt">${money(ar)}</b></div><i>−</i>
    <div><span>Долг поставщикам</span><small>${supplier} × 1</small><b>${money(ap)}</b></div><i>=</i>
    <div><span>Всего</span><b id="labNwc">${money(nwc)}</b></div></div>`;
  const initial=stock===25&&customer===30&&supplier===15;
  const effect=initial?'Один лишний день ожидания оплаты связывает 2 млн ₽. Ещё один день хранения связывает 1 млн ₽.':
   (change===0?'Потребность в деньгах осталась прежней.':(change<0?'Высвободится ':'Дополнительно потребуется ')+money(Math.abs(change))+'.')+
   ' При переходе от исходных сроков FCFF изменится на '+sign(-change)+' млн ₽ при прочих равных.';
  const gap=ccc>0?`После расчёта с поставщиком до поступления денег от клиента проходит ${ccc} дн.`:
   ccc<0?`Клиент платит на ${-ccc} дн. раньше, чем нужно рассчитаться с поставщиком. Финансовый цикл отрицательный.`:
   'Деньги от покупателя приходят в день оплаты поставщику. Финансовый цикл равен нулю.';
  const check=initial?'Сейчас бизнес финансирует 40 дней. Увеличь отсрочку поставщика на 10 дней. Срок продажи и дата оплаты клиентом останутся прежними.':
    ccc===40&&change!==0?'Финансовый цикл по-прежнему длится 40 дней. День ожидания оплаты связывает 2 млн ₽ по выручке, а день хранения — 1 млн ₽ по себестоимости. Эти дни влияют на сумму по-разному.':
    ccc<=0?gap+' Знак оборотного капитала может отличаться от знака цикла из-за разных сумм продаж и закупок.':
    supplier!==15?gap+' Увеличение DPO на день сокращает цикл на день при тех же запасах и сроке оплаты клиентом. Задержка сверх договора может привести к штрафам.':
    stock!==25?gap+(stock>25?' Проверь, какие товары залежались.':' Проверь, хватит ли товара до новой поставки.'):
    customer>30?gap+' Если договор по-прежнему даёт 30 дней, проверь просрочку клиентов.':
    gap+' Если за быструю оплату дали скидку, сравни её с экономией на процентах.';
  return {chart:`<div class="timeline">${axis}${chart}</div>${events}`,
   oc:`${stock} + ${customer} = <b id="labOc">${days(oc)}</b>`,
   ccc:`${oc} − ${supplier} = <b id="ccc">${days(ccc)}</b>`,numbers,effect,check};
 }
 define('F4','Когда деньги возвращаются в бизнес',
  'Магазин продаёт в кредит на 2 млн ₽ в день. Закупки и себестоимость равны 1 млн ₽ в день. Меняй сроки и следи за датами.',
  [slider('stockDays','Запасы · DIH',25,1,90,1,' дн.'),slider('days','Покупатели · DSO',30,1,90,1,' дн.'),slider('payDays','Поставщики · DPO',15,1,120,1,' дн.')],
  cycle,[135,136,137,138,140,141,142,84,146,106]);

 // Floating bars start at the previous balance. Totals always start at zero.
 function bridge(entries){
  let balance=0;
  const rows=entries.map(([label,amount,total=false])=>{
   const start=total?0:balance;
   balance=amount===null?balance:start+amount;
   return [label,start,balance,total?num(balance):sign(amount),total?'total':amount<0?'minus':'plus'];
  });
  return bars(rows,'млн ₽',true);
 }
 function bars(rows,unit,links=false){
  const values=rows.flatMap(row=>[row[1],row[2]]);
  const low=Math.min(0,...values),high=Math.max(0,...values),span=high-low||1;
  return `<div class="d-bars"><div class="d-units">${unit}</div>${rows.map(([label,a,b,value,kind],i)=>`
    <div class="d-row"><span>${label}</span>
     <div class="d-rail" aria-hidden="true">
     <i class="d-zero" style="left:${fraction(-low/span)}"></i>
     <i class="d-amount ${kind}" style="${scale(a-low,b-low,span)}"></i>
     ${links&&i<rows.length-1?`<i class="d-guide" style="left:${fraction((b-low)/span)}"></i>`:''}
     </div><b>${value}</b>
    </div>`).join('')}</div>`;
 }
 function compare(rows,unit){
  return bars(rows.map(([label,x,kind='total'])=>[label,0,x,num(x),kind]),unit);
 }
 // Place labels outside the coloured segments so that a tiny share stays readable.
 function split(parts,unit=''){
  const sum=parts.reduce((s,p)=>s+p[1],0)||1;
  return `<div class="d-mix"><div class="d-stack" aria-hidden="true">${parts.map(([,x],i)=>`<i class="mix-${i}" style="width:${fraction(x/sum)}"></i>`).join('')}</div>
   <div class="d-legend">${parts.map(([label,x],i)=>`<span><i class="mix-${i}"></i>${label} <b>${num(x)}${unit}</b></span>`).join('')}</div></div>`;
 }
 function path(steps){
  return `<ol class="d-path">${steps.map(([name,value,detail])=>`<li><span>${name}</span><b>${value}</b><small>${detail}</small></li>`).join('')}</ol>`;
 }
 function dates(events){
  return `<ol class="d-dates">${events.map(([label,value,detail])=>`<li><span>${label}</span><b>${value}</b><small>${detail}</small></li>`).join('')}</ol>`;
 }
 // Coordinates share the data domain. HTML axis captions keep a legible font at any width.
 function plot(series,domain,range,focus,labels,unit,divisions=4){
  const [x0,x1]=domain,[y0,y1]=range;
  const x=v=>(v-x0)*100/(x1-x0),y=v=>(y1-v)*100/(y1-y0);
  const xTicks=labels.map(v=>`<span style="left:${fraction(x(v)/100)}">${num(v)}</span>`).join('');
  const step=(y1-y0)/divisions;
  const yTicks=Array.from({length:Math.round((y1-y0)/step)+1},(_,i)=>y0+i*step).map(v=>`<span style="top:${fraction(y(v)/100)}">${num(v)}</span>`).join('');
  const traces=series.map(([label,points],i)=>`<polyline vector-effect="non-scaling-stroke" class="trace-${i}" points="${points.map(([a,b])=>x(a)+','+y(b)).join(' ')}"/>`).join('');
  const dots=focus.map(([a,b],i)=>`<i class="focus-mark mix-${i}" style="left:${x(a)}%;top:${y(b)}%"></i>`).join('');
  return `<div class="d-plot" role="img" aria-label="${unit}. ${series.map(([label],i)=>label+(focus[i]?' ('+focus[i].map(num).join(' и ')+')':'')).join('. ')}">
   <div class="d-legend">${series.map(([label],i)=>`<span><i class="mix-${i}"></i>${label}</span>`).join('')}</div>
   <div class="d-plane" style="--dy:${fraction(1/divisions)}"><div class="d-y">${yTicks}</div>
    <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
     <path class="d-baseline" vector-effect="non-scaling-stroke" d="M0 ${y(0)} H100 M${x(focus[0][0])} 0 V100"/>
     ${traces}</svg>${dots}<div class="d-x">${xTicks}</div>
   </div><div class="d-units">${unit}</div></div>`;
 }
 const result=(chart,effect,check)=>({chart,effect,check});
 define('F1','Кто финансирует запасы?',
  'Магазин закупил дополнительно товара на 8 млн ₽. Долги покупателей прежние. Меняй прирост долга поставщикам.',
  one('Прирост долга поставщикам',3,0,10,1,' млн ₽'),p=>result(
   bridge([['Прирост запасов',8,true],['Вклад поставщиков',-p],['Прирост капитала',null,true]]),
   `Оборотный капитал изменился на ${sign(8-p)} млн ₽. Изменение FCFF при прочих равных составляет ${sign(p-8)} млн ₽.`,
   p<8?'Часть закупки компания оплачивает сама. Вложение в запасы уменьшает свободный поток.':p===8?'Поставщики полностью профинансировали прирост запасов. Денежный поток не изменился.':'Долг вырос сильнее запасов. Компания пока сохранила деньги, но платёж поставщикам ещё впереди.'));
 define('F2','Как из прибыли получается свободный поток',
  'У компании EBIT 50 млн ₽, налог 20%, амортизация 5 млн ₽. На оборотный капитал дополнительно нужно 3 млн ₽. Меняй вложения в оборудование.',
  one('Вложения в оборудование',12,0,50,1,' млн ₽'),cap=>result(
   bridge([['EBIT',50,true],['Налог',-10],['NOPAT',null,true],['Амортизация',5],['Оборотный капитал',-3],['Оборудование',-cap],['FCFF',null,true]]),
   `При NOPAT 40 млн ₽ свободный поток равен ${money(42-cap)}.`,
   cap>42?'На эту покупку денег от операций не хватает. Нужен запас денег или другой источник финансирования.':'Амортизацию возвращаем, поскольку это неденежный расход. Каждый дополнительный рубль инвестиций уменьшает FCFF на рубль.'));
 define('F3','Что можно оплатить прямо сейчас',
  'Краткосрочные обязательства равны 60 млн ₽. В составе оборотных активов на 90 млн ₽ меняется только соотношение денег и остальных активов.',
  one('Доступные деньги',12,0,90,3,' млн ₽'),cash=>result(
   split([['Деньги',cash],['Другие активы',90-cash]],' млн ₽')+compare([['Все оборотные активы',90],['Обязательства',60,'minus'],['Доступные деньги',cash,'plus']],'млн ₽'),
   `Текущая ликвидность остаётся 1,5. Абсолютная ликвидность равна ${num(cash/60)}.`,
   cash<60?`Если все долги нужно вернуть сегодня, до полной оплаты не хватает ${money(60-cash)}. Проверь сроки поступлений.`:'Денег достаточно для покрытия всех указанных обязательств. Учти ещё и предстоящие операционные расходы.'));
 define('F5','Как долг усиливает изменение ROE',
  'Цена долга после налога равна 8%. Сравни фирму без долга и фирму с долгом, равным собственному капиталу.',
  one('Рентабельность капитала · ROC',12,0,20,1,'%'),r=>result(
   plot([['С долгом',[[0,-8],[20,32]]],['Без долга',[[0,0],[20,20]]]], [0,20],[-8,32],[[r,2*r-8],[r,r]],[0,4,8,12,16,20],'По горизонтали ROC, % · по вертикали ROE, %',5),
   `ROE с долгом ${percent(2*r-8)}, без долга ${percent(r)}. Эффект рычага ${sign(r-8)} п. п.`,
   r===8?'В точке пересечения бизнес зарабатывает ровно столько, сколько стоит долг после налога.':r>8?'Справа от точки пересечения прибыльность бизнеса выше цены долга. Рычаг повышает ROE.':'Слева от точки пересечения заём обходится дороже отдачи бизнеса. Рычаг снижает ROE.'));
 define('F6','Одна прибыль, две базы капитала',
  'Компания заработала 30 млн ₽ после операционного налога. Из 300 млн ₽ капитала часть лежит на счёте вне основной деятельности.',
  one('Деньги вне операций',50,0,150,5,' млн ₽'),cash=>result(
   split([['Работает в бизнесе',300-cash],['Вне операций',cash]],' млн ₽')+
   compare([['ROC всего капитала',10],['ROC операций',3000/(300-cash),'plus']],'Доходность, %'),
   `Делим одни и те же 30 млн ₽ на 300 и на ${num(300-cash)} млн ₽. Получаем 10% и ${percent(3000/(300-cash))}.`,
   'Рост второго показателя объясняется уменьшением базы. В этом опыте прибыль остаётся прежней.'));
 define('F7','Из каких акций складывается капитализация',
  'В обращении 2 млн обыкновенных и 1 млн привилегированных акций. Цена привилегированной акции фиксирована на уровне 25 ₽.',
  one('Цена обыкновенной акции',40,10,80,1,' ₽'),p=>result(
   split([['Обыкновенные',2*p],['Привилегированные',25]],' млн ₽'),
   `Вместе оба класса акций стоят ${money(2*p+25)}.`,
   'Изменение цены обыкновенной акции на 1 ₽ сдвигает капитализацию на 2 млн ₽, поскольку в обращении 2 млн таких акций.'));

 define('T1','Три выплаты на одной дате',
  'В конце каждого из трёх лет нужно снять по 121 ₽. Вклад пополняется только сегодня, проценты начисляются ежегодно.',
  one('Ставка вклада',10,0,20,1,'%'),r=>{
   const sums=[1,2,3].map(year=>121/(1+r/100)**year);
   return result(dates(sums.map((p,i)=>[dateText(i+1),'121 ₽',num(p)+' ₽ сегодня'])),
    `Чтобы оплатить все три выплаты, сегодня нужно внести ${num(sums.reduce((a,b)=>a+b))} ₽.`,
    r?'Для более поздней выплаты деньги дольше приносят проценты. Поэтому сегодня на неё достаточно отложить меньше.':'Если проценты не начисляются, нужно сразу отложить сумму всех выплат.');
  });
 define('T7','Из чего складывается доходность акции',
  'Цена акции 100 ₽. При требуемой доходности 13% измени ближайший дивиденд и посмотри, какой рост заложен в цене по модели Гордона.',
  one('Дивиденд за следующий год',5,1,13,.5,' ₽'),d=>result(
   split([['Дивидендная доходность',d],['Ожидаемый рост',13-d]],'%'),
   `Из 13% требуемой доходности ближайший дивиденд даёт ${num(d)} п. п. Подразумеваемый рост равен ${percent(13-d)} в год.`,
   'При заданной цене и ставке меньший дивиденд должен компенсироваться более высоким ростом. Модель описывает ожидания. Компания может изменить размер выплат.'));
 define('T9','Сколько рынок платит за рост',
  'Ожидаемая прибыль на акцию равна 9 ₽, требуемая доходность — 10%. Измени цену акции. При какой цене PVGO станет равной нулю?',
  one('Цена акции сегодня',120,60,180,1,' ₽'),price=>{
   const base=9/.10,delta=price-base;
   return result(bars([
    ['Без роста',0,base,num(base)+' ₽','total'],
    ['Цена акции',0,price,num(price)+' ₽','total'],
    ['PVGO',base,price,sign(delta)+' ₽',delta<0?'minus':'plus']
   ],'₽ на акцию',true),
   `PVGO = ${num(price)} − 9 / 0,10 = ${num(delta)} ₽. Это ${percent(100*delta/price)} цены акции.`,
   delta===0?'Цена совпадает со стоимостью постоянной прибыли. Реинвестирование под 10% даёт именно требуемую доходность.':
   delta<0?'Цена ниже стоимости постоянной прибыли. Рынок может ждать убыточных вложений или снижения прибыли. Проверь исходный прогноз.':
   'Цена выше стоимости постоянной прибыли. Чтобы оправдать эту разницу, будущие проекты должны приносить больше требуемых 10%.');
  },[32]);
 define('T8','Разные пути к одинаковому итогу',
  'Начальная сумма 100 ₽, конечная — 121 ₽ через два года. Измени стоимость после первого года. Пополнений и снятий нет.',
  one('После первого года',90,70,150,1,' ₽'),v=>{
   const a=v-100,b=(121/v-1)*100;
   return result(plot([['Фактическая сумма',[[0,100],[1,v],[2,121]]],['Ровный рост',[[0,100],[1,110],[2,121]]]], [0,2],[60,160],[[1,v],[1,110]],[0,1,2],'По горизонтали год · по вертикали сумма, ₽'),
    `За первый год ${sign(a)}%, за второй ${sign(b)}%. Среднее арифметическое ${percent((a+b)/2)}, CAGR 10%.`,
    'Обе линии начинаются со 100 ₽ и заканчиваются на 121 ₽. Среднегодовой сложный темп зависит от этих сумм и срока.');
  });
 define('I1','Как маржа превращается в деньги',
  'Выручка 200 млн ₽, амортизация 20 млн ₽, налог 20%. Покажем один год до вложений в оборудование и оборотный капитал.',
  one('Маржа EBITDA',25,10,40,1,'%'),margin=>{
   const ebitda=2*margin,tax=(ebitda-20)*.2;
   return result(bridge([['EBITDA',ebitda,true],['Амортизация',-20],['EBIT',null,true],['Налог',-tax],['Возврат амортизации',20],['Поток до вложений',null,true]]),
    `Из ${money(ebitda)} EBITDA после операционного налога остаётся ${money(ebitda-tax)}.`,
    'Один процентный пункт маржи меняет годовой поток на 1,6 млн ₽. Для NPV ещё нужны вложения, потоки других лет и ставка.');
  });
 define('I2','Что изменит новая линия',
  'Новая линия даёт дополнительно 20 млн ₽ выручки и экономит 5 млн ₽ расходов. При монтаже часть продаж теряется. Меняй потерю операционного результата от простоя.',
  one('Потери от простоя',0,0,35,1,' млн ₽'),lost=>result(
   bridge([['Новые продажи',20,true],['Экономия',5],['Потери от простоя',-lost],['Изменение EBITDA',null,true]]),
   `В год запуска EBITDA изменится на ${sign(25-lost)} млн ₽ по сравнению со старой линией.`,
   'При потерях 25 млн ₽ дополнительная выручка и экономия полностью уйдут на покрытие простоя. Для решения о замене сравни потоки за весь срок.'));
 define('I4','При какой ставке проект теряет выгоду',
  'Вложение сегодня 100 млн ₽. Через год начинается бессрочный поток по 9 млн ₽ в год. Найди ставку, при которой линия пересечёт ноль.',
  one('Ставка дисконтирования',9,5,15,.5,'%'),r=>{
   const npv=x=>900/x-100;
   const points=Array.from({length:101},(_,i)=>[5+i/10,npv(5+i/10)]);
   return result(plot([['NPV проекта',points],['Нулевая NPV',[[5,0],[15,0]]]], [5,15],[-40,80],[[r,npv(r)],[9,0]],[5,7,9,11,13,15],'По горизонтали ставка, % · по вертикали NPV, млн ₽',3),
    `При ставке ${percent(r)} приведённые поступления равны ${money(900/r)}. NPV составляет ${money(npv(r))}.`,
    r===9?'В точке пересечения NPV равна нулю. Значит, внутренняя норма доходности этого проекта равна 9%.':r<9?'Ставка ниже IRR 9%. Приведённые поступления превышают исходные вложения.':'Ставка выше IRR 9%. Приведённых поступлений уже недостаточно для покрытия вложения.');
  });
 define('I5','Два взноса и один доход',
  'Первый взнос сегодня равен 20 млн ₽. Через год проект принесёт 50 млн ₽, но потребует ещё одного взноса в тот же день. Ставка 10%.',
  one('Второй взнос',20,0,50,1,' млн ₽'),add=>result(
   dates([['Сегодня','−20 млн ₽','Первый взнос'],['Конец года',money(50-add),'50 млн ₽ за вычетом взноса '+money(add)]]),
   `Будущие поступления за вычетом взноса сегодня стоят ${money((50-add)/1.1)}. NPV равна ${money((50-add)/1.1-20)}.`,
   'На конец года приходится один чистый поток. Приведи его к сегодняшней дате и вычти первоначальные 20 млн ₽ только один раз.'));
 define('I6','Выгода в рублях и отдача на рубль',
  'Приведённые поступления по проекту составляют 100 млн ₽. Меняй размер первоначального вложения.',
  one('Вложение сегодня',80,40,140,5,' млн ₽'),initial=>result(
   compare([['Поступления',100,'plus'],['Вложение',initial,'total'],['NPV',100-initial,initial>100?'minus':'plus']],'млн ₽'),
   `NPV равна ${money(100-initial)}, PI равен ${num(100/initial)}. На каждый вложенный рубль приходится ${num(100/initial)} ₽ приведённых поступлений.`,
   initial===100?'При PI, равном единице, проект ровно покрывает затраты с учётом требуемой доходности.':initial<100?'PI больше единицы и NPV положительна. На графике поступления длиннее вложений.':'PI меньше единицы. Вложения превышают стоимость поступлений.'));
 define('I7','К какой дате относится растущий поток',
  'Отдельный платёж в конце первого года равен 10 млн ₽. Растущая серия начинается со второго года с 12 млн ₽. Ставка 10%.',
  one('Постоянный рост серии',4,0,8,.5,'%'),g=>{
   const v=1200/(10-g);
   return result(dates([['Сегодня',money((10+v)/1.1),'Стоимость всех выплат'],['Год 1','10 млн ₽','Серия стоит ещё '+money(v)],['Год 2','12 млн ₽','Начало серии'],['Год 3',money(12*(1+g/100)),'Далее рост '+percent(g)]]),
    `За год до начала серии её стоимость равна ${money(v)}. Вместе с первой выплатой это ${money(v+10)} на конец первого года.`,
    'Сумму первого года делим на 1,1. Чем ближе рост серии к 10%, тем сильнее оценка реагирует на изменение прогноза.');
  });
 define('I8','Когда продать оборудование',
  'Станок стоит 90 млн ₽ и ежегодно теряет по балансу 30 млн ₽. В конце выбранного года его продают по остаточной стоимости.',
  one('Год продажи',2,1,3),year=>result(
   dates([['Покупка','90 млн ₽','Первоначальная стоимость'],...[1,2,3].map(i=>[dateText(i),i>year?'—':money(90-30*i),i===year?'Деньги от продажи':i<year?'Остаток по балансу':'Станок продан'])]),
   `В конце года ${year} к денежному потоку добавится ${money(90-30*year)} от продажи.`,
   'Срок использования заканчивается продажей. Накопленную амортизацию отдельно к выручке от продажи не прибавляем.'));
 define('I9','Сколько стоят все взносы сегодня',
  'В начале проекта нужно 100 млн ₽, ещё 22 млн ₽ вносят позже. Ставка 10%. Приведённые поступления зафиксированы на уровне 144 млн ₽.',
  one('Год второго взноса',1,1,4),year=>{
   const later=22/1.1**year;
   return result(dates(Array.from({length:year+1},(_,i)=>[dateText(i),!i?'100 млн ₽':i===year?'22 млн ₽':'—',!i?'Первый взнос':i===year?'Сегодня '+money(later):'Без взноса'])),
    `Стоимость вложений сегодня ${money(100+later)}. Индекс PI равен ${num(144/(100+later))}.`,
    'При более позднем взносе его сегодняшняя стоимость меньше. В знаменателе PI всё равно учитываем обе суммы.');
  });

 define('C1','От беты аналога к ставке для компании',
  'У аналога бета акций 1,4 и D/E = 0,5. Налог 20%, бета долга равна нулю. Безрисковая ставка 5%, премия за рыночный риск 6%.',
  one('D/E оцениваемой компании',1,0,2,.1),ratio=>{
   const beta=1+.8*ratio;
   return result(path([['Акции аналога','β = 1,4','Делим на 1,4'],['Бизнес','β = 1','Учитываем новый долг'],['Акции компании','β = '+num(beta),'Умножаем на премию'],['Ставка CAPM',percent(5+beta*6),'Включает базовые 5%']]),
    `Премия за риск акций составляет ${num(beta*6)} п. п. Требуемая доходность равна ${percent(5+beta*6)}.`,
    'Бета операций остаётся одинаковой. Меняется только влияние заёмных средств на риск акционеров.');
  });
 define('C2','Как доля долга меняет ставку',
  'До займа стоимость капитала 10%. Ставка налога 20%. В модели постоянного долга компания полностью использует налоговый щит.',
  one('Долг к собственному капиталу · D/E',1,0,3,.1),ratio=>{
   const d=ratio/(1+ratio);
   return result(split([['Собственный капитал',100*(1-d)],['Долг',100*d]],'%')+
    path([['Без долга','10%','Исходная ставка'],['Снижение',num(2*d)+' п. п.','Экономия на налоге'],['WACC',percent(10-2*d),'С учётом долга']]),
    `Долг финансирует ${percent(100*d)} общей суммы. Ставка снизилась на ${num(2*d)} п. п.`,
    'Здесь действует только налоговая экономия. В реальной компании рост задолженности может повысить цену новых займов.');
  });
 define('C3','Как читать наклон линии беты',
  'На линии показана рыночная часть отклонения доходности проекта от среднего. Выбери бету и сравни реакцию проекта и рынка.',
  one('Бета проекта',1.6,-1,2,.1),beta=>result(
   plot([['Проект',[[-5,-5*beta],[0,0],[5,5*beta]]],['Рынок',[[-5,-5],[5,5]]]],[-5,5],[-10,10],[[5,5*beta],[5,5]],[-5,0,5],'По горизонтали рынок, по вертикали проект · отклонения в п. п.'),
   `Если рынок на 5 п. п. ниже среднего, вклад рынка в отклонение проекта равен ${sign(-5*beta)} п. п. При росте на 5 п. п. он равен ${sign(5*beta)} п. п.`,
   beta===0?'У горизонтальной линии нет линейной реакции на рынок. Собственные риски проекта сохраняются.':beta<0?'При отрицательной бете рыночная часть доходности проекта движется в противоположную сторону.':'Чем круче линия, тем сильнее реакция. Остальные причины отклонений проекта в этой схеме не показаны.'));
 define('C4','Как отделить риск бизнеса от риска долга',
  'Наблюдаемая бета акций равна 1,8. Ставка налога 20%, бета долга близка к нулю. Сравни оценки при разных предположениях о долге.',
  one('Рыночное отношение D/E',1,0,2,.1),r=>{
   const multiplier=1+.8*r;
   return result(path([['Бета акций','1,8','Наблюдаем на рынке'],['Множитель',num(multiplier),'Делим 1,8 на него'],['Бета бизнеса',num(1.8/multiplier),'После снятия рычага']]),
    `Из одной и той же беты акций при D/E = ${num(r)} получаем бету бизнеса ${num(1.8/multiplier)}.`,
    'Чем больше доля рычага в наблюдаемой чувствительности акций, тем ниже полученная оценка чувствительности операций.');
  });
 define('C5','Как доли фондов меняют портфель',
  'У индекса ожидаемая доходность 12% и бета 1. У второго фонда ожидаемая доходность 8% и бета 0,6. Вложена вся сумма.',
  one('Доля индекса',50,0,100,5,'%'),weight=>{
   const w=weight/100;
   return result(split([['Индекс',weight],['Второй фонд',100-weight]],'%')+
    compare([['Вклад индекса',w],['Вклад фонда',(1-w)*.6,'plus'],['Бета портфеля',.6+w*.4]],'Вклад в бету'),
    `Ожидаемая доходность ${percent(8+4*w)}. Бета портфеля равна ${num(w)} + ${num((1-w)*.6)} = ${num(.6+.4*w)}.`,
    'Чем выше доля индекса, тем ближе бета портфеля к единице. Для оценки общего разброса потребуется ещё и связь доходностей фондов.');
  });
 define('C6','Одинаковое среднее, разный разброс',
  'Один период приносит убыток, второй — такой же процент прибыли. В примере дисперсия рассчитывается с делителем N.',
  one('Отклонение от среднего',2,0,15,1,' п. п.'),dev=>result(
   compare([['Первый период',-dev,'minus'],['Второй период',dev,'plus']],'Доходность, %'),
   `Среднее равно 0%, волатильность ${percent(dev)}. Из 100 ₽ после двух периодов останется ${num(100-dev*dev/100)} ₽.`,
   dev?'Второй процент начисляется на меньшую сумму. Чем больше разброс при таком чередовании, тем меньше итог.':'При нулевом отклонении обе доходности равны нулю. Стоимость вложения не меняется.'));
 define('C7','Как складывается WACC',
  'Акционеры требуют 15% годовых. Стоимость долга 10% до налога и 8% после налога при ставке налога 20%. Меняй рыночный вес долга, оставляя ставки прежними.',
  one('Доля долга',40,0,90,5,'%'),w=>{
   const e=15*(1-w/100),d=8*w/100;
   return result('<div class="d-label">Источники капитала</div>'+split([['Акции',100-w],['Долг',w]],'%')+
    '<div class="d-label">Вклад в общую ставку</div>'+split([['Акции',e],['Долг',d]],' п. п.'),
    `WACC равна ${num(e)}% + ${num(d)}% = ${percent(e+d)}.`,
    'Верхняя полоса показывает доли в капитале, нижняя — доли в итоговой ставке. Более дешёвый источник даёт меньший вклад при одинаковых весах.');
  });

 function panel(t){
  const id=t.id,config=examples[id],isCycle=id==='F4';
  const values=saved.get(id)||defaults(id);
  const controls=config.controls.map(({key,title,min,max,step},i)=>`<div class="d-knob">
   <div><label for="${key}">${title}</label><b id="${key}Out"></b></div>
   <input id="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${values[i]}">
   ${isCycle?`<small><span>Оборотов в год · </span><b id="${i===1?'rot':'turns'+i}"></b></small>`:''}
   </div>`).join('');
  const choices=isCycle?`<div class="d-options" role="group" aria-label="Сценарии">${preset.map(([name],i)=>`<button type="button" data-preset="${i}">${name}</button>`).join('')}</div>`:'';
  const totals=isCycle?`<section class="cycle-math">
   <div><div><span>Операционный цикл · OC = DIH + DSO</span><div id="ocCalc"></div></div>${sheetButton(141)}</div>
   <div><div><span>Финансовый цикл · CCC = OC − DPO</span><div id="cccCalc"></div></div>${sheetButton(142)}</div>
   </section>
   <div class="between"><b>Операционный оборотный капитал</b>${sheetButton(84)}</div><div id="balances"></div>
   <div class="cycle-tip">В исходном примере запасы хранятся 25 дней, клиенты платят через 30 дней, а поставщики дают 15 дней отсрочки. В обороте связано 70 млн ₽.</div>`:'';
  const refs=config.refs||t.reading.refs;
  return `<section id="scheme" tabindex="-1" class="diagram${isCycle?' cycle':''}" aria-labelledby="schemeTitle">
   <div class="between"><h2 id="schemeTitle">${config.title}</h2><button type="button" id="resetDiagram">Сбросить</button></div>
   <p class="d-lead">${config.description}</p>${choices}
   <div class="d-knobs">${controls}</div>
   <div class="d-graphic"></div>
   ${isCycle?'<div class="cycle-tip">Сроки можно менять независимо. Чтобы получить число оборотов за год, раздели 365 на срок в днях. Сроки хранения и оплаты покупателем складываются. Отсрочку поставщика вычитаем.</div>':''}
   ${totals}
   <div class="d-result" aria-live="polite" aria-atomic="true"><p id="cashEffect"></p><p id="cycleCheck"></p></div>
   <details class="sheet-refs" data-refs="${refs.join(',')}"><summary>Формулы схемы · ${refs.length} ${ic('down')}</summary><div></div></details>
  </section>`;
 }
 function mount(t){
  const id=t.id,config=examples[id],isCycle=id==='F4';
  const root=document.getElementById('scheme');
  const get=selector=>root.querySelector(selector);
  const fields=config.controls.map(c=>get('#'+c.key));
  const buttons=[...root.querySelectorAll('[data-preset]')];
  function update(){
   const values=fields.map(f=>f.valueAsNumber);
   saved.set(id,values);
   fields.forEach((f,i)=>{
    const label=num(values[i])+config.controls[i].unit;
    get('#'+f.id+'Out').textContent=label;
    f.setAttribute('aria-valuetext',label);
    if(isCycle)get(i===1?'#rot':'#turns'+i).textContent=num(365/values[i]);
   });
   buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(preset[i][1].every((v,k)=>v===values[k]))));
   const view=config.draw(...values);
   get('.d-graphic').innerHTML=view.chart;
   if(isCycle){
    get('#ocCalc').innerHTML=view.oc;
    get('#cccCalc').innerHTML=view.ccc;
    get('#balances').innerHTML=view.numbers;
   }
   get('#cashEffect').textContent=view.effect;
   get('#cycleCheck').textContent=view.check;
  }
  function apply(values){fields.forEach((f,i)=>f.value=values[i]);update()}
  fields.forEach(el=>el.addEventListener('input',update));
  buttons.forEach((b,i)=>b.addEventListener('click',()=>apply(preset[i][1])));
  get('#resetDiagram').addEventListener('click',()=>apply(defaults(id)));
  update();
 }
 return {panel,mount,turnover,examples,defaults};
})();
