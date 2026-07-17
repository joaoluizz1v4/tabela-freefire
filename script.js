// ==========================
// Sistema Campeonato Free Fire
// Parte 1
// ==========================

const criarBtn = document.getElementById("criar");
const tbodyTimes = document.getElementById("times");
const tbodyRanking = document.getElementById("ranking");
const tbodyHistorico = document.getElementById("historico");
const historico = document.getElementById("historico");
const tituloQueda = document.getElementById("tituloQueda");
const historico = document.getElementById("historico");

let campeonato = {
    totalQuedas: 0,
    quedaAtual: 1,
    times: []
};

// Pontuação por colocação
const pontosColocacao = {
    1: 12,
    2: 9,
    3: 8,
    4: 7,
    5: 6,
    6: 5,
    7: 4,
    8: 3,
    9: 2,
    10: 1,
    11: 0,
    12: 0
};

// ===========================
// Criar campeonato
// ===========================

criarBtn.addEventListener("click", () => {

    const qtdTimes = parseInt(document.getElementById("qtdTimes").value);
    const qtdQuedas = parseInt(document.getElementById("qtdQuedas").value);

    if(isNaN(qtdTimes) || isNaN(qtdQuedas)){
        alert("Preencha todos os campos.");
        return;
    }

    campeonato.totalQuedas = qtdQuedas;
    campeonato.quedaAtual = 1;
    campeonato.times = [];

    tbodyTimes.innerHTML = "";
    tbodyRanking.innerHTML = "";

    for(let i=1;i<=qtdTimes;i++){

        campeonato.times.push({
            nome:"",
            kills:0,
            colocacao:0,
            pontosColocacao:0,
            total:0
        });

        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>
                <input
                    type="text"
                    placeholder="Nome do Time"
                    id="nome${i}">
            </td>

            <td>
                <input
                    type="number"
                    min="0"
                    value="0"
                    id="kill${i}">
            </td>

            <td>

                <select id="top${i}">

                    <option value="1">Top 1</option>
                    <option value="2">Top 2</option>
                    <option value="3">Top 3</option>
                    <option value="4">Top 4</option>
                    <option value="5">Top 5</option>
                    <option value="6">Top 6</option>
                    <option value="7">Top 7</option>
                    <option value="8">Top 8</option>
                    <option value="9">Top 9</option>
                    <option value="10">Top 10</option>
                    <option value="11">Top 11</option>
                    <option value="12">Top 12</option>

                </select>

            </td>

        `;

        tbodyTimes.appendChild(tr);

    }

    atualizarRanking();

});

// ===========================
// Atualizar Ranking
// ===========================

function atualizarRanking(){

    tbodyRanking.innerHTML = "";

    campeonato.times.forEach((time,index)=>{

        const tr = document.createElement("tr");

        tr.innerHTML = `

            <td>${index+1}</td>

            <td>${time.nome || "-"}</td>

            <td>${time.kills}</td>

            <td>${time.pontosColocacao}</td>

            <td>${time.total}</td>

        `;

        tbodyRanking.appendChild(tr);

    });

}// ===========================
// Próxima Queda
// ===========================

const btnProxima = document.getElementById("proximaQueda");
if (colocacoesRepetidas()) {

    alert("Existem colocações repetidas.");

    return;

}

btnProxima.addEventListener("click", () => {

    if (!verificarColocacoes()) {
        return;
    }

    if (campeonato.times.length === 0) {
        alert("Crie o campeonato primeiro.");
        return;
    }
    campeonato.times[i].total =
    campeonato.times[i].kills +
    campeonato.times[i].pontosColocacao;

    for (let i = 0; i < campeonato.times.length; i++) {

    const nome = document.getElementById(`nome${i + 1}`).value.trim();

    const kills = parseInt(document.getElementById(`kill${i + 1}`).value) || 0;

    const colocacao = parseInt(document.getElementById(`top${i + 1}`).value);

    const pontosTopo = pontosColocacao[colocacao];

    // HISTÓRICO DA QUEDA
    const pontosPartida = kills + pontosTopo;

    const linha = document.createElement("tr");

    linha.innerHTML = `
        <td>${campeonato.quedaAtual}</td>
        <td>${nome === "" ? `Time ${i + 1}` : nome}</td>
        <td>${kills}</td>
        <td>Top ${colocacao}</td>
        <td>${pontosPartida}</td>
    `;

    historico.appendChild(linha);

    campeonato.times[i].nome = nome === "" ? `Time ${i + 1}` : nome;

    campeonato.times[i].kills += kills;

    campeonato.times[i].pontosColocacao += pontosTopo;

    campeonato.times[i].total =
        campeonato.times[i].kills +
        campeonato.times[i].pontosColocacao;
}

    // Ordena do maior para o menor

    campeonato.times.sort((a, b) => {

        if (b.total !== a.total)
            return b.total - a.total;

        if (b.kills !== a.kills)
            return b.kills - a.kills;

        return b.pontosColocacao - a.pontosColocacao;

    });

    atualizarRanking();

    // Última queda?

    if (campeonato.quedaAtual >= campeonato.totalQuedas) {
        tituloQueda.innerText = `Queda ${campeonato.quedaAtual}`;

        btnProxima.disabled = true;
        const pontosPartida = kills + pontosTopo;

const linha = document.createElement("tr");

linha.innerHTML = `
<td>${campeonato.quedaAtual}</td>
<td>${nome === "" ? `Time ${i+1}` : nome}</td>
<td>${kills}</td>
<td>${colocacao}</td>
<td>${pontosPartida}</td>
`;

historico.appendChild(linha);

        btnProxima.innerText = "Campeonato Encerrado";

        alert(
            `🏆 Campeão: ${campeonato.times[0].nome}\n\n` +
            `Pontuação: ${campeonato.times[0].total}`
        );

        return;

    }

    campeonato.quedaAtual++;

    alert(`Queda ${campeonato.quedaAtual} iniciada.`);

    // Limpa apenas kills e colocação

    for (let i = 0; i < campeonato.times.length; i++) {

        document.getElementById(`kill${i + 1}`).value = 0;

        document.getElementById(`top${i + 1}`).selectedIndex = 0;

    }

});

// ===========================
// Atualizar Ranking
// ===========================

function atualizarRanking() {

    tbodyRanking.innerHTML = "";

    campeonato.times.forEach((time, index) => {

        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${time.nome}</td>
            <td>${time.kills}</td>
            <td>${time.pontosColocacao}</td>
            <td><strong>${time.total}</strong></td>
        `;

        tbodyRanking.appendChild(tr);

    });

}
function verificarColocacoes(){

    const usadas = [];

    for(let i=0;i<campeonato.times.length;i++){

        const top = parseInt(document.getElementById(`top${i+1}`).value);

        if(usadas.includes(top)){

            alert(`O Top ${top} já foi escolhido.`);

            return false;

        }

        usadas.push(top);

    }

    return true;

}
const linha = document.createElement("tr");

linha.innerHTML = `
<td>${campeonato.quedaAtual}</td>
<td>${campeonato.times[i].nome}</td>
<td>${kills}</td>
<td>${colocacao}</td>
<td>${kills+pontosTopo}</td>
`;

tbodyHistorico.appendChild(linha);
function colocacoesRepetidas() {

    const usados = [];

    for (let i = 0; i < campeonato.times.length; i++) {

        const top = parseInt(
            document.getElementById(`top${i + 1}`).value
        );

        if (usados.includes(top)) {
            return true;
        }

        usados.push(top);

    }

    return false;

}
historico.innerHTML = "";
tituloQueda.innerText = "Queda 1";
console.log("JavaScript conectado!");