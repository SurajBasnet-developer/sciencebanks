let questionData = {};
let currentSet = null;
let answerVisibility = {};

// Fetch data from public folder
async function loadData() {
    try {
        const response = await fetch('/data.json');
        questionData = await response.json();
        init();
    } catch (error) {
        console.error('Error loading data:', error);
        document.getElementById('app').innerHTML = '<p style="color: red; text-align: center; margin-top: 50px;">Error loading questions data.</p>';
    }
}

// Initialize
function init() {
    renderApp();
    renderSets();
}

// Render App Structure
function renderApp() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <style>
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }

            body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                min-height: 100vh;
                padding: 20px;
            }

            .container {
                max-width: 1200px;
                margin: 0 auto;
            }

            header {
                text-align: center;
                color: white;
                margin-bottom: 40px;
            }

            header h1 {
                font-size: 48px;
                margin-bottom: 10px;
            }

            header p {
                font-size: 18px;
                opacity: 0.9;
            }

            .creator {
                font-size: 12px;
                margin-top: 10px;
                opacity: 0.8;
            }

            .sets-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 20px;
                margin-bottom: 40px;
            }

            .set-card {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                padding: 30px;
                border-radius: 12px;
                cursor: pointer;
                text-align: center;
                transition: all 0.3s ease;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
                border: none;
                font-size: 16px;
            }

            .set-card:hover {
                transform: translateY(-10px);
                box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
            }

            .set-card h2 {
                font-size: 40px;
                margin-bottom: 10px;
            }

            .set-card p {
                opacity: 0.9;
                font-size: 14px;
            }

            .questions-container {
                display: none;
            }

            .questions-container.active {
                display: block;
            }

            .back-controls {
                background: white;
                padding: 20px;
                border-radius: 12px;
                margin-bottom: 20px;
                display: flex;
                justify-content: space-between;
                align-items: center;
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
            }

            .back-btn, .view-all-btn {
                padding: 10px 20px;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 600;
                transition: all 0.3s ease;
                font-size: 14px;
            }

            .back-btn {
                background: #ddd;
                color: #333;
            }

            .back-btn:hover {
                background: #ccc;
            }

            .view-all-btn {
                background: #667eea;
                color: white;
            }

            .view-all-btn:hover {
                background: #764ba2;
            }

            .current-set-title {
                color: #667eea;
                font-size: 28px;
                font-weight: 600;
            }

            .question-card {
                background: white;
                border-radius: 12px;
                margin-bottom: 20px;
                overflow: hidden;
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
                transition: all 0.3s ease;
            }

            .question-card:hover {
                box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
            }

            .question-header {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                padding: 20px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                cursor: pointer;
                user-select: none;
            }

            .question-number {
                background: white;
                color: #667eea;
                width: 45px;
                height: 45px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-weight: bold;
                font-size: 18px;
                margin-right: 15px;
                flex-shrink: 0;
            }

            .question-text {
                flex-grow: 1;
                font-size: 16px;
                font-weight: 600;
            }

            .eye-icon {
                font-size: 20px;
                cursor: pointer;
                margin-left: 15px;
            }

            .answer-content {
                display: none;
                background: #f8f9ff;
                padding: 20px;
                border-top: 4px solid #667eea;
                color: #333;
                line-height: 1.6;
            }

            .answer-content.active {
                display: block;
            }

            .footer {
                text-align: center;
                color: white;
                margin-top: 40px;
                opacity: 0.8;
                font-size: 14px;
            }

            .sets-section {
                display: block;
            }

            .sets-section.hidden {
                display: none;
            }

            @media (max-width: 768px) {
                .sets-grid {
                    grid-template-columns: repeat(2, 1fr);
                }

                header h1 {
                    font-size: 32px;
                }

                .back-controls {
                    flex-direction: column;
                    gap: 15px;
                }

                .back-btn, .view-all-btn {
                    width: 100%;
                }
            }
        </style>
        
        <div class="container">
            <header>
                <h1>📚 Science Question Bank</h1>
                <p id="totalInfo">Loading...</p>
                <p class="creator">Created by Suraj Basnet</p>
            </header>

            <div class="sets-section" id="setsSection">
                <div class="sets-grid" id="setsGrid"></div>
            </div>

            <div class="questions-container" id="questionsContainer">
                <div class="back-controls">
                    <button class="back-btn" id="backBtn">← Back to Sets</button>
                    <h2 class="current-set-title" id="setTitle">Set 1</h2>
                    <button class="view-all-btn" id="viewAllBtn">👁️ View All Answers</button>
                </div>
                <div id="questionsContent"></div>
            </div>

            <div class="footer">
                <p>Science Question Bank © Created by Suraj Basnet</p>
            </div>
        </div>
    `;

    // Add event listeners
    document.getElementById('backBtn').addEventListener('click', goBack);
    document.getElementById('viewAllBtn').addEventListener('click', toggleAllAnswers);
}

// Render Sets
function renderSets() {
    const grid = document.getElementById('setsGrid');
    grid.innerHTML = '';
    
    let totalQuestions = 0;
    Object.keys(questionData).forEach((setKey) => {
        totalQuestions += questionData[setKey].length;
        const setNum = setKey.replace('set', '');
        const qCount = questionData[setKey].length;
        const btn = document.createElement('button');
        btn.className = 'set-card';
        btn.innerHTML = `<h2>Set ${setNum}</h2><p>${qCount} Question${qCount !== 1 ? 's' : ''}</p>`;
        btn.onclick = () => viewSet(setKey);
        grid.appendChild(btn);
    });
    
    document.getElementById('totalInfo').textContent = `${totalQuestions} Questions Across ${Object.keys(questionData).length} Sets`;
}

// View Set
function viewSet(setKey) {
    currentSet = setKey;
    answerVisibility = {};
    
    document.getElementById('setsSection').classList.add('hidden');
    document.getElementById('questionsContainer').classList.add('active');
    document.getElementById('setTitle').textContent = `Set ${setKey.replace('set', '')}`;
    
    renderQuestions();
}

// Render Questions
function renderQuestions() {
    const content = document.getElementById('questionsContent');
    content.innerHTML = '';
    
    questionData[currentSet].forEach((item) => {
        const card = document.createElement('div');
        card.className = 'question-card';
        
        const header = document.createElement('div');
        header.className = 'question-header';
        header.onclick = () => toggleAnswer(item.id);
        
        const qNumber = document.createElement('div');
        qNumber.className = 'question-number';
        qNumber.textContent = item.id;
        
        const qText = document.createElement('div');
        qText.className = 'question-text';
        qText.textContent = item.q;
        
        const eyeIcon = document.createElement('div');
        eyeIcon.className = 'eye-icon';
        eyeIcon.textContent = answerVisibility[item.id] ? '👁️' : '👁';
        eyeIcon.onclick = (e) => {
            e.stopPropagation();
            toggleAnswer(item.id);
        };
        
        header.appendChild(qNumber);
        header.appendChild(qText);
        header.appendChild(eyeIcon);
        
        const answerDiv = document.createElement('div');
        answerDiv.id = `answer-${item.id}`;
        answerDiv.className = `answer-content ${answerVisibility[item.id] ? 'active' : ''}`;
        answerDiv.textContent = item.a;
        
        card.appendChild(header);
        card.appendChild(answerDiv);
        content.appendChild(card);
    });
}

// Toggle Answer
function toggleAnswer(id) {
    answerVisibility[id] = !answerVisibility[id];
    renderQuestions();
}

// Toggle All Answers
function toggleAllAnswers() {
    const allVisible = questionData[currentSet].every(item => answerVisibility[item.id]);
    questionData[currentSet].forEach(item => {
        answerVisibility[item.id] = !allVisible;
    });
    renderQuestions();
}

// Go Back
function goBack() {
    currentSet = null;
    document.getElementById('questionsContainer').classList.remove('active');
    document.getElementById('setsSection').classList.remove('hidden');
}

// Start
loadData();