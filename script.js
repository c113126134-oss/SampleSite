(function () {
  const ord1Cards = Array.from(document.querySelectorAll("#mpOrd1Grid .mp-t1-card"));
  const ord1Heading = document.getElementById("mpOrd1Heading");
  const ord1Prev = document.getElementById("mpOrd1Prev");
  const ord1Next = document.getElementById("mpOrd1Next");

  const ord2Slides = [
    {
      code: "01 / OSS推廣",
      title: "2026藍海共學力：社教館與原民學校OSS推廣行動」種子講師培訓營",
      url: "https://cfmar.nkust.edu.tw/var/file/51/1051/img/319813030.jpg"
    },
    {
      code: "02 / 模擬試教",
      title: "種子教練模擬試教",
      url: "https://i.ibb.co/kgKHWDBT/IMG-0598.jpg"
    },
    {
      code: "03 / 入校教學",
      title: "2026藍海共學力 海洋科學序列教材（OSS）原民學校入校教學",
      url: "https://cfmar.nkust.edu.tw/var/file/51/1051/img/2.jpg"
    },
    {
      code: "04 / 國際工作",
      title: "亞洲CoralWatch珊瑚礁保育親善大使基地課程發展國際工作",
      url: "https://i.ibb.co/fGxch7fN/IMG-0599.jpg"
    }
  ];

  const ord2Heading = document.getElementById("mpOrd2Heading");
  const ord2Center = document.querySelector("#mpOrd2Triad .mp-t3-center");
  const ord2CenterImg = document.getElementById("mpOrd2CenterImg");
  const ord2CenterCode = document.getElementById("mpOrd2CenterCode");
  const ord2CenterTitle = document.getElementById("mpOrd2CenterTitle");
  const ord2LeftCode = document.getElementById("mpOrd2LeftCode");
  const ord2LeftTitle = document.getElementById("mpOrd2LeftTitle");
  const ord2RightCode = document.getElementById("mpOrd2RightCode");
  const ord2RightTitle = document.getElementById("mpOrd2RightTitle");
  const ord2Prev = document.getElementById("mpOrd2Prev");
  const ord2Next = document.getElementById("mpOrd2Next");
  const heroDotBtn = document.getElementById("mpHeroDotBtn");

  let ord1FocusIdx = 0;
  let ord2Idx = 1;
  let timer = null;

  function renderOrd1(nextIdx) {
    if (!ord1Cards.length) return;
    ord1FocusIdx = (nextIdx + ord1Cards.length) % ord1Cards.length;

    // 照片與卡片位置完全不動，只移動藍框
    ord1Cards.forEach((card, i) => {
      card.classList.toggle("is-t1-active", i === ord1FocusIdx);
    });

    // 上方黑字跟著目前有藍框的那張卡片標題變
    const activeTitle = ord1Cards[ord1FocusIdx].querySelector(".mp-t1-title");
    if (ord1Heading && activeTitle) {
      ord1Heading.textContent = activeTitle.textContent;
    }
  }

  function renderOrd2(nextIdx) {
    ord2Idx = (nextIdx + ord2Slides.length) % ord2Slides.length;
    const len = ord2Slides.length;

    const leftItem = ord2Slides[(ord2Idx - 1 + len) % len];
    const centerItem = ord2Slides[ord2Idx];
    const rightItem = ord2Slides[(ord2Idx + 1) % len];

    if (ord2LeftCode) ord2LeftCode.textContent = leftItem.code;
    if (ord2LeftTitle) ord2LeftTitle.textContent = leftItem.title;

    if (ord2CenterImg) ord2CenterImg.style.backgroundImage = `url('${centerItem.url}')`;
    if (ord2CenterCode) ord2CenterCode.textContent = centerItem.code;
    if (ord2CenterTitle) ord2CenterTitle.textContent = centerItem.title;

    if (ord2RightCode) ord2RightCode.textContent = rightItem.code;
    if (ord2RightTitle) ord2RightTitle.textContent = rightItem.title;

    if (ord2Heading) {
      ord2Heading.textContent = centerItem.title;
    }
  }

  function startAuto() {
    stopAuto();
    timer = window.setInterval(() => {
      renderOrd1(ord1FocusIdx + 1);
      renderOrd2(ord2Idx + 1);
    }, 3500);
  }

  function stopAuto() {
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
  }

  if (ord1Prev) {
    ord1Prev.addEventListener("click", () => {
      renderOrd1(ord1FocusIdx - 1);
      startAuto();
    });
  }

  if (ord1Next) {
    ord1Next.addEventListener("click", () => {
      renderOrd1(ord1FocusIdx + 1);
      startAuto();
    });
  }

  ord1Cards.forEach((card, i) => {
    card.addEventListener("click", () => {
      renderOrd1(i);
      startAuto();
    });
  });

  if (ord2Prev) {
    ord2Prev.addEventListener("click", () => {
      renderOrd2(ord2Idx - 1);
      startAuto();
    });
  }

  if (ord2Next) {
    ord2Next.addEventListener("click", () => {
      renderOrd2(ord2Idx + 1);
      startAuto();
    });
  }

  if (ord2Center) {
    ord2Center.addEventListener("click", () => {
      renderOrd2(ord2Idx + 1);
      startAuto();
    });
  }

  if (heroDotBtn) {
    heroDotBtn.addEventListener("click", () => {
      renderOrd1(ord1FocusIdx + 1);
      renderOrd2(ord2Idx + 1);
      startAuto();
    });
  }

  renderOrd1(0);
  renderOrd2(1);
  startAuto();
})();