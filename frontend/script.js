document.getElementById("loadBtn").addEventListener("click", loadTeachers);

async function loadTeachers() {

    const response = await fetch("http://localhost:3000/teachers");

    const teachers = await response.json();

    let output = "";

    teachers.forEach(teacher => {
        output += `
            <div class="teacher">
                <h3>${teacher.name}</h3>
                <p>ID : ${teacher.id}</p>
            </div>
        `;
    });

    document.getElementById("teachers").innerHTML = output;
}