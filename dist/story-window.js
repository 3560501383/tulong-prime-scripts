// 龙族远程正文 story-window.js 2.14.0
// Upstream: https://github.com/1798547983tt/longzu-prime-scripts (2.0.0) | Adapted for 没钱上大学的我只能去屠龙了
/* 龙族剧情窗口 2.0.0（自动生成，请勿直接手改成品） */
/* 龙族Prime 2.0.0 · 全局共用契约词典与轻量运行时基元（单源真值）
 * 同时支持：
 *   1. 浏览器全局挂载：W.__LZ_SHARED_DICT__（同时镜像到当前 iframe window 与顶层 parent window）
 *   2. CommonJS 导出：module.exports（供 Node 构建脚本、单测与创意工坊工具链直接 require）
 * 严格零宿主强依赖，保证离线双击开局/状态栏/正文/天机样稿时无缝运行。
 */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  const topWin = (() => {
    try {
      if (root && root.parent && root.parent !== root && root.parent.document) return root.parent;
    } catch (_) {}
    return root;
  })();
  try {
    if (root && typeof root === 'object') root.__LZ_SHARED_DICT__ = api;
  } catch (_) {}
  try {
    if (topWin && topWin !== root && typeof topWin === 'object') topWin.__LZ_SHARED_DICT__ = api;
  } catch (_) {}
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  const VERSION = '2.0.0';
  const MAJOR = 2;
  const own = (o, k) => o != null && Object.prototype.hasOwnProperty.call(o, k);
  const isObj = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
  const cleanStr = (x) => String(x ?? '').replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g, '').trim();

  // 1. 权威八大开局纪章（以卡内建档真值 ID 为唯一标准）
  const EIGHT_CHAPTERS = Object.freeze([{"key":"ch1_mourning","roman":"I","num":"01","title":"哀悼之翼","vol":"0","branch":"共享","defaultCard":"0-0101-01","defaultPlace":"德国","media":"01_norma"},{"key":"ch2_ice","roman":"II","num":"02","title":"冰海王座","vol":"0","branch":"共享","defaultCard":"0-0201-01","defaultPlace":"黑天鹅港","media":"02_zero"},{"key":"ch3_v01","roman":"III","num":"03","title":"卡塞尔之门","vol":"1","branch":"共享","defaultCard":"1-0101-01","defaultPlace":"南方小城","media":"03_chenwenwen"},{"key":"ch4_v02","roman":"IV","num":"04","title":"东行磨刀","vol":"2","branch":"共享","defaultCard":"2-0101-01","defaultPlace":"日本","media":"04_xiami"},{"key":"ch5_v03","roman":"V","num":"05","title":"雨落狂流与流金之夜","vol":"3","branch":"共享","defaultCard":"3-0101-01","defaultPlace":"卡塞尔学院","media":"05_erii"},{"key":"ch6_v04","roman":"VI","num":"06","title":"卡梅尔小镇与永固化风暴","vol":"4","branch":"共享","defaultCard":"4-0101-01","defaultPlace":"卡塞尔学院","media":"06_nono"},{"key":"ch7_v05","roman":"VII","num":"07","title":"弃族之瞳与明珠塔","vol":"5","branch":"共享","defaultCard":"5-0101-01","defaultPlace":"上海","media":"07_suqian"},{"key":"ch8_v06","roman":"VIII","num":"08","title":"青铜城、入侵夜与白帝城","vol":"6","branch":"共享","defaultCard":"6-0101-01","defaultPlace":"长江三峡","media":"08_mai"},{"key":"ch9_v07","roman":"IX","num":"09","title":"芝加哥风云与校长弹劾","vol":"7","branch":"共享","defaultCard":"7-0101-01","defaultPlace":"芝加哥","media":"01_norma"},{"key":"ch10_v08","roman":"X","num":"10","title":"北京地铁尼伯龙根与螺旋的血恨","vol":"8","branch":"共享","defaultCard":"8-0101-01","defaultPlace":"北京","media":"02_zero"},{"key":"ch11_v09","roman":"XI","num":"11","title":"马尔代夫与亚特兰提斯试验岛","vol":"9","branch":"共享","defaultCard":"9-0101-01","defaultPlace":"马尔代夫","media":"03_chenwenwen"},{"key":"ch12_v10","roman":"XII","num":"12","title":"日本时局、暗杀风暴与台场战役","vol":"10","branch":"共享","defaultCard":"10-0101-01","defaultPlace":"东京","media":"04_xiami"},{"key":"ch13_v11","roman":"XIII","num":"13","title":"岩流、海洋之王与东京事变","vol":"11","branch":"共享","defaultCard":"11-0101-01","defaultPlace":"东京","media":"05_erii"},{"key":"ch14_v12","roman":"XIV","num":"14","title":"东京围城、高天原净土与王从天降","vol":"12","branch":"共享","defaultCard":"12-0101-01","defaultPlace":"东京","media":"06_nono"}].map(Object.freeze));

  const CHAPTER_MAP = Object.freeze(Object.fromEntries(EIGHT_CHAPTERS.map((c) => [c.key, c])));

  // 兼容历史工坊旧键（按故事语义映射，严防 ch7_return / ch8_reboot 错位！）及笔误别名
  const CHAPTER_ALIAS = Object.freeze({
    ch5_tide: 'ch5_blackmoon',
    ch7_return: 'ch8_return',
    ch8_reboot: 'ch7_reboot',
    ch1_dawn: 'ch1_mourning',
    ch2_mourn: 'ch2_ice',
    ch3_cassell: 'ch3_dawn',
    ch4_summer: 'ch4_mourners',
    ch6_tokyo: 'ch6_odin',
  });

  function normalizeChapterId(raw) {
    const s = cleanStr(raw);
    if (!s) return '';
    if (own(CHAPTER_MAP, s)) return s;
    const low = s.toLowerCase();
    if (own(CHAPTER_MAP, low)) return low;
    if (own(CHAPTER_ALIAS, low)) return CHAPTER_ALIAS[low];
    const byMeta = EIGHT_CHAPTERS.find(
      (c) => c.title === s || c.roman.toLowerCase() === low || c.num === s || String(Number(c.num)) === s,
    );
    return byMeta ? byMeta.key : s;
  }

  // 2. 六维战力方向（权威枚举 + 旧提示词误写兜底）
  const VECTOR_6D = Object.freeze(['近战搏杀', '言灵威能', '速度机动', '防御再生', '精神与炼金', '战术素养']);
  const VECTOR_6D_ALIAS = Object.freeze({
    躯体强度: '防御再生',
    近战杀伤: '近战搏杀',
    精神感知: '精神与炼金',
    炼金武装: '精神与炼金',
  });

  function normalizeVector6d(raw) {
    const s = cleanStr(raw);
    if (!s) return '';
    if (s === '全局' || VECTOR_6D.includes(s)) return s;
    if (own(VECTOR_6D_ALIAS, s)) return VECTOR_6D_ALIAS[s];
    return s;
  }

  // 3. 武器/行囊七档品质（权威枚举 + 工坊旧名归一）
  const WEAPON_QUALITIES = Object.freeze(['常规', '精良', '炼金', '高阶炼金', '传奇炼金', '王权级', '神话级']);
  const WEAPON_QUALITY_ALIAS = Object.freeze({
    常规制式: '常规',
    精工特配: '精良',
    七宗罪级: '传奇炼金',
    神明炼金: '王权级',
    龙王权柄: '神话级',
  });

  function normalizeWeaponQuality(raw) {
    const s = cleanStr(raw);
    if (!s) return '常规';
    if (WEAPON_QUALITIES.includes(s)) return s;
    if (own(WEAPON_QUALITY_ALIAS, s)) return WEAPON_QUALITY_ALIAS[s];
    return s;
  }

  // 4. 气运六大类别（权威枚举 + 旧名归一）
  const LUCK_CATEGORIES = Object.freeze(['命格', '血统', '体质', '机缘', '心性', '宿命']);
  const LUCK_CATEGORY_ALIAS = Object.freeze({
    劫数: '宿命',
  });

  function normalizeLuckCategory(raw) {
    const s = cleanStr(raw);
    if (!s) return '命格';
    if (LUCK_CATEGORIES.includes(s)) return s;
    if (own(LUCK_CATEGORY_ALIAS, s)) return LUCK_CATEGORY_ALIAS[s];
    return s;
  }

  // 5. 权威言灵字典（中英字段双轨兼容：供 战力.js / 命格气运库 / 正文样稿 / 工坊 统一复用）
  const SPELL_ROWS = [
    ['冬', [1], '言灵威能', '青铜与火', false, '常规'],
    ['催眠', [14], '精神与炼金', '白王精神', false, '常规'],
    ['阴雷', [17], '言灵威能', '天空与风', false, '常规'],
    ['蛇', [18, 19, 14], '战术素养', '天空与风', false, '常规'],
    ['钥匙', [22], '精神与炼金', '白王精神', false, '常规'],
    ['王之侍', [27, 28], '近战搏杀', '黑王衍生', false, '常规'],
    ['炽日', [28], '言灵威能', '青铜与火', false, '常规'],
    ['阴流', [35], '速度机动', '天空与风', false, '常规'],
    ['鬼魂', [37], '战术素养', '白王精神', false, '常规'],
    ['戒律', [39, 80, 107], '精神与炼金', '精神封禁', false, '常规'],
    ['镰鼬', [59], '战术素养', '天空与风', false, '常规'],
    ['天演', [66, 70, 33], '战术素养', '白王精神', false, '常规'],
    ['冥照', [69, 54, 57], '速度机动', '海洋与水', false, '常规'],
    ['吸血镰', [71], '言灵威能', '天空与风', false, '常规'],
    ['刹那', [72], '速度机动', '天空与风', false, '常规'],
    ['风王之瞳', [74], '言灵威能', '天空与风', false, '常规'],
    ['无尘之地', [81, 68], '防御再生', '天空与风', false, '常规'],
    ['剑御', [82, 83], '言灵威能', '青铜与火', false, '常规'],
    ['时间零', [84], '速度机动', '时间权柄', false, '常规'],
    ['青铜御座', [87], '防御再生', '青铜与火', false, '常规'],
    ['君焰', [89], '言灵威能', '青铜与火', true, '高危'],
    ['王权', [91], '言灵威能', '白王皇血', true, '高危'],
    ['因陀罗', [94], '言灵威能', '天空与风', true, '高危'],
    ['天地为炉', [96], '精神与炼金', '青铜与火', true, '高危'],
    ['黑日', [110], '言灵威能', '青铜与火', true, '绝密'],
    ['审判', [111], '言灵威能', '白王', true, '绝密'],
    ['莱茵', [112, 113], '言灵威能', '综合毁灭', true, '绝密'],
    ['烛龙', [114], '言灵威能', '青铜与火', true, '绝密'],
    ['归墟', [115], '言灵威能', '海洋与水', true, '绝密'],
    ['湿婆业舞', [117], '言灵威能', '大地与山', true, '绝密'],
    ['神谕', [121], '精神与炼金', '白王', true, '绝密'],
    ['精神侧写', [], '精神与炼金', '特殊精神天赋', false, '常规'],
    ['镜瞳', [], '精神与炼金', '白王精神', false, '常规'],
    ['金刚界', [], '防御再生', '大地与山', false, '常规'],
    ['鬼胜', [], '近战搏杀', '白王皇血', false, '常规'],
    ['不要死', [], '防御再生', '魔鬼契约', true, '绝密'],
    ['风暴角', [], '言灵威能', '天空与风', true, '高危'],
    ['梦貘', [], '精神与炼金', '白王精神', true, '高危'],
    ['皇帝', [], '精神与炼金', '黑王', true, '绝密'],
    ['九婴', [], '言灵威能', '海洋与水', true, '高危'],
  ];

  const SPELL_BOOK = Object.freeze(
    Object.fromEntries(
      SPELL_ROWS.map(([name, seqs, dir, element, highRisk, danger]) => [
        name,
        Object.freeze({
          名称: name,
          序列: seqs.length ? seqs[0] : null,
          候选序列: Object.freeze(seqs.slice()),
          方向: dir,
          王系: element,
          高危: highRisk,
          危险等级: danger,
          // 兼容正文样稿/工坊短字段
          seq: seqs.length ? seqs[0] : null,
          seqs: Object.freeze(seqs.slice()),
          dir,
          element,
          highRisk,
          danger,
        }),
      ]),
    ),
  );

  // 6. 双重真身防剧透权威配置（绝不受 设置.沉浸遮罩 开关影响！）
  const DUAL_ACTORS = Object.freeze({
    叶列娜: Object.freeze({
      id: '叶列娜',
      surface: '金发女孩',
      surfaceByVol: Object.freeze({ '1': '金发女孩', '2': '金发女孩', '3': '金发女孩', '4': '叶列娜', '5': '叶列娜' }),
      surfaceAliases: Object.freeze(['金发女孩', '叶列娜', '白病号服女孩']),
      trueNames: Object.freeze(['太古真名尤弥尔', '太古零代种', '零代种', '尤弥尔', '莉莉丝', '末代公主', '罗曼诺夫·叶列娜']),
      protectedPlaces: Object.freeze([]),
    }),
    林弦: Object.freeze({
      id: '林弦',
      surface: '林弦',
      surfaceByVol: Object.freeze({}),
      surfaceAliases: Object.freeze(['林弦', '林姐', '林教员']),
      trueNames: Object.freeze(['皇帝执行者', '林弦半融合', '常态半融合者']),
      protectedPlaces: Object.freeze([]),
    }),
    皇帝: Object.freeze({
      id: '皇帝',
      surface: '神秘执棋者',
      surfaceByVol: Object.freeze({}),
      surfaceAliases: Object.freeze(['神秘执棋者', '幕后执棋者']),
      trueNames: Object.freeze(['幕后皇帝', '旧日皇帝', '尤弥尔另一面', '四条锁链幕后']),
      protectedPlaces: Object.freeze(['言灵·皇帝', '言灵皇帝', '黑王的皇帝', '皇帝威压', '皇帝序列', '序列皇帝']),
    }),
    '曼蒂·冈萨雷斯': Object.freeze({
      id: '曼蒂·冈萨雷斯',
      surface: '曼蒂·冈萨雷斯',
      surfaceByVol: Object.freeze({ '1': '曼蒂·冈萨雷斯', '2': '曼蒂·冈萨雷斯', '3': '曼蒂·冈萨雷斯' }),
      surfaceAliases: Object.freeze(['曼蒂', '曼蒂·冈萨雷斯', 'Mandy', '金丽人']),
      trueNames: Object.freeze(['皇帝间谍007', '代号007', '十狱囚犯A5237', 'A5237', '音无神教神使']),
      protectedPlaces: Object.freeze([]),
    }),
    大久保良一: Object.freeze({
      id: '大久保良一',
      surface: '大久保良一',
      surfaceByVol: Object.freeze({}),
      surfaceAliases: Object.freeze(['大久保良一', '大久保']),
      trueNames: Object.freeze(['猛鬼众内鬼', '流金之夜主谋']),
      protectedPlaces: Object.freeze([]),
    }),
    邵南音: Object.freeze({
      id: '邵南音',
      surface: '邵南音',
      surfaceByVol: Object.freeze({}),
      surfaceAliases: Object.freeze(['邵南音']),
      trueNames: Object.freeze(['天空与风之王一脉四代种', '纯血四代种']),
      protectedPlaces: Object.freeze([]),
    }),
    诺顿: Object.freeze({
      id: '诺顿',
      surface: '老唐',
      surfaceByVol: Object.freeze({ '0': '李熊', '1': '老唐' }),
      surfaceAliases: Object.freeze(['老唐', '罗纳德·唐', '李熊']),
      trueNames: Object.freeze(['诺顿', '青铜与火之王', '青铜与火之王（兄）', '火王诺顿']),
      protectedPlaces: Object.freeze(['诺顿馆', '诺顿馆露台']),
    }),
    夏弥: Object.freeze({
      id: '夏弥',
      surface: '夏弥',
      surfaceByVol: Object.freeze({}),
      surfaceAliases: Object.freeze(['夏弥', '夏弥师妹', '虾米']),
      trueNames: Object.freeze(['耶梦加得', '耶梦加得/夏弥', '大地与山之王（妹）', '大地与山之王']),
      protectedPlaces: Object.freeze([]),
    }),
    赫尔佐格: Object.freeze({
      id: '赫尔佐格',
      surface: '橘政宗',
      surfaceByVol: Object.freeze({ '0': '邦达列夫', '3': '橘政宗' }),
      surfaceAliases: Object.freeze(['橘政宗', '邦达列夫', '邦达列夫少校']),
      trueNames: Object.freeze(['赫尔佐格', '白王赫尔佐格', '王将（本尊）', '王将']),
      protectedPlaces: Object.freeze([]),
    }),
    源稚女: Object.freeze({
      id: '源稚女',
      surface: '风间琉璃',
      surfaceByVol: Object.freeze({ '0': '源稚女', '3': '风间琉璃' }),
      surfaceAliases: Object.freeze(['风间琉璃', '梦貘']),
      trueNames: Object.freeze(['源稚女', '须佐之男命']),
      protectedPlaces: Object.freeze([]),
    }),
    '芬格尔·冯·弗林斯': Object.freeze({
      id: '芬格尔·冯·弗林斯',
      surface: '芬格尔',
      surfaceByVol: Object.freeze({}),
      surfaceAliases: Object.freeze(['芬格尔', '废柴师兄', '肯德基先生', '离线芬格尔']),
      trueNames: Object.freeze(['炎之龙斩者', '青铜面具']),
      protectedPlaces: Object.freeze([]),
    }),
    诺玛: Object.freeze({
      id: '诺玛',
      surface: '诺玛',
      surfaceByVol: Object.freeze({}),
      surfaceAliases: Object.freeze(['诺玛', '诺玛·劳恩斯', '诺玛主机']),
      trueNames: Object.freeze(['EVA', 'Eva', '诺玛EVA']),
      protectedPlaces: Object.freeze([]),
    }),
    '亚历山大·布宁': Object.freeze({
      id: '亚历山大·布宁',
      surface: '亚历山大·布宁',
      surfaceByVol: Object.freeze({}),
      surfaceAliases: Object.freeze(['亚历山大·布宁', '亚历山大·布宁克隆体']),
      trueNames: Object.freeze(['亚历山大·布宁本体', '年轻的亚历山大·布宁']),
      protectedPlaces: Object.freeze([]),
    }),
  });

  // 7. 权威 45 组角色皮肤与分组别名表（状态栏 / 正文 / 工坊唯一真值）
  const SKIN_GROUPS = Object.freeze({
    路明非: { sig: 'Mingfei', quote: '胜率各半，拼一把', f: false, skins: [['LZ-001', '僭命者'], ['LZ-002', 'GGWP'], ['LZ-003', '命定溯还'], ['LZ-004', '星月同行'], ['LZ-005', '星路骑巡'], ['LZ-006', '星轨裁决'], ['LZ-007', '月芒星落'], ['LZ-008', '槎客渡星'], ['LZ-009', '狂欢夜之舞'], ['LZ-010', '登格鲁之星'], ['LZ-011', '血冕残章'], ['LZ-012', '逆命之握'], ['LZ-013', '闲暇假日']] },
    楚子航: { sig: 'Zihang', quote: '村雨出鞘，寸步不退', f: false, skins: [['LZ-014', '永燃的瞳术师'], ['LZ-015', '沧浪行'], ['LZ-016', '炎魔刀舞'], ['LZ-017', '胧月风华'], ['LZ-018', '霁春宵'], ['LZ-019', '静默硝烟']] },
    恺撒: { sig: 'Caesar', quote: '加图索家从不退场', f: false, skins: [['LZ-020', '加图索之狮'], ['LZ-021', '千军领袖'], ['LZ-022', '天下归心'], ['LZ-023', '暮色十四行诗'], ['LZ-024', '潮汐之上'], ['LZ-025', '破灭幽影']] },
    诺诺: { sig: 'Nono', quote: '撤退路线规划好了，随时出发', f: true, skins: [['LZ-026', '因果之槛'], ['LZ-027', '光幕之间'], ['LZ-028', '平安颂歌'], ['LZ-029', '急速狂飙'], ['LZ-030', '悦动祭典'], ['LZ-031', '暮夜鸢尾'], ['LZ-032', '林萦静沐'], ['LZ-033', '桥都漫颂'], ['LZ-034', '红饴点岁'], ['LZ-035', '跑车与小巫女'], ['LZ-036', '逆位魔术师']] },
    上杉绘梨衣: { sig: 'Erii', quote: 'SAKURA …最好了', f: true, skins: [['LZ-037', '天命神裁'], ['LZ-038', '星夜未眠'], ['LZ-039', '星月魔女'], ['LZ-040', '月梦绘旅'], ['LZ-041', '朝露晴空'], ['LZ-042', '极道公主'], ['LZ-043', '汐光绯梦'], ['LZ-044', '汐月神枢'], ['LZ-045', '浮声未歇'], ['LZ-046', '稚心贺岁'], ['LZ-047', '绛河垂月']] },
    夏弥: { sig: 'Xiami', quote: '师兄，报销单签我名字啦', f: true, skins: [['LZ-048', '风暴诗篇'], ['LZ-049', '中庭之蛇'], ['LZ-050', '仕兰蝶语'], ['LZ-051', '晨风哨响'], ['LZ-052', '溯梦童心'], ['LZ-053', '灯火明'], ['LZ-054', '醉花阴']] },
    耶梦加得: { sig: 'Jormungandr', quote: '大地与山之王座苏醒', f: true, skins: [['LZ-055', '山岳天衣'], ['LZ-056', '寻念千山'], ['LZ-057', '尘海之憩'], ['LZ-058', '山峦吟梦']] },
    零: { sig: 'Zero', quote: '镜瞳演算完毕，指令确认', f: true, skins: [['LZ-059', '极地鲸歌'], ['LZ-060', '圣夜颂歌'], ['LZ-061', '奇梦悠游'], ['LZ-062', '极夜绮梦'], ['LZ-063', '永夜终舞'], ['LZ-064', '沉思之歌'], ['LZ-065', '赛场巡疆'], ['LZ-066', '雪浪浮光'], ['LZ-067', '霜风挽歌']] },
    苏恩曦: { sig: 'Enxi', quote: '账单算清了，薯片管够', f: true, skins: [['LZ-068', '墨弈星衡'], ['LZ-069', '披萨薯片猫'], ['LZ-070', '爱情导演'], ['LZ-071', '薯片霸权'], ['LZ-072', '酩酊秋日'], ['LZ-073', '金权天弈'], ['LZ-074', '风雨潮之夜']] },
    酒德麻衣: { sig: 'Mai', quote: '冥照潜行，刀锋已至', f: true, skins: [['LZ-075', '灼秋之刃'], ['LZ-076', '夜宴华冕'], ['LZ-077', '夜雨幻梦'], ['LZ-078', '影妆暗蚀'], ['LZ-079', '晴礁鹭影'], ['LZ-080', '陇夜刀鸣'], ['LZ-081', '龙骸狂刃']] },
    酒德亚纪: { sig: 'Aki', quote: '水下声呐一切正常', f: true, skins: [['LZ-082', '暖风煦日'], ['LZ-083', '标准立绘']] },
    苏茜: { sig: 'Susie', quote: '狮心会副会长，随时待命', f: true, skins: [['LZ-084', '裁律影舞'], ['LZ-085', '凛锋'], ['LZ-086', '暗夜蔷薇'], ['LZ-087', '青鸢逐风']] },
    矢吹樱: { sig: 'Sakura', quote: '风起樱舞，谨候家主钧令', f: true, skins: [['LZ-088', '风起樱舞时'], ['LZ-089', '暗羽夜狩'], ['LZ-090', '标准立绘'], ['LZ-091', '百貌千颜']] },
    樱井小暮: { sig: 'Kogure', quote: '极乐馆的夜樱开了', f: true, skins: [['LZ-092', '彼岸红莲'], ['LZ-093', '奢艳瑰情'], ['LZ-094', '春樱浮梦'], ['LZ-095', '暮尽红莲']] },
    樱井七海: { sig: 'Nanami', quote: '蛇岐八家内务核准', f: true, skins: [['LZ-096', '千鹤守'], ['LZ-097', '标准立绘']] },
    乔薇尼: { sig: 'Giovanna', quote: '星轨与命理正在交汇', f: true, skins: [['LZ-098', '命理变奏'], ['LZ-099', '衔尾之问']] },
    诺玛: { sig: 'Norma', quote: '卡塞尔中央主机在线', f: true, skins: [['LZ-100', '极寒协议'], ['LZ-101', '虚数天使'], ['LZ-102', '重启的蒙娜丽莎']] },
    诺玛EVA: { sig: 'EVA', quote: '深层记忆协议已激活', f: true, skins: [['LZ-103', '灵响迷域'], ['LZ-104', '春幕灯语'], ['LZ-105', '滢音絮语'], ['LZ-106', '绿野晨露']] },
    辉夜姬: { sig: 'Kaguya', quote: '高天原主控镜像就绪', f: true, skins: [['LZ-107', '默认图鉴']] },
    源稚生: { sig: 'Chisei', quote: '正义或许迟到，但绝不缺席', f: false, skins: [['LZ-108', '鹤唳御祓'], ['LZ-109', '千魂夜狩'], ['LZ-110', '日升出曦'], ['LZ-111', '朱阁鬼切'], ['LZ-112', '樱龙显世'], ['LZ-113', '焰明共此时']] },
    源稚女: { sig: 'Chime', quote: '哥哥，梦该醒了', f: false, skins: [['LZ-114', '胧月魂舞'], ['LZ-115', '渺念幽乡'], ['LZ-116', '素盏鸣尊'], ['LZ-117', '鹤鉴出云']] },
    风间琉璃: { sig: 'Ruri', quote: '浮生若梦，极乐开演', f: false, skins: [['LZ-118', '极乐之舞'], ['LZ-119', '临溪花事晚'], ['LZ-120', '戏梦浮生'], ['LZ-121', '枫霰流火']] },
    上杉越: { sig: 'Koshi', quote: '拉面出锅前先把杂鱼清了', f: false, skins: [['LZ-122', '默誓聆音'], ['LZ-123', '影皇'], ['LZ-124', '黑日之影']] },
    昂热: { sig: 'Angers', quote: '凡王之血，必以剑终', f: false, skins: [['LZ-125', '风雨悼亡者'], ['LZ-126', '弑龙者']] },
    芬格尔: { sig: 'Finger', quote: '守夜人论坛头条预定', f: false, skins: [['LZ-127', '食戟饕餮'], ['LZ-128', '拂晓游侠'], ['LZ-129', '狗仔上线']] },
    守夜人: { sig: 'Watchman', quote: '钟楼的酒还没醒完', f: false, skins: [['LZ-130', '最高管理员']] },
    帕西: { sig: 'Parsi', quote: '加图索家族秘密执行官', f: false, skins: [['LZ-131', '笼囚之鸟'], ['LZ-132', '旧梦故影']] },
    古德里安: { sig: 'Guderian', quote: '欢迎来到卡塞尔学院', f: false, skins: [['LZ-133', '标准立绘']] },
    曼施坦因: { sig: 'Manstein', quote: '风纪委员会正在核查账单', f: false, skins: [['LZ-134', '标准立绘']] },
    施耐德: { sig: 'Schneider', quote: '执行部不接受失败报告', f: false, skins: [['LZ-135', '标准立绘']] },
    曼斯: { sig: 'Manse', quote: '摩尼亚赫号全速前进', f: false, skins: [['LZ-136', '标准立绘']] },
    富山雅史: { sig: 'Toyama', quote: '心理辅导室随时敞开', f: false, skins: [['LZ-137', '标准立绘']] },
    叶胜: { sig: 'Yesheng', quote: '青铜城潜航准备完毕', f: false, skins: [['LZ-138', '标准立绘']] },
    楚天骄: { sig: 'Tianjiao', quote: '时间零领域展开', f: false, skins: [['LZ-139', '无间行者'], ['LZ-140', '御神裁官'], ['LZ-141', '解构协议']] },
    赫尔佐格: { sig: 'Osho', quote: '梆声响起之时', f: false, skins: [['LZ-142', '幕后之人']] },
    路鸣泽: { sig: 'Mingze', quote: '哥哥，要交换吗', f: false, skins: [['LZ-143', '王之权座'], ['LZ-144', '以西结书'], ['LZ-145', '创世记'], ['LZ-146', '愚戏之冕'], ['LZ-147', '愚戏天使'], ['LZ-148', '极昼启明'], ['LZ-149', '灵筵仙厨'], ['LZ-150', '行政总厨']] },
    诺顿: { sig: 'Norton', quote: '凡王之血，必以剑终', f: false, skins: [['LZ-151', '澜渊祭火'], ['LZ-152', '上玉山'], ['LZ-153', '九铸龙章']] },
    康斯坦丁: { sig: 'Constantine', quote: '哥哥，火要燃起来了', f: false, skins: [['LZ-154', '春山一梦'], ['LZ-155', '所罗门易砂'], ['LZ-156', '揽明月'], ['LZ-157', '澄风秋日']] },
    芬里厄: { sig: 'Fenrir', quote: '姐姐，薯片吃光啦', f: false, skins: [['LZ-158', '撼地者'], ['LZ-159', '千佛守御'], ['LZ-160', '开山宗师']] },
    塞尔玛: { sig: 'Selma', quote: '外勤支援就位', f: true, skins: [['LZ-161', '标准立绘']] },
    万博倩: { sig: 'Wan', quote: '铜柱铭文解析中', f: true, skins: [['LZ-162', '标准立绘']] },
    奇兰: { sig: 'Qilan', quote: '新生联谊会集结', f: false, skins: [['LZ-163', '标准立绘']] },
    雷蒙德: { sig: 'Raymond', quote: '声呐频率锁定', f: false, skins: [['LZ-164', '标准立绘']] },
    高幂: { sig: 'Gaomi', quote: '外勤侦察汇报', f: false, skins: [['LZ-165', '标准立绘']] },
  });

  const CHAR_GROUP_ALIAS = Object.freeze({
    绘梨衣: '上杉绘梨衣',
    陈墨瞳: '诺诺',
    '恺撒·加图索': '恺撒',
    凯撒: '恺撒',
    耶梦加德: '耶梦加得',
    雷娜塔: '零',
    蕾娜塔: '零',
    麻衣: '酒德麻衣',
    亚纪: '酒德亚纪',
    樱: '矢吹樱',
    '诺玛·劳恩斯': '诺玛',
    '诺玛 EVA': '诺玛EVA',
    EVA: '诺玛EVA',
    Eva: '诺玛EVA',
    '希尔伯特·让·昂热': '昂热',
    '芬格尔·冯·弗林斯': '芬格尔',
    弗拉梅尔: '守夜人',
    '尼古拉斯·弗拉梅尔': '守夜人',
    副校长: '守夜人',
    曼因: '曼施坦因',
    '卡尔·德·曼施坦因': '曼施坦因',
    '冯·施耐德': '施耐德',
    '曼斯·龙德施泰特': '曼斯',
    '帕西·加图索': '帕西',
    王将: '赫尔佐格',
    零号: '路鸣泽',
  });

  // 反向索引：任何真名/表层别名 -> DUAL_ACTORS 标准 ID
  const DUAL_LOOKUP = new Map();
  for (const [id, info] of Object.entries(DUAL_ACTORS)) {
    DUAL_LOOKUP.set(id, id);
    if (info.surface) DUAL_LOOKUP.set(info.surface, id);
    for (const a of info.surfaceAliases || []) DUAL_LOOKUP.set(a, id);
    for (const t of info.trueNames || []) DUAL_LOOKUP.set(t, id);
  }

  function findActorInStat(stat, rawName, dualId) {
    if (!isObj(stat)) return { key: '', actor: null };
    const pools = [stat.人物, stat.人物归档];
    const candidates = [rawName, dualId].filter(Boolean);
    for (const pool of pools) {
      if (!isObj(pool)) continue;
      for (const c of candidates) {
        if (own(pool, c) && isObj(pool[c])) return { key: c, actor: pool[c] };
      }
      for (const [k, a] of Object.entries(pool)) {
        if (!isObj(a)) continue;
        if (
          candidates.includes(a.原作ID) ||
          candidates.includes(a.姓名) ||
          candidates.includes(a.表层姓名)
        ) {
          return { key: k, actor: a };
        }
      }
    }
    return { key: '', actor: null };
  }

  // 8. 双重真身防剧透显示名解析（铁律：未揭晓且 知情者 不含主角时永走表层，绝不受 设置.沉浸遮罩 影响！）
  function resolveAntiSpoilerName(stat, rawName, opts = {}) {
    const raw = cleanStr(rawName);
    if (!raw) return '';
    const dualId = DUAL_LOOKUP.get(raw) || '';
    const { key, actor } = findActorInStat(stat, raw, dualId);
    const canonId = dualId || cleanStr(actor?.原作ID || key || raw);
    const dualCfg = own(DUAL_ACTORS, canonId) ? DUAL_ACTORS[canonId] : null;
    const isHidden = Boolean(
      dualCfg ||
      actor?.原作档案?.双重真身 ||
      (actor?.表层姓名 && actor.表层姓名 !== (actor.姓名 || key)) ||
      actor?.表层种属 ||
      actor?.表层战力,
    );
    if (!isHidden) {
      return opts.preferCanonical && actor?.姓名 ? actor.姓名 : raw;
    }
    const heroName = cleanStr(stat?.主角?.姓名 || '');
    const heroId = cleanStr(stat?.主角?.原作ID || '');
    const knowers = Array.isArray(actor?.知情者) ? actor.知情者 : [];
    const known = Boolean(
      opts.forceReveal ||
      actor?.揭晓 ||
      knowers.includes('主角') ||
      (heroName && knowers.includes(heroName)) ||
      (heroId && knowers.includes(heroId)) ||
      (heroId && heroId === canonId),
    );
    if (known) {
      return opts.preferCanonical ? (actor?.姓名 || canonId || raw) : raw;
    }
    const vol = cleanStr(stat?.时空?.当前卷 || '');
    const cfgSurface = dualCfg ? (dualCfg.surfaceByVol?.[vol] || dualCfg.surface) : '';
    const actorSurface = cleanStr(actor?.表层姓名 || '');
    // 若表层姓名误写成真名，则回退配置的表层名
    const surface =
      actorSurface && (!dualCfg || !dualCfg.trueNames.includes(actorSurface) || actorSurface === cfgSurface)
        ? actorSurface
        : cfgSurface || actorSurface || actor?.姓名 || raw;
    return surface;
  }

  function escapeRegex(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  // 对整段自由文本应用双重真身防剧透（保护地名如“诺顿馆”）
  function maskAntiSpoilerText(stat, text, opts = {}) {
    let out = String(text ?? '');
    if (!out) return out;
    const replacements = [];
    for (const [id, cfg] of Object.entries(DUAL_ACTORS)) {
      const shown = resolveAntiSpoilerName(stat, id, opts);
      // 若解析后仍为真实主名，说明已揭晓或主角知情，无需遮蔽
      const { actor } = findActorInStat(stat, id, id);
      const heroName = cleanStr(stat?.主角?.姓名 || '');
      const heroId = cleanStr(stat?.主角?.原作ID || '');
      const knowers = Array.isArray(actor?.知情者) ? actor.知情者 : [];
      const known = Boolean(
        opts.forceReveal ||
        actor?.揭晓 ||
        knowers.includes('主角') ||
        (heroName && knowers.includes(heroName)) ||
        (heroId && knowers.includes(heroId)) ||
        (heroId && heroId === id),
      );
      if (known) continue;
      for (const tn of cfg.trueNames || []) {
        if (!tn || tn === shown) continue;
        replacements.push({ trueName: tn, surface: shown, places: cfg.protectedPlaces || [] });
      }
    }
    replacements.sort((a, b) => b.trueName.length - a.trueName.length);
    for (const item of replacements) {
      if (!out.includes(item.trueName)) continue;
      const placeholders = [];
      let work = out;
      for (const pl of item.places) {
        if (pl && work.includes(pl)) {
          const tok = `\uE000LZPL${placeholders.length}\uE001`;
          placeholders.push([tok, pl]);
          work = work.split(pl).join(tok);
        }
      }
      work = work.replace(new RegExp(escapeRegex(item.trueName), 'g'), item.surface);
      for (const [tok, pl] of placeholders) work = work.split(tok).join(pl);
      out = work;
    }
    return out;
  }

  // 9. 世界书分幕正文解析器（兼容 2.0/1.1 `事件N【卡号】｜日期｜标题` 与旧格式 `事件N｜日期｜标题`）
  const ACT_EVENT_HEAD_RE = /^\s*事件\s*(\d+)\s*(?:【([^】]+)】)?\s*[｜|]\s*([^｜|]+?)\s*[｜|]\s*(.+?)\s*$/u;

  function parseWorldbookActText(entryName, rawText) {
    const name = cleanStr(entryName);
    const text = String(rawText ?? '').replace(/\r/g, '');
    const lines = text.split('\n');
    const events = [];
    let cur = null;
    let lastField = '';

    const flush = () => {
      if (!cur) return;
      cur.body = cur.lines.join('\n').trim();
      delete cur.lines;
      events.push(cur);
      cur = null;
      lastField = '';
    };

    for (const line of lines) {
      const hm = ACT_EVENT_HEAD_RE.exec(line);
      if (hm) {
        flush();
        cur = {
          no: Number(hm[1]),
          cardId: (hm[2] || '').trim(),
          date: (hm[3] || '').trim(),
          title: (hm[4] || '').trim(),
          rawHead: line.trim(),
          fields: {},
          lines: [],
        };
        continue;
      }
      if (!cur) continue;
      if (/^\s*<\/?第/.test(line)) continue;
      cur.lines.push(line);
      const fm = /^\s*(时间线索|场景|在场|经过|战力与机制|情绪与关系|结果与伏笔|介入点|备注|摘要)\s*[：:]\s*(.*)$/u.exec(line);
      if (fm) {
        lastField = fm[1];
        cur.fields[lastField] = (cur.fields[lastField] ? cur.fields[lastField] + '\n' : '') + fm[2].trim();
      } else if (lastField && line.trim()) {
        cur.fields[lastField] = (cur.fields[lastField] ? cur.fields[lastField] + '\n' : '') + line.trim();
      }
    }
    flush();

    const headerMatch = /(?:屠龙·)?第?(4A|4B|5A|1[0-2]|[0-9])卷[^\n]*?(?:第(\d+)篇[^\n]*?)?第(\d+)幕/u.exec(name + '\n' + text.slice(0, 240));
    const actId = headerMatch
      ? `${headerMatch[1]}/${String(Number(headerMatch[2])).padStart(2, '0')}/${String(Number(headerMatch[3])).padStart(2, '0')}`
      : '';

    return { entryName: name, actId, events };
  }

  // 10. 异步写回目标一致性守卫（防止切卡 / 切档 / 切 Swipe / 删楼后写脏旧目标）
  function resolveStContext(ctx) {
    if (ctx && typeof ctx.getContext === 'function') {
      try {
        return ctx.getContext() || {};
      } catch (_) {}
    }
    if (isObj(ctx) && (own(ctx, 'chat') || own(ctx, 'chatId') || own(ctx, 'characterId') || own(ctx, 'this_chid'))) {
      return ctx;
    }
    const win = (() => {
      try {
        if (typeof window !== 'undefined' && window.parent && window.parent.document) return window.parent;
      } catch (_) {}
      return typeof window !== 'undefined' ? window : globalThis;
    })();
    try {
      return win?.SillyTavern?.getContext?.() || {};
    } catch (_) {
      return {};
    }
  }

  function captureTarget(ctx) {
    if (isObj(ctx) && own(ctx, 'charId') && own(ctx, 'chatId') && !own(ctx, 'chat')) {
      return {
        charId: String(ctx.charId ?? ''),
        chatId: String(ctx.chatId ?? ''),
        mesId: ctx.mesId != null ? Number(ctx.mesId) : null,
        swipeId: ctx.swipeId != null ? Number(ctx.swipeId) : null,
        at: Date.now(),
      };
    }
    const st = resolveStContext(ctx);
    const chat = Array.isArray(st.chat) ? st.chat : [];
    const charId = String(st.characterId ?? st.this_chid ?? '');
    const chatId = String(st.chatId ?? st.chat_id ?? '');
    let mesId = isObj(ctx) && ctx.mesId != null ? Number(ctx.mesId) : null;
    if (mesId == null) {
      let i = chat.length - 1;
      while (i >= 0 && (chat[i]?.is_user || chat[i]?.is_system)) i -= 1;
      mesId = i;
    }
    const msg = mesId >= 0 && mesId < chat.length ? chat[mesId] : null;
    const swipeId =
      isObj(ctx) && ctx.swipeId != null
        ? Number(ctx.swipeId)
        : msg
          ? Number(msg.swipe_id ?? 0)
          : 0;
    return { charId, chatId, mesId, swipeId, at: Date.now() };
  }

  function assertSameTarget(snap, ctx, opts = {}) {
    if (!isObj(snap)) return false;
    const now = captureTarget(ctx);
    const level = opts.level || 'message'; // 'char' | 'chat' | 'message'
    if (snap.charId !== '' && now.charId !== '' && snap.charId !== now.charId) return false;
    if (snap.charId !== now.charId && (snap.charId !== '' || now.charId !== '')) return false;
    if (level === 'char') return true;
    if (snap.chatId !== now.chatId) return false;
    if (level === 'chat') return true;
    if (snap.mesId != null && now.mesId != null && snap.mesId !== now.mesId) return false;
    if (snap.swipeId != null && now.swipeId != null && snap.swipeId !== now.swipeId) return false;
    return true;
  }

  // 11. 主窗口统一超时互斥锁（W.__LZ_LOCK__，彻底避免多模块竞态与异常永锁）
  function getLockRegistry(win) {
    const host = (() => {
      try {
        if (win && win.parent && win.parent !== win && win.parent.document) return win.parent;
      } catch (_) {}
      return win || (typeof window !== 'undefined' ? window : globalThis);
    })();
    if (!host.__LZ_LOCK__ || typeof host.__LZ_LOCK__ !== 'object') {
      host.__LZ_LOCK__ = Object.create(null);
    }
    return host.__LZ_LOCK__;
  }

  function isLzLocked(win, scope) {
    const reg = getLockRegistry(win);
    const entry = reg[scope];
    if (!entry) return false;
    if (Date.now() >= entry.expiresAt) {
      delete reg[scope];
      return false;
    }
    return true;
  }

  function releaseLzLock(win, scope, token) {
    const reg = getLockRegistry(win);
    const entry = reg[scope];
    if (entry && (!token || entry.token === token)) {
      delete reg[scope];
      return true;
    }
    return false;
  }

  async function withLzLock(win, scope, fn, timeoutMs = 25000, opts = {}) {
    const key = cleanStr(scope) || 'default';
    const ttl = Math.max(1000, Number(timeoutMs) || 25000);
    const reg = getLockRegistry(win);
    const now = Date.now();
    const existing = reg[key];

    if (existing && now < existing.expiresAt) {
      if (opts.nonBlocking) {
        const err = new Error(`操作互斥锁「${key}」正被占用`);
        err.code = 'LZ_LOCK_BUSY';
        throw err;
      }
      const waitMs = Math.min(ttl, Math.max(50, existing.expiresAt - now));
      await new Promise((resolve) => {
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          clearTimeout(timer);
          resolve();
        };
        const timer = setTimeout(finish, waitMs);
        if (existing.done && typeof existing.done.then === 'function') {
          existing.done.then(finish, finish);
        }
      });
    }

    // 超时后强制回收僵尸锁
    if (reg[key] && Date.now() >= reg[key].expiresAt) {
      delete reg[key];
    } else if (reg[key] && opts.nonBlocking) {
      const err = new Error(`操作互斥锁「${key}」等待超时`);
      err.code = 'LZ_LOCK_BUSY';
      throw err;
    }

    let resolveDone;
    const donePromise = new Promise((r) => {
      resolveDone = r;
    });
    const token = `${key}:${Date.now()}:${Math.random().toString(36).slice(2, 8)}`;
    reg[key] = {
      token,
      since: Date.now(),
      expiresAt: Date.now() + ttl,
      done: donePromise,
      touch(extraMs) {
        if (reg[key] && reg[key].token === token) {
          reg[key].expiresAt = Date.now() + Math.max(1000, Number(extraMs) || ttl);
        }
      },
    };
    const lockHandle = reg[key];
    try {
      return await fn(lockHandle);
    } finally {
      if (reg[key] && reg[key].token === token) {
        delete reg[key];
      }
      resolveDone();
    }
  }

  return Object.freeze({
    VERSION,
    MAJOR,
    EIGHT_CHAPTERS,
    CHAPTER_MAP,
    CHAPTER_ALIAS,
    normalizeChapterId,
    VECTOR_6D,
    VECTOR_6D_ALIAS,
    normalizeVector6d,
    WEAPON_QUALITIES,
    WEAPON_QUALITY_ALIAS,
    normalizeWeaponQuality,
    LUCK_CATEGORIES,
    LUCK_CATEGORY_ALIAS,
    normalizeLuckCategory,
    SPELL_BOOK,
    DUAL_ACTORS,
    SKIN_GROUPS,
    CHAR_GROUP_ALIAS,
    resolveAntiSpoilerName,
    maskAntiSpoilerText,
    parseWorldbookActText,
    captureTarget,
    assertSameTarget,
    withLzLock,
    isLzLocked,
    releaseLzLock,
  });
});
/* 龙族Prime · 剧情窗口纯函数规则引擎（03 龙族剧情窗口 & 07 龙族天机 共用 · ADR-0010）
 * 零 DOM 依赖，可在 Node 测试与浏览器双端直接运行：
 *   1. 七卷 29 篇 131 幕索引（0, 1, 2, 3, 4A, 5A, 4B），条目名与《剧情总结》<篇名·第X幕 幕名> 100% 一一对应；
 *   2. 卷三双正典分支防火墙：当 时空.当前卷 === '3' 且 时空.正典分支 === '共享' 时，跨卷预开在卷三最末幕（3/04/09）硬截断，
 *      绝不同时预开 4A（奥丁之渊）或 4B（世界的重启）任何幕与剧情篇章索引；一旦锁定 旧版线 则 3→4A→5A 顺畅贯通，锁定 重启线 则 3→4B 贯通；
 *   3. 四级定锚优先级：原作指导.手动锁幕 → 原作指导.定位(幕ID / 当前篇+幕 / 游标卡号) → 时空.日期 → 最新 AI 回复 <story> → null（不动世界书）；
 *   4. 独立常驻同步计划（不受“自动切幕”开关影响）：
 *      - 分卷人物：卷<V>人物总览（仅开当前卷）+ <姓名>·卷<V>（132 位角色全员开放，每人仅开就近匹配的 1 条，优先小于等于当前卷）；
 *      - 四池世界观：世界观·通用（常开）、世界观·卷<V>·总纲（仅当前卷）、前史/现代/旧版线/重启线按卷与分支严密互斥，且当前所在地命中的地区条目临时升为 constant 蓝灯；
 *      - 叙事核心与金手指：仅开当前激活的 叙事核心·<名称>·* 与 金手指·<名称>·*（含 [mvu_update] 前缀条目），其余全部关闭。
 */
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = factory();
  } else {
    const api = factory();
    if (root) root.LZWindowRules = api;
  }
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  const VOLUMES = Object.freeze(["0","1","2","3","4","5","6","7","8","9","10","11","12"]);
  const VOL_TITLE = Object.freeze({"0":"前传旧史（哀悼之翼 · 冰海王座）","1":"卡塞尔之门","2":"东行磨刀","3":"雨落狂流与流金之夜","4":"卡梅尔小镇与永固化风暴","5":"弃族之瞳与明珠塔","6":"青铜城、入侵夜与白帝城","7":"芝加哥风云与校长弹劾","8":"北京地铁尼伯龙根与螺旋的血恨","9":"马尔代夫与亚特兰提斯试验岛","10":"日本时局、暗杀风暴与台场战役","11":"岩流、海洋之王与东京事变","12":"东京围城、高天原净土与王从天降"});
  const INDEX_ENTRY = Object.freeze({"0":"哀悼之翼·时间线总表","1":"卷1 卡塞尔之门·时间线总表","2":"卷2 东行磨刀·时间线总表","3":"卷3 雨落狂流与流金之夜·时间线总表","4":"卷4 卡梅尔小镇与永固化风暴·时间线总表","5":"卷5 弃族之瞳与明珠塔·时间线总表","6":"卷6 青铜城、入侵夜与白帝城·时间线总表","7":"卷7 芝加哥风云与校长弹劾·时间线总表","8":"卷8 北京地铁尼伯龙根与螺旋的血恨·时间线总表","9":"卷9 马尔代夫与亚特兰提斯试验岛·时间线总表","10":"卷10 日本时局、暗杀风暴与台场战役·时间线总表","11":"卷11 岩流、海洋之王与东京事变·时间线总表","12":"卷12 东京围城、高天原净土与王从天降·时间线总表"});
  const WINDOW_MAX = 4;
  const DEFAULT_WINDOW_N = 1;
  const MYTH_DATE_KEY = -9999999999;

  const CN_DIGITS = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
  const CN_MAP = { 零: 0, 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };

  function toCnOrdinal(num) {
    const n = Math.trunc(Number(num) || 0);
    if (n <= 0) return '零';
    if (n <= 9) return CN_DIGITS[n];
    if (n === 10) return '十';
    if (n < 20) return '十' + CN_DIGITS[n % 10];
    if (n < 100) {
      const tens = Math.floor(n / 10);
      const rem = n % 10;
      return CN_DIGITS[tens] + '十' + (rem ? CN_DIGITS[rem] : '');
    }
    return String(n);
  }

  function parseCnOrdinal(str) {
    const s = String(str == null ? '' : str)
      .trim()
      .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0));
    if (/^\d+$/.test(s)) return Number(s);
    let total = 0;
    let cur = 0;
    for (const ch of s) {
      if (Object.prototype.hasOwnProperty.call(CN_MAP, ch)) {
        cur = CN_MAP[ch];
      } else if (ch === '十') {
        total += (cur || 1) * 10;
        cur = 0;
      } else if (ch === '百') {
        total += (cur || 1) * 100;
        cur = 0;
      } else {
        return null;
      }
    }
    return total + cur;
  }

  // 解析公历 YYYY-MM-DD / 公元前XXXX年MM月DD日 / 神话纪元 为可比较整数键
  function parseDragonDateKey(raw) {
    if (typeof raw === 'number' && Number.isFinite(raw)) return Math.trunc(raw);
    const s = String(raw == null ? '' : raw).normalize('NFKC').trim();
    if (!s) return null;
    if (s.includes('神话纪元')) return MYTH_DATE_KEY;
    const m = s.match(/^(公元前|-|公元)?\s*(\d{1,4})\s*[年/.-]\s*(\d{1,2})\s*[月/.-]\s*(\d{1,2})\s*日?$/u);
    if (!m) return null;
    const neg = m[1] === '-' || m[1] === '公元前';
    const y = parseInt(m[2], 10);
    const mo = Math.min(12, Math.max(1, parseInt(m[3], 10) || 1));
    const d = Math.min(31, Math.max(1, parseInt(m[4], 10) || 1));
    if (!Number.isFinite(y)) return null;
    return (neg ? -y : y) * 10000 + mo * 100 + d;
  }

  function fmtDragonDateKey(key) {
    if (typeof key !== 'number' || !Number.isFinite(key)) return '';
    if (key <= MYTH_DATE_KEY + 1000) return '神话纪元';
    const neg = key < 0;
    let absVal = Math.abs(Math.trunc(key));
    if (neg) {
      // 例如 -12 * 10000 + 220 = -119780
      let y = Math.floor( key / 10000 );
      let rem = key - y * 10000;
      if (rem < 0) rem += 10000;
      const m = Math.max(1, Math.min(12, Math.floor(rem / 100) || 1));
      const d = Math.max(1, Math.min(31, (rem % 100) || 1));
      return `公元前${Math.abs(y)}年${String(m).padStart(2, '0')}月${String(d).padStart(2, '0')}日`;
    }
    const y = Math.floor(absVal / 10000);
    const m = Math.max(1, Math.min(12, Math.floor((absVal % 10000) / 100) || 1));
    const d = Math.max(1, Math.min(31, (absVal % 100) || 1));
    return `公元${y}年${String(m).padStart(2, '0')}月${String(d).padStart(2, '0')}日`;
  }

  // 从 构建.cjs 的 db ({ stages, events }) 生成紧凑且可逆的 ACT_INDEX
  function buildActIndexFromDb(db) {
    const stages = (db && db.stages) || {};
    const events = Array.isArray(db && db.events) ? db.events : [];
    const evByAct = new Map();
    for (const ev of events) {
      // [卡号, 幕ID, 开始日, 结束日, 轮回段, 时层, 标题, 候选地点]
      const actId = String(ev[1] || '');
      if (!evByAct.has(actId)) evByAct.set(actId, []);
      evByAct.get(actId).push(ev);
    }

    const volBuckets = new Map(VOLUMES.map((v) => [v, []]));
    for (const actId of Object.keys(stages)) {
      const [vol, arcNoStr, actNoStr] = actId.split('/');
      if (!volBuckets.has(vol)) continue;
      const [arcName = '', actTitle = ''] = stages[actId] || [];
      const arcNo = parseInt(arcNoStr, 10) || 1;
      const actNo = parseInt(actNoStr, 10) || 1;
      const cnOrd = toCnOrdinal(actNo);
      const entryName = `${arcName}·第${cnOrd}幕 ${actTitle}`;
      const shortPair = `${arcName}·${actTitle}`;
      const actEvs = evByAct.get(actId) || [];
      let startKey = null;
      let endKey = null;
      let startIso = '';
      let endIso = '';
      const compactEvs = actEvs.map((e, idx) => {
        const sk = parseDragonDateKey(e[2]);
        const ek = parseDragonDateKey(e[3]) ?? sk;
        if (sk != null && (startKey == null || sk < startKey)) {
          startKey = sk;
          startIso = e[2];
        }
        if (ek != null && (endKey == null || ek > endKey)) {
          endKey = ek;
          endIso = e[3] || e[2];
        }
        return [e[0], sk ?? 0, ek ?? sk ?? 0, e[6], e[2], e[4], e[5]];
      });
      volBuckets.get(vol).push({
        幕ID: actId,
        名: entryName,
        短名: shortPair,
        篇: arcName,
        篇号: arcNo,
        幕号: actNo,
        幕题: actTitle,
        卷: vol,
        起: startKey ?? 0,
        止: endKey ?? startKey ?? 0,
        起日: startIso,
        止日: endIso,
        事: compactEvs,
      });
    }

    const vols = VOLUMES.map((v) => {
      const acts = volBuckets
        .get(v)
        .sort((a, b) => a.篇号 - b.篇号 || a.幕号 - b.幕号);
      acts.forEach((a, idx) => {
        a.序 = idx;
      });
      return {
        名: v,
        标题: VOL_TITLE[v] || v,
        幕: acts,
      };
    });

    return { 卷: vols };
  }

  function normBranch(vol, rawBranch) {
    const v = String(vol || '');
    if (v === '4A' || v === '5A') return '旧版线';
    if (v === '4B') return '重启线';
    const b = String(rawBranch || '').trim();
    if (b === '旧版线' || b === '4A' || b === '5A' || b === 'A') return '旧版线';
    if (b === '重启线' || b === '4B' || b === 'B') return '重启线';
    return '共享';
  }

  // 卷三双正典分支防火墙：在卷 3 且正典分支仍为“共享”时，严禁跨卷预开 4A 或 4B！
  function nextVolOf(vol, branchName) {
    const idx = VOLUMES.indexOf(String(vol || ''));
    return idx >= 0 && idx + 1 < VOLUMES.length ? VOLUMES[idx + 1] : null;
  }

  function bookOf(index, vol) {
    const list = (index && Array.isArray(index.卷)) ? index.卷 : [];
    return list.find((x) => x.名 === String(vol)) || null;
  }

  function volActs(index, vol) {
    const b = bookOf(index, vol);
    return b && Array.isArray(b.幕) ? b.幕.slice() : [];
  }

  function orderedActs(index, vol, branchName) {
    const own = volActs(index, vol);
    const nextV = nextVolOf(vol, branchName);
    if (!nextV || !own.length) return own;
    return own.concat(volActs(index, nextV));
  }

  function allActs(index) {
    const out = [];
    for (const v of (index && index.卷) || []) {
      for (const a of v.幕 || []) out.push(a);
    }
    return out;
  }

  const ACT_LABEL_RE = /^(.+?篇)\s*[·｜|]\s*(?:第([零一二两三四五六七八九十百\d０-９]+)幕\s*)?(.*)$/u;

  function splitActLabel(label) {
    const m = String(label || '').trim().match(ACT_LABEL_RE);
    if (!m) return null;
    return {
      篇: m[1].trim(),
      幕号: m[2] ? parseCnOrdinal(m[2]) : null,
      幕题: (m[3] || '').trim(),
    };
  }

  function findAct(index, query, preferredVol = '') {
    const q = String(query == null ? '' : query).trim();
    if (!q) return null;
    const all = allActs(index);
    const pool = preferredVol
      ? all.filter((a) => a.卷 === String(preferredVol)).concat(all.filter((a) => a.卷 !== String(preferredVol)))
      : all;

    // 1. 精确匹配 幕ID / 条目全名 / 篇·幕题
    for (const a of pool) {
      if (a.幕ID === q || a.名 === q || a.短名 === q) return a;
    }

    // 2. 拆解 “篇·第X幕 幕题” 或 “篇·幕题”
    const sp = splitActLabel(q);
    if (sp) {
      if (sp.篇 && sp.幕号 != null) {
        const byNo = pool.find((a) => a.篇 === sp.篇 && a.幕号 === sp.幕号);
        if (byNo) return byNo;
      }
      if (sp.篇 && sp.幕题) {
        const byPair = pool.find((a) => a.篇 === sp.篇 && a.幕题 === sp.幕题);
        if (byPair) return byPair;
      }
      if (sp.幕题) {
        const same = all.filter((a) => a.幕题 === sp.幕题);
        if (same.length === 1) return same[0];
      }
    }

    // 3. 按事件卡号反查所属幕（如 '1-0001-01'）
    if (/^(?:0|[1-9]|1[0-2]|4A|4B|5A)-\d{4}-\d{2}$/u.test(q)) {
      for (const a of pool) {
        if (Array.isArray(a.事) && a.事.some((ev) => ev[0] === q)) return a;
      }
    }

    // 4. 全书唯一幕题匹配
    const byTitle = all.filter((a) => a.幕题 === q);
    if (byTitle.length === 1) return byTitle[0];
    if (preferredVol) {
      const inVol = byTitle.filter((a) => a.卷 === String(preferredVol));
      if (inVol.length === 1) return inVol[0];
    }
    return null;
  }

  function storyAct(index, text, preferredVol = '') {
    const cleaned = String(text == null ? '' : text).replace(/<(?:think|thinking|核心审查|战斗审查)>[\s\S]*?<\/(?:think|thinking|核心审查|战斗审查)>/giu, '');
    const m = cleaned.match(/<story\s*>([^<\n]{1,260})(?:<\/story>|\n|$)/iu);
    if (!m) return null;
    const cols = m[1].split(/[｜|]/u).map((x) => x.trim()).filter(Boolean);
    if (cols.length < 2) return null;
    // 兼容 <story>日期｜篇·第X幕 幕名</story> 与 <story>日期｜时层｜篇·第X幕 幕名</story>
    for (let i = cols.length - 1; i >= 1; i--) {
      const hit = findAct(index, cols[i], preferredVol);
      if (hit) return hit;
    }
    return null;
  }

  function anchorByDate(index, vol, branchName, dateKey) {
    const acts = volActs(index, vol);
    if (!acts.length) return null;
    const inSpan = acts.find((a) => a.起 <= dateKey && dateKey <= a.止);
    if (inSpan) return inSpan;
    let lastStarted = null;
    for (const a of acts) {
      if (a.起 <= dateKey) lastStarted = a;
    }
    return lastStarted || acts[0] || null;
  }

  /**
   * 定位当前锚点幕：
   *   手动锁幕 → 原作指导.定位(幕ID / 当前篇+幕) / 游标卡号 → 时空.日期 → 最新回复 <story> → null
   */
  function locateAnchor(index, stat, storyText) {
    const T = stat && typeof stat.时空 === 'object' ? stat.时空 : null;
    const G = stat && typeof stat.原作指导 === 'object' ? stat.原作指导 : null;
    const curVol = T && VOLUMES.includes(String(T.当前卷)) ? String(T.当前卷) : '';
    const branchName = normBranch(curVol, T && T.正典分支);

    const pin = G && typeof G.手动锁幕 === 'string' ? G.手动锁幕.trim() : '';
    if (pin && pin !== '幕间') {
      const a = findAct(index, pin, curVol);
      if (a) return { 卷: a.卷, 分支: normBranch(a.卷, branchName), 锚点: a, 来自: '锁幕', 锁幕: a.幕ID };
    }

    const loc = G && typeof G.定位 === 'object' ? G.定位 : null;
    if (loc) {
      if (loc.幕ID) {
        const a = findAct(index, loc.幕ID, curVol);
        if (a) return { 卷: curVol || a.卷, 分支: normBranch(curVol || a.卷, branchName), 锚点: a, 来自: '变量', ...(pin ? { 锁幕: pin } : {}) };
      }
      if (loc.当前篇 && loc.当前幕) {
        const a = findAct(index, `${loc.当前篇}·${loc.当前幕}`, curVol);
        if (a) return { 卷: curVol || a.卷, 分支: normBranch(curVol || a.卷, branchName), 锚点: a, 来自: '变量', ...(pin ? { 锁幕: pin } : {}) };
      }
    }

    if (G && typeof G.游标 === 'string' && G.游标.trim()) {
      const a = findAct(index, G.游标.trim(), curVol);
      if (a) return { 卷: curVol || a.卷, 分支: normBranch(curVol || a.卷, branchName), 锚点: a, 来自: '游标' };
    }

    if (curVol && T && typeof T.日期 === 'string' && T.日期.trim()) {
      const dk = parseDragonDateKey(T.日期);
      if (dk != null) {
        const a = anchorByDate(index, curVol, branchName, dk);
        if (a) return { 卷: curVol, 分支: branchName, 锚点: a, 来自: '日期' };
      }
    }

    if (pin === '幕间' && curVol) {
      const acts = volActs(index, curVol);
      if (acts[0]) return { 卷: curVol, 分支: branchName, 锚点: acts[0], 来自: '锁幕', 锁幕: '幕间' };
    }

    const fromStory = storyAct(index, storyText, curVol);
    if (fromStory) {
      return {
        卷: fromStory.卷,
        分支: normBranch(fromStory.卷, branchName),
        锚点: fromStory,
        来自: 'story',
      };
    }

    return null;
  }

  function windowActs(index, vol, branchName, anchorNameOrId, n = DEFAULT_WINDOW_N) {
    const list = orderedActs(index, vol, branchName);
    const i = list.findIndex((a) => a.名 === anchorNameOrId || a.幕ID === anchorNameOrId);
    if (i < 0) return [];
    const span = Math.max(0, Math.min(WINDOW_MAX, Math.trunc(Number(n) || 0)));
    return list.slice(i, i + 1 + span);
  }

  function indexEntries(vol, branchName) {
    const v = String(vol || '');
    const nextV = nextVolOf(v, branchName);
    return [INDEX_ENTRY[v], nextV ? INDEX_ENTRY[nextV] : null].filter(Boolean);
  }

  function planWindow(index, stat, storyText, n = DEFAULT_WINDOW_N) {
    const at = locateAnchor(index, stat, storyText);
    if (!at) return null;
    const acts = windowActs(index, at.卷, at.分支, at.锚点.幕ID, n);
    return {
      ...at,
      幕对象: acts,
      幕: acts.map((a) => a.名),
      索引: indexEntries(at.卷, at.分支),
    };
  }

  function toExcludedSet(excludedNames) {
    if (!excludedNames) return null;
    if (excludedNames instanceof Set) return excludedNames.size ? excludedNames : null;
    if (Array.isArray(excludedNames) && excludedNames.length) return new Set(excludedNames);
    return null;
  }

  function windowPlan(index, entries, plan, excludedNames = null) {
    const excluded = toExcludedSet(excludedNames);
    const actNameSet = new Set(allActs(index).map((a) => a.名));
    const idxNameSet = new Set(Object.values(INDEX_ENTRY));
    const wantActs = new Set((plan && plan.幕) || []);
    const wantIdx = new Set((plan && plan.索引) || []);
    const present = new Set();
    const 改动 = [];
    for (const e of entries || []) {
      const name = e && (e.name ?? e.comment);
      let on;
      if (actNameSet.has(name)) {
        on = wantActs.has(name);
        if (on) present.add(name);
      } else if (idxNameSet.has(name)) {
        on = wantIdx.has(name);
      } else {
        continue;
      }
      if (on && excluded && excluded.has(name)) on = false;
      if (Boolean(e.enabled) !== on) 改动.push({ uid: e.uid, name, enabled: on });
    }
    return {
      改动,
      缺幕: ((plan && plan.幕) || []).filter((n) => !present.has(n)),
      开着: ((plan && plan.幕) || []).filter((n) => present.has(n) && !(excluded && excluded.has(n))),
    };
  }

  // ── 分卷人物与人物总览：人物总览仅开当前卷；132 位角色绿灯人设全员每人仅开最就近的 1 条（优先本卷，其次小于本卷的最近卷，再次向后最近卷） ──
  const PERSON_OVERVIEW_RE = /^卷(0|[1-9]|1[0-2])人物总览$/u;
  const PERSON_ENTRY_RE = /^(.+)·卷(0|[1-9]|1[0-2])$/u;
  const VOL_RANK = Object.freeze({ '0': 0, '1': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9, '10': 10, '11': 11, '12': 12 });

  function parsePersonEntry(name) {
    const s = String(name || '');
    const ov = s.match(PERSON_OVERVIEW_RE);
    if (ov) return { kind: 'overview', vol: ov[1], charId: null };
    const pe = s.match(PERSON_ENTRY_RE);
    if (pe) return { kind: 'persona', charId: pe[1], vol: pe[2] };
    return null;
  }

  function personVolOf(name) {
    const p = parsePersonEntry(name);
    return p ? p.vol : null;
  }

  function allowedVolsForBranch(branchName) {
    return ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
  }

  // 2.0.0: 与 龙族ZOD selectCanonVolume 完全同构的严格分支隔离选卷器（绝不跨 4A/5A <-> 4B，共享绝不偷读单线独占 4A/5A/4B）
  function pickNearestPersonVol(availVols, curVol, branchName) {
    const v = String(curVol || '');
    const b = normBranch(v, branchName);
    const allowed = allowedVolsForBranch(b);
    const allAvail = new Set((availVols || []).map(String).filter((x) => VOLUMES.includes(x)));
    if (!allAvail.size) return null;
    const set = new Set([...allAvail].filter((x) => allowed.includes(x)));
    if (set.has(v)) return v;
    if (v === '0') {
      return set.has('0') ? '0' : null;
    }
    const idx = allowed.indexOf(v);
    if (idx >= 1) {
      // 1. 优先本分支内小于等于当前卷的最近现代卷
      for (let i = idx - 1; i >= 1; i -= 1) {
        if (set.has(allowed[i])) return allowed[i];
      }
      // 2. 严禁向未来卷提前剧透（卷1绝不预开卷4/卷6角色分片）
    } else {
      for (let i = 1; i < allowed.length; i += 1) {
        if (set.has(allowed[i])) return allowed[i];
      }
    }
    // 3. 回退全线共享的前史卷 0
    if (set.has('0')) return '0';
    // 4. 共享分支下，仅当某角色同时在旧版线(4A/5A)与重启线(4B)双线均存在（非分支独占）时，允许取其最早双线共通档（与 龙族ZOD selectCanonVolume 严格对齐）
    if (b === '共享' && (allAvail.has('4A') || allAvail.has('5A')) && allAvail.has('4B')) {
      return allAvail.has('4A') ? '4A' : '5A';
    }
    return null;
  }

  function effectiveVol(stat, plan) {
    const sv = stat && stat.时空 && String(stat.时空.当前卷 || '');
    if (VOLUMES.includes(sv)) return sv;
    if (plan && VOLUMES.includes(String(plan.卷))) return String(plan.卷);
    return null;
  }

  function personPlan(entries, vol, branchName, excludedNames = null) {
    const excluded = toExcludedSet(excludedNames);
    const 改动 = [];
    let 开着 = 0;
    const v = String(vol || '');
    if (!VOLUMES.includes(v)) return { 改动, 开着 };
    const list = Array.isArray(entries) ? entries : [];
    const availByChar = new Map();
    for (const e of list) {
      const info = parsePersonEntry(e && (e.name ?? e.comment));
      if (!info || info.kind !== 'persona') continue;
      if (!availByChar.has(info.charId)) availByChar.set(info.charId, []);
      availByChar.get(info.charId).push(info.vol);
    }
    const chosenVolByChar = new Map();
    for (const [cid, vols] of availByChar.entries()) {
      chosenVolByChar.set(cid, pickNearestPersonVol(vols, v, branchName));
    }
    for (const e of list) {
      const nm = e && (e.name ?? e.comment);
      const info = parsePersonEntry(nm);
      if (!info) continue;
      let on = info.kind === 'overview' ? info.vol === v : chosenVolByChar.get(info.charId) === info.vol;
      if (on && excluded && excluded.has(nm)) on = false;
      if (on) 开着 += 1;
      if (Boolean(e.enabled) !== on) 改动.push({ uid: e.uid, name: nm, enabled: on });
    }
    return { 改动, 开着 };
  }

  // ── 世界观四池调度 + 所在地命中地区条目临时升为 constant 蓝灯（含同名地标消歧） ──
  const WORLD_GENERAL = '世界观·通用';
  const WORLD_VOL_RE = /^世界观·卷(0|[1-9]|1[0-2])·总纲$/u;
  const WORLD_POOL_RE = /^世界观·(前史|现代|旧版线|重启线)·([^·\r\n]+)$/u;

  function worldIsRegion(entry) {
    const content = String((entry && entry.content) || '');
    return /^方位[：:]/mu.test(content);
  }

  function worldKeys(entry) {
    const keys =
      entry && entry.strategy && Array.isArray(entry.strategy.keys)
        ? entry.strategy.keys
        : Array.isArray(entry && entry.key)
          ? entry.key
          : [];
    return keys.map((k) => String(k || '').trim()).filter(Boolean);
  }

  function extractPlaceContext(stat) {
    if (!stat || typeof stat !== 'object') return '';
    const direct = String(stat.时空?.地点 || '').trim();
    const pathArr = Array.isArray(stat.地图?.当前位置?.路径) ? stat.地图.当前位置.路径.join('·') : '';
    const idStr = String(stat.地图?.当前位置?.地点ID || '').trim();
    return [direct, pathArr, idStr].filter(Boolean).join(' · ');
  }

  // 2.0.0: 复用 地图.js 同构消歧逻辑，严防“海底高天原”同时升起夜总会与海底城、“西伯利亚废城”同时升起两处西伯利亚地区
  function regionMatchesPlace(entryName, keys, placeStr) {
    if (!placeStr) return false;
    const nm = String(entryName || '');
    const at = String(placeStr);
    // 1. 高天原同名地标消歧（夜总会 vs 海底古城 / 陆上幻象 / 太古龙廷）
    if (at.includes('高天原')) {
      const isUnderwater = /海床|深海|海底|古城|水下|遗迹|残骸|太平洋|列宁号|上古|太古|幻象|皇道/u.test(at);
      const isNightclub = /夜总会|歌舞伎町|新宿|牛郎|四楼|大海厅|俱乐部|酒吧/u.test(at);
      if (isUnderwater && !isNightclub && /夜总会|新宿|歌舞伎町/u.test(nm)) return false;
      if (isNightclub && !isUnderwater && /海底|古城|太古龙廷|须弥座/u.test(nm)) return false;
    }
    // 2. 西伯利亚多据点消歧（黑天鹅港 vs 零二三号城 vs 避风港）
    if (/西伯利亚|023|零二三|黑天鹅|避风港/u.test(at)) {
      const is023 = /023|零二三|废城|聚变/u.test(at);
      const isBlackSwan = /黑天鹅/u.test(at);
      const isHaven = /避风港|圣所|水银池|九龙柱/u.test(at);
      if (is023 && !isBlackSwan && /黑天鹅/u.test(nm)) return false;
      if (is023 && !isHaven && /避风港/u.test(nm)) return false;
      if (isBlackSwan && !is023 && /零二三|023/u.test(nm)) return false;
      if (isBlackSwan && !isHaven && /避风港/u.test(nm)) return false;
      if (isHaven && !is023 && /零二三|023/u.test(nm)) return false;
      if (isHaven && !isBlackSwan && /黑天鹅/u.test(nm)) return false;
    }
    return keys.some((k) => {
      if (!k || !at.includes(k)) return false;
      // 裸词“高天原”仅在未出现海底/太古限定词时才可触发夜总会，未出现夜总会限定词时才可触发海底城
      if (k === '高天原') {
        if (/夜总会|新宿|歌舞伎町/u.test(nm) && /海床|深海|海底|古城|水下|遗迹|残骸|太平洋|上古|太古/u.test(at)) return false;
        if (/海底|古城|太古龙廷/u.test(nm) && /夜总会|歌舞伎町|新宿|牛郎|四楼|俱乐部/u.test(at)) return false;
      }
      if (k === '西伯利亚' && /023|零二三|废城|聚变|黑天鹅|避风港/u.test(at)) return false;
      return true;
    });
  }

  
  const TULONG_SECRET_GATES = Object.freeze([
    {
      name: '屠龙体系·十二作福音灵构赦免苦弱（完整原版）',
      minVol: 6,
      alwaysKnowers: ['皇帝', '幕后皇帝'],
      volKnowers: ['叶列娜', '罗曼诺夫·叶列娜', '林年'],
      explicitRe: /十二作福音|十二福音|灵构赦免苦弱|赦免苦弱|寄生脑膜|浓雾血液|司米德活肤|链金心脏|熔瞳|冶胃|孢子系统|月计划|十二作|福音/u,
    },
    {
      name: '屠龙体系·太古权现与超级混血种',
      minVol: 9,
      alwaysKnowers: ['皇帝', '幕后皇帝'],
      volKnowers: ['叶列娜', '林年', '林弦', '昂热'],
      explicitRe: /太古权现|超级龙王狩|狩龙王|龙王狩|亚伊尔|血统坍缩|超级混血种/u,
    },
    {
      name: '屠龙体系·黑天鹅港、蝴蝶计划与Utero计划',
      minVol: 8,
      alwaysKnowers: ['皇帝', '幕后皇帝', '零号', '路鸣泽', '赫尔佐格', '玛特维娅'],
      volKnowers: ['叶列娜', '林年', '昂热', '王将'],
      explicitRe: /蝴蝶计划|Utero计划|红皮书计划|42号地堡|所罗门圣殿会|玛特维娅/iu,
    },
    {
      name: '屠龙体系·切尔诺贝利监狱（十狱）与四色分区',
      minVol: 5,
      alwaysKnowers: ['皇帝', '幕后皇帝', '昂热', '副校长'],
      volKnowers: ['林年', '曼蒂', '曼蒂·冈萨雷斯'],
      explicitRe: /切尔诺贝利监狱|切尔诺贝利十狱|十狱|灰髓质|A5237/u,
    },
  ]);

  function extractPresentActors(stat) {
    const names = new Set();
    if (!stat || typeof stat !== 'object') return names;
    if (stat.主角 && stat.主角.姓名) names.add(String(stat.主角.姓名).trim());
    const people = stat.人物 && typeof stat.人物 === 'object' ? stat.人物 : {};
    for (const [k, v] of Object.entries(people)) {
      if (!v || typeof v !== 'object') continue;
      if (v.在场 === true || (v.状态 && v.状态.在场 === true)) {
        names.add(String(k).trim());
        if (v.姓名) names.add(String(v.姓名).trim());
        if (v.原作ID) names.add(String(v.原作ID).trim());
      }
    }
    return names;
  }

  function secretLorePlan(entries, stat, vol, userMsg = '', excludedNames = null) {
    const excluded = toExcludedSet(excludedNames);
    const 改动 = [];
    let 放行 = 0;
    let 屏蔽 = 0;
    const vNum = Number(vol || 1) || 1;
    const present = extractPresentActors(stat);
    const uText = String(userMsg || '');
    const gateByName = new Map(TULONG_SECRET_GATES.map((g) => [g.name, g]));

    for (const e of entries || []) {
      const nm = String((e && (e.name ?? e.comment)) || '');
      const gate = gateByName.get(nm);
      if (!gate) continue;
      // Strict exact actor match (prevents substring exploit like protagonist named "皇帝的儿子")
      const hasAlways = gate.alwaysKnowers.some((kn) => present.has(kn));
      const hasVolKnower = vNum >= gate.minVol && gate.volKnowers.some((kn) => present.has(kn));
      // For 林年 specifically on Gospel, require vNum >= 7 (Vol 7 awakening)
      const isLinNianOnlyGospel =
        gate.name === '屠龙体系·十二作福音灵构赦免苦弱（完整原版）' &&
        vNum === 6 &&
        !present.has('叶列娜') &&
        !present.has('罗曼诺夫·叶列娜');
      const explicitHit = uText !== '' && gate.explicitRe.test(uText);
      let on = hasAlways || (hasVolKnower && !isLinNianOnlyGospel) || explicitHit;
      if (on && excluded && excluded.has(nm)) on = false;
      if (on) 放行 += 1;
      else 屏蔽 += 1;
      if (Boolean(e.enabled) !== on) 改动.push({ uid: e.uid, name: nm, enabled: on });
    }
    return { 改动, 放行, 屏蔽 };
  }

  function worldPlan(entries, vol, branchName, placeStr, excludedNames = null) {
    const excluded = toExcludedSet(excludedNames);
    const 改动 = [];
    const 常驻 = [];
    let 开着 = 0;
    const v = String(vol || '');
    if (!VOLUMES.includes(v)) return { 改动, 开着, 常驻 };
    const b = normBranch(v, branchName);
    const at = String(placeStr == null ? '' : placeStr).trim();

    for (const e of entries || []) {
      const nm = String((e && (e.name ?? e.comment)) || '');
      let on = null;
      let isPoolItem = false;

      if (nm === WORLD_GENERAL) {
        on = true;
      } else {
        const vm = nm.match(WORLD_VOL_RE);
        if (vm) {
          on = vm[1] === v;
        } else {
          const pm = nm.match(WORLD_POOL_RE);
          if (pm) {
            isPoolItem = true;
            const pool = pm[1];
            if (pool === '前史') on = v === '0';
            else if (pool === '现代') on = v !== '0';
            else if (pool === '旧版线') on = b === '旧版线';
            else if (pool === '重启线') on = b === '重启线';
          }
        }
      }

      if (on === null) continue;
      if (on && excluded && excluded.has(nm)) on = false;

      let nextType = null;
      const curType = e.strategy ? e.strategy.type : e.constant != null ? (e.constant ? 'constant' : 'selective') : null;
      if (isPoolItem && (curType === 'constant' || curType === 'selective')) {
        const here = on && at !== '' && worldIsRegion(e) && regionMatchesPlace(nm, worldKeys(e), at);
        const wantType = here ? 'constant' : 'selective';
        if (here) 常驻.push(nm);
        if (curType !== wantType) nextType = wantType;
      }

      if (on) 开着 += 1;
      if (Boolean(e.enabled) !== on || nextType) {
        改动.push(nextType ? { uid: e.uid, name: nm, enabled: on, type: nextType } : { uid: e.uid, name: nm, enabled: on });
      }
    }
    return { 改动, 开着, 常驻 };
  }

  // ── 叙事核心与金手指世界书条目互斥开关（兼容官方 前尘回响·唯君忘川 / 前尘回响 与全部工坊扩展） ──
  function canonicalCoreId(raw) {
    const s = String(raw == null ? '' : raw).trim();
    if (!s || s === '无' || s === '无核心') return '';
    if (s === '前尘回响') return '前尘回响·唯君忘川';
    return s;
  }

  function canonicalGfId(raw) {
    const s = String(raw == null ? '' : raw).trim();
    if (!s || s === '无' || s === '无金手指') return '';
    return s;
  }

  function parseExtEntryOwner(entryName, prefixLabel) {
    const s = String(entryName || '').replace(/^\[mvu_update\]/iu, '').trim();
    const head = prefixLabel + '·';
    if (!s.startsWith(head)) return null;
    const rest = s.slice(head.length);
    if (prefixLabel === '叙事核心' && (rest.startsWith('前尘回响·唯君忘川·') || rest.startsWith('前尘回响·'))) {
      return '前尘回响·唯君忘川';
    }
    const idx = rest.indexOf('·');
    if (idx <= 0) return null;
    return rest.slice(0, idx).trim();
  }

  function chatCore(openingRec, stat) {
    const fromStat = stat && stat.叙事核心 && (stat.叙事核心.名称 || stat.叙事核心.核心);
    if (typeof fromStat === 'string' && fromStat.trim()) return canonicalCoreId(fromStat);
    const fromRec = openingRec && openingRec.叙事核心;
    if (typeof fromRec === 'string' && fromRec.trim()) return canonicalCoreId(fromRec);
    return '';
  }

  function chatGf(openingRec, stat) {
    const fromStat = stat && stat.金手指 && (stat.金手指.名称 || stat.金手指.类型);
    if (typeof fromStat === 'string' && fromStat.trim()) return canonicalGfId(fromStat);
    const fromRec = openingRec && openingRec.金手指;
    if (typeof fromRec === 'string' && fromRec.trim()) return canonicalGfId(fromRec);
    return '';
  }

  function corePlan(entries, activeCoreId, excludedNames = null) {
    const excluded = toExcludedSet(excludedNames);
    const want = canonicalCoreId(activeCoreId);
    const 改动 = [];
    let 开着 = 0;
    for (const e of entries || []) {
      const nm = e && (e.name ?? e.comment);
      const owner = parseExtEntryOwner(nm, '叙事核心');
      if (!owner) continue;
      let on = !!want && owner === want;
      if (on && excluded && excluded.has(nm)) on = false;
      if (on) 开着 += 1;
      if (Boolean(e.enabled) !== on) 改动.push({ uid: e.uid, name: nm, enabled: on });
    }
    return { 改动, 开着 };
  }

  function gfPlan(entries, activeGfId, excludedNames = null) {
    const excluded = toExcludedSet(excludedNames);
    const want = canonicalGfId(activeGfId);
    const 改动 = [];
    let 开着 = 0;
    for (const e of entries || []) {
      const nm = e && (e.name ?? e.comment);
      const owner = parseExtEntryOwner(nm, '金手指');
      if (!owner) continue;
      let on = !!want && owner === want;
      if (on && excluded && excluded.has(nm)) on = false;
      if (on) 开着 += 1;
      if (Boolean(e.enabled) !== on) 改动.push({ uid: e.uid, name: nm, enabled: on });
    }
    return { 改动, 开着 };
  }

  /**
   * ST 原生 WORLDINFO_ENTRIES_LOADED 本轮内存临时筛选（零写盘通道）：
   * 直接在内存中改写指定书目条目的 disable / constant，不影响硬盘 JSON，且 100% 保留 extensions 等未知字段。
   */
  function applyRuntimeMemoryFilter(lores, bookName, changes) {
    if (!lores || typeof lores !== 'object' || !Array.isArray(changes) || !changes.length) return 0;
    const byUid = new Map();
    const byName = new Map();
    for (const ch of changes) {
      if (ch.uid != null) byUid.set(String(ch.uid), ch);
      if (ch.name) byName.set(ch.name, ch);
    }
    let mutated = 0;
    for (const bucketKey of ['characterLore', 'globalLore', 'chatLore', 'personaLore']) {
      const list = lores[bucketKey];
      if (!Array.isArray(list)) continue;
      for (const e of list) {
        if (!e || typeof e !== 'object') continue;
        if (bookName && e.world && e.world !== bookName) continue;
        const nm = String(e.comment ?? e.name ?? '');
        const ch = (e.uid != null && byUid.get(String(e.uid))) || byName.get(nm);
        if (!ch) continue;
        if (ch.name && nm && ch.name !== nm) continue;
        e.disable = !ch.enabled;
        if (ch.type === 'constant' || ch.type === 'selective') {
          e.constant = ch.type === 'constant';
        }
        mutated += 1;
      }
    }
    return mutated;
  }

  function applyEntryChanges(list, changes) {
    const map = new Map((changes || []).map((x) => [x.uid, x]));
    if (!map.size) return list;
    return list.map((e) => {
      const ch = map.get(e.uid);
      if (!ch) return e;
      const next = { ...e, enabled: ch.enabled };
      if (ch.type && e.strategy) next.strategy = { ...e.strategy, type: ch.type };
      return next;
    });
  }

  function undoEntryChanges(entries, changes) {
    const before = new Map((entries || []).map((e) => [e.uid, e]));
    const out = [];
    for (const ch of changes || []) {
      const e = before.get(ch.uid);
      if (!e) continue;
      const item = { uid: ch.uid, name: ch.name, enabled: Boolean(e.enabled) };
      if (ch.type && e.strategy) item.type = e.strategy.type;
      out.push(item);
    }
    return out;
  }

  return {
    VOLUMES,
    VOL_TITLE,
    INDEX_ENTRY,
    WINDOW_MAX,
    DEFAULT_WINDOW_N,
    MYTH_DATE_KEY,
    toCnOrdinal,
    parseCnOrdinal,
    parseDragonDateKey,
    fmtDragonDateKey,
    buildActIndexFromDb,
    normBranch,
    nextVolOf,
    allowedVolsForBranch,
    bookOf,
    volActs,
    orderedActs,
    allActs,
    splitActLabel,
    findAct,
    storyAct,
    anchorByDate,
    locateAnchor,
    windowActs,
    indexEntries,
    planWindow,
    windowPlan,
    parsePersonEntry,
    personVolOf,
    pickNearestPersonVol,
    effectiveVol,
    personPlan,
    extractPlaceContext,
    worldIsRegion,
    regionMatchesPlace,
    worldPlan,
    extractPresentActors,
    secretLorePlan,
    canonicalCoreId,
    canonicalGfId,
    parseExtEntryOwner,
    chatCore,
    chatGf,
    corePlan,
    gfPlan,
    applyRuntimeMemoryFilter,
    applyEntryChanges,
    undoEntryChanges,
  };
});

const ACT_INDEX = {"卷":[{"名":"0","标题":"前传旧史（哀悼之翼 · 冰海王座）","幕":[{"幕ID":"0/01/01","名":"哀悼之翼·第一幕 交易","短名":"哀悼之翼·交易","篇":"哀悼之翼","篇号":1,"幕号":1,"幕题":"交易","卷":"0","起":19000829,"止":19000829,"起日":"1900-08-29","止日":"1900-08-29","事":[["0-0101-01",19000829,19000829,"梅涅克与路山彦冒雨候船","1900-08-29","常规主线","现实主线"],["0-0101-02",19000829,19000829,"玛丽皇后号如幽灵船靠港","1900-08-29","常规主线","现实主线"],["0-0101-03",19000829,19000829,"昂热验货，对方拒收五万马克","1900-08-29","常规主线","现实主线"],["0-0101-04",19000829,19000829,"玛丽皇后号冒着风暴离港","1900-08-29","常规主线","现实主线"],["0-0101-05",19000829,19000829,"箱中是一口西夏古棺","1900-08-29","常规主线","现实主线"]]},{"幕ID":"0/01/02","名":"哀悼之翼·第二幕 实验（一）","短名":"哀悼之翼·实验（一）","篇":"哀悼之翼","篇号":1,"幕号":2,"幕题":"实验（一）","卷":"0","起":19000829,"止":19000829,"起日":"1900-08-29","止日":"1900-08-29","事":[["0-0102-01",19000829,19000829,"三长老在庄园迎接标本","1900-08-29","常规主线","现实主线"],["0-0102-02",19000829,19000829,"昂热随汉堡名医进入酒窖","1900-08-29","常规主线","现实主线"],["0-0102-03",19000829,19000829,"夏洛与梅涅克谈“年轻人的时代”","1900-08-29","常规主线","现实主线"],["0-0102-04",19000829,19000829,"狮心会雨中击掌","1900-08-29","常规主线","现实主线"],["0-0102-05",19000829,19000829,"开棺：党项少年与镇邪法器","1900-08-29","常规主线","现实主线"],["0-0102-06",19000829,19000829,"第一刀渗出鲜血","1900-08-29","常规主线","现实主线"]]},{"幕ID":"0/01/03","名":"哀悼之翼·第三幕 实验（二）","短名":"哀悼之翼·实验（二）","篇":"哀悼之翼","篇号":1,"幕号":3,"幕题":"实验（二）","卷":"0","起":19000829,"止":19000830,"起日":"1900-08-29","止日":"1900-08-30","事":[["0-0103-01",19000829,19000829,"三长老密议尼德霍格","1900-08-29","常规主线","现实主线"],["0-0103-02",19000829,19000829,"表决新领袖，议定卡塞尔学院","1900-08-29","常规主线","现实主线"],["0-0103-03",19000830,19000830,"解剖：全新的物种","1900-08-30","常规主线","现实主线"],["0-0103-04",19000830,19000830,"心跳与锁心针","1900-08-30","常规主线","现实主线"],["0-0103-05",19000830,19000830,"长老会表决焚毁标本","1900-08-30","常规主线","现实主线"],["0-0103-06",19000830,19000830,"莫德勒注射肾上腺素","1900-08-30","常规主线","现实主线"]]},{"幕ID":"0/01/04","名":"哀悼之翼·第四幕 战斗","短名":"哀悼之翼·战斗","篇":"哀悼之翼","篇号":1,"幕号":4,"幕题":"战斗","卷":"0","起":19000830,"止":19000830,"起日":"1900-08-30","止日":"1900-08-30","事":[["0-0104-01",19000830,19000830,"昂热狂奔回酒窖","1900-08-30","常规主线","现实主线"],["0-0104-02",19000830,19000830,"解剖室只剩血肉","1900-08-30","常规主线","现实主线"],["0-0104-03",19000830,19000830,"开旗咒逼出敌人","1900-08-30","常规主线","现实主线"],["0-0104-04",19000830,19000830,"骨翼与初代种的一击","1900-08-30","常规主线","现实主线"],["0-0104-05",19000830,19000830,"酋长与老虎断后，梅涅克锁门","1900-08-30","常规主线","现实主线"]]},{"幕ID":"0/01/05","名":"哀悼之翼·第五幕 逃亡","短名":"哀悼之翼·逃亡","篇":"哀悼之翼","篇号":1,"幕号":5,"幕题":"逃亡","卷":"0","起":19000830,"止":19000830,"起日":"1900-08-30","止日":"1900-08-30","事":[["0-0105-01",19000830,19000830,"马耶克以空包为饵","1900-08-30","常规主线","现实主线"],["0-0105-02",19000830,19000830,"长老会解散，梅涅克接任","1900-08-30","常规主线","现实主线"],["0-0105-03",19000830,19000830,"古龙炸开地面破土而出","1900-08-30","常规主线","现实主线"],["0-0105-04",19000830,19000830,"路山彦留下断后","1900-08-30","常规主线","现实主线"],["0-0105-05",19000830,19000830,"镰鼬与王域","1900-08-30","常规主线","现实主线"],["0-0105-06",19000830,19000830,"马车遭清廷武官死侍伏击","1900-08-30","常规主线","现实主线"]]},{"幕ID":"0/01/06","名":"哀悼之翼·第六幕 血战","短名":"哀悼之翼·血战","篇":"哀悼之翼","篇号":1,"幕号":6,"幕题":"血战","卷":"0","起":19000830,"止":19000830,"起日":"1900-08-30","止日":"1900-08-30","事":[["0-0106-01",19000830,19000830,"银汞炮雾与龙类的呼吸","1900-08-30","常规主线","现实主线"],["0-0106-02",19000830,19000830,"底牌：鬼与贤者之石子弹","1900-08-30","常规主线","现实主线"],["0-0106-03",19000830,19000830,"龙类的低语","1900-08-30","常规主线","现实主线"],["0-0106-04",19000830,19000830,"吸血镰与爆血","1900-08-30","常规主线","现实主线"],["0-0106-05",19000830,19000830,"“前面是皇宫，我们就开炮”","1900-08-30","常规主线","现实主线"]]},{"幕ID":"0/01/07","名":"哀悼之翼·第七幕 银翼","短名":"哀悼之翼·银翼","篇":"哀悼之翼","篇号":1,"幕号":7,"幕题":"银翼","卷":"0","起":19000830,"止":19000830,"起日":"1900-08-30","止日":"1900-08-30","事":[["0-0107-01",19000830,19000830,"一刀斩五与看不见的刺客","1900-08-30","常规主线","现实主线"],["0-0107-02",19000830,19000830,"“银翼”重现战场","1900-08-30","常规主线","现实主线"],["0-0107-03",19000830,19000830,"甘贝特在01:23:45写下档案","1900-08-30","常规主线","现实主线"],["0-0107-04",19000830,19000830,"逆袈裟斩出冥照","1900-08-30","常规主线","现实主线"],["0-0107-05",19000830,19000830,"无尘之地与黑王之卵","1900-08-30","常规主线","现实主线"],["0-0107-06",19000830,19000830,"烟灰炮击，甘贝特撞车，卵被送走","1900-08-30","常规主线","现实主线"]]},{"幕ID":"0/01/08","名":"哀悼之翼·第八幕 勇气","短名":"哀悼之翼·勇气","篇":"哀悼之翼","篇号":1,"幕号":8,"幕题":"勇气","卷":"0","起":19000830,"止":19000830,"起日":"1900-08-30","止日":"1900-08-30","事":[["0-0108-01",19000830,19000830,"鬼在冬眠般的潜伏中等待","1900-08-30","常规主线","现实主线"],["0-0108-02",19000830,19000830,"她想起十四岁那夜","1900-08-30","常规主线","现实主线"],["0-0108-03",19000830,19000830,"四十发子弹与铜钟般的龙躯","1900-08-30","常规主线","现实主线"],["0-0108-04",19000830,19000830,"勇气的意思","1900-08-30","常规主线","现实主线"],["0-0108-05",19000830,19000830,"鬼迟疑一秒，战死","1900-08-30","常规主线","现实主线"]]},{"幕ID":"0/01/09","名":"哀悼之翼·第九幕 对决","短名":"哀悼之翼·对决","篇":"哀悼之翼","篇号":1,"幕号":9,"幕题":"对决","卷":"0","起":19000830,"止":19000830,"起日":"1900-08-30","止日":"1900-08-30","事":[["0-0109-01",19000830,19000830,"龙类坐在台阶上等人","1900-08-30","常规主线","现实主线"],["0-0109-02",19000830,19000830,"最后的对话","1900-08-30","常规主线","现实主线"],["0-0109-03",19000830,19000830,"“我们就是狮心会”","1900-08-30","常规主线","现实主线"],["0-0109-04",19000830,19000830,"嵬名雾月与同归于尽","1900-08-30","常规主线","现实主线"],["0-0109-05",19000830,19000830,"幸存者爬出地窖","1900-08-30","常规主线","现实主线"]]},{"幕ID":"0/02/01","名":"冰海王座·楔子","短名":"冰海王座·楔子","篇":"冰海王座","篇号":2,"幕号":1,"幕题":"楔子","卷":"0","起":19911023,"止":19911023,"起日":"1991-10-23","止日":"1991-10-23","事":[["0-0201-01",19911023,19911023,"雷娜塔等待月圆异象","1991-10-23","常规主线","现实主线"],["0-0201-02",19911023,19911023,"黑蛇破门释放雷娜塔","1991-10-23","常规主线","现实主线"],["0-0201-03",19911023,19911023,"雷娜塔追随黑蛇登上屋顶","1991-10-23","常规主线","现实主线"],["0-0201-04",19911023,19911023,"黑蛇占据礼拜堂预示归来","1991-10-23","常规主线","现实主线"]]},{"幕ID":"0/02/02","名":"冰海王座·第一幕 钦差大臣","短名":"冰海王座·钦差大臣","篇":"冰海王座","篇号":2,"幕号":2,"幕题":"钦差大臣","卷":"0","起":19911120,"止":19911120,"起日":"1991-11-20","止日":"1991-11-20","事":[["0-0202-01",19911120,19911120,"邦达列夫冒雪抵达黑天鹅港","1991-11-20","常规主线","现实主线"],["0-0202-02",19911120,19911120,"邦达列夫试探赫尔佐格","1991-11-20","常规主线","现实主线"],["0-0202-03",19911120,19911120,"赫尔佐格展示实验儿童","1991-11-20","常规主线","现实主线"],["0-0202-04",19911120,19911120,"邦达列夫注意到雷娜塔","1991-11-20","常规主线","现实主线"],["0-0202-05",19911120,19911120,"木梆暴露孤儿院控制机制","1991-11-20","常规主线","现实主线"]]},{"幕ID":"0/02/03","名":"冰海王座·第二幕 末代皇孙","短名":"冰海王座·末代皇孙","篇":"冰海王座","篇号":2,"幕号":3,"幕题":"末代皇孙","卷":"0","起":19911121,"止":19911121,"起日":"1991-11-21","止日":"1991-11-21","事":[["0-0203-01",19911121,19911121,"邦达列夫潜入秘密隧道","1991-11-21","常规主线","现实主线"],["0-0203-02",19911121,19911121,"地下骨骸与封印揭示龙巢","1991-11-21","常规主线","现实主线"],["0-0203-03",19911121,19911121,"邦达列夫自述皇族血缘","1991-11-21","常规主线","现实主线"],["0-0203-04",19080101,19080101,"历史资料：拉斯普京调查龙巢","1908-01-01","常规主线","现实主线"],["0-0203-05",19911121,19911121,"赫尔佐格展示混血种实验","1991-11-21","常规主线","现实主线"]]},{"幕ID":"0/02/04","名":"冰海王座·第三幕 零号","短名":"冰海王座·零号","篇":"冰海王座","篇号":2,"幕号":4,"幕题":"零号","卷":"0","起":19911121,"止":19911121,"起日":"1991-11-21","止日":"1991-11-21","事":[["0-0204-01",19911121,19911121,"雷娜塔午夜潜入零号房","1991-11-21","常规主线","现实主线"],["0-0204-02",19911121,19911121,"雷娜塔发现被拘束的零号","1991-11-21","常规主线","现实主线"],["0-0204-03",19911121,19911121,"雷娜塔与零号建立信任","1991-11-21","常规主线","现实主线"],["0-0204-04",19911121,19911121,"透明入侵者逃离地下龙巢","1991-11-21","常规主线","现实主线"],["0-0204-05",19911121,19911121,"零号伪装失控保护雷娜塔","1991-11-21","常规主线","现实主线"]]},{"幕ID":"0/02/05","名":"冰海王座·第四幕 誓言","短名":"冰海王座·誓言","篇":"冰海王座","篇号":2,"幕号":5,"幕题":"誓言","卷":"0","起":19911121,"止":19911221,"起日":"1991-11-21","止日":"1991-12-21","事":[["0-0205-01",19911121,19911121,"邦达列夫识破零号房假现场","1991-11-21","常规主线","现实主线"],["0-0205-02",19911121,19911121,"基地启动迁移与灭口计划","1991-11-21","常规主线","现实主线"],["0-0205-03",19911221,19911221,"零号乘黑蛇再见雷娜塔","1991-12-21","常规主线","现实主线"],["0-0205-04",19911221,19911221,"雷娜塔与零号立下逃亡誓约","1991-12-21","常规主线","现实主线"],["0-0205-05",19911221,19911221,"邦达列夫部署“天鹅之死”","1991-12-21","常规主线","现实主线"]]},{"幕ID":"0/02/06","名":"冰海王座·第五幕 燃烧的圣诞夜","短名":"冰海王座·燃烧的圣诞夜","篇":"冰海王座","篇号":2,"幕号":6,"幕题":"燃烧的圣诞夜","卷":"0","起":19911222,"止":19911224,"起日":"1991-12-22","止日":"1991-12-24","事":[["0-0206-01",19911222,19911222,"圣诞庆典掩盖清洗准备","1991-12-22","常规主线","现实主线"],["0-0206-02",19911224,19911224,"赫尔佐格锁死圣诞舞会","1991-12-24","常规主线","现实主线"],["0-0206-03",19911224,19911224,"零号现身并陪雷娜塔跳舞","1991-12-24","常规主线","现实主线"],["0-0206-04",19911224,19911224,"邦达列夫背叛并掠走龙骨","1991-12-24","常规主线","现实主线"],["0-0206-05",19911224,19911224,"雷娜塔带零号逃离火海","1991-12-24","常规主线","现实主线"]]},{"幕ID":"0/02/07","名":"冰海王座·第六幕 王的裁决","短名":"冰海王座·王的裁决","篇":"冰海王座","篇号":2,"幕号":7,"幕题":"王的裁决","卷":"0","起":19911224,"止":19911225,"起日":"1991-12-24","止日":"1991-12-25","事":[["0-0207-01",19911224,19911224,"真空炸弹摧毁黑天鹅港","1991-12-24","常规主线","现实主线"],["0-0207-02",19911225,19911225,"战斗机折返追杀雷娜塔","1991-12-25","常规主线","现实主线"],["0-0207-03",19911225,19911225,"雷娜塔觉醒镜瞳仍遭重创","1991-12-25","常规主线","现实主线"],["0-0207-04",19911225,19911225,"零号复活雷娜塔并裁决空军","1991-12-25","常规主线","现实主线"],["0-0207-05",19911225,19911225,"古龙复苏并追随零号","1991-12-25","常规主线","现实主线"]]},{"幕ID":"0/02/08","名":"冰海王座·第七幕 新约","短名":"冰海王座·新约","篇":"冰海王座","篇号":2,"幕号":8,"幕题":"新约","卷":"0","起":19920125,"止":19920127,"起日":"1992-01-25","止日":"1992-01-27","事":[["0-0208-01",19920125,19920125,"零号追查雷娜塔父母","1992-01-25","常规主线","现实主线"],["0-0208-02",19920125,19920125,"雷娜塔父母再次出卖女儿","1992-01-25","常规主线","现实主线"],["0-0208-03",19920125,19920125,"零号与雷娜塔准备离开莫斯科","1992-01-25","常规主线","现实主线"],["0-0208-04",19920125,19920125,"两人沿K4铁路线徒步逃亡","1992-01-25","常规主线","现实主线"],["0-0208-05",19920127,19920127,"雷娜塔接受新名“零”与新约","1992-01-27","常规主线","现实主线"]]}]},{"名":"1","标题":"卷1 · 卡塞尔之门","幕":[{"幕ID":"1/01/01","名":"屠龙·卷1 卡塞尔之门·第1幕 剑道与立春招生","短名":"卷1·卡塞尔之门·剑道与立春招生","篇":"卷1·卡塞尔之门","篇号":1,"幕号":1,"幕题":"剑道与立春招生","卷":"1","起":20090204,"止":20090205,"起日":"2009-02-04","止日":"2009-02-05","事":[["1-0101-01",20090204,20090204,"剑道表演赛与立春家谈","2009-02-04","常规主线","现实主线"],["1-0101-02",20090204,20090204,"班级群KY、CS鏖战与“剑道爱好者”","2009-02-04","常规主线","现实主线"],["1-0101-03",20090204,20090204,"丽晶酒店密谈与林年“日常”","2009-02-04","常规主线","现实主线"],["1-0101-04",20090205,20090205,"南山咖啡厅初晤与转机","2009-02-05","常规主线","现实主线"],["1-0101-05",20090205,20090205,"路明非、火灾噩梦与丽晶会面","2009-02-05","常规主线","现实主线"]]},{"幕ID":"1/01/02","名":"屠龙·卷1 卡塞尔之门·第2幕 入学抉择与卡塞尔之门","短名":"卷1·卡塞尔之门·入学抉择与卡塞尔之门","篇":"卷1·卡塞尔之门","篇号":1,"幕号":2,"幕题":"入学抉择与卡塞尔之门","卷":"1","起":20090206,"止":20090209,"起日":"2009-02-06","止日":"2009-02-09","事":[["1-0102-01",20090206,20090206,"丽晶酒店签约与特聘林弦","2009-02-06","常规主线","现实主线"],["1-0102-02",20090206,20090206,"河岸既视感与奔驰车谈","2009-02-06","常规主线","现实主线"],["1-0102-03",20090206,20090206,"火锅诀别与曼蒂的人生警示","2009-02-06","常规主线","现实主线"],["1-0102-04",20090209,20090209,"退租辞行、别楚子航与机上浅梦","2009-02-09","常规主线","现实主线"]]},{"幕ID":"1/01/03","名":"屠龙·卷1 卡塞尔之门·第3幕 异国专列与三个箱子","短名":"卷1·卡塞尔之门·异国专列与三个箱子","篇":"卷1·卡塞尔之门","篇号":1,"幕号":3,"幕题":"异国专列与三个箱子","卷":"1","起":20090219,"止":20090219,"起日":"2009-02-19","止日":"2009-02-19","事":[["1-0103-01",20090219,20090219,"机场遇芬格尔与登CC1000次快车","2009-02-19","常规主线","现实主线"],["1-0103-02",20090219,20090219,"列车辅导：尼德霍格、秘党与死侍正史","2009-02-19","常规主线","现实主线"],["1-0103-03",20090219,20090219,"入校、S级期许与初见富山雅史","2009-02-19","常规主线","现实主线"],["1-0103-04",20090219,20090219,"三个密码箱与红龙幼崽回音","2009-02-19","常规主线","现实主线"]]},{"幕ID":"1/01/04","名":"屠龙·卷1 卡塞尔之门·第4幕 体测纪录与3E灵视","短名":"卷1·卡塞尔之门·体测纪录与3E灵视","篇":"卷1·卡塞尔之门","篇号":1,"幕号":4,"幕题":"体测纪录与3E灵视","卷":"1","起":20090219,"止":20090221,"起日":"2009-02-19","止日":"2009-02-21","事":[["1-0104-01",20090219,20090219,"守夜人论坛赌盘与诺顿馆的恺撒","2009-02-19","常规主线","现实主线"],["1-0104-02",20090220,20090220,"钟楼秘密、7秒28破纪录与食堂抢人","2009-02-20","常规主线","现实主线"],["1-0104-03",20090221,20090221,"3E单独补考、灵视与黄金瞳初现","2009-02-21","常规主线","现实主线"],["1-0104-04",20090221,20090221,"课表下达、未觉言灵与画中女孩","2009-02-21","常规主线","现实主线"]]},{"幕ID":"1/01/05","名":"屠龙·卷1 卡塞尔之门·第5幕 档案失踪与安铂馆宴会","短名":"卷1·卡塞尔之门·档案失踪与安铂馆宴会","篇":"卷1·卡塞尔之门","篇号":1,"幕号":5,"幕题":"档案失踪与安铂馆宴会","卷":"1","起":20090222,"止":20090222,"起日":"2009-02-22","止日":"2009-02-22","事":[["1-0105-01",20090222,20090222,"夜探地下档案室与施耐德对峙","2009-02-22","常规主线","现实主线"],["1-0105-02",20090222,20090222,"昂热首课留堂与晋升S级","2009-02-22","常规主线","现实主线"],["1-0105-03",20090222,20090222,"禁书区、信息部与安铂馆红毯","2009-02-22","常规主线","现实主线"],["1-0105-04",20090222,20090222,"宴会“行路难”与初遇宫本一心","2009-02-22","常规主线","现实主线"]]},{"幕ID":"1/01/06","名":"屠龙·卷1 卡塞尔之门·第6幕 宫本一心与十番打","短名":"卷1·卡塞尔之门·宫本一心与十番打","篇":"卷1·卡塞尔之门","篇号":1,"幕号":6,"幕题":"宫本一心与十番打","卷":"1","起":20090222,"止":20090225,"起日":"2009-02-22","止日":"2009-02-25","事":[["1-0106-01",20090222,20090222,"安铂馆试探与“拍刀刃”破局","2009-02-22","常规主线","现实主线"],["1-0106-02",20090222,20090222,"恺撒结交与只奏华尔兹的舞会","2009-02-22","常规主线","现实主线"],["1-0106-03",20090225,20090225,"图书馆打趣与战争实践课风声","2009-02-25","常规主线","现实主线"],["1-0106-04",20090225,20090225,"昂热代课、“十番打”与“先先之先”","2009-02-25","常规主线","现实主线"],["1-0106-05",20090225,20090225,"狮虎战平与林年一个照面制胜","2009-02-25","常规主线","现实主线"]]},{"幕ID":"1/01/07","名":"屠龙·卷1 卡塞尔之门·第7幕 居合对决与演习课","短名":"卷1·卡塞尔之门·居合对决与演习课","篇":"卷1·卡塞尔之门","篇号":1,"幕号":7,"幕题":"居合对决与演习课","卷":"1","起":20090225,"止":20090302,"起日":"2009-02-25","止日":"2009-03-02","事":[["1-0107-01",20090225,20090225,"二天一流断剑与校长“居合”对决","2009-02-25","常规主线","现实主线"],["1-0107-02",20090301,20090301,"守夜人论坛热爆与执行部“赚钱”路","2009-03-01","常规主线","现实主线"],["1-0107-03",20090301,20090301,"南北纪念医院接管与安德雷殉职","2009-03-01","常规主线","现实主线"],["1-0107-04",20090302,20090302,"3区教学楼演习课与自由一日邀约","2009-03-02","常规主线","现实主线"],["1-0107-05",20090302,20090302,"作战服领发、临界血限与一颗实弹","2009-03-02","常规主线","现实主线"]]},{"幕ID":"1/01/08","名":"屠龙·卷1 卡塞尔之门·第8幕 战争实践课与医院卧底","短名":"卷1·卡塞尔之门·战争实践课与医院卧底","篇":"卷1·卡塞尔之门","篇号":1,"幕号":8,"幕题":"战争实践课与医院卧底","卷":"1","起":20090303,"止":20090303,"起日":"2009-03-03","止日":"2009-03-03","事":[["1-0108-01",20090303,20090303,"土豆汤梦境与CC1000上的《十日谈》","2009-03-03","常规主线","现实主线"],["1-0108-02",20090303,20090303,"威利斯大厦任务简报与抛硬币定卧底","2009-03-03","常规主线","现实主线"],["1-0108-03",20090303,20090303,"“贝塔”潜伏1201病房与初遇“海伦娜”","2009-03-03","常规主线","现实主线"],["1-0108-04",20090303,20090303,"卡莱尔·卡佩粉丝暴动与女厕惊变","2009-03-03","常规主线","现实主线"],["1-0108-05",20090303,20090303,"巨汉破门挟持与恺撒鸣枪喊“抢劫”控场","2009-03-03","常规主线","现实主线"]]},{"幕ID":"1/01/09","名":"屠龙·卷1 卡塞尔之门·第9幕 血脸杀手与海伦娜真相","短名":"卷1·卡塞尔之门·血脸杀手与海伦娜真相","篇":"卷1·卡塞尔之门","篇号":1,"幕号":9,"幕题":"血脸杀手与海伦娜真相","卷":"1","起":20090303,"止":20090304,"起日":"2009-03-03","止日":"2009-03-04","事":[["1-0109-01",20090303,20090303,"三米巨人异变与林年浅度释放言灵毙敌","2009-03-03","常规主线","现实主线"],["1-0109-02",20090303,20090303,"白鸽殉职、误判“时间零”与烛光晚餐","2009-03-03","常规主线","现实主线"],["1-0109-03",20090304,20090304,"停尸间无龙血女尸惊变","2009-03-04","常规主线","现实主线"],["1-0109-04",20090304,20090304,"五铁链长廊抉择与言灵·刹那正式解封","2009-03-04","常规主线","现实主线"],["1-0109-05",20090304,20090304,"《不灭之诗》破伪装与“海伦娜”真相","2009-03-04","常规主线","现实主线"]]},{"幕ID":"1/01/10","名":"屠龙·卷1 卡塞尔之门·第10幕 刹那初现与ACE下午茶","短名":"卷1·卡塞尔之门·刹那初现与ACE下午茶","篇":"卷1·卡塞尔之门","篇号":1,"幕号":10,"幕题":"刹那初现与ACE下午茶","卷":"1","起":20090304,"止":20090306,"起日":"2009-03-04","止日":"2009-03-06","事":[["1-0110-01",20090304,20090304,"1301病房审讯：卡莱尔与“迟到的正义”","2009-03-04","常规主线","现实主线"],["1-0110-02",20090304,20090304,"刹那斩伪龙形死侍与月光下一枪饯别","2009-03-04","常规主线","现实主线"],["1-0110-03",20090304,20090304,"施耐德收尾、特洛伊赠语与A+绝密封存","2009-03-04","常规主线","现实主线"],["1-0110-04",20090306,20090306,"暴雨返校、食堂猪肘子与《睡美人》热帖","2009-03-06","常规主线","现实主线"],["1-0110-05",20090306,20090306,"黑苦荞下午茶、时间零演示与赴日邀请","2009-03-06","常规主线","现实主线"]]}]},{"名":"2","标题":"卷2 · 东行磨刀","幕":[{"幕ID":"2/01/01","名":"屠龙·卷2 东行磨刀·第1幕 东行启程与暴血理论","短名":"卷2·东行磨刀·东行启程与暴血理论","篇":"卷2·东行磨刀","篇号":1,"幕号":1,"幕题":"东行启程与暴血理论","卷":"2","起":20090310,"止":20090204,"起日":"2009-03-10","止日":"2009-02-04","事":[["2-0101-01",20090310,20090310,"校长室下午茶与东行之议","2009-03-10","常规主线","现实主线"],["2-0101-02",20090204,20090204,"校长室密谈与“敲打”日本分部","2009-02-04","常规主线","现实主线"],["2-0101-03",20090204,20090204,"303寝室、守夜人帖子与楚子航来讯","2009-02-04","常规主线","现实主线"],["2-0101-04",20090311,20090311,"道馆早谈、阴流秘辛与一剑胜负","2009-03-11","常规主线","现实主线"],["2-0101-05",20090204,20090204,"诺顿馆包场与“释放狮子之心”","2009-02-04","常规主线","现实主线"],["2-0101-06",20090204,20090204,"学分危机、五语破译与暴血激素论","2009-02-04","常规主线","现实主线"]]},{"幕ID":"2/01/02","名":"屠龙·卷2 东行磨刀·第2幕 新宿车队与三人小队","短名":"卷2·东行磨刀·新宿车队与三人小队","篇":"卷2·东行磨刀","篇号":1,"幕号":2,"幕题":"新宿车队与三人小队","卷":"2","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["2-0102-01",20090204,20090204,"新宿夜总会逼供与犬山家急令","2009-02-04","常规主线","现实主线"],["2-0102-02",20090204,20090204,"黑色车队与玉藻前俱乐部1946旧史","2009-02-04","常规主线","现实主线"],["2-0102-03",20090204,20090204,"破译收官与三人小队加急启程","2009-02-04","常规主线","现实主线"],["2-0102-04",20090204,20090204,"斯莱普尼尔、S级绝密与黑天鹅港浅梦","2009-02-04","常规主线","现实主线"],["2-0102-05",20090204,20090204,"切指交代与成田接机","2009-02-04","常规主线","现实主线"]]},{"幕ID":"2/01/03","名":"屠龙·卷2 东行磨刀·第3幕 四谷之澜与青坊组逼供","短名":"卷2·东行磨刀·四谷之澜与青坊组逼供","篇":"卷2·东行磨刀","篇号":1,"幕号":3,"幕题":"四谷之澜与青坊组逼供","卷":"2","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["2-0103-01",20090204,20090204,"四谷之澜与一刀毙命","2009-02-04","常规主线","现实主线"],["2-0103-02",20090204,20090204,"源氏重工执行局会议与猛鬼众露头","2009-02-04","常规主线","现实主线"],["2-0103-03",20090204,20090204,"玉藻前接风宴、“若众”乌龙与黑道真相","2009-02-04","常规主线","现实主线"],["2-0103-04",20090204,20090204,"柏悦酒店套房与战力自评","2009-02-04","常规主线","现实主线"],["2-0103-05",20090204,20090204,"红川堂巡街、霸王餐与禁药风波","2009-02-04","常规主线","现实主线"],["2-0103-06",20090204,20090204,"夜总会交锋与加油站汽油逼供","2009-02-04","常规主线","现实主线"]]},{"幕ID":"2/01/04","名":"屠龙·卷2 东行磨刀·第4幕 歌舞伎町与富士赛道","短名":"卷2·东行磨刀·歌舞伎町与富士赛道","篇":"卷2·东行磨刀","篇号":1,"幕号":4,"幕题":"歌舞伎町与富士赛道","卷":"2","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["2-0104-01",20090204,20090204,"歌舞伎町一番街与青坊会社血战","2009-02-04","常规主线","现实主线"],["2-0104-02",20090204,20090204,"无尘之地、关东煮夜话与广撒网定爆","2009-02-04","常规主线","现实主线"],["2-0104-03",20090204,20090204,"204室无血缘兄妹与第六场爆炸","2009-02-04","常规主线","现实主线"],["2-0104-04",20090204,20090204,"极乐酆都金属卡与源稚生开战令","2009-02-04","常规主线","现实主线"],["2-0104-05",20090204,20090204,"国宝战车与富士国际赛车场探路","2009-02-04","常规主线","现实主线"]]},{"幕ID":"2/01/05","名":"屠龙·卷2 东行磨刀·第5幕 极乐馆对峙与狸猫换太子","短名":"卷2·东行磨刀·极乐馆对峙与狸猫换太子","篇":"卷2·东行磨刀","篇号":1,"幕号":5,"幕题":"极乐馆对峙与狸猫换太子","卷":"2","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["2-0105-01",20090204,20090204,"富士内场得号与单刀斩铁柱破围","2009-02-04","常规主线","现实主线"],["2-0105-02",20090204,20090204,"以死人预约“极乐馆”与飞车枪战","2009-02-04","常规主线","现实主线"],["2-0105-03",20090204,20090204,"初次血战、五阶刹那与蜘蛛切","2009-02-04","常规主线","现实主线"],["2-0105-04",20090204,20090204,"狸猫换太子与绝密旧照","2009-02-04","常规主线","现实主线"],["2-0105-05",20090204,20090204,"东京警视厅审讯室的“花瓶”","2009-02-04","常规主线","现实主线"]]},{"幕ID":"2/01/06","名":"屠龙·卷2 东行磨刀·第6幕 大阪赌场与王将初现","短名":"卷2·东行磨刀·大阪赌场与王将初现","篇":"卷2·东行磨刀","篇号":1,"幕号":6,"幕题":"大阪赌场与王将初现","卷":"2","起":20090320,"止":20090321,"起日":"2009-03-20","止日":"2009-03-21","事":[["2-0106-01",20090320,20090320,"奔袭大阪、劫富商获赌本与“曼陀罗”噱头","2009-03-20","常规主线","现实主线"],["2-0106-02",20090320,20090320,"地狱变相图、柏青哥试水与不限红破局法","2009-03-20","常规主线","现实主线"],["2-0106-03",20090321,20090321,"枯坐两小时、三副牌记三鬼与初押两亿","2009-03-21","常规主线","现实主线"],["2-0106-04",20090321,20090321,"男厕《失乐园》怪客、千亿巴别塔与樱井小暮","2009-03-21","常规主线","现实主线"],["2-0106-05",20090321,20090321,"公卿王将降临、枪塞利齿与“故人”话术交锋","2009-03-21","常规主线","现实主线"],["2-0106-06",20090321,20090321,"断帧斩五枪手、供出平田大友与五阶刹那强袭","2009-03-21","常规主线","现实主线"]]},{"幕ID":"2/01/07","名":"屠龙·卷2 东行磨刀·第7幕 笼中鸟、御令与诈位落幕","短名":"卷2·东行磨刀·笼中鸟、御令与诈位落幕","篇":"卷2·东行磨刀","篇号":1,"幕号":7,"幕题":"笼中鸟、御令与诈位落幕","卷":"2","起":20090321,"止":20090324,"起日":"2009-03-21","止日":"2009-03-24","事":[["2-0107-01",20090321,20090321,"青鳞改造体、无效木梆子与拼臂断颈杀招","2009-03-21","常规主线","现实主线"],["2-0107-02",20090321,20090321,"肃清王之侍、王将“复活”与围笼绝境","2009-03-21","常规主线","现实主线"],["2-0107-03",20090321,20090321,"远洋来电触发安全阀门、食堂梦境与三度暴血时间零","2009-03-21","常规主线","现实主线"],["2-0107-04",20090321,20090321,"警视厅诈位、焚馆悬红与垃圾车获救","2009-03-21","常规主线","现实主线"],["2-0107-05",20090324,20090324,"源氏重工病房探视、守口如瓶与远洋死契","2009-03-24","常规主线","现实主线"]]},{"幕ID":"2/01/08","名":"屠龙·卷2 东行磨刀·第8幕 软禁悬红与金字塔狙击","短名":"卷2·东行磨刀·软禁悬红与金字塔狙击","篇":"卷2·东行磨刀","篇号":1,"幕号":8,"幕题":"软禁悬红与金字塔狙击","卷":"2","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["2-0108-01",20090204,20090204,"33层软禁、三度暴血后遗症与守夜人吃瓜","2009-02-04","常规主线","现实主线"],["2-0108-02",20090204,20090204,"醒神寺茶会、辉夜姬删帖与橘政宗放血定计","2009-02-04","常规主线","现实主线"],["2-0108-03",20090204,20090204,"“求不挂科”翻车、林年破壁撞墙与苏丹金字塔取心","2009-02-04","常规主线","现实主线"],["2-0108-04",20090204,20090204,"大陆银行开户、2800米“圣裁”狙击与赴日航班暗潮","2009-02-04","常规主线","现实主线"]]},{"幕ID":"2/01/09","名":"屠龙·卷2 东行磨刀·第9幕 paco、绘梨衣与铃木袭击","短名":"卷2·东行磨刀·paco、绘梨衣与铃木袭击","篇":"卷2·东行磨刀","篇号":1,"幕号":9,"幕题":"paco、绘梨衣与铃木袭击","卷":"2","起":20090328,"止":20090204,"起日":"2009-03-28","止日":"2009-02-04","事":[["2-0109-01",20090328,20090328,"成田机场会面paco与五百万美元“快递”契约","2009-03-28","常规主线","现实主线"],["2-0109-02",20090204,20090204,"33层魔鬼训练、局域网冷枪结识“绘梨衣のPSN”与拳皇十割","2009-02-04","常规主线","现实主线"],["2-0109-03",20090204,20090204,"绘梨衣离家出走、樱花大道炸法拉利与强攻大厦","2009-02-04","常规主线","现实主线"],["2-0109-04",20090204,20090204,"煤气皮卡爆破、退役特警铃木芳子反杀与诡异电台回音","2009-02-04","常规主线","现实主线"],["2-0109-05",20090204,20090204,"良一托刀、时间零越狱与35层铅笔钉尸揭晓“S”级密令","2009-02-04","常规主线","现实主线"]]},{"幕ID":"2/01/10","名":"屠龙·卷2 东行磨刀·第10幕 潜入源氏重工与噬罪者","短名":"卷2·东行磨刀·潜入源氏重工与噬罪者","篇":"卷2·东行磨刀","篇号":1,"幕号":10,"幕题":"潜入源氏重工与噬罪者","卷":"2","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["2-0110-01",20090204,20090204,"徒脚踹门、跨洋连线施耐德与诺玛背刺辉夜姬","2009-02-04","常规主线","现实主线"],["2-0110-02",20090204,20090204,"寸劲开柜、铃木芳子甩血与百名“活死人”围猎","2009-02-04","常规主线","现实主线"],["2-0110-03",20090204,20090204,"“一百零八”斩首清场与U盘锁闸","2009-02-04","常规主线","现实主线"],["2-0110-04",20090204,20090204,"噬罪者铁腕、过载焚库绝杀“仙蒂瑞拉”","2009-02-04","常规主线","现实主线"],["2-0110-05",20090204,20090204,"“血缘”揭秘、素妆男人俯瞰与源稚生断敌归来","2009-02-04","常规主线","现实主线"]]},{"幕ID":"2/01/11","名":"屠龙·卷2 东行磨刀·第11幕 酒德麻衣与疾风三月斩","短名":"卷2·东行磨刀·酒德麻衣与疾风三月斩","篇":"卷2·东行磨刀","篇号":1,"幕号":11,"幕题":"酒德麻衣与疾风三月斩","卷":"2","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["2-0111-01",20090204,20090204,"雇佣兵撤逃与酒德麻衣截停源稚生","2009-02-04","常规主线","现实主线"],["2-0111-02",20090204,20090204,"辉夜姬爆炸与走廊油脂阳谋","2009-02-04","常规主线","现实主线"],["2-0111-03",20090204,20090204,"投掷曼蒂破局与“圣裁”重创","2009-02-04","常规主线","现实主线"],["2-0111-04",20090204,20090204,"剖析圣裁与风间琉璃现身","2009-02-04","常规主线","现实主线"],["2-0111-05",20090204,20090204,"疾风三月斩、居合破示现与曼蒂神枪","2009-02-04","常规主线","现实主线"]]},{"幕ID":"2/01/12","名":"屠龙·卷2 东行磨刀·第12幕 高一班旧地与时间零复合领域","短名":"卷2·东行磨刀·高一班旧地与时间零复合领域","篇":"卷2·东行磨刀","篇号":1,"幕号":12,"幕题":"高一班旧地与时间零复合领域","卷":"2","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["2-0112-01",20090204,20090204,"皮卡丘递箱、魔方契约与白衣吃面","2009-02-04","常规主线","现实主线"],["2-0112-02",20090204,20090204,"Cube安全阀门与黑龙尾椎球棒","2009-02-04","常规主线","现实主线"],["2-0112-03",20090204,20090204,"曼蒂仙贝装死、破楼坠街与白雾劝降","2009-02-04","常规主线","现实主线"],["2-0112-04",20090204,20090204,"九阶刹那级血战、苍白龙鳞与言灵·梦貘","2009-02-04","常规主线","现实主线"],["2-0112-05",20090204,20090204,"维多邦秘辛、复合领域与后翼弃兵","2009-02-04","常规主线","现实主线"]]},{"幕ID":"2/01/13","名":"屠龙·卷2 东行磨刀·第13幕 曼蒂与审判寿喜烧协议","短名":"卷2·东行磨刀·曼蒂与审判寿喜烧协议","篇":"卷2·东行磨刀","篇号":1,"幕号":13,"幕题":"曼蒂与审判寿喜烧协议","卷":"2","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["2-0113-01",20090204,20090204,"曼蒂“戒律”处决玛利亚与大久保改命","2009-02-04","常规主线","现实主线"],["2-0113-02",20090204,20090204,"“源”字烟袋与上杉绘梨衣言灵·审判","2009-02-04","常规主线","现实主线"],["2-0113-03",20090204,20090204,"拳皇虐源稚生与寿喜烧试探","2009-02-04","常规主线","现实主线"],["2-0113-04",20090204,20090204,"神乐舞、遣返书与保密协议","2009-02-04","常规主线","现实主线"],["2-0113-05",20090204,20090204,"茶烟论道与六阶胜七阶","2009-02-04","常规主线","现实主线"]]},{"幕ID":"2/01/14","名":"屠龙·卷2 东行磨刀·第14幕 返校扛把子与瓦特阿尔海姆","短名":"卷2·东行磨刀·返校扛把子与瓦特阿尔海姆","篇":"卷2·东行磨刀","篇号":1,"幕号":14,"幕题":"返校扛把子与瓦特阿尔海姆","卷":"2","起":20090322,"止":20090401,"起日":"2009-03-22","止日":"2009-04-01","事":[["2-0114-01",20090322,20090322,"红眼包机归程与彩虹大桥故人","2009-03-22","常规主线","现实主线"],["2-0114-02",20090406,20090406,"解禁、“比武招亲”与直播翻车","2009-04-06","常规主线","现实主线"],["2-0114-03",20090406,20090406,"淳咖啡、“夏弥”谜团与施耐德短信","2009-04-06","常规主线","现实主线"],["2-0114-04",20090409,20090409,"行车记录仪孤本与执行部临时专员","2009-04-09","常规主线","现实主线"],["2-0114-05",20090401,20090401,"深入地下120米瓦特阿尔海姆","2009-04-01","常规主线","现实主线"]]},{"幕ID":"2/01/15","名":"屠龙·卷2 东行磨刀·第15幕 铁人四项与暴风雨夜苏醒","短名":"卷2·东行磨刀·铁人四项与暴风雨夜苏醒","篇":"卷2·东行磨刀","篇号":1,"幕号":15,"幕题":"铁人四项与暴风雨夜苏醒","卷":"2","起":20090204,"止":20090520,"起日":"2009-02-04","止日":"2009-05-20","事":[["2-0115-01",20090204,20090204,"魔改跑步机爆炸与“五挺机枪之力”","2009-02-04","常规主线","现实主线"],["2-0115-02",20090204,20090204,"金发女孩借体放风与龙谱周考画王八","2009-02-04","常规主线","现实主线"],["2-0115-03",20090204,20090204,"冷知识破绽与“那就好”","2009-02-04","常规主线","现实主线"],["2-0115-04",20090520,20090520,"台风“洋葱”、木棺与七阶刹那斩三代种","2009-05-20","常规主线","现实主线"],["2-0115-05",20090520,20090520,"摩尼亚赫号封棺与电召查楚子航","2009-05-20","常规主线","现实主线"]]}]},{"名":"3","标题":"卷3 · 雨落狂流与流金之夜","幕":[{"幕ID":"3/01/01","名":"屠龙·卷3 雨落狂流与流金之夜·第1幕 雨落狂流之暗与楚子航","短名":"卷3·雨落狂流与流金之夜·雨落狂流之暗与楚子航","篇":"卷3·雨落狂流与流金之夜","篇号":1,"幕号":1,"幕题":"雨落狂流之暗与楚子航","卷":"3","起":20040703,"止":20090703,"起日":"2004-07-03","止日":"2009-07-03","事":[["3-0101-01",20040703,20040703,"仕兰屋檐初遇与迈巴赫62","2004-07-03","常规主线","现实主线"],["3-0101-02",20090703,20090703,"6路公交、卡塞尔执念与世界树校徽","2009-07-03","常规主线","现实主线"],["3-0101-03",20090703,20090703,"八宝山疾追、血系结罗与实弹对峙","2009-07-03","常规主线","现实主线"],["3-0101-04",20090703,20090703,"废教堂“永生”骗局与火钳破局","2009-07-03","常规主线","现实主线"],["3-0101-05",20090703,20090703,"熔盛铸钢厂问谈与“请客”短信","2009-07-03","常规主线","现实主线"]]},{"幕ID":"3/01/02","名":"屠龙·卷3 雨落狂流与流金之夜·第2幕 归乡抢车与000号高架路觐见","短名":"卷3·雨落狂流与流金之夜·归乡抢车与000号高架路觐见","篇":"卷3·雨落狂流与流金之夜","篇号":1,"幕号":2,"幕题":"归乡抢车与000号高架路觐见","卷":"3","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["3-0102-01",20090204,20090204,"客机降落、后勤部长接机与强抢奔驰S500","2009-02-04","常规主线","现实主线"],["3-0102-02",20090204,20090204,"金发女孩陪驾与幽灵迈巴赫撞击","2009-02-04","常规主线","现实主线"],["3-0102-03",20090204,20090204,"000号高架路、暴血撕裂领域与八足神骏","2009-02-04","常规主线","现实主线"],["3-0102-04",20090204,20090204,"250码冲锋、屠戮死侍与奥丁降临","2009-02-04","常规主线","现实主线"],["3-0102-05",20090204,20090204,"王域压制、昆古尼尔七创与真正目标","2009-02-04","常规主线","现实主线"],["3-0102-06",20090204,20090204,"命运之线、四道锁链与“言灵·浮生”","2009-02-04","常规主线","现实主线"]]},{"幕ID":"3/01/03","名":"屠龙·卷3 雨落狂流与流金之夜·第3幕 福园酒楼聚餐与楚天骄往事","短名":"卷3·雨落狂流与流金之夜·福园酒楼聚餐与楚天骄往事","篇":"卷3·雨落狂流与流金之夜","篇号":1,"幕号":3,"幕题":"福园酒楼聚餐与楚天骄往事","卷":"3","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["3-0103-01",20090204,20090204,"雨字号包厢聚首与楚子航降临","2009-02-04","常规主线","现实主线"],["3-0103-02",20090204,20090204,"Alinea食演、试探血统与执行部透底","2009-02-04","常规主线","现实主线"],["3-0103-03",20090204,20090204,"浮生后遗症爆发与苏晓樯尴尬冷场","2009-02-04","常规主线","现实主线"],["3-0103-04",20090204,20090204,"大丽菊、“浮生”109秘辛与生父“楚天骄”","2009-02-04","常规主线","现实主线"],["3-0103-05",20090204,20090204,"04年蒲公英台风夜与编号a.d.0043","2009-02-04","常规主线","现实主线"]]},{"幕ID":"3/01/04","名":"屠龙·卷3 雨落狂流与流金之夜·第4幕 滨海追查与必然巧合","短名":"卷3·雨落狂流与流金之夜·滨海追查与必然巧合","篇":"卷3·雨落狂流与流金之夜","篇号":1,"幕号":4,"幕题":"滨海追查与必然巧合","卷":"3","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["3-0104-01",20090204,20090204,"水管借口、追查“犹太人大亨”与启程案发地","2009-02-04","常规主线","现实主线"],["3-0104-02",20090204,20090204,"煎饼果子、灵魂审问与“原始血统精炼”","2009-02-04","常规主线","现实主线"],["3-0104-03",20090204,20090204,"冤家路窄、转轮立威与丽晶流星灯误拍","2009-02-04","常规主线","现实主线"],["3-0104-04",20090204,20090204,"群照绯闻、乌龙放行与“浮生”失控","2009-02-04","常规主线","现实主线"]]},{"幕ID":"3/01/05","名":"屠龙·卷3 雨落狂流与流金之夜·第5幕 王牌狗仔、邵公子与品酒会","短名":"卷3·雨落狂流与流金之夜·王牌狗仔、邵公子与品酒会","篇":"卷3·雨落狂流与流金之夜","篇号":1,"幕号":5,"幕题":"王牌狗仔、邵公子与品酒会","卷":"3","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["3-0105-01",20090204,20090204,"误会暂解、留宿小天女与薯片笑脸","2009-02-04","常规主线","现实主线"],["3-0105-02",20090204,20090204,"高架路复盘与白王系“言灵·浮生”真谛","2009-02-04","常规主线","现实主线"],["3-0105-03",20090204,20090204,"《围城》早安与永不猜中的硬币之约","2009-02-04","常规主线","现实主线"],["3-0105-04",20090204,20090204,"王牌狗仔芬格尔、11G拍卖情报与邵一峰","2009-02-04","常规主线","现实主线"],["3-0105-05",20090204,20090204,"时间零无影潜入第31届Petrus品酒会","2009-02-04","常规主线","现实主线"]]},{"幕ID":"3/01/06","名":"屠龙·卷3 雨落狂流与流金之夜·第6幕 绑架师姐与时间零旧案","短名":"卷3·雨落狂流与流金之夜·绑架师姐与时间零旧案","篇":"卷3·雨落狂流与流金之夜","篇号":1,"幕号":6,"幕题":"绑架师姐与时间零旧案","卷":"3","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["3-0106-01",20090204,20090204,"邵公子的“师姐”与拉三“界面复刻演示绑架”","2009-02-04","常规主线","现实主线"],["3-0106-02",20090204,20090204,"“守门小费”反杀与匕首审出雾尼歌剧院","2009-02-04","常规主线","现实主线"],["3-0106-03",20090204,20090204,"“记忆回廊”、浮生试斩与惊觉奥丁“时间零”","2009-02-04","常规主线","现实主线"],["3-0106-04",20090204,20090204,"私查楚天骄、校董会暗线与咖啡厅档案","2009-02-04","常规主线","现实主线"]]},{"幕ID":"3/01/07","名":"屠龙·卷3 雨落狂流与流金之夜·第7幕 安全屋与命运的守望者","短名":"卷3·雨落狂流与流金之夜·安全屋与命运的守望者","篇":"卷3·雨落狂流与流金之夜","篇号":1,"幕号":7,"幕题":"安全屋与命运的守望者","卷":"3","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["3-0107-01",20090204,20090204,"楚天骄二十年履历、硬币三猜与拍立得","2009-02-04","常规主线","现实主线"],["3-0107-02",20090204,20090204,"老梁追忆老楚与床下暗门","2009-02-04","常规主线","现实主线"],["3-0107-03",20090204,20090204,"黑胶侧写、红线天网与黑王尼德霍格","2009-02-04","常规主线","现实主线"],["3-0107-04",20090204,20090204,"“狮心会”之嘱","2009-02-04","常规主线","现实主线"]]},{"幕ID":"3/01/08","名":"屠龙·卷3 雨落狂流与流金之夜·第8幕 流金之夜与菊一文字则宗","短名":"卷3·雨落狂流与流金之夜·流金之夜与菊一文字则宗","篇":"卷3·雨落狂流与流金之夜","篇号":1,"幕号":8,"幕题":"流金之夜与菊一文字则宗","卷":"3","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["3-0108-01",20090204,20090204,"虚假风浪清场、世家云集与A级升级","2009-02-04","常规主线","现实主线"],["3-0108-02",20090204,20090204,"黑鹰直升机、“师姐”陈墨瞳登场与时间零潜入","2009-02-04","常规主线","现实主线"],["3-0108-03",20090204,20090204,"“亚伯拉罕”真相与后台急电007","2009-02-04","常规主线","现实主线"],["3-0108-04",20090204,20090204,"20倍慢放不可见的掷匕警告","2009-02-04","常规主线","现实主线"]]},{"幕ID":"3/01/09","名":"屠龙·卷3 雨落狂流与流金之夜·第9幕 水蛭、欧米茄小队与御令揭幕","短名":"卷3·雨落狂流与流金之夜·水蛭、欧米茄小队与御令揭幕","篇":"卷3·雨落狂流与流金之夜","篇号":1,"幕号":9,"幕题":"水蛭、欧米茄小队与御令揭幕","卷":"3","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["3-0109-01",20090204,20090204,"66号包场、“永生”水蛭与“血统重铸技术”","2009-02-04","常规主线","现实主线"],["3-0109-02",20090204,20090204,"007棋局、T1级黄金瞳与“和氏璧”","2009-02-04","常规主线","现实主线"],["3-0109-03",20090204,20090204,"“幸运弹”、镰鼬配蛇与百米瞬杀","2009-02-04","常规主线","现实主线"]]},{"幕ID":"3/01/10","名":"屠龙·卷3 雨落狂流与流金之夜·第10幕 逆君之臣、老板与校董会起航","短名":"卷3·雨落狂流与流金之夜·逆君之臣、老板与校董会起航","篇":"卷3·雨落狂流与流金之夜","篇号":1,"幕号":10,"幕题":"逆君之臣、老板与校董会起航","卷":"3","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["3-0110-01",20090204,20090204,"皇帝窃禁书、paco连死两次与喝退酒德麻衣","2009-02-04","常规主线","现实主线"],["3-0110-02",20090204,20090204,"冰窖水银矩阵、校董会摊牌与一刀捅毁“永生”水蛭","2009-02-04","常规主线","现实主线"],["3-0110-03",20090204,20090204,"“斩美人”秘辛与paco七窍流血暴毙","2009-02-04","常规主线","现实主线"],["3-0110-04",20090204,20090204,"“第二张面子”、右手硬币与叶列娜旧梦","2009-02-04","常规主线","现实主线"]]},{"幕ID":"3/01/11","名":"屠龙·卷3 雨落狂流与流金之夜·第11幕 学院战场狙击与牙小队三方会谈","短名":"卷3·雨落狂流与流金之夜·学院战场狙击与牙小队三方会谈","篇":"卷3·雨落狂流与流金之夜","篇号":1,"幕号":11,"幕题":"学院战场狙击与牙小队三方会谈","卷":"3","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["3-0111-01",20090204,20090204,"生存指南与林弦接站","2009-02-04","常规主线","现实主线"],["3-0111-02",20090204,20090204,"刀鞘拍弹、林弦晕厥与入局","2009-02-04","常规主线","现实主线"],["3-0111-03",20090204,20090204,"兼容性分析钳形与“牙”小队惨案","2009-02-04","常规主线","现实主线"],["3-0111-04",20090204,20090204,"永固化猜想与枪阵瞬灭","2009-02-04","常规主线","现实主线"],["3-0111-05",20090204,20090204,"道德制高点与无声敌意","2009-02-04","常规主线","现实主线"]]},{"幕ID":"3/01/12","名":"屠龙·卷3 雨落狂流与流金之夜·第12幕 屠龙战役、狮心会与灵视","短名":"卷3·雨落狂流与流金之夜·屠龙战役、狮心会与灵视","篇":"卷3·雨落狂流与流金之夜","篇号":1,"幕号":12,"幕题":"屠龙战役、狮心会与灵视","卷":"3","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["3-0112-01",20090204,20090204,"八阶刹那、浮生闪袭与迫击炮洗地","2009-02-04","常规主线","现实主线"],["3-0112-02",20090204,20090204,"菊一文字则宗斗狄克推多","2009-02-04","常规主线","现实主线"],["3-0112-03",20090204,20090204,"三千美元会费与十八秒","2009-02-04","常规主线","现实主线"],["3-0112-04",20090204,20090204,"塞勒姆记忆与“两件”疑云","2009-02-04","常规主线","现实主线"],["3-0112-05",20090204,20090204,"“小怪物”与叶列娜之约","2009-02-04","常规主线","现实主线"]]},{"幕ID":"3/01/13","名":"屠龙·卷3 雨落狂流与流金之夜·第13幕 叶列娜往事、末代公主与混血君主","短名":"卷3·雨落狂流与流金之夜·叶列娜往事、末代公主与混血君主","篇":"卷3·雨落狂流与流金之夜","篇号":1,"幕号":13,"幕题":"叶列娜往事、末代公主与混血君主","卷":"3","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["3-0113-01",20090204,20090204,"迟到七分钟、维乐娃索签与群魔乱舞","2009-02-04","常规主线","现实主线"],["3-0113-02",19900101,19900101,"葬礼雪人、玛特维与篡改认知","1990-01-01","常规主线","现实主线"],["3-0113-03",20090204,20090204,"末代沙皇公主、猎杀龙王与“混血君主”","2009-02-04","常规主线","现实主线"],["3-0113-04",20090204,20090204,"认知干扰与临界血限","2009-02-04","常规主线","现实主线"],["3-0113-05",20090204,20090204,"生日杀机与十克走私钚","2009-02-04","常规主线","现实主线"]]}]},{"名":"4","标题":"卷4 · 卡梅尔小镇与永固化风暴","幕":[{"幕ID":"4/01/01","名":"屠龙·卷4 卡梅尔小镇与永固化风暴·第1幕 继任仪式、生日与惊悚事发","短名":"卷4·卡梅尔小镇与永固化风暴·继任仪式、生日与惊悚事发","篇":"卷4·卡梅尔小镇与永固化风暴","篇号":1,"幕号":1,"幕题":"继任仪式、生日与惊悚事发","卷":"4","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["4-0101-01",20090204,20090204,"诺顿馆交接与“S”级荣誉会员","2009-02-04","常规主线","现实主线"],["4-0101-02",20090204,20090204,"曼蒂生日、子弹吊坠与“黑色皇帝”","2009-02-04","常规主线","现实主线"],["4-0101-03",20090204,20090204,"全校接力情歌与维乐娃告白","2009-02-04","常规主线","现实主线"],["4-0101-04",20090204,20090204,"影院抓捕与《血情小镇》异变","2009-02-04","常规主线","现实主线"],["4-0101-05",20090204,20090204,"梦中弈者与“1984年”失忆清醒","2009-02-04","常规主线","现实主线"]]},{"幕ID":"4/01/02","名":"屠龙·卷4 卡梅尔小镇与永固化风暴·第2幕 卡梅尔小镇转校生与审讯室","短名":"卷4·卡梅尔小镇与永固化风暴·卡梅尔小镇转校生与审讯室","篇":"卷4·卡梅尔小镇与永固化风暴","篇号":1,"幕号":2,"幕题":"卡梅尔小镇转校生与审讯室","卷":"4","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["4-0102-01",20090204,20090204,"保时捷风云人物与三名诡异转校生","2009-02-04","常规主线","现实主线"],["4-0102-02",20090204,20090204,"999分幻境、叶列娜揭密阳谋与施耐德邀影","2009-02-04","常规主线","现实主线"],["4-0102-03",20090204,20090204,"快棋斩亚军、老师遇刺与记忆侵蚀","2009-02-04","常规主线","现实主线"],["4-0102-04",20090204,20090204,"派对来电与“倒立大牙怪物”惊魂","2009-02-04","常规主线","现实主线"],["4-0102-05",20090204,20090204,"警署审讯室、血腥现场与陈墨瞳试探","2009-02-04","常规主线","现实主线"],["4-0102-06",20090204,20090204,"窗外流量采样苏茜与维乐娃，“林年”入耳","2009-02-04","常规主线","现实主线"]]},{"幕ID":"4/01/03","名":"屠龙·卷4 卡梅尔小镇与永固化风暴·第3幕 密谈歧路与言灵蛇","短名":"卷4·卡梅尔小镇与永固化风暴·密谈歧路与言灵蛇","篇":"卷4·卡梅尔小镇与永固化风暴","篇号":1,"幕号":3,"幕题":"密谈歧路与言灵蛇","卷":"4","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["4-0103-01",20090204,20090204,"流量采样密谈与锁疑“女主角”","2009-02-04","常规主线","现实主线"],["4-0103-02",20090204,20090204,"黄金瞳指印、曲光排斥与仙贝脱身","2009-02-04","常规主线","现实主线"],["4-0103-03",20090204,20090204,"“言灵·歧路”与“言灵·蛇”","2009-02-04","常规主线","现实主线"],["4-0103-04",20090204,20090204,"叶列娜冷笑话与肉身入镇","2009-02-04","常规主线","现实主线"],["4-0103-05",20090204,20090204,"新邻居“林年与林弦”与一句“师弟”","2009-02-04","常规主线","现实主线"]]},{"幕ID":"4/01/04","名":"屠龙·卷4 卡梅尔小镇与永固化风暴·第4幕 林年与林弦的凶杀游戏","短名":"卷4·卡梅尔小镇与永固化风暴·林年与林弦的凶杀游戏","篇":"卷4·卡梅尔小镇与永固化风暴","篇号":1,"幕号":4,"幕题":"林年与林弦的凶杀游戏","卷":"4","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["4-0104-01",20090204,20090204,"六亲不认暴打转校生与校长室训话","2009-02-04","常规主线","现实主线"],["4-0104-02",20090204,20090204,"奥卡姆剃刀、帐篷钉虐杀与《圣经》死法","2009-02-04","常规主线","现实主线"],["4-0104-03",20090204,20090204,"天罗地网诱饵阵与“两轮圆日”","2009-02-04","常规主线","现实主线"],["4-0104-04",20090204,20090204,"白蜡像天使、第三轮太阳与斩裂曜日","2009-02-04","常规主线","现实主线"],["4-0104-05",20090204,20090204,"尼伯龙根计划与“最后一天”","2009-02-04","常规主线","现实主线"],["4-0104-06",20090204,20090204,"8.2分金发数轴、旧情与“竖旗挡刀”","2009-02-04","常规主线","现实主线"]]},{"幕ID":"4/01/05","名":"屠龙·卷4 卡梅尔小镇与永固化风暴·第5幕 暴雨神道与1984复生之赌","短名":"卷4·卡梅尔小镇与永固化风暴·暴雨神道与1984复生之赌","篇":"卷4·卡梅尔小镇与永固化风暴","篇号":1,"幕号":5,"幕题":"暴雨神道与1984复生之赌","卷":"4","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["4-0105-01",20090204,20090204,"暴雨袭镇、劫军火库备战与体育馆阳谋","2009-02-04","常规主线","现实主线"],["4-0105-02",20090204,20090204,"摩西分雨“神道”、二度暴血与水刺虐杀","2009-02-04","常规主线","现实主线"],["4-0105-03",20090204,20090204,"八阶刹那、浮生交锋与九百米一赌","2009-02-04","常规主线","现实主线"],["4-0105-04",20090204,20090204,"“молодцы”惊变、天台危机与血字“1”","2009-02-04","常规主线","现实主线"],["4-0105-05",20090204,20090204,"维乐娃自裁救曼蒂与最后“十二点”","2009-02-04","常规主线","现实主线"]]},{"幕ID":"4/01/06","名":"屠龙·卷4 卡梅尔小镇与永固化风暴·第6幕 最后一战、效忠与皇帝迷宫","短名":"卷4·卡梅尔小镇与永固化风暴·最后一战、效忠与皇帝迷宫","篇":"卷4·卡梅尔小镇与永固化风暴","篇号":1,"幕号":6,"幕题":"最后一战、效忠与皇帝迷宫","卷":"4","起":20090204,"止":20091225,"起日":"2009-02-04","止日":"2009-12-25","事":[["4-0106-01",20090204,20090204,"出征学院、厨房亮明身份与操场斩局","2009-02-04","常规主线","现实主线"],["4-0106-02",20090204,20090204,"意面摊牌、复盘全局与曼蒂效忠","2009-02-04","常规主线","现实主线"],["4-0106-03",20090204,20090204,"三方对谈与“皇帝”组织核心情报","2009-02-04","常规主线","现实主线"],["4-0106-04",20090204,20090204,"迷宫收尾、影院“卵”裂解与戒律枪击","2009-02-04","常规主线","现实主线"],["4-0106-05",20091225,20091225,"床边六访与圣诞节警报","2009-12-25","常规主线","现实主线"]]},{"幕ID":"4/01/07","名":"屠龙·卷4 卡梅尔小镇与永固化风暴·第7幕 终身监禁、四个月回廊与高危言灵","短名":"卷4·卡梅尔小镇与永固化风暴·终身监禁、四个月回廊与高危言灵","篇":"卷4·卡梅尔小镇与永固化风暴","篇号":1,"幕号":7,"幕题":"终身监禁、四个月回廊与高危言灵","卷":"4","起":20091225,"止":20090204,"起日":"2009-12-25","止日":"2009-02-04","事":[["4-0107-01",20091225,20091225,"破舱苏醒、贤者之石秘闻与英灵殿审判","2009-12-25","常规主线","现实主线"],["4-0107-02",20090204,20090204,"康复重聚、昂热残红夜谈与切尔诺贝利真相","2009-02-04","常规主线","现实主线"],["4-0107-03",20090204,20090204,"钟楼血液样本实验与“蚕食”之谜","2009-02-04","常规主线","现实主线"],["4-0107-04",20090204,20090204,"雪原记忆回廊与叶列娜沉睡真相","2009-02-04","常规主线","现实主线"],["4-0107-05",20090204,20090204,"诺顿馆宿敌暗涌、303重聚与高危言灵君焰","2009-02-04","常规主线","现实主线"]]},{"幕ID":"4/01/08","名":"屠龙·卷4 卡梅尔小镇与永固化风暴·第8幕 洛朗家族指控与危险血统觐见","短名":"卷4·卡梅尔小镇与永固化风暴·洛朗家族指控与危险血统觐见","篇":"卷4·卡梅尔小镇与永固化风暴","篇号":1,"幕号":8,"幕题":"洛朗家族指控与危险血统觐见","卷":"4","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["4-0108-01",20090204,20090204,"淳咖啡暴血秘辛、月光杀人案与封神之路","2009-02-04","常规主线","现实主线"],["4-0108-02",20090204,20090204,"大雾候机闲聊与头等舱昂热站队摊牌","2009-02-04","常规主线","现实主线"],["4-0108-03",20090204,20090204,"赤脚屠夫标杆、时间零打雪仗与洛朗豪车棋局","2009-02-04","常规主线","现实主线"],["4-0108-04",20090204,20090204,"秘党紧急会议、日本录像指控与暴血论文","2009-02-04","常规主线","现实主线"],["4-0108-05",20090204,20090204,"大一S级觐见长老会与风暴前奏","2009-02-04","常规主线","现实主线"]]},{"幕ID":"4/01/09","名":"屠龙·卷4 卡梅尔小镇与永固化风暴·第9幕 复苏征兆、禁闭室暴动与出逃","短名":"卷4·卡梅尔小镇与永固化风暴·复苏征兆、禁闭室暴动与出逃","篇":"卷4·卡梅尔小镇与永固化风暴","篇号":1,"幕号":9,"幕题":"复苏征兆、禁闭室暴动与出逃","卷":"4","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["4-0109-01",20090204,20090204,"拆铃舌立威、血统摊牌与“尼伯龙根计划”","2009-02-04","常规主线","现实主线"],["4-0109-02",20090204,20090204,"套房密谈、昂热撮合与“第二道保险”","2009-02-04","常规主线","现实主线"],["4-0109-03",20090204,20090204,"禁闭室斗殴、言灵血泉与“皇帝”密晤","2009-02-04","常规主线","现实主线"],["4-0109-04",20100120,20100120,"开学暴动追捕令与演习场双枪封神","2010-01-20","常规主线","现实主线"],["4-0109-05",20090204,20090204,"白帝城下潜部署与CC1000诺玛奇刊","2009-02-04","常规主线","现实主线"]]},{"幕ID":"4/01/10","名":"屠龙·卷4 卡梅尔小镇与永固化风暴·第10幕 博物馆圣婴与布鲁克林地下赛车","短名":"卷4·卡梅尔小镇与永固化风暴·博物馆圣婴与布鲁克林地下赛车","篇":"卷4·卡梅尔小镇与永固化风暴","篇号":1,"幕号":10,"幕题":"博物馆圣婴与布鲁克林地下赛车","卷":"4","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["4-0110-01",20090204,20090204,"芝加哥宾利、云端谈心与大都会闭馆密晤","2009-02-04","常规主线","现实主线"],["4-0110-02",20090204,20090204,"《圣母与圣婴》诡谲解说与林弦反客为主","2009-02-04","常规主线","现实主线"],["4-0110-03",20090204,20090204,"东河畔求婚试探与唐人街金玫瑰旗袍","2009-02-04","常规主线","现实主线"],["4-0110-04",20090204,20090204,"凌晨密信与Horsepower提走One：1","2009-02-04","常规主线","现实主线"],["4-0110-05",20090204,20090204,"布鲁克林追捕档案与“布鲁克林潮热”","2009-02-04","常规主线","现实主线"]]},{"幕ID":"4/01/11","名":"屠龙·卷4 卡梅尔小镇与永固化风暴·第11幕 布鲁克林潮热、凤头百灵与全城封锁","短名":"卷4·卡梅尔小镇与永固化风暴·布鲁克林潮热、凤头百灵与全城封锁","篇":"卷4·卡梅尔小镇与永固化风暴","篇号":1,"幕号":11,"幕题":"布鲁克林潮热、凤头百灵与全城封锁","卷":"4","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["4-0111-01",20090204,20090204,"布鲁克林潮热与林弦“侧写”","2009-02-04","常规主线","现实主线"],["4-0111-02",20090204,20090204,"后巷密谈、吧台拔枪与多姆现身","2009-02-04","常规主线","现实主线"],["4-0111-03",20090204,20090204,"凤头百灵、警网封锁与《DejaVu》飙车","2009-02-04","常规主线","现实主线"],["4-0111-04",20090204,20090204,"铁柱清障、时间零突进与帝国大厦夺车","2009-02-04","常规主线","现实主线"],["4-0111-05",20090204,20090204,"白石桥永固化与十狱暴动秘辛","2009-02-04","常规主线","现实主线"]]},{"幕ID":"4/01/12","名":"屠龙·卷4 卡梅尔小镇与永固化风暴·第12幕 交接接机与向冷酷兄长背叛","短名":"卷4·卡梅尔小镇与永固化风暴·交接接机与向冷酷兄长背叛","篇":"卷4·卡梅尔小镇与永固化风暴","篇号":1,"幕号":12,"幕题":"交接接机与向冷酷兄长背叛","卷":"4","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["4-0112-01",20090204,20090204,"多姆复仇誓言、两月宽限与“网恋女友”曝光","2009-02-04","常规主线","现实主线"],["4-0112-02",20090204,20090204,"灰狗巴士交接与叶胜、酒德亚纪潜水伏笔","2009-02-04","常规主线","现实主线"],["4-0112-03",20090204,20090204,"白石隆浩档案与羽田机场黄鸭接机","2009-02-04","常规主线","现实主线"],["4-0112-04",20090204,20090204,"羽田封锁与“向冷酷兄长的背叛”","2009-02-04","常规主线","现实主线"],["4-0112-05",20090204,20090204,"大田区谈心、涩谷换装与迪士尼金色公主","2009-02-04","常规主线","现实主线"]]},{"幕ID":"4/01/13","名":"屠龙·卷4 卡梅尔小镇与永固化风暴·第13幕 卡通城追击与正义刀术决战","短名":"卷4·卡梅尔小镇与永固化风暴·卡通城追击与正义刀术决战","篇":"卷4·卡梅尔小镇与永固化风暴","篇号":1,"幕号":13,"幕题":"卡通城追击与正义刀术决战","卷":"4","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["4-0113-01",20090204,20090204,"尊享导览、神秘奖券与paco幕后控场","2009-02-04","常规主线","现实主线"],["4-0113-02",20090204,20090204,"金发执念、黑道“公司团建”与苏丹王子登台","2009-02-04","常规主线","现实主线"],["4-0113-03",20090204,20090204,"人工湖破围、三公主茶话会与“沉睡魔咒”破局","2009-02-04","常规主线","现实主线"],["4-0113-04",20090204,20090204,"卡通城游园车追击与加勒比海盗隧道刀术决战","2009-02-04","常规主线","现实主线"],["4-0113-05",20090204,20090204,"黑珍珠号四番八相与斜桅“借位拥吻”谢幕","2009-02-04","常规主线","现实主线"]]},{"幕ID":"4/01/14","名":"屠龙·卷4 卡梅尔小镇与永固化风暴·第14幕 白石隆浩大逃亡与龙马熏之皇","短名":"卷4·卡梅尔小镇与永固化风暴·白石隆浩大逃亡与龙马熏之皇","篇":"卷4·卡梅尔小镇与永固化风暴","篇号":1,"幕号":14,"幕题":"白石隆浩大逃亡与龙马熏之皇","卷":"4","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["4-0114-01",20090204,20090204,"交野市离家少女与“大久保良一”骗局","2009-02-04","常规主线","现实主线"],["4-0114-02",20090204,20090204,"“Tamao”便当客、1303室逆转与“血”药死局","2009-02-04","常规主线","现实主线"],["4-0114-03",20090204,20090204,"SAT强袭、肉身扑雷与伪装特警狙杀","2009-02-04","常规主线","现实主线"],["4-0114-04",20090204,20090204,"威尼斯大厦放血、五人脚步与阿帕奇天降","2009-02-04","常规主线","现实主线"],["4-0114-05",20090204,20090204,"龙马熏护航、高空跃落与“年轻之皇”","2009-02-04","常规主线","现实主线"]]},{"幕ID":"4/01/15","名":"屠龙·卷4 卡梅尔小镇与永固化风暴·第15幕 将棋祝酒与潜水集体灵视","短名":"卷4·卡梅尔小镇与永固化风暴·将棋祝酒与潜水集体灵视","篇":"卷4·卡梅尔小镇与永固化风暴","篇号":1,"幕号":15,"幕题":"将棋祝酒与潜水集体灵视","卷":"4","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["4-0115-01",20090204,20090204,"良一催眠释怀与白石隆浩酷刑","2009-02-04","常规主线","现实主线"],["4-0115-02",20090204,20090204,"三局将棋屠杀与血统重测试探","2009-02-04","常规主线","现实主线"],["4-0115-03",20090204,20090204,"宗师“毕业传授”之谜与“归来仍是少年”","2009-02-04","常规主线","现实主线"],["4-0115-04",20090204,20090204,"京川舞新生、九阶刹那清剿与金色幻影","2009-02-04","常规主线","现实主线"],["4-0115-05",20090204,20090204,"江佩玖司南定龙穴与摩尼亚赫号集体灵视","2009-02-04","常规主线","现实主线"]]}]},{"名":"5","标题":"卷5 · 弃族之瞳与明珠塔","幕":[{"幕ID":"5/01/01","名":"屠龙·卷5 弃族之瞳与明珠塔·第1幕 路明非高中与志愿面包梦蝶","短名":"卷5·弃族之瞳与明珠塔·路明非高中与志愿面包梦蝶","篇":"卷5·弃族之瞳与明珠塔","篇号":1,"幕号":1,"幕题":"路明非高中与志愿面包梦蝶","卷":"5","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["5-0101-01",20090204,20090204,"《是谁杀了赵先生》片场“搞笑角色”","2009-02-04","常规主线","现实主线"],["5-0101-02",20090204,20090204,"走廊暗恋、志愿调查与“面包”传言","2009-02-04","常规主线","现实主线"],["5-0101-03",20090204,20090204,"黑网吧连线林年与隐晦警告","2009-02-04","常规主线","现实主线"],["5-0101-04",20090204,20090204,"厕所截胡五彩注射器","2009-02-04","常规主线","现实主线"],["5-0101-05",20090204,20090204,"失眠踌躇、谎掩同窗与暴雨梦蝶","2009-02-04","常规主线","现实主线"]]},{"幕ID":"5/01/02","名":"屠龙·卷5 弃族之瞳与明珠塔·第2幕 Scanner Sweep觉醒与编外小组","短名":"卷5·弃族之瞳与明珠塔·Scanner Sweep觉醒与编外小组","篇":"卷5·弃族之瞳与明珠塔","篇号":1,"幕号":2,"幕题":"Scanner Sweep觉醒与编外小组","卷":"5","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["5-0102-01",20090204,20090204,"弃族命运与深水百米巨影","2009-02-04","常规主线","现实主线"],["5-0102-02",20090204,20090204,"解封Scanner Sweep与坠落闪回","2009-02-04","常规主线","现实主线"],["5-0102-03",20090204,20090204,"作弊码照入现实与三围探测","2009-02-04","常规主线","现实主线"],["5-0102-04",20090204,20090204,"碎花伞将告白与血红死侍拦截","2009-02-04","常规主线","现实主线"],["5-0102-05",20090204,20090204,"一级警督程怀周血战“浅度死侍”","2009-02-04","常规主线","现实主线"],["5-0102-06",20090204,20090204,"负伤审讯、林年错位与注射器逼问","2009-02-04","常规主线","现实主线"]]},{"幕ID":"5/01/03","名":"屠龙·卷5 弃族之瞳与明珠塔·第3幕 面包重水、塔班雇主与心理辅导","短名":"卷5·弃族之瞳与明珠塔·面包重水、塔班雇主与心理辅导","篇":"卷5·弃族之瞳与明珠塔","篇号":1,"幕号":3,"幕题":"面包重水、塔班雇主与心理辅导","卷":"5","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["5-0103-01",20090204,20090204,"社死坦白与“面包/进化药”真相","2009-02-04","常规主线","现实主线"],["5-0103-02",20090204,20090204,"镜影叹息与断臂血案","2009-02-04","常规主线","现实主线"],["5-0103-03",20090204,20090204,"影缝追杀、掷鞋与言灵·重水","2009-02-04","常规主线","现实主线"],["5-0103-04",20090204,20090204,"林年荡平“塔班”与清算违约","2009-02-04","常规主线","现实主线"],["5-0103-05",20090204,20090204,"校董封锁、水蛭变种与校长托付","2009-02-04","常规主线","现实主线"],["5-0103-06",20090204,20090204,"富山雅史“言灵·催眠”失效","2009-02-04","常规主线","现实主线"]]},{"幕ID":"5/01/04","名":"屠龙·卷5 弃族之瞳与明珠塔·第4幕 窃听器做局与明珠塔异变","短名":"卷5·弃族之瞳与明珠塔·窃听器做局与明珠塔异变","篇":"卷5·弃族之瞳与明珠塔","篇号":1,"幕号":4,"幕题":"窃听器做局与明珠塔异变","卷":"5","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["5-0104-01",20090204,20090204,"陈雯雯失踪满月与暗塞纸条","2009-02-04","常规主线","现实主线"],["5-0104-02",20090204,20090204,"苏家拆窃听器与CK反受雇","2009-02-04","常规主线","现实主线"],["5-0104-03",20090204,20090204,"试验品黑幕、校董放线与明珠塔请柬","2009-02-04","常规主线","现实主线"],["5-0104-04",20090204,20090204,"冒名赴塔与洛朗注资之谜","2009-02-04","常规主线","现实主线"],["5-0104-05",20090204,20090204,"真迹画廊、假面大厅与“全问号”大神","2009-02-04","常规主线","现实主线"],["5-0104-06",20090204,20090204,"四怪谈拼图与白西装主持登台","2009-02-04","常规主线","现实主线"]]},{"幕ID":"5/01/05","名":"屠龙·卷5 弃族之瞳与明珠塔·第5幕 死侍军团、Ⅲ型产品与肉搏乱战","短名":"卷5·弃族之瞳与明珠塔·死侍军团、Ⅲ型产品与肉搏乱战","篇":"卷5·弃族之瞳与明珠塔","篇号":1,"幕号":5,"幕题":"死侍军团、Ⅲ型产品与肉搏乱战","卷":"5","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["5-0105-01",20090204,20090204,"水蛭药剂与Ⅰ型量产死侍出笼","2009-02-04","常规主线","现实主线"],["5-0105-02",20090204,20090204,"Ⅱ型死侍、Paco“言灵·副本”与白衣金发女孩","2009-02-04","常规主线","现实主线"],["5-0105-03",20090204,20090204,"卫星遭劫持、底牌暗涌与陈雯雯现身","2009-02-04","常规主线","现实主线"],["5-0105-04",20090204,20090204,"Ⅲ型人造混血种、林年摘面具与连刀秒杀Paco","2009-02-04","常规主线","现实主线"],["5-0105-05",20090204,20090204,"“龙骨状态”肉搏屠七侍与窗外死侍大潮","2009-02-04","常规主线","现实主线"]]},{"幕ID":"5/01/06","名":"屠龙·卷5 弃族之瞳与明珠塔·第6幕 魔鬼天使、皇帝庇护与禁忌之匙","短名":"卷5·弃族之瞳与明珠塔·魔鬼天使、皇帝庇护与禁忌之匙","篇":"卷5·弃族之瞳与明珠塔","篇号":1,"幕号":6,"幕题":"魔鬼天使、皇帝庇护与禁忌之匙","卷":"5","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["5-0106-01",20090204,20090204,"撤离遇阻与小魔鬼突现","2009-02-04","常规主线","现实主线"],["5-0106-02",20090204,20090204,"魔鬼与“天使”交锋","2009-02-04","常规主线","现实主线"],["5-0106-03",20090204,20090204,"《天鹅湖》与黄金瞳苏醒","2009-02-04","常规主线","现实主线"],["5-0106-04",20090204,20090204,"逆转分解与纪元竞赛","2009-02-04","常规主线","现实主线"],["5-0106-05",20090204,20090204,"半秒处刑、毁药调酒与跃井登顶","2009-02-04","常规主线","现实主线"],["5-0106-06",20090204,20090204,"世界树死侍与“大图书馆”","2009-02-04","常规主线","现实主线"]]},{"幕ID":"5/01/07","名":"屠龙·卷5 弃族之瞳与明珠塔·第7幕 特别汇报复盘与维乐娃面试","短名":"卷5·弃族之瞳与明珠塔·特别汇报复盘与维乐娃面试","篇":"卷5·弃族之瞳与明珠塔","篇号":1,"幕号":7,"幕题":"特别汇报复盘与维乐娃面试","卷":"5","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["5-0107-01",20090204,20090204,"拒绝对弈、炽日斩侍与“妹妹”告别","2009-02-04","常规主线","现实主线"],["5-0107-02",20090204,20090204,"卡尔殿后、割腕诱敌与二度暴血屠杀","2009-02-04","常规主线","现实主线"],["5-0107-03",20090204,20090204,"青鳞护花与打断富山雅史","2009-02-04","常规主线","现实主线"],["5-0107-04",20090204,20090204,"“特别汇报”、科学科普与招生邀约","2009-02-04","常规主线","现实主线"],["5-0107-05",20090204,20090204,"十八岁庆生预言与校董黑手复盘","2009-02-04","常规主线","现实主线"]]},{"幕ID":"5/01/08","名":"屠龙·卷5 弃族之瞳与明珠塔·第8幕 考官交锋、别墅训练与退路","短名":"卷5·弃族之瞳与明珠塔·考官交锋、别墅训练与退路","篇":"卷5·弃族之瞳与明珠塔","篇号":1,"幕号":8,"幕题":"考官交锋、别墅训练与退路","卷":"5","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["5-0108-01",20090204,20090204,"紫罗兰邀请函与父母夜话","2009-02-04","常规主线","现实主线"],["5-0108-02",20090204,20090204,"班群轰动、盗号试探与维乐娃密谈","2009-02-04","常规主线","现实主线"],["5-0108-03",20090204,20090204,"丽晶候考与林弦空降","2009-02-04","常规主线","现实主线"],["5-0108-04",20090204,20090204,"苏晓樯与路明非的考官交锋","2009-02-04","常规主线","现实主线"],["5-0108-05",20090204,20090204,"卡死入学、古德里安跳脚与苏家别墅","2009-02-04","常规主线","现实主线"]]},{"幕ID":"5/01/09","名":"屠龙·卷5 弃族之瞳与明珠塔·第9幕 远梦赴美与伊利诺伊入学辅导","短名":"卷5·弃族之瞳与明珠塔·远梦赴美与伊利诺伊入学辅导","篇":"卷5·弃族之瞳与明珠塔","篇号":1,"幕号":9,"幕题":"远梦赴美与伊利诺伊入学辅导","卷":"5","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["5-0109-01",20090204,20090204,"叶列娜赌约与诺玛入学宣誓","2009-02-04","常规主线","现实主线"],["5-0109-02",20090204,20090204,"剑道暴打特训与天台留“退路”","2009-02-04","常规主线","现实主线"],["5-0109-03",20090204,20090204,"表白夜话、洗手间梦碎与直升机赴美","2009-02-04","常规主线","现实主线"],["5-0109-04",20090204,20090204,"“交换”诡梦与CC1000次快车辅导","2009-02-04","常规主线","现实主线"],["5-0109-05",20090204,20090204,"心理部苏醒与次代种龙鳞赌约","2009-02-04","常规主线","现实主线"]]},{"幕ID":"5/01/10","名":"屠龙·卷5 弃族之瞳与明珠塔·第10幕 三人寝室、那一千年完了与抢亲","短名":"卷5·弃族之瞳与明珠塔·三人寝室、那一千年完了与抢亲","篇":"卷5·弃族之瞳与明珠塔","篇号":1,"幕号":10,"幕题":"三人寝室、那一千年完了与抢亲","卷":"5","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["5-0110-01",20090204,20090204,"摩尼亚赫号、钻机与陈家“钥匙”","2009-02-04","常规主线","现实主线"],["5-0110-02",20090204,20090204,"303寝室、龙鳞赌局与论坛核爆","2009-02-04","常规主线","现实主线"],["5-0110-03",20090204,20090204,"女生单间秘史与灵魂“微调”","2009-02-04","常规主线","现实主线"],["5-0110-04",20090204,20090204,"《那一千年完了》末日黄沙异象","2009-02-04","常规主线","现实主线"],["5-0110-05",20090204,20090204,"图书馆押题、双梦互证与社团“抢亲”","2009-02-04","常规主线","现实主线"]]},{"幕ID":"5/01/11","名":"屠龙·卷5 弃族之瞳与明珠塔·第11幕 路明非争夺战、零与老唐EVA","短名":"卷5·弃族之瞳与明珠塔·路明非争夺战、零与老唐EVA","篇":"卷5·弃族之瞳与明珠塔","篇号":1,"幕号":11,"幕题":"路明非争夺战、零与老唐EVA","卷":"5","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["5-0111-01",20090204,20090204,"303“绑架”与花园火并","2009-02-04","常规主线","现实主线"],["5-0111-02",20090204,20090204,"女厕奇遇、零的闺房与备注“Матвей”","2009-02-04","常规主线","现实主线"],["5-0111-03",20090204,20090204,"女装突围与穆斯贝尔海姆林双王对峙","2009-02-04","常规主线","现实主线"],["5-0111-04",20090204,20090204,"图书馆押题、初见零与“夔门计划”急电","2009-02-04","常规主线","现实主线"],["5-0111-05",20090204,20090204,"狮心会连冠、芬格尔开盘与老唐三峡噩梦","2009-02-04","常规主线","现实主线"]]},{"幕ID":"5/01/12","名":"屠龙·卷5 弃族之瞳与明珠塔·第12幕 3E考试灵视尼伯龙根与游戏","短名":"卷5·弃族之瞳与明珠塔·3E考试灵视尼伯龙根与游戏","篇":"卷5·弃族之瞳与明珠塔","篇号":1,"幕号":12,"幕题":"3E考试灵视尼伯龙根与游戏","卷":"5","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["5-0112-01",20090204,20090204,"冰窖负四十层与EVA密谈","2009-02-04","常规主线","现实主线"],["5-0112-02",20090204,20090204,"苏茜护航、拜师曼施坦因与奇兰求签","2009-02-04","常规主线","现实主线"],["5-0112-03",20090204,20090204,"数据扫描、第五钢琴协奏曲与小魔鬼现身","2009-02-04","常规主线","现实主线"],["5-0112-04",20090204,20090204,"瓦特阿尔海姆广播与青铜树海避难所","2009-02-04","常规主线","现实主线"],["5-0112-05",20090204,20090204,"五年绝望、三峡龙骸与左轮“公投”前夜","2009-02-04","常规主线","现实主线"]]}]},{"名":"6","标题":"卷6 · 青铜城、入侵夜与白帝城","幕":[{"幕ID":"6/01/01","名":"屠龙·卷6 青铜城、入侵夜与白帝城·第1幕 三峡迫降、正统姐妹与历史正文","短名":"卷6·青铜城、入侵夜与白帝城·三峡迫降、正统姐妹与历史正文","篇":"卷6·青铜城、入侵夜与白帝城","篇号":1,"幕号":1,"幕题":"三峡迫降、正统姐妹与历史正文","卷":"6","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["6-0101-01",20090204,20090204,"尼伯龙根轮盘赌、赵孟华赴死与三峡夜航","2009-02-04","常规主线","现实主线"],["6-0101-02",20090204,20090204,"暴风雨硬着陆与战前简报","2009-02-04","常规主线","现实主线"],["6-0101-03",20090204,20090204,"指天仪借器、酒德麻衣与钻通岩层","2009-02-04","常规主线","现实主线"],["6-0101-04",20090204,20090204,"抵达青铜巨壁、活灵开门与血滴试探","2009-02-04","常规主线","现实主线"],["6-0101-05",20090204,20090204,"巨齿轮、穹顶龙文与“浮生”入城","2009-02-04","常规主线","现实主线"]]},{"幕ID":"6/01/02","名":"屠龙·卷6 青铜城、入侵夜与白帝城·第2幕 门与钥匙、蛙人袭杀与龙侍斩龙","短名":"卷6·青铜城、入侵夜与白帝城·门与钥匙、蛙人袭杀与龙侍斩龙","篇":"卷6·青铜城、入侵夜与白帝城","篇号":1,"幕号":2,"幕题":"门与钥匙、蛙人袭杀与龙侍斩龙","卷":"6","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["6-0102-01",20090204,20090204,"“门”与大图书馆、巨蛇像与东汉骨海","2009-02-04","常规主线","现实主线"],["6-0102-02",20090204,20090204,"黄金瞳蛙人、手榴弹与江底“呼吸”","2009-02-04","常规主线","现实主线"],["6-0102-03",20090204,20090204,"黄铜罐“茧”、七宗罪与指天仪破局","2009-02-04","常规主线","现实主线"],["6-0102-04",20090204,20090204,"二度暴血、炼金领域与抽肋为刀","2009-02-04","常规主线","现实主线"],["6-0102-05",20090204,20090204,"13号幻听逃生与叶胜永封青铜壁后","2009-02-04","常规主线","现实主线"]]},{"幕ID":"6/01/03","名":"屠龙·卷6 青铜城、入侵夜与白帝城·第3幕 第二次契约、黄铜球与底线终局","短名":"卷6·青铜城、入侵夜与白帝城·第二次契约、黄铜球与底线终局","篇":"卷6·青铜城、入侵夜与白帝城","篇号":1,"幕号":3,"幕题":"第二次契约、黄铜球与底线终局","卷":"6","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["6-0103-01",20090204,20090204,"螺旋铜柱图书室、影鬼癸烬守船与怒龙升天","2009-02-04","常规主线","现实主线"],["6-0103-02",20090204,20090204,"七宗罪苏醒、审判之剑与一刀两断","2009-02-04","常规主线","现实主线"],["6-0103-03",20090204,20090204,"金发女孩、黄铜球与路明非跨洋“开图”","2009-02-04","常规主线","现实主线"],["6-0103-04",20090204,20090204,"“浮生”瞬救、昂热降临与时间零终局","2009-02-04","常规主线","现实主线"],["6-0103-05",20090204,20090204,"暗红玫瑰、谈判底线与白衣背剑客","2009-02-04","常规主线","现实主线"]]},{"幕ID":"6/01/04","名":"屠龙·卷6 青铜城、入侵夜与白帝城·第4幕 李获月现身与十年旧事（上中下尾）","短名":"卷6·青铜城、入侵夜与白帝城·李获月现身与十年旧事（上中下尾）","篇":"卷6·青铜城、入侵夜与白帝城","篇号":1,"幕号":4,"幕题":"李获月现身与十年旧事（上中下尾）","卷":"6","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["6-0104-01",20090204,20090204,"李获月登场、三百年食尸鬼与“剑御”破舰","2009-02-04","常规主线","现实主线"],["6-0104-02",20090204,20090204,"特快棋局、黄铜球与红松林月台一吻","2009-02-04","常规主线","现实主线"],["6-0104-03",20090204,20090204,"心理部直邮信件与尘封药香","2009-02-04","常规主线","现实主线"],["6-0104-04",20090204,20090204,"记忆抹除与雨夜觉醒血系结罗","2009-02-04","常规主线","现实主线"],["6-0104-05",20090204,20090204,"1号港死战、襄阳周家与虎狼药真相","2009-02-04","常规主线","现实主线"]]},{"幕ID":"6/01/05","名":"屠龙·卷6 青铜城、入侵夜与白帝城·第5幕 永生之茧、灵魂探戈与入侵前夜","短名":"卷6·青铜城、入侵夜与白帝城·永生之茧、灵魂探戈与入侵前夜","篇":"卷6·青铜城、入侵夜与白帝城","篇号":1,"幕号":5,"幕题":"永生之茧、灵魂探戈与入侵前夜","卷":"6","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["6-0105-01",20090204,20090204,"303寝室夜谈、钟楼密议与“尼伯龙根计划”","2009-02-04","常规主线","现实主线"],["6-0105-02",20090204,20090204,"维乐娃试探、黑裙舞伴与林弦煮药","2009-02-04","常规主线","现实主线"],["6-0105-03",20090204,20090204,"绝对零度、“永生之茧”与零点解剖","2009-02-04","常规主线","现实主线"],["6-0105-04",20090204,20090204,"《一步之遥》、金发女孩夺舞与咬唇之吻","2009-02-04","常规主线","现实主线"],["6-0105-05",20090204,20090204,"天眼死角、B计划与死寂零点","2009-02-04","常规主线","现实主线"]]},{"幕ID":"6/01/06","名":"屠龙·卷6 青铜城、入侵夜与白帝城·第6幕 安铂馆停电、阳雷磁化与楚子航君焰","短名":"卷6·青铜城、入侵夜与白帝城·安铂馆停电、阳雷磁化与楚子航君焰","篇":"卷6·青铜城、入侵夜与白帝城","篇号":1,"幕号":6,"幕题":"安铂馆停电、阳雷磁化与楚子航君焰","卷":"6","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["6-0106-01",20090204,20090204,"恺撒演说、Paco现身与大停电红色警戒","2009-02-04","常规主线","现实主线"],["6-0106-02",20090204,20090204,"Paco来电、维乐娃遇刺与伞中刀出鞘","2009-02-04","常规主线","现实主线"],["6-0106-03",20090204,20090204,"碳化雕像与路芬锁定凶手","2009-02-04","常规主线","现实主线"],["6-0106-04",20090204,20090204,"丝袜好汉与安铂馆夷平","2009-02-04","常规主线","现实主线"],["6-0106-05",20090204,20090204,"恺撒暴血拖延与楚子航君焰降临","2009-02-04","常规主线","现实主线"]]},{"幕ID":"6/01/07","名":"屠龙·卷6 青铜城、入侵夜与白帝城·第7幕 控制室之变、林弦蜕变与蝴蝶起源","短名":"卷6·青铜城、入侵夜与白帝城·控制室之变、林弦蜕变与蝴蝶起源","篇":"卷6·青铜城、入侵夜与白帝城","篇号":1,"幕号":7,"幕题":"控制室之变、林弦蜕变与蝴蝶起源","卷":"6","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["6-0107-01",20090204,20090204,"控制室聚首、楚子航汇报与明珠塔泄密真相","2009-02-04","常规主线","现实主线"],["6-0107-02",20090204,20090204,"虎狼剧毒、血统蜕变与极夜灵视","2009-02-04","常规主线","现实主线"],["6-0107-03",20090204,20090204,"“蝴蝶计划”与言灵·起源档案","2009-02-04","常规主线","现实主线"],["6-0107-04",20090204,20090204,"深层指令锁死与诺玛建模反转","2009-02-04","常规主线","现实主线"],["6-0107-05",20090204,20090204,"毒牙爆灯反杀与“算无遗漏”","2009-02-04","常规主线","现实主线"]]},{"幕ID":"6/01/08","名":"屠龙·卷6 青铜城、入侵夜与白帝城·第8幕 花开觐见、康斯坦丁与龙王狙击战","短名":"卷6·青铜城、入侵夜与白帝城·花开觐见、康斯坦丁与龙王狙击战","篇":"卷6·青铜城、入侵夜与白帝城","篇号":1,"幕号":8,"幕题":"花开觐见、康斯坦丁与龙王狙击战","卷":"6","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["6-0108-01",20090204,20090204,"图书馆补枪、梧桐“花开”与教堂斩金刚界","2009-02-04","常规主线","现实主线"],["6-0108-02",20090204,20090204,"铁之森重逢曼蒂与双生君王秘辛","2009-02-04","常规主线","现实主线"],["6-0108-03",20090204,20090204,"阿尔伯塔复生、EVA受制与“涅槃”解剖","2009-02-04","常规主线","现实主线"],["6-0108-04",20090204,20090204,"水族馆机锋与侏罗纪“上龙”破壁","2009-02-04","常规主线","现实主线"],["6-0108-05",20090204,20090204,"钟楼拷问、诺顿心血醒王与坠龙狙击战","2009-02-04","常规主线","现实主线"]]},{"幕ID":"6/01/09","名":"屠龙·卷6 青铜城、入侵夜与白帝城·第9幕 第二套屠龙计划、契约交换与登基黄昏","短名":"卷6·青铜城、入侵夜与白帝城·第二套屠龙计划、契约交换与登基黄昏","篇":"卷6·青铜城、入侵夜与白帝城","篇号":1,"幕号":9,"幕题":"第二套屠龙计划、契约交换与登基黄昏","卷":"6","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["6-0109-01",20090204,20090204,"弗里嘉阻断、君焰·五煸与启动第二套计划","2009-02-04","常规主线","现实主线"],["6-0109-02",20090204,20090204,"十阶刹那、罪与罚死笼与软流层活火山","2009-02-04","常规主线","现实主线"],["6-0109-03",20090204,20090204,"三度暴血斩阿耆尼、巨人之枪与浮士德契约","2009-02-04","常规主线","现实主线"],["6-0109-04",20090204,20090204,"钟楼下密谈与叶列娜、皇帝旧约揭秘","2009-02-04","常规主线","现实主线"],["6-0109-05",20090204,20090204,"浮生、四度暴血、八岐觉醒与龙骨十字","2009-02-04","常规主线","现实主线"]]},{"幕ID":"6/01/10","名":"屠龙·卷6 青铜城、入侵夜与白帝城·第10幕 战后传唤、青铜计划与最强组合","短名":"卷6·青铜城、入侵夜与白帝城·战后传唤、青铜计划与最强组合","篇":"卷6·青铜城、入侵夜与白帝城","篇号":1,"幕号":10,"幕题":"战后传唤、青铜计划与最强组合","卷":"6","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["6-0110-01",20090204,20090204,"灾后营地、兰斯洛特传唤与白色大帐篷","2009-02-04","常规主线","现实主线"],["6-0110-02",20090204,20090204,"S级机密会、“龙王血之哀”与青铜计划阳谋","2009-02-04","常规主线","现实主线"],["6-0110-03",20090204,20090204,"303揭晓最强组合与住院部月夜一吻","2009-02-04","常规主线","现实主线"],["6-0110-04",20090204,20090204,"执行部驳回调岗、“造神计划”与后山审讯部","2009-02-04","常规主线","现实主线"],["6-0110-05",20090204,20090204,"纯白无影室“皇帝”降临与诺顿遗产谈判","2009-02-04","常规主线","现实主线"]]},{"幕ID":"6/01/11","名":"屠龙·卷6 青铜城、入侵夜与白帝城·第11幕 罗纳德·唐、剑仙与夔门飓风汇合","短名":"卷6·青铜城、入侵夜与白帝城·罗纳德·唐、剑仙与夔门飓风汇合","篇":"卷6·青铜城、入侵夜与白帝城","篇号":1,"幕号":11,"幕题":"罗纳德·唐、剑仙与夔门飓风汇合","卷":"6","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["6-0111-01",20090204,20090204,"老唐末次诊疗与血药U盘","2009-02-04","常规主线","现实主线"],["6-0111-02",20090204,20090204,"303寝室与老唐留言","2009-02-04","常规主线","现实主线"],["6-0111-03",20090204,20090204,"周正对峙李获月与剑仙东去","2009-02-04","常规主线","现实主线"],["6-0111-04",20090204,20090204,"御舰术死斗与十重君焰","2009-02-04","常规主线","现实主线"],["6-0111-05",20090204,20090204,"飓风淹夔门与龙王请柬","2009-02-04","常规主线","现实主线"],["6-0111-06",20090204,20090204,"青乌尼伯龙根与营帐拦刃","2009-02-04","常规主线","现实主线"]]},{"幕ID":"6/01/12","名":"屠龙·卷6 青铜城、入侵夜与白帝城·第12幕 诡异启程、魂灵与白帝城下潜试炼","短名":"卷6·青铜城、入侵夜与白帝城·诡异启程、魂灵与白帝城下潜试炼","篇":"卷6·青铜城、入侵夜与白帝城","篇号":1,"幕号":12,"幕题":"诡异启程、魂灵与白帝城下潜试炼","卷":"6","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["6-0112-01",20090204,20090204,"重拳逐出李获月与诡异启程","2009-02-04","常规主线","现实主线"],["6-0112-02",20090204,20090204,"编组、风暴鱼雷与水下圣咏","2009-02-04","常规主线","现实主线"],["6-0112-03",20090204,20090204,"尸守狂潮与“言灵·八岐”首现","2009-02-04","常规主线","现实主线"],["6-0112-04",20090204,20090204,"定蛇屠宰、鬼打墙与双S级下潜","2009-02-04","常规主线","现实主线"],["6-0112-05",20090204,20090204,"叶列娜显形与黑卡合作暗示","2009-02-04","常规主线","现实主线"],["6-0112-06",20090204,20090204,"老唐真身、天象定格与七宗罪反叛","2009-02-04","常规主线","现实主线"]]},{"幕ID":"6/01/13","名":"屠龙·卷6 青铜城、入侵夜与白帝城·第13幕 罪与罚反叛、龙王酒席与剜心八岐","短名":"卷6·青铜城、入侵夜与白帝城·罪与罚反叛、龙王酒席与剜心八岐","篇":"卷6·青铜城、入侵夜与白帝城","篇号":1,"幕号":13,"幕题":"罪与罚反叛、龙王酒席与剜心八岐","卷":"6","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["6-0113-01",20090204,20090204,"七剑贯体、八岐锁命与徒手拔剑","2009-02-04","常规主线","现实主线"],["6-0113-02",20090204,20090204,"玉方彝、玉觚与故乡之问","2009-02-04","常规主线","现实主线"],["6-0113-03",20090204,20090204,"言灵·天火与勇敢者的游戏","2009-02-04","常规主线","现实主线"],["6-0113-04",20090204,20090204,"剜心疗伤、盐柱蜕鳞与作弊揭秘","2009-02-04","常规主线","现实主线"],["6-0113-05",20090204,20090204,"言灵禁区与曼蒂携棺而至","2009-02-04","常规主线","现实主线"],["6-0113-06",20090204,20090204,"路明非立约、复数套阵与玉含金属","2009-02-04","常规主线","现实主线"]]},{"幕ID":"6/01/14","名":"屠龙·卷6 青铜城、入侵夜与白帝城·第14幕 跟进下潜入渊、尸变刽子手与绝境","短名":"卷6·青铜城、入侵夜与白帝城·跟进下潜入渊、尸变刽子手与绝境","篇":"卷6·青铜城、入侵夜与白帝城","篇号":1,"幕号":14,"幕题":"跟进下潜入渊、尸变刽子手与绝境","卷":"6","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["6-0114-01",20090204,20090204,"首充契约、作弊码与形单影只","2009-02-04","常规主线","现实主线"],["6-0114-02",20090204,20090204,"曼蒂携康斯坦丁棺椁逼宫","2009-02-04","常规主线","现实主线"],["6-0114-03",20090204,20090204,"CD组护棺下潜","2009-02-04","常规主线","现实主线"],["6-0114-04",20090204,20090204,"双线逆转","2009-02-04","常规主线","现实主线"],["6-0114-05",20090204,20090204,"绝境扛棺","2009-02-04","常规主线","现实主线"],["6-0114-06",20090204,20090204,"规则崩毁龙形破土","2009-02-04","常规主线","现实主线"]]},{"幕ID":"6/01/15","名":"屠龙·卷6 青铜城、入侵夜与白帝城·第15幕 老唐诺顿、龙骨十字与生离死聚","短名":"卷6·青铜城、入侵夜与白帝城·老唐诺顿、龙骨十字与生离死聚","篇":"卷6·青铜城、入侵夜与白帝城","篇号":1,"幕号":15,"幕题":"老唐诺顿、龙骨十字与生离死聚","卷":"6","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["6-0115-01",20090204,20090204,"土猫、血药与残酷解剖录像","2009-02-04","常规主线","现实主线"],["6-0115-02",20090204,20090204,"三度暴血力撼龙王","2009-02-04","常规主线","现实主线"],["6-0115-03",20090204,20090204,"狄克推多碎心骨与棺中呼救","2009-02-04","常规主线","现实主线"],["6-0115-04",20090204,20090204,"烛龙崩碎权与力叛逃","2009-02-04","常规主线","现实主线"],["6-0115-05",20090204,20090204,"“皇帝”记忆言灵与自由筹码","2009-02-04","常规主线","现实主线"],["6-0115-06",20090204,20090204,"记忆抹消与血红夕阳下的逃亡","2009-02-04","常规主线","现实主线"]]},{"幕ID":"6/01/16","名":"屠龙·卷6 青铜城、入侵夜与白帝城·第16幕 Noglues医生、青铜炼狱与BBQ下午茶","短名":"卷6·青铜城、入侵夜与白帝城·Noglues医生、青铜炼狱与BBQ下午茶","篇":"卷6·青铜城、入侵夜与白帝城","篇号":1,"幕号":16,"幕题":"Noglues医生、青铜炼狱与BBQ下午茶","卷":"6","起":20101221,"止":20110201,"起日":"2010-12-21","止日":"2011-02-01","事":[["6-0116-01",20101221,20101221,"皇帝夺躯、异变七宗罪与“Noglues”破烛龙","2010-12-21","常规主线","现实主线"],["6-0116-02",20101221,20101221,"北川号禁闭室、paco道别与林弦现身","2010-12-21","常规主线","现实主线"],["6-0116-03",20101221,20101221,"青铜炼狱寄生与诺顿确认“死亡”","2010-12-21","常规主线","现实主线"],["6-0116-04",20110201,20110201,"校长室下午茶、植物龙与S级绝密档案","2011-02-01","常规主线","现实主线"],["6-0116-05",20110201,20110201,"1区303寝室BBQ与路明非赴纽约","2011-02-01","常规主线","现实主线"]]},{"幕ID":"6/01/17","名":"屠龙·卷6 青铜城、入侵夜与白帝城·第17幕 蝉鸣第六人、公投出局与医生","短名":"卷6·青铜城、入侵夜与白帝城·蝉鸣第六人、公投出局与医生","篇":"卷6·青铜城、入侵夜与白帝城","篇号":1,"幕号":17,"幕题":"蝉鸣第六人、公投出局与医生","卷":"6","起":20110201,"止":20110716,"起日":"2011-02-01","止日":"2011-07-16","事":[["6-0117-01",20110201,20110201,"湖岸特急列车、布鲁克林孤儿院与打开的猫笼","2011-02-01","常规主线","现实主线"],["6-0117-02",20090204,20090204,"盛夏蝉鸣、梧桐老屋与夏弥问林年","2009-02-04","常规主线","现实主线"],["6-0117-03",20110716,20110716,"废弃医院苏醒、第六人入席与100公斤TNT","2011-07-16","常规主线","现实主线"],["6-0117-04",20110716,20110716,"真人杀人游戏、蝴蝶黑美瞳与4:1:1公投出局","2011-07-16","常规主线","现实主线"],["6-0117-05",20110716,20110716,"《Non, je ne regrette rien》枪响、平安夜与褚子杰自述","2011-07-16","常规主线","现实主线"]]}]},{"名":"7","标题":"卷7 · 芝加哥风云与校长弹劾","幕":[{"幕ID":"7/01/01","名":"屠龙·卷7 芝加哥风云与校长弹劾·第1幕 衣锦还乡、北旗公馆与文学部","短名":"卷7·芝加哥风云与校长弹劾·衣锦还乡、北旗公馆与文学部","篇":"卷7·芝加哥风云与校长弹劾","篇号":1,"幕号":1,"幕题":"衣锦还乡、北旗公馆与文学部","卷":"7","起":20110716,"止":20110716,"起日":"2011-07-16","止日":"2011-07-16","事":[["7-0101-01",20110716,20110716,"冷处理与废弃医院驰援","2011-07-16","常规主线","现实主线"],["7-0101-02",20110716,20110716,"太平间杀人游戏与单臂雪鳞","2011-07-16","常规主线","现实主线"],["7-0101-03",20110716,20110716,"复盘拆局与截弹留口","2011-07-16","常规主线","现实主线"],["7-0101-04",20110716,20110716,"炼金汞芯弹与“见丈母娘”","2011-07-16","常规主线","现实主线"],["7-0101-05",20110716,20110716,"北旗公馆拜岳父母与文学部含金量","2011-07-16","常规主线","现实主线"]]},{"幕ID":"7/01/02","名":"屠龙·卷7 芝加哥风云与校长弹劾·第2幕 绕城高速血迹与心理治疗答案","短名":"卷7·芝加哥风云与校长弹劾·绕城高速血迹与心理治疗答案","篇":"卷7·芝加哥风云与校长弹劾","篇号":1,"幕号":2,"幕题":"绕城高速血迹与心理治疗答案","卷":"7","起":20110716,"止":20110717,"起日":"2011-07-16","止日":"2011-07-17","事":[["7-0102-01",20110716,20110716,"走廊SS级文件密电与偷听疑云","2011-07-16","常规主线","现实主线"],["7-0102-02",20110716,20110716,"封锁室摊牌与打草惊蛇之局","2011-07-16","常规主线","现实主线"],["7-0102-03",20110716,20110716,"绕城高速反杀与检查站暗锋","2011-07-16","常规主线","现实主线"],["7-0102-04",20110717,20110717,"恐龙睡衣太极交手与心理教员现身","2011-07-17","常规主线","现实主线"],["7-0102-05",20110717,20110717,"无窗书房心诊与重返2004年7月3日","2011-07-17","常规主线","现实主线"]]},{"幕ID":"7/01/03","名":"屠龙·卷7 芝加哥风云与校长弹劾·第3幕 炎魔刀坦白局与奥丁云流","短名":"卷7·芝加哥风云与校长弹劾·炎魔刀坦白局与奥丁云流","篇":"卷7·芝加哥风云与校长弹劾","篇号":1,"幕号":3,"幕题":"炎魔刀坦白局与奥丁云流","卷":"7","起":20040703,"止":20040703,"起日":"2004-07-03","止日":"2004-07-03","事":[["7-0103-01",20040703,20040703,"重逢楚天骄、七年前林弦与命运岔口","2004-07-03","常规主线","现实主线"],["7-0103-02",20040703,20040703,"父子剖心、二度暴血与炎魔刀","2004-07-03","常规主线","现实主线"],["7-0103-03",20040703,20040703,"坦白局、十阶刹那与奥丁现身","2004-07-03","常规主线","现实主线"],["7-0103-04",20040703,20040703,"双村雨对峙与黑王血肉密码箱","2004-07-03","常规主线","现实主线"],["7-0103-05",20110717,20110717,"现实书房“天书”与草坪云流","2011-07-17","常规主线","现实主线"],["7-0103-06",20040703,20040703,"英灵消耗战、六胴切与等离子君焰","2004-07-03","常规主线","现实主线"]]},{"幕ID":"7/01/04","名":"屠龙·卷7 芝加哥风云与校长弹劾·第4幕 神言伏击与炎魔决战","短名":"卷7·芝加哥风云与校长弹劾·神言伏击与炎魔决战","篇":"卷7·芝加哥风云与校长弹劾","篇号":1,"幕号":4,"幕题":"神言伏击与炎魔决战","卷":"7","起":20040703,"止":20040703,"起日":"2004-07-03","止日":"2004-07-03","事":[["7-0104-01",20040703,20040703,"脑海神言示警与五十米天堑撤退","2004-07-03","常规主线","现实主线"],["7-0104-02",20040703,20040703,"北欧神话真相与3马赫冲卡","2004-07-03","常规主线","现实主线"],["7-0104-03",20040703,20040703,"铁面弱点与书房“皇帝”现身","2004-07-03","常规主线","现实主线"],["7-0104-04",20040703,20040703,"迈巴赫献祭伏击与君焰·五煸","2004-07-03","常规主线","现实主线"],["7-0104-05",20040703,20040703,"龙骨状态、罗刹鬼骨与触碰铁面","2004-07-03","常规主线","现实主线"]]},{"幕ID":"7/01/05","名":"屠龙·卷7 芝加哥风云与校长弹劾·第5幕 夏日炎炎、屠夫与同学少年","短名":"卷7·芝加哥风云与校长弹劾·夏日炎炎、屠夫与同学少年","篇":"卷7·芝加哥风云与校长弹劾","篇号":1,"幕号":5,"幕题":"夏日炎炎、屠夫与同学少年","卷":"7","起":20110717,"止":20110717,"起日":"2011-07-17","止日":"2011-07-17","事":[["7-0105-01",20110717,20110717,"40℃停电避暑、惊退“黑鹰”与诺玛急令","2011-07-17","常规主线","现实主线"],["7-0105-02",20110717,20110717,"误乘“鸽屋”奥迪与“魔鬼屠夫”乌龙","2011-07-17","常规主线","现实主线"],["7-0105-03",20110717,20110717,"苏菲拉德披萨馆“路老板”排场","2011-07-17","常规主线","现实主线"],["7-0105-04",20110717,20110717,"擦肩陈雯雯、洗手间魔鬼与言灵升级","2011-07-17","常规主线","现实主线"],["7-0105-05",20110717,20110717,"执行部黑表风波、短信暗涌与零来电","2011-07-17","常规主线","现实主线"]]},{"幕ID":"7/01/06","名":"屠龙·卷7 芝加哥风云与校长弹劾·第6幕 新视野构筑与雷蒙德意外","短名":"卷7·芝加哥风云与校长弹劾·新视野构筑与雷蒙德意外","篇":"卷7·芝加哥风云与校长弹劾","篇号":1,"幕号":6,"幕题":"新视野构筑与雷蒙德意外","卷":"7","起":20110717,"止":20110717,"起日":"2011-07-17","止日":"2011-07-17","事":[["7-0106-01",20110717,20110717,"零的跨国祝福与新视野“构筑进度”","2011-07-17","常规主线","现实主线"],["7-0106-02",20110717,20110717,"海雕暗语示警与“瓦尔基里”载入","2011-07-17","常规主线","现实主线"],["7-0106-03",20110717,20110717,"一人放倒五汉、走廊备胎论与乌龙真相","2011-07-17","常规主线","现实主线"],["7-0106-04",20110717,20110717,"订婚宴风衣牵手与青春作别","2011-07-17","常规主线","现实主线"],["7-0106-05",20110717,20110717,"李获月留命与雷蒙德抵站腹泻","2011-07-17","常规主线","现实主线"]]},{"幕ID":"7/01/07","名":"屠龙·卷7 芝加哥风云与校长弹劾·第7幕 五觉律禁对决与路专员敌友","短名":"卷7·芝加哥风云与校长弹劾·五觉律禁对决与路专员敌友","篇":"卷7·芝加哥风云与校长弹劾","篇号":1,"幕号":7,"幕题":"五觉律禁对决与路专员敌友","卷":"7","起":20110717,"止":20110717,"起日":"2011-07-17","止日":"2011-07-17","事":[["7-0107-01",20110717,20110717,"如厕遇袭、炽日突围与保洁小妹缝伤","2011-07-17","常规主线","现实主线"],["7-0107-02",20110717,20110717,"剑御屠杀蜂巢与曼蒂亮牌","2011-07-17","常规主线","现实主线"],["7-0107-03",20110717,20110717,"五觉律禁对决剑御与潜伏第三者","2011-07-17","常规主线","现实主线"],["7-0107-04",20110717,20110717,"鸽屋国家背景、Richard真名与血红扫描","2011-07-17","常规主线","现实主线"]]},{"幕ID":"7/01/08","名":"屠龙·卷7 芝加哥风云与校长弹劾·第8幕 雷暴一刀火葬、土龙与火车南站天堑","短名":"卷7·芝加哥风云与校长弹劾·雷暴一刀火葬、土龙与火车南站天堑","篇":"卷7·芝加哥风云与校长弹劾","篇号":1,"幕号":8,"幕题":"雷暴一刀火葬、土龙与火车南站天堑","卷":"7","起":20110717,"止":20110717,"起日":"2011-07-17","止日":"2011-07-17","事":[["7-0108-01",20110717,20110717,"青乌术雷暴、白鸿过涧与天地为炉","2011-07-17","常规主线","现实主线"],["7-0108-02",20110717,20110717,"王权百倍重力与浮生断村雨","2011-07-17","常规主线","现实主线"],["7-0108-03",20110717,20110717,"认知遮断、假路明非、铁龙与南站天堑","2011-07-17","常规主线","现实主线"]]},{"幕ID":"7/01/09","名":"屠龙·卷7 芝加哥风云与校长弹劾·第9幕 Utero计划、换血疗法与胶片早餐","短名":"卷7·芝加哥风云与校长弹劾·Utero计划、换血疗法与胶片早餐","篇":"卷7·芝加哥风云与校长弹劾","篇号":1,"幕号":9,"幕题":"Utero计划、换血疗法与胶片早餐","卷":"7","起":20110717,"止":20110718,"起日":"2011-07-17","止日":"2011-07-18","事":[["7-0109-01",20110717,20110717,"中控室密议与“Utero（子宫）”名单","2011-07-17","常规主线","现实主线"],["7-0109-02",20110717,20110717,"恐龙睡衣自卫反击与双心换血疗法","2011-07-17","常规主线","现实主线"],["7-0109-03",20110718,20110718,"暗室盘问、圣母胶片与菜刀早餐","2011-07-18","常规主线","现实主线"]]},{"幕ID":"7/01/10","名":"屠龙·卷7 芝加哥风云与校长弹劾·第10幕 基地入侵、骑士林弦屠龙与失控远去","短名":"卷7·芝加哥风云与校长弹劾·基地入侵、骑士林弦屠龙与失控远去","篇":"卷7·芝加哥风云与校长弹劾","篇号":1,"幕号":10,"幕题":"基地入侵、骑士林弦屠龙与失控远去","卷":"7","起":20110718,"止":20110718,"起日":"2011-07-18","止日":"2011-07-18","事":[["7-0110-01",20110718,20110718,"断尾离场、战前宣言与菜刀杀楼","2011-07-18","常规主线","现实主线"],["7-0110-02",20110718,20110718,"镜面尼伯龙根、红马“战争”与手撕三代种","2011-07-18","常规主线","现实主线"],["7-0110-03",20110718,20110718,"雅各之梦、固态君焰与林弦胶片","2011-07-18","常规主线","现实主线"],["7-0110-04",20110718,20110718,"失控断联、安全港逃逸与海岸远去","2011-07-18","常规主线","现实主线"]]},{"幕ID":"7/01/11","名":"屠龙·卷7 芝加哥风云与校长弹劾·第11幕 暴风雪日1991、克格勃与强盗兄妹","短名":"卷7·芝加哥风云与校长弹劾·暴风雪日1991、克格勃与强盗兄妹","篇":"卷7·芝加哥风云与校长弹劾","篇号":1,"幕号":11,"幕题":"暴风雪日1991、克格勃与强盗兄妹","卷":"7","起":20090204,"止":19911231,"起日":"2009-02-04","止日":"1991-12-31","事":[["7-0111-01",20090204,20090204,"大四喜洗浴中心与C703安全港","2009-02-04","常规主线","现实主线"],["7-0111-02",20090204,20090204,"施耐德专线与风筝线断","2009-02-04","常规主线","现实主线"],["7-0111-03",20090204,20090204,"青石栈桥望海与启封影印胶片","2009-02-04","常规主线","现实主线"],["7-0111-04",19911231,19911231,"老猎人木屋、女猎人与强盗破门","1991-12-31","常规主线","现实主线"],["7-0111-05",19911231,19911231,"克格勃中校进驻与姐弟化名","1991-12-31","常规主线","现实主线"],["7-0111-06",19911231,19911231,"苏联解体噩耗、断粮危机与林中金瞳","1991-12-31","常规主线","现实主线"]]},{"幕ID":"7/01/12","名":"屠龙·卷7 芝加哥风云与校长弹劾·第12幕 一路向西、王车易位与谈判破裂","短名":"卷7·芝加哥风云与校长弹劾·一路向西、王车易位与谈判破裂","篇":"卷7·芝加哥风云与校长弹劾","篇号":1,"幕号":12,"幕题":"一路向西、王车易位与谈判破裂","卷":"7","起":19911231,"止":19920101,"起日":"1991-12-31","止日":"1992-01-01","事":[["7-0112-01",19911231,19911231,"零下七十度守夜与献祭暗涌","1991-12-31","常规主线","现实主线"],["7-0112-02",19920101,19920101,"一路向西与鬼打墙回原点","1992-01-01","常规主线","现实主线"],["7-0112-03",19920101,19920101,"直线探路证困局与“小心所有人”","1992-01-01","常规主线","现实主线"],["7-0112-04",19920101,19920101,"暗格木玩具、采草归来与极北蝰炖锅","1992-01-01","常规主线","现实主线"],["7-0112-05",19920101,19920101,"国际象棋“王车易位”与精准蛇毒发作","1992-01-01","常规主线","现实主线"],["7-0112-06",19920101,19920101,"黑影贴窗、“δ”计划与黄金瞳枪爆","1992-01-01","常规主线","现实主线"]]},{"幕ID":"7/01/13","名":"屠龙·卷7 芝加哥风云与校长弹劾·第13幕 试炼苏醒与神之子实验日记","短名":"卷7·芝加哥风云与校长弹劾·试炼苏醒与神之子实验日记","篇":"卷7·芝加哥风云与校长弹劾","篇号":1,"幕号":13,"幕题":"试炼苏醒与神之子实验日记","卷":"7","起":19920101,"止":19911226,"起日":"1992-01-01","止日":"1991-12-26","事":[["7-0113-01",19920101,19920101,"杯口蛇毒曝光与夺枪挟持逃亡","1992-01-01","常规主线","现实主线"],["7-0113-02",19920102,19920102,"杜莎身亡、冻湖冰钓与绊线绝杀","1992-01-02","常规主线","现实主线"],["7-0113-03",19920103,19920103,"切肉饲弟、死侍陷阱阵与血统破茧","1992-01-03","常规主线","现实主线"],["7-0113-04",19920103,19920103,"时间零初现、深度暴血屠戮与拦截","1992-01-03","常规主线","现实主线"],["7-0113-05",19911226,19911226,"42号地堡《红皮书》与神之子日记","1991-12-26","常规主线","现实主线"]]},{"幕ID":"7/01/14","名":"屠龙·卷7 芝加哥风云与校长弹劾·第14幕 十二作福音灵构、相繇与七天之花果","短名":"卷7·芝加哥风云与校长弹劾·十二作福音灵构、相繇与七天之花果","篇":"卷7·芝加哥风云与校长弹劾","篇号":1,"幕号":14,"幕题":"十二作福音灵构、相繇与七天之花果","卷":"7","起":19920104,"止":20110723,"起日":"1992-01-04","止日":"2011-07-23","事":[["7-0114-01",19920104,19920104,"时间零对决熵减与安德烈陨落","1992-01-04","常规主线","现实主线"],["7-0114-02",19920104,19920104,"亚当摊牌、人偶尸潮与“圣裁”","1992-01-04","常规主线","现实主线"],["7-0114-03",19920104,19920104,"四代尸龙五帝台与“皇帝”苏醒","1992-01-04","常规主线","现实主线"],["7-0114-04",19920104,19920104,"十二作福音灵构、相繇与圣殿起源","1992-01-04","常规主线","现实主线"],["7-0114-05",20110723,20110723,"芝加哥圣名主教座堂与孤儿院备份","2011-07-23","常规主线","现实主线"],["7-0114-06",20110723,20110723,"师徒秘约、校董会暗战与七天假期","2011-07-23","常规主线","现实主线"]]},{"幕ID":"7/01/15","名":"屠龙·卷7 芝加哥风云与校长弹劾·第15幕 民风淳朴芝加哥、风王之瞳与夏弥","短名":"卷7·芝加哥风云与校长弹劾·民风淳朴芝加哥、风王之瞳与夏弥","篇":"卷7·芝加哥风云与校长弹劾","篇号":1,"幕号":15,"幕题":"民风淳朴芝加哥、风王之瞳与夏弥","卷":"7","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["7-0115-01",20090204,20090204,"走出教堂、罢工滞留与龙牙挂坠线索","2009-02-04","常规主线","现实主线"],["7-0115-02",20090204,20090204,"南区野球场Fightball十球零封与二手摊追踪","2009-02-04","常规主线","现实主线"],["7-0115-03",20090204,20090204,"公路桥洞击溃帮派与初见碧蓝之瞳夏望","2009-02-04","常规主线","现实主线"],["7-0115-04",20090204,20090204,"湖边带娃、滑板幻影与跳湖闹剧","2009-02-04","常规主线","现实主线"],["7-0115-05",20090204,20090204,"树荫夏蝉、凯悦酒店与路明非的隐瞒","2009-02-04","常规主线","现实主线"],["7-0115-06",20090204,20090204,"河畔合影、奥斯汀同盟与Giordan's深盘披萨局","2009-02-04","常规主线","现实主线"]]},{"幕ID":"7/01/16","名":"屠龙·卷7 芝加哥风云与校长弹劾·第16幕 程霜繁、沙滩排球与孤儿院风云","短名":"卷7·芝加哥风云与校长弹劾·程霜繁、沙滩排球与孤儿院风云","篇":"卷7·芝加哥风云与校长弹劾","篇号":1,"幕号":16,"幕题":"程霜繁、沙滩排球与孤儿院风云","卷":"7","起":20110728,"止":20110729,"起日":"2011-07-28","止日":"2011-07-29","事":[["7-0116-01",20110728,20110728,"深盘披萨聚餐与酒店拼酒温存","2011-07-28","常规主线","现实主线"],["7-0116-02",20110729,20110729,"S级程霜繁空降芝加哥与校董会异动","2011-07-29","常规主线","现实主线"],["7-0116-03",20110729,20110729,"苏茜之议、环湖骑行与沙滩排球","2011-07-29","常规主线","现实主线"],["7-0116-04",20110729,20110729,"维乐娃吐露旧约、双胞胎重逢与“太子”往事","2011-07-29","常规主线","现实主线"]]},{"幕ID":"7/01/17","名":"屠龙·卷7 芝加哥风云与校长弹劾·第17幕 世界树端倪与Anthem号邮轮启航","短名":"卷7·芝加哥风云与校长弹劾·世界树端倪与Anthem号邮轮启航","篇":"卷7·芝加哥风云与校长弹劾","篇号":1,"幕号":17,"幕题":"世界树端倪与Anthem号邮轮启航","卷":"7","起":20090204,"止":20110801,"起日":"2009-02-04","止日":"2011-08-01","事":[["7-0117-01",20090204,20090204,"向日葵之家旧事与路明非“月蚀”辨龙","2009-02-04","常规主线","现实主线"],["7-0117-02",20090204,20090204,"半朽世界树校徽破防与维乐娃暗窥","2009-02-04","常规主线","现实主线"],["7-0117-03",20090204,20090204,"UII收网启动与奥黑尔机场雪茄截机","2009-02-04","常规主线","现实主线"],["7-0117-04",20110801,20110801,"公开“月蚀”与Anthem号登船","2011-08-01","常规主线","现实主线"]]},{"幕ID":"7/01/18","名":"屠龙·卷7 芝加哥风云与校长弹劾·第18幕 筹码漩涡、摩天轮与德州All in","短名":"卷7·芝加哥风云与校长弹劾·筹码漩涡、摩天轮与德州All in","篇":"卷7·芝加哥风云与校长弹劾","篇号":1,"幕号":18,"幕题":"筹码漩涡、摩天轮与德州All in","卷":"7","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["7-0118-01",20090204,20090204,"私查洲际酒店扑空与苏晓樯真名登船","2009-02-04","常规主线","现实主线"],["7-0118-02",20090204,20090204,"维来救美与一枚绿筹码的豪言","2009-02-04","常规主线","现实主线"],["7-0118-03",20090204,20090204,"盲推All in、抓死偷鸡与林年携刀入局","2009-02-04","常规主线","现实主线"]]},{"幕ID":"7/01/19","名":"屠龙·卷7 芝加哥风云与校长弹劾·第19幕 第五层验牌、冤家牌与集装箱对峙","短名":"卷7·芝加哥风云与校长弹劾·第五层验牌、冤家牌与集装箱对峙","篇":"卷7·芝加哥风云与校长弹劾","篇号":1,"幕号":19,"幕题":"第五层验牌、冤家牌与集装箱对峙","卷":"7","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["7-0119-01",20090204,20090204,"UII指挥室震骇与林年“152%抗令”档案","2009-02-04","常规主线","现实主线"],["7-0119-02",20090204,20090204,"一秒验牌、双顺绞杀与逢赌必赢清场","2009-02-04","常规主线","现实主线"],["7-0119-03",20090204,20090204,"金红熔瞳、白帝城诘问与赌命之约","2009-02-04","常规主线","现实主线"]]},{"幕ID":"7/01/20","名":"屠龙·卷7 芝加哥风云与校长弹劾·第20幕 身份置换真相与路明非月蚀战邵南音","短名":"卷7·芝加哥风云与校长弹劾·身份置换真相与路明非月蚀战邵南音","篇":"卷7·芝加哥风云与校长弹劾","篇号":1,"幕号":20,"幕题":"身份置换真相与路明非月蚀战邵南音","卷":"7","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["7-0120-01",20090204,20090204,"开箱惊变与3、4烂牌逼弃三条A","2009-02-04","常规主线","现实主线"],["7-0120-02",20090204,20090204,"雨夜白鳞之约、洗手间隔间换人与淡妆破绽","2009-02-04","常规主线","现实主线"],["7-0120-03",20090204,20090204,"林年“他需要时间”与飞廉昭告","2009-02-04","常规主线","现实主线"],["7-0120-04",20090204,20090204,"五重言灵并释、同频裸绞与「Noglues！」","2009-02-04","常规主线","现实主线"],["7-0120-05",20090204,20090204,"背刺破绞与五米暗金龙翼重创","2009-02-04","常规主线","现实主线"]]},{"幕ID":"7/01/21","名":"屠龙·卷7 芝加哥风云与校长弹劾·第21幕 林年时间零、UII八人编制与孤儿院往事","短名":"卷7·芝加哥风云与校长弹劾·林年时间零、UII八人编制与孤儿院往事","篇":"卷7·芝加哥风云与校长弹劾","篇号":1,"幕号":21,"幕题":"林年时间零、UII八人编制与孤儿院往事","卷":"7","起":20110803,"止":20110803,"起日":"2011-08-03","止日":"2011-08-03","事":[["7-0121-01",20110803,20110803,"真空碎玉断翼与月蚀到期","2011-08-03","常规主线","现实主线"],["7-0121-02",20110803,20110803,"所罗门之匙与时间零压制","2011-08-03","常规主线","现实主线"],["7-0121-03",20110803,20110803,"UII八人编制与船上伏兵程霜繁","2011-08-03","常规主线","现实主线"],["7-0121-04",20090204,20090204,"孤儿院雪天、小独龙与走廊对峙","2009-02-04","常规主线","现实主线"],["7-0121-05",20110803,20110803,"一拳崩坑、背叛觉悟与叶列娜现身","2011-08-03","常规主线","现实主线"]]},{"幕ID":"7/01/22","名":"屠龙·卷7 芝加哥风云与校长弹劾·第22幕 英灵殿校长弹劾、审判列车与水族馆","短名":"卷7·芝加哥风云与校长弹劾·英灵殿校长弹劾、审判列车与水族馆","篇":"卷7·芝加哥风云与校长弹劾","篇号":1,"幕号":22,"幕题":"英灵殿校长弹劾、审判列车与水族馆","卷":"7","起":20110804,"止":20110805,"起日":"2011-08-04","止日":"2011-08-05","事":[["7-0122-01",20110804,20110804,"英灵殿长老会与大地与山之王定性","2011-08-04","常规主线","现实主线"],["7-0122-02",20110804,20110804,"港口铁证曝光与昂热遭提弹劾","2011-08-04","常规主线","现实主线"],["7-0122-03",20110805,20110805,"CC1000审判列车与游艇死局回忆","2011-08-05","常规主线","现实主线"],["7-0122-04",20110805,20110805,"凯旋狂欢游行与616寝室“卖上家”","2011-08-05","常规主线","现实主线"],["7-0122-05",20110805,20110805,"金钛合金、刺杀论与冰窖水族馆","2011-08-05","常规主线","现实主线"]]},{"幕ID":"7/01/23","名":"屠龙·卷7 芝加哥风云与校长弹劾·第23幕 渊墟契约、三英战蛇精与阁楼密谈","短名":"卷7·芝加哥风云与校长弹劾·渊墟契约、三英战蛇精与阁楼密谈","篇":"卷7·芝加哥风云与校长弹劾","篇号":1,"幕号":23,"幕题":"渊墟契约、三英战蛇精与阁楼密谈","卷":"7","起":20110805,"止":20110806,"起日":"2011-08-05","止日":"2011-08-06","事":[["7-0123-01",20110805,20110805,"地下植物园、五大太阳历与玛雅金字塔","2011-08-05","常规主线","现实主线"],["7-0123-02",20110805,20110805,"渊墟青铜炼狱、天工部交易与两大计划","2011-08-05","常规主线","现实主线"],["7-0123-03",20110806,20110806,"富山下药、再会诺顿与三英战森蚺","2011-08-06","常规主线","现实主线"],["7-0123-04",20110806,20110806,"伊甸园禁闭与帕西持铁证劝降","2011-08-06","常规主线","现实主线"],["7-0123-05",20110806,20110806,"钟楼阁楼密谈、三堂会审与芬格尔入局","2011-08-06","常规主线","现实主线"]]},{"幕ID":"7/01/24","名":"屠龙·卷7 芝加哥风云与校长弹劾·第24幕 调查团、诺顿炼金课与间谍活动","短名":"卷7·芝加哥风云与校长弹劾·调查团、诺顿炼金课与间谍活动","篇":"卷7·芝加哥风云与校长弹劾","篇号":1,"幕号":24,"幕题":"调查团、诺顿炼金课与间谍活动","卷":"7","起":20110807,"止":20110807,"起日":"2011-08-07","止日":"2011-08-07","事":[["7-0124-01",20110807,20110807,"“盟约”噩梦与女寝藏身","2011-08-07","常规主线","现实主线"],["7-0124-02",20110807,20110807,"伊甸园暗号与苹果园反侦察","2011-08-07","常规主线","现实主线"],["7-0124-03",20110807,20110807,"恺撒订婚与安德鲁现身","2011-08-07","常规主线","现实主线"],["7-0124-04",20110807,20110807,"诺顿炼金课、翠玉录与惊悚托梦","2011-08-07","常规主线","现实主线"],["7-0124-05",20110807,20110807,"比逊楼潜入、甜汤暗号与保险柜谍战","2011-08-07","常规主线","现实主线"]]},{"幕ID":"7/01/25","名":"屠龙·卷7 芝加哥风云与校长弹劾·第25幕 斗兽场遇袭、斯纳特莫之剑与地铁铃声","短名":"卷7·芝加哥风云与校长弹劾·斗兽场遇袭、斯纳特莫之剑与地铁铃声","篇":"卷7·芝加哥风云与校长弹劾","篇号":1,"幕号":25,"幕题":"斗兽场遇袭、斯纳特莫之剑与地铁铃声","卷":"7","起":20110808,"止":20110808,"起日":"2011-08-08","止日":"2011-08-08","事":[["7-0125-01",20110808,20110808,"Utero灭口真相、太子钓饵与冰窖警报","2011-08-08","常规主线","现实主线"],["7-0125-02",20110808,20110808,"肯德基先生入局与渊墟聚首","2011-08-08","常规主线","现实主线"],["7-0125-03",20110808,20110808,"耶梦加得、尤弥尔互揭真名与祭灵古剑","2011-08-08","常规主线","现实主线"],["7-0125-04",20110808,20110808,"八岐十阶刹那、菊一文字则宗与湮没炎柱","2011-08-08","常规主线","现实主线"],["7-0125-05",20110808,20110808,"北京2.1级微震与陈雯雯地铁噩梦","2011-08-08","常规主线","现实主线"]]},{"幕ID":"7/01/26","名":"屠龙·卷7 芝加哥风云与校长弹劾·第26幕 复盘漏洞、红墙倒计时与变革融合","短名":"卷7·芝加哥风云与校长弹劾·复盘漏洞、红墙倒计时与变革融合","篇":"卷7·芝加哥风云与校长弹劾","篇号":1,"幕号":26,"幕题":"复盘漏洞、红墙倒计时与变革融合","卷":"7","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["7-0126-01",20090204,20090204,"北京地铁4号线异状与十三楼心理复诊","2009-02-04","常规主线","现实主线"],["7-0126-02",20090204,20090204,"卫生部复盘、借刀杀人漏洞与Utero秘辛","2009-02-04","常规主线","现实主线"],["7-0126-03",20090204,20090204,"广场帐篷闹鬼、起义陷阱与两道不可逆福音","2009-02-04","常规主线","现实主线"],["7-0126-04",20090204,20090204,"诺顿馆密谈、北京红墙线头与控辩倒计时","2009-02-04","常规主线","现实主线"]]},{"幕ID":"7/01/27","名":"屠龙·卷7 芝加哥风云与校长弹劾·第27幕 终焉后的终焉、投影理论与听证前夜","短名":"卷7·芝加哥风云与校长弹劾·终焉后的终焉、投影理论与听证前夜","篇":"卷7·芝加哥风云与校长弹劾","篇号":1,"幕号":27,"幕题":"终焉后的终焉、投影理论与听证前夜","卷":"7","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["7-0127-01",20090204,20090204,"中央控制室三段绝密录像与神秘女来客","2009-02-04","常规主线","现实主线"],["7-0127-02",20090204,20090204,"钟楼夜话、旧友驰援潮与良一借刀","2009-02-04","常规主线","现实主线"],["7-0127-03",20090204,20090204,"终焉后的终焉：西部荒漠与瓦特阿尔海姆覆灭","2009-02-04","常规主线","现实主线"],["7-0127-04",20090204,20090204,"投影理论、进度条与暴雨峡谷葬礼","2009-02-04","常规主线","现实主线"]]},{"幕ID":"7/01/28","名":"屠龙·卷7 芝加哥风云与校长弹劾·第28幕 听证会激辩、皇帝御驾亲征与最后证人","短名":"卷7·芝加哥风云与校长弹劾·听证会激辩、皇帝御驾亲征与最后证人","篇":"卷7·芝加哥风云与校长弹劾","篇号":1,"幕号":28,"幕题":"听证会激辩、皇帝御驾亲征与最后证人","卷":"7","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["7-0128-01",20090204,20090204,"开庭、索马里“失乐园”翻盘与狮心会担当暴血","2009-02-04","常规主线","现实主线"],["7-0128-02",20090204,20090204,"良一反串、恶龙暴论与路明非踹门切片赌命","2009-02-04","常规主线","现实主线"],["7-0128-03",20090204,20090204,"维乐娃揭穿“人格优化计划”与洛朗女爵暗助","2009-02-04","常规主线","现实主线"],["7-0128-04",20090204,20090204,"芝加哥王牌、三人瞬擒皇帝、李获月反转与一亿悬赏","2009-02-04","常规主线","现实主线"]]},{"幕ID":"7/01/29","名":"屠龙·卷7 芝加哥风云与校长弹劾·第29幕 夜间茶话会、龙吟剑匣与新七宗罪","短名":"卷7·芝加哥风云与校长弹劾·夜间茶话会、龙吟剑匣与新七宗罪","篇":"卷7·芝加哥风云与校长弹劾","篇号":1,"幕号":29,"幕题":"夜间茶话会、龙吟剑匣与新七宗罪","卷":"7","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["7-0129-01",20090204,20090204,"校长顶层夜间茶话会与赴京五组大点兵","2009-02-04","常规主线","现实主线"],["7-0129-02",20090204,20090204,"龙吟剑匣开封、新·七宗罪试剑与暴力镇压","2009-02-04","常规主线","现实主线"],["7-0129-03",20090204,20090204,"诺顿馆B组筹谋与叶列娜夜访“算了吧”忠告","2009-02-04","常规主线","现实主线"]]}]},{"名":"8","标题":"卷8 · 北京地铁尼伯龙根与螺旋的血恨","幕":[{"幕ID":"8/01/01","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第1幕 赴京小赌注、空中灾难与灰质物","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·赴京小赌注、空中灾难与灰质物","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":1,"幕题":"赴京小赌注、空中灾难与灰质物","卷":"8","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["8-0101-01",20090204,20090204,"诺顿馆晨醒、气态血茧与“血崩”乌龙","2009-02-04","常规主线","现实主线"],["8-0101-02",20090204,20090204,"三组集结、芝加哥蓝线与黑帮小赌注","2009-02-04","常规主线","现实主线"],["8-0101-03",20090204,20090204,"机场同行、波音787与空难预知","2009-02-04","常规主线","现实主线"],["8-0101-04",20090204,20090204,"突袭拆弹、贤者之石与切尔诺贝利灰质物","2009-02-04","常规主线","现实主线"]]},{"幕ID":"8/01/02","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第2幕 玉漏迫降、不动如山与灵针","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·玉漏迫降、不动如山与灵针","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":2,"幕题":"玉漏迫降、不动如山与灵针","卷":"8","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["8-0102-01",20090204,20090204,"校董会强开航线、UA851起飞与机腹暗裂","2009-02-04","常规主线","现实主线"],["8-0102-02",20090204,20090204,"北京机场波音737劫机与正统“玉漏”首秀","2009-02-04","常规主线","现实主线"],["8-0102-03",20090204,20090204,"金发女孩预警、60倍时间零与群雄空中自救","2009-02-04","常规主线","现实主线"],["8-0102-04",20090204,20090204,"镜瞳倒飞迫降、剑御不动如山与古法灵针","2009-02-04","常规主线","现实主线"]]},{"幕ID":"8/01/03","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第3幕 正统如意宴、说话艺术与地铁线索","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·正统如意宴、说话艺术与地铁线索","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":3,"幕题":"正统如意宴、说话艺术与地铁线索","卷":"8","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["8-0103-01",20090204,20090204,"高速接应、灰质物真相与正统布局","2009-02-04","常规主线","现实主线"],["8-0103-02",20090204,20090204,"五进亲王府“如意宅”与御膳房如意宴","2009-02-04","常规主线","现实主线"],["8-0103-03",20090204,20090204,"司马栩栩蹭饭求签与“九州”“天定阁”泄底","2009-02-04","常规主线","现实主线"],["8-0103-04",20090204,20090204,"二楼密谈“第十二福音”与入驻王府井酒店","2009-02-04","常规主线","现实主线"]]},{"幕ID":"8/01/04","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第4幕 宣武门地铁猎杀、手链与重逢","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·宣武门地铁猎杀、手链与重逢","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":4,"幕题":"宣武门地铁猎杀、手链与重逢","卷":"8","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["8-0104-01",20090204,20090204,"王府井重组分组与宣武门反追踪","2009-02-04","常规主线","现实主线"],["8-0104-02",20090204,20090204,"宣武门跳轨诱杀与初次二度暴血","2009-02-04","常规主线","现实主线"],["8-0104-03",20090204,20090204,"全组遇袭、南锣鼓巷解体与惊悚名字“Paco”","2009-02-04","常规主线","现实主线"],["8-0104-04",20090204,20090204,"伪装出洞、贝壳手链与地铁4号线重逢","2009-02-04","常规主线","现实主线"]]},{"幕ID":"8/01/05","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第5幕 鉴碧亭药方、蓝色港湾与大杂院画眉","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·鉴碧亭药方、蓝色港湾与大杂院画眉","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":5,"幕题":"鉴碧亭药方、蓝色港湾与大杂院画眉","卷":"8","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["8-0105-01",20090204,20090204,"1号线“绯闻女友”风波与圆明园鉴碧亭苏醒","2009-02-04","常规主线","现实主线"],["8-0105-02",20090204,20090204,"矛盾龙血、古方药包与圆明园“公费旅游”","2009-02-04","常规主线","现实主线"],["8-0105-03",20090204,20090204,"蓝色港湾夜谈、情史误会与“变数”棋局","2009-02-04","常规主线","现实主线"],["8-0105-04",20090204,20090204,"北池子豆汁、“Richard老师”与红墙槐树画眉","2009-02-04","常规主线","现实主线"]]},{"幕ID":"8/01/06","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第6幕 蔹蔓宗族、下一代月与挟圣令侯","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·蔹蔓宗族、下一代月与挟圣令侯","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":6,"幕题":"蔹蔓宗族、下一代月与挟圣令侯","卷":"8","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["8-0106-01",20090204,20090204,"花鸟公司会议室“抢孩子”与《九重妖塔》","2009-02-04","常规主线","现实主线"],["8-0106-02",20090204,20090204,"大杂院梧桐树下，“小月亮”与蔹蔓往事","2009-02-04","常规主线","现实主线"],["8-0106-03",20090204,20090204,"龙凤苑拦截司马栩栩与汉白玉桌初会","2009-02-04","常规主线","现实主线"],["8-0106-04",20090204,20090204,"揭秘初代种“圣意”与下一代“月”禅让","2009-02-04","常规主线","现实主线"],["8-0106-05",20090204,20090204,"血染石桌、时间零夺刃与“挟圣令侯”","2009-02-04","常规主线","现实主线"]]},{"幕ID":"8/01/07","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第7幕 内鬼视频、九重鬼域与苹果园幽灵列车","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·内鬼视频、九重鬼域与苹果园幽灵列车","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":7,"幕题":"内鬼视频、九重鬼域与苹果园幽灵列车","卷":"8","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["8-0107-01",20090204,20090204,"监控照片、38台检修摄像头与三赢契约","2009-02-04","常规主线","现实主线"],["8-0107-02",20090204,20090204,"巷中慰月与“内鬼”同盟","2009-02-04","常规主线","现实主线"],["8-0107-03",20090204,20090204,"网吧惊魂视频与《九重鬼域》抢码","2009-02-04","常规主线","现实主线"],["8-0107-04",20090204,20090204,"花鸟扑空、电梯井狙击与多点中签","2009-02-04","常规主线","现实主线"],["8-0107-05",20090204,20090204,"苹果园“黄金门票”与000000号幽灵列车","2009-02-04","常规主线","现实主线"]]},{"幕ID":"8/01/08","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第8幕 九州七星、如意八卦洪炉与狙杀","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·九州七星、如意八卦洪炉与狙杀","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":8,"幕题":"九州七星、如意八卦洪炉与狙杀","卷":"8","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["8-0108-01",20090204,20090204,"李卿验尸刘清妍与血书绝笔“2个”","2009-02-04","常规主线","现实主线"],["8-0108-02",20090204,20090204,"抢码狙击、最后通话与街头暴血反杀","2009-02-04","常规主线","现实主线"],["8-0108-03",20090204,20090204,"电梯龙骨死斗、“九州”接管与幕后黑手","2009-02-04","常规主线","现实主线"],["8-0108-04",20090204,20090204,"万年石密道、正统“七星”与晚商“如意八卦洪炉”","2009-02-04","常规主线","现实主线"],["8-0108-05",20090204,20090204,"欧阳不修暗金重锻“村雨”与古今炼金兵器巡礼","2009-02-04","常规主线","现实主线"]]},{"幕ID":"8/01/09","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第9幕 13号线血之哀与真正阴谋汇合","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·13号线血之哀与真正阴谋汇合","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":9,"幕题":"13号线血之哀与真正阴谋汇合","卷":"8","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["8-0109-01",20090204,20090204,"天定阁“九州”星图、20毫米爆头狙杀与2号线误判","2009-02-04","常规主线","现实主线"],["8-0109-02",20090204,20090204,"阈限空间、paco现身、血之哀与车厢清场","2009-02-04","常规主线","现实主线"],["8-0109-03",20090204,20090204,"三分钟死局、割颈血溪与司马栩栩天降","2009-02-04","常规主线","现实主线"],["8-0109-04",20090204,20090204,"联手屠场与黄金门票真正阴谋爆发","2009-02-04","常规主线","现实主线"],["8-0109-05",20090204,20090204,"正统封锁、空救护车与林路沉重汇合","2009-02-04","常规主线","现实主线"]]},{"幕ID":"8/01/10","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第10幕 兰斯洛特VS皇帝与死亡讯息","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·兰斯洛特VS皇帝与死亡讯息","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":10,"幕题":"兰斯洛特VS皇帝与死亡讯息","卷":"8","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["8-0110-01",20090204,20090204,"羊蝎子复盘、资格关联与赵筎笙领命","2009-02-04","常规主线","现实主线"],["8-0110-02",20090204,20090204,"茉莉咖啡香、林弦七字与苏晓樯蒸发","2009-02-04","常规主线","现实主线"],["8-0110-03",20090204,20090204,"兰斯洛特VS皇帝、千秋碧血与三恶趣","2009-02-04","常规主线","现实主线"],["8-0110-04",20090204,20090204,"惊天反转：兰斯洛特已被夺舍","2009-02-04","常规主线","现实主线"],["8-0110-05",20090204,20090204,"叛清月台、所罗门之匙与“月”下总攻军令","2009-02-04","常规主线","现实主线"]]},{"幕ID":"8/01/11","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第11幕 分道密话、鬼市情报与超级混血种之匙","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·分道密话、鬼市情报与超级混血种之匙","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":11,"幕题":"分道密话、鬼市情报与超级混血种之匙","卷":"8","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["8-0111-01",20090204,20090204,"赤色红线动员与林路分道","2009-02-04","常规主线","现实主线"],["8-0111-02",20090204,20090204,"四出逼宫戏与“活熊取胆”真相","2009-02-04","常规主线","现实主线"],["8-0111-03",20090204,20090204,"交易筹码、京观死士与天堂鸟","2009-02-04","常规主线","现实主线"],["8-0111-04",20090204,20090204,"诺诺侧写破密与猎人后台","2009-02-04","常规主线","现实主线"],["8-0111-05",20090204,20090204,"林凤隆引路与血样破冰","2009-02-04","常规主线","现实主线"]]},{"幕ID":"8/01/12","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第12幕 宿命与牧月（一至终）","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·宿命与牧月（一至终）","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":12,"幕题":"宿命与牧月（一至终）","卷":"8","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["8-0112-01",20090204,20090204,"血红烟雾与母女揭晓","2009-02-04","常规主线","现实主线"],["8-0112-02",20090204,20090204,"李星楚藏拙从医与桂花树初遇","2009-02-04","常规主线","现实主线"],["8-0112-03",20090204,20090204,"双心调理与1993年奉命大婚","2009-02-04","常规主线","现实主线"],["8-0112-04",20090204,20090204,"李牧自残揭秘“圣意”与雨夜断桂","2009-02-04","常规主线","现实主线"],["8-0112-05",20090204,20090204,"救烈祖、天台坠落与柳工WY40抢亲","2009-02-04","常规主线","现实主线"]]},{"幕ID":"8/01/13","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第13幕 月黑风高、血天使黑炎十字与惊变之夜","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·月黑风高、血天使黑炎十字与惊变之夜","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":13,"幕题":"月黑风高、血天使黑炎十字与惊变之夜","卷":"8","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["8-0113-01",20090204,20090204,"断电EMP入苑与书房见赵蔹蔓","2009-02-04","常规主线","现实主线"],["8-0113-02",20090204,20090204,"锁龙井禁锢与“血天使”初现","2009-02-04","常规主线","现实主线"],["8-0113-03",20090204,20090204,"脊椎剑、黑炎十字与森罗绝杀","2009-02-04","常规主线","现实主线"],["8-0113-04",20090204,20090204,"梦境短剧与火烧毁迹","2009-02-04","常规主线","现实主线"],["8-0113-05",20090204,20090204,"五大宗长暴毙与三方领域遭镰鼬破局","2009-02-04","常规主线","现实主线"]]},{"幕ID":"8/01/14","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第14幕 李月弦获月与一更至四更天","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·李月弦获月与一更至四更天","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":14,"幕题":"李月弦获月与一更至四更天","卷":"8","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["8-0114-01",20090204,20090204,"镰鼬回放铁证与点破“李月弦”血恨","2009-02-04","常规主线","现实主线"],["8-0114-02",20090204,20090204,"培元诊所温情与“圣意”危机","2009-02-04","常规主线","现实主线"],["8-0114-03",20090204,20090204,"凌云寺四主持护法与血源刻印·凤里牺","2009-02-04","常规主线","现实主线"],["8-0114-04",20090204,20090204,"蛋糕战、梅园殉道与枯竭龙心","2009-02-04","常规主线","现实主线"],["8-0114-05",20090204,20090204,"秘术藏女、自爆心刺与生剖牧月","2009-02-04","常规主线","现实主线"]]},{"幕ID":"8/01/15","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第15幕 黎明漩涡、背叛幻象与送棺人","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·黎明漩涡、背叛幻象与送棺人","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":15,"幕题":"黎明漩涡、背叛幻象与送棺人","卷":"8","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["8-0115-01",20090204,20090204,"赵蔹蔓收孤与崩塌的早晨","2009-02-04","常规主线","现实主线"],["8-0115-02",20090204,20090204,"双弈手复盘与嫁祸龙王","2009-02-04","常规主线","现实主线"],["8-0115-03",20090204,20090204,"《九重鬼域》硬核模式与“零”战死亡棋局","2009-02-04","常规主线","现实主线"],["8-0115-04",20090204,20090204,"夺七宗罪、自伤幻象与双囚死局","2009-02-04","常规主线","现实主线"],["8-0115-05",20090204,20090204,"楚子航夏弥脱逃与“送棺人”李秋罗","2009-02-04","常规主线","现实主线"]]},{"幕ID":"8/01/16","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第16幕 纸人之谜、人力板车与肉猪林油锅烹","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·纸人之谜、人力板车与肉猪林油锅烹","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":16,"幕题":"纸人之谜、人力板车与肉猪林油锅烹","卷":"8","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["8-0116-01",20090204,20090204,"西华门冥照伏击与暴血断后","2009-02-04","常规主线","现实主线"],["8-0116-02",20090204,20090204,"金銮殿斩尸守与五口纸人棺材","2009-02-04","常规主线","现实主线"],["8-0116-03",20090204,20090204,"保姆团转播、幻觉反杀与双生paco板车","2009-02-04","常规主线","现实主线"],["8-0116-04",20090204,20090204,"李卿情报、哑剧小丑与油锅烹屠户","2009-02-04","常规主线","现实主线"]]},{"幕ID":"8/01/17","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第17幕 寻猎龙雀刀与谁想成为屠龙勇士问答","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·寻猎龙雀刀与谁想成为屠龙勇士问答","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":17,"幕题":"寻猎龙雀刀与谁想成为屠龙勇士问答","卷":"8","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["8-0117-01",20090204,20090204,"油炸死侍肉、燃尽寻猎与龙雀刀觉醒","2009-02-04","常规主线","现实主线"],["8-0117-02",20090204,20090204,"横扫巢穴、邵南音守门与八级地震","2009-02-04","常规主线","现实主线"],["8-0117-03",20090204,20090204,"皇帝HR胁迫与假摩根·弗里曼","2009-02-04","常规主线","现实主线"],["8-0117-04",20090204,20090204,"参孙、千兆法典与六方柱魔锁处刑","2009-02-04","常规主线","现实主线"],["8-0117-05",20090204,20090204,"特权零食、校歌驻留程序与连线楚子航二选一","2009-02-04","常规主线","现实主线"]]},{"幕ID":"8/01/18","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第18幕 命运纺线、幸运A与前目的地","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·命运纺线、幸运A与前目的地","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":18,"幕题":"命运纺线、幸运A与前目的地","卷":"8","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["8-0118-01",20090204,20090204,"夏弥旧照破失忆、耶梦加得真容与碎首换主持","2009-02-04","常规主线","现实主线"],["8-0118-02",20090204,20090204,"契约真相、黑天鹅港档案与命运纺线第六题","2009-02-04","常规主线","现实主线"],["8-0118-03",20090204,20090204,"双幸运A逢生与皇家同花顺规则杀","2009-02-04","常规主线","现实主线"],["8-0118-04",20090204,20090204,"色欲斩云、高德导航与前目的地血海","2009-02-04","常规主线","现实主线"]]},{"幕ID":"8/01/19","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第19幕 安全屋河图、前任文化与青春恰自来","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·安全屋河图、前任文化与青春恰自来","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":19,"幕题":"安全屋河图、前任文化与青春恰自来","卷":"8","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["8-0119-01",20090204,20090204,"蝴蝶肉泥、金钛合金补给与赵筎笙太极河图","2009-02-04","常规主线","现实主线"],["8-0119-02",20090204,20090204,"星际作弊码开图、重逢曼蒂与前任交锋","2009-02-04","常规主线","现实主线"],["8-0119-03",20090204,20090204,"水箱缚龙索、弃子三立后与曼蒂反作祭品","2009-02-04","常规主线","现实主线"],["8-0119-04",20090204,20090204,"内定名额、小天女夜话与婶婶家防盗门","2009-02-04","常规主线","现实主线"]]},{"幕ID":"8/01/20","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第20幕 查无此人：没有林年的世界（一至十二）","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·查无此人：没有林年的世界（一至十二）","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":20,"幕题":"查无此人：没有林年的世界（一至十二）","卷":"8","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["8-0120-01",20090204,20090204,"2018年5月、查无此人与全城寻迹","2009-02-04","常规主线","现实主线"],["8-0120-02",20090204,20090204,"平行线苏晓嫱、双提林年与“权与力”暴起","2009-02-04","常规主线","现实主线"],["8-0120-03",20090204,20090204,"倒吊烤问、诺诺浴血侧写与篝火立约","2009-02-04","常规主线","现实主线"],["8-0120-04",20090204,20090204,"脏刀术压楚子航与双七宗罪灭巢","2009-02-04","常规主线","现实主线"]]},{"幕ID":"8/01/21","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第21幕 千丝红线、太古权现河图洛书与赵筎笙VS皇帝","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·千丝红线、太古权现河图洛书与赵筎笙VS皇帝","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":21,"幕题":"千丝红线、太古权现河图洛书与赵筎笙VS皇帝","卷":"8","起":20110913,"止":20110913,"起日":"2011-09-13","止日":"2011-09-13","事":[["8-0121-01",20110913,20110913,"6号线血案、钢筋倒钉与陈雯雯之约","2011-09-13","常规主线","现实主线"],["8-0121-02",20110913,20110913,"7号线理念决裂、海拉终局与锁链归还","2011-09-13","常规主线","现实主线"],["8-0121-03",20110913,20110913,"次级精炼、安全屋与千丝红线系相思","2011-09-13","常规主线","现实主线"],["8-0121-04",20110913,20110913,"太古权现·河图洛书VS琉璃梵城","2011-09-13","常规主线","现实主线"],["8-0121-05",20110913,20110913,"白虹贯日、玉漏破局与灵柩九针求救","2011-09-13","常规主线","现实主线"]]},{"幕ID":"8/01/22","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第22幕 灵柩九针、夜话虚实与莅位","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·灵柩九针、夜话虚实与莅位","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":22,"幕题":"灵柩九针、夜话虚实与莅位","卷":"8","起":20110913,"止":20090204,"起日":"2011-09-13","止日":"2009-02-04","事":[["8-0122-01",20110913,20110913,"玉漏施针救筎笙与带走兰斯洛特、夏望","2011-09-13","常规主线","现实主线"],["8-0122-02",20090204,20090204,"CC1000灵视感与“下马威阴谋”横扫自由一日","2009-02-04","常规主线","现实主线"],["8-0122-03",20090204,20090204,"诺顿馆易主与人工湖夜话","2009-02-04","常规主线","现实主线"],["8-0122-04",20090204,20090204,"考场沉睡与世界树“尤克特拉希尔”枝丫论","2009-02-04","常规主线","现实主线"],["8-0122-05",20090204,20090204,"“爱→选择→命运”、皇帝权能与莅位宣言","2009-02-04","常规主线","现实主线"]]},{"幕ID":"8/01/23","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第23幕 李嘉图、二代恐虐与盗窃权柄囚禁","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·李嘉图、二代恐虐与盗窃权柄囚禁","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":23,"幕题":"李嘉图、二代恐虐与盗窃权柄囚禁","卷":"8","起":20210512,"止":20210512,"起日":"2021-05-12","止日":"2021-05-12","事":[["8-0123-01",20210512,20210512,"叶列娜罢工与“李嘉图·M·路”","2021-05-12","常规主线","现实主线"],["8-0123-02",20210512,20210512,"女强人苏晓嫱、借车邵一峰与连环摇人","2021-05-12","常规主线","现实主线"],["8-0123-03",20090204,20090204,"“二代”空降摩尼亚赫号与真空之蛇探城","2009-02-04","常规主线","现实主线"],["8-0123-04",20090204,20090204,"双次代种伏击、盗窃权柄与青铜火神阿耆尼","2009-02-04","常规主线","现实主线"],["8-0123-05",20210512,20210512,"医院谈心与高速“空气墙”囚禁","2021-05-12","常规主线","现实主线"]]},{"幕ID":"8/01/24","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第24幕 众生视角：楚子航、曼蒂、路明非、绘梨衣与赫尔佐格","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·众生视角：楚子航、曼蒂、路明非、绘梨衣与赫尔佐格","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":24,"幕题":"众生视角：楚子航、曼蒂、路明非、绘梨衣与赫尔佐格","卷":"8","起":20210512,"止":20210514,"起日":"2021-05-12","止日":"2021-05-14","事":[["8-0124-01",20210512,20210512,"咖啡厅顿悟：“观察而非改变”","2021-05-12","常规主线","现实主线"],["8-0124-02",20210513,20210513,"雨夜楚子航、濒危暴血与弑杀耶梦加得","2021-05-13","常规主线","现实主线"],["8-0124-03",20210513,20210513,"西班牙不败女王曼蒂跨洋对弈","2021-05-13","常规主线","现实主线"],["8-0124-04",20210514,20210514,"伪装侍者路明非、揭穿路鸣泽与时间零立威","2021-05-14","常规主线","现实主线"],["8-0124-05",20210514,20210514,"黑史清算、侧写绘梨衣之死与两记人生修正拳","2021-05-14","常规主线","现实主线"]]},{"幕ID":"8/01/25","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第25幕 推测风暴、零与关底BOSS","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·推测风暴、零与关底BOSS","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":25,"幕题":"推测风暴、零与关底BOSS","卷":"8","起":20210514,"止":20090204,"起日":"2021-05-14","止日":"2009-02-04","事":[["8-0125-01",20210514,20210514,"屏蔽规则与日本情报“推测风暴”","2021-05-14","常规主线","现实主线"],["8-0125-02",20210514,20210514,"赠予秘法与等来林弦","2021-05-14","常规主线","现实主线"],["8-0125-03",20090204,20090204,"奇兰精神分裂论、零剖心自卑与图书馆起火","2009-02-04","常规主线","现实主线"],["8-0125-04",20090204,20090204,"维度揭秘、“射九日”屠龙与单刷一年","2009-02-04","常规主线","现实主线"],["8-0125-05",20090204,20090204,"金卡入场与路鸣泽“敌在本能寺”自曝","2009-02-04","常规主线","现实主线"]]},{"幕ID":"8/01/26","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第26幕 甘露之殇、挑战者路明非、阳雷与青铜黑棺","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·甘露之殇、挑战者路明非、阳雷与青铜黑棺","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":26,"幕题":"甘露之殇、挑战者路明非、阳雷与青铜黑棺","卷":"8","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["8-0126-01",20090204,20090204,"初见断首与数值碾压","2009-02-04","常规主线","现实主线"],["8-0126-02",20090204,20090204,"拳停地铁与“唯觐见”老唐","2009-02-04","常规主线","现实主线"],["8-0126-03",20090204,20090204,"诸般火焰权能与极限“阳雷”","2009-02-04","常规主线","现实主线"],["8-0126-04",20090204,20090204,"空棺“暴怒”","2009-02-04","常规主线","现实主线"],["8-0126-05",20090204,20090204,"赵筎笙与司马栩栩赴4号线","2009-02-04","常规主线","现实主线"]]},{"幕ID":"8/01/27","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第27幕 白骨之路与螺旋的血恨（李获月决战司马栩栩）","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·白骨之路与螺旋的血恨（李获月决战司马栩栩）","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":27,"幕题":"白骨之路与螺旋的血恨（李获月决战司马栩栩）","卷":"8","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["8-0127-01",20090204,20090204,"夏望挡刀与黑衣李获月现身","2009-02-04","常规主线","现实主线"],["8-0127-02",20090204,20090204,"李月弦复仇宣言","2009-02-04","常规主线","现实主线"],["8-0127-03",20090204,20090204,"断肢重创与秘术“点天灯”","2009-02-04","常规主线","现实主线"],["8-0127-04",20090204,20090204,"盲眼诱敌、金属粉尘与赵筎笙入场","2009-02-04","常规主线","现实主线"],["8-0127-05",20090204,20090204,"赵筎笙殉情与血泊拔心","2009-02-04","常规主线","现实主线"]]},{"幕ID":"8/01/28","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第28幕 拔除龙心、代理人战争与最后问答道别","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·拔除龙心、代理人战争与最后问答道别","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":28,"幕题":"拔除龙心、代理人战争与最后问答道别","卷":"8","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["8-0128-01",20090204,20090204,"夏望暴食自愈与红幕尾随者","2009-02-04","常规主线","现实主线"],["8-0128-02",20090204,20090204,"植入初代种龙心与“皇带走夏”","2009-02-04","常规主线","现实主线"],["8-0128-03",20090204,20090204,"熔红黄金瞳与“代理人战争”","2009-02-04","常规主线","现实主线"],["8-0128-04",20090204,20090204,"耶梦加得真相与黑王血祭","2009-02-04","常规主线","现实主线"],["8-0128-05",20090204,20090204,"诺玛黑客真相与魔方赠礼","2009-02-04","常规主线","现实主线"]]},{"幕ID":"8/01/29","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第29幕 华灯初上、夏弥现身耶梦加得与终点站","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·华灯初上、夏弥现身耶梦加得与终点站","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":29,"幕题":"华灯初上、夏弥现身耶梦加得与终点站","卷":"8","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["8-0129-01",20090204,20090204,"双福音构筑与穹顶龙吼","2009-02-04","常规主线","现实主线"],["8-0129-02",20090204,20090204,"李秋罗开盒“耶梦加得”","2009-02-04","常规主线","现实主线"],["8-0129-03",20090204,20090204,"仕兰旧忆复苏与全城停电","2009-02-04","常规主线","现实主线"],["8-0129-04",20090204,20090204,"夏望噬肉、邵南音断后与“一切皆徒劳”","2009-02-04","常规主线","现实主线"],["8-0129-05",20090204,20090204,"白衣金发“祂”现身与芬里厄苏醒","2009-02-04","常规主线","现实主线"]]},{"幕ID":"8/01/30","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第30幕 Born a stranger、兄弟阋墙与撤销","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·Born a stranger、兄弟阋墙与撤销","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":30,"幕题":"Born a stranger、兄弟阋墙与撤销","卷":"8","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["8-0130-01",20090204,20090204,"Born a stranger与陈雯雯之死","2009-02-04","常规主线","现实主线"],["8-0130-02",20090204,20090204,"暴怒重创芬里厄与林年横刀阻路","2009-02-04","常规主线","现实主线"],["8-0130-03",20090204,20090204,"信任崩塌、傲慢对暴怒","2009-02-04","常规主线","现实主线"],["8-0130-04",20090204,20090204,"香槟赌局、封禁言灵与一毫米杀意","2009-02-04","常规主线","现实主线"],["8-0130-05",20090204,20090204,"撕碎黑炎牢狱与魔鬼解封","2009-02-04","常规主线","现实主线"]]},{"幕ID":"8/01/31","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第31幕 降生魔鬼、倾落皇冠、Checkmate与生路","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·降生魔鬼、倾落皇冠、Checkmate与生路","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":31,"幕题":"降生魔鬼、倾落皇冠、Checkmate与生路","卷":"8","起":20110918,"止":20110918,"起日":"2011-09-18","止日":"2011-09-18","事":[["8-0131-01",20110918,20110918,"苏晓樯折返与皇帝揭破双生子","2011-09-18","常规主线","现实主线"],["8-0131-02",20110918,20110918,"降生魔鬼与权与力初演","2011-09-18","常规主线","现实主线"],["8-0131-03",20110918,20110918,"曼蒂破局、五觉律禁与8号线真相","2011-09-18","常规主线","现实主线"],["8-0131-04",20110918,20110918,"破契之刃与灵肉融合倾落皇冠","2011-09-18","常规主线","现实主线"],["8-0131-05",20110918,20110918,"Checkmate、雨中白花与生路","2011-09-18","常规主线","现实主线"]]},{"幕ID":"8/01/32","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第32幕 皇帝当面、王权枪响与龙渊钥匙","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·皇帝当面、王权枪响与龙渊钥匙","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":32,"幕题":"皇帝当面、王权枪响与龙渊钥匙","卷":"8","起":20110918,"止":20110918,"起日":"2011-09-18","止日":"2011-09-18","事":[["8-0132-01",20110918,20110918,"八岐苏醒与皇帝当面","2011-09-18","常规主线","现实主线"],["8-0132-02",20110918,20110918,"五言灵王权、收殓遗体与血之哀","2011-09-18","常规主线","现实主线"],["8-0132-03",20110918,20110918,"再见浮生与融合排异的代价","2011-09-18","常规主线","现实主线"],["8-0132-04",20110918,20110918,"全城停电星瀑与故宫古镇围龙","2011-09-18","常规主线","现实主线"],["8-0132-05",20110918,20110918,"尼伯龙根的枪响、致电与黄铜钥匙","2011-09-18","常规主线","现实主线"]]},{"幕ID":"8/01/33","名":"屠龙·卷8 北京地铁尼伯龙根与螺旋的血恨·第33幕 古龙脱离、残月新月与黎明胜利者","短名":"卷8·北京地铁尼伯龙根与螺旋的血恨·古龙脱离、残月新月与黎明胜利者","篇":"卷8·北京地铁尼伯龙根与螺旋的血恨","篇号":1,"幕号":33,"幕题":"古龙脱离、残月新月与黎明胜利者","卷":"8","起":20110919,"止":20111201,"起日":"2011-09-19","止日":"2011-12-01","事":[["8-0133-01",20110919,20110919,"故宫龙渊古龙与大图书馆新契","2011-09-19","常规主线","现实主线"],["8-0133-02",20110919,20110919,"苹果园脱离、芬格尔怒斥与救李月弦","2011-09-19","常规主线","现实主线"],["8-0133-03",20110919,20110919,"残月新生与“司马获月”","2011-09-19","常规主线","现实主线"],["8-0133-04",20110901,20110901,"暴雨归校、众生幽蓝梦境与卷8终章","2011-09-01","常规主线","现实主线"],["8-0133-05",20111201,20111201,"冬晨诺顿馆与新生金智苑","2011-12-01","常规主线","现实主线"]]}]},{"名":"9","标题":"卷9 · 马尔代夫与亚特兰提斯试验岛","幕":[{"幕ID":"9/01/01","名":"屠龙·卷9 马尔代夫与亚特兰提斯试验岛·第1幕 丢文件、幼发拉底楼与惊天魔盗团","短名":"卷9·马尔代夫与亚特兰提斯试验岛·丢文件、幼发拉底楼与惊天魔盗团","篇":"卷9·马尔代夫与亚特兰提斯试验岛","篇号":1,"幕号":1,"幕题":"丢文件、幼发拉底楼与惊天魔盗团","卷":"9","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["9-0101-01",20090204,20090204,"主餐厅流言与泄出龙威","2009-02-04","常规主线","现实主线"],["9-0101-02",20090204,20090204,"执行部“又丢文件”与双线派单","2009-02-04","常规主线","现实主线"],["9-0101-03",20090204,20090204,"诺顿馆树洞长谈与楚子航托付","2009-02-04","常规主线","现实主线"],["9-0101-04",20090204,20090204,"芬格尔的吊诡游戏","2009-02-04","常规主线","现实主线"],["9-0101-05",20090204,20090204,"幼发拉底楼秒杀与密道重逢","2009-02-04","常规主线","现实主线"]]},{"幕ID":"9/01/02","名":"屠龙·卷9 马尔代夫与亚特兰提斯试验岛·第2幕 马尔代夫七天六夜、坦白局与末日预言","短名":"卷9·马尔代夫与亚特兰提斯试验岛·马尔代夫七天六夜、坦白局与末日预言","篇":"卷9·马尔代夫与亚特兰提斯试验岛","篇号":1,"幕号":2,"幕题":"马尔代夫七天六夜、坦白局与末日预言","卷":"9","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["9-0102-01",20090204,20090204,"放走内应与“真休假”调令","2009-02-04","常规主线","现实主线"],["9-0102-02",20090204,20090204,"老妈子楚子航与财务室的“练习”","2009-02-04","常规主线","现实主线"],["9-0102-03",20090204,20090204,"CC1000专列和解与第三方黑手推演","2009-02-04","常规主线","现实主线"],["9-0102-04",20090204,20090204,"三遇卡莱尔·卡佩与密会“李月弦”","2009-02-04","常规主线","现实主线"],["9-0102-05",20090204,20090204,"A380坦白局与皇帝观测世界线真相","2009-02-04","常规主线","现实主线"]]},{"幕ID":"9/01/03","名":"屠龙·卷9 马尔代夫与亚特兰提斯试验岛·第3幕 维特尔斯巴赫、扫黄插曲与墓志铭","短名":"卷9·马尔代夫与亚特兰提斯试验岛·维特尔斯巴赫、扫黄插曲与墓志铭","篇":"卷9·马尔代夫与亚特兰提斯试验岛","篇号":1,"幕号":3,"幕题":"维特尔斯巴赫、扫黄插曲与墓志铭","卷":"9","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["9-0103-01",20090204,20090204,"β世界线末日全史与“人奸”林年","2009-02-04","常规主线","现实主线"],["9-0103-02",20090204,20090204,"空中小酒吧买醉与多哈连环撞熟人","2009-02-04","常规主线","现实主线"],["9-0103-03",20090204,20090204,"休战条约与“心君洗礼”血裔秘辛","2009-02-04","常规主线","现实主线"],["9-0103-04",20090204,20090204,"扫黄插曲、驱散麻瓜与维特尔斯巴赫退散","2009-02-04","常规主线","现实主线"]]},{"幕ID":"9/01/04","名":"屠龙·卷9 马尔代夫与亚特兰提斯试验岛·第4幕 Atlantis、皇帝代价与曼蒂做局","短名":"卷9·马尔代夫与亚特兰提斯试验岛·Atlantis、皇帝代价与曼蒂做局","篇":"卷9·马尔代夫与亚特兰提斯试验岛","篇号":1,"幕号":4,"幕题":"Atlantis、皇帝代价与曼蒂做局","卷":"9","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["9-0104-01",20090204,20090204,"床底安娜与“老乡见老乡”","2009-02-04","常规主线","现实主线"],["9-0104-02",20090204,20090204,"冰蓝趾甲油与“墓志铭”","2009-02-04","常规主线","现实主线"],["9-0104-03",20090204,20090204,"亚特兰提斯血书与林年冷酷拒绝","2009-02-04","常规主线","现实主线"],["9-0104-04",20090204,20090204,"2.3维美满家庭与神圣契约真相","2009-02-04","常规主线","现实主线"]]},{"幕ID":"9/01/05","名":"屠龙·卷9 马尔代夫与亚特兰提斯试验岛·第5幕 马代分部、登岛古龙与老同事偶遇","短名":"卷9·马尔代夫与亚特兰提斯试验岛·马代分部、登岛古龙与老同事偶遇","篇":"卷9·马尔代夫与亚特兰提斯试验岛","篇号":1,"幕号":5,"幕题":"马代分部、登岛古龙与老同事偶遇","卷":"9","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["9-0105-01",20090204,20090204,"曼蒂做局小课堂与“心灵的锁链”","2009-02-04","常规主线","现实主线"],["9-0105-02",20090204,20090204,"机场落地、马代分部接机与沙滩欢迎会","2009-02-04","常规主线","现实主线"],["9-0105-03",20090204,20090204,"西语复盘、全员会师与“少女宗师”秒敌","2009-02-04","常规主线","现实主线"]]},{"幕ID":"9/01/06","名":"屠龙·卷9 马尔代夫与亚特兰提斯试验岛·第6幕 奇怪三方会谈、T-800上强度与重赛","短名":"卷9·马尔代夫与亚特兰提斯试验岛·奇怪三方会谈、T-800上强度与重赛","篇":"卷9·马尔代夫与亚特兰提斯试验岛","篇号":1,"幕号":6,"幕题":"奇怪三方会谈、T-800上强度与重赛","卷":"9","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["9-0106-01",20090204,20090204,"古龙揭秘、龙族进化论与黑市产业链","2009-02-04","常规主线","现实主线"],["9-0106-02",20090204,20090204,"餐厅偶遇wonderpus与皇帝组往事","2009-02-04","常规主线","现实主线"],["9-0106-03",20090204,20090204,"椰树下奇怪三方会谈与“三角盟约”","2009-02-04","常规主线","现实主线"],["9-0106-04",20090204,20090204,"T-800五番战与酒德麻衣“上强度”","2009-02-04","常规主线","现实主线"],["9-0106-05",20090204,20090204,"李获月七番战重赛与主泳池调理","2009-02-04","常规主线","现实主线"]]},{"幕ID":"9/01/07","名":"屠龙·卷9 马尔代夫与亚特兰提斯试验岛·第7幕 绝对爆发力、人工泻湖与刹那芳华","短名":"卷9·马尔代夫与亚特兰提斯试验岛·绝对爆发力、人工泻湖与刹那芳华","篇":"卷9·马尔代夫与亚特兰提斯试验岛","篇号":1,"幕号":7,"幕题":"绝对爆发力、人工泻湖与刹那芳华","卷":"9","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["9-0107-01",20090204,20090204,"沙滩特训、月系统猜想与“心腹大患”","2009-02-04","常规主线","现实主线"],["9-0107-02",20090204,20090204,"海边法餐厅夜谈与叶列娜降临","2009-02-04","常规主线","现实主线"],["9-0107-03",20090204,20090204,"古龙“摆烂”、血统弱点与第四锁链【绝对爆发力】","2009-02-04","常规主线","现实主线"],["9-0107-04",20090204,20090204,"水淹别墅与惊世“人工泻湖”","2009-02-04","常规主线","现实主线"],["9-0107-05",20090204,20090204,"“人肉GPS”掘沙出土与曼蒂背信弃义抢人","2009-02-04","常规主线","现实主线"]]},{"幕ID":"9/01/08","名":"屠龙·卷9 马尔代夫与亚特兰提斯试验岛·第8幕 残次品、安娜交易与亚特兰提斯芙洛拉","短名":"卷9·马尔代夫与亚特兰提斯试验岛·残次品、安娜交易与亚特兰提斯芙洛拉","篇":"卷9·马尔代夫与亚特兰提斯试验岛","篇号":1,"幕号":8,"幕题":"残次品、安娜交易与亚特兰提斯芙洛拉","卷":"9","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["9-0108-01",20090204,20090204,"水上别墅软禁、柏拉图之吻与9×39mm枪击","2009-02-04","常规主线","现实主线"],["9-0108-02",20090204,20090204,"李获月救场、轮椅社死与“残次品”真相","2009-02-04","常规主线","现实主线"],["9-0108-03",20090204,20090204,"主酒吧介入安娜交易与巴巴罗萨船长","2009-02-04","常规主线","现实主线"],["9-0108-04",20090204,20090204,"印度洋三大传说与黄金风暴之争","2009-02-04","常规主线","现实主线"],["9-0108-05",20090204,20090204,"双狮家徽威慑与考古疯女芙洛拉秘史","2009-02-04","常规主线","现实主线"]]},{"幕ID":"9/01/09","名":"屠龙·卷9 马尔代夫与亚特兰提斯试验岛·第9幕 自由意志、海底拾月与龙血水蛭","短名":"卷9·马尔代夫与亚特兰提斯试验岛·自由意志、海底拾月与龙血水蛭","篇":"卷9·马尔代夫与亚特兰提斯试验岛","篇号":1,"幕号":9,"幕题":"自由意志、海底拾月与龙血水蛭","卷":"9","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["9-0109-01",20090204,20090204,"酒吧两清、娜塔莉亚破冰与泳池沉睡","2009-02-04","常规主线","现实主线"],["9-0109-02",20090204,20090204,"噩梦尸山、圣意自由意志与李星楚之赌","2009-02-04","常规主线","现实主线"],["9-0109-03",20090204,20090204,"惊恐发作投海与五公里深海“拾月”","2009-02-04","常规主线","现实主线"],["9-0109-04",20090204,20090204,"宿醉裸醒乌龙、1v10护花与纳希莫夫托付","2009-02-04","常规主线","现实主线"],["9-0109-05",20090204,20090204,"斯米尔诺出海暗线与“第一次”暴击","2009-02-04","常规主线","现实主线"]]},{"幕ID":"9/01/10","名":"屠龙·卷9 马尔代夫与亚特兰提斯试验岛·第10幕 连锁反应、蕾娜塔启航与沉没货船","短名":"卷9·马尔代夫与亚特兰提斯试验岛·连锁反应、蕾娜塔启航与沉没货船","篇":"卷9·马尔代夫与亚特兰提斯试验岛","篇号":1,"幕号":10,"幕题":"连锁反应、蕾娜塔启航与沉没货船","卷":"9","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["9-0110-01",20090204,20090204,"“多喝菠萝汁”、SPA岛交易与龙血水蛭","2009-02-04","常规主线","现实主线"],["9-0110-02",20090204,20090204,"主餐厅偶遇林弦、旧约与连锁反应","2009-02-04","常规主线","现实主线"],["9-0110-03",20090204,20090204,"林弦交易与林年的死敌底线","2009-02-04","常规主线","现实主线"],["9-0110-04",20090204,20090204,"芙洛拉噩梦、38根金条与蕾娜塔启航","2009-02-04","常规主线","现实主线"],["9-0110-05",20090204,20090204,"犹大三十枚银币、沉船“女王号”与惊天幌子","2009-02-04","常规主线","现实主线"]]},{"幕ID":"9/01/11","名":"屠龙·卷9 马尔代夫与亚特兰提斯试验岛·第11幕 应许之地、夺船暴风雨与登岛","短名":"卷9·马尔代夫与亚特兰提斯试验岛·应许之地、夺船暴风雨与登岛","篇":"卷9·马尔代夫与亚特兰提斯试验岛","篇号":1,"幕号":11,"幕题":"应许之地、夺船暴风雨与登岛","卷":"9","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["9-0111-01",20090204,20090204,"海盗蛰伏两年收网","2009-02-04","常规主线","现实主线"],["9-0111-02",20090204,20090204,"应许之地的回归之谜","2009-02-04","常规主线","现实主线"],["9-0111-03",20090204,20090204,"烙印携带者真相","2009-02-04","常规主线","现实主线"],["9-0111-04",20090204,20090204,"克莱因瓶风暴突围","2009-02-04","常规主线","现实主线"],["9-0111-05",20090204,20090204,"静电炸弹破敌抵岸","2009-02-04","常规主线","现实主线"]]},{"幕ID":"9/01/12","名":"屠龙·卷9 马尔代夫与亚特兰提斯试验岛·第12幕 侏罗纪黄金海岸、永恒之王与海上芭蕾","短名":"卷9·马尔代夫与亚特兰提斯试验岛·侏罗纪黄金海岸、永恒之王与海上芭蕾","篇":"卷9·马尔代夫与亚特兰提斯试验岛","篇号":1,"幕号":12,"幕题":"侏罗纪黄金海岸、永恒之王与海上芭蕾","卷":"9","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["9-0112-01",20090204,20090204,"棘背龙伏击与炼金砂金","2009-02-04","常规主线","现实主线"],["9-0112-02",20090204,20090204,"首位血裔的代价","2009-02-04","常规主线","现实主线"],["9-0112-03",20090204,20090204,"海面浮尸与血裔奖励","2009-02-04","常规主线","现实主线"],["9-0112-04",20090204,20090204,"所罗门钥匙开海","2009-02-04","常规主线","现实主线"],["9-0112-05",20090204,20090204,"路明非串联全局","2009-02-04","常规主线","现实主线"],["9-0112-06",20090204,20090204,"恐龙版混血种真相","2009-02-04","常规主线","现实主线"]]},{"幕ID":"9/01/13","名":"屠龙·卷9 马尔代夫与亚特兰提斯试验岛·第13幕 多方登陆实验岛与太古权现初揭","短名":"卷9·马尔代夫与亚特兰提斯试验岛·多方登陆实验岛与太古权现初揭","篇":"卷9·马尔代夫与亚特兰提斯试验岛","篇号":1,"幕号":13,"幕题":"多方登陆实验岛与太古权现初揭","卷":"9","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["9-0113-01",20090204,20090204,"真空女王险闯鬼门关","2009-02-04","常规主线","现实主线"],["9-0113-02",20090204,20090204,"恐龙暴动与中央山脉线索","2009-02-04","常规主线","现实主线"],["9-0113-03",20090204,20090204,"试验岛假说成型","2009-02-04","常规主线","现实主线"],["9-0113-04",20090204,20090204,"第四与第五锁链初揭","2009-02-04","常规主线","现实主线"],["9-0113-05",20090204,20090204,"拆穿叶列娜身世","2009-02-04","常规主线","现实主线"]]},{"幕ID":"9/01/14","名":"屠龙·卷9 马尔代夫与亚特兰提斯试验岛·第14幕 骇龙鲸、神霄发波与居家形态山脉","短名":"卷9·马尔代夫与亚特兰提斯试验岛·骇龙鲸、神霄发波与居家形态山脉","篇":"卷9·马尔代夫与亚特兰提斯试验岛","篇号":1,"幕号":14,"幕题":"骇龙鲸、神霄发波与居家形态山脉","卷":"9","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["9-0114-01",20090204,20090204,"皇帝踏平试验岛之谜","2009-02-04","常规主线","现实主线"],["9-0114-02",20090204,20090204,"外科级雷霆开颅取熔瞳","2009-02-04","常规主线","现实主线"],["9-0114-03",20090204,20090204,"李获月主动受术试错","2009-02-04","常规主线","现实主线"],["9-0114-04",20090204,20090204,"君焰遇活肤与blacksheepwall","2009-02-04","常规主线","现实主线"],["9-0114-05",20090204,20090204,"路明非救零汇合","2009-02-04","常规主线","现实主线"],["9-0114-06",20090204,20090204,"皇帝苏醒与“生死与共”契约","2009-02-04","常规主线","现实主线"]]},{"幕ID":"9/01/15","名":"屠龙·卷9 马尔代夫与亚特兰提斯试验岛·第15幕 骸骨之路阶下囚、血祭驮天与神选之族","短名":"卷9·马尔代夫与亚特兰提斯试验岛·骸骨之路阶下囚、血祭驮天与神选之族","篇":"卷9·马尔代夫与亚特兰提斯试验岛","篇号":1,"幕号":15,"幕题":"骸骨之路阶下囚、血祭驮天与神选之族","卷":"9","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["9-0115-01",20090204,20090204,"马尔代夫海滩余话","2009-02-04","常规主线","现实主线"],["9-0115-02",20090204,20090204,"林年独登最高神山","2009-02-04","常规主线","现实主线"],["9-0115-03",20090204,20090204,"路明非夺药救零","2009-02-04","常规主线","现实主线"],["9-0115-04",20090204,20090204,"wonderpus以身入局","2009-02-04","常规主线","现实主线"],["9-0115-05",20090204,20090204,"白骨王座与“你先开的”","2009-02-04","常规主线","现实主线"]]},{"幕ID":"9/01/16","名":"屠龙·卷9 马尔代夫与亚特兰提斯试验岛·第16幕 古龙血祭、后手控场与黄金书库宝藏","短名":"卷9·马尔代夫与亚特兰提斯试验岛·古龙血祭、后手控场与黄金书库宝藏","篇":"卷9·马尔代夫与亚特兰提斯试验岛","篇号":1,"幕号":16,"幕题":"古龙血祭、后手控场与黄金书库宝藏","卷":"9","起":20111129,"止":20111129,"起日":"2011-11-29","止日":"2011-11-29","事":[["9-0116-01",20111129,20111129,"山巅三秒交锋与沙滩俘获小女巫","2011-11-29","常规主线","现实主线"],["9-0116-02",20111129,20111129,"碾压六阶刹那、首现王域与逼问带路","2011-11-29","常规主线","现实主线"],["9-0116-03",20111129,20111129,"绝壁空城与血祭暴龙噬人","2011-11-29","常规主线","现实主线"],["9-0116-04",20111129,20111129,"地牢后手、穆蒙断局与AWM狙击控场","2011-11-29","常规主线","现实主线"],["9-0116-05",20111129,20111129,"埃尔之名、王域遣散与路明非守场","2011-11-29","常规主线","现实主线"],["9-0116-06",20111129,20111129,"穿行千度火海与黄金书库门扉","2011-11-29","常规主线","现实主线"]]},{"幕ID":"9/01/17","名":"屠龙·卷9 马尔代夫与亚特兰提斯试验岛·第17幕 熔瞳换心仪式、福音对福音与血统坍缩狩龙王","短名":"卷9·马尔代夫与亚特兰提斯试验岛·熔瞳换心仪式、福音对福音与血统坍缩狩龙王","篇":"卷9·马尔代夫与亚特兰提斯试验岛","篇号":1,"幕号":17,"幕题":"熔瞳换心仪式、福音对福音与血统坍缩狩龙王","卷":"9","起":20111129,"止":20111130,"起日":"2011-11-29","止日":"2011-11-30","事":[["9-0117-01",20111129,20111129,"黄金书库与契约等价交换","2011-11-29","常规主线","现实主线"],["9-0117-02",20111129,20111129,"青铜手术台筑熔瞳与浮生急救","2011-11-29","常规主线","现实主线"],["9-0117-03",20111130,20111130,"再登神山、福音对福音与击坠青龙","2011-11-30","常规主线","现实主线"],["9-0117-04",20111130,20111130,"泰山压顶、双暴血清场与达摩克利斯之剑","2011-11-30","常规主线","现实主线"],["9-0117-05",20111130,20111130,"冻土神庙异象、尤弥尔遗恨与血统坍缩·狩龙王","2011-11-30","常规主线","现实主线"]]},{"幕ID":"9/01/18","名":"屠龙·卷9 马尔代夫与亚特兰提斯试验岛·第18幕 大崩溃、鲸落、wonderpus审判与救援","短名":"卷9·马尔代夫与亚特兰提斯试验岛·大崩溃、鲸落、wonderpus审判与救援","篇":"卷9·马尔代夫与亚特兰提斯试验岛","篇号":1,"幕号":18,"幕题":"大崩溃、鲸落、wonderpus审判与救援","卷":"9","起":20111130,"止":20111130,"起日":"2011-11-30","止日":"2011-11-30","事":[["9-0118-01",20111130,20111130,"狩龙王戒断与岛屿大崩溃","2011-11-30","常规主线","现实主线"],["9-0118-02",20111130,20111130,"深渊会大蛇、斯尔本特归墟与鲸落","2011-11-30","常规主线","现实主线"],["9-0118-03",20111130,20111130,"浮生大转移、皇帝降临与高空审判","2011-11-30","常规主线","现实主线"],["9-0118-04",20111130,20111130,"黄金书库固化、赤狄恒温与诡异救援","2011-11-30","常规主线","现实主线"]]},{"幕ID":"9/01/19","名":"屠龙·卷9 马尔代夫与亚特兰提斯试验岛·第19幕 篝火晚会、白色噩梦与渊源始因1945","短名":"卷9·马尔代夫与亚特兰提斯试验岛·篝火晚会、白色噩梦与渊源始因1945","篇":"卷9·马尔代夫与亚特兰提斯试验岛","篇号":1,"幕号":19,"幕题":"篝火晚会、白色噩梦与渊源始因1945","卷":"9","起":20111201,"止":20111203,"起日":"2011-12-01","止日":"2011-12-03","事":[["9-0119-01",20111201,20111201,"船长室匿名坐标与货船返航善后","2011-12-01","常规主线","现实主线"],["9-0119-02",20111201,20111201,"603别墅、血海噩梦与篝火晚会","2011-12-01","常规主线","现实主线"],["9-0119-03",20111203,20111203,"白色大坝噩梦与神户山路三脚钉","2011-12-03","常规主线","现实主线"],["9-0119-04",20111203,20111203,"1945神户渊源始因与“森罗地狱”教室","2011-12-03","常规主线","现实主线"],["9-0119-05",20111203,20111203,"血腥《最后的晚餐》、黑袍鬼魅与刀铭“林年”","2011-12-03","常规主线","现实主线"]]},{"幕ID":"9/01/20","名":"屠龙·卷9 马尔代夫与亚特兰提斯试验岛·第20幕 返航港口、查岗分赃与第三种选择","短名":"卷9·马尔代夫与亚特兰提斯试验岛·返航港口、查岗分赃与第三种选择","篇":"卷9·马尔代夫与亚特兰提斯试验岛","篇号":1,"幕号":20,"幕题":"返航港口、查岗分赃与第三种选择","卷":"9","起":20130301,"止":20130301,"起日":"2013-03-01","止日":"2013-03-01","事":[["9-0120-01",20130301,20130301,"芝加哥港口接船与九百九十九块金砖","2013-03-01","常规主线","现实主线"],["9-0120-02",20130301,20130301,"卡塞尔血焰毒蛇夜与守夜人论坛斗嘴","2013-03-01","常规主线","现实主线"],["9-0120-03",20130301,20130301,"林年暗约、苏晓樯查岗与冥照出逃","2013-03-01","常规主线","现实主线"],["9-0120-04",20130301,20130301,"红松林五五分赃与“第三种选择”","2013-03-01","常规主线","现实主线"]]}]},{"名":"10","标题":"卷10 · 日本时局、暗杀风暴与台场战役","幕":[{"幕ID":"10/01/01","名":"屠龙·卷10 日本时局、暗杀风暴与台场战役·第1幕 战鼓之心、苏晓樯与落地日本","短名":"卷10·日本时局、暗杀风暴与台场战役·战鼓之心、苏晓樯与落地日本","篇":"卷10·日本时局、暗杀风暴与台场战役","篇号":1,"幕号":1,"幕题":"战鼓之心、苏晓樯与落地日本","卷":"10","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["10-0101-01",20090204,20090204,"洗金定策、苏晓樯隔阂与诺玛急讯","2009-02-04","常规主线","现实主线"],["10-0101-02",20090204,20090204,"战鼓之心、猛鬼众暗涌与政治博弈","2009-02-04","常规主线","现实主线"],["10-0101-03",20090204,20090204,"四人先遣小队与环球婚礼插曲","2009-02-04","常规主线","现实主线"],["10-0101-04",20090204,20090204,"616寝室PSN留言、邀李获月与祈福红绳","2009-02-04","常规主线","现实主线"],["10-0101-05",20090204,20090204,"《苏晓樯》葬礼与冰原龙王狩血斗","2009-02-04","常规主线","现实主线"],["10-0101-06",20090204,20090204,"解封SS级档案：列宁号与林弦照片","2009-02-04","常规主线","现实主线"]]},{"幕ID":"10/01/02","名":"屠龙·卷10 日本时局、暗杀风暴与台场战役·第2幕 迎宾地狱、歌舞伎町兴师问罪与未来情报","短名":"卷10·日本时局、暗杀风暴与台场战役·迎宾地狱、歌舞伎町兴师问罪与未来情报","篇":"卷10·日本时局、暗杀风暴与台场战役","篇号":1,"幕号":2,"幕题":"迎宾地狱、歌舞伎町兴师问罪与未来情报","卷":"10","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["10-0102-01",20090204,20090204,"机舱科普格局、林弦警戒与横滨偷渡着陆","2009-02-04","常规主线","现实主线"],["10-0102-02",20090204,20090204,"红毯迎宾大道、糖衣炮弹与外围炮火","2009-02-04","常规主线","现实主线"],["10-0102-03",20090204,20090204,"专机殉爆、空中截弹与千米无头血狱","2009-02-04","常规主线","现实主线"],["10-0102-04",20090204,20090204,"虐杀迎宾队、犬山贺九阶刹那与瞬移逃爆","2009-02-04","常规主线","现实主线"],["10-0102-05",20090204,20090204,"闸断百亿红灯区与落脚八俣俱乐部","2009-02-04","常规主线","现实主线"],["10-0102-06",20090204,20090204,"强势兴师问罪、新猛鬼众内幕与大义灭亲","2009-02-04","常规主线","现实主线"]]},{"幕ID":"10/01/03","名":"屠龙·卷10 日本时局、暗杀风暴与台场战役·第3幕 上杉家主、极乐水与构筑审判疑云","短名":"卷10·日本时局、暗杀风暴与台场战役·上杉家主、极乐水与构筑审判疑云","篇":"卷10·日本时局、暗杀风暴与台场战役","篇号":1,"幕号":3,"幕题":"上杉家主、极乐水与构筑审判疑云","卷":"10","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["10-0103-01",20090204,20090204,"信息孤岛、未来线头脑风暴与“龙王狩”闹剧","2009-02-04","常规主线","现实主线"],["10-0103-02",20090204,20090204,"东京暗面、极乐水掘根与出动上杉家主之争","2009-02-04","常规主线","现实主线"],["10-0103-03",20090204,20090204,"拙劣妆容与“女为悦己者容”","2009-02-04","常规主线","现实主线"],["10-0103-04",20090204,20090204,"全体土下座震慑与绘梨衣的冰冷隔阂","2009-02-04","常规主线","现实主线"],["10-0103-05",20090204,20090204,"宽体金线蛭溯源与“复数超级混血种”","2009-02-04","常规主线","现实主线"],["10-0103-06",20090204,20090204,"宫本一心近况与“月蚀”构筑审判密谋","2009-02-04","常规主线","现实主线"]]},{"幕ID":"10/01/04","名":"屠龙·卷10 日本时局、暗杀风暴与台场战役·第4幕 涩谷金粉天堂、烤肉调停与干女儿","短名":"卷10·日本时局、暗杀风暴与台场战役·涩谷金粉天堂、烤肉调停与干女儿","篇":"卷10·日本时局、暗杀风暴与台场战役","篇号":1,"幕号":4,"幕题":"涩谷金粉天堂、烤肉调停与干女儿","卷":"10","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["10-0104-01",20090204,20090204,"信任危机、绘梨衣病况面板与源稚生现身","2009-02-04","常规主线","现实主线"],["10-0104-02",20090204,20090204,"小山隆造始末、神户血祭与残臂疑云","2009-02-04","常规主线","现实主线"],["10-0104-03",20090204,20090204,"“无刀取”蓄势与首揭皇帝“降临”权柄","2009-02-04","常规主线","现实主线"],["10-0104-04",20090204,20090204,"皇帝三大制约、精神波长验身与约见绘梨衣","2009-02-04","常规主线","现实主线"],["10-0104-05",20090204,20090204,"深海暗查方略与八俣“金粉天堂”","2009-02-04","常规主线","现实主线"],["10-0104-06",20090204,20090204,"“剑御·朝杀”试锋、烤肉调停与猎犬忠告","2009-02-04","常规主线","现实主线"]]},{"幕ID":"10/01/05","名":"屠龙·卷10 日本时局、暗杀风暴与台场战役·第5幕 图穷匕见、奶妈组窥探与溜家计划","短名":"卷10·日本时局、暗杀风暴与台场战役·图穷匕见、奶妈组窥探与溜家计划","篇":"卷10·日本时局、暗杀风暴与台场战役","篇号":1,"幕号":5,"幕题":"图穷匕见、奶妈组窥探与溜家计划","卷":"10","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["10-0105-01",20090204,20090204,"酒池肉林接风宴、四干女儿与洗手间密谋","2009-02-04","常规主线","现实主线"],["10-0105-02",20090204,20090204,"“金毘罗船々”车轮战、迷幻烧酒与林年挡酒","2009-02-04","常规主线","现实主线"],["10-0105-03",20090204,20090204,"三度暴血目压九阶刹那与“天差地别”","2009-02-04","常规主线","现实主线"],["10-0105-04",20090204,20090204,"月蚀筛猛鬼奇谋与“奶妈组”楼顶窥探","2009-02-04","常规主线","现实主线"],["10-0105-05",20090204,20090204,"源稚生离间隐情、咳乌血与暗红深虹药剂","2009-02-04","常规主线","现实主线"],["10-0105-06",20090204,20090204,"神秘“加菲猫”与惊险溜家计划","2009-02-04","常规主线","现实主线"]]},{"幕ID":"10/01/06","名":"屠龙·卷10 日本时局、暗杀风暴与台场战役·第6幕 六本木VIC、樱井小暮新猛鬼众与审判本质","短名":"卷10·日本时局、暗杀风暴与台场战役·六本木VIC、樱井小暮新猛鬼众与审判本质","篇":"卷10·日本时局、暗杀风暴与台场战役","篇号":1,"幕号":6,"幕题":"六本木VIC、樱井小暮新猛鬼众与审判本质","卷":"10","起":20120301,"止":20120301,"起日":"2012-03-01","止日":"2012-03-01","事":[["10-0106-01",20120301,20120301,"源氏重工29层凶案与绘梨衣跳桥翘家","2012-03-01","常规主线","现实主线"],["10-0106-02",20120301,20120301,"六本木窘境、无上限黑卡与V3闭门","2012-03-01","常规主线","现实主线"],["10-0106-03",20120301,20120301,"镰鼬搜毒、极乐水鉴真与点名妈妈桑","2012-03-01","常规主线","现实主线"],["10-0106-04",20120301,20120301,"樱井小暮土下座、“新猛鬼众”分裂与便签","2012-03-01","常规主线","现实主线"],["10-0106-05",20120301,20120301,"绘梨衣硬闯舞池与VIC炒饭夜谈","2012-03-01","常规主线","现实主线"]]},{"幕ID":"10/01/07","名":"屠龙·卷10 日本时局、暗杀风暴与台场战役·第7幕 绘梨衣去留、洲际导弹突袭与捕兽夹","短名":"卷10·日本时局、暗杀风暴与台场战役·绘梨衣去留、洲际导弹突袭与捕兽夹","篇":"卷10·日本时局、暗杀风暴与台场战役","篇号":1,"幕号":7,"幕题":"绘梨衣去留、洲际导弹突袭与捕兽夹","卷":"10","起":20120302,"止":20120302,"起日":"2012-03-02","止日":"2012-03-02","事":[["10-0107-01",20120302,20120302,"马扎构筑“审判”与罗曼尼康帝引爆","2012-03-02","常规主线","现实主线"],["10-0107-02",20120302,20120302,"“撤销”实测、绘梨衣去留与工厂便签","2012-03-02","常规主线","现实主线"],["10-0107-03",20120302,20120302,"EMP黑洞、0.26秒袭塔与paco发令","2012-03-02","常规主线","现实主线"],["10-0107-04",20120302,20120302,"新猛鬼众阳谋与“Hello, sis.”撞墙对峙","2012-03-02","常规主线","现实主线"],["10-0107-05",20120302,20120302,"镰鼬清场、般若“毒蛇”与“吸血镰·大群”","2012-03-02","常规主线","现实主线"]]},{"幕ID":"10/01/08","名":"屠龙·卷10 日本时局、暗杀风暴与台场战役·第8幕 酒吞复合领域、落雷与我即是皇帝","短名":"卷10·日本时局、暗杀风暴与台场战役·酒吞复合领域、落雷与我即是皇帝","篇":"卷10·日本时局、暗杀风暴与台场战役","篇号":1,"幕号":8,"幕题":"酒吞复合领域、落雷与我即是皇帝","卷":"10","起":20120303,"止":20120303,"起日":"2012-03-03","止日":"2012-03-03","事":[["10-0108-01",20120303,20120303,"“太阳时钟”伏击酒吞樱井明与话疗交锋","2012-03-03","常规主线","现实主线"],["10-0108-02",20120303,20120303,"仕兰旧忆、“八岐”接臂与复合领域猛攻","2012-03-03","常规主线","现实主线"],["10-0108-03",20120303,20120303,"河图轰飞、落雷必中与八岐七次重生","2012-03-03","常规主线","现实主线"],["10-0108-04",20120303,20120303,"河图拔楼与李获月“神霄·落雷”破局","2012-03-03","常规主线","现实主线"],["10-0108-05",20120303,20120303,"辉夜姬控评、定向爆楼与天台点破破绽","2012-03-03","常规主线","现实主线"]]},{"幕ID":"10/01/09","名":"屠龙·卷10 日本时局、暗杀风暴与台场战役·第9幕 本家劫道、蒙面狂徒漂移与上杉越拉面","短名":"卷10·日本时局、暗杀风暴与台场战役·本家劫道、蒙面狂徒漂移与上杉越拉面","篇":"卷10·日本时局、暗杀风暴与台场战役","篇号":1,"幕号":9,"幕题":"本家劫道、蒙面狂徒漂移与上杉越拉面","卷":"10","起":20120304,"止":20120304,"起日":"2012-03-04","止日":"2012-03-04","事":[["10-0109-01",20120304,20120304,"V3战后定调“称皇帝”与朝日电视台劫车","2012-03-04","常规主线","现实主线"],["10-0109-02",20120304,20120304,"本家识破、丝袜蒙面战“阴流”与法拉利死追","2012-03-04","常规主线","现实主线"],["10-0109-03",20120304,20120304,"《东京漂移》砸坡飞车、单手撑漂与曼蒂劫波","2012-03-04","常规主线","现实主线"],["10-0109-04",20120304,20120304,"硬扛王权、曼蒂狙击与兜帽少女逼翻法拉利","2012-03-04","常规主线","现实主线"],["10-0109-05",20120304,20120304,"本乡三丁目、吃玻璃与「天下一品」越师傅拉面","2012-03-04","常规主线","现实主线"]]},{"幕ID":"10/01/10","名":"屠龙·卷10 日本时局、暗杀风暴与台场战役·第10幕 三个地址、庭院合作与赤汤疗养院","短名":"卷10·日本时局、暗杀风暴与台场战役·三个地址、庭院合作与赤汤疗养院","篇":"卷10·日本时局、暗杀风暴与台场战役","篇号":1,"幕号":10,"幕题":"三个地址、庭院合作与赤汤疗养院","卷":"10","起":20120305,"止":20120305,"起日":"2012-03-05","止日":"2012-03-05","事":[["10-0110-01",20120305,20120305,"三工厂地址与绘梨衣“无遥远未来”便签","2012-03-05","常规主线","现实主线"],["10-0110-02",20120305,20120305,"枯山水庭院疗伤与林弦、王将“田忌赛马”","2012-03-05","常规主线","现实主线"],["10-0110-03",20120305,20120305,"源氏重工火警、皮卡返新宿与橘政宗道破天机","2012-03-05","常规主线","现实主线"],["10-0110-04",20120305,20120305,"橘政宗土下座求援、“口住”压苏生与地下结盟","2012-03-05","常规主线","现实主线"],["10-0110-05",20120305,20120305,"奥多摩町赤汤疗养院、红汤腐化与“烛牙”樱井明","2012-03-05","常规主线","现实主线"]]},{"幕ID":"10/01/11","名":"屠龙·卷10 日本时局、暗杀风暴与台场战役·第11幕 暗杀名单、八岐大蛇与吉田咲袭击","短名":"卷10·日本时局、暗杀风暴与台场战役·暗杀名单、八岐大蛇与吉田咲袭击","篇":"卷10·日本时局、暗杀风暴与台场战役","篇号":1,"幕号":11,"幕题":"暗杀名单、八岐大蛇与吉田咲袭击","卷":"10","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["10-0111-01",20090204,20090204,"樱井姐弟交锋与“阶梯”往事","2009-02-04","常规主线","现实主线"],["10-0111-02",20090204,20090204,"六人暗杀名单、风间琉璃截胡与“八岐大蛇”","2009-02-04","常规主线","现实主线"],["10-0111-03",20090204,20090204,"引路熟人吉田咲与第十五签凶","2009-02-04","常规主线","现实主线"],["10-0111-04",20090204,20090204,"偶遇“夏弥”、地铁脱轨与巷口骨爪袭杀","2009-02-04","常规主线","现实主线"]]},{"幕ID":"10/01/12","名":"屠龙·卷10 日本时局、暗杀风暴与台场战役·第12幕 骨瓷之女、福音骨权王座与血裔力之眼","短名":"卷10·日本时局、暗杀风暴与台场战役·骨瓷之女、福音骨权王座与血裔力之眼","篇":"卷10·日本时局、暗杀风暴与台场战役","篇号":1,"幕号":12,"幕题":"骨瓷之女、福音骨权王座与血裔力之眼","卷":"10","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["10-0112-01",20090204,20090204,"三岛由乃埋C4与羽月莲十六年“功课”","2009-02-04","常规主线","现实主线"],["10-0112-02",20090204,20090204,"“福音·骨权王座”贯胸与血统遏制","2009-02-04","常规主线","现实主线"],["10-0112-03",20090204,20090204,"《山王契约书》与成为耶梦加得血裔","2009-02-04","常规主线","现实主线"],["10-0112-04",20090204,20090204,"破甲羽月莲、林年救场与“过去的战争”","2009-02-04","常规主线","现实主线"],["10-0112-05",20090204,20090204,"“浮生”瞬移与演示“万物之眼”","2009-02-04","常规主线","现实主线"]]},{"幕ID":"10/01/13","名":"屠龙·卷10 日本时局、暗杀风暴与台场战役·第13幕 龙血斗蛐蛐、御灵前与另一个八岐","短名":"卷10·日本时局、暗杀风暴与台场战役·龙血斗蛐蛐、御灵前与另一个八岐","篇":"卷10·日本时局、暗杀风暴与台场战役","篇号":1,"幕号":13,"幕题":"龙血斗蛐蛐、御灵前与另一个八岐","卷":"10","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["10-0113-01",20090204,20090204,"龙血斗蛐蛐与八岐实测“万物之眼”","2009-02-04","常规主线","现实主线"],["10-0113-02",20090204,20090204,"“最强A级”卡BUG火墙与半径20米火星雷阵","2009-02-04","常规主线","现实主线"],["10-0113-03",20090204,20090204,"宫本一心遇刺与恺撒侧写名单","2009-02-04","常规主线","现实主线"],["10-0113-04",20090204,20090204,"正统“月”激斗风间琉璃与另一个“八岐”","2009-02-04","常规主线","现实主线"]]},{"幕ID":"10/01/14","名":"屠龙·卷10 日本时局、暗杀风暴与台场战役·第14幕 雨夜噩梦家长训话与曼蒂的十字路口","短名":"卷10·日本时局、暗杀风暴与台场战役·雨夜噩梦家长训话与曼蒂的十字路口","篇":"卷10·日本时局、暗杀风暴与台场战役","篇号":1,"幕号":14,"幕题":"雨夜噩梦家长训话与曼蒂的十字路口","卷":"10","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["10-0114-01",20090204,20090204,"神霄地雷诀、法拉第笼与连斩八岐七尾","2009-02-04","常规主线","现实主线"],["10-0114-02",20090204,20090204,"复合领域“梦貘”、北京胡同往事与金辉救赎","2009-02-04","常规主线","现实主线"],["10-0114-03",20090204,20090204,"活化旧心、精神之“茧”与脑桥中断手术","2009-02-04","常规主线","现实主线"],["10-0114-04",20090204,20090204,"两尊幕后黑手与曼蒂的十字路口","2009-02-04","常规主线","现实主线"]]},{"幕ID":"10/01/15","名":"屠龙·卷10 日本时局、暗杀风暴与台场战役·第15幕 新rockza秀场：曼蒂VS三岛由乃（一至九）","短名":"卷10·日本时局、暗杀风暴与台场战役·新rockza秀场：曼蒂VS三岛由乃（一至九）","篇":"卷10·日本时局、暗杀风暴与台场战役","篇号":1,"幕号":15,"幕题":"新rockza秀场：曼蒂VS三岛由乃（一至九）","卷":"10","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["10-0115-01",20090204,20090204,"舍A弃C择B与开场反侦察","2009-02-04","常规主线","现实主线"],["10-0115-02",20090204,20090204,"水球自爆、暴民武装与卡座屠杀","2009-02-04","常规主线","现实主线"],["10-0115-03",20090204,20090204,"言灵“冥潮”解码与真假三岛由乃反转","2009-02-04","常规主线","现实主线"],["10-0115-04",20090204,20090204,"“避水/蚣蝮壳刃”与OSS间谍枪","2009-02-04","常规主线","现实主线"]]},{"幕ID":"10/01/16","名":"屠龙·卷10 日本时局、暗杀风暴与台场战役·第16幕 战前会议、面壁者恺撒与肃清内乱","短名":"卷10·日本时局、暗杀风暴与台场战役·战前会议、面壁者恺撒与肃清内乱","篇":"卷10·日本时局、暗杀风暴与台场战役","篇号":1,"幕号":16,"幕题":"战前会议、面壁者恺撒与肃清内乱","卷":"10","起":20120311,"止":20120311,"起日":"2012-03-11","止日":"2012-03-11","事":[["10-0116-01",20120311,20120311,"八俣俱乐部密谈：内鬼推演与夺取总指挥权","2012-03-11","常规主线","现实主线"],["10-0116-02",20120311,20120311,"面壁者恺撒、隔离楚子航与风间琉璃情报","2012-03-11","常规主线","现实主线"],["10-0116-03",20120311,20120311,"夜游东横：土屋凑斗与犬山家监守自盗","2012-03-11","常规主线","现实主线"],["10-0116-04",20120311,20120311,"风火组肃反：蜘蛛切斩叛徒与后巷王权解围","2012-03-11","常规主线","现实主线"]]},{"幕ID":"10/01/17","名":"屠龙·卷10 日本时局、暗杀风暴与台场战役·第17幕 阶梯原罪、约见惊变与改新","短名":"卷10·日本时局、暗杀风暴与台场战役·阶梯原罪、约见惊变与改新","篇":"卷10·日本时局、暗杀风暴与台场战役","篇号":1,"幕号":17,"幕题":"阶梯原罪、约见惊变与改新","卷":"10","起":20120311,"止":20120312,"起日":"2012-03-11","止日":"2012-03-12","事":[["10-0117-01",20120311,20120311,"后巷王权诛鬼与醒神寺注射“原罪”","2012-03-11","常规主线","现实主线"],["10-0117-02",20090204,20090204,"赴小樽追捕小山隆造与本家隐痛","2009-02-04","常规主线","现实主线"],["10-0117-03",20090204,20090204,"海景情侣酒店破箱：藤原麻美密码与B2笔迹震惊","2009-02-04","常规主线","现实主线"],["10-0117-04",20090204,20090204,"小樽工地惊变：林弦现身、断蜘蛛切与王权·改新","2009-02-04","常规主线","现实主线"],["10-0117-05",20120312,20120312,"“窃玉偷香”潜入源氏重工与电梯兄弟talk","2012-03-12","常规主线","现实主线"]]},{"幕ID":"10/01/18","名":"屠龙·卷10 日本时局、暗杀风暴与台场战役·第18幕 兄弟拷打、自闭黑道公主与暴风雨前宁静","短名":"卷10·日本时局、暗杀风暴与台场战役·兄弟拷打、自闭黑道公主与暴风雨前宁静","篇":"卷10·日本时局、暗杀风暴与台场战役","篇号":1,"幕号":18,"幕题":"兄弟拷打、自闭黑道公主与暴风雨前宁静","卷":"10","起":20120312,"止":20120313,"起日":"2012-03-12","止日":"2012-03-13","事":[["10-0118-01",20120312,20120312,"故障电梯兄弟拷打：萤火虫寓言与“三线操作”","2012-03-12","常规主线","现实主线"],["10-0118-02",20120312,20120312,"ξ层拷贝审判与“18+漫画”恋爱观冲击","2012-03-12","常规主线","现实主线"],["10-0118-03",20120312,20120312,"断电夜谈：皇帝亮血条与“最后的保险丝”","2012-03-12","常规主线","现实主线"],["10-0118-04",20120313,20120313,"海浪空电、恺撒号令动手、绘梨衣密聊“加菲猫”与涩谷遇刺","2012-03-13","常规主线","现实主线"]]},{"幕ID":"10/01/19","名":"屠龙·卷10 日本时局、暗杀风暴与台场战役·第19幕 台场战役（一至八）","短名":"卷10·日本时局、暗杀风暴与台场战役·台场战役（一至八）","篇":"卷10·日本时局、暗杀风暴与台场战役","篇号":1,"幕号":19,"幕题":"台场战役（一至八）","卷":"10","起":20120313,"止":20120314,"起日":"2012-03-13","止日":"2012-03-14","事":[["10-0119-01",20120313,20120313,"涩谷停车场交锋：大久保良一智斗“烛牙”樱井明","2012-03-13","常规主线","现实主线"],["10-0119-02",20120313,20120313,"辉夜姬重启总动员与玉川“白昼”龙王狩","2012-03-13","常规主线","现实主线"],["10-0119-03",20120314,20120314,"玉川王对王：皇帝缺席真相与林年连发龙王狩底牌","2012-03-14","常规主线","现实主线"],["10-0119-04",20120314,20120314,"葛西单刷：审判横扫工厂、撤销破八岐与燃烧鸢尾花","2012-03-14","常规主线","现实主线"],["10-0119-05",20120314,20120314,"台场惊变：耶梦加得统御死侍与樱井明“伊邪那岐”置换","2012-03-14","常规主线","现实主线"]]},{"幕ID":"10/01/20","名":"屠龙·卷10 日本时局、暗杀风暴与台场战役·第20幕 葛西杀局暴露、梆子本家之变与火力祈福","短名":"卷10·日本时局、暗杀风暴与台场战役·葛西杀局暴露、梆子本家之变与火力祈福","篇":"卷10·日本时局、暗杀风暴与台场战役","篇号":1,"幕号":20,"幕题":"葛西杀局暴露、梆子本家之变与火力祈福","卷":"10","起":20120314,"止":20120314,"起日":"2012-03-14","止日":"2012-03-14","事":[["10-0120-01",20120314,20120314,"4万米平流层放逐与葛西三强杀局暴露","2012-03-14","常规主线","现实主线"],["10-0120-02",20120314,20120314,"酒德麻衣狙击告破、圣十字宣言与梆子压制四度暴血","2012-03-14","常规主线","现实主线"],["10-0120-03",20120314,20120314,"源氏重工偷家之变：吉田咲阴雷、科长殉职与恺撒火力守楼","2012-03-14","常规主线","现实主线"],["10-0120-04",20120314,20120314,"曼蒂真身与自扎进化药、暮光蓝鲸归来与绘梨衣祈福","2012-03-14","常规主线","现实主线"]]},{"幕ID":"10/01/21","名":"屠龙·卷10 日本时局、暗杀风暴与台场战役·第21幕 真正援军、林年高空龙王狩、常态半融合与诺顿顶号","短名":"卷10·日本时局、暗杀风暴与台场战役·真正援军、林年高空龙王狩、常态半融合与诺顿顶号","篇":"卷10·日本时局、暗杀风暴与台场战役","篇号":1,"幕号":21,"幕题":"真正援军、林年高空龙王狩、常态半融合与诺顿顶号","卷":"10","起":20120314,"止":20120314,"起日":"2012-03-14","止日":"2012-03-14","事":[["10-0121-01",20120314,20120314,"一分半绝境、圣枪审判与叶列娜附身神霄破局","2012-03-14","常规主线","现实主线"],["10-0121-02",20120314,20120314,"四万米高空坠落与龙王狩可控推进","2012-03-14","常规主线","现实主线"],["10-0121-03",20120314,20120314,"常态半融合、诺顿顶号与恒星态秒杀耶梦加得","2012-03-14","常规主线","现实主线"],["10-0121-04",20120314,20120314,"恒星态自省、力竭倒地与“次数耗尽”警示","2012-03-14","常规主线","现实主线"],["10-0121-05",20120314,20120314,"往日流星雨、王权改新与君焰熔岩流换命","2012-03-14","常规主线","现实主线"]]},{"幕ID":"10/01/22","名":"屠龙·卷10 日本时局、暗杀风暴与台场战役·第22幕 君焰伴生、地下工厂血缘与神葬所谢罪","短名":"卷10·日本时局、暗杀风暴与台场战役·君焰伴生、地下工厂血缘与神葬所谢罪","篇":"卷10·日本时局、暗杀风暴与台场战役","篇号":1,"幕号":22,"幕题":"君焰伴生、地下工厂血缘与神葬所谢罪","卷":"10","起":20120314,"止":20120315,"起日":"2012-03-14","止日":"2012-03-15","事":[["10-0122-01",20120314,20120314,"瞬感反射、君焰伴生风王之瞳救人与三线大捷","2012-03-14","常规主线","现实主线"],["10-0122-02",20120314,20120314,"契约自省、极乐水投毒与直升机汇合","2012-03-14","常规主线","现实主线"],["10-0122-03",20120315,20120315,"东京暴乱、神道《白帝本生》与神葬所秘史","2012-03-15","常规主线","现实主线"],["10-0122-04",20120315,20120315,"那落迦死侍水族馆、橘政宗怀剑谢罪与胎血真相","2012-03-15","常规主线","现实主线"],["10-0122-05",20120315,20120315,"记忆宫殿俄语女孩、叶列娜暴打与太古王座启示","2012-03-15","常规主线","现实主线"]]},{"幕ID":"10/01/23","名":"屠龙·卷10 日本时局、暗杀风暴与台场战役·第23幕 ICU诺顿再授课、洗血抽骨与太古权现会议","短名":"卷10·日本时局、暗杀风暴与台场战役·ICU诺顿再授课、洗血抽骨与太古权现会议","篇":"卷10·日本时局、暗杀风暴与台场战役","篇号":1,"幕号":23,"幕题":"ICU诺顿再授课、洗血抽骨与太古权现会议","卷":"10","起":20120315,"止":20120316,"起日":"2012-03-15","止日":"2012-03-16","事":[["10-0123-01",20120315,20120315,"昭和第三医院苏醒、失血统危局与镜像白帝城诺顿再授课","2012-03-15","常规主线","现实主线"],["10-0123-02",20120315,20120315,"ICU“谢谢”与白王之茧战后会议（N2计划解码）","2012-03-15","常规主线","现实主线"],["10-0123-03",20120315,20120315,"ξ层“洁净之血”洗血、抽骨吸髓与白王曝光海啸","2012-03-15","常规主线","现实主线"],["10-0123-04",20120315,20120315,"卡塞尔树屋会议、太古权现·神谕与昂热亲征","2012-03-15","常规主线","现实主线"],["10-0123-05",20120316,20120316,"帕劳UII小队与程霜繁“天数”过载血海预言","2012-03-16","常规主线","现实主线"]]}]},{"名":"11","标题":"卷11 · 岩流、海洋之王与东京事变","幕":[{"幕ID":"11/01/01","名":"屠龙·卷11 岩流、海洋之王与东京事变·第1幕 代理会长、岩流研究所下潜与九道福音超级龙王狩","短名":"卷11·岩流、海洋之王与东京事变·代理会长、岩流研究所下潜与九道福音超级龙王狩","篇":"卷11·岩流、海洋之王与东京事变","篇号":1,"幕号":1,"幕题":"代理会长、岩流研究所下潜与九道福音超级龙王狩","卷":"11","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["11-0101-01",20090204,20090204,"白王征兵令与狮心会代理会长","2009-02-04","常规主线","现实主线"],["11-0101-02",20090204,20090204,"岩流研究所考察与迪利亚斯特号","2009-02-04","常规主线","现实主线"],["11-0101-03",20090204,20090204,"极渊疑云与下潜二人组定案","2009-02-04","常规主线","现实主线"],["11-0101-04",20090204,20090204,"九道福音改造与“龙王狩·破釜”","2009-02-04","常规主线","现实主线"],["11-0101-05",20090204,20090204,"源稚生绝路与“谈判专家”登场","2009-02-04","常规主线","现实主线"]]},{"幕ID":"11/01/02","名":"屠龙·卷11 岩流、海洋之王与东京事变·第2幕 炎拳论文、隐神秘辛与犯人回现场","短名":"卷11·岩流、海洋之王与东京事变·炎拳论文、隐神秘辛与犯人回现场","篇":"卷11·岩流、海洋之王与东京事变","篇号":1,"幕号":2,"幕题":"炎拳论文、隐神秘辛与犯人回现场","卷":"11","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["11-0102-01",20090204,20090204,"双簧挟持、野田组惨案与“炎拳”爆发","2009-02-04","常规主线","现实主线"],["11-0102-02",20090204,20090204,"小山隆造论文、言灵·隐神与“嘎巴”暴毙","2009-02-04","常规主线","现实主线"],["11-0102-03",20090204,20090204,"“新生非进化”研判与警长“征用”和牛","2009-02-04","常规主线","现实主线"],["11-0102-04",20090204,20090204,"耶梦加得揭晓北冰洋孵化场与“审判日演习”","2009-02-04","常规主线","现实主线"],["11-0102-05",20090204,20090204,"辉夜姬疑云与“月”降临东京","2009-02-04","常规主线","现实主线"],["11-0102-06",20090204,20090204,"司马获月摊牌与路明非的修罗场危机感","2009-02-04","常规主线","现实主线"]]},{"幕ID":"11/01/03","名":"屠龙·卷11 岩流、海洋之王与东京事变·第3幕 红色沙漠小黑屋、须弥座受肉与三面间谍","短名":"卷11·岩流、海洋之王与东京事变·红色沙漠小黑屋、须弥座受肉与三面间谍","篇":"卷11·岩流、海洋之王与东京事变","篇号":1,"幕号":3,"幕题":"红色沙漠小黑屋、须弥座受肉与三面间谍","卷":"11","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["11-0103-01",20090204,20090204,"“红色沙漠”密语与五十五倍时间零","2009-02-04","常规主线","现实主线"],["11-0103-02",20090204,20090204,"寄生脑膜无头再生与白王“神谕”警告","2009-02-04","常规主线","现实主线"],["11-0103-03",20090204,20090204,"继任仪式吐黑血与林年“兜底”之约","2009-02-04","常规主线","现实主线"],["11-0103-04",20090204,20090204,"卡塞尔分兵驰援与奇兰言灵“先知”","2009-02-04","常规主线","现实主线"],["11-0103-05",20090204,20090204,"六门近防炮、大图书馆与坐标全面曝光","2009-02-04","常规主线","现实主线"]]},{"幕ID":"11/01/04","名":"屠龙·卷11 岩流、海洋之王与东京事变·第4幕 巨塔列宁号、海洋与水之王与北美家族雷殛","短名":"卷11·岩流、海洋之王与东京事变·巨塔列宁号、海洋与水之王与北美家族雷殛","篇":"卷11·岩流、海洋之王与东京事变","篇号":1,"幕号":4,"幕题":"巨塔列宁号、海洋与水之王与北美家族雷殛","卷":"11","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["11-0104-01",20090204,20090204,"“第三个心跳”与三面间谍曼蒂","2009-02-04","常规主线","现实主线"],["11-0104-02",20090204,20090204,"假源稚生通讯与浮生坐标抹除","2009-02-04","常规主线","现实主线"],["11-0104-03",20090204,20090204,"巨塔、鬼齿龙蝰与八千六百米寻茧","2009-02-04","常规主线","现实主线"],["11-0104-04",20090204,20090204,"幕后女人降临、王将核爆杀局与海洋与水之王","2009-02-04","常规主线","现实主线"],["11-0104-05",20090204,20090204,"北美家族联盟“雷殛·帝刹”与司马获月现身","2009-02-04","常规主线","现实主线"]]},{"幕ID":"11/01/05","名":"屠龙·卷11 岩流、海洋之王与东京事变·第5幕 圣殿骑士、祭祀场与太古权现亚伊尔圣化仪式","短名":"卷11·岩流、海洋之王与东京事变·圣殿骑士、祭祀场与太古权现亚伊尔圣化仪式","篇":"卷11·岩流、海洋之王与东京事变","篇号":1,"幕号":5,"幕题":"圣殿骑士、祭祀场与太古权现亚伊尔圣化仪式","卷":"11","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["11-0105-01",20090204,20090204,"教团、酒德麻衣、肯德基与所罗门龙骑士","2009-02-04","常规主线","现实主线"],["11-0105-02",20090204,20090204,"辉夜姬背叛、天降平台与言灵·阿耆尼硬撼审判","2009-02-04","常规主线","现实主线"],["11-0105-03",20090204,20090204,"鬼齿龙蝰、奇点新权能、涡爆与“祭祀场”真相","2009-02-04","常规主线","现实主线"],["11-0105-04",20090204,20090204,"亘古龙城、太古权现·亚伊尔与禁忌圣化仪式","2009-02-04","常规主线","现实主线"]]},{"幕ID":"11/01/06","名":"屠龙·卷11 岩流、海洋之王与东京事变·第6幕 作弊对作弊、熔炉之心与烛龙三阶段","短名":"卷11·岩流、海洋之王与东京事变·作弊对作弊、熔炉之心与烛龙三阶段","篇":"卷11·岩流、海洋之王与东京事变","篇号":1,"幕号":6,"幕题":"作弊对作弊、熔炉之心与烛龙三阶段","卷":"11","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["11-0106-01",20090204,20090204,"四重旧忆与“黄金瞳包工头”对峙","2009-02-04","常规主线","现实主线"],["11-0106-02",20090204,20090204,"核反应堆投掷与深海博弈","2009-02-04","常规主线","现实主线"],["11-0106-03",20090204,20090204,"作弊对作弊、烛龙起唱与血统无关论","2009-02-04","常规主线","现实主线"],["11-0106-04",20090204,20090204,"放风筝、熔炉之心与烛龙二阶段","2009-02-04","常规主线","现实主线"],["11-0106-05",20090204,20090204,"太阳时钟与穿胸回马拳","2009-02-04","常规主线","现实主线"]]},{"幕ID":"11/01/07","名":"屠龙·卷11 岩流、海洋之王与东京事变·第7幕 薇得布莱因之火、斧王互砍与太古权现对决","短名":"卷11·岩流、海洋之王与东京事变·薇得布莱因之火、斧王互砍与太古权现对决","篇":"卷11·岩流、海洋之王与东京事变","篇号":1,"幕号":7,"幕题":"薇得布莱因之火、斧王互砍与太古权现对决","卷":"11","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["11-0107-01",20090204,20090204,"穿胸反杀、不灭圣火与浮生断联","2009-02-04","常规主线","现实主线"],["11-0107-02",20090204,20090204,"元素失衡、三度暴血八岐与菊一文字则宗","2009-02-04","常规主线","现实主线"],["11-0107-03",20090204,20090204,"爆震矢量喷口、落花有意与斧王互砍","2009-02-04","常规主线","现实主线"],["11-0107-04",20090204,20090204,"鬼齿龙蝰袭船、楚子航救场与正义三打一","2009-02-04","常规主线","现实主线"],["11-0107-05",20090204,20090204,"河图·执枢对撞烛龙·尧与终局撤销","2009-02-04","常规主线","现实主线"]]},{"幕ID":"11/01/08","名":"屠龙·卷11 岩流、海洋之王与东京事变·第8幕 鲸跃皇纪闻、八岐极意蛇蜕与鲸歌","短名":"卷11·岩流、海洋之王与东京事变·鲸跃皇纪闻、八岐极意蛇蜕与鲸歌","篇":"卷11·岩流、海洋之王与东京事变","篇号":1,"幕号":8,"幕题":"鲸跃皇纪闻、八岐极意蛇蜕与鲸歌","卷":"11","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["11-0108-01",20090204,20090204,"兑子收官、穿颅三心与破冰鲸跃","2009-02-04","常规主线","现实主线"],["11-0108-02",20090204,20090204,"昂热夜访上杉越、《皇纪闻》秘辛与定时炸弹","2009-02-04","常规主线","现实主线"],["11-0108-03",20090204,20090204,"涡流坚城破防、八岐极意与“蛇蜕”真相","2009-02-04","常规主线","现实主线"],["11-0108-04",20090204,20090204,"百万海兽黑潮、九婴破灭、素振断尾与海冢鲸歌","2009-02-04","常规主线","现实主线"]]},{"幕ID":"11/01/09","名":"屠龙·卷11 岩流、海洋之王与东京事变·第9幕 归墟前兆、亚伊尔王座与东京事变爆发","短名":"卷11·岩流、海洋之王与东京事变·归墟前兆、亚伊尔王座与东京事变爆发","篇":"卷11·岩流、海洋之王与东京事变","篇号":1,"幕号":9,"幕题":"归墟前兆、亚伊尔王座与东京事变爆发","卷":"11","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["11-0109-01",20090204,20090204,"归墟前兆、钻腹破心与最终鲸跃","2009-02-04","常规主线","现实主线"],["11-0109-02",20090204,20090204,"尸守潮涌、源稚生暴露与言灵·终末地","2009-02-04","常规主线","现实主线"],["11-0109-03",20090204,20090204,"鲸落终寂、扯断锁链与亚伊尔神战","2009-02-04","常规主线","现实主线"],["11-0109-04",20090204,20090204,"东京事变编年史与猛鬼众宣言","2009-02-04","常规主线","现实主线"],["11-0109-05",20090204,20090204,"土屋凑斗逃生与有线广播传闻","2009-02-04","常规主线","现实主线"]]},{"幕ID":"11/01/10","名":"屠龙·卷11 岩流、海洋之王与东京事变·第10幕 土屋凑斗、两个月封锁与非标准型言灵","短名":"卷11·岩流、海洋之王与东京事变·土屋凑斗、两个月封锁与非标准型言灵","篇":"卷11·岩流、海洋之王与东京事变","篇号":1,"幕号":10,"幕题":"土屋凑斗、两个月封锁与非标准型言灵","卷":"11","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["11-0110-01",20090204,20090204,"落难情侣、香川寻衅与林年苏醒","2009-02-04","常规主线","现实主线"],["11-0110-02",20090204,20090204,"极乐水瘟疫真相、两个月流亡与“螃蟹”之泪","2009-02-04","常规主线","现实主线"],["11-0110-03",20090204,20090204,"混血君王威仪与死侍叩拜","2009-02-04","常规主线","现实主线"],["11-0110-04",20090204,20090204,"皇帝咏唱、非标准型言灵“不动尊”与香川逼近","2009-02-04","常规主线","现实主线"]]},{"幕ID":"11/01/11","名":"屠龙·卷11 岩流、海洋之王与东京事变·第11幕 反叛前序、崩溃的大义、真相与东京落雷","短名":"卷11·岩流、海洋之王与东京事变·反叛前序、崩溃的大义、真相与东京落雷","篇":"卷11·岩流、海洋之王与东京事变","篇号":1,"幕号":11,"幕题":"反叛前序、崩溃的大义、真相与东京落雷","卷":"11","起":20090204,"止":20120318,"起日":"2009-02-04","止日":"2012-03-18","事":[["11-0111-01",20090204,20090204,"香川追踪与林年掷匕钉杀龙介","2009-02-04","常规主线","现实主线"],["11-0111-02",20090204,20090204,"衣冠冢、黄金瞳立威与三楼邀约","2009-02-04","常规主线","现实主线"],["11-0111-03",20090204,20090204,"识破和田组长、反拔刀鞘制A级与死侍朝拜","2009-02-04","常规主线","现实主线"],["11-0111-04",20120318,20120318,"辉夜姬群发黑料与本家解体","2012-03-18","常规主线","现实主线"]]},{"幕ID":"11/01/12","名":"屠龙·卷11 岩流、海洋之王与东京事变·第12幕 登山牙狩坏、故人来与试金石","短名":"卷11·岩流、海洋之王与东京事变·登山牙狩坏、故人来与试金石","篇":"卷11·岩流、海洋之王与东京事变","篇号":1,"幕号":12,"幕题":"登山牙狩坏、故人来与试金石","卷":"11","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["11-0112-01",20090204,20090204,"尸山刀剑冢、观测者与牙狩坏登山","2009-02-04","常规主线","现实主线"],["11-0112-02",20090204,20090204,"洞穿“虚量都神”与凌迟斩杀牙狩坏","2009-02-04","常规主线","现实主线"],["11-0112-03",20090204,20090204,"李秋罗送行、圣意躁动与故人问答","2009-02-04","常规主线","现实主线"],["11-0112-04",20090204,20090204,"目押破五十五倍玉漏、“流云渡厄”对“神霄·沦精魄”","2009-02-04","常规主线","现实主线"],["11-0112-05",20090204,20090204,"留命撑篷、雷焚尸山与无法拒绝的理由","2009-02-04","常规主线","现实主线"]]},{"幕ID":"11/01/13","名":"屠龙·卷11 岩流、海洋之王与东京事变·第13幕 狙击直觉、空投福利与白雾冰花","短名":"卷11·岩流、海洋之王与东京事变·狙击直觉、空投福利与白雾冰花","篇":"卷11·岩流、海洋之王与东京事变","篇号":1,"幕号":13,"幕题":"狙击直觉、空投福利与白雾冰花","卷":"11","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["11-0113-01",20090204,20090204,"“前注意预警系统”P值与力量流动感知","2009-02-04","常规主线","现实主线"],["11-0113-02",20090204,20090204,"天然气爆燃反制与全球生化威慑","2009-02-04","常规主线","现实主线"],["11-0113-03",20090204,20090204,"四大物资箱与阶梯药剂鲶鱼效应","2009-02-04","常规主线","现实主线"],["11-0113-04",20090204,20090204,"苏晓樯借诺玛骇入传十一条生存密令","2009-02-04","常规主线","现实主线"]]}]},{"名":"12","标题":"卷12 · 东京围城、高天原净土与王从天降","幕":[{"幕ID":"12/01/01","名":"屠龙·卷12 东京围城、高天原净土与王从天降·第1幕 前进新宿、芬格尔与被围剿的秘党","短名":"卷12·东京围城、高天原净土与王从天降·前进新宿、芬格尔与被围剿的秘党","篇":"卷12·东京围城、高天原净土与王从天降","篇号":1,"幕号":1,"幕题":"前进新宿、芬格尔与被围剿的秘党","卷":"12","起":20120522,"止":20090204,"起日":"2012-05-22","止日":"2009-02-04","事":[["12-0101-01",20120522,20120522,"赤备清场与单车追击","2012-05-22","常规主线","现实主线"],["12-0101-02",20090204,20090204,"地牢缝伤与秘党围剿内幕","2009-02-04","常规主线","现实主线"],["12-0101-03",20090204,20090204,"竞马场死亡直播与青铜御座破局","2009-02-04","常规主线","现实主线"],["12-0101-04",20090204,20090204,"金钛破甲弹与智杀“冬”系狙击手","2009-02-04","常规主线","现实主线"],["12-0101-05",20090204,20090204,"死侍行军、动能吸收与重逢维乐娃","2009-02-04","常规主线","现实主线"]]},{"幕ID":"12/01/02","名":"屠龙·卷12 东京围城、高天原净土与王从天降·第2幕 穿越涩谷、高天原巢穴与牛郎出道","短名":"卷12·东京围城、高天原净土与王从天降·穿越涩谷、高天原巢穴与牛郎出道","篇":"卷12·东京围城、高天原净土与王从天降","篇号":1,"幕号":2,"幕题":"穿越涩谷、高天原巢穴与牛郎出道","卷":"12","起":20120522,"止":20090204,"起日":"2012-05-22","止日":"2009-02-04","事":[["12-0102-01",20120522,20120522,"死侍肉球破阵与“借过一下”斩柳泽","2012-05-22","常规主线","现实主线"],["12-0102-02",20090204,20090204,"竞马场会师、围城算账与三国割据","2009-02-04","常规主线","现实主线"],["12-0102-03",20120523,20120523,"洗劫军火库、穿越涩谷与死侍孵化巢","2012-05-23","常规主线","现实主线"],["12-0102-04",20120524,20120524,"出井歌舞伎町、跨时空《新宝岛》与牛郎三巨头","2012-05-24","常规主线","现实主线"],["12-0102-05",20090204,20090204,"识破“月蚀”盗艺、减压深意与高天原门前认怂","2009-02-04","常规主线","现实主线"]]},{"幕ID":"12/01/03","名":"屠龙·卷12 东京围城、高天原净土与王从天降·第3幕 BOSS直聘、Sakura前辈与出道宣言","短名":"卷12·东京围城、高天原净土与王从天降·BOSS直聘、Sakura前辈与出道宣言","篇":"卷12·东京围城、高天原净土与王从天降","篇号":1,"幕号":3,"幕题":"BOSS直聘、Sakura前辈与出道宣言","卷":"12","起":20120524,"止":20120525,"起日":"2012-05-24","止日":"2012-05-25","事":[["12-0103-01",20120524,20120524,"围城通胀疑云与“大义”应聘牛郎","2012-05-24","常规主线","现实主线"],["12-0103-02",20090204,20090204,"神代隼识才、四层“大海”与“Sakura前辈”","2009-02-04","常规主线","现实主线"],["12-0103-03",20120525,20120525,"地下室急报与“落水救谁”终极面试","2012-05-25","常规主线","现实主线"],["12-0103-04",20090204,20090204,"暗室保姆交锋、物资真相与赐名“Lyann”","2009-02-04","常规主线","现实主线"],["12-0103-05",20120525,20120525,"【小桜的间】密会与v2.31店规陷阱","2012-05-25","常规主线","现实主线"]]},{"幕ID":"12/01/04","名":"屠龙·卷12 东京围城、高天原净土与王从天降·第4幕 谈判12人名单、玛特维娅与世界第一公主殿下","短名":"卷12·东京围城、高天原净土与王从天降·谈判12人名单、玛特维娅与世界第一公主殿下","篇":"卷12·东京围城、高天原净土与王从天降","篇号":1,"幕号":4,"幕题":"谈判12人名单、玛特维娅与世界第一公主殿下","卷":"12","起":20120526,"止":20120527,"起日":"2012-05-26","止日":"2012-05-27","事":[["12-0104-01",20120526,20120526,"“实力派”特训、《海屿你》试唱与外围传信","2012-05-26","常规主线","现实主线"],["12-0104-02",20090204,20090204,"山梨高速谈判、12人名单与帕西·加图索入局","2009-02-04","常规主线","现实主线"],["12-0104-03",20120527,20120527,"赤坂离宫四区结盟与新宿“无敌”","2012-05-27","常规主线","现实主线"],["12-0104-04",20120527,20120527,"双雌探报中野文京、特训与薪酬红线","2012-05-27","常规主线","现实主线"],["12-0104-05",20120527,20120527,"记忆宫殿“玛特维娅”、金瞳复燃与开门营业","2012-05-27","常规主线","现实主线"]]},{"幕ID":"12/01/05","名":"屠龙·卷12 东京围城、高天原净土与王从天降·第5幕 代理人战争、新宿之王与高天原最强宣言","短名":"卷12·东京围城、高天原净土与王从天降·代理人战争、新宿之王与高天原最强宣言","篇":"卷12·东京围城、高天原净土与王从天降","篇号":1,"幕号":5,"幕题":"代理人战争、新宿之王与高天原最强宣言","卷":"12","起":20120528,"止":20120529,"起日":"2012-05-28","止日":"2012-05-29","事":[["12-0105-01",20120528,20120528,"首日雪藏、苏恩曦“极品公主”陷阱与八瓶香槟显“冶胃”","2012-05-28","常规主线","现实主线"],["12-0105-02",20090204,20090204,"夺刃露“时间零”、濑户虎姬纠缠与“一根手指”初苏","2009-02-04","常规主线","现实主线"],["12-0105-03",20120528,20120528,"四楼谈玄与“代理人战争”逼宫","2012-05-28","常规主线","现实主线"],["12-0105-04",20120529,20120529,"街头七步接金钛弹、炸膛绝杀与纯数值真相","2012-05-29","常规主线","现实主线"],["12-0105-05",20120529,20120529,"亮瞳摊牌、风间“塌房”与高天原最强宣言","2012-05-29","常规主线","现实主线"]]},{"幕ID":"12/01/06","名":"屠龙·卷12 东京围城、高天原净土与王从天降·第6幕 合格受术者、三番御定加权积分与中大奖","短名":"卷12·东京围城、高天原净土与王从天降·合格受术者、三番御定加权积分与中大奖","篇":"卷12·东京围城、高天原净土与王从天降","篇号":1,"幕号":6,"幕题":"合格受术者、三番御定加权积分与中大奖","卷":"12","起":20120601,"止":20120602,"起日":"2012-06-01","止日":"2012-06-02","事":[["12-0106-01",20120601,20120601,"首单纪录与冶胃衰退","2012-06-01","常规主线","现实主线"],["12-0106-02",20120601,20120601,"记忆神殿裂穹与“姐姐”玛特维娅","2012-06-01","常规主线","现实主线"],["12-0106-03",20120602,20120602,"十二作福音摊牌与“合格受术者”","2012-06-02","常规主线","现实主线"],["12-0106-04",20120602,20120602,"人皮书“三番御定”与加权积分制","2012-06-02","常规主线","现实主线"],["12-0106-05",20120602,20120602,"暗巷密谈、白王隐忧与血红传单","2012-06-02","常规主线","现实主线"],["12-0106-06",20120602,20120602,"文京区“音无神”与疑似绘梨衣线索","2012-06-02","常规主线","现实主线"]]},{"幕ID":"12/01/07","名":"屠龙·卷12 东京围城、高天原净土与王从天降·第7幕 密钥、天谴计划七灾威慑与朝暮之起主厅","短名":"卷12·东京围城、高天原净土与王从天降·密钥、天谴计划七灾威慑与朝暮之起主厅","篇":"卷12·东京围城、高天原净土与王从天降","篇号":1,"幕号":7,"幕题":"密钥、天谴计划七灾威慑与朝暮之起主厅","卷":"12","起":20120602,"止":20120604,"起日":"2012-06-02","止日":"2012-06-04","事":[["12-0107-01",20120602,20120602,"新宿道场陪练与“高速思考”","2012-06-02","常规主线","现实主线"],["12-0107-02",20120603,20120603,"卡塞尔观览密钥与辉夜姬暗战","2012-06-03","常规主线","现实主线"],["12-0107-03",20120603,20120603,"西西里庄园与“天谴·第七灾”","2012-06-03","常规主线","现实主线"],["12-0107-04",20120604,20120604,"高天原香槟出征与安田讲堂朝暮之起","2012-06-04","常规主线","现实主线"],["12-0107-05",20120604,20120604,"狭路遇樱井明与四区群魔登场","2012-06-04","常规主线","现实主线"],["12-0107-06",20120604,20120604,"三评委、王将莅临与校园跳楼映象","2012-06-04","常规主线","现实主线"]]},{"幕ID":"12/01/08","名":"屠龙·卷12 东京围城、高天原净土与王从天降·第8幕 第一番试炼生放送与上清川五大诡谈","短名":"卷12·东京围城、高天原净土与王从天降·第一番试炼生放送与上清川五大诡谈","篇":"卷12·东京围城、高天原净土与王从天降","篇号":1,"幕号":8,"幕题":"第一番试炼生放送与上清川五大诡谈","卷":"12","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["12-0108-01",20090204,20090204,"苏醒空教室、认知混淆与化名“田所浩二”","2009-02-04","常规主线","现实主线"],["12-0108-02",20090204,20090204,"野兽先辈爆笑、座头鲸捏扁PAD与时间跳跃","2009-02-04","常规主线","现实主线"],["12-0108-03",20090204,20090204,"私立上清川高等学校与跳楼霸凌旧案","2009-02-04","常规主线","现实主线"],["12-0108-04",20090204,20090204,"全校傀儡定格与体育馆三方夜谈","2009-02-04","常规主线","现实主线"],["12-0108-05",20090204,20090204,"五大诡谈、无人生还假说与女厕爆破","2009-02-04","常规主线","现实主线"],["12-0108-06",20090204,20090204,"直播蒙太奇之谜与弗罗斯特彻底破防","2009-02-04","常规主线","现实主线"]]},{"幕ID":"12/01/09","名":"屠龙·卷12 东京围城、高天原净土与王从天降·第9幕 侧写公开、三角定位与枪鸣孤身一人","短名":"卷12·东京围城、高天原净土与王从天降·侧写公开、三角定位与枪鸣孤身一人","篇":"卷12·东京围城、高天原净土与王从天降","篇号":1,"幕号":9,"幕题":"侧写公开、三角定位与枪鸣孤身一人","卷":"12","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["12-0109-01",20090204,20090204,"女厕侧写、二度暴血斩杀与神崎枫凭依","2009-02-04","常规主线","现实主线"],["12-0109-02",20090204,20090204,"套问“久我深月”与体育馆公开情报","2009-02-04","常规主线","现实主线"],["12-0109-03",20090204,20090204,"座头鲸硬接铦谷牙、重逢大久保良一与三角定位","2009-02-04","常规主线","现实主线"],["12-0109-04",20090204,20090204,"大雨天台战“阴流”女鬼与恺撒“倒地”","2009-02-04","常规主线","现实主线"],["12-0109-05",20090204,20090204,"“王权”黑影斩佐久间与四人组揭晓","2009-02-04","常规主线","现实主线"],["12-0109-06",20090204,20090204,"帕西冒名“但丁”现身与古井枪鸣","2009-02-04","常规主线","现实主线"]]},{"幕ID":"12/01/10","名":"屠龙·卷12 东京围城、高天原净土与王从天降·第10幕 拦路虎、死人复生、斩鬼人与进攻准备","短名":"卷12·东京围城、高天原净土与王从天降·拦路虎、死人复生、斩鬼人与进攻准备","篇":"卷12·东京围城、高天原净土与王从天降","篇号":1,"幕号":10,"幕题":"拦路虎、死人复生、斩鬼人与进攻准备","卷":"12","起":20090204,"止":20120604,"起日":"2009-02-04","止日":"2012-06-04","事":[["12-0110-01",20090204,20090204,"月岛美咲拦路屠傀儡与恺撒“死人复生”","2009-02-04","常规主线","现实主线"],["12-0110-02",20090204,20090204,"秘党动态暗码、斩鬼人与体育馆博弈","2009-02-04","常规主线","现实主线"],["12-0110-03",20090204,20090204,"真假引爆、血腥底细与“源”擒获久我深月","2009-02-04","常规主线","现实主线"],["12-0110-04",20090204,20090204,"群体梦境真相与帕西带话","2009-02-04","常规主线","现实主线"],["12-0110-05",20120604,20120604,"血海试炼室、首番夺冠与提前突袭决议","2012-06-04","常规主线","现实主线"],["12-0110-06",20120604,20120604,"凯旋新宿、负二层秘道与第二番布阵","2012-06-04","常规主线","现实主线"]]},{"幕ID":"12/01/11","名":"屠龙·卷12 东京围城、高天原净土与王从天降·第11幕 小林健一、后门程序技术言灵与孤独冰原","短名":"卷12·东京围城、高天原净土与王从天降·小林健一、后门程序技术言灵与孤独冰原","篇":"卷12·东京围城、高天原净土与王从天降","篇号":1,"幕号":11,"幕题":"小林健一、后门程序技术言灵与孤独冰原","卷":"12","起":20120607,"止":20120607,"起日":"2012-06-07","止日":"2012-06-07","事":[["12-0111-01",20120607,20120607,"费尔蒙纵欲夜宴与红裤卧底小林健一","2012-06-07","常规主线","现实主线"],["12-0111-02",20120607,20120607,"0号房间专线来电与港区炼狱众生相","2012-06-07","常规主线","现实主线"],["12-0111-03",20120607,20120607,"新宿罗森偶遇、后藤凉工作与白发女孩","2012-06-07","常规主线","现实主线"],["12-0111-04",20120607,20120607,"高天原定计、驻留程序U盘与技术言灵","2012-06-07","常规主线","现实主线"],["12-0111-05",20120607,20120607,"出租屋白鳞惊魂与熔岩红瞳篡改记忆","2012-06-07","常规主线","现实主线"],["12-0111-06",20120607,20120607,"Blue Lips血海、恶鬼十一次进化与孤独冰原","2012-06-07","常规主线","现实主线"]]},{"幕ID":"12/01/12","名":"屠龙·卷12 东京围城、高天原净土与王从天降·第12幕 不限人数群英荟萃、一骑讨与白衣浪客lyaan","短名":"卷12·东京围城、高天原净土与王从天降·不限人数群英荟萃、一骑讨与白衣浪客lyaan","篇":"卷12·东京围城、高天原净土与王从天降","篇号":1,"幕号":12,"幕题":"不限人数群英荟萃、一骑讨与白衣浪客lyaan","卷":"12","起":20120608,"止":20120611,"起日":"2012-06-08","止日":"2012-06-11","事":[["12-0112-01",20120608,20120608,"不限人数新规与“硬汉挑战”一拳飞店长","2012-06-08","常规主线","现实主线"],["12-0112-02",20120608,20120608,"港区招兵买马与圣殿会女骑士契约","2012-06-08","常规主线","现实主线"],["12-0112-03",20120611,20120611,"步行赴关、“一骑讨”新规与公卿面具","2012-06-11","常规主线","现实主线"],["12-0112-04",20120611,20120611,"辉夜姬直播、三大裁判与白衣浪客lyaan","2012-06-11","常规主线","现实主线"],["12-0112-05",20120611,20120611,"空手接狙击与单拳断桥、举桥拍蚊","2012-06-11","常规主线","现实主线"]]},{"幕ID":"12/01/13","名":"屠龙·卷12 东京围城、高天原净土与王从天降·第13幕 打爆猎龙、温驯权能与叛徒黑哨","短名":"卷12·东京围城、高天原净土与王从天降·打爆猎龙、温驯权能与叛徒黑哨","篇":"卷12·东京围城、高天原净土与王从天降","篇号":1,"幕号":13,"幕题":"打爆猎龙、温驯权能与叛徒黑哨","卷":"12","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["12-0113-01",20090204,20090204,"断桥屠暴徒、拔楼砸阵与“田中脊髓剑”","2009-02-04","常规主线","现实主线"],["12-0113-02",20090204,20090204,"硬扛炮火、踢翻主坦与台场放兵","2009-02-04","常规主线","现实主线"],["12-0113-03",20090204,20090204,"旧怨重提、八岐归来与十公里投枪猎龙","2009-02-04","常规主线","现实主线"],["12-0113-04",20090204,20090204,"维乐娃毒杀、破空间膜与曼蒂警示","2009-02-04","常规主线","现实主线"],["12-0113-05",20090204,20090204,"双零分黑哨、满分哲思与咳血少主","2009-02-04","常规主线","现实主线"]]},{"幕ID":"12/01/14","名":"屠龙·卷12 东京围城、高天原净土与王从天降·第14幕 打沉日本、象龟与高天原入侵剧本","短名":"卷12·东京围城、高天原净土与王从天降·打沉日本、象龟与高天原入侵剧本","篇":"卷12·东京围城、高天原净土与王从天降","篇号":1,"幕号":14,"幕题":"打沉日本、象龟与高天原入侵剧本","卷":"12","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["12-0114-01",20090204,20090204,"造神“怜爱之夜”、源稚生现身与“十二道门”情报","2009-02-04","常规主线","现实主线"],["12-0114-02",20090204,20090204,"象龟“乔栀”花名与模仿秀脱身","2009-02-04","常规主线","现实主线"],["12-0114-03",20090204,20090204,"古旧下水道、船坞冷冻舱与“剧本”迷思","2009-02-04","常规主线","现实主线"],["12-0114-04",20090204,20090204,"橘政宗孤注一掷、龙马殉道与楚子航天火驰援","2009-02-04","常规主线","现实主线"]]},{"幕ID":"12/01/15","名":"屠龙·卷12 东京围城、高天原净土与王从天降·第15幕 恶鬼出笼驰援、君焰青花与电子幽灵AI交锋","短名":"卷12·东京围城、高天原净土与王从天降·恶鬼出笼驰援、君焰青花与电子幽灵AI交锋","篇":"卷12·东京围城、高天原净土与王从天降","篇号":1,"幕号":15,"幕题":"恶鬼出笼驰援、君焰青花与电子幽灵AI交锋","卷":"12","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["12-0115-01",20090204,20090204,"熔柱贯楼、耶梦加得现身与“君焰·青花”初展","2009-02-04","常规主线","现实主线"],["12-0115-02",20090204,20090204,"四度暴血、恶鬼断首逃生与三路援兵齐至","2009-02-04","常规主线","现实主线"],["12-0115-03",20090204,20090204,"三文鱼乌龙揭秘与昂热裂痕折刀迎恶鬼","2009-02-04","常规主线","现实主线"],["12-0115-04",20090204,20090204,"时间零屠廊、“电子幽灵”与辉夜姬自我意识","2009-02-04","常规主线","现实主线"],["12-0115-05",20090204,20090204,"EVA携700%算力降临、白王定位90%与大楼倾斜","2009-02-04","常规主线","现实主线"]]},{"幕ID":"12/01/16","名":"屠龙·卷12 东京围城、高天原净土与王从天降·第16幕 血战源稚生解法、程霜繁警告与Anna人造之神","短名":"卷12·东京围城、高天原净土与王从天降·血战源稚生解法、程霜繁警告与Anna人造之神","篇":"卷12·东京围城、高天原净土与王从天降","篇号":1,"幕号":16,"幕题":"血战源稚生解法、程霜繁警告与Anna人造之神","卷":"12","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["12-0116-01",20090204,20090204,"七人围战与犬山贺断臂","2009-02-04","常规主线","现实主线"],["12-0116-02",20090204,20090204,"言灵·终末地与源稚生解法","2009-02-04","常规主线","现实主线"],["12-0116-03",20090204,20090204,"精神融合后手与君焰·青花焚鬼","2009-02-04","常规主线","现实主线"],["12-0116-04",20090204,20090204,"狙击暗杀、II小队入场与程霜繁警告","2009-02-04","常规主线","现实主线"],["12-0116-05",20090204,20090204,"圣婴之血空袭、Anna劫持与辉夜姬毁灭","2009-02-04","常规主线","现实主线"],["12-0116-06",20090204,20090204,"空中再会、一脚塌楼与“人造之神”","2009-02-04","常规主线","现实主线"]]},{"幕ID":"12/01/17","名":"屠龙·卷12 东京围城、高天原净土与王从天降·第17幕 千军万马王从天降、提丰失控与高天原谢幕仪式","短名":"卷12·东京围城、高天原净土与王从天降·千军万马王从天降、提丰失控与高天原谢幕仪式","篇":"卷12·东京围城、高天原净土与王从天降","篇号":1,"幕号":17,"幕题":"千军万马王从天降、提丰失控与高天原谢幕仪式","卷":"12","起":20090204,"止":20090204,"起日":"2009-02-04","止日":"2009-02-04","事":[["12-0117-01",20090204,20090204,"大军压境、伤员抵店与全城搜白","2009-02-04","常规主线","现实主线"],["12-0117-02",20090204,20090204,"四大领袖逼宫与卡塞尔精锐空降","2009-02-04","常规主线","现实主线"],["12-0117-03",20090204,20090204,"凑斗隐遁、王从天降与先杀一条街","2009-02-04","常规主线","现实主线"],["12-0117-04",20090204,20090204,"提丰失控、剜心樱井小暮与三日之约","2009-02-04","常规主线","现实主线"],["12-0117-05",20090204,20090204,"高天原总动员、谢幕仪式与量子起落潮","2009-02-04","常规主线","现实主线"]]},{"幕ID":"12/01/18","名":"屠龙·卷12 东京围城、高天原净土与王从天降·第18幕 苏曼夜谈、撒哈拉之眼与全视之眼Hamal","短名":"卷12·东京围城、高天原净土与王从天降·苏曼夜谈、撒哈拉之眼与全视之眼Hamal","篇":"卷12·东京围城、高天原净土与王从天降","篇号":1,"幕号":18,"幕题":"苏曼夜谈、撒哈拉之眼与全视之眼Hamal","卷":"12","起":20120615,"止":20120615,"起日":"2012-06-15","止日":"2012-06-15","事":[["12-0118-01",20120615,20120615,"医护室探伤、犬山贺请罪与苏晓樯点将","2012-06-15","常规主线","现实主线"],["12-0118-02",20120615,20120615,"雨渐歇、耗材论与门前两位访客","2012-06-15","常规主线","现实主线"],["12-0118-03",20120615,20120615,"VIC包厢、月与大图书馆交易","2012-06-15","常规主线","现实主线"],["12-0118-04",20120615,20120615,"白帝城讨租、老唐打星际与“火星”爆料","2012-06-15","常规主线","现实主线"],["12-0118-05",20120615,20120615,"撒哈拉之眼、火星生存与白王阴影","2012-06-15","常规主线","现实主线"],["12-0118-06",20120615,20120615,"三楼套房、全视之眼与Hamal降临","2012-06-15","常规主线","现实主线"]]},{"幕ID":"12/01/19","名":"屠龙·卷12 东京围城、高天原净土与王从天降·第19幕 弗拉梅尔现身、白鳞伤势与高天原套房修罗场","短名":"卷12·东京围城、高天原净土与王从天降·弗拉梅尔现身、白鳞伤势与高天原套房修罗场","篇":"卷12·东京围城、高天原净土与王从天降","篇号":1,"幕号":19,"幕题":"弗拉梅尔现身、白鳞伤势与高天原套房修罗场","卷":"12","起":20120615,"止":20120615,"起日":"2012-06-15","止日":"2012-06-15","事":[["12-0119-01",20120615,20120615,"牛郎五人组、吧台断片协约与黑闪同好","2012-06-15","常规主线","现实主线"],["12-0119-02",20120615,20120615,"病房问策、中控复联与弗拉梅尔惊醒","2012-06-15","常规主线","现实主线"],["12-0119-03",20120615,20120615,"蔫土豆祷言、白帝城钥匙与撒哈拉之眼","2012-06-15","常规主线","现实主线"],["12-0119-04",20120615,20120615,"静音联机、脚踝白鳞与“连吃带拿”水蛭局","2012-06-15","常规主线","现实主线"],["12-0119-05",20120615,20120615,"神霄雷击、四谷见附尴尬三角与高天原群像","2012-06-15","常规主线","现实主线"],["12-0119-06",20120615,20120615,"滋生的黑暗、套房换心检查与司马栩栩敲门","2012-06-15","常规主线","现实主线"]]}]}]};
/* 龙族剧情窗口 · 酒馆助手宿主脚本（03 龙族剧情窗口 2.0.0 · ADR-0010）
 * 构建窗口.cjs 在本段前注入：
 *   共用/契约词典.js（W.__LZ_SHARED_DICT__）
 *   窗口/规则.js（LZWindowRules）
 *   ACT_INDEX（七卷 29 篇 131 幕静态索引）
 * 2.0.0 核心演进：
 *   1. 废弃脆弱本地 generating 布尔锁，直读 ST 原生 document.body.dataset.generating / TavernHelper.builtin.duringGenerating()，
 *      且监听 GENERATION_AFTER_COMMANDS 规避斜杠命令中止自锁；
 *   2. 绕开 updateWorldbookWith 白名单洗字段，改用 ST 原生 loadWorldInfo → 原地只改 disable/constant → saveWorldInfo(name, data, true)
 *      100% 保留 extensions 与未知字段并杜绝多书共用 saveWorldDebounced 丢盘；
 *   3. 严格辨识龙族主书（凭龙族世界书版本戳/特征条目），绝不误改玩家私人主书；自动记录并尊重玩家手动关闭的条目排除名单；
 *   4. 默认向后预开幕数从 4 降至 1；放开手动锁幕全 7 卷跨分支下拉；修复锁幕/解锁按钮先置 busy 自锁、installOrUpdate→apply、findActByCard→findAct；
 *   5. 新增可切换的 ST 原生 WORLDINFO_ENTRIES_LOADED 本轮内存临时筛选通道（零写盘，保留 [mvu_update] 核心/金手指必要同步与手动写盘按钮）；
 *   6. healClobberedZeroIfNeeded 移出只读 inspect()（仅首开且 chat.length<=1 跑一次），Swipe/延迟同步带代数 epoch + 目标一致性守卫，销毁时双通道彻底清理监听。
 */
(function () {
  'use strict';

  const NAME = '龙族剧情窗口';
  const GLOBAL = '__LZ_WINDOW__';
  const BOOK_BUSY = '__LZ_BOOK_BUSY__';
  const BUTTON = '剧情窗口';
  const OPENING_KEY = '龙族开局记录';
  const KEY_AUTO = '自动剧情窗口';
  const KEY_N = '剧情窗口后几幕';
  const KEY_HINT = '窗口移动时提示';
  const KEY_MEM_MODE = '内存临时筛选模式';
  const KEY_EXCLUDED = '手动排除条目';
  const START_WAIT = 8000;
  const SKIP_TAIL = new Set(['regenerate', 'swipe']);
  const DRAGON_BOOK_SIGNATURES = ['龙族世界书版本', '[initvar]变量初始化', '世界观·通用', '水哥理念'];

  const W = (() => {
    try {
      if (window.parent && window.parent !== window && window.parent.document) return window.parent;
    } catch (_) {}
    return window;
  })();
  const D = W.document;
  const R = window.LZWindowRules || W.LZWindowRules;
  const DICT = W.__LZ_SHARED_DICT__ || window.__LZ_SHARED_DICT__ || null;
  const DEFAULT_N = R && Number.isFinite(R.DEFAULT_WINDOW_N) ? R.DEFAULT_WINDOW_N : 1;

  try {
    if (W[GLOBAL] && typeof W[GLOBAL].destroy === 'function') W[GLOBAL].destroy();
  } catch (_) {}

  const api = (name) => {
    if (typeof window[name] === 'function') return window[name].bind(window);
    if (typeof W[name] === 'function') return W[name].bind(W);
    try {
      const f = W.TavernHelper && W.TavernHelper[name];
      if (typeof f === 'function') return f.bind(W.TavernHelper);
    } catch (_) {}
    return null;
  };
  const need = (name) => {
    const f = api(name);
    if (!f) throw new Error(`酒馆助手缺少接口 ${name}，请确认已启用酒馆助手 4.8+`);
    return f;
  };
  const ctx = () => {
    try {
      return W.SillyTavern && W.SillyTavern.getContext ? W.SillyTavern.getContext() : null;
    } catch (_) {
      return null;
    }
  };
  const chat = () => {
    const c = ctx();
    return c && Array.isArray(c.chat) ? c.chat : [];
  };

  // 直读 ST 1.19 原生生成态，彻底消除斜杠命令中止导致的永久卡死
  function isGenerating() {
    try {
      if (W.TavernHelper && W.TavernHelper.builtin && typeof W.TavernHelper.builtin.duringGenerating === 'function') {
        return Boolean(W.TavernHelper.builtin.duringGenerating());
      }
    } catch (_) {}
    try {
      if (D && D.body && D.body.dataset) return D.body.dataset.generating === 'true';
    } catch (_) {}
    return false;
  }

  function captureTargetLocal() {
    if (DICT && typeof DICT.captureTarget === 'function') return DICT.captureTarget(ctx());
    const c = ctx() || {};
    const list = Array.isArray(c.chat) ? c.chat : [];
    let i = list.length - 1;
    while (i >= 0 && (list[i]?.is_user || list[i]?.is_system)) i -= 1;
    return {
      charId: String(c.characterId ?? c.this_chid ?? ''),
      chatId: String(c.chatId ?? c.chat_id ?? ''),
      mesId: i,
      swipeId: i >= 0 ? Number(list[i]?.swipe_id ?? 0) : 0,
    };
  }

  function assertSameTargetLocal(snap, level = 'chat') {
    if (DICT && typeof DICT.assertSameTarget === 'function') {
      return DICT.assertSameTarget(snap, ctx(), { level });
    }
    const now = captureTargetLocal();
    if (!snap) return false;
    if (snap.charId !== now.charId) return false;
    if (level === 'char') return true;
    if (snap.chatId !== now.chatId) return false;
    if (level === 'chat') return true;
    return snap.mesId === now.mesId && snap.swipeId === now.swipeId;
  }

  async function withBookLock(fn) {
    const runBody = async () => {
      W[BOOK_BUSY] = true;
      try {
        return await fn();
      } finally {
        W[BOOK_BUSY] = false;
      }
    };
    if (DICT && typeof DICT.withLzLock === 'function') {
      return DICT.withLzLock(W, 'worldbook', runBody, 25000);
    }
    return runBody();
  }

  const EVENTS = {
    GENERATION_AFTER_COMMANDS: 'generation_after_commands',
    GENERATION_STARTED: 'generation_started',
    GENERATION_ENDED: 'generation_ended',
    GENERATION_STOPPED: 'generation_stopped',
    WORLDINFO_ENTRIES_LOADED: 'worldinfo_entries_loaded',
    MESSAGE_RECEIVED: 'message_received',
    MESSAGE_SWIPED: 'message_swiped',
    MESSAGE_EDITED: 'message_edited',
    MESSAGE_UPDATED: 'message_updated',
    MESSAGE_DELETED: 'message_deleted',
    MESSAGE_SENT: 'message_sent',
    CHAT_CHANGED: 'chat_id_changed',
  };

  const stops = [];
  function listen(name, fn) {
    const eventOn = api('eventOn');
    const eventRemove = api('eventRemoveListener');
    if (!eventOn || !name) return;
    try {
      const r = eventOn(name, fn);
      stops.push(() => {
        try {
          if (typeof r === 'function') r();
          else if (r && typeof r.stop === 'function') r.stop();
        } catch (_) {}
        try {
          if (eventRemove) eventRemove(name, fn);
        } catch (_) {}
      });
    } catch (_) {}
  }
  const on = (key, fn) => {
    const tv = window.tavern_events || W.tavern_events || {};
    listen(tv[key] || EVENTS[key], fn);
  };

  function notify(text, level = 'info') {
    (level === 'warning' ? console.warn : console.info)(`[${NAME}]`, text);
    try {
      if (W.toastr && W.toastr[level]) W.toastr[level](text, NAME, { timeOut: level === 'warning' ? 6500 : 3200 });
    } catch (_) {}
  }

  function settings() {
    let v = {};
    try {
      const gv = api('getVariables');
      v = (gv && gv({ type: 'script' })) || {};
    } catch (_) {
      v = {};
    }
    const off = (x) => x === false || x === 0 || /^(false|0|off|no|关|否|不)$/iu.test(String(x == null ? '' : x).trim());
    const n = Math.round(Number(v[KEY_N]));
    const exclRaw = v[KEY_EXCLUDED];
    const excludedMap = exclRaw && typeof exclRaw === 'object' && !Array.isArray(exclRaw) ? exclRaw : {};
    return {
      auto: !off(v[KEY_AUTO]),
      n: v[KEY_N] !== '' && v[KEY_N] != null && Number.isFinite(n) ? Math.min(R.WINDOW_MAX, Math.max(0, n)) : DEFAULT_N,
      hint: v[KEY_HINT] != null && !off(v[KEY_HINT]),
      memMode: v[KEY_MEM_MODE] != null && !off(v[KEY_MEM_MODE]),
      excludedMap,
    };
  }

  async function saveSettings(patch) {
    const ins = api('insertOrAssignVariables');
    if (ins) await ins(patch, { type: 'script' });
  }

  function getExcludedSet(bookName) {
    const map = settings().excludedMap;
    const arr = map && Array.isArray(map[bookName]) ? map[bookName] : [];
    return new Set(arr.filter((x) => typeof x === 'string' && x.trim()));
  }

  async function saveExcludedSet(bookName, set) {
    if (!bookName) return;
    const map = { ...settings().excludedMap };
    const arr = [...set].filter(Boolean);
    if (arr.length) map[bookName] = arr;
    else delete map[bookName];
    await saveSettings({ [KEY_EXCLUDED]: map });
  }

  const DRAGON_BOOK_RE = /^屠龙Prime(?:\s*[(（_\-·vV\d].*)?$/u;
  const isDragonBookName = (n) => {
    const s = String(n || '').trim();
    return s === '屠龙Prime' || DRAGON_BOOK_RE.test(s);
  };

  function hasDragonBookSignature(entries) {
    if (!Array.isArray(entries) || !entries.length) return false;
    let hits = 0;
    for (const e of entries) {
      const nm = String((e && (e.name ?? e.comment)) || '');
      if (nm === '龙族世界书版本') return true;
      if (DRAGON_BOOK_SIGNATURES.includes(nm)) hits += 1;
    }
    return hits >= 2;
  }

  // 统一读取世界书条目（优先 ST 原生 loadWorldInfo，完整保留原始对象与全部 extensions 字段）
  async function readWorldbookUnified(bookName) {
    const c = ctx();
    if (c && typeof c.loadWorldInfo === 'function') {
      const rawData = await c.loadWorldInfo(bookName);
      if (rawData && rawData.entries && typeof rawData.entries === 'object') {
        const list = Object.values(rawData.entries)
          .filter((e) => e && typeof e === 'object')
          .map((e) => ({
            uid: e.uid,
            name: String(e.comment ?? e.name ?? ''),
            comment: String(e.comment ?? e.name ?? ''),
            enabled: !e.disable,
            content: String(e.content ?? ''),
            strategy: {
              type: e.constant ? 'constant' : 'selective',
              keys: Array.isArray(e.key) ? e.key : [],
            },
            key: Array.isArray(e.key) ? e.key : [],
            constant: Boolean(e.constant),
            _raw: e,
          }));
        return { nativeData: rawData, list };
      }
    }
    const getWb = api('getWorldbook');
    if (getWb) {
      const list = (await getWb(bookName)) || [];
      return { nativeData: null, list };
    }
    return { nativeData: null, list: [] };
  }

  // 2.0.0: 绕开 updateWorldbookWith 白名单洗字段，原地只改 disable 与 constant 并用 saveWorldInfo(..., true) 立即刷盘！
  async function writeWorldbookSurgical(bookName, changes, cachedNativeData = null) {
    if (!Array.isArray(changes) || !changes.length) return false;
    const c = ctx();
    if (c && typeof c.loadWorldInfo === 'function' && typeof c.saveWorldInfo === 'function') {
      const raw = cachedNativeData || (await c.loadWorldInfo(bookName));
      if (!raw || !raw.entries || typeof raw.entries !== 'object') return false;
      const data = JSON.parse(JSON.stringify(raw));
      delete data.originalData;
      const byUid = new Map();
      const byName = new Map();
      for (const e of Object.values(data.entries)) {
        if (!e || typeof e !== 'object') continue;
        byUid.set(String(e.uid), e);
        const nm = String(e.comment ?? e.name ?? '');
        if (nm && !byName.has(nm)) byName.set(nm, e);
      }
      let mutated = 0;
      for (const ch of changes) {
        const target = (ch.uid != null && byUid.get(String(ch.uid))) || (ch.name && byName.get(ch.name));
        if (!target) continue;
        const wantDisable = !ch.enabled;
        if (Boolean(target.disable) !== wantDisable) {
          target.disable = wantDisable;
          mutated += 1;
        }
        if (ch.type === 'constant' || ch.type === 'selective') {
          const wantConst = ch.type === 'constant';
          if (Boolean(target.constant) !== wantConst) {
            target.constant = wantConst;
            mutated += 1;
          }
        }
      }
      if (!mutated) return false;
      await c.saveWorldInfo(bookName, data, true);
      try {
        if (typeof c.reloadEditorDebounced === 'function') c.reloadEditorDebounced(bookName);
      } catch (_) {}
      return true;
    }
    const updBook = api('updateWorldbookWith');
    if (updBook) {
      await updBook(bookName, (list) => R.applyEntryChanges(list, changes), { render: 'debounced' });
      return true;
    }
    const repBook = api('replaceWorldbook');
    if (repBook) {
      const { list } = await readWorldbookUnified(bookName);
      await repBook(bookName, R.applyEntryChanges(list, changes));
      return true;
    }
    return false;
  }

  // 2.0.0: 凭龙族版本戳或特征条目确认目标书，严防误改玩家私人主书！
  async function resolveDragonBookVerified() {
    try {
      const f = api('getCharWorldbookNames');
      const r = (f && f('current')) || {};
      const p = r.primary || null;
      const add = Array.isArray(r.additional) ? r.additional : [];
      const g = api('getWorldbookNames');
      const names = g ? g() : null;
      const gg = api('getGlobalWorldbookNames');
      const globals = gg ? gg() || [] : [];
      const exists = (n) => !!n && (!Array.isArray(names) || names.includes(n));

      // 1. primary 本身符合龙族书名直接命中
      if (p && exists(p) && isDragonBookName(p)) return p;
      // 2. 若 primary 是玩家私人设定书，先查附加书与全局书里的龙族书（绝不把龙族调度灌进私人主书！）
      const addHit = add.find((n) => isDragonBookName(n) && exists(n));
      if (addHit) return addHit;
      const globHit = globals.find((n) => isDragonBookName(n) && exists(n));
      if (globHit) return globHit;
      // 3. 若 primary 改了名，核实其内部是否带有龙族世界书特征条目
      if (p && exists(p)) {
        const { list } = await readWorldbookUnified(p);
        if (hasDragonBookSignature(list)) return p;
      }
      // 4. 在其他附加书中按特征条目扫描
      for (const n of add) {
        if (!exists(n)) continue;
        const { list } = await readWorldbookUnified(n);
        if (hasDragonBookSignature(list)) return n;
      }
      // 5. 全库兜底（仅当未绑定私人书或名字明确为 龙族Prime*）
      if (Array.isArray(names)) {
        const renamedHit = names.includes('屠龙Prime') ? '屠龙Prime' : names.find((n) => isDragonBookName(n));
        if (renamedHit) return renamedHit;
      }
      return null;
    } catch (_) {
      return null;
    }
  }

  function boundPrimaryName() {
    if (status.book) return status.book;
    try {
      const f = api('getCharWorldbookNames');
      const r = f && f('current');
      return (r && r.primary && isDragonBookName(r.primary) ? r.primary : '') || '屠龙Prime';
    } catch (_) {
      return '屠龙Prime';
    }
  }

  function extraBooks(priBook) {
    try {
      const f = api('getCharWorldbookNames');
      const r = f && f('current');
      const pri = priBook || status.book || (r && r.primary) || '';
      const add = r && Array.isArray(r.additional) ? r.additional : [];
      return [...new Set(add.map((x) => String(x || '').trim()).filter((x) => x && x !== pri))];
    } catch (_) {
      return [];
    }
  }

  function statAt(id) {
    try {
      const M = window.Mvu || W.Mvu;
      const v =
        M && typeof M.getMvuData === 'function'
          ? M.getMvuData({ type: 'message', message_id: id })
          : need('getVariables')({ type: 'message', message_id: id });
      const s = v && v.stat_data;
      return s && typeof s === 'object' && s.时空 ? s : null;
    } catch (_) {
      return null;
    }
  }

  function latest(skipTail) {
    const c = chat();
    let end = c.length - 1;
    if (skipTail && end > 0 && c[end] && !c[end].is_user) end -= 1;
    let stat = null;
    let story = '';
    for (let i = end; i >= 0; i -= 1) {
      stat = statAt(i);
      if (stat) break;
    }
    for (let i = end; i >= 0; i -= 1) {
      if (c[i] && !c[i].is_user && !c[i].is_system) {
        story = String(c[i].mes || '');
        break;
      }
    }
    const recentUsers = [];
    for (let i = c.length - 1; i >= 0 && recentUsers.length < 3; i -= 1) {
      if (c[i] && c[i].is_user && !c[i].is_system) recentUsers.push(String(c[i].mes || ''));
    }
    const userMsg = recentUsers.join('\n');
    return { stat, story, userMsg };
  }

  function openingRecord() {
    try {
      const gv = api('getVariables');
      const v = gv && gv({ type: 'chat' });
      const r = v && v[OPENING_KEY];
      return r && typeof r === 'object' ? r : null;
    } catch (_) {
      return null;
    }
  }

  const allActNameSet = new Set(R.allActs(ACT_INDEX).map((a) => a.名));
  const allIdxNameSet = new Set(Object.values(R.INDEX_ENTRY));

  const status = {
    book: null,
    plan: null,
    wp: null,
    open: [],
    people: null,
    world: null,
    secret: null,
    core: null,
    gf: null,
    excludedCount: 0,
    memFilteredCount: 0,
    note: '',
    busy: false,
  };

  let destroyed = false;
  let chain = Promise.resolve();
  let lastAnchor = null;
  let syncEpoch = 0;
  let healedChatKey = '';
  // 记录上次本脚本写入的启用态，用于发现玩家手动关闭的条目（自动加入排除名单不再翻开）
  const lastManagedEnabledByBook = new Map();

  const run = (task) => {
    const next = chain
      .then(() => (destroyed ? undefined : task()))
      .catch((e) => {
        console.warn(`[${NAME}]`, e);
        status.note = `同步出错：${(e && e.message) || e}`;
        return undefined;
      });
    chain = next;
    return next;
  };

  async function flushChatSave() {
    try {
      const c = W.SillyTavern && typeof W.SillyTavern.getContext === 'function' ? W.SillyTavern.getContext() : null;
      if (!c) return;
      if (typeof c.saveMetadata === 'function') await c.saveMetadata();
      else if (typeof c.saveMetadataDebounced === 'function') c.saveMetadataDebounced();
      if (typeof c.saveChat === 'function') await c.saveChat();
      else if (typeof c.saveChatConditional === 'function') await c.saveChatConditional();
      else if (typeof c.saveChatDebounced === 'function') c.saveChatDebounced();
    } catch (_) {}
  }

  // 2.0.0: 移出只读 inspect()，仅在聊天首次载入且 chat.length <= 1 时跑一次
  async function healClobberedZeroOnBoot() {
    if (isGenerating()) return false;
    const c = chat();
    if (c.length > 1) return false;
    const snap = captureTargetLocal();
    const chatKey = `${snap.charId}|${snap.chatId}`;
    if (!snap.chatId || healedChatKey === chatKey) return false;
    healedChatKey = chatKey;

    const rec = openingRecord();
    if (!rec) return false;
    const wantCard =
      rec.开局卡号 || (typeof rec.事件 === 'string' && (rec.事件.match(/【([^】]+)】/) || [])[1]) || '';
    if (!wantCard || wantCard === '1-0001-01') return false;
    const M = window.Mvu || W.Mvu;
    let zeroWrap = null;
    try {
      zeroWrap =
        M && typeof M.getMvuData === 'function'
          ? M.getMvuData({ type: 'message', message_id: 0 })
          : api('getVariables')?.({ type: 'message', message_id: 0 });
    } catch (_) {}
    const s0 = zeroWrap && zeroWrap.stat_data;
    if (!s0 || !s0.时空 || !s0.原作指导) return false;
    const isClobbered =
      !s0.原作指导.开局卡号 &&
      String(s0.时空.当前卷 || '1') === '1' &&
      (!s0.原作指导.游标 || s0.原作指导.游标 === '1-0001-01');
    if (!isClobbered) return false;
    try {
      let restored = rec.开局快照 && rec.开局快照.时空 ? JSON.parse(JSON.stringify(rec.开局快照)) : null;
      const actHit = R.findAct(ACT_INDEX, wantCard);
      const wantVol = rec.当前卷 || (actHit && actHit.卷) || wantCard.split('-')[0] || '1';
      const wantBranch =
        rec.正典分支 || (wantVol.endsWith('A') ? '旧版线' : wantVol === '4B' ? '重启线' : '共享');
      const cleanDate = (typeof rec.日期 === 'string' && rec.日期.split('（')[0].trim()) || s0.时空.日期;
      if (!restored) {
        restored = JSON.parse(JSON.stringify(s0));
        restored.时空.当前卷 = wantVol;
        restored.时空.正典分支 = wantBranch;
        if (cleanDate) restored.时空.日期 = cleanDate;
        if (rec.地点) restored.时空.地点 = rec.地点;
        restored.原作指导.开局卡号 = wantCard;
        restored.原作指导.游标 = wantCard;
        restored.原作指导.已完结 = false;
        if (W.DragonVariables && W.DragonVariables.Schema && typeof W.DragonVariables.Schema.parse === 'function') {
          restored = W.DragonVariables.Schema.parse(restored);
        }
      }
      if (!assertSameTargetLocal(snap, 'chat')) return false;
      const nextWrap = Object.assign({}, JSON.parse(JSON.stringify(zeroWrap)), { stat_data: restored });
      await writeFloorWrapper(0, nextWrap);
      await flushChatSave();
      return true;
    } catch (_) {
      return false;
    }
  }

  async function detectPlayerManualDisables(bookName, entries) {
    const prevMap = lastManagedEnabledByBook.get(bookName);
    const excl = getExcludedSet(bookName);
    if (!prevMap) return excl;
    let changed = false;
    for (const e of entries || []) {
      const nm = String(e.name ?? e.comment ?? '');
      if (!nm) continue;
      const wasOn = prevMap.get(nm);
      if (wasOn === true && !e.enabled && !excl.has(nm)) {
        excl.add(nm);
        changed = true;
      } else if (e.enabled && excl.has(nm)) {
        // 玩家手动重新勾选开启后，自动解除排除
        excl.delete(nm);
        changed = true;
      }
    }
    if (changed) await saveExcludedSet(bookName, excl);
    return excl;
  }

  function recordManagedEnabledSnapshot(bookName, entries, appliedChanges) {
    const afterList = R.applyEntryChanges(entries || [], appliedChanges || []);
    const map = new Map();
    for (const e of afterList) {
      const nm = String(e.name ?? e.comment ?? '');
      if (nm) map.set(nm, Boolean(e.enabled));
    }
    lastManagedEnabledByBook.set(bookName, map);
  }

  // 纯只读检测（绝不修改任何楼层变量）
  async function inspect(skipTail) {
    status.book = await resolveDragonBookVerified();
    const { stat, story, userMsg } = latest(skipTail);
    const s = settings();
    status.plan = R.planWindow(ACT_INDEX, stat, story, s.n);
    const vol = R.effectiveVol(stat, status.plan);
    const branchName = R.normBranch(vol, (stat && stat.时空 && stat.时空.正典分支) || (status.plan && status.plan.分支));
    if (!status.book) {
      status.wp = null;
      status.open = [];
      status.people = null;
      status.world = null;
      status.secret = null;
      status.core = null;
      status.gf = null;
      status.excludedCount = 0;
      return null;
    }
    const { nativeData, list: entries } = await readWorldbookUnified(status.book);
    const excl = await detectPlayerManualDisables(status.book, entries);
    status.excludedCount = excl.size;
    status.wp = status.plan ? R.windowPlan(ACT_INDEX, entries, status.plan, excl) : null;
    status.people = vol ? { 卷: vol, ...R.personPlan(entries, vol, branchName, excl) } : null;
    const place = R.extractPlaceContext(stat);
    status.world = vol ? { 卷: vol, 分支: branchName, 地点: place, ...R.worldPlan(entries, vol, branchName, place, excl) } : null;
    status.secret = vol ? R.secretLorePlan(entries, stat, vol, userMsg, excl) : null;
    const rec = openingRecord();
    const core = R.chatCore(rec, stat);
    const gf = R.chatGf(rec, stat);
    status.core = { 核心: core, ...R.corePlan(entries, core, excl) };
    status.gf = { 金手指: gf, ...R.gfPlan(entries, gf, excl) };
    status.open = entries
      .filter((e) => e.enabled && (allActNameSet.has(e.name) || allIdxNameSet.has(e.name)))
      .map((e) => e.name);
    return { entries, nativeData, excl };
  }

  async function sync({ skipTail = false, force = false, expectedEpoch = null } = {}) {
    if (W[BOOK_BUSY]) return { reason: 'bookBusy' };
    if (expectedEpoch != null && expectedEpoch !== syncEpoch) return { reason: 'stale' };
    const snap = captureTargetLocal();
    const s = settings();
    const inspected = await inspect(skipTail);
    if (!inspected) return { reason: 'book' };
    if (expectedEpoch != null && expectedEpoch !== syncEpoch) return { reason: 'stale' };
    if (!assertSameTargetLocal(snap, 'chat')) return { reason: 'stale' };

    const { entries, nativeData } = inspected;
    // 内存临时筛选模式下，除非玩家点击手动写入（force），否则仅将 [mvu_update] 核心/金手指必要规则同步到盘，幕/人设/世界观由 WORLDINFO_ENTRIES_LOADED 零写盘接管
    const extChanges = []
      .concat(status.core ? status.core.改动 : [])
      .concat(status.gf ? status.gf.改动 : []);
    const alwaysChanges = s.memMode && !force
      ? extChanges
      : []
          .concat(status.people ? status.people.改动 : [])
          .concat(status.world ? status.world.改动 : [])
          .concat(status.secret ? status.secret.改动 : [])
          .concat(extChanges);
    const windowOn = (!s.memMode || force) && (s.auto || force) && !!status.plan;
    const changes = alwaysChanges.concat(windowOn && status.wp ? status.wp.改动 : []);

    let extraChanged = 0;
    const rec = openingRecord();
    const wantCore = status.core ? status.core.核心 : R.chatCore(rec, null);
    const wantGf = status.gf ? status.gf.金手指 : R.chatGf(rec, null);

    await withBookLock(async () => {
      if (!assertSameTargetLocal(snap, 'chat')) return;
      for (const eb of extraBooks(status.book)) {
        let eInfo = null;
        try {
          eInfo = await readWorldbookUnified(eb);
        } catch (_) {
          eInfo = null;
        }
        if (!eInfo || !eInfo.list.length) continue;
        const eExcl = await detectPlayerManualDisables(eb, eInfo.list);
        const eDiff = [...R.corePlan(eInfo.list, wantCore, eExcl).改动, ...R.gfPlan(eInfo.list, wantGf, eExcl).改动];
        if (!eDiff.length) continue;
        if (await writeWorldbookSurgical(eb, eDiff, eInfo.nativeData)) {
          recordManagedEnabledSnapshot(eb, eInfo.list, eDiff);
          extraChanged += eDiff.length;
        }
      }

      if (changes.length) {
        if (await writeWorldbookSurgical(status.book, changes, nativeData)) {
          recordManagedEnabledSnapshot(status.book, entries, changes);
          status.open = R.applyEntryChanges(entries, changes)
            .filter((e) => e.enabled && (allActNameSet.has(e.name) || allIdxNameSet.has(e.name)))
            .map((e) => e.name);
        }
      } else {
        recordManagedEnabledSnapshot(status.book, entries, []);
      }
    });

    if (!changes.length && !extraChanged) {
      if (s.memMode && !force) return { reason: 'memMode' };
      return !s.auto && !force ? { reason: 'off' } : !status.plan ? { reason: 'unknown' } : { changed: 0 };
    }

    if (status.core) status.core = { ...status.core, 改动: [] };
    if (status.gf) status.gf = { ...status.gf, 改动: [] };
    if (!s.memMode || force) {
      if (status.people) status.people = { ...status.people, 改动: [] };
      if (status.world) status.world = { ...status.world, 改动: [] };
    }

    const totalChanged = changes.length + extraChanged;
    if (s.memMode && !force) return { changed: totalChanged, reason: 'memMode' };
    if (!windowOn) return { changed: totalChanged, peopleOnly: true };
    if (status.wp) status.wp = { ...status.wp, 改动: [] };
    const anchor = status.plan.锚点.名;
    if (s.hint && anchor !== lastAnchor) {
      notify(`从「${anchor}」起开启 ${status.plan.幕.length} 幕`);
    }
    lastAnchor = anchor;
    return { changed: totalChanged };
  }

  function noteOf(r) {
    if (!r) return status.note;
    if (r.reason === 'stale') return status.note;
    if (r.reason === 'memMode') {
      return r.changed
        ? `零写盘内存筛选已启用（同步 ${r.changed} 条扩展规则；幕/人设/世界观于本轮生成期按需内存过滤）。`
        : '零写盘内存筛选已启用：幕/人设/世界观在每次发送前内存即时筛选，不改动硬盘世界书。';
    }
    if (r.reason === 'off') return '自动切幕已关：幕条目保持不变（人设、世界观、核心与金手指仍自动跟随）。';
    if (r.peopleOnly) return `自动切幕已关；已同步 ${r.changed} 条人设/世界观/扩展条目开关。`;
    if (r.reason === 'book') return `未检测到龙族主世界书「${boundPrimaryName()}」：可在面板点击一键下载安装或开启远程同步。`;
    if (r.reason === 'bookBusy') return '世界书正在安装或热更新，本轮自动跳过避免写入冲突。';
    if (r.reason === 'unknown') return '尚未识别出当前幕锚点，世界书保持原状。';
    return r.changed ? `已无损更新 ${r.changed} 个世界书条目开关（完整保留 extensions 字段）。` : '当前窗口与世界书一致，无需改动。';
  }

  // ───────── 悬浮控制面板（Top Layer + 视口自校准防移动端飞顶裁切） ─────────
  const CSS = `
#lzw-layer{position:fixed;inset:auto;top:var(--lzw-vvt,0px);left:var(--lzw-vvl,0px);width:var(--lzw-vvw,100vw);height:var(--lzw-vvh,100dvh);max-width:none;max-height:none;margin:0;padding:0;border:0;background:transparent;overflow:visible;z-index:2147483641;pointer-events:none}
#lzw-layer[hidden]{display:none !important}
#lzw-panel{pointer-events:auto;--bg:#11141B;--bg2:#181D27;--ink:#EDE9DF;--ink2:#AEB4C2;--ink3:#778093;--line:#2A3140;--line2:#465168;--acc:#D4A857;--acc-ink:#10131A;--warn:#E06C53;
  position:absolute;z-index:1;right:max(12px,env(safe-area-inset-right));bottom:max(82px,calc(env(safe-area-inset-bottom) + 82px));width:min(392px,calc(100vw - 24px));max-height:min(640px,calc(var(--lzw-vvh,100dvh) - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px) - 96px));
  display:flex;flex-direction:column;background:var(--bg);color:var(--ink);border:1px solid var(--line2);border-radius:10px;box-shadow:0 20px 54px rgba(0,0,0,.5);font:13.5px/1.55 "PingFang SC","Microsoft YaHei",system-ui,sans-serif;overflow:hidden}
#lzw-panel[data-polarity="light"]{--bg:#F5F2EA;--bg2:#ECE7DA;--ink:#1D1B18;--ink2:#555046;--ink3:#857E71;--line:#D6CEBC;--line2:#9E927C;--acc:#8F2D38;--acc-ink:#FAF7F0;--warn:#B8473C;box-shadow:0 16px 44px rgba(30,24,14,.22)}
#lzw-panel *{box-sizing:border-box}
#lzw-panel header{display:flex;align-items:center;gap:10px;padding:10px 8px 10px 15px;border-bottom:1px solid var(--line)}
#lzw-panel header b{flex:1;font-size:14.5px;letter-spacing:.14em}
#lzw-panel button,#lzw-panel select{font:inherit;color:inherit}
#lzw-panel button{cursor:pointer}
#lzw-panel .x{width:36px;height:36px;background:none;border:0;color:var(--ink2);font-size:20px;line-height:1}
#lzw-panel .x:hover{color:var(--ink)}
#lzw-panel .body{overflow-y:auto;padding:12px 15px 14px;overscroll-behavior:contain}
#lzw-panel .row{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:40px}
#lzw-panel .lbl{color:var(--ink2);font-size:13px}
#lzw-panel .tg{display:inline-flex;align-items:center;gap:8px;min-height:36px;background:none;border:0;padding:0;color:var(--ink2)}
#lzw-panel .tg i{position:relative;width:36px;height:18px;border:1px solid var(--line2);border-radius:99px}
#lzw-panel .tg i::after{content:"";position:absolute;top:3px;left:3px;width:10px;height:10px;border-radius:50%;background:var(--ink3);transition:left .2s}
#lzw-panel .tg[aria-pressed="true"]{color:var(--ink)}
#lzw-panel .tg[aria-pressed="true"] i{border-color:var(--acc)}
#lzw-panel .tg[aria-pressed="true"] i::after{left:21px;background:var(--acc)}
#lzw-panel .seg{display:inline-flex;border:1px solid var(--line2);border-radius:6px;overflow:hidden}
#lzw-panel .seg button{min-width:36px;min-height:32px;background:none;border:0;border-left:1px solid var(--line2);color:var(--ink2)}
#lzw-panel .seg button:first-child{border-left:0}
#lzw-panel .seg button[aria-pressed="true"]{background:var(--acc);color:var(--acc-ink);font-weight:600}
#lzw-panel h6{margin:13px 0 6px;font-size:11.5px;font-weight:700;letter-spacing:.18em;color:var(--ink3)}
#lzw-panel ol,#lzw-panel ul{margin:0;padding:0;list-style:none}
#lzw-panel li{position:relative;padding:3px 0 3px 20px;font-size:13px;color:var(--ink2)}
#lzw-panel ol{counter-reset:w}
#lzw-panel ol li::before{counter-increment:w;content:counter(w);position:absolute;left:0;width:14px;text-align:right;font:11px/1.85 ui-monospace,Consolas,monospace;color:var(--ink3)}
#lzw-panel li.me{color:var(--acc);font-weight:600}
#lzw-panel li.miss{color:var(--warn)}
#lzw-panel .src{font-size:12.5px;color:var(--ink2);line-height:1.5}
#lzw-panel .pin-box{margin:8px 0 4px;padding:9px 10px;background:var(--bg2);border:1px solid var(--line);border-radius:8px;display:grid;gap:7px}
#lzw-panel .pin-box select{width:100%;min-height:32px;padding:4px 8px;background:var(--bg);color:var(--ink);border:1px solid var(--line2);border-radius:6px;font-size:12.5px}
#lzw-panel .pin-acts{display:flex;gap:6px;flex-wrap:wrap}
#lzw-panel .pin-btn{flex:1;min-height:32px;padding:4px 10px;border:1px solid var(--acc);border-radius:6px;background:var(--acc);color:var(--acc-ink);font-weight:600;font-size:12.5px}
#lzw-panel .pin-btn.sub{background:none;color:var(--ink2);border-color:var(--line2);font-weight:400}
#lzw-panel .pin-btn[disabled]{opacity:.45;cursor:default}
#lzw-panel .note{margin:10px 0 0;padding:8px 10px;border-left:2.5px solid var(--acc);background:var(--bg2);border-radius:0 6px 6px 0;font-size:12.5px;color:var(--ink2)}
#lzw-panel .note:empty{display:none}
#lzw-panel footer{padding:10px 15px calc(10px + env(safe-area-inset-bottom));border-top:1px solid var(--line)}
#lzw-panel .go{width:100%;min-height:40px;border:0;border-radius:7px;background:var(--acc);color:var(--acc-ink);font-weight:700;letter-spacing:.12em}
#lzw-panel .go[disabled]{opacity:.5;cursor:default}
@media (max-width:520px){#lzw-panel{left:12px;right:12px;width:auto;bottom:max(12px,env(safe-area-inset-bottom));max-height:calc(var(--lzw-vvh,100dvh) - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px) - 24px)}}
`.trim();

  let layer = null;
  let panel = null;
  let styleNode = null;
  let pickVol = '';
  let pickActId = '';
  let pickSyncDate = false;

  function el(tag, attrs, ...kids) {
    const n = D.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'text') n.textContent = v;
      else if (k.startsWith('on') && typeof v === 'function') n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? '' : String(v));
    }
    for (const c of kids.flat()) {
      if (c != null && c !== false) n.append(typeof c === 'string' ? D.createTextNode(c) : c);
    }
    return n;
  }

  function detectPolarity() {
    try {
      const barRoot = D.getElementById('lz-root');
      if (barRoot && barRoot.dataset.polarity === 'light') return 'light';
    } catch (_) {}
    return 'dark';
  }

  function latestFloorWrapper() {
    const c = chat();
    const M = window.Mvu || W.Mvu;
    for (let i = c.length - 1; i >= 0; i -= 1) {
      try {
        const v =
          M && typeof M.getMvuData === 'function'
            ? M.getMvuData({ type: 'message', message_id: i })
            : need('getVariables')({ type: 'message', message_id: i });
        if (v && v.stat_data && typeof v.stat_data === 'object' && v.stat_data.时空) {
          return { floor: i, wrapper: JSON.parse(JSON.stringify(v)) };
        }
      } catch (_) {}
    }
    return null;
  }

  async function writeFloorWrapper(floor, wrapper) {
    const M = window.Mvu || W.Mvu;
    if (M && typeof M.replaceMvuData === 'function') {
      await M.replaceMvuData(wrapper, { type: 'message', message_id: floor });
      return;
    }
    const rep = api('replaceVariables');
    if (rep) await rep(wrapper, { type: 'message', message_id: floor });
  }

  // 2.0.0: 由本函数统一托管 status.busy，彻底修掉点击锁幕/解锁按钮先置 busy 再进本函数自锁的 Bug
  async function manualSwitchAct(targetActId, syncDate) {
    if (isGenerating() || status.busy) {
      status.note = 'AI 生成或同步进行中，请稍后再换幕。';
      return;
    }
    const snap = captureTargetLocal();
    status.busy = true;
    renderPanel();
    try {
      const hit = latestFloorWrapper();
      if (!hit) {
        status.note = '当前聊天尚未初始化楼层变量，无法手动锁幕。';
        return;
      }
      const before = JSON.parse(JSON.stringify(hit.wrapper.stat_data));
      const draft = JSON.parse(JSON.stringify(before));
      draft.原作指导 = draft.原作指导 && typeof draft.原作指导 === 'object' ? draft.原作指导 : {};
      draft.时空 = draft.时空 && typeof draft.时空 === 'object' ? draft.时空 : {};

      let needBranchRewrite = false;
      if (!targetActId) {
        draft.原作指导.手动锁幕 = '';
        const curCard = draft.原作指导.游标 || '';
        const curVol = curCard.includes('-') ? curCard.split('-')[0] : '';
        if (curVol && R.VOLUMES.includes(curVol)) {
          draft.时空.当前卷 = curVol;
        }
      } else {
        const actObj = R.findAct(ACT_INDEX, targetActId);
        if (!actObj) {
          status.note = '未找到所选幕条目。';
          return;
        }
        draft.原作指导.手动锁幕 = actObj.幕ID;
        draft.时空.当前卷 = actObj.卷;
        const targetBranch = actObj.卷.endsWith('A') ? '旧版线' : actObj.卷 === '4B' ? '重启线' : '共享';
        if (targetBranch !== '共享' && draft.时空.正典分支 !== targetBranch) {
          if (draft.时空.正典分支 && draft.时空.正典分支 !== '共享') needBranchRewrite = true;
          draft.时空.正典分支 = targetBranch;
        }
        if (syncDate && actObj.起日) {
          draft.时空.日期 = actObj.起日;
        }
      }

      let finalStat = draft;
      if (W.DragonVariables) {
        try {
          if (needBranchRewrite && typeof W.DragonVariables.改写历史 === 'function') {
            finalStat = W.DragonVariables.改写历史(before, draft, `剧情窗口手动跨分支锁幕至 ${targetActId}`);
          } else if (typeof W.DragonVariables.修档 === 'function') {
            finalStat = W.DragonVariables.修档(before, draft);
          }
        } catch (err) {
          status.note = `变量校验失败，已中止锁幕写盘：${(err && err.message) || err}`;
          return;
        }
      }
      if (!assertSameTargetLocal(snap, 'chat')) {
        status.note = '检测到聊天已切换，已取消本次锁幕写入。';
        return;
      }
      hit.wrapper.stat_data = finalStat;
      await writeFloorWrapper(hit.floor, hit.wrapper);
      await flushChatSave();
      try {
        if (W.LZBar && typeof W.LZBar.refresh === 'function') W.LZBar.refresh({ reload: true });
      } catch (_) {}
      const syncRes = await sync({ force: true });
      status.note = !targetActId
        ? `已解除手动锁幕，恢复按游标推进。${noteOf(syncRes)}`
        : `已手动锁幕至「${targetActId}」（第 ${finalStat?.时空?.当前卷 || ''} 卷）。${noteOf(syncRes)}`;
    } finally {
      status.busy = false;
      renderPanel();
    }
  }

  let layerOffL = 0;
  let layerOffT = 0;
  function syncLayerViewport() {
    if (!layer || layer.hidden || !layer.isConnected) return;
    const vv = W.visualViewport;
    const vw = Math.max(240, Math.round((vv && vv.width) || Number(W.innerWidth) || 360));
    const vh = Math.max(240, Math.round((vv && vv.height) || Number(W.innerHeight) || 640));
    const wantL = Math.round((vv && vv.offsetLeft) || 0);
    const wantT = Math.round((vv && vv.offsetTop) || 0);
    layer.style.setProperty('--lzw-vvw', vw + 'px');
    layer.style.setProperty('--lzw-vvh', vh + 'px');
    layer.style.setProperty('--lzw-vvl', layerOffL + 'px');
    layer.style.setProperty('--lzw-vvt', layerOffT + 'px');
    if (typeof layer.getBoundingClientRect === 'function') {
      const r = layer.getBoundingClientRect();
      if (r && r.width > 0 && r.height > 0) {
        if (Number.isFinite(r.left) && Math.abs(wantL - r.left) > 0.5) {
          layerOffL += Math.round(wantL - r.left);
          layer.style.setProperty('--lzw-vvl', layerOffL + 'px');
        }
        if (Number.isFinite(r.top) && Math.abs(wantT - r.top) > 0.5) {
          layerOffT += Math.round(wantT - r.top);
          layer.style.setProperty('--lzw-vvt', layerOffT + 'px');
        }
      }
    }
  }

  function closePanel() {
    if (!layer) return;
    try {
      if (typeof layer.hidePopover === 'function' && layer.matches(':popover-open')) {
        layer.hidePopover();
      }
    } catch (_) {}
    layer.hidden = true;
  }

  function ensureMount() {
    if (panel && D.body.contains(layer)) return;
    styleNode = D.getElementById('lzw-style');
    if (!styleNode) {
      styleNode = el('style', { id: 'lzw-style', text: CSS });
      D.head.append(styleNode);
    } else {
      styleNode.textContent = CSS;
    }
    panel = el('section', { id: 'lzw-panel', role: 'dialog', 'aria-label': NAME });
    layer = el('div', { id: 'lzw-layer', hidden: true }, panel);
    if (typeof layer.showPopover === 'function') {
      try { layer.setAttribute('popover', 'manual'); } catch (_) {}
    }
    D.body.append(layer);
    W.addEventListener('resize', syncLayerViewport);
    W.addEventListener('scroll', syncLayerViewport, true);
    stops.push(() => {
      W.removeEventListener('resize', syncLayerViewport);
      W.removeEventListener('scroll', syncLayerViewport, true);
    });
    if (W.visualViewport) {
      W.visualViewport.addEventListener('resize', syncLayerViewport);
      W.visualViewport.addEventListener('scroll', syncLayerViewport);
      stops.push(() => {
        W.visualViewport.removeEventListener('resize', syncLayerViewport);
        W.visualViewport.removeEventListener('scroll', syncLayerViewport);
      });
    }
  }

  function renderPanel() {
    if (!panel || !layer || layer.hidden) return;
    panel.setAttribute('data-polarity', detectPolarity());
    const s = settings();
    const p = status.plan;
    const busy = status.busy || isGenerating();
    const curStat = latest(false).stat;
    const curPin = String(curStat?.原作指导?.手动锁幕 || '').trim();
    const curVol = R.effectiveVol(curStat, p) || '1';
    const curBranch = R.normBranch(curVol, curStat?.时空?.正典分支 || p?.分支);

    // 2.0.0: 放开全 7 卷跨分支选择（含 4A/5A 旧版线与 4B 重启线，切换时经 改写历史 明确落档）
    const selectableVols = R.VOLUMES.slice();
    if (!pickVol || !selectableVols.includes(pickVol)) pickVol = selectableVols.includes(curVol) ? curVol : '1';
    const actsInPickVol = R.volActs(ACT_INDEX, pickVol);
    if (!pickActId || !actsInPickVol.some((a) => a.幕ID === pickActId)) {
      pickActId = p && p.锚点 && p.锚点.卷 === pickVol ? p.锚点.幕ID : actsInPickVol[0]?.幕ID || '';
    }

    const toggleBtn = (label, pressed, onClick) =>
      el(
        'button',
        { type: 'button', class: 'tg', 'aria-pressed': String(!!pressed), disabled: busy, onclick: onClick },
        el('span', { text: label }),
        el('i'),
      );

    // 世界书状态与远程下载安装桥接（修正为 wbBridge.apply）
    const wbBridge = W.__LZ_WORLDBOOK__;
    const wbBox = el(
      'div',
      { class: 'pin-box' },
      el('div', {
        class: 'src',
        text: status.book
          ? `主世界书：${status.book}（已就绪${status.excludedCount ? ` · 尊重手动排除 ${status.excludedCount} 条` : ''}）`
          : `主世界书「${boundPrimaryName()}」尚未安装（当前为轻量卡未装书态）`,
      }),
      !status.book && wbBridge && typeof wbBridge.apply === 'function'
        ? el('button', {
            type: 'button',
            class: 'pin-btn',
            disabled: busy,
            text: '一键远程下载并安装主世界书',
            onclick: () =>
              run(async () => {
                status.busy = true;
                renderPanel();
                try {
                  const r = await wbBridge.apply((prog) => {
                    status.note =
                      prog && prog.步 === '下载'
                        ? `正在下载主世界书分片（${prog.i + 1}/${prog.n}）…`
                        : '正在写入主世界书…';
                    renderPanel();
                  });
                  status.note = r && (r.安装 || r.更新 != null)
                    ? `主世界书安装/同步完成（${r.书名 || '屠龙Prime'}），正在校准窗口…`
                    : '世界书同步未返回变更';
                  await sync({ force: true });
                } catch (err) {
                  status.note = `世界书安装失败：${(err && err.message) || err}`;
                } finally {
                  status.busy = false;
                  renderPanel();
                }
              }),
          })
        : null,
      status.book && status.excludedCount > 0
        ? el('button', {
            type: 'button',
            class: 'pin-btn sub',
            disabled: busy,
            text: `恢复被手动排除的 ${status.excludedCount} 个条目`,
            onclick: () =>
              run(async () => {
                await saveExcludedSet(status.book, new Set());
                status.excludedCount = 0;
                status.note = noteOf(await sync({ force: true }));
                renderPanel();
              }),
          })
        : null,
    );

    const firewallHint = '';

    const openList = p
      ? el(
          'ol',
          {},
          p.幕.map((name, idx) => {
            const miss = status.wp && status.wp.缺幕.includes(name);
            return el(
              'li',
              { class: idx === 0 ? 'me' : miss ? 'miss' : '' },
              name,
              idx === 0 ? ' 〔当前锚点〕' : miss ? ' 〔书内缺失〕' : '',
            );
          }),
        )
      : el('div', { class: 'src', text: '暂未识别到当前幕锚点。' });

    const volOptionLabel = (v) => {
      const tag = v === '4A' || v === '5A' ? ' · 旧版线' : v === '4B' ? ' · 重启线' : '';
      return `第 ${v} 卷 · ${R.VOL_TITLE[v]}${tag}`;
    };

    panel.replaceChildren(
      el(
        'header',
        {},
        el('b', { text: NAME }),
        el('button', { type: 'button', class: 'x', 'aria-label': '关闭', text: '×', onclick: () => closePanel() }),
      ),
      el(
        'div',
        { class: 'body' },
        wbBox,
        el(
          'div',
          { class: 'row' },
          el('span', { class: 'lbl', text: '自动推进剧情窗口' }),
          toggleBtn(s.auto ? '已开' : '已关', s.auto, () =>
            run(async () => {
              await saveSettings({ [KEY_AUTO]: !s.auto });
              status.note = noteOf(await sync());
              renderPanel();
            }),
          ),
        ),
        el(
          'div',
          { class: 'row' },
          el('span', { class: 'lbl', text: '向后预开幕数（默认 +1）' }),
          el(
            'div',
            { class: 'seg', role: 'group' },
            [0, 1, 2, 3, 4].map((k) =>
              el('button', {
                type: 'button',
                'aria-pressed': String(s.n === k),
                disabled: busy,
                text: k === 0 ? '仅本幕' : `+${k}`,
                onclick: () =>
                  run(async () => {
                    await saveSettings({ [KEY_N]: k });
                    status.note = noteOf(await sync({ force: !s.auto && !s.memMode }));
                    renderPanel();
                  }),
              }),
            ),
          ),
        ),
        el(
          'div',
          { class: 'row' },
          el('span', { class: 'lbl', text: '零写盘内存临时筛选' }),
          toggleBtn(s.memMode ? '内存筛选' : '写盘同步', s.memMode, () =>
            run(async () => {
              await saveSettings({ [KEY_MEM_MODE]: !s.memMode });
              status.note = noteOf(await sync());
              renderPanel();
            }),
          ),
        ),
        el(
          'div',
          { class: 'row' },
          el('span', { class: 'lbl', text: '窗口换幕提示' }),
          toggleBtn(s.hint ? '提示' : '静默', s.hint, () =>
            run(async () => {
              await saveSettings({ [KEY_HINT]: !s.hint });
              renderPanel();
            }),
          ),
        ),
        el('h6', { text: '当前窗口与分支状态' }),
        el('div', {
          class: 'src',
          text: p
            ? `卷 ${p.卷}（${R.VOL_TITLE[p.卷] || p.卷}）· 分支：${p.分支} · 来源：${p.来自}${curPin ? `（手动锁幕 ${curPin}）` : ''} ${firewallHint}`
            : '等待开局或首轮变量落盘…',
        }),
        openList,
        el('h6', { text: '常驻联动池（人设 · 世界观 · 扩展）' }),
        el('div', {
          class: 'src',
          text: [
            status.people ? `卷${status.people.卷}就近人设开启 ${status.people.开着} 条` : '人设未同步',
            status.world
              ? `世界观开启 ${status.world.开着} 条${status.world.常驻.length ? `（所在地蓝灯：${status.world.常驻.map((x) => x.split('·').pop()).join('、')}）` : ''}`
              : '',
            status.core?.核心 ? `核心：${status.core.核心}（${status.core.开着} 条）` : '核心：无',
            status.gf?.金手指 ? `金手指：${status.gf.金手指}（${status.gf.开着} 条）` : '金手指：无',
          ]
            .filter(Boolean)
            .join(' ｜ '),
        }),
        el('h6', { text: '手动换幕 / 跨分支锁幕控制' }),
        el(
          'div',
          { class: 'pin-box' },
          el(
            'select',
            {
              'aria-label': '选择分卷',
              disabled: busy || !curStat,
              onchange: (e) => {
                pickVol = e.target.value;
                pickActId = '';
                renderPanel();
              },
            },
            selectableVols.map((v) =>
              el('option', { value: v, selected: v === pickVol, text: volOptionLabel(v) }),
            ),
          ),
          el(
            'select',
            {
              'aria-label': '选择目标幕',
              disabled: busy || !curStat,
              onchange: (e) => {
                pickActId = e.target.value;
              },
            },
            actsInPickVol.map((a) =>
              el('option', { value: a.幕ID, selected: a.幕ID === pickActId, text: `[${a.幕ID}] ${a.名}` }),
            ),
          ),
          el(
            'label',
            { class: 'src', style: 'display:flex;align-items:center;gap:6px;cursor:pointer' },
            el('input', {
              type: 'checkbox',
              checked: pickSyncDate,
              onchange: (e) => {
                pickSyncDate = !!e.target.checked;
              },
            }),
            '同时把当前公历日期对齐到该幕起始日',
          ),
          el(
            'div',
            { class: 'pin-acts' },
            el('button', {
              type: 'button',
              class: 'pin-btn',
              disabled: busy || !curStat || !pickActId,
              text: '锁定到此幕',
              onclick: () => run(() => manualSwitchAct(pickActId, pickSyncDate)),
            }),
            curPin
              ? el('button', {
                  type: 'button',
                  class: 'pin-btn sub',
                  disabled: busy,
                  text: '解除锁幕',
                  onclick: () => run(() => manualSwitchAct('', false)),
                })
              : null,
          ),
        ),
        el('div', { class: 'note', text: status.note }),
      ),
      el(
        'footer',
        {},
        el('button', {
          type: 'button',
          class: 'go',
          disabled: busy,
          text: busy ? '正在同步世界书…' : '立即校准并写入世界书',
          onclick: () =>
            run(async () => {
              status.busy = true;
              renderPanel();
              try {
                status.note = noteOf(await sync({ force: true }));
              } finally {
                status.busy = false;
                renderPanel();
              }
            }),
        }),
      ),
    );
  }

  function openPanel() {
    ensureMount();
    layer.hidden = false;
    try {
      if (typeof layer.showPopover === 'function') {
        if (layer.matches(':popover-open')) layer.hidePopover();
        layer.showPopover();
      }
    } catch (_) {}
    syncLayerViewport();
    renderPanel();
    run(async () => {
      await inspect(false);
      renderPanel();
    });
  }

  function togglePanel() {
    if (layer && !layer.hidden) {
      closePanel();
      return;
    }
    openPanel();
  }

  // ───────── 酒馆生命周期接线（含代数守卫 + WORLDINFO_ENTRIES_LOADED 原生零写盘通道） ─────────
  let debounceTimer = 0;
  function scheduleSync(delay = 140) {
    if (isGenerating() || destroyed) return;
    syncEpoch += 1;
    const myEpoch = syncEpoch;
    if (debounceTimer) W.clearTimeout(debounceTimer);
    debounceTimer = W.setTimeout(() => {
      debounceTimer = 0;
      if (myEpoch !== syncEpoch || isGenerating() || destroyed) return;
      run(async () => {
        if (myEpoch !== syncEpoch || isGenerating() || destroyed) return;
        status.note = noteOf(await sync({ expectedEpoch: myEpoch }));
        renderPanel();
      });
    }, delay);
  }

  // ST 1.19 优先监听 GENERATION_AFTER_COMMANDS（斜杠命令中止不再误触），旧宿主回退 GENERATION_STARTED
  const tvEvents = window.tavern_events || W.tavern_events || {};
  const genStartKey = tvEvents.GENERATION_AFTER_COMMANDS ? 'GENERATION_AFTER_COMMANDS' : 'GENERATION_STARTED';
  on(genStartKey, async (type, _opts, dryRun) => {
    if (dryRun || type === 'quiet') return;
    syncEpoch += 1;
    const myEpoch = syncEpoch;
    const skipTail = SKIP_TAIL.has(String(type || ''));
    let timer = 0;
    await Promise.race([
      run(async () => {
        status.note = noteOf(await sync({ skipTail, expectedEpoch: myEpoch }));
      }),
      new Promise((resolve) => {
        timer = W.setTimeout(resolve, START_WAIT);
      }),
    ]);
    if (timer) W.clearTimeout(timer);
  });

  // ST 原生 WORLDINFO_ENTRIES_LOADED 本轮内存临时筛选通道（仅在开启“零写盘内存临时筛选”时生效，全程 0 写盘）
  on('WORLDINFO_ENTRIES_LOADED', (lores) => {
    if (destroyed || !lores || typeof lores !== 'object') return;
    const s = settings();
    if (!s.memMode) return;
    try {
      const bookName = status.book || boundPrimaryName();
      const { stat, story, userMsg } = latest(false);
      const plan = R.planWindow(ACT_INDEX, stat, story, s.n);
      const vol = R.effectiveVol(stat, plan);
      const branchName = R.normBranch(vol, (stat && stat.时空 && stat.时空.正典分支) || (plan && plan.分支));
      const allLoreEntries = [];
      for (const bk of ['characterLore', 'globalLore', 'chatLore', 'personaLore']) {
        const arr = lores[bk];
        if (!Array.isArray(arr)) continue;
        for (const e of arr) {
          if (!e || typeof e !== 'object') continue;
          if (bookName && e.world && e.world !== bookName) continue;
          allLoreEntries.push({
            uid: e.uid,
            name: String(e.comment ?? e.name ?? ''),
            comment: String(e.comment ?? e.name ?? ''),
            enabled: !e.disable,
            content: String(e.content ?? ''),
            strategy: { type: e.constant ? 'constant' : 'selective', keys: Array.isArray(e.key) ? e.key : [] },
            key: Array.isArray(e.key) ? e.key : [],
            constant: Boolean(e.constant),
          });
        }
      }
      if (!allLoreEntries.length) return;
      const excl = getExcludedSet(bookName);
      const place = R.extractPlaceContext(stat);
      const rec = openingRecord();
      const core = R.chatCore(rec, stat);
      const gf = R.chatGf(rec, stat);
      const changes = []
        .concat(s.auto && plan ? R.windowPlan(ACT_INDEX, allLoreEntries, plan, excl).改动 : [])
        .concat(vol ? R.personPlan(allLoreEntries, vol, branchName, excl).改动 : [])
        .concat(vol ? R.worldPlan(allLoreEntries, vol, branchName, place, excl).改动 : [])
        .concat(vol ? R.secretLorePlan(allLoreEntries, stat, vol, userMsg, excl).改动 : [])
        .concat(R.corePlan(allLoreEntries, core, excl).改动)
        .concat(R.gfPlan(allLoreEntries, gf, excl).改动);
      status.memFilteredCount = R.applyRuntimeMemoryFilter(lores, bookName, changes);
    } catch (e) {
      console.warn(`[${NAME}] 内存临时筛选异常`, e);
    }
  });

  const onGenDone = () => {
    scheduleSync(200);
  };
  on('GENERATION_ENDED', onGenDone);
  on('GENERATION_STOPPED', onGenDone);
  on('MESSAGE_RECEIVED', () => {
    if (!isGenerating()) scheduleSync(220);
  });
  on('MESSAGE_SWIPED', () => {
    if (!isGenerating()) scheduleSync(120);
  });
  on('MESSAGE_EDITED', () => {
    if (!isGenerating()) scheduleSync(160);
  });
  on('MESSAGE_UPDATED', () => {
    if (!isGenerating()) scheduleSync(180);
  });
  on('MESSAGE_DELETED', () => {
    if (!isGenerating()) scheduleSync(120);
  });
  on('CHAT_CHANGED', () => {
    lastAnchor = null;
    syncEpoch += 1;
    run(async () => {
      await healClobberedZeroOnBoot();
      status.note = noteOf(await sync({ expectedEpoch: syncEpoch }));
      renderPanel();
    });
  });

  const mvuEv = (W.Mvu && W.Mvu.events && W.Mvu.events.VARIABLE_UPDATE_ENDED) || 'mag_variable_update_ended';
  listen(mvuEv, () => {
    scheduleSync(120);
  });

  const getBtnEv = api('getButtonEvent');
  if (getBtnEv) {
    listen(getBtnEv(BUTTON), () => togglePanel());
  }

  const onExtChanged = () => scheduleSync(100);
  W.addEventListener('lz-ext-registry-changed', onExtChanged);
  stops.push(() => W.removeEventListener('lz-ext-registry-changed', onExtChanged));

  const hostApi = {
    name: NAME,
    rules: R,
    index: ACT_INDEX,
    status,
    sync: (opts) => run(() => sync(opts)),
    inspect: (skipTail) => run(() => inspect(skipTail)),
    open: openPanel,
    toggle: togglePanel,
    close: () => closePanel(),
    destroy() {
      if (destroyed) return;
      destroyed = true;
      syncEpoch += 1;
      if (debounceTimer) W.clearTimeout(debounceTimer);
      while (stops.length) {
        try {
          stops.pop()();
        } catch (_) {}
      }
      try {
        if (layer) layer.remove();
      } catch (_) {}
      try {
        if (styleNode) styleNode.remove();
      } catch (_) {}
      if (W[GLOBAL] === hostApi) delete W[GLOBAL];
    },
  };

  W[GLOBAL] = hostApi;
  window.addEventListener('pagehide', () => hostApi.destroy(), { once: true });
  run(async () => {
    await healClobberedZeroOnBoot();
    status.note = noteOf(await sync({ expectedEpoch: syncEpoch }));
  });
})();

// 龙族远程正文结束
