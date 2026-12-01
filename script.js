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
    const monetPreview = document.querySelector('#monet-preview');
    const palette = document.querySelector('.colour-palette');
    if (paintingName === 'The Garden at Argenteuil') {
        monetPreview.style.display = 'block'; 
        palette.style.display ='block';

        } else {
        monetPreview.style.display = 'none';
        palette.style.display = 'none';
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





