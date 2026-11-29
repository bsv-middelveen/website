// Menu op kleine schermen
(() => {
  const knop = document.querySelector(".kop__menuknop");
  const menu = document.getElementById("hoofdmenu");
  if (!knop || !menu) return;
  knop.addEventListener("click", () => {
    const open = knop.getAttribute("aria-expanded") === "true";
    knop.setAttribute("aria-expanded", String(!open));
    menu.classList.toggle("is-open", !open);
  });
})();

// Agenda: verberg activiteiten die geweest zijn (de site wordt niet elke dag opnieuw gebouwd)
(() => {
  const vandaag = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Amsterdam" }).format(new Date());
  document.querySelectorAll(".activiteiten").forEach((lijst) => {
    const max = Number(lijst.dataset.max) || Infinity;
    let zichtbaar = 0;
    lijst.querySelectorAll(".activiteit").forEach((item) => {
      const voorbij = item.dataset.datum < vandaag;
      const tonen = !voorbij && zichtbaar < max;
      item.hidden = !tonen;
      if (tonen) zichtbaar++;
    });
    if (zichtbaar === 0) {
      lijst.hidden = true;
      const leeg = lijst.parentElement.querySelector(".leeg");
      if (leeg) leeg.hidden = false;
    }
  });
})();

// "Zet in mijn agenda": maakt een .ics-bestand voor een hele dag
(() => {
  const plaats = "Speeltuin Middelveen, Zuidwolde";
  const ics = (t) => String(t).replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");
  const dag = (iso) => iso.replaceAll("-", "");
  const volgendeDag = (iso) => {
    const d = new Date(`${iso}T12:00:00Z`);
    d.setUTCDate(d.getUTCDate() + 1);
    return d.toISOString().slice(0, 10);
  };

  document.querySelectorAll(".activiteit__opslaan").forEach((knop) => {
    knop.hidden = false;
    knop.addEventListener("click", () => {
      const item = knop.closest(".activiteit");
      const { datum, titel, extra, tijd } = item.dataset;
      const omschrijving = [extra, tijd ? `Tijd: ${tijd}` : "", "Meer info: bsvmiddelveen.nl/agenda"].filter(Boolean).join("\n");
      const regels = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//BSV Middelveen//Agenda//NL",
        "BEGIN:VEVENT",
        `UID:${datum}-${titel.toLowerCase().replace(/[^a-z0-9]+/g, "-")}@bsvmiddelveen.nl`,
        `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
        `DTSTART;VALUE=DATE:${dag(datum)}`,
        `DTEND;VALUE=DATE:${dag(volgendeDag(datum))}`,
        `SUMMARY:${ics(titel)} (BSV Middelveen)`,
        `DESCRIPTION:${ics(omschrijving)}`,
        `LOCATION:${ics(plaats)}`,
        "END:VEVENT",
        "END:VCALENDAR",
      ];
      const blob = new Blob([regels.join("\r\n")], { type: "text/calendar;charset=utf-8" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `${titel}.ics`;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    });
  });
})();
