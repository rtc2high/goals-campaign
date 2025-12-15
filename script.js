fetch('data.json')
.then(res => res.json())
.then(players => renderTable(players))
.catch(err => console.error('Data load error:', err));


function renderTable(players) {
const tbody = document.querySelector('#statsTable tbody');


players.forEach((p, index) => {
const row = document.createElement('tr');


row.innerHTML = `
<td>${index + 1}</td>
<td>${p.player}</td>
<td>${p.club}</td>
<td class="goals">${p.goals}</td>
<td><span class="award">${p.award}</span></td>
`;


tbody.appendChild(row);
});
}