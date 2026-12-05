(() => {
  const details = window.cardDetails ?? {};
  const read = (key) => typeof details[key] === "string" ? details[key].trim() : "";

  const givenName = read("givenName");
  const familyName = read("familyName");
  const name = read("name") || [givenName, familyName].filter(Boolean).join(" ");
  const role = read("role");
  const company = read("company");
  const bio = read("bio");
  const email = read("email");
  const phone = read("phone");
  const phoneNumber = phone.replace(/[\s().-]/g, "");

  function webAddress(value) {
    try {
      const url = new URL(value);
      return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
    } catch {
      return "";
    }
  }

  const website = webAddress(read("website"));
  const linkedin = webAddress(read("linkedin"));
  const emailLink = /^[^\s@<>:;,?&#]+@[^\s@<>:;,?&#]+\.[^\s@<>:;,?&#]+$/.test(email)
    ? `mailto:${encodeURI(email)}`
    : "";
  const phoneLink = /^\+?\d{3,15}$/.test(phoneNumber) ? `tel:${phoneNumber}` : "";

  const nameElement = document.getElementById("card-name");
  const roleElement = document.getElementById("card-role");
  const bioElement = document.getElementById("card-bio");
  const saveButton = document.getElementById("save-contact");
  const brandWebsite = document.getElementById("brand-website").href;
  const flipButton = document.getElementById("card-flip");
  const rotor = document.getElementById("card-rotor");
  const front = document.getElementById("card-front");
  const back = document.getElementById("contact-details");

  function setFlipped(flipped) {
    if (!flipped && back.contains(document.activeElement)) flipButton.focus({preventScroll: true});
    flipButton.setAttribute("aria-expanded", String(flipped));
    front.inert = flipped;
    back.inert = !flipped;
    rotor.classList.toggle("is-flipped", flipped);
  }

  flipButton.addEventListener("click", () => setFlipped(back.inert));
  front.addEventListener("click", () => {
    flipButton.focus({preventScroll: true});
    setFlipped(true);
  });
  rotor.classList.add("is-interactive");
  flipButton.hidden = false;

  nameElement.hidden = !name;
  if (name) {
    nameElement.textContent = name;
    document.title = `${name} · ${company || "UDINEO"}`;
  }

  const roleLine = [role, company.toUpperCase() === "UDINEO" ? "" : company].filter(Boolean).join(" · ");
  roleElement.textContent = roleLine;
  roleElement.hidden = !roleLine;

  bioElement.textContent = bio;
  bioElement.hidden = !bio;

  const contactLinks = {
    "link-email": emailLink,
    "link-phone": phoneLink,
    "link-linkedin": linkedin,
    "link-website": website === brandWebsite ? "" : website,
  };
  for (const [id, href] of Object.entries(contactLinks)) {
    const link = document.getElementById(id);
    link.hidden = !href;
    if (href) link.href = href;
  }
  const hasLinks = Object.values(contactLinks).some(Boolean);
  document.getElementById("card-actions").hidden = !hasLinks;
  document.getElementById("empty-contact").hidden = Boolean(name || roleLine || bio || hasLinks);

  saveButton.hidden = !name;
  saveButton.disabled = !name;
  if (!name) return;

  function escapeVCard(value) {
    return value
      .replaceAll("\\", "\\\\")
      .replaceAll(";", "\\;")
      .replaceAll(",", "\\,")
      .replace(/\r\n|\r|\n/g, "\\n");
  }

  function foldLine(line) {
    const encoder = new TextEncoder();
    if (encoder.encode(line).length <= 75) return line;

    let folded = "";
    let bytes = 0;
    for (const character of line) {
      const size = encoder.encode(character).length;
      if (bytes + size > 75) {
        folded += "\r\n ";
        bytes = 1;
      }
      folded += character;
      bytes += size;
    }
    return folded;
  }

  function downloadContact() {
    const structuredName = givenName || familyName ? [familyName, givenName] : [name, ""];
    const lines = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${escapeVCard(name)}`,
      `N:${structuredName.map(escapeVCard).join(";")};;;`,
    ];

    if (company) lines.push(`ORG:${escapeVCard(company)}`);
    if (role) lines.push(`TITLE:${escapeVCard(role)}`);
    if (emailLink) lines.push(`EMAIL:${escapeVCard(email)}`);
    if (phoneLink) lines.push(`TEL:${phoneNumber}`);
    lines.push(`URL:${website || brandWebsite}`);
    if (linkedin) lines.push(`URL:${linkedin}`);
    if (bio) lines.push(`NOTE:${escapeVCard(bio)}`);
    lines.push("END:VCARD");

    const vCard = new Blob([lines.map(foldLine).join("\r\n") + "\r\n"], {
      type: "text/vcard;charset=utf-8",
    });
    const url = URL.createObjectURL(vCard);
    const fileName = name.normalize("NFKC").replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
    const download = document.createElement("a");
    download.href = url;
    download.download = `${fileName || "udineo-contact"}.vcf`;
    document.body.append(download);
    download.click();
    download.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
  }

  saveButton.addEventListener("click", downloadContact);
})();
