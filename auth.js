/**
 * ShaadiMatch – Authentication, Multi-step Registration & Account Settings
 * Company: Data Alcott Systems | Task ID: WD-MAT-001
 */

(function (window) {
  'use strict';

  function initPasswordToggles() {
    document.querySelectorAll('[data-toggle-password]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-toggle-password');
        const input = document.getElementById(targetId);
        if (!input) return;
        const isPwd = input.type === 'password';
        input.type = isPwd ? 'text' : 'password';
        btn.innerHTML = isPwd ? '<i class="fa-regular fa-eye-slash"></i>' : '<i class="fa-regular fa-eye"></i>';
      });
    });
  }

  /* Login Form */
  function initLoginPage() {
    const form = document.getElementById('loginForm');
    if (!form) return;

    const demoBtn = document.getElementById('fillDemoLogin');
    if (demoBtn) {
      demoBtn.addEventListener('click', () => {
        document.getElementById('loginEmail').value = 'karthik.demo@shaadimatch.in';
        document.getElementById('loginPassword').value = 'Shaadi@2026';
        window.ShaadiApp.showToast('Demo credentials filled! Click Sign In.', 'info');
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim().toLowerCase();
      const password = document.getElementById('loginPassword').value;
      const errBox = document.getElementById('loginFormError');

      if (!email || !password) {
        errBox.textContent = 'Please enter both email address and password.';
        return;
      }

      const users = window.ShaadiApp.getStorage(window.ShaadiApp.STORAGE_KEYS.USERS, []);
      const user = users.find((u) => u.email.toLowerCase() === email && u.password === password);

      if (!user) {
        errBox.textContent = 'Invalid email or password. Try the Demo Account or register a new profile.';
        window.ShaadiApp.showToast('Invalid credentials.', 'error');
        return;
      }

      errBox.textContent = '';
      window.ShaadiApp.setStorage(window.ShaadiApp.STORAGE_KEYS.CURRENT_USER, user);
      window.ShaadiApp.showToast(`Welcome back, ${user.fullName}!`, 'success');
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 650);
    });
  }

  /* Multi-step Registration Form */
  function initRegisterPage() {
    const form = document.getElementById('registerForm');
    if (!form) return;

    let currentStep = 1;
    const totalSteps = 4;
    const steps = document.querySelectorAll('.form-step');
    const dots = document.querySelectorAll('.step-dot');
    const fillBar = document.getElementById('stepProgressFill');
    const prevBtn = document.getElementById('prevStepBtn');
    const nextBtn = document.getElementById('nextStepBtn');
    const submitBtn = document.getElementById('submitRegisterBtn');

    function updateStepUI() {
      steps.forEach((s) => s.classList.toggle('active', Number(s.dataset.step) === currentStep));
      dots.forEach((d) => {
        const stepNum = Number(d.dataset.stepIndicator);
        d.classList.toggle('active', stepNum === currentStep);
        d.classList.toggle('completed', stepNum < currentStep);
      });
      if (fillBar) {
        fillBar.style.width = `${(currentStep / totalSteps) * 100}%`;
      }
      prevBtn.style.visibility = currentStep === 1 ? 'hidden' : 'visible';
      nextBtn.classList.toggle('hidden', currentStep === totalSteps);
      submitBtn.classList.toggle('hidden', currentStep !== totalSteps);
    }

    function setFieldError(input, msg) {
      input.classList.toggle('invalid', Boolean(msg));
      const group = input.closest('.form-group');
      const err = group ? group.querySelector('.form-error') : null;
      if (err) err.textContent = msg;
    }

    function validateStep(stepNum) {
      const activeStep = document.querySelector(`.form-step[data-step="${stepNum}"]`);
      const inputs = activeStep.querySelectorAll('[required]');
      let isValid = true;

      inputs.forEach((input) => {
        const val = input.type === 'checkbox' ? input.checked : input.value.trim();
        let msg = '';

        if (!val) {
          msg = 'This field is required.';
        } else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          msg = 'Enter a valid email address.';
        } else if (input.id === 'regPassword' && val.length < 6) {
          msg = 'Password must be at least 6 characters.';
        } else if (input.id === 'regConfirmPassword') {
          const pwd = document.getElementById('regPassword').value;
          if (val !== pwd) msg = 'Passwords do not match.';
        } else if (input.id === 'regAge' && (Number(val) < 18 || Number(val) > 65)) {
          msg = 'Age must be between 18 and 65.';
        }

        setFieldError(input, msg);
        if (msg) isValid = false;
      });

      return isValid;
    }

    nextBtn.addEventListener('click', () => {
      if (validateStep(currentStep)) {
        currentStep = Math.min(totalSteps, currentStep + 1);
        updateStepUI();
        window.scrollTo({ top: 120, behavior: 'smooth' });
      } else {
        window.ShaadiApp.showToast('Please fix the highlighted fields before continuing.', 'warning');
      }
    });

    prevBtn.addEventListener('click', () => {
      currentStep = Math.max(1, currentStep - 1);
      updateStepUI();
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateStep(currentStep)) {
        window.ShaadiApp.showToast('Please complete all required fields.', 'warning');
        return;
      }

      const email = document.getElementById('regEmail').value.trim().toLowerCase();
      const users = window.ShaadiApp.getStorage(window.ShaadiApp.STORAGE_KEYS.USERS, []);

      if (users.some((u) => u.email.toLowerCase() === email)) {
        window.ShaadiApp.showToast('An account with this email already exists. Please sign in.', 'error');
        return;
      }

      const newUser = {
        id: 'SM-' + Math.floor(1000 + Math.random() * 9000),
        fullName: document.getElementById('regName').value.trim(),
        email,
        password: document.getElementById('regPassword').value,
        gender: document.getElementById('regGender').value,
        age: Number(document.getElementById('regAge').value),
        height: document.getElementById('regHeight').value,
        religion: document.getElementById('regReligion').value,
        caste: document.getElementById('regCaste').value.trim() || 'Open',
        motherTongue: document.getElementById('regTongue').value,
        maritalStatus: document.getElementById('regMarital').value,
        location: document.getElementById('regLocation').value.trim(),
        phone: document.getElementById('regPhone').value.trim(),
        fatherName: document.getElementById('regFather').value.trim(),
        motherName: document.getElementById('regMother').value.trim(),
        siblings: document.getElementById('regSiblings').value.trim(),
        familyType: document.getElementById('regFamilyType').value,
        familyValues: document.getElementById('regFamilyValues').value,
        ancestralOrigin: document.getElementById('regOrigin').value.trim(),
        education: document.getElementById('regEducation').value,
        college: document.getElementById('regCollege').value.trim(),
        occupation: document.getElementById('regOccupation').value,
        company: document.getElementById('regCompany').value.trim(),
        income: document.getElementById('regIncome').value,
        about: document.getElementById('regAbout').value.trim(),
        prefAgeRange: document.getElementById('regPrefAge').value,
        prefReligion: document.getElementById('regPrefReligion').value,
        prefMotherTongue: document.getElementById('regPrefTongue').value,
        prefEducation: document.getElementById('regPrefEducation').value,
        prefLocation: document.getElementById('regPrefLocation').value.trim(),
        rashi: document.getElementById('regRashi').value || 'Not Specified',
        nakshatra: document.getElementById('regNakshatra').value.trim() || 'Not Specified',
        showContact: true,
        profileViews: 12,
        createdAt: new Date().toISOString()
      };

      users.push(newUser);
      window.ShaadiApp.setStorage(window.ShaadiApp.STORAGE_KEYS.USERS, users);
      window.ShaadiApp.setStorage(window.ShaadiApp.STORAGE_KEYS.CURRENT_USER, newUser);
      window.ShaadiApp.showToast('Profile created successfully! Redirecting to dashboard...', 'success');

      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 800);
    });

    updateStepUI();
  }

  /* Calculate Profile Completion % */
  function calculateProfileCompletion(user) {
    if (!user) return 45;
    const fields = [
      'fullName', 'email', 'gender', 'age', 'height', 'religion', 'motherTongue',
      'location', 'fatherName', 'motherName', 'familyType', 'education', 'occupation',
      'about', 'prefAgeRange', 'prefLocation'
    ];
    const filled = fields.filter((f) => user[f] && String(user[f]).trim() !== '').length;
    return Math.min(100, Math.round((filled / fields.length) * 100));
  }

  document.addEventListener('DOMContentLoaded', () => {
    initPasswordToggles();
    initLoginPage();
    initRegisterPage();
  });

  window.ShaadiAuth = {
    calculateProfileCompletion
  };
})(window);
