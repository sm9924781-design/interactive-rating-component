const rateBtns = document.querySelectorAll('.rate-btn');
const submitBtn = document.getElementById('submit-btn');
let selectedRating = 0;

rateBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        selectedRating = e.target.textContent;
    });
});

submitBtn.addEventListener('click', () => {
    if (selectedRating > 0) {
        alert("Selection Saved: " + selectedRating);
    } else {
        alert("Please select a rating!");
    }
});