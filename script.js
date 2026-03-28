const allSongs = [
  { name: "Dum Dum", url: "./Songs/Dumm Dumm.mp3", img: "./images/Darbar.jpg" },
  {
    name: "Jersey",
    url: "./Songs/Spirit Of Jersey.mp3",
    img: "./images/jersey.jpg",
  },
  {
    name: "Bahubali",
    url: "./Songs/Pacha Bottasi.mp3",
    img: "./images/bahubali.jpg",
  },
  {
    name: "Sasi",
    url: "./Songs/Okey Oka Lokam.mp3",
    img: "./images/Sasi.jpg",
  },
];

//selecting the required elements
const rightside = document.querySelector("#right"); //selecting the right container
const songDiv = document.querySelector(".all-Songs"); //selecting the songs div
const audio = new Audio(); //create a songs function to play songs
const poster = document.querySelector("#left"); //selected the left container to display the poster of song

// controls of music
const backward = document.querySelector(".backward h2"); // backward button
const play = document.querySelector(".play h2"); //play & pause buttons
const forward = document.querySelector(".forward h2"); //forward button

//
let selectedSongs = 0;

function mainFunction() {
  let clutter = ""; //to store one element getting from loop
  allSongs.forEach(function (elem, idx) {
    clutter += `<div class="songcard" id=${idx} >
          <img src=${elem.img}  />
          <h2>${elem.name}</h2>
          <p>2:25</p>
        </div>`;
  });

  audio.src = allSongs[selectedSongs].url;
  songDiv.innerHTML = clutter;

  poster.style.backgroundImage = `url(${allSongs[selectedSongs].img})`;
}

mainFunction();

// byselecting the songs div i want to play the song

rightside.addEventListener("click", (dets) => {
  const card = dets.target.closest(".songcard");
  if (!card) return;

  selectedSongs = Number(card.id);
  mainFunction();
  play.innerHTML = `<i class="ri-pause-mini-fill"></i>`;
  flag == 1;
  audio.play();
});

// control buttons

var flag = 0;
play.addEventListener("click", () => {
  if ((flag = 0)) {
    play.innerHTML = `<i class="ri-pause-mini-fill"></i>`;
    mainFunction();
    audio.play();
    flag = 1;
  } else {
    play.innerHTML = `<i class="ri-play-mini-fill"></i>`;
    mainFunction();
    audio.pause();
    flag = 0;
  }
});

forward.addEventListener("click", () => {
  if (selectedSongs < allSongs.length - 1) {
    selectedSongs++;
    mainFunction();
    audio.play();
  } else {
    forward.disabled = true;
  }
});
backward.addEventListener("click", () => {
  if (selectedSongs > 0) {
    selectedSongs--;
    mainFunction();
    audio.play();
  } else {
    backward.disabled = true;
  }
});
