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
    document.getElementById('builderGame').style.display = 'none';
    document.getElementById('matchingGame').style.display = 'none';
    document.getElementById('simulatorGame').style.display = 'none';
    
    connectingFrom = null;
    selectedNode = null;
    isDragging = false;
    
    if (simAnimationId) {
        stopSimulation();
    }
}

function startQuiz() {
    document.getElementById('mainMenu').style.display = 'none';
    document.getElementById('quizGame').style.display = 'block';
    gameState.currentQuizIndex = 0;
    showQuestion();
}

function startBuilder() {
    document.getElementById('mainMenu').style.display = 'none';
    document.getElementById('quizGame').style.display = 'none';
    document.getElementById('matchingGame').style.display = 'none';
    document.getElementById('simulatorGame').style.display = 'none';
    document.getElementById('builderGame').style.display = 'block';
    initBuilder();
}

function startMatching() {
    document.getElementById('mainMenu').style.display = 'none';
    document.getElementById('quizGame').style.display = 'none';
    document.getElementById('builderGame').style.display = 'none';
    document.getElementById('simulatorGame').style.display = 'none';
    document.getElementById('matchingGame').style.display = 'block';
    initMatching();
}

function startSimulator() {
    document.getElementById('mainMenu').style.display = 'none';
    document.getElementById('quizGame').style.display = 'none';
    document.getElementById('builderGame').style.display = 'none';
    document.getElementById('matchingGame').style.display = 'none';
    document.getElementById('simulatorGame').style.display = 'block';
    initSimulator();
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

let builderNodes = [];
let builderConnections = [];
let builderCanvas, builderCtx;
let selectedNode = null;
let connectingFrom = null;
let isDragging = false;
let builderListenersAdded = false;

function initBuilder() {
    builderNodes = [];
    builderConnections = [];
    connectingFrom = null;
    selectedNode = null;
    isDragging = false;
    
    builderCanvas = document.getElementById('builderCanvas');
    builderCtx = builderCanvas.getContext('2d');
    builderCanvas.style.cursor = 'crosshair';
    document.getElementById('builderFeedback').innerHTML = '';
    
    if (!builderListenersAdded) {
        builderCanvas.addEventListener('mousedown', handleBuilderMouseDown);
        builderCanvas.addEventListener('mousemove', handleBuilderMouseMove);
        builderCanvas.addEventListener('mouseup', handleBuilderMouseUp);
        builderListenersAdded = true;
    }
    
    drawBuilder();
}

function handleBuilderMouseDown(e) {
    const rect = builderCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const clickedNode = builderNodes.find(node => 
        Math.sqrt((x - node.x) ** 2 + (y - node.y) ** 2) < 20
    );
    
    if (clickedNode) {
        if (e.shiftKey) {
            if (connectingFrom && connectingFrom !== clickedNode) {
                const exists = builderConnections.some(c => 
                    (c.from === connectingFrom && c.to === clickedNode) ||
                    (c.from === clickedNode && c.to === connectingFrom)
                );
                
                if (!exists) {
                    builderConnections.push({ from: connectingFrom, to: clickedNode });
                }
                connectingFrom = null;
                drawBuilder();
            } else {
                connectingFrom = clickedNode;
                drawBuilder();
            }
        } else {
            selectedNode = clickedNode;
            isDragging = true;
            builderCanvas.style.cursor = 'grabbing';
        }
    }
}

function handleBuilderMouseMove(e) {
    if (isDragging && selectedNode) {
        const rect = builderCanvas.getBoundingClientRect();
        const x = Math.max(20, Math.min(e.clientX - rect.left, builderCanvas.width - 20));
        const y = Math.max(20, Math.min(e.clientY - rect.top, builderCanvas.height - 20));
        
        selectedNode.x = x;
        selectedNode.y = y;
        drawBuilder();
    }
}

function handleBuilderMouseUp(e) {
    if (isDragging) {
        isDragging = false;
        selectedNode = null;
        builderCanvas.style.cursor = 'crosshair';
        drawBuilder();
    }
}

function addNode() {
    const x = 100 + Math.random() * 500;
    const y = 100 + Math.random() * 300;
    builderNodes.push({ x, y, id: builderNodes.length + 1 });
    drawBuilder();
}

function clearBuilder() {
    builderNodes = [];
    builderConnections = [];
    connectingFrom = null;
    selectedNode = null;
    isDragging = false;
    builderCanvas.style.cursor = 'crosshair';
    document.getElementById('builderFeedback').innerHTML = '';
    drawBuilder();
}

function drawBuilder() {
    builderCtx.clearRect(0, 0, builderCanvas.width, builderCanvas.height);
    
    builderCtx.strokeStyle = '#00ff88';
    builderCtx.lineWidth = 2;
    builderConnections.forEach(conn => {
        builderCtx.beginPath();
        builderCtx.moveTo(conn.from.x, conn.from.y);
        builderCtx.lineTo(conn.to.x, conn.to.y);
        builderCtx.stroke();
    });
    
    builderNodes.forEach(node => {
        builderCtx.fillStyle = '#0088ff';
        builderCtx.beginPath();
        builderCtx.arc(node.x, node.y, 20, 0, Math.PI * 2);
        builderCtx.fill();
        builderCtx.strokeStyle = '#00ff88';
        builderCtx.lineWidth = 2;
        builderCtx.stroke();
        
        builderCtx.fillStyle = 'white';
        builderCtx.font = 'bold 14px Arial';
        builderCtx.textAlign = 'center';
        builderCtx.textBaseline = 'middle';
        builderCtx.fillText(node.id, node.x, node.y);
    });
    
    if (connectingFrom) {
        builderCtx.strokeStyle = '#ff0088';
        builderCtx.lineWidth = 4;
        builderCtx.beginPath();
        builderCtx.arc(connectingFrom.x, connectingFrom.y, 25, 0, Math.PI * 2);
        builderCtx.stroke();
    }
}

function checkTopology() {
    const selectedType = document.getElementById('topologyType').value;
    if (!selectedType) {
        document.getElementById('builderFeedback').innerHTML = 
            '<span style="color: #ff0088">Please select a topology type first!</span>';
        return;
    }
    
    if (builderNodes.length < 3) {
        document.getElementById('builderFeedback').innerHTML = 
            '<span style="color: #ff0088">Add at least 3 nodes to create a topology!</span>';
        return;
    }
    
    let isCorrect = false;
    let feedback = '';
    
    if (selectedType === 'star') {
        const centralNode = builderNodes.find(node => {
            const connections = builderConnections.filter(c => c.from === node || c.to === node);
            return connections.length === builderNodes.length - 1;
        });
        isCorrect = centralNode !== undefined;
        feedback = isCorrect ? 
            'Perfect! You created a Star topology with a central hub.' :
            'Not quite. In a Star topology, one central node connects to all others.';
    } else if (selectedType === 'ring') {
        const allHaveTwoConnections = builderNodes.every(node => {
            const connections = builderConnections.filter(c => c.from === node || c.to === node);
            return connections.length === 2;
        });
        isCorrect = allHaveTwoConnections && builderConnections.length === builderNodes.length;
        feedback = isCorrect ? 
            'Excellent! You created a Ring topology where each node connects to exactly two others.' :
            'Not quite. In a Ring topology, each node connects to exactly two neighbors forming a circle.';
    } else if (selectedType === 'bus') {
        const hasBackbone = builderNodes.some(node => {
            const connections = builderConnections.filter(c => c.from === node || c.to === node);
            return connections.length >= builderNodes.length - 1;
        });
        isCorrect = hasBackbone;
        feedback = isCorrect ? 
            'Great! You created a Bus topology with a main backbone.' :
            'Not quite. In a Bus topology, all nodes connect to a single main line (backbone).';
    } else if (selectedType === 'mesh') {
        const expectedConnections = (builderNodes.length * (builderNodes.length - 1)) / 2;
        isCorrect = builderConnections.length >= expectedConnections * 0.7;
        feedback = isCorrect ? 
            'Well done! You created a Mesh topology with multiple interconnections.' :
            'Not quite. In a Mesh topology, nodes have multiple connections to other nodes.';
    }
    
    const color = isCorrect ? '#00ff88' : '#ff0088';
    document.getElementById('builderFeedback').innerHTML = 
        `<span style="color: ${color}">${feedback}</span>`;
    
    if (isCorrect) {
        addScore(100);
    }
}

let matchingPairs = [];
let selectedTopology = null;
let selectedCharacteristic = null;
let matchedPairs = [];

const topologyCharacteristics = [
    { topology: 'Star', characteristic: 'Central hub connects all devices' },
    { topology: 'Ring', characteristic: 'Each device connects to two neighbors' },
    { topology: 'Bus', characteristic: 'All devices share a single cable' },
    { topology: 'Mesh', characteristic: 'Multiple paths between devices' },
    { topology: 'Tree', characteristic: 'Hierarchical branching structure' },
    { topology: 'Hybrid', characteristic: 'Combination of multiple topologies' }
];

function initMatching() {
    matchingPairs = [...topologyCharacteristics].sort(() => Math.random() - 0.5);
    const shuffledCharacteristics = matchingPairs.map(p => p.characteristic).sort(() => Math.random() - 0.5);
    
    let html = '<div class="ntg-match-column">';
    html += '<h3 style="color: #00ff88; text-align: center;">Topologies</h3>';
    matchingPairs.forEach((pair, i) => {
        html += `<div class="ntg-match-item" data-type="topology" data-value="${pair.topology}" onclick="selectMatch(this, 'topology')">${pair.topology}</div>`;
    });
    html += '</div>';
    
    html += '<div class="ntg-match-column">';
    html += '<h3 style="color: #0088ff; text-align: center;">Characteristics</h3>';
    shuffledCharacteristics.forEach((char, i) => {
        html += `<div class="ntg-match-item" data-type="characteristic" data-value="${char}" onclick="selectMatch(this, 'characteristic')">${char}</div>`;
    });
    html += '</div>';
    
    document.getElementById('matchingContent').innerHTML = html;
    document.getElementById('matchingFeedback').innerHTML = '';
    document.getElementById('checkMatchBtn').style.display = 'inline-block';
    matchedPairs = [];
    selectedTopology = null;
    selectedCharacteristic = null;
}

function selectMatch(element, type) {
    if (type === 'topology') {
        if (selectedTopology) {
            selectedTopology.classList.remove('selected');
        }
        selectedTopology = element;
        element.classList.add('selected');
    } else {
        if (selectedCharacteristic) {
            selectedCharacteristic.classList.remove('selected');
        }
        selectedCharacteristic = element;
        element.classList.add('selected');
    }
    
    if (selectedTopology && selectedCharacteristic) {
        matchedPairs.push({
            topology: selectedTopology.dataset.value,
            characteristic: selectedCharacteristic.dataset.value
        });
        
        selectedTopology.style.opacity = '0.5';
        selectedCharacteristic.style.opacity = '0.5';
        selectedTopology.onclick = null;
        selectedCharacteristic.onclick = null;
        
        selectedTopology.classList.remove('selected');
        selectedCharacteristic.classList.remove('selected');
        selectedTopology = null;
        selectedCharacteristic = null;
    }
}

function checkMatches() {
    let correct = 0;
    
    matchedPairs.forEach(pair => {
        const isCorrect = topologyCharacteristics.some(tc => 
            tc.topology === pair.topology && tc.characteristic === pair.characteristic
        );
        
        if (isCorrect) {
            correct++;
        }
        
        const topologyEl = document.querySelector(`[data-type="topology"][data-value="${pair.topology}"]`);
        const charEl = document.querySelector(`[data-type="characteristic"][data-value="${pair.characteristic}"]`);
        
        if (topologyEl && charEl) {
            if (isCorrect) {
                topologyEl.classList.add('correct');
                charEl.classList.add('correct');
            } else {
                topologyEl.classList.add('incorrect');
                charEl.classList.add('incorrect');
            }
        }
    });
    
    const percentage = (correct / matchingPairs.length) * 100;
    const color = percentage >= 50 ? '#00ff88' : '#ff0088';
    
    document.getElementById('matchingFeedback').innerHTML = 
        `<span style="color: ${color}">You matched ${correct} out of ${matchingPairs.length} correctly! (${percentage.toFixed(0)}%)</span>`;
    
    if (percentage >= 50) {
        addScore(correct * 30);
    }
    
    document.getElementById('checkMatchBtn').style.display = 'none';
}

let simCanvas, simCtx;
let simNodes = [];
let simConnections = [];
let simAnimationId = null;
let dataPacket = { x: 0, y: 0, targetIndex: 0, active: false };

function initSimulator() {
    simCanvas = document.getElementById('simulatorCanvas');
    simCtx = simCanvas.getContext('2d');
    loadSimTopology();
}

function loadSimTopology() {
    const type = document.getElementById('simTopology').value;
    simNodes = [];
    simConnections = [];
    stopSimulation();
    
    const centerX = simCanvas.width / 2;
    const centerY = simCanvas.height / 2;
    const radius = 150;
    const nodeCount = 6;
    
    if (type === 'star') {
        simNodes.push({ x: centerX, y: centerY, id: 'Hub' });
        for (let i = 0; i < nodeCount; i++) {
            const angle = (i / nodeCount) * Math.PI * 2;
            simNodes.push({
                x: centerX + Math.cos(angle) * radius,
                y: centerY + Math.sin(angle) * radius,
                id: i + 1
            });
            simConnections.push({ from: 0, to: i + 1 });
        }
    } else if (type === 'ring') {
        for (let i = 0; i < nodeCount; i++) {
            const angle = (i / nodeCount) * Math.PI * 2 - Math.PI / 2;
            simNodes.push({
                x: centerX + Math.cos(angle) * radius,
                y: centerY + Math.sin(angle) * radius,
                id: i + 1
            });
            simConnections.push({ from: i, to: (i + 1) % nodeCount });
        }
    } else if (type === 'bus') {
        const startX = 100;
        const spacing = 100;
        for (let i = 0; i < nodeCount; i++) {
            simNodes.push({ x: startX + i * spacing, y: centerY, id: i + 1 });
            if (i > 0) {
                simConnections.push({ from: i - 1, to: i });
            }
        }
    } else if (type === 'mesh') {
        for (let i = 0; i < 5; i++) {
            const angle = (i / 5) * Math.PI * 2 - Math.PI / 2;
            simNodes.push({
                x: centerX + Math.cos(angle) * radius,
                y: centerY + Math.sin(angle) * radius,
                id: i + 1
            });
        }
        for (let i = 0; i < simNodes.length; i++) {
            for (let j = i + 1; j < simNodes.length; j++) {
                simConnections.push({ from: i, to: j });
            }
        }
    }
    
    drawSimulator();
}

function drawSimulator() {
    simCtx.clearRect(0, 0, simCanvas.width, simCanvas.height);
    
    simCtx.strokeStyle = '#00ff88';
    simCtx.lineWidth = 2;
    simConnections.forEach(conn => {
        const from = simNodes[conn.from];
        const to = simNodes[conn.to];
        simCtx.beginPath();
        simCtx.moveTo(from.x, from.y);
        simCtx.lineTo(to.x, to.y);
        simCtx.stroke();
    });
    
    simNodes.forEach((node, index) => {
        const isHub = node.id === 'Hub';
        simCtx.fillStyle = isHub ? '#ff0088' : '#0088ff';
        simCtx.beginPath();
        simCtx.arc(node.x, node.y, isHub ? 30 : 25, 0, Math.PI * 2);
        simCtx.fill();
        simCtx.strokeStyle = '#00ff88';
        simCtx.lineWidth = 2;
        simCtx.stroke();
        
        simCtx.fillStyle = 'white';
        simCtx.font = isHub ? 'bold 11px Arial' : 'bold 12px Arial';
        simCtx.textAlign = 'center';
        simCtx.textBaseline = 'middle';
        simCtx.fillText(node.id, node.x, node.y);
    });
    
    if (dataPacket.active) {
        simCtx.fillStyle = '#ff0088';
        simCtx.beginPath();
        simCtx.arc(dataPacket.x, dataPacket.y, 10, 0, Math.PI * 2);
        simCtx.fill();
        simCtx.strokeStyle = '#fff';
        simCtx.lineWidth = 2;
        simCtx.stroke();
    }
}

function startSimulation() {
    if (simAnimationId) return;
    
    dataPacket.active = true;
    dataPacket.targetIndex = 0;
    dataPacket.x = simNodes[0].x;
    dataPacket.y = simNodes[0].y;
    
    animateDataFlow();
}

function stopSimulation() {
    if (simAnimationId) {
        cancelAnimationFrame(simAnimationId);
        simAnimationId = null;
    }
    dataPacket.active = false;
    drawSimulator();
}

function animateDataFlow() {
    const speed = 3;
    const target = simNodes[dataPacket.targetIndex];
    
    const dx = target.x - dataPacket.x;
    const dy = target.y - dataPacket.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    if (distance < speed) {
        dataPacket.targetIndex = (dataPacket.targetIndex + 1) % simNodes.length;
    } else {
        dataPacket.x += (dx / distance) * speed;
        dataPacket.y += (dy / distance) * speed;
    }
    
    drawSimulator();
    simAnimationId = requestAnimationFrame(animateDataFlow);
}
