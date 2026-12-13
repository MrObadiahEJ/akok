import type { EntityId } from "@/content/site";
import type { Localized, LocalizedList } from "@/content/entities";

export type Initiative = {
  label: Localized;
  title: Localized;
  body: Localized;
  points: LocalizedList;
};

export type EntityPage = {
  eyebrow: Localized;
  lead: Localized;
  about: LocalizedList;
  services: LocalizedList;
  initiative?: Initiative;
  support?: { title: Localized; body: Localized };
  pending: LocalizedList;
};

export const entityPages: Record<EntityId, EntityPage> = {
  immobilier: {
    eyebrow: {
      en: "AKOK GROUP · Immobilier & Investissement",
      fr: "AKOK GROUP · Immobilier & Investissement",
    },
    lead: {
      en: "AKOK Immobilier & Investissement develops property projects and supports private clients from the first enquiry through project coordination.",
      fr: "AKOK Immobilier & Investissement développe des projets immobiliers et accompagne les particuliers, de la première demande à la coordination du projet.",
    },
    about: {
      en: [
        "The entity works on real estate development, property and housing projects, and services for individual clients. Its public role is to present projects, coordinate their promotion and answer enquiries from prospective clients and partners.",
        "Where a project is described as planned, proposed or under approval, that status is stated explicitly. Completed references will be published only when the client authorises them.",
      ],
      fr: [
        "L'entité travaille sur le développement immobilier, les projets de biens et de logements, ainsi que les services aux particuliers. Son rôle public consiste à présenter les projets, à coordonner leur communication et à répondre aux demandes des clients potentiels et des partenaires.",
        "Lorsqu'un projet est décrit comme planifié, proposé ou en cours d'approbation, ce statut est indiqué explicitement. Les références de projets achevés ne seront publiées qu'avec l'autorisation du client.",
      ],
    },
    services: {
      en: [
        "Real estate development",
        "Property and housing projects",
        "Construction project presentation and coordination",
        "Real estate services for private individuals",
        "Project consultation and client enquiries",
        "Investment-related project presentation, within the confirmed scope of activity",
      ],
      fr: [
        "Développement immobilier",
        "Projets de biens et de logements",
        "Présentation et coordination de projets de construction",
        "Services immobiliers aux particuliers",
        "Conseil de projet et demandes clients",
        "Présentation de projets d'investissement, dans le périmètre d'activité confirmé",
      ],
    },
    initiative: {
      label: { en: "Housing initiative", fr: "Initiative logement" },
      title: {
        en: "100,000 homes across Cameroon",
        fr: "100 000 logements à travers le Cameroun",
      },
      body: {
        en: "The client describes an initiative to build 100,000 housing units across Cameroon, with the first five units planned in the Municipality of Soa.",
        fr: "Le client décrit une initiative visant à construire 100 000 logements à travers le Cameroun, dont les cinq premiers sont prévus dans la commune de Soa.",
      },
      points: {
        en: [
          "The 100,000-unit target is a stated objective, not an approved programme.",
          "The first five units are described as planned in Soa.",
          "Partners, authorisations, budget and schedule remain to be confirmed.",
        ],
        fr: [
          "L'objectif de 100 000 logements est une ambition annoncée, et non un programme approuvé.",
          "Les cinq premiers logements sont décrits comme prévus à Soa.",
          "Les partenaires, autorisations, budgets et calendrier restent à confirmer.",
        ],
      },
    },
    pending: {
      en: [
        "Official company description and confirmed service catalogue",
        "Official name and status of the housing initiative",
        "Status of the first five units planned in Soa",
        "Authorised plans, visuals, budgets and schedule",
        "Completed and ongoing project references",
      ],
      fr: [
        "Description officielle de l'entreprise et catalogue de services confirmé",
        "Nom officiel et statut de l'initiative logement",
        "Statut des cinq premiers logements prévus à Soa",
        "Plans, visuels, budgets et calendrier autorisés",
        "Références de projets achevés et en cours",
      ],
    },
  },
  securite: {
    eyebrow: {
      en: "AKOK GROUP · Sécurité",
      fr: "AKOK GROUP · Sécurité",
    },
    lead: {
      en: "AKOK Sécurité provides security and guarding services and answers service and quotation enquiries directly.",
      fr: "AKOK Sécurité fournit des services de sécurité et de gardiennage et répond directement aux demandes de service et de devis.",
    },
    about: {
      en: [
        "The entity's public presentation focuses on what it can confirm today: security and guarding activity, a clear contact channel and a quotation process for businesses and individuals.",
        "This site does not advertise specialised capabilities, certifications, licences or operational guarantees until the company provides evidence and authorises publication. The detailed service catalogue is being finalised with the client.",
      ],
      fr: [
        "La présentation publique de l'entité se limite à ce qu'elle peut confirmer aujourd'hui : une activité de sécurité et de gardiennage, un canal de contact clair et un processus de devis pour les entreprises et les particuliers.",
        "Ce site ne fait état d'aucune capacité spécialisée, certification, licence ou garantie opérationnelle tant que l'entreprise n'a pas fourni de justificatifs et autorisé leur publication. Le catalogue détaillé des services est en cours de finalisation avec le client.",
      ],
    },
    services: {
      en: [
        "Security and guarding services",
        "Presentation of available services on request",
        "Information for business and individual clients",
        "Service enquiries and quotation requests",
        "Company information and direct contact channels",
      ],
      fr: [
        "Services de sécurité et de gardiennage",
        "Présentation des services disponibles sur demande",
        "Information des entreprises et des particuliers",
        "Demandes de service et de devis",
        "Informations sur l'entreprise et canaux de contact directs",
      ],
    },
    pending: {
      en: [
        "Official company description and confirmed service catalogue",
        "Licences, authorisations and certifications, if applicable",
        "Authorised photographs and operational references",
        "Quotation-request contact details",
        "Recruitment information, if applicable",
      ],
      fr: [
        "Description officielle de l'entreprise et catalogue de services confirmé",
        "Licences, autorisations et certifications, le cas échéant",
        "Photographies et références opérationnelles autorisées",
        "Coordonnées pour les demandes de devis",
        "Informations de recrutement, le cas échéant",
      ],
    },
  },
  foundation: {
    eyebrow: {
      en: "AKOK GROUP · Love and Justice Foundation",
      fr: "AKOK GROUP · Love and Justice Foundation",
    },
    lead: {
      en: "The Love and Justice Foundation accompanies people held in prison through legal, medical, psychological and material support.",
      fr: "La Love and Justice Foundation accompagne les personnes incarcérées par une assistance juridique, médicale, psychologique et matérielle.",
    },
    about: {
      en: [
        "The foundation is the group's social-impact entity. Its work centres on accompanying incarcerated people and their access to legal guidance, health support, psychological accompaniment and essential material assistance.",
        "Support is described according to the foundation's actual capacity, authorisations and partnerships. Identifiable beneficiary information is never published without valid authorisation, and consent is obtained before using photographs, testimonials or personal stories.",
      ],
      fr: [
        "La fondation est l'entité à impact social du groupe. Son action porte sur l'accompagnement des personnes incarcérées et sur leur accès à un accompagnement juridique, à un soutien sanitaire, à un accompagnement psychologique et à une assistance matérielle essentielle.",
        "L'accompagnement est décrit selon la capacité réelle de la fondation, ses autorisations et ses partenariats. Aucune information permettant d'identifier un bénéficiaire n'est publiée sans autorisation valide, et un consentement est recueilli avant tout usage de photographies, de témoignages ou de récits personnels.",
      ],
    },
    services: {
      en: [
        "Legal assistance — guidance, orientation and connection with qualified legal services",
        "Medical support coordinated with qualified providers",
        "Psychological accompaniment and referral to qualified professionals",
        "Material and humanitarian assistance: food, essential goods and other assessed needs",
      ],
      fr: [
        "Assistance juridique — conseil, orientation et mise en relation avec des services juridiques qualifiés",
        "Soutien médical coordonné avec des prestataires qualifiés",
        "Accompagnement psychologique et orientation vers des professionnels qualifiés",
        "Assistance matérielle et humanitaire : alimentation, biens essentiels et autres besoins évalués",
      ],
    },
    initiative: {
      label: {
        en: "Agricultural initiative",
        fr: "Initiative agricole",
      },
      title: {
        en: "A granary for prisons",
        fr: "Un grenier pour les prisons",
      },
      body: {
        en: "The foundation is developing an agricultural supply initiative intended to improve food support for incarcerated people, with voluntary participation under institutional authorisation.",
        fr: "La fondation développe une initiative d'approvisionnement agricole destinée à améliorer l'appui alimentaire aux personnes incarcérées, avec une participation volontaire et sous autorisation institutionnelle.",
      },
      points: {
        en: [
          "Agricultural production intended to contribute to prison food support.",
          "Participation by incarcerated people only where the law, institutions and consent allow it.",
          "Operating model, funding, distribution and reporting are still being designed.",
        ],
        fr: [
          "Une production agricole destinée à contribuer à l'alimentation en milieu carcéral.",
          "Une participation des personnes incarcérées uniquement dans le respect de la loi, des institutions et du consentement.",
          "Le modèle opérationnel, le financement, la distribution et le reporting sont encore en cours de conception.",
        ],
      },
    },
    support: {
      title: {
        en: "Support and partnership",
        fr: "Soutien et partenariat",
      },
      body: {
        en: "The foundation is preparing a participatory funding approach for its agricultural initiative. Online payment collection will only be activated once its legal status, authorised fundraising arrangements, payment provider and accountability process are confirmed. Until then, partnership and support enquiries are handled directly.",
        fr: "La fondation prépare une démarche de financement participatif pour son initiative agricole. La collecte de paiements en ligne ne sera activée qu'après confirmation de son statut juridique, des modalités de collecte autorisées, du prestataire de paiement et du processus de redevabilité. En attendant, les demandes de partenariat et de soutien sont traitées directement.",
      },
    },
    pending: {
      en: [
        "Official foundation description and legal status",
        "Confirmed intervention areas and capacity",
        "Authorised photographs and communication materials",
        "Existing partners and institutional authorisations",
        "Agricultural initiative's official name and current status",
        "Funding model, accountability arrangements and approved contact details",
      ],
      fr: [
        "Description officielle de la fondation et statut juridique",
        "Domaines d'intervention et capacité confirmés",
        "Photographies et supports de communication autorisés",
        "Partenaires existants et autorisations institutionnelles",
        "Nom officiel et statut actuel de l'initiative agricole",
        "Modèle de financement, modalités de redevabilité et coordonnées approuvées",
      ],
    },
  },
};
