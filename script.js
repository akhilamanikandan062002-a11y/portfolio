/* ==========================================================================
   PORTFOLIO ENGINE & INTERACTIVE CONTROLLER
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================================================
  // STATE MANAGEMENT & LOCAL STORAGE SCHEMA
  // ==========================================================================
  
  const defaultData = {
    identity: {
      name: "Akhila PM",
      role: "Office Administrator & Operations Coordinator",
      badge: "B.Voc Graduate & Administrator",
      heroDesc: "Professional Office Administrator with 2 years of experience managing office operations and workflows at NextGen Pro Innovations & Edupark. Passionate about efficiency, coordination, and administrative systems.",
      email: "akhilamanikandan062002@gmail.com"
    },
    images: {
      avatar: "", // empty means use CSS gradient
      proj1: "",
      proj2: "",
      proj3: ""
    },
    sections: {
      about1: "I am a dedicated Office Administration professional with a B.Voc degree and two years of experience in administrative operations. I specialize in managing office workflows, maintaining records, handling documentation, coordinating schedules, and providing administrative support to ensure smooth day-to-day business operations.",
      about2: "I am committed to delivering high-quality administrative support while continuously enhancing my professional knowledge and contributing to the success of the organization",
      stat1Num: "2+",
      stat1Lbl: "Projects Completed",
      stat2Num: "4+",
      stat2Lbl: "Tech Languages",
      stat3Num: "A+",
      stat3Lbl: "Design Quality",
      stat4Num: "100%",
      stat4Lbl: "Client Focus",
      proj1Title: "Cake shop App",
      proj1Desc: "Developed a full-stack web application for a cake shop, enabling customers to browse products, place orders, and manage their accounts. Built the backend using Python (Django) and MySQL for data management and order processing, while the frontend was developed with HTML, CSS, JavaScript, and Bootstrap to provide a responsive and user-friendly experience",
      proj2Title: "Smart Farming App",
      proj2Desc: "Developed a full-stack web application designed to support farmers in managing agricultural activities efficiently. Built the backend using Python (Django) and MySQL, and developed a responsive frontend using HTML, CSS, JavaScript, and Bootstrap. Implemented features such as crop management, farm activity tracking, agricultural information updates, and user-friendly dashboards to enhance productivity and decision-making.",
      proj3Title: "Online Farm Management",
      proj3Desc: "An agricultural logistics application optimizing crop records, storage tracking, and order schedules. Facilitates rural tracking systems with minimal administrative overhead."
    },
    theme: {
      hue: "270",
      blurStrength: "16",
      cursorEnabled: true,
      mode: "light" // "dark" or "light"
    }
  };

  let portfolioData = JSON.parse(localStorage.getItem('portfolio_data')) || {...defaultData};
  let inboxMessages = JSON.parse(localStorage.getItem('inbox_messages')) || [];

  // Deep copy safety for defaultData
  if (!portfolioData.identity) portfolioData = JSON.parse(JSON.stringify(defaultData));

  // ==========================================================================
  // DOM ELEMENT SELECTORS
  // ==========================================================================
  
  // Target display nodes in portfolio
  const displayNodes = {
    logoText: document.getElementById('nav-logo-text'),
    heroName: document.getElementById('hero-name-elem'),
    heroRole: document.getElementById('hero-role-elem'),
    heroBadge: document.getElementById('hero-badge-elem'),
    heroDesc: document.getElementById('hero-desc-elem'),
    cardName: document.getElementById('card-name-elem'),
    cardRole: document.getElementById('card-role-elem'),
    footerName: document.getElementById('footer-name-elem'),
    
    // Images
    profileView: document.getElementById('profile-image-view'),
    profilePlaceholder: document.getElementById('profile-image-placeholder'),
    profileViewContainer: document.getElementById('profile-image-container'),
    projImg1: document.getElementById('project-img-view-1'),
    projOverlay1: document.getElementById('project-img-overlay-1'),
    projImg2: document.getElementById('project-img-view-2'),
    projOverlay2: document.getElementById('project-img-overlay-2'),
    projImg3: document.getElementById('project-img-view-3'),
    projOverlay3: document.getElementById('project-img-overlay-3'),
    
    // About / Stats
    aboutText1: document.getElementById('about-text-1'),
    aboutText2: document.getElementById('about-text-2'),
    stat1Num: document.getElementById('stat-1-num'),
    stat1Lbl: document.getElementById('stat-1-lbl'),
    stat2Num: document.getElementById('stat-2-num'),
    stat2Lbl: document.getElementById('stat-2-lbl'),
    stat3Num: document.getElementById('stat-3-num'),
    stat3Lbl: document.getElementById('stat-3-lbl'),
    stat4Num: document.getElementById('stat-4-num'),
    stat4Lbl: document.getElementById('stat-4-lbl'),
    
    // Project Info
    proj1Title: document.getElementById('proj-1-title'),
    proj1Desc: document.getElementById('proj-1-desc'),
    proj2Title: document.getElementById('proj-2-title'),
    proj2Desc: document.getElementById('proj-2-desc'),
    proj3Title: document.getElementById('proj-3-title'),
    proj3Desc: document.getElementById('proj-3-desc'),
    
    // Contact
    emailLink: document.getElementById('contact-email-link'),
    emailText: document.getElementById('contact-email-text')
  };

  // Customizer Input Controls
  const editorInputs = {
    name: document.getElementById('editor-name'),
    role: document.getElementById('editor-role'),
    badge: document.getElementById('editor-badge'),
    heroDesc: document.getElementById('editor-hero-desc'),
    email: document.getElementById('editor-email'),
    
    // Files
    fileAvatar: document.getElementById('upload-avatar-file'),
    fileProj1: document.getElementById('upload-proj-1-file'),
    fileProj2: document.getElementById('upload-proj-2-file'),
    fileProj3: document.getElementById('upload-proj-3-file'),
    
    // Upload Previews
    previewAvatar: document.getElementById('avatar-upload-preview'),
    previewProj1: document.getElementById('proj-1-upload-preview'),
    previewProj2: document.getElementById('proj-2-upload-preview'),
    previewProj3: document.getElementById('proj-3-upload-preview'),
    
    // About
    about1: document.getElementById('editor-about-1'),
    about2: document.getElementById('editor-about-2'),
    stat1Num: document.getElementById('editor-stat-1-num'),
    stat1Lbl: document.getElementById('editor-stat-1-lbl'),
    stat2Num: document.getElementById('editor-stat-2-num'),
    stat2Lbl: document.getElementById('editor-stat-2-lbl'),
    
    // Project info
    proj1Title: document.getElementById('editor-proj-1-title'),
    proj1Desc: document.getElementById('editor-proj-1-desc'),
    proj2Title: document.getElementById('editor-proj-2-title'),
    proj2Desc: document.getElementById('editor-proj-2-desc'),
    proj3Title: document.getElementById('editor-proj-3-title'),
    proj3Desc: document.getElementById('editor-proj-3-desc'),
    
    // Theme options
    hue: document.getElementById('editor-accent-hue'),
    blur: document.getElementById('editor-blur-strength'),
    cursorToggle: document.getElementById('editor-cursor-toggle')
  };

  // ==========================================================================
  // ELASTIC CUSTOM CURSOR MECHANICS
  // ==========================================================================
  const cursorDot = document.getElementById('cursor-dot');
  const cursorOutline = document.getElementById('cursor-outline');
  
  let mouseX = 0, mouseY = 0; // Target position
  let dotX = 0, dotY = 0;     // Current dot coordinates
  let outlineX = 0, outlineY = 0; // Current outline coordinates
  
  // Mouse position listener
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Smooth elastic frame loop
  function updateCursorCoordinates() {
    // Instant dot movement
    dotX += (mouseX - dotX) * 0.3;
    dotY += (mouseY - dotY) * 0.3;
    
    if (cursorDot) {
      cursorDot.style.left = dotX + 'px';
      cursorDot.style.top = dotY + 'px';
    }

    // Elastic delayed outline movement
    outlineX += (mouseX - outlineX) * 0.12;
    outlineY += (mouseY - outlineY) * 0.12;
    
    if (cursorOutline) {
      cursorOutline.style.left = outlineX + 'px';
      cursorOutline.style.top = outlineY + 'px';
    }

    requestAnimationFrame(updateCursorCoordinates);
  }
  requestAnimationFrame(updateCursorCoordinates);

  // Hover states on link elements
  function bindCursorHoverListeners() {
    const interactives = document.querySelectorAll('a, button, input, textarea, .slider-switch, .btn-upload-trigger');
    interactives.forEach(el => {
      // Remove to prevent multiple bindings
      el.removeEventListener('mouseenter', onMouseEnterInteractive);
      el.removeEventListener('mouseleave', onMouseLeaveInteractive);
      
      el.addEventListener('mouseenter', onMouseEnterInteractive);
      el.addEventListener('mouseleave', onMouseLeaveInteractive);
    });
  }

  function onMouseEnterInteractive() {
    document.body.classList.add('custom-cursor-hover');
  }

  function onMouseLeaveInteractive() {
    document.body.classList.remove('custom-cursor-hover');
  }

  // ==========================================================================
  // BACKGROUND PARALLAX EFFECTS
  // ==========================================================================
  const orb1 = document.getElementById('orb-1');
  const orb2 = document.getElementById('orb-2');
  const orb3 = document.getElementById('orb-3');

  window.addEventListener('mousemove', (e) => {
    const xRatio = (e.clientX / window.innerWidth) - 0.5;
    const yRatio = (e.clientY / window.innerHeight) - 0.5;

    if (orb1) orb1.style.transform = `translate(${xRatio * 40}px, ${yRatio * 40}px)`;
    if (orb2) orb2.style.transform = `translate(${xRatio * -30}px, ${yRatio * -30}px)`;
    if (orb3) orb3.style.transform = `translate(${xRatio * 20}px, ${yRatio * -50}px)`;
  });

  // ==========================================================================
  // NAVIGATION ACTIONS & SCROLL SPY
  // ==========================================================================
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link-item');
  const sections = document.querySelectorAll('section');

  // Sticky header scroll trigger
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    highlightCurrentSection();
  });

  // Highlight links on scroll
  function highlightCurrentSection() {
    let currentSectionId = 'home';
    sections.forEach(sec => {
      const secTop = sec.offsetTop - 120;
      const secHeight = sec.clientHeight;
      if (window.scrollY >= secTop && window.scrollY < secTop + secHeight) {
        currentSectionId = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  }

  // Mobile Navigation Drawer Toggle
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const navLinksList = document.getElementById('nav-links');

  if (mobileToggle && navLinksList) {
    mobileToggle.addEventListener('click', () => {
      navLinksList.classList.toggle('active');
    });

    // Close menu when clicking links
    navLinks.forEach(l => {
      l.addEventListener('click', () => {
        navLinksList.classList.remove('active');
      });
    });
  }

  // ==========================================================================
  // VISUAL CUSTOMIZER DRAWER ACTIONS
  // ==========================================================================
  const customizerPanel = document.getElementById('customizer-panel');
  const customizerOpenBtn = document.getElementById('customizer-open-btn');
  const customizerCloseBtn = document.getElementById('customizer-close-btn');

  if (customizerOpenBtn && customizerPanel) {
    customizerOpenBtn.addEventListener('click', () => {
      customizerPanel.classList.add('open');
    });
  }

  if (customizerCloseBtn && customizerPanel) {
    customizerCloseBtn.addEventListener('click', () => {
      customizerPanel.classList.remove('open');
    });
  }

  // Tab switching logic inside customizer
  const tabButtons = document.querySelectorAll('.customizer-tab-btn');
  const tabContents = document.querySelectorAll('.customizer-tab-content');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove actives
      tabButtons.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      // Set current active
      btn.classList.add('active');
      const tabId = btn.getAttribute('data-tab');
      document.getElementById(tabId).classList.add('active');
    });
  });

  // ==========================================================================
  // PICTURE UPLOADER & CANVAS COMPRESSOR
  // ==========================================================================
  
  /**
   * Resizes and compresses an uploaded image file using Canvas to save storage.
   * Outputs JPEG DataURL (Base64).
   */
  function compressAndStoreImage(file, callback) {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = function(event) {
      const img = new Image();
      img.src = event.target.result;
      img.onload = function() {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 600;
        const MAX_HEIGHT = 600;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        
        // Export compressed JPEG
        const compressedBase64 = canvas.toDataURL('image/jpeg', 0.75);
        callback(compressedBase64);
      };
    };
  }

  // Hook file inputs to compress and update
  function setupImageUploadHandlers() {
    // Avatar upload
    if (editorInputs.fileAvatar) {
      editorInputs.fileAvatar.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          compressAndStoreImage(file, (base64) => {
            portfolioData.images.avatar = base64;
            renderImages();
            savePortfolioData();
            showToast("Profile image uploaded & saved!");
          });
        }
      });
    }

    // Project 1 Image Upload
    if (editorInputs.fileProj1) {
      editorInputs.fileProj1.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          compressAndStoreImage(file, (base64) => {
            portfolioData.images.proj1 = base64;
            renderImages();
            savePortfolioData();
            showToast("Project 1 image uploaded!");
          });
        }
      });
    }

    // Project 2 Image Upload
    if (editorInputs.fileProj2) {
      editorInputs.fileProj2.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          compressAndStoreImage(file, (base64) => {
            portfolioData.images.proj2 = base64;
            renderImages();
            savePortfolioData();
            showToast("Project 2 image uploaded!");
          });
        }
      });
    }

    // Project 3 Image Upload
    if (editorInputs.fileProj3) {
      editorInputs.fileProj3.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          compressAndStoreImage(file, (base64) => {
            portfolioData.images.proj3 = base64;
            renderImages();
            savePortfolioData();
            showToast("Project 3 image uploaded!");
          });
        }
      });
    }

    // Reset avatar profile image trigger
    const btnResetAvatar = document.getElementById('btn-reset-avatar');
    if (btnResetAvatar) {
      btnResetAvatar.addEventListener('click', () => {
        portfolioData.images.avatar = "";
        renderImages();
        savePortfolioData();
        showToast("Profile photo reset to gradient.");
      });
    }
  }

  // ==========================================================================
  // CUSTOMIZER ENGINE: BIND INPUTS TO DOM
  // ==========================================================================
  
  // Save portfolioData state
  function savePortfolioData() {
    localStorage.setItem('portfolio_data', JSON.stringify(portfolioData));
  }

  // Sync portfolioData to DOM elements
  function renderDOM() {
    // Identity text fields
    if (displayNodes.logoText) displayNodes.logoText.textContent = portfolioData.identity.name.toUpperCase();
    if (displayNodes.heroName) displayNodes.heroName.textContent = portfolioData.identity.name;
    if (displayNodes.cardName) displayNodes.cardName.textContent = portfolioData.identity.name;
    if (displayNodes.footerName) displayNodes.footerName.textContent = portfolioData.identity.name;
    if (displayNodes.heroRole) displayNodes.heroRole.textContent = portfolioData.identity.role;
    if (displayNodes.cardRole) displayNodes.cardRole.textContent = portfolioData.identity.role.split('&')[0].trim();
    if (displayNodes.heroBadge) displayNodes.heroBadge.textContent = portfolioData.identity.badge;
    if (displayNodes.heroDesc) displayNodes.heroDesc.textContent = portfolioData.identity.heroDesc;

    // Contact
    if (displayNodes.emailText) displayNodes.emailText.textContent = portfolioData.identity.email;
    if (displayNodes.emailLink) displayNodes.emailLink.href = `mailto:${portfolioData.identity.email}`;

    // About & Stats
    if (displayNodes.aboutText1) displayNodes.aboutText1.textContent = portfolioData.sections.about1;
    if (displayNodes.aboutText2) displayNodes.aboutText2.textContent = portfolioData.sections.about2;
    if (displayNodes.stat1Num) displayNodes.stat1Num.textContent = portfolioData.sections.stat1Num;
    if (displayNodes.stat1Lbl) displayNodes.stat1Lbl.textContent = portfolioData.sections.stat1Lbl;
    if (displayNodes.stat2Num) displayNodes.stat2Num.textContent = portfolioData.sections.stat2Num;
    if (displayNodes.stat2Lbl) displayNodes.stat2Lbl.textContent = portfolioData.sections.stat2Lbl;
    if (displayNodes.stat3Num) displayNodes.stat3Num.textContent = portfolioData.sections.stat3Num;
    if (displayNodes.stat3Lbl) displayNodes.stat3Lbl.textContent = portfolioData.sections.stat3Lbl;
    if (displayNodes.stat4Num) displayNodes.stat4Num.textContent = portfolioData.sections.stat4Num;
    if (displayNodes.stat4Lbl) displayNodes.stat4Lbl.textContent = portfolioData.sections.stat4Lbl;

    // Project Info
    if (displayNodes.proj1Title) displayNodes.proj1Title.textContent = portfolioData.sections.proj1Title;
    if (displayNodes.proj1Desc) displayNodes.proj1Desc.textContent = portfolioData.sections.proj1Desc;
    if (displayNodes.proj2Title) displayNodes.proj2Title.textContent = portfolioData.sections.proj2Title;
    if (displayNodes.proj2Desc) displayNodes.proj2Desc.textContent = portfolioData.sections.proj2Desc;
    if (displayNodes.proj3Title) displayNodes.proj3Title.textContent = portfolioData.sections.proj3Title;
    if (displayNodes.proj3Desc) displayNodes.proj3Desc.textContent = portfolioData.sections.proj3Desc;

    // Browser Title
    document.title = `${portfolioData.identity.name} — Portfolio`;

    renderImages();
    renderThemeSettings();
  }

  // Separated Image renderer
  function renderImages() {
    // Avatar
    if (portfolioData.images.avatar) {
      displayNodes.profileView.src = portfolioData.images.avatar;
      displayNodes.profileView.classList.remove('hidden');
      displayNodes.profilePlaceholder.style.opacity = '0';
      editorInputs.previewAvatar.innerHTML = `<img src="${portfolioData.images.avatar}">`;
    } else {
      // Fall back to the local image.jpg file
      displayNodes.profileView.src = "image.jpg";
      displayNodes.profileView.classList.remove('hidden');
      displayNodes.profilePlaceholder.style.opacity = '0';
      editorInputs.previewAvatar.innerHTML = `<img src="image.jpg">`;
    }

    // Project 1
    if (portfolioData.images.proj1) {
      displayNodes.projImg1.src = portfolioData.images.proj1;
      displayNodes.projImg1.classList.remove('hidden');
      displayNodes.projOverlay1.style.opacity = '0';
      editorInputs.previewProj1.innerHTML = `<img src="${portfolioData.images.proj1}">`;
    } else {
      displayNodes.projImg1.src = "";
      displayNodes.projImg1.classList.add('hidden');
      displayNodes.projOverlay1.style.opacity = '0.65';
      editorInputs.previewProj1.innerHTML = `<span>🏭</span>`;
    }

    // Project 2
    if (portfolioData.images.proj2) {
      displayNodes.projImg2.src = portfolioData.images.proj2;
      displayNodes.projImg2.classList.remove('hidden');
      displayNodes.projOverlay2.style.opacity = '0';
      editorInputs.previewProj2.innerHTML = `<img src="${portfolioData.images.proj2}">`;
    } else {
      displayNodes.projImg2.src = "";
      displayNodes.projImg2.classList.add('hidden');
      displayNodes.projOverlay2.style.opacity = '0.65';
      editorInputs.previewProj2.innerHTML = `<span>🎨</span>`;
    }

    // Project 3
    if (portfolioData.images.proj3) {
      displayNodes.projImg3.src = portfolioData.images.proj3;
      displayNodes.projImg3.classList.remove('hidden');
      displayNodes.projOverlay3.style.opacity = '0';
      editorInputs.previewProj3.innerHTML = `<img src="${portfolioData.images.proj3}">`;
    } else {
      displayNodes.projImg3.src = "";
      displayNodes.projImg3.classList.add('hidden');
      displayNodes.projOverlay3.style.opacity = '0.65';
      editorInputs.previewProj3.innerHTML = `<span>🌾</span>`;
    }
  }

  // Theme variable renderer
  function renderThemeSettings() {
    const root = document.documentElement;
    root.style.setProperty('--accent-hue', portfolioData.theme.hue);
    root.style.setProperty('--blur-strength', portfolioData.theme.blurStrength + 'px');
    
    // Toggle theme attribute
    root.setAttribute('data-theme', portfolioData.theme.mode);

    // Toggle custom cursor state
    if (portfolioData.theme.cursorEnabled) {
      document.body.classList.add('custom-cursor-active');
    } else {
      document.body.classList.remove('custom-cursor-active');
    }
  }

  // Sync portfolioData to editor input fields
  function populateEditorFields() {
    // Identity
    editorInputs.name.value = portfolioData.identity.name;
    editorInputs.role.value = portfolioData.identity.role;
    editorInputs.badge.value = portfolioData.identity.badge;
    editorInputs.heroDesc.value = portfolioData.identity.heroDesc;
    editorInputs.email.value = portfolioData.identity.email;

    // About & Stats
    editorInputs.about1.value = portfolioData.sections.about1;
    editorInputs.about2.value = portfolioData.sections.about2;
    editorInputs.stat1Num.value = portfolioData.sections.stat1Num;
    editorInputs.stat1Lbl.value = portfolioData.sections.stat1Lbl;
    editorInputs.stat2Num.value = portfolioData.sections.stat2Num;
    editorInputs.stat2Lbl.value = portfolioData.sections.stat2Lbl;

    // Projects
    editorInputs.proj1Title.value = portfolioData.sections.proj1Title;
    editorInputs.proj1Desc.value = portfolioData.sections.proj1Desc;
    editorInputs.proj2Title.value = portfolioData.sections.proj2Title;
    editorInputs.proj2Desc.value = portfolioData.sections.proj2Desc;
    editorInputs.proj3Title.value = portfolioData.sections.proj3Title;
    editorInputs.proj3Desc.value = portfolioData.sections.proj3Desc;

    // Slider settings
    editorInputs.hue.value = portfolioData.theme.hue;
    editorInputs.blur.value = portfolioData.theme.blurStrength;
    editorInputs.cursorToggle.checked = portfolioData.theme.cursorEnabled;

    updatePresetActiveState();
  }

  // Highlight active preset color button
  function updatePresetActiveState() {
    const presets = document.querySelectorAll('.btn-preset');
    presets.forEach(p => {
      p.classList.remove('active');
      if (p.getAttribute('data-hue') === portfolioData.theme.hue) {
        p.classList.add('active');
      }
    });
  }

  // Setup input change event listeners
  function setupInputSyncListeners() {
    
    // Helper to bind input field to nested portfolioData config keys
    function bindInput(inputElement, dataObj, key, callback) {
      if (inputElement) {
        inputElement.addEventListener('input', (e) => {
          dataObj[key] = e.target.value;
          savePortfolioData();
          if (callback) callback();
        });
      }
    }

    // Identity bindings
    bindInput(editorInputs.name, portfolioData.identity, 'name', renderDOM);
    bindInput(editorInputs.role, portfolioData.identity, 'role', renderDOM);
    bindInput(editorInputs.badge, portfolioData.identity, 'badge', renderDOM);
    bindInput(editorInputs.heroDesc, portfolioData.identity, 'heroDesc', renderDOM);
    bindInput(editorInputs.email, portfolioData.identity, 'email', renderDOM);

    // About bindings
    bindInput(editorInputs.about1, portfolioData.sections, 'about1', renderDOM);
    bindInput(editorInputs.about2, portfolioData.sections, 'about2', renderDOM);
    bindInput(editorInputs.stat1Num, portfolioData.sections, 'stat1Num', renderDOM);
    bindInput(editorInputs.stat1Lbl, portfolioData.sections, 'stat1Lbl', renderDOM);
    bindInput(editorInputs.stat2Num, portfolioData.sections, 'stat2Num', renderDOM);
    bindInput(editorInputs.stat2Lbl, portfolioData.sections, 'stat2Lbl', renderDOM);

    // Projects info
    bindInput(editorInputs.proj1Title, portfolioData.sections, 'proj1Title', renderDOM);
    bindInput(editorInputs.proj1Desc, portfolioData.sections, 'proj1Desc', renderDOM);
    bindInput(editorInputs.proj2Title, portfolioData.sections, 'proj2Title', renderDOM);
    bindInput(editorInputs.proj2Desc, portfolioData.sections, 'proj2Desc', renderDOM);
    bindInput(editorInputs.proj3Title, portfolioData.sections, 'proj3Title', renderDOM);
    bindInput(editorInputs.proj3Desc, portfolioData.sections, 'proj3Desc', renderDOM);

    // Theme Sliders
    if (editorInputs.hue) {
      editorInputs.hue.addEventListener('input', (e) => {
        portfolioData.theme.hue = e.target.value;
        savePortfolioData();
        renderThemeSettings();
        updatePresetActiveState();
      });
    }

    if (editorInputs.blur) {
      editorInputs.blur.addEventListener('input', (e) => {
        portfolioData.theme.blurStrength = e.target.value;
        savePortfolioData();
        renderThemeSettings();
      });
    }

    if (editorInputs.cursorToggle) {
      editorInputs.cursorToggle.addEventListener('change', (e) => {
        portfolioData.theme.cursorEnabled = e.target.checked;
        savePortfolioData();
        renderThemeSettings();
      });
    }

    // Color presets selection
    const presets = document.querySelectorAll('.btn-preset');
    presets.forEach(p => {
      p.addEventListener('click', () => {
        const hue = p.getAttribute('data-hue');
        portfolioData.theme.hue = hue;
        editorInputs.hue.value = hue;
        savePortfolioData();
        renderThemeSettings();
        updatePresetActiveState();
      });
    });

    // Outer Nav theme toggle (sun/moon)
    const navThemeToggle = document.getElementById('theme-toggle');
    if (navThemeToggle) {
      navThemeToggle.addEventListener('click', () => {
        const nextMode = portfolioData.theme.mode === 'dark' ? 'light' : 'dark';
        portfolioData.theme.mode = nextMode;
        savePortfolioData();
        renderThemeSettings();
        showToast(`Theme switched to ${nextMode} mode.`);
      });
    }

    // Reset All Configuration button
    const btnResetAll = document.getElementById('btn-reset-all');
    if (btnResetAll) {
      btnResetAll.addEventListener('click', () => {
        if (confirm("Are you sure you want to reset all portfolio customization? This will remove uploaded images.")) {
          portfolioData = JSON.parse(JSON.stringify(defaultData));
          savePortfolioData();
          renderDOM();
          populateEditorFields();
          showToast("Portfolio reset successfully!");
        }
      });
    }
  }

  // ==========================================================================
  // CONTACT SUBMISSIONS & LOCAL INBOX DATABASE
  // ==========================================================================
  const contactForm = document.getElementById('contact-form');
  const inboxList = document.getElementById('inbox-messages-list');
  const inboxCountBadge = document.getElementById('inbox-count-badge');
  const btnClearInbox = document.getElementById('btn-clear-inbox');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('contact-name').value;
      const email = document.getElementById('contact-email').value;
      const message = document.getElementById('contact-message').value;
      
      const newMsg = {
        id: Date.now(),
        name,
        email,
        message,
        date: new Date().toLocaleString()
      };

      inboxMessages.unshift(newMsg);
      localStorage.setItem('inbox_messages', JSON.stringify(inboxMessages));
      
      // Update displays
      renderInbox();
      contactForm.reset();
      showToast("Message sent! Checked Inbox in the customizer.", 4000);
    });
  }

  function renderInbox() {
    if (!inboxList) return;
    
    // Update badge count
    if (inboxCountBadge) {
      inboxCountBadge.textContent = inboxMessages.length;
      inboxCountBadge.style.display = inboxMessages.length > 0 ? 'inline-block' : 'none';
    }

    if (inboxMessages.length === 0) {
      inboxList.innerHTML = `<div class="inbox-empty-message">No messages received yet. Submit a test message on the contact form!</div>`;
      return;
    }

    let inboxHtml = '';
    inboxMessages.forEach(msg => {
      inboxHtml += `
        <div class="inbox-item-card">
          <div class="inbox-item-header">
            <span>${escapeHTML(msg.name)}</span>
            <span>${msg.date}</span>
          </div>
          <span class="inbox-item-email">${escapeHTML(msg.email)}</span>
          <div class="inbox-item-body">${escapeHTML(msg.message)}</div>
        </div>
      `;
    });
    inboxList.innerHTML = inboxHtml;
    
    // Bind cursor hover listeners to new buttons inside customizer
    bindCursorHoverListeners();
  }

  if (btnClearInbox) {
    btnClearInbox.addEventListener('click', () => {
      if (inboxMessages.length === 0) return;
      if (confirm("Clear all contact submissions from local Inbox?")) {
        inboxMessages = [];
        localStorage.setItem('inbox_messages', JSON.stringify(inboxMessages));
        renderInbox();
        showToast("Inbox cleared.");
      }
    });
  }

  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag)
    );
  }

  // ==========================================================================
  // TOAST NOTIFICATIONS
  // ==========================================================================
  const toastElement = document.getElementById('toast-notif');
  const toastText = document.getElementById('toast-text');
  let toastTimer;

  function showToast(message, duration = 3000) {
    if (!toastElement) return;
    
    // Clear previous timers
    clearTimeout(toastTimer);
    
    if (toastText) toastText.textContent = message;
    toastElement.classList.add('show');
    
    toastTimer = setTimeout(() => {
      toastElement.classList.remove('show');
    }, duration);
  }

  // ==========================================================================
  // EXPORT PORTFOLIO BUNDLE BUILDER (STANDALONE HTML BUILD)
  // ==========================================================================
  const btnExport = document.getElementById('btn-export-portfolio');

  if (btnExport) {
    btnExport.addEventListener('click', () => {
      showToast("Compiling portfolio code...");
      
      // Fetch full static styles and scripts
      fetch(window.location.href)
        .then(response => response.text())
        .then(htmlContent => {
          // Parse DOM to inject custom changes
          const parser = new DOMParser();
          const doc = parser.parseFromString(htmlContent, 'text/html');
          
          // 1. Inject updated values directly in target HTML nodes
          doc.title = `${portfolioData.identity.name} — Portfolio`;
          
          // Identity
          doc.getElementById('nav-logo-text').textContent = portfolioData.identity.name.toUpperCase();
          doc.getElementById('hero-name-elem').textContent = portfolioData.identity.name;
          doc.getElementById('card-name-elem').textContent = portfolioData.identity.name;
          doc.getElementById('footer-name-elem').textContent = portfolioData.identity.name;
          doc.getElementById('hero-role-elem').textContent = portfolioData.identity.role;
          doc.getElementById('hero-badge-elem').textContent = portfolioData.identity.badge;
          doc.getElementById('hero-desc-elem').textContent = portfolioData.identity.heroDesc;
          
          // Contact
          doc.getElementById('contact-email-text').textContent = portfolioData.identity.email;
          doc.getElementById('contact-email-link').setAttribute('href', `mailto:${portfolioData.identity.email}`);
          
          // About & Stats
          doc.getElementById('about-text-1').textContent = portfolioData.sections.about1;
          doc.getElementById('about-text-2').textContent = portfolioData.sections.about2;
          doc.getElementById('stat-1-num').textContent = portfolioData.sections.stat1Num;
          doc.getElementById('stat-1-lbl').textContent = portfolioData.sections.stat1Lbl;
          doc.getElementById('stat-2-num').textContent = portfolioData.sections.stat2Num;
          doc.getElementById('stat-2-lbl').textContent = portfolioData.sections.stat2Lbl;
          doc.getElementById('stat-3-num').textContent = portfolioData.sections.stat3Num;
          doc.getElementById('stat-3-lbl').textContent = portfolioData.sections.stat3Lbl;
          doc.getElementById('stat-4-num').textContent = portfolioData.sections.stat4Num;
          doc.getElementById('stat-4-lbl').textContent = portfolioData.sections.stat4Lbl;

          // Projects
          doc.getElementById('proj-1-title').textContent = portfolioData.sections.proj1Title;
          doc.getElementById('proj-1-desc').textContent = portfolioData.sections.proj1Desc;
          doc.getElementById('proj-2-title').textContent = portfolioData.sections.proj2Title;
          doc.getElementById('proj-2-desc').textContent = portfolioData.sections.proj2Desc;
          doc.getElementById('proj-3-title').textContent = portfolioData.sections.proj3Title;
          doc.getElementById('proj-3-desc').textContent = portfolioData.sections.proj3Desc;

          // 2. Embed Images inside <img> tags (Base64 data URLs)
          if (portfolioData.images.avatar) {
            const img = doc.getElementById('profile-image-view');
            img.src = portfolioData.images.avatar;
            img.classList.remove('hidden');
            doc.getElementById('profile-image-placeholder').style.opacity = '0';
          }
          if (portfolioData.images.proj1) {
            const img = doc.getElementById('project-img-view-1');
            img.src = portfolioData.images.proj1;
            img.classList.remove('hidden');
            doc.getElementById('project-img-overlay-1').style.opacity = '0';
          }
          if (portfolioData.images.proj2) {
            const img = doc.getElementById('project-img-view-2');
            img.src = portfolioData.images.proj2;
            img.classList.remove('hidden');
            doc.getElementById('project-img-overlay-2').style.opacity = '0';
          }
          if (portfolioData.images.proj3) {
            const img = doc.getElementById('project-img-view-3');
            img.src = portfolioData.images.proj3;
            img.classList.remove('hidden');
            doc.getElementById('project-img-overlay-3').style.opacity = '0';
          }

          // 3. Inject CSS Variables on HTML node
          const htmlNode = doc.documentElement;
          htmlNode.setAttribute('data-theme', portfolioData.theme.mode);
          
          // Embed the config variables into root styles
          const rootStyles = `
            :root {
              --accent-hue: ${portfolioData.theme.hue} !important;
              --blur-strength: ${portfolioData.theme.blurStrength}px !important;
            }
          `;
          const styleTag = doc.createElement('style');
          styleTag.textContent = rootStyles;
          doc.head.appendChild(styleTag);

          // Remove customizer panel elements from production build so it's clean static
          const customizerInBuild = doc.getElementById('customizer-panel');
          const customizerButtonInBuild = doc.getElementById('customizer-open-btn');
          if (customizerInBuild) customizerInBuild.remove();
          if (customizerButtonInBuild) customizerButtonInBuild.remove();

          // Compile document HTML string
          const outputHTML = '<!DOCTYPE html>\n' + doc.documentElement.outerHTML;
          
          // Trigger file download
          const blob = new Blob([outputHTML], {type: 'text/html'});
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `index.html`;
          document.body.appendChild(a);
          a.click();
          
          // Cleanup
          setTimeout(() => {
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
          }, 100);

          showToast("Standalone index.html exported successfully!");
        })
        .catch(err => {
          console.error("Compilation error:", err);
          showToast("Failed to compile code. Try saving first.");
        });
    });
  }

  // ==========================================================================
  // INITIALIZATION RUNTIME
  // ==========================================================================
  renderDOM();
  populateEditorFields();
  setupInputSyncListeners();
  setupImageUploadHandlers();
  renderInbox();
  bindCursorHoverListeners();

  // Let cursor start at center of viewport
  dotX = window.innerWidth / 2;
  dotY = window.innerHeight / 2;
  outlineX = dotX;
  outlineY = dotY;
});
