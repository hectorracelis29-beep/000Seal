// 100 Facts about Seals
const sealFacts = [
    "Seals are marine mammals belonging to the pinniped group, which means 'fin-footed'.",
    "There are 33 species of seals divided into 2 families: Phocidae (true seals) and Otariidae (eared seals).",
    "Elephant seals are the largest seals, with males reaching up to 20 feet long and 8,800 lbs.",
    "The smallest seal is the Baikal seal, weighing only 110 lbs and 4 feet long.",
    "Seals can hold their breath for up to 2 hours during dives.",
    "Seals can dive to depths over 5,000 feet (1,500 meters).",
    "Harbor seals can swim at speeds up to 19-24 mph.",
    "Seals have a layer of blubber that keeps them warm in freezing water.",
    "A seal's whiskers, called vibrissae, are highly sensitive and help detect fish.",
    "Seals close their nostrils and ears when diving.",
    "Baby seals are called pups or weaners.",
    "Seal pups are born with a white coat called lanugo.",
    "Mother seals recognize their pups by their unique vocalizations.",
    "Seals shed their skin annually in a process called molting.",
    "Seals have excellent eyesight both above and underwater.",
    "Some seals migrate thousands of miles each year.",
    "Weddell seals can stay underwater for 45 minutes without surfacing.",
    "Seals communicate using barks, growls, and other vocalizations.",
    "Elephant seals got their name from the males' large inflatable noses.",
    "Seals can sleep underwater with half their brain awake.",
    "Leopard seals are top predators that hunt penguins and other seals.",
    "Seals have more blood than land mammals to store oxygen.",
    "Harp seals can live up to 30 years.",
    "Seals drink seawater and have special kidneys to filter salt.",
    "Ross seals are the rarest species with only about 120,000 individuals.",
    "Seals use their foreflippers for steering and propulsion.",
    "Monk seals are among the most endangered marine mammals.",
    "Seals can turn their eyes into binoculars underwater by adjusting lens shape.",
    "Grey seals can live up to 40 years.",
    "Seals have U-shaped orbits in their skulls for panoramic vision.",
    "Hawaiian monk seals nurse their pups for 6 weeks.",
    "Seals can detect a fish from 300 feet away using whiskers.",
    "Crabeater seals eat mostly krill despite their name.",
    "Seals have a flexible spine for agile swimming.",
    "Northern fur seals were nearly hunted to extinction in the 19th century.",
    "Seals can slow their heart rate to 10 beats per minute while diving.",
    "Galápagos fur seals live near the equator in warm waters.",
    "Seals have claws on their flippers for gripping.",
    "Mediterranean monk seals are critically endangered with fewer than 700 left.",
    "Seals can hear frequencies up to 70 kHz underwater.",
    "Antarctic fur seals travel 3,000 miles to breeding grounds.",
    "Seals have bones denser than water to help dive deep.",
    "Pupping season for harbor seals is May-June.",
    "Seals can live without eating for up to 3 months while molting.",
    "Bearded seals use their claws to dig breathing holes in ice.",
    "Seals have a tapetum lucidum making their eyes glow at night.",
    "Spotted seals migrate with sea ice movements.",
    "Seals can accelerate from 0 to 12 mph in seconds.",
    "Ribbon seals have distinctive colorful bands on their coats.",
    "Seals have elastic arteries to handle dive pressure.",
    "Larga seals are also known as Kuril seals.",
    "Seals can smell fish from miles away.",
    "Elephant seal bulls fight violently during breeding season.",
    "Seals have specialized teeth for gripping slippery fish.",
    "Baikal seals are the only exclusively freshwater seal species.",
    "Seals can raise their body temperature in cold water.",
    "Hooded seals inflate nasal balloons to attract mates.",
    "Seals have excellent low-light vision.",
    "Ringed seals maintain breathing holes through thick Arctic ice.",
    "Seals can survive on beaches for days without water.",
    "South American fur seals breed in large colonies.",
    "Seals have a high hemoglobin count for oxygen storage.",
    "Subantarctic fur seals were hunted almost to extinction.",
    "Seals can vocalize at frequencies humans can't hear.",
    "Harbor seals are the most widespread pinniped.",
    "Seals have countershading: dark backs, light bellies.",
    "Juan Fernández fur seals live on remote Pacific islands.",
    "Seals can regulate buoyancy by swallowing/exhaling air.",
    "New Zealand fur seals were once thought extinct.",
    "Seals have large eyes relative to body size.",
    "Australian sea lions are the only eared seal not in Otariidae subfamily.",
    "Seals can detect vibrations through their jaws.",
    "Steller sea lions are the largest eared seals.",
    "Seals have nostrils that snap shut at depth.",
    "California sea lions are famous for circus performances.",
    "Seals can maintain body heat in -50°F water.",
    "South African fur seals are excellent fishermen.",
    "Seals have a myoglobin-rich muscle for oxygen storage.",
    "Galápagos sea lions are very tame around humans.",
    "Seals can echolocate using jaw resonance.",
    "New Zealand sea lions have a low reproduction rate.",
    "Seals have a specialized circulatory system for diving.",
    "Australian sea lions have the longest breeding cycle.",
    "Seals can survive weeks without solid food.",
    "Steller sea lions can leap 10 feet onto docks.",
    "Seals have taste buds adapted for salt water.",
    "California sea lions bark loudly up to 100 times per minute.",
    "Seals can swim 1,000 miles without stopping.",
    "South American sea lions males weigh up to 700 lbs.",
    "Seals have an insulating fur layer under blubber.",
    "Seals can change direction instantly underwater."
];

// Dynamic facts display functions
let currentFacts = [...sealFacts];
let currentPage = 1;
const factsPerPage = 8;

function renderFacts() {
    const container = document.getElementById('facts-container');
    const totalPages = Math.ceil(currentFacts.length / factsPerPage);
    
    const start = (currentPage - 1) * factsPerPage;
    const end = start + factsPerPage;
    const pageFacts = currentFacts.slice(start, end);
    
    container.innerHTML = pageFacts.map((fact, index) => `
        <div class="fact-card">
            <h3>🦭 Fact #${start + index + 1}</h3>
            <p>${fact}</p>
        </div>
    `).join('');
    
    updatePagination(totalPages);
}

function updatePagination(totalPages) {
    document.getElementById('pagination').innerHTML = `
        <button onclick="prevPage()" ${currentPage === 1 ? 'disabled' : ''}>← Prev</button>
        <span>Page ${currentPage} of ${totalPages}</span>
        <button onclick="nextPage()" ${currentPage === totalPages ? 'disabled' : ''}>Next →</button>
    `;
}

function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        renderFacts();
    }
}

function nextPage() {
    if (currentPage < Math.ceil(currentFacts.length / factsPerPage)) {
        currentPage++;
        renderFacts();
    }
}

function randomFact() {\n    const randomIndex = Math.floor(Math.random() * sealFacts.length);\n    currentFacts = [sealFacts[randomIndex]];\n    currentPage = 1;\n    renderFacts();\n    // Kawaii confetti effect 💖\n    createConfetti();\n}

function searchFacts() {
    const query = document.getElementById('search-input').value.toLowerCase();
    currentFacts = sealFacts.filter(fact => fact.toLowerCase().includes(query));
    currentPage = 1;
    renderFacts();
}

// Existing functionality (smooth scroll, etc.)
document.querySelectorAll('a[href^=\"#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

document.querySelector('.cta-button')?.addEventListener('click', () => {
    document.querySelector('#facts')?.scrollIntoView({ behavior: 'smooth' });
});

// Intersection Observer for animations
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Kawaii confetti function 🌸\nfunction createConfetti() {\n    for (let i = 0; i < 50; i++) {\n        const confetti = document.createElement('div');\n        confetti.innerHTML = ['💕','🦭','⭐','🌸','🎀','✨'][Math.floor(Math.random()*6)];\n        confetti.style.position = 'fixed';\n        confetti.style.left = Math.random() * 100 + '%';\n        confetti.style.top = '-10%';\n        confetti.style.fontSize = (Math.random() * 1 + 0.5) + 'rem';\n        confetti.style.pointerEvents = 'none';\n        confetti.style.zIndex = '9999';\n        confetti.style.animation = `confettiFall ${Math.random() * 3 + 2}s linear forwards`;\n        document.body.appendChild(confetti);\n        setTimeout(() => confetti.remove(), 5000);\n    }\n}\n\nconst confettiStyles = `@keyframes confettiFall {\n    to {\n        transform: translateY(100vh) rotate(720deg);\n        opacity: 0;\n    }\n}`;\nif (!document.querySelector('#confetti-style')) {\n    const style = document.createElement('style');\n    style.id = 'confetti-style';\n    style.textContent = confettiStyles;\n    document.head.appendChild(style);\n}\n\n// Initial render\ndocument.addEventListener('DOMContentLoaded', () => {\n    renderFacts();\n});

