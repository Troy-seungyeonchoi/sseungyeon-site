{
  const gallery = document.getElementById("gallery");
  const links = document.querySelectorAll("nav a");
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCap = document.getElementById("lb-caption");
  let shown = [];   // 지금 화면에 보이는 사진들
  let current = 0;  // 크게 보고 있는 사진 번호

  // 주소 끝(#film 등)을 보고 해당 카테고리만 보여줍니다. 없으면 전체.
  function render() {
    const cat = location.hash.replace("#", "");
    shown = PHOTOS.filter(p => !cat || p.category === cat);

    links.forEach(a => a.classList.toggle("active", a.dataset.cat === cat));

    gallery.innerHTML = "";
    shown.forEach((p, i) => {
      const fig = document.createElement("figure");
      fig.style.animationDelay = (i * 0.04) + "s";
      const img = document.createElement("img");
      img.src = p.src;
      img.alt = p.title || "";
      img.loading = "lazy";
      fig.appendChild(img);
      fig.addEventListener("click", () => openLb(i));
      gallery.appendChild(fig);
    });
  }

  function openLb(i) {
    current = (i + shown.length) % shown.length;
    lbImg.src = shown[current].src;
    lbCap.textContent = shown[current].title || "";
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeLb() {
    lb.classList.remove("open");
    document.body.style.overflow = "";
  }

  document.getElementById("lb-close").addEventListener("click", closeLb);
  document.getElementById("lb-prev").addEventListener("click", e => { e.stopPropagation(); openLb(current - 1); });
  document.getElementById("lb-next").addEventListener("click", e => { e.stopPropagation(); openLb(current + 1); });
  lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", e => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") openLb(current - 1);
    if (e.key === "ArrowRight") openLb(current + 1);
  });

  // 로고를 누르면 전체 사진(홈)으로
  document.querySelector(".logo").addEventListener("click", e => {
    if (location.pathname.endsWith("about.html")) return;
    e.preventDefault();
    history.replaceState(null, "", location.pathname);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("hashchange", render);
  render();
}
