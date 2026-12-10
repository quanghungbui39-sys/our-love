const openLetter = document.getElementById("openLetter");
const letterScreen = document.getElementById("letterScreen");
const mainContent = document.getElementById("mainContent");
openLetter.addEventListener("click", function () {
  letterScreen.style.display = "none";
  mainContent.hidden = false;
});
// MỞ ALBUM KHI BẤM VÀO ẢNH ĐANG CHẠY
const albumOverlay = document.getElementById("albumOverlay");
const closeAlbum = document.getElementById("closeAlbum");

const runningPhotos = document.querySelectorAll(".photo img");

runningPhotos.forEach(function (photo) {
  photo.style.cursor = "pointer";

  photo.addEventListener("click", function () {
    albumOverlay.hidden = false;
  });
});

// ĐÓNG ALBUM
closeAlbum.addEventListener("click", function () {
  albumOverlay.hidden = true;
});

// BẤM RA NGOÀI ALBUM ĐỂ ĐÓNG
albumOverlay.addEventListener("click", function (event) {
  if (event.target === albumOverlay) {
    albumOverlay.hidden = true;
  }
});
