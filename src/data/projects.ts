import type { L, Text } from '../i18n/locales'

/**
 * Selected software projects (DE / EN / ZH), from Jiayi Fan's CV.
 * `href` / `repo` are optional — links are only rendered when present.
 */
export interface Project {
  title: Text
  /** Short label shown as the domain link text. */
  domain?: string
  role: Text
  description?: Text
  highlights?: Text[]
  stack: string[]
  href?: string
  repo?: string
  /** Photos from the `projects` image collection (`npm run images`). */
  images?: { key: string; alt: Text }[]
}

/** Order and wording follow the CV. */
export const projects: Project[] = [
  {
    title: { en: 'wendyfan.com — Interactive 3D Portfolio', de: 'wendyfan.com — Interaktives 3D-Portfolio', zh: 'wendyfan.com — 交互式 3D 作品集' },
    domain: 'wendyfan.com',
    role: { en: 'Designed and built solo', de: 'Eigenständig gestaltet und entwickelt', zh: '独立设计与开发' },
    highlights: [
      {
        en: 'Designed and built a solar-system portfolio where visitors explore four planets (Engineering, Creative, Journey, Future) through animated camera transitions; fully trilingual (German, English, Chinese).',
        de: 'Portfolio als Sonnensystem: Besucher erkunden vier Planeten (Engineering, Creative, Journey, Future) mit animierten Kamerafahrten; vollständig dreisprachig (Deutsch, Englisch, Chinesisch).',
        zh: '设计并开发了一个太阳系作品集，访客通过动画镜头切换探索四颗星球（工程、创意、旅程、未来）；完整支持德、英、中三种语言。',
      },
      {
        en: 'React, TypeScript, Vite, Three.js / React Three Fiber, GSAP and Framer Motion; procedurally generated planet textures with no external 3D assets.',
        de: 'React, TypeScript, Vite, Three.js / React Three Fiber, GSAP und Framer Motion; prozedural erzeugte Planetentexturen ohne externe 3D-Assets.',
        zh: '使用 React、TypeScript、Vite、Three.js / React Three Fiber、GSAP 和 Framer Motion；星球纹理全部程序化生成，不依赖外部 3D 素材。',
      },
      {
        en: 'First load about 95 KB gzipped with the 3D scene lazy-loaded; lighter rendering on phones, keyboard navigation, reduced-motion support and a non-WebGL fallback.',
        de: 'Erstes Laden ca. 95 KB (gzip), 3D-Szene per Lazy Loading; optimiert für Smartphones, per Tastatur bedienbar, Fallback ohne WebGL.',
        zh: '首次加载约 95 KB（gzip），3D 场景懒加载；手机端轻量渲染，支持键盘导航、减少动态效果设置，以及无 WebGL 时的降级方案。',
      },
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Three.js', 'React Three Fiber', 'GSAP', 'Framer Motion'],
  },
  {
    title: { en: 'RERI — E-Commerce Platform', de: 'RERI — E-Commerce-Plattform', zh: 'RERI — 电商平台' },
    domain: 'rerisnap.com',
    role: { en: 'Built and run independently', de: 'Eigenständig entwickelt und betrieben', zh: '独立开发并运营' },
    highlights: [
      {
        en: 'Live shop in English, German and French: catalogue, customer accounts, order management, admin dashboard.',
        de: 'Online-Shop auf Deutsch, Englisch und Französisch: Katalog, Kundenkonten, Bestellungen, Admin-Dashboard.',
        zh: '已上线的英、德、法三语在线商店：商品目录、客户账户、订单管理、后台管理面板。',
      },
      {
        en: 'React + TypeScript; REST API on Cloudflare Workers + Hono; SQLite (D1); hosted on Cloudflare Pages.',
        de: 'React und TypeScript; REST-API mit Cloudflare Workers und Hono; SQLite (D1); Hosting auf Cloudflare Pages.',
        zh: 'React + TypeScript；基于 Cloudflare Workers + Hono 的 REST API；SQLite（D1）；部署在 Cloudflare Pages。',
      },
    ],
    stack: ['React', 'TypeScript', 'Cloudflare Workers', 'Hono', 'SQLite (D1)', 'Cloudflare Pages'],
    href: 'https://rerisnap.com/',
  },
  {
    title: {
      en: 'MicroDuck — Bipedal Robot, Built Myself',
      de: 'MicroDuck — zweibeiniger Laufroboter, selbst nachgebaut',
      zh: 'MicroDuck — 亲手复刻的双足机器人',
    },
    role: {
      en: 'Open-source design by Pollen Robotics · built and programmed myself',
      de: 'Open-Source-Design von Pollen Robotics · selbst gebaut und programmiert',
      zh: 'Pollen Robotics 开源设计 · 独立组装与编程',
    },
    highlights: [
      {
        en: 'Built the 25 cm two-legged robot: 3D-printed the parts (Bambu Lab) and solved print problems such as warping, assembled 15 servos and the electronics, flashed the software and calibrated servos and IMU. It stands, walks, sits down and gets back up.',
        de: 'Den 25 cm großen Laufroboter selbst gebaut: Teile im 3D-Druck gefertigt (Bambu Lab) und Druckprobleme wie Verzug gelöst, 15 Servos und Elektronik montiert, Software aufgespielt, Servos und IMU kalibriert. Er steht, läuft, setzt sich und steht wieder auf.',
        zh: '亲手搭建这台 25 厘米高的双足机器人：用拓竹 3D 打印全部结构件并解决翘边等打印问题，装配 15 颗舵机和电子部件，刷写系统，完成舵机与 IMU 标定。现在它能站立、行走、坐下并重新站起来。',
      },
      {
        en: 'Debugged on real hardware: limited the neck joint so it no longer tips backwards when sitting, added silicone soles so it can stand back up, and traced a freezing camera to signal errors on the MIPI ribbon cable using kernel logs.',
        de: 'Fehlersuche an der echten Hardware: Halsgelenk begrenzt, damit er beim Hinsetzen nicht nach hinten kippt; Silikonsohlen ergänzt, damit er wieder aufstehen kann; ein einfrierendes Kamerabild per Kernel-Log auf Signalfehler im MIPI-Flachbandkabel zurückgeführt.',
        zh: '在真机上排查问题：限制脖子关节角度，坐下时不再向后倒；脚底加防滑硅胶，让它能重新站起来；通过内核日志把摄像头画面卡死定位到 MIPI 排线的信号错误。',
      },
      {
        en: 'Wrote a voice and text control program in Python: an LLM with tool calling turns free speech such as “walk forward, then nod” into a sequence of robot actions, guarded by the robot’s own safety checks. An offline wake word and command matcher (Vosk) cut the response time for common commands from 6–13 s to about 1–1.5 s.',
        de: 'Ein Sprach- und Textsteuerungsprogramm in Python geschrieben: Ein LLM mit Tool Calling übersetzt freie Sprache wie „geh nach vorn und nick dann“ in eine Folge von Roboteraktionen, abgesichert durch die Sicherheitsprüfungen des Roboters. Ein Offline-Weckwort mit lokaler Befehlserkennung (Vosk) senkt die Reaktionszeit bei häufigen Befehlen von 6–13 s auf etwa 1–1,5 s.',
        zh: '用 Python 编写语音与文字控制程序：大模型通过工具调用，把“往前走，然后点头”这类自由说法拆成一串机器人动作，并复用机器人自带的安全检查；离线唤醒词和本地指令识别（Vosk）让常用指令的响应时间从 6–13 秒缩短到约 1–1.5 秒。',
      },
    ],
    stack: ['Python', 'LLM tool calling', 'Vosk', 'Linux', 'Radxa ZERO 3W', 'Feetech servos', 'IMU', '3D printing'],
    images: [
      { key: 'microduck-01', alt: { en: 'Jiayi with the finished MicroDuck', de: 'Jiayi mit dem fertigen MicroDuck', zh: '我和组装好的 MicroDuck' } },
      { key: 'microduck-02', alt: { en: 'MicroDuck standing on its own', de: 'MicroDuck steht selbstständig', zh: 'MicroDuck 自己站立' } },
      { key: 'microduck-03', alt: { en: 'Assembly and calibration at the desk', de: 'Montage und Kalibrierung am Schreibtisch', zh: '在桌前组装与标定' } },
      { key: 'microduck-04', alt: { en: 'First tests with MicroDuck', de: 'Erste Tests mit MicroDuck', zh: 'MicroDuck 的首次测试' } },
    ],
  },
]

/**
 * Future planet. Every item carries an explicit status so visitors can tell
 * what is being explored, what is being learned, and what is only planned.
 * Nothing here is presented as finished or shipped.
 */
export type FutureStatus = 'exploring' | 'learning' | 'planned'

export interface FutureItem {
  title: Text
  text: Text
  status?: FutureStatus
  tags?: Text[]
}

export const exploring: FutureItem[] = [
  {
    title: { en: 'Physical AI & Embodied Intelligence', de: 'Physical AI & verkörperte Intelligenz', zh: '物理 AI 与具身智能' },
    text: {
      en: 'Exploring Physical AI and embodied intelligence by bringing AI into the physical world. I’m interested in building intelligent interactive systems that connect AI models, software, sensors, and hardware, starting with the MicroDuck project.',
      de: 'Ich beschäftige mich mit Physical AI und verkörperter Intelligenz – damit, KI in die physische Welt zu bringen. Mich interessieren intelligente, interaktive Systeme, die KI-Modelle, Software, Sensoren und Hardware verbinden – angefangen mit dem Projekt MicroDuck.',
      zh: '探索物理 AI 与具身智能，把 AI 带入真实的物理世界。我希望构建连接 AI 模型、软件、传感器与硬件的智能交互系统，并从 MicroDuck 项目开始。',
    },
    status: 'exploring',
    tags: [
      { en: 'Physical AI', de: 'Physical AI', zh: '物理 AI' },
      { en: 'Embodied AI', de: 'Embodied AI', zh: '具身智能' },
      { en: 'Robotics', de: 'Robotik', zh: '机器人' },
      { en: 'Edge AI', de: 'Edge AI', zh: '边缘 AI' },
      { en: 'Human-Robot Interaction', de: 'Mensch-Roboter-Interaktion', zh: '人机交互' },
    ],
  },
  {
    title: { en: 'Edge & serverless', de: 'Edge & Serverless', zh: '边缘计算与 Serverless' },
    text: {
      en: 'Building on Cloudflare Workers, Hono and D1 — the stack behind RERI.',
      de: 'Entwicklung mit Cloudflare Workers, Hono und D1 – der Stack hinter RERI.',
      zh: '基于 Cloudflare Workers、Hono 和 D1 进行开发——RERI 背后的技术栈。',
    },
  },
  {
    title: { en: 'Creative coding', de: 'Creative Coding', zh: '创意编程' },
    text: {
      en: 'Using 3D and the web as a canvas — this site is one of those experiments.',
      de: 'Das Web und 3D als Leinwand – diese Website ist eines dieser Experimente.',
      zh: '把 3D 和 Web 当作画布——这个网站就是其中一个实验。',
    },
  },
]

export const currentlyLearning: FutureItem = {
  title: { en: 'Rust, Robotics & Embedded Systems', de: 'Rust, Robotik & Embedded Systems', zh: 'Rust、机器人与嵌入式系统' },
  text: {
    en: 'Exploring Rust, robotics, and embedded systems to better understand how software interacts with hardware, sensors, and physical devices.',
    de: 'Ich lerne Rust, Robotik und Embedded Systems, um besser zu verstehen, wie Software mit Hardware, Sensoren und physischen Geräten zusammenspielt.',
    zh: '学习 Rust、机器人与嵌入式系统，更好地理解软件如何与硬件、传感器和物理设备交互。',
  },
  status: 'learning',
  tags: ['Rust', { en: 'Robotics', de: 'Robotik', zh: '机器人' }, { en: 'Embedded systems', de: 'Embedded Systems', zh: '嵌入式系统' }],
}

export interface PlannedProject extends FutureItem {
  focus: L[]
  stage: L
  note: L
}

export const nextProject: PlannedProject = {
  title: {
    en: 'MicroDuck — Giving the Robot Senses',
    de: 'MicroDuck — dem Roboter Sinne geben',
    zh: 'MicroDuck — 让机器人拥有感官',
  },
  text: {
    en: 'MicroDuck already walks and follows voice commands. Next it should see, sense distance and talk back, so it can answer a question like “what’s in front of you?”',
    de: 'MicroDuck läuft bereits und folgt Sprachbefehlen. Als Nächstes soll er sehen, Abstände messen und antworten können – etwa auf die Frage „Was ist vor dir?“',
    zh: 'MicroDuck 已经能走路，也能听懂语音指令。下一步是让它看得见、能测距、会说话，能回答“你前面有什么？”这样的问题。',
  },
  status: 'planned',
  focus: [
    { en: 'Camera vision', de: 'Kamerabild und Bilderkennung', zh: '摄像头视觉' },
    { en: 'Distance sensing (ToF)', de: 'Abstandsmessung (ToF)', zh: 'ToF 测距' },
    { en: 'Spoken replies through a speaker', de: 'Gesprochene Antworten über Lautsprecher', zh: '通过喇叭语音回答' },
    { en: 'Faster speech recognition', de: 'Schnellere Spracherkennung', zh: '更快的语音识别' },
  ],
  stage: { en: 'Robot built · senses next', de: 'Roboter gebaut · Sinne als Nächstes', zh: '机器人已完成 · 下一步是感官' },
  note: {
    en: 'The robot itself is built and working. The points above are next goals, not finished features.',
    de: 'Der Roboter selbst ist gebaut und funktioniert. Die Punkte oben sind die nächsten Ziele, keine fertigen Funktionen.',
    zh: '机器人本身已经组装完成并能正常工作；以上几点是下一步目标，还不是已完成的功能。',
  },
}
