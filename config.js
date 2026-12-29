// ============================================================
// EDIT YOUR COMPANY DETAILS HERE
// Change any text between the quotes, save this file, and refresh.
// ============================================================

const SITE_CONFIG = {
  // 1. Company info
  companyName: "SRR (Sun Reach Resources)",
  companyTagline: "Society Site Management",

  // Logo image placed in this folder. Leave "" to hide the image.
  logoImage: "logo.png",

  // 2. Manager contact details
  managerName: "P. Sambaiah",
  managerRole: "Site Manager",
  phoneNumber: "+91 96765 18280", // Shown on the button and dialed when tapped
  whatsappNumber: "919676518280", // Digits only with country code (no + or spaces)
  whatsappMessage: "Hello, I saw your status about SRR (Sun Reach Resources) worker requirements.",

  // 3. Working hours
  workingHours: "9:00 AM – 6:00 PM",
  workingHoursNote: "", // Optional (e.g. "Mon – Sat"), leave "" to hide

  // 4. Address & Google Maps link
  address: "3-20/1, Opposite Lane of Andani Hospital, Narsingi, Gandipet, Hyderabad, Telangana – 500075",
  googleMapsUrl: "https://maps.google.com/?q=3-20/1,+Opposite+Lane+of+Andani+Hospital,+Narsingi,+Gandipet,+Hyderabad,+Telangana+500075",

  // Optional email (leave "" to hide the email row)
  email: "",

  // 5. About section & common worker roles
  aboutText:
    "SRR (Sun Reach Resources) manages society sites in Hyderabad and coordinates male and female workers for daily operations and urgent site requirements.",
  roles: ["Housekeeping", "Security", "Gardening", "Electrician", "Plumber", "Supervisor"],

  // 6. Emergency / urgent worker notice
  // Set showNotice to false when there is no urgent requirement.
  notice: {
    showNotice: true,
    label: "URGENT WORKER REQUIREMENT",
    title: "Urgent workers needed for society site duty",
    meta: "Male / Female • Housekeeping, Security, Gardening, Electrician, Plumber, Supervisor",
    note: "Tap the number below to call Site Manager P. Sambaiah directly for full work details.",
  },
};

// ============================================================
// No need to edit below this line
// ============================================================
(function applyConfig() {
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el && value !== undefined) el.textContent = value;
  };

  document.title = SITE_CONFIG.companyName;
  setText("companyName", SITE_CONFIG.companyName);
  setText("footerName", SITE_CONFIG.companyName);
  setText("companyTagline", SITE_CONFIG.companyTagline);
  setText("year", new Date().getFullYear());

  // Logo image override (only updates if different from what is already shown)
  if (SITE_CONFIG.logoImage) {
    const logoWrap = document.getElementById("logoWrap");
    if (logoWrap) {
      const existingImg = logoWrap.querySelector("img");
      if (existingImg) {
        if (existingImg.getAttribute("src") !== SITE_CONFIG.logoImage) {
          existingImg.src = SITE_CONFIG.logoImage;
        }
        existingImg.alt = SITE_CONFIG.companyName + " logo";
      } else {
        logoWrap.innerHTML = "";
        const img = document.createElement("img");
        img.src = SITE_CONFIG.logoImage;
        img.alt = SITE_CONFIG.companyName + " logo";
        img.className = "logo-img";
        logoWrap.appendChild(img);
      }
    }
  }

  // Manager & clickable phone / WhatsApp
  const managerEl = document.getElementById("managerName");
  if (managerEl) {
    managerEl.textContent = SITE_CONFIG.managerName + " ";
    const roleSpan = document.createElement("span");
    roleSpan.className = "manager-role";
    roleSpan.textContent = "• " + SITE_CONFIG.managerRole;
    managerEl.appendChild(roleSpan);
  }

  const telDigits = SITE_CONFIG.phoneNumber.replace(/[^+\d]/g, "");
  const callLink = document.getElementById("callLink");
  if (callLink) callLink.href = "tel:" + telDigits;
  setText("phoneDisplay", SITE_CONFIG.phoneNumber);

  const waLink = document.getElementById("whatsappLink");
  if (waLink) {
    if (SITE_CONFIG.whatsappNumber) {
      const encoded = encodeURIComponent(SITE_CONFIG.whatsappMessage || "");
      waLink.href = "https://wa.me/" + SITE_CONFIG.whatsappNumber + (encoded ? "?text=" + encoded : "");
    } else {
      waLink.style.display = "none";
    }
  }

  // Working hours & address
  setText("workingHours", SITE_CONFIG.workingHours);
  const hoursNoteEl = document.getElementById("workingHoursNote");
  if (hoursNoteEl) {
    if (SITE_CONFIG.workingHoursNote) {
      hoursNoteEl.textContent = SITE_CONFIG.workingHoursNote;
      hoursNoteEl.style.display = "";
    } else {
      hoursNoteEl.style.display = "none";
    }
  }
  setText("address", SITE_CONFIG.address);

  const mapLink = document.getElementById("mapLink");
  if (mapLink) {
    if (SITE_CONFIG.googleMapsUrl) {
      mapLink.href = SITE_CONFIG.googleMapsUrl;
    } else {
      mapLink.style.display = "none";
    }
  }

  // Optional email
  const emailRow = document.getElementById("emailRow");
  const emailLink = document.getElementById("emailLink");
  if (emailRow && emailLink) {
    if (SITE_CONFIG.email) {
      emailLink.href = "mailto:" + SITE_CONFIG.email;
      emailLink.textContent = SITE_CONFIG.email;
      emailRow.style.display = "";
    } else {
      emailRow.style.display = "none";
    }
  }

  // About & roles
  setText("aboutText", SITE_CONFIG.aboutText);
  const rolesList = document.getElementById("rolesList");
  if (rolesList && Array.isArray(SITE_CONFIG.roles)) {
    rolesList.innerHTML = "";
    SITE_CONFIG.roles.forEach((role) => {
      const li = document.createElement("li");
      li.textContent = role;
      rolesList.appendChild(li);
    });
  }

  // Urgent notice toggle
  const noticeCard = document.getElementById("noticeCard");
  if (noticeCard && SITE_CONFIG.notice) {
    if (SITE_CONFIG.notice.showNotice) {
      noticeCard.style.display = "";
      setText("noticeLabel", SITE_CONFIG.notice.label);
      setText("noticeTitle", SITE_CONFIG.notice.title);
      setText("noticeMeta", SITE_CONFIG.notice.meta);
      setText("noticeNote", SITE_CONFIG.notice.note);
    } else {
      noticeCard.style.display = "none";
    }
  }
})();
