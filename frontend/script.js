const projectList = document.getElementById("projectList");
const projectForm = document.getElementById("projectForm");

// Load all projects
async function loadProjects() {
    try {
        const response = await fetch("https://personal-portfolio-backend-ngzj.onrender.com/api/projects");
        const projects = await response.json();

        projectList.innerHTML = "";

        projects.forEach(project => {
            projectList.innerHTML += `
                <div class="card">
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <p><strong>Technologies:</strong> ${project.technologies}</p>
                    <p><a href="${project.github}" target="_blank">GitHub</a></p>
                    <p><a href="${project.liveDemo}" target="_blank">Live Demo</a></p>
                </div>
            `;
        });
    } catch (error) {
        console.log(error);
    }
}

// Add new project
projectForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const project = {
        title: document.getElementById("title").value,
        description: document.getElementById("description").value,
        technologies: document.getElementById("technologies").value,
        github: document.getElementById("github").value,
        liveDemo: document.getElementById("liveDemo").value
    };

    try {
        await fetch("https://personal-portfolio-backend-ngzj.onrender.com/api/projects", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(project)
        });

        projectForm.reset();
        loadProjects();
    } catch (error) {
        console.log(error);
    }
});

// Load projects when page opens
loadProjects();