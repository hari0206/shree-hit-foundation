/**
 * Shree Hit Foundation — Interactive UI & Content Hydration
 */
(function () {
  "use strict";

  const data = window.SHREE_HIT_CONTENT;
  if (!data) return;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === "string") el.textContent = text;
    return el;
  }

  /* ------------------------------------------------------------------------
     1. Hydrate Content From assets/js/content.js
     ------------------------------------------------------------------------ */
  function hydrateSite() {
    // Brand & Hero
    $("#brandLogo").src = data.brand.logoPath;
    if ($("#brandWordmark") && data.brand.wordmarkPath) {
      $("#brandWordmark").src = data.brand.wordmarkPath;
    }

    $("#heroEyebrow").textContent = data.hero.eyebrow;
    $("#heroHeadline").textContent = data.hero.headline;
    $("#heroDesc").textContent = data.hero.description;
    $("#heroDonateBtn").textContent = data.hero.primaryCta;
    $("#heroExploreBtn").textContent = data.hero.secondaryCta;
    $("#heroImage").src = data.hero.image;
    $("#heroImage").alt = data.hero.imageAlt;

    // About Us
    $("#aboutEyebrow").textContent = data.about.eyebrow;
    $("#aboutTitle").textContent = data.about.headline;
    const overviewEl = $("#aboutOverview");
    overviewEl.innerHTML = "";
    data.about.overview.forEach((paragraph) => {
      overviewEl.appendChild(createEl("p", "", paragraph));
    });

    $("#aboutImage").src = data.about.image;
    $("#aboutImage").alt = data.about.imageAlt;
    $("#aboutImageCaption").textContent = data.about.imageCaption;

    $("#visionLabel").textContent = data.about.vision.label;
    $("#visionText").textContent = data.about.vision.text;
    $("#missionLabel").textContent = data.about.mission.label;
    $("#missionText").textContent = data.about.mission.text;

    const pillarsEl = $("#missionPillars");
    pillarsEl.innerHTML = "";
    data.about.missionPillars.forEach((pillar) => {
      const chip = createEl("article", "pillar-chip");
      chip.appendChild(createEl("h3", "", pillar.title));
      chip.appendChild(createEl("p", "", pillar.description));
      pillarsEl.appendChild(chip);
    });

    $("#valuesHeadline").textContent = data.about.valuesHeadline;
    const valuesEl = $("#valuesGrid");
    valuesEl.innerHTML = "";
    data.about.values.forEach((val) => {
      const item = createEl("article", "value-item");
      item.appendChild(createEl("span", "value-item__num", val.number));
      item.appendChild(createEl("h4", "", val.title));
      item.appendChild(createEl("p", "", val.description));
      valuesEl.appendChild(item);
    });

    // Our Initiatives
    $("#initiativesEyebrow").textContent = data.initiatives.eyebrow;
    $("#initiativesTitle").textContent = data.initiatives.headline;
    $("#initiativesIntro").textContent = data.initiatives.intro;
    renderInitiatives("all");
    renderAllCommitments();

    // Our Impact
    $("#impactEyebrow").textContent = data.impact.eyebrow;
    $("#impactTitle").textContent = data.impact.headline;
    $("#impactIntro").textContent = data.impact.intro;

    const metricsEl = $("#impactMetrics");
    metricsEl.innerHTML = "";
    data.impact.metrics.forEach((metric) => {
      const card = createEl("article", "metric-card");
      card.appendChild(createEl("p", "metric-card__value", metric.value));
      card.appendChild(createEl("h3", "metric-card__label", metric.label));
      card.appendChild(createEl("p", "metric-card__detail", metric.detail));
      metricsEl.appendChild(card);
    });

    $("#accountabilityTitle").textContent = data.impact.accountabilityTitle;
    const accList = $("#accountabilityList");
    accList.innerHTML = "";
    data.impact.accountabilityPoints.forEach((point) => {
      const li = createEl("li");
      const icon = createEl("span", "accountability-check");
      icon.setAttribute("aria-hidden", "true");
      icon.innerHTML =
        '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
      li.appendChild(icon);
      li.appendChild(createEl("span", "", point));
      accList.appendChild(li);
    });

    $("#ledgerBadge").textContent = data.impact.transparencyBanner.badge;
    $("#ledgerText").textContent = data.impact.transparencyBanner.text;

    // Gallery & Stories
    $("#storiesEyebrow").textContent = data.stories.eyebrow;
    $("#storiesTitle").textContent = data.stories.headline;
    $("#storiesIntro").textContent = data.stories.intro;
    renderStories();

    // Contact Us
    $("#contactEyebrow").textContent = data.contact.eyebrow;
    $("#contactTitle").textContent = data.contact.headline;
    $("#contactIntro").textContent = data.contact.intro;

    const contactDetails = $("#contactDetails");
    contactDetails.innerHTML = "";
    const detailPairs = [
      { label: data.contact.details.addressLabel, val: data.contact.details.address },
      {
        label: data.contact.details.emailLabel,
        val: data.contact.details.email,
        href: "mailto:" + data.contact.details.email
      },
      {
        label: data.contact.details.phoneLabel,
        val: data.contact.details.phone,
        href: data.contact.details.phoneHref || null
      },
      { label: data.contact.details.campHoursLabel, val: data.contact.details.campHours }
    ];
    detailPairs.forEach((item) => {
      const row = createEl("div", "contact-row");
      row.appendChild(createEl("span", "contact-row__label", item.label));
      if (item.href) {
        const a = createEl("a", "contact-row__val contact-row__link", item.val);
        a.href = item.href;
        row.appendChild(a);
      } else {
        row.appendChild(createEl("span", "contact-row__val", item.val));
      }
      contactDetails.appendChild(row);
    });

    const socialsEl = $("#socialLinks");
    socialsEl.innerHTML = "";
    data.contact.socials.forEach((soc) => {
      const link = createEl("a", "social-pill", soc.label);
      link.href = soc.href;
      link.title = soc.note;
      if (soc.href.startsWith("http")) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      socialsEl.appendChild(link);
    });

    // Footer
    $("#footerName").textContent = data.brand.name;
    $("#footerRegion").textContent = data.brand.region;
    $("#footerYear").textContent = data.brand.copyrightYear;
    $("#footerTagline").textContent = data.brand.tagline;
    $("#footerRegNote").textContent = data.brand.registrationNote;

    // Donate Modal Content
    $("#donateEyebrow").textContent = data.donateModal.eyebrow;
    $("#donateModalTitle").textContent = data.donateModal.title;
    $("#donateSubtitle").textContent = data.donateModal.subtitle;
    $("#donateNotice").textContent = data.donateModal.note;

    const causeSelect = $("#donateCause");
    causeSelect.innerHTML = "";
    data.donateModal.causes.forEach((c) => {
      const opt = createEl("option", "", c.label);
      opt.value = c.id;
      causeSelect.appendChild(opt);
    });

    const amountsEl = $("#donateAmounts");
    amountsEl.innerHTML = "";
    data.donateModal.suggestedAmounts.forEach((amt, index) => {
      const btn = createEl("button", "amount-btn" + (index === 1 ? " is-active" : ""), amt);
      btn.type = "button";
      btn.addEventListener("click", () => {
        $$(".amount-btn", amountsEl).forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        $("#donateCustomAmount").value = amt;
      });
      amountsEl.appendChild(btn);
    });
  }

  function renderInitiatives(pillarKey) {
    const grid = $("#initiativesGrid");
    grid.innerHTML = "";
    const filtered =
      pillarKey === "all"
        ? data.initiatives.featuredPrograms
        : data.initiatives.featuredPrograms.filter((item) => item.pillarKey === pillarKey);

    filtered.forEach((prog) => {
      const card = createEl("article", "initiative-card");

      const media = createEl("div", "initiative-card__media");
      const img = createEl("img");
      img.src = prog.image;
      img.alt = prog.imageAlt;
      img.loading = "lazy";
      media.appendChild(img);
      media.appendChild(createEl("span", "initiative-card__tag", prog.tag));

      const body = createEl("div", "initiative-card__body");
      body.appendChild(createEl("p", "initiative-card__pillar", prog.pillar));
      body.appendChild(createEl("h3", "initiative-card__title", prog.title));
      body.appendChild(createEl("p", "initiative-card__summary", prog.summary));
      body.appendChild(createEl("p", "initiative-card__aligns", prog.alignsWith));

      card.appendChild(media);
      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  function renderAllCommitments() {
    const grid = $("#allCommitmentsGrid");
    grid.innerHTML = "";
    data.initiatives.allNineCommitments.forEach((item) => {
      const box = createEl("article", "commitment-mini");
      box.appendChild(createEl("div", "commitment-mini__pillar", item.pillar));
      box.appendChild(createEl("h4", "", item.name));
      box.appendChild(createEl("p", "", item.aim));
      box.appendChild(createEl("small", "", "Aligns with: " + item.complements));
      grid.appendChild(box);
    });
  }

  function renderStories() {
    const feat = data.stories.featuredStory;
    const featEl = $("#featuredStory");
    featEl.innerHTML = "";

    const media = createEl("div", "featured-story__media");
    const img = createEl("img");
    img.src = feat.image;
    img.alt = feat.imageAlt;
    img.loading = "lazy";
    media.appendChild(img);

    const body = createEl("div", "featured-story__body");
    body.appendChild(createEl("p", "featured-story__tag", feat.tag));
    body.appendChild(createEl("h3", "featured-story__title", feat.title));
    body.appendChild(createEl("p", "featured-story__excerpt", feat.excerpt));
    body.appendChild(createEl("p", "featured-story__meta", feat.meta));

    const readBtn = createEl("button", "btn btn--outline-green", "Read Field Note");
    readBtn.type = "button";
    readBtn.style.alignSelf = "flex-start";
    readBtn.addEventListener("click", () => {
      openStoryModal({
        image: feat.image,
        imageAlt: feat.imageAlt,
        category: feat.tag,
        title: feat.title,
        body: feat.fullStory,
        meta: feat.meta
      });
    });
    body.appendChild(readBtn);

    featEl.appendChild(media);
    featEl.appendChild(body);

    const galleryEl = $("#galleryGrid");
    galleryEl.innerHTML = "";
    data.stories.galleryItems.forEach((item) => {
      const btn = createEl("button", "gallery-card");
      btn.type = "button";

      const gMedia = createEl("div", "gallery-card__media");
      const gImg = createEl("img");
      gImg.src = item.image;
      gImg.alt = item.imageAlt;
      gImg.loading = "lazy";
      gMedia.appendChild(gImg);

      const gBody = createEl("div", "gallery-card__body");
      gBody.appendChild(createEl("span", "gallery-card__cat", item.category));
      gBody.appendChild(createEl("h3", "gallery-card__title", item.title));
      gBody.appendChild(createEl("p", "gallery-card__caption", item.caption));
      gBody.appendChild(createEl("span", "gallery-card__loc", item.location));

      btn.appendChild(gMedia);
      btn.appendChild(gBody);
      btn.addEventListener("click", () => {
        openStoryModal({
          image: item.image,
          imageAlt: item.imageAlt,
          category: item.category,
          title: item.title,
          body: item.caption,
          meta: item.location
        });
      });
      galleryEl.appendChild(btn);
    });
  }

  /* ------------------------------------------------------------------------
     2. Navigation, Sticky Header, Mobile Drawer & Active Section Tracking
     ------------------------------------------------------------------------ */
  function setupNavigation() {
    const header = $("#siteHeader");
    const hero = $("#home");
    const toggle = $("#navToggle");
    const drawer = $("#mobileDrawer");
    const navLinks = $$(".nav-link");

    function updateHeaderStyle() {
      const threshold = hero ? Math.max(80, hero.offsetHeight * 0.14) : 80;
      if (window.scrollY > threshold) {
        header.classList.remove("site-header--over-hero");
        header.classList.add("site-header--scrolled");
      } else {
        header.classList.add("site-header--over-hero");
        header.classList.remove("site-header--scrolled");
      }
    }

    updateHeaderStyle();
    window.addEventListener("scroll", updateHeaderStyle, { passive: true });

    function setDrawer(open) {
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      toggle.setAttribute("aria-expanded", String(open));
      if (open) {
        header.classList.remove("site-header--over-hero");
        header.classList.add("site-header--scrolled");
      } else {
        updateHeaderStyle();
      }
    }

    toggle.addEventListener("click", () => {
      setDrawer(!drawer.classList.contains("is-open"));
    });

    $$(".mobile-nav-link", drawer).forEach((link) => {
      link.addEventListener("click", () => setDrawer(false));
    });

    // Active section highlight
    const sections = $$("main > section[id]");
    if ("IntersectionObserver" in window) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = "#" + entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === id);
            });
          });
        },
        { rootMargin: "-42% 0px -48% 0px" }
      );
      sections.forEach((sec) => sectionObserver.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     3. Interactive Controls (Filters, Directory Drawer, Modals, Forms)
     ------------------------------------------------------------------------ */
  let lastFocusedEl = null;

  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    lastFocusedEl = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = $(".modal-close", modal);
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function openStoryModal(story) {
    $("#storyModalImg").src = story.image;
    $("#storyModalImg").alt = story.imageAlt;
    $("#storyModalCategory").textContent = story.category;
    $("#storyModalTitle").textContent = story.title;
    $("#storyModalBody").textContent = story.body;
    $("#storyModalMeta").textContent = story.meta;
    openModal("storyModal");
  }

  function setupInteractions() {
    // Pillar filter tabs
    const tabs = $$(".filter-tab", $("#pillarTabs"));
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => {
          t.classList.remove("is-active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("is-active");
        tab.setAttribute("aria-selected", "true");
        renderInitiatives(tab.dataset.pillar);
      });
    });

    // All 9 Commitments expandable panel
    const dirToggle = $("#toggleAllCommitments");
    const dirPanel = $("#allCommitmentsPanel");
    const dirLabel = $("#toggleCommitmentsLabel");
    dirToggle.addEventListener("click", () => {
      const expanded = dirToggle.getAttribute("aria-expanded") === "true";
      dirToggle.setAttribute("aria-expanded", String(!expanded));
      dirPanel.hidden = expanded;
      dirLabel.textContent = expanded ? "Show all 9 +" : "Hide directory −";
    });

    // Donate Modal triggers
    $$("[data-open-donate]").forEach((btn) => {
      btn.addEventListener("click", () => {
        $("#mobileDrawer").classList.remove("is-open");
        $("#mobileDrawer").setAttribute("aria-hidden", "true");
        openModal("donateModal");
      });
    });

    $$("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });

    $$(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal("donateModal");
        closeModal("storyModal");
      }
    });

    // Contact Enquiry Form
    const enquiryForm = $("#enquiryForm");
    const enquiryStatus = $("#enquiryStatus");
    enquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#enquiryName").value.trim();
      const contact = $("#enquiryEmail").value.trim();
      const message = $("#enquiryMessage").value.trim();

      if (!name || !contact || !message) {
        enquiryStatus.hidden = false;
        enquiryStatus.textContent = "Please complete your name, contact detail, and message before sending.";
        return;
      }

      enquiryStatus.hidden = false;
      enquiryStatus.textContent =
        "Thank you, " +
        name +
        ". Your enquiry has been recorded locally for preview—connect your form endpoint or email handler in assets/js/main.js for live delivery.";
      enquiryForm.reset();
    });

    // Donate Pledge Form
    const donateForm = $("#donateForm");
    const donateStatus = $("#donateStatus");
    donateForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const donorName = $("#donorName").value.trim();
      const donorEmail = $("#donorEmail").value.trim();
      const amount = $("#donateCustomAmount").value.trim() || "your contribution";

      if (!donorName || !donorEmail) {
        donateStatus.hidden = false;
        donateStatus.textContent = "Please enter your name and email address to proceed.";
        return;
      }

      donateStatus.hidden = false;
      donateStatus.textContent =
        "Thank you, " +
        donorName +
        ". Your pledge intent (" +
        amount +
        ") is captured for preview. Replace this handler in assets/js/main.js with your live Razorpay/UPI/bank workflow.";
      donateForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     4. Subtle Scroll Reveal
     ------------------------------------------------------------------------ */
  function setupReveal() {
    const elements = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    elements.forEach((el) => observer.observe(el));
  }

  hydrateSite();
  setupNavigation();
  setupInteractions();
  setupReveal();
})();
