export function createHeaderFooter() {
    const h = document.getElementById('hPlace');
    const f = document.getElementById('fPlace');

    const currDate = new Date();
    const currYear = currDate.getFullYear();

    //Add logo
    h.innerHTML = `<div class="head-itms"><img src="./images/sw-logo.webp" alt="logo"> 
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

    f.innerHTML = `<p>© ${currYear} | Adeline Scott | Space Weather</p>
    <div class="sources">Sources:
    <ul>
        <li><a href="https://www.spaceweather.gov/products/planetary-k-index">NOAA Space Weather Prediction Center</a></li>
        <li><a href="https://svs.gsfc.nasa.gov/vis/a000000/a004900/a004934/Different_Colors_of_Auroras.pdf">NASA Different Colors of Auroras PDF</a></li>
        <li><a href="https://spaceplace.nasa.gov/">NASA Space Place</a></li>
        <li><a href="https://www.nasa.gov/">NASA</a></li>
        <li><a href="https://en.wikipedia.org/wiki/K-index">Wikipedia - K-index<a></a></a></li>
    </ul></div>`;

    const hamButton = h.querySelector('#ham-bttn');
    const navItems = h.querySelector('#nav-itms');

    hamButton.addEventListener('click', () => {
        hamButton.classList.toggle('show');
        navItems.classList.toggle('show');
    });
};