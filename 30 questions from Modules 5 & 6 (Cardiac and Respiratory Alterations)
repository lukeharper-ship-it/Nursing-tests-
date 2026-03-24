// NCLEX-Style Nursing Exam Application
class ExamApp {
    constructor() {
        this.questions = examQuestions;
        this.currentQuestionIndex = 0;
        this.userAnswers = new Array(this.questions.length).fill(null);
        this.isReviewMode = false;
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        document.getElementById('start-exam').addEventListener('click', () => this.startExam());
        document.getElementById('prev-btn').addEventListener('click', () => this.navigateQuestion(-1));
        document.getElementById('next-btn').addEventListener('click', () => this.navigateQuestion(1));
        document.getElementById('submit-btn').addEventListener('click', () => this.submitExam());
        document.getElementById('review-btn').addEventListener('click', () => this.reviewAnswers());
        document.getElementById('retake-btn').addEventListener('click', () => this.retakeExam());
    }

    startExam() {
        document.getElementById('exam-info').classList.add('hidden');
        document.getElementById('exam-container').classList.remove('hidden');
        this.renderQuestionNavigator();
        this.displayQuestion();
    }

    displayQuestion() {
        const question = this.questions[this.currentQuestionIndex];
        const container = document.getElementById('question-container');
        
        let html = `
            <div class="question-module">${question.module}</div>
            <div class="question-text">
                <strong>Question ${question.id}:</strong> ${question.question}
            </div>
            <ul class="options">
        `;

        question.options.forEach((option, index) => {
            const isSelected = this.userAnswers[this.currentQuestionIndex] === index;
            const isCorrect = index === question.correctAnswer;
            
            let optionClass = 'option';
            if (isSelected) optionClass += ' selected';
            
            if (this.isReviewMode) {
                optionClass += ' review-mode';
                if (isCorrect) optionClass += ' correct';
                if (isSelected && !isCorrect) optionClass += ' incorrect';
            }

            html += `
                <li class="${optionClass}" onclick="examApp.selectAnswer(${index})">
                    <input type="radio" 
                           name="question-${question.id}" 
                           id="option-${index}" 
                           value="${index}"
                           ${isSelected ? 'checked' : ''}
                           ${this.isReviewMode ? 'disabled' : ''}>
                    <label for="option-${index}">${option}</label>
                </li>
            `;
        });

        html += '</ul>';

        if (this.isReviewMode) {
            const userAnswer = this.userAnswers[this.currentQuestionIndex];
            const isCorrectAnswer = userAnswer === question.correctAnswer;
            
            html += `
                <div class="explanation">
                    <strong>${isCorrectAnswer ? '✓ Correct!' : '✗ Incorrect'}</strong>
                    ${question.explanation}
                </div>
            `;
        }

        container.innerHTML = html;
        this.updateNavigationButtons();
        this.updateProgress();
        this.updateQuestionCounter();
        this.updateQuestionNavigator();
    }

    selectAnswer(answerIndex) {
        if (this.isReviewMode) return;
        
        this.userAnswers[this.currentQuestionIndex] = answerIndex;
        this.displayQuestion();
    }

    navigateQuestion(direction) {
        const newIndex = this.currentQuestionIndex + direction;
        if (newIndex >= 0 && newIndex < this.questions.length) {
            this.currentQuestionIndex = newIndex;
            this.displayQuestion();
        }
    }

    updateNavigationButtons() {
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        const submitBtn = document.getElementById('submit-btn');

        prevBtn.disabled = this.currentQuestionIndex === 0;
        
        if (this.currentQuestionIndex === this.questions.length - 1) {
            nextBtn.classList.add('hidden');
            if (!this.isReviewMode) {
                submitBtn.classList.remove('hidden');
            }
        } else {
            nextBtn.classList.remove('hidden');
            submitBtn.classList.add('hidden');
        }
    }

    updateProgress() {
        const answeredCount = this.userAnswers.filter(answer => answer !== null).length;
        const percentage = (answeredCount / this.questions.length) * 100;
        document.getElementById('progress').style.width = percentage + '%';
    }

    updateQuestionCounter() {
        document.getElementById('current-question').textContent = this.currentQuestionIndex + 1;
        document.getElementById('total-questions').textContent = this.questions.length;
    }

    renderQuestionNavigator() {
        const grid = document.getElementById('question-grid');
        let html = '';

        this.questions.forEach((question, index) => {
            html += `
                <div class="question-number" onclick="examApp.jumpToQuestion(${index})">
                    ${index + 1}
                </div>
            `;
        });

        grid.innerHTML = html;
    }

    updateQuestionNavigator() {
        const numbers = document.querySelectorAll('.question-number');
        numbers.forEach((number, index) => {
            number.classList.remove('answered', 'current');
            
            if (index === this.currentQuestionIndex) {
                number.classList.add('current');
            } else if (this.userAnswers[index] !== null) {
                number.classList.add('answered');
            }
        });
    }

    jumpToQuestion(index) {
        this.currentQuestionIndex = index;
        this.displayQuestion();
    }

    submitExam() {
        const unansweredCount = this.userAnswers.filter(answer => answer === null).length;
        
        if (unansweredCount > 0) {
            const confirmSubmit = confirm(
                `You have ${unansweredCount} unanswered question(s). Do you want to submit anyway?`
            );
            if (!confirmSubmit) return;
        }

        this.calculateResults();
        this.showResults();
    }

    calculateResults() {
        let correctCount = 0;
        let cardiacCorrect = 0;
        let respiratoryCorrect = 0;

        this.questions.forEach((question, index) => {
            const userAnswer = this.userAnswers[index];
            const isCorrect = userAnswer === question.correctAnswer;

            if (isCorrect) {
                correctCount++;
                if (question.module.includes('Cardiac')) {
                    cardiacCorrect++;
                } else {
                    respiratoryCorrect++;
                }
            }
        });

        this.results = {
            total: correctCount,
            percentage: Math.round((correctCount / this.questions.length) * 100),
            cardiac: {
                correct: cardiacCorrect,
                total: 22,
                percentage: Math.round((cardiacCorrect / 22) * 100)
            },
            respiratory: {
                correct: respiratoryCorrect,
                total: 8,
                percentage: Math.round((respiratoryCorrect / 8) * 100)
            }
        };
    }

    showResults() {
        document.getElementById('exam-container').classList.add('hidden');
        document.getElementById('results-container').classList.remove('hidden');

        // Update score summary
        document.getElementById('score-percentage').textContent = this.results.percentage + '%';
        document.getElementById('correct-count').textContent = this.results.total;
        document.getElementById('total-count').textContent = this.questions.length;

        // Update module breakdown
        document.getElementById('cardiac-score').textContent = this.results.cardiac.correct;
        document.getElementById('cardiac-percentage').textContent = this.results.cardiac.percentage + '%';
        document.getElementById('respiratory-score').textContent = this.results.respiratory.correct;
        document.getElementById('respiratory-percentage').textContent = this.results.respiratory.percentage + '%';

        // Show detailed results
        this.showDetailedResults();

        // Scroll to top
        window.scrollTo(0, 0);
    }

    showDetailedResults() {
        const container = document.getElementById('detailed-results');
        let html = '<h3>Detailed Results</h3>';

        this.questions.forEach((question, index) => {
            const userAnswer = this.userAnswers[index];
            const isCorrect = userAnswer === question.correctAnswer;
            const userAnswerText = userAnswer !== null ? question.options[userAnswer] : 'Not answered';
            const correctAnswerText = question.options[question.correctAnswer];

            html += `
                <div class="result-item ${isCorrect ? 'correct' : 'incorrect'}">
                    <div class="result-item-header">
                        <span class="result-item-number">Question ${question.id}</span>
                        <span class="result-item-status ${isCorrect ? 'correct' : 'incorrect'}">
                            ${isCorrect ? '✓ Correct' : '✗ Incorrect'}
                        </span>
                    </div>
                    <p><strong>Your answer:</strong> ${userAnswerText}</p>
                    ${!isCorrect ? `<p><strong>Correct answer:</strong> ${correctAnswerText}</p>` : ''}
                </div>
            `;
        });

        container.innerHTML = html;
    }

    reviewAnswers() {
        this.isReviewMode = true;
        this.currentQuestionIndex = 0;
        
        document.getElementById('results-container').classList.add('hidden');
        document.getElementById('exam-container').classList.remove('hidden');
        
        // Hide submit button in review mode
        document.getElementById('submit-btn').classList.add('hidden');
        
        this.displayQuestion();
        window.scrollTo(0, 0);
    }

    retakeExam() {
        // Reset all state
        this.currentQuestionIndex = 0;
        this.userAnswers = new Array(this.questions.length).fill(null);
        this.isReviewMode = false;
        this.results = null;

        // Show exam info screen
        document.getElementById('results-container').classList.add('hidden');
        document.getElementById('exam-info').classList.remove('hidden');
        
        window.scrollTo(0, 0);
    }
}

// Initialize the app when the page loads
let examApp;
document.addEventListener('DOMContentLoaded', () => {
    examApp = new ExamApp();
});
