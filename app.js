/* 
 * Boston Specific Chiropractic - Interactive Controller Script
 * Core Features: Navigation, Reviews Filter, Interactive Body Map, Spinal Quiz, Insurance Scanner, Accordions
 * Authors: Anand Dev & Antigravity AI
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initReviewsFilter();
  initBodyMap();
  initAnatomyVisualizer();
  initQuiz();
  initFaqAccordion();
});

/* ==========================================
   1. Navbar Controller
   ========================================== */
function initNavbar() {
  const navbar = document.getElementById('main-navbar');
  const toggleBtn = document.getElementById('mobile-nav-toggle');
  const navLinksContainer = document.querySelector('.nav-links');

  // Change navbar styling on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  if (toggleBtn && navLinksContainer) {
    toggleBtn.addEventListener('click', () => {
      const isExpanded = navLinksContainer.style.display === 'flex';
      if (isExpanded) {
        navLinksContainer.style.display = 'none';
        toggleBtn.textContent = '☰';
      } else {
        navLinksContainer.style.display = 'flex';
        navLinksContainer.style.flexDirection = 'column';
        navLinksContainer.style.position = 'absolute';
        navLinksContainer.style.top = '80px';
        navLinksContainer.style.left = '0';
        navLinksContainer.style.width = '100%';
        navLinksContainer.style.backgroundColor = 'rgba(10, 28, 54, 0.98)';
        navLinksContainer.style.padding = '2rem';
        navLinksContainer.style.borderBottom = '2px solid var(--secondary)';
        
        // Force text colors on mobile nav expansion
        const links = navLinksContainer.querySelectorAll('a');
        links.forEach(l => l.style.color = '#ffffff');
        
        toggleBtn.textContent = '✕';
      }
    });

    // Close menu when link clicked
    navLinksContainer.addEventListener('click', (e) => {
      if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON') {
        if (window.innerWidth <= 768) {
          navLinksContainer.style.display = 'none';
          toggleBtn.textContent = '☰';
        }
      }
    });
  }
}

/* ==========================================
   2. Reviews Filter Controller
   ========================================== */
function initReviewsFilter() {
  const tabs = document.querySelectorAll('#reviews-tabs .filter-btn');
  const cards = document.querySelectorAll('#reviews-grid .review-card');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Toggle active class on tabs
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const category = tab.dataset.category;

      // Filter cards
      cards.forEach(card => {
        if (category === 'all') {
          card.style.display = 'flex';
        } else if (card.dataset.category === category) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================
   3. Interactive Body Map Controller
   ========================================== */
function initBodyMap() {
  const nodes = document.querySelectorAll('.map-node');
  const detailPanels = document.querySelectorAll('.bodymap-detail');
  const placeholder = document.getElementById('info-placeholder');

  nodes.forEach(node => {
    node.addEventListener('click', () => {
      // Toggle active states on nodes
      nodes.forEach(n => n.classList.remove('active'));
      node.classList.add('active');

      // Hide placeholder
      if (placeholder) placeholder.style.display = 'none';

      // Show detail panel
      const targetId = node.dataset.target;
      detailPanels.forEach(panel => {
        if (panel.id === targetId) {
          panel.classList.add('active');
        } else {
          panel.classList.remove('active');
        }
      });

      // Update interactive brainstem/spine visual focus based on selection
      const brainstem = document.getElementById('svg-brainstem');
      if (brainstem) {
        if (targetId === 'info-migraines') {
          brainstem.style.fill = 'var(--accent)';
          brainstem.style.opacity = '1';
        } else if (targetId === 'info-vertigo') {
          brainstem.style.fill = 'var(--secondary)';
          brainstem.style.opacity = '0.9';
        } else {
          brainstem.style.fill = '#fc612a';
          brainstem.style.opacity = '0.3';
        }
      }
    });
  });
}

/* ==========================================
   4. C1/C2 Spinal Anatomy Visualizer
   ========================================== */
function initAnatomyVisualizer() {
  const atlas = document.getElementById('atlas-vertebra');
  const axis = document.getElementById('axis-vertebra');
  const badgeText = document.querySelector('.uc-badge p');

  if (atlas) {
    atlas.addEventListener('click', () => {
      badgeText.innerHTML = "<strong>Atlas (C1) Correction:</strong> Aligning this C1 bone removes brainstem tension, resolving ocular pressure and chronic vascular headaches.";
      atlas.style.filter = 'drop-shadow(0 0 8px rgba(252, 97, 42, 0.6))';
      if (axis) axis.style.filter = 'none';
    });
  }

  if (axis) {
    axis.addEventListener('click', () => {
      badgeText.innerHTML = "<strong>Axis (C2) Correction:</strong> Correcting C2 rotation stabilizes vestibular nerves, eliminating inner-ear coordinates conflicts and room-spinning vertigo.";
      axis.style.filter = 'drop-shadow(0 0 8px rgba(80, 150, 122, 0.6))';
      if (atlas) atlas.style.filter = 'none';
    });
  }
}

/* ==========================================
   5. Multi-Step Quiz State Machine
   ========================================== */
function initQuiz() {
  const steps = document.querySelectorAll('.quiz-step');
  const prevBtn = document.getElementById('quiz-prev-btn');
  const nextBtn = document.getElementById('quiz-next-btn');
  const indicator = document.getElementById('quiz-step-indicator');
  const fillBar = document.getElementById('quiz-progress-fill');
  const navContainer = document.getElementById('quiz-nav');

  let currentStep = 1;
  let totalScore = 0;
  const answers = {};

  // Setup click listeners for options
  document.querySelectorAll('.quiz-option').forEach(option => {
    option.addEventListener('click', () => {
      const stepEl = option.closest('.quiz-step');
      const stepNum = parseInt(stepEl.dataset.step);
      
      // Clear options in same question
      stepEl.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
      option.classList.add('selected');

      // Record value
      answers[stepNum] = parseInt(option.dataset.value);
    });
  });

  // Next click
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      // Validate option selected
      if (answers[currentStep] === undefined) {
        alert('Please choose an option to continue.');
        return;
      }

      currentStep++;
      updateQuizUI();
    });
  }

  // Previous click
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentStep > 1) {
        currentStep--;
        updateQuizUI();
      }
    });
  }

  function updateQuizUI() {
    // Toggle step displays
    steps.forEach(step => {
      const stepNum = parseInt(step.dataset.step);
      if (stepNum === currentStep) {
        step.classList.add('active');
      } else {
        step.classList.remove('active');
      }
    });

    // Update Progress bar & Label
    const totalQuestions = 4;
    if (currentStep <= totalQuestions) {
      const percentage = (currentStep / (totalQuestions + 1)) * 100;
      fillBar.style.width = `${percentage}%`;
      indicator.textContent = `Question ${currentStep} of ${totalQuestions}`;
      
      // Update nav buttons
      navContainer.style.display = 'flex';
      prevBtn.style.visibility = currentStep > 1 ? 'visible' : 'hidden';
      nextBtn.textContent = currentStep === totalQuestions ? 'Verify Symptoms' : 'Next Step';
    } else if (currentStep === 5) {
      // Lead Generation step
      fillBar.style.width = '85%';
      indicator.textContent = 'Unlock Results';
      navContainer.style.display = 'none'; // Hide quiz controls on form page
    } else if (currentStep === 6) {
      // Final Results step
      fillBar.style.width = '100%';
      indicator.textContent = 'Assessment Analysis Complete';
      navContainer.style.display = 'none';
    }
  }
}

// Global scope submission helper for Form step
function handleQuizSubmit(event) {
  event.preventDefault();
  
  // Calculate score
  const options = document.querySelectorAll('.quiz-option.selected');
  let scoreSum = 0;
  options.forEach(opt => {
    scoreSum += parseInt(opt.dataset.value || 0);
  });

  // Calculate percentage: Max possible score is 11 (3 + 3 + 4 + 1)
  const maxScore = 11;
  const finalPercentage = Math.min(Math.round((scoreSum / maxScore) * 100), 100);

  // Advance step to Result Card
  const steps = document.querySelectorAll('.quiz-step');
  steps.forEach(step => step.classList.remove('active'));
  document.querySelector('[data-step="6"]').classList.add('active');

  // Update progress UI
  document.getElementById('quiz-progress-fill').style.width = '100%';
  document.getElementById('quiz-step-indicator').textContent = 'Analysis Complete';

  // Animate result meter
  document.getElementById('score-percentage-val').textContent = `${finalPercentage}%`;
  
  const circleFill = document.getElementById('meter-circle-fill');
  if (circleFill) {
    const dashArray = 440;
    const offset = dashArray - (dashArray * (finalPercentage / 100));
    // Apply offset after transition buffer
    setTimeout(() => {
      circleFill.style.strokeDashoffset = offset;
    }, 150);
  }

  // Adjust results message text dynamically
  const statusTitle = document.getElementById('result-status-title');
  const description = document.getElementById('result-description');

  if (finalPercentage >= 70) {
    statusTitle.textContent = "Severe Upper Cervical Displacement Risk";
    description.textContent = "Your answers indicate severe neck tension, headaches, or history of impact trauma. This strongly points to Atlas subluxation compressing vascular paths. A physical mapping is highly recommended.";
  } else if (finalPercentage >= 40) {
    statusTitle.textContent = "Moderate Structural Shift Risk";
    description.textContent = "You show signs of mild nervous system irritation and structural compensation. Adjusting the upper neck can restore equilibrium, preventing headaches from developing into chronic migraines.";
  } else {
    statusTitle.textContent = "Low Spinal Stress Risk";
    description.textContent = "Your spinal metrics appear stable. However, postural strains from desk work or stress can benefit from preventive checkups. We recommend keeping an eye on range of motion.";
  }
}

/* ==========================================
   6. FAQ Accordion Controller
   ========================================== */
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');

  items.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const content = item.querySelector('.faq-content');

    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close other accordion blocks
      items.forEach(i => {
        i.classList.remove('active');
        i.querySelector('.faq-content').style.maxHeight = '0';
      });

      if (!isActive) {
        item.classList.add('active');
        content.style.maxHeight = `${content.scrollHeight}px`;
      }
    });
  });
}

/* ==========================================
   7. Modals & Insurance Scanner Simulations
   ========================================== */
function openBookingModal() {
  const modal = document.getElementById('booking-modal');
  modal.classList.add('active');
  resetInsuranceScanner();
}

function closeBookingModal() {
  document.getElementById('booking-modal').classList.remove('active');
}

function openVideoModal() {
  document.getElementById('video-modal').classList.add('active');
}

function closeVideoModal() {
  document.getElementById('video-modal').classList.remove('active');
}

// Resets card scanner back to upload state
function resetInsuranceScanner() {
  document.getElementById('modal-upload-area').style.display = 'flex';
  document.getElementById('modal-scanning-view').style.display = 'none';
  document.getElementById('modal-success-view').style.display = 'none';
  document.getElementById('scanning-loader-fill').style.width = '0%';
  document.getElementById('insurance-file-input').value = '';
}

function triggerFileInput() {
  document.getElementById('insurance-file-input').click();
}

// Simulates OCR processing and payer lookups
function startInsuranceScan() {
  const uploadArea = document.getElementById('modal-upload-area');
  const scanningView = document.getElementById('modal-scanning-view');
  const progressFill = document.getElementById('scanning-loader-fill');
  const statusLabel = document.getElementById('scan-status-label');

  uploadArea.style.display = 'none';
  scanningView.style.display = 'flex';

  let progress = 0;
  const statusLogs = [
    { limit: 25, text: "Extracting optical card parameters..." },
    { limit: 50, text: "Aligning text boundaries & policy IDs..." },
    { limit: 75, text: "Querying payer database (BCBS/Harvard Pilgrim)..." },
    { limit: 95, text: "Calculating benefit copays and limits..." },
    { limit: 100, text: "Verification complete!" }
  ];

  const interval = setInterval(() => {
    progress += 2;
    progressFill.style.width = `${progress}%`;

    // Update status text based on progress
    const activeLog = statusLogs.find(log => progress <= log.limit);
    if (activeLog) {
      statusLabel.textContent = activeLog.text;
    }

    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        scanningView.style.display = 'none';
        document.getElementById('modal-success-view').style.display = 'flex';
      }, 500);
    }
  }, 70);
}
