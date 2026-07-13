/* =========================================================
   ROYAL FEAST CATERING — SCRIPT.JS
   Handles: preloader, nav, scroll reveal, meal selection,
   live price calculation, and booking form validation.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------- Preloader ---------------- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('loaded'), 400);
  });
  // Fallback in case 'load' already fired
  setTimeout(() => preloader.classList.add('loaded'), 1800);

  /* ---------------- Header scroll state ---------------- */
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    if (window.scrollY > 40) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll);
  onScroll();

  /* ---------------- Mobile nav toggle ---------------- */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close mobile nav + set active link on click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  /* ---------------- Scroll reveal animation ---------------- */
  const revealTargets = document.querySelectorAll(
    '.about-media, .about-text, .service-card, .booking-intro, .booking-form, .gallery-item, .testimonial-card, .contact-info, .contact-map'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealTargets.forEach(el => revealObserver.observe(el));

  /* =========================================================
     BOOKING FORM LOGIC
     ========================================================= */
  const functionSelect = document.getElementById('functionType');
  const mealSelect = document.getElementById('mealType');
  const guestInput = document.getElementById('guestCount');
  const pricePerPersonInput = document.getElementById('pricePerPerson');

  const totalAmountDisplay = document.getElementById('totalAmountDisplay');
  const totalLineAmount = document.getElementById('totalLineAmount');
  const pricePerPersonText = document.getElementById('pricePerPersonText');

  // Format a number as Indian Rupees, e.g. 35000 -> "₹35,000"
  function formatRupees(amount){
    return '₹' + Number(amount || 0).toLocaleString('en-IN');
  }

  // Reads the price-per-person from the selected function's data-price attribute
  function getSelectedPrice(){
    const selectedOption = functionSelect.options[functionSelect.selectedIndex];
    return selectedOption ? Number(selectedOption.getAttribute('data-price')) || 0 : 0;
  }

  // Recalculates price-per-person + total, and updates all display elements
  function recalculateTotal(){
    const pricePerPerson = getSelectedPrice();
    const guests = Number(guestInput.value) || 0;
    const total = pricePerPerson * guests;

    pricePerPersonInput.value = pricePerPerson ? formatRupees(pricePerPerson) : '';

    if (pricePerPerson > 0){
      pricePerPersonText.textContent = `${functionSelect.value} — ${formatRupees(pricePerPerson)} / person`;
    } else {
      pricePerPersonText.textContent = 'Select a function to see pricing';
    }

    totalAmountDisplay.textContent = formatRupees(total);
    totalLineAmount.textContent = formatRupees(total);

    // Small "bump" animation whenever the total changes
    totalAmountDisplay.classList.remove('bump');
    void totalAmountDisplay.offsetWidth; // force reflow to restart animation
    totalAmountDisplay.classList.add('bump');
  }

  functionSelect.addEventListener('change', recalculateTotal);
  guestInput.addEventListener('input', recalculateTotal);

  /* ---------------- "Select Meal" buttons on service cards ---------------- */
  document.querySelectorAll('.select-meal').forEach(btn => {
    btn.addEventListener('click', () => {
      const meal = btn.getAttribute('data-meal');
      mealSelect.value = meal;
      document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* =========================================================
     FORM VALIDATION
     ========================================================= */
  const form = document.getElementById('bookingForm');
  const nameInput = document.getElementById('custName');
  const phoneInput = document.getElementById('custPhone');
  const emailInput = document.getElementById('custEmail');

  function showError(inputEl, message){
    inputEl.classList.add('invalid');
    const errEl = document.getElementById('err-' + inputEl.id);
    if (errEl) errEl.textContent = message;
  }

  function clearError(inputEl){
    inputEl.classList.remove('invalid');
    const errEl = document.getElementById('err-' + inputEl.id);
    if (errEl) errEl.textContent = '';
  }

  function validateForm(){
    let isValid = true;

    // Name: required, at least 2 characters
    if (!nameInput.value.trim() || nameInput.value.trim().length < 2){
      showError(nameInput, 'Please enter your full name.');
      isValid = false;
    } else {
      clearError(nameInput);
    }

    // Phone: required, 10-digit number
    const phonePattern = /^[6-9]\d{9}$/;
    if (!phonePattern.test(phoneInput.value.trim())){
      showError(phoneInput, 'Enter a valid 10-digit phone number.');
      isValid = false;
    } else {
      clearError(phoneInput);
    }

    // Email: required, basic pattern
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value.trim())){
      showError(emailInput, 'Enter a valid email address.');
      isValid = false;
    } else {
      clearError(emailInput);
    }

    // Function type: required
    if (!functionSelect.value){
      showError(functionSelect, 'Please select a function.');
      isValid = false;
    } else {
      clearError(functionSelect);
    }

    // Meal type: required
    if (!mealSelect.value){
      showError(mealSelect, 'Please select a meal type.');
      isValid = false;
    } else {
      clearError(mealSelect);
    }

    // Guests: required, positive number
    const guests = Number(guestInput.value);
    if (!guestInput.value || guests <= 0){
      showError(guestInput, 'Enter the number of guests.');
      isValid = false;
    } else {
      clearError(guestInput);
    }

    return isValid;
  }

  // Clear individual field errors as the user fixes them
  [nameInput, phoneInput, emailInput, functionSelect, mealSelect, guestInput].forEach(el => {
    el.addEventListener('input', () => clearError(el));
    el.addEventListener('change', () => clearError(el));
  });

  /* ---------------- Success modal ---------------- */
  const modal = document.getElementById('successModal');
  const closeModalBtn = document.getElementById('closeModalBtn');

  function openModal(){ modal.classList.add('show'); }
  function closeModal(){ modal.classList.remove('show'); }

  closeModalBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  
form.addEventListener("submit", async (e) => {

    e.preventDefault();

    if (!validateForm()) {
        const firstInvalid = form.querySelector(".invalid");

        if (firstInvalid) {
            firstInvalid.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }

        return;
    }

    const bookingData = {

        custName: nameInput.value,

        custPhone: phoneInput.value,

        custEmail: emailInput.value,

        functionType: functionSelect.value,

        mealType: mealSelect.value,

        guestCount: Number(guestInput.value),

        pricePerPerson: getSelectedPrice(),

        totalAmount: getSelectedPrice() * Number(guestInput.value)

    };

    try {

        const response = await fetch("http://localhost:5000/api/booking", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(bookingData)

        });

        const result = await response.json();

        if (result.success) {

            openModal();

            form.reset();

            recalculateTotal();

        } else {

            alert(result.message);

        }

    } catch (error) {

        console.log(error);

        alert("Server Error. Please try again.");

    }

});
});
