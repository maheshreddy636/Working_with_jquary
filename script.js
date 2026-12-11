// Elegent Interior Studio — Experiment 7: Working with jQuery
$(document).ready(function () {
  // 1. Budget calculator: read values with val(), calculate and display with html()
  $("#budgetBtn").click(function () {
    var amount = Number($("#budget").val());
    var furniture = Number($("#furniture").val());
    var finishes = Number($("#finishes").val());
    var lighting = Number($("#lighting").val());
    var reserve = Number($("#reserve").val());
    var totalPercent = furniture + finishes + lighting + reserve;
    if (!Number.isFinite(amount) || amount <= 0 || Math.abs(totalPercent - 100) > 1e-8 || furniture < 0 || finishes < 0 || lighting < 0 || reserve < 0) {
      $("#budgetResult").html('<p class="error">Please enter a positive budget and percentages totaling exactly 100%.</p>');
      return;
    }
    $("#budgetResult").html(
      '<div class="result-title">Your design allocation</div>' +
      '<div class="result-row"><span>Furniture</span><strong>₹' + (amount * furniture / 100).toLocaleString("en-IN") + '</strong></div>' +
      '<div class="result-row"><span>Finishes</span><strong>₹' + (amount * finishes / 100).toLocaleString("en-IN") + '</strong></div>' +
      '<div class="result-row"><span>Lighting</span><strong>₹' + (amount * lighting / 100).toLocaleString("en-IN") + '</strong></div>' +
      '<div class="result-row"><span>Reserve</span><strong>₹' + (amount * reserve / 100).toLocaleString("en-IN") + '</strong></div>'
    );
  });

  // 2. Room estimator: use selected values and display calculated price
  $("#estimateBtn").click(function () {
    var rate = Number($("#package").val());
    var area = Number($("#area").val());
    var addon = Number($("#addon").val());
    var room = $("#roomType option:selected").text();
    if (area <= 0 || !Number.isFinite(area)) {
      $("#estimateResult").html('<p class="error">Please enter a valid room area.</p>');
      return;
    }
    var total = rate * area + addon;
    $("#estimateResult").html('<div class="result-title">Estimated project cost</div><div class="result-row"><span>' + room + ' · ' + area + ' sq. ft.</span><strong>₹' + total.toLocaleString("en-IN") + '</strong></div><p>Estimate includes selected package and add-on.</p>');
  });

  // 3. jQuery css() and toggleClass() style interactions for the room preview
  var wallNames = { "#e5d9c7": "Warm sand", "#d2ddd4": "Soft sage", "#c8d4df": "Quiet blue", "#d8c4c1": "Dusty rose" };
  var fabricNames = { "#a98d72": "Taupe", "#737e68": "Olive", "#6f8291": "Slate", "#b67c6a": "Clay" };
  var wall = "#e5d9c7";
  var fabric = "#a98d72";
  $(".swatch").click(function () {
    $(".swatch").removeClass("active");
    $(this).toggleClass("active");
    wall = $(this).val() || $(this).attr("data-wall");
    $("#roomPreview").css("background-color", wall);
    $("#previewNote").text(wallNames[wall] + " walls · " + fabricNames[fabric] + " upholstery");
  });
  $(".fabric").click(function () {
    $(".fabric").removeClass("active");
    $(this).toggleClass("active");
    fabric = $(this).attr("data-fabric");
    $(".sofa").css("background-color", fabric);
    $("#previewNote").text(wallNames[wall] + " walls · " + fabricNames[fabric] + " upholstery");
  });
  $("#resetRoom").click(function () {
    wall = "#e5d9c7"; fabric = "#a98d72";
    $("#roomPreview").css("background-color", wall);
    $(".sofa").css("background-color", fabric);
    $(".swatch, .fabric").removeClass("active");
    $('.swatch[data-wall="#e5d9c7"], .fabric[data-fabric="#a98d72"]').addClass("active");
    $("#previewNote").text("Warm sand walls · Taupe upholstery");
  });

  $("#year").text(new Date().getFullYear());
});
