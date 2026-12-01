const app = document.getElementById("app");

fetch("/data.json")
  .then(function (response) {
    return response.json();
  })
  .then(function (data) {
    const navigationLinks = data.navigation
      .map(function (link) {
        return `<a class="nav-link" href="${link.href}">${link.label}</a>`;
      })
      .join("");

    const galleryImages = [
      data.introduction.images[data.introduction.images.length - 1],
      ...data.introduction.images,
      data.introduction.images[0]
    ];

    const galleryCards = galleryImages
      .map(function (image) {
        return `<img class="gallery-image" src="${image.src}" alt="${image.alt}">`;
      })
      .join("");

    const goalCards = data.goals.cards
      .map(function (goal) {
        return `
          <article class="goal-card" id="${goal.id}">
            <img class="goal-image" src="${goal.image}" alt="${goal.alt}">
            <div class="goal-shade"></div>
            <button class="goal-arrow" type="button" data-url="${goal.url}" aria-label="Read more about ${goal.title}">
              &#8599;
            </button>
            <p class="goal-name">${goal.label}</p>
          </article>
        `;
      })
      .join("");

    const blogCards = data.blog.articles
      .map(function (article) {
        return `
          <article class="blog-card">
            <div class="blog-image-wrap">
              <img class="blog-image" src="${article.image}" alt="${article.alt}">
              <span class="blog-category">${article.category}</span>
            </div>
            <h3 class="blog-card-title">${article.title}</h3>
            <p class="blog-card-description">${article.description}</p>
          </article>
        `;
      })
      .join("");

    const guideIcons = {
      leaf: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.5 4.5C11.4 4.5 5 7.5 5 14.2c0 3 2 5.3 5.2 5.3 6.4 0 9.3-7.1 9.3-15Z" fill="white"/><path d="M6.5 21c2.3-3.8 5.4-7.1 9.7-10.2" fill="none" stroke="#124f50" stroke-width="1.5"/></svg>',
      sprout: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20v-6m0 1C6.5 15 4 12.5 4 8c5 0 8 2.4 8 7Zm0-3c0-5.5 3-8 8-8 0 4.8-2.7 8-8 8Z" fill="white"/></svg>',
      thumb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 11 12.1 4c.5-.8 1.8-.5 1.8.5v4H19a2 2 0 0 1 1.9 2.5l-1.6 7a2 2 0 0 1-1.9 1.5H8Zm-4 0h3v9H4z" fill="white"/></svg>',
      people: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3" fill="white"/><circle cx="17" cy="9" r="2.5" fill="white"/><path d="M3 19c0-3.2 2.4-5.5 6-5.5s6 2.3 6 5.5v1H3Zm11-4.5c3.5-.5 7 1.2 7 4.5v1h-5v-1c0-1.8-.7-3.4-2-4.5Z" fill="white"/></svg>'
    };

    const guideSteps = data.guide.steps
      .map(function (step) {
        return `
          <div class="guide-step">
            <div class="guide-icon">${guideIcons[step.icon]}</div>
            <div>
              <p class="guide-number">${step.number}</p>
              <h3 class="guide-step-title">${step.title}</h3>
              <p class="guide-step-description">${step.description}</p>
            </div>
          </div>
        `;
      })
      .join("");

    app.innerHTML = `
      <header class="site-header">
        <a class="brand" href="#home">
          <svg class="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
            <path d="M16 3.5c4.2 0 4.2 6.2 0 12.5-4.2-6.3-4.2-12.5 0-12.5Z"/>
            <path d="M28.5 16c0 4.2-6.2 4.2-12.5 0 6.3-4.2 12.5-4.2 12.5 0Z"/>
            <path d="M16 28.5c-4.2 0-4.2-6.2 0-12.5 4.2 6.3 4.2 12.5 0 12.5Z"/>
            <path d="M3.5 16c0-4.2 6.2-4.2 12.5 0-6.3 4.2-12.5 4.2-12.5 0Z"/>
            <path d="M7.2 7.2c3-3 7.2 1.6 8.8 8.8-7.2-1.6-11.8-5.8-8.8-8.8Z"/>
            <path d="M24.8 7.2c3 3-1.6 7.2-8.8 8.8 1.6-7.2 5.8-11.8 8.8-8.8Z"/>
            <path d="M24.8 24.8c-3 3-7.2-1.6-8.8-8.8 7.2 1.6 11.8 5.8 8.8 8.8Z"/>
            <path d="M7.2 24.8c-3-3 1.6-7.2 8.8-8.8-1.6 7.2-5.8 11.8-8.8 8.8Z"/>
          </svg>
          ${data.brand}
        </a>
        <button class="menu-toggle" aria-label="Open navigation" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
        <nav class="navigation" aria-label="Main navigation">
          ${navigationLinks}
          <a class="nav-action" href="${data.action.href}">${data.action.label}</a>
        </nav>
      </header>
      <main>
        <section class="hero" id="home">
          <img class="hero-image" src="${data.hero.image}" alt="Wind turbines at sea">
          <div class="hero-shade"></div>
          <h1 class="hero-title">${data.hero.heading}</h1>
          <div class="hero-bottom">
            <p class="hero-description">${data.hero.description}</p>
            <p class="hero-tagline">${data.hero.tagline}</p>
          </div>
        </section>
        <section class="introduction" id="why-it-matters">
          <p class="intro-label">${data.introduction.label}</p>
          <p class="intro-copy">
            <span class="intro-lead">${data.introduction.lead}</span>
            <span class="intro-text">${data.introduction.text}</span>
          </p>
          <a class="intro-button" href="${data.introduction.buttonHref}">
            ${data.introduction.buttonLabel}
          </a>
          <div class="gallery">
            <div class="gallery-window">
              <div class="gallery-track">${galleryCards}</div>
            </div>
            <button class="gallery-arrow gallery-previous" type="button" aria-label="Previous image">
              &#8592;
            </button>
            <button class="gallery-arrow gallery-next" type="button" aria-label="Next image">
              &#8594;
            </button>
          </div>
        </section>
        <section class="goals-section" id="goals">
          <p class="goals-label">${data.goals.label}</p>
          <h2 class="goals-heading">
            <span>${data.goals.heading[0]}</span>
            <span>${data.goals.heading[1]}</span>
          </h2>
          <div class="goal-grid">${goalCards}</div>
          <div class="goals-footer">
            <p>${data.goals.description}</p>
            <a class="goals-button" href="${data.goals.buttonHref}">
              ${data.goals.buttonLabel}
            </a>
          </div>
        </section>
        <section class="priorities-section">
          <div class="priorities-left">
            <img class="priorities-image" src="${data.priorities.image}" alt="${data.priorities.imageAlt}">
            <p class="priorities-label">${data.priorities.label}</p>
          </div>
          <div class="priorities-list">
            ${data.priorities.items
              .map(function (item, index) {
                return `
                  <div class="priority-row${index === 0 ? " first-priority" : ""}">
                    <h2 class="priority-title">${item.text}</h2>
                    <a class="priority-arrow" href="${item.href}" aria-label="Explore: ${item.text}">
                      &#8599;
                    </a>
                  </div>
                `;
              })
              .join("")}
          </div>
        </section>
        <section class="blog-section" id="blog">
          <p class="blog-label">${data.blog.label}</p>
          <h2 class="blog-heading">${data.blog.heading}</h2>
          <p class="blog-description">${data.blog.description}</p>
          <a class="blog-button" href="${data.blog.buttonHref}">
            ${data.blog.buttonLabel}
          </a>
          <div class="blog-grid">${blogCards}</div>
        </section>
        <section class="guide-section">
          <div class="guide-intro">
            <h2 class="guide-heading">
              <span>${data.guide.heading[0]}</span>
              <span>${data.guide.heading[1]}</span>
            </h2>
            <p class="guide-description">${data.guide.description}</p>
            <a class="guide-button" href="${data.guide.buttonHref}">
              ${data.guide.buttonLabel}
            </a>
          </div>
          <div class="guide-list">${guideSteps}</div>
        </section>
        <section class="newsletter-section" id="newsletter">
          <div class="newsletter-card">
            <div class="newsletter-intro">
              <h2>${data.newsletter.heading}</h2>
              <p>${data.newsletter.description}</p>
            </div>
            <form class="newsletter-form">
              <p class="newsletter-form-label">${data.newsletter.formLabel}</p>
              <div class="newsletter-fields">
                <input type="text" name="firstName" placeholder="${data.newsletter.firstNamePlaceholder}" aria-label="First name">
                <input type="text" name="lastName" placeholder="${data.newsletter.lastNamePlaceholder}" aria-label="Last name">
                <textarea name="comment" placeholder="${data.newsletter.commentPlaceholder}" aria-label="Comment"></textarea>
              </div>
              <div class="newsletter-submit-row">
                <input type="email" name="email" placeholder="${data.newsletter.emailPlaceholder}" aria-label="Email">
                <button type="submit">${data.newsletter.buttonLabel}</button>
              </div>
              <p class="newsletter-privacy">
                ${data.newsletter.privacyText}
                <span>${data.newsletter.privacyLabel}</span>
              </p>
            </form>
          </div>
        </section>
      </main>
      <footer class="site-footer">
        <div class="footer-top">
          <div class="footer-brand">
            <a class="footer-brand-name" href="#home">
              <svg class="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
                <path d="M16 3.5c4.2 0 4.2 6.2 0 12.5-4.2-6.3-4.2-12.5 0-12.5Z"/>
                <path d="M28.5 16c0 4.2-6.2 4.2-12.5 0 6.3-4.2 12.5-4.2 12.5 0Z"/>
                <path d="M16 28.5c-4.2 0-4.2-6.2 0-12.5 4.2 6.3 4.2 12.5 0 12.5Z"/>
                <path d="M3.5 16c0-4.2 6.2-4.2 12.5 0-6.3 4.2-12.5 4.2-12.5 0Z"/>
                <path d="M7.2 7.2c3-3 7.2 1.6 8.8 8.8-7.2-1.6-11.8-5.8-8.8-8.8Z"/>
                <path d="M24.8 7.2c3 3-1.6 7.2-8.8 8.8 1.6-7.2 5.8-11.8 8.8-8.8Z"/>
                <path d="M24.8 24.8c-3 3-7.2-1.6-8.8-8.8 7.2 1.6 11.8 5.8 8.8 8.8Z"/>
                <path d="M7.2 24.8c-3-3 1.6-7.2 8.8-8.8-1.6 7.2-5.8 11.8-8.8 8.8Z"/>
              </svg>
              ${data.brand}
            </a>
            <p>${data.footer.description}</p>
          </div>
          ${data.footer.columns
            .map(function (column) {
              return `
                <div class="footer-column">
                  <h2>${column.heading}</h2>
                  ${column.links
                    .map(function (link) {
                      return `<a href="${link.href}">${link.label}</a>`;
                    })
                    .join("")}
                </div>
              `;
            })
            .join("")}
        </div>
        <div class="footer-bottom">
          <p>${data.footer.copyright}</p>
          <div class="footer-legal">
            ${data.footer.legalLinks
              .map(function (link) {
                return `<a href="${link.href}">${link.label}</a>`;
              })
              .join("")}
          </div>
        </div>
        <p class="footer-wordmark" aria-hidden="true">${data.brand}</p>
      </footer>
    `;

    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".navigation");
    const galleryTrack = document.querySelector(".gallery-track");
    const galleryWindow = document.querySelector(".gallery-window");
    const galleryCardsOnPage = document.querySelectorAll(".gallery-image");

    document
      .querySelector(".newsletter-form")
      .addEventListener("submit", function (event) {
        event.preventDefault();
      });
    let activeGalleryImage = 2;
    let galleryIsMoving = false;

    function moveGallery(animate) {
      const imageWidth = galleryCardsOnPage[0].offsetWidth;
      const imageGap = 18;
      const leftPosition =
        galleryWindow.offsetWidth / 2 -
        imageWidth / 2 -
        activeGalleryImage * (imageWidth + imageGap);

      galleryTrack.style.transition = animate ? "transform 600ms ease" : "none";
      galleryTrack.style.transform = "translateX(" + leftPosition + "px)";
    }

    function changeGalleryImage(direction) {
      if (galleryIsMoving) {
        return;
      }

      activeGalleryImage += direction;
      galleryIsMoving = true;
      moveGallery(true);
    }

    menuButton.addEventListener("click", function () {
      navigation.classList.toggle("show");
      const menuIsOpen = navigation.classList.contains("show");
      menuButton.setAttribute("aria-expanded", menuIsOpen);
    });

    navigation.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        navigation.classList.remove("show");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });

    document
      .querySelector(".gallery-previous")
      .addEventListener("click", function () {
        changeGalleryImage(-1);
      });

    document.querySelector(".gallery-next").addEventListener("click", function () {
      changeGalleryImage(1);
    });

    document.querySelectorAll(".goal-arrow").forEach(function (button) {
      button.addEventListener("click", function () {
        window.open(button.dataset.url, "_blank", "noopener");
      });
    });

    galleryTrack.addEventListener("transitionend", function () {
      if (activeGalleryImage === 0) {
        activeGalleryImage = data.introduction.images.length;
        moveGallery(false);
      } else if (activeGalleryImage === data.introduction.images.length + 1) {
        activeGalleryImage = 1;
        moveGallery(false);
      }

      galleryIsMoving = false;
    });

    window.addEventListener("resize", function () {
      moveGallery(false);
    });

    moveGallery(false);
  })
  .catch(function (error) {
    console.error("Could not load the page content:", error);
    app.textContent = "Sorry, this page could not be loaded.";
  });
