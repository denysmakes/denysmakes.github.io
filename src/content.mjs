const phone = (name, lang, items) => items.map(([n, alt]) => ({ src: `${name}-${lang}-${n}`, w: 660, h: name === 'smak' ? 1428 : 1432, alt }));
const wide = (name, items, w = 1280, h = 720) => items.map(([n, alt]) => ({ src: `${name}-${n}`, w, h, alt }));

export const site = {
  url: 'https://denysmakes.github.io',
  form: 'https://www.steppe.workers.dev/api/forms',
  email: 'denysmakes@gmail.com',
  links: {
    telegram: 'https://t.me/denysmakes',
    youtube: 'https://www.youtube.com/@denysmakes',
    github: 'https://github.com/stepovyk',
    nexus: 'https://www.nexusmods.com/users/174402135',
  },
  donate: {
    mono: 'https://send.monobank.ua/jar/8aeC9dGFrn',
    privat: 'https://www.privat24.ua/send/kkyqm',
  },
};

const link = {
  waw: 'https://github.com/stepovyk/cod-waw-ukrainian/releases/latest',
  wawNexus: 'https://www.nexusmods.com/callofdutyworldatwar/mods/138',
  ban: 'https://github.com/stepovyk/bannerlord-ukrainian/releases/latest',
  banNexus: 'https://www.nexusmods.com/mountandblade2bannerlord/mods/14111',
  rim: 'https://t.me/stepovyk_ua/16',
  rimGithub: 'https://github.com/Ludeon/RimWorld-Ukrainian/pull/40',
  vote: 'https://t.me/stepovyk_ua/13',
  apk: 'https://www.steppe.workers.dev/kopiyka/download/kopiyka.apk',
  testers: 'https://groups.google.com/g/steppe-testers',
  testing: 'https://play.google.com/apps/testing/ua.steppe.smak',
  devpost: 'https://devpost.com/software/precedent-dy4oqh',
  video: 'qDttC4mjy-M',
  rozklad: 'https://rozklad.steppe.workers.dev',
};

export const order = ['games', 'kopiyka', 'smak', 'precedent', 'rozklad', 'idea'];

export const pages = {
  en: {
    lang: 'en', path: '/', other: { lang: 'uk', path: '/uk/', name: 'УКР', label: 'Українською' }, name: 'EN',
    title: 'Denys makes',
    description: 'Denys makes games speak Ukrainian, builds Android apps and turns ideas into finished products.',
    ui: {
      home: 'Denys makes', about: 'About', support: 'Support', close: 'Close', zoom: 'Enlarge', prev: 'Previous', next: 'Next', projects: 'Projects', language: 'Language',
      smile: 'Smile', shots: 'Screenshots', play: 'Play the video', telegram: 'Telegram', youtube: 'YouTube', github: 'GitHub',
    },
    items: {
      games: {
        tab: 'Games', head: ['Denys makes', 'games speak', 'Ukrainian'], go: 'See translations',
        sub: 'World at War, Bannerlord and RimWorld, free to download.',
        card: { src: 'bannerlord-card', w: 654, h: 1200 },
        title: 'Games in Ukrainian',
        text: 'Free translations in natural, carefully edited Ukrainian. Players choose which Call of Duty I translate next.',
        actions: [['Vote in Telegram', link.vote]],
        games: [
          { name: 'Call of Duty: World at War', text: 'Over 9,600 lines: campaign, zombies and multiplayer. The installer adds or removes the translation in one click.', shots: wide('waw', [[1, 'Ukrainian subtitles in the campaign'], [2, 'A cutscene with Ukrainian subtitles'], [3, 'The main menu in Ukrainian'], [4, 'Mission selection in Ukrainian']]), actions: [['Download', link.waw], ['Nexus Mods', link.wawNexus]] },
          { name: 'Mount & Blade II: Bannerlord', text: '20,965 lines. Town and character names decline correctly in every sentence.', shots: wide('bannerlord', [[1, 'The main menu in Ukrainian'], [2, 'Choosing a culture'], [3, 'Skills'], [4, 'Subtitles in the intro']]), actions: [['Download', link.ban], ['Nexus Mods', link.banNexus]] },
          { name: 'RimWorld', text: 'The whole translation reworked, with every DLC. It is now part of the official Ukrainian one.', shots: wide('rimworld', [[1, 'RimWorld']]), actions: [['Telegram', link.rim], ['GitHub', link.rimGithub]] },
        ],
      },
      kopiyka: {
        tab: 'Budget', head: ['Denys makes', 'budgeting', 'simple'], go: 'See Kopiyka',
        sub: 'Kopiyka, an Android app that shows where your money goes.',
        title: 'Kopiyka',
        text: 'Accounts, budgets, goals and subscriptions in one Android app. Your records are stored on your phone. Free and without ads; Pro adds receipt scanning, a shared budget and automatic import from your bank.',
        actions: [['Download APK', link.apk, 'download'], ['All features', 'https://stepovyk.github.io/en/kopiyka/']],
        shots: phone('kopiyka', 'en', [[1, 'All your money on one screen'], [2, 'Ask the assistant'], [3, 'See where money goes'], [4, 'Every expense by day'], [5, 'Net worth over the year'], [6, 'A new record in two taps']]),
      },
      smak: {
        tab: 'Recipes', head: ['Denys makes', 'home cooking', 'easy'], go: 'See Smak',
        sub: 'Smak, an Android recipe book that also writes the shopping list.',
        title: 'Smak',
        text: 'Recipes from websites, chats and photos in one Android book. It scales servings, plans the week and writes the shopping list. Free and without ads; Pro gives more help from the AI chef. Now in testing on Google Play: join the testers, then install.',
        actions: [['1. Join the testers', link.testers], ['2. Install', link.testing]],
        shots: phone('smak', 'en', [[1, 'All recipes in one book'], [4, 'Servings scale themselves'], [2, 'A chef that does the work'], [3, 'Recipes from sites and photos'], [6, 'A menu for the week'], [7, 'A ready shopping list']]),
      },
      precedent: {
        tab: 'Decisions', head: ['Denys makes', 'decisions', 'stick'], go: 'See Precedent',
        sub: 'Precedent, a Jira app that checks new work against past decisions.',
        card: { src: 'precedent-card', w: 416, h: 900 },
        title: 'Precedent',
        text: 'Teams decide something, write it down and forget it. Precedent puts that decision on the Jira ticket that goes against it, with the reason and the source. Made for Atlassian\'s Codegeist 2026.',
        actions: [['Watch the video', null, 'play'], ['Devpost', link.devpost]],
        video: link.video,
        shots: wide('precedent', [[1, 'Precedent in under three minutes'], [4, 'The ticket picks PayPal, the team chose Stripe'], [2, 'All decisions in one ledger'], [3, 'Exceptions, granted and explained']], 1600, 900),
      },
      rozklad: {
        tab: 'Timetable', head: ['Denys makes', 'timetables', 'clear'], go: 'See the timetable',
        sub: 'Over 1,000 groups of my university in one quick search.',
        card: { src: 'rozklad-1', w: 660, h: 1320 },
        title: 'University timetable',
        text: 'Type a few letters of a group or a teacher and see the week. It marks the current class, connects to Google Calendar and works offline. Unofficial, for students of the Kharkiv university of economics (KHNEU), in Ukrainian.',
        actions: [['Open the timetable', link.rozklad]],
        shots: [{ src: 'rozklad-1', w: 660, h: 1320, alt: 'A day on the phone' }, { src: 'rozklad-2', w: 1800, h: 1125, alt: 'The whole week on a computer' }],
      },
      idea: {
        tab: 'Your idea', head: ['Denys makes', 'your idea', 'real'], go: 'Message me',
        sub: 'You bring the idea, I deliver it designed, built and tested.',
        title: 'Tell me your idea',
        text: 'A website, an app, a bot, a translation or something that doesn\'t have a name yet. Write a few sentences, and I\'ll reply by email.',
        form: { name: 'Your name', email: 'Your email', message: 'What should I make?', send: 'Send', sending: 'Sending', note: 'I use your message only to reply and delete it after 12 months.', done: 'Got it! I\'ll reply to', error: 'It didn\'t send. Check the connection and try again, or write to', again: 'Write another', badEmail: 'Check the email address', short: 'Write at least a few words' },
      },
    },
    about: {
      title: 'Hi, I\'m Denys',
      text: ['I\'m from Ukraine. I translate games into Ukrainian, make Android apps and websites, and turn other people\'s ideas into finished products.', 'I used to sign my work as Stepovyk. It\'s still me, and the old links keep working.'],
    },
    support: {
      title: 'Support my work',
      text: 'The translations are free, and so is everything essential in the apps. If something of mine was useful to you, a donation gives me more time for the next one. Both links go to Ukrainian banks, so a card from abroad may not work.',
      mono: 'Donate with monobank', privat: 'Donate with Privat24',
    },
    privacy: {
      title: 'Privacy', path: '/privacy/', link: 'Privacy',
      updated: '22 December 2026',
      parts: [
        ['This page', 'It has no accounts, no analytics and no advertising. It remembers only the tab you had open, inside your browser, until you close it. The page is hosted on GitHub Pages, and GitHub may log technical data such as your IP address.'],
        ['The form', 'When you write to me, I receive your name if you give it, your email and your message. They are stored with Cloudflare; your IP address is not saved with them. I use them only to reply, and they are deleted automatically after 12 months. To delete them sooner, write to me.'],
        ['Video', 'The Precedent video comes from YouTube and loads only after you press play. From then on Google\'s own rules apply.'],
        ['My YouTube tool', 'The app “Denys makes” in Google Cloud is my own tool. I use it with an AI assistant, only for my channel @denysmakes: to upload videos and edit their titles, descriptions and pictures through the YouTube API. It doesn\'t receive data about viewers or other people, and I share nothing from it. Access can be removed at any time in the Google Account settings.'],
        ['Contact', 'denysmakes@gmail.com'],
      ],
      back: 'Back to the page',
    },
    lost: { title: 'This page isn\'t here', go: 'Go to the start' },
  },
  uk: {
    lang: 'uk', path: '/uk/', other: { lang: 'en', path: '/', name: 'EN', label: 'In English' }, name: 'УКР',
    title: 'Denys makes',
    description: 'Денис перекладає ігри українською, робить застосунки для Android і перетворює чужі ідеї на готові продукти.',
    ui: {
      home: 'Denys makes', about: 'Про мене', support: 'Підтримати', close: 'Закрити', zoom: 'Збільшити', prev: 'Назад', next: 'Далі', projects: 'Проєкти', language: 'Мова',
      smile: 'Усміхнутися', shots: 'Знімки екрана', play: 'Дивитися відео', telegram: 'Telegram', youtube: 'YouTube', github: 'GitHub',
    },
    items: {
      games: {
        tab: 'Ігри', head: ['Денис', 'перекладає', 'ігри'], go: 'До перекладів',
        sub: 'World at War, Bannerlord і RimWorld українською, безкоштовно.',
        card: { src: 'bannerlord-card', w: 654, h: 1200 },
        title: 'Ігри українською',
        text: 'Безкоштовні переклади живою українською. Яку Call of Duty перекладати далі, обирають гравці.',
        actions: [['Голосувати в Telegram', link.vote]],
        games: [
          { name: 'Call of Duty: World at War', text: 'Понад 9 600 рядків: кампанія, зомбі й мультиплеєр. Інсталятор ставить і прибирає переклад в один клік.', shots: wide('waw', [[1, 'Українські субтитри в кампанії'], [2, 'Сцена з українськими субтитрами'], [3, 'Головне меню українською'], [4, 'Вибір місії українською']]), actions: [['Завантажити', link.waw], ['Nexus Mods', link.wawNexus]] },
          { name: 'Mount & Blade II: Bannerlord', text: '20 965 рядків. Назви й імена відмінюються самі: «захопили Тисмил», «у Вландії».', shots: wide('bannerlord', [[1, 'Головне меню українською'], [2, 'Вибір культури'], [3, 'Навички'], [4, 'Субтитри вступного ролика']]), actions: [['Завантажити', link.ban], ['Nexus Mods', link.banNexus]] },
          { name: 'RimWorld', text: 'Увесь переклад перероблено разом з усіма DLC. Його вже прийнято до офіційного українського.', shots: wide('rimworld', [[1, 'RimWorld']]), actions: [['Telegram', link.rim], ['GitHub', link.rimGithub]] },
        ],
      },
      kopiyka: {
        tab: 'Бюджет', head: ['Денис', 'спрощує', 'бюджет'], go: 'Про «Копійку»',
        sub: '«Копійка» для Android показує, куди йдуть гроші.',
        title: 'Копійка',
        text: 'Рахунки, бюджети, цілі й підписки в одному застосунку для Android. Записи зберігаються на твоєму телефоні. Безкоштовно й без реклами, а Pro додає скан чеків, спільний бюджет і автоматичні записи з банку.',
        actions: [['Завантажити APK', link.apk, 'download'], ['Усі можливості', 'https://stepovyk.github.io/kopiyka/']],
        shots: phone('kopiyka', 'uk', [[1, 'Усі гроші на одному екрані'], [2, 'ШІ запише й порахує'], [3, 'Видно, куди йдуть гроші'], [4, 'Чек стає записами'], [5, 'Капітал за рік'], [6, 'Запис за два дотики']]),
      },
      smak: {
        tab: 'Рецепти', head: ['Денис', 'допомагає', 'готувати'], go: 'Про «Смак»',
        sub: '«Смак» для Android: рецепти, меню на тиждень і покупки.',
        title: 'Смак',
        text: 'Рецепти з сайтів, листування й фото в одній книзі для Android. Вона перераховує порції, складає меню на тиждень і список покупок. Безкоштовно й без реклами, а Pro дає більше допомоги ШІ-шефа. Зараз «Смак» тестується в Google Play: стань тестувальником, потім встанови.',
        actions: [['1. Стати тестувальником', link.testers], ['2. Встановити', link.testing]],
        shots: phone('smak', 'uk', [[1, 'Усі рецепти в одній книзі'], [4, 'Порції рахуються самі'], [2, 'Шеф, який усе зробить'], [3, 'Рецепт із сайту чи фото'], [6, 'Меню на тиждень'], [7, 'Готовий список покупок']]),
      },
      precedent: {
        tab: 'Рішення', head: ['Денис', 'не дає забути', 'рішення'], go: 'Про Precedent',
        sub: 'Precedent для Jira звіряє нові задачі з рішеннями команди.',
        card: { src: 'precedent-card', w: 416, h: 900 },
        title: 'Precedent',
        text: 'Команда щось вирішує, записує й забуває. Precedent показує це рішення просто в задачі Jira, яка йому суперечить, разом із причиною й джерелом. Зроблено для Codegeist 2026 від Atlassian.',
        actions: [['Дивитися відео', null, 'play'], ['Devpost', link.devpost]],
        video: link.video,
        shots: wide('precedent', [[1, 'Precedent менш ніж за три хвилини'], [4, 'У задачі PayPal, а команда обрала Stripe'], [2, 'Усі рішення в одному реєстрі'], [3, 'Винятки з поясненнями']], 1600, 900),
      },
      rozklad: {
        tab: 'Розклад', head: ['Денис', 'дає лад', 'розкладу'], go: 'Про розклад',
        sub: 'Понад 1 000 груп ХНЕУ в одному швидкому пошуку.',
        card: { src: 'rozklad-1', w: 660, h: 1320 },
        title: 'Розклад ХНЕУ',
        text: 'Набери кілька літер групи чи викладача, і з\'явиться весь тиждень. Розклад позначає поточну пару, під\'єднується до Google Календаря й працює без інтернету. Неофіційний, дані з сайту університету.',
        actions: [['Відкрити розклад', link.rozklad]],
        shots: [{ src: 'rozklad-1', w: 660, h: 1320, alt: 'День на телефоні' }, { src: 'rozklad-2', w: 1800, h: 1125, alt: 'Увесь тиждень на комп\'ютері' }],
      },
      idea: {
        tab: 'Твоя ідея', head: ['Денис', 'втілює', 'твою ідею'], go: 'Написати мені',
        sub: 'Ти приносиш ідею, я віддаю готовий продукт.',
        title: 'Розкажи свою ідею',
        text: 'Сайт, застосунок, бот, переклад або те, що ще не має назви. Напиши кілька речень, і я відповім на пошту.',
        form: { name: 'Твоє ім\'я', email: 'Твоя пошта', message: 'Що мені зробити?', send: 'Надіслати', sending: 'Надсилаю', note: 'Повідомлення потрібне мені лише для відповіді, через 12 місяців я його видаляю.', done: 'Є! Відповім на', error: 'Не надіслалося. Перевір зв\'язок і спробуй ще раз або напиши на', again: 'Написати ще', badEmail: 'Перевір адресу пошти', short: 'Напиши хоча б кілька слів' },
      },
    },
    about: {
      title: 'Привіт, я Денис',
      text: ['Я з України. Перекладаю ігри українською, роблю застосунки для Android і сайти, перетворюю чужі ідеї на готові продукти.', 'Раніше підписувався як Stepovyk. Це досі я, і старі посилання працюють.'],
    },
    support: {
      title: 'Підтримай мою роботу',
      text: 'Переклади безкоштовні, як і все основне в застосунках. Якщо щось моє стало тобі в пригоді, донат дає мені більше часу на наступне.',
      mono: 'Донат у monobank', privat: 'Донат у Приват24',
    },
    privacy: {
      title: 'Приватність', path: '/uk/privacy/', link: 'Приватність',
      updated: '22 грудня 2026 року',
      parts: [
        ['Ця сторінка', 'Тут немає облікових записів, лічильників і реклами. Сторінка пам\'ятає лише відкриту вкладку, у твоєму браузері й поки ти його не закриєш. Вона розміщена на GitHub Pages, і GitHub може записувати технічні дані, як-от IP-адресу.'],
        ['Форма', 'Коли ти мені пишеш, я отримую ім\'я, якщо ти його вкажеш, пошту й повідомлення. Вони зберігаються в Cloudflare, IP-адреса разом із ними не записується. Вони потрібні мені лише для відповіді й автоматично видаляються через 12 місяців. Щоб видалити раніше, напиши мені.'],
        ['Відео', 'Відео про Precedent завантажується з YouTube лише після натискання. Далі діють правила Google.'],
        ['Мій інструмент для YouTube', 'Застосунок «Denys makes» у Google Cloud – мій власний інструмент. Я користуюся ним разом із ШІ-помічником і лише для свого каналу @denysmakes: завантажую відео й змінюю назви, описи та зображення через API YouTube. Даних про глядачів чи інших людей він не отримує, і я нікому нічого з нього не передаю. Доступ можна забрати будь-коли в налаштуваннях акаунта Google.'],
        ['Зв\'язок', 'denysmakes@gmail.com'],
      ],
      back: 'До сторінки',
    },
    lost: { title: 'Такої сторінки немає', go: 'На початок' },
  },
};
