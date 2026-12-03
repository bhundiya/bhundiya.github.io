// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "Home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-team",
          title: "Team",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/team/";
          },
        },{id: "nav-research",
          title: "Research",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-join",
          title: "Join",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/join/";
          },
        },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-the-sparc-lab-website-is-live",
          title: 'The SPARC lab website is live!',
          description: "",
          section: "News",},{id: "news-kiss-workshop-2026",
          title: 'KISS Workshop 2026',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/KISS_HOEEstudy_2026/";
            },},{id: "news-uiuc-isam-workshop-2026",
          title: 'UIUC ISAM Workshop 2026',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/UIUC_ISAMworkshop_2026/";
            },},{id: "news-dr-bhundiya-gave-a-talk-titled-towards-rapid-and-efficient-assembly-and-manufacturing-of-large-structures-in-space-at-the-asme-aerospace-structures-structural-dynamics-and-materials-ssdm-conference-in-long-beach-ca",
          title: 'Dr. Bhundiya gave a talk titled “Towards Rapid and Efficient Assembly and Manufacturing...',
          description: "",
          section: "News",},{id: "news-the-sparc-lab-has-officially-launched-at-umd",
          title: 'The SPARC lab has officially launched at UMD!',
          description: "",
          section: "News",},{id: "news-dr-bhundiya-co-organized-the-space-robotics-workshop-at-the-ieee-rsj-international-conference-on-intelligent-robots-amp-amp-systems-iros-in-pittsburgh-pa",
          title: 'Dr. Bhundiya co-organized the Space Robotics Workshop at the IEEE/RSJ International Conference on...',
          description: "",
          section: "News",},{id: "news-dr-bhundiya-gave-an-invited-talk-titled-design-for-in-space-manufacturing-a-framework-for-efficient-and-rapid-construction-of-space-structures-at-the-astm-international-conference-on-advanced-manufacturing-icam-in-orlando-fl",
          title: 'Dr. Bhundiya gave an invited talk titled “Design for In-Space Manufacturing: A Framework...',
          description: "",
          section: "News",},{id: "news-dr-bhundiya-presented-our-paper-more-than-a-manipulator-planning-propellant-free-attitude-maneuvers-for-free-floating-spacecraft-at-the-international-conference-on-space-robotics-isparo-in-cologne-germany-the-paper-received-the-orbital-robotics-best-paper-runner-up-award",
          title: 'Dr. Bhundiya presented our paper “More than a Manipulator: Planning Propellant-Free Attitude Maneuvers...',
          description: "",
          section: "News",},{id: "news-dr-bhundiya-served-as-an-invited-participant-at-the-nsf-engineering-research-visioning-alliance-erva-visioning-event-on-in-space-manufacturing-and-autonomous-systems-in-alexandria-va",
          title: 'Dr. Bhundiya served as an invited participant at the NSF Engineering Research Visioning...',
          description: "",
          section: "News",},{id: "news-the-sparc-lab-along-with-the-laser-lab-at-university-of-southern-california-was-selected-as-one-of-five-winners-in-phase-ii-of-nasa-s-space-roboticist-challenge",
          title: 'The SPARC lab, along with the LASER lab at University of Southern California,...',
          description: "",
          section: "News",},{id: "news-the-sparc-lab-attended-the-confergence-forum-co-hosted-by-the-consortium-for-space-mobility-and-isam-capabilities-in-farifax-va",
          title: 'The SPARC lab attended the Confergence Forum co-hosted by the Consortium for Space...',
          description: "",
          section: "News",},{id: "projects-spacecraft-attitude-control",
          title: 'Spacecraft attitude control',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/research/attitude-control/";
            },},{id: "projects-efficient-mission-design",
          title: 'Efficient mission design',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/research/mission-design/";
            },},{id: "projects-low-power-robotic-construction",
          title: 'Low-power robotic construction',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/research/robotic-construction/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%62%68%75%6E%64%69%79%61@%75%6D%64.%65%64%75", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/harsh-bhundiya-550239b8", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0001-6504-570X", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=1wCSzO0AAAAJ", "_blank");
        },
      },];
