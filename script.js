document.addEventListener("DOMContentLoaded", () => {
  const STUDENTS = {
    "24bcw7042": {
      regNo: "24BCW7042",
      photo: "assets/profile.jpg",
    },
    "24mis7113": {
      regNo: "24MIS7113",
      photo: "assets/profile-24mis7113.jpg",
    },
  };

  const params = new URLSearchParams(window.location.search);
  const queryId = (params.get("id") || "").trim().toLowerCase();
  const pathText = window.location.pathname.toLowerCase();
  const matchedKey = Object.keys(STUDENTS).find(
    (key) => key === queryId || pathText.includes(key)
  );
  const activeStudent = STUDENTS[matchedKey] || STUDENTS["24bcw7042"];

  const headerAvatar = document.querySelector(".header-avatar");
  const headerRegno = document.querySelector(".header-regno");
  const dropdownAvatar = document.querySelector(".profile-dropdown-avatar");
  const dropdownRegno = document.querySelector(".profile-dropdown-regno");

  if (headerAvatar) {
    headerAvatar.src = activeStudent.photo;
    headerAvatar.alt = `${activeStudent.regNo} profile photo`;
  }
  if (headerRegno) {
    headerRegno.textContent = `${activeStudent.regNo} (STUDENT)`;
  }
  if (dropdownAvatar) {
    dropdownAvatar.src = activeStudent.photo;
  }
  if (dropdownRegno) {
    dropdownRegno.textContent = `${activeStudent.regNo} (STUDENT)`;
  }

  const sidebarToggle = document.getElementById("sidebarToggle");
  const leftSidebar = document.getElementById("leftSidebar");

  const profileToggle = document.getElementById("profileToggle");
  const profileDropdown = document.getElementById("profileDropdown");

  const quickLinksBtn = document.getElementById("quickLinksBtn");
  const quickLinksMenu = document.getElementById("quickLinksMenu");

  const printBtn = document.getElementById("printBtn");
  const loginHistoryBtn = document.getElementById("loginHistoryBtn");
  const signOutBtn = document.getElementById("signOutBtn");

  function closeProfileDropdown() {
    if (!profileDropdown.hidden) {
      profileDropdown.hidden = true;
      profileToggle.setAttribute("aria-expanded", "false");
    }
  }

  function closeQuickLinks() {
    if (!quickLinksMenu.hidden) {
      quickLinksMenu.hidden = true;
      quickLinksBtn.setAttribute("aria-expanded", "false");
    }
  }

  // Sidebar expand / collapse
  sidebarToggle.addEventListener("click", () => {
    const isExpanded = leftSidebar.classList.toggle("expanded");
    sidebarToggle.setAttribute("aria-expanded", String(isExpanded));
  });

  // Profile dropdown toggle
  profileToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    closeQuickLinks();
    const willOpen = profileDropdown.hidden;
    profileDropdown.hidden = !willOpen;
    profileToggle.setAttribute("aria-expanded", String(willOpen));
  });

  // Prevent clicks inside the floating profile panel from closing it immediately
  profileDropdown.addEventListener("click", (event) => {
    event.stopPropagation();
  });

  // Quick Links dropdown toggle
  quickLinksBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    closeProfileDropdown();
    const willOpen = quickLinksMenu.hidden;
    quickLinksMenu.hidden = !willOpen;
    quickLinksBtn.setAttribute("aria-expanded", String(willOpen));
  });

  quickLinksMenu.addEventListener("click", () => {
    closeQuickLinks();
  });

  // Close dropdowns when clicking outside
  document.addEventListener("click", (event) => {
    if (!profileDropdown.contains(event.target) && !profileToggle.contains(event.target)) {
      closeProfileDropdown();
    }
    if (!quickLinksMenu.contains(event.target) && !quickLinksBtn.contains(event.target)) {
      closeQuickLinks();
    }
  });

  // Close dropdowns on Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeProfileDropdown();
      closeQuickLinks();
    }
  });

  // Print action
  printBtn.addEventListener("click", () => {
    window.print();
  });

  // Profile dropdown button handlers
  loginHistoryBtn.addEventListener("click", () => {
    alert(`Last Login: ${activeStudent.regNo} (STUDENT) — Winter Semester 2026-27`);
  });

  signOutBtn.addEventListener("click", () => {
    closeProfileDropdown();
    alert(`Signed out of VTOP session for ${activeStudent.regNo}.`);
  });
});
