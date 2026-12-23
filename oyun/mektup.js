// The letter that closes the discussion (Coalition tab): short, a little ironic. [TR, EN]
// MAIL[actor] = [headline, what this actor says when it objects, envelope colour]
const MAIL={
mayor:[["Sayın Başkan, sokak aradı.","Mayor, the street called."],["Bütçeye bir bakalım.","Let me check the budget."],'#b0620c'],
courier:[["Paketin var: mola.","Parcel for you: a break."],["Siz konuşun, ben yoldayım.","You talk, I’m on the road."],'#b5472a'],
resident:[["Zil çaldı, kent geldi.","Ding dong. It’s the city."],["Olur, ama benim sokağımda değil.","Fine, but not on my street."],'#3c7a48'],
governor:[["Asayiş berkemal, yokuş değil.","All under control. Except the hill."],["Önce bir tutanak tutalım.","Let’s file a report first."],'#2f5c9e'],
platform:[["Siparişiniz: bir kent.","Your order: one city."],["Kabul ediyorum. Şartları okumadım.","I accept. I didn’t read the terms."],'#8c3f88'],
shopkeeper:[["Veresiye yok, sokak var.","No credit. Plenty of street."],["Peki müşteri nereye park edecek?","And where will my customers park?"],'#6c7824'],
family:[["Bebek arabası sığmadı.","The pram didn’t fit."],["Çocuk uyanmasın da ne olursa olsun.","Anything, as long as the baby sleeps."],'#b04468'],
planner:[["Plan hazır, kent değil.","The plan is ready. The city isn’t."],["Bunu plan notuna ekleyelim.","Let’s add it to the plan notes."],'#1d7580'],
night:[["Günaydın, saat 20.00.","Good morning, it’s 8 pm."],["Ben uyurken mi karar verdiniz?","You decided while I was asleep?"],'#5b46a6']};
// the shared takeaway, by the topic of the word picked most (topics as in tepki.js)
const GIST={
rest:["Mola için önce oturacak yer lazım.","To take a break, you need a seat first."],
ride:["Paket senin, trafik hepimizin.","Your parcel, everyone’s traffic."],
night:["Kent uyur, paket uyumaz.","The city sleeps. The parcel doesn’t."],
clock:["Saat aynı, mesai başka.","Same clock, different shifts."],
street:["Sokak herkesin. Sırayla.","The street is everyone’s. Take turns."],
depot:["Vitrini yok, trafiği çok.","No shop window, plenty of traffic."],
near:["Haritada yakın, yokuşta uzak.","Close on the map, far on the hill."],
promise:["On dakika dediler, yağmura sormadılar.","Ten minutes, they said. Nobody asked the rain."],
count:["Ortalama insanı gören var mı?","Has anyone met the average person?"],
weekend:["Pazar, herkese pazar değil.","Sunday isn’t Sunday for everyone."]};
// one moving sticker per topic, drawn on 100 x 100
const STICK={
rest:'<g class="wv" fill="none" stroke="#b9a99a" stroke-width="4" stroke-linecap="round"><path d="M42 24c-6-6 6-9 0-17"/><path d="M57 24c-6-6 6-9 0-17"/></g><ellipse cx="50" cy="86" rx="36" ry="9" fill="#fff" stroke="#c8452c" stroke-width="4"/><path d="M31 30H69C68 44 60 48 60 56S69 70 66 84H34C31 70 40 64 40 56S32 44 31 30z" fill="#f3dccb"/><path d="M33 38H67C64 47 60 50 60 56S69 70 66 84H34C31 70 40 64 40 56S36 47 33 38z" fill="#b83c17"/><path d="M44 62c-4 6-5 10-4 16" stroke="#e98a5c" stroke-width="4" fill="none" stroke-linecap="round"/>',
ride:'<g class="hp"><path d="M10 30h32v26H10z" fill="#d9472f"/><path d="M10 40h32" stroke="#fff" stroke-width="4"/><path d="M12 60h38l8 10h14L64 30h-9v-7h15l13 45c1 6-2 10-8 10H26C16 78 12 70 12 60z" fill="#2d7f86"/><path d="M36 50h22v9H36z" rx="4" fill="#2a2622"/><circle cx="75" cy="36" r="6" fill="#ffd45e"/></g><g fill="#2a2622"><circle cx="28" cy="80" r="13"/><circle cx="78" cy="80" r="13"/></g><g fill="#f4eee1"><circle cx="28" cy="80" r="5"/><circle cx="78" cy="80" r="5"/></g><path class="wv" d="M0 66h8M-2 76h8" stroke="#2a2622" stroke-width="4" stroke-linecap="round"/>',
night:'<path d="M62 14A38 38 0 1 0 88 66A32 32 0 0 1 62 14z" fill="#ffd45e"/><g class="bl"><circle cx="37" cy="50" r="8" fill="#fff"/><circle cx="57" cy="57" r="8" fill="#fff"/><circle cx="39" cy="51" r="4" fill="#2a2622"/><circle cx="59" cy="58" r="4" fill="#2a2622"/></g><path d="M38 72q8 5 14 2" stroke="#2a2622" stroke-width="4" fill="none" stroke-linecap="round"/><g class="wv" fill="#5b46a6" font-weight="900" font-size="22"><text x="70" y="40">z</text><text x="82" y="24" font-size="16">z</text></g>',
clock:'<g class="hp"><circle cx="27" cy="22" r="13" fill="#d9472f"/><circle cx="73" cy="22" r="13" fill="#d9472f"/><path d="M28 88l-8 9M72 88l8 9" stroke="#2a2622" stroke-width="7" stroke-linecap="round"/><circle cx="50" cy="56" r="38" fill="#d9472f"/><circle cx="50" cy="56" r="29" fill="#fffdf8"/></g><path class="rv" d="M50 56V36" stroke="#2a2622" stroke-width="6" stroke-linecap="round"/><path class="rv fast" d="M50 56H70" stroke="#2a2622" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="56" r="4" fill="#2a2622"/>',
street:'<path d="M46 76h8v22h-8z" fill="#2a2622"/><rect x="28" y="2" width="44" height="78" rx="12" fill="#2f3438"/><g fill="#555b60"><circle cx="50" cy="17" r="10"/><circle cx="50" cy="41" r="10"/><circle cx="50" cy="65" r="10"/></g><circle class="l1" cx="50" cy="17" r="10" fill="#ff5a45"/><circle class="l2" cx="50" cy="41" r="10" fill="#ffc93d"/><circle class="l3" cx="50" cy="65" r="10" fill="#4fd07a"/>',
depot:'<g class="hp"><path d="M12 34h76v56H12z" fill="#cf9a5b"/><path d="M12 34l10-18h56l10 18z" fill="#e3b378"/><path d="M43 16h14v34H43z" fill="#f6e3c5"/><g class="bl"><circle cx="35" cy="62" r="8" fill="#fff"/><circle cx="65" cy="62" r="8" fill="#fff"/><circle cx="37" cy="63" r="4" fill="#2a2622"/><circle cx="67" cy="63" r="4" fill="#2a2622"/></g><path d="M42 77q8 6 16 0" stroke="#2a2622" stroke-width="4" fill="none" stroke-linecap="round"/></g>',
near:'<path d="M2 96Q30 92 58 62T98 50V96z" fill="#5fa66b"/><path d="M12 93Q38 88 62 64" stroke="#fff" stroke-width="4" stroke-dasharray="7 7" fill="none"/><g class="hp"><path d="M70 60C52 38 48 32 48 23a22 22 0 0 1 44 0c0 9-4 15-22 37z" fill="#d9472f"/><circle cx="70" cy="23" r="9" fill="#fff"/></g>',
promise:'<path d="M26 58a18 18 0 0 1 0-36 24 24 0 0 1 45-6 21 21 0 0 1 4 42z" fill="#9db4c8"/><g class="bl"><circle cx="40" cy="38" r="4" fill="#2a2622"/><circle cx="60" cy="38" r="4" fill="#2a2622"/></g><path d="M43 50q7-5 14 0" stroke="#2a2622" stroke-width="4" fill="none" stroke-linecap="round"/><g class="dr" stroke="#3b86c8" stroke-width="6" stroke-linecap="round"><path d="M28 68l-4 10M50 68l-4 10M72 68l-4 10"/><path d="M38 84l-4 10M60 84l-4 10"/></g>',
count:'<rect x="4" y="8" width="92" height="84" rx="10" fill="#fffdf8" stroke="#2a2622" stroke-width="5"/><g class="br"><path d="M18 40h12v42H18z" fill="#d9472f"/><path d="M36 26h12v56H36z" fill="#ffc93d"/><path d="M54 50h12v32H54z" fill="#2d7f86"/><path d="M72 32h12v50H72z" fill="#5b46a6"/></g>',
weekend:'<g class="sp" fill="#ffc93d"><path d="M50 0l8 18H42zM50 100l8-18H42zM0 50l18-8v16zM100 50l-18-8v16zM15 15l18 7-11 11zM85 15l-18 7 11 11zM15 85l18-7-11-11zM85 85l-18-7 11-11z"/></g><circle cx="50" cy="50" r="31" fill="#ffd45e"/><path d="M20 40h60v6c0 9-5 13-12 13s-13-5-14-12h-8c-1 7-7 12-14 12s-12-4-12-13z" fill="#2a2622"/><path d="M38 68q12 9 24 0" stroke="#2a2622" stroke-width="4" fill="none" stroke-linecap="round"/>'};
