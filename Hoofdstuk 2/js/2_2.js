// Alle links in de nav-parent zoeken in het document.
const navLinks = document.querySelectorAll('nav a');
// Door alle links heen gaan met een for-loop.
for (const link of navLinks){
    console.log(`menu item: "${link.innerHTML}"`);
}