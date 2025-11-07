// -------------------- PACKAGES DATA --------------------
const packages = [
  { id: 1, name: "Goa Getaway", duration: "4 Days", price: 12000, season: "Summer" },
  { id: 2, name: "Manali Adventure", duration: "5 Days", price: 15000, season: "Winter" },
  { id: 3, name: "Kerala Backwaters", duration: "6 Days", price: 18500, season: "Monsoon" },
  { id: 4, name: "Rajasthan Royal Tour", duration: "7 Days", price: 20000, season: "Winter" }
];

// -------------------- Display Packages Table --------------------
function displayPackages(){
  const body = document.getElementById("packageTableBody");
  if(!body) return;
  body.innerHTML="";
  packages.forEach(p=>{
    body.innerHTML += `
      <tr>
        <td>${p.id}</td>
        <td>${p.name}</td>
        <td>${p.duration}</td>
        <td>₹${p.price.toLocaleString()}</td>
        <td>${p.season}</td>
      </tr>`;
  });
}

// -------------------- Booking Form Logic --------------------
function initBooking(){
  const select = document.getElementById("packageSelect");
  if(!select) return;

  // Load package list into dropdown
  packages.forEach(p=>{
    select.innerHTML += `<option value="${p.id}" data-price="${p.price}">${p.name}</option>`;
  });

  const nameEl = document.getElementById("customerName");
  const checkInEl = document.getElementById("checkIn");
  const checkOutEl = document.getElementById("checkOut");
  const guestsEl = document.getElementById("guests");
  const promoEl = document.getElementById("promoCode");
  const nightsEl = document.getElementById("nights");
  const subtotalEl = document.getElementById("subtotal");
  const discountEl = document.getElementById("discount");
  const surchargeEl = document.getElementById("surcharge");
  const totalEl = document.getElementById("total");
  const submitBtn = document.getElementById("submitBtn");

  function updatePrice(){
    const price = Number(select.selectedOptions[0].dataset.price);
    const guests = Number(guestsEl.value);
    const promo = promoEl.value.trim().toUpperCase();

    // Calculate nights
    const checkIn = new Date(checkInEl.value);
    const checkOut = new Date(checkOutEl.value);
    let nights = (checkOut - checkIn) / (1000*60*60*24);
    nights = nights > 0 ? nights : 0;
    nightsEl.innerText = nights;

    // Base pricing
    let subtotal = price * (nights || 1);
    let surcharge = guests > 2 ? subtotal * 0.20 : 0;
    let discount = promo === "EARLYBIRD" ? subtotal * 0.10 : 0;

    let total = subtotal + surcharge - discount;

    subtotalEl.innerText = subtotal.toLocaleString();
    surchargeEl.innerText = surcharge.toLocaleString();
    discountEl.innerText = discount.toLocaleString();
    totalEl.innerText = total.toLocaleString();

    // Enable submit only if valid name + dates
    submitBtn.disabled = !(nameEl.value.trim() !== "" && nights > 0);
  }

  [nameEl, checkInEl, checkOutEl, guestsEl, promoEl, select].forEach(el=>{
    el.addEventListener("input", updatePrice);
  });

  document.getElementById("bookingForm").addEventListener("submit", function(e){
    e.preventDefault();
    alert("✅ Booking Successful!");
    this.reset();
    updatePrice();
  });

  updatePrice();
}

// -------------------- Run on Page Load --------------------
document.addEventListener("DOMContentLoaded", ()=>{
  displayPackages();
  initBooking();
});
