"use strict";

const copy = {
  "diagramLabel": ["SYSTEM OVERVIEW", "SYSTEEMOVERZICHT"],
  "locale": ["en_GB", "nl_NL"],
  "featured": ["Featured project", "Uitgelicht project"],
  "title": [
    "Atsada Late | Embedded Systems & IoT",
    "Atsada Late | Embedded Systems en IoT"
  ],
  "description": [
    "Atsada Late, Computer Engineering student seeking an HBO-ICT work placement from February 2027 in embedded systems, IoT or technical software development.",
    "Atsada Late, student Technische Informatica, zoekt vanaf februari 2027 een HBO-ICT-meewerkstage in embedded systems, IoT of technische softwareontwikkeling."
  ],
  "skip": [
    "Skip to content",
    "Naar inhoud"
  ],
  "navProjects": [
    "Projects",
    "Projecten"
  ],
  "navAbout": [
    "About",
    "Over mij"
  ],
  "navSkills": [
    "Skills",
    "Vaardigheden"
  ],
  "navContact": ["Contact", "Contact"],
  "navLabel": [
    "Main navigation",
    "Hoofdnavigatie"
  ],
  "langLabel": [
    "Language",
    "Taal"
  ],
  "location": [
    "Amsterdam, Netherlands",
    "Amsterdam, Nederland"
  ],
  "heroRole": [
    "Computer Engineering student",
    "Student Technische Informatica"
  ],
  "heroText": [
    "I build and test systems where firmware, hardware and networks meet. My projects range from controlling displays with a Raspberry Pi Pico to deploying a Docker stack on Ubuntu.",
    "Ik bouw en test systemen waarin firmware, hardware en netwerken samenkomen. Mijn projecten lopen uiteen van schermen aansturen met een Raspberry Pi Pico tot een Docker-omgeving opzetten op Ubuntu."
  ],
  "heroLink": [
    "Explore my projects",
    "Bekijk mijn projecten"
  ],
  "heroContact": ["Get in touch", "Neem contact op"],
  "availability": [
    "Seeking an HBO-ICT work placement from February 2027",
    "Op zoek naar een HBO-ICT-meewerkstage vanaf februari 2027"
  ],
  "figureTitle": [
    "WAMS components",
    "Onderdelen van WAMS"
  ],
  "figureBoard": [
    "Pico 2 W",
    "Pico 2 W"
  ],
  "figureWeb": [
    "WAMS web app",
    "WAMS-webapp"
  ],
  "figureDisplay": [
    "Display",
    "Scherm"
  ],
  "figurePdu": [
    "Smart PDU",
    "Slimme PDU"
  ],
  "figureCaption": [
    "The project brings together a microcontroller, audiovisual equipment and a web interface.",
    "Het project brengt een microcontroller, audiovisuele apparatuur en een webinterface samen."
  ],
  "projectsTitle": [
    "Selected projects",
    "Projecten"
  ],
  "wamsType": [
    "Embedded systems · IoT",
    "Embedded systems · IoT"
  ],
  "wamsTitle": [
    "WAMS",
    "WAMS"
  ],
  "wamsSubtitle": [
    "Managing audiovisual equipment over a network",
    "Audiovisuele apparatuur beheren via een netwerk"
  ],
  "wamsIntro": [
    "A team project for the audiovisual service at the Amsterdam University of Applied Sciences. A Pico 2 W reads equipment status and relays it to a web interface.",
    "Een teamproject voor de AV-dienst van de Hogeschool van Amsterdam. Een Pico 2 W leest de status van apparatuur uit en geeft die door aan een webinterface."
  ],
  "projectGoal": ["Project goal", "Projectdoel"],
  "projectTechnology": ["Technology", "Technologie"],
  "contribution": [
    "My contribution",
    "Mijn bijdrage"
  ],
  "wams1": [
    "Tested a ViewSonic display over Ethernet. Verified power-on, standby, wake and all four input selections by reading the reported state back from the display.",
    "Testte een ViewSonic-scherm via Ethernet. Bevestigde aanzetten, stand-by, ontwaken en alle vier de ingangen door de gemelde status van het scherm terug te lezen."
  ],
  "wams2": [
    "Built and flashed Pico firmware, set up the Docker environment on Ubuntu and verified that the Pico and display could be seen and used from the web interface.",
    "Bouwde en flashte Pico-firmware, installeerde de Docker-omgeving op Ubuntu en controleerde of de Pico en het scherm zichtbaar en bruikbaar waren via de webinterface."
  ],
  "wams3": [
    "Worked on integrating a networked power distribution unit (PDU) and documented the setup and test steps for handover.",
    "Werkte aan de integratie van een netwerkgestuurde stroomverdeler (PDU) en documenteerde de installatie- en teststappen voor de overdracht."
  ],
  "wamsDetails": ["Design and testing", "Ontwerp en tests"],
  "wamsDesignTitle": ["System design", "Systeemontwerp"],
  "wamsDesign": [
    "WAMS uses Wi-Fi for server communication and Ethernet for local equipment.",
    "WAMS gebruikt wifi voor de verbinding met de server en Ethernet voor apparatuur in het lokaal."
  ],
  "wamsTestTitle": ["Test approach", "Testaanpak"],
  "wamsTest": [
    "I sent commands to the ViewSonic display and read back its reported state to check the response. I also used the web interface to check that the Pico and display were visible and could be operated.",
    "Ik stuurde opdrachten naar het ViewSonic-scherm en las de gemelde status terug om de reactie te controleren. Via de webinterface controleerde ik ook of de Pico en het scherm zichtbaar en te bedienen waren."
  ],
  "metricDisplay": [
    "display test steps confirmed",
    "schermtests bevestigd"
  ],
  "metricInputs": [
    "inputs verified",
    "ingangen getest"
  ],
  "otherTitle": [
    "More projects",
    "Meer projecten"
  ],
  "busTitle": [
    "Smart Bus Stop",
    "Slimme bushalte"
  ],
  "busSummary": [
    "A Smart Cities design for passenger information and automatic door control.",
    "Een Smart Cities-ontwerp voor reizigersinformatie en automatische deurbediening."
  ],
  "busMore": [
    "I worked on the system design for an ESP32-S3 prototype. The design specifies an OLED display for passenger information and a capacitive sensor with a servo for the door mechanism.",
    "Ik werkte aan het systeemontwerp van een ESP32-S3-prototype. Het ontwerp gebruikt een OLED-display voor reizigersinformatie en een capacitieve sensor met servomotor voor de deurbediening."
  ],
  "robotTitle": [
    "Kobuki Security Robot",
    "Kobuki-beveiligingsrobot"
  ],
  "robotSummary": [
    "A mobile robot with a camera and web-based controls.",
    "Een mobiele robot met een camera en bediening via het web."
  ],
  "robotMore": [
    "I worked with a Raspberry Pi and a Kobuki mobile base, connecting hardware, camera input and controls over a network.",
    "Ik werkte met een Raspberry Pi en een mobiel Kobuki-platform en bracht de hardware, het camerabeeld en de bediening samen via het netwerk."
  ],
  "weatherTitle": [
    "Weather station",
    "Weerbox"
  ],
  "weatherSummary": [
    "An ESP32-S3 weather station connected to a web app.",
    "Een weerstation met ESP32-S3 en een koppeling met een webapp."
  ],
  "weatherMore": [
    "I developed the prototype, processed sensor readings and connected the embedded hardware to a web application.",
    "Ik ontwikkelde het prototype, verwerkte sensormetingen en koppelde de embedded hardware aan een webapplicatie."
  ],
  "creatorSummary": [
    "Independent web projects and online tools.",
    "Zelfstandige webprojecten en online tools."
  ],
  "creatorMore": [
    "I build websites and tools with HTML, CSS, JavaScript and API integrations. I also manage domains, subdomains and publishing through GitHub Pages.",
    "Ik bouw websites en tools met HTML, CSS, JavaScript en API-integraties. Ik beheer ook domeinen, subdomeinen en publicatie via GitHub Pages."
  ],
  "serverTitle": [
    "Linux server administration",
    "Linux-serverbeheer"
  ],
  "serverSummary": [
    "Hosting and maintaining game servers on Ubuntu.",
    "Gameservers hosten en onderhouden op Ubuntu."
  ],
  "serverMore": [
    "I set up an Ubuntu VPS for Minecraft servers and configured remote access and permissions for other administrators. I have worked with Tailscale, CasaOS and Crafty Controller.",
    "Ik richtte een Ubuntu-VPS in voor Minecraft-servers en configureerde toegang op afstand en rechten voor medebeheerders. Ik werkte met Tailscale, CasaOS en Crafty Controller."
  ],
  "personal": [
    "Independent project",
    "Eigen project"
  ],
  "details": [
    "Project details",
    "Projectdetails"
  ],
  "aboutTitle": [
    "About me",
    "Over mij"
  ],
  "aboutText": [
    "I study Computer Engineering at the Amsterdam University of Applied Sciences. I enjoy finding out where a system breaks, testing a fix on real hardware and documenting the result so someone else can reproduce it.",
    "Ik studeer Technische Informatica aan de Hogeschool van Amsterdam. Ik zoek graag uit waar een systeem vastloopt, test een oplossing op echte hardware en leg het resultaat vast zodat iemand anders het kan reproduceren."
  ],
  "education": [
    "Education",
    "Opleiding"
  ],
  "degree": [
    "HBO-ICT · Computer Engineering",
    "HBO-ICT · Technische Informatica"
  ],
  "hva": [
    "Amsterdam University of Applied Sciences",
    "Hogeschool van Amsterdam"
  ],
  "currentStudy": [
    "2024–present · First-year certificate earned · Embedded & Robotics Engineering profile",
    "2024–heden · Propedeuse behaald · Profiel Embedded & Robotica Engineer"
  ],
  "havo": [
    "HAVO · Science & Technology and Science & Health",
    "HAVO · Natuur & Techniek en Natuur & Gezondheid"
  ],
  "havoDetail": [
    "Vox-College · 2019–2024 · Diploma earned",
    "Vox-College · 2019–2024 · Diploma behaald"
  ],
  "experience": [
    "Earlier internships",
    "Eerdere stages"
  ],
  "restaurant": [
    "Worked with colleagues and supported daily restaurant operations.",
    "Ondersteunde dagelijkse restaurantwerkzaamheden en werkte samen met collega’s."
  ],
  "sanquin": [
    "Prepared information materials and helped set up a teaching and test lab.",
    "Bereidde informatiemateriaal voor en hielp bij de inrichting van een leer- en testlaboratorium."
  ],
  "skillsTitle": [
    "Technical skills",
    "Technische vaardigheden"
  ],
  "embedded": [
    "Embedded & networking",
    "Embedded en netwerken"
  ],
  "software": [
    "Programming & web",
    "Programmeren en web"
  ],
  "infra": [
    "Infrastructure & tools",
    "Infrastructuur en tools"
  ],
  "langTitle": [
    "Languages",
    "Talen"
  ],
  "langContent": [
    "Dutch (native), English (basic)",
    "Nederlands (moedertaal), Engels (basisniveau)"
  ],
  "contactTitle": ["Internship and contact", "Stage en contact"],
  "footerText": [
    "From February 2027 I am looking for an HBO-ICT work placement in embedded systems, IoT or technical software development.",
    "Vanaf februari 2027 zoek ik een HBO-ICT-meewerkstage in embedded systems, IoT of technische softwareontwikkeling."
  ],
  "internshipRequirements": [
    "The placement follows HvA guidelines: 100 working days with supervision by someone with a relevant degree from a university of applied sciences.",
    "De stage volgt de richtlijnen van de HvA: 100 werkdagen met begeleiding door iemand met een relevante hbo-opleiding."
  ],
  "hvaGuidelines": ["HvA internship guidelines (Dutch)", "Stagerichtlijnen van de HvA"],
  "top": [
    "Back to top",
    "Naar boven"
  ],
  "tagWebUi": [
    "Web UI",
    "Webinterface"
  ],
  "tagSensors": [
    "Sensors",
    "Sensoren"
  ],
  "tagWebApp": [
    "Web app",
    "Webapp"
  ]
};
const switcher = document.querySelector(".languages");
const buttons = [...switcher.querySelectorAll("button[data-lang]")];
function switchLanguage(language) {
  const index = language === "nl" ? 1 : 0;
  document.documentElement.lang = language;
  for (const element of document.querySelectorAll("[data-copy]")) {
    element.textContent = copy[element.dataset.copy][index];
  }
  for (const element of document.querySelectorAll("[data-label]")) {
    element.setAttribute("aria-label", copy[element.dataset.label][index]);
  }
  for (const element of document.querySelectorAll("[data-meta]")) {
    element.content = copy[element.dataset.meta][index];
  }
  for (const button of buttons) {
    button.setAttribute("aria-pressed", String(button.dataset.lang === language));
  }
}

function languageFromUrl() {
  return new URLSearchParams(location.search).get("lang") === "en" ? "en" : "nl";
}

for (const button of buttons) {
  button.addEventListener("click", () => {
    const language = button.dataset.lang;
    const url = new URL(location.href);
    url.searchParams.set("lang", language);
    try {
      history.replaceState(null, "", url);
    } catch (error) {
      // The switch also works when opening index.html directly from the file system.
      if (error.name !== "SecurityError") throw error;
    }
    switchLanguage(language);
  });
}

switchLanguage(languageFromUrl());
switcher.hidden = false;

