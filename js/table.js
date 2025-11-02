jQuery(function ($) {

	'use strict';
    
    // Add a new row to the table
    function addRow() {
        // Get the table element
        const table = document.querySelector('.table');
    
        // Create a new row
        const newRow = document.createElement('tr');
    
        // Add data to the new row
        const rowData = [
        { id: '265871', name: 'Project A', description: 'Enterprise Resource Planning', imageUrl: './images/314785.jpg' },
        { id: '426455', name: 'Project B', description: 'API', imageUrl: './images/832357.jpg' },
        { id: '454665', name: 'Project C', description: 'Shell', imageUrl: './images/3444820.jpg' },
        { id: '276765', name: 'Project D', description: 'Remote Server', imageUrl: './images/slider-main/bg1.jpg'},
        { id: '567773', name: 'Project E', description: 'Server Configuration', imageUrl: './images/slider-main/bg2.jpg'}
        ];
    
        // Retrieve the index of the last row in the table
        const rowIndex = table.rows.length - 1;
    
        // Create table cells and add data to each cell
        for (let key in rowData[rowIndex]) {
            if (rowData[rowIndex][key].startsWith("./images"))
                break
            const cell = document.createElement('td');
            cell.textContent = rowData[rowIndex][key];
            newRow.appendChild(cell);
        }

        // Create an image cell and add the image to it
        const imageCell = $('<td>');
        const image = $('<img>', {
            src: rowData[rowIndex].imageUrl,
            alt: 'Project Image',
            style: 'width: 100px; height: auto; cursor: pointer;'
        });
        imageCell.append(image);
        newRow.append(imageCell);

        // Add the new row to the table
        table.appendChild(newRow);
    
        // Bind the click event for the image in the new row
        newRow.querySelector('td:last-child').addEventListener('click', function () {
        // Open the image in a new tab/window
        window.open(rowData[rowIndex].imageUrl, '_blank');
        });
    }
    
    // Handle button clicks and disable buttons after click
    function handleButtonClick(event) {
        // Disable the clicked button
        event.target.disabled = true;
    
        // Add a new row to the table
        addRow();
    }
    
    // Change font color of odd rows on hover
    function changeFontColorOnHover() {
        $('.table tr:odd').hover(
        function () {
            $(this).css('color', 'pink');
        });
    }
    
    // Bind click event to each button
    document.getElementById('btnAdd1').addEventListener('click', handleButtonClick);
    document.getElementById('btnAdd2').addEventListener('click', handleButtonClick);
    document.getElementById('btnAdd3').addEventListener('click', handleButtonClick);
    document.getElementById('btnAdd4').addEventListener('click', handleButtonClick);
    document.getElementById('btnAdd5').addEventListener('click', handleButtonClick);
    
    // Call the function to change font color on hover for odd rows
    changeFontColorOnHover();
});