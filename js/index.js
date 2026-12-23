var mode = document.querySelector(".mode");
var systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches; //light:false  dark:true
var saveMode = localStorage.getItem("theme");
var currentMode = saveMode ? saveMode : systemDark ? "dark" : "light";
var sections = document.querySelectorAll("section, header#home");
var links = document.querySelectorAll(".nav-pills .nav-link");
var rowWork = document.querySelector("#row-works");
var all = document.querySelector(".all");
var web = document.querySelector(".web");
var apps = document.querySelector(".apps");
var design = document.querySelector(".design");
var commerce = document.querySelector(".commerce");
var scrollright = document.querySelector(".scroll-left");
var scrollleft = document.querySelector(".scroll-right");
var dots = document.querySelectorAll(".opions .dots i");
var tabLinks = document.querySelectorAll(".tab-links a");
var inputname = document.querySelector("#name");
var inputemail = document.querySelector("#email");
var inputphone = document.querySelector("#phone");
var btn = document.querySelector("form button");
var form = document.querySelector("form");
var inputdesc = document.querySelector("#desc");
var gear = document.querySelector(".gear");
var sidbar = document.querySelector(".sidbar");
var defaultColor = localStorage.getItem("changeColor")
  ? localStorage.getItem("changeColor")
  : "Violet-blue";
localStorage.setItem("changeColor", defaultColor);
document.documentElement.classList.remove(
  "Violet-blue",
  "red",
  "blue",
  "green",
  "orange",
);
document.documentElement.classList.add(localStorage.getItem("changeColor"));

var defaultFont = localStorage.getItem("changeFont")
  ? localStorage.getItem("changeFont")
  : "cairo";
localStorage.setItem("changeFont", defaultFont);
document.documentElement.classList.remove("alex", "cairo", "tajawal");
document.documentElement.classList.add(localStorage.getItem("changeFont"));

var users = [
  {
    image: "../images/users/images1.jpg",
    name: "عمر عادل",
    job: "مؤسس شركة ناشئة",
    comment:
      "أحمد ساعدنا نحول الفكرة لواقع. الـ MVP اللي عمله كان ممتاز عشان نجذب مستثمرين. شطارة تقنية وإبداع ملوش حل.",
  },

  {
    image: "../images/users/images2.avif",
    name: "أحمد الرفاعي",
    job: "جرافيك ديزاينر",
    comment:
      "تجربة ممتازة من الأول للآخر. أحمد سمع طلباتنا كويس وقدم أفكار برة الصندوق. الموقع الجديد عجب العملاء جداً.",
  },

  {
    image: "../images/users/images3.jpg",
    name: "خالد صلاح",
    job: "مدير تطوير الأعمال",
    comment:
      "شغل محترفين بجد ومواعيد مظبوطة. التطبيق اللي عمله لنا شغال زي الفل على كل الأجهزة. بننصح بيه جداً لأي مشروع.",
  },

  {
    image: "../images/users/images4.jpg",
    name: "سيف أسامة",
    job: "ميديا باير",
    comment:
      "المتجر بتاعنا بقى محترف ومريح جداً في الاستخدام. مبيعاتنا زادت 60% في أول شهر. شكراً يا أحمد على المجهود الجبار!",
  },

  {
    image: "../images/users/images5.jpg",
    name: " كريم ياسر",
    job: "دكتور صيدلي",
    comment:
      "الشغل مع أحمد كان مريح ومنظم جداً. دايماً بيبعت تحديثات وبيرد بسرعة على أي تعديل. النتيجة النهائية أحسن من اللي كنا متخيلينه.",
  },

  {
    image: "../images/users/images6.avif",
    name: "أحمد السعيد",
    job: "مدير شركة التقنية الحديثة",
    comment:
      "شغل أحمد معانا كان حاجة تانية خالص. قدم حلول مبتكرة لكل المشاكل اللي واجهتنا. الموقع اللي عمله عدى كل توقعاتنا في التصميم والأداء.",
  },
];
var works = [
  {
    title: "موقع شخصي إبداعي",
    desc: "تصميم موقع شخصي بأسلوب عصري وألوان جريئة",
    image: "../images/works/images2.png",
    category: "design",
    tech: ["Prototype", "UX/UI", "Figma"],
  },
  {
    title: "تطبيق إدارة المهام",
    desc: "تطبيق ويب تفاعلي لإدارة المهام مع ميزات التعاون الجماعي",
    image: "../images/works/images3.png",
    category: "apps",
    tech: ["Tailwind", "Firebase", "Next.js"],
  },
  {
    title: "متجر إلكتروني متكامل",
    desc: "منصة تجارة إلكترونية متكاملة مع نظام دفع آمن وإدارة المنتجات",
    image: "../images/works/images1.png",
    category: "web",
    tech: ["MongoDB", "Node.js", "React"],
  },
  {
    title: "متجر أزياء فاخر",
    desc: "تصميم متجر أزياء للأثاث مع تجربة مستخدم استثنائية",
    image: "../images/works/images4.png",
    category: "commerce",
    tech: ["Sanity", "Stripe", "Next.js"],
  },
  {
    title: "لوحة تحليلات اجتماعية",
    desc: "منصة لتحليل وإدارة حسابات التواصل الاجتماعي",
    image: "../images/works/images5.png",
    category: "apps",
    tech: ["API", "Chart.js", "React"],
  },
  {
    title: "موقع شركة استشارية",
    desc: "موقع احترافي لشركة استشارات مع نظام حجز المواعيد",
    image: "../images/works/images6.png",
    category: "web",
    tech: ["Prisma", "TypeScript", "Next.js"],
  },
  {
    title: "تصميم تطبيق جوال",
    desc: "تصميم UI/UX كامل لتطبيق جوال متعدد الوظائف",
    image: "../images/works/images7.png",
    category: "design",
    tech: ["Sketch", "Adobe XD", "Figma"],
  },
  {
    title: "تطبيق لياقة بدنية",
    desc: "تطبيق متكامل لتتبع التمارين والتغذية والتقدم",
    image: "../images/works/images8.png",
    category: "apps",
    tech: ["Firebase", "Redux", "React Native"],
  },
  {
    title: "موقع مطعم وتوصيل",
    desc: "منصة طلب طعام مع تتبع الطلبات في الوقت الفعلي",
    image: "../images/works/images9.png",
    category: "web",
    tech: ["PostgreSQL", "Express", "React"],
  },
];

var option = 0;

setMode(currentMode);
function setMode(theme) {
  document.documentElement.classList.remove("dark", "light");
  document.documentElement.classList.add(theme);
}

mode.addEventListener("click", function (e) {
  e.preventDefault();

  var newmode = document.documentElement.classList.contains("dark")
    ? "light"
    : "dark";
  setMode(newmode);

  localStorage.setItem("theme", newmode);
});

displayWorks(works);

function displayWorks(list) {
  var cartona = "";
  for (var i = 0; i < list.length; i++) {
    cartona += `
   <div class="md:col-6 lg:col-4">
                  <section class="card overflow-hidden">
                    <div class="overflow-hidden position-relative image-layout">
                      <img
                        src=${list[i].image}
                        class="card-img-top image"
                        alt=${list[i].title}
                      />
                    </div>

                    <div class="card-body border-0">
                      <div
                        class="d-flex justify-content-between align-items-center"
                      >
                        <div
                          class="category px-3 py-1 rounded-pill d-flex justify-content-center align-items-center"
                        >
                          <span> ${list[i].category}</span>
                        </div>
                        <div
                          class="d-flex column-gap-2 justify-content-center align-items-center"
                        >
                          <a class="link-card px-2 py-1 rounded-3">
                            <i class="fa-solid fa-eye"></i>
                          </a>
                          <a class="link-card px-2 py-1 rounded-3">
                            <i class="fa-brands fa-github"></i>
                          </a>
                        </div>
                      </div>
                      <h3 class="title h4 fw-semibold">${list[i].title}</h3>
                      <p class="desc fg-4 mt-3 mb-3">
                       ${list[i].desc}
                      </p>
                      <ul class="d-flex gap-3 fs-sm ps-0 tech">
                       ${displayTech(list[i].tech)}
                      </ul>
                    </div>
                  </section>
                </div>`;
  }
  rowWork.innerHTML = cartona;
}

all.addEventListener("click", function () {
  for (var i = 0; i < tabLinks.length; i++) {
    tabLinks[i].classList.remove("active");
  }
  all.classList.add("active");
  displayWorks(works);
});
web.addEventListener("click", function () {
  var newlist = [];
  for (var i = 0; i < tabLinks.length; i++) {
    tabLinks[i].classList.remove("active");
  }
  web.classList.add("active");

  for (var j = 0; j < works.length; j++) {
    if (works[j].category == "web") {
      newlist.push(works[j]);
    }
  }
  displayWorks(newlist);
});

apps.addEventListener("click", function () {
  var newlist = [];
  for (var i = 0; i < tabLinks.length; i++) {
    tabLinks[i].classList.remove("active");
  }
  apps.classList.add("active");

  for (var j = 0; j < works.length; j++) {
    if (works[j].category == "apps") {
      newlist.push(works[j]);
    }
  }
  displayWorks(newlist);
});

design.addEventListener("click", function () {
  var newlist = [];
  for (var i = 0; i < tabLinks.length; i++) {
    tabLinks[i].classList.remove("active");
  }
  design.classList.add("active");

  for (var j = 0; j < works.length; j++) {
    if (works[j].category == "design") {
      newlist.push(works[j]);
    }
  }
  displayWorks(newlist);
});

commerce.addEventListener("click", function (e) {
  var newlist = [];
  for (var i = 0; i < tabLinks.length; i++) {
    tabLinks[i].classList.remove("active");
  }
  commerce.classList.add("active");

  for (var j = 0; j < works.length; j++) {
    if (works[j].category == "commerce") {
      newlist.push(works[j]);
    }
  }
  displayWorks(newlist);
});

function displayTech(list) {
  var res = "";
  for (var i = 0; i < 3; i++) {
    res += `
     <li class="px-3 py-1 rounded-5">
                          <span>${list[i]}</span>
                        </li>
    `;
  }
  return res;
}

function displaySidebar() {
  sidbar.classList.remove("d-none");
  var cartona = `
 <div
            class="header d-flex align-items-center p-5 justify-content-between"
          >
            <div>
              <i class="fa-solid fa-sliders"></i>
              <span class="fs-md fw-semibold">تخصيص المظهر </span>
            </div>
            <div
              class="py-1 px-2 rounded-circle xmark d-flex justify-content-center align-items-center"
            >
              <i class="fa-solid fa-xmark fg-4 fs-xs"></i>
            </div>
          </div>
          <div class="body h-75 overflow-y-scroll">
            <div class="body-font ms-5 me-5">
              <span class="fg-4 fs-md">
                <i class="fa-solid fa-a fs-sm"></i>
                <span class="fw-semibold">نوع الخط </span>
              </span>
              <div
                class="item rounded-7 mt-5 gap-9 mt-5 d-flex justify-content-between align-items-center"
                id="alex"
              >
                <div class="d-flex flex-column">
                  <span class="h4 fw-bold">Alexandria</span>
                  <span class="fg-4 fs-xs">Alexandria</span>
                </div>
                
                 <div
                  class="check p-3 rounded-circle d-flex justify-content-center align-items-center"
                  id="check"
                >
                  <i class="fa-solid fa-check fg-white"></i>
                </div>
              </div>

              <div
                class="item rounded-7 gap-9 mt-5 d-flex justify-content-between align-items-center"
                id="tajawal"
              >
                <div class="d-flex flex-column">
                  <span class="h4 fw-bold">Tajawal</span>
                  <span class="fg-4 fs-xs">Tajawal</span>
                </div>

                <div
                  class="check p-3 rounded-circle d-flex justify-content-center align-items-center"
                  id="check"
                >
                  <i class="fa-solid fa-check fg-white"></i>
                </div>
              </div>
                     
              <div
                class="item rounded-7 gap-9 mt-5 d-flex justify-content-between align-items-center mb-5"
                id="cairo"
              >
                <div class="d-flex flex-column">
                  <span class="h4 fw-bold">Cairo</span>
                  <span class="fg-4 fs-xs">Cairo</span>
                </div>

                <div
                  class="check p-3 rounded-circle d-flex justify-content-center align-items-center"
                  id="check"
                >
                  <i class="fa-solid fa-check fg-white"></i>
                </div>
              </div>
            </div>
            <div class="body-color ms-9 me-9">
              <span class="fg-4 fs-md">
                <i class="fa-solid fa-palette fs-sm"></i>
                <span class="fw-semibold"> لون الثيم </span>
                <div
                  class="item rounded-7 gap-2 mt-5 d-flex justify-content-start align-items-center flex-wrap mb-5"
                  id="cairo"
                >
                  <div
                    class="item-color-layout violet-blue rounded-circle d-flex justify-content-center align-items-center"
                  >
                    <div class="item-color rounded-circle"></div>
                  </div>

                  <div
                    class="item-color-layout red rounded-circle d-flex justify-content-center align-items-center"
                  >
                    <div class="item-color rounded-circle"></div>
                  </div>

                  <div
                    class="item-color-layout blue rounded-circle d-flex justify-content-center align-items-center"
                  >
                    <div class="item-color rounded-circle"></div>
                  </div>

                  <div
                    class="item-color-layout green rounded-circle d-flex justify-content-center align-items-center"
                  >
                    <div class="item-color rounded-circle"></div>
                  </div>

                  <div
                    class="item-color-layout orange rounded-circle d-flex justify-content-center align-items-center"
                  >
                    <div class="item-color rounded-circle"></div>
                  </div>

                  <div
                    class="item-color-layout blue rounded-circle d-flex justify-content-center align-items-center"
                  >
                    <div class="item-color rounded-circle"></div>
                  </div>
                </div>
              </span>
            </div>
          </div>
          <div class="footer">
            <div class="w-100  p-5 d-flex justify-content-center align-items-center">
              <button class="btn w-100 p-5 mt-5" id="clear">
                <i class="fa-solid fa-rotate-right"></i>
                <span> إعادة الضبط </span>
              </button>
            </div>
          </div>
`;
  sidbar.innerHTML = cartona;
  sidbar.style.cssText = `
right:0;
`;
}

gear.addEventListener("click", function () {
  displaySidebar();
  var colorVioletBlue = document.querySelector(".body-color .violet-blue");
  var colorRed = document.querySelector(".body-color .red");
  var colorBlue = document.querySelector(".body-color .blue");
  var colorGreen = document.querySelector(".body-color .green");
  var colorOrange = document.querySelector(".body-color .orange");
  var fontAlex = document.querySelector("#alex");
  var fontCairo = document.querySelector("#cairo");
  var fontTajawal = document.querySelector("#tajawal");
  var btnClear = document.querySelector("#clear");

  returnToDefault(
    btnClear,
    fontAlex,
    fontCairo,
    fontTajawal,
    colorVioletBlue,
    colorRed,
    colorBlue,
    colorGreen,
    colorOrange,
  );
  chooseFont(fontAlex, fontCairo, fontTajawal);
  chooseColor(colorVioletBlue, colorRed, colorBlue, colorGreen, colorOrange);
  closeSidebar();
});

function closeSidebar() {
  var xmark = document.querySelector(".fa-xmark");

  xmark.addEventListener("click", function () {
    sidbar.classList.add("d-none");
    sidbar.style.cssText = `
right:-50%;
`;
  });
}

function chooseFont(fontAlex, fontCairo, fontTajawal) {
  if (localStorage.getItem("changeFont") == "alex") {
    fontCairo.classList.remove("active");
    fontTajawal.classList.remove("active");
    fontAlex.classList.add("active");
  }
  if (localStorage.getItem("changeFont") == "cairo") {
    fontAlex.classList.remove("active");
    fontTajawal.classList.remove("active");
    fontCairo.classList.add("active");
  }
  if (localStorage.getItem("changeFont") == "tajawal") {
    fontAlex.classList.remove("active");
    fontTajawal.classList.add("active");
    fontCairo.classList.remove("active");
  }
  fontAlex.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();

    document.documentElement.classList.remove("alex", "tajawal", "cairo");
    localStorage.setItem("changeFont", "alex");
    document.documentElement.classList.add("alex");
    fontCairo.classList.remove("active");
    fontTajawal.classList.remove("active");
    fontAlex.classList.add("active");
  });
  fontCairo.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();

    document.documentElement.classList.remove("alex", "tajawal", "cairo");
    localStorage.setItem("changeFont", "cairo");
    document.documentElement.classList.add("cairo");
    fontAlex.classList.remove("active");
    fontTajawal.classList.remove("active");
    fontCairo.classList.add("active");
  });

  fontTajawal.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();

    document.documentElement.classList.remove("alex", "tajawal", "cairo");
    localStorage.setItem("changeFont", "tajawal");
    document.documentElement.classList.add("tajawal");
    fontAlex.classList.remove("active");
    fontTajawal.classList.add("active");
    fontCairo.classList.remove("active");
  });
}

function chooseColor(
  colorVioletBlue,
  colorRed,
  colorBlue,
  colorGreen,
  colorOrange,
) {
  if (localStorage.getItem("changeColor") == "Violet-blue") {
    colorVioletBlue.classList.add("active");
    colorBlue.classList.remove("active");
    colorRed.classList.remove("active");
    colorGreen.classList.remove("active");
    colorOrange.classList.remove("active");
  }
  if (localStorage.getItem("changeColor") == "red") {
    colorVioletBlue.classList.remove("active");
    colorBlue.classList.remove("active");
    colorRed.classList.add("active");
    colorGreen.classList.remove("active");
    colorOrange.classList.remove("active");
  }
  if (localStorage.getItem("changeColor") == "blue") {
    colorVioletBlue.classList.remove("active");
    colorBlue.classList.add("active");
    colorRed.classList.remove("active");
    colorGreen.classList.remove("active");
    colorOrange.classList.remove("active");
  }

  if (localStorage.getItem("changeColor") == "green") {
    colorVioletBlue.classList.remove("active");
    colorBlue.classList.remove("active");
    colorRed.classList.remove("active");
    colorGreen.classList.add("active");
    colorOrange.classList.remove("active");
  }

  if (localStorage.getItem("changeColor") == "orange") {
    colorVioletBlue.classList.remove("active");
    colorBlue.classList.remove("active");
    colorRed.classList.remove("active");
    colorGreen.classList.remove("active");
    colorOrange.classList.add("active");
  }
  colorVioletBlue.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    document.documentElement.classList.remove(
      "Violet-blue",
      "red",
      "blue",
      "green",
      "orange",
    );
    localStorage.setItem("changeColor", "Violet-blue");
    document.documentElement.classList.add(localStorage.getItem("changeColor"));
    colorVioletBlue.classList.add("active");
    colorBlue.classList.remove("active");
    colorRed.classList.remove("active");
    colorGreen.classList.remove("active");
    colorOrange.classList.remove("active");
  });

  colorRed.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    console.log("red");
    document.documentElement.classList.remove(
      "Violet-blue",
      "red",
      "blue",
      "green",
      "orange",
    );
    localStorage.setItem("changeColor", "red");
    document.documentElement.classList.add(localStorage.getItem("changeColor"));
    colorVioletBlue.classList.remove("active");
    colorBlue.classList.remove("active");
    colorRed.classList.add("active");
    colorGreen.classList.remove("active");
    colorOrange.classList.remove("active");
  });

  colorBlue.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    document.documentElement.classList.remove(
      "Violet-blue",
      "red",
      "blue",
      "green",
      "orange",
    );
    localStorage.setItem("changeColor", "blue");
    document.documentElement.classList.add(localStorage.getItem("changeColor"));
    colorVioletBlue.classList.remove("active");
    colorBlue.classList.add("active");
    colorRed.classList.remove("active");
    colorGreen.classList.remove("active");
    colorOrange.classList.remove("active");
  });

  colorOrange.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    document.documentElement.classList.remove(
      "Violet-blue",
      "red",
      "blue",
      "green",
      "orange",
    );
    localStorage.setItem("changeColor", "orange");
    document.documentElement.classList.add(localStorage.getItem("changeColor"));
    colorVioletBlue.classList.remove("active");
    colorBlue.classList.remove("active");
    colorRed.classList.remove("active");
    colorGreen.classList.remove("active");
    colorOrange.classList.add("active");
  });

  colorGreen.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    document.documentElement.classList.remove(
      "Violet-blue",
      "red",
      "blue",
      "green",
      "orange",
    );
    localStorage.setItem("changeColor", "green");
    document.documentElement.classList.add(localStorage.getItem("changeColor"));
    colorVioletBlue.classList.remove("active");
    colorBlue.classList.remove("active");
    colorRed.classList.remove("active");
    colorGreen.classList.add("active");
    colorOrange.classList.remove("active");
  });
}

function returnToDefault(
  btnClear,
  fontAlex,
  fontCairo,
  fontTajawal,
  colorVioletBlue,
  colorRed,
  colorBlue,
  colorGreen,
  colorOrange,
) {
  btnClear.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    document.documentElement.classList.remove("alex", "tajawal", "cairo");
    localStorage.setItem("changeFont", "cairo");
    document.documentElement.classList.add(localStorage.getItem("changeFont"));

    document.documentElement.classList.remove(
      "Violet-blue",
      "red",
      "blue",
      "green",
      "orange",
    );
    localStorage.setItem("changeColor", "Violet-blue");
    document.documentElement.classList.add(localStorage.getItem("changeColor"));
    chooseColor(colorVioletBlue, colorRed, colorBlue, colorGreen, colorOrange);
    chooseFont(fontAlex, fontCairo, fontTajawal);
  });
}

localStorage.setItem("navactive", "home");
var activenav = "";
window.addEventListener("scroll", function () {
  var current = "";
  for (var i = 0; i < sections.length; i++) {
    var top = sections[i].offsetTop - 700;
    if (window.scrollY >= top) {
      current = sections[i].id;
      activenav = sections[i].id;
    }
  }

  for (var j = 0; j < links.length; j++) {
    links[j].classList.remove("active");
    if (links[j].getAttribute("href") === `#${current}`) {
      links[j].classList.add("active");
      addRocket();
    }
  }

  localStorage.setItem("navactive", activenav);
});
var rocket = document.querySelector(".rocket");

if (localStorage.getItem("navactive")) {
  for (var i = 0; i < links.length; i++) {
    links[i].classList.remove("active");
    if (
      links[i].getAttribute("href") === `#${localStorage.getItem("navactive")}`
    )
      links[i].classList.add("active");
  }
  addRocket();
}

function addRocket() {
  if (localStorage.getItem("navactive") != "home") {
    rocket.classList.add("active");
  } else {
    rocket.classList.remove("active");
  }
}

function displayOpinions() {
  var cartona = "";
  for (var i = 0; i < 3; i++) {
    var x = (i + option) % users.length;

    cartona += ` <div class="md:col-6 lg:col-4">
                    <div
                      class="opion-card p-5 rounded-5 d-flex flex-column row-gap-5"
                    >
                      <div
                        class="person d-flex justify-content-start align-items-start gap-5"
                      >
                        <span class="avatar avatar-lg">
                          <img
                            class="avatar-img"
                            src=${users[x].image}
                            alt="mdo"
                          />
                        </span>
                        <div class="name d-flex flex-column gap-1">
                          <span class="name">${users[x].name}</span>
                          <span class="fg-4 fs-sm job">${users[x].job}</span>
                        </div>
                      </div>
                      <div class="stars d-flex align-items-start mt-3">
                        <i class="fa-solid fa-star orange fs-sm"></i>
                        <i class="fa-solid fa-star orange fs-sm"></i>
                        <i class="fa-solid fa-star orange fs-sm"></i>
                        <i class="fa-solid fa-star orange fs-sm"></i>
                        <i class="fa-solid fa-star orange fs-sm"></i>
                      </div>
                      <div class="comment">
                        <p class="fs-sm">
                          "${users[x].comment}"
                        </p>
                      </div>
                    </div>
                  </div>`;
  }
  document.querySelector(".opions .row").innerHTML = cartona;
}
displayOpinions();

scrollright.addEventListener("click", function () {
  if (option == 3) {
    option = 0;
    displayOpinions();
    Dots(option);
    return;
  }
  console.log(option);
  option++;
  displayOpinions();
  Dots(option);
});

scrollleft.addEventListener("click", function () {
  if (option == 0) {
    option = 3;
    displayOpinions();
    Dots(option);

    return;
  }
  option--;
  console.log(option);
  displayOpinions();
  Dots(option);
});

for (var i = 0; i < dots.length; i++) {
  dots[i].addEventListener("click", function () {
    for (var j = 0; j < dots.length; j++) {
      dots[j].classList.remove("active");
    }
    option = this.id;
    this.classList.add("active");
    displayOpinions();
  });
}
function Dots(op) {
  for (var i = 0; i < dots.length; i++) {
    dots[i].classList.remove("active");
  }

  dots[op].classList.add("active");
}

var validationarray = [
  { name: "", valid: false, messageEmpty: "يرجي ادخال الاسم كامل" },
  {
    email: "",
    valid: false,
    messageEmpty: "يرجي ادخال بريد الكتروني",
    messageWrong: "يرجي ادخال بريد صحيح",
  },
  { phone: "", valid: false, messageWrong: "يرجي ادخال رقم هاتف صحيح" },
  {
    desc: "",
    valid: false,
    messageEmpty: "يرجي ادخال تفاصيل المشروع",
    messageWrong: "يرجي ادخال المزيد من التفاصيل",
  },
];

function validation() {
  var regexname = /.+/;
  var regexemail = /^[a-zA-Z0-9]+@(gmail|yahoo|chrome)\.com$/;
  var regexphone = /^(\+2)?01[0-25][0-9]{8}$/;
  var regexdesc = /.{10,}/;

  if (regexname.test(validationarray[0].name)) {
    validationarray[0].valid = true;
    document.querySelector("#name + .form-text").innerHTML = "";
  } else {
    document.querySelector("#name + .form-text").innerHTML =
      validationarray[0].messageEmpty;
  }

  if (
    regexemail.test(validationarray[1].email) &&
    validationarray[1].email !== ""
  ) {
    validationarray[1].valid = true;
    document.querySelector("#email + .form-text").innerHTML = "";
  } else if (validationarray[1].email === "") {
    document.querySelector("#email + .form-text").innerHTML =
      validationarray[1].messageEmpty;
    validationarray[1].valid = false;
  } else {
    document.querySelector("#email + .form-text").innerHTML =
      validationarray[1].messageWrong;
    validationarray[1].valid = false;
  }
  if (validationarray[2].phone === "") {
    validationarray[2].valid = true;
    document.querySelector("#phone + .form-text").innerHTML = "";
    console.log("empty");
  } else if (regexphone.test(validationarray[2].phone)) {
    validationarray[2].valid = true;
    document.querySelector("#phone + .form-text").innerHTML = "";
  } else {
    document.querySelector("#phone + .form-text").innerHTML =
      validationarray[2].messageWrong;
    validationarray[2].valid = false;
    console.log("wrong");
  }

  if (
    regexdesc.test(validationarray[3].desc) &&
    validationarray[3].desc !== ""
  ) {
    validationarray[3].valid = true;
    document.querySelector("#desc + .form-text").innerHTML = "";
  } else if (validationarray[3].desc === "") {
    document.querySelector("#desc + .form-text").innerHTML =
      validationarray[3].messageEmpty;
    validationarray[3].valid = false;
  } else {
    document.querySelector("#desc + .form-text").innerHTML =
      validationarray[3].messageWrong;
    validationarray[3].valid = false;
  }
}

inputname.addEventListener("input", function (e) {
  validationarray[0].name = inputname.value.trim();
  validation();
});
inputemail.addEventListener("input", function (e) {
  validationarray[1].email = inputemail.value.trim();
  validation();
});

inputphone.addEventListener("input", function (e) {
  validationarray[2].phone = inputphone.value;
  validation();
});
inputdesc.addEventListener("input", function () {
  validationarray[3].desc = inputdesc.value;
  validation();
});
form.addEventListener("submit", function (e) {
  e.preventDefault();
  if (
    validationarray[0].valid &&
    validationarray[1].valid &&
    validationarray[2].valid&&
    validationarray[3].valid
  ) {
    Swal.fire({
      title: "تم إرسال رسالتك بنجاح!",
      text: "شكراً لتواصلك. سأرد عليك في أقرب وقت ممكن.",
      icon: "success",
      timer: 3000,
      confirmButtonText: "حسناً",
    });
  } else {
    validation();
  }
});
