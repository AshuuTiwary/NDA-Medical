// --- COMBINED ENHANCED SCRIPT FOR ALL STEPS ---
document.addEventListener("DOMContentLoaded", () => {
  // --- GLOBAL STATE & CONFIG ---
  let currentPage = 1;
  const totalPages = 5;
  const pageTitles = [
    "Vitals",
    "Vision",
    "Hearing",
    "Medical History",
    "Results",
  ];
  const mainData = JSON.parse(localStorage.getItem("armyMedicalData")) || {};

  const checkIcon = `<svg class="w-5 h-5 mr-2 shrink-0 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>`;
  const crossIcon = `<svg class="w-5 h-5 mr-2 shrink-0 text-red-500" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"></path></svg>`;
  const infoIcon = `<svg class="w-5 h-5 mr-2 shrink-0 text-yellow-500" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"></path></svg>`;

  // --- COLOR BLINDNESS TEST SCORING (FIXED VERSION) ---
  let colorBlindScore = 0;
  function checkColorBlindAnswer(input) {
    const userAnswer = parseInt(input.value);
    const correctAnswer = parseInt(input.dataset.answer);
    const parentDiv = input.parentElement;

    // Clear all previous styling
    parentDiv.classList.remove('border-green-500', 'border-red-500', 'border-gray-300', 'bg-green-50', 'bg-red-50', 'bg-gray-100');
    input.classList.remove('text-green-600', 'text-red-600', 'font-semibold');

    if (isNaN(userAnswer) || input.value === '') {
      // Empty or invalid input - reset to default state
      parentDiv.classList.add('border-gray-300', 'bg-gray-100');

      // Remove score if previously correct
      if (input.dataset.scored === 'true') {
        colorBlindScore = Math.max(0, colorBlindScore - 1);
        input.dataset.scored = 'false';
      }
    } else if (userAnswer === correctAnswer) {
      // Correct answer - show green styling
      parentDiv.classList.add('border-green-500', 'bg-green-50');
      input.classList.add('text-green-600', 'font-semibold');

      // Add to score if not already counted
      if (input.dataset.scored !== 'true') {
        colorBlindScore++;
        input.dataset.scored = 'true';
      }
    } else {
      // Incorrect answer - show red styling
      parentDiv.classList.add('border-red-500', 'bg-red-50');
      input.classList.add('text-red-600');

      // Remove from score if previously correct
      if (input.dataset.scored === 'true') {
        colorBlindScore = Math.max(0, colorBlindScore - 1);
        input.dataset.scored = 'false';
      }
    }

    // Update score display
    updateColorVisionScore();
  }

  function updateColorVisionScore() {
    const scoreElement = document.getElementById('color-vision-score');
    if (scoreElement) {
      scoreElement.textContent = colorBlindScore;
    }
  }

  function initColorBlindTest() {
    const inputs = document.querySelectorAll('.color-blind-input');
    inputs.forEach(input => {
      input.dataset.scored = 'false';
      input.addEventListener('input', () => checkColorBlindAnswer(input));
      input.addEventListener('blur', () => checkColorBlindAnswer(input));
    });
  }

  // --- ENHANCED MEDICAL CONDITIONS DATA ---

const medicalChecklistData = [
  {
    category: "General Health",
    items: [
      {
        id: "hist-weight",
        value: "Over/Under Weight",
        label: "Overweight / Underweight",
        type: "TR",
        infoId: "weight",
        checkSteps: [
          "Calculate your BMI: Weight(kg) ÷ [Height(m)]²",
          "Underweight: BMI < 18.5",
          "Normal: BMI 18.5-24.9",
          "Overweight: BMI 25-29.9",
          "Obese: BMI ≥ 30",
          "Check if you feel breathless climbing 2 flights of stairs",
          "Ask family if you've gained/lost significant weight recently"
        ]
      },
      {
        id: "hist-chest",
        value: "Under Sized Chest",
        label: "Under Sized Chest (Improvable)",
        type: "TR",
        infoId: "chest",
        checkSteps: [
          "Measure chest at nipple level during normal breathing",
          "Take deep breath and measure again",
          "Calculate expansion: Full breath - Normal breath",
          "Normal expansion should be ≥ 5cm",
          "Check if you can do 20 push-ups without strain",
          "Notice if chest appears sunken or underdeveloped"
        ]
      },
      {
        id: "hist-substance",
        value: "Substance Abuse",
        label: "History of Substance Abuse",
        type: "PR",
        infoId: "substance",
        checkSteps: [
          "Ever consumed alcohol daily for > 1 month?",
          "Ever used drugs (marijuana, cocaine, etc.)?",
          "Ever been treated for addiction?",
          "Family/friends expressed concern about your drinking?",
          "Ever missed work/school due to substance use?",
          "Ever had legal problems due to substances?",
          "Be honest - this affects military reliability"
        ]
      }
    ]
  },
  {
    category: "Musculoskeletal System",
    items: [
      {
        id: "hist-scoliosis",
        value: "Spinal Deformity",
        label: "Spinal Deformities (Scoliosis >15°)",
        type: "PR",
        infoId: "scoliosis",
        checkSteps: [
          "Stand straight, have someone check if shoulders are level",
          "Bend forward, check if one side of back is higher",
          "Look in mirror - is one hip higher than other?",
          "Ever told by doctor you have curved spine?",
          "Experience back pain during physical activity?",
          "Notice one shoulder blade sticks out more?",
          "Clothes hang unevenly on your body?"
        ]
      },
      {
        id: "hist-knock",
        value: "Knock Knees",
        label: "Knock Knees (>5cm) or Flat Feet",
        type: "PR",
        infoId: "knockKnees",
        checkSteps: [
          "Stand with feet together - do knees touch but ankles don't?",
          "Measure gap between ankles when knees touch",
          "For flat feet: wet foot test - step on paper with wet foot",
          "Normal foot shows arch curve, flat foot shows complete footprint",
          "Check if feet hurt after standing/walking for long periods",
          "Do your shoes wear unevenly on the inside edge?",
          "Family history of foot/leg problems?"
        ]
      },
      {
        id: "hist-fracture",
        value: "Mal-united Fractures",
        label: "Major Skeletal Deformities",
        type: "PR",
        infoId: "fracture",
        checkSteps: [
          "Ever broken any bone (arm, leg, ribs, etc.)?",
          "Was the healing proper or did bone heal crooked?",
          "Any visible deformity where fracture occurred?",
          "Pain or stiffness in previously fractured area?",
          "Reduced strength/movement in affected limb?",
          "Ever had surgery with metal plates/rods inserted?",
          "Any birth defects affecting bones/joints?"
        ]
      }
    ]
  },
  {
    category: "Eyes & Ears",
    items: [
      {
        id: "hist-color",
        value: "Colour Blindness",
        label: "Colour Blindness (CP-III or worse)",
        type: "PR",
        infoId: "colorBlindness",
        checkSteps: [
          "Take the color vision test on this page",
          "Score < 8/11 indicates possible color blindness",
          "Difficulty distinguishing red from green?",
          "Problems identifying colored signals/lights?",
          "Family history of color blindness?",
          "Ever told by eye doctor you're color blind?",
          "Difficulty with colored maps or charts?"
        ]
      },
      {
        id: "hist-vision",
        value: "Poor Vision",
        label: "Poor Visual Acuity (beyond limits)",
        type: "PR",
        infoId: "vision",
        checkSteps: [
          "Check your spectacle power (if wearing glasses)",
          "Myopia > -2.5D (for Army) or > -0.75D (Navy/AF)",
          "Hypermetropia > +2.5D (Army) or +1.5D (Navy/AF)",
          "Can you read car number plates from 20 meters?",
          "Squinting to see distant objects clearly?",
          "Headaches after reading/computer work?",
          "Ever had eye surgery (LASIK, etc.)?"
        ]
      },
      {
        id: "hist-wax",
        value: "Ear Wax",
        label: "Ear Wax (Obstructing view)",
        type: "TR",
        infoId: "wax",
        checkSteps: [
          "Feeling of fullness or blockage in ears?",
          "Reduced hearing on one or both sides?",
          "Ringing in ears (tinnitus)?",
          "Pain or discomfort in ear canal?",
          "Ever had professional ear cleaning?",
          "Discharge or dark material from ears?",
          "Using cotton buds frequently (pushes wax deeper)?"
        ]
      },
      {
        id: "hist-hearing",
        value: "Hearing Loss",
        label: "Significant Hearing Loss",
        type: "PR",
        infoId: "hearing",
        checkSteps: [
          "Take the hearing test on this page",
          "Can you hear forced whisper from 6 meters away?",
          "People often ask you to repeat what they said?",
          "Need to turn up TV/radio volume high?",
          "Difficulty hearing in noisy environments?",
          "Ever used hearing aids?",
          "Family history of hearing problems?"
        ]
      }
    ]
  },
  {
    category: "Cardiovascular & Respiratory",
    items: [
      {
        id: "hist-dns",
        value: "DNS",
        label: "Deviated Nasal Septum (DNS)",
        type: "TR",
        infoId: "dns",
        checkSteps: [
          "One nostril consistently more blocked than other?",
          "Difficulty breathing through nose during exercise?",
          "Frequent nosebleeds from same side?",
          "Snoring loudly during sleep?",
          "Nasal voice quality?",
          "Recurring sinus infections?",
          "Ever told by ENT doctor you have DNS?"
        ]
      },
      {
        id: "hist-tonsil",
        value: "Tonsillitis",
        label: "Tonsillitis",
        type: "TR",
        infoId: "tonsillitis",
        checkSteps: [
          "Frequent sore throats (>4-5 times per year)?",
          "White spots or pus on tonsils?",
          "Difficulty swallowing food/water?",
          "Bad breath despite good oral hygiene?",
          "Enlarged tonsils visible when mouth open?",
          "Fever with throat pain episodes?",
          "Ever recommended tonsil removal surgery?"
        ]
      },
      {
        id: "hist-heart",
        value: "Heart Condition",
        label: "Heart/Blood Vessel Disease",
        type: "PR",
        infoId: "heart",
        checkSteps: [
          "Ever told you have heart murmur?",
          "Chest pain during physical activity?",
          "Irregular heartbeat or palpitations?",
          "Shortness of breath climbing stairs?",
          "Swelling in feet/ankles at end of day?",
          "Family history of heart disease < age 50?",
          "Ever had ECG/Echo showing abnormality?"
        ]
      },
      {
        id: "hist-asthma",
        value: "Asthma",
        label: "Asthma",
        type: "PR",
        infoId: "asthma",
        checkSteps: [
          "Ever diagnosed with asthma by doctor?",
          "Wheezing sound when breathing?",
          "Coughing, especially at night or early morning?",
          "Shortness of breath during exercise?",
          "Chest tightness or pain?",
          "Ever used inhaler (Asthalin, Budecort, etc.)?",
          "Symptoms worsen with dust, pollen, or cold air?"
        ]
      }
    ]
  },
  {
    category: "Abdomen & Genito-Urinary",
    items: [
      {
        id: "hist-hydrocele",
        value: "Hydrocele/Phimosis",
        label: "Hydrocele / Phimosis",
        type: "TR",
        infoId: "hydrocele",
        checkSteps: [
          "Swelling in scrotum (one or both sides)?",
          "Swelling increases during day, reduces when lying down?",
          "Difficulty retracting foreskin completely?",
          "Pain or discomfort during urination?",
          "Foreskin gets stuck when pulled back?",
          "Recurrent infections under foreskin?",
          "Ever recommended circumcision?"
        ]
      },
      {
        id: "hist-varicocele",
        value: "Varicocele",
        label: "Varicocele",
        type: "TR",
        infoId: "varicocele",
        checkSteps: [
          "Feeling of heaviness in scrotum?",
          "Visible enlarged veins in scrotum (like bag of worms)?",
          "Pain that worsens when standing long periods?",
          "One testicle smaller than the other?",
          "Pain improves when lying down?",
          "Infertility concerns raised by doctor?",
          "Dull ache in groin area?"
        ]
      },
      {
        id: "hist-piles",
        value: "Piles",
        label: "Piles (Haemorrhoids)",
        type: "TR",
        infoId: "piles",
        checkSteps: [
          "Bleeding during or after bowel movements?",
          "Pain or itching around anal area?",
          "Lumps or swelling around anus?",
          "Mucus discharge from rectum?",
          "Feeling of incomplete bowel evacuation?",
          "Pain while sitting for long periods?",
          "Chronic constipation problems?"
        ]
      }
    ]
  },
  {
    category: "Other Conditions",
    items: [
      {
        id: "hist-gynae",
        value: "Gynaecomastia",
        label: "Gynaecomastia",
        type: "TR",
        infoId: "gynaecomastia",
        checkSteps: [
          "Enlarged breast tissue in males?",
          "Breast tenderness or sensitivity?",
          "Nipple discharge in males?",
          "Embarrassment wearing tight T-shirts?",
          "Breast tissue feels firm or rubbery?",
          "Started during puberty and persisted?",
          "Family history of similar condition?"
        ]
      },
      {
        id: "hist-skin",
        value: "Chronic Skin Disease",
        label: "Chronic Skin Diseases (Eczema)",
        type: "PR",
        infoId: "skin",
        checkSteps: [
          "Persistent itchy, red, dry skin patches?",
          "Skin condition worsens with sweat/heat?",
          "Need regular medication for skin condition?",
          "Skin cracks or bleeds frequently?",
          "Affects large areas of body?",
          "Interferes with daily activities?",
          "Diagnosed with psoriasis, eczema, or dermatitis?"
        ]
      },
      {
        id: "hist-chronic",
        value: "Chronic Disease",
        label: "Chronic Diseases (Diabetes, Epilepsy)",
        type: "PR",
        infoId: "chronic",
        checkSteps: [
          "Taking regular medication for any condition?",
          "Blood sugar levels consistently high?",
          "Ever had seizures, fits, or convulsions?",
          "Loss of consciousness episodes?",
          "Need to avoid certain foods/activities?",
          "Require regular medical check-ups?",
          "Family history of diabetes, epilepsy, or similar?"
        ]
      },
      {
        id: "hist-mental",
        value: "Mental Health",
        label: "History of Psychological Disorders",
        type: "PR",
        infoId: "mental",
        checkSteps: [
          "Ever consulted psychiatrist or psychologist?",
          "Taken medication for depression/anxiety?",
          "Persistent sad or anxious mood?",
          "Panic attacks or extreme fear episodes?",
          "Thoughts of self-harm or suicide?",
          "Difficulty coping with stress?",
          "Hospitalized for mental health reasons?"
        ]
      }
    ]
  }
];


  // --- ENHANCED DISEASE INFORMATION ---

const diseaseInfo = {
  weight: {
    title: "Overweight / Underweight",
    info: "Candidates must meet specific height-weight standards as per their age group. Being significantly over or under the acceptable range can impact physical performance, endurance, and overall health during military training and service.",
    standards: "BMI should be between 18.5-25. Military has specific weight charts based on height and age. Excess weight affects cardiovascular fitness while underweight indicates poor nutrition.",
    remedy: "Gradual weight gain/loss through proper diet and exercise. Consult nutritionist for meal plans. Allow 3-6 months for healthy weight adjustment."
  },
  chest: {
    title: "Under Sized Chest",
    info: "The chest must be well-developed with a minimum expansion of 5 cm during deep breathing. An undersized chest indicates poor respiratory function and inadequate cardiovascular fitness.",
    standards: "Chest expansion should be at least 5cm. Measured at nipple level between normal breathing and full inspiration.",
    remedy: "Breathing exercises, swimming, push-ups, pull-ups, and cardiovascular training. Yoga pranayama helps improve lung capacity."
  },
  substance: {
    title: "History of Substance Abuse",
    info: "Any history of drug or alcohol abuse is a major disqualifier as it raises serious concerns about reliability, discipline, and mental stability required for military service.",
    standards: "Zero tolerance for substance abuse history. Includes alcohol addiction, recreational drugs, or prescription drug abuse.",
    remedy: "Complete rehabilitation and abstinence required. Medical certificates of sobriety for extended periods may be needed."
  },
  scoliosis: {
    title: "Spinal Deformities (Scoliosis)",
    info: "Spinal deformities like scoliosis (curvature >15°) can severely impair the ability to carry heavy military equipment, maintain proper posture, and perform physical tasks effectively.",
    standards: "Spinal curvature should not exceed 15 degrees. Affects ability to carry backpacks and equipment.",
    remedy: "Mild cases may improve with physiotherapy and postural exercises. Severe cases require medical evaluation and possible bracing."
  },
  knockKnees: {
    title: "Knock Knees or Flat Feet",
    info: "Knock knees (>5cm gap between ankles) and severe flat feet significantly affect gait efficiency, increase risk of stress fractures, and cause joint problems during prolonged marching and physical activities.",
    standards: "When knees touch, ankle gap should not exceed 5cm. Foot arch should be present and functional.",
    remedy: "Corrective exercises, proper footwear, arch supports. Physiotherapy can help strengthen supporting muscles."
  },
  fracture: {
    title: "Major Skeletal Deformities",
    info: "Mal-united fractures and skeletal deformities can lead to functional impairment, chronic pain, and reduced physical performance. The musculoskeletal system must be structurally sound for military duties.",
    standards: "No visible deformities or functional limitations from previous fractures. Full range of motion required.",
    remedy: "Depends on severity. May require corrective surgery or long-term physiotherapy to restore function."
  },
  colorBlindness: {
    title: "Colour Blindness",
    info: "Severe color blindness (worse than CP-II/III) is a significant disqualifier as it severely hinders ability to read maps, identify signals, recognize camouflage, and distinguish color-coded equipment and warnings.",
    standards: "Must score at least 8/11 on Ishihara color vision test. Critical for navigation and equipment identification.",
    remedy: "No cure available. Some special lenses may help but military standards remain strict due to operational requirements."
  },
  vision: {
    title: "Poor Visual Acuity",
    info: "Visual acuity beyond specified limits is a cause for rejection as clear vision is absolutely essential for battlefield awareness, target identification, and safe operation of equipment.",
    standards: "Refractive limits vary by service: Army ±2.5D, Navy/Air Force ±0.75D. LASIK acceptable if done >1 year ago and candidate >20 years old.",
    remedy: "Corrective surgery (LASIK/PRK) may be option if within age and stability requirements. Proper post-operative healing required."
  },
  wax: {
    title: "Ear Wax",
    info: "Significant ear wax that obstructs the view of the eardrum will result in temporary rejection until properly removed, as it can hide underlying ear pathology and affect hearing assessment.",
    standards: "Ear canals must be clear enough to visualize tympanic membrane during examination.",
    remedy: "Professional ear cleaning by ENT specialist. Avoid cotton buds. Use prescribed ear drops if recommended by doctor."
  },
  hearing: {
    title: "Significant Hearing Loss",
    info: "Good hearing is absolutely vital for military service - communication with team members, detecting enemy movements, understanding commands, and situational awareness all depend on proper hearing function.",
    standards: "Must hear forced whisper at 6 meters distance. Pure tone audiometry should not show >20-25 dB loss in speech frequencies.",
    remedy: "Depends on cause. Wax removal may help conductive loss. Sensorineural loss is usually permanent. Hearing aids not acceptable for military service."
  },
  dns: {
    title: "Deviated Nasal Septum (DNS)",
    info: "A DNS that causes significant breathing obstruction is a cause for temporary rejection, as it can severely impair respiratory function during physical exertion and affect overall performance.",
    standards: "Nasal passages should allow adequate airflow bilaterally. Severe obstruction affecting breathing is disqualifying.",
    remedy: "Septoplasty (surgical correction) may be required for severe cases. Conservative management with nasal sprays for mild cases."
  },
  tonsillitis: {
    title: "Tonsillitis",
    info: "Chronic or recurring tonsillitis can significantly affect a soldier's availability for duty, cause frequent sick leave, and may lead to serious complications if left untreated in field conditions.",
    standards: "Frequent episodes (>4-5 per year) or chronically enlarged tonsils causing obstruction are disqualifying.",
    remedy: "Tonsillectomy (surgical removal) is often the definitive treatment for recurrent cases. Antibiotic treatment for acute episodes."
  },
  heart: {
    title: "Heart/Blood Vessel Disease",
    info: "Any evidence of cardiovascular disease, abnormal heart rhythms, or structural heart problems is a permanent disqualifier due to the extremely high risk of cardiac events during physical stress and combat situations.",
    standards: "Normal ECG, echocardiogram, and cardiovascular examination required. No history of chest pain, palpitations, or syncope.",
    remedy: "Most cardiac conditions are permanent disqualifiers. Mild cases may require cardiologist clearance with detailed evaluation."
  },
  asthma: {
    title: "Asthma",
    info: "Any history of bronchial asthma is a permanent disqualifier as it can be life-threatening when triggered by physical exercise, dust exposure, extreme weather, or high stress situations common in military environment.",
    standards: "No history of asthma, wheezing, or bronchospasm. No use of inhalers or bronchodilator medications.",
    remedy: "No cure available. Childhood asthma that has completely resolved >5 years may be considered on case-by-case basis with pulmonary function tests."
  },
  hydrocele: {
    title: "Hydrocele / Phimosis",
    info: "These genital conditions are grounds for temporary rejection pending successful surgical correction, as they can cause discomfort, increase infection risk, and interfere with physical activities.",
    standards: "No scrotal swelling or foreskin problems that interfere with hygiene or cause symptoms.",
    remedy: "Hydrocele repair surgery or circumcision for phimosis. Complete healing required before re-examination."
  },
  varicocele: {
    title: "Varicocele",
    info: "Varicocele (enlarged scrotal veins) is often a cause for temporary rejection until surgically corrected, as it can cause chronic pain, discomfort during physical activity, and potential fertility issues.",
    standards: "No palpable varicocele or associated symptoms like heaviness or pain in scrotum.",
    remedy: "Varicocele repair surgery (varicocelectomy) for symptomatic cases. Conservative management for asymptomatic mild cases."
  },
  piles: {
    title: "Piles (Haemorrhoids)",
    info: "Significant or symptomatic haemorrhoids are a cause for rejection as the condition can be severely aggravated by field conditions, prolonged sitting/standing, and limited hygiene facilities.",
    standards: "No bleeding, pain, or prolapsing haemorrhoids. Asymptomatic small hemorrhoids may be acceptable.",
    remedy: "Conservative treatment with high-fiber diet, adequate hydration. Surgical treatment (hemorrhoidectomy) for severe cases."
  },
  gynaecomastia: {
    title: "Gynaecomastia",
    info: "Enlargement of male breast tissue is usually a cause for temporary rejection pending surgical evaluation, as it can affect military bearing, uniform fit, and cause psychological distress.",
    standards: "No visible breast enlargement in males. Must fit properly in military uniforms without modification.",
    remedy: "Surgical correction (mastectomy) may be required for significant cases. Hormonal evaluation to rule out underlying causes."
  },
  skin: {
    title: "Chronic Skin Diseases",
    info: "Chronic skin conditions like eczema or psoriasis are disqualifying as they can be severely worsened by field conditions, sweat, dust, limited hygiene facilities, and stress of military environment.",
    standards: "No chronic skin conditions requiring ongoing treatment or affecting large body areas.",
    remedy: "Most chronic skin diseases are permanent disqualifiers. Good control with minimal treatment may be considered case-by-case."
  },
  chronic: {
    title: "Chronic Diseases (Diabetes, Epilepsy)",
    info: "Systemic diseases requiring continuous medication or regular monitoring are completely incompatible with military service due to unpredictable nature of military operations and limited medical facilities in field conditions.",
    standards: "No chronic medical conditions requiring ongoing treatment, regular monitoring, or dietary restrictions.",
    remedy: "Most chronic diseases are permanent disqualifiers. Well-controlled conditions may rarely be considered with extensive medical evaluation."
  },
  mental: {
    title: "History of Psychological Disorders",
    info: "Any history of psychological or psychiatric disorders is a permanent disqualifier as mental resilience, emotional stability, and ability to handle extreme stress are absolutely critical for military service and combat situations.",
    standards: "No history of mental health treatment, counseling, or psychiatric medication. Must demonstrate emotional stability.",
    remedy: "Most mental health histories are permanent disqualifiers. Complete recovery with extensive psychiatric evaluation may rarely be considered."
  }
};


  // --- ENHANCED MEDICAL CHECKLIST FUNCTION ---

function populateMedicalChecklist() {
  const container = document.getElementById("medical-history-checklist");
  container.innerHTML = "";

  medicalChecklistData.forEach((cat) => {
    // Create collapsible category section
    const categoryDiv = document.createElement("div");
    categoryDiv.className = "mb-6 border border-gray-200 rounded-lg overflow-hidden";

    // Category header (clickable)
    const headerDiv = document.createElement("div");
    headerDiv.className = "bg-gray-50 px-4 py-3 cursor-pointer hover:bg-gray-100 transition-colors";
    headerDiv.innerHTML = `
      <div class="flex items-center justify-between">
        <h3 class="font-semibold text-lg text-gray-800">${cat.category}</h3>
        <div class="flex items-center space-x-2">
          <span class="text-sm text-gray-600">${cat.items.length} conditions</span>
          <svg class="w-5 h-5 text-gray-400 transform transition-transform category-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
          </svg>
        </div>
      </div>
    `;

    // Category content (initially hidden)
    const contentDiv = document.createElement("div");
    contentDiv.className = "category-content hidden px-4 py-4 space-y-4";

    cat.items.forEach((item) => {
      const typeClass = item.type === "TR" 
        ? "text-yellow-800 bg-yellow-100 border-yellow-200" 
        : "text-red-800 bg-red-100 border-red-200";

      const itemDiv = document.createElement("div");
      itemDiv.className = "border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow";

      itemDiv.innerHTML = `
        <div class="flex items-start space-x-3">
          <input id="${item.id}" name="medical_history" type="checkbox" 
                 class="h-4 w-4 mt-1 flex-shrink-0 text-blue-600 border-gray-300 rounded focus:ring-blue-500" 
                 value="${item.value}">
          <div class="flex-1">
            <label for="${item.id}" class="flex items-center cursor-pointer">
              <span class="font-medium text-gray-900">${item.label}</span>
              <span class="ml-2 px-2 py-1 text-xs font-semibold rounded-full border ${typeClass}">
                ${item.type === "TR" ? "Temporary Rejection" : "Permanent Rejection"}
              </span>
              <button class="ml-2 info-btn text-blue-500 hover:text-blue-700" data-id="${item.infoId}" type="button">
                <svg class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd" />
                </svg>
              </button>
            </label>

            <!-- Self-Check Instructions -->
            <div class="mt-3 bg-blue-50 border border-blue-200 rounded-md p-3">
              <h4 class="font-medium text-blue-900 mb-2">Self-Check Instructions:</h4>
              <ul class="space-y-1 text-sm text-blue-800">
                ${item.checkSteps ? item.checkSteps.map(step => 
                  `<li class="flex items-start">
                    <span class="text-blue-600 mr-2">•</span>
                    <span>${step}</span>
                  </li>`
                ).join('') : '<li>Consult with a medical professional for proper assessment.</li>'}
              </ul>
            </div>
          </div>
        </div>
      `;

      contentDiv.appendChild(itemDiv);
    });

    // Add click handler for category toggle
    headerDiv.addEventListener("click", () => {
      const isHidden = contentDiv.classList.contains("hidden");
      const arrow = headerDiv.querySelector(".category-arrow");

      if (isHidden) {
        contentDiv.classList.remove("hidden");
        arrow.style.transform = "rotate(180deg)";
      } else {
        contentDiv.classList.add("hidden");
        arrow.style.transform = "rotate(0deg)";
      }
    });

    categoryDiv.appendChild(headerDiv);
    categoryDiv.appendChild(contentDiv);
    container.appendChild(categoryDiv);
  });
}


  // --- NAVIGATION & UI FUNCTIONS ---
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");

  function updateUI() {
    // Update Pages
    for (let i = 1; i <= totalPages; i++) {
      document
        .getElementById(`page-${i}`)
        .classList.toggle("hidden", i !== currentPage);
    }

    // Update Stepper
    const stepperContainer = document.getElementById("stepper");
    stepperContainer.innerHTML = "";
    for (let i = 0; i < pageTitles.length; i++) {
      const step = i + 1;
      let stepClass = "step-inactive";
      if (step === currentPage) stepClass = "step-active";
      else if (step < currentPage) stepClass = "step-complete";

      const stepEl = document.createElement("div");
      stepEl.className = `step-indicator flex items-center space-x-2 ${stepClass}`;
      stepEl.innerHTML = `
        <div class="w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold">${step}</div>
        <span class="hidden md:inline">${pageTitles[i]}</span>
    `;
      stepperContainer.appendChild(stepEl);

      if (i < pageTitles.length - 1) {
        const line = document.createElement("div");
        line.className = "flex-1 h-px bg-gray-300";
        stepperContainer.appendChild(line);
      }
    }

    // Update Buttons
    prevBtn.classList.toggle("hidden", currentPage === 1);
    if (currentPage === totalPages) {
      nextBtn.textContent = "Restart";
      nextBtn.classList.remove("bg-blue-600", "hover:bg-blue-700");
      nextBtn.classList.add("bg-green-600", "hover:bg-green-700");
    } else if (currentPage === totalPages - 1) {
      nextBtn.textContent = "Finish & See Summary";
      nextBtn.classList.add("bg-blue-600", "hover:bg-blue-700");
      nextBtn.classList.remove("bg-green-600", "hover:bg-green-700");
    } else {
      nextBtn.textContent = "Next";
      nextBtn.classList.add("bg-blue-600", "hover:bg-blue-700");
      nextBtn.classList.remove("bg-green-600", "hover:bg-green-700");
    }
  }

  function navigate(direction) {
    if (direction === 1 && !validateStep(currentPage)) {
      return; // Stop navigation if validation fails
    }
    saveStepData(currentPage);
    currentPage += direction;
    if (currentPage > totalPages) currentPage = 1; // Restart
    if (currentPage < 1) currentPage = 1;

    if (currentPage === totalPages) {
      generateFinalResults();
    }
    updateUI();
  }

  function validateStep(step) {
    if (step === 1) {
      const age = parseFloat(document.getElementById("age").value);
      const height = parseFloat(document.getElementById("height").value);
      const weight = parseFloat(document.getElementById("weight").value);
      if (
        isNaN(age) ||
        isNaN(height) ||
        isNaN(weight) ||
        age <= 0 ||
        height <= 0 ||
        weight <= 0
      ) {
        alert(
          "Please fill in all vitals fields with valid, positive numbers before proceeding.",
        );
        return false;
      }
    }
    if (step === 2) {
      if (
        !document.getElementById("entry-type").value ||
        !document.getElementById("service-type").value
      ) {
        alert("Please select your entry and service type.");
        return false;
      }
    }
    // Add more validations for other steps if needed
    return true;
  }

  function saveStepData(step) {
    switch (step) {
      case 1:
        mainData.vitals = {
          entry: document.getElementById("entry").value,
          gender: document.getElementById("gender").value,
          age: parseFloat(document.getElementById("age").value),
          height: parseFloat(document.getElementById("height").value),
          weight: parseFloat(document.getElementById("weight").value),
        };
        break;
      case 2:
        mainData.vision = {
          entryType: document.getElementById("entry-type").value,
          serviceType: document.getElementById("service-type").value,
          myopia: parseFloat(document.getElementById("myopia").value || 0),
          hypermetropia: parseFloat(
            document.getElementById("hypermetropia").value || 0,
          ),
          colorVisionScore: colorBlindScore, // Use our fixed score
          hadLasik: document.querySelector('input[name="lasik"]:checked').value,
          lasikAge: parseInt(document.getElementById("lasik-age").value, 10),
          lasikDuration: parseInt(
            document.getElementById("lasik-duration").value,
            10,
          ),
        };
        break;
      case 3:
        mainData.hearing = {
          "left-low": document.getElementById("left-low").checked,
          "left-mid": document.getElementById("left-mid").checked,
          "left-high": document.getElementById("left-high").checked,
          "right-low": document.getElementById("right-low").checked,
          "right-mid": document.getElementById("right-mid").checked,
          "right-high": document.getElementById("right-high").checked,
        };
        break;
      case 4:
        const historyCheckboxes = document.querySelectorAll(
          'input[name="medical_history"]:checked',
        );
        mainData.medicalHistory = Array.from(historyCheckboxes).map(
          (cb) => cb.value,
        );
        break;
    }
    localStorage.setItem("armyMedicalData", JSON.stringify(mainData));
  }

  prevBtn.addEventListener("click", () => navigate(-1));
  nextBtn.addEventListener("click", () => navigate(1));

  // Continue with rest of the original JavaScript...
  // (Keeping all the vitals standards, vision standards, hearing, etc. exactly as they were)

  // --- STEP 1: Vitals ---
  const vitalsStandards = {
    nda_army_navy: {
      male: {
        age: { min: 16.5, max: 19.5 },
        minHeight: 157,
        weightChart: [
          { h: 152, w: { 17: 42.5, 18: 44.0, 19: 45.0 } },
          { h: 155, w: { 17: 43.5, 18: 45.3, 19: 47.0 } },
          { h: 157, w: { 17: 45.0, 18: 47.0, 19: 48.0 } },
          { h: 160, w: { 17: 46.0, 18: 48.0, 19: 49.0 } },
          { h: 163, w: { 17: 47.0, 18: 49.0, 19: 51.0 } },
          { h: 165, w: { 17: 49.0, 18: 51.0, 19: 53.0 } },
          { h: 168, w: { 17: 50.0, 18: 52.0, 19: 54.0 } },
          { h: 170, w: { 17: 51.0, 18: 53.5, 19: 55.0 } },
          { h: 173, w: { 17: 52.5, 18: 55.0, 19: 57.0 } },
          { h: 175, w: { 17: 54.5, 18: 57.0, 19: 59.0 } },
          { h: 178, w: { 17: 56.0, 18: 58.5, 19: 61.0 } },
          { h: 180, w: { 17: 58.0, 18: 61.0, 19: 63.0 } },
          { h: 183, w: { 17: 60.0, 18: 63.0, 19: 65.0 } },
        ],
      },
      female: {
        age: { min: 16.5, max: 19.5 },
        minHeight: 152,
        weightChart: [
          { h: 152, w: 42.5 },
          { h: 155, w: 43.5 },
          { h: 157, w: 45.0 },
          { h: 160, w: 46.0 },
          { h: 163, w: 47.0 },
          { h: 165, w: 49.0 },
          { h: 168, w: 50.0 },
        ],
      },
    },
    nda_af: {
      male: {
        age: { min: 16.5, max: 19.5 },
        minHeight: 162.5,
        weightChart: [
          { h: 163, w: { 17: 47.0, 18: 49.0, 19: 51.0 } },
          { h: 165, w: { 17: 49.0, 18: 51.0, 19: 53.0 } },
          { h: 168, w: { 17: 50.0, 18: 52.0, 19: 54.0 } },
          { h: 170, w: { 17: 51.0, 18: 53.5, 19: 55.0 } },
          { h: 173, w: { 17: 52.5, 18: 55.0, 19: 57.0 } },
          { h: 175, w: { 17: 54.5, 18: 57.0, 19: 59.0 } },
          { h: 178, w: { 17: 56.0, 18: 58.5, 19: 61.0 } },
          { h: 180, w: { 17: 58.0, 18: 61.0, 19: 63.0 } },
          { h: 183, w: { 17: 60.0, 18: 63.0, 19: 65.0 } },
        ],
      },
      female: {
        age: { min: 16.5, max: 19.5 },
        minHeight: 152,
        weightChart: [
          { h: 152, w: 42.5 },
          { h: 155, w: 43.5 },
          { h: 157, w: 45.0 },
          { h: 160, w: 46.0 },
          { h: 163, w: 47.0 },
          { h: 165, w: 49.0 },
          { h: 168, w: 50.0 },
        ],
      },
    },
    cds_ima_ina_ota: {
      male: {
        age: { min: 19, max: 25 },
        minHeight: 157.5,
        weightChart: [
          { h: 157, w: { 20: 49, 22: 50, 24: 51 } },
          { h: 160, w: { 20: 50, 22: 51, 24: 52 } },
          { h: 163, w: { 20: 52, 22: 53, 24: 54 } },
          { h: 165, w: { 20: 53, 22: 54, 24: 55 } },
          { h: 168, w: { 20: 55, 22: 56, 24: 57 } },
          { h: 170, w: { 20: 56, 22: 57, 24: 58 } },
          { h: 173, w: { 20: 58, 22: 59, 24: 60 } },
          { h: 175, w: { 20: 59, 22: 61, 24: 62 } },
          { h: 178, w: { 20: 61, 22: 62, 24: 63 } },
          { h: 180, w: { 20: 63, 22: 64, 24: 65 } },
          { h: 183, w: { 20: 65, 22: 66, 24: 67 } },
        ],
      },
      female: {
        age: { min: 19, max: 25 },
        minHeight: 152,
        weightChart: [
          { h: 152, w: 44 },
          { h: 155, w: 45 },
          { h: 157, w: 46 },
          { h: 160, w: 47 },
          { h: 163, w: 49 },
          { h: 165, w: 50 },
          { h: 168, w: 51 },
        ],
      },
    },
    cds_afa: {
      male: {
        age: { min: 20, max: 24 },
        minHeight: 162.5,
        weightChart: [
          { h: 163, w: { 20: 52, 22: 53, 24: 54 } },
          { h: 165, w: { 20: 53, 22: 54, 24: 55 } },
          { h: 168, w: { 20: 55, 22: 56, 24: 57 } },
          { h: 170, w: { 20: 56, 22: 57, 24: 58 } },
          { h: 173, w: { 20: 58, 22: 59, 24: 60 } },
          { h: 175, w: { 20: 59, 22: 61, 24: 62 } },
          { h: 178, w: { 20: 61, 22: 62, 24: 63 } },
          { h: 180, w: { 20: 63, 22: 64, 24: 65 } },
          { h: 183, w: { 20: 65, 22: 66, 24: 67 } },
        ],
      },
      female: {
        age: { min: 20, max: 24 },
        minHeight: 152,
        weightChart: [
          { h: 152, w: 44 },
          { h: 155, w: 45 },
          { h: 157, w: 46 },
          { h: 160, w: 47 },
          { h: 163, w: 49 },
          { h: 165, w: 50 },
          { h: 168, w: 51 },
        ],
      },
    },
  };

  function getVitalsAgeKey(age, entryType) {
    if (entryType.startsWith("nda")) {
      if (age < 17.5) return "17";
      if (age < 18.5) return "18";
      return "19";
    }
    if (entryType.startsWith("cds")) {
      if (age < 22) return "20";
      if (age < 24) return "22";
      return "24";
    }
    return null;
  }

  function getIdealWeight(chart, height, age, entryType) {
    if (!chart || chart.length === 0) return null;
    let lower = chart.filter((p) => p.h <= height).pop() || chart[0];
    let upper =
      chart.filter((p) => p.h >= height)[0] || chart[chart.length - 1];
    if (typeof lower.w === "number") {
      if (lower.h === upper.h) return lower.w;
      const h_diff_simple = upper.h - lower.h;
      if (h_diff_simple === 0) return lower.w;
      const w_diff_simple = upper.w - lower.w;
      return lower.w + ((height - lower.h) / h_diff_simple) * w_diff_simple;
    }
    const ageKey = getVitalsAgeKey(age, entryType);
    if (!ageKey) return null;
    const w_lower = lower.w[ageKey];
    const w_upper = upper.w[ageKey];
    if (lower.h === upper.h) return w_lower;
    const h_diff = upper.h - lower.h;
    if (h_diff === 0) return w_lower;
    const w_diff = w_upper - w_lower;
    const ideal = w_lower + ((height - lower.h) / h_diff) * w_diff;
    return ideal;
  }

  // --- STEP 2: Vision ---
  const colorPlates = [
    { src: "img/1.png", answer: "12" },
    { src: "img/2.png", answer: "8" },
    { src: "img/3.png", answer: "6" },
    { src: "img/4.png", answer: "29" },
    { src: "img/5.png", answer: "5" },
    { src: "img/6.png", answer: "3" },
    { src: "img/7.png", answer: "15" },
    { src: "img/8.png", answer: "74" },
    { src: "img/9.png", answer: "6" },
    { src: "img/10.png", answer: "57" },
    { src: "img/11.png", answer: "5" },
  ];

  const visionStandards = {
    nda: {
      army: { myopia: -2.5, hypermetropia: 2.5 },
      "navy-airforce": { myopia: -0.75, hypermetropia: 1.5 },
    },
    cds: {
      "ima-ota-ina": { myopia: -3.5, hypermetropia: 3.5 },
      afa: { myopia: -0.75, hypermetropia: 1.5 },
    },
  };

  const serviceOptions = {
    nda: [
      { value: "army", text: "Army" },
      { value: "navy-airforce", text: "Navy / Air Force" },
    ],
    cds: [
      { value: "ima-ota-ina", text: "IMA / OTA / INA" },
      { value: "afa", text: "Air Force Academy (AFA)" },
    ],
  };

  const entryTypeSelect = document.getElementById("entry-type");
  const serviceSelectionContainer = document.getElementById("service-selection-container");
  const serviceTypeSelect = document.getElementById("service-type");
  const colorBlindTestGrid = document.getElementById("color-blind-test-grid");
  const colorVisionScoreSpan = document.getElementById("color-vision-score");
  const lasikRadioGroup = document.getElementById("lasik-radio-group");
  const lasikDetailsContainer = document.getElementById("lasik-details");

  function populateColorPlates() {
    colorBlindTestGrid.innerHTML = "";
    colorPlates.forEach((plate) => {
      const plateContainer = document.createElement("div");
      plateContainer.className = "relative bg-gray-100 border-2 border-gray-300 rounded-lg p-4 hover:border-blue-400 transition-colors";

      const img = document.createElement("img");
      img.src = plate.src;
      img.alt = `Ishihara Test Plate`;
      img.className = "w-full h-32 object-cover rounded-lg mb-2";

      const input = document.createElement("input");
      input.type = "number";
      input.placeholder = "Number seen";
      input.className = "w-full p-2 border rounded-md text-center color-blind-input";
      input.dataset.answer = plate.answer;
      input.dataset.scored = "false";

      plateContainer.appendChild(img);
      plateContainer.appendChild(input);
      colorBlindTestGrid.appendChild(plateContainer);
    });

    // Initialize color blind test after creating plates
    initColorBlindTest();
  }

  function updateServiceOptions() {
    const entry = entryTypeSelect.value;
    if (!entry || !serviceOptions[entry]) {
      serviceSelectionContainer.classList.add("hidden-section");
      return;
    }
    serviceTypeSelect.innerHTML = '<option value="" selected disabled>-- Choose a Service --</option>';
    serviceOptions[entry].forEach((option) => {
      const opt = document.createElement("option");
      opt.value = option.value;
      opt.textContent = option.text;
      serviceTypeSelect.appendChild(opt);
    });
    serviceSelectionContainer.classList.remove("hidden-section");
  }

  function toggleLasikDetails() {
    const selected = document.querySelector('input[name="lasik"]:checked').value;
    if (selected === "yes") {
      lasikDetailsContainer.classList.remove("hidden-section");
    } else {
      lasikDetailsContainer.classList.add("hidden-section");
    }
  }

  entryTypeSelect.addEventListener("change", updateServiceOptions);
  lasikRadioGroup.addEventListener("change", toggleLasikDetails);
  populateColorPlates();

  // --- STEP 3: Hearing ---
  let audioContext;
  window.initAudio = function () {
    try {
      if (!audioContext) {
        window.AudioContext = window.AudioContext || window.webkitAudioContext;
        audioContext = new AudioContext();
      }
      document.getElementById("hearing-controls").classList.remove("opacity-50", "pointer-events-none");
      document.getElementById("start-test-btn").style.display = "none";
    } catch (e) {
      alert("Web Audio API is not supported in your browser.");
    }
  };

  window.playTone = function (frequency, pan) {
    if (!audioContext) {
      alert('Please click "Start Test" first.');
      return;
    }
    const oscillator = audioContext.createOscillator();
    const panner = audioContext.createStereoPanner();
    const gainNode = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
    panner.pan.setValueAtTime(pan === "left" ? -1 : 1, audioContext.currentTime);
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    oscillator.connect(gainNode);
    gainNode.connect(panner);
    panner.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.5);
  };

  // --- MODAL LOGIC ---
  const openModal = (modal) => {
    modal.classList.remove("opacity-0", "pointer-events-none");
    modal.classList.add("visible");
    modal.querySelector(".modal-content").classList.remove("-translate-y-10");
  };

  const closeModal = (modal) => {
    modal.classList.add("opacity-0");
    modal.querySelector(".modal-content").classList.add("-translate-y-10");
    setTimeout(() => {
      modal.classList.add("pointer-events-none");
      modal.classList.remove("visible");
    }, 300);
  };

  document.querySelectorAll(".modal-backdrop").forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.closest(".modal-close")) {
        closeModal(modal);
      }
    });
  });

  document.getElementById("rejection-info-button").addEventListener("click", () =>
    openModal(document.getElementById("rejection-info-modal")),
  );

  document.getElementById("medical-history-checklist").addEventListener("click", (e) => {
    const infoBtn = e.target.closest(".info-btn");
    if (infoBtn) {
      e.preventDefault();
      const data = diseaseInfo[infoBtn.dataset.id];
      if (data) {
        const modal = document.getElementById("condition-info-modal");
        document.getElementById("condition-modal-title").textContent = data.title;

        // Enhanced modal content with structured information
        const content = document.getElementById("condition-modal-content");
        content.innerHTML = `
          <div class="space-y-4">
            <div>
              <h4 class="font-semibold text-gray-800 mb-2">Medical Explanation:</h4>
              <p class="text-gray-600">${data.info}</p>
            </div>
            <div>
              <h4 class="font-semibold text-gray-800 mb-2">Military Standards:</h4>
              <p class="text-gray-600">${data.standards}</p>
            </div>
            <div>
              <h4 class="font-semibold text-gray-800 mb-2">Possible Remedies:</h4>
              <p class="text-gray-600">${data.remedy}</p>
            </div>
          </div>
        `;

        openModal(modal);
      }
    }
  });

  // --- FINAL RESULTS ---
  function generateFinalResults() {
    const data = JSON.parse(localStorage.getItem("armyMedicalData"));
    const container = document.getElementById("final-results-container");
    if (!data || !data.vitals) {
      container.innerHTML = `<p>Please complete all previous steps to see your summary.</p>`;
      return;
    }

    let resultsHTML = "";
    let overallEligible = true;

    // Vitals Analysis
    const { entry, gender, age, height, weight } = data.vitals;
    const criteria = vitalsStandards[entry] ? vitalsStandards[entry][gender] : undefined;
    let vitalsMessages = [];

    if (criteria) {
      if (age >= criteria.age.min && age <= criteria.age.max) {
        vitalsMessages.push({
          pass: true,
          text: `Age ${age} years is within required range (${criteria.age.min}-${criteria.age.max} years)`,
        });
      } else {
        vitalsMessages.push({
          pass: false,
          text: `Age ${age} is outside required range (${criteria.age.min}-${criteria.age.max} years)`,
        });
        overallEligible = false;
      }

      if (height >= criteria.minHeight) {
        vitalsMessages.push({
          pass: true,
          text: `Height ${height}cm meets minimum requirement (${criteria.minHeight}cm)`,
        });
      } else {
        vitalsMessages.push({
          pass: false,
          text: `Height ${height}cm below minimum requirement (${criteria.minHeight}cm)`,
        });
        overallEligible = false;
      }

      const idealWeight = getIdealWeight(criteria.weightChart, height, age, entry);
      if (idealWeight !== null) {
        const minW = idealWeight * 0.9;
        const maxW = idealWeight * 1.1;
        if (weight >= minW && weight <= maxW) {
          vitalsMessages.push({
            pass: true,
            text: `Weight ${weight}kg is within acceptable range (${minW.toFixed(1)}-${maxW.toFixed(1)}kg)`,
          });
        } else {
          vitalsMessages.push({
            pass: false,
            text: `Weight ${weight}kg is outside acceptable range (${minW.toFixed(1)}-${maxW.toFixed(1)}kg)`,
          });
          overallEligible = false;
        }
      }
    }

    resultsHTML += `
      <div class="bg-white rounded-lg border p-6 mb-6">
        <h3 class="text-xl font-semibold mb-4 text-gray-800">Physical Standards Assessment</h3>
        <div class="space-y-3">
          ${vitalsMessages.map(m => `
            <div class="flex items-start">
              ${m.pass ? checkIcon : crossIcon}
              <span class="text-gray-700">${m.text}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    // Vision Analysis
    if (data.vision) {
      const { entryType, serviceType, myopia, hypermetropia, colorVisionScore, hadLasik } = data.vision;
      const visionCrit = visionStandards[entryType][serviceType];
      let visionMessages = [];

      if (Math.abs(myopia) <= Math.abs(visionCrit.myopia) && hypermetropia <= visionCrit.hypermetropia) {
        visionMessages.push({
          pass: true,
          text: `Refractive error within limits for ${serviceType.toUpperCase()}`,
        });
      } else {
        visionMessages.push({
          pass: false,
          text: `Refractive error exceeds limits for ${serviceType.toUpperCase()}`,
        });
        overallEligible = false;
      }

      if (colorVisionScore >= 8) {
        visionMessages.push({
          pass: true,
          text: `Color vision score ${colorVisionScore}/11 meets CP-II standard`,
        });
      } else {
        visionMessages.push({
          pass: false,
          text: `Color vision score ${colorVisionScore}/11 may not meet CP-II standard`,
        });
        overallEligible = false;
      }

      resultsHTML += `
        <div class="bg-white rounded-lg border p-6 mb-6">
          <h3 class="text-xl font-semibold mb-4 text-gray-800">Vision Assessment</h3>
          <div class="space-y-3">
            ${visionMessages.map(m => `
              <div class="flex items-start">
                ${m.pass ? checkIcon : crossIcon}
                <span class="text-gray-700">${m.text}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    // Hearing Analysis
    if (data.hearing) {
      const heardAll = Object.values(data.hearing).every(v => v === true);
      resultsHTML += `
        <div class="bg-white rounded-lg border p-6 mb-6">
          <h3 class="text-xl font-semibold mb-4 text-gray-800">Hearing Assessment</h3>
          <div class="flex items-start">
            ${heardAll ? checkIcon : crossIcon}
            <span class="text-gray-700">${heardAll ? "Self-assessment hearing test completed successfully" : "Some frequencies not heard - professional audiometry recommended"}</span>
          </div>
        </div>
      `;
      if (!heardAll) overallEligible = false;
    }

    // Medical History Analysis
    if (data.medicalHistory && data.medicalHistory.length > 0) {
      const prConditions = data.medicalHistory.filter(c =>
        medicalChecklistData.flatMap(cat => cat.items).find(item => item.value === c && item.type === "PR")
      );
      const trConditions = data.medicalHistory.filter(c =>
        medicalChecklistData.flatMap(cat => cat.items).find(item => item.value === c && item.type === "TR")
      );

      resultsHTML += `
        <div class="bg-white rounded-lg border p-6 mb-6">
          <h3 class="text-xl font-semibold mb-4 text-gray-800">Medical History Assessment</h3>
          <div class="space-y-3">
      `;

      if (prConditions.length > 0) {
        resultsHTML += `
          <div class="flex items-start">
            ${crossIcon}
            <div>
              <span class="font-semibold text-red-700">Potential Permanent Rejection (PR) issues found:</span>
              <ul class="list-disc list-inside mt-1 text-gray-700">
                ${prConditions.map(c => `<li>${c}</li>`).join('')}
              </ul>
            </div>
          </div>
        `;
        overallEligible = false;
      }

      if (trConditions.length > 0) {
        resultsHTML += `
          <div class="flex items-start">
            ${infoIcon}
            <div>
              <span class="font-semibold text-yellow-700">Potential Temporary Rejection (TR) issues found:</span>
              <ul class="list-disc list-inside mt-1 text-gray-700">
                ${trConditions.map(c => `<li>${c}</li>`).join('')}
              </ul>
              <p class="text-sm mt-2 text-gray-600">These conditions are often treatable. Consult a doctor for evaluation and treatment.</p>
            </div>
          </div>
        `;
        overallEligible = false; // Still mark as not eligible until treated
      }

      if (prConditions.length === 0 && trConditions.length === 0) {
         resultsHTML += `
          <div class="flex items-start">
            ${checkIcon}
            <span class="text-gray-700">No significant medical history issues reported.</span>
          </div>
        `;
      }

      resultsHTML += `</div></div>`;
    }

    // Overall Summary
    resultsHTML = `
      <div class="p-6 rounded-lg ${overallEligible ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}">
        <h2 class="text-2xl font-bold ${overallEligible ? 'text-green-800' : 'text-red-800'} mb-3">
          ${overallEligible ? 'Likely Eligible for Medicals' : 'Potential Medical Ineligibility'}
        </h2>
        <p class="${overallEligible ? 'text-green-700' : 'text-red-700'}">
          ${overallEligible 
            ? 'Based on your self-assessment, you appear to meet the primary medical standards. This is not a guarantee, and a final decision rests with the official medical board.' 
            : 'Your self-assessment indicates one or more potential issues that may lead to medical rejection. Please review the details below and consult a qualified medical professional for an accurate diagnosis and advice.'}
        </p>
      </div>
    ` + resultsHTML;

    container.innerHTML = resultsHTML;
  }

  // --- INITIALIZATION ---
  populateMedicalChecklist();
  updateUI();
});
