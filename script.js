console.log('Art Generator is working!');

const paintings = document.querySelectorAll('.painting');
console.log(paintings.length);

for (const painting of paintings) { 
    console.log(painting.querySelector('h2'));

    painting.addEventListener('click', function() {
    for (const otherPainting of paintings) {
    otherPainting.style.border =  '3px solid transparent'
    } // The loop ends HERE

    // Highlight the clicked painting
   painting.style.border = '3px solid rgba(201, 162, 39, 0.4)';

//h2
    const artistName = painting.querySelector('h2').textContent;

    // Update the message
    
    const paintingYear = painting.querySelector('p').textContent;
//h3 painting name
    const paintingName = painting.querySelector('h3').textContent;
    const selection = document.querySelector('#selection');
    selection.textContent = `You selected ${artistName} - ${paintingName} ${paintingYear}`;
    if (paintingName === 'The Garden at Argenteuil') {
    document.querySelector('#inspiration-kit').scrollIntoView({
        behavior: 'smooth'
    });
}
    const monetPreview = document.querySelector('#monet-preview');
    const palette = document.querySelector('.colour-palette');
    const codeSnippet = document.querySelector('.code-snippet');
    const designPersonality = document.querySelector('.design-personality');
    const layoutIdeas = document.querySelector('.layout-ideas');

    if (paintingName === 'The Garden at Argenteuil') {
    layoutIdeas.style.display = 'block';
    monetPreview.style.display = 'block';
    palette.style.display = 'block';
    codeSnippet.style.display = 'block';
    designPersonality.style.display = 'block';
    } else {
    layoutIdeas.style.display = 'none';
    monetPreview.style.display = 'none';
    palette.style.display = 'none';
    codeSnippet.style.display = 'none';
    designPersonality.style.display = 'none';
}

    });
}
const colourCodes = document.querySelectorAll('.copy-colour');
console.log('Colours found:', colourCodes.length);

for (const colour of colourCodes) {
    colour.addEventListener('click' , function() {
        navigator.clipboard.writeText(colour.dataset.colour);
        colour.textContent =  'Copied!';
        setTimeout(function() {
            colour.textContent = colour.dataset.colour;
        }, 2000);
    });
}

const copyCodeButton = document.querySelector('.copy-code-button');
const cssCode = document.querySelector('.code-snippet code');

copyCodeButton.addEventListener('click', function() {
    navigator.clipboard.writeText(cssCode.textContent);

    copyCodeButton.textContent = 'Copied!';

    setTimeout(function() {
        copyCodeButton.textContent = 'Copy Code';
    }, 2000);
});





