const ua = navigator.userAgent;
const os = /Android/i.test(ua) ? "android" : /Windows/i.test(ua) ? "windows" : /Mac/i.test(ua) ? "macos" : /Linux|X11/i.test(ua) ? "linux" : "";

document.querySelectorAll(".dl[data-os]").forEach((a) => {
  if (a.dataset.os === os) a.classList.add("mine");
});
