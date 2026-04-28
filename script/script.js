// ===== HISTORICAL PLACES DATA (15 PLACES) =====
const places = [
    {
        id: 1,
        name: "Machu Picchu",
        history: "Built in the 15th century by Inca emperor Pachacuti, Machu Picchu was a royal estate and religious site. Abandoned during the Spanish conquest, it remained hidden until 1911 when Hiram Bingham brought it to international attention.",
        location: "Cusco Region, Peru",
        coordinates: "13°09′48″S 72°32′44″W",
        pinX: 26,
        pinY: 62,
        characters: [
            { name: "Pachacuti", role: "Inca Emperor who ordered its construction", image: "images/chars/pachacuti.jpg" },
            { name: "Hiram Bingham", role: "American explorer who rediscovered it in 1911", image: "images/chars/hiram-bingham.jpg" }
        ],
        images: [
            "images/places/machu-picchu-1.jpg",
            "images/places/machu-picchu-2.jpg",
            "images/places/machu-picchu-3.jpg",
            "images/places/machu-picchu-4.jpg"
        ]
    },
    {
        id: 2,
        name: "Colosseum",
        history: "The Flavian Amphitheatre, completed in 80 AD, could hold 50,000 spectators. It hosted gladiatorial contests, animal hunts, and public spectacles. After earthquakes and stone-robbers, it remains an iconic symbol of Imperial Rome.",
        location: "Rome, Italy",
        coordinates: "41°53′25″N 12°29′32″E",
        pinX: 49,
        pinY: 30,
        characters: [
            { name: "Vespasian", role: "Emperor who began construction in 72 AD", image: "images/chars/vespasian.jpg" },
            { name: "Titus", role: "Emperor who completed and inaugurated the Colosseum", image: "images/chars/titus.jpg" }
        ],
        images: [
            "images/places/colosseum-1.jpg",
            "images/places/colosseum-2.jpg",
            "images/places/colosseum-3.jpg",
            "images/places/colosseum-4.jpg"
        ]
    },
    {
        id: 3,
        name: "Great Wall of China",
        history: "Built over 2,000 years starting in the 7th century BC, the wall was designed to protect Chinese states from northern invasions. The most famous sections were built during the Ming Dynasty (1368-1644).",
        location: "Northern China",
        coordinates: "40°25′N 116°35′E",
        pinX: 69,
        pinY: 35,
        characters: [
            { name: "Qin Shi Huang", role: "First emperor who connected existing walls", image: "images/chars/qin-shi-huang.jpg" },
            { name: "Emperor Hongwu", role: "Ming dynasty ruler who reinforced the wall", image: "images/chars/hongwu.jpg" }
        ],
        images: [
            "images/places/greatwall-1.jpg",
            "images/places/greatwall-2.jpg",
            "images/places/greatwall-3.jpeg",
            "images/places/greatwall-4.jpg"
        ]
    },
    {
        id: 4,
        name: "Pyramids of Giza",
        history: "Built as tombs for Egyptian pharaohs around 2560-2540 BC. The Great Pyramid of Khufu is the oldest of the Seven Wonders of the Ancient World and the only one still intact.",
        location: "Giza, Egypt",
        coordinates: "29°58′45″N 31°08′03″E",
        pinX: 55,
        pinY: 41,
        characters: [
            { name: "Khufu", role: "Pharaoh who built the Great Pyramid", image: "images/chars/khufu.jpg" },
            { name: "Herodotus", role: "Greek historian who documented the pyramids", image: "images/chars/herodotus.jpg" }
        ],
        images: [
            "images/places/pyramids-1.jpg",
            "images/places/pyramids-2.jpg",
            "images/places/pyramids-3.jpg",
            "images/places/pyramids-4.jpg"
        ]
    },
    {
        id: 5,
        name: "Taj Mahal",
        history: "Built between 1631-1653 by Mughal Emperor Shah Jahan in memory of his wife Mumtaz Mahal. This white marble mausoleum is considered the jewel of Islamic art in India.",
        location: "Agra, India",
        coordinates: "27°10′30″N 78°02′31″E",
        pinX: 68,
        pinY: 43,
        characters: [
            { name: "Shah Jahan", role: "Mughal emperor who commissioned the Taj Mahal", image: "images/chars/shah-jahan.jpg" },
            { name: "Mumtaz Mahal", role: "Emperor's beloved wife, inspiration for the monument", image: "images/chars/mumtaz-mahal.jpg" }
        ],
        images: [
            "images/places/tajmahal-1.jpeg",
            "images/places/tajmahal-2.jpg",
            "images/places/tajmahal-3.jpg",
            "images/places/tajmahal-4.jpg"
        ]
    },
    {
        id: 6,
        name: "Acropolis of Athens",
        history: "The Acropolis was the center of ancient Athens. The Parthenon, built 447-432 BC, was dedicated to goddess Athena. It represents the birth of democracy and Western civilization.",
        location: "Athens, Greece",
        coordinates: "37°58′17″N 23°43′36″E",
        pinX: 52,
        pinY: 34,
        characters: [
            { name: "Pericles", role: "Athenian statesman who ordered the Parthenon's construction", image: "images/chars/pericles.jpg" },
            { name: "Phidias", role: "Master sculptor of the Parthenon", image: "images/chars/phidias.jpg" }
        ],
        images: [
            "images/places/acropolis-1.jpg",
            "images/places/acropolis-2.jpg",
            "images/places/acropolis-3.jpg",
            "images/places/acropolis-4.jpg"
        ]
    },
    {
        id: 7,
        name: "Petra",
        history: "Nabatean capital carved into red sandstone cliffs around 312 BC. It was a crucial trading hub for silk, spices, and incense. Lost to the Western world until 1812.",
        location: "Ma'an Governorate, Jordan",
        coordinates: "30°19′43″N 35°26′31″E",
        pinX: 57,
        pinY: 37,
        characters: [
            { name: "Aretas IV", role: "Nabatean king who expanded Petra", image: "images/chars/aretas.jpg" },
            { name: "Johann Burckhardt", role: "Swiss explorer who rediscovered Petra", image: "images/chars/burckhardt.jpg" }
        ],
        images: [
            "images/places/petra-1.jpg",
            "images/places/petra-2.jpg",
            "images/places/petra-3.jpg",
            "images/places/petra-4.jpg"
        ]
    },
    {
        id: 8,
        name: "Easter Island",
        history: "Famous for 900 moai statues built by Rapa Nui people between 1250-1500 AD. The statues represent ancestral chiefs. The island's ecosystem collapsed due to deforestation.",
        location: "Easter Island, Chile",
        coordinates: "27°06′48″S 109°21′06″W",
        pinX: 18,
        pinY: 67,
        characters: [
            { name: "Hotu Matu'a", role: "Legendary first settler of Easter Island", image: "images/chars/hotu-matua.jpg" },
            { name: "Thor Heyerdahl", role: "Explorer who studied moai construction", image: "images/chars/heyerdahl.jpg" }
        ],
        images: [
            "images/places/easter-1.jpg",
            "images/places/easter-2.jpg",
            "images/places/easter-3.jpg",
            "images/places/easter-4.jpg"
        ]
    },
    {
        id: 9,
        name: "Angkor Wat",
        history: "Built in early 12th century by King Suryavarman II as a Hindu temple, later becoming Buddhist. It's the largest religious monument in the world, representing Mount Meru.",
        location: "Siem Reap, Cambodia",
        coordinates: "13°24′45″N 103°52′00″E",
        pinX: 76,
        pinY: 49,
        characters: [
            { name: "Suryavarman II", role: "Khmer king who built Angkor Wat", image: "images/chars/suryavarman.jpg" },
            { name: "Henri Mouhot", role: "French explorer who popularized Angkor in the West", image: "images/chars/mouhot.jpg" }
        ],
        images: [
            "images/places/angkor-1.jpg",
            "images/places/angkor-2.jpg",
            "images/places/angkor-3.jpg",
            "images/places/angkor-4.jpg"
        ]
    },
    {
        id: 10,
        name: "Alhambra",
        history: "Moorish palace and fortress in Granada, built mid-13th century by Nasrid dynasty. It's the best-preserved Islamic palace in Europe. Conquered by Catholic Monarchs in 1492.",
        location: "Granada, Spain",
        coordinates: "37°10′37″N 3°35′24″W",
        pinX: 44,
        pinY: 32,
        characters: [
            { name: "Muhammad I", role: "Founder of the Nasrid dynasty", image: "images/chars/muhammad-i.jpg" },
            { name: "Isabella I", role: "Queen who conquered Granada in 1492", image: "images/chars/isabella.jpg" }
        ],
        images: [
            "images/places/alhambra-1.jpg",
            "images/places/alhambra-2.jpg",
            "images/places/alhambra-3.jpg",
            "images/places/alhambra-4.jpg"
        ]
    },
    {
        id: 11,
        name: "Stonehenge",
        history: "Neolithic monument built in several phases from 3000-2000 BC. Used for astronomical observation and religious ceremonies. The stones came from over 200 km away.",
        location: "Wiltshire, England",
        coordinates: "51°10′44″N 1°49′34″W",
        pinX: 46,
        pinY: 24,
        characters: [
            { name: "Aubrey Burl", role: "Archaeologist who studied prehistoric stone circles", image: "images/chars/aubrey-burl.jpg" },
            { name: "William Stukeley", role: "Early investigator of Stonehenge", image: "images/chars/stukeley.jpg" }
        ],
        images: [
            "images/places/stonehenge-1.jpg",
            "images/places/stonehenge-2.jpg",
            "images/places/stonehenge-3.jpg",
            "images/places/stonehenge-4.jpg"
        ]
    },
    {
        id: 12,
        name: "Christ the Redeemer",
        history: "Art Deco statue of Jesus in Rio de Janeiro, finished in 1931. It's 30 meters tall and became a symbol of Brazilian Christianity. Built with reinforced concrete and soapstone.",
        location: "Rio de Janeiro, Brazil",
        coordinates: "22°57′07″S 43°12′38″W",
        pinX: 32,
        pinY: 70,
        characters: [
            { name: "Heitor da Silva Costa", role: "Lead engineer of the monument", image: "images/chars/heitor.jpg" },
            { name: "Paul Landowski", role: "French sculptor who designed the statue", image: "images/chars/landowski.jpg" }
        ],
        images: [
            "images/places/christ-1.jpg",
            "images/places/christ-2.jpg",
            "images/places/christ-3.jpg",
            "images/places/christ-4.jpg"
        ]
    },
    {
        id: 13,
        name: "Forbidden City",
        history: "Chinese imperial palace from 1420 to 1912, home to 24 emperors. It's the world's largest palace complex with 980 buildings. Now a UNESCO World Heritage site.",
        location: "Beijing, China",
        coordinates: "39°54′56″N 116°23′27″E",
        pinX: 75,
        pinY: 37,
        characters: [
            { name: "Yongle Emperor", role: "Ming emperor who ordered its construction", image: "images/chars/yongle.jpg" },
            { name: "Puyi", role: "Last emperor of China who lived there", image: "images/chars/puyi.jpg" }
        ],
        images: [
            "images/places/forbidden-1.jpg",
            "images/places/forbidden-2.jpg",
            "images/places/forbidden-3.jpeg",
            "images/places/forbidden-4.jpg"
        ]
    },
    {
        id: 14,
        name: "Sagrada Familia",
        history: "Barcelona's famous basilica designed by Antoni Gaudí. Construction began in 1882 and continues today. Gaudí dedicated his last 15 years exclusively to this project.",
        location: "Barcelona, Spain",
        coordinates: "41°24′13″N 2°10′28″E",
        pinX: 46,
        pinY: 33,
        characters: [
            { name: "Antoni Gaudí", role: "Visionary architect of the basilica", image: "images/chars/gaudi.jpg" },
            { name: "Josep Maria Bocabella", role: "Founder who initiated the project", image: "images/chars/bocabella.jpg" }
        ],
        images: [
            "images/places/sagrada-1.jpg",
            "images/places/sagrada-2.jpg",
            "images/places/sagrada-3.jpg",
            "images/places/sagrada-4.jpg"
        ]
    },
    {
        id: 15,
        name: "Mount Rushmore",
        history: "Carved between 1927-1941, featuring four US presidents: Washington, Jefferson, Roosevelt, Lincoln. It was designed by Gutzon Borglum to promote tourism in South Dakota.",
        location: "South Dakota, USA",
        coordinates: "43°52′44″N 103°27′35″W",
        pinX: 21,
        pinY: 32,
        characters: [
            { name: "Gutzon Borglum", role: "Sculptor who designed Mount Rushmore", image: "images/chars/borglum.jpg" },
            { name: "George Washington", role: "First US president featured on the monument", image: "images/chars/washington.jpg" }
        ],
        images: [
            "images/places/rushmore-1.jpg",
            "images/places/rushmore-2.png",
            "images/places/rushmore-3.jpg",
            "images/places/rushmore-4.jpg"
        ]
    }
];

// ===== VARIABLES FOR NAVIGATION =====
let currentPlaceId = 1;

// ===== DOM ELEMENTS =====
const pinsContainer = document.getElementById('pins-container');
const modal = document.getElementById('placeModal');
const modalBody = document.getElementById('modal-body');
const closeBtn = document.querySelector('.modal-close');
const footerLinksGrid = document.getElementById('footerLinksGrid');
const showAllLink = document.getElementById('showAllLink');

// ===== CREATE PINS ON MAP =====
function createPins() {
    places.forEach(place => {
        const pin = document.createElement('div');
        pin.className = 'map-pin';
        pin.style.left = `${place.pinX}%`;
        pin.style.top = `${place.pinY}%`;
        pin.setAttribute('data-id', place.id);
        pin.addEventListener('click', () => openModal(place.id));
        pinsContainer.appendChild(pin);
    });
}

// ===== CREATE FOOTER LINKS (GRID) =====
function createFooterLinks() {
    places.forEach(place => {
        const link = document.createElement('a');
        link.className = 'footer-link';
        link.textContent = place.name;
        link.setAttribute('data-id', place.id);
        link.addEventListener('click', (e) => {
            e.preventDefault();
            openModal(place.id);
        });
        footerLinksGrid.appendChild(link);
    });
}

// ===== OPEN MODAL WITH PLACE DETAILS =====
function openModal(placeId) {
    currentPlaceId = placeId;
    const place = places.find(p => p.id === placeId);
    if (!place) return;
    
    modalBody.innerHTML = `
        <div class="place-header">
            <h2> ${place.name}</h2>
        </div>
        <div class="place-location">
             ${place.location} | ${place.coordinates}
        </div>
        <div class="place-history">
            <h3> History</h3>
            <p>${place.history}</p>
        </div>
        
        <h3> Gallery</h3>
        <div class="gallery-grid">
            ${place.images.map(img => `<img src="${img}" alt="${place.name} image" onerror="this.src='images/placeholder.jpg'">`).join('')}
        </div>
        
        <h3> Important Figures</h3>
        <div class="characters-grid">
            ${place.characters.map(char => `
                <div class="character-card">
                    <img src="${char.image}" alt="${char.name}" class="character-image" onerror="this.src='images/placeholder.jpg'">
                    <h4>${char.name}</h4>
                    <p>${char.role}</p>
                </div>
            `).join('')}
        </div>
        
        <div class="coordinates">
            <strong> Exact Location:</strong> ${place.location}<br>
            <strong> Coordinates:</strong> ${place.coordinates}
        </div>
        
        <div class="modal-navigation">
            <button id="prevPlaceBtn" class="nav-btn">◀ Previous</button>
            <span class="place-counter">${currentPlaceId} of ${places.length}</span>
            <button id="nextPlaceBtn" class="nav-btn">Next ▶</button>
        </div>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Add navigation event listeners after modal content is loaded
    const prevBtn = document.getElementById('prevPlaceBtn');
    const nextBtn = document.getElementById('nextPlaceBtn');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            let newId = currentPlaceId - 1;
            if (newId < 1) newId = places.length;
            openModal(newId);
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            let newId = currentPlaceId + 1;
            if (newId > places.length) newId = 1;
            openModal(newId);
        });
    }
}

// ===== CLOSE MODAL =====
function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== CLOSE WITH ESC KEY =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// ===== SHOW ALL PLACES =====
if (showAllLink) {
    showAllLink.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(1);
        document.querySelector('.map-section').scrollIntoView({ behavior: 'smooth' });
    });
}

// ===== INITIALIZE =====
function init() {
    createPins();
    createFooterLinks();
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }
    // Close modal when clicking outside content
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
}

init();