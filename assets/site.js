const iconClass = "h-4 w-4";

const icons = {
  search: `<svg class="${iconClass}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>`,
  user: `<svg class="${iconClass}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21a8 8 0 0 0-16 0"></path><circle cx="12" cy="8" r="4"></circle></svg>`,
  heart: `<svg class="${iconClass}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"></path></svg>`,
  cart: `<svg class="${iconClass}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.25"></circle><circle cx="17" cy="20" r="1.25"></circle><path d="M3 4h2l2.3 10.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 1.95-1.56L21 8H7.1"></path></svg>`,
  menu: `<svg class="${iconClass}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"></path></svg>`,
  close: `<svg class="${iconClass}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M6 6 18 18M18 6 6 18"></path></svg>`,
  chevronRight: `<svg class="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m7 4 6 6-6 6"></path></svg>`,
  plus: `<svg class="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M10 4v12M4 10h12"></path></svg>`,
  minus: `<svg class="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M4 10h12"></path></svg>`,
};

function navLinkMarkup(link, currentPage, className = "") {
  const active = currentPage === link.page;
  return `
    <a href="${link.href}" class="${className} ${active ? "text-stone-900" : "text-stone-500"} transition hover:text-stone-900">
      ${link.label}
    </a>
  `;
}

function renderHeader(currentPage) {
  const mainLinks = window.moonData.navLinks.map((link) =>
    navLinkMarkup(link, currentPage, "tracking-[0.28em] uppercase")
  ).join("");
  const mobileLinks = window.moonData.primaryLinks
    .map(
      (link) => `
        <a href="${link.href}" class="rounded-2xl border border-stone-200 px-4 py-3 text-sm text-stone-700 transition hover:border-stone-400 hover:text-stone-900">
          ${link.label}
        </a>
      `
    )
    .join("");
  const quickLinks = window.moonData.quickLinks
    .map(
      (link) => `
        <a href="${link.href}" class="rounded-2xl bg-stone-100 px-4 py-3 text-sm text-stone-700 transition hover:bg-stone-200">
          ${link.label}
        </a>
      `
    )
    .join("");

  return `
    <header class="sticky top-0 z-40 border-b border-stone-200/80 bg-white/90 backdrop-blur">
      <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <a href="index.html" class="flex items-center gap-2 text-sm font-semibold tracking-[0.35em] text-stone-900">
          <span class="flex h-8 w-8 items-center justify-center rounded-full border border-stone-400 text-[11px] tracking-normal">M</span>
          <span>MOON.</span>
        </a>

        <nav class="hidden items-center gap-8 text-[11px] md:flex">
          ${mainLinks}
        </nav>

        <div class="flex items-center gap-3 text-stone-500">
          <button type="button" class="hidden rounded-full p-2 transition hover:bg-stone-100 hover:text-stone-900 md:inline-flex" aria-label="Search">
            ${icons.search}
          </button>
          <button type="button" class="hidden rounded-full p-2 transition hover:bg-stone-100 hover:text-stone-900 md:inline-flex" aria-label="Account">
            ${icons.user}
          </button>
          <button type="button" class="hidden rounded-full p-2 transition hover:bg-stone-100 hover:text-stone-900 md:inline-flex" aria-label="Wishlist">
            ${icons.heart}
          </button>
          <a href="cart.html" class="inline-flex rounded-full p-2 transition hover:bg-stone-100 hover:text-stone-900" aria-label="Cart">
            ${icons.cart}
          </a>
          <button type="button" data-menu-toggle class="inline-flex rounded-full p-2 transition hover:bg-stone-100 hover:text-stone-900 md:hidden" aria-label="Open menu">
            ${icons.menu}
          </button>
        </div>
      </div>

      <div data-mobile-menu class="hidden border-t border-stone-200 bg-white md:hidden">
        <div class="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <div class="grid gap-3 sm:grid-cols-2">
            ${mobileLinks}
          </div>
          <div class="mt-4 grid gap-3 sm:grid-cols-3">
            ${quickLinks}
          </div>
        </div>
      </div>
    </header>
  `;
}

function renderFooter() {
  const columns = window.moonData.footerColumns
    .map(
      (column) => `
        <div>
          <h3 class="font-display text-2xl tracking-[0.08em] text-white">${column.title}</h3>
          <ul class="mt-5 space-y-3 text-sm text-white/72">
            ${column.links
              .map(
                (link) => `
                  <li><a href="${link.href}" class="transition hover:text-white">${link.label}</a></li>
                `
              )
              .join("")}
          </ul>
        </div>
      `
    )
    .join("");

  return `
    <footer class="bg-ink text-white">
      <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div class="grid gap-10 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div class="max-w-sm">
            <a href="index.html" class="flex items-center gap-2 text-sm font-semibold tracking-[0.35em] text-white">
              <span class="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 text-[11px] tracking-normal">M</span>
              <span>MOON.</span>
            </a>
            <p class="mt-5 text-sm leading-7 text-white/72">
              Handmade ceramics, calm compositions and pieces built to make everyday rituals feel slower and more deliberate.
            </p>
            <a href="contact.html" class="mt-6 inline-flex items-center border border-white/30 px-4 py-2 text-xs uppercase tracking-[0.35em] text-white transition hover:bg-white hover:text-ink">
              Get started
            </a>
          </div>
          ${columns}
        </div>
        <div class="mt-12 border-t border-white/12 pt-5 text-xs text-white/45">
          Copyright &copy; 2024 Moon. All rights reserved. Terms and Conditions | Privacy Policy
        </div>
      </div>
    </footer>
  `;
}

function initShell() {
  const currentPage = document.body.dataset.page || "home";
  const headerHost = document.querySelector("[data-site-header]");
  const footerHost = document.querySelector("[data-site-footer]");

  if (headerHost && !headerHost.dataset.rendered) {
    headerHost.innerHTML = renderHeader(currentPage);
    headerHost.dataset.rendered = "true";
  }

  if (footerHost && !footerHost.dataset.rendered) {
    footerHost.innerHTML = renderFooter();
    footerHost.dataset.rendered = "true";
  }

  const menuToggle = document.querySelector("[data-menu-toggle]");
  const mobileMenu = document.querySelector("[data-mobile-menu]");
  if (menuToggle && mobileMenu && !menuToggle.dataset.bound) {
    menuToggle.dataset.bound = "true";
    menuToggle.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
      const isHidden = mobileMenu.classList.contains("hidden");
      menuToggle.setAttribute("aria-expanded", String(!isHidden));
      menuToggle.innerHTML = isHidden ? icons.menu : icons.close;
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initShell);
} else {
  initShell();
}

document.addEventListener("alpine:init", () => {
  Alpine.data("quantity", (start = 1) => ({
    value: start,
    inc() {
      this.value += 1;
    },
    dec() {
      if (this.value > 1) this.value -= 1;
    },
  }));

  Alpine.data("tabs", (initial = 0) => ({
    active: initial,
    set(index) {
      this.active = index;
    },
  }));

  Alpine.data("paymentForm", () => ({
    method: "card",
  }));

  Alpine.data("filtersPanel", () => ({
    open: false,
  }));
});
