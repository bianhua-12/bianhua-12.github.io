export const site = {
  title: "Shuaihang Chen",
  role: "Ph.D. Student",
  affiliation: "Zhongguancun Academy × HIT",
  bio: "Reinforcement learning post-training for multimodal interactive policies — reward modeling & evaluation, offline RL, and world-model-based RL.",
  links: {
    github: "https://github.com/bianhua-12/",
    scholar: "https://scholar.google.com/citations?user=mvKthu0AAAAJ&hl=zh-CN",
    x: "https://x.com/shuaihangEAI/",
    rlinf: "https://github.com/RLinf/RLinf",
    ediLab: "https://thusigs-edi-lab.github.io/team/",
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
    { text: "Ph.D. student", strong: true },
    { text: " in the joint program between Beijing Zhongguancun Academy and Harbin Institute of Technology, conducting research in the " },
    { text: "EDI Lab", href: site.links.ediLab },
    { text: " at Tsinghua Shenzhen International Graduate School (Tsinghua SIGS), advised by " },
    { text: "Chao Yu", href: site.links.chaoYu },
    { text: "." },
  ],
  [
    { text: "My primary research focuses on ", strong: false },
    { text: "reinforcement learning (RL) post-training for multimodal interactive policies", strong: true },
    {
      text: ", spanning ",
    },
    { text: "reward modeling and closed-loop evaluation", strong: true },
    { text: ", " },
    { text: "offline RL", strong: true },
    { text: ", and " },
    { text: "world-model-based RL (Model-based RL)", strong: true },
    {
      text: ". I focus on addressing reward misalignment, reward hacking, and optimization stability in long-horizon post-training.",
    },
  ],
  [
    {
      text: "My work includes ",
    },
    { text: "STEAM", href: site.links.steam, strong: true },
    { text: " on self-supervised advantage modeling from mixed-quality trajectories, as well as open-source post-training contributions to " },
    { text: "RLinf", href: site.links.rlinf, strong: true },
    { text: " covering VLM reward serving and training correctness fixes." },
  ],
  [
    { text: "Earlier, I co-developed " },
    { text: "RL-Co", href: site.links.rlCo, strong: true },
    {
      text: ", a two-stage paradigm for RL-based sim-real co-training with real-data regularization anchoring, and contributed to ",
    },
    { text: "LaWAM", href: site.links.laWam, strong: true },
    { text: " on latent world action models." },
  ],
  [
    { text: "Before starting my Ph.D., I received my B.Eng. in Software Engineering from HIT, where I worked on " },
    { text: "LLM Multi-Agent Systems and social simulation", strong: true },
    { text: " with the " },
    { text: "DT Group", href: site.links.dtGroup },
    { text: " at SCIR-DT under " },
    { text: "Prof. Wei-Nan Zhang", href: site.links.weiNanZhang },
    { text: "." },
  ],
];

export const researchInterests = [
  "Multimodal RL Post-Training",
  "Reward Modeling & Closed-Loop Evaluation",
  "Offline RL & World-Model-Based RL",
];

export const newsItems: NewsItem[] = [
  {
    date: "2026.12",
    text: [
      { text: "A paper I co-authored, " },
      { text: "STEAM", href: site.links.steam },
      { text: ", was accepted to ICLR 2027." },
    ],
  },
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
    badge: "ICLR 2027",
    imageSrc: "https://rlinf.github.io/steam/assets/img/method.png",
    imageAlt: "STEAM method overview",
    authors: "Zhihao Liu*, Qiuyi Gu*, Yitao Wang, Dongming Qiao, Yixian Zhang, Shuaihang Chen, Liangzhi Shi, Tianxing Zhou, Zefang Huang, Kang Chen, Zhen Guo, Quanlu Zhang, Jincheng Yu, Xiaodan Liang, Guoliang Fan, Yu Wang, Feng Gao, Xinlei Chen†, Chao Yu†",
    authorNote: "* Equal contribution · † Corresponding authors",
    venue: "International Conference on Learning Representations (ICLR), 2027.",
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
