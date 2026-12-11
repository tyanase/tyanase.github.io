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
        },{id: "post-a-post-with-plotly-js",
        
          title: "a post with plotly.js",
        
        description: "this is what included plotly.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/plotly/";
          
        },
      },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-a-post-with-tabs",
        
          title: "a post with tabs",
        
        description: "this is what included tabs in a post could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/tabs/";
          
        },
      },{id: "post-a-post-with-typograms",
        
          title: "a post with typograms",
        
        description: "this is what included typograms code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/typograms/";
          
        },
      },{id: "post-a-post-that-can-be-cited",
        
          title: "a post that can be cited",
        
        description: "this is what a post that can be cited looks like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/post-citation/";
          
        },
      },{id: "post-a-post-with-pseudo-code",
        
          title: "a post with pseudo code",
        
        description: "this is what included pseudo code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/pseudocode/";
          
        },
      },{id: "post-a-post-with-advanced-image-components",
        
          title: "a post with advanced image components",
        
        description: "this is what advanced image components could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/advanced-images/";
          
        },
      },{id: "post-a-post-with-vega-lite",
        
          title: "a post with vega lite",
        
        description: "this is what included vega lite code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/vega-lite/";
          
        },
      },{id: "post-a-post-with-geojson",
        
          title: "a post with geojson",
        
        description: "this is what included geojson code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/geojson-map/";
          
        },
      },{id: "post-a-post-with-echarts",
        
          title: "a post with echarts",
        
        description: "this is what included echarts code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/echarts/";
          
        },
      },{id: "post-a-post-with-chart-js",
        
          title: "a post with chart.js",
        
        description: "this is what included chart.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/chartjs/";
          
        },
      },{id: "post-a-post-with-tikzjax",
        
          title: "a post with TikZJax",
        
        description: "this is what included TikZ code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tikzjax/";
          
        },
      },{id: "post-a-post-with-jupyter-notebook",
        
          title: "a post with jupyter notebook",
        
        description: "an example of a blog post with jupyter notebook",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/jupyter-notebook/";
          
        },
      },{id: "post-a-post-with-custom-blockquotes",
        
          title: "a post with custom blockquotes",
        
        description: "an example of a blog post with custom blockquotes",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/custom-blockquotes/";
          
        },
      },{id: "post-a-post-with-table-of-contents-on-a-sidebar",
        
          title: "a post with table of contents on a sidebar",
        
        description: "an example of a blog post with table of contents on a sidebar",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/sidebar-table-of-contents/";
          
        },
      },{id: "post-a-post-with-audios",
        
          title: "a post with audios",
        
        description: "this is what included audios could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/audios/";
          
        },
      },{id: "post-a-post-with-videos",
        
          title: "a post with videos",
        
        description: "this is what included videos could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/videos/";
          
        },
      },{id: "post-displaying-beautiful-tables-with-bootstrap-tables",
        
          title: "displaying beautiful tables with Bootstrap Tables",
        
        description: "an example of how to use Bootstrap Tables",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tables/";
          
        },
      },{id: "post-a-post-with-table-of-contents",
        
          title: "a post with table of contents",
        
        description: "an example of a blog post with table of contents",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/table-of-contents/";
          
        },
      },{id: "post-a-post-with-giscus-comments",
        
          title: "a post with giscus comments",
        
        description: "an example of a blog post with giscus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/giscus-comments/";
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "post-a-post-with-redirect",
        
          title: "a post with redirect",
        
        description: "you can also redirect to assets like pdf",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/assets/pdf/example_pdf.pdf";
          
        },
      },{id: "post-a-post-with-diagrams",
        
          title: "a post with diagrams",
        
        description: "an example of a blog post with diagrams",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/diagrams/";
          
        },
      },{id: "post-a-post-with-twitter",
        
          title: "a post with twitter",
        
        description: "an example of a blog post with twitter",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/twitter/";
          
        },
      },{id: "post-a-post-with-disqus-comments",
        
          title: "a post with disqus comments",
        
        description: "an example of a blog post with disqus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/disqus-comments/";
          
        },
      },{id: "post-a-post-with-math",
        
          title: "a post with math",
        
        description: "an example of a blog post with some math",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/math/";
          
        },
      },{id: "post-a-post-with-code",
        
          title: "a post with code",
        
        description: "an example of a blog post with some code",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/code/";
          
        },
      },{id: "post-a-post-with-images",
        
          title: "a post with images",
        
        description: "this is what included images could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/images/";
          
        },
      },{id: "post-a-post-with-formatting-and-links",
        
          title: "a post with formatting and links",
        
        description: "march &amp; april, looking forward to summer",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/formatting-and-links/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-started-a-research-stay-at-mpi-m-under-avh-fellowship",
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
          section: "News",},{id: "news-presented-at-the-egu-general-assemby-2026-vienna-austria",
          title: 'Presented at the EGU General Assemby 2026 (Vienna, Austria).',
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
          section: "News_ja",},{id: "news_ja-egu-general-assemby-2026-vienna-austria-で研究発表を行いました",
          title: 'EGU General Assemby 2026 (Vienna, Austria)で研究発表を行いました。',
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
          section: "News_ja",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{id: "teachings-data-science-fundamentals",
          title: 'Data Science Fundamentals',
          description: "This course covers the foundational aspects of data science, including data collection, cleaning, analysis, and visualization. Students will learn practical skills for working with real-world datasets.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data-science-fundamentals/";
            },},{id: "teachings-introduction-to-machine-learning",
          title: 'Introduction to Machine Learning',
          description: "This course provides an introduction to machine learning concepts, algorithms, and applications. Students will learn about supervised and unsupervised learning, model evaluation, and practical implementations.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/introduction-to-machine-learning/";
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
