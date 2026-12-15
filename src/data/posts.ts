import type { Locale, PhotoId, ServiceId } from "@/i18n/types";

/** Content blocks of an article body. h2 blocks feed the table of contents. */
export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; id: string; text: string }
  | { type: "list"; items: string[] }
  | { type: "tip"; title: string; text: string }
  | { type: "quote"; text: string };

interface PostCopy {
  title: string;
  excerpt: string;
  blocks: PostBlock[];
}

export interface Post {
  slug: string;
  /** Related service page, or "sav" for the brand partnership page. */
  topic: ServiceId | "sav";
  photo: PhotoId;
  /** ISO date. */
  date: string;
  content: Record<Locale, PostCopy>;
}

// Sample articles for the MVP: structured so they can later come from a CMS or an API.
export const posts: Post[] = [
  {
    slug: "entretien-climatisation-avant-ete",
    topic: "climatisation",
    photo: "blog-climatisation",
    date: "2026-11-24",
    content: {
      fr: {
        title: "Climatisation : préparer son appareil avant les fortes chaleurs",
        excerpt:
          "Filtres, unité extérieure, signes d’alerte : les bons réflexes pour une climatisation efficace quand vous en aurez le plus besoin.",
        blocks: [
          {
            type: "p",
            text: "Après plusieurs mois sans fonctionner, une climatisation accumule poussière et saletés. Au premier jour de forte chaleur, elle peut alors refroidir moins bien, consommer davantage ou tomber en panne au pire moment. Un peu d’anticipation évite bien des désagréments.",
          },
          { type: "h2", id: "pourquoi", text: "Pourquoi anticiper l’entretien" },
          {
            type: "p",
            text: "Un appareil propre et contrôlé travaille moins pour atteindre la température souhaitée. Il souffle un air plus sain, fait moins de bruit et dure plus longtemps. Programmer l’entretien avant l’été, c’est aussi éviter la période où les demandes d’intervention sont les plus nombreuses.",
          },
          { type: "h2", id: "gestes", text: "Les gestes simples à faire vous-même" },
          {
            type: "list",
            items: [
              "Nettoyer ou dépoussiérer les filtres de l’unité intérieure, en suivant la notice de l’appareil.",
              "Dégager l’unité extérieure : feuilles, sacs, objets posés devant la grille.",
              "Vérifier que l’eau de condensation s’écoule normalement par le tuyau prévu.",
              "Faire un essai de quelques minutes avant les grosses chaleurs pour repérer un bruit ou une odeur inhabituels.",
            ],
          },
          {
            type: "tip",
            title: "Sécurité d’abord",
            text: "Coupez toujours l’alimentation électrique avant de manipuler l’appareil. N’ouvrez jamais le circuit de fluide frigorigène : cette opération est réservée à un technicien qualifié.",
          },
          { type: "h2", id: "signes", text: "Les signes qui doivent vous alerter" },
          {
            type: "list",
            items: [
              "L’air soufflé est moins froid qu’avant, même réglé au minimum.",
              "Un bruit nouveau : claquement, sifflement, vibration.",
              "De l’eau coule de l’unité intérieure.",
              "Une odeur désagréable au démarrage.",
              "Du givre apparaît sur les tuyaux ou l’unité extérieure.",
            ],
          },
          { type: "h2", id: "technicien", text: "Ce que fait le technicien" },
          {
            type: "p",
            text: "Lors d’une visite d’entretien, le technicien nettoie en profondeur les éléments accessibles, contrôle le fonctionnement électrique, vérifie l’étanchéité du circuit et teste les performances de l’appareil. S’il détecte une anomalie, il vous explique le diagnostic avant toute réparation.",
          },
        ],
      },
      ar: {
        title: "التكييف: تجهيز جهازكم قبل موجة الحر",
        excerpt:
          "المرشحات، الوحدة الخارجية، علامات التنبيه: العادات الصحيحة للحصول على تكييف فعّال عندما تحتاجونه أكثر.",
        blocks: [
          {
            type: "p",
            text: "بعد عدة أشهر دون تشغيل، يتراكم الغبار والأوساخ داخل جهاز التكييف. وفي أول يوم حار، قد يبرد بشكل أضعف أو يستهلك طاقة أكبر أو يتعطل في أسوأ توقيت. القليل من الاستباق يجنبكم الكثير من الإزعاج.",
          },
          { type: "h2", id: "pourquoi", text: "لماذا نستبق الصيانة" },
          {
            type: "p",
            text: "الجهاز النظيف والمفحوص يبذل جهدًا أقل للوصول إلى درجة الحرارة المطلوبة، ويوفر هواءً أنقى، ويُحدث ضجيجًا أقل ويدوم مدة أطول. كما أن برمجة الصيانة قبل الصيف تجنبكم الفترة التي تكثر فيها طلبات التدخل.",
          },
          { type: "h2", id: "gestes", text: "خطوات بسيطة يمكنكم القيام بها" },
          {
            type: "list",
            items: [
              "تنظيف مرشحات الوحدة الداخلية أو إزالة الغبار عنها، مع اتباع دليل الجهاز.",
              "إفراغ محيط الوحدة الخارجية من الأوراق والأكياس والأغراض الموضوعة أمام الشبكة.",
              "التأكد من أن ماء التكثيف يُصرَّف بشكل عادي عبر الأنبوب المخصص.",
              "تشغيل الجهاز لبضع دقائق قبل موجة الحر لملاحظة أي صوت أو رائحة غير معتادة.",
            ],
          },
          {
            type: "tip",
            title: "السلامة أولًا",
            text: "افصلوا التيار الكهربائي دائمًا قبل لمس الجهاز. لا تفتحوا أبدًا دائرة سائل التبريد: هذه العملية مخصصة لتقني مؤهل.",
          },
          { type: "h2", id: "signes", text: "العلامات التي يجب أن تنبهكم" },
          {
            type: "list",
            items: [
              "الهواء أقل برودة من قبل، حتى عند ضبطه على أدنى درجة.",
              "صوت جديد: طقطقة أو صفير أو اهتزاز.",
              "تسرب الماء من الوحدة الداخلية.",
              "رائحة كريهة عند التشغيل.",
              "ظهور الجليد على الأنابيب أو على الوحدة الخارجية.",
            ],
          },
          { type: "h2", id: "technicien", text: "ما يقوم به التقني" },
          {
            type: "p",
            text: "خلال زيارة الصيانة، ينظف التقني العناصر التي يمكن الوصول إليها بعمق، ويفحص الجانب الكهربائي، ويتحقق من إحكام الدائرة، ويختبر أداء الجهاز. وإذا اكتشف خللًا، يشرح لكم التشخيص قبل أي إصلاح.",
          },
        ],
      },
    },
  },
  {
    slug: "detartrage-machine-a-cafe",
    topic: "machines-a-cafe",
    photo: "blog-machines-a-cafe",
    date: "2026-11-10",
    content: {
      fr: {
        title: "Machine à café : pourquoi le détartrage change tout",
        excerpt:
          "Café moins chaud, débit qui ralentit, goût amer : le calcaire est souvent en cause. Comment le repérer et à quel rythme détartrer.",
        blocks: [
          {
            type: "p",
            text: "Qu’elle serve quelques tasses par jour à la maison ou des centaines dans un café, une machine à café chauffe de l’eau en permanence. Avec le temps, le calcaire se dépose dans les circuits et sur les pièces chauffantes, et la qualité du café s’en ressent bien avant la panne.",
          },
          { type: "h2", id: "calcaire", text: "Le calcaire, un ennemi discret" },
          {
            type: "p",
            text: "Le calcaire réduit le passage de l’eau et isole les éléments chauffants. La machine met plus de temps à chauffer, l’eau n’atteint plus la bonne température et l’extraction devient irrégulière. Sans détartrage, certaines pièces finissent par se boucher ou s’abîmer.",
          },
          { type: "h2", id: "signes", text: "Les signes d’une machine entartrée" },
          {
            type: "list",
            items: [
              "Le café sort moins chaud qu’avant.",
              "Le débit ralentit ou devient irrégulier.",
              "La pompe fait plus de bruit que d’habitude.",
              "Le goût devient plus amer ou plus plat.",
              "Le voyant de détartrage s’allume, sur les modèles qui en ont un.",
            ],
          },
          { type: "h2", id: "frequence", text: "À quel rythme détartrer ?" },
          {
            type: "p",
            text: "La fréquence dépend de la dureté de l’eau et de l’usage. Le plus sûr est de suivre la recommandation du fabricant. Une machine professionnelle, très sollicitée, demande un entretien plus régulier qu’une machine domestique.",
          },
          {
            type: "tip",
            title: "Le bon produit",
            text: "Utilisez le détartrant recommandé par le fabricant et respectez la notice. Certains produits ménagers peuvent abîmer les joints ou laisser un goût dans les circuits.",
          },
          { type: "h2", id: "technicien", text: "Quand appeler un technicien" },
          {
            type: "p",
            text: "Si la machine fuit, ne chauffe plus, affiche un code d’erreur ou ne retrouve pas son débit après un détartrage, un diagnostic s’impose. Le technicien démonte, nettoie les éléments internes et remplace si besoin les pièces usées. Les machines à capsules sont prises en charge selon leur réparabilité.",
          },
        ],
      },
      ar: {
        title: "آلة القهوة: لماذا يغيّر إزالة الكلس كل شيء",
        excerpt:
          "قهوة أقل حرارة، تدفق أبطأ، طعم مُرّ: غالبًا ما يكون الكلس هو السبب. كيف نكتشفه وبأي وتيرة نزيله.",
        blocks: [
          {
            type: "p",
            text: "سواء كانت تقدم بضعة فناجين يوميًا في المنزل أو المئات في مقهى، فإن آلة القهوة تسخن الماء باستمرار. ومع الوقت يترسب الكلس في الدوائر وعلى العناصر الساخنة، فتتأثر جودة القهوة قبل حدوث العطل بوقت طويل.",
          },
          { type: "h2", id: "calcaire", text: "الكلس، عدو خفي" },
          {
            type: "p",
            text: "يقلل الكلس من مرور الماء ويعزل عناصر التسخين. فتستغرق الآلة وقتًا أطول لتسخن، ولا يبلغ الماء الحرارة المناسبة، ويصبح الاستخلاص غير منتظم. ودون إزالة الكلس، قد تنسد بعض القطع أو تتلف.",
          },
          { type: "h2", id: "signes", text: "علامات آلة يتراكم فيها الكلس" },
          {
            type: "list",
            items: [
              "القهوة أقل حرارة من قبل.",
              "التدفق يتباطأ أو يصبح غير منتظم.",
              "المضخة تُحدث صوتًا أعلى من المعتاد.",
              "الطعم يصبح أكثر مرارة أو باهتًا.",
              "يضيء مؤشر إزالة الكلس في الطرازات التي تتوفر عليه.",
            ],
          },
          { type: "h2", id: "frequence", text: "بأي وتيرة نزيل الكلس؟" },
          {
            type: "p",
            text: "تعتمد الوتيرة على صلابة الماء وعلى الاستعمال. والأسلم هو اتباع توصية الصانع. فالآلة المهنية كثيرة الاستعمال تحتاج إلى صيانة أكثر انتظامًا من الآلة المنزلية.",
          },
          {
            type: "tip",
            title: "المنتج المناسب",
            text: "استعملوا مزيل الكلس الذي يوصي به الصانع واحترموا الدليل. فبعض المنتجات المنزلية قد تتلف الحلقات المطاطية أو تترك طعمًا في الدوائر.",
          },
          { type: "h2", id: "technicien", text: "متى تتصلون بتقني" },
          {
            type: "p",
            text: "إذا كانت الآلة تُسرّب الماء أو لا تسخن أو تعرض رمز خطأ أو لم يعد تدفقها طبيعيًا بعد إزالة الكلس، فالتشخيص ضروري. يفكك التقني الآلة وينظف عناصرها الداخلية ويستبدل القطع البالية عند الحاجة. وتُعالج آلات الكبسولات حسب قابليتها للإصلاح.",
          },
        ],
      },
    },
  },
  {
    slug: "sav-externalise-marques",
    topic: "sav",
    photo: "blog-sav-marques",
    date: "2026-10-28",
    content: {
      fr: {
        title: "SAV externalisé : garder la main sur l’expérience client en région",
        excerpt:
          "Pour une marque ou un distributeur, le service après-vente fait partie de la promesse. Ce qu’un partenaire terrain prend en charge, et ce qu’il faut cadrer.",
        blocks: [
          {
            type: "p",
            text: "Un client qui achète un appareil achète aussi la certitude d’être aidé en cas de problème. Pour une marque ou un distributeur, offrir ce service partout où ses produits sont vendus est un vrai défi, surtout loin des grandes villes.",
          },
          { type: "h2", id: "promesse", text: "Le SAV, prolongement de la promesse de marque" },
          {
            type: "p",
            text: "Une intervention rapide et bien expliquée renforce la confiance dans la marque. À l’inverse, un client laissé sans réponse se souvient surtout de l’attente. Externaliser son SAV auprès d’une équipe locale permet d’être présent sur le terrain sans y installer sa propre structure.",
          },
          { type: "h2", id: "prestations", text: "Ce qu’un partenaire terrain prend en charge" },
          {
            type: "list",
            items: [
              "Les interventions sous garantie et hors garantie, selon le contrat.",
              "L’installation et la maintenance des équipements.",
              "Le diagnostic et le dépannage.",
              "La gestion des demandes d’intervention.",
              "Les rapports techniques et photos.",
              "Le suivi des pièces détachées et la coordination avec votre équipe SAV.",
            ],
          },
          { type: "h2", id: "contrat", text: "Les points à cadrer dans le contrat" },
          {
            type: "list",
            items: [
              "Les zones couvertes.",
              "Les délais d’intervention attendus.",
              "Les tarifs.",
              "Les responsabilités de chaque partie.",
              "Les indicateurs de qualité suivis.",
            ],
          },
          { type: "quote", text: "Votre marque. Votre client. Notre expertise terrain." },
          { type: "h2", id: "commencer", text: "Par où commencer" },
          {
            type: "p",
            text: "Le plus simple est de partager vos équipements, vos volumes estimés et les villes à couvrir. À partir de là, le périmètre et le mode de coordination peuvent être définis, avant un contrat annuel et le démarrage des interventions.",
          },
        ],
      },
      ar: {
        title: "خدمة ما بعد البيع الخارجية: الحفاظ على تجربة العميل في الجهات",
        excerpt:
          "بالنسبة للعلامة أو الموزع، تعد خدمة ما بعد البيع جزءًا من الوعد. ما الذي يتكفل به شريك ميداني، وما الذي يجب تأطيره.",
        blocks: [
          {
            type: "p",
            text: "العميل الذي يشتري جهازًا يشتري أيضًا اليقين بأنه سيجد المساعدة عند حدوث مشكل. وبالنسبة للعلامة أو الموزع، فإن تقديم هذه الخدمة في كل مكان تُباع فيه منتجاته تحدٍّ حقيقي، خاصة بعيدًا عن المدن الكبرى.",
          },
          { type: "h2", id: "promesse", text: "خدمة ما بعد البيع امتداد لوعد العلامة" },
          {
            type: "p",
            text: "التدخل السريع والمشروح جيدًا يعزز الثقة في العلامة. وعلى العكس، فإن العميل الذي يُترك دون رد يتذكر الانتظار قبل كل شيء. ويتيح إسناد خدمة ما بعد البيع إلى فريق محلي الحضور في الميدان دون إنشاء بنية خاصة.",
          },
          { type: "h2", id: "prestations", text: "ما يتكفل به الشريك الميداني" },
          {
            type: "list",
            items: [
              "التدخلات تحت الضمان وخارجه، حسب العقد.",
              "تركيب المعدات وصيانتها.",
              "التشخيص والإصلاح.",
              "تدبير طلبات التدخل.",
              "التقارير التقنية والصور.",
              "تتبع قطع الغيار والتنسيق مع فريق خدمة ما بعد البيع لديكم.",
            ],
          },
          { type: "h2", id: "contrat", text: "النقاط التي يجب تأطيرها في العقد" },
          {
            type: "list",
            items: [
              "المناطق المشمولة.",
              "آجال التدخل المنتظرة.",
              "الأسعار.",
              "مسؤوليات كل طرف.",
              "مؤشرات الجودة المتتبعة.",
            ],
          },
          { type: "quote", text: "علامتكم. عميلكم. خبرتنا الميدانية." },
          { type: "h2", id: "commencer", text: "من أين نبدأ" },
          {
            type: "p",
            text: "الأبسط هو مشاركة معداتكم وأحجامكم التقديرية والمدن المراد تغطيتها. انطلاقًا من ذلك يمكن تحديد النطاق وطريقة التنسيق، قبل عقد سنوي وانطلاق التدخلات.",
          },
        ],
      },
    },
  },
];

export const getPost = (slug: string) => posts.find((post) => post.slug === slug);

/** Rough reading time, at about 200 words a minute. */
export function readingTime(copy: PostCopy): number {
  const words = copy.blocks
    .flatMap((block) =>
      block.type === "list" ? block.items : block.type === "tip" ? [block.title, block.text] : [block.text],
    )
    .join(" ")
    .split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
}

export const formatDate = (iso: string, locale: Locale) =>
  new Intl.DateTimeFormat(locale === "ar" ? "ar-MA" : "fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${iso}T12:00:00`));
