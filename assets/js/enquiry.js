const enquiry = document.querySelector("#enquiry");
enquiry.addEventListener("submit", (event) => {
  event.preventDefault();
  const lines = Array.from(enquiry.querySelectorAll("label"), (label) => {
    const field = label.querySelector("input, textarea");
    return label.firstChild.textContent + ": " + field.value.trim();
  });
  const url = new URL(enquiry.action);
  url.searchParams.set("text", lines.join("\n"));
  window.location.assign(url.href);
});
