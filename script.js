$(function () {
  // Dark mode, yaad rehta hai
  function setTheme(dark) {
    $("body").toggleClass("dark", dark);
    $("#theme").text(dark ? "Light mode" : "Dark mode");
  }
  setTheme(localStorage.getItem("theme") === "dark");
  $("#theme").on("click", function () {
    var dark = !$("body").hasClass("dark");
    setTheme(dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  });
  // Heading pe click karne se section khulta / band hota hai
  $("h2").on("click", function () { $(this).next().slideToggle(); });
  // Print button
  $("#print").on("click", function () { window.print(); });
});
