const branches=[
{name:"MediPlus - Saddar",area:"Saddar, Rawalpindi",phone:"051-111-222-333",open:true,services:["Pharmacy","Home Delivery"],time:"Open till 11 PM"},
{name:"MediPlus - Bahria Town",area:"Bahria Town, Rawalpindi",phone:"051-111-222-334",open:true,services:["Pharmacy","Lab Test"],time:"Open 24 Hours"},
{name:"MediPlus - Satellite Town",area:"Satellite Town, Rawalpindi",phone:"051-111-222-335",open:false,services:["Pharmacy"],time:"Closed - Opens 9 AM"},
{name:"MediPlus - DHA Phase 2",area:"DHA Phase 2, Islamabad",phone:"051-111-222-336",open:true,services:["Pharmacy","Home Delivery","Lab Test"],time:"Open till 12 AM"},
{name:"MediPlus - PWD",area:"PWD, Islamabad",phone:"051-111-222-337",open:true,services:["Pharmacy","Home Delivery"],time:"Open till 10 PM"},
{name:"MediPlus - Chaklala Scheme 3",area:"Chaklala Scheme 3, Rawalpindi",phone:"051-111-222-338",open:true,services:["Pharmacy","Lab Test"],time:"Open till 11 PM"},
];
document.getElementById('grid').innerHTML=branches.map(b=>`<div class="card"><h3>${b.name}</h3><p>${b.area}</p><p>${b.phone} • ${b.time}</p><div>${b.services.map(s=>`<span class="badge">${s}</span>`).join('')}</div><span class="badge ${b.open?'':'closed'}">${b.open?'Open Now':'Closed'}</span><br><a class="btn" href="https://wa.me/923001234567?text=Hello" target="_blank">Order on WhatsApp</a></div>`).join('');
