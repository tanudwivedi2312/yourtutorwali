document.addEventListener('DOMContentLoaded', () => {
    const enrollBtn = document.getElementById('enrollBtn');
    const formBox = document.getElementById('enrollFormBox');
    const resultBox = document.getElementById('enrollResult');

    enrollBtn.addEventListener('click', () => {
        // Gathering values from the inputs
        const nameVal = document.getElementById('name').value;
        const phoneVal = document.getElementById('phone').value;
        const classVal = document.getElementById('classSelect').value;
        const modeVal = document.getElementById('modeSelect').value;

        // Basic validation check
        if (nameVal === "" || phoneVal === "" || classVal === "") {
            alert("Please fill all the details to enroll!");
            return;
        }

        // Mapping values to the result display area
        document.getElementById('resName').innerText = nameVal;
        document.getElementById('resPhone').innerText = phoneVal;
        document.getElementById('resClass').innerText = classVal;
        document.getElementById('resMode').innerText = modeVal;

        // Visual transition: Hide form and show the summary card
        formBox.classList.add('hidden');
        resultBox.classList.remove('hidden');

        // Scroll to the result box so the user sees it immediately
        resultBox.scrollIntoView({ behavior: 'smooth' });
    });
});