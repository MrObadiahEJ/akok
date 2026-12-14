import type { Dictionary } from "../types";

/**
 * French dictionary. Typed against the English source so that a missing or
 * mistyped translation fails `npm run typecheck`.
 */
export const fr: Dictionary = {
  meta: {
    siteName: "AKOK GROUP",
    home: {
      title: "AKOK GROUP — Immobilier, sécurité et impact social",
      description:
        "AKOK GROUP réunit le développement immobilier, les services de sécurité et des initiatives à impact social sur une seule plateforme pour le Cameroun.",
    },
    about: {
      title: "À propos du groupe",
      description:
        "Comment AKOK GROUP coordonne ses activités immobilières, de sécurité et d'impact social, et ce qui reste à confirmer.",
    },
    immobilier: {
      title: "AKOK Immobilier & Investissement",
      description:
        "Développement immobilier, projets de logements, coordination de chantiers et services aux particuliers.",
    },
    securite: {
      title: "AKOK Sécurité",
      description:
        "Services de sécurité et de gardiennage, demandes de service et devis pour les entreprises et les particuliers.",
    },
    foundation: {
      title: "Love and Justice Foundation",
      description:
        "Accompagnement juridique, médical, psychologique et matériel des personnes incarcérées, et une initiative agricole en développement.",
    },
    contact: {
      title: "Contact",
      description:
        "Contacter AKOK GROUP, AKOK Immobilier & Investissement, AKOK Sécurité ou la Love and Justice Foundation.",
    },
    privacy: {
      title: "Politique de confidentialité",
      description:
        "Ce que ce site collecte via le formulaire de contact, pourquoi, et comment en demander la suppression.",
    },
    legal: {
      title: "Mentions légales",
      description:
        "Informations sur l'éditeur du site AKOK GROUP, y compris les éléments encore en attente de confirmation.",
    },
    projects: {
      title: "Projets et initiatives",
      description:
        "Les initiatives qu'AKOK GROUP a décrites publiquement, chacune présentée comme une proposition avec son objectif annoncé et les éléments restant à confirmer.",
    },
    news: {
      title: "Actualités",
      description:
        "Annonces du groupe et étapes des projets, publiées ici après validation par l'entité concernée.",
    },
    notFound: {
      title: "Page introuvable",
      description: "La page demandée n'existe pas.",
    },
  },
  nav: {
    home: "Accueil",
    about: "À propos",
    projects: "Projets",
    news: "Actualités",
    entities: "Nos entités",
    contact: "Contact",
    immobilier: "Immobilier & Investissement",
    securite: "Sécurité",
    foundation: "Love and Justice Foundation",
    immobilierShort: "Immobilier",
    foundationShort: "Fondation",
    skipToContent: "Aller au contenu",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    menuLabel: "Menu principal",
    languageLabel: "Langue",
    english: "English",
    french: "Français",
    switchTo: "Passer en",
    switchToDark: "Passer au thème sombre",
    switchToLight: "Passer au thème clair",
  },
  actions: {
    discoverEntities: "Découvrir nos entités",
    contactGroup: "Contacter le groupe",
    whatsapp: "Écrire sur WhatsApp",
    viewProjects: "Voir tous les projets",
    viewUpdates: "Voir les actualités",
    backToProjects: "Retour aux projets",
    contactAboutProject: "Échanger sur cette initiative",
    learnMore: "En savoir plus",
    contactEntity: "Contacter cette entité",
    requestQuote: "Demander un devis",
    startPartnership: "Engager une discussion de partenariat",
    supportFoundation: "Soutenir la fondation",
    readInitiative: "Lire l'initiative",
    backHome: "Retour à l'accueil",
    send: "Envoyer le message",
    sending: "Envoi…",
    email: "Nous écrire",
    call: "Nous appeler",
    allEntities: "Toutes les entités",
  },
  common: {
    pendingLabel: "À confirmer",
    proposalLabel: "Proposition",
    pendingTitle: "Encore à confirmer avec AKOK GROUP",
    pendingBody:
      "Ces informations ne sont pas publiées tant que le client ne les a pas confirmées. Rien sur ce site ne doit être lu comme une déclaration d'immatriculation ou d'accréditation.",
    proposalNotice:
      "Statut : proposition. Il ne s'agit ni d'un programme approuvé ni d'un contrat obtenu.",
    placeholderNotice:
      "Coordonnées provisoires. À remplacer par les adresses officielles avant publication.",
    externalNote: "Ouvre votre application de messagerie.",
  },
  home: {
    hero: {
      eyebrow: "Holding multi-activités · Yaoundé, Cameroun",
      title: "Bâtir, protéger et élever durablement en Afrique centrale.",
      lead: "Ancré à Yaoundé, AKOK GROUP fédère trois entités complémentaires au service des familles, des institutions et des entreprises : le développement immobilier, les services de sécurité et des initiatives à impact social.",
      primaryCta: "Découvrir AKOK Immobilier",
      secondaryCta: "Explorer AKOK Sécurité",
      tertiaryCta: "Love and Justice Foundation",
      statusNote:
        "Première version publique. Les informations confirmées sont signalées comme telles ; les projets encore en cours d'approbation sont présentés comme des propositions.",
    },
    intro: {
      eyebrow: "Gouvernance & ancrage",
      title: "Une signature de confiance",
      body: "AKOK GROUP coordonne une entreprise immobilière, une entreprise de services de sécurité et une fondation à impact social. Chaque entité conserve son identité, ses services et son canal de contact, tout en partageant l'exigence d'opérations responsables du groupe.",
      secondBody:
        "Ce site est le point d'entrée principal du groupe. Il présente l'organisation, explique chaque activité et oriente chaque demande vers la bonne équipe.",
      pillars: [
        { label: "Immobilier", detail: "Développement, logements et projets clients" },
        { label: "Sécurité", detail: "Gardiennage et demandes de devis" },
        { label: "Impact social", detail: "Accompagnement des personnes incarcérées" },
      ],
    },
    entities: {
      eyebrow: "Architecture du groupe",
      title: "Nos trois piliers d'activité",
      lead: "Sélectionnez une entité pour consulter son offre détaillée, ses limites actuelles et son espace de prise de contact dédié.",
    },
    projects: {
      eyebrow: "Initiatives phares",
      title: "Ce vers quoi le groupe travaille",
      lead: "Deux initiatives de long terme structurent l'ambition du groupe. Elles sont présentées comme des propositions : leur statut, leurs partenaires et leurs autorisations restent à confirmer.",
      housing: {
        label: "Initiative logement",
        title: "100 000 logements à travers le Cameroun",
        body: "AKOK Immobilier & Investissement décrit un objectif de 100 000 logements à travers le Cameroun, dont les cinq premiers sont prévus dans la commune de Soa. Le nom du programme, les approbations, les partenaires et le calendrier sont en cours de confirmation avec le client et les autorités compétentes.",
      },
      prison: {
        label: "Initiative agricole",
        title: "Un grenier pour les prisons",
        body: "La Love and Justice Foundation développe une initiative agricole destinée à améliorer l'appui alimentaire aux personnes incarcérées, avec une participation volontaire et sous autorisation institutionnelle. Le modèle opérationnel, le financement et les modalités de redevabilité ne sont pas encore finalisés.",
      },
    },
    approach: {
      eyebrow: "Notre approche",
      title: "Les principes auxquels le groupe s'engage",
      lead: "Ces principes guident la manière dont la plateforme présente le groupe tant que les détails restent à confirmer.",
      items: [
        {
          title: "Un groupe, des identités distinctes",
          body: "Une identité mère partagée, sans effacer le caractère de chaque entité.",
        },
        {
          title: "La crédibilité avant la complexité",
          body: "Des informations exactes et approuvées avant des fonctionnalités avancées.",
        },
        {
          title: "Une communication transparente",
          body: "Les services actifs, les projets planifiés et les ambitions futures sont distingués.",
        },
        {
          title: "Sécurité et vie privée",
          body: "Les accès, les informations transmises et les personnes vulnérables sont protégés.",
        },
      ],
    },
    updates: {
      eyebrow: "Actualités",
      title: "Dernières actualités",
      lead: "Les annonces et l'avancement des projets seront publiés ici au fur et à mesure des confirmations du groupe.",
      emptyTitle: "Aucune actualité confirmée pour le moment",
      emptyBody:
        "Cette section présentera les annonces du groupe dès que les entités auront approuvé leurs premières publications. En attendant, contactez directement le groupe pour toute information à jour.",
    },
    partnership: {
      eyebrow: "Partenariats",
      title: "Institutions, entreprises et organisations",
      body: "Le groupe est ouvert aux partenariats institutionnels, techniques et de développement dans ses trois activités. Dites-nous sur quoi vous travaillez et avec quelle entité vous souhaitez vous engager.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Joindre la bonne équipe",
      body: "Les demandes générales, les projets immobiliers, les services de sécurité et le soutien à la fondation disposent chacun d'un canal dédié.",
    },
  },
  projectsPage: {
    eyebrow: "Projets",
    title: "Les initiatives décrites à ce jour par le groupe",
    lead: "Cette page rassemble les initiatives de long terme qu'AKOK GROUP a présentées publiquement. Chacune est une proposition : le client a décrit l'objectif, mais les autorisations, les partenaires, le financement et le calendrier ne sont pas encore confirmés.",
    listTitle: "Liste des projets",
    statusLabel: "Proposition — pas un programme approuvé",
    statusNote:
      "Rien sur cette page ne constitue un engagement, un contrat, une autorisation ou un financement approuvé. Une fiche ne quitte le statut de proposition que lorsque AKOK GROUP la confirme par écrit.",
    entityLabel: "Entité",
    pointsLabel: "Ce qui est affirmé aujourd'hui",
    pendingLabel: "Restant à confirmer",
    pendingNote:
      "Les confirmations ci-dessus sont suivies avec le client. Cette page est mise à jour lorsqu'une fiche est approuvée et que l'entité concernée autorise la publication.",
    emptyBody:
      "Aucune initiative n'a encore été publiée. Les activités du groupe sont présentées sur les pages des entités.",
    ctaTitle: "Vous travaillez sur un sujet proche ?",
    ctaBody:
      "Les institutions, les autorités et les partenaires techniques peuvent poser une question sur une initiative précise via le canal de contact du groupe.",
  },
  newsPage: {
    eyebrow: "Actualités",
    title: "Actualités du groupe et des projets",
    lead: "AKOK GROUP publiera ici ses annonces, les étapes de ses projets et ses informations opérationnelles, en français et en anglais, après validation par l'entité concernée.",
    listTitle: "Actualités publiées",
    emptyTitle: "Aucune actualité publique n'a encore été publiée",
    emptyBody:
      "La première version de ce site présente la structure et les activités du groupe. Aucune annonce, étape de projet ou information opérationnelle n'a encore été validée pour publication : cette page reste donc vide plutôt que d'afficher des publications fictives.",
    willTitle: "Ce qui sera publié ici",
    willItems: [
      "Les annonces validées concernant le groupe ou l'une de ses entités.",
      "Les étapes des projets, publiées uniquement lorsque leur statut est confirmé.",
      "Les informations opérationnelles utiles aux clients, aux partenaires ou aux bénéficiaires de la fondation.",
    ],
    statusTitle: "Comment les actualités sont validées",
    statusBody:
      "Chaque entité valide ses propres contenus avant publication. Ce site ne publie aucune affirmation de projet non vérifiée et aucune information permettant d'identifier un bénéficiaire.",
    ctaTitle: "Besoin d'une information à jour ?",
    ctaBody:
      "En attendant la première actualité, le canal de contact est le moyen le plus direct de joindre la bonne entité.",
    projectCta: "Voir les projets",
  },
  about: {
    eyebrow: "À propos d'AKOK GROUP",
    title: "Un groupe construit autour d'activités complémentaires",
    lead: "AKOK GROUP se présente comme un groupe diversifié réunissant des entreprises et des initiatives à impact social dans des domaines complémentaires.",
    overviewTitle: "Présentation du groupe",
    overview: [
      "Le périmètre initial du groupe identifie trois entités : AKOK Immobilier & Investissement pour l'immobilier et le développement de projets, AKOK Sécurité pour les services de sécurité et de gardiennage, et la Love and Justice Foundation pour l'accompagnement social des personnes incarcérées.",
      "La plateforme mère présente le groupe, explique ses domaines d'activité et oriente les visiteurs vers l'entité capable de répondre à leur demande. Chaque entité conserve son identité, ses contenus et son canal de contact.",
    ],
    confirmedTitle: "Ce que ce site peut affirmer aujourd'hui",
    confirmed: [
      "Le groupe présente trois entités dans l'immobilier, la sécurité et l'accompagnement social.",
      "AKOK Immobilier & Investissement travaille sur le développement de projets immobiliers et les services aux particuliers.",
      "AKOK Sécurité fournit des services de sécurité et de gardiennage.",
      "La Love and Justice Foundation accompagne les personnes incarcérées par une assistance juridique, médicale, psychologique et matérielle.",
      "Le positionnement annoncé du groupe repose sur des opérations responsables, des solutions concrètes et un développement durable.",
      "Un numéro WhatsApp et téléphone public est publié sur la page de contact et dans le pied de page.",
    ],
    valuesTitle: "Vision et valeurs",
    valuesLead:
      "Les principes suivants sont proposés par l'équipe de développement et attendent une validation formelle du groupe.",
    pendingTitle: "Encore à confirmer avec AKOK GROUP",
    pending: [
      "Dénomination légale officielle, forme juridique et informations d'immatriculation",
      "Siège social enregistré et adresse postale",
      "Date de création, dirigeants et représentants habilités",
      "Adresses électroniques officielles et liens vers les comptes sociaux",
      "Relation juridique entre l'organisation mère et chaque entité",
    ],
    disclaimer:
      "Cette page omet volontairement les informations d'entreprise non confirmées. Elle ne constitue pas une déclaration légale ou d'immatriculation.",
  },
  entityLabels: {
    servicesTitle: "Services et périmètre",
    servicesLead: "Ce que l'entité présente publiquement aujourd'hui.",
    focusTitle: "Axes d'intervention",
    aboutTitle: "À propos de l'entité",
    pendingTitle: "En attente de confirmation",
    initiativeTitle: "Initiative stratégique",
    supportTitle: "Soutien et partenariat",
    contactTitle: "Contacter cette entité",
    contactBody:
      "Les demandes sont orientées vers l'entité via le formulaire de contact du groupe ou l'adresse ci-dessous.",
    provisionalAddress: "Adresse provisoire",
  },
  contact: {
    eyebrow: "Contact",
    title: "Contacter AKOK GROUP",
    lead: "Choisissez l'objet de votre demande afin qu'elle parvienne à la bonne entité.",
    formTitle: "Envoyer une demande",
    formLead:
      "Les champs marqués d'un astérisque sont obligatoires. Votre message sert uniquement à répondre à votre demande.",
    fields: {
      name: "Nom complet",
      email: "Adresse électronique",
      phone: "Téléphone (facultatif)",
      category: "Objet",
      message: "Message",
      consent:
        "J'accepte que mes coordonnées soient utilisées pour répondre à cette demande.",
    },
    placeholders: {
      name: "ex. Amina Nkemayang",
      email: "vous@exemple.com",
      phone: "+237 …",
      message: "Décrivez votre projet ou votre demande en quelques lignes.",
    },
    categoryPlaceholder: "Sélectionnez un objet",
    errors: {
      name: "Indiquez votre nom.",
      email: "Indiquez une adresse électronique valide.",
      message: "Décrivez votre demande en au moins 20 caractères.",
      consent: "Confirmez que nous pouvons utiliser vos coordonnées pour vous répondre.",
      category: "Sélectionnez un objet.",
      delivery:
        "Le message n'a pas pu être envoyé. Votre texte a été conservé ; réessayez ou écrivez directement à l'entité.",
      network:
        "Le message n'a pas pu être envoyé. Vérifiez votre connexion et réessayez.",
    },
    success: "Merci. Votre message a été préparé pour l'entité sélectionnée.",
    successEndpoint: "Merci. Votre message a été envoyé à l'entité sélectionnée.",
    mailtoHint:
      "Aucun service de formulaire n'est configuré sur ce déploiement : votre application de messagerie va s'ouvrir avec le message prêt à être envoyé.",
    endpointHint:
      "Votre message est transmis via le service de formulaire configuré par le groupe.",
    privacyPrefix: "Traitement de vos données :",
    privacyLink: "politique de confidentialité",
    provisionalNotice:
      "Les adresses publiées sont provisoires. Confirmez les boîtes officielles de chaque entité avec AKOK GROUP avant la mise en ligne.",
    phoneLabel: "WhatsApp / Téléphone",
    phoneBody:
      "Joignez le groupe directement à ce numéro. Pour une demande écrite, le formulaire oriente votre message vers la bonne entité.",
    asideTitle: "Contacts directs",
    asideBody:
      "Chaque entité dispose aussi d'une adresse provisoire, qui sera remplacée par la boîte officielle après confirmation.",
    responseNote:
      "Les demandes sont traitées par l'entité concernée. Les délais de réponse dépendent de sa capacité actuelle.",
    submitLabel: "Envoyer le message",
    sendingLabel: "Envoi…",
  },
  legal: {
    pendingMarker:
      "Mention provisoire — à relire et à confirmer par AKOK GROUP.",
    updatedLabel: "Version",
    privacy: {
      eyebrow: "Confidentialité",
      title: "Politique de confidentialité",
      lead: "Cette politique explique ce que ce site collecte lorsque vous utilisez le formulaire de contact, pourquoi, et comment en demander la suppression.",
      sections: [
        {
          heading: "Données collectées",
          body: "Le formulaire de contact collecte votre nom, votre adresse électronique, un numéro de téléphone facultatif, l'objet de votre demande, votre message et votre consentement. Aucune autre donnée personnelle n'est demandée.",
        },
        {
          heading: "Finalité",
          body: "Vos coordonnées servent uniquement à répondre à votre demande et à l'orienter vers l'entité concernée. Elles ne sont ni vendues ni utilisées à des fins publicitaires.",
        },
        {
          heading: "Acheminement du message",
          body: "Lorsque le site est configuré avec un service de formulaire, le message est transmis à ce prestataire puis à l'entité sélectionnée. Sinon, votre application de messagerie s'ouvre avec un message prérempli que vous choisissez d'envoyer.",
        },
        {
          heading: "Mesure d'audience et cookies",
          body: "Ce site n'installe par défaut aucun script de mesure d'audience ni cookie publicitaire. Il ne stocke aucun identifiant de suivi. Si une mesure d'audience respectueuse de la vie privée est ajoutée, cette politique sera mise à jour avant son activation.",
        },
        {
          heading: "Conservation et suppression",
          body: "Les échanges liés aux demandes sont conservés le temps nécessaire au traitement de la demande et de son suivi. Vous pouvez demander la suppression de vos coordonnées en écrivant à l'adresse de contact du groupe ; la demande sera traitée par l'entité concernée.",
        },
        {
          heading: "Informations sensibles",
          body: "N'indiquez pas dans le formulaire de données juridiques, médicales ou psychologiques concernant un tiers. La fondation traite les situations sensibles uniquement par des canaux directs et consentis.",
        },
      ],
      contactHeading: "Demandes de suppression",
      contactBody:
        "Envoyez les demandes de suppression à l'adresse de contact du groupe indiquée sur la page de contact.",
    },
    legal: {
      eyebrow: "Mentions légales",
      title: "Mentions légales",
      lead: "Cette page identifie l'éditeur du site ainsi que les éléments encore à confirmer avant publication.",
      sections: [
        {
          heading: "Éditeur",
          body: "Le site est publié pour le compte d'AKOK GROUP. La dénomination légale officielle, la forme juridique et les informations d'immatriculation de l'organisation mère sont en attente de confirmation.",
        },
        {
          heading: "Siège social",
          body: "Aucun siège social ni adresse postale n'est publié tant qu'AKOK GROUP ne l'a pas confirmé. Les adresses affichées ailleurs sur ce site sont provisoires et ne doivent pas être considérées comme officielles.",
        },
        {
          heading: "Entités",
          body: "AKOK Immobilier & Investissement, AKOK Sécurité et la Love and Justice Foundation sont présentées comme des entités du groupe. Leur statut juridique individuel et leur relation avec l'organisation mère sont en attente de confirmation.",
        },
        {
          heading: "Propriété intellectuelle",
          body: "Les textes, la mise en page et les éléments graphiques de ce site appartiennent à AKOK GROUP ou sont utilisés avec autorisation. Les noms et logos des entités restent la propriété de leurs détenteurs respectifs.",
        },
        {
          heading: "Responsabilité",
          body: "Les descriptions de projets distinguent les propositions des faits confirmés. Aucune mention de ce site ne constitue une offre contractuelle, une approbation, une licence ou une garantie de résultat.",
        },
        {
          heading: "Hébergement",
          body: "Le site est conçu pour un hébergement statique sur GitHub Pages. Le prestataire d'hébergement de production sera indiqué ici une fois le déploiement confirmé.",
        },
      ],
      contactHeading: "Questions sur ces mentions",
      contactBody:
        "Écrivez à l'adresse de contact du groupe indiquée sur la page de contact.",
    },
  },
  footer: {
    tagline:
      "Développement immobilier, services de sécurité et initiatives à impact social sous une même identité de groupe.",
    groupHeading: "Groupe",
    entitiesHeading: "Entités",
    legalHeading: "Informations légales",
    contactHeading: "Contact",
    rights: "Tous droits réservés.",
    languageHeading: "Langue",
    statusNote:
      "Première version publique. Les informations d'entreprise et juridiques marquées comme en attente doivent encore être confirmées par le client.",
  },
  notFound: {
    eyebrow: "404",
    title: "Cette page n'existe pas",
    body: "L'adresse est peut-être incorrecte, ou la page n'est pas encore publiée.",
  },
};
