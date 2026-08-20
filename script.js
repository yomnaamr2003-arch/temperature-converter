// ---- Conversion functions: Celsius is the internal source of truth ----
function celsiusToFahrenheit(c){ return (c * 9/5) + 32; }
function fahrenheitToCelsius(f){ return (f - 32) * 5/9; }
function celsiusToKelvin(c){ return c + 273.15; }
function kelvinToCelsius(k){ return k - 273.15; }

const ABSOLUTE_ZERO_C = -273.15;

const inputs = {
  c: document.getElementById('input-c'),
  f: document.getElementById('input-f'),
  k: document.getElementById('input-k')
};
const fields = {
  c: document.getElementById('field-c'),
  f: document.getElementById('field-f'),
  k: document.getElementById('field-k')
};
const errorMsg = document.getElementById('error-msg');
const marker = document.getElementById('scale-marker');

function formatValue(n){
  if (!isFinite(n)) return '';
  // Keep up to 2 decimals, trim trailing zeros
  return (Math.round(n * 100) / 100).toString();
}

function clearInvalid(){
  Object.values(fields).forEach(f => f.classList.remove('invalid'));
  errorMsg.textContent = '';
}

function showInvalid(field, message){
  fields[field].classList.add('invalid');
  errorMsg.textContent = message;
}

// Updates the background gradient and scale marker to reflect the
// current temperature (visual feedback tied to the DOM update).
function updateVisuals(celsius){
  if (!isFinite(celsius)){
    document.body.style.background = 'linear-gradient(160deg, #6FA8D8, #EAF2F8 55%, #F2E4D8)';
    marker.style.left = '38%';
    return;
  }
  // Map roughly -30C..50C onto a 0..100% scale for the marker/background
  const clamped = Math.max(-30, Math.min(50, celsius));
  const pct = ((clamped + 30) / 80) * 100;
  marker.style.left = pct + '%';

  if (celsius < 0){
    document.body.style.background = 'linear-gradient(160deg, #3E7CB1, #A9CBE0 55%, #EAF2F8)';
  } else if (celsius < 20){
    document.body.style.background = 'linear-gradient(160deg, #6FA8D8, #EAF2F8 55%, #F2E4D8)';
  } else if (celsius < 32){
    document.body.style.background = 'linear-gradient(160deg, #E0C089, #F2E4D8 55%, #F7D9B8)';
  } else {
    document.body.style.background = 'linear-gradient(160deg, #E0A542, #F0C48A 55%, #E08A5C)';
  }
}

// Parses raw text input; returns a number, null (still typing), or NaN (invalid).
function parseInput(raw){
  const trimmed = raw.trim();
  if (trimmed === '' || trimmed === '-') return null;
  if (!/^-?\d*\.?\d*$/.test(trimmed)) return NaN; // contains invalid characters
  const n = parseFloat(trimmed);
  return isNaN(n) ? NaN : n;
}

function syncFrom(source){
  const raw = inputs[source].value;
  const value = parseInput(raw);

  if (raw.trim() === ''){
    clearInvalid();
    inputs.c.value = source === 'c' ? inputs.c.value : '';
    inputs.f.value = source === 'f' ? inputs.f.value : '';
    inputs.k.value = source === 'k' ? inputs.k.value : '';
    updateVisuals(NaN);
    return;
  }

  if (Number.isNaN(value)){
    showInvalid(source, 'Please enter a valid number.');
    updateVisuals(NaN);
    return;
  }
  if (value === null){
    // still typing a partial value like "-"
    clearInvalid();
    return;
  }

  // Convert the typed value to Celsius as the common base
  let celsius;
  if (source === 'c') celsius = value;
  else if (source === 'f') celsius = fahrenheitToCelsius(value);
  else celsius = kelvinToCelsius(value);

  if (celsius < ABSOLUTE_ZERO_C - 0.001){
    showInvalid(source, 'That is below absolute zero — not physically possible.');
    updateVisuals(NaN);
    return;
  }

  clearInvalid();

  if (source !== 'c') inputs.c.value = formatValue(celsius);
  if (source !== 'f') inputs.f.value = formatValue(celsiusToFahrenheit(celsius));
  if (source !== 'k') inputs.k.value = formatValue(celsiusToKelvin(celsius));

  updateVisuals(celsius);
}

inputs.c.addEventListener('input', () => syncFrom('c'));
inputs.f.addEventListener('input', () => syncFrom('f'));
inputs.k.addEventListener('input', () => syncFrom('k'));

// Initialize with a comfortable default
inputs.c.value = '20';
syncFrom('c');
