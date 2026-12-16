import {
  mdiChip,
  mdiClipboardListOutline,
  mdiCodeBlockBraces,
  mdiCog,
  mdiEmoticonHappyOutline,
  mdiFastForward,
  mdiGamepadVariant,
  mdiHandshake,
  mdiRobot,
} from "@mdi/js";
import imageDessintey from "@/images/project-dessintey.jpg";
import imageGamebuino from "@/images/project-gamebuino.jpg";
import imageGrapp from "@/images/project-grapp.jpg";
import imageOptimizNetwork from "@/images/project-optimiz-network.jpg";
import imageScree from "@/images/project-scree.jpg";

import imageVisioshape from "@/images/project-visioshape.jpg";

interface TranslationListItem {
  title: string;
  subtitle: string;
  link: string;
  linkText: string;
  image: ImageMetadata;
  icon: string;
}

interface TranslationList {
  [key: string]: {
    [key: string]: Partial<TranslationListItem>[];
  };
}

////////////////////////////////////////////////////////////////////////////////

export const translationsLists: TranslationList = {
  en: {
    "home.projects.list": [
      {
        title: "Gamebuino",
        subtitle: "An open-source game console to learn programming",
        image: imageGamebuino,
      },
      {
        title: "Dessintey",
        subtitle:
          "A medical rehabilitation device for stroke or head trauma recovery",
        image: imageDessintey,
      },
      {
        title: "Scree",
        subtitle:
          "A roguelike game for stress relief with a custom engine in C++",
        image: imageScree,
      },
      {
        title: "Visioshape",
        subtitle: "A new industrial process for robotic laser micro-texturing",
        image: imageVisioshape,
      },
      {
        title: "Optimiz Network",
        subtitle: "An IoT platform to optimize building consumption",
        image: imageOptimizNetwork,
      },
      {
        title: "GR.APP",
        subtitle: "A web app for group orders to increase purchasing power",
        image: imageGrapp,
      },
    ],
    "home.skills.list": [
      {
        title: "Software",
        subtitle: "Web apps, firmware, cloud infrastructure",
        icon: mdiCodeBlockBraces,
      },
      {
        title: "Electronics",
        subtitle: "Printed circuits and embedded electronics",
        icon: mdiChip,
      },
      {
        title: "Mechanics",
        subtitle: "A durable and user-friendly product",
        icon: mdiCog,
      },
      {
        title: "Science",
        subtitle: "AI, data science, 2D/3D vision, robotics",
        icon: mdiRobot,
      },
      {
        title: "Video Games",
        subtitle:
          "Real-time experiences: 2D/3D, virtual reality, videomapping, multiplayer",
        icon: mdiGamepadVariant,
      },
      {
        title: "Project Management",
        subtitle:
          "Continuous delivery to stay close to market reality and user needs",
        icon: mdiClipboardListOutline,
      },
    ],
    "home.steps.list": [
      {
        title: "Proof of Concept",
        subtitle:
          "To iteratively test the market, technical feasibility, and usability",
      },
      {
        title: "Development",
        subtitle: "Designing your product from A to Z",
      },
      {
        title: "Industrialization and Eco-design",
        subtitle: "At all stages of the project",
      },
    ],
    "home.reassurance.list": [
      {
        icon: mdiEmoticonHappyOutline,
        title: "Guaranteed Satisfaction",
        subtitle: "Continuous delivery and no overcommitment",
      },
      {
        icon: mdiFastForward,
        title: "Rapid Adaptation",
        subtitle: "Change course with agile and lean methods",
      },
      {
        icon: mdiHandshake,
        title: "Transparency",
        subtitle: "Partner-to-partner communication",
      },
    ],
  },
  //////////////////////////////////////////////////////////////////////////////
  fr: {
    "home.projects.list": [
      {
        title: "Gamebuino",
        subtitle: "Une console de jeu open-source pour apprendre à programmer",
        image: imageGamebuino,
      },
      {
        title: "Dessintey",
        subtitle:
          "Un dispositif médical de rééducation suite à un AVC ou trauma crânien",
        image: imageDessintey,
      },
      {
        title: "Scree",
        subtitle: "Un jeu roguelike pour se défouler avec moteur custom en C++",
        image: imageScree,
      },
      {
        title: "Visioshape",
        subtitle:
          "Un nouveau process industriel de micro texturation laser robotisé",
        image: imageVisioshape,
      },
      {
        title: "Optimiz Network",
        subtitle:
          "Une plateforme IoT pour optimiser la consommation des bâtiments",
        image: imageOptimizNetwork,
      },
      {
        title: "GR.APP",
        subtitle:
          "Une web app de commande groupée pour gagner en pouvoir d'achat",
        image: imageGrapp,
      },
    ],
    "home.skills.list": [
      {
        title: "Logiciel",
        subtitle: "Web app, firmware, infrastructure cloud",
        icon: mdiCodeBlockBraces,
      },
      {
        title: "Electronique",
        subtitle: "Circuits imprimés et électronique embarquée",
        icon: mdiChip,
      },
      {
        title: "Mécanique",
        subtitle: "Un produit durable et agréable à utiliser",
        icon: mdiCog,
      },
      {
        title: "Science",
        subtitle: "IA, data science, vision 2D/3D, robotique",
        icon: mdiRobot,
      },
      {
        title: "Jeux vidéo",
        subtitle:
          "Expériences temps réel : 2D/3D, réalité virtuelle, vidéomapping, multijoueur",
        icon: mdiGamepadVariant,
      },
      {
        title: "Gestion de projet",
        subtitle:
          "Livraison continue pour rester au plus près de la réalité du marché et des utilisateurs",
        icon: mdiClipboardListOutline,
      },
    ],
    "home.steps.list": [
      {
        title: "Preuve de concept",
        subtitle:
          "Pour tester itérativement le marché, la faisabilité technique et l'utilisabilité",
      },
      {
        title: "Développement",
        subtitle: "La conception de votre produit de A à Z",
      },
      {
        title: "Industrialisation et écoconception",
        subtitle: "À toutes les étapes du projet",
      },
    ],
    "home.reassurance.list": [
      {
        icon: mdiEmoticonHappyOutline,
        title: "Satisfaction garantie",
        subtitle: "Livraison continue et pas de sur-engagement",
      },
      {
        icon: mdiFastForward,
        title: "Adaptation rapide",
        subtitle: "Changez de trajectoire grâce aux méthodes agile et lean",
      },
      {
        icon: mdiHandshake,
        title: "En toute transparence",
        subtitle: "Communiquez de partenaire à partenaire",
      },
    ],
  },
};
