const skills = [
    {
        title: "Java",
        icon: `<i class="fa-brands fa-java"></i>`
    },

    {
        title: "MySQL",
        icon: `<i class="fa-solid fa-database"></i>`
    },

    {
        title: "JavaScript",
        icon: `<i class="fa-brands fa-js"></i>`
    },

    {
        title: "Scratch",
        icon: `<i class="fa-regular fa-face-grin"></i>`
    },

    {
        title: "Git",
        icon: `<i class="fa-brands fa-gitlab"></i>`
    },

    {
        title: "HTML",
        icon: `<i class="fa-brands fa-html5"></i>`
    },

    {
        title: "CSS",
        icon: `<i class="fa-brands fa-css3-alt"></i>`
    },

    {
        title: "Deluge",
        icon: `<i class="fa-solid fa-code"></i>`
    }
];

const contacts = [
    {
        title: "Cliq",
        content: "Mahakamalesh K",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" height="2rem" 
        viewBox="0 -960 960 960" width="2rem" fill="#0009ac"><path 
        d="M348.5-531.5Q360-543 360-560t-11.5-28.5Q337-600 320-600t-28.5 11.5Q280-577 
        280-560t11.5 28.5Q303-520 320-520t28.5-11.5Zm160 0Q520-543 520-560t-11.5-28.5Q497-600 
        480-600t-28.5 11.5Q440-577 440-560t11.5 28.5Q463-520 480-520t28.5-11.5Zm160 0Q680-543 
        680-560t-11.5-28.5Q657-600 640-600t-28.5 11.5Q600-577 600-560t11.5 28.5Q623-520 
        640-520t28.5-11.5ZM80-80v-720q0-33 23.5-56.5T160-880h640q33 0 56.5 23.5T880-800v480q0 
        33-23.5 56.5T800-240H240L80-80Zm126-240h594v-480H160v525l46-45Zm-46 0v-480 480Z"/></svg>`
        //icon: `<i class="fa-regular fa-message"></i>`
    },

    {
        title: "Emp.ID",
        content: "ZSTTK416/25",
        icon: `<i class="fa-regular fa-id-badge"></i>`
    },

    {
        title: "Email",
        content: "mahakamalesh.k@zohocorp.com",
        icon: `<i class="fa-regular fa-address-book"></i>`
    },

    {
        title: "GitHub",
        content: "https://github.com/MahakamaleshK",
        icon: `<i class="fa-brands fa-github"></i>`
    }
]

const projects = [

    {
        title: "GitChat",
        category: "groupProject",
        image: "images/gitChat.png",
        desc: "Automated i18n flow via cliq bot (Trade show project)",
        code: `window.open('https://github.com/Janani-Muthuvadivel/GitChat.git', 'blank');`,
        preview: `window.open('https://cliq.zoho.in/company/60002085329/bots/gitlingo', 'blank');`,
        tech: ["Java", "Deluge"]
    },

    {
        title: "Contact Management System",
        category: "java",
        image: "images/cms.png",
        desc: "Application in console with DB connection",
        code: `window.open('https://github.com/MahakamaleshK/DataBaseConnection-Project-Contact-Management-System-.git', 'blank');`,
        preview: `window.open('', 'blank');`,
        tech: ["Java"]
    },

    {
        title: "Array Deque",
        category: "java",
        image: "images/adq.png",
        desc: "Data structure implementation",
        code: `window.open('https://github.com/MahakamaleshK/Own-ArrayDeque-Implementation.git', 'blank');`,
        preview: `window.open('', 'blank');`,
        tech: ["Java"]
    },

    {
        title: "Planets",
        category: "js",
        image: "images/planets.png",
        desc: "Planets overview using nodeJS",
        code: `window.open('https://github.com/MahakamaleshK/ExplorePlanets_NodeJs.git', 'blank');`,
        preview: `window.open('', 'blank')`,
        tech: ["NodeJS"]
    },

    {
        title: "Zoho Timeline",
        category: "js",
        image: "images/ztl.png",
        desc: "Zoho timeline with exploring prodects and peoples of zoho",
        code: `window.open('https://github.com/MahakamaleshK/ZOHO-timeline.git', 'blank');`,
        preview: `window.open('https://mahakamaleshk.github.io/ZOHO-timeline/', 'blank')`,
        tech: ["JS", "HTML", "CSS"]
    },

    {
        title: "Ram Nath Kovind",
        category: "groupProject",
        image: "images/rnk.png",
        desc: "Web page of Ram Nath Kovind",
        code: "",
        preview: `window.open('https://cherry6628.github.io/RamNathKovindWebsite/', 'blank');`,
        tech: ["HTML", "CSS", "JS"]
    },

    {
        title: "Rock Paper Scissor",
        category: "js",
        image: "images/rps.png",
        desc: "Rock-Paper-Scissors-Lizard-Spock game",
        code: `window.open('https://github.com/MahakamaleshK/RockPaperScissor.git', 'blank');`,
        preview: `window.open('https://mahakamaleshk.github.io/RockPaperScissor/rockpapersissor.html', 'blank')`,
        tech: ["HTML", "CSS", "JS"]
    },

    {
        title: "Pattern printing",
        category: "js",
        image: "images/pattern.png",
        desc: "Printed 25 patten in console",
        code: `window.open('https://github.com/MahakamaleshK/PatternPrinting.git', 'blank');`,
        preview: `window.open('https://mahakamaleshk.github.io/PatternPrinting/Assignment_003.html', 'blank')`,
        tech: ["JS"]
    },

    {
        title: "HackerRanking",
        category: "htmlcss",
        image: "images/hr.png",
        desc: "Recreated UI with HTML and CSS",
        code: `window.open('https://github.com/MahakamaleshK/HackerRank-recreation-by-htmlCss.git', 'blank');`,
        preview: `window.open('https://mahakamaleshk.github.io/HackerRank-recreation-by-htmlCss/Landing-page.html', 'blank');`,
        tech: ["HTML", "CSS"]
    },

    {
        title: "Recreated Page",
        category: "htmlcss",
        image: "images/rpip.png",
        desc: "Recreated UI with HTML and CSS",
        code: `window.open('https://github.com/MahakamaleshK/RecreatedPixelarityPage.git', 'blank');`,
        preview: `window.open('https://mahakamaleshk.github.io/RecreatedPixelarityPage/recreatingpage.html', 'blank')`,
        tech: ["HTML", "CSS"]
    },

    {
        title: "Recreated Page",
        category: "htmlcss",
        image: "images/rpp.png",
        desc: "Recreated UI with HTML and CSS",
        code: `window.open('https://github.com/MahakamaleshK/RecreatedPhantomPage.git', 'blank');`,
        preview: `window.open('https://mahakamaleshk.github.io/RecreatedPhantomPage/Grid-animation%20.html', 'blank')`,
        tech: ["HTML", "CSS"]
    },

    {
        title: "Tower Defense",
        category: "scratch",
        image: "images/tw.png",
        desc: "Game built using scratch",
        code: `window.open('', 'blank');`,
        preview: `window.open('https://scratch.mit.edu/projects/1192728121', 'blank');`,
        tech: ["Scratch"]
    },

    {
        title: "Archimedean spiral",
        category: "scratch",
        image: "images/spiral.png",
        desc: "Shapes drawing using scratch",
        code: `window.open('', 'blank');`,
        preview: `window.open('https://scratch.mit.edu/projects/1185065198', 'blank');`,
        tech: ["Scratch"]
    },

    {
        title: "Scan and Print",
        category: "scratch",
        image: "images/scan.png",
        desc: "Scanning using scratch",
        code: `window.open('', 'blank');`,
        preview: `window.open('https://scratch.mit.edu/projects/1185946298', 'blank');`,
        tech: ["Scratch"]
    }

];

const tools = [
    { 
        name: "Zoho code", 
        icon: `images/zohocode.png`,
        width:"40"
    },

    { 
        name: "GitHub", 
        icon: `images/github.png`,
        width:"40"
    },

    { 
        name: "VS Code", 
        icon: `images/vsCode.png`,
        width:"40"
    },

    { 
        name: "Postman", 
        icon: `images/postman.png`,
        width:"40" 
    },

    { 
        name: "Eclipse", 
        icon: `images/eclipse.png`,
        width:"40" 
    },

    { 
        name: "ChatGPT", 
        icon: `images/gpt.png`,
        width:"40"
    },

    { 
        name: "Gemini", 
        icon: `images/gemini.png`,
        width:"40"
    },

    { 
        name: "Stitch", 
        icon: `images/stitchAI.png`,
        width:"40"
    }
];

const container = document.getElementById("tools-container");

    tools.forEach(tool => {
        const card = document.createElement("div");
        card.classList.add("skill-card");
        card.innerHTML = `<img src="${tool.icon}" width="${tool.width}"><br><br>${tool.name}`;
        container.appendChild(card);
    });



const skillsContainer = document.getElementById("skills-container");

skills.forEach(skill => {
    const card = document.createElement("div");
    card.className = "skill-card";
    card.innerHTML = `<span id="icon-decor">${skill.icon}</span><br><br>${skill.title}`;
    skillsContainer.appendChild(card);
});

const contactContainer = document.getElementById("contactContainer");

contacts.forEach((contact,index) => {
    const card = document.createElement("div");
    card.className = "contact-card";
    card.innerHTML = `<span id="contact-icons">${contact.icon}</span><br><br>${contact.title}<br>${contact.content}`;
    if (index === 3) {
        card.style.cursor = "pointer";

        card.addEventListener("click", () => {
            window.open(contact.content, "_blank");
        });
    }
    contactContainer.appendChild(card);
})

const projectContainer = document.getElementById("projects-container");

function showProjects(data) {

    projectContainer.innerHTML = "";

    data.forEach(project => {

        const techStack = project.tech
            .map(t => `<span class="tech-badge">${t}</span>`)
            .join("");
        const card = document.createElement("div");
        card.className = "project-card";

        card.innerHTML = `

            <img src="${project.image}">
            <div class="project-content">
            <div class="descriptionDiv">
                <h3>${project.title}</h3>
                <p>${project.desc}</p>
            </div>
            <div class="tech-stack">
                ${techStack}
            </div>
            <div class="codeButtonDiv">
                <div class="codeButtonDiv">
                    ${project.code && !project.code.includes("window.open('',") ?
                `<button class="codeButton" onClick="${project.code}">Code</button>` : ""}

                    ${project.preview && !project.preview.includes("window.open('',") ?
                `<button class="previewButton" onClick="${project.preview}">Preview</button>` : ""}
                </div>
            </div>
            </div>

            `;

        projectContainer.appendChild(card);

    });

}

showProjects(projects);


function filterProjects(category) {

    const filterBtns = document.querySelectorAll(".filters .buttons");

    filterBtns.forEach(btn => btn.classList.remove("active-filter"));

    event.target.classList.add("active-filter");

    if (category === "all") {

        showProjects(projects);

    } else {

        const filtered = projects.filter(p => p.category === category);
        showProjects(filtered);

    }

}


function scrollToProjects() {
    document.getElementById("projects").scrollIntoView({
        behavior: "smooth"
    });
}


const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("#nav-links a");

let current = "about";

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href").includes(current)) {
            link.classList.add("active");
        }
    });

});