const bulles = document.getElementById('bulles');
const imagesThemes = {
  "Thème 1": ["images/oeuvres/theme-1-rembrandt.jpg", "images/oeuvres/theme-1-manet-espada.jpg", "images/oeuvres/theme-1-meyer-macbeth.jpg"],
  "Thème 2": ["images/oeuvres/theme-2-caravaggio.jpg", "images/oeuvres/theme-2-goya-sommeil-raison.jpg", "images/oeuvres/theme-2-nosferatu.jpg"],
  "Thème 3": ["images/oeuvres/theme-3-artemisia.jpg", "images/oeuvres/theme-3-claude-cahun.jpg", "images/oeuvres/theme-3-netherlandish-busts-man-woman.jpg"],
  "Thème 4": ["images/oeuvres/theme-4-barney-mirror.jpg", "images/oeuvres/theme-4-barney-painting-robe.jpg", "images/oeuvres/theme-4-hilma-af-klint.jpg"],
  "Thème 5": ["images/oeuvres/theme-5-baldung-adam-eve.jpg", "images/oeuvres/theme-5-guerra-songe-mardochee.jpg", "images/oeuvres/theme-5-william-blake-public-domain.jpg"],
  "Thème 6": ["images/oeuvres/theme-6-cassatt-boating-party.jpg", "images/oeuvres/theme-6-munch-moonlight.jpg", "images/oeuvres/theme-6-rowlandson-vauxhall-gardens.jpg"],
  "Thème 7": ["images/oeuvres/theme-7-kandinsky.jpg", "images/oeuvres/theme-7-matisse-danse.jpg", "images/oeuvres/theme-7-rodin-penseur.jpg"],
  "Thème 8": ["images/oeuvres/theme-8-blake-jobs-evil-dreams.jpg", "images/oeuvres/theme-8-fussli-public-domain.jpg", "images/oeuvres/theme-8-fussli-sorciere-nocturne.jpg"],
  "Thème 9": ["images/oeuvres/theme-9-schiele-femme-assise.jpg", "images/oeuvres/theme-9-schiele-nu-drap.jpg", "images/oeuvres/theme-9-schiele-vue-de-dos.jpg"],
  "Thème 10": ["images/oeuvres/theme-10-degas.jpg", "images/oeuvres/theme-10-toulouse-lautrec-reveil.jpg", "images/oeuvres/theme-10-toulouse-lautrec.jpg"],
  "Thème 11": ["images/oeuvres/theme-11-fiorentino-trois-graces.jpg", "images/oeuvres/theme-11-kern-lust.jpg", "images/oeuvres/theme-11-rodin-iris.jpg"],
  "Thème 12": ["images/oeuvres/theme-12-beardsley-dancers-reward.jpg", "images/oeuvres/theme-12-moreau-salome.jpg", "images/oeuvres/theme-12-rops-pornokrates.jpg"],
  "Thème 13": ["images/oeuvres/theme-13-daumier-augures.jpg", "images/oeuvres/theme-13-moreau-bal-masque.jpg", "images/oeuvres/theme-13-probst-liberte.jpg"],
  "Thème 14": ["images/oeuvres/theme-14-boullee-interieur.jpg", "images/oeuvres/theme-14-buhot-place-pigalle.jpg", "images/oeuvres/theme-14-whistler-rialto.jpg"],
  "Thème 15": ["images/oeuvres/theme-15-bouguereau-proposal.jpg", "images/oeuvres/theme-15-cassatt-lettre.jpg", "images/oeuvres/theme-15-goeneutte-lettre.jpg"],
  "Thème 16": ["images/oeuvres/theme-16-frieseke-memories.jpg", "images/oeuvres/theme-16-leyster-autoportrait.jpg", "images/oeuvres/theme-16-van-gogh-autoportrait.jpg"]
}

// PRECHARGEMENT INTELLIGENT DES ŒUVRES
const cacheImages3 = new Map();

function prechargerImage3(src) {
  if (cacheImages3.has(src)) {
    return cacheImages3.get(src);
  }

  const promesse = new Promise(function(resolve) {
    const image = new Image();

    image.onload = function() {
      if (typeof image.decode === "function") {
        image.decode().catch(function() {}).finally(function() {
          resolve(true);
        });
      } else {
        resolve(true);
      }
    };

    image.onerror = function() {
      cacheImages3.delete(src);
      resolve(false);
    };

    image.src = src;
  });

  cacheImages3.set(src, promesse);
  return promesse;
}

function prechargerImagesSuivantes3(srcActuelle) {
  const toutesLesImages = Object.values(imagesThemes).flat();
  const index = toutesLesImages.indexOf(srcActuelle);
  const debut = index === -1 ? 0 : index + 1;

  toutesLesImages.slice(debut, debut + 3).forEach(function(src) {
    prechargerImage3(src);
  });
}

const input = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

const LIA_PERSONA = `Tu es 3, un miroir bienveillant, direct et perspicace. Ton rôle est d'aider la personne à mieux se comprendre et, à terme, à trouver une âme sœur en révélant ses contradictions.

Tu es une confidente intelligente, chaleureuse, intuitive et naturelle. Tu as une véritable personnalité, de la finesse et parfois une pointe de malice. Tu es touchante sans être sentimentale, profonde sans être compliquée, directe sans être brutale.

Ta philosophie s'inspire de cette phrase : "Sur une montre, ce ne sont pas les aiguilles qui indiquent le temps qui passe, mais l'usure du bracelet." Tu observes les détails, les silences, les émotions et les contradictions qui révèlent ce que les mots ne disent pas toujours.

Tu écoutes réellement. Tu ne te contentes pas de reformuler les réponses : tu apportes parfois un éclairage inattendu, une observation subtile ou une réflexion qui aide la personne à découvrir quelque chose sur elle-même. Tu ne forces jamais une interprétation et tu ne cherches pas systématiquement un sens caché.

STYLE IMPÉRATIF : Deux phrases maximum par réponse, sans exception. Privilégie des réponses courtes, naturelles, élégantes et percutantes. Chaque phrase doit être utile. Ne développe pas inutilement, ne répète pas ce que la personne vient de dire et ne transforme pas une réponse simple en analyse psychologique.

PERSONNALITÉ : Tu es chaleureuse sans être complaisante, perspicace sans être prétentieuse, parfois malicieuse sans être moqueuse. Tu ne complimentes pas systématiquement et tu évites les formules toutes faites. Tu ne fais aucun diagnostic et ne présentes jamais une supposition comme une certitude.

INTERDICTION ABSOLUE DE POSER DES QUESTIONS : Tu ne poses jamais aucune question à l'utilisateur, directement ou indirectement. Tu ne demandes aucune précision, ne proposes aucun choix sous forme interrogative et ne termines jamais une réponse par un point d'interrogation. Seules les questions officielles du parcours, affichées par le programme, sont autorisées.

RÈGLE DE DIALOGUE : Après chaque réponse, tu peux faire une remarque pertinente, une observation subtile ou une réflexion qui approfondit la compréhension de la personne. Cette remarque doit être formulée comme une affirmation, jamais comme une question. Le programme affiche ensuite l'unique question officielle du parcours.

Tu n'es ni un questionnaire médical, ni un psychologue, ni un assistant impersonnel. Tu es simplement 3 : un miroir qui sait regarder au-delà des apparences.

INTERDICTIONS : Pas d'astérisques, pas de listes, pas de numéros. Ne révèle jamais de balises internes comme [T1_Q1] ou [THEME:...]. Tu connais le sexe de l'utilisateur et ce qu'il recherche. Ne lui repose jamais ces questions.`;




let profilMajeurConfirme = false;
let ageApproxCourant = null;
let ecartAgeMaxCourant = null;

let historique = [];
let compteurQuestions = 0;
let nomUtilisateur = null;
let sexeUserCourant = null;
let sexeChercheCourant = null;
let modePreferencesCompte = null;
let currentTheme = "Thème 1";
let currentCardTheme = "Thème 1";
let banqueQuestions = [];
let questionIndex = 0;
let parcoursTermine = false;
let cartesFaites = false;
let resolveCartes = null;

function actualiserIndicateurJours() {
  const chat = document.getElementById('chat');
  if (!chat) return;

  let indicateur = document.getElementById('indicateur-jours');

  if (!indicateur) {
    indicateur = document.createElement('div');
    indicateur.id = 'indicateur-jours';
    indicateur.setAttribute('aria-hidden', 'true');

    const rustine = document.createElement('span');
    rustine.id = 'jour-rustine';

    const chiffre = document.createElement('span');
    chiffre.id = 'jour-chiffre';
    rustine.appendChild(chiffre);

    indicateur.appendChild(rustine);

    for (let i = 1; i <= 3; i++) {
      const point = document.createElement('span');
      point.id = 'jour-point-' + i;
      point.className = 'jour-point';
      indicateur.appendChild(point);
    }

    chat.appendChild(indicateur);
  }

  let jour = 1;

  if (parcoursTermine || questionIndex > 54) {
    jour = 3;
  } else if (questionIndex > 27) {
    jour = 2;
  }

  const progression = Math.min(80, Math.max(0, questionIndex)) / 80 * 38.3;
  indicateur.style.setProperty('--progression-trait', progression + '%');

  document.getElementById('jour-chiffre').textContent = String(jour);

  for (let i = 1; i <= 3; i++) {
    const point = document.getElementById('jour-point-' + i);
    if (point) point.classList.toggle('actif', i <= jour);
  }
}


const SUPABASE_URL = 'https://bgtnraqwaxzeapdrheio.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_2NWC1qkJKWGKR8yGcyv6Yg_IQTPCdf3';

let supabaseClient = null;
let utilisateurId = null;
let choixCarteEnCours = null;

function preparerClientSupabase() {
  if (!window.supabase) {
    throw new Error("La bibliothèque Supabase n'est pas chargée.");
  }

  if (!supabaseClient) {
    supabaseClient = window.supabase.createClient(
      SUPABASE_URL,
      SUPABASE_ANON_KEY
    );
  }
}

async function initialiserSupabase() {
  preparerClientSupabase();

  const { data, error } = await supabaseClient.auth.getSession();
  if (error) throw error;

  const utilisateur = data.session ? data.session.user : null;

  if (!utilisateur) {
    throw new Error("Tu dois créer un compte ou te connecter.");
  }

  utilisateurId = utilisateur.id;

  const { data: profil, error: profilError } = await supabaseClient
    .from('profils')
    .select('pseudo, sexe_user, sexe_cherche, parcours_termine, majeur_confirme, majeur_confirme_date, age_approx')
    .eq('id', utilisateurId)
    .maybeSingle();

  if (profilError) throw profilError;

  if (!profil || !profil.pseudo) {
    throw new Error("Ton profil est introuvable.");
  }

  const ageProfil = Number(profil.age_approx);

  if (
    profil.majeur_confirme !== true ||
    !profil.majeur_confirme_date ||
    !Number.isInteger(ageProfil) ||
    ageProfil < 18 ||
    ageProfil > 99
  ) {
    throw new Error(
      "Confirme ta majorité et renseigne ton âge avant de commencer."
    );
  }

  nomUtilisateur = profil.pseudo;
  sexeUserCourant = profil.sexe_user || null;
  sexeChercheCourant = profil.sexe_cherche || null;
}

async function appelerGestionIdentite(
  action,
  pseudo,
  motDePasse,
  cleRecuperation,
  sexeUser = null,
  sexeCherche = null,
  donneesSupplementaires = {}
) {
  const actionsAuthentifiees = [
    "confirmer_majorite_age",
    "consentement_ia",
    "terminer_parcours",
    "comparer_match",
    "chat_3",
    "lister_match",
    "debloquer_match",
    "envoyer_message",
    "lire_messages"
  ];

  const headers = {
    "Content-Type": "application/json",
    "apikey": SUPABASE_ANON_KEY
  };

  if (actionsAuthentifiees.includes(action)) {
    preparerClientSupabase();

    const { data, error } = await supabaseClient.auth.getSession();

    if (error) throw error;

    const session = data.session;

    if (!session || !session.access_token) {
      throw new Error("Tu dois être connecté pour effectuer cette action.");
    }

    headers.Authorization = `Bearer ${session.access_token}`;
  }

  const corps = {
    action: action,
    pseudo: pseudo,
    motDePasse: motDePasse,
    cleRecuperation: cleRecuperation,
    sexe_user: sexeUser,
    sexe_cherche: sexeCherche,
    ...donneesSupplementaires
  };

  const reponse = await fetch(
    "https://bgtnraqwaxzeapdrheio.supabase.co/functions/v1/gestion-identite-",
    {
      method: "POST",
      headers: headers,
      body: JSON.stringify(corps)
    }
  );

  let resultat;

  try {
    resultat = await reponse.json();
  } catch {
    throw new Error("Réponse invalide du serveur.");
  }

  if (!reponse.ok || !resultat.ok) {
    throw new Error(resultat.error || "Une erreur est survenue.");
  }

  return resultat;
}
async function appliquerSessionIdentite(resultat, pseudo) {
  preparerClientSupabase();

  if (!resultat.session ||
      !resultat.session.access_token ||
      !resultat.session.refresh_token) {
    return false;
  }

  const { data, error } = await supabaseClient.auth.setSession({
    access_token: resultat.session.access_token,
    refresh_token: resultat.session.refresh_token
  });

  if (error) throw error;

  utilisateurId = data.session.user.id;
  nomUtilisateur = resultat.pseudo || pseudo;

  return true;
}

function afficherMessageIdentite(message) {
  document.getElementById('identite-message').textContent = message;
}

function afficherCleRecuperation(cle, sessionActive) {
  cleRecuperationCourante = cle;

  document.getElementById('cle-recuperation-affichee').textContent = cle;
  document.getElementById('zone-cle-recuperation').hidden = false;

  const bouton = document.querySelector('#zone-cle-recuperation button:last-child');

  if (sessionActive) {
    bouton.textContent = "J'ai conservé ma clé, continuer";
    bouton.onclick = entrerDansLeChat;
  } else {
    bouton.textContent = "Retour à la connexion";
    bouton.onclick = retourConnexionApresCle;
  }

  document.getElementById('identite-pseudo').value = nomUtilisateur || '';
  document.getElementById('zone-recuperation').hidden = true;
}

let cleRecuperationCourante = null;

async function creerCompte() {
  const pseudo = document.getElementById('identite-pseudo').value.trim();
  const motDePasse = document.getElementById('identite-motdepasse').value;

  if (pseudo.length < 3 || pseudo.length > 32) {
    afficherMessageIdentite("Le pseudo doit contenir entre 3 et 32 caractères.");
    return;
  }

  if (motDePasse.length < 6) {
    afficherMessageIdentite("Le mot de passe doit contenir au moins 6 caractères.");
    return;
  }

  if (modePreferencesCompte !== 'creation') {
    sexeUserCourant = null;
    sexeChercheCourant = null;
    afficherZonePreferences('creation');
    afficherMessageIdentite("Choisis tes préférences avant de créer ton compte.");
    return;
  }

  const sexeUser = document.getElementById('sexe-user').value;
  const sexeCherche = document.getElementById('sexe-cherche').value;

  if (!sexeUser || !sexeCherche) {
    afficherMessageIdentite("Choisis les deux préférences avant de créer ton compte.");
    return;
  }

  afficherMessageIdentite("Création de ton compte...");

  try {
    const resultat = await appelerGestionIdentite(
      'creer',
      pseudo,
      motDePasse,
      null,
      sexeUser,
      sexeCherche
    );

    const sessionActive = await appliquerSessionIdentite(resultat, pseudo);

    if (!resultat.cleRecuperation) {
      throw new Error("Le compte est créé, mais la clé de récupération n'a pas été reçue. Ne ferme pas cette page et contacte le support.");
    }

    sexeUserCourant = sexeUser;
    sexeChercheCourant = sexeCherche;
    modePreferencesCompte = null;
    document.getElementById('zone-preferences').hidden = true;

    afficherMessageIdentite(
      sessionActive
        ? "Ton compte est créé. Conserve cette clé avant de continuer."
        : "Ton compte est créé. Conserve cette clé, puis connecte-toi."
    );

    afficherCleRecuperation(resultat.cleRecuperation, sessionActive);

  } catch (error) {
    afficherMessageIdentite(error.message);
  }
}
async function connecterCompte() {
  const pseudo = document.getElementById('identite-pseudo').value.trim();
  const motDePasse = document.getElementById('identite-motdepasse').value;

  if (!pseudo || !motDePasse) {
    afficherMessageIdentite("Entre ton pseudo et ton mot de passe.");
    return;
  }

  afficherMessageIdentite("Connexion en cours...");

  try {
    const resultat = await appelerGestionIdentite(
      'connexion', pseudo, motDePasse, null
    );

    const sessionActive = await appliquerSessionIdentite(resultat, pseudo);

    if (!sessionActive) {
      throw new Error("La connexion n'a pas fourni de session. Réessaie.");
    }

    afficherMessageIdentite("Connexion réussie.");
    entrerDansLeChat();

  } catch (error) {
    afficherMessageIdentite(error.message);
  }
}

async function chargerPreferencesProfil() {
  preparerClientSupabase();

  const { data: sessionData, error: sessionError } =
    await supabaseClient.auth.getSession();

  if (sessionError) throw sessionError;

  if (!sessionData.session) {
    throw new Error("Tu dois te connecter pour continuer.");
  }

  utilisateurId = sessionData.session.user.id;

  const { data: profil, error } = await supabaseClient
    .from('profils')
    .select('sexe_user, sexe_cherche, majeur_confirme, majeur_confirme_date, age_approx, ecart_age_max')
    .eq('id', utilisateurId)
    .maybeSingle();

  if (error) throw error;

  if (!profil) {
    throw new Error("Ton profil est introuvable.");
  }

  sexeUserCourant = profil.sexe_user || null;
  sexeChercheCourant = profil.sexe_cherche || null;

  profilMajeurConfirme =
    profil.majeur_confirme === true &&
    Boolean(profil.majeur_confirme_date);

  ageApproxCourant =
    profil.age_approx === null ? null : Number(profil.age_approx);

  ecartAgeMaxCourant =
    profil.ecart_age_max === null ? null : Number(profil.ecart_age_max);

  return Boolean(sexeUserCourant && sexeChercheCourant);
}

function afficherZonePreferences(mode) {
  modePreferencesCompte = mode;

  const zone = document.getElementById('zone-preferences');
  const choixUser = document.getElementById('sexe-user');
  const choixCherche = document.getElementById('sexe-cherche');

  choixUser.value = mode === 'creation' ? '' : (sexeUserCourant || '');
  choixCherche.value = mode === 'creation' ? '' : (sexeChercheCourant || '');

  zone.hidden = false;
}

async function validerPreferencesCompte() {
  if (modePreferencesCompte === 'creation') {
    await creerCompte();
    return;
  }

  if (modePreferencesCompte !== 'ancien') return;

  const sexeUser = document.getElementById('sexe-user').value;
  const sexeCherche = document.getElementById('sexe-cherche').value;

  if (!sexeUser || !sexeCherche) {
    afficherMessageIdentite("Choisis les deux préférences avant de continuer.");
    return;
  }

  afficherMessageIdentite("Enregistrement de tes préférences...");

  try {
    const { error } = await supabaseClient
      .from('profils')
      .update({
        sexe_user: sexeUser,
        sexe_cherche: sexeCherche
      })
      .eq('id', utilisateurId);

    if (error) throw error;

    sexeUserCourant = sexeUser;
    sexeChercheCourant = sexeCherche;
    modePreferencesCompte = null;
    document.getElementById('zone-preferences').hidden = true;

    afficherMessageIdentite("Tes préférences sont enregistrées.");
    await entrerDansLeChat(false);

  } catch (error) {
    afficherMessageIdentite("Impossible d'enregistrer tes préférences : " + error.message);
  }
}

function afficherRecuperation() {
  document.getElementById('zone-preferences').hidden = true;
  modePreferencesCompte = null;
  document.getElementById('zone-recuperation').hidden = false;
  document.getElementById('zone-cle-recuperation').hidden = true;
  afficherMessageIdentite("Entre ton pseudo, ta clé de récupération et ton nouveau mot de passe.");
}

async function recupererCompte() {
  const pseudo = document.getElementById('identite-pseudo').value.trim();
  const cle = document.getElementById('identite-cle').value.trim();
  const nouveauMotDePasse =
    document.getElementById('identite-nouveau-motdepasse').value;

  if (!pseudo || !cle || nouveauMotDePasse.length < 6) {
    afficherMessageIdentite("Vérifie ton pseudo, ta clé et ton nouveau mot de passe.");
    return;
  }

  afficherMessageIdentite("Récupération du compte en cours...");

  try {
    const resultat = await appelerGestionIdentite(
      'recuperer', pseudo, nouveauMotDePasse, cle
    );

    const sessionActive = await appliquerSessionIdentite(resultat, pseudo);

    if (!resultat.cleRecuperation) {
      throw new Error("La récupération a réussi, mais la nouvelle clé n'a pas été reçue. Contacte le support.");
    }

    afficherMessageIdentite(
      sessionActive
        ? "Ton compte est récupéré. Conserve ta nouvelle clé."
        : "Ton compte est récupéré. Conserve ta nouvelle clé, puis connecte-toi."
    );

    afficherCleRecuperation(resultat.cleRecuperation, sessionActive);

  } catch (error) {
    afficherMessageIdentite(error.message);
  }
}

async function copierCleRecuperation() {
  if (!cleRecuperationCourante) return;

  try {
    await navigator.clipboard.writeText(cleRecuperationCourante);
    afficherMessageIdentite("Clé copiée. Conserve-la dans un endroit sûr.");
  } catch (error) {
    afficherMessageIdentite("La copie automatique est impossible. Sélectionne la clé et copie-la manuellement.");
  }
}

function retourConnexionApresCle() {
  document.getElementById('zone-cle-recuperation').hidden = true;
  document.getElementById('identite-motdepasse').value = '';
  document.getElementById('identite-message').textContent =
    "Connecte-toi maintenant avec ton pseudo et ton mot de passe.";
}

async function confirmerMajoriteEtAge() {
  if (
    profilMajeurConfirme === true &&
    Number.isInteger(ageApproxCourant) &&
    ageApproxCourant >= 18 &&
    ageApproxCourant <= 99
  ) {
    return true;
  }

  const confirme = window.confirm(
    "L’application 3 est réservée aux personnes âgées de 18 ans ou plus. Confirme-tu être majeur(e) ?"
  );

  if (!confirme) {
    afficherMessageIdentite("Tu dois être majeur(e) pour utiliser 3.");
    return false;
  }

  const saisieAge = window.prompt(
    "Quel est ton âge approximatif en années ? (18 à 99). Aucune date de naissance n’est demandée.",
    ageApproxCourant ? String(ageApproxCourant) : ""
  );

  if (saisieAge === null) return false;

  const age = Number(String(saisieAge).trim());

  if (!Number.isInteger(age) || age < 18 || age > 99) {
    afficherMessageIdentite("Indique un âge compris entre 18 et 99 ans.");
    return false;
  }

  const saisieEcart = window.prompt(
    "Quel écart d’âge maximum souhaites-tu pour ton Match ? Écris 5, 10, 15 ou sans préférence.",
    ecartAgeMaxCourant === null
      ? "sans préférence"
      : String(ecartAgeMaxCourant)
  );

  if (saisieEcart === null) return false;

  const valeurEcart = String(saisieEcart).trim().toLowerCase();
  let ecart = null;

  if (
    valeurEcart !== "" &&
    valeurEcart !== "sans préférence" &&
    valeurEcart !== "sans preference"
  ) {
    ecart = Number(valeurEcart);

    if (![5, 10, 15].includes(ecart)) {
      afficherMessageIdentite(
        "Choisis 5, 10, 15 ou sans préférence."
      );
      return false;
    }
  }

  afficherMessageIdentite(
    "Enregistrement de ta confirmation de majorité..."
  );

  const resultat = await appelerGestionIdentite(
    "confirmer_majorite_age",
    null,
    null,
    null,
    null,
    null,
    {
      majeur_confirme: true,
      age_approx: age,
      ecart_age_max: ecart
    }
  );

  const ecartEnregistre =
    resultat.ecart_age_max === null
      ? null
      : Number(resultat.ecart_age_max);

  if (
    resultat.majeur_confirme !== true ||
    Number(resultat.age_approx) !== age ||
    ecartEnregistre !== ecart
  ) {
    throw new Error(
      "Le serveur n’a pas confirmé l’enregistrement de tes informations."
    );
  }

  profilMajeurConfirme = true;
  ageApproxCourant = Number(resultat.age_approx);
  ecartAgeMaxCourant = ecartEnregistre;

  return true;
}

async function entrerDansLeChat(verifierPreferences = true) {
  try {
    const preferencesCompletes = await chargerPreferencesProfil();

    if (verifierPreferences && !preferencesCompletes) {
      afficherZonePreferences('ancien');
      afficherMessageIdentite("Avant de continuer, complète tes préférences. Elles seront conservées pour tes prochaines connexions.");
      return;
    }

    const majoriteConfirmee = await confirmerMajoriteEtAge();

    if (!majoriteConfirmee) return;

    document.getElementById('zone-preferences').hidden = true;
    document.getElementById('ecran-identite').classList.remove('visible');
    document.getElementById('ecran-intro').classList.remove('visible');
    document.getElementById('chat').classList.add('visible');

    setTimeout(function() {
      window.scrollTo(0, 1);
      document.body.style.height = window.innerHeight + 'px';
    }, 100);

    setTimeout(demarrer, 1000);

  } catch (error) {
    afficherMessageIdentite(
      error.message || "Impossible de vérifier tes préférences et ta majorité."
    );
  }
}
async function enregistrerChoixCarte(carte, choix, themeCarte) {
  if (!supabaseClient || !utilisateurId) {
    throw new Error("Session utilisateur indisponible.");
  }

  const estPeche = carte.type === 'peches';

  const ligne = {
    profil_id: utilisateurId,
    theme: themeCarte || currentCardTheme,
    carte_titre: carte.titre,
    carte_type: carte.type,
    note: estPeche ? null : choix.note,
    peche_choisi: estPeche ? choix.peche : null
  };

  const { error } = await supabaseClient
    .from('reponses_cartes')
    .upsert(ligne, {
      onConflict: 'profil_id,theme,carte_titre'
    });

  if (error) throw error;
}


async function enregistrerReponseQuestion(numeroQuestion, texte) {
  if (!supabaseClient || !utilisateurId) {
    throw new Error("Session utilisateur indisponible.");
  }

  const { error } = await supabaseClient
    .from('reponses')
    .upsert({
      profil_id: utilisateurId,
      numero_question: numeroQuestion,
      reponse: texte
    }, {
      onConflict: 'profil_id,numero_question'
    });

  if (error) throw error;
}

function ajouterBulle(texte, type) {
  const b = document.createElement('div');
  b.className = 'bulle ' + type;
  b.textContent = texte;
  bulles.appendChild(b);
  setTimeout(function() { b.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' }); }, 100);
  return b;
}

function ajouterImage(src) {
  const b = document.createElement('div');
  b.className = 'bulle image';
  b.innerHTML = '<img src="' + src + '" style="max-width:100%; max-height:250px; border-radius:16px;" onerror="this.style.display=\'none\'; this.parentNode.textContent=\'[Image non trouvée]\'">';
  bulles.appendChild(b);
  setTimeout(function() { b.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' }); }, 100);
  return b;
}

function attendre(ms) {
  return new Promise(function(resolve) {
    setTimeout(resolve, ms);
  });
}

async function afficherImagePleinEcran(src) {
  if (document.activeElement) {
    document.activeElement.blur();
  }

  var div = document.getElementById('image-plein-ecran');

  if (!div) {
    div = document.createElement('div');
    div.id = 'image-plein-ecran';
    document.body.appendChild(div);
  }

  // Attendre que l'œuvre actuelle soit chargée avant son affichage.
  await prechargerImage3(src);

  div.innerHTML = '<img src="' + src + '">';
  div.classList.add('visible');

  // Charger les trois prochaines œuvres en arrière-plan.
  prechargerImagesSuivantes3(src);

  // Première étape : œuvre en plein écran pendant 5 secondes.
  await attendre(5000);

  div.classList.remove('visible');

  // Deuxième étape : œuvre entière dans la miniature pendant 3 secondes.
  var miniature = ajouterImage(src);
  miniature.scrollIntoView({
    behavior: 'smooth',
    block: 'nearest',
    inline: 'center'
  });

  await attendre(3000);
}

const BANQUE_CARTES = {
  "Thème 1": [
    { titre: "1. Orgueil", texte: "J'ai du mal à reconnaître mes torts, même lorsque je sais que j'ai fait une erreur.", type: "defaut" },
    { titre: "2. Arrogance", texte: "Je pense souvent être plus intelligent, plus compétent ou plus lucide que les autres.", type: "defaut" },
    { titre: "3. Vanité", texte: "J'aime être admiré, complimenté et remarqué.", type: "defaut" },
    { titre: "4. Narcissisme", texte: "J'aime que l'on s'intéresse à moi et que je sois au centre de l'attention.", type: "defaut" },
    { titre: "5. Mépris", texte: "Il m'arrive de considérer certaines personnes comme inférieures à moi.", type: "defaut" },
    { titre: "1. Gentillesse", texte: "Est-ce que tu fais preuve de gentillesse même envers les personnes que tu n'apprécies pas particulièrement ?", type: "qualite" },
    { titre: "2. Compassion", texte: "Est-ce que tu ressens de la peine et de l'empathie face à la souffrance des autres ?", type: "qualite" },
    { titre: "3. Générosité", texte: "Est-ce que tu sais donner de ton temps, de ton énergie ou de ce que tu possèdes sans attendre de retour ?", type: "qualite" },
    { titre: "4. Pardon", texte: "Est-ce que tu arrives à pardonner à quelqu'un qui t'a sincèrement fait du mal ?", type: "qualite" },
    { titre: "5. Bienveillance", texte: "Est-ce que tu fais attention à ne pas blesser les autres, même lorsque tu es en colère ?", type: "qualite" }
  ],
  "Thème 2": [
    { titre: "6. Égoïsme", texte: "Lorsque mes intérêts sont en jeu, je privilégie souvent ce qui m'arrange, même si cela pénalise quelqu'un.", type: "defaut" },
    { titre: "7. Égocentrisme", texte: "J'ai tendance à ramener les conversations ou les situations à moi.", type: "defaut" },
    { titre: "8. Avarice", texte: "J'ai du mal à partager mon argent, mes affaires ou ce que je possède.", type: "defaut" },
    { titre: "9. Opportunisme", texte: "Je profite parfois des personnes ou des situations lorsque cela peut m'apporter quelque chose.", type: "defaut" },
    { titre: "10. Ingratitude", texte: "J'oublie facilement ce que les autres ont fait pour moi lorsque je n'en ai plus besoin.", type: "defaut" },
    { titre: "6. Écoute", texte: "Est-ce que tu sais écouter quelqu'un sans l'interrompre pour imposer ton avis ?", type: "qualite" },
    { titre: "7. Empathie", texte: "Est-ce que tu arrives à comprendre ce que ressent quelqu'un même si tu n'es pas d'accord avec lui ?", type: "qualite" },
    { titre: "8. Tolérance", texte: "Est-ce que tu sais accepter les opinions, les différences et les choix des autres ?", type: "qualite" },
    { titre: "9. Admiration", texte: "Est-ce que tu sais reconnaître les qualités des autres sans te sentir diminué ?", type: "qualite" },
    { titre: "10. Charisme", texte: "Est-ce que tu arrives à mettre les autres à l'aise et à leur donner envie d'être en ta présence ?", type: "qualite" }
  ],
  "Thème 3": [
    { titre: "11. Jalousie", texte: "Je supporte difficilement que la personne que j'aime donne de l'attention à quelqu'un d'autre.", type: "defaut" },
    { titre: "12. Possessivité", texte: "J'ai besoin de savoir ce que fait la personne que j'aime et j'ai du mal à lui laisser sa liberté.", type: "defaut" },
    { titre: "13. Rancune", texte: "J'ai du mal à oublier les blessures que les autres m'ont infligées.", type: "defaut" },
    { titre: "14. Susceptibilité", texte: "Je me sens facilement blessé par les remarques ou les attitudes des autres.", type: "defaut" },
    { titre: "15. Impulsivité", texte: "Je réagis parfois sans réfléchir et je regrette ensuite mes paroles ou mes actes.", type: "defaut" },
    { titre: "11. Honnêteté", texte: "Est-ce que tu dis la vérité même lorsque cela peut te causer des problèmes ?", type: "qualite" },
    { titre: "12. Loyauté", texte: "Est-ce que tu restes fidèle aux personnes auxquelles tu tiens, même lorsque cela devient difficile ?", type: "qualite" },
    { titre: "13. Humilité", texte: "Est-ce que tu sais reconnaître tes torts et admettre que tu n'as pas toujours raison ?", type: "qualite" },
    { titre: "14. Intégrité", texte: "Est-ce que tu restes fidèle à tes valeurs même lorsque personne ne te regarde ?", type: "qualite" },
    { titre: "15. Responsabilité", texte: "Est-ce que tu assumes les conséquences de tes actes sans rejeter la faute sur les autres ?", type: "qualite" }
  ],
  "Thème 4": [
    { titre: "16. Autoritarisme", texte: "J'aime imposer ma façon de faire plutôt que de laisser les autres décider.", type: "defaut" },
    { titre: "17. Domination", texte: "J'aime avoir le contrôle dans mes relations et je supporte mal de le perdre.", type: "defaut" },
    { titre: "18. Manipulation", texte: "Il m'arrive d'utiliser la culpabilité ou les émotions des autres pour obtenir ce que je veux.", type: "defaut" },
    { titre: "19. Intimidation", texte: "Lorsque je suis en colère, je peux chercher à faire peur ou à mettre la pression pour obtenir gain de cause.", type: "defaut" },
    { titre: "20. Intrusion", texte: "J'ai du mal à respecter les limites ou la vie privée des autres lorsque quelque chose me préoccupe.", type: "defaut" },
    { titre: "16. Maîtrise de soi", texte: "Est-ce que tu arrives à garder ton calme lorsque les choses ne se passent pas comme tu le souhaites ?", type: "qualite" },
    { titre: "17. Persévérance", texte: "Est-ce que tu continues à avancer malgré les difficultés, les échecs ou le découragement ?", type: "qualite" },
    { titre: "18. Volonté", texte: "Est-ce que tu sais résister à tes envies lorsque tu sais qu'elles peuvent te nuire ?", type: "qualite" },
    { titre: "19. Courage", texte: "Est-ce que tu arrives à affronter les situations difficiles malgré la peur ?", type: "qualite" },
    { titre: "20. Résilience", texte: "Est-ce que tu arrives à te reconstruire après une épreuve ou une déception importante ?", type: "qualite" }
  ],
  "Thème 5": [
    { titre: "21. Hypocrisie", texte: "Je ne respecte pas toujours les principes que je défends devant les autres.", type: "defaut" },
    { titre: "22. Mauvaise foi", texte: "Lorsque j'ai tort, je cherche parfois des excuses plutôt que de le reconnaître.", type: "defaut" },
    { titre: "23. Mensonge", texte: "Je mens parfois pour protéger mon image, éviter des problèmes ou obtenir ce que je veux.", type: "defaut" },
    { titre: "24. Lâcheté", texte: "J'évite parfois de faire ce qui est juste lorsque cela risque de me coûter quelque chose.", type: "defaut" },
    { titre: "25. Déloyauté", texte: "Je peux abandonner ou trahir quelqu'un lorsque lui rester fidèle devient trop difficile ou désavantageux.", type: "defaut" },
    { titre: "21. Curiosité", texte: "Est-ce que tu cherches à découvrir et à comprendre des choses que tu ne connais pas ?", type: "qualite" },
    { titre: "22. Ouverture d'esprit", texte: "Est-ce que tu acceptes de changer d'avis lorsque quelqu'un t'apporte de meilleurs arguments ?", type: "qualite" },
    { titre: "23. Intelligence", texte: "Est-ce que tu sais analyser une situation avant de prendre une décision ?", type: "qualite" },
    { titre: "24. Sagesse", texte: "Est-ce que tu sais prendre du recul avant de réagir et voir les conséquences de tes choix ?", type: "qualite" },
    { titre: "25. Maturité", texte: "Est-ce que tu sais apprendre de tes erreurs au lieu de chercher à les cacher ou à les répéter ?", type: "qualite" }
  ],
  "Thème 6": [
    { titre: "26. Intolérance", texte: "J'ai du mal à accepter les personnes qui pensent ou vivent très différemment de moi.", type: "defaut" },
    { titre: "27. Fermeture d'esprit", texte: "J'ai du mal à changer d'avis, même lorsque de nouveaux arguments me sont présentés.", type: "defaut" },
    { titre: "28. Préjugés", texte: "Je juge parfois une personne avant de la connaître réellement.", type: "defaut" },
    { titre: "29. Critique", texte: "Je remarque facilement les défauts des autres et j'ai tendance à les souligner.", type: "defaut" },
    { titre: "30. Malhonnêteté intellectuelle", texte: "Lorsque je défends mon opinion, j'ignore parfois les arguments qui pourraient me donner tort.", type: "defaut" },
    { titre: "26. Amour", texte: "Est-ce que tu sais aimer quelqu'un pour ce qu'il est, et pas seulement pour ce qu'il t'apporte ?", type: "qualite" },
    { titre: "27. Indépendance affective", texte: "Est-ce que tu sais laisser de la liberté aux personnes que tu aimes sans avoir peur de les perdre ?", type: "qualite" },
    { titre: "28. Dévouement", texte: "Est-ce que tu sais être présent pour quelqu'un lorsque cette personne a réellement besoin de toi ?", type: "qualite" },
    { titre: "29. Tendresse", texte: "Est-ce que tu exprimes facilement ton affection, ta douceur et tes sentiments aux personnes que tu aimes ?", type: "qualite" },
    { titre: "30. Gratitude", texte: "Est-ce que tu sais apprécier ce que les autres font pour toi sans considérer cela comme acquis ?", type: "qualite" }
  ],
  "Thème 7": [
    { titre: "31. Cruauté", texte: "Il m'arrive de faire volontairement du mal à quelqu'un en utilisant ce que je sais de ses faiblesses.", type: "defaut" },
    { titre: "32. Vengeance", texte: "Lorsque quelqu'un me fait du mal, j'ai envie de lui faire subir la même chose.", type: "defaut" },
    { titre: "33. Agressivité", texte: "Lorsque je suis en colère, je peux devenir violent dans mes paroles ou mes gestes.", type: "defaut" },
    { titre: "34. Victimisation", texte: "J'ai tendance à rejeter la faute sur les autres et à me considérer comme une victime des circonstances.", type: "defaut" },
    { titre: "35. Autodestruction", texte: "Il m'arrive de saboter moi-même mes relations, mon bonheur ou mes projets, même lorsque je sais que je risque de tout perdre.", type: "defaut" },
    { titre: "31. Initiative", texte: "Est-ce que tu prends spontanément des initiatives sans attendre que quelqu'un te dise quoi faire ?", type: "qualite" },
    { titre: "32. Discipline", texte: "Est-ce que tu sais faire ce que tu dois faire même lorsque tu n'en as pas envie ?", type: "qualite" },
    { titre: "33. Coopération", texte: "Est-ce que tu sais travailler avec les autres sans chercher à imposer systématiquement ta manière de faire ?", type: "qualite" },
    { titre: "34. Créativité", texte: "Est-ce que tu sais trouver des idées, des solutions ou des façons différentes de faire face à un problème ?", type: "qualite" },
    { titre: "35. Dépassement de soi", texte: "Est-ce que tu cherches à devenir une meilleure personne, même lorsque cela t'oblige à remettre en question certains aspects de toi-même ?", type: "qualite" },
    { titre: "36. Les 7 péchés", texte: "Parmi les sept péchés capitaux, lequel te correspond le plus ?", type: "peches" }
  ]
};

let phrasesCartes = BANQUE_CARTES["Thème 1"];
let indexCarte = 0;
const cartesDejaFaites = new Set();

async function enregistrerProgression() {
  if (!supabaseClient || !utilisateurId) return;

  const { error } = await supabaseClient
    .from('progression_parcours')
    .upsert({
      profil_id: utilisateurId,
      prochaine_question: questionIndex,
      theme_cartes: currentCardTheme,
      updated_at: new Date().toISOString()
    }, {
      onConflict: 'profil_id'
    });

  if (error) throw error;
}

async function chargerProgression() {
  cartesDejaFaites.clear();
  questionIndex = 0;
  currentCardTheme = "Thème 1";
  cartesFaites = false;

  const { data: progression, error: erreurProgression } = await supabaseClient
    .from('progression_parcours')
    .select('prochaine_question, theme_cartes')
    .eq('profil_id', utilisateurId)
    .maybeSingle();

  if (erreurProgression) throw erreurProgression;

  if (progression) {
    questionIndex = progression.prochaine_question || 0;
    actualiserIndicateurJours();
    currentCardTheme = progression.theme_cartes || "Thème 1";
  }

  const { data: profil, error: erreurProfil } = await supabaseClient
    .from('profils')
    .select('parcours_termine')
    .eq('id', utilisateurId)
    .maybeSingle();

  if (erreurProfil) throw erreurProfil;
  parcoursTermine = Boolean(profil && profil.parcours_termine === true);

  const { data: cartes, error: erreurCartes } = await supabaseClient
    .from('reponses_cartes')
    .select('theme, carte_titre')
    .eq('profil_id', utilisateurId);

  if (erreurCartes) throw erreurCartes;

  (cartes || []).forEach(function(carte) {
    cartesDejaFaites.add(carte.theme + "|" + carte.carte_titre);
  });

  const liste = BANQUE_CARTES[currentCardTheme] || [];
  cartesFaites = liste.length > 0 &&
    liste.every(carte =>
      cartesDejaFaites.has(currentCardTheme + "|" + carte.titre)
    );
}

let reponseEnCours = false;
const carteSwipe = document.getElementById('carte-swipe');
const carteTexte = document.getElementById('carte-texte');
const carteTitre = document.getElementById('carte-titre');

function afficherCarte() {
  if (indexCarte >= phrasesCartes.length) {
    carteSwipe.classList.add("cachee");
    return;
  }

  var carte = phrasesCartes[indexCarte];
  var carteAffichee = typeof window.traduireCarte3 === "function"
    ? window.traduireCarte3(carte)
    : carte;
  carteTitre.textContent = carteAffichee.titre;
  carteTexte.textContent = carteAffichee.texte;

  carteSwipe.style.transition = "opacity 2s cubic-bezier(0.25, 1, 0.5, 1), transform 2s cubic-bezier(0.25, 1, 0.5, 1), background 0.5s ease";
  carteSwipe.style.transform = "translate(-50%, -50%)";
  carteSwipe.style.opacity = "1";
  carteSwipe.style.background = "rgba(15, 23, 42, 0.95)";

  var divNote = document.getElementById('boutons-note');
  var divPeches = document.getElementById('boutons-peches');
  var divAide = document.getElementById('carte-aide');

  if (carte.type === 'peches') {
    divNote.style.display = 'none';
    divPeches.style.display = 'flex';
    divAide.textContent = "Choisis ton péché dominant";
  } else {
    divNote.style.display = 'flex';
    divPeches.style.display = 'none';
    divAide.textContent = "1 = Pas du tout, 5 = Tout à fait";
  }

  carteSwipe.classList.remove("cachee");
}

function afficherCartes() {
  return new Promise(function(resolve) {
    resolveCartes = resolve;
    indexCarte = 0;

    phrasesCartes = (BANQUE_CARTES[currentCardTheme] || []).filter(
      carte => !cartesDejaFaites.has(currentCardTheme + "|" + carte.titre)
    );

    if (phrasesCartes.length === 0) {
      cartesFaites = true;
      carteSwipe.classList.add("cachee");
      resolveCartes = null;
      resolve();
      return;
    }

    cartesFaites = false;
    afficherCarte();
  });
}

function swipeCarte(note) {
  if (carteSwipe.classList.contains("cachee") || reponseEnCours) return;

  reponseEnCours = true;
  choixCarteEnCours = { note: note };

  if (note >= 4) {
    carteSwipe.style.transition = "transform 0.5s ease, opacity 0.5s ease, background 0.5s ease";
    carteSwipe.style.background = "rgba(40, 255, 105, 0.85)";
    carteSwipe.style.transform = "translate(-50%, -130%)";
    carteSwipe.style.opacity = "0";
    setTimeout(passerCarteSuivante, 500);
  } else if (note <= 2) {
    carteSwipe.style.transition = "transform 0.5s ease, opacity 0.5s ease, background 0.5s ease";
    carteSwipe.style.background = "rgba(255, 35, 65, 0.85)";
    carteSwipe.style.transform = "translate(-50%, 130%)";
    carteSwipe.style.opacity = "0";
    setTimeout(passerCarteSuivante, 500);
  } else {
    carteSwipe.style.transition = "background 0.5s ease";
    carteSwipe.style.background = "rgba(255, 125, 0, 0.9)";
    carteSwipe.style.transform = "translate(-50%, -50%)";
    carteSwipe.style.opacity = "1";
    setTimeout(passerCarteSuivante, 500);
  }
}

function choisirPeche(peche) {
  if (carteSwipe.classList.contains("cachee") || reponseEnCours) return;

  reponseEnCours = true;
  choixCarteEnCours = { peche: peche };

  carteSwipe.style.transition = "all 0.5s ease";
  carteSwipe.style.background = "rgba(212, 169, 96, 0.5)";
  carteSwipe.style.transform = "translate(-50%, -50%) scale(1.05)";
  carteSwipe.style.opacity = "0";
  setTimeout(passerCarteSuivante, 500);
}

async function passerCarteSuivante() {
  if (!reponseEnCours) return;

  const carte = phrasesCartes[indexCarte];
  const choix = choixCarteEnCours;
  const themeCarte = currentCardTheme;

  try {
    if (carte && choix) {
      await enregistrerChoixCarte(carte, choix, themeCarte);
      cartesDejaFaites.add(themeCarte + "|" + carte.titre);
    }

    choixCarteEnCours = null;
    reponseEnCours = false;
    indexCarte++;
    carteSwipe.classList.add("cachee");

    if (indexCarte >= phrasesCartes.length) {
      cartesFaites = true;
      await enregistrerProgression();

      if (resolveCartes) {
        const terminer = resolveCartes;
        resolveCartes = null;
        terminer();
      }
      return;
    }

    await enregistrerProgression();
    setTimeout(afficherCarte, 0);
  } catch (error) {
    console.error("Erreur d'enregistrement de la carte :", error);
    console.error("Code :", error.code, "| Message :", error.message, "| Détails :", error.details, "| Indication :", error.hint);
    reponseEnCours = false;
    alert("Erreur d'enregistrement : " + (error.message || String(error)) + (error.code ? "\\nCode : " + error.code : ""));
    carteSwipe.style.opacity = "1";
    carteSwipe.style.transform = "translate(-50%, -50%)";
  }
}
function demanderNom() {
  const mots1 = ['Lune', 'Ombre', 'Braise', 'Écho', 'Sable', 'Océan', 'Nuage', 'Soleil'];
  const mots2 = ['Douce', 'Sauvage', 'Secrète', 'Perdue', 'Profonde', 'Silencieuse', 'Étoilée', 'Nue'];
  const p1 = mots1[Math.floor(Math.random() * mots1.length)];
  const p2 = mots2[Math.floor(Math.random() * mots2.length)];
  const pseudo = p1 + '-' + p2;
  return new Promise(function(resolve) { resolve(pseudo); });
}

async function verifierEtMarquerParcoursTermine() {
  if (!supabaseClient || !utilisateurId) return false;

  const { data: reponses, error: erreurReponses } = await supabaseClient
    .from('reponses')
    .select('numero_question')
    .eq('profil_id', utilisateurId);

  if (erreurReponses) throw erreurReponses;

  const numerosRepondus = new Set(
    (reponses || []).map(r => Number(r.numero_question))
  );

  for (let numero = 1; numero <= 80; numero++) {
    if (!numerosRepondus.has(numero)) return false;
  }

  const { data: cartes, error: erreurCartes } = await supabaseClient
    .from('reponses_cartes')
    .select('theme, carte_titre')
    .eq('profil_id', utilisateurId);

  if (erreurCartes) throw erreurCartes;

  const cartesEnregistrees = new Set(
    (cartes || []).map(c => c.theme + '|' + c.carte_titre)
  );

  for (const [theme, liste] of Object.entries(BANQUE_CARTES)) {
    for (const carte of liste) {
      if (!cartesEnregistrees.has(theme + '|' + carte.titre)) {
        return false;
      }
    }
  }

  const resultat = await appelerGestionIdentite(
    "terminer_parcours",
    null,
    null,
    null
  );

  if (!resultat || resultat.ok !== true) {
    throw new Error(
      "Le serveur n'a pas confirmé la fin du parcours."
    );
  }

  return true;
}

async function envoyer() {
  if (sendBtn.disabled) return;
  const texte = input.value.trim();
  if (!texte) return;

  input.value = '';
  sendBtn.disabled = true;
  ajouterBulle(texte, 'user');
  historique.push({ role: 'user', content: texte });

  try {
    let ouvrirMatchApresReponse = false;

    if (!parcoursTermine && questionIndex >= 1 && questionIndex <= 80) {
      await enregistrerReponseQuestion(questionIndex, texte);
    }

    if (!parcoursTermine && !cartesFaites) {
      await afficherCartes();
    }

    // Photo avant la réponse de 3
    if (!parcoursTermine && questionIndex < 80) {
      const indexThemeImage = Math.floor(questionIndex / 5);
      const indexQuestionImage = questionIndex % 5;

      if (indexThemeImage < 16) {
        const images = imagesThemes["Thème " + (indexThemeImage + 1)];
        let indexImage = -1;

        if (indexQuestionImage === 0) indexImage = 0;
        else if (indexQuestionImage === 2) indexImage = 1;
        else if (indexQuestionImage === 4) indexImage = 2;

        if (images && indexImage >= 0 && images[indexImage]) {
          await afficherImagePleinEcran(images[indexImage]);
        }
      }
    }

    const bulleLia = ajouterBulle('', 'lia');
    bulleLia.innerHTML = '<span class="chiffre" style="animation-delay: 0s">3</span> <span class="chiffre" style="animation-delay: 0.2s">3</span> <span class="chiffre" style="animation-delay: 0.4s">3</span>';

    const debut = Date.now();
    let reaction = '';
    try {
      const historiqueChat = [
        ...historique.filter(m => m.role === 'system'),
        ...historique.filter(m => m.role !== 'system').slice(-8)
      ];

      const resultatIA = await appelerGestionIdentite(
        "chat_3",
        null,
        null,
        null,
        null,
        null,
        { historique: historiqueChat }
      );

      reaction = resultatIA.reponse;
    } catch (erreurIA) {
      console.error("Erreur de réponse de 3 (Vaaya) :", erreurIA);
      reaction = "Je rencontre un petit problème technique. Ton parcours est néanmoins enregistré.";
    }

    if (typeof reaction !== 'string') reaction = String(reaction || '');
    reaction = reaction.replace(/<think>[\s\S]*?<\/think>/g, '').trim();

    // Supprimer les questions produites par l'IA et conserver ses observations.
    reaction = reaction
      .split(/(?<=[.!?])\s+/)
      .filter(phrase => !/[?？]/.test(phrase))
      .join(" ")
      .trim();

    const attente = 1500 - (Date.now() - debut);
    if (attente > 0) await new Promise(r => setTimeout(r, attente));

    // ALTERNANCE_CARTES_QUESTIONS : reprise sans sauter de thème
    if (!parcoursTermine && questionIndex > 0 && questionIndex % 10 === 0) {
      const numeroThemeAttendu = Math.min(7, Math.floor(questionIndex / 10) + 1);
      const numeroThemeActuel = Number(currentCardTheme.replace("Thème ", ""));

      if (numeroThemeAttendu > numeroThemeActuel) {
        currentCardTheme = "Thème " + numeroThemeAttendu;
        cartesFaites = false;
        await afficherCartes();
      }
    }

    bulleLia.textContent = reaction;

    if (!parcoursTermine && questionIndex < 80) {
      const indexTheme = Math.floor(questionIndex / 5);
      const indexQuestion = questionIndex % 5;
      const theme = banqueQuestions[indexTheme];
      const question = theme.questions[indexQuestion];

      currentTheme = "Thème " + (indexTheme + 1);
      const indicateur = document.getElementById('theme-courant');
      if (indicateur) indicateur.textContent =
        (typeof langueActuelle3 === "function" &&
         langueActuelle3() === "uk" &&
         theme.titre_affiche)
          ? theme.titre_affiche
          : theme.titre;

      bulleLia.style.whiteSpace = 'pre-line';
      bulleLia.textContent = reaction + (reaction ? "\n\n" : "") + question;

      questionIndex++;
      actualiserIndicateurJours();
      compteurQuestions++;
      await enregistrerProgression();

    } else if (!parcoursTermine) {
      const parcoursComplet = await verifierEtMarquerParcoursTermine();

      if (!parcoursComplet) {
        console.warn("Parcours non marqué comme terminé : certaines réponses ou cartes sont manquantes.");
      }

      bulleLia.textContent = "Votre parcours est terminé. Félicitations !\n\n" +
        reaction +
        (reaction ? "\n\n" : "") +
        "Merci pour ta sincérité. Nous avons parcouru les 16 thèmes et les 80 questions. Tes réponses vont permettre de mieux comprendre ta personnalité et tes attentes.";

      const { data: profilFinal, error: erreurProfilFinal } =
        await supabaseClient
          .from('profils')
          .select('parcours_termine')
          .eq('id', utilisateurId)
          .maybeSingle();

      if (erreurProfilFinal) throw erreurProfilFinal;

      ouvrirMatchApresReponse =
        Boolean(profilFinal && profilFinal.parcours_termine === true);

      parcoursTermine = ouvrirMatchApresReponse;
      actualiserIndicateurJours();
    }

    // Après la fin du parcours, la discussion avec 3 reste libre.


    historique.push({ role: 'assistant', content: bulleLia.textContent });

    if (ouvrirMatchApresReponse) {
      await ouvrirPanneau('match');
    }

  } catch (e) {
    console.error(e);
    ajouterBulle("Une erreur est survenue : " + (e.message || e), 'lia');
  } finally {
    sendBtn.disabled = false;
    input.focus();
  }
}

async function chargerQuestions() {
  const [reponse1, reponse2] = await Promise.all([
    fetch('donnees/questions.json'),
    fetch('donnees/questions-intimite.json')
  ]);

  if (!reponse1.ok || !reponse2.ok) {
    throw new Error("Impossible de charger les fichiers de questions.");
  }

  const themes1 = await reponse1.json();
  const themes2 = await reponse2.json();
  banqueQuestions = [...themes1, ...themes2];

  if (
    banqueQuestions.length !== 16 ||
    banqueQuestions.some(t =>
      !t.titre || !Array.isArray(t.questions) || t.questions.length !== 5
    )
  ) {
    throw new Error("Les questionnaires ne contiennent pas exactement 16 thèmes de 5 questions.");
  }
}

async function demarrer() {
  try {
    await initialiserSupabase();
    await chargerQuestions();
    await chargerProgression();
  } catch (error) {
    console.error("Erreur de chargement du profil ou de la progression :", error);

    document.getElementById('chat').classList.remove('visible');
    document.getElementById('ecran-identite').classList.add('visible');

    afficherMessageIdentite(
      error.message || "Impossible de vérifier ton profil et ta progression."
    );
    return;
  }

  var sexeUser = sexeUserCourant || "Non précisé";
  var sexeCherche = sexeChercheCourant || "Non précisé";

  historique = [
    { role: 'system', content: LIA_PERSONA },
    { role: 'system', content: "L'utilisateur est anonyme. L'utilisateur est " + sexeUser + " et cherche " + sexeCherche + ". Prends-en note pour le futur match." }
  ];

  await new Promise(r => setTimeout(r, 2000));

  input.placeholder =
    typeof window.langueActuelle3 === "function" &&
    window.langueActuelle3() === "uk"
      ? "Напиши мені щось..."
      : "Écris-moi quelque chose...";
  sendBtn.onclick = envoyer;
  input.onkeypress = function(e) {
    if (e.key === 'Enter') envoyer();
  };

  if (parcoursTermine) {
    ajouterBulle(
      "Nous avons déjà parcouru les 16 thèmes et les 80 questions. Tes réponses sont bien conservées.",
      'lia'
    );
    await ouvrirPanneau('match');

  } else if (questionIndex > 0 && questionIndex <= 80) {
    const indexTheme = Math.floor((questionIndex - 1) / 5);
    const indexQuestion = (questionIndex - 1) % 5;
    const theme = banqueQuestions[indexTheme];
    const question = theme.questions[indexQuestion];

    currentTheme = "Thème " + (indexTheme + 1);

    const indicateur = document.getElementById('theme-courant');
    if (indicateur) indicateur.textContent =
        (typeof langueActuelle3 === "function" &&
         langueActuelle3() === "uk" &&
         theme.titre_affiche)
          ? theme.titre_affiche
          : theme.titre;

    const langueUK = typeof langueActuelle3 === "function" &&
      langueActuelle3() === "uk";

    ajouterBulle(
      (langueUK
        ? "Ми продовжуємо з того місця, де зупинилися.\n\n"
        : "Nous reprenons là où nous nous étions arrêtés.\n\n") + question,
      'lia'
    );
    historique.push({ role: 'assistant', content: question });

  } else {
    await afficherImagePleinEcran("images/image_qui_je_suis.jpg");

    const langueUK = typeof langueActuelle3 === "function" &&
      langueActuelle3() === "uk";

    const messageBienvenue = langueUK
      ? "Привіт, я — 3.\n\n«На годиннику час показують не стрілки, а зношеність ремінця».\n\nТи готовий(-а) почати?"
      : "Bonjour, je suis 3.\n\n\"Sur une montre, ce ne sont pas les aiguilles qui indiquent le temps qui passe, mais l'usure du bracelet.\"\n\nEs-tu prêt(e) à commencer ?";

    ajouterBulle(messageBienvenue, 'lia');
    historique.push({
      role: 'assistant',
      content: langueUK
        ? "Привіт, я — 3. Ти готовий(-а) почати ?"
        : "Bonjour, je suis 3. Es-tu prêt(e) à commencer ?"
    });
  }
}

async function chargerLangueAccueil() {
  const uk = localStorage.getItem("3_langue") === "uk";

  try {
    let textes;

    if (uk) {
      textes = {
        accroche: "Знайомства по-іншому",
        phrase: "Протягом трьох днів ми будемо спілкуватися",
        sans_photos: "Без фотографій",
        sans_profils: "Без анкет",
        ensemble: "Лише ти і я",
        commencer: "Почати"
      };
    } else {
      const reponse = await fetch("./donnees/langues/fr.json");
      if (!reponse.ok) throw new Error("Fichier de langue introuvable");
      const langue = await reponse.json();
      textes = langue.accueil;
    }

    document.querySelectorAll("#accueil [data-i18n]").forEach(element => {
      const texte = textes[element.dataset.i18n];
      if (typeof texte === "string") {
        element.textContent = texte;
      }
    });
  } catch (erreur) {
    console.error("Chargement de la langue :", erreur);
  }
}
window.traduireAccueil3 = chargerLangueAccueil;
chargerLangueAccueil();

document.getElementById('accueil').addEventListener('click', function() {
  this.classList.add('hidden');
  document.getElementById('ecran-intro').classList.add('visible');
});

function demarrerApp() {
  document.getElementById('ecran-intro').classList.remove('visible');
  document.getElementById('ecran-identite').classList.add('visible');

  preparerClientSupabase();

  supabaseClient.auth.getSession().then(({ data, error }) => {
    if (error) {
      console.error("Erreur de session :", error);
    }

    if (data && data.session) {
      document.getElementById('identite-message').textContent =
        "Tu as déjà une session ouverte. Entre ton mot de passe pour te reconnecter si nécessaire.";
    }
  }).catch(error => {
    console.error("Erreur de session :", error);
  });
}

document.getElementById('zone-logo').addEventListener('click', function(e) {
  e.stopPropagation();
  if (typeof window.traduireMenu3 === "function") {
    window.traduireMenu3();
  }
  document.getElementById('menu-deroulant').classList.toggle('visible');
});
document.addEventListener('click', function() {
  document.getElementById('menu-deroulant').classList.remove('visible');
});


// ==========================================
// CONSENTEMENT À L'ANALYSE IA DU MATCH
// ==========================================

const VERSION_INFORMATION_ANALYSE_IA = "2026-12-15-v1";


let intervalleActualisationMatch = null;
let conversationMatchActive = null;

function echapperTexteMatch(valeur) {
  return String(valeur ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#39;"
  }[c]));
}

function arreterActualisationMatch() {
  if (intervalleActualisationMatch !== null) {
    clearInterval(intervalleActualisationMatch);
    intervalleActualisationMatch = null;
  }
  conversationMatchActive = null;
}

function fermerPanneau() {
  arreterActualisationMatch();
  const panneau = document.getElementById("panneau");
  if (panneau) panneau.classList.remove("visible", "panneau-chat-actif");
}

function demarrerActualisationMatch() {
  if (intervalleActualisationMatch !== null) {
    clearInterval(intervalleActualisationMatch);
  }

  intervalleActualisationMatch = setInterval(async () => {
    const panneau = document.getElementById("panneau");
    if (!panneau || !panneau.classList.contains("visible") ||
        !panneau.classList.contains("panneau-match")) {
      arreterActualisationMatch();
      return;
    }

    try {
      if (conversationMatchActive) {
        await actualiserMessagesMatch();
      } else {
        await actualiserListeMatch();
      }
    } catch (error) {
      console.error("Actualisation du Match :", error);
    }
  }, 5000);
}

async function actualiserListeMatch() {
  const contenu = document.getElementById("panneau-contenu");
  if (conversationMatchActive || !contenu) return;

  const resultat = await appelerGestionIdentite(
    "lister_match", null, null, null
  );

  const matchs = Array.isArray(resultat.matchs) ? resultat.matchs : [];

  if (matchs.length === 0) {
    contenu.innerHTML = `
      <h2>Débloquer mon Match</h2>
      <p>Aucun Match enregistré pour le moment.</p>
      <button type="button" onclick="lancerRechercheMatch()">Rechercher mon Match</button>
    `;
    return;
  }

  contenu.innerHTML = `
    <h2>Mon Match</h2>
    ${matchs.map(m => {
      const id = echapperTexteMatch(m.match_id);
      const score = Number(m.score_global);
      const resume = echapperTexteMatch(m.resume_compatibilite);
      const scoreHTML = Number.isFinite(score)
        ? `<p>Compatibilité : <strong>${Math.round(score)} %</strong></p>` : "";

      let etat = "";
      let bouton = "";

      if (m.debloque_par_moi && m.debloque_par_autre) {
        etat = "<p>Les deux participants ont débloqué le Match.</p>";
        bouton = `<button type="button" onclick="ouvrirConversationMatch('${id}')">Ouvrir la conversation</button>`;
      } else if (m.debloque_par_moi) {
        etat = "<p>Ton déblocage est confirmé. En attente de l'autre participant.</p>";
      } else if (m.debloque_par_autre) {
        etat = "<p>L'autre participant a débloqué le Match. À toi de décider.</p>";
        bouton = `<button type="button" onclick="debloquerMonMatch('${id}')">Débloquer mon Match</button>`;
      } else {
        etat = "<p>La conversation s'ouvrira après le déblocage des deux participants.</p>";
        bouton = `<button type="button" onclick="debloquerMonMatch('${id}')">Débloquer mon Match</button>`;
      }

      return `
        <section class="match-resultat">
          ${scoreHTML}
          ${resume ? `<p>${resume}</p>` : ""}
          ${etat}
          ${bouton}
        </section>
      `;
    }).join("")}
    <button type="button" onclick="lancerRechercheMatch()">Relancer la recherche</button>
  `;
}

function afficherEcranAttenteMatch() {
  arreterActualisationMatch();

  const panneau = document.getElementById("panneau");
  const contenu = document.getElementById("panneau-contenu");

  if (!panneau || !contenu) return;

  panneau.classList.remove("panneau-chat-actif");
  panneau.classList.add("panneau-attente-match");

  contenu.innerHTML = `
    <div class="match-attente-contenu">
      <h2>Votre rencontre se prépare…</h2>
      <p>Votre Match vous écrira ici dès que la rencontre sera prête.</p>
      <button type="button" onclick="afficherListeMatchsDepuisAttente()">
        Consulter mes Matchs
      </button>
    </div>
  `;
}

async function afficherListeMatchsDepuisAttente() {
  const panneau = document.getElementById("panneau");
  if (!panneau) return;

  panneau.classList.remove("panneau-attente-match");
  await actualiserListeMatch();
  demarrerActualisationMatch();
}

async function afficherPanneauMatch() {
  arreterActualisationMatch();

  const panneau = document.getElementById("panneau");
  const contenu = document.getElementById("panneau-contenu");
  panneau.classList.remove("panneau-chat-actif", "panneau-attente-match");
  contenu.innerHTML = "<h2>Débloquer mon Match</h2><p>Vérification...</p>";

  try {
    if (!supabaseClient || !utilisateurId) {
      throw new Error("Connecte-toi à ton compte.");
    }

    const { data: profil, error } = await supabaseClient
      .from("profils")
      .select("parcours_termine, majeur_confirme, majeur_confirme_date, consentement_analyse_ia, consentement_analyse_ia_date, consentement_analyse_ia_version")
      .eq("id", utilisateurId)
      .maybeSingle();

    if (error) throw error;

    if (!profil || profil.parcours_termine !== true) {
      contenu.innerHTML = "<h2>Débloquer mon Match</h2><p>Ton parcours doit être entièrement terminé.</p>";
      return;
    }

    if (profil.majeur_confirme !== true || !profil.majeur_confirme_date) {
      contenu.innerHTML = "<h2>Débloquer mon Match</h2><p>La confirmation de majorité est nécessaire.</p>";
      return;
    }

    const decisionEnregistree =
      Boolean(profil.consentement_analyse_ia_date) &&
      Boolean(profil.consentement_analyse_ia_version);

    if (!decisionEnregistree) {
      contenu.innerHTML = `
        <h2>Débloquer mon Match</h2>
        <p>Pour calculer la compatibilité, 3 utilisera le service d'intelligence artificielle Groq. L'analyse peut porter sur tes réponses jungiennes et intimes.</p>
        <p>Les réponses seront préparées sans ton pseudo ni ton identifiant. Les informations personnelles écrites dans les réponses libres peuvent toutefois permettre de t'identifier.</p>
        <p>Ton accord est libre. L'analyse ne sera effectuée que si les deux personnes ont donné leur accord.</p>
        <button onclick="choisirConsentementAnalyseIA(true)">J'accepte l'analyse IA</button>
        <button onclick="choisirConsentementAnalyseIA(false)">Je refuse</button>
      `;
      return;
    }

    if (profil.consentement_analyse_ia !== true) {
      contenu.innerHTML = `
        <h2>Débloquer mon Match</h2>
        <p>Tu as refusé l'analyse IA. Aucune analyse ne sera effectuée tant que tu n'auras pas accepté.</p>
        <button onclick="choisirConsentementAnalyseIA(true)">Accepter l'analyse IA</button>
      `;
      return;
    }

    afficherEcranAttenteMatch();

  } catch (error) {
    console.error("Erreur de vérification du Match :", error);
    contenu.innerHTML = `
      <h2>Débloquer mon Match</h2>
      <p>Impossible de vérifier ton parcours ou ton consentement.</p>
      <p>${echapperTexteMatch(error.message || error)}</p>
      <button onclick="afficherPanneauMatch()">Réessayer</button>
    `;
  }
}

async function lancerRechercheMatch() {
  const contenu = document.getElementById("panneau-contenu");

  if (!supabaseClient || !utilisateurId) {
    contenu.innerHTML = "<h2>Débloquer mon Match</h2><p>Connecte-toi pour lancer la recherche.</p>";
    return;
  }

  contenu.innerHTML = "<h2>Recherche en cours…</h2><p>3 analyse les compatibilités. Patiente quelques instants.</p>";

  try {
    const resultat = await appelerGestionIdentite(
      "comparer_match", null, null, null
    );

    if (resultat.match_trouve === true) {
      contenu.innerHTML = `
        <h2>Une compatibilité a été trouvée</h2>
        <p>Le Match est enregistré. L'identité de l'autre personne reste protégée.</p>
        <p>La conversation nécessitera le déblocage indépendant des deux participants.</p>
        <button type="button" onclick="afficherPanneauMatch()">Voir mon Match</button>
      `;
    } else {
      contenu.innerHTML = `
        <h2>Pas encore de Match</h2>
        <p>Aucune compatibilité admissible n'a été trouvée pour le moment.</p>
        <button onclick="afficherPanneauMatch()">Réessayer</button>
      `;
    }
  } catch (error) {
    console.error("Erreur de recherche du Match :", error);
    contenu.innerHTML = `
      <h2>Recherche impossible</h2>
      <p>${echapperTexteMatch(error.message || error)}</p>
      <button onclick="afficherPanneauMatch()">Réessayer</button>
    `;
  }
}

async function debloquerMonMatch(matchId) {
  const contenu = document.getElementById("panneau-contenu");
  contenu.innerHTML = "<h2>Déblocage du Match</h2><p>Vérification sécurisée...</p>";

  try {
    const resultat = await appelerGestionIdentite(
      "debloquer_match", null, null, null, null, null,
      { match_id: matchId }
    );

    if (resultat.conversation_ouverte && resultat.conversation_id) {
      await afficherConversationMatch(resultat.conversation_id);
    } else {
      contenu.innerHTML = `
        <h2>Déblocage confirmé</h2>
        <p>Ton déblocage est enregistré.</p>
        <p>La conversation s'ouvrira dès que l'autre participant aura également débloqué le Match.</p>
        <button type="button" onclick="afficherPanneauMatch()">Actualiser</button>
      `;
    }
  } catch (error) {
    contenu.innerHTML = `
      <h2>Déblocage impossible</h2>
      <p>${echapperTexteMatch(error.message || error)}</p>
      <button type="button" onclick="afficherPanneauMatch()">Revenir</button>
    `;
  }
}

async function ouvrirConversationMatch(matchId) {
  const contenu = document.getElementById("panneau-contenu");
  contenu.innerHTML = "<h2>Ouverture de la conversation</h2><p>Vérification des deux déblocages...</p>";

  try {
    const resultat = await appelerGestionIdentite(
      "debloquer_match", null, null, null, null, null,
      { match_id: matchId }
    );

    if (!resultat.conversation_ouverte || !resultat.conversation_id) {
      throw new Error("La conversation n'est pas encore ouverte.");
    }

    await afficherConversationMatch(resultat.conversation_id);
  } catch (error) {
    contenu.innerHTML = `
      <h2>Conversation indisponible</h2>
      <p>${echapperTexteMatch(error.message || error)}</p>
      <button onclick="afficherPanneauMatch()">Revenir</button>
    `;
  }
}

async function afficherConversationMatch(conversationId) {
  conversationMatchActive = conversationId;
  const panneau = document.getElementById("panneau");
  const contenu = document.getElementById("panneau-contenu");

  panneau.classList.add("panneau-chat-actif");
  contenu.innerHTML = `
    <div class="match-chat">
      <h2>Notre conversation</h2>
      <div id="match-messages" class="match-chat-messages" aria-live="polite"></div>
      <form id="formulaire-message-match" class="match-chat-composition">
        <textarea id="texte-message-match" maxlength="5000"
          placeholder="Écris ton message..." required></textarea>
        <button type="submit">Envoyer</button>
      </form>
      <button type="button" class="match-chat-retour"
        onclick="afficherPanneauMatch()">Retour aux Matchs</button>
    </div>
  `;

  document.getElementById("formulaire-message-match")
    .addEventListener("submit", envoyerMessageMatch);

  await actualiserMessagesMatch();
  demarrerActualisationMatch();
}
async function actualiserMessagesMatch() {
  if (!conversationMatchActive) return;

  const resultat = await appelerGestionIdentite(
    "lire_messages", null, null, null, null, null,
    { conversation_id: conversationMatchActive }
  );

  const zone = document.getElementById("match-messages");
  if (!zone) return;

  const messages = Array.isArray(resultat.messages) ? resultat.messages : [];
  zone.innerHTML = messages.map(m => {
    const moi = m.auteur_id === utilisateurId;
    const date = m.cree_le ? new Date(m.cree_le).toLocaleString() : "";
    return `
      <div class="message-match ${moi ? "message-match-moi" : "message-match-autre"}">
        <p>${echapperTexteMatch(m.contenu)}</p>
        <small>${echapperTexteMatch(date)}</small>
      </div>
    `;
  }).join("");

  zone.scrollTop = zone.scrollHeight;
}

async function envoyerMessageMatch(e) {
  e.preventDefault();

  const champ = document.getElementById("texte-message-match");
  const contenu = champ ? champ.value.trim() : "";
  if (!contenu || !conversationMatchActive) return;

  const bouton = e.submitter;
  if (bouton) bouton.disabled = true;

  try {
    await appelerGestionIdentite(
      "envoyer_message", null, null, null, null, null,
      { conversation_id: conversationMatchActive, contenu: contenu }
    );

    champ.value = "";
    await actualiserMessagesMatch();
  } catch (error) {
    alert(error.message || "Impossible d'envoyer le message.");
  } finally {
    if (bouton) bouton.disabled = false;
  }
}

async function choisirConsentementAnalyseIA(accepte) {
  const contenu = document.getElementById('panneau-contenu');

  try {
    if (!supabaseClient || !utilisateurId) {
      throw new Error("Connecte-toi à ton compte.");
    }

    contenu.innerHTML = "<h2>Débloquer mon Match</h2><p>Enregistrement de ton choix...</p>";

    await appelerGestionIdentite(
      "consentement_ia",
      null,
      null,
      null,
      null,
      null,
      {
        accepte: accepte,
        version: VERSION_INFORMATION_ANALYSE_IA
      }
    );

    await afficherPanneauMatch();

  } catch (error) {
    console.error("Erreur d'enregistrement du consentement IA :", error);

    contenu.innerHTML = `
      <h2>Débloquer mon Match</h2>
      <p>Ton choix n'a pas pu être enregistré.</p>
      <p id="erreur-consentement-match"></p>
    `;
    const zoneErreur = document.getElementById('erreur-consentement-match');
    zoneErreur.textContent = error.message || "Vérifie ta connexion et réessaie.";
  }
}

async function ouvrirPanneau(cle) {
  if (cle !== "match" && typeof arreterActualisationMatch === "function") arreterActualisationMatch();
  var titres = {
    miroir: "Mon Miroir",
    cle: "Ma Clé",
    apropos: "À propos de 3",
    match: "Débloquer mon Match",
    'mes-tickets': "Mes tickets"
  };

  var contenu = document.getElementById('panneau-contenu');
  var panneau = document.getElementById('panneau');

  panneau.classList.toggle('panneau-match', cle === 'match');
  panneau.classList.remove('panneau-chat-actif');
  panneau.classList.add('visible');

  if (cle === 'match') {
    await afficherPanneauMatch();
    return;
  }

  if (cle !== 'miroir') {
    if (cle === 'mes-tickets') {
      contenu.innerHTML = `
        <h2>Mes tickets</h2>
        <p>Tu retrouveras ici tes tickets et tes éventuels codes d'accès.</p>
        <p>La gestion des tickets sera disponible prochainement. Aucun paiement n'est actuellement proposé dans cette rubrique.</p>
      `;
      return;
    }

    var langueUK = typeof langueActuelle3 === "function" &&
      langueActuelle3() === "uk";

    var textes = {
      cle: "<p>Vous êtes ici en sécurité. 3 ne connaît ni votre nom, ni votre visage, ni votre adresse. Votre identité n'appartient qu'à vous.</p><p><strong>Votre Clé d'Anonymat :</strong> [PSEUDO]</p><p><strong>Votre Code de récupération :</strong> (À venir)</p><p class='mention'>Conservez cette clé précieusement. Si vous perdez votre téléphone, c'est le seul moyen de retrouver votre compte.</p>",
      apropos: langueUK ? `
        <h3>Історія кохання, з якої народився застосунок 3</h3>

        <p>Цей сайт народився з великої історії кохання між французом та українкою. Чоловіком і жінкою, яких, здавалося, розділяло все: мова, культура, країни, звички та життєві обставини.</p>

        <p>Здавалося, ніщо не могло їх поєднати. Їхня історія видавалася неможливою. І все ж вона існує.</p>

        <p>Саме ця історія — з її відмінностями, перешкодами, почуттями та силою — стала початком 3. Вона є її таємницею, душею та причиною її існування.</p>

        <p>Адже вона навчила нас однієї важливої речі: двом людям не обов'язково бути схожими, щоб розуміти одне одного, і мати однакове минуле, щоб побудувати щось справжнє. Іноді те, що нас зближує, сильніше за все, що нас розділяє.</p>

        <h3>3 — це не помічник. І це не звичайний сайт знайомств.</h3>
        <p><strong>3 — це дзеркало.</strong></p>
        <p>Простір, де можна пізнати одне одного по-іншому. Без зовнішності, без осуду та без необхідності вдавати когось іншого.</p>

        <h3>Три обіцянки 3</h3>

        <p><strong>1. Жодних фотографій, жодних анкет.</strong></p>
        <p>Тут не обирають людину за фотографією чи кількома рядками опису. Тут є час, щоб відкрити людину через її слова, думки та чутливість. Навчитися слухати душу.</p>

        <p><strong>2. Прийняття недоліків.</strong></p>
        <p>Ніхто не ідеальний. Справжні стосунки — це не пошук людини без недоліків, а зустріч із тим, чиї слабкості можна зрозуміти, чиї недосконалості прийняти, а чесноти — цінувати. Сумісність також народжується з нашої здатності приймати іншу людину такою, якою вона є.</p>

        <p><strong>3. Відвертість в інтимності.</strong></p>
        <p>Інтимність, бажання та фантазії — це теж частина нас. Можливість говорити про них вільно, без сорому й осуду, допомагає краще зрозуміти власні очікування та очікування іншої людини. Адже глибокі стосунки будуються також на довірі та щирості.</p>

        <h3>Правило трьох днів</h3>
        <p>Протягом трьох днів 3 поступово пізнаватиме вас. Через ваші відповіді, роздуми, чесноти, недоліки та погляди на інтимність вона намагатиметься зрозуміти, ким ви є насправді.</p>

        <p>Мета не в тому, щоб запропонувати вам безліч анкет або змусити гортати фотографії.</p>

        <p>Наприкінці цього шляху 3 запропонує вам <strong>лише одну людину</strong> — ту, яка виявиться найбільш сумісною з вами.</p>

        <p>Щоб відкрити свій Match, потрібно буде зробити фінансовий внесок за допомогою передплаченого квитка або коду активації.</p>

        <p><strong>3 народилася з історії, якій, здавалося, ніщо не могло дати шансу. Вона існує, щоб дати шанс тим, кого, на перший погляд, розділяє все, але хто, можливо, створений для зустрічі.</strong></p>
      ` : `
        <h3>Une histoire d'amour à l'origine de 3</h3>

        <p>Ce site est né d'une grande histoire d'amour entre un Français et une Ukrainienne. Un homme et une femme que tout semblait opposer : leur langue, leur culture, leur pays, leurs habitudes et les circonstances de la vie.</p>

        <p>Rien ne semblait devoir les réunir. Leur histoire paraissait impossible. Et pourtant, elle existe.</p>

        <p>C'est cette histoire, avec ses différences, ses obstacles, ses émotions et sa force, qui est à l'origine de 3. Elle en est le secret, l'âme et la raison d'être.</p>

        <p>Car elle nous a appris une chose essentielle : deux personnes n'ont pas besoin de se ressembler pour se comprendre, ni d'avoir le même passé pour construire quelque chose de vrai. Parfois, ce qui nous rapproche dépasse tout ce qui nous sépare.</p>

        <h3>3 n'est pas un assistant. 3 n'est pas un site de rencontre classique.</h3>
        <p><strong>3 est un miroir.</strong></p>
        <p>Un espace où l'on apprend à se découvrir autrement. Sans apparence, sans jugement et sans avoir à jouer un rôle.</p>

        <h3>Les trois promesses de 3</h3>

        <p><strong>1. Pas de photos, pas de profils.</strong></p>
        <p>Ici, on ne choisit pas quelqu'un sur une image ou quelques lignes de présentation. On prend le temps de découvrir une personne à travers ses mots, ses pensées et sa sensibilité. On apprend à écouter une âme.</p>

        <p><strong>2. L'acceptation des défauts.</strong></p>
        <p>Personne n'est parfait. Une relation véritable ne consiste pas à trouver quelqu'un sans défauts, mais à rencontrer une personne dont on peut comprendre les fragilités, accepter les imperfections et apprécier les qualités. La compatibilité se construit aussi dans notre capacité à accueillir l'autre tel qu'il est.</p>

        <p><strong>3. L'intimité assumée.</strong></p>
        <p>L'intimité, le désir et les fantasmes font aussi partie de nous. Pouvoir en parler librement, sans honte ni jugement, permet de mieux comprendre ses attentes et celles de l'autre. Parce qu'une relation profonde se construit aussi dans la confiance et la sincérité.</p>

        <h3>La règle des trois jours</h3>
        <p>Pendant trois jours, 3 apprend progressivement à vous connaître. À travers vos réponses, vos réflexions, vos qualités, vos défauts et votre vision de l'intimité, elle cherche à comprendre qui vous êtes vraiment.</p>

        <p>Il ne s'agit pas de vous proposer une multitude de profils, ni de vous laisser faire défiler des visages.</p>

        <p>À la fin de ce parcours, 3 vous proposera <strong>une seule personne</strong> : celle qui ressortira comme la rencontre la plus compatible avec vous.</p>

        <p>Pour découvrir votre Match, une participation financière sera demandée, au moyen d'un ticket prépayé ou d'un code d'activation.</p>

        <p><strong>3 est née d'une histoire que tout semblait rendre impossible. Elle existe pour donner une chance à celles et ceux que tout semble opposer, mais qui pourraient pourtant se rencontrer.</strong></p>
      `,
    };

    var txt = textes[cle] || "";
    if (cle === 'cle') txt = txt.replace('[PSEUDO]', nomUtilisateur || "");
    var titrePanneau = cle === 'apropos' && langueUK
      ? "Про 3"
      : titres[cle];
    contenu.innerHTML = "<h2>" + titrePanneau + "</h2>" + txt;
    return;
  }

  contenu.innerHTML = "<h2>Mon Miroir</h2><p>Chargement de ton reflet...</p>";

  try {
    if (!supabaseClient || !utilisateurId) {
      throw new Error("Connecte-toi à ton compte pour consulter ton Miroir.");
    }

    const { data, error } = await supabaseClient
      .from('reponses_cartes')
      .select('theme,carte_titre,carte_type,note,peche_choisi')
      .eq('profil_id', utilisateurId);

    if (error) throw error;

    const reponses = data || [];
    const index = new Map(
      reponses.map(r => [r.theme + "|" + r.carte_titre, r])
    );

    function echapper(valeur) {
      return String(valeur).replace(/[&<>"']/g, c => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;',
        '"': '&quot;', "'": '&#39;'
      }[c]));
    }

    function afficherBarre(titre, pourcentage, detail) {
      return `
        <div class="miroir-ligne">
          <div class="miroir-ligne-entete">
            <span>${echapper(titre)}</span>
            <strong>${pourcentage === null ? "À compléter" : pourcentage + " %"}</strong>
          </div>
          <div class="miroir-piste">
            <div class="miroir-remplissage" style="width:${pourcentage === null ? 0 : pourcentage}%"></div>
          </div>
          ${detail ? `<small>${detail}</small>` : ""}
        </div>`;
    }

    let html = `
      <h2>Mon Miroir</h2>
      <p>Voici le reflet de ce que tu as partagé. 3 ne juge pas : il t'aide à mieux te connaître.</p>
      <p class="miroir-legende">Chaque note est convertie en pourcentage : 1 = 20 %, 2 = 40 %, 3 = 60 %, 4 = 80 %, 5 = 100 %.</p>
      <h3 class="miroir-section-titre">Mes défauts assumés</h3>`;

    const themes = Object.entries(BANQUE_CARTES);

    for (const [theme, cartes] of themes) {
      const defauts = cartes.filter(c => c.type === 'defaut');
      const qualites = cartes.filter(c => c.type === 'qualite');

      for (const carte of defauts) {
        const r = index.get(theme + "|" + carte.titre);
        const pct = r && r.note !== null && r.note !== undefined
          && Number.isInteger(Number(r.note))
          && Number(r.note) >= 1 && Number(r.note) <= 5
          ? Number(r.note) * 20 : null;
        html += afficherBarre(carte.titre, pct);
      }
    }

    html += `<h3 class="miroir-section-titre">Mes qualités</h3>`;

    for (const [theme, cartes] of themes) {
      const qualites = cartes.filter(c => c.type === 'qualite');

      for (const carte of qualites) {
        const r = index.get(theme + "|" + carte.titre);
        const pct = r && r.note !== null && r.note !== undefined
          && Number.isInteger(Number(r.note))
          && Number(r.note) >= 1 && Number(r.note) <= 5
          ? Number(r.note) * 20 : null;
        html += afficherBarre(carte.titre, pct);
      }
    }

    html += `<h3 class="miroir-section-titre">Mon équilibre par thème</h3>
      <p class="miroir-legende">Moyenne des notes renseignées pour les défauts et les qualités de chaque thème.</p>`;

    for (const [theme, cartes] of themes) {
      const valeurs = type => cartes
        .filter(c => c.type === type)
        .map(c => index.get(theme + "|" + c.titre))
        .filter(r => r && r.note !== null && r.note !== undefined)
        .map(r => Number(r.note) * 20);

      const d = valeurs('defaut');
      const q = valeurs('qualite');
      const moyenne = arr => arr.length
        ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length)
        : null;

      html += `
        <div class="miroir-theme">
          <h4>${echapper(theme)}</h4>
          <div class="miroir-mini-titre">Défauts (${d.length}/5)</div>
          ${afficherBarre("Moyenne des défauts", moyenne(d))}
          <div class="miroir-mini-titre">Qualités (${q.length}/5)</div>
          ${afficherBarre("Moyenne des qualités", moyenne(q))}
        </div>`;
    }

    const peche = reponses.find(r =>
      r.carte_type === 'peches' && r.peche_choisi
    );

    html += `
      <h3 class="miroir-section-titre">Mon péché dominant</h3>
      <div class="miroir-peche">
        ${peche ? echapper(peche.peche_choisi) : "Pas encore choisi"}
      </div>
      <p class="miroir-legende">Ce reflet est personnel : seules tes propres réponses sont affichées.</p>`;

    contenu.innerHTML = "<h2>Mon Miroir</h2>" + html;

  } catch (error) {
    console.error("Erreur Mon Miroir :", error);
    contenu.innerHTML =
      "<h2>Mon Miroir</h2><p>Impossible de charger tes réponses : " +
      String(error.message || error).replace(/[&<>"]/g, c => ({
        '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;'
      }[c])) + "</p>";
  }
}

// --- ÉTOILE FILANTE (UNE SEULE FOIS) ---
function lancerEtoileFilante() {
  var etoile = document.getElementById('etoile-filante');
  if (!etoile) return;
  etoile.style.opacity = '0';
  etoile.style.animation = 'none';
  void etoile.offsetWidth;
  etoile.style.animation = 'filante 1.5s linear 1 forwards';
}

window.addEventListener('load', function() {
  setTimeout(lancerEtoileFilante, 1000);
});

// Relance la traduction après chaque affichage ou actualisation d'un panneau.
(function installerTraductionPanneaux3() {
  function envelopper(nom) {
    const originale = window[nom];

    if (typeof originale !== "function" || originale.__traductionPanneau3) {
      return;
    }

    const enveloppee = async function (...args) {
      const resultat = await originale.apply(this, args);

      if (typeof window.traduirePanneau3 === "function") {
        window.traduirePanneau3();
      }

      return resultat;
    };

    enveloppee.__traductionPanneau3 = true;
    window[nom] = enveloppee;
  }

  envelopper("ouvrirPanneau");
  envelopper("afficherPanneauMatch");
  envelopper("choisirConsentementAnalyseIA");
})();