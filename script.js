// Reserved for future enhancements (animations, validation, analytics)
// FILTER FUNCTION
const buttons = document.querySelectorAll(".filter-btn");
const items = document.querySelectorAll(".gallery-item");

buttons.forEach(btn=>{
  btn.addEventListener("click",()=>{
    buttons.forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    items.forEach(item=>{
      item.style.display =
        filter === "all" || item.classList.contains(filter)
        ? "block" : "none";
    });
  });
});

// VIDEO MODAL
const videoModal = document.getElementById("videoModal");
const modalVideo = document.getElementById("modalVideo");

document.querySelectorAll(".video-thumb").forEach(thumb=>{
  thumb.addEventListener("click",()=>{
    modalVideo.src = thumb.dataset.video;
    modalVideo.play();
  });
});

videoModal.addEventListener("hidden.bs.modal",()=>{
  modalVideo.pause();
  modalVideo.src = "";
});
