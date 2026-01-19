// Réponses correctes du quiz
const correctAnswers = {
    q1: 'a',
    q2: 'b',
    q3: 'b',
    q4: 'b',
    q5: 'c',
    q6: 'b',
    q7: 'b',
    q8: 'a',
    q9: 'a',
    q10: 'b',
    q11: 'b',
    q12: 'b'
};

// Textes des réponses correctes pour l'affichage
const correctAnswersText = {
    q1: 'Hyper Text Markup Language',
    q2: '<a>',
    q3: 'Cascading Style Sheets',
    q4: 'var x;',
    q5: 'color',
    q6: '<h1>',
    q7: '// commentaire',
    q8: 'text-align: center',
    q9: '<form>',
    q10: 'console.log("message")',
    q11: '#monId',
    q12: 'onclick'
};

// Événement au clic sur le bouton de validation
document.getElementById('submitQuiz').addEventListener('click', function () {
    // Vérifier que toutes les questions ont une réponse
    let allAnswered = true;
    let score = 0;
    const totalQuestions = Object.keys(correctAnswers).length;

    // Parcourir toutes les questions
    for (let question in correctAnswers) {
        const userAnswer = document.querySelector(`input[name="${question}"]:checked`);

        if (!userAnswer) {
            allAnswered = false;
            break;
        }

        // Vérifier si la réponse est correcte
        if (userAnswer.value === correctAnswers[question]) {
            score++;
        }
    }

    // Si toutes les questions ne sont pas répondues
    if (!allAnswered) {
        alert('Veuillez répondre à toutes les questions avant de valider !');
        return;
    }

    // Calculer le pourcentage
    const percentage = (score / totalQuestions) * 100;

    // Préparer le résultat
    const resultDiv = document.getElementById('quizResult');
    resultDiv.innerHTML = '';
    resultDiv.classList.remove('success', 'warning', 'danger');

    // Message selon le score
    let message = '';
    let resultClass = '';

    if (percentage >= 80) {
        message = `🎉 Excellent ! Vous avez obtenu ${score}/${totalQuestions} (${percentage.toFixed(0)}%)`;
        resultClass = 'success';
    } else if (percentage >= 50) {
        message = `👍 Bien ! Vous avez obtenu ${score}/${totalQuestions} (${percentage.toFixed(0)}%)`;
        resultClass = 'warning';
    } else {
        message = `📚 Vous devez réviser ! Vous avez obtenu ${score}/${totalQuestions} (${percentage.toFixed(0)}%)`;
        resultClass = 'danger';
    }

    // Créer la liste des réponses correctes
    let correctAnswersList = '<div class="correct-answers"><h4>Réponses correctes :</h4><ol>';

    for (let i = 1; i <= totalQuestions; i++) {
        const questionKey = `q${i}`;
        correctAnswersList += `<li>Question ${i} : ${correctAnswersText[questionKey]}</li>`;
    }

    correctAnswersList += '</ol></div>';

    // Afficher le résultat
    resultDiv.innerHTML = `
        <h3>${message}</h3>
        <p>Votre note : <strong>${score}/${totalQuestions}</strong></p>
        ${correctAnswersList}
    `;

    resultDiv.classList.add('show', resultClass);

    // Faire défiler vers le résultat
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

// Réinitialiser le résultat si l'utilisateur change une réponse
const radioButtons = document.querySelectorAll('input[type="radio"]');
radioButtons.forEach(radio => {
    radio.addEventListener('change', function () {
        const resultDiv = document.getElementById('quizResult');
        if (resultDiv.classList.contains('show')) {
            resultDiv.classList.remove('show');
        }
    });
});