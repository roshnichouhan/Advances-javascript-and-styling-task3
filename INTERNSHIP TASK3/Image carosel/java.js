// Image Carousel
let images = [ "https://picsum.photos/id/1015/800/400",
    "https://picsum.photos/id/1018/800/400",
    "https://picsum.photos/id/1019/800/400",
    "https://picsum.photos/id/1020/800/400",
  "https://picsum.photos/id/1015/800/400",
"https://picsum.photos/id/1024/800/400",
"https://picsum.photos/id/1033/800/400",
"https://picsum.photos/id/1045/800/400",
"https://picsum.photos/id/1050/800/400"];
let index = 0;

function showImage() {
  document.getElementById("carousel-img").src = images[index];
}

function nextSlide() {
  index = (index + 1) % images.length;
  showImage();
}

function prevSlide() {
  index = (index - 1 + images.length) % images.length;
  showImage();
}

// Auto Slide Every 3 Seconds
setInterval(nextSlide, 2000);




// Joke Generator
async function getJoke() {
  try {
    let response = await fetch("https://official-joke-api.appspot.com/random_joke");
    let data = await response.json();
    document.getElementById("joke").innerText = `${data.setup} - ${data.punchline}`;
  } catch (error) {
    document.getElementById("joke").innerText = "Oops! Failed to load a joke. 😅";
  }
}



