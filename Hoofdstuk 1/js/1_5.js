const test1 = "abc";
const test2 = 123;
const test3 = [ 12, 9, 4, 33 ];
const test4 = new Date(1970, 6, 23);
test3[1] = 10; // aanpassing één element; ok
test4.setFullYear(1971); // aanpassing één property; ok
test1 = "xyz" // FOUT! constante overschrijven mag niet