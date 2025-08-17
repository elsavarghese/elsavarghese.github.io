// ======= Config (edit these!) =======
const CONFIG = {
  DEVTO_USERNAME: "thepracticaldev", // <-- change to your Dev.to username
  OPENWEATHER_API_KEY: "REPLACE_WITH_YOUR_OPENWEATHERMAP_API_KEY", // <-- add your API key
  CONTACT_FORWARD_TO: "youremail@example.com"
};

// ======= Helpers =======
const $id = (x) => document.getElementById(x);
const el = (tag, attrs = {}, children = []) => {
  const e = document.createElement(tag);
  Object.entries(attrs).forEach(([k,v]) => (k in e) ? e[k]=v : e.setAttribute(k,v));
  children.forEach(c => e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c));
  return e;
};

// ======= Navbar mobile toggle =======
$(document).on("click", ".nav-toggle", function(){
  const nav = $(this).closest(".main-nav");
  const expanded = nav.attr("aria-expanded") === "true";
  nav.attr("aria-expanded", expanded ? "false" : "true").toggleClass("open");
});

// ======= Footer year =======
document.addEventListener("DOMContentLoaded", () => {
  const y = document.querySelector("#year");
  if (y) y.textContent = new Date().getFullYear();
});

// ======= Dynamic greeting on Home =======
(function greeting(){
  const g = document.querySelector("#greeting");
  if(!g) return;
  const h = new Date().getHours();
  let text = "Welcome!";
  if(h < 12) text = "Good morning ☀️";
  else if(h < 17) text = "Good afternoon 🌤️";
  else text = "Good evening 🌙";
  g.textContent = text;
})();

// ======= Dev.to Articles (API) with RSS fallback =======
async function loadDevToArticles(){
  const list = document.querySelector("#devto-list");
  if(!list) return;
  list.innerHTML = "<li>Loading…</li>";
  try{
    const res = await fetch(`https://dev.to/api/articles?username=${CONFIG.DEVTO_USERNAME}&per_page=5`);
    if(!res.ok) throw new Error("Dev.to API failed");
    const data = await res.json();
    list.innerHTML = "";
    if(data.length === 0){
      list.appendChild(el("li", {}, ["No recent articles found."]));
      return;
    }
    data.forEach(post => {
      const a = el("a", { href: post.url, target: "_blank", rel: "noopener" }, [post.title]);
      list.appendChild(el("li", {}, [a]));
    });
  }catch(err){
    // Fallback to RSS (via AllOrigins to avoid CORS)
    try{
      const rssUrl = `https://dev.to/feed/${CONFIG.DEVTO_USERNAME}`;
      const proxy = `https://api.allorigins.win/get?url=${encodeURIComponent(rssUrl)}`;
      const r = await fetch(proxy);
      if(!r.ok) throw new Error("RSS proxy failed");
      const payload = await r.json();
      const parser = new DOMParser();
      const xml = parser.parseFromString(payload.contents, "text/xml");
      const items = Array.from(xml.querySelectorAll("item")).slice(0,5);
      list.innerHTML = "";
      if(items.length === 0){
        list.appendChild(el("li", {}, ["No recent articles found."]));
        return;
      }
      items.forEach(it => {
        const title = it.querySelector("title")?.textContent || "Untitled";
        const link = it.querySelector("link")?.textContent || "#";
        const a = el("a", { href: link, target: "_blank", rel: "noopener" }, [title]);
        list.appendChild(el("li", {}, [a]));
      });
    }catch(e){
      list.innerHTML = "<li>Could not load articles at this time.</li>";
      console.error(err);
    }
  }
}
document.addEventListener("DOMContentLoaded", loadDevToArticles);

// ======= Weather (OpenWeatherMap) =======
async function fetchWeather(city){
  const target = document.querySelector("#weather-result");
  target.textContent = "Loading…";
  try{
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${CONFIG.OPENWEATHER_API_KEY}&units=metric`;
    const res = await fetch(url);
    if(!res.ok){
      const msg = res.status === 404 ? "City not found." : "Weather service error.";
      throw new Error(msg);
    }
    const j = await res.json();
    const icon = j.weather?.[0]?.icon;
    const iconUrl = icon ? `https://openweathermap.org/img/wn/${icon}@2x.png` : "";
    target.innerHTML = "";
    target.append(
      el("strong", {}, [j.name]),
      el("span", {}, [`${Math.round(j.main.temp)}°C`]),
      el("span", {}, [j.weather?.[0]?.description ?? "—"]),
      iconUrl ? el("img", { src: iconUrl, alt: j.weather?.[0]?.main ?? "weather" }) : el("span", {}, [])
    );
  }catch(err){
    target.innerHTML = `<span style="color:#ef4444">Error: ${err.message}</span>`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector("#get-weather");
  const input = document.querySelector("#city");
  if(btn && input){
    btn.addEventListener("click", () => {
      const v = input.value.trim();
      if(!v){ input.focus(); return; }
      fetchWeather(v);
    });
    // Enter key support
    input.addEventListener("keydown", (e) => {
      if(e.key === "Enter"){
        e.preventDefault();
        btn.click();
      }
    });
  }
});

// ======= Slideshow on Home =======
(function slideshow(){
  const img = document.querySelector("#slide");
  if(!img) return;
  const photos = ["images/course1.png","images/course2.png","images/course3.png"];
  let i = 0;
  function show(idx){ img.src = photos[idx]; }
  document.querySelector("#prev").addEventListener("click", () => {
    i = (i - 1 + photos.length) % photos.length; show(i);
  });
  document.querySelector("#next").addEventListener("click", () => {
    i = (i + 1) % photos.length; show(i);
  });
})();

// ======= jQuery Interactive Projects Gallery =======
$(document).on("click", ".thumb", function(){
  const title = $(this).data("title");
  const desc = $(this).data("description");
  const img = $(this).data("image");
  $("#project-title").text(title);
  $("#project-description").text(desc);
  $("#project-image").attr("src", img).attr("alt", title);
});

// ======= Contact Form Validation =======
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  if(!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $id("name").value.trim();
    const email = $id("email").value.trim();
    const message = $id("message").value.trim();

    let valid = true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(name.length < 2){ valid=false; $id("err-name").textContent="Please enter your name."; } else {$id("err-name").textContent="";}
    if(!emailRegex.test(email)){ valid=false; $id("err-email").textContent="Enter a valid email."; } else {$id("err-email").textContent="";}
    if(message.length < 5){ valid=false; $id("err-message").textContent="Message is too short."; } else {$id("err-message").textContent="";}

    const status = $id("form-status");
    if(!valid){ status.textContent = ""; return; }

    // No backend: use mailto as a simple fallback
    const subject = encodeURIComponent("Portfolio Contact — " + name);
    const body = encodeURIComponent(message + "\n\nFrom: " + name + " <" + email + ">");
    window.location.href = `mailto:${CONFIG.CONTACT_FORWARD_TO}?subject=${subject}&body=${body}`;
    status.textContent = "Opening your email client…";
  });
});
