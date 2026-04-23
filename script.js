function openBook() {
  document.getElementById("book").classList.add("open");
}

function flipToLibrary() {
  document.querySelector(".scene").style.display = "none";
  document.getElementById("library").classList.remove("hidden");
}

function downloadBook(file) {
  window.open(file, "_blank");

  const messages = [
    "This one felt like you.",
    "I think you’ll get lost in this.",
    "Some stories choose their reader."
  ];

  alert(messages[Math.floor(Math.random() * messages.length)]);
}
