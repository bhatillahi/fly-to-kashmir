/* ============================================================================
 * FLY TO KASHMIR — CENTRAL SITE CONFIGURATION
 * Update your real business phone, email, address & J&K Tourism registration here.
 * ============================================================================ */
const SITE_CONFIG = {
  brandName: "Fly to Kashmir",
  phoneDisplay: "+91 60057 03974",
  phoneTel: "+916005703974",
  whatsappDigits: "916005703974",
  email: "hello@flytokashmir.in",
  address: "Tarzoo, Sopore, Jammu and Kashmir 193201",
  regBadge: "J&K Tourism Reg: Update With Your Reg ID"
};

const PACKAGES = [
  {
    id: "classic-4n5d",
    category: "budget",
    tag: "Most Popular",
    duration: "4 Nights / 5 Days",
    title: "Kashmir Escape: Srinagar, Gulmarg & Pahalgam",
    route: "Srinagar (2N) • Pahalgam (1N) • Dal Houseboat (1N)",
    image: "assets/gulmarg.jpg",
    inclusions: ["Welcome Kahwa", "3★ Hotels & Houseboat", "Private Cab", "Breakfast & Dinner", "Shikara Ride"],
    itinerary: [
      { day: "Day 1", title: "Arrive Srinagar & Dal Lake Shikara Ride", desc: "Airport pickup, check-in at your Dal/Nigeen houseboat, and sunset Shikara cruise across floating gardens." },
      { day: "Day 2", title: "Srinagar to Gulmarg Meadow Excursion", desc: "Scenic drive past Tangmarg pine forests, Gondola Phase 1 & 2 sightseeing, and evening return to Srinagar." },
      { day: "Day 3", title: "Srinagar to Pahalgam via Saffron Fields", desc: "En-route Pampore saffron stretch & Awantipora ruins; relax beside the Lidder River in Pahalgam." },
      { day: "Day 4", title: "Pahalgam Valleys & Srinagar Mughal Gardens", desc: "Optional Betaab & Aru Valley visit before returning to Srinagar for Nishat & Shalimar Bagh." },
      { day: "Day 5", title: "Srinagar Local Market & Airport Drop", desc: "Morning leisure for Kashmiri dry fruits/pashmina shopping and timely airport departure transfer." }
    ],
    note: "Flights, Gondola tickets, and Pahalgam local union cab for ABC valleys are billed transparently at actuals or optional add-on."
  },
  {
    id: "honeymoon-5n6d",
    category: "honeymoon",
    tag: "Couple Favorite",
    duration: "5 Nights / 6 Days",
    title: "Romantic Kashmir Honeymoon & Houseboat Retreat",
    route: "Srinagar (2N) • Gulmarg (1N) • Pahalgam (1N) • Houseboat (1N)",
    image: "assets/houseboat.jpg",
    inclusions: ["4★ Boutique Stays", "Decorated Houseboat", "Private Cab", "Candlelight Dinner"],
    itinerary: [
      { day: "Day 1", title: "Arrival & Private Nigeen Houseboat Check-In", desc: "Warm welcome at Srinagar Airport, floral bed setup, and private evening Shikara ride." },
      { day: "Day 2", title: "Srinagar Heritage & Mughal Gardens", desc: "Explore Pari Mahal, Chashme Shahi, Nishat Bagh, and lakeside cafés along Boulevard Road." },
      { day: "Day 3", title: "Gulmarg Alpine Overnight Stay", desc: "Stay amidst Gulmarg pines with Gondola Kongdoori ride and snow activities." },
      { day: "Day 4", title: "Drive to Pahalgam Riverside Resort", desc: "Check into a scenic Lidder Valley resort with evening riverside walk." },
      { day: "Day 5", title: "Betaab Valley & Return to Srinagar", desc: "Visit Aru & Betaab Valley before checking into your Srinagar city hotel." },
      { day: "Day 6", title: "Departure Transfer", desc: "Unrushed breakfast and private transfer to Srinagar Airport." }
    ],
    note: "Honeymoon cake, flower decoration, and candlelight dinner included in couple tier."
  },
  {
    id: "family-6n7d",
    category: "family",
    tag: "Family Comfort",
    duration: "6 Nights / 7 Days",
    title: "Grand Kashmir Family Tour & Doodhpathri",
    route: "Srinagar (3N) • Pahalgam (1N) • Sonamarg / Doodhpathri • Houseboat (1N)",
    image: "assets/pahalgam.jpg",
    inclusions: ["Spacious Innova / SUV", "Family Rooms", "All Breakfasts & Dinners", "24/7 Coordinator"],
    itinerary: [
      { day: "Day 1", title: "Arrival & Relaxed Dal Lake Evening", desc: "Private airport pickup and comfortable check-in suited for kids and elders." },
      { day: "Day 2", title: "Sonamarg Golden Meadow Day Trip", desc: "Drive along the Sindh River to Sonamarg and Thajiwas Glacier viewpoint." },
      { day: "Day 3", title: "Gulmarg Day Excursion", desc: "Full-day mountain trip with easy access to snow point and Gondola." },
      { day: "Day 4", title: "Srinagar to Pahalgam Overnight", desc: "Scenic drive with scenic stops at apple orchards and Lidder Riverbank." },
      { day: "Day 5", title: "Pahalgam Sightseeing & Srinagar Return", desc: "Explore Aru/Betaab valleys and return to Srinagar for rest." },
      { day: "Day 6", title: "Doodhpathri (Valley of Milk) Excursion", desc: "Spend the day in lush green pine meadows away from heavy crowds." },
      { day: "Day 7", title: "Srinagar Airport Departure", desc: "Breakfast and drop-off at Srinagar Airport." }
    ],
    note: "Ideal pace for families traveling with children and senior citizens."
  },
  {
    id: "gurez-5n6d",
    category: "offbeat",
    tag: "Offbeat Paradise",
    duration: "5 Nights / 6 Days",
    title: "Gurez Valley & Habba Khatoon Expedition",
    route: "Srinagar (2N) • Dawar / Gurez (2N) • Razdan Pass • Houseboat (1N)",
    image: "assets/gurez.jpg",
    inclusions: ["SUV / 4x4 Transfers", "Log Cabins & Stays", "All Meals Included", "Bonfire Evening"],
    itinerary: [
      { day: "Day 1", title: "Srinagar Arrival & Dal Lake Evening", desc: "Airport pickup, traditional Kahwa welcome, and evening Shikara ride." },
      { day: "Day 2", title: "Srinagar to Gurez via Razdan Pass", desc: "Drive past Wular Lake and Bandipora over scenic Razdan Pass into Dawar." },
      { day: "Day 3", title: "Tulail Valley & Kishanganga River", desc: "Explore wooden log villages, Habba Khatoon peak views, and riverside meadows." },
      { day: "Day 4", title: "Gurez to Srinagar Return", desc: "Morning tea amidst pine ridges before returning to Srinagar city." },
      { day: "Day 5", title: "Local Mughal Gardens & Shopping", desc: "Visit Nishat, Shalimar, and local handicraft markets." },
      { day: "Day 6", title: "Srinagar Airport Departure", desc: "Private transfer to Srinagar Airport." }
    ],
    note: "Best operated May through October when Razdan Pass is open."
  },
  {
    id: "gulmarg-snow-3n4d",
    category: "offbeat",
    tag: "Winter & Snow",
    duration: "3 Nights / 4 Days",
    title: "Gulmarg Ski & Snow Adventure",
    route: "Srinagar (1N) • Gulmarg (2N)",
    image: "assets/gulmarg_snow.jpg",
    inclusions: ["Heated Cab Transfers", "Gulmarg Stay", "Gondola Guidance", "Breakfast & Dinner"],
    itinerary: [
      { day: "Day 1", title: "Srinagar Arrival & Boulevard Walk", desc: "Pickup from Srinagar Airport and relaxed lakefront evening." },
      { day: "Day 2", title: "Gulmarg Snow Slope & Gondola Ride", desc: "Transfer to Gulmarg with Gondola Phase 1 & 2 assistance and snow sports." },
      { day: "Day 3", title: "Ski Practice / Apharwat Views", desc: "Full snow day in Gulmarg with instructor/gear coordination on request." },
      { day: "Day 4", title: "Srinagar Airport Drop", desc: "Scenic morning return directly to Srinagar Airport." }
    ],
    note: "Chain-cab support from Tangmarg is coordinated transparently during heavy snowfall."
  },
  {
    id: "ladakh-7n8d",
    category: "ladakh",
    tag: "High-Altitude",
    duration: "7 Nights / 8 Days",
    title: "Srinagar to Leh Ladakh Overland Adventure",
    route: "Srinagar (1N) • Kargil (1N) • Leh (3N) • Nubra (1N) • Pangong (1N)",
    image: "assets/ladakh.jpg",
    inclusions: ["Innova / Xylo SUV", "Inner Line Permits", "MAP Meal Plan", "Oxygen Backup"],
    itinerary: [
      { day: "Day 1", title: "Arrive Srinagar & Dal Lake Stay", desc: "Acclimatize gently in Srinagar with a calm lakeside evening." },
      { day: "Day 2", title: "Srinagar to Kargil via Sonamarg & Zojila", desc: "Cross Zoji La Pass, Drass War Memorial, and overnight in Kargil." },
      { day: "Day 3", title: "Kargil to Leh via Lamayuru & Magnetic Hill", desc: "Visit Mulbekh, Lamayuru Monastery, Sangam confluence, and Leh." },
      { day: "Day 4", title: "Leh Local Monasteries & Shanti Stupa", desc: "Rest and explore Leh Palace, Hall of Fame, and Shanti Stupa." },
      { day: "Day 5", title: "Leh to Nubra Valley via Khardung La", desc: "Ride across Khardung La to Hunder sand dunes and Diskit Monastery." },
      { day: "Day 6", title: "Nubra to Pangong Tso via Shyok", desc: "Scenic Shyok river route to the shifting blue waters of Pangong Lake." },
      { day: "Day 7", title: "Pangong to Leh via Chang La", desc: "Sunrise over Pangong and return via Thiksey Monastery to Leh." },
      { day: "Day 8", title: "Leh Airport Drop", desc: "Morning drop to Kushok Bakula Rimpochee Airport, Leh." }
    ],
    note: "Best operated May through October; oxygen cylinder & route permits arranged."
  }
];

const FLEET_DATA = {
  driver: [
    { name: "Sedan (Swift Dzire / Toyota Etios)", desc: "1–4 Passengers • Airport Transfers & Valley Sightseeing", rate: "You will get all the info." },
    { name: "SUV (Toyota Innova / Maruti Ertiga)", desc: "4–6 Passengers • Comfortable Family Mountain Trips", rate: "You will get all the info." },
    { name: "Premium SUV (Innova Crysta)", desc: "6–7 Passengers • Extra Legroom & Highway Comfort", rate: "You will get all the info." },
    { name: "Tempo Traveller (12–17 Seater)", desc: "Large Groups & Friends • Pushback Seats & Roof Carrier", rate: "You will get all the info." }
  ]
};

const FAQS = [
  {
    q: "What is the best time to book a Kashmir tour package?",
    a: "Kashmir is a year-round destination: March–April for Tulip gardens & spring blossoms, May–August for lush green valleys and comfortable weather, September–November for golden Chinar autumn, and December–February for snowfall and skiing in Gulmarg."
  },
  {
    q: "Do prepaid SIM cards work in Kashmir?",
    a: "Prepaid SIM cards issued outside Jammu & Kashmir do not work in the valley. Make sure at least one traveler carries a Postpaid SIM (Jio, Airtel, or BSNL work reliably across Srinagar, Gulmarg, and Pahalgam)."
  },
  {
    q: "Are Pahalgam & Sonamarg local union cabs included in packages?",
    a: "Due to local taxi union regulations, outside tourist vehicles only go up to the main Pahalgam / Sonamarg stands. Sightseeing inside Betaab Valley, Aru Valley, Chandanwari, or Zero Point requires local union cabs — we state this transparently upfront and help arrange fair rates."
  },
  {
    q: "How should we book Gulmarg Gondola tickets?",
    a: "Gulmarg Gondola tickets (Phase 1 to Kongdoori and Phase 2 to Apharwat) are sold online through the official J&K Cable Car portal and often sell out weeks ahead in peak snow/summer seasons. We guide you on exact dates once your itinerary is locked."
  },
  {
    q: "Can I customize hotels, houseboats, or trip duration?",
    a: "Yes. Every Fly to Kashmir package can be customized for budget, 4-star, or luxury hotels, specific houseboats, or additional nights in Doodhpathri, Yusmarg, or Gurez."
  },
  {
    q: "Where is Fly to Kashmir located and do you offer Srinagar Airport pickup?",
    a: "Fly to Kashmir is based in Tarzoo, Sopore, Jammu and Kashmir (193201) and operates 24/7 private chauffeur-driven pickups directly from Srinagar Airport (SXR), Jammu Railway Station, and across all Kashmir valleys."
  }
];

function applyConfig() {
  document.querySelectorAll("[data-cfg]").forEach((el) => {
    const key = el.getAttribute("data-cfg");
    if (SITE_CONFIG[key]) el.textContent = SITE_CONFIG[key];
  });
  document.querySelectorAll("[data-cfg-href='tel']").forEach((el) => {
    el.setAttribute("href", `tel:${SITE_CONFIG.phoneTel}`);
  });
  document.querySelectorAll("[data-cfg-href='mailto']").forEach((el) => {
    el.setAttribute("href", `mailto:${SITE_CONFIG.email}`);
  });
  const waUrl = buildWhatsAppUrl("Hi Fly to Kashmir team, I would like details for a Kashmir trip.");
  ["heroWaBtn", "floatingWa", "mobileWaBtn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute("href", waUrl);
  });
  const yr = document.getElementById("yearSpan");
  if (yr) yr.textContent = new Date().getFullYear();
}

function buildWhatsAppUrl(text) {
  return `https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encodeURIComponent(text)}`;
}

function renderPackages(filter = "all") {
  const grid = document.getElementById("packagesGrid");
  if (!grid) return;
  const list = filter === "all" ? PACKAGES : PACKAGES.filter((p) => p.category === filter);
  grid.innerHTML = list
    .map(
      (p) => `
      <article class="pkg-card">
        <div class="pkg-thumb">
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
          <span class="pkg-badge">${p.duration}</span>
          <span class="pkg-tag">${p.tag}</span>
        </div>
        <div class="pkg-body">
          <h3>${p.title}</h3>
          <p class="pkg-route"><i class="fa-solid fa-route"></i> ${p.route}</p>
          <div class="pkg-chips">
            ${p.inclusions.map((inc) => `<span>✓ ${inc}</span>`).join("")}
          </div>
          <div class="pkg-price-row">
            <div class="pkg-price">
              <small>Package Overview &amp; Custom Quote</small>
              <strong>You will get all the info.</strong>
            </div>
            <span style="font-size: 0.78rem; color: var(--muted);">Custom Trip</span>
          </div>
          <div class="pkg-actions">
            <a class="btn btn-navy" href="tel:${SITE_CONFIG.phoneTel}" aria-label="Call Now"><i class="fa-solid fa-phone"></i> Call</a>
            <button class="btn btn-outline" type="button" onclick="openItinerary('${p.id}')">Itinerary</button>
            <a class="btn btn-whatsapp" href="${buildWhatsAppUrl(`Hi Fly to Kashmir, please share all the info for: ${p.title} (${p.duration}).`)}" target="_blank" rel="noopener">
              <i class="fa-brands fa-whatsapp"></i> WhatsApp
            </a>
          </div>
        </div>
      </article>`
    )
    .join("");
}

function openItinerary(pkgId) {
  const pkg = PACKAGES.find((p) => p.id === pkgId);
  if (!pkg) return;
  document.getElementById("modalBadge").textContent = pkg.duration;
  document.getElementById("modalTitle").textContent = pkg.title;
  document.getElementById("modalRoute").textContent = pkg.route;
  document.getElementById("modalBody").innerHTML = `
    <div style="margin-bottom: 14px; font-size: 0.9rem; color: var(--muted);">
      <strong style="color: var(--navy);">Included:</strong> ${pkg.inclusions.join(" • ")}
    </div>
    <div>
      ${pkg.itinerary
        .map(
          (d) => `
        <div class="itinerary-day">
          <strong>${d.day}: ${d.title}</strong>
          <span style="font-size: 0.88rem; color: var(--muted);">${d.desc}</span>
        </div>`
        )
        .join("")}
    </div>
    <p style="margin: 10px 0 0; font-size: 0.82rem; color: var(--muted); background: #F8FAFC; padding: 10px 12px; border-radius: 10px;">
      <strong>Note:</strong> ${pkg.note}
    </p>`;
  document.getElementById("modalWaBtn").setAttribute(
    "href",
    buildWhatsAppUrl(`Hi Fly to Kashmir, I want to book/customize "${pkg.title}" (${pkg.duration}).`)
  );
  const modal = document.getElementById("itineraryModal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}
window.openItinerary = openItinerary;

function closeItinerary() {
  const modal = document.getElementById("itineraryModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function renderFleet() {
  const container = document.getElementById("fleetList");
  if (!container) return;
  const rows = FLEET_DATA.driver;
  container.innerHTML = rows
    .map(
      (r) => `
      <div class="fleet-row">
        <div>
          <strong>${r.name}</strong>
          <span>${r.desc}</span>
        </div>
        <div class="fleet-rate">
          <strong>${r.rate}</strong>
          <a href="${buildWhatsAppUrl(`Hi Fly to Kashmir, please share availability for ${r.name} (With Local Driver).`)}" target="_blank" rel="noopener" style="font-size: 0.78rem; color: var(--ocean); font-weight: 700;">Book →</a>
        </div>
      </div>`
    )
    .join("");
}

function renderFaqs() {
  const list = document.getElementById("faqList");
  if (!list) return;
  if (!list.querySelector(".faq-item")) {
    list.innerHTML = FAQS.map(
      (item, idx) => `
        <div class="faq-item ${idx === 0 ? "open" : ""}">
          <button class="faq-q" type="button">
            <span>${item.q}</span>
            <i class="fa-solid fa-chevron-down"></i>
          </button>
          <div class="faq-a">${item.a}</div>
        </div>`
    ).join("");
  }

  list.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.parentElement.classList.toggle("open");
    });
  });
}

function updateQuoteEstimate() {
  const el = document.getElementById("estimateValue");
  if (el) el.textContent = "You will get all the info.";
}

document.addEventListener("DOMContentLoaded", () => {
  applyConfig();
  renderPackages("all");
  renderFleet();
  renderFaqs();
  updateQuoteEstimate();

  document.getElementById("mobileMenuBtn")?.addEventListener("click", () => {
    document.getElementById("navLinks")?.classList.toggle("mobile-open");
  });

  document.querySelectorAll("#navLinks a").forEach((a) => {
    a.addEventListener("click", () => document.getElementById("navLinks")?.classList.remove("mobile-open"));
  });

  document.querySelectorAll("#pkgFilters .filter-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#pkgFilters .filter-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderPackages(btn.getAttribute("data-filter"));
    });
  });

  ["qPackage", "qDays", "qGuests", "qTier"].forEach((id) => {
    document.getElementById(id)?.addEventListener("change", updateQuoteEstimate);
    document.getElementById(id)?.addEventListener("input", updateQuoteEstimate);
  });

  document.getElementById("quoteForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const pkgText = document.getElementById("qPackage").selectedOptions[0].textContent;
    const days = document.getElementById("qDays").value;
    const guests = document.getElementById("qGuests").value;
    const tier = document.getElementById("qTier").selectedOptions[0].textContent;
    const phone = document.getElementById("qPhone").value.trim();
    const msg = `Hi Fly to Kashmir! Please send all the info for:\n• Package: ${pkgText}\n• Duration: ${days} Days\n• Travelers: ${guests}\n• Stay: ${tier}\n• My Phone: ${phone}`;
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener");
  });

  document.getElementById("callbackForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cName").value.trim();
    const phone = document.getElementById("cPhone").value.trim();
    const month = document.getElementById("cMonth").value.trim() || "Flexible dates";
    const msg = `Hi Fly to Kashmir! Please call me back.\n• Name: ${name}\n• Phone: ${phone}\n• Plan: ${month}`;
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener");
  });

  document.getElementById("modalCloseBtn")?.addEventListener("click", closeItinerary);
  document.getElementById("modalDoneBtn")?.addEventListener("click", closeItinerary);
  document.getElementById("itineraryModal")?.addEventListener("click", (e) => {
    if (e.target.id === "itineraryModal") closeItinerary();
  });
});
