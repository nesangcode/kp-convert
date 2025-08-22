async function uploadFile() {
    const input = document.getElementById('fileInput');
    const file = input.files[0];
    if (!file) {
        alert("Please select a file.");
        return;
    }

    const formData = new FormData();
    formData.append("photo", file);

    try {
        const response = await fetch("http://localhost:5050/upload", {
            method: "POST",
            body: formData
        });

        if (!response.ok) {
            throw new Error("Upload failed");
        }

        console.log(response.ok)

        const jsonData = await response.json();
        console.log(jsonData)
        updateTable(jsonData);
    } catch (error) {
        console.error("Error uploading file:", error);
    }
}

function updateTable(data) {
    const header = document.getElementById("tableHeader");
    const body = document.getElementById("tableBody");

    // Clear previous content
    header.innerHTML = "";
    body.innerHTML = "";

    if (data.length === 0) {
        body.innerHTML = "<tr><td colspan='100%'>No data</td></tr>";
        return;
    }

    // Create header row
    Object.keys(data[0]).forEach(key => {
        const th = document.createElement("th");
        th.textContent = key;
        header.appendChild(th);
    });

    // Create data rows
    data.forEach(row => {
        const tr = document.createElement("tr");
        Object.values(row).forEach(value => {
            const td = document.createElement("td");
            td.textContent = value;
            tr.appendChild(td);
        });
        body.appendChild(tr);
    });
}
