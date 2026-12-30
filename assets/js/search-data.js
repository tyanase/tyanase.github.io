// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-概要",
          title: "概要",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/ja/";
          },
        },{id: "nav-about",
          title: "About",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/";
          },
        },{id: "nav-研究紹介",
          title: "研究紹介",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/ja/research/";
          },
        },{id: "nav-research",
          title: "Research",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/";
          },
        },{id: "nav-ニュース",
          title: "ニュース",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/ja/news/";
          },
        },{id: "nav-news",
          title: "News",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/news/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/ja/cv/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-started-a-research-stay-at-mpi-m-under-avh-fellowship",
          title: 'Started a research stay at MPI-M under AvH Fellowship',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2025-10-02-site/";
            },},{id: "news-presented-at-the-hanami-high-level-symposium-2nd-edition-chamonix-france",
          title: 'Presented at the HANAMI HIGH-LEVEL SYMPOSIUM 2ND EDITION (Chamonix, France).',
          description: "",
          section: "News",},{id: "news-website-migration-to-al-folio-work-in-progress",
          title: 'Website migration to al-folio (work in progress).',
          description: "",
          section: "News",},{id: "news-presented-at-the-5th-workshop-on-convective-organization-são-josé-dos-campos-brazil",
          title: 'Presented at the 5th Workshop on Convective Organization (São José dos Campos, Brazil)....',
          description: "",
          section: "News",},{id: "news-presented-at-the-egu-general-assembly-2026-vienna-austria",
          title: 'Presented at the EGU General Assembly 2026 (Vienna, Austria).',
          description: "",
          section: "News",},{id: "news-presented-at-the-moist-convective-dynamics-of-monsoons-ii-bengaluru-india",
          title: 'Presented at the Moist convective dynamics of Monsoons - II (Bengaluru, India).',
          description: "",
          section: "News",},{id: "news-preprint-on-zonal-convective-self-aggregation-is-now-available",
          title: 'Preprint on zonal convective self-aggregation is now available',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-05-18-site/";
            },},{id: "news-participated-in-the-annual-meeting-of-the-alexander-von-humboldt-foundation-berlin-germany",
          title: 'Participated in the Annual Meeting of the Alexander von Humboldt Foundation (Berlin, Germany)....',
          description: "",
          section: "News",},{id: "news-presented-at-the-km-scale-global-modelling-summit-2026-hamburg-germany",
          title: 'Presented at the km-scale Global Modelling Summit 2026 (Hamburg, Germany).',
          description: "",
          section: "News",},{id: "news-presented-at-the-aogs2026-fukuoka-japan",
          title: 'Presented at the AOGS2026 (Fukuoka, Japan).',
          description: "",
          section: "News",},{id: "news-commentary-on-mechanism-of-self-aggregation-of-moist-convection-is-now-available-in-japanese",
          title: 'Commentary on Mechanism of Self‒Aggregation of Moist Convection is now available (in Japanese)...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-08-31-site/";
            },},{id: "news-completed-a-research-stay-at-mpi-m-under-avh-fellowship",
          title: 'Completed a research stay at MPI-M under AvH Fellowship',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-09-25-site/";
            },},{id: "news-paper-on-zonal-convective-self-aggregation-was-published",
          title: 'Paper on zonal convective self-aggregation was published',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-10-04-site/";
            },},{id: "news-preprint-on-atlantic-itcz-variability-is-now-available",
          title: 'Preprint on Atlantic ITCZ variability is now available',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-11-25-site/";
            },},{id: "news-presented-at-the-agu-annual-meeting-2026-san-francisco-us-as-an-invited-speaker",
          title: 'Presented at the AGU Annual Meeting 2026 (San Francisco, US) as an invited...',
          description: "",
          section: "News",},{id: "news-added-a-research-section-with-short-introductions-to-my-first-author-papers-for-general-readers-and-specialists-alike",
          title: 'Added a Research section with short introductions to my first-author papers, for general...',
          description: "",
          section: "News",},{id: "news_ja-マックス-プランク気象研究所での研究滞在を開始しました",
          title: 'マックス・プランク気象研究所での研究滞在を開始しました',
          description: "",
          section: "News_ja",handler: () => {
              window.location.href = "/news_ja/2025-10-02-site/";
            },},{id: "news_ja-hanami-high-level-symposium-2nd-edition-chamonix-france-で研究発表を行いました",
          title: 'HANAMI HIGH-LEVEL SYMPOSIUM 2ND EDITION (Chamonix, France)で研究発表を行いました。',
          description: "",
          section: "News_ja",},{id: "news_ja-ウェブサイトをal-folioに移行しました",
          title: 'ウェブサイトをal-folioに移行しました。',
          description: "",
          section: "News_ja",},{id: "news_ja-5th-workshop-on-convective-organization-são-josé-dos-campos-brazil-で研究発表を行いました",
          title: '5th Workshop on Convective Organization (São José dos Campos, Brazil)で研究発表を行いました。',
          description: "",
          section: "News_ja",},{id: "news_ja-egu-general-assembly-2026-vienna-austria-で研究発表を行いました",
          title: 'EGU General Assembly 2026 (Vienna, Austria)で研究発表を行いました。',
          description: "",
          section: "News_ja",},{id: "news_ja-moist-convective-dynamics-of-monsoons-ii-bengaluru-india-で講義と研究発表を行いました",
          title: 'Moist convective dynamics of Monsoons - II (Bengaluru, India)で講義と研究発表を行いました。',
          description: "",
          section: "News_ja",},{id: "news_ja-東西方向の対流自己集合化に関するプレプリントを公開しました",
          title: '東西方向の対流自己集合化に関するプレプリントを公開しました',
          description: "",
          section: "News_ja",handler: () => {
              window.location.href = "/news_ja/2026-05-18-site/";
            },},{id: "news_ja-フンボルト財団年次総会-berlin-germany-に参加しました",
          title: 'フンボルト財団年次総会(Berlin, Germany)に参加しました。',
          description: "",
          section: "News_ja",},{id: "news_ja-km-scale-global-modelling-summit-2026-hamburg-germany-で研究発表を行いました",
          title: 'km-scale Global Modelling Summit 2026 (Hamburg, Germany)で研究発表を行いました。',
          description: "",
          section: "News_ja",},{id: "news_ja-aogs2026-fukuoka-japan-で研究発表を行いました",
          title: 'AOGS2026 (Fukuoka, Japan)で研究発表を行いました。',
          description: "",
          section: "News_ja",},{id: "news_ja-湿潤対流の自己集合化メカニズムに関する解説記事が公開されました",
          title: '湿潤対流の自己集合化メカニズムに関する解説記事が公開されました',
          description: "",
          section: "News_ja",handler: () => {
              window.location.href = "/news_ja/2026-08-31-site/";
            },},{id: "news_ja-マックス-プランク気象研究所での研究滞在を終了しました",
          title: 'マックス・プランク気象研究所での研究滞在を終了しました',
          description: "",
          section: "News_ja",handler: () => {
              window.location.href = "/news_ja/2026-09-25-site/";
            },},{id: "news_ja-東西方向の対流自己集合化に関する論文が掲載されました",
          title: '東西方向の対流自己集合化に関する論文が掲載されました',
          description: "",
          section: "News_ja",handler: () => {
              window.location.href = "/news_ja/2026-10-04-site/";
            },},{id: "news_ja-大西洋熱帯収束帯の変動性に関するプレプリントを公開しました",
          title: '大西洋熱帯収束帯の変動性に関するプレプリントを公開しました',
          description: "",
          section: "News_ja",handler: () => {
              window.location.href = "/news_ja/2026-11-25-site/";
            },},{id: "news_ja-agu-annual-meeting-2026-san-francisco-us-で研究発表-招待-を行いました",
          title: 'AGU Annual Meeting 2026 (San Francisco, US)で研究発表（招待）を行いました。',
          description: "",
          section: "News_ja",},{id: "news_ja-主著論文を一般の方にも専門の方にも向けて紹介する研究紹介のページを公開しました",
          title: '主著論文を一般の方にも専門の方にも向けて紹介する研究紹介のページを公開しました。',
          description: "",
          section: "News_ja",},{id: "research-how-clouds-over-a-tropical-ocean-change-through-the-day",
          title: 'How clouds over a tropical ocean change through the day',
          description: "Simulations at four resolutions show how fine a grid is needed to capture the daily cycle of tropical clouds and rain, and what drives that cycle.",
          section: "Research",handler: () => {
              window.location.href = "/research/2018-diurnal-cycle/";
            },},{id: "research-clouds-need-about-500-km-of-space-to-cluster-on-their-own",
          title: 'Clouds need about 500 km of space to cluster on their own',
          description: "Simulations show how much space clouds need before they start to cluster, and a contest between two near-surface winds explains why.",
          section: "Research",handler: () => {
              window.location.href = "/research/2020-critical-length/";
            },},{id: "research-given-enough-space-cloud-clusters-form-a-mesh",
          title: 'Given enough space, cloud clusters form a mesh',
          description: "Simulations up to about 25,000 km wide show that clustered clouds settle into a mesh with a spacing of 3,000–4,000 km.",
          section: "Research",handler: () => {
              window.location.href = "/research/2022-mesh-pattern/";
            },},{id: "research-what-happens-in-the-lowest-air-as-clouds-begin-to-cluster",
          title: 'What happens in the lowest air as clouds begin to cluster',
          description: "Comparing clustering and non-clustering cases shows that sinking air entering the layer near the surface acts as the trigger.",
          section: "Research",handler: () => {
              window.location.href = "/research/2022-low-level-circulation/";
            },},{id: "research-explaining-cloud-clusters-with-an-equation-for-water-vapor-alone",
          title: 'Explaining cloud clusters with an equation for water vapor alone',
          description: "A simple mathematical model with water vapor as its only variable explains when clouds start to cluster and what sets the distance between clusters.",
          section: "Research",handler: () => {
              window.location.href = "/research/2025-moisture-model/";
            },},{id: "research-why-the-tropical-rain-belt-can-break-apart",
          title: 'Why the tropical rain belt can break apart',
          description: "Simulations show that an east–west rain belt can break up by itself even over an ocean that is uniform from east to west, and which conditions favor this.",
          section: "Research",handler: () => {
              window.location.href = "/research/2026-rain-belt/";
            },},{id: "research_ja-熱帯の海の雲は-一日のうちにどう変わるのか",
          title: '熱帯の海の雲は、一日のうちにどう変わるのか',
          description: "熱帯の海の雲と雨の一日の変化を、細かさの違う数値実験で比べ、再現に必要な細かさと変化のしくみを調べました。",
          section: "Research_ja",handler: () => {
              window.location.href = "/ja/research/2018-diurnal-cycle/";
            },},{id: "research_ja-雲が自然に集まるには-約500-kmの広さが要る",
          title: '雲が自然に集まるには、約500 kmの広さが要る',
          description: "雲が集まり始めるために必要な広さを数値実験で調べ、その広さが決まる理由を、地表近くの2つの風の競争として説明しました。",
          section: "Research_ja",handler: () => {
              window.location.href = "/ja/research/2020-critical-length/";
            },},{id: "research_ja-十分に広い空間では-雲の集まりは網目になる",
          title: '十分に広い空間では、雲の集まりは網目になる',
          description: "最大で一辺約25,000 kmの広い空間を計算し、雲の集まりが3,000〜4,000 kmの間隔をもつ網目模様になることを示しました。",
          section: "Research_ja",handler: () => {
              window.location.href = "/ja/research/2022-mesh-pattern/";
            },},{id: "research_ja-雲が集まり始めるとき-低い空で何が起きているのか",
          title: '雲が集まり始めるとき、低い空で何が起きているのか',
          description: "雲が集まる場合とばらばらのままの場合を比べ、上空の下降流が地表近くの層に入り込むことが引き金になると示しました。",
          section: "Research_ja",handler: () => {
              window.location.href = "/ja/research/2022-low-level-circulation/";
            },},{id: "research_ja-雲の集まりを-水蒸気だけの簡単な数式で説明する",
          title: '雲の集まりを、水蒸気だけの簡単な数式で説明する',
          description: "水蒸気の量だけを変数とする簡単な数理モデルで、雲が集まり始める条件と、集まりどうしの間隔が決まるしくみを説明しました。",
          section: "Research_ja",handler: () => {
              window.location.href = "/ja/research/2025-moisture-model/";
            },},{id: "research_ja-熱帯の雨の帯は-なぜ途切れるのか",
          title: '熱帯の雨の帯は、なぜ途切れるのか',
          description: "東西にのびる熱帯の雨の帯が、東西に一様な条件のもとでも自然に途切れることがあると示し、途切れやすい条件を調べました。",
          section: "Research_ja",handler: () => {
              window.location.href = "/ja/research/2026-rain-belt/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/example_pdf.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%79%6F%75@%65%78%61%6D%70%6C%65.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-inspire',
        title: 'Inspire HEP',
        section: 'Socials',
        handler: () => {
          window.open("https://inspirehep.net/authors/1010907", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=qc6CJjYAAAAJ", "_blank");
        },
      },{
        id: 'social-custom_social',
        title: 'Custom_social',
        section: 'Socials',
        handler: () => {
          window.open("https://www.alberteinstein.com/", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
