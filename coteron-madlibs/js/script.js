// THE MYSTERY OF THE MIDNIGHT MUFFIN

const form = document.getElementById("madLibsForm");
const storyOutput = document.getElementById("storyOutput");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const description = document.getElementById("description").value.trim();
    const weather = document.getElementById("weather").value.trim();
    const time = document.getElementById("time").value.trim();
    const wildAnimal = document.getElementById("wildAnimal").value.trim();
    const characterName = document.getElementById("characterName").value.trim();
    const place = document.getElementById("place").value.trim();
    const grossFood = document.getElementById("grossFood").value.trim();
    const liquid = document.getElementById("liquid").value.trim();
    const object = document.getElementById("object").value.trim();
    const noun = document.getElementById("noun").value.trim();
    const pluralAnimal = document.getElementById("pluralAnimal").value.trim();
    const clothing = document.getElementById("clothing").value.trim();
    const ingVerb = document.getElementById("ingVerb").value.trim();
    const sillyPhrase = document.getElementById("sillyPhrase").value.trim();
    const number = document.getElementById("number").value.trim();
    const bodyPart = document.getElementById("bodyPart").value.trim();
    const favoriteFood = document.getElementById("favoriteFood").value.trim();
    const color = document.getElementById("color").value.trim();
    const ending = document.querySelector('input[name="ending"]:checked').value;

    let story = `
        <h3>The Mystery of the Midnight Muffin</h3>
        <p>
            It was a ${description} night in the little town of Muffinville.
            Outside, the ${weather} filled the sky as the clock struck ${time}.
            Everyone was asleep, except for one very suspicious ${wildAnimal}
            wearing a pair of ${clothing}.
        </p>
        <p>
            Suddenly, ${characterName} heard a strange noise coming from the
            ${place}. Armed with nothing but a ${object} and a bottle of
            ${liquid}, they decided to investigate. When they arrived, they
            discovered that the legendary Midnight Muffin had disappeared!
            All that remained was a puddle of ${grossFood} and a mysterious
            ${color} ${noun}.
        </p>
        <p>
            Without thinking twice, ${characterName} began ${ingVerb} around
            the room. Suddenly, ${number} ${pluralAnimal} appeared from behind
            a cupboard! One of them pointed directly at ${characterName}'s
            ${bodyPart} and shouted, "${sillyPhrase}" After a brief
            investigation, they discovered that the missing muffin had been
            hidden inside a giant ${favoriteFood}. But what happened next?
        </p>
    `;

    let endingImage;
    let endingAlt;

    if (ending === "happy") {
        story += `
            <h3>The Happy Ending</h3>
            <p>
                To everyone's surprise, the muffin was perfectly safe!
                The ${wildAnimal} had simply been protecting it from hungry
                visitors. Everyone gathered together for a celebration,
                eating muffins until sunrise. ${characterName} was declared
                the official Muffin Detective of Muffinville!
            </p>
        `;

        endingAlt = "A cheerful golden muffin beneath a starry night sky";
        endingImage = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 300">
                <rect width="500" height="300" rx="20" fill="#49345f"/>
                <circle cx="70" cy="55" r="22" fill="#f2d68b"/>
                <circle cx="400" cy="60" r="18" fill="#f2d68b"/>
                <path d="M210 125 Q180 75 220 70 Q250 35 280 75 Q325 65 310 125Z" fill="#d89a52"/>
                <path d="M190 125 L310 125 L285 235 L215 235Z" fill="#d99b54"/>
                <circle cx="235" cy="95" r="5" fill="#6b352b"/>
                <circle cx="270" cy="88" r="5" fill="#6b352b"/>
                <path d="M235 110 Q250 125 270 108" stroke="#6b352b" stroke-width="5" fill="none"/>
                <text x="250" y="275" text-anchor="middle" fill="#f2d68b" font-size="22">Happily Ever After!</text>
            </svg>`;
    } else {
        story += `
            <h3>The Spooky Ending</h3>
            <p>
                Just as everyone thought the mystery was solved, the lights
                suddenly went out. A strange shadow appeared behind the
                ${wildAnimal}. The muffin began to glow, and a deep voice
                whispered, "You should never have found me..."
            </p>
            <p>
                ${characterName} ran as fast as possible, but the muffin was
                already following them. Nobody in Muffinville ever saw
                ${characterName} again. And every night at midnight, a
                mysterious muffin appears in someone's kitchen. The mystery
                was never truly solved.
            </p>
        `;

        endingAlt = "A mysterious glowing muffin under a dark moon";
        endingImage = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 300">
                <rect width="500" height="300" rx="20" fill="#151020"/>
                <circle cx="390" cy="65" r="45" fill="#b9a6d0"/>
                <circle cx="410" cy="50" r="40" fill="#151020"/>
                <path d="M210 125 Q180 75 220 70 Q250 35 280 75 Q325 65 310 125Z" fill="#76558c"/>
                <path d="M190 125 L310 125 L285 235 L215 235Z" fill="#76558c"/>
                <circle cx="235" cy="100" r="8" fill="#f2d68b"/>
                <circle cx="270" cy="100" r="8" fill="#f2d68b"/>
                <path d="M230 135 Q250 115 275 135" stroke="#f2d68b" stroke-width="5" fill="none"/>
                <text x="250" y="275" text-anchor="middle" fill="#d7b9f5" font-size="22">The End...?</text>
            </svg>`;
    }

    const imageSource = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(endingImage);

    storyOutput.innerHTML = story + `
        <img src="${imageSource}" alt="${endingAlt}" class="story-image">
    `;

    storyOutput.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});
