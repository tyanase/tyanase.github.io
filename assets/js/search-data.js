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
          section: "News_ja",},{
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
