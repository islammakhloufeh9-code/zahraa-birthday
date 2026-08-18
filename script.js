/* =====================================================
   ZAHRAA BIRTHDAY EXPERIENCE
===================================================== */


/* =====================================================
   GLOBAL VARIABLES
===================================================== */

let language = "en";

let storyIndex = 0;

let openedCards = [];

let countdownValue = 3;


/* =====================================================
   MUSIC
===================================================== */

let musicPlaying = false;

const music =
    document.getElementById("backgroundMusic");

const musicButton =
    document.getElementById("musicButton");


function startMusic() {

    if (!music) return;

    music.volume = 0.65;

    music.play()
        .then(() => {

            musicPlaying = true;

            updateMusicButton();

        })
        .catch(() => {

            musicPlaying = false;

            updateMusicButton();

        });
}


function toggleMusic() {

    if (!music) return;

    if (music.paused) {

        music.play()
            .then(() => {

                musicPlaying = true;

                updateMusicButton();

            });

    } else {

        music.pause();

        musicPlaying = false;

        updateMusicButton();
    }
}


function updateMusicButton() {

    if (!musicButton) return;

    if (musicPlaying) {

        musicButton.innerText = "🔊";

        musicButton.title =
            "Pause music";

    } else {

        musicButton.innerText = "🎵";

        musicButton.title =
            "Play music";
    }
}


/* =====================================================
   START EXPERIENCE
===================================================== */

function startExperience() {

    startMusic();

    goToStory();
}


/* =====================================================
   STORY CONTENT
===================================================== */

const story = {

    en: [

        {
            date: "24 September 2025",
            title: "It started with a message...",
            text:
                "At first, we were simply getting to know each other. Just two people talking through Instagram, without knowing where those conversations would eventually take us."
        },

        {
            date: "The beginning",
            title: "Then I started noticing you.",
            text:
                "I started loving the way you talked to me. But more than that, I noticed how much you cared. You would ask about me, check on me, and somehow make me feel like my day mattered to you."
        },

        {
            date: "7 February 2026",
            title: "And then I finally met you.",
            text:
                "After all those conversations, the girl I had gotten to know through a screen was suddenly standing in front of me. That day became one of the dates I will always remember."
        }

    ],

    ar: [

        {
            date: "24 سبتمبر 2025",
            title: "كلش بدا برسالة...",
            text:
                "في البداية كنا غير نتعرفو على بعضانا. زوج أشخاص يهضرو في إنستغرام، بلا ما نعرفو وين راح توصلنا هذيك الهدرة."
        },

        {
            date: "البداية",
            title: "ومن بعد وليت نلاحظ فيك أكثر.",
            text:
                "حبيت طريقة هضرتك معايا. بصح أكثر حاجة لفتتلي انتباهي هي قداه كنتي تهتمي بيا. كنتي تسقسي عليا، تطمني عليا، وكنت نحس بلي نهاري يهمك."
        },

        {
            date: "7 فبراير 2026",
            title: "ومن بعد أخيراً تقابلنا.",
            text:
                "بعد كل هذيك الهدرة، البنت اللي تعودت نعرفها من ورا الشاشة ولات قدامي. وذاك النهار ولى واحد من التواريخ اللي مستحيل ننساهم."
        }

    ]

};


/* =====================================================
   LOVE CARDS
===================================================== */

const loveCards = {

    en: [

        {
            icon: "👀",
            title: "Your eyes",
            text:
                "I don't think you realize how much I love your eyes. There is something about them that always catches me."
        },

        {
            icon: "😊",
            title: "Your smile",
            text:
                "Your smile is one of those little things that can completely change my mood. Even thinking about it makes me smile."
        },

        {
            icon: "🌸",
            title: "Your personality",
            text:
                "I love the person you are. Your personality, your little reactions, your way of talking... all those small things are part of why I fell for you."
        },

        {
            icon: "😂",
            title: "My little mad girl",
            text:
                "And yes... you can get mad at me over the smallest things. 😂 But somehow even that became one of the things I find cute about you."
        },

        {
            icon: "🫶",
            title: "The way you care",
            text:
                "This one means the most to me. The way you ask about me, take care of me and make sure I'm okay is something I will never take for granted."
        }

    ],

    ar: [

        {
            icon: "👀",
            title: "عينيك",
            text:
                "ما نظنش بلي تعرفي قداه نحب عينيك. فيهم حاجة ديما تشدني ليهم."
        },

        {
            icon: "😊",
            title: "ضحكتك",
            text:
                "ضحكتك من الحوايج اللي يقدرو يبدلو المود تاعي كامل. حتى كي نتفكرها نلقى روحي نبتسم."
        },

        {
            icon: "🌸",
            title: "شخصيتك",
            text:
                "نحبك كيما راكي. شخصيتك، ردات فعلك الصغيرة، طريقة هضرتك... هذو كامل هما اللي خلاوني نتعلق بيك أكثر."
        },

        {
            icon: "😂",
            title: "مريتي الغضبانة",
            text:
                "وإيه... تقدري تغضبي مني على أصغر حاجة 😂 بصح حتى هذي ولات حاجة نلقاها حلوة فيك."
        },

        {
            icon: "🫶",
            title: "طريقة اهتمامك بيا",
            text:
                "هذي بالذات تعنيلي بزاف. الطريقة اللي تسقسي بيا، تهتمي بيا، وتتأكدي بلي راني مليح... حاجة عمري ما نعتبرها حاجة عادية."
        }

    ]

};


/* =====================================================
   TEXT CONTENT
===================================================== */

const texts = {

    en: {

        introSmall:
            "For my Mertii ❤️",

        introTitle:
            "I made this little journey for you.",

        introText:
            "It's not just a birthday message. Take a few minutes, explore it, and let me tell you a few things I've been wanting to say.",

        introButton:
            "Let's begin ✨",

        storyLabel:
            "A little story about us",

        storyButton:
            "Continue →",

        loveLabel:
            "There are things I love about you",

        loveTitle:
            "But these are only a few...",

        loveSubtitle:
            "Click every card. I want you to discover them one by one.",

        cardsCounter:
            "cards opened",

        loveContinue:
            "Continue ❤️",

        modalButton:
            "I know ❤️",

        finalLabel:
            "And now...",

        finalTitle:
            "One last thing before your birthday.",

        finalText:
            "I could keep writing about you for hours. But there is only one thing I really want you to remember today...",

        birthdayButton:
            "Open your birthday surprise 🎁",

        countdownLabel:
            "Ready, Mertii?",

        birthdaySmall:
            "Today is your day",

        birthdayMessage:
            "I hope this little experience makes you smile, even just a little bit. You deserve to feel loved, appreciated and special today.",

        letterButton:
            "One last message for you 💌",

        letterGreeting:
            "To my Mertii ❤️",

        letterEnding:
            "Happy Birthday, Zahraa. ❤️",

        letter:
`Happy Birthday, my love.

I honestly don't know if a website can ever be enough to show someone how much they mean to you, but I wanted to make something that was made especially for you.

When we first started talking on 24 September 2025, we were just getting to know each other. I didn't know that those conversations would become such an important part of my life.

I fell in love with the way you talk, your smile, your eyes, your personality, and all the little things that make you you.

But one of the things I will always remember is how you cared about me. You asked about me, checked on me, and made me feel like I mattered.

And yes, you can get mad at me over the smallest things sometimes 😂 but honestly, I wouldn't change those little things about you.

Then came 7 February 2026, the day I finally met you. A date that became a real part of our story.

Today, I just want you to know that I really love you.

I hope this birthday brings you happiness, peace, smiles, and everything beautiful you deserve.

Thank you for being my Mertii.

Happy Birthday. ❤️`
    },


    ar: {

        introSmall:
            "لمرتي ❤️",

        introTitle:
            "حضرتلك هذي الرحلة الصغيرة.",

        introText:
            "ماشي غير رسالة عيد ميلاد. خذي شوية وقت، عيشيها للآخر، وخلييني نقولك شوية حوايج حاب نقولهملك.",

        introButton:
            "نبدأو؟ ✨",

        storyLabel:
            "شوية من قصتنا",

        storyButton:
            "كملي →",

        loveLabel:
            "كاين بزاف حوايج نحبهم فيك",

        loveTitle:
            "بصح هذو غير شوية منهم...",

        loveSubtitle:
            "اضغطي على كل وحدة وخلي كل حاجة تجيك وحدها.",

        cardsCounter:
            "بطاقات تفتحو",

        loveContinue:
            "نكملو ❤️",

        modalButton:
            "عرفتها ❤️",

        finalLabel:
            "ودرك...",

        finalTitle:
            "بقات حاجة وحدة قبل عيد ميلادك.",

        finalText:
            "نقدر نقعد نهدر عليك بالساعات. بصح كاينة حاجة وحدة نحبك تتفكريها اليوم...",

        birthdayButton:
            "افتحي مفاجأة عيد ميلادك 🎁",

        countdownLabel:
            "واجدة يا مرتي؟",

        birthdaySmall:
            "اليوم نهارك",

        birthdayMessage:
            "نتمنى هذي التجربة الصغيرة تقدر ترسم على وجهك ولو ابتسامة صغيرة. تستاهلي اليوم تحسي بلي راكي محبوبة ومقدرة ومميزة.",

        letterButton:
            "بقاتلي كلمة أخيرة ليك 💌",

        letterGreeting:
            "لمرتي ❤️",

        letterEnding:
            "عيد ميلاد سعيد يا زهراء. ❤️",

        letter:
`عيد ميلاد سعيد يا حبيبتي.

ما نعرفش إذا موقع صغير يقدر فعلاً يبين للإنسان قداه يعنيلي، بصح حبيت نديرلك حاجة تكون معمولة خصيصاً ليك.

نهار بدينا نهضرو في إنستغرام في 24 سبتمبر 2025، كنا غير نتعرفو على بعضانا. ما كنتش نعرف بلي هذيك الهدرة راح تولي جزء مهم من حياتي.

حبيت طريقة هضرتك، ضحكتك، عينيك، وجهك، شخصيتك، وكل التفاصيل الصغيرة اللي تخليك نتي.

بصح من أكثر الحوايج اللي عمرني ما ننساها هي طريقة اهتمامك بيا. كنتي تسقسي عليا، تطمني عليا، وكنت نحس بلي راني نهمك.

وإيه، مرات تغضبي مني على أصغر حاجة 😂 بصح بصراحة حتى هذي من الحوايج اللي ما نحبش نبدلهم فيك.

ومن بعد جا 7 فبراير 2026، النهار اللي تقابلنا فيه لأول مرة. تاريخ ولى جزء حقيقي من قصتنا.

واليوم نحبك تعرفي حاجة وحدة فقط:

راني نحبك بزاف.

نتمنى عيد ميلادك يكون مليان فرحة، راحة، ضحك، وكل حاجة مليحة تستاهليها.

شكراً لأنك مرتي تاعي.

عيد ميلاد سعيد يا زهراء. ❤️`
    }

};


/* =====================================================
   CREATE STARS
===================================================== */

function createStars() {

    const container =
        document.getElementById("stars");

    for (let i = 0; i < 130; i++) {

        const star =
            document.createElement("div");

        star.className = "star";

        star.style.left =
            Math.random() * 100 + "%";

        star.style.top =
            Math.random() * 100 + "%";

        const size =
            Math.random() * 2.5 + 1;

        star.style.width =
            size + "px";

        star.style.height =
            size + "px";

        star.style.setProperty(
            "--duration",
            (2 + Math.random() * 4) + "s"
        );

        star.style.animationDelay =
            Math.random() * 4 + "s";

        container.appendChild(star);
    }
}


/* =====================================================
   CREATE FLOATING HEARTS
===================================================== */

function createFloatingHearts() {

    const container =
        document.getElementById("floatingHearts");

    for (let i = 0; i < 15; i++) {

        const heart =
            document.createElement("div");

        heart.className =
            "floating-heart";

        heart.innerText =
            Math.random() > 0.5
                ? "♡"
                : "♥";

        heart.style.left =
            Math.random() * 100 + "%";

        heart.style.fontSize =
            (12 + Math.random() * 18) + "px";

        heart.style.setProperty(
            "--duration",
            (10 + Math.random() * 15) + "s"
        );

        heart.style.animationDelay =
            Math.random() * 10 + "s";

        container.appendChild(heart);
    }
}


/* =====================================================
   SELECT LANGUAGE
===================================================== */

function selectLanguage(selected) {

    language = selected;

    document.documentElement.lang =
        selected === "ar"
            ? "ar"
            : "en";

    document.documentElement.dir =
        selected === "ar"
            ? "rtl"
            : "ltr";

    updateIntro();

    switchScreen(
        "languageScreen",
        "introScreen"
    );
}


/* =====================================================
   UPDATE INTRO
===================================================== */

function updateIntro() {

    const t = texts[language];

    document.getElementById("introSmall")
        .innerText = t.introSmall;

    document.getElementById("introTitle")
        .innerText = t.introTitle;

    document.getElementById("introText")
        .innerText = t.introText;

    document.getElementById("introButton")
        .innerText = t.introButton;
}


/* =====================================================
   GO TO STORY
===================================================== */

function goToStory() {

    storyIndex = 0;

    updateStory();

    switchScreen(
        "introScreen",
        "storyScreen"
    );
}


/* =====================================================
   UPDATE STORY
===================================================== */

function updateStory() {

    const current =
        story[language][storyIndex];

    document.getElementById("storyLabel")
        .innerText =
        texts[language].storyLabel;

    document.getElementById("storyDate")
        .innerText =
        current.date;

    document.getElementById("storyTitle")
        .innerText =
        current.title;

    document.getElementById("storyText")
        .innerText =
        current.text;

    document.getElementById("storyButton")
        .innerText =
        texts[language].storyButton;

    const progress =
        ((storyIndex + 1) /
            story[language].length) * 100;

    document.getElementById("storyProgress")
        .style.width =
        progress + "%";
}


/* =====================================================
   NEXT STORY
===================================================== */

function nextStory() {

    storyIndex++;

    if (
        storyIndex >=
        story[language].length
    ) {

        setupLoveSection();

        switchScreen(
            "storyScreen",
            "loveScreen"
        );

        return;
    }

    updateStory();
}


/* =====================================================
   SETUP LOVE SECTION
===================================================== */

function setupLoveSection() {

    openedCards = [];

    const t = texts[language];

    document.getElementById("loveLabel")
        .innerText =
        t.loveLabel;

    document.getElementById("loveTitle")
        .innerText =
        t.loveTitle;

    document.getElementById("loveSubtitle")
        .innerText =
        t.loveSubtitle;

    document.getElementById("loveContinue")
        .innerText =
        t.loveContinue;

    document.getElementById("cardsOpened")
        .innerText =
        "0 / 5 " + t.cardsCounter;

    document.getElementById("loveContinue")
        .disabled = true;

    document.getElementById("loveContinue")
        .classList.add("disabled");

    document
        .querySelectorAll(".love-card")
        .forEach(card => {

            card.classList.remove("opened");

        });
}


/* =====================================================
   OPEN LOVE CARD
===================================================== */

function openLoveCard(index) {

    const card =
        loveCards[language][index];

    if (!openedCards.includes(index)) {

        openedCards.push(index);

        const element =
            document
                .querySelectorAll(".love-card")
                [index];

        element.classList.add("opened");

        document.getElementById("cardsOpened")
            .innerText =
            openedCards.length +
            " / 5 " +
            texts[language].cardsCounter;
    }


    document.getElementById("modalIcon")
        .innerText =
        card.icon;

    document.getElementById("modalTitle")
        .innerText =
        card.title;

    document.getElementById("modalText")
        .innerText =
        card.text;

    document.getElementById("modalButton")
        .innerText =
        texts[language].modalButton;

    document.getElementById("loveModal")
        .classList.remove("hidden");


    if (openedCards.length === 5) {

        const button =
            document.getElementById(
                "loveContinue"
            );

        button.disabled = false;

        button.classList.remove(
            "disabled"
        );
    }
}


/* =====================================================
   CLOSE LOVE CARD
===================================================== */

function closeLoveCard() {

    document.getElementById("loveModal")
        .classList.add("hidden");
}


/* =====================================================
   FINAL SECTION
===================================================== */

function goToFinalSection() {

    const t = texts[language];

    document.getElementById("finalLabel")
        .innerText =
        t.finalLabel;

    document.getElementById("finalTitle")
        .innerText =
        t.finalTitle;

    document.getElementById("finalText")
        .innerText =
        t.finalText;

    document.getElementById("birthdayButton")
        .innerText =
        t.birthdayButton;

    switchScreen(
        "loveScreen",
        "finalScreen"
    );
}


/* =====================================================
   START BIRTHDAY
===================================================== */

function startBirthday() {

    countdownValue = 3;

    document.getElementById("countdownLabel")
        .innerText =
        texts[language].countdownLabel;

    switchScreen(
        "finalScreen",
        "countdownScreen"
    );

    runCountdown();
}


/* =====================================================
   COUNTDOWN
===================================================== */

function runCountdown() {

    const number =
        document.getElementById(
            "countdownNumber"
        );

    number.innerText =
        countdownValue;

    number.style.animation =
        "none";

    void number.offsetWidth;

    number.style.animation =
        "countdownPop 1s ease";


    if (countdownValue > 0) {

        countdownValue--;

        setTimeout(
            runCountdown,
            1000
        );

        return;
    }


    setTimeout(
        showBirthday,
        700
    );
}


/* =====================================================
   SHOW BIRTHDAY
===================================================== */

function showBirthday() {

    const t = texts[language];

    document.getElementById("birthdaySmall")
        .innerText =
        t.birthdaySmall;

    document.getElementById("birthdayName")
        .innerText =
        language === "ar"
            ? "زهراء ❤️"
            : "Zahraa ❤️";

    document.getElementById("birthdayMessage")
        .innerText =
        t.birthdayMessage;

    document.getElementById("letterButton")
        .innerText =
        t.letterButton;

    switchScreen(
        "countdownScreen",
        "birthdayScreen"
    );

    createConfetti();
}


/* =====================================================
   CREATE CONFETTI
===================================================== */

function createConfetti() {

    const container =
        document.getElementById(
            "confetti"
        );

    container.innerHTML = "";

    const symbols = [
        "♥",
        "✦",
        "★",
        "•"
    ];

    for (let i = 0; i < 100; i++) {

        const piece =
            document.createElement("div");

        piece.className =
            "confetti-piece";

        piece.innerText =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];

        piece.style.left =
            Math.random() * 100 + "%";

        piece.style.fontSize =
            (8 + Math.random() * 12) + "px";

        piece.style.setProperty(
            "--duration",
            (3 + Math.random() * 4) + "s"
        );

        piece.style.animationDelay =
            Math.random() * 2 + "s";

        container.appendChild(piece);
    }
}


/* =====================================================
   SHOW LETTER
===================================================== */

function showLetter() {

    const t = texts[language];

    document.getElementById("letterGreeting")
        .innerText =
        t.letterGreeting;

    document.getElementById("letterEnding")
        .innerText =
        t.letterEnding;

    typeLetter(t.letter);

    switchScreen(
        "birthdayScreen",
        "letterScreen"
    );
}


/* =====================================================
   TYPE LETTER
===================================================== */

function typeLetter(text) {

    const container =
        document.getElementById("letterText");

    container.innerText = "";

    let index = 0;

    const speed = 12;

    function type() {

        if (index < text.length) {

            container.innerText +=
                text.charAt(index);

            index++;

            setTimeout(
                type,
                speed
            );

        }
    }

    type();
}


/* =====================================================
   SCREEN TRANSITION
===================================================== */

function switchScreen(
    oldId,
    newId
) {

    const oldScreen =
        document.getElementById(oldId);

    const newScreen =
        document.getElementById(newId);


    oldScreen.classList.add(
        "fade-out"
    );


    setTimeout(() => {

        oldScreen.classList.add(
            "hidden"
        );

        oldScreen.classList.remove(
            "fade-out"
        );

        newScreen.classList.remove(
            "hidden"
        );

    }, 850);
}


/* =====================================================
   CLOSE MODAL
===================================================== */

document
    .getElementById("loveModal")
    .addEventListener(
        "click",
        function(event) {

            if (
                event.target === this
            ) {

                closeLoveCard();

            }

        }
    );


/* =====================================================
   INITIALIZE
===================================================== */

createStars();

createFloatingHearts();

updateMusicButton();