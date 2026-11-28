/* =========================================================
   A SWEET LITTLE BIRTHDAY WONDERLAND — OOP VANILLA JAVASCRIPT
   ========================================================= */

const BIRTHDAY_CONFIG = {
  recipientName: "Ayaa",
  letterGreeting: "Dear Alya Zhafirah ♡",
  letterBody:
    "Happy Birthday Aya! Thankyou for being such a great person, " +
    "i hope you know that you deserve all the happines, love and kidness in this world.\n\n" +
    "Terima kasih sudah terus melangkah, tumbuh, dan membawa warna baik ke sekitar termasuk aku. " +
    "Semoga tahun baru di usiamu dipenuhi kesehatan, hati yang tenang, keberanian mengejar mimpi, " +
    "dan kejutan-kejutan kecil yang bikin kamu tersenyum tanpa alasan.\n\n" +
    "I'm so proud of you udh bisa lolos SNBT dan melalui banyak pengalaman baru di tahun pertama mu kuliah ini ♡",
  typingSpeedMs: 26
};

const MOTIVATION_QUOTES = [
  "“Nggak apa-apa melangkah pelan, yang penting kamu nggak berhenti percaya sama prosesmu sendiri.” ♡",
  "“Hari berat kemarin sudah berhasil kamu lewati—dan itu bukti kuatnya kamu sampai di titik ini.” 🌸",
  "“Kamu berhak bahagia dengan caramu sendiri, tanpa harus selalu membandingkan langkahmu dengan orang lain.” ✨",
  "“Capek boleh, istirahat sebentar juga boleh, tapi jangan lupa kalau masa depan manis sedang menunggumu.” 🍓",
  "“Selamat ulang tahun, Ayaa! Semoga setiap lelahmu berubah jadi senyum lega dan kabar baik.” 🎀"
];

const SECRET_MESSAGES = {
  star1: "⭐'Semoga semua harapan manismu pelan-pelan jadi nyata!'",
  ribbon1: "🎀 Pita pink ini mengikat doa baik buat kamu sepanjang tahun aya!",
  bunnyOpening: "🐰 'Halo! Kotak kado di depanmu adalah hal hal baik yang menunggu untuk di depan!'",
  cakeRibbon: "🎀 'Satu potong kue = satu harapan kecil untuk tetap maju!'",
  photoStar: "⭐ i love you ayaa! Kelinci kecil ini siap berlari bawa semangat buat kamu!",
  letterRibbon: "🎀 Surat ini ditulis dengan cinta pada dini hari ♡",
  magicStar: "⭐ Wish Star: 'Tarik napas pelan, senyum sedikit, dan percaya hal baik sedang menuju ke arahmu.'",
  sweetRibbon: "🎀'Kamu pantas dirayakan bukan cuma hari ini, tapi di hari-hari biasa juga!'",
  iceCream: "🍨 Strawberry Ice Cream: 'kalau capee, coba makan es cream untuk mencairkan rasa capekmu!'",
  cupcake: "🧁 Pink Cupcake: 'Sprinkle warna-warni buat harimu yang makin ceria!'",
  candy: "🍬 Sugar Candy: 'Kejutan kecil, semoga apa yang kamu doakan, segera di kabulkan'"
};

const BUNNY_RANDOM_QUOTES = [
  "🐰 'Psst... kalau kamu senyum sekarang, separuh beban akan menghilang'",
  "🐰 'Jangan lupa minum air putih dan istirahat sebentar ketika lelah ya, Bestie!'",
  "🐰 'kalau kamu ngerasa tertinggal, lihat proses kamu sebelumnya, ingat seberapa berubah kamu dari tahun lalu ke tahun ini'",
  "🐰 'Aku bawain stroberi virtual buat kamu 🍓 — kita hadapi bareng bareng yaa perkuliahan kita'",
  "🐰 'Setiap langkah kecilmu itu keren banget, lho. Terus melangkah pelan-pelan ya!'"
];

const PLAYLIST_SONGS = [
  { title: "Love wins all — IU", src: "love-wins-all.mp3.mpeg" },
  { title: "Perahu Kertas — Maudy Ayunda", src: "perahu-kertas.mp3.mpeg" },
  { title: "About You", src: "about-you.mp3.mpeg" }
];

function createPastelCoverUri(emoji, bgColor, accentColor, badgeText) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="360" viewBox="0 0 400 360">
      <rect width="400" height="360" fill="${bgColor}"/>
      <circle cx="200" cy="150" r="86" fill="#ffffff" stroke="${accentColor}" stroke-width="6"/>
      <text x="200" y="177" font-size="76" text-anchor="middle">${emoji}</text>
      <rect x="85" y="272" width="230" height="42" rx="21" fill="#ffffff"/>
      <text x="200" y="299" font-family="sans-serif" font-size="17" font-weight="700" fill="#5c2c46" text-anchor="middle">${badgeText}</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

// Sampul tetap seperti awal, tapi saat ditekan muncul pop-up foto asli kalian
const POLAROID_ITEMS = [
  {
    coverSrc: createPastelCoverUri("🌸", "#ffd6e7", "#ff8ec2", "Sweet Pastel Day"),
    photoSrc: "kita1.jpg.jpeg",
    caption: "Pastel wonderland vibes 🌸"
  },
  {
    coverSrc: createPastelCoverUri("🍓", "#ffe6d8", "#ff6b9d", "Berry Sweet"),
    photoSrc: "kita2.jpg.jpeg",
    caption: "Strawberry & happy thoughts 🍓"
  },
  {
    coverSrc: createPastelCoverUri("🧁", "#ede4ff", "#b794f4", "Treat Yourself"),
    photoSrc: "kita3.jpg.jpeg",
    caption: "Little sweet treats ♡"
  }
];

class WonderlandToast {
  constructor(containerEl, textEl) {
    this.containerEl = containerEl;
    this.textEl = textEl;
    this.timerId = null;
  }

  show(message, duration = 4200) {
    this.textEl.textContent = message;
    this.containerEl.classList.remove("hidden");
    clearTimeout(this.timerId);
    this.timerId = setTimeout(() => this.containerEl.classList.add("hidden"), duration);
  }
}

class WonderlandLightbox {
  constructor(modalEl, imgEl, captionEl, closeBtnEl) {
    this.modalEl = modalEl;
    this.imgEl = imgEl;
    this.captionEl = captionEl;
    this.closeBtnEl = closeBtnEl;
    this._bindEvents();
  }

  open(photoSrc, captionText, fallbackCoverSrc) {
    this.imgEl.onerror = () => {
      this.imgEl.onerror = null;
      this.imgEl.src = fallbackCoverSrc;
    };
    this.imgEl.src = photoSrc;
    this.captionEl.textContent = captionText;
    this.modalEl.classList.remove("hidden");
    this.closeBtnEl.focus();
  }

  close() {
    this.modalEl.classList.add("hidden");
    this.imgEl.src = "";
  }

  _bindEvents() {
    this.closeBtnEl.addEventListener("click", () => this.close());
    this.modalEl.addEventListener("click", (e) => {
      if (e.target === this.modalEl) this.close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !this.modalEl.classList.contains("hidden")) {
        this.close();
      }
    });
  }
}

class WonderlandPolaroidGallery {
  constructor(gridEl, lightbox) {
    this.gridEl = gridEl;
    this.lightbox = lightbox;
  }

  render(items) {
    this.gridEl.innerHTML = "";
    items.forEach((item) => {
      const card = document.createElement("article");
      card.className = "polaroid-item";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Buka foto: ${item.caption}`);

      const coverImg = document.createElement("img");
      coverImg.className = "polaroid-img";
      coverImg.src = item.coverSrc;
      coverImg.alt = item.caption;

      const caption = document.createElement("p");
      caption.className = "polaroid-caption";
      caption.textContent = item.caption;

      const openPopup = () => this.lightbox.open(item.photoSrc, item.caption, item.coverSrc);
      card.addEventListener("click", openPopup);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openPopup();
        }
      });

      card.append(coverImg, caption);
      this.gridEl.appendChild(card);
    });
  }
}

class WonderlandAudioPlayer {
  constructor(audioEl, toggleBtn, iconEl, labelEl, tracks, toast) {
    this.audioEl = audioEl;
    this.toggleBtn = toggleBtn;
    this.iconEl = iconEl;
    this.labelEl = labelEl;
    this.tracks = tracks;
    this.toast = toast;
    this.currentIndex = 0;
    this.prevBtn = null;
    this.nextBtn = null;
  }

  init() {
    this.audioEl.loop = false;
    this._createSkipButtons();
    this._loadTrack(0, false);
    this._bindEvents();
  }

  _createSkipButtons() {
    if (!this.toggleBtn || !this.toggleBtn.parentElement || document.getElementById("prev-track-btn")) return;

    this.prevBtn = document.createElement("button");
    this.prevBtn.id = "prev-track-btn";
    this.prevBtn.type = "button";
    this.prevBtn.className = "pill-btn";
    this.prevBtn.textContent = "⏮ Prev";

    this.nextBtn = document.createElement("button");
    this.nextBtn.id = "next-track-btn";
    this.nextBtn.type = "button";
    this.nextBtn.className = "pill-btn";
    this.nextBtn.textContent = "⏭ Next";

    this.toggleBtn.parentElement.insertBefore(this.prevBtn, this.toggleBtn);
    this.toggleBtn.insertAdjacentElement("afterend", this.nextBtn);
  }

  _loadTrack(index, autoplay) {
    this.currentIndex = (index + this.tracks.length) % this.tracks.length;
    const track = this.tracks[this.currentIndex];
    this.audioEl.src = encodeURI(track.src);
    this.audioEl.load();
    this._setUiState(false, track.title);

    if (autoplay) {
      this.playCurrent();
    }
  }

  _setUiState(playing, title) {
    this.toggleBtn.classList.toggle("is-playing", playing);
    this.toggleBtn.setAttribute("aria-pressed", String(playing));
    this.iconEl.textContent = playing ? "🎶" : "🎵";
    this.labelEl.textContent = `${playing ? "ON" : "OFF"} · ${title}`;
  }

  playCurrent() {
    const track = this.tracks[this.currentIndex];
    this.audioEl
      .play()
      .then(() => {
        this._setUiState(true, track.title);
        this.toast.show(`🎶 Memutar: ${track.title}`);
      })
      .catch(() => {
        this._setUiState(false, track.title);
        this.toast.show(`🎵 Gagal memutar '${track.src}'. Cek nama file di folder Gift Aya atau pakai Live Server.`);
      });
  }

  togglePlayPause() {
    const track = this.tracks[this.currentIndex];
    if (this.audioEl.paused) {
      this.playCurrent();
    } else {
      this.audioEl.pause();
      this._setUiState(false, track.title);
      this.toast.show("🎵 Musik dijeda.");
    }
  }

  skip(step) {
    this._loadTrack(this.currentIndex + step, true);
  }

  _bindEvents() {
    this.toggleBtn.addEventListener("click", () => this.togglePlayPause());
    this.prevBtn?.addEventListener("click", () => this.skip(-1));
    this.nextBtn?.addEventListener("click", () => this.skip(1));
    this.audioEl.addEventListener("ended", () => this.skip(1));
  }
}

class WonderlandApp {
  constructor(config) {
    this.config = config;
    this.typingTimerId = null;
    this.candlesBlown = false;
    this.quoteIndex = 0;

    this.toast = new WonderlandToast(
      document.getElementById("surprise-toast"),
      document.getElementById("surprise-toast-text")
    );

    this.lightbox = new WonderlandLightbox(
      document.getElementById("lightbox-modal"),
      document.getElementById("lightbox-img"),
      document.getElementById("lightbox-caption"),
      document.getElementById("close-lightbox-btn")
    );

    this.gallery = new WonderlandPolaroidGallery(
      document.getElementById("polaroid-gallery-grid"),
      this.lightbox
    );

    this.audioPlayer = new WonderlandAudioPlayer(
      document.getElementById("bg-music"),
      document.getElementById("music-toggle-btn"),
      document.getElementById("music-icon"),
      document.getElementById("music-label"),
      PLAYLIST_SONGS,
      this.toast
    );
  }

  start() {
    document.getElementById("birthday-person-name").textContent = this.config.recipientName;
    document.getElementById("letter-greeting").textContent = this.config.letterGreeting;
    this._renderMotivationQuote(0);

    this._createFloatingHearts(14);
    this.gallery.render(POLAROID_ITEMS);
    this.audioPlayer.init();
    this._bindInteractions();
  }

  _renderMotivationQuote(index) {
    this.quoteIndex = (index + MOTIVATION_QUOTES.length) % MOTIVATION_QUOTES.length;
    const quoteEl = document.getElementById("motivation-quote-text");
    if (quoteEl) {
      quoteEl.textContent = MOTIVATION_QUOTES[this.quoteIndex];
    }
  }

  _triggerBunnyDash() {
    const bunnyBtn = document.getElementById("running-bunny-btn");
    if (!bunnyBtn) return;
    bunnyBtn.classList.remove("is-dashing");
    void bunnyBtn.offsetWidth;
    bunnyBtn.classList.add("is-dashing");
    this._renderMotivationQuote(this.quoteIndex + 1);
    this.toast.show("🐇 Kelinci melesat membawa quote baru buat Ayaa!");
  }

  _createFloatingHearts(count) {
    const container = document.getElementById("floating-hearts-bg");
    if (!container) return;
    container.innerHTML = "";
    const symbols = ["♡", "♥", "🌸", "✨"];

    for (let i = 0; i < count; i++) {
      const span = document.createElement("span");
      span.className = "ambient-heart";
      span.textContent = symbols[i % symbols.length];
      span.style.left = `${(i * 100) / count + (i % 3) * 2}%`;
      span.style.fontSize = `${14 + (i % 4) * 5}px`;
      span.style.animationDuration = `${11 + (i % 6) * 2.5}s`;
      span.style.animationDelay = `${-(i % 7) * 2}s`;
      container.appendChild(span);
    }
  }

  _typeLetter(text) {
    clearTimeout(this.typingTimerId);
    const targetEl = document.getElementById("letter-typed-text");
    targetEl.textContent = "";
    let idx = 0;

    const step = () => {
      if (idx < text.length) {
        targetEl.textContent += text.charAt(idx++);
        this.typingTimerId = setTimeout(step, this.config.typingSpeedMs);
      }
    };
    step();
  }

  _bindInteractions() {
    document.getElementById("open-gift-btn").addEventListener("click", () => {
      document.getElementById("gift-box-visual").classList.add("is-opening");
      this.toast.show("🎁 Kotak hadiah terbuka! Selamat datang di birthday aya ♡");
      setTimeout(() => {
        document.getElementById("opening-page").classList.add("hidden-section");
        document.getElementById("wonderland-main").classList.remove("hidden-section");
        document.getElementById("go-final-btn").classList.remove("hidden-until-opened");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 650);
    });

    const blowBtn = document.getElementById("blow-candles-btn");
    blowBtn.addEventListener("click", () => {
      if (this.candlesBlown) return;
      this.candlesBlown = true;
      document.getElementById("five-tier-cake-svg").classList.add("candles-blown");
      document.getElementById("wish-banner").classList.remove("hidden");
      document.getElementById("read-message-btn").classList.remove("hidden");
      blowBtn.textContent = "CANDLES BLOWN ♡";
      blowBtn.disabled = true;
      this.toast.show("✨ Lilin padam! Make a wish ♡");
    });

    document.getElementById("read-message-btn").addEventListener("click", () => {
      document.getElementById("letter-section").scrollIntoView({ behavior: "smooth" });
      document.getElementById("envelope-toggle-btn").classList.add("is-open");
      document.getElementById("letter-paper-box").classList.remove("hidden");
      this._typeLetter(this.config.letterBody);
    });

    document.getElementById("running-bunny-btn")?.addEventListener("click", () => this._triggerBunnyDash());
    document.getElementById("dash-bunny-btn")?.addEventListener("click", () => this._triggerBunnyDash());
    document.getElementById("next-quote-btn")?.addEventListener("click", () => {
      this._renderMotivationQuote(this.quoteIndex + 1);
    });

    document.getElementById("envelope-toggle-btn").addEventListener("click", () => {
      document.getElementById("envelope-toggle-btn").classList.add("is-open");
      document.getElementById("letter-paper-box").classList.remove("hidden");
      this._typeLetter(this.config.letterBody);
    });

    document.getElementById("replay-typing-btn").addEventListener("click", () => {
      this._typeLetter(this.config.letterBody);
    });

    const randomBunny = () => {
      const q = BUNNY_RANDOM_QUOTES[Math.floor(Math.random() * BUNNY_RANDOM_QUOTES.length)];
      this.toast.show(q);
    };
    document.getElementById("cake-side-bunny").addEventListener("click", randomBunny);
    document.getElementById("surprise-bunny-card").addEventListener("click", randomBunny);
    document.getElementById("top-bunny-btn").addEventListener("click", randomBunny);

    document.querySelectorAll("[data-secret]").forEach((el) => {
      el.addEventListener("click", () => {
        if (SECRET_MESSAGES[el.dataset.secret]) {
          this.toast.show(SECRET_MESSAGES[el.dataset.secret]);
        }
      });
    });

    document.getElementById("go-final-btn").addEventListener("click", () => {
      document.getElementById("final-section").scrollIntoView({ behavior: "smooth" });
    });

    document.querySelectorAll(".stage-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.querySelectorAll(".stage-pill").forEach((p) => p.classList.remove("active-pill"));
        pill.classList.add("active-pill");
        document.getElementById(pill.dataset.target)?.scrollIntoView({ behavior: "smooth" });
      });
    });

    document.getElementById("replay-surprise-btn").addEventListener("click", () => {
      clearTimeout(this.typingTimerId);
      this.candlesBlown = false;
      document.getElementById("five-tier-cake-svg").classList.remove("candles-blown");
      document.getElementById("wish-banner").classList.add("hidden");
      document.getElementById("read-message-btn").classList.add("hidden");
      blowBtn.textContent = "BLOW THE CANDLES ♡";
      blowBtn.disabled = false;
      document.getElementById("letter-paper-box").classList.add("hidden");
      document.getElementById("letter-typed-text").textContent = "";
      document.getElementById("gift-box-visual").classList.remove("is-opening");
      document.getElementById("go-final-btn").classList.add("hidden-until-opened");
      document.getElementById("wonderland-main").classList.add("hidden-section");
      document.getElementById("opening-page").classList.remove("hidden-section");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new WonderlandApp(BIRTHDAY_CONFIG).start();
});