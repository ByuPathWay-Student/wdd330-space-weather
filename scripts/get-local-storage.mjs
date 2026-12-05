export function getFormResults() {
    const params = new URLSearchParams(window.location.search);

    const email = params.get('uEmail');
    const username = params.get('unsername');
    const phone = params.get('phone-number') || 'N/A';
    const fname = params.get('first-name') || 'N/A';
    const lname = params.get('last-name') || 'N/A';
    // Come up with a better message than 'N/A'
}
// save everytime the user hits "Create Account" to keep track of if they've created an
// account just in case they go to the account page without making a account.
