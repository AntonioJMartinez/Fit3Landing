// English and Spanish content pages: macro calculator, home workout guide, About.
//
// Every product fact here was checked against the Fit3 app source
// (~/Development/fitness, v1.1.10, commit 403d83f) on 2026-11-26:
// - Nutrition targets: Managers/Nutrition/NutritionCalculator.swift
//   (calculateBMR, calculateTDEE, calculateDailyCalorieTarget, calculateMacroTargets)
//   and LifestyleActivityLevel.activityMultiplier in Models/User/UserProfile.swift.
// - Exercise catalog: Utilities/exercises.json (ExerciseDB v1, 1,500 exercises,
//   372 tagged "body weight"; names from Utilities/ExerciseLocalizations/{en,es}.json).
// - Plan generation: Managers/Workout/FitnessProgramGenerator.swift (rule-based
//   programs) and Managers/Workout/WorkoutIntelligence.swift (AI custom workouts:
//   on-device Apple Foundation Models with a deterministic fallback).
// - Platforms: iPhone (iOS 18.5+) and Apple Watch; no Mac build.
// Sources were checked on Europe PMC on 2026-11-26.

import { calculateMacros } from '../src/macro-math.js';
import { contentPages } from './page-manifest.mjs';

export const PUBLISHED = '2026-11-26';
export const UPDATED = '2026-11-26';

export const SOURCES = {
  mifflin: {
    url: 'https://doi.org/10.1093/ajcn/51.2.241',
    text: 'Mifflin MD, St Jeor ST, Hill LA, Scott BJ, Daugherty SA, Koh YO. A new predictive equation for resting energy expenditure in healthy individuals. Am J Clin Nutr. 1990;51(2):241-247.',
  },
  issn: {
    url: 'https://doi.org/10.1186/s12970-017-0177-8',
    text: 'Jäger R, Kerksick CM, Campbell BI, et al. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.',
  },
  who: {
    url: 'https://www.who.int/publications/i/item/9789240015128',
    text: 'World Health Organization. WHO guidelines on physical activity and sedentary behaviour. Geneva: WHO; 2020.',
  },
};

// Example person used for the default calculator result and the worked example.
export const EXAMPLE_INPUT = {
  sex: 'female',
  age: 30,
  heightCm: 165,
  weightKg: 62,
  bodyFat: null,
  lifestyle: 'lightlyActive',
  trainingDays: 3,
  goal: 'loseFat',
};

const GOALS = ['loseFat', 'buildMuscle', 'maintainFitness', 'improveEndurance', 'superFit'];

export const calculatorStrings = {
  en: {
    sexLegend: 'Sex',
    sex: { female: 'Female', male: 'Male', other: 'Other' },
    unitsLegend: 'Units',
    units: { metric: 'Metric (kg, cm)', imperial: 'US (lb, ft, in)' },
    age: 'Age (years)',
    height: 'Height (cm)',
    heightFt: 'Height (feet)',
    heightIn: 'Height (inches)',
    weight: 'Weight (kg)',
    weightLb: 'Weight (lb)',
    bodyFat: 'Body fat % (optional)',
    bodyFatHint: 'Leave empty if you do not know it. If you enter it, the Katch-McArdle equation is used instead of Mifflin-St Jeor.',
    lifestyle: 'Daily activity outside workouts',
    lifestyles: {
      sedentary: 'Sedentary: desk job, mostly sitting throughout the day',
      lightlyActive: 'Lightly active: some walking, light household activities',
      moderatelyActive: 'Moderately active: standing job, regular walking, active commute',
      veryActive: 'Very active: physical job, manual labor, very active lifestyle',
    },
    trainingDays: 'Training days per week',
    goal: 'Goal',
    goals: {
      loseFat: 'Lose fat',
      buildMuscle: 'Build muscle',
      maintainFitness: 'Maintain fitness',
      improveEndurance: 'Improve endurance',
      superFit: 'Super fit (strength + cardio)',
    },
    submit: 'Calculate my macros',
    resultTitle: 'Your estimated daily targets',
    calories: 'Calories',
    protein: 'Protein',
    carbs: 'Carbs',
    fat: 'Fat',
    kcalUnit: 'kcal/day',
    gUnit: 'g/day',
    ofCalories: 'of calories',
    bmrLabel: 'Resting energy (BMR)',
    tdeeLabel: 'Maintenance (TDEE)',
    multiplierLabel: 'Activity multiplier',
    formulaLabel: 'Equation used',
    formulas: { mifflinStJeor: 'Mifflin-St Jeor', katchMcArdle: 'Katch-McArdle (body fat entered)' },
    carbFloor: 'Carbs were raised to the 1 g/kg minimum for fat loss, so the macros add up to slightly more than the calorie target. The app applies the same minimum.',
    defaultNote: 'Showing the example on this page (30-year-old woman, 165 cm, 62 kg, lightly active, 3 training days, fat loss). Enter your own details to recalculate.',
    yourNote: 'Calculated from your details. Nothing you enter leaves this page.',
    errors: {
      required: 'Enter a value.',
      range: 'Enter a value between {min} and {max}.',
    },
  },
  es: {
    sexLegend: 'Sexo',
    sex: { female: 'Mujer', male: 'Hombre', other: 'Otro' },
    unitsLegend: null,
    units: null,
    age: 'Edad (años)',
    height: 'Altura (cm)',
    weight: 'Peso (kg)',
    bodyFat: 'Grasa corporal (%) (opcional)',
    bodyFatHint: 'Déjalo vacío si no lo sabes. Si lo indicas, se usa la ecuación de Katch-McArdle en lugar de Mifflin-St Jeor.',
    lifestyle: 'Actividad diaria fuera del entrenamiento',
    lifestyles: {
      sedentary: 'Sedentario: trabajo de oficina, sentado la mayor parte del día',
      lightlyActive: 'Poco activo: algo de caminar, actividades domésticas ligeras',
      moderatelyActive: 'Moderadamente activo: trabajo de pie, caminata regular, desplazamiento activo',
      veryActive: 'Muy activo: trabajo físico, labores manuales, estilo de vida muy activo',
    },
    trainingDays: 'Días de entrenamiento por semana',
    goal: 'Objetivo',
    goals: {
      loseFat: 'Perder grasa',
      buildMuscle: 'Ganar músculo',
      maintainFitness: 'Mantenerse en forma',
      improveEndurance: 'Mejorar la resistencia',
      superFit: 'Súper en forma (fuerza + cardio)',
    },
    submit: 'Calcular mis macros',
    resultTitle: 'Tus objetivos diarios estimados',
    calories: 'Calorías',
    protein: 'Proteínas',
    carbs: 'Carbohidratos',
    fat: 'Grasas',
    kcalUnit: 'kcal/día',
    gUnit: 'g/día',
    ofCalories: 'de las calorías',
    bmrLabel: 'Gasto en reposo (TMB)',
    tdeeLabel: 'Mantenimiento (GET)',
    multiplierLabel: 'Multiplicador de actividad',
    formulaLabel: 'Ecuación usada',
    formulas: { mifflinStJeor: 'Mifflin-St Jeor', katchMcArdle: 'Katch-McArdle (con % de grasa)' },
    carbFloor: 'Los carbohidratos se han subido al mínimo de 1 g/kg para perder grasa, así que los macros suman algo más que el objetivo de calorías. La app aplica el mismo mínimo.',
    defaultNote: 'Se muestra el ejemplo de esta página (mujer de 30 años, 165 cm, 62 kg, poco activa, 3 días de entrenamiento, perder grasa). Introduce tus datos para recalcular.',
    yourNote: 'Calculado con tus datos. Nada de lo que escribes sale de esta página.',
    errors: {
      required: 'Introduce un valor.',
      range: 'Introduce un valor entre {min} y {max}.',
    },
  },
};

function formatNumber(lang, value) {
  return new Intl.NumberFormat(lang === 'es' ? 'es-ES' : 'en-US', { maximumFractionDigits: 3 }).format(value);
}

function exampleTable(lang) {
  const s = calculatorStrings[lang];
  const rows = GOALS.map((goal) => {
    const r = calculateMacros({ ...EXAMPLE_INPUT, goal });
    return `<tr><th scope="row">${s.goals[goal]}</th><td>${formatNumber(lang, r.calories)}</td><td>${r.proteinG}</td><td>${r.carbsG}</td><td>${r.fatG}</td></tr>`;
  }).join('\n');
  const caption =
    lang === 'es'
      ? 'Ejemplo: mujer de 30 años, 165 cm, 62 kg, poco activa y 3 días de entrenamiento (TMB 1340 kcal, multiplicador 1,525, GET 2044 kcal)'
      : 'Example: 30-year-old woman, 165 cm (5 ft 5 in), 62 kg (137 lb), lightly active, 3 training days (BMR 1,340 kcal, multiplier 1.525, TDEE 2,044 kcal)';
  const head =
    lang === 'es'
      ? '<tr><th scope="col">Objetivo</th><th scope="col">kcal/día</th><th scope="col">Proteínas (g)</th><th scope="col">Carbohidratos (g)</th><th scope="col">Grasas (g)</th></tr>'
      : '<tr><th scope="col">Goal</th><th scope="col">kcal/day</th><th scope="col">Protein (g)</th><th scope="col">Carbs (g)</th><th scope="col">Fat (g)</th></tr>';
  return `<div class="table-wrap"><table class="data-table"><caption>${caption}</caption><thead>${head}</thead><tbody>\n${rows}\n</tbody></table></div>`;
}

function sourceList(keys) {
  return `<ol class="source-list">${keys
    .map((key) => `<li>${SOURCES[key].text} <a href="${SOURCES[key].url}" rel="noopener" target="_blank">${SOURCES[key].url.replace('https://', '')}</a></li>`)
    .join('')}</ol>`;
}

const disclaimer = {
  en: '<aside class="notice" role="note"><h2 class="notice-title">Not medical advice</h2><p>This page and the Fit3 app give general fitness and nutrition information for healthy adults. The numbers are estimates, not a diagnosis or a treatment plan. If you are pregnant or breastfeeding, under 18, have diabetes, kidney disease, an eating disorder or any other medical condition, or take medication that affects appetite or weight, talk to a doctor or registered dietitian before changing how you eat or train.</p></aside>',
  es: '<aside class="notice" role="note"><h2 class="notice-title">No es consejo médico</h2><p>Esta página y la app Fit3 ofrecen información general de entrenamiento y nutrición para adultos sanos. Las cifras son estimaciones, no un diagnóstico ni un tratamiento. Si estás embarazada o en periodo de lactancia, eres menor de 18 años, tienes diabetes, una enfermedad renal, un trastorno de la conducta alimentaria u otra enfermedad, o tomas medicación que afecte al apetito o al peso, consulta con un médico o un dietista-nutricionista antes de cambiar tu alimentación o tu entrenamiento.</p></aside>',
};

export function byline(lang) {
  return lang === 'es'
    ? `<p class="byline">Publicado por el equipo de Fit3 · Actualizado el <time datetime="${UPDATED}">26 de noviembre de 2026</time></p>`
    : `<p class="byline">Published by the Fit3 team · Updated <time datetime="${UPDATED}">November 26, 2026</time></p>`;
}

// ---------------------------------------------------------------------------
// Macro calculator
// ---------------------------------------------------------------------------

function calculatorBody(lang, { formHtml, appCta, links }) {
  if (lang === 'es') {
    return `
<p class="lead">Esta calculadora de macros estima cuántas calorías, proteínas, carbohidratos y grasas necesitas al día con el mismo método que usa la app Fit3: la ecuación de Mifflin-St Jeor (o Katch-McArdle si conoces tu porcentaje de grasa), un multiplicador según tu actividad diaria y tus días de entrenamiento, un ajuste según tu objetivo y la proteína calculada en gramos por kilo de peso.</p>
${formHtml}
<section aria-labelledby="como-funciona">
<h2 id="como-funciona">¿Cómo calcula los macros esta calculadora?</h2>
<p>El cálculo tiene cuatro pasos. Son los mismos que sigue Fit3 para fijar los objetivos que ves en la pestaña de Nutrición y en tus planes de comidas.</p>
<ol class="steps-list">
<li><strong>Gasto en reposo (TMB).</strong> Con la ecuación de Mifflin-St Jeor: 10 × peso (kg) + 6,25 × altura (cm) − 5 × edad (años) + 5 en hombres, o − 161 en mujeres. Si eliges «Otro», se usa la media de las dos. Si indicas tu porcentaje de grasa, se usa Katch-McArdle: 370 + 21,6 × masa magra (kg).</li>
<li><strong>Gasto total (GET).</strong> TMB × (factor de actividad diaria + 0,05 por cada día de entrenamiento semanal), con un máximo de 1,9.</li>
<li><strong>Calorías según el objetivo.</strong> Se aplica un porcentaje sobre el GET (tabla de abajo).</li>
<li><strong>Macros.</strong> La proteína se fija en g/kg, la grasa en g/kg o como porcentaje de las calorías, y los carbohidratos son el resto. Se usan 4 kcal por gramo de proteína y de carbohidrato y 9 kcal por gramo de grasa.</li>
</ol>
<h3>Factores de actividad</h3>
<div class="table-wrap"><table class="data-table"><thead><tr><th scope="col">Actividad diaria</th><th scope="col">Factor base</th><th scope="col">Con 3 días de entreno</th></tr></thead><tbody>
<tr><th scope="row">Sedentario</th><td>1,2</td><td>1,35</td></tr>
<tr><th scope="row">Poco activo</th><td>1,375</td><td>1,525</td></tr>
<tr><th scope="row">Moderadamente activo</th><td>1,55</td><td>1,7</td></tr>
<tr><th scope="row">Muy activo</th><td>1,725</td><td>1,875</td></tr>
</tbody></table></div>
<h3>Ajuste de calorías y reparto de macros por objetivo</h3>
<div class="table-wrap"><table class="data-table"><thead><tr><th scope="col">Objetivo</th><th scope="col">Calorías</th><th scope="col">Proteínas</th><th scope="col">Grasas</th><th scope="col">Carbohidratos</th></tr></thead><tbody>
<tr><th scope="row">Perder grasa</th><td>GET − 18 %</td><td>2,2 g/kg</td><td>0,8 g/kg</td><td>El resto (mínimo 1 g/kg)</td></tr>
<tr><th scope="row">Ganar músculo</th><td>GET + 12 %</td><td>2,2 g/kg</td><td>0,9 g/kg</td><td>El resto</td></tr>
<tr><th scope="row">Mantenerse en forma</th><td>GET</td><td>1,8 g/kg</td><td>25 % de las kcal</td><td>El resto</td></tr>
<tr><th scope="row">Mejorar la resistencia</th><td>GET + 5 %</td><td>2,0 g/kg</td><td>20 % de las kcal</td><td>El resto</td></tr>
<tr><th scope="row">Súper en forma</th><td>GET + 8 %</td><td>2,2 g/kg</td><td>25 % de las kcal</td><td>El resto</td></tr>
</tbody></table></div>
</section>
<section aria-labelledby="ejemplo">
<h2 id="ejemplo">Ejemplo resuelto paso a paso</h2>
<p>Una mujer de 30 años, 165 cm y 62 kg, poco activa y con 3 días de entrenamiento a la semana:</p>
<ul>
<li>TMB = 10 × 62 + 6,25 × 165 − 5 × 30 − 161 = <strong>1340 kcal</strong>.</li>
<li>Multiplicador = 1,375 + 3 × 0,05 = 1,525, así que GET = 1340,25 × 1,525 = <strong>2044 kcal</strong>.</li>
<li>Para perder grasa: 2044 × 0,82 = <strong>1676 kcal</strong>. Proteínas 62 × 2,2 = 136 g; grasas 62 × 0,8 = 50 g; carbohidratos (1676 − 136,4 × 4 − 49,6 × 9) / 4 = 171 g.</li>
</ul>
${exampleTable('es')}
</section>
<section aria-labelledby="proteina">
<h2 id="proteina">¿Cuánta proteína necesito al día?</h2>
<p>Para la mayoría de las personas que entrenan, la posición de la International Society of Sports Nutrition (ISSN) indica que una ingesta de 1,4 a 2,0 g de proteína por kilo de peso al día es suficiente para ganar y mantener masa muscular. También señala que pueden hacer falta ingestas más altas, de 2,3 a 3,1 g/kg al día, para conservar la masa magra en personas entrenadas en fuerza durante un déficit calórico.</p>
<p>Fit3 usa 1,8 g/kg para mantenerse, 2,0 g/kg para resistencia y 2,2 g/kg para perder grasa, ganar músculo o el objetivo «súper en forma». Repartir la proteína en 3 o 4 comidas al día es una forma práctica de llegar a la cifra.</p>
</section>
<section aria-labelledby="supuestos">
<h2 id="supuestos">Supuestos y limitaciones</h2>
<ul>
<li>Es una estimación para adultos sanos de 18 a 80 años. La ecuación de Mifflin-St Jeor se obtuvo con 498 adultos de 19 a 78 años, con peso normal y con obesidad.</li>
<li>Ninguna ecuación mide tu metabolismo. Si durante 2 o 3 semanas tu peso no evoluciona como esperabas, ajusta las calorías poco a poco.</li>
<li>El porcentaje de grasa solo mejora la estimación si la medida es fiable.</li>
<li>La calculadora funciona en tu navegador: no envía ni guarda los datos que escribes.</li>
</ul>
</section>
<section aria-labelledby="preguntas">
<h2 id="preguntas">Preguntas frecuentes</h2>
<h3>¿Qué son los macros?</h3>
<p>Los macronutrientes, o macros, son las proteínas, los carbohidratos y las grasas. Aportan la energía de la dieta: 4 kcal por gramo de proteína o de carbohidrato y 9 kcal por gramo de grasa.</p>
<h3>¿Qué fórmula es mejor, Mifflin-St Jeor o Harris-Benedict?</h3>
<p>En el estudio original de 1990, la ecuación de Harris-Benedict de 1919 sobrestimó el gasto en reposo medido en un 5 %. Por eso Fit3 usa Mifflin-St Jeor por defecto y Katch-McArdle cuando hay un porcentaje de grasa.</p>
<h3>¿Es el mismo cálculo que hace la app Fit3?</h3>
<p>Sí. Las fórmulas, los factores y los gramos por kilo de esta página son los que usa la app para tu objetivo diario de calorías y macros. En la app, si planificas comidas, el resumen del día muestra la suma de las comidas planificadas.</p>
<h3>¿Cuántas calorías tengo que comer para perder grasa?</h3>
<p>Esta calculadora aplica un déficit del 18 % sobre tu gasto total estimado. En el ejemplo de esta página, eso son unas 368 kcal menos al día que el mantenimiento.</p>
</section>
${disclaimer.es}
<section aria-labelledby="fuentes">
<h2 id="fuentes">Fuentes</h2>
${sourceList(['mifflin', 'issn'])}
<p>Método y cifras de la app comprobados en el código de Fit3 (versión 1.1.10) el 26 de noviembre de 2026. Más información sobre cómo se hace Fit3 en <a href="${links.about}">Acerca de Fit3</a>.</p>
</section>
${appCta}`;
  }

  return `
<p class="lead">This macro calculator estimates your daily calories, protein, carbs and fat with the same method the Fit3 app uses: the Mifflin-St Jeor equation (or Katch-McArdle if you know your body fat), an activity multiplier based on your daily movement and training days, a calorie adjustment for your goal, and protein set in grams per kilogram of body weight.</p>
${formHtml}
<section aria-labelledby="how-it-works">
<h2 id="how-it-works">How does this macro calculator work?</h2>
<p>The calculation has four steps. They are the same steps Fit3 uses for the targets you see in the Nutrition tab and in your meal plans.</p>
<ol class="steps-list">
<li><strong>Resting energy (BMR).</strong> Mifflin-St Jeor: 10 × weight (kg) + 6.25 × height (cm) − 5 × age (years) + 5 for men, or − 161 for women. If you choose "Other", the average of the two is used. If you enter body fat, Katch-McArdle is used instead: 370 + 21.6 × lean body mass (kg).</li>
<li><strong>Maintenance calories (TDEE).</strong> BMR × (daily activity factor + 0.05 for each weekly training day), capped at 1.9.</li>
<li><strong>Goal calories.</strong> A percentage of TDEE for your goal (table below).</li>
<li><strong>Macros.</strong> Protein is set in g/kg, fat in g/kg or as a share of calories, and carbs fill the rest. Protein and carbs count 4 kcal per gram, fat 9 kcal per gram.</li>
</ol>
<h3>Activity factors</h3>
<div class="table-wrap"><table class="data-table"><thead><tr><th scope="col">Daily activity</th><th scope="col">Base factor</th><th scope="col">With 3 training days</th></tr></thead><tbody>
<tr><th scope="row">Sedentary</th><td>1.2</td><td>1.35</td></tr>
<tr><th scope="row">Lightly active</th><td>1.375</td><td>1.525</td></tr>
<tr><th scope="row">Moderately active</th><td>1.55</td><td>1.7</td></tr>
<tr><th scope="row">Very active</th><td>1.725</td><td>1.875</td></tr>
</tbody></table></div>
<h3>Calorie adjustment and macro split by goal</h3>
<div class="table-wrap"><table class="data-table"><thead><tr><th scope="col">Goal</th><th scope="col">Calories</th><th scope="col">Protein</th><th scope="col">Fat</th><th scope="col">Carbs</th></tr></thead><tbody>
<tr><th scope="row">Lose fat</th><td>TDEE − 18%</td><td>2.2 g/kg</td><td>0.8 g/kg</td><td>Remainder (at least 1 g/kg)</td></tr>
<tr><th scope="row">Build muscle</th><td>TDEE + 12%</td><td>2.2 g/kg</td><td>0.9 g/kg</td><td>Remainder</td></tr>
<tr><th scope="row">Maintain fitness</th><td>TDEE</td><td>1.8 g/kg</td><td>25% of kcal</td><td>Remainder</td></tr>
<tr><th scope="row">Improve endurance</th><td>TDEE + 5%</td><td>2.0 g/kg</td><td>20% of kcal</td><td>Remainder</td></tr>
<tr><th scope="row">Super fit</th><td>TDEE + 8%</td><td>2.2 g/kg</td><td>25% of kcal</td><td>Remainder</td></tr>
</tbody></table></div>
</section>
<section aria-labelledby="worked-example">
<h2 id="worked-example">Worked example</h2>
<p>A 30-year-old woman, 165 cm (5 ft 5 in) and 62 kg (137 lb), lightly active, training 3 days a week:</p>
<ul>
<li>BMR = 10 × 62 + 6.25 × 165 − 5 × 30 − 161 = <strong>1,340 kcal</strong>.</li>
<li>Multiplier = 1.375 + 3 × 0.05 = 1.525, so TDEE = 1,340.25 × 1.525 = <strong>2,044 kcal</strong>.</li>
<li>To lose fat: 2,044 × 0.82 = <strong>1,676 kcal</strong>. Protein 62 × 2.2 = 136 g; fat 62 × 0.8 = 50 g; carbs (1,676 − 136.4 × 4 − 49.6 × 9) / 4 = 171 g.</li>
</ul>
${exampleTable('en')}
</section>
<section aria-labelledby="protein">
<h2 id="protein">How much protein do I need per day?</h2>
<p>For most people who exercise, the International Society of Sports Nutrition (ISSN) position stand says 1.4 to 2.0 g of protein per kg of body weight per day is enough to build and maintain muscle. It adds that higher intakes of 2.3 to 3.1 g/kg per day may be needed to keep lean mass in resistance-trained people during a calorie deficit.</p>
<p>Fit3 uses 1.8 g/kg to maintain, 2.0 g/kg for endurance, and 2.2 g/kg to lose fat, build muscle or get super fit. Spreading protein over 3 or 4 meals is a practical way to reach the total.</p>
</section>
<section aria-labelledby="assumptions">
<h2 id="assumptions">Assumptions and limitations</h2>
<ul>
<li>It is an estimate for healthy adults aged 18 to 80. The Mifflin-St Jeor equation was derived from 498 adults aged 19 to 78, both normal-weight and obese.</li>
<li>No equation measures your metabolism. If your weight does not move as expected over 2 to 3 weeks, adjust calories gradually.</li>
<li>Body fat percentage only improves the estimate if the measurement is reliable.</li>
<li>The calculator runs in your browser and does not send or store what you type.</li>
</ul>
</section>
<section aria-labelledby="faq">
<h2 id="faq">Frequently asked questions</h2>
<h3>What are macros?</h3>
<p>Macronutrients, or macros, are protein, carbohydrates and fat. They supply the energy in your diet: 4 kcal per gram of protein or carbohydrate and 9 kcal per gram of fat.</p>
<h3>Which is more accurate, Mifflin-St Jeor or Harris-Benedict?</h3>
<p>In the original 1990 study, the 1919 Harris-Benedict equations overestimated measured resting energy expenditure by 5%. That is why Fit3 uses Mifflin-St Jeor by default and Katch-McArdle when body fat is known.</p>
<h3>Is this the same calculation as the Fit3 app?</h3>
<p>Yes. The formulas, factors and grams per kilogram on this page are the ones the app uses for your daily calorie and macro targets. In the app, once you plan meals, the daily summary shows the total of your planned meals.</p>
<h3>How many calories should I eat to lose fat?</h3>
<p>This calculator applies an 18% deficit to your estimated maintenance calories. In the example on this page, that is about 368 kcal a day below maintenance.</p>
</section>
${disclaimer.en}
<section aria-labelledby="sources">
<h2 id="sources">Sources</h2>
${sourceList(['mifflin', 'issn'])}
<p>App method and figures checked against the Fit3 source code (version 1.1.10) on November 26, 2026. Read more about how Fit3 is made on the <a href="${links.about}">About Fit3</a> page.</p>
</section>
${appCta}`;
}

// ---------------------------------------------------------------------------
// Home workout guide
// ---------------------------------------------------------------------------

function guideBody(lang, { appCta, links, screenshot }) {
  if (lang === 'es') {
    return `
<p class="lead">Un buen plan de entrenamiento en casa sin material trabaja todo el cuerpo al menos 2 días por semana con ejercicios de peso corporal como sentadillas, zancadas, flexiones, remo invertido, puente de glúteos y plancha, y suma actividad aeróbica. Abajo tienes un plan semanal de ejemplo para tres niveles y cómo crear el tuyo en Fit3, cuyo catálogo incluye 372 ejercicios de peso corporal.</p>
<section aria-labelledby="cuantos-dias">
<h2 id="cuantos-dias">¿Cuántos días a la semana debo entrenar en casa?</h2>
<p>Las directrices de la Organización Mundial de la Salud (2020) recomiendan a los adultos ejercicios de fortalecimiento muscular que trabajen todos los grandes grupos musculares 2 o más días a la semana, además de 150 a 300 minutos de actividad aeróbica moderada (o 75 a 150 de intensa). Con 3 días de cuerpo completo cumples la parte de fuerza y dejas un día de descanso entre sesiones.</p>
</section>
<section aria-labelledby="plan-semanal">
<h2 id="plan-semanal">Plan semanal de ejemplo sin material</h2>
<p>Todos los ejercicios están en el catálogo de Fit3 con su demostración animada. Haz cada bloque como circuito: un ejercicio tras otro y descansa al final de la vuelta.</p>
<div class="table-wrap"><table class="data-table"><caption>Plan de ejemplo por nivel</caption><thead><tr><th scope="col">Nivel</th><th scope="col">Días</th><th scope="col">Estructura</th><th scope="col">Series y repeticiones</th></tr></thead><tbody>
<tr><th scope="row">Principiante</th><td>3 (lunes, miércoles, viernes)</td><td>Cuerpo completo A, B, A</td><td>2 o 3 vueltas, 8–12 repeticiones, 60–90 s de descanso por vuelta</td></tr>
<tr><th scope="row">Intermedio</th><td>4 (lunes, martes, jueves, viernes)</td><td>Tren inferior / tren superior, dos veces</td><td>3 o 4 series, 10–15 repeticiones o hasta quedarte a 1–3 repeticiones del fallo</td></tr>
<tr><th scope="row">Avanzado</th><td>5</td><td>Inferior / superior / cardio y core / inferior / superior</td><td>4 series con variantes más difíciles (a una pierna, con salto, con pausa)</td></tr>
</tbody></table></div>
<h3>Cuerpo completo A</h3>
<ol>
<li>Sentadilla con alcance sobre la cabeza: 10–12 repeticiones</li>
<li>Flexión de brazos (o flexión inclinada o en la pared para empezar): 6–12</li>
<li>Puente de glúteos con marcha: 10 por lado</li>
<li>Remo invertido con rodillas flexionadas bajo una mesa firme: 8–10</li>
<li>Bicho muerto: 8 por lado</li>
</ol>
<h3>Cuerpo completo B</h3>
<ol>
<li>Zancada en movimiento: 8–10 por pierna</li>
<li>Fondos de tríceps en una silla estable o en el suelo: 8–12</li>
<li>Elevación de gemelos de pie (en escalera): 12–15</li>
<li>Escalador (mountain climber): 30 s</li>
<li>Plancha frontal con rotación: 6 por lado</li>
</ol>
<h3>Cómo progresar</h3>
<p>Cuando completes todas las series con el número más alto de repeticiones, pasa a una variante más difícil: de la flexión en la pared a la inclinada y luego a la normal; de la sentadilla a la zancada dividida (<i>split squat</i>) y después a la sentadilla a una pierna; del puente de glúteos al puente a una pierna. Si te duele una articulación, para y elige una variante más fácil.</p>
</section>
<section aria-labelledby="catalogo">
<h2 id="catalogo">¿Qué ejercicios de peso corporal incluye Fit3?</h2>
<p>El catálogo de Fit3 tiene 1500 ejercicios de ExerciseDB. De ellos, 372 están clasificados como de peso corporal, sin pesas añadidas. Algunos necesitan una barra de dominadas, un banco o una silla firme.</p>
<div class="table-wrap"><table class="data-table"><caption>Ejercicios de peso corporal del catálogo de Fit3 por zona del cuerpo</caption><thead><tr><th scope="col">Zona</th><th scope="col">Ejercicios</th><th scope="col">Ejemplos</th></tr></thead><tbody>
<tr><th scope="row">Abdomen y core</th><td>102</td><td>Bicho muerto, crunch cruzado, abdominales inversos</td></tr>
<tr><th scope="row">Piernas y glúteos</th><td>81</td><td>Sentadilla con salto, zancada en movimiento, sentadilla reverencia</td></tr>
<tr><th scope="row">Espalda</th><td>67</td><td>Remo invertido, dominada (necesita barra)</td></tr>
<tr><th scope="row">Pecho</th><td>44</td><td>Flexión de brazos, flexión inclinada, flexión en la pared</td></tr>
<tr><th scope="row">Brazos</th><td>34</td><td>Flexión diamante, fondo de tríceps</td></tr>
<tr><th scope="row">Cardio</th><td>23</td><td>Burpee, escalador, rodillas altas contra pared</td></tr>
<tr><th scope="row">Gemelos</th><td>14</td><td>Elevación de gemelos a una pierna en el suelo</td></tr>
<tr><th scope="row">Otras (antebrazos, hombros, cuello)</th><td>7</td><td>—</td></tr>
</tbody></table></div>
<h3>¿Qué material mínimo merece la pena?</h3>
<div class="table-wrap"><table class="data-table"><thead><tr><th scope="col">Material</th><th scope="col">Qué añade</th><th scope="col">Ejercicios en el catálogo</th></tr></thead><tbody>
<tr><th scope="row">Nada</th><td>Suficiente para un plan completo</td><td>372 de peso corporal</td></tr>
<tr><th scope="row">Barra de dominadas</th><td>Más opciones de espalda y bíceps</td><td>Incluidas en los de peso corporal</td></tr>
<tr><th scope="row">Bandas elásticas</th><td>Resistencia regulable para hombros y espalda</td><td>67</td></tr>
<tr><th scope="row">Kettlebell</th><td>Peso para cadera y piernas</td><td>46</td></tr>
<tr><th scope="row">Mancuernas</th><td>La mayor variedad con un solo material</td><td>319</td></tr>
</tbody></table></div>
</section>
<section aria-labelledby="crear-plan">
<h2 id="crear-plan">Cómo crear tu plan en casa con Fit3</h2>
<figure class="guide-figure"><img src="${screenshot}" alt="Plan de entrenamiento semanal en la app Fit3" width="645" height="1398" loading="lazy" /><figcaption>Pantalla del planificador de Fit3.</figcaption></figure>
<ol class="steps-list">
<li>Elige tu objetivo (perder grasa, ganar músculo, mantenerte en forma, mejorar la resistencia o «súper en forma») y tu nivel de experiencia.</li>
<li>En el material, marca «Peso corporal» y, si los tienes, barra de dominadas, bandas, kettlebells o mancuernas.</li>
<li>Elige qué días de la semana vas a entrenar y cuánto dura cada sesión.</li>
<li>Fit3 crea un programa de varias semanas con ejercicios que se pueden hacer con ese material, y calcula tus calorías y macros con el mismo método que la <a href="${links.calculator}">calculadora de macros</a>.</li>
<li>Durante la sesión, registra series, repeticiones y descansos en el iPhone, o graba el entrenamiento con frecuencia cardiaca en el Apple Watch.</li>
</ol>
</section>
${disclaimer.es}
<section aria-labelledby="fuentes">
<h2 id="fuentes">Fuentes</h2>
${sourceList(['who'])}
<p>Recuentos de ejercicios obtenidos del catálogo de la app Fit3 (ExerciseDB v1) el 26 de noviembre de 2026.</p>
</section>
${appCta}`;
  }

  return `
<p class="lead">A good no-equipment home workout plan trains your whole body at least 2 days a week with bodyweight moves such as squats, lunges, push-ups, inverted rows, glute bridges and planks, plus some aerobic activity. Below is a sample weekly plan for three levels and how to build your own in Fit3, whose catalog includes 372 bodyweight exercises.</p>
<section aria-labelledby="how-many-days">
<h2 id="how-many-days">How many days a week should I work out at home?</h2>
<p>The World Health Organization guidelines (2020) recommend that adults do muscle-strengthening activities that work all major muscle groups on 2 or more days a week, plus 150 to 300 minutes of moderate aerobic activity (or 75 to 150 minutes of vigorous activity). Three full-body days cover the strength part and leave a rest day between sessions.</p>
</section>
<section aria-labelledby="weekly-plan">
<h2 id="weekly-plan">Sample weekly home workout plan (no equipment)</h2>
<p>Every exercise below is in the Fit3 catalog with an animated demonstration. Do each block as a circuit: one exercise after another, then rest at the end of the round.</p>
<div class="table-wrap"><table class="data-table"><caption>Sample plan by level</caption><thead><tr><th scope="col">Level</th><th scope="col">Days</th><th scope="col">Structure</th><th scope="col">Sets and reps</th></tr></thead><tbody>
<tr><th scope="row">Beginner</th><td>3 (Mon, Wed, Fri)</td><td>Full body A, B, A</td><td>2–3 rounds, 8–12 reps, 60–90 s rest per round</td></tr>
<tr><th scope="row">Intermediate</th><td>4 (Mon, Tue, Thu, Fri)</td><td>Lower / upper, twice</td><td>3–4 sets, 10–15 reps or stop 1–3 reps short of failure</td></tr>
<tr><th scope="row">Advanced</th><td>5</td><td>Lower / upper / cardio and core / lower / upper</td><td>4 sets with harder variations (single-leg, jumping, paused)</td></tr>
</tbody></table></div>
<h3>Full body A</h3>
<ol>
<li>Squat to overhead reach: 10–12 reps</li>
<li>Push-up (start with incline or wall push-ups if needed): 6–12</li>
<li>Glute bridge march: 10 per side</li>
<li>Inverted row, bent knees, under a sturdy table: 8–10</li>
<li>Dead bug: 8 per side</li>
</ol>
<h3>Full body B</h3>
<ol>
<li>Walking lunge: 8–10 per leg</li>
<li>Triceps dip on a stable chair or the floor: 8–12</li>
<li>Standing calf raise (on a step): 12–15</li>
<li>Mountain climber: 30 s</li>
<li>Front plank with twist: 6 per side</li>
</ol>
<h3>How to progress</h3>
<p>When you can finish every set at the top of the rep range, move to a harder variation: wall push-up, then incline push-up, then push-up; squat, then split squat, then one-leg squat; glute bridge, then single-leg bridge. If a joint hurts, stop and choose an easier variation.</p>
</section>
<section aria-labelledby="catalog">
<h2 id="catalog">Which bodyweight exercises does Fit3 include?</h2>
<p>The Fit3 catalog has 1,500 exercises from ExerciseDB. Of those, 372 are tagged as bodyweight, with no added weights. Some need a pull-up bar, a bench or a sturdy chair.</p>
<div class="table-wrap"><table class="data-table"><caption>Bodyweight exercises in the Fit3 catalog by body area</caption><thead><tr><th scope="col">Body area</th><th scope="col">Exercises</th><th scope="col">Examples</th></tr></thead><tbody>
<tr><th scope="row">Abs and core</th><td>102</td><td>Dead bug, cross body crunch, reverse crunch</td></tr>
<tr><th scope="row">Legs and glutes</th><td>81</td><td>Jump squat, walking lunge, curtsey squat</td></tr>
<tr><th scope="row">Back</th><td>67</td><td>Inverted row, pull-up (needs a bar)</td></tr>
<tr><th scope="row">Chest</th><td>44</td><td>Push-up, incline push-up, wall push-up</td></tr>
<tr><th scope="row">Arms</th><td>34</td><td>Diamond push-up, triceps dip</td></tr>
<tr><th scope="row">Cardio</th><td>23</td><td>Burpee, mountain climber, high knee against wall</td></tr>
<tr><th scope="row">Calves</th><td>14</td><td>One leg floor calf raise</td></tr>
<tr><th scope="row">Other (forearms, shoulders, neck)</th><td>7</td><td>—</td></tr>
</tbody></table></div>
<h3>What minimal equipment is worth buying?</h3>
<div class="table-wrap"><table class="data-table"><thead><tr><th scope="col">Equipment</th><th scope="col">What it adds</th><th scope="col">Exercises in the catalog</th></tr></thead><tbody>
<tr><th scope="row">None</th><td>Enough for a complete plan</td><td>372 bodyweight</td></tr>
<tr><th scope="row">Pull-up bar</th><td>More back and biceps options</td><td>Included in the bodyweight set</td></tr>
<tr><th scope="row">Resistance bands</th><td>Adjustable resistance for shoulders and back</td><td>67</td></tr>
<tr><th scope="row">Kettlebell</th><td>Load for hips and legs</td><td>46</td></tr>
<tr><th scope="row">Dumbbells</th><td>The most variety from one piece of kit</td><td>319</td></tr>
</tbody></table></div>
</section>
<section aria-labelledby="build-plan">
<h2 id="build-plan">How to build your home workout plan in Fit3</h2>
<figure class="guide-figure"><img src="${screenshot}" alt="Weekly training plan in the Fit3 app" width="645" height="1398" loading="lazy" /><figcaption>The Fit3 workout planner.</figcaption></figure>
<ol class="steps-list">
<li>Pick your goal (lose fat, build muscle, maintain fitness, improve endurance or super fit) and your experience level.</li>
<li>Under equipment, choose Bodyweight, plus a pull-up bar, bands, kettlebells or dumbbells if you have them.</li>
<li>Choose which days of the week you will train and how long each session lasts.</li>
<li>Fit3 builds a multi-week program from exercises you can do with that equipment, and sets your calories and macros with the same method as the <a href="${links.calculator}">macro calculator</a>.</li>
<li>During the session, log sets, reps and rest on iPhone, or record the workout with heart rate on Apple Watch.</li>
</ol>
</section>
${disclaimer.en}
<section aria-labelledby="sources">
<h2 id="sources">Sources</h2>
${sourceList(['who'])}
<p>Exercise counts taken from the Fit3 app catalog (ExerciseDB v1) on November 26, 2026.</p>
</section>
${appCta}`;
}

// ---------------------------------------------------------------------------
// About
// ---------------------------------------------------------------------------

function aboutBody(lang, { appCta, links, support }) {
  if (lang === 'es') {
    return `
<p class="lead">Fit3 es una app para iPhone y Apple Watch que crea planes de entrenamiento personalizados según tu objetivo, tu nivel, tu material y tus días disponibles, y calcula tus objetivos diarios de calorías y macros. La publica y mantiene un desarrollador independiente de apps bajo la marca Fit3. En la App Store aparece como «Entrenamiento gym rutina dieta» en España y «Workout Planner &amp; Meal Tracker» en EE. UU.</p>
<section aria-labelledby="que-es">
<h2 id="que-es">¿Qué es Fit3?</h2>
<ul>
<li><strong>Plataformas:</strong> iPhone con iOS 18.5 o posterior y Apple Watch. No hay versión para Mac ni Android.</li>
<li><strong>Precio:</strong> descarga gratuita con suscripción opcional mensual o anual.</li>
<li><strong>Objetivos:</strong> perder grasa, ganar músculo, mantenerse en forma, mejorar la resistencia y «súper en forma».</li>
<li><strong>Ejercicios:</strong> 1500 ejercicios de ExerciseDB con demostración animada, 372 de ellos de peso corporal.</li>
<li><strong>Apple Watch y Salud:</strong> registra entrenamientos con frecuencia cardiaca en el Apple Watch y se sincroniza con la app Salud.</li>
</ul>
</section>
<section aria-labelledby="como-se-crean">
<h2 id="como-se-crean">¿Cómo crea Fit3 los planes de entrenamiento?</h2>
<p>El programa principal de varias semanas lo crea un generador basado en reglas a partir de tu perfil: objetivo, nivel de experiencia, material disponible, días de entrenamiento y duración de la sesión. Solo elige ejercicios del catálogo que puedes hacer con tu material.</p>
<p>Los entrenamientos personalizados con IA usan los modelos Apple Foundation Models, que funcionan en el propio dispositivo, cuando están disponibles (iOS 26 o posterior, un dispositivo compatible con Apple Intelligence y un idioma admitido). El modelo solo puede usar ejercicios del catálogo, y el resultado se valida antes de mostrarse. Si el modelo no está disponible, Fit3 crea el entrenamiento con reglas fijas, sin IA, y lo indica en pantalla para que revises el entrenamiento antes de guardarlo.</p>
</section>
<section aria-labelledby="nutricion">
<h2 id="nutricion">¿Cómo calcula Fit3 las calorías y los macros?</h2>
<p>Fit3 estima el gasto en reposo con la ecuación de Mifflin-St Jeor (o Katch-McArdle si indicas tu porcentaje de grasa), lo multiplica por un factor de actividad que suma 0,05 por cada día de entrenamiento y aplica un ajuste según el objetivo, del −18 % para perder grasa al +12 % para ganar músculo. La proteína va de 1,8 a 2,2 g por kilo. Todo el método, con un ejemplo resuelto, está en la <a href="${links.calculator}">calculadora de macros</a>.</p>
</section>
<section aria-labelledby="fuentes-metodo">
<h2 id="fuentes-metodo">Fuentes del método</h2>
${sourceList(['mifflin', 'issn', 'who'])}
<p>Las cifras de esta web (ejercicios, fórmulas, plataformas) se comprueban con el código de la app antes de publicarlas. Si una cifra no se puede comprobar, no se publica. Esta web no muestra valoraciones ni testimonios inventados.</p>
</section>
${disclaimer.es}
<section aria-labelledby="contacto">
<h2 id="contacto">Contacto y soporte</h2>
<p>Para dudas, errores o sugerencias, visita la <a href="${support.contact}" rel="noopener" target="_blank">página de soporte y preguntas frecuentes</a>. Consulta también la <a href="${support.privacy}" rel="noopener" target="_blank">política de privacidad</a> y las <a href="${support.terms}" rel="noopener" target="_blank">condiciones de uso</a>.</p>
<p>Guías: <a href="${links.guide}">plan de entrenamiento en casa sin material</a> · <a href="${links.calculator}">calculadora de macros</a>.</p>
</section>
${appCta}`;
  }

  return `
<p class="lead">Fit3 is an iPhone and Apple Watch app that builds personalized workout plans from your goal, experience, equipment and available days, and sets your daily calorie and macro targets. It is published and maintained by an independent app developer under the Fit3 brand. On the US App Store it is listed as "Workout Planner &amp; Meal Tracker".</p>
<section aria-labelledby="what-is">
<h2 id="what-is">What is Fit3?</h2>
<ul>
<li><strong>Platforms:</strong> iPhone with iOS 18.5 or later, and Apple Watch. There is no Mac or Android version.</li>
<li><strong>Price:</strong> free to download, with an optional monthly or yearly subscription.</li>
<li><strong>Goals:</strong> lose fat, build muscle, maintain fitness, improve endurance and super fit.</li>
<li><strong>Exercises:</strong> 1,500 exercises from ExerciseDB with animated demonstrations, 372 of them bodyweight.</li>
<li><strong>Apple Watch and Health:</strong> record workouts with heart rate on Apple Watch and sync with Apple Health.</li>
</ul>
</section>
<section aria-labelledby="how-plans">
<h2 id="how-plans">How does Fit3 build workout plans?</h2>
<p>Your main multi-week program is built by a rule-based generator from your profile: goal, experience level, available equipment, training days and session length. It only picks exercises from the catalog that you can do with your equipment.</p>
<p>AI custom workouts use Apple Foundation Models, which run on the device itself, when they are available (iOS 26 or later, an Apple Intelligence-compatible device and a supported language). The model can only use exercises from the catalog, and its output is validated before it is shown. When the model is unavailable, Fit3 builds the workout with fixed rules instead, without AI, and says so on screen: "Created on this device without AI."</p>
</section>
<section aria-labelledby="nutrition">
<h2 id="nutrition">How does Fit3 calculate calories and macros?</h2>
<p>Fit3 estimates resting energy with the Mifflin-St Jeor equation (or Katch-McArdle if you enter body fat), multiplies it by an activity factor that adds 0.05 per training day, and adjusts for your goal, from −18% to lose fat to +12% to build muscle. Protein ranges from 1.8 to 2.2 g per kg. The full method, with a worked example, is on the <a href="${links.calculator}">macro calculator</a> page.</p>
</section>
<section aria-labelledby="method-sources">
<h2 id="method-sources">Method sources</h2>
${sourceList(['mifflin', 'issn', 'who'])}
<p>Figures on this site (exercises, formulas, platforms) are checked against the app source code before they are published. If a figure cannot be checked, it is not published. This site does not show made-up ratings or testimonials.</p>
</section>
${disclaimer.en}
<section aria-labelledby="contact">
<h2 id="contact">Contact and support</h2>
<p>For questions, bugs or suggestions, visit the <a href="${support.contact}" rel="noopener" target="_blank">support and FAQ page</a>. See also the <a href="${support.privacy}" rel="noopener" target="_blank">privacy policy</a> and <a href="${support.terms}" rel="noopener" target="_blank">terms of use</a>.</p>
<p>Guides: <a href="${links.guide}">home workout plan with no equipment</a> · <a href="${links.calculator}">macro calculator</a>.</p>
</section>
${appCta}`;
}

// ---------------------------------------------------------------------------
// Page definitions
// ---------------------------------------------------------------------------

export const pageDefinitions = {
  calculator: {
    en: {
      title: 'Macro Calculator: Calories, Protein, Carbs & Fat | Fit3',
      description:
        'Free macro calculator with the full formula: Mifflin-St Jeor, activity factors and protein in g/kg. Worked example, sources and the same method as the Fit3 app.',
      h1: 'Macro calculator',
      breadcrumb: 'Macro calculator',
      schemaType: 'calculator',
      body: calculatorBody,
    },
    es: {
      title: 'Calculadora de macros y calorías (fórmula explicada) | Fit3',
      description:
        'Calculadora de macros gratis con Mifflin-St Jeor, actividad y proteína en g/kg. Fórmula, ejemplo resuelto y fuentes: el mismo método que la app Fit3.',
      h1: 'Calculadora de macros',
      breadcrumb: 'Calculadora de macros',
      schemaType: 'calculator',
      body: calculatorBody,
    },
  },
  guide: {
    en: {
      title: 'Home Workout Plan With No Equipment (Weekly Sample) | Fit3',
      description:
        'A weekly no-equipment home workout plan for beginner, intermediate and advanced levels, built from bodyweight exercises in the Fit3 catalog of 372.',
      h1: 'Home workout plan with no equipment',
      breadcrumb: 'Home workout plan',
      schemaType: 'article',
      body: guideBody,
    },
    es: {
      title: 'Rutina de ejercicios en casa sin material (plan semanal) | Fit3',
      description:
        'Plan semanal de entrenamiento en casa sin material para principiantes, intermedios y avanzados, con ejercicios de peso corporal del catálogo de 372 de Fit3.',
      h1: 'Rutina de entrenamiento en casa sin material',
      breadcrumb: 'Rutina en casa',
      schemaType: 'article',
      body: guideBody,
    },
  },
  about: {
    en: {
      title: 'About Fit3: How the Workout and Nutrition App Works',
      description:
        'Who publishes Fit3, how it builds workout plans (rules, plus on-device Apple AI where available), how it calculates macros, its sources and how to get support.',
      h1: 'About Fit3',
      breadcrumb: 'About',
      schemaType: 'about',
      body: aboutBody,
    },
    es: {
      title: 'Acerca de Fit3: cómo funciona la app de entrenamiento y dieta',
      description:
        'Quién publica Fit3, cómo crea los planes (reglas y la IA de Apple en el dispositivo cuando está disponible), cómo calcula los macros, sus fuentes y cómo contactar.',
      h1: 'Acerca de Fit3',
      breadcrumb: 'Acerca de',
      schemaType: 'about',
      body: aboutBody,
    },
  },
};

export function linksFor(lang) {
  return {
    calculator: contentPages.calculator[lang].path,
    guide: contentPages.guide[lang].path,
    about: contentPages.about[lang].path,
  };
}
