// 每部作品一个稳定 id。路径相对于图鉴首页。经用户确认后维护此表。
window.DOSSIER_CATALOG = [
  {
    id: 'mile-high-club', title: 'Mile High Club', subtitle: '英里高空俱乐部', kind: '交互总分析',
    cover: '../Mile-High-Club-Dossier/media/cover.jpg', entry: '../Mile-High-Club-Dossier/index.html',
    summary: '经营飞机航线、安排机组，跟着一笔客舱订单看小费、航班评级和城市印章怎样变化。',
    extras: [
      { label: '航班纸面推演', url: '../Mile-High-Club-Dossier/index.html#paper' },
      { label: '按摩店与飞机 · 双作及 AI 报告', url: '../Mile-High-Club-Dossier/comparison.html' }
    ]
  },
  { id: 'happy-endings', title: 'Happy Endings', subtitle: '按摩店经营', kind: '交互总分析', cover: 'media/happy-endings.jpg', entry: '../Happy-Endings-Dossier/index.html', summary: '从前台订单、收入与房间上限，追到员工课程、店铺转生和自动经营。', extras: [{label:'同单两种结果',url:'../Happy-Endings-Dossier/index.html#paper'},{label:'员工与课程',url:'../Happy-Endings-Dossier/index.html#story'}] },
  { id: 'freshwomen-s1', title: 'FreshWomen', subtitle: '第一季', kind: '交互总分析', cover: 'media/freshwomen.jpg', entry: '../ShanheReskin/season-dossier/index.html', summary: '沿章节追踪人物关系、场景分岔，以及前面的决定怎样解锁后面的相遇。', extras: [{label:'纸上试玩',url:'../ShanheReskin/paper-prototype/dist/index.html'},{label:'玩家研究',url:'../ShanheReskin/customer-research/report.html'}] },
  { id: 'she-will-punish-them', title: '惩戒魅魔', subtitle: 'She Will Punish Them', kind: '交互总分析', cover: 'media/punish.jpg', entry: '../SheWillPunishThem-Dossier/index.html', summary: '从宫殿出发，查看营救、装备与领地怎样改变下一次远征，再追到对应资产和制作成本。', extras: [{label:'导演画布',url:'../SheWillPunishThem-Dossier/index.html#canvas'},{label:'营救推演',url:'../SheWillPunishThem-Dossier/index.html#expedition'}] },
  { id: 'qunxia-survivors', title: '群侠传：幸存者', subtitle: '玩法与开发顺序', kind: '工程蓝图', cover: 'media/qunxia.jpg', entry: 'readers/qunxia.html', summary: '从选人、走位到波后奖励，查看一局的推进方式、系统依赖和开发顺序。', extras: [{label:'原始 XMind',url:'../群侠传开发工程蓝图（按开发顺序）.xmind'}] },
  { id: 'slotbound', title: 'Slotbound', subtitle: '转运军团', kind: '工程蓝图', cover: 'media/slotbound.jpg', entry: 'readers/slotbound.html', summary: '拆开转动、微调、组军和自动战斗的顺序，逐项核对八个开发阶段的依据与验收条件。', extras: [{label:'原始 XMind',url:'../Slotbound 转运军团系统分析蓝图（按开发顺序）.xmind'}] }
];