// ==================== THEME TOGGLE ====================
const themeToggle = document.querySelectorAll('#themeToggle');
themeToggle.forEach(btn => {
    btn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        localStorage.setItem('theme', document.body.classList.contains('dark-theme') ? 'dark' : 'light');
    });
});
if(localStorage.getItem('theme') === 'dark') document.body.classList.add('dark-theme');

// ==================== RESOURCES ====================
let resources = JSON.parse(localStorage.getItem('resources')) || [
    {title: "Basic Arithmetic", description: "Learn addition, subtraction, multiplication, and division.", category: "Math"},
    {title: "Geometry Basics", description: "Understand shapes, angles, and measurements.", category: "Math"},
    {title: "Physics Fundamentals", description: "Learn motion, forces, and simple experiments.", category: "Science"},
    {title: "Chemistry Basics", description: "Introduction to atoms, elements, and reactions.", category: "Science"},
    {title: "English Grammar", description: "Master tenses, parts of speech, and sentence structure.", category: "Language"},
    {title: "Vocabulary Builder", description: "Learn new words and their usage in daily life.", category: "Language"},
    {title: "Study Skills", description: "Tips on time management, concentration, and note-taking.", category: "Self-Development"},
    {title: "Healthy Habits", description: "Learn habits for physical and mental well-being.", category: "Self-Development"}
];
localStorage.setItem('resources', JSON.stringify(resources));

const resourcesContainer = document.getElementById('resourcesContainer');
const searchResource = document.getElementById('searchResource');
const filterCategory = document.getElementById('filterCategory');

function renderResources(filter="", search=""){
    if(!resourcesContainer) return;
    resourcesContainer.innerHTML = '';
    resources.filter(r =>
        (!filter || r.category === filter) &&
        (!search || r.title.toLowerCase().includes(search.toLowerCase()))
    ).forEach((res) => {
        const div = document.createElement('div');
        div.className = 'card';
        div.innerHTML = `<h3>${res.title}</h3><p>${res.description}</p><small>${res.category}</small>`;
        resourcesContainer.appendChild(div);
    });
}

if(searchResource) searchResource.addEventListener('input', ()=> renderResources(filterCategory.value, searchResource.value));
if(filterCategory) filterCategory.addEventListener('change', ()=> renderResources(filterCategory.value, searchResource.value));

renderResources();

// ==================== QUIZ QUESTIONS ====================
let quizQuestions = {
    Math: [
        {question:"5 + 7 = ?", options:["12","10","14"], answer:"12"},
        {question:"9 - 3 = ?", options:["5","6","7"], answer:"6"},
        {question:"3 x 4 = ?", options:["12","7","14"], answer:"12"},
        {question:"16 ÷ 4 = ?", options:["3","4","5"], answer:"4"},
        {question:"7 + 8 = ?", options:["14","15","16"], answer:"15"},
        {question:"10 - 6 = ?", options:["5","4","3"], answer:"4"},
        {question:"2 x 9 = ?", options:["18","16","20"], answer:"18"},
        {question:"12 ÷ 3 = ?", options:["3","4","5"], answer:"4"},
        {question:"15 + 5 = ?", options:["19","20","21"], answer:"20"},
        {question:"9 - 7 = ?", options:["1","2","3"], answer:"2"}
    ],
    Science: [
        {question:"Water boils at?", options:["90°C","100°C","120°C"], answer:"100°C"},
        {question:"Earth revolves around?", options:["Moon","Sun","Mars"], answer:"Sun"},
        {question:"H2O is?", options:["Oxygen","Water","Hydrogen"], answer:"Water"},
        {question:"Force = ?", options:["Mass x Acceleration","Mass + Acceleration","Mass - Acceleration"], answer:"Mass x Acceleration"},
        {question:"Gravity pulls objects?", options:["Upwards","Downwards","Sideways"], answer:"Downwards"},
        {question:"Sun is a?", options:["Star","Planet","Moon"], answer:"Star"},
        {question:"Light travels fastest in?", options:["Air","Water","Vacuum"], answer:"Vacuum"},
        {question:"Plant makes food by?", options:["Photosynthesis","Respiration","Transpiration"], answer:"Photosynthesis"},
        {question:"Solid to gas is?", options:["Evaporation","Sublimation","Condensation"], answer:"Sublimation"},
        {question:"Human body needs?", options:["Oxygen","Nitrogen","Helium"], answer:"Oxygen"}
    ],
    Language: [
        {question:"Synonym of 'Happy'?", options:["Sad","Joyful","Angry"], answer:"Joyful"},
        {question:"Antonym of 'Fast'?", options:["Quick","Slow","Rapid"], answer:"Slow"},
        {question:"I ___ to school.", options:["go","went","gone"], answer:"go"},
        {question:"She ___ playing.", options:["is","are","am"], answer:"is"},
        {question:"Plural of 'Child'?", options:["Childs","Children","Childes"], answer:"Children"},
        {question:"He ___ a book.", options:["reads","read","reading"], answer:"reads"},
        {question:"Their car is ___", options:["red","redd","re"], answer:"red"},
        {question:"She sings ___", options:["beautiful","beautifully","beauty"], answer:"beautifully"},
        {question:"Past tense of 'Go'?", options:["Went","Go","Gone"], answer:"Went"},
        {question:"A sentence starts with?", options:["Capital letter","Small letter","Number"], answer:"Capital letter"}
    ],
    "Self-Development": [
        {question:"Best time to study?", options:["Night","Morning","Afternoon"], answer:"Morning"},
        {question:"Important habit?", options:["Procrastination","Time management","Distraction"], answer:"Time management"},
        {question:"Healthy mind needs?", options:["Sleep","TV","Video games"], answer:"Sleep"},
        {question:"Concentration improves by?", options:["Multitasking","Focus","Skipping"], answer:"Focus"},
        {question:"Notes should be?", options:["Messy","Organized","Random"], answer:"Organized"},
        {question:"Exercise helps?", options:["Brain","Body","Both"], answer:"Both"},
        {question:"Breaks during study?", options:["Yes","No","Sometimes"], answer:"Yes"},
        {question:"Goal setting is?", options:["Optional","Important","Waste"], answer:"Important"},
        {question:"Positive attitude?", options:["Yes","No","Sometimes"], answer:"Yes"},
        {question:"Plan study sessions?", options:["Daily","Never","Weekly"], answer:"Daily"}
    ]
};

// ==================== QUIZ LOGIC ====================
const subjectSelect = document.getElementById('subjectSelect');
const quizContainer = document.getElementById('quizContainer');
const submitQuiz = document.getElementById('submitQuiz');
const quizResult = document.getElementById('quizResult');

function renderQuiz(subject){
    if(!quizContainer || !subject || !quizQuestions[subject]) return;
    quizContainer.innerHTML='';
    quizQuestions[subject].forEach((q,i)=>{
        const div = document.createElement('div');
        div.className='card';
        div.innerHTML = `<h4>${q.question}</h4>`+
            q.options.map(o=>`<label><input type="radio" name="q${i}" value="${o}"> ${o}</label><br>`).join('');
        quizContainer.appendChild(div);
    });
}

if(subjectSelect) subjectSelect.addEventListener('change', ()=>{
    renderQuiz(subjectSelect.value);
    quizResult.innerHTML='';
});

if(submitQuiz){
    submitQuiz.addEventListener('click', ()=>{
        const subject = subjectSelect.value;
        if(!subject) { alert("Select a subject!"); return; }
        let score=0;
        quizQuestions[subject].forEach((q,i)=>{
            const selected=document.querySelector(`input[name="q${i}"]:checked`);
            if(selected && selected.value===q.answer) score++;
        });
        quizResult.innerHTML=`<h3>Score: ${score} / ${quizQuestions[subject].length}</h3>`;
    });
}