const STORAGE_KEY = "jerexStudentPortfolio_v2";

let database = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {
    activities: [
        {
            id: 101,
            title: "Activity 1",
            category: "Programming",
            description: "Programming laboratory exercise and coding output #1.",
            date: "2026-10-01",
            tech: "Java, NetBeans",
            image: "",
            file: ""
        },
        {
            id: 102,
            title: "Activity 2",
            category: "Programming",
            description: "Programming laboratory exercise and coding output #2.",
            date: "2026-10-08",
            tech: "Java, NetBeans",
            image: "",
            file: ""
        },
        {
            id: 103,
            title: "Activity 3",
            category: "Programming",
            description: "Programming laboratory exercise and coding output #3.",
            date: "2026-10-15",
            tech: "Java, NetBeans",
            image: "",
            file: ""
        },
        {
            id: 104,
            title: "Activity 4",
            category: "Programming",
            description: "Programming laboratory exercise and coding output #4.",
            date: "2026-10-22",
            tech: "Java, NetBeans",
            image: "",
            file: ""
        },
        {
            id: 105,
            title: "Activity 5",
            category: "Programming",
            description: "Programming laboratory exercise and coding output #5.",
            date: "2026-10-29",
            tech: "Java, NetBeans",
            image: "",
            file: ""
        },
        {
            id: 106,
            title: "Activity 6",
            category: "Programming",
            description: "Programming laboratory exercise and coding output #6.",
            date: "2026-11-05",
            tech: "Java, NetBeans",
            image: "",
            file: ""
        },
        {
            id: 107,
            title: "Activity 7",
            category: "Programming",
            description: "Programming laboratory exercise and coding output #7.",
            date: "2026-11-12",
            tech: "Java, NetBeans",
            image: "",
            file: ""
        },
        {
            id: 108,
            title: "Activity 8",
            category: "Programming",
            description: "Programming laboratory exercise and coding output #8.",
            date: "2026-11-19",
            tech: "Java, NetBeans",
            image: "",
            file: ""
        },
        {
            id: 109,
            title: "Activity 9",
            category: "Programming",
            description: "Programming laboratory exercise and coding output #9.",
            date: "2026-11-24",
            tech: "Java, NetBeans",
            image: "",
            file: ""
        },
        {
            id: 110,
            title: "Activity 10",
            category: "Programming",
            description: "Programming laboratory exercise and coding output #10.",
            date: "2026-11-27",
            tech: "Java, NetBeans",
            image: "",
            file: ""
        },
        {
            id: 111,
            title: "Activity 11",
            category: "Programming",
            description: "Programming laboratory exercise and coding output #11.",
            date: "2026-11-30",
            tech: "Java, NetBeans",
            image: "",
            file: ""
        },
        {
            id: 112,
            title: "Activity 12",
            category: "Programming",
            description: "Programming laboratory exercise and coding output #12.",
            date: "2026-12-02",
            tech: "Java, NetBeans",
            image: "",
            file: ""
        },
        {
            id: 2,
            title: "NBSC Campus Map",
            category: "Web Development",
            description: "A responsive campus map website designed to help students and visitors locate campus facilities.",
            date: "2026-12-01",
            tech: "HTML, CSS, JavaScript, Leaflet",
            image: "",
            file: ""
        },
        {
            id: 3,
            title: "Java OOP Exercises",
            category: "Java Projects",
            description: "Practice exercises demonstrating encapsulation, inheritance, polymorphism, and abstraction.",
            date: "2026-11-28",
            tech: "Java, NetBeans",
            image: "",
            file: ""
        }
    ],
    projects: [
        {
            id: 4,
            title: "NBSC Campus Map",
            category: "Web Development",
            description: "An interactive digital campus map with searchable facilities and location information.",
            date: "2026-12-01",
            tech: "HTML, CSS, JavaScript",
            image: "",
            file: ""
        },
        {
            id: 5,
            title: "Text Editor System",
            category: "Java Projects",
            description: "A Java desktop application featuring text editing, saving, and undo functionality.",
            date: "2026-11-03",
            tech: "Java, Swing, NetBeans",
            image: "",
            file: ""
        },
        {
            id: 6,
            title: "Mr. Chicken Website",
            category: "Web Development",
            description: "A responsive promotional website featuring a food menu, business information, and shopping cart interface.",
            date: "2026-11-20",
            tech: "HTML, CSS, JavaScript",
            image: "",
            file: ""
        }
    ],
    certificates: []
};

function saveDatabase() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(database));
    } catch (error) {
        alert("Storage limit reached. Use smaller images or export your backup.");
    }
}

let currentCategory = "All";

function renderActivities() {
    const grid = document.getElementById("activityGrid");
    const search = document.getElementById("searchInput").value.toLowerCase();

    const filtered = database.activities.filter(item => {
        const matchesCategory =
            currentCategory === "All" ||
            item.category === currentCategory;

        const matchesSearch =
            item.title.toLowerCase().includes(search);

        return matchesCategory && matchesSearch;
    });

    grid.innerHTML = "";

    if (!filtered.length) {
        grid.innerHTML = '<div class="empty">No activities found.</div>';
        return;
    }

    filtered.forEach(item => {
        const card = document.createElement("article");
        card.className = "activity-card";

        const image = item.image
            ? `<img class="card-image" src="${item.image}" alt="">`
            : `<div class="card-image">ACADEMIC WORK</div>`;

        card.innerHTML = `
            ${image}
            <div class="card-body">
                <span class="category">${escapeHTML(item.category || "Other")}</span>
                <h3>${escapeHTML(item.title)}</h3>
                <p>${escapeHTML(item.description)}</p>
                <span class="card-date">${escapeHTML(item.date || "Date not specified")}</span>
                <div class="card-actions">
                    <button onclick="viewDetails(${item.id},'activities')">
                        VIEW DETAILS ↗
                    </button>
                </div>
            </div>
        `;

        grid.appendChild(card);
    });
}

function renderProjects() {
    const grid = document.getElementById("projectGrid");
    grid.innerHTML = "";

    database.projects.forEach(item => {
        const card = document.createElement("article");
        card.className = "project-card";

        const image = item.image
            ? `<img class="card-image" src="${item.image}" alt="">`
            : `<div class="project-image">PROJECT</div>`;

        card.innerHTML = `
            ${image}
            <div class="card-body">
                <span class="category">${escapeHTML(item.category || "Project")}</span>
                <h3>${escapeHTML(item.title)}</h3>
                <p>${escapeHTML(item.description)}</p>

                <div class="card-actions">
                    <button onclick="viewDetails(${item.id},'projects')">
                        VIEW DETAILS ↗
                    </button>
                    ${item.file ? `<a href="${item.file}" download="${escapeHTML(item.fileName || 'project-file')}">SOURCE FILE ↓</a>` : ""}
                </div>

                <div class="skill-tags">
                    ${(item.tech || "").split(",").filter(Boolean)
                        .map(t => `<span>${escapeHTML(t.trim())}</span>`).join("")}
                </div>
            </div>
        `;

        grid.appendChild(card);
    });
}

function renderCertificates() {
    const grid = document.getElementById("certificateGrid");
    grid.innerHTML = "";

    if (!database.certificates.length) {
        grid.innerHTML = '<div class="empty">Your certificates and achievements will appear here.</div>';
        return;
    }

    database.certificates.forEach(item => {
        const card = document.createElement("article");
        card.className = "certificate-card";

        card.innerHTML = `
            ${item.image
                ? `<img class="card-image" src="${item.image}" alt="">`
                : `<div style="font-size:35px;color:#5686ed">✦</div>`}
            <h3>${escapeHTML(item.title)}</h3>
            <p>${escapeHTML(item.description)}</p>
            <p>${escapeHTML(item.date || "")}</p>
            ${item.file
                ? `<a href="${item.file}" download="${escapeHTML(item.fileName || 'certificate')}">VIEW CERTIFICATE ↗</a>`
                : ""}
        `;

        grid.appendChild(card);
    });
}

document.getElementById("filters").addEventListener("click", function(e) {
    if (!e.target.matches(".filter")) return;

    document.querySelectorAll(".filter").forEach(btn => {
        btn.classList.remove("active");
    });

    e.target.classList.add("active");
    currentCategory = e.target.dataset.category;

    renderActivities();
});

document.getElementById("searchInput").addEventListener("input", renderActivities);

function openAdmin() {
    document.getElementById("adminModal").classList.add("show");
    renderAdminList();
}

function closeModal(id) {
    document.getElementById(id).classList.remove("show");
}

function renderAdminList() {
    const list = document.getElementById("adminList");
    list.innerHTML = "";

    ["activities", "projects", "certificates"].forEach(type => {
        database[type].forEach(item => {
            const row = document.createElement("div");
            row.className = "admin-row";

            const title = document.createElement("span");
            title.textContent = item.title + " (" + type + ")";

            const actions = document.createElement("div");

            const edit = document.createElement("button");
            edit.textContent = "EDIT";
            edit.onclick = () => editItem(item.id, type);

            const remove = document.createElement("button");
            remove.textContent = "DELETE";
            remove.onclick = () => deleteItem(item.id, type);

            actions.append(edit, remove);
            row.append(title, actions);
            list.appendChild(row);
        });
    });

    if (!list.children.length) {
        list.innerHTML = '<div class="empty">No content available.</div>';
    }
}

document.getElementById("adminForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const id = document.getElementById("editId").value;
    const type = document.getElementById("contentType").value;

    const imageFile = document.getElementById("itemImage").files[0];
    const attachment = document.getElementById("itemFile").files[0];

    const oldItem = id ? findItem(Number(id)) : null;

    const image = imageFile
        ? await compressImage(imageFile)
        : oldItem?.item.image || "";

    const file = attachment
        ? await fileToBase64(attachment)
        : oldItem?.item.file || "";

    const item = {
        id: id ? Number(id) : Date.now(),
        title: document.getElementById("itemTitle").value.trim(),
        category: document.getElementById("itemCategory").value.trim(),
        description: document.getElementById("itemDescription").value.trim(),
        date: document.getElementById("itemDate").value,
        tech: document.getElementById("itemTech").value.trim(),
        image,
        file,
        fileName: attachment?.name || oldItem?.item.fileName || ""
    };

    if (id && oldItem) {
        database[oldItem.type] = database[oldItem.type].filter(
            x => x.id !== Number(id)
        );
    }

    database[type].push(item);

    saveDatabase();
    resetForm();
    renderAll();
    renderAdminList();

    alert("Content saved successfully!");
});

function findItem(id) {
    for (const type of ["activities", "projects", "certificates"]) {
        const item = database[type].find(x => x.id === id);
        if (item) return { item, type };
    }
    return null;
}

function editItem(id, type) {
    const item = database[type].find(x => x.id === id);
    if (!item) return;

    document.getElementById("editId").value = item.id;
    document.getElementById("contentType").value = type;
    document.getElementById("itemTitle").value = item.title;
    document.getElementById("itemCategory").value = item.category;
    document.getElementById("itemDescription").value = item.description;
    document.getElementById("itemDate").value = item.date;
    document.getElementById("itemTech").value = item.tech;

    document.getElementById("adminForm").scrollIntoView({
        behavior: "smooth"
    });
}

function deleteItem(id, type) {
    if (!confirm("Are you sure you want to delete this content?")) return;

    database[type] = database[type].filter(item => item.id !== id);

    saveDatabase();
    renderAll();
    renderAdminList();
}

function resetForm() {
    document.getElementById("adminForm").reset();
    document.getElementById("editId").value = "";
}

function compressImage(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = event => {
            const image = new Image();

            image.onload = () => {
                const canvas = document.createElement("canvas");
                const maxWidth = 1000;
                const scale = Math.min(1, maxWidth / image.width);

                canvas.width = image.width * scale;
                canvas.height = image.height * scale;

                const ctx = canvas.getContext("2d");
                ctx.drawImage(image, 0, 0, canvas.width, canvas.height);

                resolve(canvas.toDataURL("image/jpeg", 0.75));
            };

            image.onerror = reject;
            image.src = event.target.result;
        };

        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

function viewDetails(id, type) {
    const item = database[type].find(x => x.id === id);
    if (!item) return;

    const content = document.getElementById("detailsContent");

    content.innerHTML = `
        <div class="eyebrow">${escapeHTML(item.category || type)}</div>
        <h2>${escapeHTML(item.title)}</h2>

        ${item.image
            ? `<img class="card-image" src="${item.image}" alt="">`
            : ""}

        <p>${escapeHTML(item.description)}</p>
        <p><b>Date completed:</b> ${escapeHTML(item.date || "Not specified")}</p>
        <p><b>Technologies:</b> ${escapeHTML(item.tech || "Not specified")}</p>

        ${item.file
            ? `<a href="${item.file}" download="${escapeHTML(item.fileName || 'attachment')}" class="btn primary">Download Attachment ↓</a>`
            : ""}
    `;

    document.getElementById("detailsModal").classList.add("show");
}

const profileUploadInput = document.getElementById("profileUpload");
if (profileUploadInput) {
    profileUploadInput.addEventListener("change", async function() {
        const file = this.files[0];
        if (!file) return;

        const image = await compressImage(file);

        try {
            localStorage.setItem("jerexProfilePhoto", image);
            displayProfile();
        } catch {
            alert("Image is too large. Please choose a smaller image.");
        }
    });
}

function displayProfile() {
    const saved = localStorage.getItem("jerexProfilePhoto");
    const area = document.getElementById("profilePlaceholder");

    if (!area) return;

    if (saved) {
        const img = document.createElement("img");
        img.src = saved;
        img.className = "profile-image";
        img.alt = "Profile photo";
        img.id = "profilePlaceholder";
        area.replaceWith(img);
    }
}

function exportBackup() {
    const data = JSON.stringify(database, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "student-portfolio-backup.json";
    link.click();

    URL.revokeObjectURL(url);
}

function importBackup(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
        try {
            const imported = JSON.parse(reader.result);

            if (
                !Array.isArray(imported.activities) ||
                !Array.isArray(imported.projects) ||
                !Array.isArray(imported.certificates)
            ) {
                throw new Error("Invalid backup");
            }

            if (!confirm("Replace your current portfolio data?")) return;

            database = imported;
            saveDatabase();
            renderAll();
            renderAdminList();

            alert("Backup imported successfully!");
        } catch {
            alert("Invalid backup file.");
        }
    };

    reader.readAsText(file);
}

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("contactName").value;
    const email = document.getElementById("contactEmail").value;
    const message = document.getElementById("contactMessage").value;

    const subject = encodeURIComponent("Portfolio Contact from " + name);

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message
    );

    window.location.href =
        "mailto:your.email@example.com?subject=" + subject + "&body=" + body;
});

document.getElementById("menuBtn").addEventListener("click", () => {
    document.getElementById("navigation").classList.toggle("open");
});

document.querySelectorAll("#navigation a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("navigation").classList.remove("open");
    });
});

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function renderAll() {
    renderActivities();
    renderProjects();
    renderCertificates();
}

document.getElementById("year").textContent = new Date().getFullYear();

displayProfile();
renderAll(); 
