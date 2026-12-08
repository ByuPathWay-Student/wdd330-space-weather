export function getFormResults() {
    const params = new URLSearchParams(window.location.search);
    const accInfo = document.querySelector('#accountItms');

    params.forEach((value, key) => {
        localStorage.setItem(key, value)
    })

    if (localStorage.length === 0) {
        accInfo.innerHTML = `<p>You don't have an account, to make one <a class="accntPgTxt" href="join.html">Click here!</a></p>`
    } else {
        const email = localStorage.getItem('uEmail');
        const username = localStorage.getItem('username');
        const phone = localStorage.getItem('phone-number') || '(Not set)';
        const fname = localStorage.getItem('first-name') || '(Not set)';
        const lname = localStorage.getItem('last-name') || '(Not set)';
        accInfo.innerHTML = `<h3><strong>Username:</strong> ${username}</h3>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone Number:</strong> ${phone}</p>
        <p><strong>First Name:</strong> ${fname}</p>
        <p><strong>Last Name:</strong> ${lname}</p>`;
    }

}

export function loadWelcomeMsg() {

    const welcomeMsg = document.querySelector('#welcomeMsg')
    const username = localStorage.getItem('username');
    if (!username) {
        welcomeMsg.textContent = 'Welcome to Space Weather!';
    } else {
        welcomeMsg.textContent = `Welcome back ${username}!`;
    }
}