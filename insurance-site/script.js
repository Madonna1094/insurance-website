const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });
}

const calculatorForm = document.getElementById('calculatorForm');
const monthlyResult = document.getElementById('monthlyResult');
const yearlyResult = document.getElementById('yearlyResult');

const baseRates = {
  life: 95,
  health: 120,
  critical: 150,
  disability: 110,
};

const coverageMultiplier = {
  basic: 0.9,
  standard: 1,
  premium: 1.22,
};

const deductibleDiscount = {
  500: 1.1,
  1000: 1,
  1500: 0.92,
};

function calculatePremium(type, age, coverage, deductible) {
  let premium = baseRates[type] || 120;

  if (age < 25) premium += 35;
  else if (age > 50) premium += 18;

  premium *= coverageMultiplier[coverage] || 1;
  premium *= deductibleDiscount[deductible] || 1;

  return Math.round(premium);
}

function updateEstimate(event) {
  if (event) event.preventDefault();

  const type = document.getElementById('insuranceType').value;
  const age = Number(document.getElementById('age').value);
  const coverage = document.getElementById('coverage').value;
  const deductible = document.getElementById('deductible').value;

  const monthly = calculatePremium(type, age, coverage, deductible);
  const yearly = monthly * 12;

  monthlyResult.textContent = `$${monthly}`;
  yearlyResult.textContent = `Approx. $${yearly.toLocaleString()} yearly`;
}

if (calculatorForm) {
  calculatorForm.addEventListener('submit', updateEstimate);
  ['insuranceType', 'age', 'coverage', 'deductible'].forEach((id) => {
    document.getElementById(id).addEventListener('change', updateEstimate);
  });
  updateEstimate();
}
