export const site = {
  title: "Shuaihang Chen",
  role: "Robotics PhD Candidate",
  affiliation: "Zhongguancun Academy",
  bio: "Policy post-training with low real-robot cost via sim-real co-training, world models, and offline RL.",
  links: {
    github: "https://github.com/bianhua-12/",
    scholar: "https://scholar.google.com/citations?user=mvKthu0AAAAJ&hl=zh-CN",
    x: "https://x.com/shuaihangEAI/",
    rlinf: "https://github.com/RLinf/RLinf",
    chaoYu: "https://zoeyuchao.github.io/",
    weiNanZhang: "https://homepage.hit.edu.cn/zhangweinan",
    dtGroup: "http://81.70.39.211:2611/",
    rlCo: "https://rl-co-training.github.io/",
    laWam: "https://rlinf.github.io/LaWAM/",
    tex3d: "https://vla-attack.github.io/tex3d/",
    steam: "https://rlinf.github.io/steam/",
  },
  emailText: "s-chensh24 [at] bza [dot] edu [dot] cn",
  footer: "Shuaihang Chen, 2024-2026",
};

export type TextSegment = { text: string; href?: string; strong?: boolean };

export type NewsItem = {
  date: string;
  text: TextSegment[];
};

export type Publication = {
  title: string;
  authors: string;
  badge: string;
  imageSrc: string;
  imageAlt: string;
  authorNote?: string;
  venue: string;
  description: string;
  paperHref?: string;
  projectHref?: string;
};

export type EngineeringContribution = {
  eyebrow: string;
  title: string;
  description: string;
  links: { label: string; href: string }[];
};

export const aboutParagraphs: TextSegment[][] = [
  [
    { text: "I am a ", strong: false },
    { text: "Robotics PhD candidate", strong: true },
    { text: " in the joint program between Zhongguancun Academy and Harbin Institute of Technology, advised by " },
    { text: "Chao Yu", href: site.links.chaoYu },
    { text: "." },
  ],
  [
    { text: "My primary research focuses on ", strong: false },
    { text: "policy post-training with low real-robot cost", strong: true },
    {
      text: " for embodied AI. Rather than relying on expensive online real-world rollouts or heavy teleoperation, I study how to effectively improve Vision-Language-Action (VLA) and robot policies through simulation, learned world models, and existing mixed-quality trajectories.",
    },
  ],
  [
    { text: "In this direction, I work on " },
    { text: "offline RL, reward and advantage modeling", strong: true },
    { text: ", and " },
    { text: "world-model-based policy optimization", strong: true },
    {
      text: " to turn mixed-quality trajectories and virtual rollouts into reliable policy-improvement signals. This line of work includes ",
    },
    { text: "STEAM", href: site.links.steam, strong: true },
    { text: " and post-training infrastructure contributions to " },
    { text: "RLinf", href: site.links.rlinf, strong: true },
    { text: "." },
  ],
  [
    { text: "Earlier, I co-developed " },
    { text: "RL-Co", href: site.links.rlCo, strong: true },
    {
      text: ", a two-stage framework for RL-based sim-real co-training of VLA models that drastically reduces real-world demonstration requirements, and contributed to ",
    },
    { text: "LaWAM", href: site.links.laWam, strong: true },
    { text: " on latent world action models." },
  ],
  [
    { text: "Before starting my PhD, I received my B.Eng. in Software Engineering from HIT, where I worked with the " },
    { text: "DT Group", href: site.links.dtGroup },
    { text: " at SCIR-DT under " },
    { text: "Prof. Wei-Nan Zhang", href: site.links.weiNanZhang },
    { text: "." },
  ],
];

export const researchInterests = [
  "Policy post-training with low real-robot cost",
  "RL-based sim-real co-training for VLA models",
  "World-model-based policy optimization",
  "Offline RL and reward/advantage modeling from mixed-quality trajectories",
];

export const newsItems: NewsItem[] = [
  {
    date: "2026.09",
    text: [
      { text: "Our co-first-author paper " },
      { text: "RL-Co", href: site.links.rlCo },
      { text: " was accepted to CoRL 2026." },
    ],
  },
  {
    date: "2026.09",
    text: [
      { text: "A paper I co-authored, " },
      { text: "LaWAM", href: site.links.laWam },
      { text: ", was accepted to CoRL 2026." },
    ],
  },
  {
    date: "2026.09",
    text: [
      { text: "A paper I co-authored, " },
      { text: "Tex3D", href: site.links.tex3d },
      { text: ", was accepted to ACM MM 2026." },
    ],
  },
  {
    date: "2026.02",
    text: [
      { text: "Released " },
      { text: "RL-Co", href: site.links.rlCo },
      { text: ", a sim-real co-training project for reinforcement learning with VLA models." },
    ],
  },
];

export const engineeringContributions: EngineeringContribution[] = [
  {
    eyebrow: "RLinf · Reward infrastructure",
    title: "SGLang-backed VLM reward serving for embodied RL",
    description:
      "Designed and upstreamed an OpenAI-compatible reward worker and a Ray-managed SGLang serving path for history-based VLM rewards. The work includes ManiSkill/Qwen examples, installation and CI coverage, documentation, and 2-GPU end-to-end validation; it also fixes a routing mismatch that could deadlock environment and rollout workers.",
    links: [
      {
        label: "Merged PR #1314",
        href: "https://github.com/RLinf/RLinf/pull/1314",
      },
      {
        label: "Earlier exploration #1128",
        href: "https://github.com/RLinf/RLinf/pull/1128",
      },
      {
        label: "Earlier exploration #1191",
        href: "https://github.com/RLinf/RLinf/pull/1191",
      },
    ],
  },
  {
    eyebrow: "RL-Co · Training correctness",
    title: "Restoring the intended sim-real co-training objective",
    description:
      "Found and fixed a silent optimization bug in RLinf's RL-Co path: the weighted SFT loss was computed and logged but did not contribute to backpropagation. The merged patch restores joint optimization of the reinforcement-learning and supervised objectives.",
    links: [
      {
        label: "Merged bug fix #1368",
        href: "https://github.com/RLinf/RLinf/pull/1368",
      },
      {
        label: "RL-Co project",
        href: "https://rl-co-training.github.io/",
      },
    ],
  },
];

export const publications: Publication[] = [
  {
    title: "STEAM: Self-Supervised Temporal Ensemble Advantage Modeling for Real-World Robot Learning",
    badge: "arXiv 2026",
    imageSrc: "https://rlinf.github.io/steam/assets/img/method.png",
    imageAlt: "STEAM method overview",
    authors: "Zhihao Liu*, Qiuyi Gu*, Yitao Wang, Dongming Qiao, Yixian Zhang, Shuaihang Chen, Liangzhi Shi, Tianxing Zhou, Zefang Huang, Kang Chen, Zhen Guo, Quanlu Zhang, Jincheng Yu, Xiaodan Liang, Guoliang Fan, Yu Wang, Feng Gao, Xinlei Chen†, Chao Yu†",
    authorNote: "* Equal contribution · † Corresponding authors",
    venue: "arXiv preprint, 2026.",
    description: "Self-supervised frame-level advantage modeling for learning from mixed-quality real-robot trajectories.",
    paperHref: "https://arxiv.org/abs/2606.29834",
    projectHref: site.links.steam,
  },
  {
    title: "LaWAM: Latent World Action Models for Efficient Dynamics-Aware Robot Policies",
    badge: "CoRL 2026",
    imageSrc: "https://rlinf.github.io/LaWAM/assets/figures/lawam_overview.png",
    imageAlt: "LaWAM model overview",
    authors: "Jialei Chen, Kai Wang, Kang Chen, Shuaihang Chen, Feng Gao, Wenhao Tang, Zhiyuan Li, Weilin Liu, Zhuyu Yao, Boxun Li, Yuanbo Xu†, Chao Yu†",
    authorNote: "† Corresponding authors",
    venue: "Conference on Robot Learning (CoRL), 2026.",
    description: "Dynamics-aware robot policies conditioned on compact latent visual subgoals.",
    paperHref: "https://arxiv.org/abs/2606.15768",
    projectHref: site.links.laWam,
  },
  {
    title: "Tex3D: Objects as Attack Surfaces via Adversarial 3D Textures for Vision-Language-Action Models",
    badge: "ACM MM 2026",
    imageSrc: "https://vla-attack.github.io/tex3d/image/framework_v4_00.png",
    imageAlt: "Tex3D framework overview",
    authors: "Jiawei Chen*, Simin Huang*, Jiawei Du, Shuaihang Chen, Yu Tian, Mingjie Wei, Chao Yu†, Zhaoxia Yin†",
    authorNote: "* Equal contribution · † Corresponding authors",
    venue: "ACM International Conference on Multimedia (ACM MM), 2026.",
    description: "Physically grounded 3D texture attacks that reveal vulnerabilities in vision-language-action models.",
    paperHref: "https://arxiv.org/abs/2604.01618",
    projectHref: site.links.tex3d,
  },
  {
    title: "Beyond Imitation: Reinforcement Learning-Based Sim-Real Co-Training for VLA Models",
    badge: "CoRL 2026",
    imageSrc: "/img/projects/rl-co.png",
    imageAlt: "RL-Co framework overview",
    authors: "Liangzhi Shi*, Shuaihang Chen*, Feng Gao, Yinuo Chen, Kang Chen, Tonghe Zhang, Hongzhi Zang, Jiakai Zhou, Weinan Zhang, Chao Yu†, Yu Wang†",
    authorNote: "* Equal contribution (co-first authors) · † Corresponding authors",
    venue: "Conference on Robot Learning (CoRL), 2026.",
    description: "A two-stage RL-based sim-real co-training framework for real-world VLA policies.",
    paperHref: "https://arxiv.org/abs/2602.12628",
    projectHref: site.links.rlCo,
  },
];
