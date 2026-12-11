/**
 * RailWise AI – UI Controller & Interactive Wiring
 */

(function () {
  const DATA = window.RAILWISE_DATA;
  const Planner = window.RailWisePlanner;
  const PdfExporter = window.RailWisePdf;

  // DOM Elements
  const navbar = document.getElementById('navbar');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navLinks = document.getElementById('navLinks');
  const navItems = document.querySelectorAll('.nav-link');

  const form = document.getElementById('tripPlannerForm');
  const originInput = document.getElementById('originCity');
  const destInput = document.getElementById('destinationCity');
  const depDateInput = document.getElementById('departureDate');
  const retDateInput = document.getElementById('returnDate');
  const travellersInput = document.getElementById('travellersCount');
  const groupTypeSelect = document.getElementById('groupType');
  const trainClassSelect = document.getElementById('trainClass');
  const budgetRadios = document.querySelectorAll('input[name="budgetTier"]');
  const customBudgetGroup = document.getElementById('customBudgetGroup');
  const customBudgetInput = document.getElementById('customBudget');
  const foodSelect = document.getElementById('foodPreference');
  const accessSelect = document.getElementById('accessibilityReq');
  const formErrorBox = document.getElementById('formErrorBox');
  const resetFormBtn = document.getElementById('resetFormBtn');

  const loadingOverlay = document.getElementById('loadingOverlay');
  const loadingStepText = document.getElementById('loadingStepText');
  const loadingProgressBar = document.getElementById('loadingProgressBar');

  const itineraryOutput = document.getElementById('itineraryOutput');
  const itineraryHeadline = document.getElementById('itineraryHeadline');
  const itinerarySubline = document.getElementById('itinerarySubline');
  const railJourneyDetails = document.getElementById('railJourneyDetails');
  const budgetBreakdownDetails = document.getElementById('budgetBreakdownDetails');
  const budgetFitBadge = document.getElementById('budgetFitBadge');
  const feasibilityReportList = document.getElementById('feasibilityReportList');
  const dayWiseContainer = document.getElementById('dayWiseContainer');

  const modifyPrefBtn = document.getElementById('modifyPrefBtn');
  const regenerateBtn = document.getElementById('regenerateBtn');
  const downloadPdfBtn = document.getElementById('downloadPdfBtn');
  const startNewTripBtn = document.getElementById('startNewTripBtn');
  const navPlanBtn = document.getElementById('navPlanBtn');
  const heroStartBtn = document.getElementById('heroStartBtn');

  const destinationsGrid = document.getElementById('destinationsGrid');
  const modal = document.getElementById('destinationModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const modalCloseSecondary = document.getElementById('modalCloseSecondary');
  const modalPlanTripBtn = document.getElementById('modalPlanTripBtn');

  const toastEl = document.getElementById('toast');

  let lastInputPayload = null;
  let lastGeneratedItinerary = null;
  let variationSeed = 0;
  let activeModalDestination = null;
  let loadingTimer = null;

  /* ----------------------------------------------------------
     Initialisation & Default Dates
  ---------------------------------------------------------- */
  function setDefaultDates() {
    const today = new Date();
    const dep = new Date(today.getTime());
    dep.setDate(dep.getDate() + 14);
    const ret = new Date(dep.getTime());
    ret.setDate(ret.getDate() + 3);

    const toISO = (d) => d.toISOString().split('T')[0];
    depDateInput.min = toISO(today);
    retDateInput.min = toISO(today);
    depDateInput.value = toISO(dep);
    retDateInput.value = toISO(ret);
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.remove('hidden');
    clearTimeout(toastEl._hideTimer);
    toastEl._hideTimer = setTimeout(() => {
      toastEl.classList.add('hidden');
    }, 3200);
  }

  /* ----------------------------------------------------------
     Navigation & Mobile Menu
  ---------------------------------------------------------- */
  hamburgerBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburgerBtn.classList.toggle('open', isOpen);
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburgerBtn.classList.remove('open');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
    });
  });

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 12);

    // Highlight active section in navbar
    const sections = ['home', 'planner', 'explore', 'about'];
    let current = 'home';
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 130) {
        current = id;
      }
    });
    navItems.forEach((item) => {
      const href = item.getAttribute('href');
      item.classList.toggle('active', href === `#${current}`);
    });
  });

  [navPlanBtn, heroStartBtn].forEach((btn) => {
    if (!btn) return;
    btn.addEventListener('click', () => {
      setTimeout(() => originInput.focus(), 450);
    });
  });

  /* ----------------------------------------------------------
     Form Controls (Budget toggle, Date sync, Validation, Reset)
  ---------------------------------------------------------- */
  budgetRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
      const isCustom = radio.value === 'Custom' && radio.checked;
      customBudgetGroup.classList.toggle('hidden', !isCustom);
      if (isCustom) {
        customBudgetInput.focus();
      }
    });
  });

  depDateInput.addEventListener('change', () => {
    if (depDateInput.value) {
      retDateInput.min = depDateInput.value;
      if (retDateInput.value && retDateInput.value < depDateInput.value) {
        retDateInput.value = '';
      }
    }
  });

  function showFormError(msg) {
    formErrorBox.textContent = msg;
    formErrorBox.classList.remove('hidden');
  }

  function clearFormError() {
    formErrorBox.textContent = '';
    formErrorBox.classList.add('hidden');
  }

  function collectFormInput() {
    const originCity = originInput.value.trim();
    const destinationCity = destInput.value.trim();
    const departureDate = depDateInput.value;
    const returnDate = retDateInput.value;
    const travellersCount = parseInt(travellersInput.value, 10);
    const groupType = groupTypeSelect.value;
    const trainClass = trainClassSelect.value;
    const budgetTier = document.querySelector('input[name="budgetTier"]:checked')?.value || 'Moderate';
    const customBudget = parseInt(customBudgetInput.value, 10) || 0;
    const interests = Array.from(document.querySelectorAll('input[name="interests"]:checked')).map((c) => c.value);
    const foodPreference = foodSelect.value;
    const accessibilityReq = accessSelect.value;

    if (!originCity) {
      showFormError('Please enter a starting city or railway station.');
      originInput.focus();
      return null;
    }
    if (!destinationCity) {
      showFormError('Please enter a destination city or station.');
      destInput.focus();
      return null;
    }
    if (!departureDate) {
      showFormError('Please choose a departure date.');
      depDateInput.focus();
      return null;
    }
    if (returnDate && returnDate < departureDate) {
      showFormError('Return date cannot be earlier than the departure date.');
      retDateInput.focus();
      return null;
    }
    if (!travellersCount || travellersCount < 1) {
      showFormError('Please enter at least 1 traveller.');
      travellersInput.focus();
      return null;
    }
    if (budgetTier === 'Custom' && customBudget < 2000) {
      showFormError('Please enter a custom total budget of at least ₹2,000.');
      customBudgetInput.focus();
      return null;
    }

    clearFormError();
    return {
      originCity,
      destinationCity,
      departureDate,
      returnDate,
      travellersCount,
      groupType,
      budgetTier,
      customBudget,
      trainClass,
      interests,
      foodPreference,
      accessibilityReq
    };
  }

  /* ----------------------------------------------------------
     Loading Animation + Itinerary Rendering
  ---------------------------------------------------------- */
  function runGenerationWithLoader(payload, seed) {
    clearInterval(loadingTimer);
    itineraryOutput.classList.add('hidden');
    loadingOverlay.classList.remove('hidden');
    loadingOverlay.scrollIntoView({ behavior: 'smooth', block: 'center' });

    const steps = [
      { pct: 24, text: 'Checking rail corridor & realistic transit duration...' },
      { pct: 52, text: 'Evaluating attraction open days against travel dates...' },
      { pct: 78, text: 'Calibrating train class, budget & food preferences...' },
      { pct: 100, text: 'Finalising verified-source guardrails & day-wise plan...' }
    ];

    let idx = 0;
    loadingProgressBar.style.width = '12%';
    loadingStepText.textContent = steps[0].text;

    loadingTimer = setInterval(() => {
      if (idx < steps.length) {
        loadingProgressBar.style.width = steps[idx].pct + '%';
        loadingStepText.textContent = steps[idx].text;
        idx += 1;
      } else {
        clearInterval(loadingTimer);
        const itinerary = Planner.generateItinerary(payload, seed);
        lastGeneratedItinerary = itinerary;
        renderItinerary(itinerary);
        loadingOverlay.classList.add('hidden');
        itineraryOutput.classList.remove('hidden');
        itineraryOutput.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 340);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderItinerary(data) {
    const m = data.meta;
    const b = data.budget;

    itineraryHeadline.textContent = `${m.originCity} → ${m.destinationName} (${m.totalDays}-Day Rail Plan)`;
    itinerarySubline.textContent = `${m.departureStr} to ${m.returnStr} • ${m.groupType} (${m.travellersCount} ${m.travellersCount === 1 ? 'Traveller' : 'Travellers'}) • ${m.trainClassLabel}`;

    railJourneyDetails.innerHTML = `
      <div class="kv-list">
        <div class="kv-row">
          <span class="kv-label">Origin → Destination</span>
          <span class="kv-val">${escapeHtml(m.originCity)} → ${escapeHtml(m.destinationName)}</span>
        </div>
        <div class="kv-row">
          <span class="kv-label">Destination Railhead</span>
          <span class="kv-val">${escapeHtml(m.station)}</span>
        </div>
        <div class="kv-row">
          <span class="kv-label">Preferred Train Class</span>
          <span class="kv-val">${escapeHtml(m.trainClassLabel)}</span>
        </div>
        <div class="kv-row">
          <span class="kv-label">Estimated Rail Duration</span>
          <span class="kv-val">${escapeHtml(m.durationEstimate)}</span>
        </div>
        <div class="kv-row">
          <span class="kv-label">Departure &amp; Arrival Times</span>
          <span class="kv-val" style="color:#92400e;">${escapeHtml(m.timingStatus)}</span>
        </div>
        <div class="kv-row">
          <span class="kv-label">Corridor &amp; Class Note</span>
          <span class="kv-val" style="font-weight:500;">${escapeHtml(m.railNote)}</span>
        </div>
      </div>
    `;

    budgetFitBadge.textContent = b.status.label;
    budgetFitBadge.className = `fit-badge ${b.status.ok ? 'ok' : 'warn'}`;

    budgetBreakdownDetails.innerHTML = `
      <div class="kv-list">
        <div class="kv-row">
          <span class="kv-label">Estimated Train Expenses (${escapeHtml(m.trainClassLabel)})</span>
          <span class="kv-val">${escapeHtml(b.railRange)}</span>
        </div>
        <div class="kv-row">
          <span class="kv-label">Accommodation (Est.)</span>
          <span class="kv-val">${escapeHtml(b.stay)}</span>
        </div>
        <div class="kv-row">
          <span class="kv-label">Food (${escapeHtml(m.foodPreference)})</span>
          <span class="kv-val">${escapeHtml(b.food)}</span>
        </div>
        <div class="kv-row">
          <span class="kv-label">Local Transportation</span>
          <span class="kv-val">${escapeHtml(b.localTransport)}</span>
        </div>
        <div class="kv-row">
          <span class="kv-label">Activities &amp; Sightseeing</span>
          <span class="kv-val">${escapeHtml(b.activities)}</span>
        </div>
      </div>
      <div class="total-budget-box">
        <div>
          <span>Total Estimated Trip Cost</span>
          <small class="estimate-sublabel">Planning estimate only &bull; Not confirmed booking prices</small>
        </div>
        <strong>${escapeHtml(b.totalRange)}</strong>
      </div>
    `;

    feasibilityReportList.innerHTML = data.feasibilityChecks
      .map(
        (chk) => `
      <div class="feas-pill ${chk.status}">
        <span>${chk.status === 'pass' ? '✅' : '⚠️'}</span>
        <div>
          <strong>${escapeHtml(chk.title)}:</strong> ${escapeHtml(chk.detail)}
        </div>
      </div>
    `
      )
      .join('');

    dayWiseContainer.innerHTML = data.days
      .map(
        (day) => `
      <article class="card day-card">
        <div class="day-card-header">
          <div class="day-title-group">
            <span class="day-number-badge">Day ${day.dayNum}</span>
            <h3>${escapeHtml(day.theme)}</h3>
          </div>
          <span class="day-date-badge">${escapeHtml(day.dateStr)} &bull; Est. ${escapeHtml(day.estDayCost)}</span>
        </div>
        <div class="day-slots">
          ${day.slots
            .map(
              (slot) => `
            <div class="slot-box">
              <div class="slot-time">${escapeHtml(slot.time)}</div>
              <h4>${escapeHtml(slot.title)}</h4>
              <p>${escapeHtml(slot.desc)}</p>
            </div>
          `
            )
            .join('')}
        </div>
        <div class="day-meta-strip">
          <div class="day-meta-item">
            <strong>🏛️ Tourist Attractions</strong>
            <span>${escapeHtml(day.attractions)}</span>
          </div>
          <div class="day-meta-item">
            <strong>🎯 Recommended Activities</strong>
            <span>${escapeHtml(day.activitiesList || day.attractions)}</span>
          </div>
          <div class="day-meta-item">
            <strong>🍽️ Food Recommendations</strong>
            <span>${escapeHtml(day.food)}</span>
          </div>
          <div class="day-meta-item">
            <strong>🚕 Local Transportation</strong>
            <span>${escapeHtml(day.transport)}</span>
          </div>
        </div>
        <p class="day-hours-note">
          <strong>Opening Hours &amp; Open-Day Check:</strong> ${escapeHtml(day.closureNote)}
        </p>
      </article>
    `
      )
      .join('');
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const payload = collectFormInput();
    if (!payload) return;
    lastInputPayload = payload;
    variationSeed = 0;
    runGenerationWithLoader(payload, variationSeed);
  });

  regenerateBtn.addEventListener('click', () => {
    if (!lastInputPayload) return;
    variationSeed += 1;
    runGenerationWithLoader(lastInputPayload, variationSeed);
    showToast('Regenerating itinerary with a fresh activity sequence...');
  });

  modifyPrefBtn.addEventListener('click', () => {
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => originInput.focus(), 450);
  });

  downloadPdfBtn.addEventListener('click', () => {
    if (!lastGeneratedItinerary) return;
    PdfExporter.downloadItineraryPdf(lastGeneratedItinerary);
    showToast('Downloaded RailWise AI Itinerary PDF!');
  });

  function resetPlannerState(toastMessage) {
    form.reset();
    setDefaultDates();
    customBudgetGroup.classList.add('hidden');
    clearFormError();
    clearInterval(loadingTimer);
    loadingOverlay.classList.add('hidden');
    itineraryOutput.classList.add('hidden');
    lastInputPayload = null;
    lastGeneratedItinerary = null;
    variationSeed = 0;
    showToast(toastMessage);
  }

  resetFormBtn.addEventListener('click', () => {
    resetPlannerState('Trip preferences reset.');
  });

  startNewTripBtn.addEventListener('click', () => {
    resetPlannerState('Ready to plan a new trip!');
    document.getElementById('planner').scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => originInput.focus(), 450);
  });

  /* ----------------------------------------------------------
     Explore India Grid & Destination Modal
  ---------------------------------------------------------- */
  function renderDestinations() {
    destinationsGrid.innerHTML = DATA.destinations
      .map(
        (dest) => `
      <article class="dest-card">
        <div class="dest-img-wrap">
          <img src="${escapeHtml(dest.image)}" alt="${escapeHtml(dest.name)} travel view" />
          <span class="dest-region">${escapeHtml(dest.region)}</span>
        </div>
        <div class="dest-body">
          <h3>${escapeHtml(dest.name)}</h3>
          <div class="dest-station">🚉 ${escapeHtml(dest.station)}</div>
          <p>${escapeHtml(dest.description)}</p>
          <div class="dest-attractions">
            <strong>Popular Attractions:</strong>
            <ul>
              ${dest.highlights.slice(0, 3).map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
            </ul>
          </div>
          <button type="button" class="btn btn-secondary explore-dest-btn" data-dest-id="${escapeHtml(dest.id)}">
            Explore ${escapeHtml(dest.name)}
          </button>
        </div>
      </article>
    `
      )
      .join('');

    destinationsGrid.querySelectorAll('.explore-dest-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dest = DATA.destinations.find((d) => d.id === btn.dataset.destId);
        if (dest) openDestinationModal(dest);
      });
    });
  }

  function openDestinationModal(dest) {
    activeModalDestination = dest;
    document.getElementById('modalImage').src = dest.image;
    document.getElementById('modalImage').alt = `${dest.name} scenic travel photo`;
    document.getElementById('modalRegionBadge').textContent = dest.region;
    document.getElementById('modalTitle').textContent = `${dest.name} by Train`;
    document.getElementById('modalDescription').textContent = dest.description;
    document.getElementById('modalStation').textContent = dest.station;
    document.getElementById('modalBestTime').textContent = dest.bestTime;
    document.getElementById('modalHighlightsList').innerHTML = dest.highlights
      .map((h) => `<li>${escapeHtml(h)}</li>`)
      .join('');
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeDestinationModal() {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  closeModalBtn.addEventListener('click', closeDestinationModal);
  modalCloseSecondary.addEventListener('click', closeDestinationModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeDestinationModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeDestinationModal();
    }
  });

  modalPlanTripBtn.addEventListener('click', () => {
    if (!activeModalDestination) return;
    destInput.value = activeModalDestination.plannerValue || activeModalDestination.name;
    if (!originInput.value.trim()) {
      originInput.value = 'Mumbai (CSMT / Mumbai Central)';
    }
    closeDestinationModal();
    document.getElementById('planner').scrollIntoView({ behavior: 'smooth', block: 'start' });
    showToast(`Selected ${activeModalDestination.name} in Trip Planner!`);
  });

  /* ----------------------------------------------------------
     Initialize App
  ---------------------------------------------------------- */
  setDefaultDates();
  renderDestinations();
})();
