(function () {
  "use strict";

  const CLE_LANGUE = "3_langue";
  const FR = "fr";
  const UK = "uk";

  try {
    if (!localStorage.getItem(CLE_LANGUE)) {
      localStorage.setItem(CLE_LANGUE, FR);
    }
  } catch (_) {}

  function langueActuelle() {
    try {
      return localStorage.getItem(CLE_LANGUE) === UK ? UK : FR;
    } catch (_) {
      return FR;
    }
  }

  const textes = {
    "Avant d'entrer": "Перш ніж почати",
    "3 n'est pas un site de rencontre classique. Pas de photos, pas de profils à swiper. Juste une conversation.":
      "3 — це не звичайний сайт знайомств. Жодних фотографій, жодних анкет для перегляду. Лише розмова.",
    "Votre anonymat est total. Nous ne demandons ni nom, ni email, ni numéro de téléphone, ni adresse. Vos réponses sont chiffrées. Personne d'autre que 3 ne les lira, et elles ne seront jamais revendues.":
      "Твоя анонімність повністю захищена. Ми не просимо твого імені, електронної пошти, номера телефону чи адреси. Твої відповіді зашифровані. Ніхто, крім 3, їх не читатиме, і їх ніколи не продаватимуть.",
    "Votre anonymat est total.": "Твоя анонімність повністю захищена.",
    "Un paiement 100 % anonyme.": "Повністю анонімна оплата.",
    "Un paiement 100 % anonyme. Pour débloquer votre match, 3 ne prend pas de carte bancaire. Pourquoi ? Parce que nous ne voulons aucune trace de votre identité. Le paiement se fait uniquement par ticket prépayé (ou code d'activation). Vous l'achetez en espèces, vous entrez le code ici, et c'est tout. Aucune donnée bancaire ne transite par nos serveurs.":
      "Повністю анонімна оплата. Щоб відкрити свій Match, 3 не приймає банківські картки. Чому? Тому що ми не хочемо залишати жодних слідів твоєї особистості. Оплата здійснюється лише за допомогою передплаченого квитка або коду активації. Ти купуєш його за готівку, вводиш код тут — і все. Жодні банківські дані не проходять через наші сервери.",
    "Pendant 3 jours, 3 va apprendre à vous connaître en profondeur. Répondez le plus honnêtement possible, soyez vous-même. À la fin, elle vous proposera une seule personne.":
      "Протягом трьох днів 3 поступово пізнаватиме тебе. Відповідай якомога щиріше, залишайся собою. Наприкінці вона запропонує тобі лише одну людину.",
    "Commencer": "Почати",
    "Ton espace personnel": "Твій особистий простір",
    "Ton pseudo est ta seule identité. Aucun nom ni adresse e-mail ne sont demandés.":
      "Твій псевдонім — це твоя єдина особистість. Ми не просимо справжнього імені чи електронної адреси.",
    "Ton pseudo": "Твій псевдонім",
    "Choisis ton pseudo": "Обери псевдонім",
    "Ton mot de passe": "Твій пароль",
    "6 caractères minimum": "Щонайменше 6 символів",
    "Tes préférences": "Твої вподобання",
    "Je suis :": "Я:",
    "Je cherche :": "Я шукаю:",
    "Choisis une réponse": "Обери відповідь",
    "Un homme": "Чоловік",
    "Une femme": "Жінка",
    "Autre": "Інше",
    "Peu importe": "Без різниці",
    "Enregistrer mes préférences": "Зберегти мої вподобання",
    "Créer mon compte": "Створити обліковий запис",
    "Me connecter": "Увійти",
    "J'ai perdu mon accès": "Я втратив(-ла) доступ",
    "Ta clé de récupération": "Твій ключ відновлення",
    "Entre ta clé": "Введи свій ключ",
    "Nouveau mot de passe": "Новий пароль",
    "Récupérer mon compte": "Відновити обліковий запис",
    "Conserve-la précieusement. Elle sera nécessaire si tu perds ton accès.":
      "Збережи його в надійному місці. Він знадобиться, якщо ти втратиш доступ.",
    "Copier ma clé": "Скопіювати мій ключ",
    "J'ai conservé ma clé, continuer": "Я зберіг(-ла) ключ, продовжити",
    "Retour à la connexion": "Повернутися до входу",
    "Mon Miroir": "Моє Дзеркало",
    "Ma Clé": "Мій ключ",
    "À propos de 3": "Про 3",
    "Débloquer mon Match": "Відкрити мій Match",
    "Mes tickets": "Мої квитки",
    "Écris-moi quelque chose...": "Напиши мені щось...",
    "Choisis ton péché dominant": "Обери свій головний гріх",
    "1 = Pas du tout, 5 = Tout à fait": "1 = Зовсім ні, 5 = Повністю так",
    "Orgueil": "Гординя",
    "Avarice": "Жадібність",
    "Luxure": "Хіть",
    "Envie": "Заздрість",
    "Gourmandise": "Обжерливість",
    "Colère": "Гнів",
    "Paresse": "Лінощі",
    "Le pseudo doit contenir entre 3 et 32 caractères.":
      "Псевдонім має містити від 3 до 32 символів.",
    "Le mot de passe doit contenir au moins 6 caractères.":
      "Пароль має містити щонайменше 6 символів.",
    "Choisis tes préférences avant de créer ton compte.":
      "Обери свої вподобання перед створенням облікового запису.",
    "Choisis les deux préférences avant de créer ton compte.":
      "Обери обидва параметри перед створенням облікового запису.",
    "Création de ton compte...": "Створення облікового запису...",
    "Ton compte est créé. Conserve cette clé avant de continuer.":
      "Твій обліковий запис створено. Збережи цей ключ перед продовженням.",
    "Ton compte est créé. Conserve cette clé, puis connecte-toi.":
      "Твій обліковий запис створено. Збережи цей ключ, а потім увійди.",
    "Entre ton pseudo et ton mot de passe.":
      "Введи свій псевдонім і пароль.",
    "Connexion en cours...": "Вхід до облікового запису...",
    "Connexion réussie.": "Вхід виконано успішно.",
    "La connexion n'a pas fourni de session. Réessaie.":
      "Не вдалося створити сеанс входу. Спробуй ще раз.",
    "Tu dois te connecter pour continuer.":
      "Щоб продовжити, потрібно увійти.",
    "Ton profil est introuvable.": "Твій профіль не знайдено.",
    "Choisis les deux préférences avant de continuer.":
      "Обери обидва параметри, щоб продовжити.",
    "Enregistrement de tes préférences...":
      "Збереження твоїх уподобань...",
    "Tes préférences sont enregistrées.":
      "Твої вподобання збережено.",
    "Impossible d'enregistrer tes préférences : ":
      "Не вдалося зберегти твої вподобання: ",
    "Entre ton pseudo, ta clé de récupération et ton nouveau mot de passe.":
      "Введи свій псевдонім, ключ відновлення та новий пароль.",
    "Vérifie ton pseudo, ta clé et ton nouveau mot de passe.":
      "Перевір псевдонім, ключ і новий пароль.",
    "Récupération du compte en cours...":
      "Відновлення облікового запису...",
    "Ton compte est récupéré. Conserve ta nouvelle clé.":
      "Обліковий запис відновлено. Збережи новий ключ.",
    "Ton compte est récupéré. Conserve ta nouvelle clé, puis connecte-toi.":
      "Обліковий запис відновлено. Збережи новий ключ, а потім увійди.",
    "Clé copiée. Conserve-la dans un endroit sûr.":
      "Ключ скопійовано. Збережи його в надійному місці.",
    "La copie automatique est impossible. Sélectionne la clé et copie-la manuellement.":
      "Автоматичне копіювання неможливе. Виділи ключ і скопіюй його вручну.",
    "Connecte-toi maintenant avec ton pseudo et ton mot de passe.":
      "Тепер увійди за допомогою псевдоніма та пароля.",
    "Tu dois être majeur(e) pour utiliser 3.":
      "Користуватися 3 можуть лише повнолітні особи.",
    "Indique un âge compris entre 18 et 99 ans.":
      "Вкажи вік від 18 до 99 років.",
    "Choisis 5, 10, 15 ou sans préférence.":
      "Обери 5, 10, 15 або без переваг.",
    "Enregistrement de ta confirmation de majorité...":
      "Збереження підтвердження повноліття...",
    "Le serveur n’a pas confirmé l’enregistrement de tes informations.":
      "Сервер не підтвердив збереження твоїх даних.",
    "Tu as déjà une session ouverte. Entre ton mot de passe pour te reconnecter si nécessaire.":
      "Ти вже увійшов(-ла) до системи. За потреби введи пароль, щоб підключитися знову.",
    "Vérification de ton parcours...": "Перевірка твого шляху...",
    "Connecte-toi à ton compte pour accéder au Match.":
      "Увійди до свого облікового запису, щоб отримати доступ до Match.",
    "Ton parcours avec 3 doit être entièrement terminé avant de pouvoir rechercher ton Match.":
      "Ти маєш повністю завершити свій шлях із 3, перш ніж шукати Match.",
    "Cette rubrique est réservée aux personnes majeures.":
      "Цей розділ призначений лише для повнолітніх.",
    "La confirmation de majorité n'est pas enregistrée sur ton compte. Aucune analyse de réponses intimes ne peut être effectuée.":
      "Підтвердження повноліття не збережено у твоєму обліковому записі. Аналіз інтимних відповідей неможливий.",
    "Pour calculer la compatibilité, 3 utilisera un service d'intelligence artificielle externe, Groq.":
      "Для розрахунку сумісності 3 використовуватиме зовнішній сервіс штучного інтелекту Groq.",
    "L'analyse pourra porter sur tes réponses jungiennes et intimes, y compris les réponses à caractère sexuel.":
      "Аналіз може охоплювати твої юнгіанські та інтимні відповіді, зокрема відповіді сексуального характеру.",
    "Les réponses seront préparées sans ton pseudo ni ton identifiant de compte. Attention : les informations personnelles que tu pourrais écrire dans tes réponses libres peuvent malgré tout permettre de t'identifier.":
      "Відповіді будуть підготовлені без твого псевдоніма та ідентифікатора облікового запису. Увага: особисті відомості, які ти можеш зазначити у вільних відповідях, усе одно можуть дозволити встановити твою особу.",
    "Ton accord est libre. Tu peux refuser ou changer d'avis plus tard dans cette rubrique. L'analyse ne sera effectuée que si les deux personnes concernées ont donné leur accord.":
      "Твоя згода є добровільною. Ти можеш відмовитися або змінити рішення пізніше в цьому розділі. Аналіз відбудеться лише за умови згоди обох людей.",
    "J'accepte l'analyse IA": "Я погоджуюся на аналіз ШІ",
    "Je refuse": "Я відмовляюся",
    "Félicitations ! Vous avez répondu à toutes les questions. À présent, votre rencontre se prépare…":
      "Вітаємо! Ви відповіли на всі запитання. Тепер ваша зустріч готується…",
    "Votre rencontre se prépare…":
      "Ваша зустріч готується…",
    "Votre Match vous écrira ici dès que la rencontre sera prête.":
      "Ваш Match напише вам тут, щойно зустріч буде готова.",
    "Consulter mes Matchs":
      "Переглянути мої Match",
    "Ta rencontre se prépare…": "Твоя зустріч готується…",
    "Quelque part, une autre personne termine peut-être elle aussi son chemin.":
      "Десь інша людина, можливо, також завершує свій шлях.",
    "En attendant, laisse une place à cette rencontre.":
      "А поки що залиш місце для цієї зустрічі.",
    "La conversation sera bientôt ouverte…":
      "Розмова незабаром стане доступною…",
    "Message": "Повідомлення",
    "Envoyer": "Надіслати",
    "La conversation s'ouvrira lorsque votre Match sera confirmé.":
      "Розмова відкриється, коли ваш Match буде підтверджено.",
    "Tu as refusé l'analyse de tes réponses par l'intelligence artificielle. Aucune analyse ne sera effectuée avec tes réponses tant que tu n'auras pas accepté.":
      "Ти відмовився(-лася) від аналізу своїх відповідей штучним інтелектом. Аналіз не проводитиметься, доки ти не погодишся.",
    "Accepter l'analyse IA": "Погодитися на аналіз ШІ",
    "Enregistrement de ton choix...": "Збереження твого вибору...",
    "Connecte-toi à ton compte.": "Увійди до свого облікового запису.",
    "Ton choix n'a pas pu être enregistré.":
      "Не вдалося зберегти твій вибір.",
    "Vérifie ta connexion et réessaie.":
      "Перевір підключення та спробуй ще раз.",
    "Mes tickets": "Мої квитки",
    "Tu retrouveras ici tes tickets et tes éventuels codes d'accès.":
      "Тут ти знайдеш свої квитки та можливі коди доступу.",
    "La gestion des tickets sera disponible prochainement. Aucun paiement n'est actuellement proposé dans cette rubrique.":
      "Керування квитками стане доступним незабаром. Наразі в цьому розділі оплата не пропонується.",
    "Vous êtes ici en sécurité. 3 ne connaît ni votre nom, ni votre visage, ni votre adresse. Votre identité n'appartient qu'à vous.":
      "Тут ти в безпеці. 3 не знає твого імені, обличчя чи адреси. Твоя особистість належить лише тобі.",
    "Votre Clé d'Anonymat :": "Твій ключ анонімності:",
    "Votre Code de récupération :": "Твій код відновлення:",
    "Conservez cette clé précieusement. Si vous perdez votre téléphone, c'est le seul moyen de retrouver votre compte.":
      "Зберігай цей ключ у надійному місці. Якщо втратиш телефон, це буде єдиний спосіб відновити обліковий запис.",
    "3 n'est pas un assistant. 3 n'est pas un site de rencontre classique. 3 est un miroir.":
      "3 — це не помічник і не звичайний сайт знайомств. 3 — це дзеркало.",
    "Les 3 promesses :": "Три обіцянки:",
    "1. Pas de photos, pas de profils. On écoute une âme.":
      "1. Жодних фотографій, жодних анкет. Ми слухаємо душу.",
    "2. L'acceptation des défauts. La compatibilité se joue sur votre capacité à comprendre les failles de l'autre.":
      "2. Прийняття недоліків. Сумісність залежить від здатності розуміти слабкі сторони одне одного.",
    "3. L'intimité assumée. Le désir et les fantasmes sont le ciment d'une relation vraie.":
      "3. Відкрита інтимність. Бажання та фантазії є основою справжніх стосунків.",
    "La règle des 3 jours :":
      "Правило трьох днів:",
    "Pendant 3 jours, 3 apprend à vous connaître. À la fin, elle vous proposera une seule personne. Pour découvrir qui c'est, une participation financière vous sera demandée (via un code ou un paiement sécurisé). C'est le prix de la vérité et de l'anonymat.":
      "Протягом трьох днів 3 пізнаватиме тебе. Наприкінці вона запропонує лише одну людину. Щоб дізнатися, хто це, потрібно буде зробити внесок за допомогою коду або безпечної оплати. Це ціна правди та анонімності.",
    "Chargement de ton reflet...": "Завантаження твого відображення...",
    "Connecte-toi à ton compte pour consulter ton Miroir.":
      "Увійди до свого облікового запису, щоб переглянути своє Дзеркало.",
    "À compléter": "Потрібно заповнити",
    "Mes défauts assumés": "Мої прийняті недоліки",
    "Mes qualités": "Мої чесноти",
    "Mon équilibre par thème": "Мій баланс за темами",
    "Moyenne des défauts": "Середнє значення недоліків",
    "Moyenne des qualités": "Середнє значення чеснот",
    "Mon péché dominant": "Мій головний гріх",
    "Pas encore choisi": "Ще не обрано",
    "Voici le reflet de ce que tu as partagé. 3 ne juge pas : il t'aide à mieux te connaître.":
      "Ось відображення того, чим ти поділився(-лася). 3 не засуджує тебе, а допомагає краще пізнати себе.",
    "Chaque note est convertie en pourcentage : 1 = 20 %, 2 = 40 %, 3 = 60 %, 4 = 80 %, 5 = 100 %.":
      "Кожна оцінка перетворюється на відсоток: 1 = 20 %, 2 = 40 %, 3 = 60 %, 4 = 80 %, 5 = 100 %.",
    "Moyenne des notes renseignées pour les défauts et les qualités de chaque thème.":
      "Середнє значення оцінок, виставлених недолікам і чеснотам у кожній темі.",
    "Ce reflet est personnel : seules tes propres réponses sont affichées.":
      "Це особисте відображення: показано лише твої власні відповіді.",
    "Impossible de charger tes réponses :": "Не вдалося завантажити твої відповіді:",
    "Impossible de vérifier ton parcours ou ton choix de consentement. Réessaie plus tard.":
      "Не вдалося перевірити твій шлях або вибір щодо згоди. Спробуй пізніше.",
    "Impossible de charger les fichiers de questions.":
      "Не вдалося завантажити файли із запитаннями.",
    "Les questionnaires ne contiennent pas exactement 16 thèmes de 5 questions.":
      "Опитувальники мають містити рівно 16 тем по 5 запитань.",
    "Bonjour, je suis 3.": "Привіт, я — 3.",
    "Es-tu prêt(e) à commencer ?": "Ти готовий(-а) почати?",
    "Nous reprenons là où nous nous étions arrêtés.":
      "Ми продовжуємо з того місця, де зупинилися.",
    "Nous avons déjà parcouru les 16 thèmes et les 80 questions. Tes réponses sont bien conservées.":
      "Ми вже пройшли 16 тем і 80 запитань. Твої відповіді збережено.",
    "Merci pour ta sincérité. Nous avons parcouru les 16 thèmes et les 80 questions. Tes réponses vont permettre de mieux comprendre ta personnalité et tes attentes.":
      "Дякую за щирість. Ми пройшли 16 тем і 80 запитань. Твої відповіді допоможуть краще зрозуміти твою особистість і твої очікування.",
    "Je rencontre un petit problème technique, mais ton message est bien reçu.":
      "Виникла невелика технічна проблема, але твоє повідомлення отримано.",
    "Je rencontre un petit problème technique. Ton parcours est néanmoins enregistré.":
      "Виникла невелика технічна проблема. Однак твій шлях збережено.",
    "Une erreur est survenue :": "Сталася помилка:",
    "Installation lancée. Une fois terminée, ouvrez 3 depuis son icône sur votre écran d'accueil.":
      "Встановлення розпочато. Після завершення відкрий 3 за допомогою її значка на головному екрані.",
    "L'installation est nécessaire pour accéder à 3. Vous pourrez réessayer quand vous le souhaitez.":
      "Щоб користуватися 3, потрібно встановити застосунок. Ти можеш спробувати ще раз у будь-який час.",
    "3 est installée. Fermez cette page et ouvrez l'application depuis son icône.":
      "3 встановлено. Закрий цю сторінку та відкрий застосунок за допомогою його значка.",
    "Une expérience à part.": "Особливий досвід.",
    "Pour accéder à 3, vous devez d'abord installer l'application sur l'écran d'accueil de votre téléphone. Vous pourrez ensuite ouvrir 3 directement depuis son icône.":
      "Щоб користуватися 3, спочатку встанови застосунок на головний екран телефона. Після цього ти зможеш відкривати 3 безпосередньо за допомогою його значка.",
    "Installer 3": "Встановити 3",
    "Préparation de l'installation...": "Підготовка до встановлення...",
    "Comment installer 3 ?": "Як встановити 3?",
    "Appuyez sur le bouton pour installer 3 sur votre téléphone.":
      "Натисни кнопку, щоб встановити 3 на телефон.",
    "En attente de l'installation": "Очікування встановлення"
  };

  const titresCartes = {
    "1. Orgueil": "1. Гординя",
    "2. Arrogance": "2. Зарозумілість",
    "3. Vanité": "3. Марнославство",
    "4. Narcissisme": "4. Нарцисизм",
    "5. Mépris": "5. Зневага",
    "1. Gentillesse": "1. Доброта",
    "2. Compassion": "2. Співчуття",
    "3. Générosité": "3. Щедрість",
    "4. Pardon": "4. Прощення",
    "5. Bienveillance": "5. Доброзичливість",
    "6. Égoïsme": "6. Егоїзм",
    "7. Égocentrisme": "7. Егоцентризм",
    "8. Avarice": "8. Жадібність",
    "9. Opportunisme": "9. Опортунізм",
    "10. Ingratitude": "10. Невдячність",
    "6. Écoute": "6. Уміння слухати",
    "7. Empathie": "7. Емпатія",
    "8. Tolérance": "8. Толерантність",
    "9. Admiration": "9. Захоплення",
    "10. Charisme": "10. Харизма",
    "11. Jalousie": "11. Ревнощі",
    "12. Possessivité": "12. Власницькість",
    "13. Rancune": "13. Злопам'ятність",
    "14. Susceptibilité": "14. Вразливість",
    "15. Impulsivité": "15. Імпульсивність",
    "11. Honnêteté": "11. Чесність",
    "12. Loyauté": "12. Вірність",
    "13. Humilité": "13. Скромність",
    "14. Intégrité": "14. Принциповість",
    "15. Responsabilité": "15. Відповідальність",
    "16. Autoritarisme": "16. Авторитарність",
    "17. Domination": "17. Домінування",
    "18. Manipulation": "18. Маніпуляція",
    "19. Intimidation": "19. Залякування",
    "20. Intrusion": "20. Втручання",
    "16. Maîtrise de soi": "16. Самоконтроль",
    "17. Persévérance": "17. Наполегливість",
    "18. Volonté": "18. Сила волі",
    "19. Courage": "19. Мужність",
    "20. Résilience": "20. Стійкість",
    "21. Hypocrisie": "21. Лицемірство",
    "22. Mauvaise foi": "22. Несумлінність",
    "23. Mensonge": "23. Брехня",
    "24. Lâcheté": "24. Боягузтво",
    "25. Déloyauté": "25. Невірність",
    "21. Curiosité": "21. Допитливість",
    "22. Ouverture d'esprit": "22. Відкритість розуму",
    "23. Intelligence": "23. Розум",
    "24. Sagesse": "24. Мудрість",
    "25. Maturité": "25. Зрілість",
    "26. Intolérance": "26. Нетерпимість",
    "27. Fermeture d'esprit": "27. Обмеженість мислення",
    "28. Préjugés": "28. Упередження",
    "29. Critique": "29. Критичність",
    "30. Malhonnêteté intellectuelle": "30. Інтелектуальна нечесність",
    "26. Amour": "26. Любов",
    "27. Indépendance affective": "27. Емоційна незалежність",
    "28. Dévouement": "28. Самовідданість",
    "29. Tendresse": "29. Ніжність",
    "30. Gratitude": "30. Вдячність",
    "31. Cruauté": "31. Жорстокість",
    "32. Vengeance": "32. Помста",
    "33. Agressivité": "33. Агресивність",
    "34. Victimisation": "34. Позиція жертви",
    "35. Autodestruction": "35. Саморуйнування",
    "31. Initiative": "31. Ініціативність",
    "32. Discipline": "32. Дисципліна",
    "33. Coopération": "33. Співпраця",
    "34. Créativité": "34. Творчість",
    "35. Dépassement de soi": "35. Самовдосконалення",
    "36. Les 7 péchés": "36. Сім гріхів"
  };


  const textesCartes = {
    "1. Orgueil": "Мені важко визнавати свою провину, навіть коли я знаю, що припустився помилки.",
    "2. Arrogance": "Я часто вважаю себе розумнішим, компетентнішим або проникливішим за інших.",
    "3. Vanité": "Мені подобається, коли мною захоплюються, мене хвалять і помічають.",
    "4. Narcissisme": "Мені подобається, коли мною цікавляться і я перебуваю в центрі уваги.",
    "5. Mépris": "Іноді я вважаю деяких людей нижчими за себе.",
    "1. Gentillesse": "Чи виявляєш ти доброту навіть до людей, які тобі не надто подобаються?",
    "2. Compassion": "Чи відчуваєш ти жаль і співчуття, коли бачиш страждання інших?",
    "3. Générosité": "Чи вмієш ти віддавати свій час, енергію або те, що маєш, не очікуючи нічого натомість?",
    "4. Pardon": "Чи можеш ти пробачити людину, яка щиро завдала тобі болю?",
    "5. Bienveillance": "Чи намагаєшся ти не завдавати болю іншим, навіть коли злишся?",
    "6. Égoïsme": "Коли йдеться про мої інтереси, я часто обираю те, що вигідно мені, навіть якщо це шкодить комусь.",
    "7. Égocentrisme": "Я схильний повертати розмови або ситуації до себе.",
    "8. Avarice": "Мені важко ділитися грошима, речами або тим, чим я володію.",
    "9. Opportunisme": "Іноді я користуюся людьми або обставинами, якщо це може принести мені користь.",
    "10. Ingratitude": "Я легко забуваю про те, що інші для мене зробили, коли це більше не потрібно.",
    "6. Écoute": "Чи вмієш ти вислухати людину, не перебиваючи її, щоб нав'язати власну думку?",
    "7. Empathie": "Чи можеш ти зрозуміти почуття людини, навіть якщо не погоджуєшся з нею?",
    "8. Tolérance": "Чи вмієш ти приймати думки, відмінності та вибір інших людей?",
    "9. Admiration": "Чи вмієш ти визнавати чесноти інших, не відчуваючи себе через це гіршим?",
    "10. Charisme": "Чи вмієш ти допомогти іншим почуватися невимушено і викликати в них бажання бути поруч із тобою?",
    "11. Jalousie": "Мені важко миритися з тим, що людина, яку я кохаю, приділяє увагу комусь іншому.",
    "12. Possessivité": "Мені потрібно знати, що робить людина, яку я кохаю, і мені важко давати їй свободу.",
    "13. Rancune": "Мені важко забути образи, яких мені завдали інші.",
    "14. Susceptibilité": "Мене легко ранять зауваження або поведінка інших людей.",
    "15. Impulsivité": "Іноді я реагую, не подумавши, а потім шкодую про свої слова чи вчинки.",
    "11. Honnêteté": "Чи говориш ти правду, навіть коли це може створити тобі проблеми?",
    "12. Loyauté": "Чи залишаєшся ти вірним людям, які тобі дорогі, навіть коли це стає складно?",
    "13. Humilité": "Чи вмієш ти визнавати свої помилки й погоджуватися, що не завжди маєш рацію?",
    "14. Intégrité": "Чи залишаєшся ти вірним своїм цінностям, навіть коли ніхто цього не бачить?",
    "15. Responsabilité": "Чи береш ти на себе відповідальність за наслідки своїх вчинків, не звинувачуючи інших?",
    "16. Autoritarisme": "Мені подобається нав'язувати свій спосіб дій, а не дозволяти іншим вирішувати.",
    "17. Domination": "Мені подобається контролювати свої стосунки, і мені важко втрачати цей контроль.",
    "18. Manipulation": "Іноді я використовую почуття провини або емоції інших, щоб отримати бажане.",
    "19. Intimidation": "Коли я злюся, я можу намагатися залякати або тиснути, щоб домогтися свого.",
    "20. Intrusion": "Мені важко поважати межі або приватність інших, коли мене щось турбує.",
    "16. Maîtrise de soi": "Чи вдається тобі зберігати спокій, коли все відбувається не так, як ти хочеш?",
    "17. Persévérance": "Чи продовжуєш ти рухатися вперед попри труднощі, невдачі або зневіру?",
    "18. Volonté": "Чи вмієш ти стримувати свої бажання, коли знаєш, що вони можуть тобі зашкодити?",
    "19. Courage": "Чи можеш ти долати складні ситуації, навіть коли тобі страшно?",
    "20. Résilience": "Чи вдається тобі відновитися після важкого випробування або сильного розчарування?",
    "21. Hypocrisie": "Я не завжди дотримуюся принципів, які відстоюю перед іншими.",
    "22. Mauvaise foi": "Коли я помиляюся, іноді шукаю виправдання замість того, щоб це визнати.",
    "23. Mensonge": "Іноді я брешу, щоб зберегти гарну думку про себе, уникнути проблем або отримати бажане.",
    "24. Lâcheté": "Іноді я уникаю правильного вчинку, якщо він може чогось мені коштувати.",
    "25. Déloyauté": "Я можу покинути або зрадити когось, коли залишатися вірним стає надто складно або невигідно.",
    "21. Curiosité": "Чи прагнеш ти відкривати для себе й розуміти те, чого ще не знаєш?",
    "22. Ouverture d'esprit": "Чи готовий ти змінити думку, коли хтось наводить переконливіші аргументи?",
    "23. Intelligence": "Чи вмієш ти аналізувати ситуацію перед тим, як ухвалити рішення?",
    "24. Sagesse": "Чи вмієш ти подивитися на ситуацію з боку, перш ніж реагувати, і передбачити наслідки свого вибору?",
    "25. Maturité": "Чи вмієш ти вчитися на своїх помилках, а не приховувати їх або повторювати?",
    "26. Intolérance": "Мені важко приймати людей, які думають або живуть зовсім інакше, ніж я.",
    "27. Fermeture d'esprit": "Мені важко змінити думку, навіть коли мені наводять нові аргументи.",
    "28. Préjugés": "Іноді я оцінюю людину, ще не познайомившись із нею по-справжньому.",
    "29. Critique": "Я легко помічаю недоліки інших і схильний вказувати на них.",
    "30. Malhonnêteté intellectuelle": "Коли я відстоюю свою думку, іноді ігнорую аргументи, які можуть довести, що я помиляюся.",
    "26. Amour": "Чи вмієш ти любити людину такою, якою вона є, а не лише за те, що вона тобі дає?",
    "27. Indépendance affective": "Чи вмієш ти давати свободу людям, яких любиш, не боячись їх втратити?",
    "28. Dévouement": "Чи вмієш ти бути поруч із людиною, коли вона справді тебе потребує?",
    "29. Tendresse": "Чи легко ти виражаєш ніжність, теплоту й почуття до людей, яких любиш?",
    "30. Gratitude": "Чи вмієш ти цінувати те, що інші роблять для тебе, не сприймаючи це як належне?",
    "31. Cruauté": "Іноді я навмисно завдаю комусь болю, використовуючи те, що знаю про його слабкості.",
    "32. Vengeance": "Коли хтось завдає мені болю, мені хочеться зробити йому те саме.",
    "33. Agressivité": "Коли я злюся, мої слова або жести можуть ставати агресивними.",
    "34. Victimisation": "Я схильний перекладати провину на інших і вважати себе жертвою обставин.",
    "35. Autodestruction": "Іноді я сам руйную свої стосунки, щастя або плани, навіть знаючи, що можу все втратити.",
    "31. Initiative": "Чи проявляєш ти ініціативу самостійно, не чекаючи, поки хтось скаже тобі, що робити?",
    "32. Discipline": "Чи вмієш ти робити те, що потрібно, навіть коли тобі цього не хочеться?",
    "33. Coopération": "Чи вмієш ти працювати з іншими, не намагаючись постійно нав'язувати свій спосіб дій?",
    "34. Créativité": "Чи вмієш ти знаходити ідеї, рішення або інші способи впоратися з проблемою?",
    "35. Dépassement de soi": "Чи прагнеш ти ставати кращою людиною, навіть якщо для цього потрібно переосмислити певні риси себе?",
    "36. Les 7 péchés": "Який із семи смертних гріхів найбільше тобі відповідає?"
  };

  window.traduireCarte3 = function (carte) {
    if (!carte || langueActuelle() !== UK) return carte;
    return {
      ...carte,
      titre: titresCartes[carte.titre] || carte.titre,
      texte: textesCartes[carte.titre] || carte.texte
    };
  };

  // Dictionnaire français-ukrainien et dictionnaire inverse.
  const dictionnaireFrancais = Object.assign(
    {},
    textes,
    titresCartes
  );

  const dictionnaireUkrainien = {};

  Object.keys(dictionnaireFrancais).forEach(function (francais) {
    const ukrainien = dictionnaireFrancais[francais];

    if (
      typeof ukrainien === "string" &&
      !Object.prototype.hasOwnProperty.call(dictionnaireUkrainien, ukrainien)
    ) {
      dictionnaireUkrainien[ukrainien] = francais;
    }
  });

  function traduireValeur(texte) {
    if (typeof texte !== "string") return texte;

    const propre = texte.trim();
    if (!propre) return texte;

    const dictionnaire = langueActuelle() === UK
      ? dictionnaireFrancais
      : dictionnaireUkrainien;

    const traduit = dictionnaire[propre];

    if (!traduit) return texte;

    return texte.replace(propre, traduit);
  }

  function traduireNoeud(noeud) {
    if (noeud.nodeType === Node.TEXT_NODE) {
      const parent = noeud.parentElement;

      if (parent && parent.closest && (
        parent.closest("#accueil") ||
        parent.closest("#jour-chiffre") ||
        parent.closest("#ecran-intro")
      )) return;

      noeud.nodeValue = traduireValeur(noeud.nodeValue);
      return;
    }
    if (noeud.nodeType !== Node.ELEMENT_NODE) return;

    if (
      noeud.id === "accueil" ||
      noeud.id === "jour-chiffre" ||
      noeud.id === "ecran-intro" ||
      (noeud.closest && (
        noeud.closest("#accueil") ||
        noeud.closest("#jour-chiffre") ||
        noeud.closest("#ecran-intro")
      ))
    ) return;

    ["placeholder", "aria-label", "title"].forEach(function (attribut) {
      if (noeud.hasAttribute(attribut)) {
        const valeur = noeud.getAttribute(attribut);
        const traduite = traduireValeur(valeur);
        if (traduit !== valeur) noeud.setAttribute(attribut, traduite);
      }
    });

    Array.from(noeud.childNodes).forEach(traduireNoeud);
  }

  function traduireDocument() {
    const uk = langueActuelle() === UK;
    document.documentElement.lang = uk ? "uk" : "fr";
    traduireNoeud(document.body);
  }

  function traduireIntro() {
    const intro = document.getElementById("ecran-intro");
    if (!intro) return;

    const uk = langueActuelle() === UK;
    document.documentElement.lang = uk ? "uk" : "fr";

    const titre = intro.querySelector("h2");
    const paragraphes = intro.querySelectorAll("p");
    const bouton = intro.querySelector(".btn-commencer");

    if (uk) {
      if (titre) titre.textContent = "Перш ніж почати";
      const html = [
        "3 — це не звичайний сайт знайомств. Жодних фотографій, жодних анкет для перегляду. Лише розмова.",
        "<strong>Твоя анонімність повністю захищена.</strong> Ми не просимо твого імені, електронної пошти, номера телефону чи адреси. Твої відповіді зашифровані. Ніхто, крім 3, їх не читатиме, і їх ніколи не продаватимуть.",
        "<strong>Повністю анонімна оплата.</strong> Щоб відкрити свій Match, 3 не приймає банківські картки. Чому? Тому що ми не хочемо залишати жодних слідів твоєї особистості. Оплата здійснюється лише за допомогою <strong>передплаченого квитка</strong> або коду активації. Ти купуєш його за готівку, вводиш код тут — і все. Жодні банківські дані не проходять через наші сервери.",
        "Протягом трьох днів 3 поступово пізнаватиме тебе. Відповідай якомога щиріше, залишайся собою. Наприкінці вона запропонує тобі <strong>лише одну людину</strong>."
      ];
      paragraphes.forEach((p, i) => { if (html[i]) p.innerHTML = html[i]; });
      if (bouton) bouton.textContent = "Почати";
    } else {
      if (titre) titre.textContent = "Avant d'entrer";
      const html = [
        "3 n'est pas un site de rencontre classique. Pas de photos, pas de profils à swiper. Juste une conversation.",
        "<strong>Votre anonymat est total.</strong> Nous ne demandons ni nom, ni email, ni numéro de téléphone, ni adresse. Vos réponses sont chiffrées. Personne d'autre que 3 ne les lira, et elles ne seront jamais revendues.",
        "<strong>Un paiement 100 % anonyme.</strong> Pour débloquer votre match, 3 ne prend pas de carte bancaire. Pourquoi ? Parce que nous ne voulons aucune trace de votre identité. Le paiement se fait uniquement par <strong>ticket prépayé</strong> (ou code d'activation). Vous l'achetez en espèces, vous entrez le code ici, et c'est tout. Aucune donnée bancaire ne transite par nos serveurs.",
        "Pendant 3 jours, 3 va apprendre à vous connaître en profondeur. Répondez le plus honnêtement possible, soyez vous-même. À la fin, elle vous proposera <strong>une seule personne</strong>."
      ];
      paragraphes.forEach((p, i) => { if (html[i]) p.innerHTML = html[i]; });
      if (bouton) bouton.textContent = "Commencer";
    }
  }

  function installerChoixLangue() {
    const intro = document.getElementById("ecran-intro");
    if (!intro) return;

    let zone = document.getElementById("choix-langue-3");

    if (!zone) {
      zone = document.createElement("div");
      zone.id = "choix-langue-3";
      zone.style.cssText =
        "display:flex;justify-content:center;align-items:center;gap:12px;margin:auto auto 0;padding:12px 0 0;flex-wrap:wrap;position:relative;z-index:10000;";

      const titre = document.createElement("span");
      titre.id = "titre-choix-langue-3";
      titre.style.color = "#fff";

      const fr = document.createElement("button");
      fr.type = "button";
      fr.dataset.langue3 = "fr";
      fr.textContent = "Français";
      fr.style.cssText =
        "padding:9px 14px;border-radius:8px;border:1px solid #d4a960;background:#18233b;color:white;cursor:pointer;touch-action:manipulation;";

      const uk = document.createElement("button");
      uk.type = "button";
      uk.dataset.langue3 = "uk";
      uk.textContent = "Українська";
      uk.style.cssText = fr.style.cssText;

      zone.append(titre, fr, uk);
      intro.appendChild(zone);
    }

    const titre = document.getElementById("titre-choix-langue-3");
    if (titre) {
      titre.textContent = langueActuelle() === UK
        ? "Оберіть мову:"
        : "Choisir la langue :";
    }

    const langueSelectionnee = langueActuelle();
    zone.querySelectorAll("[data-langue3]").forEach(bouton => {
      const actif = bouton.dataset.langue3 === langueSelectionnee;
      bouton.style.backgroundColor = actif ? "#f28c28" : "#18233b";
      bouton.style.borderColor = actif ? "#f28c28" : "#d4a960";
      bouton.style.color = "#ffffff";
    });
  }
  // Gestion centralisée des boutons, même si l'introduction est affichée plus tard.
  if (!window._clicLangue3Installe) {
    window._clicLangue3Installe = true;

    document.addEventListener("click", function (event) {
      const bouton = event.target.closest("[data-langue3]");
      if (!bouton) return;

      event.preventDefault();
      event.stopPropagation();

      const langue = bouton.dataset.langue3;

      try {
        localStorage.setItem(CLE_LANGUE, langue === "uk" ? "uk" : "fr");
      } catch (e) {}

      traduireIntro();
      traduireInterfaceFixe();
      installerChoixLangue();
    }, true);
  }

  window.traduireMenu3 = function() {
    const uk = langueActuelle() === UK;
    const traductions = {
      "miroir": ["Mon Miroir", "Моє Дзеркало"],
      "cle": ["Ma Clé", "Мій ключ"],
      "apropos": ["À propos de 3", "Про 3"],
      "match": ["Débloquer mon Match", "Відкрити мій Match"],
      "mes-tickets": ["Mes tickets", "Мої квитки"]
    };

    document.querySelectorAll("#menu-deroulant a").forEach(function(lien) {
      const onclick = lien.getAttribute("onclick") || "";
      const resultat = onclick.match(/ouvrirPanneau\(['"]([^'"]+)['"]\)/);
      if (!resultat) return;

      const traduction = traductions[resultat[1]];
      if (traduction) lien.textContent = traduction[uk ? 1 : 0];
    });
  };

  function traduireInterfaceFixe() {
    const uk = langueActuelle() === UK;

    document.documentElement.lang = uk ? "uk" : "fr";
    window.traduireMenu3();

    const identite = document.getElementById("ecran-identite");

    if (identite) {
      const textes = [
        ["h2", "Ton espace personnel", "Твій особистий простір"],
        ["p", "Ton pseudo est ta seule identité. Aucun nom ni adresse e-mail ne sont demandés.", "Твій псевдонім — це твоя єдина особистість. Ім'я та електронна пошта не потрібні."],
        ['label[for="identite-pseudo"]', "Ton pseudo", "Твій псевдонім"],
        ['label[for="identite-motdepasse"]', "Ton mot de passe", "Твій пароль"],
        ["#zone-preferences h3", "Tes préférences", "Твої вподобання"],
        ['label[for="sexe-user"]', "Je suis :", "Я:"],
        ['label[for="sexe-cherche"]', "Je cherche :", "Я шукаю:"],
        ['label[for="identite-cle"]', "Ta clé de récupération", "Твій ключ відновлення"],
        ['label[for="identite-nouveau-motdepasse"]', "Nouveau mot de passe", "Новий пароль"]
      ];

      textes.forEach(([selecteur, fr, ukr]) => {
        const element = identite.querySelector(selecteur);
        if (element) element.textContent = uk ? ukr : fr;
      });

      const valeurs = [
        ["#identite-pseudo", "placeholder", "Choisis ton pseudo", "Обери свій псевдонім"],
        ["#identite-motdepasse", "placeholder", "6 caractères minimum", "Щонайменше 6 символів"],
        ["#identite-cle", "placeholder", "Entre ta clé", "Введи свій ключ"],
        ["#identite-nouveau-motdepasse", "placeholder", "6 caractères minimum", "Щонайменше 6 символів"]
      ];

      valeurs.forEach(([selecteur, attribut, fr, ukr]) => {
        const element = identite.querySelector(selecteur);
        if (element) element.setAttribute(attribut, uk ? ukr : fr);
      });

      const options = {
        "": ["Choisis une réponse", "Обери відповідь"],
        "un homme": ["Un homme", "Чоловік"],
        "une femme": ["Une femme", "Жінка"],
        "autre": ["Autre", "Інше"],
        "peu importe": ["Peu importe", "Без різниці"]
      };

      identite.querySelectorAll("select option").forEach(option => {
        const traduction = options[option.value];
        if (traduction) option.textContent = traduction[uk ? 1 : 0];
      });

      const boutons = [
        ['button[onclick="validerPreferencesCompte()"]', "Enregistrer mes préférences", "Зберегти мої вподобання"],
        ['button[onclick="creerCompte()"]', "Créer mon compte", "Створити обліковий запис"],
        ['button[onclick="connecterCompte()"]', "Me connecter", "Увійти"],
        ['button[onclick="afficherRecuperation()"]', "J'ai perdu mon accès", "Я втратив(-ла) доступ"],
        ['button[onclick="recupererCompte()"]', "Récupérer mon compte", "Відновити обліковий запис"]
      ];

      boutons.forEach(([selecteur, fr, ukr]) => {
        const bouton = identite.querySelector(selecteur);
        if (bouton) bouton.textContent = uk ? ukr : fr;
      });
    }

    const champ = document.getElementById("user-input");
    if (champ) {
      champ.placeholder = uk
        ? "Напиши мені щось..."
        : "Écris-moi quelque chose...";
    }
  }

  function choisirLangue(langue) {
    const uk = langueActuelle() === UK;

    document.documentElement.lang = uk ? "uk" : "fr";

    window.traduireMenu3();

    const identite = document.getElementById("ecran-identite");
    if (identite) {
      const textes = [
        ["h2", "Ton espace personnel", "Твій особистий простір"],
        ["p", "Ton pseudo est ta seule identité. Aucun nom ni adresse e-mail ne sont demandés.", "Твій псевдонім — це твоя єдина особистість. Ім'я та електронна пошта не потрібні."],
        ['label[for="identite-pseudo"]', "Ton pseudo", "Твій псевдонім"],
        ['label[for="identite-motdepasse"]', "Ton mot de passe", "Твій пароль"],
        ['label[for="sexe-user"]', "Je suis :", "Я:"],
        ['label[for="sexe-cherche"]', "Je cherche :", "Я шукаю:"],
        ['label[for="identite-cle"]', "Ta clé de récupération", "Твій ключ відновлення"],
        ['label[for="identite-nouveau-motdepasse"]', "Nouveau mot de passe", "Новий пароль"]
      ];

      textes.forEach(([selecteur, fr, ukr]) => {
        const element = identite.querySelector(selecteur);
        if (element) element.textContent = uk ? ukr : fr;
      });

      const valeurs = [
        ["#identite-pseudo", "placeholder", "Choisis ton pseudo", "Обери свій псевдонім"],
        ["#identite-motdepasse", "placeholder", "6 caractères minimum", "Щонайменше 6 символів"],
        ["#identite-cle", "placeholder", "Entre ta clé", "Введи свій ключ"],
        ["#identite-nouveau-motdepasse", "placeholder", "6 caractères minimum", "Щонайменше 6 символів"],
        ["#user-input", "placeholder", "Écris-moi quelque chose...", "Напиши мені щось..."]
      ];

      valeurs.forEach(([selecteur, attribut, fr, ukr]) => {
        const element = identite.querySelector(selecteur);
        if (element) element.setAttribute(attribut, uk ? ukr : fr);
      });
    }
  }

  function choisirLangue(langue) {
    const nouvelleLangue = langue === UK ? UK : FR;

    try {
      localStorage.setItem(CLE_LANGUE, nouvelleLangue);
    } catch (e) {
      console.warn("Impossible de mémoriser la langue.", e);
    }

    // Actualise aussi le titre au-dessus des boutons de langue.
    installerChoixLangue();

    // Change la langue sur place, sans recharger l'application.
    traduireDocument();
    if (window.traduireAccueil3) window.traduireAccueil3();
    traduireIntro();
    traduireInterfaceFixe();

    // Traduit également le panneau actuellement affiché.
    const panneau = document.getElementById("panneau-contenu");
    if (panneau) traduireNoeud(panneau);
  }

  // Les questionnaires ukrainiens conservent les titres canoniques français.
  const chargerQuestionsOriginal = window.chargerQuestions;
  if (typeof chargerQuestionsOriginal === "function") {
    window.chargerQuestions = async function () {
      await chargerQuestionsOriginal();
      if (langueActuelle() !== UK) return;

      const [r1, r2] = await Promise.all([
        fetch("donnees/langues/questions.uk.json"),
        fetch("donnees/langues/questions-intimite.uk.json")
      ]);

      if (!r1.ok || !r2.ok) {
        throw new Error("Не вдалося завантажити українські запитання.");
      }

      const [uk1, uk2] = await Promise.all([r1.json(), r2.json()]);
      const traductions = [...uk1, ...uk2];

      if (traductions.length !== 16) {
        throw new Error("Некоректна кількість українських тем.");
      }

      banqueQuestions = banqueQuestions.map(function (theme, index) {
        const traduction = traductions[index];
        if (!traduction || !Array.isArray(traduction.questions) ||
            traduction.questions.length !== 5) {
          throw new Error("Некоректний український переклад теми.");
        }
        return {
          ...theme,
          titre_affiche: traduction.titre_affiche,
          questions: traduction.questions
        };
      });
    };
  }

  // L'instruction de langue est ajoutée avant le premier appel à l'IA.
  const demarrerOriginal = window.demarrer;
  if (typeof demarrerOriginal === "function") {
    window.demarrer = async function () {
      await demarrerOriginal();

      if (typeof historique !== "undefined" && Array.isArray(historique)) {
        historique = historique.filter(m => !m._instructionLangue3);
        historique.unshift({
          role: "system",
          content: langueActuelle() === UK
            ? "Мова спілкування: українська. Завжди відповідай природною, грамотною українською мовою. Зберігай особистість 3, її теплоту, прямоту, делікатність і всі правила діалогу. Не став запитань від себе: офіційні запитання ставить програма. Не використовуй списки, нумерацію чи зірочки. Не змінюй зміст офіційних запитань програми."
            : "Langue de conversation : français. Réponds toujours en français naturel. Conserve la personnalité, la chaleur, la franchise, la délicatesse et toutes les règles de dialogue de 3.",
          _instructionLangue3: true
        });
      }
    };
  }

  // Traduction des fenêtres de confirmation et des invites du navigateur.
  const confirmationOriginale = window.confirm.bind(window);
  window.confirm = function (message) {
    if (langueActuelle() === UK) {
      message = String(message).replace(
        "L’application 3 est réservée aux personnes âgées de 18 ans ou plus. Confirme-tu être majeur(e) ?",
        "Застосунок 3 призначений для осіб віком від 18 років. Підтверджуєш, що тобі виповнилося 18 років?"
      );
    }
    return confirmationOriginale(message);
  };

  const promptOriginal = window.prompt.bind(window);
  window.prompt = function (message, valeur) {
    if (langueActuelle() === UK) {
      message = String(message)
        .replace(
          "Quel est ton âge approximatif en années ? (18 à 99). Aucune date de naissance n’est demandée.",
          "Скільки тобі приблизно років? (Від 18 до 99). Дату народження вказувати не потрібно."
        )
        .replace(
          "Quel écart d’âge maximum souhaites-tu pour ton Match ? Écris 5, 10, 15 ou sans préférence.",
          "Яку максимальну різницю у віці ти бажаєш для свого Match? Введи 5, 10, 15 або «без переваг»."
        );
      if (valeur === "sans préférence") valeur = "без переваг";
    }

    const resultat = promptOriginal(message, valeur);

    if (langueActuelle() === UK &&
        typeof resultat === "string" &&
        resultat.trim().toLowerCase() === "без переваг") {
      return "sans préférence";
    }
    return resultat;
  };

  function demarrerObservateur() {
    const observateur = new MutationObserver(function (mutations) {
      if (langueActuelle() !== UK) return;

      mutations.forEach(function (mutation) {
        mutation.addedNodes.forEach(function (noeud) {
          traduireNoeud(noeud);
        });
      });
    });

    // On observe uniquement les nouveaux éléments.
    // Les modifications faites par la traduction ne relancent plus l'observateur.
    observateur.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  function initialiser() {
    installerChoixLangue();
    traduireDocument();
    traduireInterfaceFixe();
    traduireIntro();
    demarrerObservateur();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialiser);
  } else {
    initialiser();
  }

  window.choisirLangue3 = choisirLangue;
  window.langueActuelle3 = langueActuelle;

  // Retraduit explicitement le contenu du panneau après son affichage.
  window.traduirePanneau3 = function () {
    if (langueActuelle() !== UK) return;
    const panneau = document.getElementById("panneau-contenu");
    if (panneau) traduireNoeud(panneau);
  };
})();
