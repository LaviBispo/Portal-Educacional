fetch("http://localhost:3000/alunos").then(response => {
    if(!response.ok){
        alert("Ocorreu um erro")
    }

    return response.json()
}).then(data => {
    const lista = document.getElementById("containerAlunos")

    data.forEach(function(aluno) {
        const alunoItem = document.createElement("div")

        alunoItem.innerHTML = ` 
        <hr>
        <h3>${aluno.nome}</h3>
        <p>${aluno.email}</p>
        `
        lista.appendChild(alunoItem)
    })
})


fetch("http://localhost:3000/professores").then(response => {
    if(!response.ok){
        alert("Ocorreu um erro")
    }

    return response.json()
}).then(data => {
    const lista = document.getElementById("containerProfessores")

    data.forEach(function(professores) {
        const professoresItem = document.createElement("div")

        professoresItem.innerHTML = ` 
        <hr>
        <h3>${professores.nome}</h3>
        <p>${professores.disciplina}</p>
        `
        lista.appendChild(professoresItem)
    })
})