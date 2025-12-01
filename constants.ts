import { SlideContent } from './types';

// Using string paths directly because the environment does not support 
// ES Module imports for image files (e.g. import x from './1.png').
const img1 = './1.png';
const img2 = './2.png';
const img3 = './3.png';

export const SLIDES: SlideContent[] = [
  {
    id: 1,
    title: "地球 online",
    subtitle: "Life is just a game 人生只是一场游戏",
    text: [],
    layout: 'cover',
    imageUrl: 'https://picsum.photos/seed/earth/800/600', 
  },
  {
    id: 2,
    title: "项目创作者",
    subtitle: "Who am I",
    text: [
      "叶晓莹",
      "计算认知神经科学研究者",
      "研究大脑如何像计算机一样处理信息，探索人类认知的边界。",
    ],
    layout: 'profile',
    imagePrompt: "A cat with a seagull on its head",
    imageUrl: img1,
  },
  {
    id: 3,
    title: "海鸥文学",
    subtitle: "Going to the pier",
    text: [
      "海鸥，你带我走吧",
      "我只想变成一根薯条，被海鸥叼走，抛下我的final。",
      "我是一根不完美的薯条，因为浸泡着深秋的空气一点点软掉，但海鸥不会介意。它高兴地带我去往远方，我就可以假装自己是一根会飞的、超凡脱俗的、摆脱了沉重引力的薯条，自由地划过天空。",
      "我将骄傲地俯视树冠、屋顶和人类的脑袋，甚至有机会看一眼真正的海。",
      "我们会在金色的阳光里呼啸而过。"
    ],
    layout: 'content-left',
    imagePrompt: "Seagull comic strip",
    imageUrl: img2,
  },
  {
    id: 4,
    title: "现代青年",
    subtitle: "Modern Youth Philosophy",
    text: [
      "“人生的意义是去码头搞点薯条”",
      "这个说法源自一个网络流行梗。海鸥文学的背后，指引着背后的时代化意义：在宏观叙事逐渐被消解的当下，奋斗主义带来的回报越来越不稳定。",
      "“地球online”或许是人生意义感的另外一个最优解，把人生当作开放世界游戏，来理解和管理它。",
      "用游戏语言重写了对现实生活的认知，把原本高压的现实，翻译成一张可导航的地图、一串可以慢慢打完的副本与任务。",
      "Rokid 就是游戏的最佳助手，辅助我们通关这场大型 MMORPG。",
      "这是一种萨特的观点——人生本无预设意义，但我们可以通过行动赋予意义。哪怕只是“搞点薯条”，也是一种主动选择的生活态度。"
    ],
    layout: 'content-right',
    imagePrompt: "Earth Online meme image",
    imageUrl: img3,
  },
  {
    id: 5,
    title: "Player Menu",
    subtitle: "Status & Quests",
    text: [
      // Tab 1: Server Info
      "全球80亿玩家同时在线，服务器运行超过40亿年！在这里，每个玩家从呱呱坠地开始，解锁成长、学习和生活的各种关卡，直到生命值归零。\n\n注：世俗的主线任务只是上几代老玩家总结的版本攻略，请用心发现每个阶段属于自己的主线任务，过程中可能触发各种隐藏支线和成就。",
      
      // Tab 2: Guide
      "1. 请努力维护自己的身心健康，保持良好的游戏体验\n2. 尽情地探索世界，解锁更多可能发生的剧情\n3. 不要困在某个NPC的剧情里，忘记了自我探索\n4. 时刻谨记“只有你自己是这个世界的主角”",
      
      // Tab 3: System Rules
      "⚠ HARDCORE MODE ENABLED\n\n在本场游戏当中你是安全的，死亡只是从地球Online下线。\n但每个账号不存在存档、复活，一旦下线无法再次登录。\n\n所以，请务必珍惜本次机会，实现属于你的游戏体验！"
    ],
    layout: 'rpg-menu',
    // Using a DiceBear pixel avatar for the character sheet
    imageUrl: 'https://api.dicebear.com/9.x/pixel-art/svg?seed=Player1&backgroundColor=b6e3f4',
  },
  {
    id: 6,
    title: "我们的愿景",
    subtitle: "Like The Legend of Zelda",
    text: [
      "我们的设想更像《塞尔达》：不是给玩家一条被规定好的道路，而是用故事、积分与收集机制在环境里放下细微的方向感，让他们在自由行动中自然走向属于自己的主线。",
      "Rokid 在《地球Online》中承担的不是指挥者，而是同行者——在适合的时刻用现实世界的能力，如支付、导航、理解他人与理解世界，轻轻调整玩家的生活难度。",
      "它不会推着玩家前进，只是在旁边点亮那些容易被忽略的路标，让人慢慢从惯性的生活里醒来，重新获得自主与自由。"
    ],
    layout: 'rokid-buff', 
    imageUrl: 'https://api.dicebear.com/9.x/pixel-art/svg?seed=Adventurer&backgroundColor=ffdfbf',
  },
  {
    id: 7,
    title: "系统觉醒",
    subtitle: "System Awakening // Log Entry 0x7E2",
    text: [
      "在一次普通的启动过程中，用户的 Rokid 眼镜突然出现了轻微的画面偏移，本应加载的界面短暂地被不明信号覆盖，像是某种底层程序意外浮现。",
      "同时，眼镜再次发出不属于系统默认范式的提示——语调冷静，却与设备原生交互不一致：\"检测到现实解析误差，需要你的协助。\"",
      "从那之后，眼镜开始要求使用者记录两项最基础的日常数据：睡眠时间与每日两餐的图像。原因不明，解释缺失，但随着用户持续记录，原先的视觉噪点逐渐收敛，而眼镜也在后台逐步解锁本不该存在的界面层级。",
      "最终，在一次深夜的更新中，屏幕呈现出一条系统从未公开过的讯息：\"地球Online 已启动。你已被识别为具备观测能力的玩家。\"",
      "自此以后，日常生活与某个隐匿的现实层级开始重叠，而 Rokid，也似乎不仅是一台设备，而是某种正尝试引导使用者进入真实结构的入口。"
    ],
    layout: 'video-slide',
    videoUrl: './gamestart.mp4', 
  },
  {
    id: 8,
    title: "新手村任务",
    subtitle: "Beginner Village Quests",
    text: [
      "在构建《地球Online》的新手村时，我们最终把\"睡觉\"和\"吃饭\"放在最初的两项任务，并不是为了简单，而是因为任何玩家想要理解一个世界，必须先让自己的也就是身体稳定运行。",
      "在现实世界中，人们常以为困顿、焦虑或情绪波动来自外界，但更多时候，它们只是最基础的节律被打乱后的系统性噪音。睡眠是意识的重启点，饮食是能量的输入，而这两件事的记录能让 Rokid 最准确地捕捉玩家与世界之间的偏差。",
      "我们不从宏大的目标开始，也不要求用户立刻改变什么，而是让他先\"看清自己的节奏\"。当这两个最微小、最日常的行为被重新观察，玩家的XP就会开始上升。也只有在XP稳定之后，他才有能力进入《地球Online》的下一层。",
      "因此，新手村从吃饭与睡觉开始——不是降维，而是回到一切叙事的起点：让玩家真正上线。"
    ],
    layout: 'content-left',
    imageUrl: './8.png',
    imagePrompt: "Pixel art cozy bedroom scene with food"
  },
  {
    id: 9,
    title: "功能演示",
    subtitle: "Feature Demo: Meal Record & XP",
    text: [],
    layout: 'dual-vertical-images',
    // Placeholders for vertical images
    imageUrl: './meal.mp4',
    isImageVideo: true,
    secondImageUrl: './XP ACCUMULATION.mov',
    isSecondImageVideo: true
  },
  {
    id: 10,
    title: "Level Up! 2000 XP 达成",
    subtitle: "系统升级：感知校准完成 (System Calibrated)",
    text: [
      "🔓 天赋模型觉醒 (Talent Model): 不再做问卷。系统基于你的生物节律，解析出你是“探索型”还是“建造型”玩家。",
      "📜 攻略图书馆 (Quest Library): 解锁人类文明的“存档”。看看历史上和你相似天赋的玩家（哲学家、艺术家）是如何通关的。",
      "🌳 现实技能树 (Reality Skill Tree): 拒绝无意义社交？独自用餐？每一个真实行动，都在点亮技能树的节点。"
    ],
    layout: 'skill-tree',
  },
  {
    id: 11,
    title: "Rokid Vision",
    subtitle: "现实世界的“UI 层” (The UI Layer of Reality)",
    text: [
      "📍 智能标签 (Smart Tags): 视线所及，信息浮现。推荐指数 98% (安静/适合独处)。",
      "🗺️ 图鉴收集 (Collection): 自动收录足迹，点亮地图。新地点发现！",
      "✨ 隐藏任务 (Hidden Quest): 发现日常中的非日常。附近的剧情碎片等你拾取。",
      "🛠️ 实用工具 (Utilities): 导航、支付、天气，自然融入视野边缘。"
    ],
    layout: 'ar-vision',
    imageUrl: 'https://picsum.photos/seed/pixelcity/1000/800', // Pixel city street
  }
];