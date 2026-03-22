const field = document.getElementById("field");
field.onblur = function(event) {
  const self = event.target;
  if (self.value.length > 0)
    self.parentElement.classList.add("state-populated");
  else
    self.parentElement.classList.remove("state-populated");
}