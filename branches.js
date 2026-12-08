const branches = [
  { id:1, name:"MediPlus Saddar", area:"Saddar", address:"Main Bank Road, Saddar, Rawalpindi", phone:"051-1234567", hours:"Mon-Sun: 8am - 12am", services:["Late Night","Home Delivery","Blood Pressure Check"] },
  { id:2, name:"MediPlus Bahria Town", area:"Bahria Town", address:"Civic Centre, Bahria Town, Rawalpindi", phone:"051-2345678", hours:"Mon-Sun: 9am - 11pm", services:["Home Delivery","Blood Pressure Check"] },
  { id:3, name:"MediPlus Satellite Town", area:"Satellite Town", address:"6th Road, Satellite Town, Rawalpindi", phone:"051-3456789", hours:"Mon-Sun: 8am - 11pm", services:["Late Night","Blood Pressure Check"] },
  { id:4, name:"MediPlus DHA", area:"DHA", address:"DHA Phase 2, Rawalpindi", phone:"051-4567890", hours:"Mon-Sun: 9am - 10pm", services:["Home Delivery"] },
  { id:5, name:"MediPlus PWD", area:"PWD", address:"Main PWD Road, Rawalpindi", phone:"051-5678901", hours:"Mon-Sun: 8am - 12am", services:["Late Night","Home Delivery"] },
  { id:6, name:"MediPlus Chaklala", area:"Chaklala", address:"Chaklala Scheme 3, Rawalpindi", phone:"051-6789012", hours:"Mon-Sun: 9am - 11pm", services:["Blood Pressure Check","Home Delivery"] }
];

const grid = document.getElementById("grid");
const searchInput = document.getElementById("searchInput");
const serviceFilter = document.getElementById("serviceFilter");
const emptyState = document.getElementById("emptyState");
const resultCount = document.getElementById("resultCount");
const detailView = document.getElementById("detailView");

function render(list){
  grid.innerHTML = "";
  resultCount.textContent = list.length + " branch(es) found";
  if(list.length === 0){
    emptyState.style.display = "block";
    grid.style.display = "none";
    return;
  }
  emptyState.style.display = "none";
  grid.style.display = "grid";
  list.forEach(b => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `<h3>${b.name}</h3><p>${b.area}</p><p>${b.phone}</p><p>${b.services.join(" • ")}</p><button>View Details</button>`;
    div.querySelector("button").onclick = () => showDetail(b.id);
    div.onclick = (e) => { if(e.target.tagName !== "BUTTON") showDetail(b.id); };
    grid.appendChild(div);
  });
}

function filterBranches(){
  const q = searchInput.value.toLowerCase();
  const s = serviceFilter.value;
  const filtered = branches.filter(b => {
    const matchSearch = b.name.toLowerCase().includes(q) || b.area.toLowerCase().includes(q);
    const matchService = s === "All" || b.services.includes(s);
    return matchSearch && matchService;
  });
  detailView.style.display = "none";
  render(filtered);
}

function showDetail(id){
  const b = branches.find(x => x.id === id);
  detailView.style.display = "block";
  detailView.innerHTML = `<h2>${b.name}</h2><p><b>Address:</b> ${b.address}</p><p><b>Area:</b> ${b.area}</p><p><b>Phone:</b> ${b.phone}</p><p><b>Full Weekly Hours:</b> ${b.hours}</p><p><b>Services:</b> ${b.services.join(", ")}</p><button id="closeDetail">Close</button>`;
  document.getElementById("closeDetail").onclick = () => detailView.style.display = "none";
  detailView.scrollIntoView({behavior:"smooth"});
}

function clearFilters(){
  searchInput.value = "";
  serviceFilter.value = "All";
  filterBranches();
}

searchInput.addEventListener("input", filterBranches);
serviceFilter.addEventListener("change", filterBranches);
document.getElementById("clearBtn").onclick = clearFilters;
document.getElementById("clearBtn2").onclick = clearFilters;

render(branches);
