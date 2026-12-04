function upDate(previewPic) {
  console.log("Event triggered for:", previewPic.alt);
  console.log("Image source:", previewPic.src);

  let imageDiv = document.getElementById("image");
  imageDiv.innerHTML = previewPic.alt;
  imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo() {
  let imageDiv = document.getElementById("image");
  imageDiv.style.backgroundImage = "url('')";
  imageDiv.innerHTML = "Hover over an image below to display here.";
}

function addTabFocus() {
  console.log("onload event triggered: adding tabindex to all preview images.");

  let images = document.querySelectorAll(".preview");
  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
    console.log("Added tabindex=0 to image " + (i + 1));
  }
}
