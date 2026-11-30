const prefersDark =
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-color-scheme: dark)").matches;

document.documentElement.classList.toggle(
  "dark",
  localStorage.theme === "dark" || (!("theme" in localStorage) && prefersDark)
);

let themeBtn = document.getElementById("toggle-theme");

themeBtn.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");
  if (document.documentElement.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});

// localStorage.removeItem('theme')
function toggleMenu(state) {
  let sidebar = document.getElementById("sidebar");
  let openBtn = document.getElementById("open-btn");
  let closeBtn = document.getElementById("close-btn");

  if (state === "open") {
    document.body.style.overflowY = "hidden";
    sidebar.classList.remove("hidden");
    sidebar.classList.add("flex");
    openBtn.classList.remove("animate-rotate-right");
    closeBtn.classList.remove("animate-rotate-right");
    openBtn.classList.add("animate-rotate-left");
    closeBtn.classList.add("animate-rotate-left");
    sidebar.classList.add("animate-slide-in");
  } else {
    document.body.style.overflowY = "";
    sidebar.classList.add("animate-slide-out");
    openBtn.classList.remove("animate-rotate-left");
    closeBtn.classList.remove("animate-rotate-left");
    setTimeout(() => {
      openBtn.classList.add("animate-rotate-right");
      closeBtn.classList.add("animate-rotate-right");
      sidebar.classList.add("hidden");
      sidebar.classList.remove("flex");
      sidebar.classList.remove("animate-slide-out");
    }, 300);
  }
}

const scrollers = document.querySelectorAll(".scroller");

addAnimation();

function addAnimation() {
  scrollers.forEach((scroller) => {
    scroller.setAttribute("data-animated", true);

    const scrollerInner = scroller.querySelector(".scroller__inner");
    const scrollerContent = Array.from(scrollerInner.children);

    scrollerContent.forEach((item) => {
      const duplicatedItem = item.cloneNode(true);
      duplicatedItem.setAttribute("aria-hidden", true);
      scrollerInner.appendChild(duplicatedItem);
    });
  });
}

const getChartOptions = () => {
  return {
    series: [52.8, 26.8, 20.4],
    colors: ["#1C64F2", "#16BDCA", "#9061F9"],
    chart: {
      height: 420,
      width: "100%",
      type: "pie",
    },
    stroke: {
      colors: ["white"],
      lineCap: "",
    },
    plotOptions: {
      pie: {
        labels: {
          show: true,
        },
        size: "100%",
        dataLabels: {
          offset: -25,
        },
      },
    },
    labels: ["Java", "php", "JavaScript"],
    dataLabels: {
      enabled: true,
      style: {
        fontFamily: "Inter, sans-serif",
      },
    },
    legend: {
      position: "bottom",
      fontFamily: "Inter, sans-serif",
    },
    yaxis: {
      labels: {
        formatter: function (value) {
          return value + "%";
        },
      },
    },
    xaxis: {
      labels: {
        formatter: function (value) {
          return value + "%";
        },
      },
      axisTicks: {
        show: false,
      },
      axisBorder: {
        show: false,
      },
    },
  };
};

if (typeof ApexCharts !== "undefined") {
  const chartElement = document.getElementById("pie-chart");

  if (chartElement) {
    const renderChart = () =>
      new ApexCharts(chartElement, getChartOptions()).render();

    if (typeof IntersectionObserver === "function") {
      const observer = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              renderChart();
              observer.unobserve(chartElement);
            }
          });
        },
        { threshold: 1 }
      );

      observer.observe(chartElement);
    } else {
      renderChart();
    }
  }
}

const cursorSmallDot = document.getElementById("cursor-small-dot");
const cursorBigDot = document.getElementById("cursor-big-dot");

let smallDotPosition = { x: 0, y: 0 };
let bigDotPosition = { x: 0, y: 0 };

const translate3d = (x, y) => `translate3d(${x}px, ${y}px, 0)`;

const handleMouseMove = (e) => {
  smallDotPosition.x = e.clientX;
  smallDotPosition.y = e.clientY;

  bigDotPosition.x = e.clientX - 4;
  bigDotPosition.y = e.clientY - 8;

  cursorSmallDot.style.transform = translate3d(
    smallDotPosition.x,
    smallDotPosition.y
  );
  cursorBigDot.style.transform = translate3d(
    bigDotPosition.x,
    bigDotPosition.y
  );
};

let timeout;
const mouseMoveHandler = (e) => {
  cursorSmallDot.classList.remove("hidden");
  cursorBigDot.classList.remove("hidden");

  window.requestAnimationFrame(() => handleMouseMove(e));

  clearTimeout(timeout);

  timeout = setTimeout(() => {
    cursorSmallDot.classList.add("hidden");
    cursorBigDot.classList.add("hidden");
  }, 1000);
};
window.addEventListener("mousemove", mouseMoveHandler);

const projectLightbox = document.getElementById("project-lightbox");
const projectLightboxImage = document.getElementById("project-lightbox-image");
const closeProjectLightbox = document.getElementById("close-project-lightbox");
const hasNativeDialog =
  typeof projectLightbox.showModal === "function" &&
  typeof projectLightbox.close === "function";

const openProjectLightbox = () => {
  if (hasNativeDialog) {
    projectLightbox.showModal();
  } else {
    projectLightbox.classList.add("fallback-lightbox");
    projectLightbox.setAttribute("open", "");
  }
};

const closeProjectLightboxDialog = () => {
  if (hasNativeDialog) {
    projectLightbox.close();
  } else {
    projectLightbox.removeAttribute("open");
    projectLightbox.classList.remove("fallback-lightbox");
  }
};

document.querySelectorAll(".project-image").forEach((image) => {
  image.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    projectLightboxImage.src = image.src;
    projectLightboxImage.alt = image.alt;
    openProjectLightbox();
  });
});

closeProjectLightbox.addEventListener("click", closeProjectLightboxDialog);

projectLightbox.addEventListener("click", (event) => {
  if (event.target === projectLightbox) {
    closeProjectLightboxDialog();
  }
});

if (!hasNativeDialog) {
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && projectLightbox.hasAttribute("open")) {
      closeProjectLightboxDialog();
    }
  });
}

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const name = formData.get("name");
  const email = formData.get("email");
  const message = formData.get("message");
  const subject = encodeURIComponent(`Portfolio contact from ${name}`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
  );

  window.location.href = `mailto:fajardojohnrey8@gmail.com?subject=${subject}&body=${body}`;
});
