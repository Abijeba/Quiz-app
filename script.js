const quizData = [
    {
      question: '1.Which of the following is NOT an example of Intellectual Property rights?',
      options: ['Patent' , 'Trademark' , 'Password' , 'Industrial Design'],
      answer: 'Password',
    },
    {
      question: '2.Computerized railway reservation system is an example of',
      options: ['Offline application', 'Online application', 'Both a and b', 'None of the above'],
      answer: 'Online application',
    },
    {
      question: '3.While you are using Internet, you must be aware of____',
      options: ['how to conduct ourselves', 'how best to relate with others', 'what ethics, morals & values to maintain', 'all of these'],
      answer: 'all of these',
    },
    {
      question: '4.Using the material without the permission of the owner or creator is called _____',
      options: ['Law Violation', 'Copyright Violation', 'Cyber Law Violation', 'None of these'],
      answer: 'Cyber Law Violation',
    },
    {
      question: '5.______ implies repeatedly targeting someone with intentions to hurt or embrass ',
      options: [
        'Cybercrime',
        'Cyberbullying',
        'Plagiarism',
        'Intellectual Property Rights',
      ],
      answer: 'Cyberbullying',
    },
    {
      question: '6.Which of the following is a valid file extension for Notepad file',
      options: ['.jpg', '.doc', '.text (POST) starts', '. txt'],
      answer: '. txt',
    },
    {
      question: '7.Which of the following is NOT a windows application?',
      options: [
        'Notepad',
        'Calculator',
        'Wordpad',
        'Tweetbot',
      ],
      answer: 'Tweetbot',
    },
    {
      question: '8.Which one of the following shortcut keys is used to paste a file?',
      options: ['Ctrl + c', 'Ctrl + p', 'Ctrl + v', 'Ctrl + x'],
      answer: 'Ctrl + p',
    },
    {
      question: '9.Which option is not required to keep a device cool?',
      options: [
        'Keep the device unplugged when in use.',
        'Do not cover a laptop with a blanket.',
        'Make sure the computers CPU fan is working.', 
        'Avoid leaving the device in the sun.',
      ],
      answer: 'Keep the device unplugged when in use.',
    },
    {
      question: '10.Which of the following trap small children into inappropriate relations?',
      options: ['Online predators', 'Worms', 'Trojan Horse', 'Anti-Virus'],
      answer: 'Online predators',
    },
  ];
  
  const quizContainer = document.getElementById('quiz');
  const resultContainer = document.getElementById('result');
  const submitButton = document.getElementById('submit');
  const retryButton = document.getElementById('retry');
  const showAnswerButton = document.getElementById('showAnswer');
  
  let currentQuestion = 0;
  let score = 0;
  let incorrectAnswers = [];
  
  function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
  }
  
  function displayQuestion() {
    const questionData = quizData[currentQuestion];
  
    const questionElement = document.createElement('div');
    questionElement.className = 'question';
    questionElement.innerHTML = questionData.question;
  
    const optionsElement = document.createElement('div');
    optionsElement.className = 'options';
  
    const shuffledOptions = [...questionData.options];
    shuffleArray(shuffledOptions);
  
    for (let i = 0; i < shuffledOptions.length; i++) {
      const option = document.createElement('label');
      option.className = 'option';
  
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'quiz';
      radio.value = shuffledOptions[i];
  
      const optionText = document.createTextNode(shuffledOptions[i]);
  
      option.appendChild(radio);
      option.appendChild(optionText);
      optionsElement.appendChild(option);
    }
  
    quizContainer.innerHTML = '';
    quizContainer.appendChild(questionElement);
    quizContainer.appendChild(optionsElement);
  }
  
  function checkAnswer() {
    const selectedOption = document.querySelector('input[name="quiz"]:checked');
    if (selectedOption) {
      const answer = selectedOption.value;
      if (answer === quizData[currentQuestion].answer) {
        score++;
      } else {
        incorrectAnswers.push({
          question: quizData[currentQuestion].question,
          incorrectAnswer: answer,
          correctAnswer: quizData[currentQuestion].answer,
        });
      }
      currentQuestion++;
      selectedOption.checked = false;
      if (currentQuestion < quizData.length) {
        displayQuestion();
      } else {
        displayResult();
      }
    }
  }
  
  function displayResult() {
    quizContainer.style.display = 'none';
    submitButton.style.display = 'none';
    retryButton.style.display = 'inline-block';
    showAnswerButton.style.display = 'inline-block';
    resultContainer.innerHTML = `You scored ${score} out of ${quizData.length}!`;
  }
  
  function retryQuiz() {
    currentQuestion = 0;
    score = 0;
    incorrectAnswers = [];
    quizContainer.style.display = 'block';
    submitButton.style.display = 'inline-block';
    retryButton.style.display = 'none';
    showAnswerButton.style.display = 'none';
    resultContainer.innerHTML = '';
    displayQuestion();
  }
  
  function showAnswer() {
    quizContainer.style.display = 'none';
    submitButton.style.display = 'none';
    retryButton.style.display = 'inline-block';
    showAnswerButton.style.display = 'none';
  
    let incorrectAnswersHtml = '';
    for (let i = 0; i < incorrectAnswers.length; i++) {
      incorrectAnswersHtml += `
        <p>
          <strong>Question:</strong> ${incorrectAnswers[i].question}<br>
          <strong>Your Answer:</strong> ${incorrectAnswers[i].incorrectAnswer}<br>
          <strong>Correct Answer:</strong> ${incorrectAnswers[i].correctAnswer}
        </p>
      `;
    }
  
    resultContainer.innerHTML = `
      <p>You scored ${score} out of ${quizData.length}!</p>
      <p>Incorrect Answers:</p>
      ${incorrectAnswersHtml}
    `;
  }
  
  submitButton.addEventListener('click', checkAnswer);
  retryButton.addEventListener('click', retryQuiz);
  showAnswerButton.addEventListener('click', showAnswer);
  
  displayQuestion();