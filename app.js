const doctors = [
  {name:"Dr. Ayesha Khan", spec:"Cardiologist", city:"Islamabad", fee:2500, open:true, tags:["Heart","ECG"]},
  {name:"Dr. Bilal Ahmed", spec:"Dermatologist", city:"Lahore", fee:2000, open:true, tags:["Skin","Acne"]},
  {name:"Dr. Fatima Raza", spec:"Pediatrician", city:"Karachi", fee:1800, open:false, tags:["Child","Fever"]},
  {name:"Dr. Usman Ali", spec:"Orthopedic", city:"Islamabad", fee:3000, open:true, tags:["Bone","Joint"]},
  {name:"Dr. Sana Malik", spec:"Gynecologist", city:"Lahore", fee:2200, open:true, tags:["Women Health"]},
  {name:"Dr. Hamza Sheikh", spec:"Neurologist", city:"Karachi", fee:3500, open:false, tags:["Brain","Migraine"]},
];
const grid = document.getElementById('grid');
const searchInput = document.getElementById('search');
const citySelect = document.getElementById('city');
const specSelect = document.getElementById('spec');
function render(list){
  grid.innerHTML = list.map(d => `
    <div class="card">
      <h3>${d.name}</h3>
      <p><b>${d.spec}</b> • ${d.city}</p>
      <p>Fee: Rs ${d.fee}</p>
      <div>${d.tags.map(t=>`<span class="badge">${t}</span>`).join('')}</div>
      <span class="badge ${d.open?'':'closed'}">${d.open?'Open Now':'Closed'}</span><br>
      <a class="btn" href="https://wa.me/923001234567?text=Hello, I want to book appointment with ${encodeURIComponent(d.name)}" target="_blank">Book on WhatsApp</a>
    </div>`).join('') || '<p>No doctor found.</p>';
}
function filter(){
  const q = searchInput.value.toLowerCase();
  const city = citySelect.value;
  const spec = specSelect.value;
  render(doctors.filter(d => (d.name.toLowerCase().includes(q) || d.spec.toLowerCase().includes(q)) && (!city || d.city===city) && (!spec || d.spec===spec)));
}
searchInput.addEventListener('input', filter);
citySelect.addEventListener('change', filter);
specSelect.addEventListener('change', filter);
render(doctors);
