/* ============================================
   TOPUP.JS - Top Up Page Logic
   Digital Top-Up Service App
   ============================================ */

'use strict';

/* ============================================
   SERVICE / NOMINAL DATA
   ============================================ */

const SERVICES = {
  mobile_legend: {
    name: 'Mobile Legends',
    icon: '🎮',
    category: 'Mobile Games',
    nominals: [
      { id: 'ml_1',  label: '5 Diamonds',   amount: 2000,  bonus: '' },
      { id: 'ml_2',  label: '15 Diamonds',  amount: 5500,  bonus: '' },
      { id: 'ml_3',  label: '42 Diamonds',  amount: 14000, bonus: '+2' },
      { id: 'ml_4',  label: '85 Diamonds',  amount: 28000, bonus: '+5' },
      { id: 'ml_5',  label: '170 Diamonds', amount: 54000, bonus: '+10' },
      { id: 'ml_6',  label: '257 Diamonds', amount: 80000, bonus: '+12' },
      { id: 'ml_7',  label: '344 Diamonds', amount: 107000, bonus: '+17' },
      { id: 'ml_8',  label: '429 Diamonds', amount: 132000, bonus: '+21' },
    ],
  },
  free_fire: {
    name: 'Free Fire',
    icon: '🔥',
    category: 'Mobile Games',
    nominals: [
      { id: 'ff_1', label: '5 Diamonds',   amount: 1500,  bonus: '' },
      { id: 'ff_2', label: '12 Diamonds',  amount: 3500,  bonus: '' },
      { id: 'ff_3', label: '50 Diamonds',  amount: 14000, bonus: '+3' },
      { id: 'ff_4', label: '100 Diamonds', amount: 27000, bonus: '+8' },
      { id: 'ff_5', label: '310 Diamonds', amount: 79000, bonus: '+20' },
      { id: 'ff_6', label: '520 Diamonds', amount: 129000, bonus: '+35' },
    ],
  },
  pubg: {
    name: 'PUBG Mobile',
    icon: '🪖',
    category: 'Mobile Games',
    nominals: [
      { id: 'pubg_1', label: '60 UC',   amount: 14000,  bonus: '' },
      { id: 'pubg_2', label: '120 UC',  amount: 27000,  bonus: '' },
      { id: 'pubg_3', label: '300 UC',  amount: 67000,  bonus: '+25' },
      { id: 'pubg_4', label: '600 UC',  amount: 133000, bonus: '+50' },
      { id: 'pubg_5', label: '1500 UC', amount: 330000, bonus: '+150' },
    ],
  },
  gopay: {
    name: 'GoPay',
    icon: '💚',
    category: 'E-Wallet',
    nominals: [
      { id: 'gp_1', label: 'Rp 10.000',  amount: 10500,  bonus: '' },
      { id: 'gp_2', label: 'Rp 25.000',  amount: 25500,  bonus: '' },
      { id: 'gp_3', label: 'Rp 50.000',  amount: 51000,  bonus: '' },
      { id: 'gp_4', label: 'Rp 100.000', amount: 101500, bonus: '' },
      { id: 'gp_5', label: 'Rp 200.000', amount: 202000, bonus: '' },
      { id: 'gp_6', label: 'Rp 500.000', amount: 505000, bonus: '' },
    ],
  },
  ovo: {
    name: 'OVO',
    icon: '💜',
    category: 'E-Wallet',
    nominals: [
      { id: 'ovo_1', label: 'Rp 10.000',  amount: 10500,  bonus: '' },
      { id: 'ovo_2', label: 'Rp 25.000',  amount: 25500,  bonus: '' },
      { id: 'ovo_3', label: 'Rp 50.000',  amount: 51000,  bonus: '' },
      { id: 'ovo_4', label: 'Rp 100.000', amount: 101500, bonus: '' },
      { id: 'ovo_5', label: 'Rp 200.000', amount: 202000, bonus: '' },
    ],
  },
  dana: {
    name: 'DANA',
    icon: '🔵',
    category: 'E-Wallet',
    nominals: [
      { id: 'dana_1', label: 'Rp 20.000',  amount: 20500,  bonus: '' },
      { id: 'dana_2', label: 'Rp 50.000',  amount: 51000,  bonus: '' },
      { id: 'dana_3', label: 'Rp 100.000', amount: 101000, bonus: '' },
      { id: 'dana_4', label: 'Rp 200.000', amount: 201000, bonus: '' },
      { id: 'dana_5', label: 'Rp 500.000', amount: 503000, bonus: '' },
    ],
  },
  telkomsel: {
    name: 'Telkomsel Pulsa',
    icon: '📡',
    category: 'Pulsa & Data',
    nominals: [
      { id: 'tsel_1', label: '5.000',   amount: 5500,   bonus: '' },
      { id: 'tsel_2', label: '10.000',  amount: 11000,  bonus: '' },
      { id: 'tsel_3', label: '20.000',  amount: 21000,  bonus: '' },
      { id: 'tsel_4', label: '50.000',  amount: 52000,  bonus: '' },
      { id: 'tsel_5', label: '100.000', amount: 103000, bonus: '' },
    ],
  },
  indosat: {
    name: 'Indosat Data',
    icon: '📶',
    category: 'Pulsa & Data',
    nominals: [
      { id: 'im_1', label: '1 GB / 7 hari',   amount: 15000,  bonus: '' },
      { id: 'im_2', label: '3 GB / 30 hari',  amount: 35000,  bonus: '' },
      { id: 'im_3', label: '6 GB / 30 hari',  amount: 60000,  bonus: '' },
      { id: 'im_4', label: '12 GB / 30 hari', amount: 100000, bonus: '' },
      { id: 'im_5', label: '25 GB / 30 hari', amount: 180000, bonus: '' },
    ],
  },
};

/* ============================================
   STATE
   ============================================ */
const state = {
  userId:          '',
  selectedService: null,
  selectedNominal: null,
};

/* ============================================
   DOM REFS (set after DOMContentLoaded)
   ============================================ */
let dom = {};

/* ============================================
   INIT
   ============================================ */
function initTopUp() {
  dom = {
    userInput:       document.getElementById('user-id'),
    serviceSelect:   document.getElementById('service-select'),
    nominalGrid:     document.getElementById('nominal-grid'),
    nominalSection:  document.getElementById('nominal-section'),
    priceSummary:    document.getElementById('price-summary'),
    selectedService: document.getElementById('selected-service-name'),
    selectedLabel:   document.getElementById('selected-label'),
    selectedPrice:   document.getElementById('selected-price'),
    continueBtn:     document.getElementById('continue-btn'),
    form:            document.getElementById('topup-form'),
  };

  // Populate service dropdown
  buildServiceDropdown();

  // Event listeners
  dom.serviceSelect.addEventListener('change', onServiceChange);
  dom.continueBtn.addEventListener('click', onContinue);

  // Live user-id validation
  dom.userInput.addEventListener('input', validateForm);
}

/* ============================================
   BUILD SERVICE DROPDOWN
   ============================================ */
function buildServiceDropdown() {
  // Group by category
  const groups = {};
  Object.entries(SERVICES).forEach(([key, svc]) => {
    if (!groups[svc.category]) groups[svc.category] = [];
    groups[svc.category].push({ key, ...svc });
  });

  let html = '<option value="">— Select a service —</option>';
  Object.entries(groups).forEach(([category, svcs]) => {
    html += `<optgroup label="${category}">`;
    svcs.forEach(svc => {
      html += `<option value="${svc.key}">${svc.icon} ${svc.name}</option>`;
    });
    html += '</optgroup>';
  });

  dom.serviceSelect.innerHTML = html;
}

/* ============================================
   ON SERVICE CHANGE
   ============================================ */
function onServiceChange() {
  const key = dom.serviceSelect.value;
  state.selectedService = key || null;
  state.selectedNominal = null;

  // Reset summary
  hidePriceSummary();

  if (!key) {
    dom.nominalSection.classList.add('hidden');
    dom.nominalGrid.innerHTML = '';
    validateForm();
    return;
  }

  // Show nominal grid with animation
  buildNominalGrid(SERVICES[key]);
  dom.nominalSection.classList.remove('hidden');

  // Animate section in
  dom.nominalSection.style.animation = 'none';
  requestAnimationFrame(() => {
    dom.nominalSection.style.animation = 'fadeInUp 0.4s ease both';
  });

  validateForm();
}

/* ============================================
   BUILD NOMINAL GRID
   ============================================ */
function buildNominalGrid(service) {
  dom.nominalGrid.innerHTML = service.nominals.map((n, i) => `
    <div class="nominal-card card card-sm"
         data-id="${n.id}"
         data-amount="${n.amount}"
         data-label="${n.label}"
         style="
           position:relative; overflow:hidden; cursor:pointer;
           border:2px solid var(--gray-200);
           animation: scaleIn 0.3s ease both;
           animation-delay: ${i * 0.05}s;
           text-align:center;
         "
         role="button" tabindex="0"
         aria-label="Select ${n.label} for ${formatIDR(n.amount)}">
      <div class="nominal-label" style="font-size:0.8rem; color:var(--gray-500); margin-bottom:4px;">
        ${n.label}
        ${n.bonus ? `<span style="color:var(--success); font-weight:700;"> ${n.bonus}</span>` : ''}
      </div>
      <div class="nominal-price" style="font-size:1rem; font-weight:800; color:var(--primary);">
        ${formatIDR(n.amount)}
      </div>
    </div>
  `).join('');

  // Wire up click & keyboard events
  dom.nominalGrid.querySelectorAll('.nominal-card').forEach(card => {
    card.addEventListener('click', (e) => onNominalSelect(e, card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onNominalSelect(e, card);
      }
    });
  });
}

/* ============================================
   ON NOMINAL SELECT
   ============================================ */
function onNominalSelect(e, card) {
  // Ripple effect
  addRippleToCard(e, card);

  // Deselect all
  dom.nominalGrid.querySelectorAll('.nominal-card')
    .forEach(c => c.classList.remove('selected'));

  // Select this
  card.classList.add('selected');
  card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  state.selectedNominal = {
    id:     card.dataset.id,
    amount: parseInt(card.dataset.amount),
    label:  card.dataset.label,
  };

  showPriceSummary();
  validateForm();
}

/** Create a ripple splash on click */
function addRippleToCard(e, card) {
  const rect   = card.getBoundingClientRect();
  const size   = Math.max(rect.width, rect.height);
  const x      = (e.clientX || rect.left + rect.width  / 2) - rect.left - size / 2;
  const y      = (e.clientY || rect.top  + rect.height / 2) - rect.top  - size / 2;

  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  Object.assign(ripple.style, {
    width: `${size}px`, height: `${size}px`,
    left:  `${x}px`,   top:    `${y}px`,
  });
  card.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove());
}

/* ============================================
   PRICE SUMMARY
   ============================================ */
function showPriceSummary() {
  const svc = SERVICES[state.selectedService];
  const nom = state.selectedNominal;
  if (!svc || !nom) return;

  dom.selectedService.textContent = `${svc.icon} ${svc.name}`;
  dom.selectedLabel.textContent   = nom.label;
  dom.selectedPrice.textContent   = formatIDR(nom.amount);

  dom.priceSummary.classList.remove('hidden');
  dom.priceSummary.style.animation = 'fadeInUp 0.35s ease both';
}

function hidePriceSummary() {
  dom.priceSummary.classList.add('hidden');
}

/* ============================================
   FORM VALIDATION
   ============================================ */
function validateForm() {
  const hasId      = dom.userInput.value.trim().length >= 3;
  const hasService = !!state.selectedService;
  const hasNominal = !!state.selectedNominal;
  const valid = hasId && hasService && hasNominal;

  dom.continueBtn.disabled = !valid;

  // Visual feedback on user ID field
  if (dom.userInput.value.length > 0) {
    dom.userInput.style.borderColor = hasId
      ? 'var(--success)' : 'var(--danger)';
  } else {
    dom.userInput.style.borderColor = '';
  }

  return valid;
}

/* ============================================
   CONTINUE / SUBMIT
   ============================================ */
function onContinue() {
  if (!validateForm()) return;

  // Show loading state on button
  const btn = dom.continueBtn;
  const origHTML = btn.innerHTML;
  btn.disabled  = true;
  btn.innerHTML = `<span class="spinner spinner-sm"></span>&nbsp; Processing...`;

  // Simulate processing delay
  setTimeout(() => {
    btn.innerHTML = origHTML;
    btn.disabled  = false;

    // Build transaction record
    const svc  = SERVICES[state.selectedService];
    const txn  = {
      id:       'TXN' + Date.now(),
      service:  svc.name,
      category: svc.category,
      icon:     svc.icon,
      nominal:  state.selectedNominal.label,
      amount:   state.selectedNominal.amount,
      userId:   dom.userInput.value.trim(),
      date:     new Date().toISOString(),
      status:   'success',
    };

    // Persist to localStorage
    saveTransaction(txn);

    // Populate success modal
    showSuccessModal(txn);
  }, 1800);
}

/* ============================================
   SAVE TRANSACTION
   ============================================ */
function saveTransaction(txn) {
  const existing = Storage.get('topupgo_history', []);
  existing.unshift(txn); // newest first
  // Keep max 50 records
  Storage.set('topupgo_history', existing.slice(0, 50));
}

/* ============================================
   SUCCESS MODAL
   ============================================ */
function showSuccessModal(txn) {
  const modal = document.getElementById('success-modal');
  if (!modal) return;

  // Fill in details
  document.getElementById('modal-txn-id').textContent      = txn.id;
  document.getElementById('modal-txn-service').textContent = `${txn.icon} ${txn.service}`;
  document.getElementById('modal-txn-nominal').textContent  = txn.nominal;
  document.getElementById('modal-txn-user').textContent    = txn.userId;
  document.getElementById('modal-txn-amount').textContent  = formatIDR(txn.amount);

  showModal('success-modal');
}

/* ============================================
   CLOSE MODAL — global so inline onclick works
   ============================================ */
window.closeSuccessModal = function () {
  hideModal('success-modal');
  // Reset form
  dom.userInput.value = '';
  dom.serviceSelect.value = '';
  dom.nominalSection.classList.add('hidden');
  hidePriceSummary();
  state.selectedService = null;
  state.selectedNominal = null;
  validateForm();
};

/* ============================================
   BOOT
   ============================================ */
document.addEventListener('DOMContentLoaded', initTopUp);
