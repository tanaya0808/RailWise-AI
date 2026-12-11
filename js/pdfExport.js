/**
 * RailWise AI – Client-Side PDF Generator
 *
 * Builds a clean, multi-page PDF 1.4 document directly in JavaScript
 * with zero external dependencies or paid APIs, so "Download Itinerary as PDF"
 * works reliably online and offline.
 */

(function () {
  function sanitizePdfText(str) {
    return String(str || '')
      .replace(/₹/g, 'INR ')
      .replace(/[•–—]/g, '-')
      .replace(/[^\x20-\x7E]/g, ' ')
      .replace(/\\/g, '\\\\')
      .replace(/\(/g, '\\(')
      .replace(/\)/g, '\\)');
  }

  function wrapLines(text, maxChars) {
    const words = sanitizePdfText(text).split(/\s+/).filter(Boolean);
    const lines = [];
    let current = '';
    words.forEach((word) => {
      if ((current + ' ' + word).trim().length > maxChars) {
        if (current) lines.push(current);
        current = word;
      } else {
        current = (current + ' ' + word).trim();
      }
    });
    if (current) lines.push(current);
    return lines.length ? lines : [''];
  }

  function buildPdfBlob(itinerary) {
    const pages = [];
    let ops = [];
    let y = 760;

    const pushPage = () => {
      pages.push(ops.join('\n'));
      ops = [];
      y = 760;
    };

    const ensureSpace = (needed) => {
      if (y - needed < 56) {
        pushPage();
      }
    };

    const drawText = (text, x, fontSize, bold = false, color = '0.06 0.16 0.29') => {
      const font = bold ? '/F2' : '/F1';
      ops.push(`BT ${font} ${fontSize} Tf ${color} rg 1 0 0 1 ${x} ${y} Tm (${sanitizePdfText(text)}) Tj ET`);
    };

    const addWrappedBlock = (text, x, maxChars, fontSize = 10, leading = 14, bold = false, color = '0.18 0.23 0.30') => {
      const lines = wrapLines(text, maxChars);
      lines.forEach((line) => {
        ensureSpace(leading);
        drawText(line, x, fontSize, bold, color);
        y -= leading;
      });
    };

    // Header Banner
    ops.push('0.06 0.16 0.29 rg 40 730 515 62 re f');
    ops.push('BT /F2 17 Tf 1 1 1 rg 1 0 0 1 56 766 Tm (RailWise AI - Smart Travel Planner Itinerary) Tj ET');
    ops.push('BT /F1 10 Tf 0.78 0.91 0.99 rg 1 0 0 1 56 746 Tm (Estimated Rail Journey Plan | Verify Live Schedules & Fares on IRCTC / NTES) Tj ET');
    y = 708;

    const m = itinerary.meta;
    addWrappedBlock(`Route: ${m.originCity} -> ${m.destinationName} (${m.station})`, 44, 82, 11, 16, true, '0.06 0.16 0.29');
    addWrappedBlock(`Dates: ${m.departureStr} to ${m.returnStr} | Duration: ${m.totalDays} Days`, 44, 86, 10, 14);
    addWrappedBlock(`Group: ${m.groupType} (${m.travellersCount} Traveller/s) | Class: ${m.trainClassLabel} | Budget: ${m.budgetTier}`, 44, 86, 10, 14);
    addWrappedBlock(`Estimated Rail Duration: ${m.durationEstimate}`, 44, 86, 10, 14);
    addWrappedBlock(`Departure/Arrival Timings: ${m.timingStatus}`, 44, 86, 10, 15, true, '0.57 0.25 0.05');

    y -= 6;
    ops.push('0.88 0.91 0.94 RG 1 w 44 ' + y + ' m 555 ' + y + ' l S');
    y -= 18;

    // Budget Summary
    const b = itinerary.budget;
    addWrappedBlock(`Estimated Trip Budget Summary (${b.status.label})`, 44, 82, 12, 17, true, '0.06 0.16 0.29');
    addWrappedBlock(`- Rail Fare Estimate: ${b.railRange}`, 52, 82, 10, 14);
    addWrappedBlock(`- Stay Estimate: ${b.stay} | Food: ${b.food} | Local Transit: ${b.localTransport} | Activities: ${b.activities}`, 52, 82, 10, 14);
    addWrappedBlock(`- Total Estimated Budget Range: ${b.totalRange} (Midpoint: ${b.totalMid})`, 52, 82, 10, 16, true);

    y -= 6;
    ops.push('0.88 0.91 0.94 RG 1 w 44 ' + y + ' m 555 ' + y + ' l S');
    y -= 18;

    // Day-Wise Plan
    addWrappedBlock('Day-Wise Travel Itinerary', 44, 82, 12, 18, true, '0.06 0.16 0.29');
    itinerary.days.forEach((day) => {
      ensureSpace(95);
      addWrappedBlock(`Day ${day.dayNum} (${day.dateStr}) - ${day.theme} | Est. Day Spend: ${day.estDayCost}`, 44, 80, 11, 16, true, '0.01 0.52 0.78');
      day.slots.forEach((slot) => {
        addWrappedBlock(`  ${slot.time} (${slot.title}): ${slot.desc}`, 50, 82, 9.5, 13);
      });
      addWrappedBlock(`  Food (${m.foodPreference}): ${day.food}`, 50, 82, 9.5, 13);
      addWrappedBlock(`  Local Transport: ${day.transport}`, 50, 82, 9.5, 13);
      addWrappedBlock(`  Check: ${day.closureNote}`, 50, 82, 9, 13, false, '0.35 0.42 0.50');
      y -= 8;
    });

    // Disclaimer footer
    ensureSpace(50);
    y -= 6;
    ops.push('0.88 0.91 0.94 RG 1 w 44 ' + y + ' m 555 ' + y + ' l S');
    y -= 16;
    addWrappedBlock(
      'DISCLAIMER: RailWise AI provides structured planning estimates for demonstration only. It does not invent live train numbers, schedules, seat availability, or confirmed IRCTC ticket prices. Verify all timings and fares on IRCTC (irctc.co.in) or Indian Railways NTES before booking.',
      44,
      86,
      9,
      13,
      true,
      '0.57 0.25 0.05'
    );

    pushPage();

    // Assemble PDF 1.4 objects
    const objects = [];
    const pageObjIds = [];
    const fontRegularId = 3;
    const fontBoldId = 4;
    let nextId = 5;

    pages.forEach((contentStream) => {
      const contentId = nextId++;
      const pageId = nextId++;
      pageObjIds.push(pageId);

      objects.push({
        id: contentId,
        body: `<< /Length ${contentStream.length} >>\nstream\n${contentStream}\nendstream`
      });
      objects.push({
        id: pageId,
        body: `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 ${fontRegularId} 0 R /F2 ${fontBoldId} 0 R >> >> /Contents ${contentId} 0 R >>`
      });
    });

    const baseObjects = [
      { id: 1, body: '<< /Type /Catalog /Pages 2 0 R >>' },
      { id: 2, body: `<< /Type /Pages /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageObjIds.length} >>` },
      { id: fontRegularId, body: '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>' },
      { id: fontBoldId, body: '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>' }
    ];

    const allObjects = [...baseObjects, ...objects].sort((a, b) => a.id - b.id);
    let pdf = '%PDF-1.4\n';
    const offsets = [0];

    allObjects.forEach((obj) => {
      offsets[obj.id] = pdf.length;
      pdf += `${obj.id} 0 obj\n${obj.body}\nendobj\n`;
    });

    const xrefStart = pdf.length;
    pdf += `xref\n0 ${allObjects.length + 1}\n0000000000 65535 f \n`;
    for (let i = 1; i <= allObjects.length; i++) {
      pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
    }
    pdf += `trailer\n<< /Size ${allObjects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

    return new Blob([pdf], { type: 'application/pdf' });
  }

  function downloadItineraryPdf(itinerary) {
    const blob = buildPdfBlob(itinerary);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safeDest = (itinerary.meta.destinationName || 'Trip').replace(/[^a-z0-9]+/gi, '-');
    a.href = url;
    a.download = `RailWise-AI-${safeDest}-Itinerary.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  window.RailWisePdf = {
    downloadItineraryPdf
  };
})();
