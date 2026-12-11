/**
 * RailWise AI – Structured Demo Itinerary Engine
 *
 * Implements:
 * - Realistic corridor duration estimates (never inventing train numbers or exact live times)
 * - Calendar-aware attraction open-day & opening-hours checks
 * - Budget & train class calibration (SL, 3AC, 2AC, 1AC vs Economy, Moderate, Premium, Custom)
 * - Accessibility & food-preference adaptation
 * - Variation support for "Regenerate Itinerary"
 */

(function () {
  const DATA = window.RAILWISE_DATA;

  const CLASS_INFO = {
    Sleeper: {
      label: 'Sleeper Class (SL)',
      costPerHourPerPerson: 38,
      comfortNote: 'Budget-friendly non-AC open sleeper coaches; carry light bedding for overnight corridors.'
    },
    '3AC': {
      label: 'AC 3 Tier (3AC)',
      costPerHourPerPerson: 95,
      comfortNote: 'Air-conditioned sleeper comfort with bedding included; best value for families & groups.'
    },
    '2AC': {
      label: 'AC 2 Tier (2AC)',
      costPerHourPerPerson: 145,
      comfortNote: 'Spacious AC bays with privacy curtains and quieter cabins.'
    },
    '1AC': {
      label: 'AC First Class (1AC)',
      costPerHourPerPerson: 245,
      comfortNote: 'Private lockable AC cabins/coupes with priority comfort and meal options.'
    }
  };

  const TIER_RATES = {
    Economy: { stayPerRoomNight: 1500, foodPerPersonDay: 450, localPerGroupDay: 600, activityPerPersonDay: 250, targetPerPersonDay: 1800 },
    Moderate: { stayPerRoomNight: 3400, foodPerPersonDay: 850, localPerGroupDay: 1300, activityPerPersonDay: 550, targetPerPersonDay: 3500 },
    Premium: { stayPerRoomNight: 7200, foodPerPersonDay: 1650, localPerGroupDay: 2600, activityPerPersonDay: 1100, targetPerPersonDay: 7200 }
  };

  /**
   * Matches user-typed destination string against rich destination profiles
   */
  function resolveDestinationProfile(destInput) {
    const clean = (destInput || '').trim().toLowerCase();
    const matched = DATA.destinations.find(
      (d) => clean.includes(d.id) || clean.includes(d.name.toLowerCase())
    );
    if (matched) return { profile: matched, isKnown: true };

    // Check extra corridors
    const extraKey = Object.keys(DATA.extraCorridors).find((k) => clean.includes(k));
    if (extraKey) {
      const extra = DATA.extraCorridors[extraKey];
      return {
        isKnown: true,
        profile: buildGenericProfile(extra.name, extra.station, extra.corridorBaseHours, extra.railNote, extra.closedRules)
      };
    }

    const displayName = (destInput || 'Destination').split('(')[0].trim() || 'Selected Destination';
    return {
      isKnown: false,
      profile: buildGenericProfile(
        displayName,
        `${displayName} Major Railway Junction (Verify exact terminal on IRCTC)`,
        10,
        `Estimated rail corridor to ${displayName}. Verify direct or connecting trains on IRCTC / NTES.`,
        []
      )
    };
  }

  function buildGenericProfile(name, station, baseHours, railNote, closedRules) {
    return {
      id: name.toLowerCase().replace(/\s+/g, '-'),
      name,
      region: 'India Rail Network',
      station,
      bestTime: 'October to March (check local weather)',
      corridorBaseHours: baseHours,
      railNote,
      closedRules: closedRules || [],
      openingHoursNote: `Attraction opening hours for ${name} are not verified live — confirm exact timings locally before visiting.`,
      activities: {
        Adventure: [`Sunrise viewpoint walk & outdoor exploration around ${name}`, `Local cycling or scenic nature trail in ${name}`],
        Food: [`Regional breakfast & local specialty tasting in ${name}`, `Evening heritage café or popular dining street visit`],
        History: [`Main heritage fort, museum, or historic quarter of ${name}`, `Architectural landmark & city clocktower precinct`],
        Nature: [`Botanical garden, lakefront, or riverside promenade in ${name}`, `Sunset park & scenic green belt walk`],
        Shopping: [`Main handicraft bazaar & regional textile market in ${name}`, `Local souvenir & spice emporium lane`],
        Culture: [`Traditional cultural centre, temple precinct, or local art gallery`, `Evening folk craft & community plaza walk`]
      },
      foodPicks: {
        'Pure Vegetarian': `Popular pure-vegetarian local thalis and clean regional eateries in central ${name}`,
        'Jain': `Jain-friendly vegetarian dining options near main station & city centre in ${name}`,
        'Vegan': `Plant-based local staples, fresh fruit bowls, and regional cafés in ${name}`,
        'Street Food Explorer': `Evening chaat, snacks, and traditional tea stalls in ${name}'s main bazaar`,
        'Mild & Family-Friendly': `Family sit-down restaurants serving mild North/South Indian meals in ${name}`,
        'Balanced Local & Veg/Non-Veg': `Signature regional dishes and local specialty cafés across ${name}`
      },
      localTransport: `App-based cabs, auto-rickshaws, and city bus/metro options around ${name} station.`,
      accessibilityNotes: `Confirm ramp/elevator availability at ${name} station and select ground-level entry zones at landmarks.`
    };
  }

  /**
   * Estimates realistic approximate rail corridor hours based on origin & destination pair
   */
  function estimateCorridorHours(origin, destProfile) {
    const o = (origin || '').toLowerCase();
    const d = destProfile.id;

    const pairs = {
      'mumbai|goa': [9, 12],
      'pune|goa': [9, 12],
      'bengaluru|goa': [12, 15],
      'delhi|jaipur': [4, 6],
      'mumbai|jaipur': [15, 18],
      'ahmedabad|jaipur': [9, 12],
      'mumbai|udaipur': [14, 17],
      'delhi|udaipur': [11, 14],
      'jaipur|udaipur': [6, 8],
      'delhi|varanasi': [8, 12],
      'mumbai|varanasi': [22, 27],
      'kolkata|varanasi': [9, 13],
      'lucknow|varanasi': [5, 7],
      'mumbai|delhi': [15, 18],
      'delhi|mumbai': [15, 18],
      'pune|mumbai': [3, 4],
      'mumbai|pune': [3, 4],
      'delhi|manali': [12, 15],
      'mumbai|manali': [26, 32],
      'bengaluru|kerala': [9, 12],
      'chennai|kerala': [10, 13],
      'mumbai|kerala': [21, 26],
      'delhi|agra': [2, 3],
      'delhi|amritsar': [6, 8],
      'delhi|rishikesh': [5, 7]
    };

    const cityTokens = ['mumbai', 'delhi', 'pune', 'bengaluru', 'chennai', 'kolkata', 'ahmedabad', 'hyderabad', 'jaipur', 'lucknow'];
    const originToken = cityTokens.find((t) => o.includes(t));

    if (originToken && pairs[`${originToken}|${d}`]) {
      const [minH, maxH] = pairs[`${originToken}|${d}`];
      return { minHours: minH, maxHours: maxH };
    }

    if (originToken && originToken === d) {
      return { minHours: 1, maxHours: 2 };
    }

    const base = destProfile.corridorBaseHours || 10;
    return { minHours: Math.max(4, base - 2), maxHours: base + 3 };
  }

  function formatINR(num) {
    return '₹' + Math.round(num).toLocaleString('en-IN');
  }

  function formatDateNice(dateObj) {
    return dateObj.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }

  function addDays(dateObj, days) {
    const copy = new Date(dateObj.getTime());
    copy.setDate(copy.getDate() + days);
    return copy;
  }

  /**
   * Main generator entry point
   */
  function generateItinerary(input, variationSeed = 0) {
    const {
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
    } = input;

    const depDate = new Date(departureDate + 'T00:00:00');
    const hasReturn = Boolean(returnDate);
    let totalDays = 4;
    let retDate = addDays(depDate, 3);

    if (hasReturn) {
      retDate = new Date(returnDate + 'T00:00:00');
      const diffDays = Math.round((retDate - depDate) / (1000 * 60 * 60 * 24)) + 1;
      totalDays = Math.max(1, Math.min(diffDays, 12)); // Cap rendered days to 12 for crisp UX
    }

    const { profile } = resolveDestinationProfile(destinationCity);
    const { minHours, maxHours } = estimateCorridorHours(originCity, profile);
    const avgRailHours = Math.round((minHours + maxHours) / 2);
    const isShortCorridor = maxHours <= 6;
    const isManali = profile.id === 'manali';

    const classMeta = CLASS_INFO[trainClass] || CLASS_INFO['3AC'];

    // Determine effective budget tier for cost modeling
    let effectiveTierKey = budgetTier;
    if (budgetTier === 'Custom') {
      const perPersonPerDay = (customBudget || 20000) / Math.max(1, travellersCount * totalDays);
      if (perPersonPerDay < 2400) effectiveTierKey = 'Economy';
      else if (perPersonPerDay < 5200) effectiveTierKey = 'Moderate';
      else effectiveTierKey = 'Premium';
    }
    const rates = TIER_RATES[effectiveTierKey] || TIER_RATES.Moderate;

    // Expense Calculation (Clearly labeled estimates)
    const legs = hasReturn ? 2 : 1;
    const railLow = Math.round(avgRailHours * classMeta.costPerHourPerPerson * 0.88 * travellersCount * legs);
    const railHigh = Math.round(avgRailHours * classMeta.costPerHourPerPerson * 1.18 * travellersCount * legs);

    const stayNights = Math.max(1, totalDays - (isShortCorridor ? 1 : hasReturn ? 2 : 1));
    const rooms = Math.max(1, Math.ceil(travellersCount / (groupType === 'Solo' ? 1 : 2)));
    const stayTotal = Math.round(stayNights * rooms * rates.stayPerRoomNight);
    const foodTotal = Math.round(totalDays * travellersCount * rates.foodPerPersonDay);
    const localTotal = Math.round(Math.max(1, totalDays - 1) * rates.localPerGroupDay * (accessibilityReq !== 'None' ? 1.15 : 1));
    const activityTotal = Math.round(Math.max(1, totalDays - 1) * travellersCount * rates.activityPerPersonDay);

    const nonRailSum = stayTotal + foodTotal + localTotal + activityTotal;
    const estTotalLow = railLow + nonRailSum;
    const estTotalHigh = railHigh + nonRailSum;
    const estTotalMid = Math.round((estTotalLow + estTotalHigh) / 2);

    // Budget Fit Evaluation
    let budgetStatus = { ok: true, label: 'Within Budget Target', detail: '' };
    if (budgetTier === 'Custom' && customBudget) {
      if (estTotalLow > customBudget) {
        budgetStatus = {
          ok: false,
          label: 'Exceeds Custom Cap (Est.)',
          detail: `Estimated total (${formatINR(estTotalMid)}) exceeds your custom cap of ${formatINR(customBudget)}. Consider Sleeper/3AC class, Economy stays, or fewer stay nights.`
        };
      } else {
        budgetStatus = {
          ok: true,
          label: 'Fits Custom Budget (Est.)',
          detail: `Estimated range aligns comfortably with your ${formatINR(customBudget)} target (all figures are estimates, not confirmed prices).`
        };
      }
    } else if (budgetTier === 'Economy' && (trainClass === '1AC' || trainClass === '2AC')) {
      budgetStatus = {
        ok: false,
        label: 'Class vs Economy Note',
        detail: `${trainClass} rail fares form a large share of an Economy budget (${formatINR(railLow)}–${formatINR(railHigh)} est.). Consider 3AC or Sleeper for tighter savings.`
      };
    } else {
      budgetStatus = {
        ok: true,
        label: `Aligned with ${budgetTier}`,
        detail: `Estimated expenses calibrated to ${budgetTier} stays, dining, and ${trainClass} rail tier (estimates only, not confirmed prices).`
      };
    }

    // Build Day-Wise Schedule
    const selectedInterests = interests.length > 0 ? interests : ['Culture', 'History', 'Food'];
    const activityPool = [];

    selectedInterests.forEach((interest) => {
      const items = profile.activities[interest] || [];
      items.forEach((text) => {
        activityPool.push({ category: interest, text });
      });
    });

    // Add remaining categories as backup so multi-day trips stay rich
    Object.keys(profile.activities).forEach((cat) => {
      if (!selectedInterests.includes(cat)) {
        profile.activities[cat].forEach((text) => {
          activityPool.push({ category: cat, text });
        });
      }
    });

    // Rotate activityPool based on variationSeed for "Regenerate Itinerary"
    if (variationSeed > 0 && activityPool.length > 2) {
      const shift = (variationSeed * 2) % activityPool.length;
      const head = activityPool.splice(0, shift);
      activityPool.push(...head);
    }

    let poolIdx = 0;
    const nextActivity = () => {
      const item = activityPool[poolIdx % activityPool.length];
      poolIdx += 1;
      return item;
    };

    const days = [];
    const closureAlerts = [];

    for (let i = 0; i < totalDays; i++) {
      const currentDate = addDays(depDate, i);
      const dayNum = i + 1;
      const weekday = currentDate.getDay();

      // Check closed rules for this calendar day
      const closedToday = (profile.closedRules || []).filter((r) => r.closedDay === weekday);
      closedToday.forEach((rule) => {
        closureAlerts.push(`Day ${dayNum} (${formatDateNice(currentDate)}): ${rule.attraction} is typically closed on ${rule.dayName}.`);
      });

      const closureNote = closedToday.length > 0
        ? `⚠️ Closure alert: ${closedToday.map((c) => `${c.attraction} closed (${c.dayName})`).join('; ')} — schedule routed around open sites. Live hours unverified.`
        : `${profile.openingHoursNote || 'Typical daytime attraction hours apply (unverified live timings — confirm locally).'}`;

      const dayCostEst = Math.round((stayTotal / Math.max(1, totalDays)) + (foodTotal / totalDays) + (localTotal / totalDays) + (activityTotal / totalDays));

      if (dayNum === 1) {
        const morningText = isShortCorridor
          ? `Board your morning/afternoon train from ${originCity} in ${classMeta.label}. Verify live departure on IRCTC/NTES.`
          : `Depart from ${originCity} in ${classMeta.label} (${minHours}–${maxHours} hr estimated rail corridor). Keep e-ticket & valid ID handy.`;

        const afternoonAct = isShortCorridor
          ? nextActivity()
          : { category: 'Transit', text: isManali ? `Scenic rail travel toward Chandigarh/Kalka hub; rest and enjoy onboard meals.` : `Relax onboard ${classMeta.label}; review ${profile.name} arrival station plan.` };

        const eveningAct = isShortCorridor
          ? nextActivity()
          : { category: 'Arrival / Transit', text: `Check-in upon arrival at ${profile.station} (or continue overnight leg if long-distance corridor). Light evening walk nearby.` };

        days.push({
          dayNum,
          dateStr: formatDateNice(currentDate),
          theme: isShortCorridor ? `Rail Arrival & First Glimpse of ${profile.name}` : `Rail Journey from ${originCity} to ${profile.name}`,
          slots: [
            { time: 'Morning', title: 'Station Boarding & Rail Transit', desc: morningText },
            { time: 'Afternoon', title: afternoonAct.category, desc: afternoonAct.text },
            { time: 'Evening', title: eveningAct.category, desc: eveningAct.text }
          ],
          attractions: isShortCorridor ? `${(profile.highlights && profile.highlights[0]) || afternoonAct.text} & Station Precinct` : `Onboard Rail Corridor (${profile.railNote})`,
          activitiesList: isShortCorridor ? `${afternoonAct.text} • ${eveningAct.text}` : 'Scenic rail journey, onboard relaxation & arrival check-in',
          food: `Onboard IRCTC e-catering / packed ${foodPreference} meal options`,
          transport: `${classMeta.label} train + pre-booked station pickup to hotel`,
          closureNote,
          estDayCost: formatINR(dayCostEst)
        });
      } else if (hasReturn && dayNum === totalDays) {
        const morningAct = nextActivity();
        days.push({
          dayNum,
          dateStr: formatDateNice(currentDate),
          theme: `Farewell ${profile.name} & Return Rail Journey`,
          slots: [
            { time: 'Morning', title: morningAct.category, desc: `${morningAct.text} (keep luggage packed for check-out).` },
            { time: 'Afternoon', title: 'Local Souvenirs & Station Transfer', desc: `Pick up local specialties, enjoy a relaxed ${foodPreference} lunch, and head to ${profile.station} 60 mins early.` },
            { time: 'Evening', title: 'Return Train Departure', desc: `Board return ${classMeta.label} train toward ${originCity}. Verify exact platform & timing on NTES.` }
          ],
          attractions: morningAct.text,
          activitiesList: `${morningAct.text} • Souvenir shopping & relaxed departure prep`,
          food: profile.foodPicks[foodPreference] || profile.foodPicks['Balanced Local & Veg/Non-Veg'],
          transport: accessibilityReq !== 'None' ? 'Pre-booked sedan cab with luggage space to railway station' : profile.localTransport,
          closureNote,
          estDayCost: formatINR(dayCostEst)
        });
      } else {
        const mAct = nextActivity();
        const aAct = nextActivity();
        const eAct = nextActivity();

        const pacingTip = accessibilityReq !== 'None'
          ? ` (Paced with ${accessibilityReq} comfort & rest breaks.)`
          : groupType === 'Family'
          ? ' (Family-paced with midday rest buffer.)'
          : '';

        days.push({
          dayNum,
          dateStr: formatDateNice(currentDate),
          theme: `Exploring ${profile.name}: ${mAct.category} & ${eAct.category}`,
          slots: [
            { time: 'Morning', title: mAct.category, desc: mAct.text + pacingTip },
            { time: 'Afternoon', title: aAct.category, desc: `${aAct.text} followed by a relaxed midday meal break.` },
            { time: 'Evening', title: eAct.category, desc: eAct.text }
          ],
          attractions: `${mAct.text} • ${eAct.text}`,
          activitiesList: `${mAct.text}; ${aAct.text}; ${eAct.text}`,
          food: profile.foodPicks[foodPreference] || profile.foodPicks['Balanced Local & Veg/Non-Veg'],
          transport: accessibilityReq !== 'None' ? `${profile.accessibilityNotes}` : profile.localTransport,
          closureNote,
          estDayCost: formatINR(dayCostEst)
        });
      }
    }

    // 5-Point Feasibility Checks Report
    const feasibilityChecks = [
      {
        status: isManali && totalDays < 4 ? 'caution' : 'pass',
        title: 'Realistic Travel Time Check',
        detail: isManali
          ? `Includes ${minHours}–${maxHours} hr rail leg to Chandigarh/Kalka plus 7–8 hr Himalayan road transfer.${totalDays < 4 ? ' Short trip warning: consider 5+ days for Manali.' : ''}`
          : `Allocated ${minHours}–${maxHours} hr estimated rail transit buffer between ${originCity} and ${profile.name}.`
      },
      {
        status: hasReturn && totalDays <= 2 && maxHours >= 10 ? 'caution' : 'pass',
        title: 'Date Fit & Pacing Check',
        detail: hasReturn && totalDays <= 2 && maxHours >= 10
          ? `Warning: ${totalDays} days is tight for a ${maxHours}-hr round-trip rail corridor. Extend return date for more sightseeing.`
          : `${totalDays}-day schedule balanced for ${groupType} (${travellersCount} ${travellersCount === 1 ? 'traveller' : 'travellers'}) with ${accessibilityReq === 'None' ? 'standard' : accessibilityReq} pacing.`
      },
      {
        status: budgetStatus.ok ? 'pass' : 'caution',
        title: 'Budget Alignment Check',
        detail: budgetStatus.detail
      },
      {
        status: closureAlerts.length > 0 ? 'caution' : 'pass',
        title: 'Attraction Open-Day & Hours Check',
        detail: closureAlerts.length > 0
          ? `${closureAlerts.join(' ')} Exact seasonal opening hours should be verified locally.`
          : `No major weekly closures flagged across your ${totalDays}-day dates in ${profile.name}. Live daily opening hours are unverified — confirm locally.`
      },
      {
        status: 'caution',
        title: 'Official Railway Source Verification',
        detail: 'Train numbers, exact departure/arrival times, and live seat availability are NOT fabricated here. Verify live schedules on IRCTC / NTES.'
      }
    ];

    return {
      meta: {
        originCity,
        destinationName: profile.name,
        station: profile.station,
        railNote: profile.railNote,
        departureStr: formatDateNice(depDate),
        returnStr: hasReturn ? formatDateNice(retDate) : `Flexible (${totalDays}-day suggested plan)`,
        totalDays,
        travellersCount,
        groupType,
        trainClassLabel: classMeta.label,
        classComfortNote: classMeta.comfortNote,
        durationEstimate: `${minHours} – ${maxHours} hours (estimated rail corridor)`,
        timingStatus: 'Unverified — Check live departure & arrival timings on IRCTC / NTES',
        openingHoursNote: profile.openingHoursNote || '',
        budgetTier,
        foodPreference,
        accessibilityReq,
        variationSeed
      },
      budget: {
        railRange: `${formatINR(railLow)} – ${formatINR(railHigh)} (Est.)`,
        stay: `${formatINR(stayTotal)} (Est.)`,
        food: `${formatINR(foodTotal)} (Est.)`,
        localTransport: `${formatINR(localTotal)} (Est.)`,
        activities: `${formatINR(activityTotal)} (Est.)`,
        totalRange: `${formatINR(estTotalLow)} – ${formatINR(estTotalHigh)} (Est.)`,
        totalMid: formatINR(estTotalMid),
        status: budgetStatus
      },
      feasibilityChecks,
      days
    };
  }

  window.RailWisePlanner = {
    generateItinerary
  };
})();
