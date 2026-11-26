import { productionConfig } from './production-config.mjs';

export const siteConfig = {
  brandName: 'Fit3',
  defaultLocale: 'en',
  siteUrl: productionConfig.siteUrl,
  supportEmail: productionConfig.supportEmail,
  legal: {
    linksEnabled: productionConfig.legal.linksEnabled,
    privacyUrl: productionConfig.legal.privacyUrl,
    termsUrl: productionConfig.legal.termsUrl,
    contactUrl: productionConfig.supportUrl
      || (productionConfig.supportEmail ? `mailto:${productionConfig.supportEmail}` : ''),
  },
  app: {
    appStoreId: productionConfig.app.appStoreId,
    appStoreUrl: productionConfig.app.appStoreUrl,
    appArgument: productionConfig.app.appArgument,
    iosAppStoreBadgeLabel: 'Download on the App Store',
  },
  seo: {
    googleSiteVerification: 'YYHqFWPJWAujEIqzM07zQ_gR9GMZgblZ2sVeVZkh5Nw',
    ogImagePath: '/images/hero-bg.png',
    keywords: {
      en: 'fitness app, workout planner, nutrition tracker, personal trainer app, Apple Watch fitness, AI fitness coach',
      es: 'app fitness, planificador de entrenamientos, nutricion, entrenador personal, Apple Watch fitness, coach fitness con IA',
      fr: 'application fitness, programme entrainement, suivi nutrition, coach sportif, Apple Watch fitness, coach fitness IA',
      it: 'app fitness, programma allenamento, tracker nutrizione, personal trainer, Apple Watch fitness, coach fitness IA',
      de: 'fitness app, trainingsplaner, ernahrungstracker, personal trainer app, Apple Watch fitness, KI fitness coach',
      pt: 'app fitness, plano de treino, acompanhamento nutricional, personal trainer, Apple Watch fitness, coach fitness com IA',
      zh: '健身应用, 训练计划, 营养追踪, 私人教练应用, Apple Watch 健身, AI 健身教练',
    },
  },
  assets: {
    brandIconPath: '/favicon.png',
    faviconPath: '/favicon.png',
    appleTouchIconPath: '/apple-touch-icon.png',
  },
};

// Only figures verified in the app source (FitCoach/Utilities/exercises.json:
// 1,500 ExerciseDB exercises, 372 of them bodyweight-only; 5 FitnessGoal cases).
const sharedStats = [
  { value: 1500, suffix: '', label: { en: 'Exercises', es: 'Ejercicios', fr: 'Exercices', it: 'Esercizi', de: 'Übungen', pt: 'Exercícios', zh: '动作' } },
  { value: 372, suffix: '', label: { en: 'No-equipment exercises', es: 'Ejercicios sin material', fr: 'Exercices sans matériel', it: 'Esercizi senza attrezzi', de: 'Übungen ohne Geräte', pt: 'Exercícios sem equipamento', zh: '无器械动作' } },
  { value: 5, suffix: '', label: { en: 'Fitness goals', es: 'Objetivos de fitness', fr: 'Objectifs fitness', it: 'Obiettivi fitness', de: 'Fitnessziele', pt: 'Objetivos de fitness', zh: '健身目标' } },
];

const sharedScreenshots = {
  workout: '/images/screenshot-workout-tracker.jpg',
  planner: '/images/screenshot-planner.jpg',
  nutrition: '/images/screenshot-nutrition.png',
  goals: '/images/screenshot-goals.jpg',
};

export const locales = {
  en: {
    code: 'en',
    localeTag: 'en_US',
    lang: 'en',
    path: '/',
    label: 'English',
    nativeLabel: 'English',
    dir: 'ltr',
    title: 'AI Workout Planner & Meal Tracker App | Fit3',
    description:
      'Fit3 is your all-in-one personal fitness coach with AI workout plans, nutrition tracking, progress analytics, and Apple Watch integration.',
    nav: {
      features: 'Features',
      howItWorks: 'How It Works',
      benefits: 'Benefits',
      download: 'Download Free',
      languageLabel: 'Language',
      mainLabel: 'Main navigation',
      menuLabel: 'Toggle menu',
    },
    hero: {
      badge: 'For iPhone and Apple Watch',
      titleTop: 'AI Workout Planner',
      titleAccent: '& Meal Tracker',
      subtitle:
        'Personalized workout programs, intelligent nutrition tracking, and real-time progress analytics tailored to your body, goals, and equipment.',
      cta: 'Download on App Store',
    },
    sections: {
      featuresTag: 'Features',
      featuresTitle: 'Everything You Need to',
      featuresAccent: 'Transform',
      featuresSubtitle: 'Four powerful modules working together to build your best body.',
      howTag: 'How It Works',
      howTitle: 'Start in',
      howAccent: '3 Simple Steps',
      howSubtitle: 'From download to your first workout in minutes.',
      benefitsTag: 'Why Fit3',
      benefitsTitle: 'Built for',
      benefitsAccent: 'Real Results',
      benefitsSubtitle: 'Every feature is designed to remove guesswork from your fitness journey.',
      ctaTitle: 'Ready to Transform Your Body?',
      ctaSubtitle:
        "Tell Fit3 your goal, experience, and equipment, and get a personalized workout and nutrition plan. Free to download.",
      ctaNote: 'Free download • Optional subscription',
    },
    features: [
      {
        icon: '🏋️',
        title: 'Workout Tracker',
        description:
          'Real-time session tracking with exercise demos, set and rep logging, tempo control, and rest timers.',
        image: sharedScreenshots.workout,
        alt: 'Fit3 workout tracker showing sets, reps, and weight logging',
      },
      {
        icon: '📋',
        title: 'Workout Planner',
        description:
          'Personalized multi-week programs tailored to your goals, experience, and available equipment.',
        image: sharedScreenshots.planner,
        alt: 'Fit3 workout planner showing a personalized weekly training program',
      },
      {
        icon: '🥗',
        title: 'Nutrition Tracker',
        description:
          'Daily meal planning with calorie and macro tracking for each ingredient, all aligned with your goals.',
        image: sharedScreenshots.nutrition,
        alt: 'Fit3 nutrition tracker showing meal plans and calorie tracking',
      },
      {
        icon: '🎯',
        title: 'Goal Tracking',
        description:
          'Track body composition, strength gains, and long-term progress with clear weekly insights.',
        image: sharedScreenshots.goals,
        alt: 'Fit3 goal tracking screen showing body transformation progress',
      },
    ],
    steps: [
      {
        number: '01',
        icon: '🎯',
        title: 'Set Your Goals',
        description:
          'Tell Fit3 about your goals, body profile, experience, and equipment so the plan starts from your reality.',
      },
      {
        number: '02',
        icon: '⚡',
        title: 'Get Your Plan',
        description:
          'Receive a personalized workout program and nutrition plan calibrated to your body and lifestyle.',
      },
      {
        number: '03',
        icon: '📈',
        title: 'Track & Transform',
        description:
          'Log workouts and meals, then watch your progress through analytics, streaks, and performance trends.',
      },
    ],
    benefits: [
      ['🤖', 'AI Personalization', 'Plans adapt to your body type, goals, equipment, and experience level.'],
      ['🎬', 'Exercise Demos', 'Animated demonstrations and step-by-step guidance for every exercise.'],
      ['🍎', 'Smart Nutrition', 'Meal planning with calories and macros based on your dietary preferences.'],
      ['⌚', 'Apple Watch', 'Track workouts from your wrist with heart rate, calories, and live training data.'],
      ['📊', 'Progress Analytics', 'Charts for strength, body metrics, streaks, and training consistency.'],
      ['❤️', 'HealthKit Sync', 'Keep your fitness data aligned across iPhone, Apple Watch, and Apple Health.'],
    ],
    footer: {
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      contact: 'Contact',
      about: 'About Fit3',
      calculator: 'Macro calculator',
      guide: 'Home workout plan',
      resourcesLabel: 'Resources',
      copyright: '© 2026 Fit3. All rights reserved.',
    },
    schema: {
      appCategory: 'HealthApplication',
      operatingSystem: 'iOS, watchOS',
    },
  },
  es: {
    code: 'es',
    localeTag: 'es_ES',
    lang: 'es',
    path: '/es/',
    label: 'Spanish',
    nativeLabel: 'Español',
    dir: 'ltr',
    title: 'Planificador de entrenamientos y nutrición con IA | Fit3',
    description:
      'Fit3 reúne planes de entrenamiento con IA, seguimiento nutricional, análisis de progreso y Apple Watch para ayudarte a alcanzar tus objetivos.',
    nav: {
      features: 'Funciones',
      howItWorks: 'Cómo funciona',
      benefits: 'Ventajas',
      download: 'Descargar gratis',
      languageLabel: 'Idioma',
      mainLabel: 'Navegación principal',
      menuLabel: 'Abrir o cerrar el menú',
    },
    hero: {
      badge: 'Para iPhone y Apple Watch',
      titleTop: 'Planifica entrenamientos',
      titleAccent: 'y controla tu nutrición',
      subtitle:
        'Programas de entrenamiento personalizados, seguimiento nutricional inteligente y analítica en tiempo real adaptados a tu cuerpo, metas y equipo.',
      cta: 'Descargar en App Store',
    },
    sections: {
      featuresTag: 'Funciones',
      featuresTitle: 'Todo lo que necesitas para',
      featuresAccent: 'transformarte',
      featuresSubtitle: 'Cuatro módulos potentes trabajando juntos para ayudarte a progresar.',
      howTag: 'Cómo funciona',
      howTitle: 'Empieza en',
      howAccent: '3 pasos simples',
      howSubtitle: 'Desde la descarga hasta tu primera sesión en minutos.',
      benefitsTag: 'Por qué Fit3',
      benefitsTitle: 'Diseñado para',
      benefitsAccent: 'resultados reales',
      benefitsSubtitle: 'Cada función está pensada para eliminar las dudas de tu camino fitness.',
      ctaTitle: '¿Listo para transformar tu cuerpo?',
      ctaSubtitle:
        'Cuéntale a Fit3 tu objetivo, tu experiencia y tu material, y recibe un plan de entrenamiento y nutrición personalizado. Descárgala gratis.',
      ctaNote: 'Descarga gratis • Suscripción opcional',
    },
    features: [
      {
        icon: '🏋️',
        title: 'Seguimiento de entrenos',
        description:
          'Registro en tiempo real con demostraciones, series y repeticiones, control de tempo y descansos.',
        image: sharedScreenshots.workout,
        alt: 'Pantalla de Fit3 para registrar series, repeticiones y peso',
      },
      {
        icon: '📋',
        title: 'Planificador de entrenos',
        description:
          'Programas de varias semanas adaptados a tus objetivos, experiencia y material disponible.',
        image: sharedScreenshots.planner,
        alt: 'Plan de entrenamiento semanal personalizado en Fit3',
      },
      {
        icon: '🥗',
        title: 'Seguimiento nutricional',
        description:
          'Planificación diaria de comidas con calorías y macros por ingrediente, alineada con tus metas.',
        image: sharedScreenshots.nutrition,
        alt: 'Plan de comidas y seguimiento de calorías en Fit3',
      },
      {
        icon: '🎯',
        title: 'Seguimiento de objetivos',
        description:
          'Controla composición corporal, fuerza y progreso semanal con datos fáciles de entender.',
        image: sharedScreenshots.goals,
        alt: 'Pantalla de progreso y transformación corporal en Fit3',
      },
    ],
    steps: [
      {
        number: '01',
        icon: '🎯',
        title: 'Define tus metas',
        description:
          'Cuéntale a Fit3 tus objetivos, perfil corporal, experiencia y equipo para empezar desde tu contexto real.',
      },
      {
        number: '02',
        icon: '⚡',
        title: 'Recibe tu plan',
        description:
          'Obtén un programa de entrenamiento y nutrición personalizado para tu cuerpo y tu estilo de vida.',
      },
      {
        number: '03',
        icon: '📈',
        title: 'Sigue y mejora',
        description:
          'Registra entrenos y comidas y visualiza tu avance con analítica, rachas y tendencias.',
      },
    ],
    benefits: [
      ['🤖', 'Personalización con IA', 'Los planes se adaptan a tu cuerpo, metas, equipo y experiencia.'],
      ['🎬', 'Demostraciones', 'Guías animadas y explicaciones paso a paso para cada ejercicio.'],
      ['🍎', 'Nutrición inteligente', 'Comidas con calorías y macros según tus preferencias alimentarias.'],
      ['⌚', 'Apple Watch', 'Entrena desde tu muñeca con pulso, calorías y datos en tiempo real.'],
      ['📊', 'Analítica de progreso', 'Gráficos de fuerza, medidas, rachas y constancia.'],
      ['❤️', 'Sincronización con HealthKit', 'Tus datos de salud y fitness unidos entre iPhone y Apple Watch.'],
    ],
    footer: {
      privacy: 'Política de privacidad',
      terms: 'Condiciones de uso',
      contact: 'Contacto',
      about: 'Acerca de Fit3',
      calculator: 'Calculadora de macros',
      guide: 'Rutina en casa',
      resourcesLabel: 'Recursos',
      copyright: '© 2026 Fit3. Todos los derechos reservados.',
    },
    schema: {
      appCategory: 'HealthApplication',
      operatingSystem: 'iOS, watchOS',
    },
  },
  fr: {
    code: 'fr',
    localeTag: 'fr_FR',
    lang: 'fr',
    path: '/fr/',
    label: 'French',
    nativeLabel: 'Français',
    dir: 'ltr',
    title: 'Programme de sport et suivi nutrition avec IA | Fit3',
    description:
      'Fit3 est votre coach fitness tout-en-un avec programmes IA, suivi nutritionnel, analyses de progression et intégration Apple Watch.',
    nav: {
      features: 'Fonctionnalités',
      howItWorks: 'Comment ça marche',
      benefits: 'Avantages',
      download: 'Télécharger',
      languageLabel: 'Langue',
      mainLabel: 'Navigation principale',
      menuLabel: 'Ouvrir ou fermer le menu',
    },
    hero: {
      badge: 'Pour iPhone et Apple Watch',
      titleTop: 'Programme de sport',
      titleAccent: 'et suivi nutrition',
      subtitle:
        'Des programmes personnalisés, un suivi nutritionnel intelligent et des analyses en temps réel adaptés à votre corps, vos objectifs et votre matériel.',
      cta: "Télécharger sur l'App Store",
    },
    sections: {
      featuresTag: 'Fonctionnalités',
      featuresTitle: 'Tout ce qu’il vous faut pour',
      featuresAccent: 'progresser',
      featuresSubtitle: 'Quatre modules puissants pour construire votre meilleure routine.',
      howTag: 'Comment ça marche',
      howTitle: 'Commencez en',
      howAccent: '3 étapes simples',
      howSubtitle: 'Du téléchargement à votre première séance en quelques minutes.',
      benefitsTag: 'Pourquoi Fit3',
      benefitsTitle: 'Conçu pour',
      benefitsAccent: 'des résultats concrets',
      benefitsSubtitle: 'Chaque fonctionnalité est pensée pour enlever le doute de votre progression.',
      ctaTitle: 'Prêt à transformer votre corps ?',
      ctaSubtitle:
        'Indiquez à Fit3 votre objectif, votre niveau et votre matériel, et recevez un programme d’entraînement et de nutrition personnalisé. Téléchargement gratuit.',
      ctaNote: 'Téléchargement gratuit • Abonnement facultatif',
    },
    features: [
      {
        icon: '🏋️',
        title: 'Suivi des séances',
        description:
          'Suivi en temps réel avec démos, journal des séries et répétitions, tempo et temps de repos.',
        image: sharedScreenshots.workout,
        alt: 'Suivi des exercices Fit3 avec charges, séries et répétitions',
      },
      {
        icon: '📋',
        title: 'Planification de l’entraînement',
        description:
          'Programmes sur plusieurs semaines adaptés à vos objectifs, votre niveau et votre équipement.',
        image: sharedScreenshots.planner,
        alt: 'Programme hebdomadaire personnalisé dans Fit3',
      },
      {
        icon: '🥗',
        title: 'Suivi nutritionnel',
        description:
          'Planification quotidienne des repas avec calories et macros par ingrédient.',
        image: sharedScreenshots.nutrition,
        alt: 'Suivi nutritionnel Fit3 avec repas et calories',
      },
      {
        icon: '🎯',
        title: 'Suivi des objectifs',
        description:
          'Suivez la composition corporelle, la force et les progrès à long terme avec des insights clairs.',
        image: sharedScreenshots.goals,
        alt: 'Écran de progression physique et objectifs dans Fit3',
      },
    ],
    steps: [
      {
        number: '01',
        icon: '🎯',
        title: 'Définissez vos objectifs',
        description:
          'Indiquez vos objectifs, votre profil, votre niveau et votre matériel pour partir de votre situation réelle.',
      },
      {
        number: '02',
        icon: '⚡',
        title: 'Recevez votre plan',
        description:
          'Obtenez un programme d’entraînement et de nutrition personnalisé pour votre corps et votre mode de vie.',
      },
      {
        number: '03',
        icon: '📈',
        title: 'Suivez et transformez',
        description:
          'Enregistrez vos séances et vos repas puis visualisez votre progression avec analyses et tendances.',
      },
    ],
    benefits: [
      ['🤖', 'Personnalisation IA', 'Les plans s’adaptent à votre corps, vos objectifs, votre matériel et votre niveau.'],
      ['🎬', 'Démos d’exercices', 'Animations et explications pas à pas pour chaque mouvement.'],
      ['🍎', 'Nutrition intelligente', 'Repas, calories et macros selon vos préférences alimentaires.'],
      ['⌚', 'Apple Watch', 'Suivez vos entraînements au poignet avec fréquence cardiaque et calories.'],
      ['📊', 'Analyses de progression', 'Graphiques pour la force, les mesures, les séries et la régularité.'],
      ['❤️', 'Synchronisation HealthKit', 'Vos données fitness réunies entre iPhone, Apple Watch et Apple Health.'],
    ],
    footer: {
      privacy: 'Confidentialité',
      terms: 'Conditions d’utilisation',
      contact: 'Contact',
      about: 'À propos de Fit3 (EN)',
      calculator: 'Calculateur de macros (EN)',
      guide: 'Entraînement à la maison (EN)',
      resourcesLabel: 'Ressources',
      copyright: '© 2026 Fit3. Tous droits réservés.',
    },
    schema: {
      appCategory: 'HealthApplication',
      operatingSystem: 'iOS, watchOS',
    },
  },
  it: {
    code: 'it',
    localeTag: 'it_IT',
    lang: 'it',
    path: '/it/',
    label: 'Italian',
    nativeLabel: 'Italiano',
    dir: 'ltr',
    title: 'Piano di allenamento e dieta con IA | Fit3',
    description:
      'Fit3 è il tuo fitness coach all-in-one con programmi IA, tracking nutrizionale, analisi dei progressi e integrazione Apple Watch.',
    nav: {
      features: 'Funzioni',
      howItWorks: 'Come funziona',
      benefits: 'Vantaggi',
      download: 'Scarica gratis',
      languageLabel: 'Lingua',
      mainLabel: 'Navigazione principale',
      menuLabel: 'Apri o chiudi il menu',
    },
    hero: {
      badge: 'Per iPhone e Apple Watch',
      titleTop: 'Piano di allenamento',
      titleAccent: 'e nutrizione',
      subtitle:
        'Programmi di allenamento personalizzati, tracking nutrizionale intelligente e analisi in tempo reale adattati al tuo corpo, ai tuoi obiettivi e alla tua attrezzatura.',
      cta: 'Scarica su App Store',
    },
    sections: {
      featuresTag: 'Funzioni',
      featuresTitle: 'Tutto ciò che ti serve per',
      featuresAccent: 'migliorare',
      featuresSubtitle: 'Quattro moduli potenti che lavorano insieme per costruire il tuo percorso.',
      howTag: 'Come funziona',
      howTitle: 'Inizia in',
      howAccent: '3 semplici passi',
      howSubtitle: 'Dal download al primo allenamento in pochi minuti.',
      benefitsTag: 'Perché Fit3',
      benefitsTitle: 'Pensato per',
      benefitsAccent: 'risultati reali',
      benefitsSubtitle: 'Ogni funzione è progettata per togliere incertezza dal tuo percorso fitness.',
      ctaTitle: 'Pronto a trasformare il tuo corpo?',
      ctaSubtitle:
        'Indica a Fit3 obiettivo, esperienza e attrezzatura e ricevi un piano di allenamento e nutrizione personalizzato. Download gratuito.',
      ctaNote: 'Download gratuito • Abbonamento facoltativo',
    },
    features: [
      {
        icon: '🏋️',
        title: 'Tracker allenamenti',
        description:
          'Monitoraggio in tempo reale con demo esercizi, serie, ripetizioni, tempo di esecuzione e recuperi.',
        image: sharedScreenshots.workout,
        alt: 'Tracker allenamenti Fit3 con serie, ripetizioni e carichi',
      },
      {
        icon: '📋',
        title: 'Pianificatore allenamenti',
        description:
          'Programmi personalizzati di più settimane in base a obiettivi, esperienza e attrezzatura.',
        image: sharedScreenshots.planner,
        alt: 'Programma settimanale personalizzato in Fit3',
      },
      {
        icon: '🥗',
        title: 'Tracker nutrizione',
        description:
          'Pianificazione giornaliera dei pasti con calorie e macro per ingrediente, in linea con i tuoi obiettivi.',
        image: sharedScreenshots.nutrition,
        alt: 'Tracking nutrizionale Fit3 con pasti e calorie',
      },
      {
        icon: '🎯',
        title: 'Obiettivi e progressi',
        description:
          'Tieni sotto controllo composizione corporea, forza e progresso nel tempo con dati chiari.',
        image: sharedScreenshots.goals,
        alt: 'Schermata progressi e trasformazione corporea in Fit3',
      },
    ],
    steps: [
      {
        number: '01',
        icon: '🎯',
        title: 'Imposta i tuoi obiettivi',
        description:
          'Racconta a Fit3 obiettivi, profilo fisico, esperienza e attrezzatura per partire dal tuo contesto reale.',
      },
      {
        number: '02',
        icon: '⚡',
        title: 'Ricevi il tuo piano',
        description:
          'Ottieni un programma di allenamento e nutrizione personalizzato sul tuo corpo e sul tuo stile di vita.',
      },
      {
        number: '03',
        icon: '📈',
        title: 'Monitora e trasforma',
        description:
          'Registra allenamenti e pasti e osserva i progressi con analisi, streak e trend.',
      },
    ],
    benefits: [
      ['🤖', 'Personalizzazione IA', 'I piani si adattano al tuo corpo, ai tuoi obiettivi, alla tua esperienza e alla tua attrezzatura.'],
      ['🎬', 'Demo esercizi', 'Animazioni e istruzioni passo passo per ogni esercizio.'],
      ['🍎', 'Nutrizione intelligente', 'Pasti, calorie e macro in base alle tue preferenze alimentari.'],
      ['⌚', 'Apple Watch', 'Monitora gli allenamenti dal polso con frequenza cardiaca e calorie.'],
      ['📊', 'Analisi dei progressi', 'Grafici su forza, metriche corporee, costanza e andamento.'],
      ['❤️', 'Sync con HealthKit', 'Dati fitness sincronizzati tra iPhone, Apple Watch e Apple Health.'],
    ],
    footer: {
      privacy: 'Privacy',
      terms: 'Termini di utilizzo',
      contact: 'Contatti',
      about: 'Informazioni su Fit3 (EN)',
      calculator: 'Calcolatore di macro (EN)',
      guide: 'Allenamento a casa (EN)',
      resourcesLabel: 'Risorse',
      copyright: '© 2026 Fit3. Tutti i diritti riservati.',
    },
    schema: {
      appCategory: 'HealthApplication',
      operatingSystem: 'iOS, watchOS',
    },
  },
  de: {
    code: 'de',
    localeTag: 'de_DE',
    lang: 'de',
    path: '/de/',
    label: 'German',
    nativeLabel: 'Deutsch',
    dir: 'ltr',
    title: 'KI-Trainingsplaner & Ernährungstracker | Fit3',
    description:
      'Fit3 ist dein All-in-one Fitness Coach mit KI-Trainingsplänen, Ernährungstracking, Fortschrittsanalysen und Apple Watch Integration.',
    nav: {
      features: 'Funktionen',
      howItWorks: 'So funktioniert es',
      benefits: 'Vorteile',
      download: 'Kostenlos laden',
      languageLabel: 'Sprache',
      mainLabel: 'Hauptnavigation',
      menuLabel: 'Menü öffnen oder schließen',
    },
    hero: {
      badge: 'Für iPhone und Apple Watch',
      titleTop: 'KI-Trainingsplaner',
      titleAccent: '& Ernährungstracker',
      subtitle:
        'Personalisierte Trainingspläne, intelligentes Ernährungstracking und Echtzeit-Analysen passend zu deinem Körper, deinen Zielen und deinem Equipment.',
      cta: 'Im App Store laden',
    },
    sections: {
      featuresTag: 'Funktionen',
      featuresTitle: 'Alles, was du brauchst, um dich zu',
      featuresAccent: 'verbessern',
      featuresSubtitle: 'Vier starke Module, die gemeinsam deinen Fortschritt aufbauen.',
      howTag: 'So funktioniert es',
      howTitle: 'Starte in',
      howAccent: '3 einfachen Schritten',
      howSubtitle: 'Vom Download bis zum ersten Workout in wenigen Minuten.',
      benefitsTag: 'Warum Fit3',
      benefitsTitle: 'Gemacht für',
      benefitsAccent: 'echte Resultate',
      benefitsSubtitle: 'Jede Funktion wurde entwickelt, um Unsicherheit aus deiner Fitnessroutine zu nehmen.',
      ctaTitle: 'Bereit, deinen Körper zu verändern?',
      ctaSubtitle:
        'Nenne Fit3 dein Ziel, dein Level und dein Equipment und erhalte einen personalisierten Trainings- und Ernährungsplan. Kostenlos herunterladen.',
      ctaNote: 'Kostenloser Download • Optionales Abo',
    },
    features: [
      {
        icon: '🏋️',
        title: 'Workout Tracker',
        description:
          'Training in Echtzeit verfolgen mit Übungen, Satz- und Wiederholungsprotokoll, Tempo und Pausenzeiten.',
        image: sharedScreenshots.workout,
        alt: 'Fit3 Workout Tracker mit Sätzen, Wiederholungen und Gewichten',
      },
      {
        icon: '📋',
        title: 'Trainingsplaner',
        description:
          'Personalisierte Mehrwochenpläne passend zu deinen Zielen, deinem Level und deinem Equipment.',
        image: sharedScreenshots.planner,
        alt: 'Personalisierter Wochenplan im Fit3 Trainingsplaner',
      },
      {
        icon: '🥗',
        title: 'Ernährungstracking',
        description:
          'Tägliche Mahlzeitenplanung mit Kalorien und Makros pro Zutat, abgestimmt auf dein Ziel.',
        image: sharedScreenshots.nutrition,
        alt: 'Fit3 Ernährungstracker mit Mahlzeiten und Kalorien',
      },
      {
        icon: '🎯',
        title: 'Ziele & Fortschritt',
        description:
          'Behalte Körperwerte, Kraftzuwachs und langfristige Entwicklung mit klaren Insights im Blick.',
        image: sharedScreenshots.goals,
        alt: 'Fit3 Ansicht für Körperveränderung und Fortschritt',
      },
    ],
    steps: [
      {
        number: '01',
        icon: '🎯',
        title: 'Setze deine Ziele',
        description:
          'Teile Fit3 deine Ziele, deinen Körperstatus, dein Level und dein Equipment mit.',
      },
      {
        number: '02',
        icon: '⚡',
        title: 'Erhalte deinen Plan',
        description:
          'Bekomme einen personalisierten Trainings- und Ernährungsplan für deinen Alltag und deinen Körper.',
      },
      {
        number: '03',
        icon: '📈',
        title: 'Tracke & verwandle dich',
        description:
          'Protokolliere Workouts und Mahlzeiten und verfolge deine Entwicklung mit Analysen und Trends.',
      },
    ],
    benefits: [
      ['🤖', 'KI-Personalisierung', 'Pläne passen sich deinem Körper, deinen Zielen, deinem Level und deinem Equipment an.'],
      ['🎬', 'Übungsdemos', 'Animierte Erklärungen und Schritt-für-Schritt-Anleitungen für jede Übung.'],
      ['🍎', 'Smarte Ernährung', 'Mahlzeiten, Kalorien und Makros passend zu deinen Ernährungsvorlieben.'],
      ['⌚', 'Apple Watch', 'Workouts direkt am Handgelenk mit Herzfrequenz, Kalorien und Live-Daten tracken.'],
      ['📊', 'Fortschrittsanalyse', 'Diagramme für Kraft, Körperwerte, Serien und Trainingskonstanz.'],
      ['❤️', 'HealthKit Sync', 'Deine Gesundheits- und Fitnessdaten bleiben über iPhone und Apple Watch synchron.'],
    ],
    footer: {
      privacy: 'Datenschutz',
      terms: 'Nutzungsbedingungen',
      contact: 'Kontakt',
      about: 'Über Fit3 (EN)',
      calculator: 'Makro-Rechner (EN)',
      guide: 'Training zu Hause (EN)',
      resourcesLabel: 'Ressourcen',
      copyright: '© 2026 Fit3. Alle Rechte vorbehalten.',
    },
    schema: {
      appCategory: 'HealthApplication',
      operatingSystem: 'iOS, watchOS',
    },
  },
  pt: {
    code: 'pt',
    localeTag: 'pt_PT',
    lang: 'pt',
    path: '/pt/',
    label: 'Portuguese',
    nativeLabel: 'Português',
    dir: 'ltr',
    title: 'Plano de treino e nutrição com IA | Fit3',
    description:
      'A Fit3 é o teu coach de fitness tudo-em-um com planos de treino por IA, acompanhamento nutricional, análise de progresso e integração com Apple Watch.',
    nav: {
      features: 'Funcionalidades',
      howItWorks: 'Cómo funciona',
      benefits: 'Vantagens',
      download: 'Descarregar grátis',
      languageLabel: 'Idioma',
      mainLabel: 'Navegação principal',
      menuLabel: 'Abrir ou fechar o menu',
    },
    hero: {
      badge: 'Para iPhone e Apple Watch',
      titleTop: 'Plano de treino',
      titleAccent: 'e nutrição com IA',
      subtitle:
        'Planos de treino personalizados, acompanhamento nutricional inteligente e análise em tempo real adaptados ao teu corpo, objetivos e equipamento.',
      cta: 'Descarregar na App Store',
    },
    sections: {
      featuresTag: 'Funcionalidades',
      featuresTitle: 'Tudo o que precisas para',
      featuresAccent: 'evoluir',
      featuresSubtitle: 'Quatro módulos poderosos a trabalhar em conjunto para melhorar o teu percurso.',
      howTag: 'Cómo funciona',
      howTitle: 'Começa em',
      howAccent: '3 passos simples',
      howSubtitle: 'Do download ao primeiro treino em poucos minutos.',
      benefitsTag: 'Porque Fit3',
      benefitsTitle: 'Criada para',
      benefitsAccent: 'resultados reais',
      benefitsSubtitle: 'Cada funcionalidade foi pensada para remover a indecisão do teu percurso fitness.',
      ctaTitle: 'Pronto para transformar o teu corpo?',
      ctaSubtitle:
        'Diz à Fit3 o teu objetivo, experiência e equipamento e recebe um plano de treino e nutrição personalizado. Descarrega grátis.',
      ctaNote: 'Descarregamento gratuito • Subscrição opcional',
    },
    features: [
      {
        icon: '🏋️',
        title: 'Registo de treinos',
        description:
          'Acompanha cada sessão em tempo real com demonstrações, séries, repetições, controlo de ritmo e descansos.',
        image: sharedScreenshots.workout,
        alt: 'Registo de treino da Fit3 com séries, repetições e carga',
      },
      {
        icon: '📋',
        title: 'Planeador de treinos',
        description:
          'Programas personalizados de várias semanas adaptados aos teus objetivos, experiência e equipamento.',
        image: sharedScreenshots.planner,
        alt: 'Plano semanal personalizado no planeador de treinos da Fit3',
      },
      {
        icon: '🥗',
        title: 'Acompanhamento nutricional',
        description:
          'Planeamento diário de refeições com calorias e macros por ingrediente, alinhado com as tuas metas.',
        image: sharedScreenshots.nutrition,
        alt: 'Acompanhamento nutricional da Fit3 com refeições e calorias',
      },
      {
        icon: '🎯',
        title: 'Objetivos e progresso',
        description:
          'Segue composição corporal, ganhos de força e evolução a longo prazo com dados claros.',
        image: sharedScreenshots.goals,
        alt: 'Ecrã de objetivos e progresso corporal na Fit3',
      },
    ],
    steps: [
      {
        number: '01',
        icon: '🎯',
        title: 'Define os teus objetivos',
        description:
          'Partilha com a Fit3 os teus objetivos, perfil corporal, experiência e equipamento para começar do teu contexto real.',
      },
      {
        number: '02',
        icon: '⚡',
        title: 'Recebe o teu plano',
        description:
          'Recebe um plano de treino e nutrição personalizado para o teu corpo e estilo de vida.',
      },
      {
        number: '03',
        icon: '📈',
        title: 'Acompanha e transforma',
        description:
          'Regista treinos e refeições e acompanha a tua evolução com análise, streaks e tendencias.',
      },
    ],
    benefits: [
      ['🤖', 'Personalização com IA', 'Os planos adaptam-se ao teu corpo, objetivos, experiência e equipamento.'],
      ['🎬', 'Demonstrações de exercícios', 'Animações e orientações passo a passo para cada exercício.'],
      ['🍎', 'Nutrição inteligente', 'Refeições, calorias e macros ajustados às tuas preferências alimentares.'],
      ['⌚', 'Apple Watch', 'Acompanha os treinos no pulso com frequência cardíaca, calorias e dados em tempo real.'],
      ['📊', 'Análise de progresso', 'Gráficos para força, métricas corporais, consistência e rendimento.'],
      ['❤️', 'Integração com HealthKit', 'Os teus dados de saúde e fitness ficam sincronizados entre iPhone e Apple Watch.'],
    ],
    footer: {
      privacy: 'Política de privacidade',
      terms: 'Termos de utilização',
      contact: 'Contacto',
      about: 'Sobre a Fit3 (EN)',
      calculator: 'Calculadora de macros (EN)',
      guide: 'Treino em casa (EN)',
      resourcesLabel: 'Recursos',
      copyright: '© 2026 Fit3. Todos os direitos reservados.',
    },
    schema: {
      appCategory: 'HealthApplication',
      operatingSystem: 'iOS, watchOS',
    },
  },
  zh: {
    code: 'zh',
    localeTag: 'zh_CN',
    lang: 'zh',
    path: '/zh/',
    label: 'Chinese',
    nativeLabel: '中文',
    dir: 'ltr',
    title: 'AI 健身计划与饮食追踪 App | Fit3',
    description:
      'Fit3 是一款一体化健身应用，提供 AI 训练计划、营养追踪、进度分析，以及 Apple Watch 集成。',
    nav: {
      features: '功能',
      howItWorks: '使用方式',
      benefits: '优势',
      download: '免费下载',
      languageLabel: '语言',
      mainLabel: '主导航',
      menuLabel: '打开或关闭菜单',
    },
    hero: {
      badge: '适用于 iPhone 和 Apple Watch',
      titleTop: 'AI 健身计划',
      titleAccent: '与饮食追踪',
      subtitle:
        '个性化训练计划、智能营养追踪和实时进度分析，根据你的身体情况、目标和器械条件进行调整。',
      cta: '在 App Store 下载',
    },
    sections: {
      featuresTag: '功能',
      featuresTitle: '你需要的一切来',
      featuresAccent: '持续进步',
      featuresSubtitle: '四大核心模块协同工作，帮助你建立更高效的健身体系。',
      howTag: '使用方式',
      howTitle: '只需',
      howAccent: '3 个简单步骤',
      howSubtitle: '从下载到开始第一次训练，只需几分钟。',
      benefitsTag: '为什么选择 Fit3',
      benefitsTitle: '专为',
      benefitsAccent: '真实结果',
      benefitsSubtitle: '每一项功能都旨在减少你的试错成本，让训练更明确。',
      ctaTitle: '准备开始改变身材了吗？',
      ctaSubtitle:
        '告诉 Fit3 你的目标、经验和器械条件，获得个性化的训练与营养计划。免费下载。',
      ctaNote: '免费下载 • 可选订阅',
    },
    features: [
      {
        icon: '🏋️',
        title: '训练记录',
        description:
          '实时记录每次训练，包含动作演示、组数与次数、节奏控制和休息计时。',
        image: sharedScreenshots.workout,
        alt: 'Fit3 训练记录页面，显示组数、次数和重量',
      },
      {
        icon: '📋',
        title: '训练计划',
        description:
          '根据你的目标、经验和器械条件，生成多周个性化训练方案。',
        image: sharedScreenshots.planner,
        alt: 'Fit3 个性化每周训练计划页面',
      },
      {
        icon: '🥗',
        title: '营养追踪',
        description:
          '每日饮食规划，按食材追踪热量和宏量营养素，与你的目标保持一致。',
        image: sharedScreenshots.nutrition,
        alt: 'Fit3 营养追踪页面，显示餐食和热量',
      },
      {
        icon: '🎯',
        title: '目标与进度',
        description:
          '清晰追踪体成分、力量提升和长期变化，持续看到真实进步。',
        image: sharedScreenshots.goals,
        alt: 'Fit3 目标与进度页面，显示身体变化趋势',
      },
    ],
    steps: [
      {
        number: '01',
        icon: '🎯',
        title: '设定目标',
        description:
          '告诉 Fit3 你的目标、身体情况、经验水平和器械条件，从你的真实起点开始。',
      },
      {
        number: '02',
        icon: '⚡',
        title: '获取计划',
        description:
          '获得根据你的身体和生活方式定制的训练与营养方案。',
      },
      {
        number: '03',
        icon: '📈',
        title: '记录并蜕变',
        description:
          '记录训练和饮食，通过分析、连续打卡和趋势图持续优化进展。',
      },
    ],
    benefits: [
      ['🤖', 'AI 个性化', '训练计划会根据你的身体、目标、经验和器械条件自动调整。'],
      ['🎬', '动作演示', '每个动作都配有动画演示和分步指导。'],
      ['🍎', '智能营养', '餐食、热量和宏量营养素依据你的饮食偏好来规划。'],
      ['⌚', 'Apple Watch', '直接在手腕上追踪训练、心率、热量和实时数据。'],
      ['📊', '进度分析', '通过图表查看力量、身体指标、训练稳定性和趋势。'],
      ['❤️', 'HealthKit 同步', '在 iPhone、Apple Watch 和 Apple Health 之间保持健康数据同步。'],
    ],
    footer: {
      privacy: '隐私政策',
      terms: '使用条款',
      contact: '联系我们',
      about: '关于 Fit3（英文）',
      calculator: '宏量营养素计算器（英文）',
      guide: '居家训练计划（英文）',
      resourcesLabel: '资源',
      copyright: '© 2026 Fit3. 保留所有权利。',
    },
    schema: {
      appCategory: 'HealthApplication',
      operatingSystem: 'iOS, watchOS',
    },
  },
};

export const languageOrder = ['en', 'es', 'fr', 'it', 'de', 'pt', 'zh'];

export function getStatsForLocale(localeCode) {
  return sharedStats.map((stat) => ({
    value: stat.value,
    suffix: stat.suffix,
    label: stat.label[localeCode],
  }));
}
