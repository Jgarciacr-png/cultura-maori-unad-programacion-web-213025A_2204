document.addEventListener("DOMContentLoaded", () => {

    // 1. MENÚ DESPLEGABLE (mouseover y mouseout)
    try {
        const dropdown = document.querySelector(".dropdown");
        const dropdownMenu = document.querySelector(".dropdown-menu");

        if (dropdown && dropdownMenu) {
            dropdown.addEventListener("mouseover", () => {
                dropdownMenu.style.display = "flex";
            });

            dropdown.addEventListener("mouseout", (e) => {
                if (!dropdown.contains(e.relatedTarget)) {
                    dropdownMenu.style.display = "none";
                }
            });
        }
    } catch (error) {
        console.error("Error en menú desplegable:", error);
    }

    // 2. SLIDER DE IMÁGENES (setInterval + botones)
    try {
        const slides = document.querySelectorAll(".slide");
        const prevBtn = document.getElementById("prev-slide");
        const nextBtn = document.getElementById("next-slide");
        let currentIndex = 0;
        let autoPlay;

        function renderSlide(idx) {
            if (!slides.length) return;
            slides.forEach((s) => s.classList.remove("active"));
            currentIndex = (idx + slides.length) % slides.length;
            slides[currentIndex].classList.add("active");
        }

        function goNext() {
            renderSlide(currentIndex + 1);
        }

        function goPrev() {
            renderSlide(currentIndex - 1);
        }

        function startTimer() {
            clearInterval(autoPlay);
            autoPlay = setInterval(goNext, 4000);
        }

        if (slides.length > 0) {
            startTimer();

            if (nextBtn) {
                nextBtn.addEventListener("click", () => {
                    goNext();
                    startTimer();
                });
            }

            if (prevBtn) {
                prevBtn.addEventListener("click", () => {
                    goPrev();
                    startTimer();
                });
            }
        }
    } catch (error) {
        console.error("Error en slider:", error);
    }

    // 3. MENSAJES PERSONALIZADOS (HORA + IDIOMA ES/EN)
    try {
        const btnEs = document.getElementById("btn-es");
        const btnEn = document.getElementById("btn-en");
        const greetingEl = document.getElementById("dynamic-greeting");
        let langActual = "es";

        const textos = {
            es: {
                navInicio: "INICIO",
                navCultura: "CULTURA MAORÍ",
                navHaka: "HAKA KA MATE",
                navMoko: "MOKO KAUAE",
                heroSubtitle: "TE AO MĀORI",
                heroTitle: "CULTURA MAORÍ",
                heroDesc: "Tradiciones ancestrales, símbolos sagrados y expresiones culturales que representan la identidad del pueblo Māori.",
                heroCta: "DESCUBRE NUESTRA CULTURA",
                galleryTitle: "GALERÍA INTERACTIVA DE AOTEAROA",
                galleryDesc: "Recorre visualmente el arte, la danza y los símbolos sagrados del pueblo Maorí.",
                slide1: "Kapa Haka: Fuerza, expresión facial Pūkana y unión ancestral.",
                slide2: "Tā Moko: El arte sagrado que narra la genealogía e identidad.",
                slide3: "Koru: Símbolo del helecho desplegándose, renacimiento y crecimiento.",
                slide4: "Pounamu: Piedra sagrada de prestigio, protección y vínculo espiritual.",
                topicsTitle: "NUESTRAS TRADICIONES ANCESTRALES",
                topicsDesc: "Explora dos de las expresiones culturales más representativas de la tradición Maorí: el Haka Ka Mate y el Tā Moko.",
                card1Title: "Espíritu del Kapa Haka",
                card1Desc: "Análisis histórico de la danza guerrera Ka Mate, sus movimientos corporales, gestos faciales (Pūkana) y cantos tradicionales.",
                card1Link: "Explorar Danzas",
                card2Title: "Identidad Sagrada Tā Moko",
                card2Desc: "Conoce el significado del Moko Kauae, su relación con la identidad, el linaje y el liderazgo de las mujeres Maoríes.",
                card2Link: "Conocer Tā Moko",
                hakaTitle: "El Haka Ka Mate",
                hakaSubtitle: "Danzas de Fuerza y Expresión de Identidad",
                hakaHistoryTitle: "Significado Histórico y Globalización",
                hakaHistoryP1: "El Haka Ka Mate es la emblemática danza guerrera maorí, compuesta originalmente por el jefe Te Rauparaha de la tribu Ngāti Toa. Más allá de un desafío de guerra, representa la celebración de la vida sobre la muerte, canalizada a través de intensos movimientos corporales, pisadas fuertes rítmicas y la icónica expresión facial Pūkana para intimidar y demostrar energía vital (Mana).",
                hakaHistoryP2: "En la actualidad, esta tradición se ha globalizado masivamente gracias a las interpretaciones previas a los partidos del equipo nacional de rugby de Nueva Zelanda, los All Blacks, convirtiéndose en un símbolo de orgullo nacional respetado mundialmente.",
                hakaPoiTitle: "Poi e Instrumentos Tradicionales",
                hakaPoiDesc: "El arte escénico maorí también incluye la delicadeza rítmica. Las mujeres ejecutan danzas con las bolas Poi, acompañadas por los acordes místicos del Taonga Pūoro, instrumentos de viento tradicionales tallados a mano en madera y huesos de aves.",
                hakaPoiAudioLabel: "Escuchar demostración rítmica:",
                hakaWaiataTitle: "Waiata (Cantos Corales)",
                hakaWaiataDesc: "Los Waiata son cantos polifónicos tradicionales esenciales para complementar el Kapa Haka, utilizados para expresar amor, preservar mitos históricos o brindar una bienvenida solemne (Pōwhiri).",
                hakaWaiataAudioLabel: "Escuchar canto coral tradicional:",
                mokoTitle: "Moko Kauae",
                mokoSubtitle: "Identidad, linaje y expresión cultural",
                mokoMeaningTitle: "El significado del Moko Kauae",
                mokoMeaningP1: "El Moko Kauae es una expresión tradicional del Tā Moko asociada con las mujeres Maoríes. Su significado está relacionado con la identidad, el linaje, la historia familiar y la pertenencia cultural.",
                mokoMeaningP2: "Los diseños del Moko pueden representar diferentes aspectos de la historia y genealogía de una persona, expresando identidad y conexión con la comunidad.",
                mokoDetailTitle: "Detalle del Moko",
                mokoDetailDesc: "Los diseños del Moko Kauae pueden representar elementos relacionados con la historia personal, el linaje familiar y la identidad de cada mujer.",
                mokoProcessTitle: "Proceso Tā Moko",
                mokoProcessDesc: "El Tā Moko forma parte de una tradición cultural relacionada con la identidad y la transmisión de conocimientos entre generaciones.",
                mokoIdentityTitle: "Identidad y cultura",
                mokoIdentityDesc: "El Moko Kauae puede expresar identidad cultural, conexión con los antepasados, la comunidad y las tradiciones Māori.",
                footerText: "© 2026 Nueva Zelanda: Cultura Maorí | Proyecto Programación Web - UNAD (Jonathan García Cruz)"
            },
            en: {
                navInicio: "HOME",
                navCultura: "MĀORI CULTURE",
                navHaka: "HAKA KA MATE",
                navMoko: "MOKO KAUAE",
                heroSubtitle: "TE AO MĀORI",
                heroTitle: "MĀORI CULTURE",
                heroDesc: "Ancestral traditions, sacred symbols, and cultural expressions representing the identity of the Māori people.",
                heroCta: "DISCOVER OUR CULTURE",
                galleryTitle: "INTERACTIVE GALLERY OF AOTEAROA",
                galleryDesc: "Visually explore the art, dance, and sacred symbols of the Māori people.",
                slide1: "Kapa Haka: Strength, Pūkana facial expression, and ancestral unity.",
                slide2: "Tā Moko: The sacred art that narrates genealogy and identity.",
                slide3: "Koru: Symbol of the unfurling fern frond, rebirth, and growth.",
                slide4: "Pounamu: Sacred stone of prestige, protection, and spiritual bond.",
                topicsTitle: "OUR ANCESTRAL TRADITIONS",
                topicsDesc: "Explore two of the most representative cultural expressions of Māori tradition: the Haka Ka Mate and Tā Moko.",
                card1Title: "Spirit of Kapa Haka",
                card1Desc: "Historical analysis of the Ka Mate war dance, its body movements, facial expressions (Pūkana), and traditional chants.",
                card1Link: "Explore Dances",
                card2Title: "Sacred Identity Tā Moko",
                card2Desc: "Discover the meaning of Moko Kauae, its connection to identity, lineage, and the leadership of Māori women.",
                card2Link: "Learn about Tā Moko",
                hakaTitle: "The Haka Ka Mate",
                hakaSubtitle: "Dances of Strength and Cultural Identity",
                hakaHistoryTitle: "Historical Meaning and Globalization",
                hakaHistoryP1: "The Haka Ka Mate is the iconic Māori war dance, originally composed by chief Te Rauparaha of the Ngāti Toa tribe. Beyond a challenge of war, it represents the celebration of life over death, channeled through intense body movements, strong rhythmic foot stomps, and the iconic Pūkana facial expression to project vital energy (Mana).",
                hakaHistoryP2: "Today, this tradition has become globally recognized through pre-match performances by New Zealand's national rugby team, the All Blacks, becoming a respected symbol of national pride worldwide.",
                hakaPoiTitle: "Poi and Traditional Instruments",
                hakaPoiDesc: "Māori performing arts also include rhythmic grace. Women perform dances with Poi, accompanied by the mystical sounds of Taonga Pūoro, traditional wind instruments hand-carved from wood and bird bone.",
                hakaPoiAudioLabel: "Listen to rhythmic demonstration:",
                hakaWaiataTitle: "Waiata (Choral Songs)",
                hakaWaiataDesc: "Waiata are traditional polyphonic songs essential to Kapa Haka, used to express love, preserve historical myths, or offer a solemn welcome (Pōwhiri).",
                hakaWaiataAudioLabel: "Listen to traditional choral song:",
                mokoTitle: "Moko Kauae",
                mokoSubtitle: "Identity, Lineage and Cultural Expression",
                mokoMeaningTitle: "The Meaning of Moko Kauae",
                mokoMeaningP1: "Moko Kauae is a traditional expression of Tā Moko associated with Māori women. Its meaning is connected to identity, lineage, family history, and cultural belonging.",
                mokoMeaningP2: "Moko designs can represent different aspects of a person's history and genealogy, expressing identity and connection with the community.",
                mokoDetailTitle: "Moko Detail",
                mokoDetailDesc: "Moko Kauae designs can represent elements related to personal history, family lineage, and each woman's identity.",
                mokoProcessTitle: "Tā Moko Process",
                mokoProcessDesc: "Tā Moko is part of a cultural tradition connected to identity and the passing of knowledge across generations.",
                mokoIdentityTitle: "Identity and Culture",
                mokoIdentityDesc: "Moko Kauae can express cultural identity, connection with ancestors, community, and Māori traditions.",
                footerText: "© 2026 New Zealand: Māori Culture | Web Programming Project - UNAD (Jonathan García Cruz)"
            }
        };

        function actualizarSaludo() {
            if (!greetingEl) return;
            const hora = new Date().getHours();
            if (langActual === "es") {
                if (hora >= 5 && hora < 12) {
                    greetingEl.textContent = "Ata mārie (Buenos días) — Bienvenido a explorar el patrimonio vivo de Aotearoa.";
                } else if (hora >= 12 && hora < 19) {
                    greetingEl.textContent = "Ahiahi mārie (Buenas tardes) — Descubre la fuerza del Haka y el arte del Tā Moko.";
                } else {
                    greetingEl.textContent = "Pō mārie (Buenas noches) — Sumérgete en las tradiciones ancestrales del pueblo Maorí.";
                }
            } else {
                if (hora >= 5 && hora < 12) {
                    greetingEl.textContent = "Ata mārie (Good morning) — Welcome to explore the living heritage of Aotearoa.";
                } else if (hora >= 12 && hora < 19) {
                    greetingEl.textContent = "Ahiahi mārie (Good afternoon) — Discover the strength of the Haka and the art of Tā Moko.";
                } else {
                    greetingEl.textContent = "Pō mārie (Good evening) — Immerse yourself in the ancestral traditions of the Māori people.";
                }
            }
        }

        function cambiarIdioma(nuevoIdioma) {
            langActual = nuevoIdioma;
            document.documentElement.lang = nuevoIdioma;
            const diccionario = textos[nuevoIdioma];

            document.querySelectorAll("[data-i18n]").forEach((el) => {
                const clave = el.getAttribute("data-i18n");
                if (diccionario[clave]) {
                    el.textContent = diccionario[clave];
                }
            });

            if (btnEs) btnEs.classList.toggle("active", nuevoIdioma === "es");
            if (btnEn) btnEn.classList.toggle("active", nuevoIdioma === "en");

            actualizarSaludo();
        }

        if (btnEs) {
            btnEs.addEventListener("click", () => cambiarIdioma("es"));
        }

        if (btnEn) {
            btnEn.addEventListener("click", () => cambiarIdioma("en"));
        }

        actualizarSaludo();
    } catch (error) {
        console.error("Error en idioma y saludo:", error);
    }
});