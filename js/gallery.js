function upDate(previewPic){

    const element = document.getElementById("image");
    element.style.backgroundImage = "url('" + previewPic.src + "')";
    element.textContent = "";

    const caption = document.createElement("span");
    caption.className = "caption";
    caption.textContent = previewPic.alt;
    element.appendChild(caption);
    element.classList.add("has-image");
	}

function unDo(){
    const element = document.getElementById("image");
    element.style.backgroundImage = "url('')";
    element.innerHTML = "Hover over an image below to display here.";
}

function addTabIndex(){
    console.log("Adding tab index to all images");
    const images = document.querySelectorAll(".preview");
    
    for (let i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");
        console.log("tabindex added to image " + (i + 1) + ": " + images[i].alt);
    }
}
