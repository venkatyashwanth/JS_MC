const data = [
  ["Amit", 24, true],
  ["Rohit", 30, false],
  ["Sneha", 22, true],
  ["Kiran", 28, false],
  ["Anjali", 26, true],
  ["Vikram", 35, false],
  ["Pooja", 21, true],
  ["Rahul", 29, false],
  ["Neha", 23, true],
  ["Arjun", 31, false]
];

function renderTable(data){
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = "";

    data.forEach(row => {
        tbody.innerHTML += `
            <tr>
                <td>${row[0]}</td>
                <td>${row[1]}</td>
                <td>${row[2]}</td>
            </tr>
        `
    })
}

renderTable(data);

let sortDirection = {};
function sortTable(index){
    sortDirection[index] = !sortDirection[index];
    data.sort((a,b) => {
        let valA = a[index];
        let valB = b[index];

        if(typeof valA === 'string'){
            return sortDirection[index] ? valA.localeCompare(valB) : valB.localeCompare(valA);
        }

        if(typeof valA === 'number'){
            return sortDirection[index] ? valA - valB : valB - valA;
        }

        if(typeof valA === 'boolean'){
            return sortDirection[index]? valA - valB : valB - valA;
        }

    })
    renderTable(data);
}

