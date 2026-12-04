export function createHeaderFooter() {
    const h = document.getElementById('hPlace');
    const f = document.getElementById('fPlace');

    const currDate = new Date();
    const currYear = currDate.getFullYear();

    //Add logo
    h.innerHTML = `<div class="head-itms"><img src="" alt="logo"> 
    <h1>Space Weather</h1>
    <button id="ham-bttn" aria-label="Menu"></button>
    </div>
    <nav id="nav-itms">
    <ul>
    <li>
    <a href="index.html">Home</a>
    </li>
    <li>
    <a href="learn.html">Learn More</a>
    </li>
    <li>
    <a href="join.html">Join us!</a>
    </li>
    </ul>
    </nav>`;

    f.innerHTML = `<p>© ${currYear} | Adeline Scott | Space Weather</p>`;

    const hamButton = h.querySelector('#ham-bttn');
    const navItems = h.querySelector('#nav-itms');

    hamButton.addEventListener('click', () => {
        hamButton.classList.toggle('show');
        navItems.classList.toggle('show');
    });
};