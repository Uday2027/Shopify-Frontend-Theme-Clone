window.addEventListener("scroll", function () {
  const header = document.getElementById("main-header");
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

const wrapper = document.getElementById("slider-wrapper");
const btnLeft = document.getElementById("slide-left");
const btnRight = document.getElementById("slide-right");

// 1. Handle Right Click
btnRight.addEventListener("click", () => {
  const cardWidth = wrapper.querySelector(".card").clientWidth + 15; // card width + gap
  wrapper.scrollBy({ left: cardWidth, behavior: "smooth" });
});

// 2. Handle Left Click
btnLeft.addEventListener("click", () => {
  const cardWidth = wrapper.querySelector(".card").clientWidth + 15;
  wrapper.scrollBy({ left: -cardWidth, behavior: "smooth" });
});

// 3. Show/Hide Left Arrow based on scroll position
wrapper.addEventListener("scroll", () => {
  if (wrapper.scrollLeft > 50) {
    btnLeft.classList.add("active");
  } else {
    btnLeft.classList.remove("active");
  }

  // Optional: Hide right arrow if reached the end
  if (wrapper.scrollLeft + wrapper.clientWidth >= wrapper.scrollWidth - 10) {
    btnRight.style.opacity = "0";
    btnRight.style.visibility = "hidden";
  } else {
    btnRight.style.opacity = "1";
    btnRight.style.visibility = "visible";
  }
});

const brandData = {
  vacheron: {
    title: "VACHERON CONSTANTIN",
    desc: "Vacheron Constantin is one of the purest expressions of haute horlogerie, established in 1755 as the world's oldest continuous watchmaker.",
    img: "https://dannysvintagewatches.com/cdn/shop/files/Audemars_Piguet_Bamboo_-_Blue_Diamond_Dial_1a.webp?v=1752785194&width=1400",
  },
  rolex: {
    title: "ROLEX",
    desc: "A crown for every achievement. Rolex watches are crafted from the finest raw materials and assembled with scrupulous attention to detail.",
    img: "https://dannysvintagewatches.com/cdn/shop/files/DSCF4597.jpg?v=1767565317&width=500",
  },
  cartier: {
    title: "CURATING FROM HOME",
    desc: "For the first-time buyer and seasoned collector, we're here for you. Everyone deserves a great watch that will stay with you for generations.",
    img: "https://dannysvintagewatches.com/cdn/shop/files/DSCF4597.jpg?v=1767565317&width=500",
  },
  // Add more brands here following the same pattern
};

const tabs = document.querySelectorAll(".tab-item");
const titleElem = document.getElementById("brand-title");
const descElem = document.getElementById("brand-desc");
const imgElem = document.getElementById("brand-img");
const btnElem = document.getElementById("brand-link");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    // 1. Update Active State
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

    // 2. Get Data
    const brandKey = tab.getAttribute("data-brand");
    const data = brandData[brandKey];

    if (data) {
      // 3. Update Content with simple fade effect
      const container = document.getElementById("showcase-container");
      container.style.opacity = "0";

      setTimeout(() => {
        titleElem.innerText = data.title;
        descElem.innerText = data.desc;
        imgElem.src = data.img;
        btnElem.innerText = `SHOP ${data.title}`;
        container.style.opacity = "1";
      }, 300);
    }
  });
});

document.querySelectorAll(".policy-item").forEach((item) => {
  item.addEventListener("click", () => {
    // 1. Toggle the 'active' class on the clicked item
    item.classList.toggle("active");

    // 2. Change the icon between Plus and Minus
    const icon = item.querySelector("i");
    if (item.classList.contains("active")) {
      icon.classList.replace("fa-plus", "fa-minus");
    } else {
      icon.classList.replace("fa-minus", "fa-plus");
    }

    // 3. Optional: Close other open accordion items
    document.querySelectorAll(".policy-item").forEach((otherItem) => {
      if (otherItem !== item) {
        otherItem.classList.remove("active");
        otherItem.querySelector("i").classList.replace("fa-minus", "fa-plus");
      }
    });
  });
});
