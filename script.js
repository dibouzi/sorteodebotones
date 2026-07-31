document.addEventListener('DOMContentLoaded', () => {
    const btnRed = document.getElementById('btn-red');
    const btnBlue = document.getElementById('btn-blue');
    const btnReset = document.getElementById('btn-reset');
    const choicesDiv = document.querySelector('.choices');
    const resultContainer = document.getElementById('result-container');
    const resultMessage = document.getElementById('result-message');
    const title = document.querySelector('h1');

    const handleChoice = () => {
        // Hide choices
        choicesDiv.classList.add('hidden');
        title.style.display = 'none';
        
        // Randomly decide win or lose (50% chance)
        const isWin = Math.random() > 0.5;
        
        // Show the result
        resultContainer.classList.remove('hidden');
        
        if (isWin) {
            resultMessage.textContent = '¡Has ganado! 🎉';
            resultMessage.className = 'win';
        } else {
            resultMessage.textContent = '¡Has perdido! 😢';
            resultMessage.className = 'lose';
        }
    };

    // Attach click events
    btnRed.addEventListener('click', handleChoice);
    btnBlue.addEventListener('click', handleChoice);

    // Reset game state
    btnReset.addEventListener('click', () => {
        resultContainer.classList.add('hidden');
        choicesDiv.classList.remove('hidden');
        title.style.display = 'block';
    });
});
