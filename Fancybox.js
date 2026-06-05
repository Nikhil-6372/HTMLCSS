const swiper1 = new Swiper(".mySwiper", {
  loop: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
});

Fancybox.bind("[data-fancybox='my-gallery']", {
  animated: true,

  Images: {
    zoom: true,
  },

  Toolbar: {
    display: {
      left: [],
      middle: [],
      right: ["close"],
    },
  },
});

const swiper2 = new Swiper(".mySwiper11", {
  spaceBetween: 30,
  centeredSlides: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  // pagination: {
  //   el: ".swiper-pagination",
  //   clickable: true,
  // },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

$(document).ready(function () {
  // ADD TASK
  $("#addBtn").click(function () {
    let task = $("#taskInput").val();

    if (task !== "") {
      let newTask = `
                <div class="task-item d-flex justify-content-between align-items-center">
                    <span>${task}</span>
                    <i class="bi bi-trash-fill delete"></i>
                </div>
            `;

      $(".task-container").append(newTask);

      $("#taskInput").val(""); // clear input
    }
  });

  // DELETE TASK (IMPORTANT: event delegation)
  $(document).on("click", ".delete", function () {
    $(this).parent().remove();
  });
});

$(".one").click(function () {
  $(".one").removeClass("active");
  $(this).addClass("active");
});
