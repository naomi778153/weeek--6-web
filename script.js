const form = document.querySelector('#signup-form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const bioInput = document.querySelector('#bio');
const bioCount = document.querySelector('#bio-count');
const tos = document.querySelector('#tos');
const errorsBox = document.querySelector('#form-errors');
const preview = document.querySelector('#preview');
const interestInput = document.querySelector('#interest-input');
const interestsList = document.querySelector('#interests');

let interests = [];

// Bio character counter
bioInput.addEventListener('input', () => {
  bioCount.textContent = 100 - bioInput.value.length;
});

// Form validation
form.addEventListener('submit', e => {
  e.preventDefault();
  const errors = [];
  if (nameInput.value.trim().length < 3) errors.push('Name too short');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) errors.push('Invalid email');
  if (!tos.checked) errors.push('Accept terms');
  errorsBox.textContent = errors.join(', ');
  if (!errors.length) preview.textContent = `Hello ${nameInput.value}, bio: ${bioInput.value}`;
});

// Interests list
interestInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    e.preventDefault();
    if (interestInput.value.trim()) {
      interests.push(interestInput.value.trim());
      interestInput.value = '';
      render();
    }
  }
});

function render() {
  interestsList.innerHTML = '';
  interests.forEach((i, idx) => {
    const li = document.createElement('li');
    li.textContent = i;
    li.onclick = () => { interests.splice(idx,1); render(); };
    interestsList.appendChild(li);
  });
}
