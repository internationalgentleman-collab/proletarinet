let gameState = { 
    score: 0, 
    level: 1, 
    currentQuizIndex: 0 
};

const quizQuestions = [
    {
        question: "What is the main difference between physical and logical network topologies?",
        options: [
            "Physical shows device locations, logical shows data flow",
            "Physical is for wireless, logical is for wired networks", 
            "Physical is older, logical is newer technology",
            "There is no significant difference"
        ],
        correct: 0,
        explanation: "Physical topology shows how devices are physically connected, while logical topology shows how data flows through the network."
    },
    {
        question: "Which topology involves a direct connection between exactly two devices?",
        options: ["Ring", "Bus", "Point-to-Point", "Mesh"],
        correct: 2,
        explanation: "Point-to-point topology is the simplest form with a direct connection between two devices."
    },
    {
        question: "In a ring topology, what happens if one node fails?",
        options: [
            "Nothing, the network continues normally",
            "Only that node loses connectivity", 
            "It can disrupt the entire network",
            "The ring automatically repairs itself"
        ],
        correct: 2,
        explanation: "In a ring topology, one node failure can disrupt the entire network because data travels in a circular path."
    },
    {
        question: "Which topology is most commonly used in modern networks?",
        options: ["Ring", "Bus", "Star", "Point-to-Point"],
        correct: 2,
        explanation: "Star topology is most common today, where devices connect to a central switch or hub."
    },
    {
        question: "What does FDDI stand for and what topology does it use?",
        options: [
            "Fast Data Distribution Interface using bus topology",
            "Fiber Distributed Data Interface using dual ring topology",
            "Flexible Device Data Interface using star topology", 
            "Fixed Distribution Data Interface using mesh topology"
        ],
        correct: 1,
        explanation: "FDDI (Fiber Distributed Data Interface) uses a dual ring structure for redundancy over fiber optic cables."
    },
    {
        question: "What is the main advantage of a mesh topology?",
        options: [
            "Lowest cost to implement",
            "Easiest to set up and maintain",
            "High redundancy and reliability",
            "Uses the least amount of cabling"
        ],
        correct: 2,
        explanation: "Mesh topology provides multiple paths between devices, offering high redundancy and reliability."
    },
    {
        question: "In a bus topology, all devices share which component?",
        options: [
            "A central hub",
            "A single communication line",
            "A ring connection",
            "Individual point-to-point links"
        ],
        correct: 1,
        explanation: "Bus topology uses a single main cable (backbone) that all devices connect to."
    },
    {
        question: "What is a major disadvantage of star topology?",
        options: [
            "Difficult to add new devices",
            "Single point of failure at the central device",
            "Cannot support multiple protocols",
            "Very slow data transmission"
        ],
        correct: 1,
        explanation: "If the central hub or switch fails in a star topology, the entire network goes down."
    },
    {
        question: "Which topology is best suited for small, temporary networks?",
        options: ["Mesh", "Tree", "Point-to-Point", "Ring"],
        correct: 2,
        explanation: "Point-to-point topology is simple and ideal for small, temporary connections between two devices."
    },
    {
        question: "What is a hybrid topology?",
        options: [
            "A topology that only uses wireless connections",
            "A combination of two or more different topologies",
            "A topology designed for mobile devices",
            "A temporary network configuration"
        ],
        correct: 1,
        explanation: "Hybrid topology combines elements from different topologies to meet specific network requirements."
    },
    {
        question: "In which topology does data travel in only one direction around the network?",
        options: ["Star", "Bus", "Unidirectional Ring", "Mesh"],
        correct: 2,
        explanation: "In a unidirectional ring topology, data travels in one direction from device to device."
    },
    {
        question: "What is the main benefit of a tree topology?",
        options: [
            "No central point of failure",
            "Hierarchical structure for large networks",
            "Lowest equipment cost",
            "Fastest data transmission"
        ],
        correct: 1,
        explanation: "Tree topology provides a hierarchical structure, making it scalable and suitable for large networks."
    },
    {
        question: "Which topology requires terminators at both ends?",
        options: ["Star", "Ring", "Bus", "Mesh"],
        correct: 2,
        explanation: "Bus topology requires terminators at both ends of the main cable to prevent signal reflection."
    },
    {
        question: "What makes a full mesh topology expensive to implement?",
        options: [
            "High power consumption",
            "Large number of connections required",
            "Special software requirements",
            "Limited vendor support"
        ],
        correct: 1,
        explanation: "Full mesh topology requires each device to connect to every other device, resulting in many connections and high cabling costs."
    },
    {
        question: "Which topology is most commonly used in Ethernet LANs?",
        options: [
            "Physical ring, logical bus",
            "Physical bus, logical star",
            "Physical star, logical bus",
            "Physical mesh, logical ring"
        ],
        correct: 2,
        explanation: "Modern Ethernet LANs typically use a physical star topology (connected to switches) but operate as a logical bus."
    }
];

function updateScore() {
    document.getElementById('totalScore').textContent = gameState.score;
    document.getElementById('currentLevel').textContent = gameState.level;
}

function addScore(points) {
    gameState.score += points;
    gameState.level = Math.floor(gameState.score / 100) + 1;
    updateScore();
}

function showMainMenu() {
    document.getElementById('mainMenu').style.display = 'block';
    document.getElementById('quizGame').style.display = 'none';
}

function startQuiz() {
    document.getElementById('mainMenu').style.display = 'none';
    document.getElementById('quizGame').style.display = 'block';
    gameState.currentQuizIndex = 0;
    showQuestion();
}

function startBuilder() {
    alert('Topology Builder coming soon! Try the Quiz Challenge for now.');
}

function startMatching() {
    alert('Matching Game coming soon! Try the Quiz Challenge for now.');
}

function startSimulator() {
    alert('Flow Simulator coming soon! Try the Quiz Challenge for now.');
}

function showQuestion() {
    if (gameState.currentQuizIndex >= quizQuestions.length) {
        const finalMessage = `Quiz completed! Excellent work!\n\nFinal Score: ${gameState.score}\nFinal Level: ${gameState.level}\n\nYou answered ${quizQuestions.length} questions!`;
        alert(finalMessage);
        showMainMenu();
        return;
    }

    const question = quizQuestions[gameState.currentQuizIndex];
    document.getElementById('questionText').textContent = `Question ${gameState.currentQuizIndex + 1} of ${quizQuestions.length}: ${question.question}`;
    
    const optionsHtml = question.options.map((option, index) => 
        `<div class="ntg-option" onclick="selectAnswer(${index})">` +
        String.fromCharCode(65 + index) + ') ' + option + '</div>'
    ).join('');
    
    document.getElementById('options').innerHTML = optionsHtml;
    document.getElementById('feedback').innerHTML = '';
    document.getElementById('nextBtn').style.display = 'none';
}

function selectAnswer(selectedIndex) {
    const question = quizQuestions[gameState.currentQuizIndex];
    const options = document.querySelectorAll('.ntg-option');
    
    options.forEach(option => option.onclick = null);
    
    options[question.correct].classList.add('correct');
    if (selectedIndex !== question.correct) {
        options[selectedIndex].classList.add('incorrect');
    }
    
    const isCorrect = selectedIndex === question.correct;
    const feedbackText = isCorrect ? '✓ Correct! ' : '✗ Incorrect. ';
    const feedbackColor = isCorrect ? '#00ff88' : '#ff0088';
    
    document.getElementById('feedback').innerHTML = 
        `<span style="color: ${feedbackColor}">${feedbackText}${question.explanation}</span>`;
    
    if (isCorrect) {
        addScore(50);
    }
    
    document.getElementById('nextBtn').style.display = 'inline-block';
}

function nextQuestion() {
    gameState.currentQuizIndex++;
    showQuestion();
}

updateScore();
