// Query op documentniveau.
const table1 = document.querySelector('#sample-table');
// Queries op niveau van tabel
const rows = table1.querySelectorAll('tr');
const cells = table1.querySelectorAll('td');
// Bijhorende waardes in console zetten.
console.log(`tabel bevat: ${rows.length} rijen ${cells.length} cellen`);