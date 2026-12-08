export function loadSpaceWeatherAPI() {
    const sURL = 'https://services.swpc.noaa.gov/json/planetary_k_index_1m.json';

    async function spaceWFetch() {
        try {
            const response = await fetch(sURL);
            if (response.ok) {
                const data = await response.json();
                displaySpaceW(data);
            } else {
                throw Error(await response.text());
            }
        } catch (error) {
            console.log(error);
        }
    }

    spaceWFetch();
}



export function loadMoonApi() {
    // Defaults to Ontario Canada
    const default_lat = 51.526;
    const default_lon = -86.793; 

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(success, error);
    } else {
        console.log('Geolocation is not supported.')
        usingLocation(default_lat, default_lon);
    }

    function success(position) {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        usingLocation(lat, lon);
    }

    function error() {
        usingLocation(default_lat, default_lon);
    }

    function usingLocation(lat, lon) {

        const mURL = `https://www.cyclecalcs.com/v2/moon?lat=${lat}&lon=${lon}`;

        async function moonFetch() {
            try {
                const response = await fetch(mURL);
                if (response.ok) {
                    const data = await response.json();
                    displayMoon(data);
                } else {
                    throw Error(await response.text());
                }
            } catch (error) {
                console.log(error);
            }
        }
        
        moonFetch()
    }
    
}

const wDisplay = document.querySelector('.weatherDisplay');

function displayMoon(data) {
    const mcard = document.createElement('div');
    const mphase = data.data.phase.name;
    const mimg = data.data.phase.emoji;
    const dayofCycle = data.data.phase.day_of_cycle;
    const illumPerc = data.data.phase.illumination_percent;
    const nextPhase = data.data.next_phases['0'].name;
    const daysuntil = data.data.next_phases['0'].days_until;

    mcard.innerHTML = `<h2>Tonight's Moon Phase</h2>
    <p class="moonImg">${mimg}</p>
    <h3>${mphase}</h3>
    <p><strong>Day of cycle:</strong> ${dayofCycle}</p>
    <p><strong>Illumination Percent:</strong> ${illumPerc}</p>
    <p><strong>Next Moon Phase:</strong> ${nextPhase}</p>
    <p><strong>Day(s) until next phase:</strong> ${daysuntil}</p>`;

    wDisplay.appendChild(mcard);
}

function displaySpaceW(data) {
    const kpCard = document.createElement('div');
    kpCard.classList.add("kpindexCard");
    
    const kp = data['0'].kp_index;
    const estimate = data['0'].estimated_kp;
    const timestmp = data['0'].time_tag;
    const kpType = data['0'].kp;

    kpCard.innerHTML = `<h2>Today's kp-index</h2>
    <p><strong>kp-index:</strong> ${kp}</p>
    <p><strong>kp-index Estimate:</strong> ${estimate}</p>
    <p><strong>Time stamp:</strong> ${timestmp}</p>
    <p><strong>Kp class:</strong> ${kpType}</p>`;
    
    wDisplay.appendChild(kpCard);
}
