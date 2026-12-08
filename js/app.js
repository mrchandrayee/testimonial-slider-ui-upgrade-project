const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Brand Director",
    quote: "The team made the whole process effortless. The results speak for themselves.",
    premiumQuote: "An exceptional experience and a result that exceeded every expectation.",
    avatar: "https://i.pravatar.cc/96?img=47"
  },
  {
    name: "Michael Chen",
    role: "Product Manager",
    quote: "A brilliant team that understood our vision and delivered beyond expectations.",
    premiumQuote: "A brilliant team that understood our vision and delivered beyond expectations.",
    avatar: "https://i.pravatar.cc/96?img=12"
  },
  {
    name: "Olivia Bennett",
    role: "Creative Lead",
    quote: "Professional, thoughtful, and genuinely committed to making the project succeed.",
    premiumQuote: "Professional, thoughtful, and genuinely committed to making the project succeed.",
    avatar: "https://i.pravatar.cc/96?img=44"
  }
];

let basicIndex = 0;
let premiumIndex = 0;

function renderBasic() {
  const item = testimonials[basicIndex];
  document.getElementById("basic-quote").textContent = `“${item.quote}”`;
  document.getElementById("basic-name").textContent = item.name;
  document.getElementById("basic-role").textContent = item.role;
  const dots = document.getElementById("basic-dots");
  dots.replaceChildren();
  testimonials.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = index === basicIndex ? "active" : "";
    dot.setAttribute("aria-label", `Show testimonial ${index + 1}`);
    dot.setAttribute("aria-current", String(index === basicIndex));
    dot.addEventListener("click", () => { basicIndex = index; renderBasic(); });
    dots.append(dot);
  });
}

function renderPremium() {
  const item = testimonials[premiumIndex];
  const previous = testimonials[(premiumIndex + testimonials.length - 1) % testimonials.length];
  const next = testimonials[(premiumIndex + 1) % testimonials.length];

  document.getElementById("premium-kicker").textContent =
    `CLIENT STORY / ${String(premiumIndex + 1).padStart(2, "0")}`;
  document.getElementById("premium-quote").textContent = `“${item.premiumQuote}”`;
  document.getElementById("premium-name").textContent = item.name;
  document.getElementById("premium-role").textContent = item.role;
  const avatar = document.getElementById("premium-avatar");
  avatar.src = item.avatar;
  avatar.alt = item.name;
  document.getElementById("premium-current").textContent = String(premiumIndex + 1).padStart(2, "0");

  const left = document.querySelector(".left-card");
  const right = document.querySelector(".right-card");
  left.innerHTML = `<div class="premium-card-inner"><div class="premium-top"><span>CLIENT STORY</span><span class="stars">★★★★★</span></div><p class="premium-quote">“${previous.premiumQuote}”</p><div class="author"><img src="${previous.avatar}" alt=""><div><strong>${previous.name}</strong><span>${previous.role}</span></div></div></div>`;
  right.innerHTML = `<div class="premium-card-inner"><div class="premium-top"><span>CLIENT STORY</span><span class="stars">★★★★★</span></div><p class="premium-quote">“${next.premiumQuote}”</p><div class="author"><img src="${next.avatar}" alt=""><div><strong>${next.name}</strong><span>${next.role}</span></div></div></div>`;
}

function moveBasic(direction) {
  basicIndex = (basicIndex + direction + testimonials.length) % testimonials.length;
  renderBasic();
}
function movePremium(direction) {
  premiumIndex = (premiumIndex + direction + testimonials.length) % testimonials.length;
  renderPremium();
}

document.getElementById("basic-prev").addEventListener("click", () => moveBasic(-1));
document.getElementById("basic-next").addEventListener("click", () => moveBasic(1));
document.getElementById("premium-prev").addEventListener("click", () => movePremium(-1));
document.getElementById("premium-next").addEventListener("click", () => movePremium(1));

renderBasic();
renderPremium();
