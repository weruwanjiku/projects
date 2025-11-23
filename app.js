document.addEventListener('DOMContentLoaded', function() {
  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const closeMenuBtn = document.getElementById('close-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const overlay = document.getElementById('overlay');

  mobileMenuBtn.addEventListener('click', function() {
    mobileMenu.classList.add('open');
    overlay.classList.remove('hidden');
  });

  closeMenuBtn.addEventListener('click', function() {
    mobileMenu.classList.remove('open');
    overlay.classList.add('hidden');
  });

  overlay.addEventListener('click', function() {
    mobileMenu.classList.remove('open');
    overlay.classList.add('hidden');
  });

  // Add resize event listener to automatically close mobile menu at desktop widths
  window.addEventListener('resize', function() {
    if (window.innerWidth >= 1024) {
      mobileMenu.classList.remove('open');
      overlay.classList.add('hidden');
    }
  });

  // Page navigation
  function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
      page.classList.remove('active');
    });

    const targetPage = document.getElementById(pageId);
    if (targetPage) {
      targetPage.classList.add('active');
    }
  }

  // Navigation links
  const loginBtn = document.getElementById('login-btn');
  const mobileLoginBtn = document.getElementById('mobile-login-btn');
  const signupBtn = document.getElementById('signup-btn');
  const mobileSignupBtn = document.getElementById('mobile-signup-btn');
  const logoLink = document.getElementById('logo-link');
  const homeNav = document.getElementById('home-nav');
  const mobileHomeNav = document.getElementById('mobile-home-nav');

  const jobSeekerCta = document.getElementById('job-seeker-cta');
  const employerCta = document.getElementById('employer-cta');

  if (loginBtn) loginBtn.addEventListener('click', () => {
    showPage('auth-page');
    document.getElementById('login-form').classList.remove('hidden');
    document.getElementById('register-form').classList.add('hidden');
    document.getElementById('login-tab').classList.add('border-primary');
    document.getElementById('register-tab').classList.remove('border-primary');
  });

  if (mobileLoginBtn) mobileLoginBtn.addEventListener('click', () => {
    showPage('auth-page');
    document.getElementById('login-form').classList.remove('hidden');
    document.getElementById('register-form').classList.add('hidden');
    document.getElementById('login-tab').classList.add('border-primary');
    document.getElementById('register-tab').classList.remove('border-primary');
    mobileMenu.classList.remove('open');
    overlay.classList.add('hidden');
  });

  if (signupBtn) signupBtn.addEventListener('click', () => {
    showPage('auth-page');
    document.getElementById('login-form').classList.add('hidden');
    document.getElementById('register-form').classList.remove('hidden');
    document.getElementById('login-tab').classList.remove('border-primary');
    document.getElementById('register-tab').classList.add('border-primary');
  });

  if (mobileSignupBtn) mobileSignupBtn.addEventListener('click', () => {
    showPage('auth-page');
    document.getElementById('login-form').classList.add('hidden');
    document.getElementById('register-form').classList.remove('hidden');
    document.getElementById('login-tab').classList.remove('border-primary');
    document.getElementById('register-tab').classList.add('border-primary');
    mobileMenu.classList.remove('open');
    overlay.classList.add('hidden');
  });

  if (logoLink) logoLink.addEventListener('click', () => showPage('landing-page'));
  if (homeNav) homeNav.addEventListener('click', () => showPage('landing-page'));
  if (mobileHomeNav) mobileHomeNav.addEventListener('click', () => {
    showPage('landing-page');
    mobileMenu.classList.remove('open');
    overlay.classList.add('hidden');
  });

  if (jobSeekerCta) jobSeekerCta.addEventListener('click', () => {
    // For demo, just showing the login form focused on job seeker
    showPage('auth-page');
    document.getElementById('login-form').classList.add('hidden');
    document.getElementById('register-form').classList.remove('hidden');
    document.getElementById('login-tab').classList.remove('border-primary');
    document.getElementById('register-tab').classList.add('border-primary');
    document.getElementById('register-as').value = 'job-seeker';
  });

  if (employerCta) employerCta.addEventListener('click', () => {
    // For demo, just showing the login form focused on employer
    showPage('auth-page');
    document.getElementById('login-form').classList.add('hidden');
    document.getElementById('register-form').classList.remove('hidden');
    document.getElementById('login-tab').classList.remove('border-primary');
    document.getElementById('register-tab').classList.add('border-primary');
    document.getElementById('register-as').value = 'employer';
  });

  // Auth page tab navigation
  const loginTab = document.getElementById('login-tab');
  const registerTab = document.getElementById('register-tab');
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  const gotoRegister = document.getElementById('goto-register');
  const gotoLogin = document.getElementById('goto-login');

  if (loginTab) loginTab.addEventListener('click', function() {
    loginForm.classList.remove('hidden');
    registerForm.classList.add('hidden');
    loginTab.classList.add('border-primary');
    registerTab.classList.remove('border-primary');
  });

  if (registerTab) registerTab.addEventListener('click', function() {
    loginForm.classList.add('hidden');
    registerForm.classList.remove('hidden');
    loginTab.classList.remove('border-primary');
    registerTab.classList.add('border-primary');
  });

  if (gotoRegister) gotoRegister.addEventListener('click', function() {
    loginForm.classList.add('hidden');
    registerForm.classList.remove('hidden');
    loginTab.classList.remove('border-primary');
    registerTab.classList.add('border-primary');
  });

  if (gotoLogin) gotoLogin.addEventListener('click', function() {
    loginForm.classList.remove('hidden');
    registerForm.classList.add('hidden');
    loginTab.classList.add('border-primary');
    registerTab.classList.remove('border-primary');
  });

  // Form submissions
  const authForms = document.querySelectorAll('.auth-form');

  authForms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();

      // Show loading state
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
      submitBtn.disabled = true;

      // Simulate form submission (would be an API call in a real app)
      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;

        // For demo, we'll show the job seeker dashboard after login/register
        if (form.id === 'login-form') {
          showPage('job-seeker-dashboard');

          // Show success notification
          Toastify({
            text: "Login successful!",
            duration: 3000,
            gravity: "top",
            position: "right",
            backgroundColor: "#0066cc",
            stopOnFocus: true,
          }).showToast();
        } else {
          showPage('job-seeker-dashboard');

          // Show success notification
          Toastify({
            text: "Registration successful!",
            duration: 3000,
            gravity: "top",
            position: "right",
            backgroundColor: "#0066cc",
            stopOnFocus: true,
          }).showToast();
        }
      }, 1000);
    });
  });

  // Employer dashboard tabs
  const activeJobsTab = document.getElementById('active-jobs-tab');
  const applicationsTab = document.getElementById('applications-tab');
  const activeJobsContent = document.getElementById('active-jobs-content');
  const applicationsContent = document.getElementById('applications-content');

  if (activeJobsTab) {
    activeJobsTab.addEventListener('click', function() {
      activeJobsTab.classList.add('border-primary');
      applicationsTab.classList.remove('border-primary');
      activeJobsContent.classList.remove('hidden');
      applicationsContent.classList.add('hidden');
    });
  }

  if (applicationsTab) {
    applicationsTab.addEventListener('click', function() {
      applicationsTab.classList.add('border-primary');
      activeJobsTab.classList.remove('border-primary');
      applicationsContent.classList.remove('hidden');
      activeJobsContent.classList.add('hidden');
    });
  }

  // Admin navigation
  const adminNavLinks = document.querySelectorAll('.admin-nav-link');

  adminNavLinks.forEach(link => {
    link.addEventListener('click', function() {
      adminNavLinks.forEach(l => l.classList.remove('active', 'bg-blue-50', 'text-primary'));
      this.classList.add('active', 'bg-blue-50', 'text-primary');
    });
  });

  // Profile navigation
  const profileNavLinks = document.querySelectorAll('.profile-nav-link');
  const profileSections = document.querySelectorAll('.profile-section');

  profileNavLinks.forEach(link => {
    link.addEventListener('click', function() {
      profileNavLinks.forEach(l => l.classList.remove('active', 'bg-blue-50', 'text-primary'));
      this.classList.add('active', 'bg-blue-50', 'text-primary');

      const sectionName = this.querySelector('span').textContent.toLowerCase().replace(/\s+/g, '-');
      profileSections.forEach(section => {
        section.classList.add('hidden');
        section.classList.remove('active');
      });

      let sectionId = '';
      switch(sectionName) {
        case 'personal-information':
          sectionId = 'personal-info-section';
          break;
        case 'skills':
          sectionId = 'skills-section';
          break;
        case 'resume':
          sectionId = 'resume-section';
          break;
        case 'notifications':
          sectionId = 'notification-section';
          break;
        default:
          sectionId = 'personal-info-section';
      }

      document.getElementById(sectionId).classList.remove('hidden');
      document.getElementById(sectionId).classList.add('active');
    });
  });
});
