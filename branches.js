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

const BLOCKED = ["spam","fake","abuse","stupid","damn"];
let currentId = null;
let myRating = 0;

function getAll(){ return JSON.parse(localStorage.getItem("medi_reviews") || "{}"); }
function getVisible(id){
  let a = getAll()[id] || [];
  return a.filter(r => !BLOCKED.some(w => r.text.toLowerCase().includes(w)));
}
function getAvg(id){
  let list = getVisible(id);
  if(!list.length) return "No reviews yet";
  let avg = list.reduce((s,r)=>s+r.rating,0)/list.length;
  return "★ " + avg.toFixed(1) + " (" + list.length + " reviews)";
}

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
    div.innerHTML = `<h3>${b.name}</h3><p>${b.area}</p><p>${b.phone}</p><p>${b.services.join(" • ")}</p><p><span class="badge">${getAvg(b.id)}</span></p><button>View Details</button>`;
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
  currentId = id;
  myRating = 0;
  const b = branches.find(x => x.id === id);
  const list = getVisible(id);
  const all = getAll()[id] || [];
  const held = all.length - list.length;

  detailView.style.display = "block";
  detailView.innerHTML = `
    <h2>${b.name}</h2>
    <p><b>Address:</b> ${b.address}</p>
    <p><b>Area:</b> ${b.area}</p>
    <p><b>Phone:</b> ${b.phone}</p>
    <p><b>Full Weekly Hours:</b> ${b.hours}</p>
    <p><b>Services:</b> ${b.services.join(", ")}</p>
    <p><span class="badge">${getAvg(id)}</span></p>
    <hr>
    <h3>⭐ Leave a Review</h3>
    <input id="rName" placeholder="Your Name *">
    <div id="eName" class="error"></div>
    <div class="stars" id="starBox">
      <span data-v="1">★</span><span data-v="2">★</span><span data-v="3">★</span><span data-v="4">★</span><span data-v="5">★</span>
    </div>
    <div id="eStar" class="error"></div>
    <textarea id="rText" rows="4" maxlength="300" placeholder="Write 20 to 300 characters..."></textarea>
    <p class="small"><span id="charCount">0</span> / 300 characters</p>
    <div id="eText" class="error"></div>
    <button id="submitBtn">Submit Review</button>
    <p id="msg" class="ok"></p>
    <h3>All Reviews</h3>
    <div id="reviewList"></div>
    <div id="heldBox"></div>
    <button id="closeDetail">Close</button>
  `;

  document.getElementById("closeDetail").onclick = () => detailView.style.display = "none";
  document.querySelectorAll("#starBox span").forEach(sp=>{
    sp.onclick = ()=>{
      myRating = parseInt(sp.dataset.v);
      document.querySelectorAll("#starBox span").forEach(s2=>{ s2.classList.toggle("on", parseInt(s2.dataset.v) <= myRating); });
      document.getElementById("eStar").innerText = "";
    };
  });
  document.getElementById("rText").addEventListener("input", e=>{
    document.getElementById("charCount").innerText = e.target.value.length;
  });
  document.getElementById("submitBtn").onclick = submitReview;
  showReviews();
  detailView.scrollIntoView({behavior:"smooth"});
}

function showReviews(){
  const list = getVisible(currentId);
  const all = getAll()[currentId] || [];
  const held = all.length - list.length;
  const reviewList = document.getElementById("reviewList");
  const heldBox = document.getElementById("heldBox");
  if(!reviewList) return;
  reviewList.innerHTML = list.length ? list.map(r=>`<div class="review"><b>${r.name}</b> - ${"★".repeat(r.rating)}${"☆".repeat(5-r.rating)}<br>${r.text}<br><span class="small">${r.date}</span></div>`).join("") : "<p>No reviews yet. Be the first!</p>";
  heldBox.innerHTML = held ? `<p class="held">ℹ️ ${held} review(s) held for moderation - contains blocked words.</p>` : "";
}

function submitReview(){
  const name = document.getElementById("rName").value.trim();
  const text = document.getElementById("rText").value.trim();
  document.getElementById("eName").innerText = "";
  document.getElementById("eStar").innerText = "";
  document.getElementById("eText").innerText = "";
  let ok = true;
  if(!name){ document.getElementById("eName").innerText = "Name is required. Please enter your name."; ok = false; }
  if(!myRating){ document.getElementById("eStar").innerText = "Rating is required. Please select 1 to 5 stars."; ok = false; }
  if(!text){ document.getElementById("eText").innerText = "Review is required. Please write your review."; ok = false; }
  else if(text.length < 20){ document.getElementById("eText").innerText = "Review too short. You wrote " + text.length + " characters, minimum 20 required."; ok = false; }
  else if(text.length > 300){ document.getElementById("eText").innerText = "Review too long. Maximum 300 characters."; ok = false; }
  if(!ok) return;

  const all = getAll();
  if(!all[currentId]) all[currentId] = [];
  const isBlocked = BLOCKED.some(w => text.toLowerCase().includes(w));
  all[currentId].push({name, rating:myRating, text, date:new Date().toLocaleString()});
  localStorage.setItem("medi_reviews", JSON.stringify(all));
  document.getElementById("msg").innerText = isBlocked ? "Review submitted but held for moderation due to blocked words." : "Thank you! Your review is submitted.";
  myRating = 0;
  document.querySelectorAll("#starBox span").forEach(s=>s.classList.remove("on"));
  document.getElementById("rName").value = "";
  document.getElementById("rText").value = "";
  document.getElementById("charCount").innerText = "0";
  showReviews();
  filterBranches();
  // detail ko dobara kholo taake average update ho jaye
  showDetail(currentId);
  document.getElementById("msg").innerText = isBlocked ? "Review submitted but held for moderation due to blocked words." : "Thank you! Your review is submitted.";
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
