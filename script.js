function generateTable() {
    const size = 10; // Table size (10x10)
    const operation = document.getElementById('operation').value;
    const tableContainer = document.getElementById('table-container');
    
    let tableHTML = '<table>';
    
    // Create table header row
    tableHTML += '<tr><th>Op</th>';
    for (let i = 1; i <= size; i++) {
        tableHTML += `<th>${i}</th>`;
    }
    tableHTML += '</tr>';

    // Generate table rows and cells using nested loops
    for (let i = 1; i <= size; i++) {
        tableHTML += '<tr>';
        // Add row header cell
        tableHTML += `<th>${i}</th>`; 
        
        for (let j = 1; j <= size; j++) {
            let result;
            // Perform the selected arithmetic operation
            switch (operation) {
                case '+':
                    result = i + j;
                    break;
                case '-':
                    result = i - j;
                    break;
                case '*':
                    result = i * j;
                    break;
                case '/':
                    // Handle division by zero
                    if (j === 0) {
                        result = "Error";
                    } else {
                        result = (i / j).toFixed(2); // Round to 2 decimal places
                    }
                    break;
                default:
                    result = "";
            }
            tableHTML += `<td>${result}</td>`;
        }
        tableHTML += '</tr>';
    }
    
    tableHTML += '</table>';
    tableContainer.innerHTML = tableHTML;
}

// Generate the table on page load with default operation (+)
document.addEventListener('DOMContentLoaded', generateTable);
