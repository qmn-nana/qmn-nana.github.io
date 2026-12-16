function album(id, title, images, fit = 'cover') {
  return {id, title, images, fit};
}

const villaFloors = ['地下室', '一层', '二层', '三层'];

function villaSheets(firstPage, title) {
  return villaFloors.map((floor, index) => [
    'suyun-drawing-' + String(firstPage + index).padStart(2, '0'),
    floor + title
  ]);
}

const villaElevations = [
  '地下室书房', '地下室卫生间', '地下室影音室', '地下室入户', '地下室保姆间', '地下室储物间',
  '一层客餐厅', '一层茶室', '一层厨房', '一层卫生间',
  '二层卧室一', '二层卧室二', '二层卫生间一', '二层卫生间二', '二层洗衣房', '二层衣帽间',
  '三层主卧', '三层卫生间'
].map((room, index) => ['suyun-drawing-' + (41 + index), room + '立面图']);

const maplePlans = (id,level,start) => album(id,level+' · 平面套图',
 ['墙体与门窗定位','家具平面布置','地面铺装','天花布置','灯位布置','插座与湿区预留'].map((label,i)=>['maple-p'+(start+i),level+' · '+label]),'contain');
const projects = [
  {
    id:'maple',title:'枫庭 · 三层庭院别墅',en:'MAPLE COURT',type:'暖现代住宅概念方案',
    summary:'从北庭石径入户，穿过门厅，南院的红枫在客厅与餐桌之间展开。二层书房夹在两间卧室之间，朝向树冠。东侧下沉竹院把自然光引到地下休闲厅，影音室和健身房留在更安静的内侧。',
    note:'地上两层、地下一层。用地 22 × 24 米，每层外轮廓 14 × 11 米，三层合计约 462 ㎡。图纸仅供概念交流，尺寸与标高以现场复核为准。',
    document:'assets/maple.pdf?v=2',cad:'assets/maple-cad.zip?v=2',
    albums:[
      album('garden','庭院与建筑',[['maple8','后院 · 红枫与客餐厅'],['maple9','北庭 · 入户石径'],['maple10','南庭 · 廊架餐台'],['maple11','东侧 · 下沉竹院']]),
      album('site','庭院总平面',[['maple-p0','一层家具与全院布置'],['maple-p1','庭院铺装与种植']],'contain'),
      album('ground','一层 · 起居与会客',[['maple0','客厅'],['maple1','餐厅'],['maple2','岛台厨房'],['maple3','客卧']]),
      album('upper','二层 · 休憩与阅读',[['maple4','主卧'],['maple5','浴室'],['maple6','书房'],['maple7','次卧']]),
      album('lower','地下室 · 休闲与运动',[['maple12','临院休闲厅'],['maple13','影音室'],['maple14','健身房'],['maple15','吧台']]),
      maplePlans('ground-plans','一层',8),maplePlans('upper-plans','二层',14),maplePlans('lower-plans','地下室',2)
    ]
  },
  {
    id: 'mist', title: '雾屿 · 72㎡两居室', en: 'WU YU', type: '住宅概念方案',
    summary: '客厅与主卧朝南，次卧把书桌安排在北窗下。餐桌连接玄关与 U 形厨房，收纳沿墙展开。雾白柜体、浅灰石材与深色悬浮电视柜形成层次，灯光以磁吸轨道与暗藏灯带为主。',
    note: '参考 TinyFloorPlan 的 9 × 8 米外轮廓重新布局。面积含墙体。图纸供方案交流，施工前需实测及专业复核。',
    cad: 'assets/mist-cad.zip', document: 'assets/mist.pdf?v=cad1',
    albums: [
      album('views', '空间效果图', [
        ['mist0', '客厅 · 无主灯与悬浮电视柜'], ['mist1', '餐厅 · 一体式餐边柜'],
        ['mist2', '厨房 · U 形操作台'], ['mist3', '主卧 · 软包床头'],
        ['mist4', '次卧 · 窗下书桌'], ['mist5', '卫浴 · 玻璃淋浴隔断']
      ]),
      album('plans', '平面套图', [
        ['mist-plan1', '基准户型与门窗'], ['mist-plan2', '家具平面布置'], ['mist-cad','CAD 平面布置图'],
        ['mist-plan3', '地面铺装'], ['mist-plan4', '天花布置'],
        ['mist-plan5', '灯具与控制分区'], ['mist-plan6', '插座与设备定位'],
        ['mist-plan7', '给排水点位']
      ], 'contain')
    ]
  },
  {
    id: 'olive', title: '栖青 · 48㎡一居室', en: 'QI QING', type: '住宅概念方案',
    summary: '把南面两扇大窗分别留给起居和睡眠。北侧沿窗布置 L 形电厨，圆桌靠近备餐区。浅橡木地面连接卧室和客厅，橄榄绿从厨房墙砖延续到卧室织物。',
    note: '参考 TinyFloorPlan 的 8 × 6 米外轮廓重新布局。面积含墙体。图纸供方案交流，施工前需实测及专业复核。',
    cad: 'assets/olive-cad.zip', document: 'assets/olive.pdf?v=cad1',
    albums: [
      album('views', '空间效果图', [
        ['olive0', '客厅 · 南窗与休闲区'], ['olive1', '餐厨 · 圆桌与窗下水槽'],
        ['olive2', '卧室 · 床头与通顶衣柜'], ['olive3', '卫浴 · 洗漱与淋浴区']
      ]),
      album('plans', '平面套图', [
        ['olive-plan1', '基准户型与门窗'], ['olive-plan2', '家具平面布置'], ['olive-cad','CAD 平面布置图'],
        ['olive-plan3', '地面铺装'], ['olive-plan4', '天花布置'],
        ['olive-plan5', '灯具与控制分区'], ['olive-plan6', '插座与设备定位'],
        ['olive-plan7', '给排水点位']
      ], 'contain')
    ]
  },
  {
    id: 'manor', title: '序幕庄园 · 系列海报', en: 'PROLOGUE MANOR', type: 'Photoshop · A3 宣传海报',
    summary: '一封蜡封信引出庄园故事。第二张用三扇拱门并列三条剧情线，第三张以暖褐色线描展开花房与庭院。',
    albums: [
      album('posters', '系列海报', [
        ['manor0', '序幕庄园 · 沉浸式剧本杀'], ['manor1', '今夜，你推开哪扇门？'], ['manor2', '序幕庄园 · 蔷薇花房']
      ], 'contain')
    ]
  },
  {
    id: 'song', title: '晋味宋坊', en: 'JINWEI SONGFANG', type: '餐饮空间方案',
    document:'assets/song.pdf', cad:'assets/song-cad.zip', traced:true,
    summary: '以晋地元素和宋式线条组织餐饮空间。入口接待、等候、散座和包间沿主通道展开，花窗与木格栅为卡座留出视线和采光。藤编、浅木色与暖光贯穿用餐区。',
    note: '效果图经 AI 辅助调整灯光。',
    albums: [
      album('dining', '大厅散座', [
        ['song-polished', '大厅与花窗隔断'],
        ['song-dining-window', '靠窗散座'],
        ['song-dining-wall', '灯具与桌椅排列'],
        ['song-dining-aisle', '大厅主通道'],
        ['song-dining-painting', '山水背景墙'],
      ]),
      album('booths', '半开放卡座', [
        ['song-booth-pair', '相邻卡座'],
        ['song-booth-detail', '花窗与卡座近景'],
        ['song-seat', '山水背景用餐区'],
      ]),
      album('reception', '接待与等候', [
        ['song-reception-a', '入口看向前台'],
        ['song-reception-b', '前台正面'],
        ['song-lounge-window', '靠窗等候区'],
        ['song-lounge-scene', '等候区与景观窗'],
      ]),
      album('private-rooms', '独立包间', [
        ['song-room', '竹枝挂画包间'],
        ['song-room-landscape', '横幅山水背景'],
        ['song-room-niche', '壁龛与圆桌'],
        ['song-room-birds', '飞鸟挂画与圆桌'],
        ['song-room-window', '包间靠窗视角'],
        ['song-room-art', '竖幅挂画包间'],
      ]),
      album('facade', '门头与橱窗', [
        ['song-front', '门头正面'],
        ['song-front-oblique', '沿街斜向视角'],
        ['song-front-window', '入口与窗前景观'],
      ]),
      album('plans', '平面布置图', [
        ['song-furniture-plan', '餐厅 CAD 平面布置图'],
        ['song-zoning-plan', '彩色功能分区图'],
        ['song-circulation', '空间流线组织图'],
      ], 'contain'),
      album('finishes', '地面与天花', [
        ['song-paving-plan', '地面铺装图'],
        ['song-ceiling-plan', '天花布置图'],
      ], 'contain'),
      album('elevations', '门头与室内立面图', [
        ['song-elevation', '门头立面图'],
        ['song-elev-dining-a', '就餐区立面一'],
        ['song-elev-dining-b', '就餐区立面二'],
        ['song-elev-dining-c', '就餐区立面三'],
        ['song-elev-room-a', '包间区立面'],
        ['song-elev-room-b', '单间立面'],
      ], 'contain'),
      album('axonometric', '空间轴测与结构分解', [
        ['song-axon', '整体空间俯视'],
        ['song-exploded', '空间分层爆炸图'],
      ], 'contain'),
      album('panoramas', '全景效果图', [
        ['song-panorama-1', '散座区全景展开'],
        ['song-panorama-2', '包间全景展开一'],
        ['song-panorama-3', '包间全景展开二'],
        ['song-panorama-4', '接待与卡座全景展开'],
      ], 'contain'),
    ],
  },
  {
    id: 'home', title: '现代简约 · 雅居', en: 'QUIET LIVING', type: '住宅室内方案',
    internship:'浙江耀华规划建筑设计有限公司大同分公司 · 实习项目（2025.04—2025.06）',
    document:'assets/home.pdf', cad:'assets/home-cad.zip', traced:true,
    summary: '雅居是一套约 89 平方米的现代简约三居室。客餐厅连成公共活动区，入户用柜体解决收纳，卧室与厨卫各自独立。浅木饰面、米白布艺和灰色石材从公共区延续到卧室。',
    note: '效果图经 AI 辅助调整灯光。',
    albums: [
      album('living-dining', '客餐厅', [
        ['home-polished', '客餐厅整体'],
        ['home-lounge', '客厅沙发背景墙'],
        ['home-window-view', '客厅向窗视角'],
        ['home-media-wall', '电视墙与阳台柜体'],
        ['home-dining-view', '餐桌和吊灯'],
      ]),
      album('entry', '入户与收纳', [
        ['home-entry', '入户与换鞋柜'],
        ['home-entry-door', '玄关挂画与入户门智能锁'],
        ['home-entry-hall', '玄关望向客厅'],
      ]),
      album('bedrooms', '卧室', [
        ['home-bedroom', '卧室床头与窗景'],
        ['home-bedroom-side', '卧室床侧与衣柜'],
        ['home-bedroom-cabinet', '床头一体柜'],
        ['home-bedroom-desk', '床侧书桌与收纳'],
        ['home-bedroom-secondary', '次卧床头与挂画'],
      ]),
      album('kitchen', '厨房', [
        ['home-kitchen-counter', '厨房整体与操作台'],
        ['home-kitchen-glass', '长虹玻璃隔断与灶台'],
        ['home-kitchen-detail', '灶台与台面细部'],
      ]),
      album('bathroom', '卫生间', [
        ['home-bath-vanity', '洗手台与镜柜'],
        ['home-bath-shower', '淋浴隔断与湿区'],
      ]),
      album('plans', '平面布置图', [
        ['home-furniture-plan', 'CAD 平面布置图'],
        ['home-survey-plan', '原始户型测绘草图'],
      ], 'contain'),
      album('finishes', '地面与天花', [
        ['home-paving-plan', '地面布置图'],
        ['home-ceiling-plan', '天花布置图'],
      ], 'contain'),
      album('elevations', '室内立面图', [
        ['home-elev-living-a', '客餐厅立面一'],
        ['home-elev-living-b', '客餐厅立面二'],
        ['home-elev-master', '主卧立面'],
        ['home-elev-secondary', '次卧立面'],
        ['home-elev-kitchen', '厨房立面'],
      ], 'contain'),
      album('materials', '材质与配色', [
        ['home-palette-living', '客厅配色'],
        ['home-palette-bedroom', '卧室配色'],
        ['home-palette-kitchen', '厨房配色'],
      ], 'contain'),
    ],
  },
  {
    id: 'suyun', title: '素韵', en: 'SU YUN RESIDENCE', type: '住宅空间方案',
    document:'assets/suyun.pdf', cad:'assets/suyun-cad.zip', traced:true,
    summary: '别墅包括地下室和地上三层。一层安排待客、茶叙和家庭用餐，二层布置儿童卧室与洗衣收纳，三层组织主卧套间。地下室安排书房、影音和储物。',
    note: '效果图经 AI 辅助调整灯光，客厅补充了挂画与木质壁饰。',
    albums: [
      album('first-floor', '一层 · 客餐厅、茶室与厨房', [
        ['suyun-polished', '一层客厅'],
        ['suyun-dining', '一层餐厅'],
        ['suyun-tea', '一层茶室'],
        ['suyun-kitchen', '一层厨房'],
      ]),
      album('second-floor', '二层 · 卧室与日常起居', [
        ['suyun-floor2-bedroom', '二层卧室'],
        ['suyun-floor2-closet', '二层衣帽间'],
        ['suyun-floor2-bath', '二层卫生间'],
        ['suyun-floor2-laundry', '二层洗衣房'],
      ]),
      album('third-floor', '三层 · 主卧套间', [
        ['suyun-living', '三层主卧'],
        ['suyun-floor3-sitting', '三层起居角'],
        ['suyun-floor3-overview', '三层套间整体视角'],
        ['suyun-floor3-bath', '三层卫生间'],
        ['suyun-floor3-balcony', '阳台设计表现'],
      ]),
      album('basement', '地下室 · 书房、影音与储物', [
        ['suyun-study', '地下室书房'],
        ['suyun-basement-cinema', '地下室影音室'],
        ['suyun-basement-entry', '地下室入户'],
        ['suyun-basement-storage', '地下室储物间'],
      ]),
      album('plans', '平面布置图', villaSheets(13, '平面布置图'), 'contain'),
      album('structure', '原始结构与墙体定位图', [
        ...villaSheets(5, '原始结构图'),
        ...villaSheets(9, '墙体定位图'),
      ], 'contain'),
      album('ceiling', '顶面布置图', villaSheets(17, '顶面布置图'), 'contain'),
      album('flooring', '地面铺装图', villaSheets(25, '地面铺装图'), 'contain'),
      album('lighting', '灯具开关图', villaSheets(21, '灯具开关图'), 'contain'),
      album('electrical', '强弱电布置图', [
        ...villaSheets(29, '强电布置图'),
        ...villaSheets(33, '弱电布置图'),
      ], 'contain'),
      album('elevations', '立面索引与室内立面图', [
        ...villaSheets(37, '立面索引图'),
        ...villaElevations,
      ], 'contain'),
    ],
  },
  {
    id: 'han', title: '云裳 · 汉服店', en: 'YUN SHANG', type: '商业空间概念方案',
    summary: '沿两侧衣架选衣，在中央长案比对绣样与配饰。后场以帘幕围合试衣间，格栅后的圆镜梳妆台提供柔和补光。深色木作衬托浅色衣料，灯箱上的花枝与橱窗呼应。', note: '图纸仅供方案交流，非施工图。', cad: 'assets/silk-cad.zip', document: 'assets/silk.pdf?v=cad1',
    albums: [
      album('views','空间效果图',[["silk0", "衣廊与绣样长案"], ["silk2", "试衣间与全身镜"], ["silk3", "格栅梳妆台"]]),
      album('facade','门头设计',[['silk1','沿街门头与橱窗'],['silk-plan8','门头立面示意']],'contain'),
      album('plans','平面套图',['原始空间','平面布置','功能分区','顾客动线','地面铺装','天花布置','灯位布置'].flatMap((t,i)=>[ ['silk-plan'+(i+1),t+'图'], ...(i===1 ? [['silk-cad','CAD 平面布置图']] : []) ]),'contain')
    ]
  },
  {
    id: 'cafe', title: '余烬 · 咖啡馆', en: 'EMBER COFFEE', type: '商业空间概念方案',
    summary: '沿窗长椅延伸到点单区。弧形不锈钢吧台把菜单、收银终端和甜点柜排在同一视线内，右侧留给等候与取餐。', note: '图纸仅供方案交流，非施工图。', cad: 'assets/cafe-cad.zip', document: 'assets/cafe.pdf?v=cad1',
    albums: [
      album('views','空间效果图',[["cafe0", "吧台与客席"], ["cafe2", "临窗长椅"], ["cafe3", "菜单与收银台"]]),
      album('facade','门头设计',[['cafe1','沿街门头与橱窗'],['cafe-plan8','门头立面示意']],'contain'),
      album('plans','平面套图',['原始空间','平面布置','功能分区','顾客动线','地面铺装','天花布置','灯位布置'].flatMap((t,i)=>[ ['cafe-plan'+(i+1),t+'图'], ...(i===1 ? [['cafe-cad','CAD 平面布置图']] : []) ]),'contain')
    ]
  },
  {
    id: 'bloom', title: '雾花 · 花艺店', en: 'MIST BLOOM', type: '商业空间概念方案',
    summary: '橱窗透出中央花岛，顾客沿两侧挑选花材，再到后方工作台配花、修剪与包装。灰绿柜体与浅色石材让花色成为焦点。', note: '图纸仅供方案交流，非施工图。', cad: 'assets/bloom-cad.zip', document: 'assets/bloom.pdf?v=cad1',
    albums: [
      album('views','空间效果图',[["bloom0", "中央花岛"], ["bloom2", "包花工作台"]]),
      album('facade','门头设计',[['bloom1','沿街门头与橱窗'],['bloom-plan8','门头立面示意']],'contain'),
      album('plans','平面套图',['原始空间','平面布置','功能分区','顾客动线','地面铺装','天花布置','灯位布置'].flatMap((t,i)=>[ ['bloom-plan'+(i+1),t+'图'], ...(i===1 ? [['bloom-cad','CAD 平面布置图']] : []) ]),'contain')
    ]
  },
  {
    id: 'mirror', title: '镜隙仙境', en: 'THROUGH THE LOOKING GLASS', type: '合作毕业设计 · 方案深化',
    summary: '以暗黑童话组织沉浸式剧本杀空间。一层安排咖啡、桌游与入场缓冲，二至三层展开主题包厢和搜证路线，四层布置运营配套。',
    note: '氛围图为前期 AI 辅助概念表达，平面采用 R27 深化版本。',
    albums: [
      album('scenes', '外立面与空间概念', [
        ['mirror', '轻哥特门头概念'], ['mirror-entry', '入场缓冲区概念'], ['mirror-tea', '红皇后茶庭概念'],
      ]),
      album('plans', '平面布置图', [
        ['mirror-1f', '一层家具布置 · R27'], ['mirror-2f', '二层家具布置 · R27'],
        ['mirror-3f', '三层家具布置 · R27'], ['mirror-4f', '四层家具布置 · R27'],
      ], 'contain'),
    ],
  },
  {
    id: 'heal', title: '不必解释', en: 'A SPACE TO BE', type: '青少年心理疗愈中心 · 开题研究',
    summary: '围绕青少年心理疗愈中心展开场地与需求研究，尝试用入口过渡、分区和私密层级回应来访者在不同活动中的空间需求。',
    note: '图集呈现开题阶段的方案要点、研究与意向参考。',
    albums: [
      album('study', '开题研究与空间意向', [
        ['heal', '方案要点'], ['heal-site', '场地概况'], ['heal-research', '研究内容与目标'], ['heal-studies', '空间意向参考'],
      ], 'contain'),
    ],
  },
  {
    id: 'drawing', title: '室内图纸与节点', en: 'DRAWING STUDIES', type: '居住空间图纸 · 节点练习',
    summary: '从两套本地图册中选取平面、吊顶、室内立面和节点图，展示如何通过不同图种说明空间尺度、构件关系与装修细部。',
    albums: [
      album('plans', '平面与天花布置图', [['drawing', '居住空间平面布置'], ['drawing-ceiling', '居住空间天花布置']], 'contain'),
      album('details', '室内立面与节点', [
        ['drawing-elevation', '室内立面'], ['drawing-detail', '装饰施工详图选页'], ['drawing-joinery', '装饰施工节点选页'],
      ], 'contain'),
    ],
  },
  {
    id: 'graphic', title: '山西革命故事手册', en: 'SHANXI STORY BOOKLET', type: '编辑设计 · 课程小组作品',
    summary: '手册按主题串联山西革命故事。红色封面建立视觉基调，目录和章节页标明阅读进度，地图补充地理背景，图文内页用不同的图片比例与留白区分叙事重点。',
    note: '原稿署名为课程第六组，按小组作品展示。',
    albums: [
      album('booklet', '手册封面与内页', [
        ['graphic', '手册封面'], ['graphic-contents', '目录编排'], ['graphic-map', '地图页'], ['graphic-layout', '图文内页'],
      ], 'contain'),
    ],
  },
  {
    id: 'butterfly', title: '蝶影花笺', en: 'BUTTERFLY BLUSH', type: '花知晓 · 腮红概念海报',
    preview: 'poster-butterfly-card',
    albums: [album('poster','蝶影花笺',[['poster-butterfly','蝶影花笺 · 花知晓腮红概念海报']],'contain')]
  },
  {
    id: 'pagoda', title: '应县木塔', en: 'YINGXIAN WOODEN PAGODA', type: '山西古建筑 · 矢量插画',
    preview: 'poster-pagoda-card',
    albums: [album('poster','应县木塔',[['poster-pagoda','应县木塔 · 朱红日轮与青绿群山间的佛宫寺释迦塔']],'contain')]
  },
  {
    id: 'papercut', title: '纸上生花', en: 'PHOENIX AND PEONIES', type: '山西非遗 · 广灵染色剪纸',
    preview: 'poster-papercut-card',
    albums: [album('poster','纸上生花',[['poster-papercut','纸上生花 · 广灵染色剪纸，凤穿牡丹']],'contain')]
  },
  {
    id: 'jasmine', title: '伯牙绝弦', en: 'CHAGEE', type: '霸王茶姬 · 茉莉雪芽',
    albums: [album('poster','伯牙绝弦',[['jasmine','霸王茶姬 · 茉莉雪芽 · 伯牙绝弦']],'contain')]
  },
  {
    id: 'eaves', title: '檐下', en: 'UNDER THE EAVES', type: '山西古建筑摄影展',
    albums: [album('poster','檐下',[['eaves','山西古建筑摄影展 · 檐下']],'contain')]
  },
  {
    id: 'feast', title: '晋味家宴', en: 'JINWEI FAMILY FEAST', type: '晋味宋坊 · 餐饮海报',
    albums: [album('poster','晋味家宴',[['feast','晋味宋坊 · 餐饮海报 · 晋味家宴']],'contain')]
  },
  {
    id: 'field', title: '艺术设计考察展板', en: 'FIELD STUDY BOARD', type: '调研展板 · 图文编排',
    summary: '把不同场所的考察记录整理成一张纵向展板。分区标题标记每组观察主题，现场图片、细节图和注释按从整体到局部的顺序编排。',
    albums: [
      album('presentation-board', '考察展板', [['field', '考察展板全幅']], 'contain'),
    ],
  },
];