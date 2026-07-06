const root = document.documentElement;
const toggle = document.querySelector(".theme-toggle");
const label = document.querySelector(".theme-label");
const languageSelect = document.querySelector("#language-select");

const translations = {
  en: {
    navResume: "Resume",
    navProjects: "Project Experience",
    navAwards: "Honors & Awards",
    navCertificates: "Certificates",
    navContact: "Contact",
    languageLabel: "Language",
    resumeTitle: "Resume",
    downloadResume: "Download Resume",
    skillsHeading: "Skills",
    skill1: "Proficient in AutoCAD, Revit, SketchUp, and Experienced in Dynamo for 3Dmodeling",
    skill2: "Proficient in Word, PowerPoint, Excel, and Bluebeam for office",
    skill3: "Experienced in Lumion and Twinmotion for rendering and animation production",
    skill4: "Skilled in PS and PR for graphic design and video editing",
    skill5: "Ability to identify issues and resolve the problems",
    skill6: "Excellent in teamwork and fast learner",
    educationHeading: "Education",
    edu1Title: "Construction Engineering Technician-Diploma (Co-op: April - August 2025)",
    edu1Date: "2025 Sep. - Present",
    edu1School: "Fanshawe College, London Canada  GPA: 3.17",
    edu1Point1: "Studied in construction methods, materials, and building codes",
    edu1Point2: "Studied in field surveying, such as distance, levelling, etc.",
    edu2Title: "Architecture Design-Bachelor's degree",
    edu2Date: "2012 Sep. - 2017 Jun.",
    edu2School: "Guangzhou University, Canton China  GPA: 3.2",
    edu2Point1: "Architectural planning, interior design, and ergonomics.",
    edu2Point2: "Green buildings, building energy use, interior design, furniture design.",
    workHeading: "Work Experience",
    roleLabel: "Role:",
    roleBim: "BIM Coordinator",
    company1: "Company: Country Garden Holdings Company Limited",
    company2: "Company: Shenzhen Urban Transport Planning Center Co., Ltd",
    descriptionLabel: "Description:",
    cgProject1: "Project: Architectural and structural modeming for an OPPO smartphone factory 2016 - 2017",
    cgP1a: "Created architectural and structural models for the factory",
    cgP1b: "Created glass curtain wall models",
    cgP1c: "Built outdoor scenes and produced animation renderings",
    cgProject2: "Project: Created Revit families for scaffolding 2017 - 2018",
    cgP2a: "Developed parametric scaffolding families in Revit according to company requirements",
    cgP2b: "Prepared user instructions for each Revit family for internal use",
    cgProject3: "Project 3: Created standard floor MEP and Architectural models for residential buildings - 2018",
    cgP3a: "Created standard floor architectural models, including walls, doors, and windows",
    cgP3b: "Modelled electrical and fire protection systems, including lighting, outlets, switches, HVAC, fire pipes, and fire hydrants",
    cgProject4: "Project: MEP modelling for a semiconductor factory 2018 - 2019",
    cgP4a: "Created complete MEP models for the factory and office building",
    cgP4b: "Separated MEP models by floor",
    cgP4c: "Entered parameter information for equipment",
    cgProject5: "Project: Created models for outdoor and basement piping systems 2019 - 2020",
    cgP5a: "Modelled outdoor utilities (water, sewage, fire protection, septic)",
    cgP5b: "Developed basement MEP models",
    cgP5c: "Optimized MEP layouts and resolved clashes to meet clearance requirements",
    cgP5d: "Optimized low-clearance basement areas and documented solutions for design and construction review",
    cgP5e: "Created elevation drawings for complex MEP zones (mechanical rooms, elevator lobbies) for field construction guidance",
    cgProject6: "Project: Simulation and analysis - 2017-2020",
    cgP6a: "Simulated building construction sequences, from excavation and basement setup to upper-floor construction",
    cgP6b: "Conducted basement lighting simulations to meet brightness standards and reduce energy use",
    cgP6c: "Performed rooftop evacuation simulations to ensure safe and timely emergency egress",
    sutpcProject1: "Project: Created precast concrete elements for residential buildings 2020 - 2021",
    sutpcP1a: "Modelled precast concrete (PC) components, including walls, floors, stairs, and balconies",
    sutpcP1b: "Entered default parameters for each PC component and exported data to Excel for factory production",
    sutpcProject2: "Project: Modelled steel pedestrian bridge 2021- 2022",
    sutpcP2a: "Input data for steel bridge components and exported Excel sheets for factory fabrication",
    sutpcProject3: "Project: Modelled elevated bridge/viaduct 2022- 2023",
    sutpcP3a: "Created bridge deck, streetlight, sound barrier, and roadway models using Dynamo",
    projectTitle: "Project Experience",
    awardsTitle: "Honors & Awards",
    certTitle: "Certificates",
    contactTitle: "Contact",
    phoneLabel: "Phone",
    emailLabel: "Email",
    originalLabel: "Original",
    translationLabel: "Translation",
    award2015: "2015 Cross-Strait College Student Design Art Award - Silver Award",
    award2016: "2016 10th Creative China Design Award - Excellence Award",
    award2019: "2019 Smart China International BIM Competition - Second Prize",
    awardPrefab: "2021 National Prefabricated Building Vocational Skills Competition - Third Prize",
    awardRobot: "2021 Robot Application Operation Training",
    awardLongtu: "2021 10th Longtu Cup BIM Competition - Excellence Award",
    awardYoulu: "2021 4th Youlu Cup National BIM Competition - Excellence Award",
    awardPlanning: "2022 Shenzhen Transportation Engineering BIM Innovation Application Planning - Excellent Project",
    awardOperation: "2022 Shenzhen Transportation Engineering BIM Innovation Application Operation - Demonstration Project Award"
  },
  zh: {
    navResume: "个人简历",
    navProjects: "项目经验",
    navAwards: "奖项与荣誉",
    navCertificates: "证书和培训",
    navContact: "联系方式",
    languageLabel: "语言",
    resumeTitle: "个人简历",
    downloadResume: "下载 Resume",
    skillsHeading: "技能",
    skill1: "熟练使用 AutoCAD、Revit、SketchUp，并具有 Dynamo 三维建模经验",
    skill2: "熟练使用 Word、PowerPoint、Excel 和 Bluebeam 进行办公工作",
    skill3: "具有 Lumion 和 Twinmotion 渲染及动画制作经验",
    skill4: "熟练使用 PS 和 PR 进行平面设计和视频编辑",
    skill5: "具备发现问题并解决问题的能力",
    skill6: "优秀的团队协作能力，学习能力强",
    educationHeading: "教育经历",
    edu1Title: "Construction Engineering Technician-Diploma（Co-op：2025 年 4 月 - 8 月）",
    edu1Date: "2025 年 9 月 - 至今",
    edu1School: "Fanshawe College，加拿大伦敦  GPA：3.17",
    edu1Point1: "学习施工方法、材料和建筑规范",
    edu1Point2: "学习现场测量，例如距离测量、水准测量等",
    edu2Title: "建筑设计 - 学士学位",
    edu2Date: "2012 年 9 月 - 2017 年 6 月",
    edu2School: "广州大学，中国广州  GPA：3.2",
    edu2Point1: "建筑规划、室内设计和人体工学。",
    edu2Point2: "绿色建筑、建筑能耗、室内设计、家具设计。",
    workHeading: "工作经历",
    roleLabel: "职位：",
    roleBim: "BIM Coordinator",
    company1: "公司：Country Garden Holdings Company Limited",
    company2: "公司：Shenzhen Urban Transport Planning Center Co., Ltd",
    descriptionLabel: "描述：",
    cgProject1: "项目：OPPO 智能手机厂房建筑与结构建模 2016 - 2017",
    cgP1a: "创建厂房建筑与结构模型",
    cgP1b: "创建玻璃幕墙模型",
    cgP1c: "搭建室外场景并制作动画渲染",
    cgProject2: "项目：创建脚手架 Revit 族 2017 - 2018",
    cgP2a: "根据公司要求开发参数化脚手架 Revit 族",
    cgP2b: "为每个 Revit 族准备内部使用说明",
    cgProject3: "项目 3：创建住宅建筑标准层 MEP 与建筑模型 - 2018",
    cgP3a: "创建标准层建筑模型，包括墙、门和窗",
    cgP3b: "建模电气和消防系统，包括照明、插座、开关、HVAC、消防管道和消火栓",
    cgProject4: "项目：半导体厂房 MEP 建模 2018 - 2019",
    cgP4a: "创建厂房和办公楼完整 MEP 模型",
    cgP4b: "按楼层拆分 MEP 模型",
    cgP4c: "录入设备参数信息",
    cgProject5: "项目：室外及地下室管线系统建模 2019 - 2020",
    cgP5a: "建模室外市政管线（水、污水、消防、化粪池）",
    cgP5b: "开发地下室 MEP 模型",
    cgP5c: "优化 MEP 布局并解决碰撞，以满足净高要求",
    cgP5d: "优化低净高地下室区域，并记录解决方案用于设计和施工审查",
    cgP5e: "为复杂 MEP 区域（机房、电梯厅）创建标高图，用于现场施工指导",
    cgProject6: "项目：模拟与分析 - 2017-2020",
    cgP6a: "模拟建筑施工流程，从土方开挖和地下室施工到上部楼层施工",
    cgP6b: "进行地下室照明模拟，以满足亮度标准并减少能源使用",
    cgP6c: "进行屋顶疏散模拟，确保紧急情况下安全及时疏散",
    sutpcProject1: "项目：为住宅建筑创建装配式混凝土构件 2020 - 2021",
    sutpcP1a: "建模装配式混凝土（PC）构件，包括墙、楼板、楼梯和阳台",
    sutpcP1b: "为每个 PC 构件录入默认参数，并导出数据至 Excel 用于工厂生产",
    sutpcProject2: "项目：钢结构人行桥建模 2021- 2022",
    sutpcP2a: "录入钢桥构件数据，并导出 Excel 表格用于工厂加工",
    sutpcProject3: "项目：高架桥/viaduct 建模 2022- 2023",
    sutpcP3a: "使用 Dynamo 创建桥面、路灯、声屏障和道路模型",
    projectTitle: "项目经验",
    awardsTitle: "奖项与荣誉",
    certTitle: "证书和培训",
    contactTitle: "联系方式",
    phoneLabel: "电话",
    emailLabel: "邮件",
    originalLabel: "原件",
    translationLabel: "译文",
    award2015: "2015 海峡两岸大学生设计艺术奖 - 银奖",
    award2016: "2016 第十届创意中国设计大奖 - 优秀奖",
    award2019: "2019 智慧中国（国际 BIM 大赛）- 二等奖",
    awardPrefab: "2021 全国装配式建筑职业技能竞赛 - 三等奖",
    awardRobot: "2021 机器人应用操作培训",
    awardLongtu: "2021 第十届 BIM 大赛龙图杯 - 优秀奖",
    awardYoulu: "2021 第四届优路杯全国 BIM 大赛 - 优秀奖",
    awardPlanning: "2022 深圳交通工程 BIM 技术创新应用（规划）- 优秀项目",
    awardOperation: "2022 深圳交通工程 BIM 技术创新应用（运维）- 示范项目奖"
  },
  fr: {
    navResume: "CV",
    navProjects: "Expérience de projet",
    navAwards: "Distinctions",
    navCertificates: "Certificats",
    navContact: "Contact",
    languageLabel: "Langue",
    resumeTitle: "CV",
    downloadResume: "Télécharger le CV",
    skillsHeading: "Compétences",
    skill1: "Maîtrise d'AutoCAD, Revit, SketchUp, avec expérience de Dynamo pour la modélisation 3D",
    skill2: "Maîtrise de Word, PowerPoint, Excel et Bluebeam pour le travail de bureau",
    skill3: "Expérience avec Lumion et Twinmotion pour le rendu et la production d'animations",
    skill4: "Compétences en PS et PR pour la conception graphique et le montage vidéo",
    skill5: "Capacité à identifier les problèmes et à les résoudre",
    skill6: "Excellent travail d'équipe et apprentissage rapide",
    educationHeading: "Formation",
    edu1Title: "Construction Engineering Technician-Diploma (Co-op : avril - août 2025)",
    edu1Date: "Sept. 2025 - Présent",
    edu1School: "Fanshawe College, London, Canada  GPA : 3.17",
    edu1Point1: "Étude des méthodes de construction, des matériaux et des codes du bâtiment",
    edu1Point2: "Étude de l'arpentage de terrain, comme les distances, le nivellement, etc.",
    edu2Title: "Design architectural - baccalauréat",
    edu2Date: "Sept. 2012 - Juin 2017",
    edu2School: "Guangzhou University, Canton, Chine  GPA : 3.2",
    edu2Point1: "Planification architecturale, design intérieur et ergonomie.",
    edu2Point2: "Bâtiments verts, consommation énergétique des bâtiments, design intérieur, design de mobilier.",
    workHeading: "Expérience professionnelle",
    roleLabel: "Rôle :",
    roleBim: "Coordinateur BIM",
    company1: "Entreprise : Country Garden Holdings Company Limited",
    company2: "Entreprise : Shenzhen Urban Transport Planning Center Co., Ltd",
    descriptionLabel: "Description :",
    cgProject1: "Projet : modélisation architecturale et structurelle d'une usine de smartphones OPPO 2016 - 2017",
    cgP1a: "Création de modèles architecturaux et structurels pour l'usine",
    cgP1b: "Création de modèles de murs-rideaux en verre",
    cgP1c: "Construction de scènes extérieures et production de rendus animés",
    cgProject2: "Projet : création de familles Revit pour échafaudage 2017 - 2018",
    cgP2a: "Développement de familles paramétriques d'échafaudage dans Revit selon les exigences de l'entreprise",
    cgP2b: "Préparation de guides d'utilisation internes pour chaque famille Revit",
    cgProject3: "Projet 3 : création de modèles MEP et architecturaux d'étage type pour bâtiments résidentiels - 2018",
    cgP3a: "Création de modèles architecturaux d'étage type, incluant murs, portes et fenêtres",
    cgP3b: "Modélisation des systèmes électriques et de protection incendie, incluant éclairage, prises, interrupteurs, HVAC, conduites incendie et hydrants",
    cgProject4: "Projet : modélisation MEP d'une usine de semi-conducteurs 2018 - 2019",
    cgP4a: "Création de modèles MEP complets pour l'usine et l'immeuble de bureaux",
    cgP4b: "Séparation des modèles MEP par étage",
    cgP4c: "Saisie des paramètres des équipements",
    cgProject5: "Projet : création de modèles pour systèmes de tuyauterie extérieurs et de sous-sol 2019 - 2020",
    cgP5a: "Modélisation des réseaux extérieurs (eau, eaux usées, protection incendie, fosse septique)",
    cgP5b: "Développement de modèles MEP de sous-sol",
    cgP5c: "Optimisation des dispositions MEP et résolution des collisions pour respecter les exigences de dégagement",
    cgP5d: "Optimisation des zones de sous-sol à faible hauteur libre et documentation des solutions pour la revue de conception et construction",
    cgP5e: "Création de dessins d'élévation pour zones MEP complexes (salles mécaniques, halls d'ascenseur) afin de guider le chantier",
    cgProject6: "Projet : simulation et analyse - 2017-2020",
    cgP6a: "Simulation des séquences de construction, de l'excavation aux étages supérieurs",
    cgP6b: "Simulation de l'éclairage du sous-sol pour atteindre les standards de luminosité et réduire l'énergie",
    cgP6c: "Simulation d'évacuation en toiture pour assurer une évacuation sécuritaire et rapide",
    sutpcProject1: "Projet : création d'éléments en béton préfabriqué pour bâtiments résidentiels 2020 - 2021",
    sutpcP1a: "Modélisation de composants en béton préfabriqué (PC), incluant murs, planchers, escaliers et balcons",
    sutpcP1b: "Saisie des paramètres par défaut de chaque composant PC et export des données vers Excel pour la production",
    sutpcProject2: "Projet : modélisation d'une passerelle piétonne en acier 2021- 2022",
    sutpcP2a: "Saisie des données des composants de pont en acier et export des feuilles Excel pour la fabrication",
    sutpcProject3: "Projet : modélisation d'un pont surélevé/viaduc 2022- 2023",
    sutpcP3a: "Création du tablier, des lampadaires, des écrans acoustiques et des modèles routiers avec Dynamo",
    projectTitle: "Expérience de projet",
    awardsTitle: "Distinctions",
    certTitle: "Certificats",
    contactTitle: "Contact",
    phoneLabel: "Téléphone",
    emailLabel: "Courriel",
    originalLabel: "Original",
    translationLabel: "Traduction",
    award2015: "2015 Prix d'art et design des étudiants du détroit - Prix argent",
    award2016: "2016 10e Creative China Design Award - Prix d'excellence",
    award2019: "2019 Smart China Concours international BIM - Deuxième prix",
    awardPrefab: "2021 Concours national de compétences en bâtiment préfabriqué - Troisième prix",
    awardRobot: "2021 Formation à l'exploitation d'applications robotiques",
    awardLongtu: "2021 10e Longtu Cup BIM Competition - Prix d'excellence",
    awardYoulu: "2021 4e Youlu Cup National BIM Competition - Prix d'excellence",
    awardPlanning: "2022 Application innovante BIM en transport de Shenzhen (planification) - Projet excellent",
    awardOperation: "2022 Application innovante BIM en transport de Shenzhen (exploitation) - Projet démonstration"
  }
};

function syncThemeLabel() {
  const isDark = root.dataset.theme !== "light";
  label.textContent = isDark ? "Dark" : "Light";
}

function applyLanguage(lang) {
  const dictionary = translations[lang] || translations.en;
  document.documentElement.lang = lang === "zh" ? "zh-CN" : lang === "fr" ? "fr-CA" : "en-CA";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (dictionary[key]) {
      node.textContent = dictionary[key];
    }
  });
}

root.dataset.theme = "dark";
localStorage.setItem("portfolio-theme", "dark");
syncThemeLabel();

toggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = nextTheme;
  syncThemeLabel();
});

const defaultLanguage = "en";
languageSelect.value = defaultLanguage;
localStorage.setItem("portfolio-language", defaultLanguage);
applyLanguage(defaultLanguage);

languageSelect.addEventListener("change", (event) => {
  const lang = event.target.value;
  localStorage.setItem("portfolio-language", lang);
  applyLanguage(lang);
});

const revealItems = document.querySelectorAll(".reveal");
const navLinks = document.querySelectorAll("[data-section-link]");
const navSections = document.querySelectorAll(".nav-section");

document.querySelectorAll("#resume .reveal").forEach((item) => {
  item.classList.add("is-visible");
});

if (window.location.hash === "#resume") {
  requestAnimationFrame(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    setActiveNav("resume");
  });
}

function setActiveNav(sectionId) {
  navLinks.forEach((link) => {
    link.classList.toggle("is-active", link.dataset.sectionLink === sectionId);
  });
}

function updateActiveNavByScroll() {
  const scrollBottom = window.scrollY + window.innerHeight;
  const pageBottom = document.documentElement.scrollHeight - 12;

  if (scrollBottom >= pageBottom) {
    const lastSection = navSections[navSections.length - 1];
    if (lastSection) {
      setActiveNav(lastSection.dataset.nav);
      return;
    }
  }

  const marker = document.querySelector(".site-header")?.getBoundingClientRect().bottom || 80;
  let current = navSections[0]?.dataset.nav;
  let closestDistance = Infinity;

  navSections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    const isCandidate = rect.top <= window.innerHeight * 0.62 && rect.bottom > marker;
    const distance = Math.abs(rect.top - marker);

    if (isCandidate && distance < closestDistance) {
      closestDistance = distance;
      current = section.dataset.nav;
    }
  });

  if (current) {
    setActiveNav(current);
  }
}

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
  );

  revealItems.forEach((item) => revealObserver.observe(item));

  updateActiveNavByScroll();
  window.addEventListener("scroll", updateActiveNavByScroll, { passive: true });
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
  window.addEventListener("scroll", updateActiveNavByScroll, { passive: true });
}

let lastScrollY = -1;
function trackScrollPosition() {
  if (window.scrollY !== lastScrollY) {
    lastScrollY = window.scrollY;
    updateActiveNavByScroll();
  }
  requestAnimationFrame(trackScrollPosition);
}

requestAnimationFrame(trackScrollPosition);
