$(function () {
  $("#form").on("submit", function (e) {
    e.preventDefault();
    $("#msg").text("");
    $("#result").empty();
    var phone = $("[name=phone]").val();
    if (!$("[name=name]").val().trim() || !$("[name=email]").val() || !$("[name=course]").val()) {
      $("#msg").text("Please fill all fields.");
      return;
    }
    if (!/^[6-9][0-9]{9}$/.test(phone)) {
      $("#msg").text("Enter a valid 10-digit mobile number.");
      return;
    }
    $.post("api/submit.php", $(this).serialize(), function (data) {
      $.each(data, function (key, value) {
        $("<tr>").append($("<td>").text(key), $("<td>").text(value)).appendTo("#result");
      });
    }, "json").fail(function () { $("#msg").text("Server error. Check your details."); });
  });
});
