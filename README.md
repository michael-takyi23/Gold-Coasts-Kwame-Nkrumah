# Gold Coast's Kwame Nkrumah

## Description

This project is a historical exploration into the life and achievements of Dr. Kwame Nkrumah, the first prime minister and president of Ghana. The website provides an evidence based information mixed with a timeline of his early life, education, political career, presidency, contributions to Ghana and the wider African continent. It offers a blend of engaging narrative and a beautiful gallery offering a dynamic and educational experience.

![screenshot of the webpage responsiveness](assets/images/gold-coasts-mockup.png)

## Purpose 

The goal of the site is to provide a reliable source of information pertaining to the history of Dr. Kwame Nkrumah. 


## UX Design

### User stories

**As a first time user**

- I want to easily understand the main purpose of the site and learn more about the topic.
- I am interested in the historical facts surrounding the person.
- I want to be able to easily navigate and find content.

**All users want to be able to access and comfortably view the website on mobile devices**

## 2026 redesign

The site was redesigned in 2026. The palette, type and layout now come from the subject itself.

![Redesigned home page on desktop](assets/images/redesign-desktop.png)

### Design system

- **Colour from the flag.** Ghana's red, gold and green, with black for the star. Green carries the hero and the footer. Gold is kept for the independence band and focus rings. Red only marks the current page and the stripe at the top of the header.
- **Type.** [Archivo](https://fonts.google.com/specimen/Archivo) for headings and years. Its width axis is pushed wide (up to 125%) so dates read like poster type. [Source Serif 4](https://fonts.google.com/specimen/Source+Serif+4) is used for the reading text, set at about 64 characters a line.
- **One bold moment.** His life is told as a timeline keyed by year, from 1909 to 1972. It breaks at 1957 into a full-width gold band with the black star, the date of independence and his midnight speech. Everything else stays quiet.

### Features

1. **Home** (`index.html`)
   - A hero with the portrait artwork, his dates and two clear actions: read his life story, or browse the gallery.
   - A timeline of his life, from his birth in Nkroful to the CPP's election win in 1951.
   - The 6 March 1957 independence band.
   - His presidency, the 1966 coup, exile in Guinea and his death in 1972.
   - A short section on his legacy.
2. **Gallery** (`gallery.html`)
   - 15 photographs, roughly in order, each with a visible caption.
   - Select a photo to open it in a full-screen viewer. Move between photos with Previous and Next or the arrow keys; close with Esc or Close. Without JavaScript, each photo simply links to the full-size image.
3. **Navigation**
   - A sticky header. On small screens it collapses into a **Menu** button (the hamburger menu planned in the original version).
4. **Footer**
   - Sources for further reading and watching, and credits.

### Before Independence page (`before-independence.html`)

A long-form history page that places Nkrumah's life in its wider context: **Before Independence: Africa, Colonialism & the Making of Modern Ghana (1884–1960)**. It is linked as **Before 1957** in the main navigation, from the home page's Legacy section, and from every footer.

- **Nine chapters:** Africa before partition (Akan states, Dagbon, Mamprugu, Gonja, the Ewe); the Berlin Conference and General Act; Germany's four African colonies; German Togoland and its link to Ghana; the Herero and Nama genocide; the Maji Maji war; Leopold's Congo; the 1956 British Togoland plebiscite and the road to 1957; and legacy and responsibility.
- **Evidence labels.** Claims are marked as *Established fact*, *Estimate* or *Interpretation*. Death tolls are given as ranges, with who made them.
- **Archive photographs with full credits:** the 1884 Berlin Conference engraving (hero), Asantehene Prempeh I in exile in the Seychelles, Samuel Maharero, Hendrik Witbooi, and Songea Mbano from the Maji Maji Memorial Museum. Each caption names the photographer or source and licence, and an image-credits list closes the page.
- **African voices and memory:** Ajayi's view of colonialism as an "episode", Dagbon's memory of the Battle of Adibo, Herero Day at Okahandja, Ebrahim Hussein's play *Kinjeketile*, the 1948 Christiansborg crossroads shooting and Ghana's 2023 Accra Reparations Conference.
- **Two maps**, drawn as inline SVG from public-domain Natural Earth data: Germany's African colonies, and the division of Togoland with the Ewe homeland. Historical boundaries are approximate and labelled as such. To rebuild them, see `tools/maps.mjs`.
- **A colour-coded timeline** from 1884 to 2021, a sticky "On this page" contents list that marks the chapter being read, and a references section of more than 30 linked sources (bpb, the Federal Foreign Office, UN archives, UNESCO and others) plus books.
- **Design.** It uses the site's own green hero, flag palette, type, buttons, timeline and footer. Its styles sit in a separate block at the end of `assets/css/style.css`, and its small script is in `assets/js/site.js`. Without JavaScript, all content is still shown; with reduced motion, the reveal animations are off.

### Accessibility and performance

- A skip link, visible keyboard focus, real headings and landmarks, and `aria-current` on the active page.
- Text colours meet WCAG AA contrast. Motion is switched off for people who prefer reduced motion.
- Images are served as resized WebP files (`assets/images/web/`), with a small and a large size, and lazy-loaded below the fold. The original image files are kept.
- Font Awesome was removed. The only icon, the black star, is an inline SVG.

### Content corrections

- The photo once captioned "Samia" shows his wife **Fathia**. Samia is their daughter.
- Spelling fixes: Kennedy, receiving, portrait, Independence.
- The 1966 coup was carried out by a military government, the National Liberation Council, not by a party.
- The account of 1949–1952 now says what happened: he was jailed during Positive Action, and the CPP won the 1951 election while he was in prison.
- Claims about foreign involvement in the coup are now worded as what historians believe.

<details>
<summary>Original 2023 version</summary>

## Features (2023)

The website is structured into various sections, each focusing on a different aspect of Kwame Nkrumah's life:

1. **Home**
   - The landing page introduces the user to Dr. Kwame Nkrumah.
   - A prominent header with an etching logo appearance.
   - An intuitive navigation menu, which facilitates quick and easy access to different sections of the website. 
   - A heroic image of Dr. Kwame Nkrumah
   - A cover text detailing his lifespan with a hover effect that changes the color for proper contrast and visibility.
   

![landing page](assets/images/landing-page-mockup.png)

2. **Early life**
   - A brief summary of Nkrumah's upbringing and education.
   - An overview of Nkrumah's political journey from the Gold Coast to becoming the first President of Ghana.

![early life](assets/images/early-life-mockup.png)

3. **Presidency**
   - This section dives into Nkrumah's tenure as the President of Ghana and his impact on the nation and his Pan-African vision.

![presidency](assets/images/presidency-mockup.png)

4. **Gallery**
   - A dedicated gallery section, which offers users a visual tour of Dr. Nkrumah's life.
   - A hover effect that zooms in the images when hovered on. there are no captions only possible with screen reader.

![gallery](assets/images/gallery-section-mockup.png)

5. **Footer**
   - Contains additional resources for further reading.
   - A documentary link to learn more about Kwame Nkrumah's life.
   - A hover effect which changes the color of the link text to red when hovered on for proper visibility and contrast.
   - Disclaimer and credit to the developer

![footer](assets/images/footer-mockup.png)

Here is the wireframe for my project:

![Wireframe of my project](assets/images/wireframe-mockup.png)

## Features Left to Implement

- In the future I want to implement the hamburger drop down menu for smaller devices to enable easy accessibility to save enough space on screens.

</details>

## Testing

The website has been tested on various devices ( desktop, tablet, and mobile ) to ensure compatibility and responsiveness. HTML and CSS code has been validated using the W3C Markup Validation Service to avoid any syntax or structural issues.

### Validator Testing

- HTML: No errors were returned when passing through the official [W3C validator](https://validator.w3.org/).
- CSS: No errors were returned when passing through the official ( Jigsaw ) validator.
- Accessibility: I confirmed that the colors and fonts chosen are easy to read and accessible by running it through lighthouse in devtools.

![accessibility score](assets/images/lighthouse.png)

### Bugs
- I realised that when I scroll to the right on mobile devices, there is white space on the right side of the page especially the header which i have tried to adjust but the problem persisted.
- I realised I had added width to the footer and a margin of 1em to the header element.
- removing the width of the footer and the margin of 1em from the header for screens 768px and 468px solved fixed the problem.

## Deployment

This website was deployed to Github pages. The steps to deploy are as follows:

- In the GitHub repository, navigate to the Settings tab
- Find pages then click on pages and find Build and Deployment
- From the source section drop-down menu, select the Main Branch
- Once the main branch has been selected, the page will be automatically refreshed with a detailed ribbon display to indicate the successful deployment.

The website can be accessed from the following link - [https://michael-takyi23.github.io/Gold-Coasts-Kwame-Nkrumah/](<https://michael-takyi23.github.io/Gold-Coasts-Kwame-Nkrumah/>)

## Credits

### Contents

Information for the content of the page was sourced from the following websites :

- [Wikipedia](https://en.wikipedia.org/wiki/Kwame_Nkrumah#Ghanaian_independence)
- [Britannica](https://www.britannica.com/biography/Kwame-Nkrumah)
- [Youtube Documentary](https://youtu.be/TMY0iTcspNA)
- Fonts: Archivo and Source Serif 4 from [Google Fonts](https://fonts.google.com/).

- The code I used for the header and the early life sections and the hero outer and cover text was sourced from CI Love Running project.

### Media

- The hero image was sourced from [https://annenberg.usc.edu/news/spotlight/they-dont-tell-us-about-nkrumah](https://annenberg.usc.edu/news/spotlight/they-dont-tell-us-about-nkrumah)
- Images for the gallery were sourced from [Wikipedia](https://en.wikipedia.org/wiki/Kwame_Nkrumah#Ghanaian_independence)
