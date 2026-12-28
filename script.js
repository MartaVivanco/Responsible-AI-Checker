function checkResult() {
  const boxes = document.querySelectorAll(".check");
  let checked = 0;

  boxes.forEach(function(box) {
    if (box.checked) {
      checked = checked + 1;
    }
  });

  const result = document.getElementById("result");

  if (checked === boxes.length) {
    result.textContent = "Ready to use. You checked all " + boxes.length + " points.";
  } else {
    result.textContent = "Not ready yet. You checked " + checked + " of " + boxes.length + " points. Review the missing ones first.";
  }
}
