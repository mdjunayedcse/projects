// Plant Matchmaker quiz (home page)
const PLANTS = [
  { name: 'Monstera', light: ["medium", "bright"], care: 2, petSafe: false, image: 'monstera' },
  { name: 'Snake plant', light: ["low", "medium", "bright"], care: 1, petSafe: false, image: 'snake-plant' },
  { name: 'Golden pothos', light: ["low", "medium"], care: 1, petSafe: false, image: 'pothos' },
  { name: 'ZZ plant', light: ["low", "medium"], care: 1, petSafe: false, image: 'zz-plant' },
  { name: 'Spider plant', light: ["medium", "bright"], care: 1, petSafe: true, image: 'spider-plant' },
  { name: 'Parlor palm', light: ["low", "medium"], care: 1, petSafe: true, image: 'parlor-palm' },
  { name: 'Calathea', light: ["low", "medium"], care: 3, petSafe: true, image: 'calathea' },
  { name: 'Boston fern', light: ["medium"], care: 3, petSafe: true, image: 'boston-fern' },
  { name: 'Peperomia', light: ["medium"], care: 1, petSafe: true, image: 'peperomia' },
  { name: 'Aloe vera', light: ["bright"], care: 1, petSafe: false, image: 'aloe-vera' },
  { name: 'Money tree', light: ["medium", "bright"], care: 2, petSafe: true, image: 'money-tree' },
  { name: 'Peace lily', light: ["low", "medium"], care: 2, petSafe: false, image: 'peace-lily' }
];

const quizForm = document.getElementById('quiz-form');
const quizResults = document.getElementById('quiz-results');

quizForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const answers = new FormData(quizForm);
  const light = answers.get('light');
  const care = Number(answers.get('care'));
  const hasPets = answers.get('pets') === 'yes';

  const matches = PLANTS.filter((plant) =>
    plant.light.includes(light) && plant.care <= care && (!hasPets || plant.petSafe)
  );

  if (matches.length === 0) {
    quizResults.innerHTML = '<p>No exact match. Try a different light or care level.</p>';
    return;
  }

  quizResults.innerHTML = matches.map((plant) => `
    <div class="card card-compact bg-base-100 shadow-md">
      <figure><img src="images/${plant.image}.jpg" alt="${plant.name}" class="w-full h-32 object-cover"></figure>
      <div class="card-body">
        <h4 class="card-title">${plant.name}</h4>
        <p>${plant.petSafe ? 'Pet-friendly' : 'Toxic to pets'}</p>
      </div>
    </div>`).join('');
});
