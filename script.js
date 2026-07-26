// ---- энгийн туг SVG-үүд (доторх, интернэт шаардахгүй) ----
  const V = 'viewBox="0 0 24 18" xmlns="http://www.w3.org/2000/svg"';
  const uj = `<rect width="24" height="18" fill="#012169"/><path d="M0,0 24,18 M24,0 0,18" stroke="#fff" stroke-width="3"/><path d="M0,0 24,18 M24,0 0,18" stroke="#C8102E" stroke-width="1.4"/><path d="M12,0 V18 M0,9 H24" stroke="#fff" stroke-width="5"/><path d="M12,0 V18 M0,9 H24" stroke="#C8102E" stroke-width="2.6"/>`;
  const FL = {
    US:`<svg ${V}><rect width="24" height="18" fill="#fff"/>${[0,2.77,5.54,8.31,11.08,13.85,16.62].map(y=>`<rect y="${y}" width="24" height="1.385" fill="#B22234"/>`).join('')}<rect width="10" height="9.7" fill="#3C3B6E"/></svg>`,
    CN:`<svg ${V}><rect width="24" height="18" fill="#DE2910"/><text x="6" y="12" font-size="9" fill="#FFDE00">★</text></svg>`,
    RU:`<svg ${V}><rect width="24" height="6" fill="#fff"/><rect y="6" width="24" height="6" fill="#0039A6"/><rect y="12" width="24" height="6" fill="#D52B1E"/></svg>`,
    EU:`<svg ${V}><rect width="24" height="18" fill="#039"/>${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<circle cx="${12+5*Math.sin(a)}" cy="${9-5*Math.cos(a)}" r="0.9" fill="#FC0"/>`}).join('')}</svg>`,
    KR:`<svg ${V}><rect width="24" height="18" fill="#fff"/><circle cx="12" cy="9" r="4.5" fill="#CD2E3A"/><path d="M7.5 9a4.5 4.5 0 0 0 9 0 2.25 2.25 0 0 0-4.5 0 2.25 2.25 0 0 1-4.5 0z" fill="#0047A0"/></svg>`,
    JP:`<svg ${V}><rect width="24" height="18" fill="#fff"/><circle cx="12" cy="9" r="4.4" fill="#BC002D"/></svg>`,
    GB:`<svg ${V}>${uj}</svg>`,
    AU:`<svg ${V}><rect width="24" height="18" fill="#012169"/><g transform="scale(0.5)">${uj}</g><text x="17" y="9" font-size="5" fill="#fff">★</text><text x="6" y="16" font-size="4" fill="#fff">★</text></svg>`,
    CA:`<svg ${V}><rect width="24" height="18" fill="#fff"/><rect width="6" height="18" fill="#D52B1E"/><rect x="18" width="6" height="18" fill="#D52B1E"/><text x="12" y="13" font-size="10" text-anchor="middle" fill="#D52B1E">🍁</text></svg>`,
    CH:`<svg ${V}><rect width="24" height="18" fill="#D52B1E"/><rect x="10.5" y="4.5" width="3" height="9" fill="#fff"/><rect x="7.5" y="7.5" width="9" height="3" fill="#fff"/></svg>`,
    SG:`<svg ${V}><rect width="24" height="9" fill="#EF3340"/><rect y="9" width="24" height="9" fill="#fff"/><circle cx="6" cy="4.5" r="2.6" fill="#fff"/><circle cx="7" cy="4.5" r="2.2" fill="#EF3340"/></svg>`,
    TH:`<svg ${V}><rect width="24" height="18" fill="#A51931"/><rect y="3" width="24" height="12" fill="#fff"/><rect y="6" width="24" height="6" fill="#2D2A4A"/></svg>`,
    VN:`<svg ${V}><rect width="24" height="18" fill="#DA251D"/><text x="6" y="13" font-size="10" fill="#FFDE00">★</text></svg>`,
    HK:`<svg ${V}><rect width="24" height="18" fill="#DE2910"/><circle cx="12" cy="9" r="3.6" fill="#fff"/></svg>`,
  };
  document.querySelectorAll('[data-fl]').forEach(el => el.innerHTML = FL[el.dataset.fl] || '');

  // ---- самбарын мөрүүд ----
  const c1 = [
    ['US','USD','3600','3606','up'], ['CN','CNY','533.0','534.5',''], ['RU','RUB','43.50','44.00','dn'],
    ['EU','EUR','4082','4100','up'], ['KR','KRW','2.450','2.460','up'], ['JP','JPY','21.70','21.90','dn'],
    ['GB','GBP','4750','4780','dn'],
  ];
  const c2 = [
    ['AU','AUD','2450','2490','up'], ['CA','CAD','2530','2590',''], ['CH','CHF','4370','4400','up'],
    ['SG','SGD','2740','2780','up'], ['TH','THB','110.0','118.0',''], ['VN','VND','7.000','8.000',''],
    ['HK','HKD','458.0','460.0',''],
  ];
  const head = `<div class="rowh"><span>ВАЛЮТ</span><span class="pill b">АВАХ</span><span class="pill s">ЗАРАХ</span></div>`;
  const rows = arr => arr.map(([f,c,b,s,t]) => `<div class="crow"><div class="cname"><span class="flag">${FL[f]||''}</span>${c}${t?`<span class="tr ${t}">${t==='up'?'▲':'▼'}</span>`:''}</div><div class="v b">${b}</div><div class="v s">${s}</div></div>`).join('');
  document.getElementById('c1').innerHTML = head + rows(c1);
  document.getElementById('c2').innerHTML = head + rows(c2);

  // ---- туг ханын дүрслэл ----
  const wallCodes = ['US','CN','RU','EU','KR','JP','GB','AU','CA','CH','SG','TH','VN','HK'];
  const wall = document.getElementById('wall');
  wall.innerHTML = wallCodes.slice(0,17).map(c=>`<span class="flag">${FL[c]||''}</span>`).join('') + `<span class="more">+240</span>`;

  // ---- амьд цаг ----
  const WD = ['Ням','Даваа','Мягмар','Лхагва','Пүрэв','Баасан','Бямба'];
  function tick(){
    const n = new Date(), p = x => String(x).padStart(2,'0');
    document.getElementById('clk').textContent = `${p(n.getHours())}:${p(n.getMinutes())}:${p(n.getSeconds())}`;
    document.getElementById('dte').textContent = `${n.getFullYear()}.${p(n.getMonth()+1)}.${p(n.getDate())} · ${WD[n.getDay()]}`;
  }
  tick(); setInterval(tick, 1000);
