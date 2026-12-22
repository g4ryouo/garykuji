/* ==========================================================================
   Gary's 35th Birthday｜PUBG 空投一番賞
   Flare Gun -> Parachute Drop -> Auto-Open Crate -> Tier-Specific Pop Engine
   ========================================================================== */

const STORAGE_KEY = 'gary35_pubg_kuji_v32';
// Weight for each SP ticket relative to ordinary tickets.
// With 147 ordinary tickets and three SP tickets, each SP starts at 0.4%.
const SP_TICKET_WEIGHT = 147 * 0.004 / (1 - 3 * 0.004);

const CHALLENGERS = [
  // IMBA (1, 3, 4, 5, 10, 11, 12, 15, 18, 20)
  { nick: 'Mathew', real: '梁廷達', group: 'imba' },
  { nick: 'Andy', real: 'Andy Tsai', group: 'imba' },
  { nick: 'Anne', real: '宋安妮', group: 'imba' },
  { nick: 'Hayes', real: '蔡宇軒', group: 'imba' },
  { nick: 'Connie', real: '邱郁庭', group: 'imba' },
  { nick: 'Mike', real: '', group: 'imba' },
  { nick: 'Koning', real: '', group: 'imba' },
  { nick: 'Nicky', real: 'Nicky Pacl', group: 'imba' },
  { nick: 'Emily', real: '', group: 'imba' },
  { nick: 'Cindy', real: '柳昕逸', group: 'imba' },
  // 麻吉們 (12 人，不含壽星)
  { nick: 'ZOD', real: '張博誠', group: 'maji' },
  { nick: '宏彬', real: '', group: 'maji' },
  { nick: 'KaiKai', real: '許庭愷', group: 'maji' },
  { nick: '承儒', real: '吳承儒', group: 'maji' },
  { nick: '二哈', real: '吳政霆', group: 'maji' },
  { nick: '烏龍', real: '莊子鈞', group: 'maji' },
  { nick: '小恩', real: '', group: 'maji' },
  { nick: '凱爾', real: '', group: 'maji' },
  { nick: '尚尚', real: '', group: 'maji' },
  { nick: '濱濱', real: '周澗濱', group: 'maji' },
  { nick: 'Lyla', real: '楊雅琍', group: 'maji' },
  { nick: 'Danny', real: '', group: 'maji' }
];

let challengerGroupFilter = 'all';

const DEFAULT_PRIZES = [
  {
    id: 'SP2',
    tier: 'SP-1 賞',
    name: '京城之霜 頂級抗老撫紋美肌雙盒組',
    subtitle: '超維 A 微晶冰錐撫紋貼（3對裝）＋ 60植萃十全頂級全能乳（32ml）',
    description: '牛爾老師旗下頂級奢華保養雙入組！包含專利 3,000 支溶解型微晶冰錐撫紋貼（官方牌價 NT$2,700）＋ 60 植萃十全頂級全能乳 32ml（市價 NT$540）！',
    maxValue: 3240,
    valueLabel: '最高預估價值',
    total: 1,
    category: 'sp',
    luxury: true,
    contain: true,
    image: './assets/prize-sp-jingcheng-patch.png',
    previewImage: './assets/prize-sp-jingcheng-moisturizer32.jpg',
    previewImageAlt: '京城之霜 60植萃十全頂級全能乳 32ml',
    callout: 'WINNER WINNER! LUXURY AIRDROP!!',
    flavor: '💎 頂級保養雙盒組！最高預估價值 NT$3,240！',
    beamColor: 'rgba(255, 211, 77, 0.9)',
    smokeColor: 'rgba(255, 45, 45, 0.85)',
    gallery: [
      { label: '超維 A 微晶冰錐撫紋貼 3對裝', value: 2700, image: './assets/prize-sp-jingcheng-patch.png' },
      { label: '60植萃十全頂級全能乳 32ml', value: 540, image: './assets/prize-sp-jingcheng-moisturizer32.jpg' }
    ]
  },
  {
    id: 'SP3',
    tier: 'SP-2 賞',
    name: '《英雄聯盟》Riot 官方 脈衝火焰 伊澤瑞爾 公仔',
    subtitle: '2013 絕版收藏級｜約 30cm 大尺寸 PVC 能量波底座',
    description: 'Riot Games 2013 年經典絕版大尺寸官方公仔（約 30cm）！附藍色半透明脈衝能量特效底座，LOL 玩家回憶殺神賞！',
    maxValue: 2500,
    valueLabel: '最高預估價值',
    total: 1,
    category: 'sp',
    contain: true,
    image: './assets/prize-sp-ezreal.jpg?v=2',
    callout: 'WINNER WINNER! PULSEFIRE AIRDROP!!',
    flavor: '⚡ 該展現真正的技術了！絕版脈衝火焰伊澤瑞爾！',
    beamColor: 'rgba(77, 141, 255, 0.92)',
    smokeColor: 'rgba(110, 198, 255, 0.88)'
  },
  {
    id: 'LAST_ONE',
    tier: 'LAST ONE 最後賞',
    name: 'ちいかわ 小八滿滿賞 A 賞 超 BIG 娃娃（要拍囉—！！！）',
    subtitle: '全長約 48cm 拿相機超巨型小八｜抽完最後一抽直接帶走！',
    description: '日本官方線上抽《ハチワレだらけくじ》最高級 A 賞超 BIG 絨毛娃娃！本獎項為「最後賞」，不佔一般籤數——誰抽出全場最後 1 張空投籤清台，就直接把這隻超巨型小八免費抱回家！',
    maxValue: 3200,
    valueLabel: '最高預估價值',
    total: 0,
    isLastOne: true,
    category: 'sp',
    contain: true,
    image: './assets/prize-sp-hachiware.jpg',
    callout: 'LAST ONE!! 清台免費抱走超大小八!!',
    flavor: '👑 恭喜清台！LAST ONE 超大小八免費送給你！',
    beamColor: 'rgba(110, 198, 255, 0.92)',
    smokeColor: 'rgba(255, 211, 77, 0.88)'
  },
  {
    id: 'A',
    tier: 'A 賞',
    name: '一番賞 JOJO《THE★JOJO WORLD》D 賞 東方仗助 公仔',
    subtitle: '日版一番賞｜第四部《不滅鑽石》金色座椅立體化',
    description: 'THE★JOJO WORLD 限定新繪插畫立體化！東方仗助優雅坐於金色雕花座椅上，細緻塗裝與收藏價值極高。',
    maxValue: 1700,
    total: 1,
    category: 'grand',
    contain: true,
    image: './assets/prize-a-josuke.jpg',
    callout: 'HIGH-VALUE CARE PACKAGE!!',
    flavor: '👑 第四部人氣王！嘟啦啦啦！',
    beamColor: 'rgba(242, 169, 0, 0.88)',
    smokeColor: 'rgba(242, 169, 0, 0.8)'
  },
  {
    id: 'A_BULY',
    spUpgrade: true,
    tier: 'SP-3 賞',
    name: 'BULY 1803 鳶尾花香氛身體油 Huile Antique Iris',
    subtitle: '法國香氛保養｜鳶尾花香｜復古禮盒裝',
    description: 'BULY Huile Antique Iris 鳶尾花香氛身體油，復古禮盒裝。美國官方190ml售價 US$67，本活動估值 NT$2,300，容量以現場瓶身標示為準。',
    maxValue: 2300,
    valueLabel: '活動估值',
    total: 1,
    category: 'sp',
    luxury: true,
    contain: true,
    image: './assets/prize-sp-buly-official.jpg',
    callout: 'LUXURY CARE PACKAGE!!',
    flavor: '🌸 法式鳶尾香氛身體保養帶回家！',
    beamColor: 'rgba(242, 169, 0, 0.88)',
    smokeColor: 'rgba(255, 211, 77, 0.8)'
  },
  {
    id: 'B',
    tier: 'B 賞',
    name: 'GSC 黏土人 #2820《遊戲王》城之內克也',
    subtitle: 'Good Smile Company｜3 種替換臉，含經典顏藝下巴臉！',
    description: '網路迷因界傳說！GSC 正版黏土人城之內克也，附三種替換臉、決鬥盤與卡牌配件，含經典下巴顏藝表情，抽到直接笑翻全場！',
    maxValue: 1450,
    total: 1,
    category: 'grand',
    contain: true,
    image: './assets/prize-b-jonouchi.jpg',
    callout: 'HIGH-VALUE CARE PACKAGE!!',
    flavor: '😂 完美城之內顏藝降臨！笑翻全場！',
    beamColor: 'rgba(242, 169, 0, 0.88)',
    smokeColor: 'rgba(242, 169, 0, 0.8)',
    gallery: [
      { label: '經典顏藝下巴臉', value: 1450, image: './assets/prize-b-jonouchi.jpg' },
      { label: '正常決鬥表情', value: 1450, image: './assets/prize-b-jonouchi-official.jpg' }
    ]
  },
  {
    id: 'C',
    tier: 'C 賞',
    name: '一番賞 JOJO《THE★JOJO WORLD》B 賞 喬瑟夫・喬斯達 公仔',
    subtitle: '日版一番賞｜第二部《戰鬥潮流》經典二喬座椅公仔',
    description: '身穿帥氣背心、帶著招牌自信笑容坐於金色王座上的年輕二喬！收藏控必搶。',
    maxValue: 1400,
    total: 1,
    category: 'grand',
    contain: true,
    image: './assets/prize-b-joseph-official.jpg',
    callout: 'HIGH-VALUE CARE PACKAGE!!',
    flavor: '⚡ 你的下一句話是「我抽到大獎了！」',
    beamColor: 'rgba(242, 169, 0, 0.88)',
    smokeColor: 'rgba(242, 169, 0, 0.8)'
  },
  {
    id: 'D',
    tier: 'D 賞',
    name: '一番賞 JOJO《THE★JOJO WORLD》A 賞 喬納森・喬斯達 公仔',
    subtitle: '日版一番賞｜第一部《幻影血脈》初代紳士喬納森',
    description: '系列原點初代 JOJO！紳士西裝造型配金色典雅座椅，與二喬、仗助擺在一起氣場無敵。',
    maxValue: 1300,
    total: 1,
    category: 'grand',
    contain: true,
    image: './assets/prize-c-jonathan-official.jpg',
    callout: 'HIGH-VALUE CARE PACKAGE!!',
    flavor: '✨ 黃金精神！初代紳士降臨！',
    beamColor: 'rgba(242, 169, 0, 0.88)',
    smokeColor: 'rgba(242, 169, 0, 0.8)'
  },
  {
    id: 'E',
    tier: 'E 賞',
    name: '一番賞 排球少年《烏野的未來》A 賞 日向翔陽 公仔',
    subtitle: '日版一番賞｜烏野高校黑球衣 × 肩披外套造型',
    description: '身著烏野高校黑色球衣、肩披隊服外套並伴隨烏鴉元素的帥氣立體化日向翔陽！',
    maxValue: 1000,
    total: 1,
    category: 'grand',
    contain: true,
    image: './assets/prize-d-hinata.png',
    callout: 'HIGH-VALUE CARE PACKAGE!!',
    flavor: '🏐 飛吧！烏野最強誘餌登場！',
    beamColor: 'rgba(242, 169, 0, 0.88)',
    smokeColor: 'rgba(255, 115, 0, 0.8)'
  },
  {
    id: 'E_SHIRAKUMO',
    tier: 'E 賞',
    name: '一番賞《我的英雄學院之非法英雄》D 賞 白雲朧 學生 MASTERLISE',
    subtitle: '日版一番賞｜雄英高校制服造型｜約 25cm',
    description: 'BANDAI SPIRITS MASTERLISE 系列，重現白雲朧學生時期的雄英高校制服造型。',
    maxValue: 1500,
    total: 1,
    category: 'grand',
    contain: true,
    image: './assets/prize-e-shirakumo.jpg',
    callout: 'HIGH-VALUE CARE PACKAGE!!',
    flavor: '☁ 白雲朧！雄英高校學生時代登場！',
    beamColor: 'rgba(242, 169, 0, 0.88)',
    smokeColor: 'rgba(110, 198, 255, 0.8)'
  },
  {
    id: 'F',
    tier: 'F 賞',
    name: 'HUNTER×HUNTER 獵人 Grandista 奇犽 大型公仔',
    subtitle: 'Banpresto Grandista｜約 25cm 超高份量感暗殺者造型',
    description: '主打壓倒性大尺寸與高密度雕刻的 Grandista 系列！完美還原奇犽冷冽空虛的暗殺者眼神與細節，單獨登場氣場滿點。',
    maxValue: 850,
    total: 1,
    category: 'grand',
    contain: true,
    image: './assets/prize-e-killua.jpg',
    callout: 'TACTICAL FIGURE DROP!!',
    flavor: '⚡ 神速開箱！25cm 大隻奇犽帶回家！',
    beamColor: 'rgba(242, 169, 0, 0.88)',
    smokeColor: 'rgba(77, 141, 255, 0.82)'
  },
  {
    id: 'G',
    tier: 'G 賞',
    name: 'ちいかわ × 三麗鷗聯名 BIG 娃娃自選（共 2 隻）',
    subtitle: '小桃 × 庫洛米 BIG 娃娃 ／ 小八 × Hello Kitty BIG 娃娃',
    description: '超人氣三麗鷗聯名限定 BIG 娃娃！共 2 款（小桃×庫洛米、小八×Hello Kitty），先抽先挑，女生朋友必搶！',
    maxValue: 1200,
    total: 2,
    category: 'chiikawa',
    contain: true,
    image: './assets/prize-f-kuromi-official.jpg',
    previewImage: './assets/prize-g-kitty-hachiware-official.jpg',
    previewImageAlt: '小八 × Hello Kitty BIG 娃娃',
    callout: 'SANRIO × CHIIKAWA DROP ★',
    flavor: '🎀 超搶手三麗鷗聯名 BIG 娃娃！',
    beamColor: 'rgba(255, 143, 177, 0.9)',
    smokeColor: 'rgba(110, 198, 255, 0.85)',
    gallery: [
      { label: '小桃×庫洛米', value: 1200, image: './assets/prize-f-kuromi-official.jpg' },
      { label: '小八×Kitty', value: 750, image: './assets/prize-g-kitty-hachiware-official.jpg' }
    ]
  },
  {
    id: 'H',
    tier: 'H 賞',
    name: '日版人氣景品公仔自選（共 12 隻）',
    subtitle: '爆豪／宿儺／轟焦凍 Ⅱ×2／善逸火雷神×2／渡我／神速奇犽／降谷零／黑暗大法師／黑魔導女孩',
    description: '日版人氣景品公仔共 12 隻，包含 SK JAPAN HereDitail 黑魔導女孩奶油配色版（約 18cm，預估 NT$550）。點下方圖鑑可看全款式，先抽先挑帶回家！',
    maxValue: 750,
    total: 12,
    category: 'mid',
    contain: true,
    image: './assets/prize-h-figures-mix.jpg?v=2',
    previewImage: './assets/prize-h-dmg.jpg',
    previewImageAlt: '黑魔導女孩 奶油色 Ver.',
    callout: 'BLUE ZONE FIGURE DROP!!',
    flavor: '⚡ 12 隻日版人氣景品公仔任你挑！',
    beamColor: 'rgba(77, 141, 255, 0.88)',
    smokeColor: 'rgba(77, 141, 255, 0.8)',
    gallery: [
      { label: 'Grandista 爆豪', value: 750, image: './assets/prize-g-bakugo-official.jpg' },
      { label: 'MAXIMATIC 宿儺', value: 700, image: './assets/prize-f-sukuna.jpg?v=3' },
      { label: '轟焦凍 Ⅱ', value: 680, image: './assets/prize-e-todoroki-official.jpg' },
      { label: '我妻善逸 火雷神', value: 660, image: './assets/prize-g-zenitsu-official.png' },
      { label: '渡我 Noir Edge', value: 600, image: './assets/prize-e-toga-official.jpg' },
      { label: '奇犽 神速', value: 600, image: './assets/prize-e-killua-godspeed-official.jpg' },
      { label: '柯南 降谷零', value: 550, image: './assets/prize-e-furuya-official.webp' },
      { label: '黑魔導女孩 奶油色 Ver.', value: 550, image: './assets/prize-h-dmg.jpg' },
      { label: '黑暗大法師', value: 480, image: './assets/prize-h-exodia.jpg' }
    ]
  },
  {
    id: 'I',
    tier: 'I 賞',
    name: '哆啦A夢 電影版水手帽毛絨超 BIG 娃娃',
    subtitle: '約 50cm 超巨型毛絨款｜真人抱著超大隻（附水手船長帽）',
    description: '存在感爆棚的約 50cm 超大隻毛絨哆啦A夢（現場款為電影版水手船長帽造型）！抱在懷裡跟半個人一樣大，超軟超療癒。',
    maxValue: 650,
    total: 1,
    category: 'mid',
    contain: true,
    image: './assets/prize-g-doraemon-official.jpg',
    callout: 'BIG DORAEMON DROP!!',
    flavor: '🔔 超大 40cm 哆啦A夢抱回家！',
    beamColor: 'rgba(77, 141, 255, 0.88)',
    smokeColor: 'rgba(110, 198, 255, 0.82)'
  },
  {
    id: 'J',
    tier: 'J 賞',
    name: '寶可夢・貓福珊迪鯊魚・布丁狗 娃娃自選（共 7 隻）',
    subtitle: '快龍／皮丘／新葉喵／布撥／甜冷美后 ＋ 貓福珊迪 12吋鯊魚貓 ＋ 布丁狗毛絨',
    description: '超人氣娃娃大軍！含寶可夢景品大娃娃 5 隻、7-11 限定貓福珊迪 12 吋鯊魚貓絨毛玩偶（轉售最高約 NT$999）與三麗鷗布丁狗毛絨娃娃，共 7 隻先抽先挑！',
    maxValue: 999,
    total: 7,
    category: 'mid',
    contain: true,
    image: './assets/prize-j-pokemon-only.jpg?v=4',
    callout: 'POKÉMON & CUTE PLUSH DROP!',
    flavor: '🐉 寶可夢＆貓福珊迪＆布丁狗 7 選 1！',
    beamColor: 'rgba(255, 211, 77, 0.85)',
    smokeColor: 'rgba(77, 141, 255, 0.78)',
    gallery: [
      { label: '貓福珊迪 鯊魚貓', value: 999, image: './assets/prize-plush-mofusand.jpg?v=3' },
      { label: '布丁狗 毛絨娃娃', value: 600, image: './assets/prize-plush-pompom.jpg?v=3' },
      { label: '寶可夢 快龍', value: 600, image: './assets/poke-dragonite.png' },
      { label: '寶可夢 皮丘', value: 480, image: './assets/poke-pichu.png' },
      { label: '寶可夢 新葉喵', value: 480, image: './assets/poke-sprigatito.png' },
      { label: '寶可夢 布撥', value: 450, image: './assets/poke-pawmi.png' },
      { label: '寶可夢 甜冷美后', value: 450, image: './assets/poke-tsareena.png' }
    ]
  },
  {
    id: 'K',
    tier: 'K 賞',
    name: '吉伊卡哇＆小八滿滿賞 E 賞 全身絨毛徽章吊飾（自選）',
    subtitle: '日版官方線上抽兩系列混合｜超萌全身絨毛小娃娃別針',
    description: '《ちいかわだらけくじ》與《ハチワレだらけくじ》兩大熱門線上抽 E 賞混合自選！掛包包、放桌上都可愛到融化。',
    maxValue: 380,
    total: 10,
    category: 'chiikawa',
    contain: false,
    image: './assets/prize-h-chiikawa.jpg',
    callout: 'KAWAII SUPPLY DROP ★',
    flavor: '💙 哇——！超可愛吉伊＆小八自選！',
    beamColor: 'rgba(110, 198, 255, 0.85)',
    smokeColor: 'rgba(255, 143, 177, 0.75)'
  },
  {
    id: 'K2',
    tier: 'K-2 賞',
    name: '吉伊卡哇生活小物自選（共 6 份）',
    subtitle: '萬用皮套鑰匙包 3 款／小八・小桃造型鑰匙圈／草莓餐具組',
    description: '吉伊卡哇實用生活周邊，共 6 份，每人抽中一張即可任選一件，先抽先選。',
    maxValue: 220,
    total: 6,
    category: 'chiikawa',
    contain: true,
    image: './assets/prize-k-wallet-green.jpg',
    callout: 'KAWAII SUPPLY DROP ★',
    flavor: '💙 吉伊卡哇生活小物任你選！',
    beamColor: 'rgba(110, 198, 255, 0.85)',
    smokeColor: 'rgba(255, 143, 177, 0.75)',
    gallery: [
      { label: '萬用皮套鑰匙包－綠', value: 220, image: './assets/prize-k-wallet-green.jpg' },
      { label: '萬用皮套鑰匙包－粉', value: 220, image: './assets/prize-k-wallet-pink.jpg' },
      { label: '萬用皮套鑰匙包－黃', value: 220, image: './assets/prize-k-wallet-yellow.jpg' },
      { label: '小八造型鑰匙圈', value: 150, image: './assets/prize-k-keychain-blue.jpg' },
      { label: '小桃造型鑰匙圈', value: 150, image: './assets/prize-k-keychain-purple.jpg' },
      { label: '全家草莓餐具組', value: 200, image: './assets/prize-k-strawberry-cutlery.jpg' }
    ]
  },
  {
    id: 'L',
    tier: 'L 賞',
    name: '日版一番賞小獎自選（未拆盲袋・海報・毛巾・吊飾）',
    subtitle: '進擊的巨人／海賊王／排球少年／JOJO 等正版日版小獎任選',
    description: '壽星親自從日本與各大一番賞帶回來的正版未拆小獎大禮包！包含進擊的巨人透明海報、海賊王懸賞單海報、排球少年／JOJO／獵人各式毛巾、壓克力、盲袋吊飾現場隨你挑。',
    maxValue: 150,
    total: 32,
    category: 'small',
    contain: true,
    image: './assets/prize-i-jp-small.jpg',
    callout: 'SUPPLY CRATE SECURED',
    flavor: '🎒 日版一番賞補給 GET！現場隨便挑！',
    beamColor: 'rgba(244, 241, 230, 0.55)',
    smokeColor: 'rgba(255, 45, 45, 0.65)'
  },
  {
    id: 'M',
    tier: 'M 賞',
    name: '台灣康是美 咒術迴戰《懷玉・玉折》小獎',
    subtitle: '五條悟＆夏油傑高專篇｜相框磁鐵・搖搖壓克力立牌盲袋',
    description: '康是美限定《咒術迴戰》最強集結盲抽小獎！包含經典瞬間相框磁鐵、搖搖壓克力立牌吊飾等未拆盲袋（壽星認證的小垃圾也是滿滿的愛 😂）。',
    maxValue: 100,
    total: 38,
    category: 'curse',
    contain: false,
    image: './assets/prize-j-cosmed.webp',
    callout: 'CURSED ENERGY SUPPLY!',
    flavor: '🟣 康是美咒術加持！小垃圾也是愛 😂',
    beamColor: 'rgba(168, 85, 247, 0.82)',
    smokeColor: 'rgba(168, 85, 247, 0.72)'
  },
  {
    id: 'O',
    tier: '媽咪賞',
    name: '媽咪愛心贊助賞（刀叉組 ／ 維尼盤 ／ Lay\'s 暖手寶 ／ 1500ml 水壺）',
    subtitle: '唐舖子刀叉組 ／ 維尼100週年陶瓷盤 ／ Lay\'s 暖手寶 ／ UZSPACE 1500ml 水壺（各 1 個）',
    description: '壽星媽媽愛心加碼贊助！內含唐舖子粉色 Sweet day 刀叉組（預估約 NT$199）、7-ELEVEN 小熊維尼 100週年造型陶瓷盤（最高約 NT$250）、Lay\'s 樂事造型暖手寶、UZSPACE 優之水之魔法師 1500ml 大容量水壺（蝶豆藍），共 4 個先抽先選！',
    maxValue: 250,
    total: 4,
    category: 'chiikawa',
    contain: true,
    image: './assets/prize-mom-tang.jpg?v=3',
    previewImage: './assets/prize-mom-pooh-official.jpg',
    previewImageAlt: '維尼100週年表情造型陶瓷盤（隨機一款，圖片為部分款式示意）',
    callout: 'MOM SPONSORED SPECIAL DROP ♥',
    flavor: '💖 感謝媽咪贊助！實用又可愛帶回家！',
    beamColor: 'rgba(255, 143, 177, 0.88)',
    smokeColor: 'rgba(255, 211, 77, 0.8)',
    gallery: [
      { label: '唐舖子 刀叉組', value: 199, image: './assets/prize-mom-tang.jpg?v=3' },
      { label: '維尼 100週年陶瓷盤（隨機一款）', value: 250, image: './assets/prize-mom-pooh-official.jpg' },
      { label: 'Lay\'s 樂事造型暖手寶', value: 250, image: './assets/prize-mom-lays.jpg' },
      { label: 'UZSPACE 1500ml 水壺（蝶豆藍）', value: 250, image: './assets/prize-mom-uzspace.jpg' }
    ]
  },
  {
    id: 'N',
    tier: 'N 賞',
    name: 'PUBG 戰術補給｜Red Bull ＆ 壽星私藏周邊',
    subtitle: 'Red Bull 能量飲料 ×24 罐＋神秘戰術周邊 ×4｜拿去找承儒調酒！',
    description: '共 28 份 PUBG 戰術補給，包含 24 罐 Red Bull 能量飲料及 4 份其他戰術周邊，先抽先選。Red Bull 可以拿去跟承儒調酒，戰場榮耀無價 😂',
    maxValue: 0,
    hideValue: true,
    total: 28,
    category: 'small',
    wideCard: true,
    contain: true,
    image: './assets/prize-n-redbull.jpg',
    previewImage: './assets/prize-n-airdrop.webp',
    previewImageAlt: '空投箱圖樣',
    previewThirdImage: './assets/prize-n-helmet.webp',
    previewThirdImageAlt: '三級頭盔圖樣',
    callout: 'WINNER WINNER! PRICELESS PUBG LOOT!',
    flavor: '🥤 戰術補給 GET！Red Bull 可以拿去找承儒調酒！',
    beamColor: 'rgba(242, 169, 0, 0.72)',
    smokeColor: 'rgba(242, 169, 0, 0.65)'
  }
];

/* ---------- Application State ---------- */
let state = {
  prizes: [],
  tickets: [], // [{ number: 1..83, prizeId: 'SP', opened: false, player: '', time: '' }]
  history: [],
  soundOn: true,
  filter: 'all'
};

let selectedTicketNumbers = new Set();
let lastBatch = [];
let lastDrawWasFree = false;
let animTimers = [];
let animToken = 0;

/* ---------- Sound Synthesizer (Web Audio API — Zero External Files) ---------- */
const SoundFX = (() => {
  let ctx = null;
  const bgm = new Audio('./assets/bgm.m4a');
  // Public-domain recording: commons.wikimedia.org/wiki/File:Applause_ii.ogg
  const applause = new Audio('./assets/applause.mp3');
  applause.preload = 'auto';
  applause.volume = 0.85;
  let cheerTimer = null;
  let audioRouted = false;
  bgm.loop = true;
  bgm.volume = 0.025;
  bgm.preload = 'auto';
  let activated = false;

  function startMusic() {
    if (!activated || !state.soundOn || document.hidden) return;
    bgm.play().then(updateSoundButton).catch(() => updateSoundButton());
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) bgm.pause();
    else startMusic();
  });
  function getCtx() {
    if (!state.soundOn) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && !audioRouted) {
      // iPad Safari can ignore HTMLMediaElement.volume. Apply gain in Web Audio.
      try {
        const musicSource = ctx.createMediaElementSource(bgm);
        const musicGain = ctx.createGain();
        musicGain.gain.value = 0.025;
        musicSource.connect(musicGain);
        musicGain.connect(ctx.destination);
        bgm.volume = 1;
        const cheerSource = ctx.createMediaElementSource(applause);
        const cheerGain = ctx.createGain();
        cheerGain.gain.value = 0.85;
        cheerSource.connect(cheerGain);
        cheerGain.connect(ctx.destination);
        applause.volume = 1;
        audioRouted = true;
      } catch (error) {
        console.warn('Audio routing unavailable:', error);
      }
    }
    if (ctx && ctx.state !== 'running' && ctx.state !== 'closed') ctx.resume().catch(() => {});
    return ctx;
  }

  function tone(freq, start, dur, type = 'sine', vol = 0.14, endFreq = null) {
    const c = getCtx();
    if (!c) return;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, c.currentTime + start);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, c.currentTime + start + dur);
    gain.gain.setValueAtTime(0.0001, c.currentTime + start);
    gain.gain.linearRampToValueAtTime(vol, c.currentTime + start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + start + dur);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(c.currentTime + start);
    osc.stop(c.currentTime + start + dur + 0.02);
  }

  function noise(start, dur, vol = 0.12, filterFreq = 800) {
    const c = getCtx();
    if (!c) return;
    const bufferSize = Math.floor(c.sampleRate * dur);
    const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    const src = c.createBufferSource();
    src.buffer = buffer;
    const filter = c.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(filterFreq, c.currentTime + start);
    const gain = c.createGain();
    gain.gain.setValueAtTime(vol, c.currentTime + start);
    gain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + start + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(c.destination);
    src.start(c.currentTime + start);
  }

  return {
    unlock() {
      activated = true;
      if (navigator.audioSession) {
        try { navigator.audioSession.type = 'playback'; } catch (_) {}
      }
      const c = getCtx();
      if (c && c.state !== 'running' && c.state !== 'closed') {
        c.resume().then(updateSoundButton).catch(() => {});
      }
      startMusic();
      if (applause.paused && applause.currentTime === 0) {
        applause.muted = true;
        applause.play().then(() => {
          applause.pause();
          applause.currentTime = 0;
          applause.muted = false;
        }).catch(() => { applause.muted = false; });
      }
    },
    sync() {
      if (state.soundOn) this.unlock();
      else {
        bgm.pause();
        applause.pause();
        clearTimeout(cheerTimer);
        if (ctx?.state === 'running') ctx.suspend().catch(() => {});
      }
    },
    isPlaying() { return activated && !bgm.paused; },
    cheer(big = false) {
      if (!state.soundOn) return;
      applause.muted = false;
      applause.currentTime = 0;
      applause.play().catch(() => {});
      clearTimeout(cheerTimer);
      cheerTimer = setTimeout(() => applause.pause(), big ? 4200 : 1100);
      // Layer applause and rising crowd-like voices under the victory cue.
      for (let i = 0; i < (big ? 28 : 14); i++) {
        noise(i * 0.055, 0.07, 0.07, 1400 + (i % 4) * 400);
      }
      for (let i = 0; i < (big ? 7 : 4); i++) {
        tone(280 + i * 45, i * 0.09, 0.65, 'triangle', 0.025, 650 + i * 65);
      }
    },
    playFlareLaunch(isHighTier = false) {
      // Heavy flare gun THOOM + ascending whistle (richer harmonic for J 賞以上!)
      tone(155, 0, 0.2, 'sawtooth', 0.22, 42);
      noise(0, 0.16, 0.2, 650);
      tone(isHighTier ? 520 : 420, 0.06, 0.48, 'triangle', 0.13, isHighTier ? 1680 : 1320);
      if (isHighTier) tone(780, 0.1, 0.42, 'sine', 0.09, 2100);
      noise(0.08, 0.38, 0.08, 2200);
    },
    playCrateLand() {
      // Deep ground thud
      tone(110, 0, 0.26, 'sine', 0.28, 34);
      noise(0, 0.22, 0.18, 280);
    },
    playCrateCharge() {
      tone(220, 0, 0.48, 'sawtooth', 0.08, 560);
    },
    playReveal(category) {
      // Burst pop
      noise(0, 0.16, 0.18, 1200);
      if (category === 'sp') {
        // Epic Golden Supernova Fanfare!
        const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
        notes.forEach((n, i) => tone(n, 0.04 + i * 0.075, 0.55, 'triangle', 0.16));
        tone(523.25, 0.52, 0.9, 'sawtooth', 0.1);
        tone(783.99, 0.52, 0.9, 'triangle', 0.12);
        tone(1046.5, 0.52, 1.0, 'sine', 0.16);
      } else if (category === 'grand') {
        // PUBG Victory Brass Chord
        [440, 554.37, 659.25, 880].forEach((n, i) => tone(n, 0.03 + i * 0.07, 0.48, 'triangle', 0.15));
        tone(880, 0.35, 0.65, 'sine', 0.14);
      } else if (category === 'mid') {
        // Cyber Blue-Zone Powerup
        [493.88, 659.25, 987.77].forEach((n, i) => tone(n, i * 0.06, 0.32, 'sine', 0.13));
      } else if (category === 'chiikawa') {
        // Cute Bouncy Chiikawa Arpeggio
        [587.33, 739.99, 880, 1174.66].forEach((n, i) => tone(n, i * 0.065, 0.28, 'sine', 0.14));
      } else if (category === 'curse') {
        // Playful Cursed Energy Chime
        tone(220, 0, 0.25, 'triangle', 0.14, 165);
        tone(330, 0.12, 0.32, 'sine', 0.12, 440);
      } else {
        // Crisp Tactical Loot Ping
        tone(523.25, 0, 0.15, 'sine', 0.12);
        tone(659.25, 0.09, 0.22, 'sine', 0.12);
      }
    }
  };
})();

/* ---------- Canvas Confetti Engine ---------- */
const Confetti = (() => {
  const canvas = document.getElementById('confettiCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let rafId = null;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  function burst(palette, count = 90, originX = 0.5, originY = 0.44) {
    const cx = canvas.width * originX;
    const cy = canvas.height * originY;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 12;
      particles.push({
        x: cx + (Math.random() - 0.5) * 80,
        y: cy + (Math.random() - 0.5) * 40,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4.5,
        size: 5 + Math.random() * 7,
        color: palette[Math.floor(Math.random() * palette.length)],
        rot: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 14,
        life: 1
      });
    }
    if (!rafId) loop();
  }

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter((p) => p.life > 0.02);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.26;
      p.vx *= 0.985;
      p.rot += p.vRot;
      p.life -= 0.011;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
      ctx.restore();
    }
    if (particles.length > 0) {
      rafId = requestAnimationFrame(loop);
    } else {
      rafId = null;
    }
  }

  function clear() {
    if (rafId !== null) cancelAnimationFrame(rafId);
    rafId = null;
    particles = [];
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  return { burst, clear };
})();

/* ---------- Helpers ---------- */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function formatMoney(n) {
  return Number(n || 0).toLocaleString('zh-TW');
}

function formatPrizeValue(prize, prefix = '最高預估') {
  if (prize?.customValueText) return `${prefix}：${prize.customValueText}`;
  return `${prefix} NT$${formatMoney(prize?.maxValue || 0)}`;
}

function getPrize(id) {
  return state.prizes.find((p) => p.id === id) || state.prizes[state.prizes.length - 1];
}

function isGrandPrize(prize) {
  return Boolean(prize && (prize.category === 'sp' || prize.category === 'grand' || prize.id === 'G'));
}

function getSortedPrizes() {
  // Keep clean tier order (SP -> LAST ONE -> A -> B -> C -> D -> E -> F -> G -> H -> I)
  return [...state.prizes];
}

function getRemainingByPrize(prizeId) {
  return state.tickets.filter((t) => t.prizeId === prizeId && !t.opened).length;
}

function getTicketWeight(prizeId) {
  const p = getPrize(prizeId);
  return p && p.category === 'sp' && !p.isLastOne ? SP_TICKET_WEIGHT : 1;
}

function getRealProbability(prizeId) {
  const unopened = state.tickets.filter((t) => !t.opened);
  if (unopened.length === 0) return 0;
  let totalW = 0;
  let targetW = 0;
  for (const t of unopened) {
    const w = getTicketWeight(t.prizeId);
    totalW += w;
    if (t.prizeId === prizeId) targetW += w;
  }
  return totalW > 0 ? (targetW / totalW) * 100 : 0;
}

function getRemainingShare(prizeIds) {
  const unopened = state.tickets.filter((ticket) => !ticket.opened);
  if (!unopened.length) return 0;
  return unopened.filter((ticket) => prizeIds.has(ticket.prizeId)).length / unopened.length * 100;
}

function getGroupRealProbability(idSet) {
  const unopened = state.tickets.filter((t) => !t.opened);
  if (unopened.length === 0) return 0;
  let totalW = 0;
  let groupW = 0;
  for (const t of unopened) {
    const w = getTicketWeight(t.prizeId);
    totalW += w;
    if (idSet.has(t.prizeId)) groupW += w;
  }
  return totalW > 0 ? (groupW / totalW) * 100 : 0;
}

function pickWeightedTicket(pool) {
  let totalW = 0;
  for (const t of pool) totalW += getTicketWeight(t.prizeId);
  let r = Math.random() * totalW;
  for (let i = 0; i < pool.length; i++) {
    r -= getTicketWeight(pool[i].prizeId);
    if (r <= 0) return pool[i];
  }
  return pool[pool.length - 1];
}

function getTierBadgeClass(category) {
  if (category === 'sp') return 'tier-sp';
  if (category === 'grand') return 'tier-grand';
  if (category === 'mid') return 'tier-mid';
  if (category === 'chiikawa') return 'tier-chiikawa';
  return 'tier-small';
}

function buildFreshTickets(prizes) {
  const pool = [];
  prizes.forEach((p) => {
    if (p.isLastOne) return; // LAST ONE does not occupy a normal ticket!
    const count = Math.max(0, parseInt(p.total, 10) || 0);
    for (let i = 0; i < count; i++) pool.push(p.id);
  });
  const shuffled = shuffle(pool);
  return shuffled.map((prizeId, idx) => ({
    number: idx + 1,
    prizeId,
    opened: false,
    player: '',
    time: ''
  }));
}

function getSavedState() {
  return {
    prizes: state.prizes,
    tickets: state.tickets,
    history: state.history,
    soundOn: state.soundOn
  };
}

function saveState(snapshot = getSavedState()) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    return true;
  } catch (e) {
    console.warn('localStorage save failed:', e);
    return false;
  }
}

function createBackup() {
  return {
    format: 'gary35-kuji-backup',
    version: 1,
    savedAt: new Date().toISOString(),
    data: getSavedState()
  };
}

function readBackup(backup) {
  if (!backup || backup.format !== 'gary35-kuji-backup' || backup.version !== 1) {
    throw new Error('檔案格式不相符，請選擇壽星後台匯出的 JSON 備份。');
  }
  const data = backup.data;
  if (!data || !Array.isArray(data.prizes) || !data.prizes.length || !Array.isArray(data.tickets) || !Array.isArray(data.history)) {
    throw new Error('備份缺少獎品、抽籤或戰績資料。');
  }
  const prizeIds = new Map();
  for (const prize of data.prizes) {
    if (!prize || typeof prize.id !== 'string' || !prize.id || prizeIds.has(prize.id) ||
        typeof prize.name !== 'string' || typeof prize.tier !== 'string' || typeof prize.category !== 'string' ||
        typeof prize.subtitle !== 'string' || typeof prize.description !== 'string' || typeof prize.image !== 'string' ||
        !Number.isFinite(prize.maxValue) || prize.maxValue < 0 || !Number.isInteger(prize.total) || prize.total < 0) {
      throw new Error('備份的獎品資料不完整或重複。');
    }
    if (prize.gallery && (!Array.isArray(prize.gallery) || prize.gallery.some((item) => !item || typeof item.label !== 'string' || typeof item.image !== 'string' || !Number.isFinite(item.value)))) {
      throw new Error('備份的獎品圖鑑資料有誤。');
    }
    prizeIds.set(prize.id, prize);
  }
  const tickets = new Map();
  for (const ticket of data.tickets) {
    const prize = prizeIds.get(ticket?.prizeId);
    if (!ticket || !Number.isInteger(ticket.number) || ticket.number < 1 || tickets.has(ticket.number) ||
        !prize || prize.isLastOne || typeof ticket.opened !== 'boolean' || typeof ticket.player !== 'string' || typeof ticket.time !== 'string') {
      throw new Error('備份的抽籤資料有誤或包含重複座標。');
    }
    tickets.set(ticket.number, ticket);
  }
  const openedRecords = new Set();
  let lastOneSeen = false;
  for (const record of data.history) {
    const prize = prizeIds.get(record?.prizeId);
    if (!record || !prize || typeof record.player !== 'string' || typeof record.time !== 'string' ||
        (record.drawId !== undefined && typeof record.drawId !== 'string')) {
      throw new Error('備份的開獎紀錄有誤。');
    }
    if (record.ticketNumber === 'LAST') {
      if (!prize.isLastOne || lastOneSeen || data.tickets.some((ticket) => !ticket.opened)) {
        throw new Error('備份的最後賞紀錄與抽籤狀態不符。');
      }
      lastOneSeen = true;
    } else {
      const ticket = tickets.get(record.ticketNumber);
      if (!ticket || !ticket.opened || ticket.prizeId !== record.prizeId || ticket.player !== record.player || ticket.time !== record.time || openedRecords.has(ticket.number) ||
          (record.swapWith !== undefined && (!tickets.has(record.swapWith) || record.swapWith === ticket.number))) {
        throw new Error('備份的開獎紀錄與空投座標不符。');
      }
      openedRecords.add(ticket.number);
    }
  }
  if (data.tickets.some((ticket) => ticket.opened && !openedRecords.has(ticket.number))) {
    throw new Error('備份有已開啟但缺少開獎紀錄的座標。');
  }
  return { prizes: data.prizes, tickets: data.tickets, history: data.history, soundOn: data.soundOn !== false };
}

function downloadBackup() {
  const blob = new Blob([JSON.stringify(createBackup(), null, 2)], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const file = document.createElement('a');
  const timestamp = new Date().toLocaleString('sv-SE').replace(/[: ]/g, '-');
  file.href = url;
  file.download = `gary35-kuji-backup-${timestamp}.json`;
  file.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function getLastDrawRecords() {
  const last = state.history.at(-1);
  if (!last) return [];
  if (last.drawId) {
    let start = state.history.length - 1;
    while (start > 0 && state.history[start - 1].drawId === last.drawId) start--;
    return state.history.slice(start);
  }
  // Older saves did not identify batches. Always undo a final ticket with its bonus.
  if (last.ticketNumber === 'LAST' && state.history.length > 1) return state.history.slice(-2);
  return [last];
}

function undoLastDraw() {
  const records = getLastDrawRecords();
  if (!records.length) return false;
  const tickets = structuredClone(state.tickets);
  const ticketByNumber = new Map(tickets.map((ticket) => [ticket.number, ticket]));
  const openedRecords = records.filter((record) => record.ticketNumber !== 'LAST');

  for (const record of openedRecords) {
    const ticket = ticketByNumber.get(record.ticketNumber);
    if (!ticket?.opened || ticket.prizeId !== record.prizeId) throw new Error('上一組開獎紀錄與抽籤狀態不符。');
    ticket.opened = false;
    ticket.player = '';
    ticket.time = '';
  }

  // Manual coordinate selection swaps prize assignments. Reverse those swaps in draw order's reverse.
  for (const record of [...openedRecords].reverse()) {
    if (record.swapWith === undefined) continue;
    const ticket = ticketByNumber.get(record.ticketNumber);
    const holder = ticketByNumber.get(record.swapWith);
    if (!holder || holder.opened || holder === ticket) throw new Error('上一組座標交換紀錄有誤。');
    [ticket.prizeId, holder.prizeId] = [holder.prizeId, ticket.prizeId];
  }

  const history = state.history.slice(0, -records.length);
  if (!saveState({ ...getSavedState(), tickets, history })) throw new Error('無法儲存復原結果，原有開獎紀錄已保留。');
  state.tickets = tickets;
  state.history = history;
  selectedTicketNumbers.clear();
  lastBatch = [];
  return true;
}

function drawTheaterIsOpen() {
  return !document.getElementById('airdropModal').classList.contains('hidden');
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.prizes) && parsed.prizes.length && Array.isArray(parsed.tickets)) {
        state.prizes = parsed.prizes;
        state.tickets = parsed.tickets;
        state.history = Array.isArray(parsed.history) ? parsed.history : [];
        state.soundOn = parsed.soundOn !== false;
        // Upgrade existing party saves without reshuffling their tickets.
        let migrated = false;
        const oldBlackMagician = state.prizes.find((prize) => prize.id === 'SP1' || prize.id === 'H_DMG');
        if (oldBlackMagician) {
          const hPrize = state.prizes.find((prize) => prize.id === 'H');
          const defaultH = DEFAULT_PRIZES.find((prize) => prize.id === 'H');
          hPrize.total += oldBlackMagician.total;
          for (const key of ['name', 'subtitle', 'description', 'flavor', 'previewImage']) hPrize[key] = defaultH[key];
          const blackMagicianGalleryItem = defaultH.gallery.find((item) => item.image === defaultH.previewImage);
          hPrize.gallery = [...(hPrize.gallery || []), structuredClone(blackMagicianGalleryItem)];
          state.prizes = state.prizes.filter((prize) => prize.id !== oldBlackMagician.id);
          for (const prize of state.prizes) {
            if (prize.id === 'SP2') prize.tier = 'SP-1 賞';
            if (prize.id === 'SP3') prize.tier = 'SP-2 賞';
          }
          for (const record of [...state.tickets, ...state.history]) {
            if (record.prizeId === oldBlackMagician.id) record.prizeId = 'H';
          }
          migrated = true;
        }
        if (!state.prizes.some((prize) => prize.id === 'E_SHIRAKUMO')) {
          const nPrize = state.prizes.find((prize) => prize.id === 'N');
          const replacementTicket = state.tickets.find((ticket) => ticket.prizeId === 'N' && !ticket.opened);
          if (nPrize && replacementTicket) {
            const newPrize = structuredClone(DEFAULT_PRIZES.find((prize) => prize.id === 'E_SHIRAKUMO'));
            const eIndex = state.prizes.findIndex((prize) => prize.id === 'E');
            state.prizes.splice(eIndex + 1, 0, newPrize);
            nPrize.total = Math.max(0, nPrize.total - 1);
            replacementTicket.prizeId = newPrize.id;
            migrated = true;
          }
        }
        const shirakumo = state.prizes.find((prize) => prize.id === 'E_SHIRAKUMO');
        if (shirakumo?.maxValue === 1200) {
          shirakumo.maxValue = 1500;
          migrated = true;
        }
        if (!state.prizes.some((prize) => prize.id === 'K2')) {
          const nPrize = state.prizes.find((prize) => prize.id === 'N');
          const newPrize = structuredClone(DEFAULT_PRIZES.find((prize) => prize.id === 'K2'));
          const replacementTickets = state.tickets.filter((ticket) => ticket.prizeId === 'N' && !ticket.opened).slice(0, newPrize.total);
          if (nPrize && replacementTickets.length === newPrize.total) {
            const kIndex = state.prizes.findIndex((prize) => prize.id === 'K');
            state.prizes.splice(kIndex + 1, 0, newPrize);
            nPrize.total = Math.max(0, nPrize.total - newPrize.total);
            replacementTickets.forEach((ticket) => { ticket.prizeId = newPrize.id; });
            migrated = true;
          }
        }
        // Reallocate fourteen unopened L tickets to N, keeping the pool at 150.
        const nPrize = state.prizes.find((prize) => prize.id === 'N');
        const lPrize = state.prizes.find((prize) => prize.id === 'L');
        if (nPrize?.total === 16 && lPrize?.total === 46) {
          const replacements = state.tickets.filter((ticket) => ticket.prizeId === 'L' && !ticket.opened).slice(0, 14);
          if (replacements.length === 14) {
            nPrize.total = 30;
            lPrize.total = 32;
            replacements.forEach((ticket) => { ticket.prizeId = 'N'; });
            migrated = true;
          }
        }
        if (nPrize && nPrize.total === 30 && nPrize.image?.split('?')[0] === './assets/prize-n-pubg.svg') {
          const defaultN = DEFAULT_PRIZES.find((prize) => prize.id === 'N');
          for (const key of ['name', 'subtitle', 'description', 'contain', 'image', 'previewImage', 'previewImageAlt', 'previewThirdImage', 'previewThirdImageAlt', 'flavor']) nPrize[key] = defaultN[key];
          migrated = true;
        }
        if (!state.prizes.some((prize) => prize.id === 'A_BULY')) {
          const replacement = state.tickets.find((ticket) => ticket.prizeId === 'L' && !ticket.opened);
          const lPrize = state.prizes.find((prize) => prize.id === 'L');
          if (replacement && lPrize) {
            const prize = structuredClone(DEFAULT_PRIZES.find((item) => item.id === 'A_BULY'));
            prize.spUpgrade = false;
            state.prizes.splice(state.prizes.findIndex((item) => item.id === 'A') + 1, 0, prize);
            lPrize.total--;
            replacement.prizeId = prize.id;
            migrated = true;
          }
        }
        const buly = state.prizes.find((prize) => prize.id === 'A_BULY');
        if (buly && !buly.spUpgrade) {
          const mPrize = state.prizes.find((prize) => prize.id === 'M');
          const lPrize = state.prizes.find((prize) => prize.id === 'L');
          const replacement = state.tickets.find((ticket) => ticket.prizeId === 'M' && !ticket.opened);
          if (replacement && mPrize && lPrize) {
            replacement.prizeId = 'L';
            mPrize.total--;
            lPrize.total++;
            const defaultBuly = DEFAULT_PRIZES.find((prize) => prize.id === 'A_BULY');
            for (const key of ['tier', 'description', 'maxValue', 'valueLabel', 'category', 'luxury']) buly[key] = defaultBuly[key];
            buly.spUpgrade = true;
            migrated = true;
          }
        }
        // Refresh built-in photos while preserving images uploaded by the host.
        const photoUpdates = {
          './assets/prize-a-buly.jpg': './assets/prize-sp-buly-official.jpg',
          './assets/prize-b-joseph.jpg': './assets/prize-b-joseph-official.jpg',
          './assets/prize-c-jonathan.jpg': './assets/prize-c-jonathan-official.jpg',
          './assets/prize-g-bakugo.jpg': './assets/prize-g-bakugo-official.jpg',
          './assets/prize-e-todoroki.png': './assets/prize-e-todoroki-official.jpg',
          './assets/prize-g-zenitsu.jpg': './assets/prize-g-zenitsu-official.png',
          './assets/prize-e-toga.jpg': './assets/prize-e-toga-official.jpg',
          './assets/prize-e-killua-godspeed.jpg': './assets/prize-e-killua-godspeed-official.jpg',
          './assets/prize-e-furuya.webp': './assets/prize-e-furuya-official.webp',
          './assets/prize-g-doraemon.jpg': './assets/prize-g-doraemon-official.jpg',
          './assets/prize-f-kuromi.jpg': './assets/prize-f-kuromi-official.jpg',
          './assets/prize-g-kitty-hachiware.jpg': './assets/prize-g-kitty-hachiware-official.jpg',
          './assets/prize-mom-pooh.jpg': './assets/prize-mom-pooh-official.jpg'
        };
        const pairedPhotos = {
          SP2: './assets/prize-sp-jingcheng.jpg',
          G: './assets/prize-g-sanrio-mix.jpg',
          O: './assets/prize-mom-mix.jpg'
        };
        for (const prize of state.prizes) {
          const defaultPrize = DEFAULT_PRIZES.find((item) => item.id === prize.id);
          if (pairedPhotos[prize.id] && pairedPhotos[prize.id] === prize.image?.split('?')[0]) {
            for (const key of ['image', 'previewImage', 'previewImageAlt', 'gallery']) prize[key] = structuredClone(defaultPrize[key]);
            if (prize.id === 'SP2') {
              for (const key of ['subtitle', 'flavor', 'valueLabel']) prize[key] = defaultPrize[key];
            }
            migrated = true;
          }
          if (prize.id === 'B' && !prize.gallery && ['./assets/prize-b-jonouchi.jpg', './assets/prize-b-jonouchi-official.jpg'].includes(prize.image?.split('?')[0])) {
            for (const key of ['image', 'subtitle', 'description', 'gallery']) prize[key] = structuredClone(defaultPrize[key]);
            migrated = true;
          }
          for (const item of [prize, ...(prize.gallery || [])]) {
            const url = photoUpdates[item.image?.split('?')[0]];
            if (url) {
              item.image = url;
              migrated = true;
            }
          }
        }
        if (migrated) saveState();
        return;
      }
    }
  } catch (e) {
    console.warn('localStorage load failed:', e);
  }
  state.prizes = structuredClone(DEFAULT_PRIZES);
  state.tickets = buildFreshTickets(state.prizes);
  state.history = [];
  state.soundOn = true;
}

/* ---------- Ambient Ember Sparks (from 2026bd.shiuverse.com) ---------- */
function initEmbers() {
  const field = document.getElementById('emberField');
  field.innerHTML = '';
  for (let i = 0; i < 22; i++) {
    const el = document.createElement('span');
    el.className = 'ember';
    el.style.left = `${Math.random() * 100}%`;
    el.style.animationDuration = `${7 + Math.random() * 9}s`;
    el.style.animationDelay = `${Math.random() * 8}s`;
    el.style.setProperty('--drift', `${(Math.random() - 0.5) * 90}px`);
    field.appendChild(el);
  }
}

function getPlayerDrawStats(nick) {
  const draws = state.history.filter(
    (h) => h.ticketNumber !== 'LAST' && (h.player === nick || h.player === `${nick}（入場免費抽）` || h.player === `${nick}（活動免費抽）`)
  );
  const free = draws.filter((h) => h.player.includes('免費抽')).length;
  return { total: draws.length, free };
}

function renderChallengerGrid() {
  const wrap = document.getElementById('challengerGrid');
  const inp = document.getElementById('playerNameInput');
  if (!wrap || !inp) return;
  const current = inp.value;
  wrap.innerHTML = '';

  const groups = [
    { key: 'imba', label: '🎓 IMBA（10 人）', cls: 'group-imba' },
    { key: 'maji', label: '🍻 麻吉們（12 人）', cls: 'group-maji' }
  ];

  groups.forEach((grp) => {
    if (challengerGroupFilter !== 'all' && challengerGroupFilter !== grp.key) return;
    const members = CHALLENGERS.filter((c) => c.group === grp.key);
    const sec = document.createElement('div');
    sec.innerHTML = `<div class="challenger-group-title ${grp.cls}">${grp.label}</div>`;
    const grid = document.createElement('div');
    grid.className = 'challenger-grid';

    members.forEach((c) => {
      const stats = getPlayerDrawStats(c.nick);
      const btn = document.createElement('button');
      btn.type = 'button';
      const paid = Math.max(0, stats.total - stats.free);
      btn.className = `player-chip ${current === c.nick ? 'selected' : ''} ${stats.free > 0 ? 'done-5' : ''}`;
      const freeLabel = stats.free > 0 ? '免費✓' : '免費未抽';
      const paidLabel = paid > 0 ? ` ・ 付費 ${paid} 抽` : '';
      btn.innerHTML = `
        <div class="player-chip-top">
          <span class="player-chip-nick">${c.nick}</span>
          <span class="player-chip-cnt">${freeLabel}</span>
        </div>
        <span class="player-chip-real">${c.real ? `${c.real}` : ''}${paid > 0 ? (c.real ? paidLabel : `付費 ${paid} 抽`) : ''}</span>
      `;
      btn.addEventListener('click', () => {
        inp.value = c.nick;
        document.getElementById('challengerModal').classList.add('hidden');
        updatePlayerDrawBadge();
      });
      grid.appendChild(btn);
    });

    sec.appendChild(grid);
    wrap.appendChild(sec);
  });
}

function initChallengerSelect() {
  const openBtn = document.getElementById('challengerPickerBtn');
  const modal = document.getElementById('challengerModal');
  const closeBtn = document.getElementById('closeChallengerModalBtn');
  const backdrop = document.getElementById('challengerBackdrop');
  const tabs = document.getElementById('challengerGroupTabs');

  if (openBtn && modal) {
    openBtn.addEventListener('click', () => {
      renderChallengerGrid();
      modal.classList.remove('hidden');
    });
  }
  if (tabs) {
    tabs.addEventListener('click', (e) => {
      const pill = e.target.closest('.pill');
      if (!pill) return;
      challengerGroupFilter = pill.dataset.group;
      tabs.querySelectorAll('.pill').forEach((p) => p.classList.toggle('active', p === pill));
      renderChallengerGrid();
    });
  }
  const close = () => modal?.classList.add('hidden');
  closeBtn?.addEventListener('click', close);
  backdrop?.addEventListener('click', close);
}

function updatePlayerDrawBadge() {
  const inp = document.getElementById('playerNameInput');
  const btn = document.getElementById('challengerPickerBtn');
  const btnText = document.getElementById('challengerBtnText');
  const badge = document.getElementById('playerDrawCountBadge');
  if (!inp || !badge || !btnText || !btn) return;

  const nick = inp.value;
  if (!nick) {
    btnText.textContent = '👤 點此快速選挑戰者（22 人）';
    btn.classList.remove('has-player');
    badge.classList.add('hidden');
    return;
  }

  btnText.textContent = `👤 ${nick}`;
  btn.classList.add('has-player');
  const stats = getPlayerDrawStats(nick);
  const paid = Math.max(0, stats.total - stats.free);
  badge.textContent = `${stats.free > 0 ? '免費✓' : '免費未抽'} ｜ 付費 ${paid} 抽`;
  badge.classList.remove('hidden');
  updateFreeDrawButton();
}

function updateFreeDrawButton() {
  const btn = document.getElementById('freeDrawBtn');
  const inp = document.getElementById('playerNameInput');
  if (!btn || !inp) return;
  const nick = inp.value.trim();
  const stats = nick ? getPlayerDrawStats(nick) : { free: 0 };
  const eligible = !!nick && stats.free === 0 && state.tickets.some((ticket) => !ticket.opened);
  btn.disabled = !eligible;
  btn.title = !nick ? '請先選擇尚未免費抽過的挑戰者' : stats.free > 0 ? '此挑戰者已使用過免費抽' : '此挑戰者可使用入場免費抽';
  const label = btn.querySelector('.draw-btn-price');
  if (label) label.innerHTML = eligible ? 'FREE <em class="price-deal price-deal-free">可抽</em>' : 'FREE <em class="price-deal price-deal-free">需選未抽者</em>';
}

/* ---------- Render All UI ---------- */
function renderAll() {
  renderTelemetry();
  renderPrizes();
  renderTicketWall();
  renderHistory();
  renderAdmin();
  updateSoundButton();
  updatePlayerDrawBadge();
}

function renderTelemetry() {
  const total = state.tickets.length;
  const unopened = state.tickets.filter((t) => !t.opened);
  const rem = unopened.length;

  const grandIds = new Set(state.prizes.filter(isGrandPrize).map((p) => p.id));
  const midIds = new Set(state.prizes.filter((p) => ['H', 'I', 'J'].includes(p.id)).map((p) => p.id));

  const grandTotal = state.tickets.filter((t) => grandIds.has(t.prizeId)).length;
  const grandLeft = unopened.filter((t) => grandIds.has(t.prizeId)).length;
  const figureLeft = unopened.filter((t) => grandIds.has(t.prizeId) || midIds.has(t.prizeId)).length;
  const lastOnePrize = state.prizes.find((p) => p.isLastOne);
  const poolValue = unopened.reduce((sum, t) => sum + (getPrize(t.prizeId)?.maxValue || 0), 0) + (rem > 0 && lastOnePrize ? lastOnePrize.maxValue : 0);
  const fullValue = state.tickets.reduce((sum, t) => sum + getPrize(t.prizeId).maxValue, 0) + (lastOnePrize?.maxValue || 0);
  document.getElementById('heroPoolValue').textContent = `總價值 NT$${formatMoney(fullValue)} 大獎`;
  for (const el of document.querySelectorAll('[data-pool-count]')) el.textContent = total;

  document.getElementById('statRemaining').textContent = rem;
  document.getElementById('statTotal').textContent = total;
  document.getElementById('statProgress').style.width = total ? `${(rem / total) * 100}%` : '0%';
  document.getElementById('statGrandLeft').textContent = grandLeft;
  document.getElementById('statGrandTotal').textContent = grandTotal;
  document.getElementById('statGrandRate').textContent = `${getRemainingShare(grandIds).toFixed(1)}%`;
  document.getElementById('statFigureRate').textContent = `${getRemainingShare(new Set([...grandIds, ...midIds])).toFixed(1)}%`;
  document.getElementById('statPoolValue').textContent = formatMoney(poolValue);
  document.getElementById('historyCountBadge').textContent = state.history.length;

  const spTag = document.getElementById('spStatusTag');
  const lastOneCard = document.getElementById('lastOneHeroCard');
  const lastOneCd = document.getElementById('lastOneCountdownPill');
  if (rem > 0) {
    spTag.textContent = `👑 最後賞：距清台還剩 ${rem} 抽`;
    spTag.style.color = '#6ec6ff';
    if (lastOneCd) lastOneCd.textContent = `距清台 ${rem} 抽`;
    if (lastOneCard) lastOneCard.classList.remove('claimed');
  } else {
    spTag.textContent = '👑 LAST ONE 超大小八已被清台抱走！';
    spTag.style.color = '#ffd34d';
    if (lastOneCd) lastOneCd.textContent = '已清台抱走！';
    if (lastOneCard) lastOneCard.classList.add('claimed');
  }

  document.querySelectorAll('[data-draw], #freeDrawBtn').forEach((btn) => {
    btn.disabled = rem === 0;
  });
  updateFreeDrawButton();
}

function renderPrizes() {
  const sorted = getSortedPrizes();
  const totalRem = state.tickets.filter((t) => !t.opened).length;
  const spMount = document.getElementById('spSpotlightMount');
  const grid = document.getElementById('prizeGrid');
  const supplyGrid = document.getElementById('prizeSupplyGrid');

  spMount.innerHTML = '';
  grid.innerHTML = '';
  if (supplyGrid) supplyGrid.innerHTML = '';

  const filtered = sorted.filter((p) => {
    if (state.filter === 'all') return true;
    if (state.filter === 'grand') return isGrandPrize(p);
    if (state.filter === 'mid') return !isGrandPrize(p) && (p.category === 'mid' || p.category === 'chiikawa');
    if (state.filter === 'small') return p.category === 'small' || p.category === 'curse';
    return true;
  });

  filtered.forEach((p) => {
    const rem = getRemainingByPrize(p.id);
    // Display surface shows count-based probability (e.g. 1/150 = 0.7%); actual RNG stays weighted in pickWeightedTicket
    const pct = getRemainingShare(new Set([p.id])).toFixed(1);
    const stockPct = p.total ? (rem / p.total) * 100 : 0;
    const isSoldOut = rem === 0;

    if (p.isLastOne) {
      // Displayed in the dedicated Top-Right Hero Shrine!
      return;
    }
    if (p.category === 'sp') {
      const isLast = !!p.isLastOne;
      const lastSoldOut = isLast && totalRem === 0;
      const sold = isLast ? lastSoldOut : isSoldOut;
      const card = document.createElement('article');
      card.className = `sp-card ${isLast ? 'sp-card-lastone' : p.luxury ? 'sp-card-luxury' : ''} ${sold ? 'sold-out' : ''}`;
      card.innerHTML = `
        <div class="sp-media ${p.previewImage ? 'sp-media-pair' : ''}">
          <img src="${p.image}" alt="${p.name}" loading="eager" style="${p.contain ? '' : 'object-fit:cover;padding:0;'}" />
          ${p.previewImage ? `<img src="${p.previewImage}" alt="${p.previewImageAlt || p.name}" loading="eager" />` : ''}
          ${sold ? '<div class="claimed-stamp">CLAIMED</div>' : ''}
        </div>
        <div class="sp-body">
          <div class="sp-top-tags">
            <span class="tier-badge ${isLast ? 'tier-lastone' : 'tier-sp'}">${p.tier}</span>
            <span class="value-chip value-chip-lg">${p.valueLabel || '最高預估價值'} NT$${formatMoney(p.maxValue)}</span>
          </div>
          <h4>${p.name}</h4>
          <p class="sp-sub">${p.subtitle}</p>
          <div class="stock-row">
            ${isLast
              ? `<span>清台免費帶走</span><span>距清台 <b class="accent-gold">${totalRem}</b> 抽</span>`
              : `<span>剩餘 <b>${rem}</b> / ${p.total}</span><span>籤數占比 <b class="accent-gold">${pct}%</b></span>`
            }
          </div>
          <div class="stock-bar"><div class="stock-bar-fill" style="width:${isLast ? (totalRem > 0 ? 100 : 0) : stockPct}%"></div></div>
        </div>
      `;
      card.addEventListener('click', () => openDetailModal(p.id));
      spMount.appendChild(card);
      return;
    }

    const cardClass =
      p.category === 'mid' ? 'tier-card-mid' :
      p.category === 'chiikawa' ? 'tier-card-chiikawa' :
      (p.category === 'small' || p.category === 'curse') ? 'tier-card-small' : '';

    const spanClass = ['J', 'K', 'K2', 'L', 'M', 'O'].includes(p.id) ? 'span-2' : '';
    const card = document.createElement('article');
    card.className = `prize-card ${cardClass} ${spanClass} ${p.wideCard ? 'prize-card-wide' : ''} ${isSoldOut ? 'sold-out' : ''}`;
    card.dataset.prizeId = p.id;
    const galleryPreview = ['H', 'K2'].includes(p.id) && p.gallery?.length;
    card.innerHTML = `
      <div class="prize-thumb ${p.contain ? 'contain-img' : ''} ${p.previewThirdImage ? 'prize-thumb-tactical' : p.previewImage && !galleryPreview ? 'prize-thumb-split' : ''} ${galleryPreview ? 'prize-thumb-gallery' : ''}">
        ${galleryPreview ? p.gallery.map((item) => `<img src="${item.image}" alt="${item.label}" loading="lazy" />`).join('') : `<img src="${p.image}" alt="${p.name}" loading="lazy" />`}
        ${p.previewImage && !galleryPreview ? `<img src="${p.previewImage}" alt="${p.previewImageAlt || p.name}" loading="lazy" />` : ''}
        ${p.previewThirdImage ? `<img src="${p.previewThirdImage}" alt="${p.previewThirdImageAlt || p.name}" loading="lazy" />` : ''}
        <span class="tier-badge ${getTierBadgeClass(p.category)}">${p.tier}</span>
        ${p.hideValue ? '' : `<span class="value-float">${formatPrizeValue(p, '最高預估')}</span>`}
        ${isSoldOut ? '<div class="claimed-stamp">CLAIMED</div>' : ''}
      </div>
      <div class="prize-info">
        <h4>${p.name}</h4>
        <p class="prize-sub">${p.subtitle}</p>
        <div class="stock-row">
          <span>剩餘 <b>${rem}</b> / ${p.total}</span>
          <span>籤數占比 <b class="accent-gold">${pct}%</b></span>
        </div>
        <div class="stock-bar"><div class="stock-bar-fill" style="width:${stockPct}%"></div></div>
      </div>
    `;
    card.addEventListener('click', () => openDetailModal(p.id));
    if (supplyGrid && ['J', 'K', 'K2', 'L', 'M', 'N', 'O'].includes(p.id)) {
      supplyGrid.appendChild(card);
    } else {
      grid.appendChild(card);
    }
  });
}

function renderTicketWall() {
  const grid = document.getElementById('ticketWallGrid');
  grid.innerHTML = '';

  state.tickets.forEach((t) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const prize = getPrize(t.prizeId);
    const isGrand = isGrandPrize(prize);

    if (t.opened) {
      btn.className = `ticket-cell opened ${isGrand ? 'opened-grand' : ''}`;
      btn.disabled = true;
      btn.innerHTML = `<span>#${String(t.number).padStart(2, '0')}</span><span class="cell-tier">${prize ? prize.id : '?'}</span>`;
    } else {
      const isSel = selectedTicketNumbers.has(t.number);
      btn.className = `ticket-cell ${isSel ? 'selected' : ''}`;
      btn.textContent = `#${String(t.number).padStart(2, '0')}`;
      btn.addEventListener('click', () => {
        if (selectedTicketNumbers.has(t.number)) {
          selectedTicketNumbers.delete(t.number);
        } else {
          if (selectedTicketNumbers.size >= 5) return;
          selectedTicketNumbers.add(t.number);
        }
        renderTicketWall();
      });
    }
    grid.appendChild(btn);
  });

  document.getElementById('selectedCount').textContent = selectedTicketNumbers.size;
  document.getElementById('openSelectedBtn').disabled = selectedTicketNumbers.size === 0;
}

function renderHistory() {
  const list = document.getElementById('historyList');
  renderLeaderboard();
  if (state.history.length === 0) {
    list.innerHTML = '<p style="color:var(--color-muted);text-align:center;padding:30px 0;">尚未擊發任何空投槍，快開始第一抽！</p>';
    return;
  }
  list.innerHTML = '';
  [...state.history].reverse().forEach((item) => {
    const prize = getPrize(item.prizeId);
    const row = document.createElement('div');
    row.className = 'history-item';
    row.innerHTML = `
      <img src="${prize.image}" alt="${prize.name}" />
      <div class="history-item-body">
        <div class="history-item-top">
          <span>#${String(item.ticketNumber).padStart(2, '0')} ・ ${item.player || '匿名特種兵'}</span>
          <span>${item.time}</span>
        </div>
        <div class="history-item-title">
          <span class="accent-gold">[${prize.tier}]</span> ${prize.name}
        </div>
        <div class="history-item-top" style="margin-top:3px;">
          <span>最高預估價值 NT$${formatMoney(prize.maxValue)}</span>
        </div>
      </div>
    `;
    list.appendChild(row);
  });
}

function renderLeaderboard() {
  const leaderboard = document.getElementById('leaderboard');
  const stats = new Map();
  for (const record of state.history) {
    const name = (record.player || '匿名特種兵').replace(/（入場免費抽）$/, '');
    const prize = getPrize(record.prizeId);
    const player = stats.get(name) || { name, count: 0, total: 0, drawValue: 0 };
    player.total += prize.maxValue;
    if (record.ticketNumber !== 'LAST' && !prize.isLastOne) {
      player.count++;
      player.drawValue += prize.maxValue;
    }
    stats.set(name, player);
  }
  leaderboard.replaceChildren();
  const players = [...stats.values()];
  const boards = [
    { title: '🏆 歐皇榜', subtitle: '累計最高預估價值', entries: [...players].sort((a, b) => b.total - a.total), value: (p) => p.total },
    { title: '💀 非酋榜', subtitle: '平均每抽預估價值（不含最後賞）', entries: players.filter((p) => p.count).sort((a, b) => a.drawValue / a.count - b.drawValue / b.count), value: (p) => p.drawValue / p.count }
  ];
  for (const board of boards) {
    const panel = document.createElement('section');
    panel.className = 'leaderboard-panel';
    const heading = document.createElement('h4');
    heading.textContent = board.title;
    const caption = document.createElement('p');
    caption.textContent = board.subtitle;
    panel.append(heading, caption);
    if (!board.entries.length) {
      const empty = document.createElement('p');
      empty.textContent = '等待第一抽…';
      panel.append(empty);
    }
    let previousValue;
    let rank = 0;
    board.entries.forEach((player, index) => {
      const value = board.value(player);
      if (value !== previousValue) rank = index + 1;
      previousValue = value;
      const row = document.createElement('div');
      row.className = 'leaderboard-row';
      const name = document.createElement('span');
      name.textContent = `${rank}. ${player.name}（${player.count} 抽）`;
      const amount = document.createElement('strong');
      amount.textContent = `NT$${formatMoney(Math.round(value))}`;
      row.append(name, amount);
      panel.append(row);
    });
    leaderboard.append(panel);
  }
}

function renderAdmin() {
  const records = getLastDrawRecords();
  const drawCount = records.filter((record) => record.ticketNumber !== 'LAST').length;
  const hasBonus = records.some((record) => record.ticketNumber === 'LAST');
  const undoButton = document.getElementById('undoLastBtn');
  undoButton.disabled = records.length === 0;
  document.getElementById('lastDrawSummary').textContent = records.length
    ? `上一組：${records[0].player} · ${drawCount} 抽${hasBonus ? ' ＋ 最後賞' : ''}${records[0].drawId ? '' : '（舊版紀錄）'}`
    : '尚無可復原的抽獎紀錄。';
  const container = document.getElementById('adminPrizeList');
  container.innerHTML = '';
  getSortedPrizes().forEach((p) => {
    const row = document.createElement('div');
    row.className = 'admin-row';
    row.innerHTML = `
      <div class="admin-thumb-col">
        <img src="${p.image}" alt="${p.name}" />
        <label class="upload-label">
          更換圖片
          <input type="file" accept="image/*" style="display:none" data-upload="${p.id}" />
        </label>
      </div>
      <div class="admin-fields">
        <input class="full-span" type="text" value="${p.name.replace(/"/g, '&quot;')}" data-field="name" data-id="${p.id}" placeholder="獎品名稱" />
        <input type="text" value="${p.subtitle.replace(/"/g, '&quot;')}" data-field="subtitle" data-id="${p.id}" placeholder="副標題" />
        <input type="number" value="${p.maxValue}" data-field="maxValue" data-id="${p.id}" placeholder="最高價值" title="最高預估價值 (NT$)" />
        <input type="number" value="${p.total}" min="0" max="99" data-field="total" data-id="${p.id}" placeholder="數量" title="總張數" />
      </div>
    `;
    container.appendChild(row);
  });

  container.querySelectorAll('input[data-field]').forEach((inp) => {
    inp.addEventListener('change', (e) => {
      const id = e.target.dataset.id;
      const field = e.target.dataset.field;
      const prize = getPrize(id);
      if (!prize) return;
      if (field === 'maxValue' || field === 'total') {
        prize[field] = Math.max(0, parseInt(e.target.value, 10) || 0);
      } else {
        prize[field] = e.target.value;
      }
      saveState();
      renderAll();
    });
  });

  container.querySelectorAll('input[data-upload]').forEach((inp) => {
    inp.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const id = e.target.dataset.upload;
      const reader = new FileReader();
      reader.onload = () => {
        const prize = getPrize(id);
        if (prize) {
          prize.image = reader.result;
          saveState();
          renderAll();
        }
      };
      reader.readAsDataURL(file);
    });
  });
}

function updateSoundButton() {
  const btn = document.getElementById('soundToggleBtn');
  btn.querySelector('.btn-icon').textContent = state.soundOn ? '🔊' : '🔇';
  btn.querySelector('.btn-label').textContent = state.soundOn ? (SoundFX.isPlaying() ? '音樂 ON' : '點此啟用聲音') : '聲音 OFF';
}

/* ---------- Detail Modal ---------- */
function openDetailModal(prizeId) {
  const p = getPrize(prizeId);
  if (!p) return;
  const rem = getRemainingByPrize(p.id);
  const totalRem = state.tickets.filter((t) => !t.opened).length;
  const pct = getRemainingShare(new Set([p.id])).toFixed(1);

  document.getElementById('detailImg').src = p.image;
  const badge = document.getElementById('detailTierBadge');
  badge.textContent = p.tier;
  badge.className = `tier-badge ${getTierBadgeClass(p.category)}`;
  const dv = document.getElementById('detailValue');
  if (p.hideValue) {
    dv.classList.add('hidden');
  } else {
    dv.classList.remove('hidden');
    dv.textContent = formatPrizeValue(p, p.valueLabel || '最高預估價值');
  }
  document.getElementById('detailStock').textContent = `剩餘 ${rem} / ${p.total}`;
  document.getElementById('detailName').textContent = p.name;
  document.getElementById('detailSub').textContent = p.subtitle;
  document.getElementById('detailDesc').textContent = p.description;
  document.getElementById('detailOdds').textContent = `即時籤數占比：${pct}%（剩餘 ${rem} 張 / 全戰區剩餘 ${totalRem} 張）；實際加權抽選機率 ${getRealProbability(p.id).toFixed(1)}%`;

  const galEl = document.getElementById('detailGallery');
  if (Array.isArray(p.gallery) && p.gallery.length) {
    galEl.innerHTML = '';
    p.gallery.forEach((g, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `gallery-thumb ${idx === 0 ? 'active' : ''}`;
      btn.innerHTML = `<img src="${g.image}" alt="${g.label}" /><span>${g.label}</span>`;
      btn.addEventListener('click', () => {
        document.getElementById('detailImg').src = g.image;
        document.getElementById('detailValue').textContent = `此款預估 NT$${formatMoney(g.value)}（最高 NT$${formatMoney(p.maxValue)}）`;
        galEl.querySelectorAll('.gallery-thumb').forEach((el) => el.classList.toggle('active', el === btn));
      });
      galEl.appendChild(btn);
    });
    galEl.classList.remove('hidden');
  } else {
    galEl.classList.add('hidden');
    galEl.innerHTML = '';
  }

  document.getElementById('detailModal').classList.remove('hidden');
}

/* ---------- Core Draw Execution ---------- */
const FREE_DRAW_ALLOWED_TIERS = new Set(['H', 'I', 'J', 'K', 'K2', 'L', 'M', 'N', 'O']);

function executeDraw(count, explicitNumbers = null, options = {}) {
  if (drawTheaterIsOpen()) return;
  const { freeCap = false } = options;
  const unopened = state.tickets.filter((t) => !t.opened);
  if (unopened.length === 0) {
    alert('全戰區空投已全數清台！可從右上角「壽星後台」重置新的一輪！');
    return;
  }

  const previousTickets = structuredClone(state.tickets);
  const previousHistoryLength = state.history.length;
  const swaps = new Map();
  let picked = [];
  if (explicitNumbers && explicitNumbers.length) {
    // Manual coordinate pick: draw prize using weighted RNG and swap into the chosen coordinate so 0.2% SP rate applies consistently
    const availablePool = [...unopened];
    for (const num of explicitNumbers) {
      const targetTicket = availablePool.find((t) => t.number === num);
      if (!targetTicket || availablePool.length === 0) continue;
      const chosenPrizeHolder = pickWeightedTicket(availablePool);
      const tmp = targetTicket.prizeId;
      targetTicket.prizeId = chosenPrizeHolder.prizeId;
      chosenPrizeHolder.prizeId = tmp;
      if (targetTicket !== chosenPrizeHolder) swaps.set(targetTicket.number, chosenPrizeHolder.number);
      picked.push(targetTicket);
      const idx = availablePool.indexOf(targetTicket);
      if (idx !== -1) availablePool.splice(idx, 1);
    }
    selectedTicketNumbers.clear();
  } else if (freeCap) {
    // Activity free draw: only draws from H..M (max tier = H); falls back to unopened if H..M exhausted
    const cappedPool = unopened.filter((t) => FREE_DRAW_ALLOWED_TIERS.has(t.prizeId));
    const sourcePool = cappedPool.length > 0 ? [...cappedPool] : [...unopened];
    const take = Math.min(count, sourcePool.length);
    for (let i = 0; i < take; i++) {
      const chosen = pickWeightedTicket(sourcePool);
      picked.push(chosen);
      sourcePool.splice(sourcePool.indexOf(chosen), 1);
    }
  } else {
    const sourcePool = [...unopened];
    const take = Math.min(count, sourcePool.length);
    for (let i = 0; i < take; i++) {
      const chosen = pickWeightedTicket(sourcePool);
      picked.push(chosen);
      sourcePool.splice(sourcePool.indexOf(chosen), 1);
    }
  }
  if (picked.length === 0) return;

  const basePlayer = document.getElementById('playerNameInput').value.trim() || '生日趴特種兵';
  const player = freeCap ? `${basePlayer}（入場免費抽）` : basePlayer;
  const nowStr = new Date().toLocaleTimeString('zh-TW', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const drawId = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;

  const batch = picked.map((t) => {
    t.opened = true;
    t.player = player;
    t.time = nowStr;
    const record = {
      ticketNumber: t.number,
      prizeId: t.prizeId,
      player,
      time: nowStr,
      drawId
    };
    if (swaps.has(t.number)) record.swapWith = swaps.get(t.number);
    state.history.push(record);
    return { ticketNumber: t.number, prize: getPrize(t.prizeId), player };
  });

  // Auto-trigger LAST ONE Bonus Prize if this draw cleared the final ticket!
  const remainingAfter = state.tickets.filter((t) => !t.opened).length;
  const lastOnePrize = state.prizes.find((p) => p.isLastOne);
  if (remainingAfter === 0 && lastOnePrize) {
    state.history.push({
      ticketNumber: 'LAST',
      prizeId: lastOnePrize.id,
      player,
      time: nowStr,
      drawId
    });
    batch.push({ ticketNumber: 'LAST ONE', prize: lastOnePrize, player, isLastOne: true });
  }

  if (!saveState()) {
    state.tickets = previousTickets;
    state.history.length = previousHistoryLength;
    renderAll();
    alert('本機儲存失敗，本次未扣除抽籤。請到壽星後台備份資料後再試。');
    return;
  }
  renderAll();

  lastBatch = batch;
  lastDrawWasFree = freeCap;
  launchAirdropTheater(batch, false);
}

/* ==========================================================================
   4-STAGE CINEMATIC AIRDROP SEQUENCER
   Stage 1: Flare Gun Aim & Fire
   Stage 2: Parachute Drop & Ground Impact
   Stage 3: Crate Auto-Charge & Lid Burst Open
   Stage 4: Tier-Specific Prize Pop-Out + Confetti + Multi-Loot Tray
   ========================================================================== */
function clearAnimTimers() {
  animTimers.forEach((id) => clearTimeout(id));
  animTimers = [];
}

function schedule(fn, ms, token) {
  const id = setTimeout(() => {
    if (token === animToken) fn();
  }, ms);
  animTimers.push(id);
}

function getLeadResult(batch) {
  // Show the highest-value prize in the batch as the cinematic centerpiece!
  return [...batch].sort((a, b) => b.prize.maxValue - a.prize.maxValue)[0];
}

function spawnArenaSparkles(category) {
  const container = document.getElementById('arenaSparkles');
  container.innerHTML = '';
  const symbols =
    category === 'sp' ? ['★', '✦', '✨', '💙', '👑'] :
    category === 'chiikawa' ? ['★', '♪', '💖', '✨', '☁'] :
    category === 'curse' ? ['✦', '⚡', '🟣', '👁'] :
    ['✦', '★', '⚡'];

  const colors =
    category === 'sp' ? ['#ffd34d', '#6ec6ff', '#ffffff'] :
    category === 'chiikawa' ? ['#6ec6ff', '#ff8fb1', '#fff3a8'] :
    category === 'curse' ? ['#a855f7', '#ff6b5e', '#e9d5ff'] :
    ['#ffd34d', '#f2a900', '#4d8dff'];

  const count = category === 'sp' ? 24 : category === 'chiikawa' ? 18 : 12;
  for (let i = 0; i < count; i++) {
    const s = document.createElement('span');
    s.className = 'arena-spark';
    s.textContent = symbols[i % symbols.length];
    s.style.color = colors[i % colors.length];
    s.style.left = `${45 + (Math.random() - 0.5) * 16}%`;
    s.style.top = `${52 + (Math.random() - 0.5) * 12}%`;
    s.style.setProperty('--sx', `${(Math.random() - 0.5) * 420}px`);
    s.style.setProperty('--sy', `${-60 - Math.random() * 240}px`);
    container.appendChild(s);
  }
}

const HIGH_TIER_IDS = new Set(['SP2', 'SP3', 'LAST_ONE', 'A', 'B', 'C', 'D', 'E', 'E_SHIRAKUMO', 'F', 'G', 'H', 'I', 'J']);

function isHighTierPrize(prize) {
  return Boolean(prize && (HIGH_TIER_IDS.has(prize.id) || prize.category === 'grand' || prize.category === 'sp'));
}

function getShotColors(prize) {
  if (prize.category === 'sp') return { color: '#ffd34d', glow: '#6ec6ff' };
  if (prize.category === 'grand') return { color: '#f2a900', glow: '#ff6b5e' };
  if (prize.id === 'G') return { color: '#ff8fb1', glow: '#6ec6ff' };
  if (isHighTierPrize(prize)) return { color: '#4d8dff', glow: '#ffd34d' };
  if (prize.category === 'curse') return { color: '#a855f7', glow: '#ff6b5e' };
  return { color: '#ff4d4d', glow: '#f2a900' };
}

function spawnLightningVolley(color, isSp = false, token = animToken) {
  const container = document.getElementById('arenaSparkles');
  const positions = isSp ? [22, 34, 44, 50, 56, 66, 78, 50] : [36, 50, 64, 43, 57];
  positions.forEach((lx, i) => {
    schedule(() => {
      const bolt = document.createElement('div');
      bolt.className = 'lightning-bolt';
      bolt.style.setProperty('--lx', `${lx}%`);
      bolt.style.setProperty('--bolt-color', isSp && i % 2 === 1 ? '#6ec6ff' : color);
      bolt.style.setProperty('--skew', `${(i % 2 === 0 ? -15 : 15)}deg`);
      container.appendChild(bolt);
      setTimeout(() => bolt.remove(), 420);
    }, i * 75, token);
  });
  if (isSp) {
    [0, 180, 360].forEach((delay) => {
      schedule(() => {
        const ring = document.createElement('div');
        ring.className = 'sp-vortex-ring';
        container.appendChild(ring);
        setTimeout(() => ring.remove(), 980);
      }, delay, token);
    });
  }
}

function spawnSalvoFlare(prize, index, totalShots, token = animToken) {
  const seq = document.getElementById('flareSequence');
  const spread = totalShots === 1 ? 50 : 24 + (index / (totalShots - 1)) * 52;
  const { color, glow } = getShotColors(prize);

  const shot = document.createElement('div');
  shot.className = 'flare-salvo-shot';
  shot.style.setProperty('--tx', `${spread}%`);
  shot.style.setProperty('--shot-color', color);
  shot.style.setProperty('--shot-glow', glow);
  shot.innerHTML = '<div class="flare-salvo-head"></div><div class="flare-salvo-tail"></div>';
  seq.appendChild(shot);

  schedule(() => {
    const burst = document.createElement('div');
    burst.className = 'flare-salvo-burst';
    burst.style.setProperty('--tx', `${spread}%`);
    burst.style.setProperty('--shot-color', color);
    seq.appendChild(burst);
    setTimeout(() => { shot.remove(); burst.remove(); }, 800);
  }, 460, token);
}

function spawnWingChutes(count) {
  const container = document.getElementById('arenaSparkles');
  const extras = Math.min(4, Math.max(0, count - 1));
  const xs = extras === 2 ? [24, 76] : [18, 33, 67, 82];
  for (let i = 0; i < extras; i++) {
    const ch = document.createElement('div');
    ch.className = 'wing-chute';
    ch.style.setProperty('--wx', `${xs[i]}%`);
    ch.style.animationDelay = `${i * 90}ms`;
    ch.innerHTML = `
      <svg viewBox="0 0 80 95" width="56" height="70">
        <path d="M6 34 C12 4, 68 4, 74 34 Q56 26 40 34 Q24 26 6 34 Z" fill="#f4f1e6" stroke="#f2a900" stroke-width="2"/>
        <line x1="14" y1="34" x2="32" y2="62" stroke="#cbd5e1" stroke-width="1.2"/>
        <line x1="66" y1="34" x2="48" y2="62" stroke="#cbd5e1" stroke-width="1.2"/>
        <rect x="26" y="60" width="28" height="24" rx="2" fill="#b91c1c" stroke="#f2a900" stroke-width="2"/>
      </svg>
    `;
    container.appendChild(ch);
  }
}

function renderPopCard(result, playAnim = true) {
  const p = result.prize;
  const stage = document.getElementById('prizePopStage');
  stage.className = 'prize-pop-stage';
  if (isHighTierPrize(p)) stage.classList.add('high-tier');
  if (playAnim) {
    // Force reflow so switching items in multi-tray replays animation cleanly
    void stage.offsetWidth;
    stage.classList.add(`anim-${p.category}`);
  }
  stage.classList.remove('hidden');

  document.getElementById('popCallout').textContent = p.callout || 'AIRDROP CONFIRMED!';
  document.getElementById('popImg').src = p.image;
  const extraImage = document.getElementById('popImgSecondary');
  const thirdImage = document.getElementById('popImgTertiary');
  extraImage.classList.toggle('hidden', !p.previewImage);
  thirdImage.classList.toggle('hidden', !p.previewThirdImage);
  const imageWrap = extraImage.closest('.pop-img-wrap');
  imageWrap.classList.toggle('pop-img-pair', Boolean(p.previewImage && !p.previewThirdImage));
  imageWrap.classList.toggle('pop-img-trio', Boolean(p.previewThirdImage));
  if (p.previewImage) {
    extraImage.src = p.previewImage;
    extraImage.alt = p.previewImageAlt || p.name;
  }
  if (p.previewThirdImage) {
    thirdImage.src = p.previewThirdImage;
    thirdImage.alt = p.previewThirdImageAlt || p.name;
  }
  const badge = document.getElementById('popTierBadge');
  badge.textContent = p.tier;
  badge.className = `pop-tier-badge ${getTierBadgeClass(p.category)}`;
  document.getElementById('popTicketNo').textContent =
    result.isDemo ? 'DEMO PREVIEW // 預覽動畫' : `AIRDROP #${String(result.ticketNumber).padStart(2, '0')} // ${result.player}`;
  document.getElementById('popName').textContent = p.name;
  document.getElementById('popSubtitle').textContent = p.subtitle;
  const pv = document.getElementById('popValue');
  if (p.hideValue) {
    pv.classList.add('hidden');
  } else {
    pv.classList.remove('hidden');
    pv.textContent = formatPrizeValue(p, p.valueLabel || '最高預估價值');
  }
  document.getElementById('popFlavor').textContent = p.flavor || '';
}

function isLastOneResult(result) {
  return Boolean(result.isLastOne || result.prize.isLastOne);
}

function chooseRevealModes(batch, requestedModes) {
  if (Array.isArray(requestedModes) && requestedModes.length === batch.length) return requestedModes;
  return batch.map((result) => {
    if (isLastOneResult(result)) return 'normal';
    if (typeof requestedModes === 'boolean') return requestedModes ? 'reversal' : 'normal';
    if (isHighTierPrize(result.prize)) return Math.random() < 0.25 ? 'reversal' : 'normal';
    return Math.random() < 0.12 ? 'fake-alarm' : 'normal';
  });
}

function launchAirdropTheater(batch, isDemo = false, requestedModes = null) {
  if (!batch.length) return;
  clearAnimTimers();
  Confetti.clear();
  const token = ++animToken;
  const lead = getLeadResult(batch);
  const leadIndex = batch.indexOf(lead);
  const multi = batch.length > 1;
  const revealModes = chooseRevealModes(batch, requestedModes);

  const modal = document.getElementById('airdropModal');
  const arena = document.getElementById('dropArena');
  const kicker = document.getElementById('airdropPhaseKicker');
  const title = document.getElementById('airdropStageTitle');
  const gun = document.getElementById('flareGunActor');
  const proj = document.getElementById('flareProjectile');
  const skyBurst = document.getElementById('flareBurstSky');
  const rig = document.getElementById('crateRig');
  const chute = document.getElementById('parachuteWrap');
  const smoke = document.getElementById('crateSmoke');
  const crate = document.getElementById('crateBox');
  const lid = document.getElementById('crateLid');
  const emblem = document.getElementById('crateEmblem');
  const beam = document.getElementById('arenaBeam');
  const shock = document.getElementById('arenaShockwave');
  const flash = document.getElementById('arenaFlash');
  const popStage = document.getElementById('prizePopStage');
  const eventBanner = document.getElementById('arenaEventBanner');
  const eventHeadline = document.getElementById('arenaEventHeadline');
  const eventCaption = document.getElementById('arenaEventCaption');
  const multiTray = document.getElementById('multiLootTray');
  const footer = document.getElementById('theaterFooter');
  const skipBtn = document.getElementById('skipAnimBtn');

  const neutralPrize = { category: 'small', beamColor: 'rgba(244, 241, 230, 0.55)', smokeColor: 'rgba(255, 45, 45, 0.65)' };
  const initialPrize = multi || revealModes[0] !== 'normal' ? neutralPrize : lead.prize;
  const shotResults = batch.filter((result) => !isLastOneResult(result));
  // A LAST ONE preview still needs a single flare.
  if (!shotResults.length) shotResults.push(batch[0]);
  const shotCount = shotResults.length;
  const revealed = new Set();
  const trayCards = [];
  let activeIndex = -1;
  let summaryShown = false;
  let skipping = false;

  const setPrizeColors = (prize) => {
    arena.style.setProperty('--beam-color', prize.beamColor || 'rgba(242, 169, 0, 0.85)');
    arena.style.setProperty('--smoke-color', prize.smokeColor || 'rgba(255, 45, 45, 0.78)');
  };

  const setArenaMood = (prize) => {
    arena.classList.remove('reversal-alert', 'fake-alarm-alert', 'overdrive', 'sp-mythic', 'curse-zone', 'cute-zone', 'last-one-celebration', 'shake-light', 'shake-heavy');
    setPrizeColors(prize);
    if (isHighTierPrize(prize)) arena.classList.add('overdrive');
    if (prize.category === 'sp') arena.classList.add('sp-mythic');
    if (prize.category === 'curse') arena.classList.add('curse-zone');
    if (prize.category === 'chiikawa') arena.classList.add('cute-zone');
    if (prize.isLastOne) arena.classList.add('last-one-celebration');
  };

  // Reset the stage before every new draw or replay.
  modal.classList.remove('hidden');
  arena.className = 'drop-arena';
  gun.className = 'flare-gun-actor';
  proj.className = 'flare-projectile';
  skyBurst.className = 'flare-burst-sky';
  document.querySelectorAll('.flare-salvo-shot, .flare-salvo-burst').forEach((el) => el.remove());
  rig.className = 'crate-rig';
  chute.className = 'parachute-wrap';
  smoke.className = 'crate-smoke';
  crate.className = 'crate-box';
  lid.className = 'crate-lid';
  emblem.textContent = '?';
  beam.className = 'arena-beam';
  shock.className = 'arena-shockwave';
  flash.className = 'arena-flash';
  document.getElementById('arenaSparkles').innerHTML = '';
  popStage.className = 'prize-pop-stage hidden';
  eventBanner.className = 'arena-event-banner hidden';
  multiTray.replaceChildren();
  multiTray.classList.add('hidden');
  footer.classList.add('hidden');
  skipBtn.classList.remove('hidden');
  setPrizeColors(initialPrize);

  const setActiveCard = (index) => {
    activeIndex = index;
    trayCards.forEach((card, cardIndex) => {
      card.classList.toggle('active', cardIndex === index);
      card.setAttribute('aria-pressed', String(cardIndex === index));
    });
    const card = trayCards[index];
    if (card) {
      const trayRect = multiTray.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      if (cardRect.right > trayRect.right || cardRect.left < trayRect.left) {
        multiTray.scrollBy({ left: cardRect.left - trayRect.left - 16, behavior: 'smooth' });
      }
    }
  };

  // Unopened cards only show their sequence number and never leak an upcoming tier.
  if (multi) {
    batch.forEach((result, index) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'loot-mini-card locked';
      card.disabled = true;
      card.innerHTML = `
        <span class="loot-mini-placeholder">?</span>
        <div class="loot-mini-meta">
          <div class="loot-mini-tier">${isLastOneResult(result) ? 'BONUS' : '#' + String(index + 1).padStart(2, '0')}</div>
          <div class="loot-mini-name">等待揭曉</div>
        </div>
      `;
      card.addEventListener('click', () => {
        if (!summaryShown) return;
        setActiveCard(index);
        setArenaMood(result.prize);
        renderPopCard(result, true);
        SoundFX.playReveal(result.prize.category);
      });
      trayCards.push(card);
      multiTray.appendChild(card);
    });
    multiTray.classList.remove('hidden');
  }

  const unlockTrayCard = (index) => {
    const card = trayCards[index];
    if (!card || !card.classList.contains('locked')) return;
    const result = batch[index];
    const prize = result.prize;
    card.classList.remove('locked');
    card.innerHTML = `
      <img src="${prize.image}" alt="${prize.name}" />
      <div class="loot-mini-meta">
        <div class="loot-mini-tier">${isLastOneResult(result) ? 'LAST ONE' : '#' + String(result.ticketNumber).padStart(2, '0')} ・ ${prize.tier}</div>
        <div class="loot-mini-name">${prize.name}</div>
        <div class="loot-mini-val">${prize.hideValue ? 'PRICELESS' : 'NT$' + formatMoney(prize.maxValue)}</div>
      </div>
    `;
  };

  const prepareOpenCrate = () => {
    gun.className = 'flare-gun-actor exit';
    rig.className = 'crate-rig landed';
    chute.className = 'parachute-wrap detach';
    lid.className = 'crate-lid lid-fly';
    crate.className = 'crate-box opened-fade';
    beam.className = 'arena-beam active';
    document.querySelectorAll('.flare-salvo-shot, .flare-salvo-burst, .wing-chute').forEach((el) => el.remove());
  };

  const playPrizeEffects = (result) => {
    const prize = result.prize;
    spawnArenaSparkles(prize.category);
    SoundFX.playReveal(prize.category);
    SoundFX.cheer(isGrandPrize(prize) || isLastOneResult(result));
    if (isHighTierPrize(prize)) {
      flash.classList.remove('flash-go');
      void flash.offsetWidth;
      flash.classList.add('flash-go');
    }
    if (isLastOneResult(result)) {
      spawnLightningVolley('#ffd34d', true, token);
      Confetti.burst(['#ffd34d', '#ff8fb1', '#6ec6ff', '#ffffff'], 160, 0.2);
      schedule(() => Confetti.burst(['#ffd34d', '#ffffff', '#6ec6ff'], 150, 0.8), 260, token);
      schedule(() => Confetti.burst(['#ff8fb1', '#ffd34d', '#ffffff'], 140), 550, token);
    } else if (prize.category === 'sp') {
      spawnLightningVolley('#ffd34d', true, token);
      Confetti.burst(['#ffd34d', '#f2a900', '#6ec6ff', '#ffffff'], 150);
      schedule(() => Confetti.burst(['#ffd34d', '#6ec6ff', '#ffffff'], 100), 280, token);
    } else if (prize.category === 'grand') {
      spawnLightningVolley('#ffd34d', false, token);
      Confetti.burst(['#f2a900', '#ffd34d', '#ff6b5e', '#ffffff'], 115);
    } else if (prize.category === 'chiikawa') {
      Confetti.burst(['#ff8fb1', '#6ec6ff', '#fff3a8', '#ffffff'], prize.id === 'G' ? 120 : 65);
    } else if (isHighTierPrize(prize)) {
      spawnLightningVolley('#6ec6ff', false, token);
      Confetti.burst(['#4d8dff', '#6ec6ff', '#ffd34d', '#ffffff'], 80);
    } else if (prize.category === 'curse') {
      spawnLightningVolley('#a855f7', false, token);
      Confetti.burst(['#a855f7', '#d8b4fe', '#ff6b5e'], 45);
    }
  };

  const showSignal = (index, mode) => {
    setArenaMood(neutralPrize);
    document.getElementById('arenaSparkles').replaceChildren();
    popStage.classList.add('hidden');
    const reversal = mode === 'reversal';
    arena.classList.add(reversal ? 'reversal-alert' : 'fake-alarm-alert', 'shake-heavy');
    eventBanner.className = `arena-event-banner ${reversal ? 'reversal-signal' : 'fake-signal'}`;
    eventHeadline.textContent = reversal ? '⚠ 訊號逆轉' : '⚠ 訊號異常';
    eventCaption.textContent = reversal ? '普通補給箱出現未知高能反應！' : '補給雷達出現干擾，重新判讀中…';
    kicker.textContent = multi ? `SIGNAL CHECK // ${index + 1} / ${batch.length}` : 'SIGNAL OVERRIDE';
    title.textContent = eventCaption.textContent;
    SoundFX.playCrateCharge();
  };

  const revealResult = (index, mode = revealModes[index]) => {
    const result = batch[index];
    const prize = result.prize;
    const bonus = isLastOneResult(result);
    eventBanner.classList.add('hidden');
    setArenaMood(prize);
    if (!prize.isLastOne && prize.category !== 'sp') {
      void arena.offsetWidth;
      arena.classList.add(isHighTierPrize(prize) ? 'shake-heavy' : 'shake-light');
    }

    kicker.textContent = bonus ? 'LAST ONE // BATTLEFIELD CLEARED' : `PHASE 04 // DROP ${String(index + 1).padStart(2, '0')} / ${String(batch.length).padStart(2, '0')}`;
    if (bonus) {
      title.textContent = `👑 清台王！${result.player} 獲得 LAST ONE！`;
    } else if (mode === 'reversal') {
      title.textContent = `⚡ 逆轉成功！${prize.tier} 高能戰利品！`;
    } else if (mode === 'fake-alarm') {
      title.textContent = `📡 干擾解除！${prize.tier} 補給確認！`;
    } else {
      const progress = multi ? `第 ${index + 1} 份｜` : '';
      title.textContent = `${progress}${prize.tier} 空投確認！`;
    }

    renderPopCard(result, true);
    if (mode === 'reversal') {
      popStage.classList.add('anim-reversal');
      document.getElementById('popCallout').textContent = '⚡ RARITY OVERRIDE · 逆轉成功！';
    }
    if (bonus) popStage.classList.add('anim-last-one');
    playPrizeEffects(result);
    revealed.add(index);
    unlockTrayCard(index);
    setActiveCard(index);
  };

  const finishSummary = () => {
    if (summaryShown) return;
    summaryShown = true;
    eventBanner.classList.add('hidden');
    skipBtn.classList.add('hidden');
    if (activeIndex < 0) revealResult(leadIndex, 'normal');
    // Finish on the top prize, except a LAST ONE winner keeps the stage.
    const bonusIndex = batch.findIndex(isLastOneResult);
    const summaryIndex = bonusIndex >= 0 ? bonusIndex : leadIndex;
    if (activeIndex !== summaryIndex) {
      const result = batch[summaryIndex];
      setArenaMood(result.prize);
      renderPopCard(result, false);
      if (revealModes[summaryIndex] === 'reversal') {
        popStage.classList.add('anim-reversal');
        document.getElementById('popCallout').textContent = '⚡ RARITY OVERRIDE · 逆轉成功！';
      }
      setActiveCard(summaryIndex);
    }
    popStage.classList.add('summary-highlight');
    batch.forEach((result, index) => {
      unlockTrayCard(index);
      const card = trayCards[index];
      if (card) {
        card.disabled = false;
        card.classList.toggle('best', result === lead);
      }
    });
    setActiveCard(activeIndex);
    if (isLastOneResult(batch[activeIndex])) {
      kicker.textContent = 'LAST ONE // BATTLEFIELD CLEARED';
      title.textContent = `👑 清台王！${batch[activeIndex].player} 獲得 LAST ONE！`;
    } else {
      kicker.textContent = `MISSION COMPLETE // ${batch.length} DROPS`;
      title.textContent = multi ? `空投開箱完成！本次最高 ${lead.prize.tier}` : batch[activeIndex].prize.callout || '空投開箱完成！';
    }
    const totalVal = batch.reduce((sum, result) => sum + result.prize.maxValue, 0);
    document.getElementById('revealTotalValue').textContent = `NT$${formatMoney(totalVal)}`;
    document.getElementById('revealBestBadge').textContent = `最高開出：${lead.prize.tier}（NT$${formatMoney(lead.prize.maxValue)}）`;
    document.getElementById('drawAgainBtn').classList.toggle('hidden', isDemo || lastDrawWasFree || state.tickets.every((ticket) => ticket.opened));
    footer.classList.remove('hidden');
  };

  const playSequence = (indices, condensed = false) => {
    const next = (position) => {
      if (position >= indices.length) {
        finishSummary();
        return;
      }
      const index = indices[position];
      const result = batch[index];
      const mode = revealModes[index];
      const showPrize = () => {
        revealResult(index);
        const hold = condensed
          ? (isLastOneResult(result) ? 1150 : 850)
          : !multi ? (mode === 'normal' ? 0 : 900)
          : isLastOneResult(result) ? 2000
          : result.prize.category === 'sp' ? 1700
          : isHighTierPrize(result.prize) ? 1300 : 1080;
        schedule(() => next(position + 1), hold, token);
      };
      if (mode !== 'normal') {
        showSignal(index, mode);
        schedule(showPrize, condensed ? 360 : mode === 'reversal' ? 700 : 520, token);
      } else {
        showPrize();
      }
    };
    next(0);
  };

  skipBtn.onclick = () => {
    if (summaryShown || skipping) return;
    skipping = true;
    clearAnimTimers();
    skipBtn.classList.add('hidden');
    prepareOpenCrate();
    // Preserve at least the strongest unrevealed high prize, any planned reversal,
    // and the LAST ONE celebration; the rest is immediately listed in the summary.
    const pending = batch.map((_, index) => index).filter((index) => !revealed.has(index));
    const highest = (indices) => indices.sort((a, b) => batch[b].prize.maxValue - batch[a].prize.maxValue)[0];
    const highlights = [...new Set([
      highest(pending.filter((index) => revealModes[index] === 'reversal')),
      highest(pending.filter((index) => isHighTierPrize(batch[index].prize))),
      pending.find((index) => isLastOneResult(batch[index]))
    ].filter((index) => index !== undefined))].sort((a, b) => a - b);
    if (highlights.length) {
      playSequence(highlights, true);
    } else {
      if (activeIndex < 0) revealResult(leadIndex, 'normal');
      finishSummary();
    }
  };
  document.getElementById('replayAnimBtn').onclick = () => launchAirdropTheater(batch, isDemo, revealModes);

  // Each flare previews its own tier, except a planned reversal hides its signal.
  const shotInterval = shotCount >= 5 ? 180 : 240;
  kicker.textContent = `PHASE 01 // FLARE GUN SALVO (×${shotCount})`;
  title.textContent = shotCount > 1 ? `空投信號槍連開 ${shotCount} 槍！` : '空投信號槍發射！';
  schedule(() => gun.classList.add('aiming'), 50, token);
  for (let i = 0; i < shotCount; i++) {
    const result = shotResults[i];
    const mode = revealModes[batch.indexOf(result)];
    const shotPrize = mode === 'reversal' ? neutralPrize : result.prize;
    schedule(() => {
      gun.classList.remove('fired');
      void gun.offsetWidth;
      gun.classList.add('fired');
      arena.classList.remove('shake-light');
      void arena.offsetWidth;
      arena.classList.add('shake-light');
      spawnSalvoFlare(shotPrize, i, shotCount, token);
      SoundFX.playFlareLaunch(isHighTierPrize(shotPrize));
      if (shotCount > 1) title.textContent = `空投信號槍連發！（${i + 1} / ${shotCount} 槍）`;
    }, 230 + i * shotInterval, token);
  }

  const salvoEnd = 230 + (shotCount - 1) * shotInterval + 460;
  schedule(() => gun.classList.add('exit'), salvoEnd, token);
  const dropStart = salvoEnd + 100;
  schedule(() => {
    kicker.textContent = `PHASE 02 // INCOMING CARE PACKAGE (×${shotCount})`;
    title.textContent = multi ? `${shotCount} 座空投箱同步傘降中…` : '空投箱傘降鎖定中…';
    arena.classList.remove('shake-light');
    rig.classList.add('descending');
    smoke.classList.add('smoking');
    if (shotCount > 1) spawnWingChutes(shotCount);
  }, dropStart, token);

  const landTime = dropStart + 1020;
  schedule(() => {
    rig.classList.remove('descending');
    rig.classList.add('landed');
    chute.classList.add('detach');
    shock.classList.add('boom');
    arena.classList.add('shake-heavy');
    SoundFX.playCrateLand();
  }, landTime, token);

  const chargeTime = landTime + 180;
  schedule(() => {
    setArenaMood(initialPrize);
    kicker.textContent = 'PHASE 03 // AUTO-UNLOCKING CRATE';
    title.textContent = multi ? '補給箱已鎖定，準備逐一揭曉！' : '空投箱自動解鎖中…';
    crate.classList.add('charging', `aura-${initialPrize.category}`);
    emblem.textContent = '?';
    SoundFX.playCrateCharge();
  }, chargeTime, token);

  const burstTime = chargeTime + 520;
  schedule(() => {
    prepareOpenCrate();
    playSequence(batch.map((_, index) => index));
  }, burstTime, token);
}

/* ---------- Event Listeners ---------- */
function bindEvents() {
  // Draw buttons
  document.getElementById('freeDrawBtn')?.addEventListener('click', () => {
    const nick = document.getElementById('playerNameInput')?.value.trim();
    const stats = nick ? getPlayerDrawStats(nick) : { free: 0 };
    if (!nick || stats.free > 0) {
      updateFreeDrawButton();
      return;
    }
    executeDraw(1, null, { freeCap: true });
  });
  document.querySelectorAll('[data-draw]').forEach((btn) => {
    btn.addEventListener('click', () => executeDraw(parseInt(btn.dataset.draw, 10)));
  });

  // 83-Ticket Wall toggle & controls
  document.getElementById('toggleBoardBtn').addEventListener('click', () => {
    const sec = document.getElementById('ticketWallSection');
    sec.classList.toggle('hidden');
    if (!sec.classList.contains('hidden')) sec.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
  document.getElementById('clearSelectionBtn').addEventListener('click', () => {
    selectedTicketNumbers.clear();
    renderTicketWall();
  });
  document.getElementById('openSelectedBtn').addEventListener('click', () => {
    if (selectedTicketNumbers.size > 0) {
      executeDraw(selectedTicketNumbers.size, Array.from(selectedTicketNumbers));
    }
  });

  // Filter pills
  document.getElementById('tierFilterPills').addEventListener('click', (e) => {
    const pill = e.target.closest('.pill');
    if (!pill) return;
    state.filter = pill.dataset.filter;
    document.querySelectorAll('#tierFilterPills .pill').forEach((p) => p.classList.toggle('active', p === pill));
    renderPrizes();
  });

  // Theater modal controls
  const closeTheater = () => {
    clearAnimTimers();
    Confetti.clear();
    animToken++;
    document.getElementById('airdropModal').classList.add('hidden');
  };
  document.getElementById('closeTheaterBtn').addEventListener('click', closeTheater);
  document.getElementById('finishRevealBtn').addEventListener('click', closeTheater);
  document.getElementById('drawAgainBtn').addEventListener('click', () => {
    if (document.getElementById('theaterFooter').classList.contains('hidden') ||
        document.getElementById('drawAgainBtn').classList.contains('hidden')) return;
    const count = lastBatch.filter((result) => !result.isLastOne).length || 1;
    closeTheater();
    executeDraw(count);
  });

  // Top-right LAST ONE Hachiware Shrine click -> open detail modal
  const lastOneHero = document.getElementById('lastOneHeroCard');
  if (lastOneHero) {
    lastOneHero.addEventListener('click', () => openDetailModal('LAST_ONE'));
  }

  // Detail modal
  const closeDetail = () => document.getElementById('detailModal').classList.add('hidden');
  document.getElementById('closeDetailBtn').addEventListener('click', closeDetail);
  document.getElementById('detailBackdrop').addEventListener('click', closeDetail);

  // Sound & Fullscreen
  document.getElementById('soundToggleBtn').addEventListener('click', () => {
    state.soundOn = state.soundOn && SoundFX.isPlaying() ? false : true;
    SoundFX.sync();
    saveState();
    updateSoundButton();
  });
  document.getElementById('fullscreenBtn').addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  });

  // Drawers
  const histDrawer = document.getElementById('historyDrawer');
  const adminDrawer = document.getElementById('adminDrawer');
  document.getElementById('historyToggleBtn').addEventListener('click', () => {
    adminDrawer.classList.add('hidden');
    histDrawer.classList.toggle('hidden');
  });
  document.getElementById('closeHistoryBtn').addEventListener('click', () => histDrawer.classList.add('hidden'));
  const adminPinModal = document.getElementById('adminPinModal');
  const adminPinInput = document.getElementById('adminPinInput');
  const adminPinError = document.getElementById('adminPinError');
  const ADMIN_PASSCODE = '1225';
  let adminUnlocked = false;

  const openAdminDrawer = () => {
    histDrawer.classList.add('hidden');
    adminDrawer.classList.remove('hidden');
  };

  const closePinModal = () => {
    adminPinModal?.classList.add('hidden');
    if (adminPinError) adminPinError.classList.add('hidden');
    if (adminPinInput) adminPinInput.value = '';
  };

  const submitAdminPin = () => {
    if (!adminPinInput) return;
    if (adminPinInput.value.trim() === ADMIN_PASSCODE) {
      adminUnlocked = true;
      closePinModal();
      openAdminDrawer();
    } else {
      adminPinError?.classList.remove('hidden');
      adminPinInput.value = '';
      adminPinInput.focus();
    }
  };

  document.getElementById('adminToggleBtn').addEventListener('click', () => {
    histDrawer.classList.add('hidden');
    if (!adminDrawer.classList.contains('hidden')) {
      adminDrawer.classList.add('hidden');
      return;
    }
    if (adminUnlocked) {
      openAdminDrawer();
    } else {
      adminPinError?.classList.add('hidden');
      adminPinInput.value = '';
      adminPinModal?.classList.remove('hidden');
      setTimeout(() => adminPinInput?.focus(), 60);
    }
  });
  document.getElementById('closeAdminPinBtn')?.addEventListener('click', closePinModal);
  document.getElementById('adminPinBackdrop')?.addEventListener('click', closePinModal);
  document.getElementById('adminPinSubmitBtn')?.addEventListener('click', submitAdminPin);
  adminPinInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') submitAdminPin();
  });
  document.getElementById('closeAdminBtn').addEventListener('click', () => adminDrawer.classList.add('hidden'));

  // History actions
  document.getElementById('exportLogBtn').addEventListener('click', () => {
    const lines = state.history.map((h, i) => {
      const p = getPrize(h.prizeId);
      return `${i + 1}. [${h.time}] #${String(h.ticketNumber).padStart(2, '0')} ${h.player} -> ${p.tier} ${p.name} (最高預估 NT$${p.maxValue})`;
    });
    const blob = new Blob([lines.join('\n') || '尚無開獎紀錄'], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'gary35-airdrop-kuji-log.txt';
    a.click();
  });

  // Admin actions
  const backupStatus = document.getElementById('backupStatus');
  const showBackupStatus = (message, isError = false) => {
    backupStatus.textContent = message;
    backupStatus.classList.toggle('error', isError);
  };

  document.getElementById('undoLastBtn').addEventListener('click', () => {
    if (!adminUnlocked || drawTheaterIsOpen()) return;
    const records = getLastDrawRecords();
    if (!records.length) return;
    const count = records.filter((record) => record.ticketNumber !== 'LAST').length;
    const bonus = records.some((record) => record.ticketNumber === 'LAST') ? '（含最後賞）' : '';
    if (!confirm(`確定復原 ${records[0].player} 的上一組 ${count} 抽${bonus}？這些籤會重新開放抽取。`)) return;
    try {
      if (undoLastDraw()) {
        renderAll();
        showBackupStatus(`已復原 ${count} 抽${bonus}。`);
      }
    } catch (e) {
      showBackupStatus(e.message, true);
    }
  });

  document.getElementById('downloadBackupBtn').addEventListener('click', () => {
    if (!adminUnlocked || drawTheaterIsOpen()) return;
    downloadBackup();
    showBackupStatus('備份檔已產生，請妥善保留。');
  });

  const backupInput = document.getElementById('backupFileInput');
  document.getElementById('importBackupBtn').addEventListener('click', () => {
    if (adminUnlocked && !drawTheaterIsOpen()) backupInput.click();
  });
  backupInput.addEventListener('change', async () => {
    const file = backupInput.files?.[0];
    backupInput.value = '';
    if (!file || !adminUnlocked) return;
    try {
      const restored = readBackup(JSON.parse(await file.text()));
      if (drawTheaterIsOpen()) throw new Error('請先結束目前的開獎演出，再還原備份。');
      const opened = restored.tickets.filter((ticket) => ticket.opened).length;
      if (!confirm(`確定還原備份？將以 ${restored.tickets.length} 張籤、${opened} 張已開啟的狀態取代目前資料。建議先匯出現有備份。`)) return;
      if (!saveState(restored)) throw new Error('無法儲存備份，目前資料未變更。');
      Object.assign(state, restored);
      selectedTicketNumbers.clear();
      lastBatch = [];
      renderAll();
      showBackupStatus(`已還原 ${restored.tickets.length} 張籤，包含 ${opened} 張已開啟。`);
    } catch (e) {
      showBackupStatus(e instanceof SyntaxError ? 'JSON 檔案格式有誤，未變更目前資料。' : e.message, true);
    }
  });

  const runDemo = (prizeId, reversal = false) => {
    adminDrawer.classList.add('hidden');
    const p = getPrize(prizeId);
    if (p) launchAirdropTheater([{ ticketNumber: 35, prize: p, player: '壽星預覽', isDemo: true }], true, reversal);
  };
  document.getElementById('demoSpBtn').addEventListener('click', () => runDemo('LAST_ONE'));
  document.getElementById('demoGrandBtn').addEventListener('click', () => runDemo('SP2'));
  document.getElementById('demoReversalBtn').addEventListener('click', () => runDemo('SP3', true));
  document.getElementById('demoChiikawaBtn').addEventListener('click', () => runDemo('G'));

  const resetDraws = (prizes) => {
    const next = { ...getSavedState(), prizes, tickets: buildFreshTickets(prizes), history: [] };
    if (!saveState(next)) {
      showBackupStatus('本機儲存失敗，未重置抽籤。', true);
      return;
    }
    Object.assign(state, next);
    selectedTicketNumbers.clear();
    lastBatch = [];
    renderAll();
    showBackupStatus('已重置抽籤。');
  };
  document.getElementById('resetPoolBtn').addEventListener('click', () => {
    if (!adminUnlocked || drawTheaterIsOpen()) return;
    if (!confirm('確定要重置全部空投籤並重新洗籤嗎？（開獎紀錄將會清空）')) return;
    resetDraws(state.prizes);
  });

  document.getElementById('restoreDefaultBtn').addEventListener('click', () => {
    if (!adminUnlocked || drawTheaterIsOpen()) return;
    if (!confirm('確定要恢復預設獎品與全部抽籤嗎？')) return;
    resetDraws(structuredClone(DEFAULT_PRIZES));
  });
}

/* ---------- Boot ---------- */
window.addEventListener('pointerdown', (event) => {
  if (!event.target.closest('#soundToggleBtn')) SoundFX.unlock();
}, { passive: true });
window.addEventListener('touchend', (event) => {
  if (!event.target.closest('#soundToggleBtn')) SoundFX.unlock();
}, { passive: true });
loadState();
initEmbers();
initChallengerSelect();
bindEvents();
renderAll();
