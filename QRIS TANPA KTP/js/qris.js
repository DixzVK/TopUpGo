/* ============================================
   QRIS.JS - QR Code Generator Page Logic
   Digital Top-Up Service App
   ============================================ */

'use strict';

/* ============================================
   STATE
   ============================================ */
const qrisState = {
  currentQRText: '',
  isGenerating:  false,
};

/* ============================================
   INIT
   ============================================ */
function initQRIS() {
  const generateBtn = document.getElementById('generate-btn');
  const downloadBtn = document.getElementById('download-btn');
  const inputField  = document.getElementById('qr-input');

  if (!generateBtn || !inputField) return;

  // Generate on button click
  generateBtn.addEventListener('click', handleGenerate);

  // Also generate on Enter key in input
  inputField.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleGenerate();
  });

  // Download button
  downloadBtn?.addEventListener('click', handleDownload);

  // Live character count
  const charCount = document.getElementById('char-count');
  inputField.addEventListener('input', () => {
    const len = inputField.value.length;
    if (charCount) charCount.textContent = `${len} / 200`;
    if (len > 180) charCount.style.color = 'var(--danger)';
    else charCount.style.color = 'var(--gray-400)';
  });
}

/* ============================================
   HANDLE GENERATE
   ============================================ */
function handleGenerate() {
  if (qrisState.isGenerating) return;

  const input = document.getElementById('qr-input');
  const text  = input?.value.trim();

  // Validate
  if (!text) {
    showToast('Please enter text or an ID to generate a QR code.', 'warning');
    input?.focus();
    shakeElement(input);
    return;
  }

  if (text.length > 200) {
    showToast('Text is too long. Maximum 200 characters.', 'error');
    return;
  }

  qrisState.currentQRText = text;
  generateQR(text);
}

/* ============================================
   GENERATE QR CODE
   ============================================ */
function generateQR(text) {
  const container   = document.getElementById('qr-container');
  const placeholder = document.getElementById('qr-placeholder');
  const loadingEl   = document.getElementById('qr-loading');
  const qrWrapper   = document.getElementById('qr-wrapper');
  const downloadBtn = document.getElementById('download-btn');

  if (!container) return;

  // State: generating
  qrisState.isGenerating = true;
  updateGenerateBtn(true);

  // Show loading, hide others
  placeholder?.classList.add('hidden');
  qrWrapper?.classList.add('hidden');
  loadingEl?.classList.remove('hidden');

  // Simulate a short generation delay for UX realism
  setTimeout(() => {
    try {
      // Clear previous QR
      const qrCanvas = document.getElementById('qr-code');
      qrCanvas.innerHTML = '';

      // Generate using QRCode.js library
      new QRCode(qrCanvas, {
        text:          text,
        width:         220,
        height:        220,
        colorDark:     '#1e293b',
        colorLight:    '#ffffff',
        correctLevel:  QRCode.CorrectLevel.H, // High error correction
      });

      // Update the text display below QR
      const qrTextDisplay = document.getElementById('qr-text-display');
      if (qrTextDisplay) {
        qrTextDisplay.textContent = text.length > 40
          ? text.slice(0, 40) + '…'
          : text;
      }

      // Show QR wrapper with animation
      loadingEl?.classList.add('hidden');
      qrWrapper?.classList.remove('hidden');
      qrWrapper?.classList.add('qr-wrapper', 'visible');

      // Animate wrapper in
      if (qrWrapper) {
        qrWrapper.style.animation = 'scaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) both';
      }

      // Enable download button
      if (downloadBtn) {
        downloadBtn.disabled = false;
        downloadBtn.style.animation = 'fadeInUp 0.3s ease both';
      }

      // Save to history (optional)
      saveQRHistory(text);

      showToast('QR Code generated successfully!', 'success');

    } catch (err) {
      console.error('QR generation error:', err);
      showToast('Failed to generate QR. Please try again.', 'error');
      loadingEl?.classList.add('hidden');
      placeholder?.classList.remove('hidden');
    } finally {
      qrisState.isGenerating = false;
      updateGenerateBtn(false);
    }
  }, 1200); // realistic loading delay
}

/* ============================================
   DOWNLOAD QR AS IMAGE
   ============================================ */
function handleDownload() {
  const qrCanvas = document.getElementById('qr-code');
  if (!qrCanvas) return;

  // QRCode.js renders a canvas or img depending on browser
  const canvas = qrCanvas.querySelector('canvas');
  const img    = qrCanvas.querySelector('img');

  if (canvas) {
    // Directly download canvas as PNG
    downloadCanvas(canvas);
  } else if (img) {
    // Convert img src to download
    const a = document.createElement('a');
    a.href     = img.src;
    a.download = `topupgo-qris-${Date.now()}.png`;
    a.click();
    showToast('QR Code downloaded!', 'success');
  } else {
    showToast('Nothing to download yet. Generate a QR first.', 'warning');
  }
}

/**
 * Draw QR onto a white-background canvas and trigger download.
 * @param {HTMLCanvasElement} sourceCanvas
 */
function downloadCanvas(sourceCanvas) {
  const size = 280;
  const padding = 30;

  // Create a padded canvas
  const outputCanvas    = document.createElement('canvas');
  outputCanvas.width    = size + padding * 2;
  outputCanvas.height   = size + padding * 2 + 48; // extra for label
  const ctx             = outputCanvas.getContext('2d');

  // White background
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, outputCanvas.width, outputCanvas.height);

  // Draw QR
  ctx.drawImage(sourceCanvas, padding, padding, size, size);

  // Label text
  ctx.fillStyle = '#64748b';
  ctx.font      = '13px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('TopUpGo – Demo QRIS', outputCanvas.width / 2, size + padding + 28);

  // Trigger download
  const dataURL = outputCanvas.toDataURL('image/png');
  const a = document.createElement('a');
  a.href     = dataURL;
  a.download = `topupgo-qris-${Date.now()}.png`;
  a.click();

  showToast('QR Code downloaded!', 'success');
}

/* ============================================
   UPDATE GENERATE BUTTON STATE
   ============================================ */
function updateGenerateBtn(isLoading) {
  const btn = document.getElementById('generate-btn');
  if (!btn) return;

  if (isLoading) {
    btn.disabled  = true;
    btn.innerHTML = `<span class="spinner spinner-sm"></span>&nbsp; Generating...`;
  } else {
    btn.disabled  = false;
    btn.innerHTML = `📱 Generate QR Code`;
  }
}

/* ============================================
   SHAKE ANIMATION (validation feedback)
   ============================================ */
function shakeElement(el) {
  if (!el) return;
  el.style.animation = 'none';
  requestAnimationFrame(() => {
    el.style.animation = 'shake 0.4s ease';
  });
}

// Inject shake keyframes once
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%,100%{ transform: translateX(0); }
    20%    { transform: translateX(-8px); }
    40%    { transform: translateX(8px); }
    60%    { transform: translateX(-6px); }
    80%    { transform: translateX(6px); }
  }
`;
document.head.appendChild(shakeStyle);

/* ============================================
   SAVE QR HISTORY (localStorage)
   ============================================ */
function saveQRHistory(text) {
  const history = Storage.get('topupgo_qr_history', []);
  const entry   = { text, date: new Date().toISOString() };
  history.unshift(entry);
  Storage.set('topupgo_qr_history', history.slice(0, 20));
}

/* ============================================
   RECENT QR TAGS (quick-fill)
   ============================================ */
function buildRecentTags() {
  const history = Storage.get('topupgo_qr_history', []);
  const container = document.getElementById('recent-tags');
  if (!container || !history.length) return;

  container.innerHTML = `
    <p style="font-size:0.8rem; color:var(--gray-400); margin-bottom:8px;">Recent:</p>
    ${history.slice(0, 5).map(h => `
      <button class="btn btn-ghost btn-sm recent-tag"
              style="font-size:0.78rem; padding:6px 14px; border-radius:var(--radius-full);"
              onclick="fillInput(${JSON.stringify(h.text)})">
        ${h.text.length > 20 ? h.text.slice(0, 20) + '…' : h.text}
      </button>
    `).join('')}
  `;
}

/** Fill the input from a recent-tag click */
window.fillInput = function (text) {
  const input = document.getElementById('qr-input');
  if (!input) return;
  input.value = text;
  input.focus();
  // Update char count
  const charCount = document.getElementById('char-count');
  if (charCount) charCount.textContent = `${text.length} / 200`;
};

/* ============================================
   BOOT
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  initQRIS();
  buildRecentTags();
});
