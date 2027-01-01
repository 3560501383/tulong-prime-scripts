// 龙族远程正文 floor.js 2.14.0
// Upstream: https://github.com/1798547983tt/longzu-prime-scripts (2.0.0) | Adapted for 没钱上大学的我只能去屠龙了
// 龙族楼层 2.0.0 · 由 变量系统/源码/构建楼层.cjs 自动生成，外观与解析单源取自 样稿/正文样稿.html。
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
/* 龙族Prime · 双轨主题沙盒与零频闪样式编译器（状态栏主题 bar-theme / 正文画卷主题 prose-theme）
 * 同时供 龙族ZOD / 龙族状态栏 / 龙族楼层 / 创意工坊服务端与前端 共用（纯函数 + 可选浏览器注册表挂载）。
 * 安全红线（ADR-0009）：
 *   1. 主题 ID 严格匹配 ^[a-z0-9][a-z0-9_-]{1,31}$，禁覆写内置保留 ID（dark/light/ivory/minimal/prism）；
 *   2. 语义令牌仅放行白名单 CSS 变量（--lz-* / --lzp-*），拦截 expression()、javascript:、@import、</style> 与非白名单外链 url()；
 *   3. scopedCss 逐块解析并强制作用域化到 #lz-root[data-theme="<id>"] 或 [data-lzp-theme="<id>"]，彻底阻断逃逸选择器；
 *   4. 正文主题自动编译 html:not([data-lzp-bg="native"])[data-lzp-root="<id>"] 第 0 毫秒预着色与 .lz-upd / .lz-verdict 区外卡片联动规则，流式零频闪。
 */
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory();
  else {
    const api = factory();
    if (root) root.LZThemeSandbox = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const THEME_ID_RE = /^[a-z0-9][a-z0-9_-]{1,31}$/;
  const RESERVED_BAR_IDS = new Set(['dark', 'light', 'auto', 'default', 'native']);
  const RESERVED_PROSE_IDS = new Set(['ivory', 'minimal', 'prism', 'auto', 'default', 'native']);
  const THEME_STORE_KEY = 'lz-workshop-themes:v1';

  const BAR_TOKENS = new Set([
    '--lz-canvas', '--lz-topbar-bg', '--lz-topbar-line', '--lz-side-bg', '--lz-bottom-bg',
    '--lz-dock-bg', '--lz-dock-top', '--lz-dock-bot', '--lz-dock-div',
    '--lz-glass', '--lz-glass-strong', '--lz-slip-bg', '--lz-ctrl-bg', '--lz-stamp-bg',
    '--lz-track-bg', '--lz-avatar-bg', '--lz-face-bg', '--lz-crest-ring',
    '--lz-black', '--lz-accent-bar', '--lz-dark-btn', '--lz-dark-btn-fg',
    '--lz-frame', '--lz-line', '--lz-line-mid',
    '--lz-ink', '--lz-ink-2', '--lz-muted', '--lz-tab-idle', '--lz-tab-div',
    '--lz-orange', '--lz-coral', '--lz-crimson', '--lz-gold', '--lz-ochre-fg',
    '--lz-jade', '--lz-jade-fg', '--lz-purple-fg', '--lz-slate',
    '--lz-wp-alpha', '--lz-char-alpha', '--lz-font',
    '--lz-serif', '--lz-sans', '--lz-display', '--lz-script',
  ]);

  const PROSE_TOKENS = new Set([
    '--lzp-sheet', '--lzp-sheet-edge', '--lzp-sheet-shadow',
    '--lzp-bg', '--lzp-bg2',
    '--lzp-ink', '--lzp-ink2', '--lzp-ink3',
    '--lzp-on', '--lzp-on2', '--lzp-on-line',
    '--lzp-line', '--lzp-line2',
    '--lzp-acc', '--lzp-acc-ink', '--lzp-gold',
    '--lzp-ring-edge', '--lzp-speech-bar', '--lzp-speech-ul',
    '--lzp-card-bg', '--lzp-card-edge', '--lzp-lead-ink',
    '--lzp-ctrl-bg', '--lzp-ctrl-pop', '--lzp-spec',
    '--lzp-serif', '--lzp-sans', '--lzp-kai', '--lzp-mono', '--lzp-title', '--lzp-num', '--lzp-body-font',
  ]);

  const PROSE_LIGHT_DEFAULTS = Object.freeze({
    '--lzp-sheet': '#F4EFE4',
    '--lzp-sheet-edge': 'rgba(184,151,98,.38)',
    '--lzp-sheet-shadow': '0 8px 26px rgba(46,36,22,.08)',
    '--lzp-bg': '#F9F5EB',
    '--lzp-bg2': '#EFE8D8',
    '--lzp-ink': '#201B16',
    '--lzp-ink2': '#5E5548',
    '--lzp-ink3': '#8B806E',
    '--lzp-on': '#201B16',
    '--lzp-on2': '#62584A',
    '--lzp-on-line': 'rgba(184,151,98,.36)',
    '--lzp-line': 'rgba(184,151,98,.34)',
    '--lzp-line2': '#B89558',
    '--lzp-acc': '#C66E4B',
    '--lzp-acc-ink': '#FCF9F2',
    '--lzp-gold': '#B89352',
    '--lzp-ring-edge': 'rgba(160,126,72,.58)',
    '--lzp-speech-bar': 'rgba(184,151,98,.75)',
    '--lzp-speech-ul': 'rgba(198,110,75,.72)',
    '--lzp-card-bg': 'rgba(252,248,239,.72)',
    '--lzp-card-edge': 'rgba(184,151,98,.34)',
    '--lzp-lead-ink': '#1A1510',
    '--lzp-ctrl-bg': 'rgba(249,245,235,.92)',
    '--lzp-ctrl-pop': '#FCF9F2',
  });

  const PROSE_DARK_DEFAULTS = Object.freeze({
    '--lzp-sheet': '#0B0E14',
    '--lzp-sheet-edge': 'rgba(255,255,255,.12)',
    '--lzp-sheet-shadow': '0 14px 40px rgba(0,0,0,.55)',
    '--lzp-bg': '#111622',
    '--lzp-bg2': '#181F2F',
    '--lzp-ink': '#ECEEF4',
    '--lzp-ink2': '#A2ABC0',
    '--lzp-ink3': '#727C92',
    '--lzp-on': '#ECEEF4',
    '--lzp-on2': '#A2ABC0',
    '--lzp-on-line': 'rgba(255,255,255,.18)',
    '--lzp-line': 'rgba(255,255,255,.13)',
    '--lzp-line2': 'rgba(255,255,255,.32)',
    '--lzp-acc': '#78C6FF',
    '--lzp-acc-ink': '#08101A',
    '--lzp-gold': '#E7C36A',
    '--lzp-ring-edge': 'rgba(255,255,255,.35)',
    '--lzp-speech-bar': 'rgba(255,255,255,.38)',
    '--lzp-speech-ul': 'linear-gradient(90deg,#DF6982,#8B78E8,#5CC8FF)',
    '--lzp-card-bg': 'rgba(22,28,42,.74)',
    '--lzp-card-edge': 'rgba(255,255,255,.14)',
    '--lzp-lead-ink': '#F7F9FD',
    '--lzp-ctrl-bg': 'rgba(20,26,38,.88)',
    '--lzp-ctrl-pop': '#141A26',
  });

  class ThemeError extends Error {}

  const isObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
  const oneLine = (v, max = 80) =>
    String(v ?? '')
      .replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, max);

  function sanitizeSvg(raw) {
    const s = typeof raw === 'string' ? raw.trim() : '';
    if (!s) return '';
    if (s.length > 120000) throw new ThemeError('纹章 SVG 体积过大（上限 120KB）');
    return s
      .replace(/<script[\s\S]*?<\/script>/giu, '')
      .replace(/<foreignObject[\s\S]*?<\/foreignObject>/giu, '')
      .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/giu, '')
      .replace(/(?:javascript|vbscript|data:text\/html)\s*:/giu, '');
  }

  function isSafeAssetUrl(u) {
    const s = String(u || '').trim();
    if (!s) return true;
    if (/^WP-(?:0[1-9]|1[0-5])$/.test(s)) return true;
    if (/^\/(?:user\/images|media|assets)\/[A-Za-z0-9._/%-]+$/.test(s) && !s.includes('..')) return true;
    if (/^data:image\/(?:png|jpeg|jpg|webp|gif|svg\+xml);base64,[A-Za-z0-9+/=]+$/i.test(s)) return !(/<script|onload|onerror|javascript:/i.test(s));
    if (/^data:image\/svg\+xml,(?:%[0-9A-Fa-f]{2}|[A-Za-z0-9._~:/?#[\]@!$&'()*+,;=-])+$/.test(s)) {
      const dec = decodeURIComponent(s);
      return !(/<script|\son[a-z]+\s*=|javascript:|<foreignObject/i.test(dec));
    }
    if (/^https:\/\/(?:raw\.githubusercontent\.com|(?:cdn|testingcf|fastly)\.jsdelivr\.net)\/1798547983tt\//.test(s)) return true;
    return false;
  }

  function sanitizeCssValue(rawVal, propName) {
    const s = String(rawVal ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim();
    if (!s) return '';
    if (s.length > 4000) throw new ThemeError(`样式属性 ${propName || ''} 值过长`);
    if (/<\/?style|expression\s*\(|javascript\s*:|vbscript\s*:|-moz-binding|behavior\s*:|@import\b|@charset\b/i.test(s)) {
      throw new ThemeError(`样式属性 ${propName || ''} 含有被禁止的危险语法`);
    }
    // 先校验并剥离已通过白名单检查的 url(...)，避免合法 data:image/...;base64,... 中的分号触发误拦
    const urlRe = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^)\s'"]+))\s*\)/gi;
    const stripped = s.replace(urlRe, (full, q1, q2, q3) => {
      const inner = q1 ?? q2 ?? q3 ?? '';
      if (!isSafeAssetUrl(inner)) {
        throw new ThemeError(`样式属性 ${propName || ''} 中的 url(${inner.slice(0, 60)}) 不在安全图源白名单内`);
      }
      return 'url()';
    });
    if (/url\s*\(/i.test(stripped.replace(/url\(\)/gi, ''))) {
      throw new ThemeError(`样式属性 ${propName || ''} 含有格式非法的 url()`);
    }
    if (/[{};]/.test(stripped)) {
      throw new ThemeError(`令牌 ${propName || ''} 的值不能包含分号或花括号`);
    }
    return s;
  }

  function sanitizeTokens(rawTokens, whitelist, label) {
    if (rawTokens == null) return {};
    if (!isObj(rawTokens)) throw new ThemeError(`${label} 的 tokens 必须是键值对象`);
    const out = {};
    for (const [rawKey, rawVal] of Object.entries(rawTokens)) {
      if (rawVal == null || String(rawVal).trim() === '') continue;
      const key = rawKey.startsWith('--') ? rawKey.trim() : '--' + rawKey.trim();
      if (!whitelist.has(key)) {
        throw new ThemeError(`${label} 不支持自定义令牌「${key}」（请使用文档列出的官方主题变量）`);
      }
      out[key] = sanitizeCssValue(rawVal, key);
    }
    return out;
  }

  function stripCssComments(css) {
    return String(css || '').replace(/\/\*[\s\S]*?\*\//g, '');
  }

  function splitTopLevelCssBlocks(css) {
    const s = stripCssComments(css);
    const blocks = [];
    let i = 0;
    const skipStr = (pos) => {
      const q = s[pos];
      let k = pos + 1;
      while (k < s.length) {
        if (s[k] === '\\') k += 2;
        else if (s[k] === q) return k + 1;
        else k += 1;
      }
      throw new ThemeError('scopedCss 存在未闭合的引号字符串');
    };
    while (i < s.length) {
      while (i < s.length && /\s/.test(s[i])) i += 1;
      if (i >= s.length) break;
      const headStart = i;
      let paren = 0;
      while (i < s.length) {
        const ch = s[i];
        if (ch === '"' || ch === "'") { i = skipStr(i); continue; }
        if (ch === '(') paren += 1;
        else if (ch === ')') paren = Math.max(0, paren - 1);
        else if (ch === '{' && paren === 0) break;
        else if (ch === ';' && paren === 0) {
          const stmt = s.slice(headStart, i + 1).trim();
          throw new ThemeError(`scopedCss 不允许顶层语句「${stmt.slice(0, 48)}」（严禁 @import 等指令）`);
        }
        i += 1;
      }
      if (i >= s.length || s[i] !== '{') throw new ThemeError('scopedCss 花括号未配对闭合');
      const head = s.slice(headStart, i).trim();
      const bodyStart = i + 1;
      let depth = 1;
      i += 1;
      while (i < s.length && depth > 0) {
        const ch = s[i];
        if (ch === '"' || ch === "'") { i = skipStr(i); continue; }
        if (ch === '{') depth += 1;
        else if (ch === '}') depth -= 1;
        i += 1;
      }
      if (depth !== 0) throw new ThemeError('scopedCss 花括号未配对闭合');
      const body = s.slice(bodyStart, i - 1).trim();
      blocks.push({ head, body });
    }
    return blocks;
  }

  function sanitizeDeclarations(declText) {
    const parts = [];
    let cur = '';
    let paren = 0;
    let quote = '';
    for (let i = 0; i < declText.length; i += 1) {
      const ch = declText[i];
      if (quote) {
        cur += ch;
        if (ch === '\\' && i + 1 < declText.length) { cur += declText[++i]; continue; }
        if (ch === quote) quote = '';
        continue;
      }
      if (ch === '"' || ch === "'") { quote = ch; cur += ch; continue; }
      if (ch === '(') paren += 1;
      else if (ch === ')') paren = Math.max(0, paren - 1);
      if (ch === ';' && paren === 0) {
        if (cur.trim()) parts.push(cur.trim());
        cur = '';
      } else cur += ch;
    }
    if (cur.trim()) parts.push(cur.trim());

    const out = [];
    for (const item of parts) {
      const colon = item.indexOf(':');
      if (colon <= 0) throw new ThemeError(`scopedCss 声明格式有误：「${item.slice(0, 48)}」`);
      const prop = item.slice(0, colon).trim();
      const val = item.slice(colon + 1).trim();
      if (!/^(?:--[a-zA-Z0-9_-]+|[a-zA-Z-]+)$/.test(prop)) {
        throw new ThemeError(`scopedCss 属性名不合法：「${prop}」`);
      }
      if (/^(?:behavior|-moz-binding)$/i.test(prop)) {
        throw new ThemeError(`scopedCss 禁止使用属性「${prop}」`);
      }
      const cleanVal = sanitizeCssValue(val, prop);
      if (/position\s*:\s*fixed/i.test(`${prop}:${cleanVal}`)) {
        throw new ThemeError('scopedCss 禁止使用 position: fixed 遮挡全局酒馆界面');
      }
      out.push(`${prop}:${cleanVal}`);
    }
    return out.join(';');
  }

  function scopeSelectorList(rawHead, scopeSel) {
    const list = [];
    let cur = '';
    let paren = 0;
    let bracket = 0;
    for (let i = 0; i < rawHead.length; i += 1) {
      const ch = rawHead[i];
      if (ch === '(') paren += 1;
      else if (ch === ')') paren = Math.max(0, paren - 1);
      else if (ch === '[') bracket += 1;
      else if (ch === ']') bracket = Math.max(0, bracket - 1);
      if (ch === ',' && paren === 0 && bracket === 0) {
        if (cur.trim()) list.push(cur.trim());
        cur = '';
      } else cur += ch;
    }
    if (cur.trim()) list.push(cur.trim());
    if (!list.length) throw new ThemeError('scopedCss 选择器不能为空');

    return list.map((sel) => {
      if (/<\/?style|@import/i.test(sel)) throw new ThemeError(`非法选择器：「${sel}」`);
      let s = sel.replace(/\s+/g, ' ').trim();
      if (s === ':root' || s === ':scope' || s === '&') return scopeSel;
      if (s.startsWith('&')) return scopeSel + s.slice(1);
      if (s.startsWith(':root')) return scopeSel + s.slice(5);
      if (s.startsWith(scopeSel)) {
        const rest = s.slice(scopeSel.length);
        if (!rest || /^[\s>+~.:[:]/.test(rest)) return s;
      }
      if (/^(?:html|body|:host|#chat|#sheld|#form_sheld)\b/i.test(s)) {
        throw new ThemeError(`scopedCss 选择器「${s}」试图越出主题容器作用域`);
      }
      return `${scopeSel} ${s}`;
    }).join(',');
  }

  function sanitizeScopedCss(rawCss, scopeSel, themeId) {
    const txt = String(rawCss ?? '').trim();
    if (!txt) return '';
    if (txt.length > 64000) throw new ThemeError('scopedCss 长度超过 64KB 上限');
    if (/<\/?style/i.test(txt)) throw new ThemeError('scopedCss 严禁包含 <style> 标签');
    const blocks = splitTopLevelCssBlocks(txt);
    const compiled = [];
    for (const b of blocks) {
      if (b.head.startsWith('@')) {
        if (/^@(?:media|container|supports)\b/i.test(b.head)) {
          if (/[;{}]/.test(b.head)) throw new ThemeError(`非法条件规则头：「${b.head}」`);
          const inner = sanitizeScopedCss(b.body, scopeSel, themeId);
          if (inner) compiled.push(`${b.head}{${inner}}`);
        } else if (/^@(?:-webkit-)?keyframes\s+([a-zA-Z0-9_-]+)$/i.test(b.head)) {
          const kfFrames = splitTopLevelCssBlocks(b.body).map((fb) => {
            if (!/^(?:from|to|\d+(?:\.\d+)?%(?:\s*,\s*\d+(?:\.\d+)?%)*)$/i.test(fb.head)) {
              throw new ThemeError(`@keyframes 帧选择器非法：「${fb.head}」`);
            }
            return `${fb.head}{${sanitizeDeclarations(fb.body)}}`;
          });
          compiled.push(`${b.head}{${kfFrames.join('')}}`);
        } else {
          throw new ThemeError(`scopedCss 不允许使用「${b.head.split(/\s+/)[0]}」规则`);
        }
      } else {
        const scopedHead = scopeSelectorList(b.head, scopeSel);
        const decls = sanitizeDeclarations(b.body);
        if (decls) compiled.push(`${scopedHead}{${decls}}`);
      }
    }
    return compiled.join('\n');
  }

  function normalizeBarTheme(raw) {
    if (!isObj(raw)) throw new ThemeError('状态栏主题定义必须是对象');
    const id = String(raw.id ?? '').trim().toLowerCase();
    if (!THEME_ID_RE.test(id)) {
      throw new ThemeError(`状态栏主题 id「${raw.id ?? ''}」不合法（须为 2～32 位小写字母、数字、连字符或下划线，且以字母或数字开头）`);
    }
    if (RESERVED_BAR_IDS.has(id)) {
      throw new ThemeError(`状态栏主题 id「${id}」为系统内置保留名，请换一个 id`);
    }
    const name = oneLine(raw.name ?? raw.名称, 24);
    if (!name) throw new ThemeError(`状态栏主题「${id}」缺少名称（name）`);
    const polarity = raw.polarity === 'light' ? 'light' : 'dark';
    // 主题说明文本不设人工短字数截断（仅以协议级上限兜底）
    const desc = String(raw.desc ?? raw.说明 ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim();
    const tokens = sanitizeTokens(raw.tokens, BAR_TOKENS, `状态栏主题「${name}」`);
    const swatch = sanitizeCssValue(
      raw.swatch || tokens['--lz-coral'] || tokens['--lz-accent-bar'] || tokens['--lz-canvas'] || (polarity === 'dark' ? '#161C2A' : '#F1F0F0'),
      'swatch',
    );
    const wallpaper = raw.wallpaper ? String(raw.wallpaper).trim() : '';
    if (wallpaper && !isSafeAssetUrl(wallpaper)) {
      throw new ThemeError(`状态栏主题「${name}」的默认壁纸地址不在安全图源白名单内`);
    }
    const crestSvg = sanitizeSvg(raw.crestSvg);
    const scopeSel = `#lz-root[data-theme="${id}"]`;
    const scopedCss = sanitizeScopedCss(raw.scopedCss, scopeSel, id);

    const tokenLines = [`color-scheme:${polarity}`];
    for (const [k, v] of Object.entries(tokens)) tokenLines.push(`${k}:${v}`);
    const rules = [`${scopeSel}{${tokenLines.join(';')}}`];
    if (tokens['--lz-glass'] || tokens['--lz-glass-strong']) {
      const g = tokens['--lz-glass'] ? `--lz-glass:${tokens['--lz-glass']};` : '';
      const gs = tokens['--lz-glass-strong'] ? `--lz-glass-strong:${tokens['--lz-glass-strong']};` : '';
      rules.push(`${scopeSel}[data-bg=vivid],${scopeSel}[data-bg=soft],${scopeSel}[data-bg=minimal]{${g}${gs}}`);
    }
    if (scopedCss) rules.push(scopedCss);

    return {
      target: 'bar',
      id,
      name,
      polarity,
      swatch,
      desc,
      wallpaper,
      crestSvg,
      tokens,
      scopedCss,
      cssText: rules.join('\n'),
    };
  }

  function normalizeProseTheme(raw) {
    if (!isObj(raw)) throw new ThemeError('正文主题定义必须是对象');
    const id = String(raw.id ?? '').trim().toLowerCase();
    if (!THEME_ID_RE.test(id)) {
      throw new ThemeError(`正文主题 id「${raw.id ?? ''}」不合法（须为 2～32 位小写字母、数字、连字符或下划线，且以字母或数字开头）`);
    }
    if (RESERVED_PROSE_IDS.has(id)) {
      throw new ThemeError(`正文主题 id「${id}」为系统内置保留名，请换一个 id`);
    }
    const name = oneLine(raw.name ?? raw.名称, 24);
    if (!name) throw new ThemeError(`正文主题「${id}」缺少名称（name）`);
    const polarity = raw.polarity === 'dark' ? 'dark' : 'light';
    const desc = String(raw.desc ?? raw.说明 ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim();
    const tokens = sanitizeTokens(raw.tokens, PROSE_TOKENS, `正文主题「${name}」`);
    const baseDefaults = polarity === 'dark' ? PROSE_DARK_DEFAULTS : PROSE_LIGHT_DEFAULTS;
    const merged = { ...baseDefaults, ...tokens };
    const swatch = sanitizeCssValue(raw.swatch || merged['--lzp-sheet'] || (polarity === 'dark' ? '#161E30' : '#EFE5CE'), 'swatch');

    const rawLayout = isObj(raw.layout) ? raw.layout : {};
    const radius = rawLayout.radius != null ? sanitizeCssValue(rawLayout.radius, 'layout.radius') : '6px';
    const dialogueFrame = ['editorial', 'card', 'minimal-line'].includes(rawLayout.dialogueFrame) ? rawLayout.dialogueFrame : 'editorial';
    const dropCap = rawLayout.dropCap !== false;
    const grainNum = Number(rawLayout.grainOpacity);
    const grainOpacity = Number.isFinite(grainNum) ? Math.min(0.18, Math.max(0, grainNum)) : (polarity === 'light' ? 0.03 : 0);
    const layout = { radius, dialogueFrame, dropCap, grainOpacity };

    const ornamentSvg = sanitizeSvg(raw.ornamentSvg);
    const scopeSel = `[data-lzp-theme="${id}"]`;
    const scopedCss = sanitizeScopedCss(raw.scopedCss, scopeSel, id);

    const tokenDecls = [`color-scheme:${polarity}`, `border-radius:${radius}`];
    for (const [k, v] of Object.entries(merged)) tokenDecls.push(`${k}:${v}`);

    const sheet = merged['--lzp-sheet'];
    const ink = merged['--lzp-ink'];
    const edge = merged['--lzp-sheet-edge'];
    const shadow = merged['--lzp-sheet-shadow'];
    const bg = merged['--lzp-bg'];
    const line = merged['--lzp-line'];
    const acc = merged['--lzp-acc'];

    const rules = [
      `${scopeSel}:not(html){${tokenDecls.join(';')}}`,
      // 流式第 0 毫秒预着色规则：杜绝刚插入裸 [data-lz-content] 尚未经 JS 水合时出现黑底白底闪烁
      `html:not([data-lzp-bg="native"])[data-lzp-root="${id}"] :is(.mes_text,.TH-streaming) [data-lz-content]:not([data-lzp-theme]){box-sizing:border-box;margin:.35em 0 .6em;padding:28px 26px 26px;border-radius:${radius};background:${sheet};color:${ink};border:1px solid ${edge};box-shadow:${shadow}}`,
      // 区外折叠卡（变量更新 / 2d10 交锋裁决）自动与当前正文主题和谐联动
      `html:not([data-lzp-bg="native"])[data-lzp-root="${id}"] :is(.mes_text,.TH-streaming) .lz-upd{background:${bg};color:${ink};border-color:${line};border-left-color:${acc};border-radius:${radius}}`,
      `html:not([data-lzp-bg="native"])[data-lzp-root="${id}"] :is(.mes_text,.TH-streaming) .lz-upd-b{border-top-color:${line}}`,
      `html:not([data-lzp-bg="native"])[data-lzp-root="${id}"] :is(.mes_text,.TH-streaming) .lz-verdict{background:${bg};color:${ink};border-color:${line};border-left-color:${acc};border-radius:${radius}}`,
      `html:not([data-lzp-bg="native"])[data-lzp-root="${id}"] :is(.mes_text,.TH-streaming) .lz-verdict-b{border-top-color:${line}}`,
    ];
    if (polarity === 'dark') {
      rules.push(`${scopeSel} .lzp-ctrl-pop{color-scheme:dark}`);
      rules.push(`${scopeSel} .lzp-face{padding:3px;border-radius:3px;background:${merged['--lzp-bg2']};box-shadow:0 0 0 1px ${line}}`);
    } else {
      rules.push(`${scopeSel} .lzp-face{padding:3px;border-radius:2px;background:${bg};box-shadow:0 0 0 1px ${line},inset 0 0 0 1px ${line}}`);
    }
    if (grainOpacity > 0) {
      rules.push(`${scopeSel}::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:0;background-image:var(--lzp-grain);opacity:${grainOpacity}}`);
    }
    if (!dropCap) {
      rules.push(`${scopeSel} .lzp-flow > p.lzp-lead::first-letter{font-size:1em;font-weight:400;padding-right:0}`);
    }
    if (dialogueFrame === 'card') {
      rules.push(`${scopeSel} .lzp-bubble{padding:8px 14px 10px 14px;background:${merged['--lzp-card-bg']};border:1px solid ${merged['--lzp-card-edge']};border-radius:4px}`);
    } else if (dialogueFrame === 'minimal-line') {
      rules.push(`${scopeSel} .lzp-bubble{padding:6px 4px 8px 12px;border-top:1px dashed ${line}}`);
    }
    if (scopedCss) rules.push(scopedCss);

    return {
      target: 'prose',
      id,
      name,
      polarity,
      swatch,
      desc,
      layout,
      ornamentSvg,
      tokens,
      scopedCss,
      cssText: rules.join('\n'),
    };
  }

  function normalizeThemePack(raw) {
    if (!isObj(raw)) throw new ThemeError('工坊主题包格式不正确');
    const target = raw.target === 'bar' || raw.target === 'bar-theme' || raw.适用 === '状态栏'
      ? 'bar'
      : raw.target === 'prose' || raw.target === 'prose-theme' || raw.适用 === '正文'
        ? 'prose'
        : '';
    if (!target) throw new ThemeError('工坊主题包必须指明 target 为 "bar"（状态栏主题）或 "prose"（正文主题）');
    return target === 'bar' ? normalizeBarTheme(raw) : normalizeProseTheme(raw);
  }

  function installThemeRegistry(W) {
    if (!W || typeof W !== 'object') return null;
    if (W.__LZ_THEMES__ && typeof W.__LZ_THEMES__.register === 'function') return W.__LZ_THEMES__;

    const D = W.document || null;
    const MapCtor = W.Map || Map;
    const barMap = new MapCtor();
    const proseMap = new MapCtor();

    function syncStyleSheet() {
      if (!D || !D.head) return;
      let styleEl = D.getElementById ? D.getElementById('lz-custom-themes-style') : null;
      const chunks = [];
      for (const t of barMap.values()) chunks.push(`/* bar:${t.id} */\n${t.cssText}`);
      for (const t of proseMap.values()) chunks.push(`/* prose:${t.id} */\n${t.cssText}`);
      if (!chunks.length) {
        if (styleEl && typeof styleEl.remove === 'function') styleEl.remove();
        return;
      }
      if (!styleEl && typeof D.createElement === 'function') {
        styleEl = D.createElement('style');
        styleEl.id = 'lz-custom-themes-style';
        if (typeof D.head.append === 'function') D.head.append(styleEl);
        else if (typeof D.head.appendChild === 'function') D.head.appendChild(styleEl);
      }
      if (styleEl) styleEl.textContent = chunks.join('\n\n');
    }

    function persistSaved() {
      try {
        if (!W.localStorage) return;
        const saved = { bar: [], prose: [] };
        for (const t of barMap.values()) if (t._persisted) saved.bar.push(t._raw);
        for (const t of proseMap.values()) if (t._persisted) saved.prose.push(t._raw);
        W.localStorage.setItem(THEME_STORE_KEY, JSON.stringify(saved));
      } catch (_) { /* ignore */ }
    }

    function emitChange(detail) {
      try {
        const CEv = W.CustomEvent || (typeof CustomEvent === 'function' ? CustomEvent : null);
        if (CEv && typeof W.dispatchEvent === 'function') {
          W.dispatchEvent(new CEv('lz-theme-registry-changed', { detail }));
          W.dispatchEvent(new CEv('lz-ext-changed', { detail }));
        }
      } catch (_) { /* ignore */ }
    }

    function register(targetOrRaw, maybeRaw, opts = {}) {
      let raw = maybeRaw;
      let target = targetOrRaw;
      if (isObj(targetOrRaw)) {
        raw = targetOrRaw;
        target = raw.target;
        opts = isObj(maybeRaw) ? maybeRaw : {};
      }
      const norm = target === 'bar' || target === 'bar-theme'
        ? normalizeBarTheme(raw)
        : target === 'prose' || target === 'prose-theme'
          ? normalizeProseTheme(raw)
          : normalizeThemePack(raw);
      const rec = { ...norm, _persisted: !!opts.persist, _raw: JSON.parse(JSON.stringify(raw)), source: opts.source || 'script' };
      const map = norm.target === 'bar' ? barMap : proseMap;
      map.set(norm.id, rec);
      syncStyleSheet();
      if (opts.persist) persistSaved();
      if (!opts.silent) emitChange({ kind: norm.target + '-theme', id: norm.id, action: 'register' });
      return () => unregister(norm.target, norm.id);
    }

    function unregister(target, id, opts = {}) {
      const t = target === 'bar' || target === 'bar-theme' ? 'bar' : 'prose';
      const map = t === 'bar' ? barMap : proseMap;
      const hit = map.get(id);
      if (!hit) return false;
      map.delete(id);
      syncStyleSheet();
      if (hit._persisted || opts.persist) persistSaved();
      if (!opts.silent) emitChange({ kind: t + '-theme', id, action: 'unregister' });
      return true;
    }

    // 启动瞬间立即从 localStorage 水合已安装的工坊主题，保证首帧流式零频闪预着色就绪
    try {
      const rawSaved = W.localStorage && W.localStorage.getItem(THEME_STORE_KEY);
      if (rawSaved) {
        const parsed = JSON.parse(rawSaved);
        for (const item of Array.isArray(parsed?.bar) ? parsed.bar : []) {
          try { register('bar', item, { persist: false, silent: true, source: 'workshop' }); barMap.get(String(item.id).toLowerCase())._persisted = true; } catch (_) {}
        }
        for (const item of Array.isArray(parsed?.prose) ? parsed.prose : []) {
          try { register('prose', item, { persist: false, silent: true, source: 'workshop' }); proseMap.get(String(item.id).toLowerCase())._persisted = true; } catch (_) {}
        }
      }
    } catch (_) { /* ignore */ }

    const registry = {
      bar: barMap,
      prose: proseMap,
      register,
      registerBar: (def, opts) => register('bar', def, opts),
      registerProse: (def, opts) => register('prose', def, opts),
      unregister,
      listBar: () => [...barMap.values()],
      listProse: () => [...proseMap.values()],
      getBar: (id) => barMap.get(id) || null,
      getProse: (id) => proseMap.get(id) || null,
      syncStyleSheet,
    };
    W.__LZ_THEMES__ = registry;
    return registry;
  }

  return {
    THEME_ID_RE,
    RESERVED_BAR_IDS,
    RESERVED_PROSE_IDS,
    THEME_STORE_KEY,
    BAR_TOKENS,
    PROSE_TOKENS,
    ThemeError,
    sanitizeSvg,
    isSafeAssetUrl,
    sanitizeCssValue,
    sanitizeScopedCss,
    normalizeBarTheme,
    normalizeProseTheme,
    normalizeThemePack,
    installThemeRegistry,
  };
});

const PROSE_CSS = "/* ═══════════════ 龙族正文画卷：象牙暖白 / 极简白 / 光学棱镜（与状态栏彻底解耦；前缀 lzp-） ═══════════════ */\n[data-lzp-theme]:not(html){\n  container-type:inline-size;container-name:lzp;\n  position:relative;isolation:isolate;overflow:visible;\n  box-sizing:border-box;margin:.35em 0 .6em;\n  padding:28px 26px 26px;\n  border-radius:6px;\n  font-size:var(--lzp-fs,15px);\n  --lzp-av:64px;\n  line-height:1.86;\n  text-align:left;\n  letter-spacing:.01em;\n  font-variant-numeric:tabular-nums;\n  --lzp-serif:\"Noto Serif SC\",\"Source Han Serif SC\",\"Source Han Serif CN\",\"Songti SC\",\"STSong\",\"SimSun\",serif;\n  --lzp-sans:\"Noto Sans SC\",\"PingFang SC\",\"Hiragino Sans GB\",\"Microsoft YaHei\",system-ui,sans-serif;\n  --lzp-kai:\"LXGW WenKai\",\"Kaiti SC\",\"STKaiti\",\"KaiTi\",\"BiauKai\",var(--lzp-serif);\n  --lzp-mono:\"JetBrains Mono\",\"Cascadia Mono\",\"SFMono-Regular\",Consolas,monospace;\n  --lzp-title:var(--lzp-serif);\n  --lzp-num:var(--lzp-serif);\n  --lzp-body-font:var(--lzp-serif);\n  --lzp-ease:cubic-bezier(.22,1,.36,1);\n  --lzp-grain:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E\");\n  color:var(--lzp-ink);\n  background:var(--lzp-sheet);\n  border:1px solid var(--lzp-sheet-edge);\n  box-shadow:var(--lzp-sheet-shadow);\n  font-family:var(--lzp-body-font);\n}\n/* 流式零频闪预着色：酒馆每次重写 .mes_text 刚插入裸 [data-lz-content] 尚未经 JS 水合（或 .TH-streaming 克隆）的第 0 毫秒起，\n   即按 html[data-lzp-root] 锁定与水合态一致的纸面底色与边框，根除透明黑底→象牙白呼吸频闪 */\nhtml:not([data-lzp-bg=\"native\"])[data-lzp-root=\"ivory\"] :is(.mes_text,.TH-streaming) [data-lz-content]:not([data-lzp-theme]){\n  box-sizing:border-box;margin:.35em 0 .6em;padding:28px 26px 26px;border-radius:6px;\n  background:#F4EFE4;color:#201B16;border:1px solid rgba(184,151,98,.38);box-shadow:0 8px 26px rgba(46,36,22,.08);\n}\nhtml:not([data-lzp-bg=\"native\"])[data-lzp-root=\"minimal\"] :is(.mes_text,.TH-streaming) [data-lz-content]:not([data-lzp-theme]){\n  box-sizing:border-box;margin:.35em 0 .6em;padding:28px 26px 26px;border-radius:3px;\n  background:#F7F5EF;color:#141414;border:1px solid rgba(20,20,20,.16);border-top:3px solid #161616;box-shadow:0 6px 22px rgba(20,20,20,.06);\n}\nhtml:not([data-lzp-bg=\"native\"]):not([data-lzp-host=\"dark\"])[data-lzp-root=\"prism\"] :is(.mes_text,.TH-streaming) [data-lz-content]:not([data-lzp-theme]){\n  box-sizing:border-box;margin:.35em 0 .6em;padding:28px 26px 26px;border-radius:6px;\n  background:#0B0E14;color:#ECEEF4;border:1px solid rgba(255,255,255,.12);box-shadow:0 14px 40px rgba(0,0,0,.55);\n}\n:is(.mes_text,.TH-streaming) [data-lz-content].lz-raw-fallback:not([data-lzp-theme]){\n  white-space:pre-wrap;word-break:break-word;overflow-wrap:anywhere;line-height:1.8;\n}\n[data-lzp-theme][data-lzp-font=\"sans\"]{--lzp-body-font:var(--lzp-sans)}\n[data-lzp-theme][data-lzp-font=\"kai\"]{--lzp-body-font:var(--lzp-kai)}\n[data-lzp-theme] *,[data-lzp-theme] *::before,[data-lzp-theme] *::after{box-sizing:border-box}\n[data-lzp-theme][data-lzp-open=\"1\"]:not(html),\n[data-lzp-theme]:not(html):has(> .lzp-ctrl.open){z-index:40}\n/* 第三方生图/前端插件兼容（如 st-chatu8 智绘姬与内嵌 HTML iframe 前端） */\n[data-lzp-theme] .TH-render,[data-lzp-theme] iframe{color-scheme:light;background:transparent}\n[data-lzp-theme] .lzp-flow :is(.image-tag-button,.st-chatu8-image-button){\n  font-family:var(--lzp-sans);vertical-align:middle;margin:3px 6px 3px 0;pointer-events:auto;\n}\n[data-lzp-theme] .lzp-flow :is(.st-chatu8-image-span,.st-chatu8-image-container,.st-chatu8-collapse-wrapper){\n  max-width:100%;\n}\n[data-lzp-theme] .lzp-flow .st-chatu8-image-container img,\n[data-lzp-theme] .lzp-flow .st-chatu8-image-container video{\n  max-width:100%;height:auto;\n}\n[data-lzp-theme] .lzp-flow{position:relative;z-index:2}\n[data-lzp-theme] .lzp-flow > p{margin:.72em 0;color:var(--lzp-ink);line-height:1.88;overflow-wrap:anywhere}\n[data-lzp-theme] .lzp-flow > p:first-child{margin-top:0}\n[data-lzp-theme] .lzp-flow > p:last-child{margin-bottom:0}\n[data-lzp-theme] .lzp-flow > p.lzp-lead::first-letter{\n  font-family:var(--lzp-serif);font-size:1.68em;font-weight:700;line-height:1;\n  color:var(--lzp-lead-ink,var(--lzp-ink));padding-right:.12em;\n}\n[data-lzp-theme] .lzp{position:relative;margin:.95em 0;font-family:var(--lzp-body-font);font-style:normal;text-align:left;line-height:1.68;font-variant-numeric:tabular-nums}\n[data-lzp-theme] .lzp p{margin:0}\n[data-lzp-theme] .lzp strong,[data-lzp-theme] .lzp small,[data-lzp-theme] .lzp b,[data-lzp-theme] .lzp i{font-style:normal;text-decoration:none}\n[data-lzp-theme] .lzp:first-child{margin-top:0}\n.lzp-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}\n\n/* ══ 主题 1：象牙暖白（ivory · 默认） ══ */\n[data-lzp-theme=\"ivory\"]{\n  color-scheme:light;\n  --lzp-sheet:#F4EFE4;\n  --lzp-sheet-edge:rgba(184,151,98,.38);\n  --lzp-sheet-shadow:0 8px 26px rgba(46,36,22,.08);\n  --lzp-bg:#F9F5EB;\n  --lzp-bg2:#EFE8D8;\n  --lzp-ink:#201B16;\n  --lzp-ink2:#5E5548;\n  --lzp-ink3:#8B806E;\n  --lzp-on:#201B16;\n  --lzp-on2:#62584A;\n  --lzp-on-line:rgba(184,151,98,.36);\n  --lzp-line:rgba(184,151,98,.34);\n  --lzp-line2:#B89558;\n  --lzp-acc:#C66E4B;\n  --lzp-acc-ink:#FCF9F2;\n  --lzp-gold:#B89352;\n  --lzp-ring-edge:rgba(160,126,72,.58);\n  --lzp-speech-bar:rgba(184,151,98,.75);\n  --lzp-speech-ul:rgba(198,110,75,.72);\n  --lzp-card-bg:rgba(252,248,239,.72);\n  --lzp-card-edge:rgba(184,151,98,.34);\n  --lzp-lead-ink:#1A1510;\n  --lzp-ctrl-bg:rgba(249,245,235,.92);\n  --lzp-ctrl-pop:#FCF9F2;\n}\n[data-lzp-theme=\"ivory\"]::before{\n  content:\"\";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:0;\n  background:radial-gradient(62% 38% at 100% 0%,rgba(220,194,142,.22),transparent 62%),\n             radial-gradient(56% 36% at 0% 100%,rgba(216,188,136,.20),transparent 60%);\n}\n[data-lzp-theme=\"ivory\"]::after{\n  content:\"\";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:0;\n  background-image:var(--lzp-grain);opacity:.035;\n}\n\n/* ══ 主题 2：极简白（minimal） ══ */\n[data-lzp-theme=\"minimal\"]{\n  color-scheme:light;\n  --lzp-sheet:#F7F5EF;\n  --lzp-sheet-edge:rgba(20,20,20,.16);\n  --lzp-sheet-shadow:0 6px 22px rgba(20,20,20,.06);\n  --lzp-bg:#FCFBF7;\n  --lzp-bg2:#EFECE4;\n  --lzp-ink:#141414;\n  --lzp-ink2:#4E4E4E;\n  --lzp-ink3:#7A7872;\n  --lzp-on:#141414;\n  --lzp-on2:#555555;\n  --lzp-on-line:rgba(20,20,20,.22);\n  --lzp-line:rgba(20,20,20,.18);\n  --lzp-line2:#181818;\n  --lzp-acc:#C02E2E;\n  --lzp-acc-ink:#FFFFFF;\n  --lzp-gold:#9F7B24;\n  --lzp-ring-edge:rgba(20,20,20,.45);\n  --lzp-speech-bar:#181818;\n  --lzp-speech-ul:#C02E2E;\n  --lzp-card-bg:rgba(255,254,250,.76);\n  --lzp-card-edge:rgba(20,20,20,.22);\n  --lzp-lead-ink:#0D0D0D;\n  --lzp-ctrl-bg:rgba(252,251,247,.94);\n  --lzp-ctrl-pop:#FFFFFF;\n  border-top:3px solid #161616;\n  border-radius:3px;\n}\n[data-lzp-theme=\"minimal\"]::before{\n  content:\"\";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:0;\n  background-image:linear-gradient(90deg,rgba(20,20,20,.048) 1px,transparent 1px);\n  background-size:20% 100%;background-position:10% 0;\n}\n[data-lzp-theme=\"minimal\"]::after{\n  content:\"\";position:absolute;left:16px;right:16px;top:3px;height:1px;pointer-events:none;z-index:1;\n  background:rgba(20,20,20,.72);\n}\n\n/* ══ 主题 3：光学棱镜 / 黑夜模式（prism；深色宿主下透明融入原生酒馆背景，浅色宿主保留暗曜石底保可读） ══ */\n[data-lzp-theme=\"prism\"]{\n  --lzp-sheet:#0B0E14;\n  --lzp-sheet-edge:rgba(255,255,255,.12);\n  --lzp-sheet-shadow:0 14px 40px rgba(0,0,0,.55);\n  --lzp-bg:#111622;\n  --lzp-bg2:#181F2F;\n  --lzp-ink:#ECEEF4;\n  --lzp-ink2:#A2ABC0;\n  --lzp-ink3:#727C92;\n  --lzp-on:#ECEEF4;\n  --lzp-on2:#A2ABC0;\n  --lzp-on-line:rgba(255,255,255,.18);\n  --lzp-line:rgba(255,255,255,.13);\n  --lzp-line2:rgba(255,255,255,.32);\n  --lzp-acc:#78C6FF;\n  --lzp-acc-ink:#08101A;\n  --lzp-gold:#E7C36A;\n  --lzp-ring-edge:rgba(255,255,255,.35);\n  --lzp-speech-bar:rgba(255,255,255,.38);\n  --lzp-speech-ul:linear-gradient(90deg,#DF6982,#8B78E8,#5CC8FF);\n  --lzp-card-bg:color-mix(in srgb,var(--SmartThemeBlurTintColor,#121826) 58%,rgba(255,255,255,.05));\n  --lzp-card-edge:rgba(255,255,255,.14);\n  --lzp-lead-ink:#F7F9FD;\n  --lzp-ctrl-bg:rgba(20,26,38,.88);\n  --lzp-ctrl-pop:#141A26;\n  --lzp-spec:linear-gradient(90deg,rgba(255,255,255,.06) 0%,#5EC8FF 18%,#A682FF 38%,#F278A8 56%,#F2C66D 76%,#5FE4C4 92%,rgba(255,255,255,.06) 100%);\n}\n[data-lzp-theme=\"prism\"]::before{\n  content:\"\";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:0;\n  background:radial-gradient(60% 42% at 95% 4%,rgba(116,184,255,.13),transparent 62%),\n             radial-gradient(48% 36% at 5% 96%,rgba(176,120,255,.10),transparent 64%),\n             linear-gradient(180deg,rgba(255,255,255,.025) 0%,transparent 28%);\n}\n[data-lzp-theme=\"prism\"]::after{\n  content:\"\";position:absolute;left:18px;right:18px;top:0;height:1.5px;pointer-events:none;z-index:3;\n  background:var(--lzp-spec);opacity:.92;\n}\n[data-lzp-theme=\"prism\"][data-lzp-host=\"dark\"]:not(html){\n  background:transparent;\n  border:0;\n  border-radius:0;\n  box-shadow:none;\n  padding:26px 2px 6px;\n  margin:.2em 0 .45em;\n  --lzp-sheet:transparent;\n  --lzp-bg:rgba(255,255,255,.06);\n  --lzp-bg2:rgba(255,255,255,.09);\n  --lzp-ink:var(--SmartThemeBodyColor,#ECEEF4);\n  --lzp-ink2:color-mix(in srgb,var(--SmartThemeBodyColor,#ECEEF4) 74%,transparent);\n  --lzp-ink3:color-mix(in srgb,var(--SmartThemeBodyColor,#ECEEF4) 52%,transparent);\n  --lzp-on:var(--SmartThemeBodyColor,#ECEEF4);\n  --lzp-on2:color-mix(in srgb,var(--SmartThemeBodyColor,#ECEEF4) 72%,transparent);\n  --lzp-lead-ink:var(--SmartThemeBodyColor,#F7F9FD);\n}\n[data-lzp-theme=\"prism\"][data-lzp-host=\"dark\"]::before,\n[data-lzp-theme=\"prism\"][data-lzp-host=\"dark\"]::after,\n[data-lzp-theme=\"prism\"][data-lzp-host=\"dark\"] > .lzp-orn{\n  display:none;\n}\n[data-lzp-theme=\"prism\"][data-lzp-host=\"dark\"] > .lzp-ctrl{top:0;right:0}\n\n/* ══ 原生背景模式（关闭外层纸面/棱镜背景，切回酒馆原生背景；头像、书卷无框对白与全部卡片排版保持不变） ══ */\n[data-lzp-theme][data-lzp-bg=\"native\"]:not(html){\n  background:transparent !important;\n  border:0 !important;\n  border-top:0 !important;\n  border-radius:0 !important;\n  box-shadow:none !important;\n  padding:26px 0 4px !important;\n  margin:.2em 0 .45em;\n}\n[data-lzp-theme][data-lzp-bg=\"native\"]::before,\n[data-lzp-theme][data-lzp-bg=\"native\"]::after,\n[data-lzp-theme][data-lzp-bg=\"native\"] > .lzp-orn{\n  display:none !important;\n}\n[data-lzp-theme][data-lzp-bg=\"native\"] > .lzp-ctrl{top:0;right:0}\n[data-lzp-theme][data-lzp-bg=\"native\"][data-lzp-surface=\"dark\"]{\n  --lzp-sheet:transparent;\n  --lzp-bg:rgba(255,255,255,.06);\n  --lzp-bg2:rgba(255,255,255,.09);\n  --lzp-ink:var(--SmartThemeBodyColor,#E6E9F0);\n  --lzp-ink2:color-mix(in srgb,var(--SmartThemeBodyColor,#E6E9F0) 74%,transparent);\n  --lzp-ink3:color-mix(in srgb,var(--SmartThemeBodyColor,#E6E9F0) 54%,transparent);\n  --lzp-on:var(--SmartThemeBodyColor,#E6E9F0);\n  --lzp-on2:color-mix(in srgb,var(--SmartThemeBodyColor,#E6E9F0) 72%,transparent);\n  --lzp-on-line:rgba(255,255,255,.20);\n  --lzp-line:rgba(255,255,255,.18);\n  --lzp-line2:rgba(255,255,255,.34);\n  --lzp-ring-edge:rgba(255,255,255,.36);\n  --lzp-speech-bar:rgba(255,255,255,.36);\n  --lzp-card-bg:color-mix(in srgb,var(--SmartThemeBlurTintColor,#141822) 56%,rgba(255,255,255,.05));\n  --lzp-card-edge:rgba(255,255,255,.16);\n  --lzp-lead-ink:var(--SmartThemeBodyColor,#F4F6FA);\n  --lzp-ctrl-bg:rgba(22,26,36,.82);\n  --lzp-ctrl-pop:#171B24;\n}\n[data-lzp-theme=\"prism\"] .lzp-ctrl-pop,\n[data-lzp-theme][data-lzp-bg=\"native\"][data-lzp-surface=\"dark\"] .lzp-ctrl-pop{color-scheme:dark}\n[data-lzp-theme][data-lzp-bg=\"native\"][data-lzp-surface=\"light\"]{\n  color-scheme:light;\n  --lzp-sheet:transparent;\n  --lzp-bg:rgba(0,0,0,.04);\n  --lzp-bg2:rgba(0,0,0,.07);\n  --lzp-ink:var(--SmartThemeBodyColor,#1E1B18);\n  --lzp-ink2:color-mix(in srgb,var(--SmartThemeBodyColor,#1E1B18) 72%,transparent);\n  --lzp-ink3:color-mix(in srgb,var(--SmartThemeBodyColor,#1E1B18) 54%,transparent);\n  --lzp-on:var(--SmartThemeBodyColor,#1E1B18);\n  --lzp-on2:color-mix(in srgb,var(--SmartThemeBodyColor,#1E1B18) 70%,transparent);\n  --lzp-on-line:rgba(24,22,20,.20);\n  --lzp-line:rgba(24,22,20,.18);\n  --lzp-line2:rgba(24,22,20,.36);\n  --lzp-ring-edge:rgba(24,22,20,.36);\n  --lzp-speech-bar:rgba(24,22,20,.36);\n  --lzp-card-bg:rgba(255,255,255,.52);\n  --lzp-card-edge:rgba(24,22,20,.16);\n  --lzp-lead-ink:var(--SmartThemeBodyColor,#12100E);\n  --lzp-ctrl-bg:rgba(252,250,246,.88);\n  --lzp-ctrl-pop:#FCFBF8;\n}\n[data-lzp-theme][data-lzp-bg=\"native\"] .lzp-cp-seg button[aria-pressed=\"true\"],\n[data-lzp-theme=\"prism\"][data-lzp-host=\"dark\"] .lzp-cp-seg button[aria-pressed=\"true\"]{\n  background:var(--lzp-ink);color:var(--lzp-ctrl-pop);border-color:var(--lzp-ink);\n}\n[data-lzp-theme][data-lzp-bg=\"native\"][data-lzp-surface=\"dark\"] .lzp-name{--nc:var(--d)}\n[data-lzp-theme][data-lzp-bg=\"native\"][data-lzp-surface=\"light\"] .lzp-name{--nc:var(--l)}\n[data-lzp-theme=\"minimal\"][data-lzp-bg=\"native\"][data-lzp-surface=\"dark\"] .lzp-st-mark,\n[data-lzp-theme=\"ivory\"][data-lzp-bg=\"native\"][data-lzp-surface=\"dark\"] .lzp-st-mark{\n  background:rgba(255,255,255,.06);border:1.5px solid var(--lzp-line2);color:var(--lzp-ink);\n  box-shadow:inset 0 0 0 3px rgba(0,0,0,.35),inset 0 0 0 4px var(--lzp-line);\n}\n[data-lzp-theme=\"minimal\"][data-lzp-bg=\"native\"][data-lzp-surface=\"dark\"] .lzp-st-div{border-top-color:var(--lzp-line2);border-bottom-color:var(--lzp-line)}\n[data-lzp-theme=\"minimal\"][data-lzp-bg=\"native\"][data-lzp-surface=\"dark\"] .lzp-face{\n  background:rgba(255,255,255,.06);border-color:var(--lzp-rim,var(--lzp-line2));\n  box-shadow:0 0 0 1px var(--lzp-line2),inset 0 0 0 1px var(--lzp-line);\n}\n[data-lzp-theme=\"minimal\"][data-lzp-bg=\"native\"][data-lzp-surface=\"dark\"] .lzp-face-ring{border-color:var(--lzp-rim,var(--lzp-line2));opacity:.65}\n[data-lzp-theme=\"ivory\"][data-lzp-bg=\"native\"][data-lzp-surface=\"dark\"] .lzp-face{\n  background:rgba(255,255,255,.06);\n  box-shadow:0 0 0 1px rgba(212,175,98,.48),inset 0 0 0 1px rgba(212,175,98,.32);\n}\n[data-lzp-theme=\"ivory\"][data-lzp-bg=\"native\"][data-lzp-surface=\"dark\"] .lzp-skill{background:var(--lzp-card-bg)}\n[data-lzp-theme=\"ivory\"][data-lzp-bg=\"native\"][data-lzp-surface=\"dark\"] .lzp-sk-box{\n  background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 3px rgba(0,0,0,.35),inset 0 0 0 4px rgba(212,175,98,.42);\n}\n[data-lzp-theme=\"ivory\"][data-lzp-bg=\"native\"][data-lzp-surface=\"dark\"] .lzp-sk-kind{background:rgba(255,255,255,.06);border-color:rgba(212,175,98,.45)}\n[data-lzp-theme=\"minimal\"][data-lzp-bg=\"native\"][data-lzp-surface=\"dark\"] .lzp-skill{border-bottom-color:var(--lzp-line2);background:var(--lzp-card-bg)}\n[data-lzp-theme=\"minimal\"][data-lzp-bg=\"native\"][data-lzp-surface=\"dark\"] .lzp-sk-rule{border-top-color:var(--lzp-line2);border-bottom-color:var(--lzp-line)}\n[data-lzp-theme=\"minimal\"][data-lzp-bg=\"native\"][data-lzp-surface=\"dark\"] .lzp-sk-box{border-color:var(--lzp-line2);background:rgba(255,255,255,.06)}\n[data-lzp-theme=\"minimal\"][data-lzp-bg=\"native\"][data-lzp-surface=\"dark\"] .lzp-sc-rule{background:var(--lzp-line2)}\n[data-lzp-theme][data-lzp-bg=\"native\"][data-lzp-surface=\"dark\"] .lzp-qy-line > b,\n[data-lzp-theme][data-lzp-bg=\"native\"][data-lzp-surface=\"dark\"] .lzp-qy-k,\n[data-lzp-theme][data-lzp-bg=\"native\"][data-lzp-surface=\"dark\"] .lzp-qy-chip.to,\n[data-lzp-theme][data-lzp-bg=\"native\"][data-lzp-surface=\"dark\"] .lzp-qy-warn{color:var(--q2)}\n[data-lzp-theme][data-lzp-bg=\"native\"][data-lzp-surface=\"dark\"] .lzp-qy-k{border-color:color-mix(in srgb,var(--q2) 50%,transparent)}\n[data-lzp-theme][data-lzp-bg=\"native\"][data-lzp-surface=\"dark\"] .lzp-qy-chip.to{border-color:var(--q2)}\n\n/* ── 画卷背景装饰层（象牙暖白古铜星轨+小朱印 / 光学棱镜晶面三角） ── */\n.lzp-orn{position:absolute;inset:0;overflow:hidden;border-radius:inherit;pointer-events:none;z-index:1}\n.lzp-orn-ivory,.lzp-orn-prism,.lzp-orn-custom{display:none;position:absolute;inset:0}\n[data-lzp-theme=\"ivory\"] .lzp-orn-ivory{display:block}\n[data-lzp-theme=\"prism\"] .lzp-orn-prism{display:block}\n[data-lzp-theme]:not([data-lzp-theme=\"ivory\"]):not([data-lzp-theme=\"minimal\"]):not([data-lzp-theme=\"prism\"]) .lzp-orn-custom:not(:empty){display:block}\n.lzp-orn-tr{position:absolute;top:-14px;right:-14px;width:142px;height:142px;opacity:.52}\n.lzp-orn-bl{position:absolute;bottom:-18px;left:-18px;width:128px;height:128px;opacity:.46}\n.lzp-orn-seal{position:absolute;left:54px;bottom:10px;width:22px;height:22px;opacity:.68}\n.lzp-orn-p1{position:absolute;top:-8px;right:-8px;width:290px;height:210px;opacity:.75}\n.lzp-orn-p2{position:absolute;bottom:-10px;right:-10px;width:240px;height:190px;opacity:.62}\n.lzp-orn-p3{position:absolute;top:24%;left:-18px;width:110px;height:160px;opacity:.48}\n\n/* ── 右上角独立阅读控件（Aa 微标 + 浮层，捕获级事件委托兼容 .TH-streaming 克隆） ── */\n.lzp-ctrl{position:absolute;top:7px;right:10px;z-index:60;font-family:var(--lzp-sans);pointer-events:auto}\n.lzp-ctrl-btn{\n  display:inline-flex;align-items:center;gap:5px;height:24px;padding:0 9px;\n  border-radius:999px;border:1px solid var(--lzp-line);\n  background:var(--lzp-ctrl-bg);color:var(--lzp-ink2);\n  font:600 11px/1 var(--lzp-sans);letter-spacing:.04em;cursor:pointer;\n  opacity:.46;backdrop-filter:blur(6px);pointer-events:auto;touch-action:manipulation;\n  transition:opacity .2s ease,border-color .2s ease,color .2s ease,transform .18s var(--lzp-ease);\n}\n.lzp-ctrl-btn > *,.lzp-ctrl-pop button > *{pointer-events:none}\n[data-lzp-theme]:hover .lzp-ctrl-btn,.lzp-ctrl.open .lzp-ctrl-btn,.lzp-ctrl-btn:hover,.lzp-ctrl-btn:focus-visible{\n  opacity:1;border-color:var(--lzp-acc);color:var(--lzp-ink);outline:none;\n}\n.lzp-ctrl-btn:active{transform:scale(.96)}\n.lzp-ctrl-dot{width:6px;height:6px;border-radius:50%;background:var(--lzp-acc);flex:none}\n[data-lzp-theme=\"prism\"] .lzp-ctrl-dot{background:conic-gradient(#5EC8FF,#A682FF,#F278A8,#F2C66D,#5EC8FF)}\n.lzp-ctrl-pop{\n  position:absolute;top:calc(100% + 6px);right:0;z-index:65;width:248px;max-width:calc(100cqw - 16px);\n  max-height:min(68dvh,420px);overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;\n  padding:12px 13px;border-radius:10px;border:1px solid var(--lzp-line2);\n  background:var(--lzp-ctrl-pop);color:var(--lzp-ink);\n  box-shadow:0 14px 36px rgba(0,0,0,.24);pointer-events:auto;\n  display:none;flex-direction:column;gap:10px;\n}\n.lzp-ctrl.open .lzp-ctrl-pop{display:flex;animation:lzpPopIn .18s var(--lzp-ease) both}\n@keyframes lzpPopIn{from{opacity:0;transform:translateY(-4px) scale(.98)}to{opacity:1;transform:none}}\n.lzp-cp-row{display:flex;flex-direction:column;gap:5px}\n.lzp-cp-hd{display:flex;align-items:center;justify-content:space-between;font-size:11px;color:var(--lzp-ink2);letter-spacing:.04em}\n.lzp-cp-hd b{font-family:var(--lzp-mono);color:var(--lzp-ink);font-weight:600}\n.lzp-cp-seg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}\n.lzp-cp-seg.lzp-cp-seg--2{grid-template-columns:repeat(2,minmax(0,1fr))}\n.lzp-cp-seg button{\n  display:inline-flex;align-items:center;justify-content:center;gap:4px;\n  height:28px;padding:0 4px;border-radius:6px;border:1px solid var(--lzp-line);\n  background:transparent;color:var(--lzp-ink2);font:500 11px/1 var(--lzp-sans);\n  cursor:pointer;white-space:nowrap;transition:all .16s ease;\n}\n.lzp-cp-seg button:hover{border-color:var(--lzp-line2);color:var(--lzp-ink)}\n.lzp-cp-seg button[aria-pressed=\"true\"]{background:var(--lzp-ink);color:var(--lzp-sheet);border-color:var(--lzp-ink);font-weight:600}\n.lzp-cp-sw{width:8px;height:8px;border-radius:50%;border:1px solid rgba(128,128,128,.35);flex:none}\n.lzp-cp-size{display:flex;align-items:center;gap:6px}\n.lzp-cp-size button{\n  width:28px;height:26px;border-radius:6px;border:1px solid var(--lzp-line);\n  background:transparent;color:var(--lzp-ink);font:600 13px/1 var(--lzp-mono);cursor:pointer;flex:none;\n}\n.lzp-cp-size button:hover{border-color:var(--lzp-acc);color:var(--lzp-acc)}\n.lzp-cp-size input[type=\"range\"]{\n  flex:1;min-width:0;height:4px;accent-color:var(--lzp-acc);cursor:pointer;margin:0;\n}\n@media (hover:none),(pointer:coarse){\n  .lzp-ctrl-btn{opacity:.78;min-width:36px;min-height:36px;height:36px;padding:0 11px;justify-content:center}\n  .lzp-cp-size button{min-width:36px;width:36px;min-height:36px;height:36px}\n  .lzp-cp-seg button{min-height:34px;height:auto;padding:5px 4px}\n  .lzp-cp-size input[type=\"range\"]{min-height:34px}\n}\n\n/* ── 角色名字色板（8 档配角色 + 主角金，深浅画卷自动切换高可读色） ── */\n[data-lzp-tone=\"0\"]{--d:#6EC8E8;--l:#1C647E}\n[data-lzp-tone=\"1\"]{--d:#C4D268;--l:#5B6816}\n[data-lzp-tone=\"2\"]{--d:#E87F95;--l:#A93450}\n[data-lzp-tone=\"3\"]{--d:#74D196;--l:#276E44}\n[data-lzp-tone=\"4\"]{--d:#A694F2;--l:#5B43A0}\n[data-lzp-tone=\"5\"]{--d:#EB9E6B;--l:#9E4E20}\n[data-lzp-tone=\"6\"]{--d:#7EA8F4;--l:#2B509E}\n[data-lzp-tone=\"7\"]{--d:#A8B8C2;--l:#4A5D68}\n[data-lzp-tone=\"hero\"]{--d:#EBC668;--l:#8F641A}\n[data-lzp-theme=\"ivory\"] .lzp-name,[data-lzp-theme=\"minimal\"] .lzp-name,[data-lzp-polarity=\"light\"] .lzp-name{--nc:var(--l)}\n[data-lzp-theme=\"prism\"] .lzp-name,[data-lzp-polarity=\"dark\"] .lzp-name{--nc:var(--d)}\n.lzp-name{color:inherit;font-weight:500;white-space:nowrap}\n.lzp-name b{font-weight:600;color:var(--nc,inherit)}\n/* 对白头部角色名：首标字大一号显色，其余字雅致收墨（完全对照斗罗三主题书卷无框设计稿） */\n.lzp-say-hd{display:inline-flex;flex-wrap:wrap;align-items:baseline;gap:2px 8px}\n[data-lzp-theme] .lzp-say > .lzp-col .lzp-name{\n  display:inline-flex;align-items:baseline;gap:.05em;\n  font:500 1.02em/1.15 var(--lzp-title);letter-spacing:.08em;color:var(--lzp-ink2);\n}\n[data-lzp-theme] .lzp-say > .lzp-col .lzp-name b{\n  font-size:1.58em;font-weight:700;line-height:1;color:var(--nc);\n}\n.lzp-mood{\n  font:400 .78em/1.25 var(--lzp-sans);color:var(--lzp-ink3);letter-spacing:.03em;\n}\n.lzp-mood::before{content:\"· \";opacity:.6}\n\n/* ════════ 1. 幕签 <story>（公历/神话纪元 + 七卷印章 + 131 幕进度） ════════ */\n.lzp-story{\n  display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;\n  gap:4px 16px;padding:4px 2px 14px;margin:0 0 18px !important;\n  position:relative;color:var(--lzp-ink);\n}\n.lzp-st-mark{\n  position:relative;display:grid;place-items:center;flex:none;\n  width:42px;height:42px;font:700 20px/1 var(--lzp-serif);color:var(--lzp-ink);\n}\n.lzp-st-main{display:flex;flex-direction:column;gap:3px;min-width:0}\n.lzp-st-top{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 12px;font-size:.78em;color:var(--lzp-ink2);letter-spacing:.04em}\n.lzp-st-date{font-family:var(--lzp-sans)}\n.lzp-st-layer{\n  padding:0 6px;border:1px solid var(--lzp-line);border-radius:2px;\n  font:500 .92em/1.35 var(--lzp-sans);color:var(--lzp-ink2);\n}\n.lzp-st-title{\n  display:block;font:700 clamp(20px,3.4cqw,29px)/1.2 var(--lzp-title);\n  letter-spacing:.06em;color:var(--lzp-ink);overflow-wrap:anywhere;\n}\n.lzp-st-no{\n  display:flex;align-items:flex-end;gap:8px;text-align:right;white-space:nowrap;padding-top:4px;\n}\n.lzp-st-no-lbl{display:flex;flex-direction:column;align-items:flex-end;gap:1px;line-height:1.25}\n.lzp-st-no-lbl b{font:700 .9em/1.2 var(--lzp-serif);color:var(--lzp-ink)}\n.lzp-st-no-lbl small{font:400 .72em/1.1 var(--lzp-sans);color:var(--lzp-ink3)}\n.lzp-st-no-dig{display:inline-flex;align-items:baseline;gap:2px;font-family:var(--lzp-serif);line-height:.88}\n.lzp-st-no-dig em{font-style:normal;font-size:2.35em;font-weight:400;letter-spacing:-.03em;color:var(--lzp-ink)}\n.lzp-st-no-dig span{font-size:.82em;color:var(--lzp-ink3)}\n.lzp-story[data-known=\"false\"] .lzp-st-no-dig{display:none}\n.lzp-story[data-known=\"false\"] .lzp-st-no-lbl small{display:none}\n\n/* 幕签三主题专属分割线与左印框 */\n.lzp-st-div{\n  position:absolute;left:0;right:0;bottom:0;height:1px;pointer-events:none;\n}\n[data-lzp-theme=\"ivory\"] .lzp-st-mark{\n  border:0;color:var(--lzp-ink2);\n  background-color:var(--lzp-bg);\n  background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 42 42'%3E%3Cpolygon points='7,1 35,1 41,7 41,35 35,41 7,41 1,35 1,7' fill='none' stroke='%23B89352' stroke-width='1.1'/%3E%3Cpolygon points='9.5,4.2 32.5,4.2 37.8,9.5 37.8,32.5 32.5,37.8 9.5,37.8 4.2,32.5 4.2,9.5' fill='none' stroke='%23B89352' stroke-opacity='.55' stroke-width='.75'/%3E%3C/svg%3E\");\n  background-position:center;background-size:100% 100%;background-repeat:no-repeat;\n  clip-path:polygon(16.5% 2%,83.5% 2%,98% 16.5%,98% 83.5%,83.5% 98%,16.5% 98%,2% 83.5%,2% 16.5%);\n}\n[data-lzp-theme=\"ivory\"] .lzp-st-div{\n  background:linear-gradient(90deg,rgba(184,147,82,.18),rgba(184,147,82,.68) 25%,rgba(184,147,82,.68) 75%,rgba(184,147,82,.18));\n}\n[data-lzp-theme=\"ivory\"] .lzp-st-div::after{\n  content:\"\";position:absolute;left:50%;top:50%;width:6px;height:6px;\n  background:var(--lzp-gold);transform:translate(-50%,-50%) rotate(45deg);\n}\n[data-lzp-theme=\"minimal\"] .lzp-st-mark{\n  border:1.5px solid #181818;background:var(--lzp-bg);color:#141414;\n  box-shadow:inset 0 0 0 3px var(--lzp-bg),inset 0 0 0 4px #181818;\n}\n[data-lzp-theme=\"minimal\"] .lzp-st-div{\n  height:5px;border-top:2px solid #161616;border-bottom:1px solid #161616;\n}\n[data-lzp-theme=\"prism\"] .lzp-st-mark{\n  border:1px solid rgba(164,210,255,.55);\n  background:linear-gradient(145deg,rgba(44,58,84,.8),rgba(14,19,30,.92));\n  color:#F2F6FC;\n  box-shadow:inset 0 0 0 2px rgba(12,16,26,.85),inset 0 0 0 3px rgba(255,255,255,.22),0 0 16px -4px rgba(112,190,255,.45);\n}\n[data-lzp-theme=\"prism\"] .lzp-st-div{\n  height:1.5px;background:var(--lzp-spec);box-shadow:0 0 12px rgba(114,194,255,.32);\n}\n\n/* ════════ 2. 对白 {名}「…」：仅取“书卷无框”模式（方正血统/种属色头像 + 无框编辑风排版） ════════ */\n.lzp-say{\n  display:flex;align-items:flex-start;gap:clamp(10px,calc(var(--lzp-av,64px) * .22),18px);margin:1.05em 0 !important;\n  --lzp-face:var(--lzp-av,64px);\n}\n[data-lzp-theme][data-lzp-hero=\"right\"] .lzp-say[data-side=\"me\"]{flex-direction:row-reverse}\n[data-lzp-theme] .lzp-say[data-cont]{margin-top:-.32em !important}\n.lzp-face,.lzp-gap{flex:none;width:var(--lzp-face)}\n.lzp-face{\n  position:relative;display:grid;place-items:center;\n  width:var(--lzp-face);height:var(--lzp-face);\n  background:var(--lzp-bg2);\n  border:2px solid var(--lzp-rim,var(--lzp-line2));\n  overflow:visible;\n  transition:transform .24s var(--lzp-ease),box-shadow .24s ease;\n}\n.lzp-face-in{\n  position:relative;width:100%;height:100%;display:grid;place-items:center;overflow:hidden;\n}\n.lzp-face img{display:block;width:100%;height:100%;object-fit:cover;position:relative}\n.lzp-face b{\n  position:relative;z-index:2;\n  font:700 calc(var(--lzp-face) * .46)/1 var(--lzp-serif);\n  color:var(--lzp-ink);\n}\n.lzp-face-ring{\n  position:absolute;inset:5px;border-radius:50%;\n  border:1.5px solid var(--lzp-rim,var(--lzp-line2));opacity:.48;pointer-events:none;\n}\n.lzp-face-ticks{position:absolute;inset:3px;pointer-events:none;z-index:3}\n.lzp-face-ticks i{position:absolute;width:7px;height:7px;border-color:var(--lzp-rim,var(--lzp-acc));border-style:solid;border-width:0}\n.lzp-face-ticks i:nth-child(1){top:0;left:0;border-top-width:1.4px;border-left-width:1.4px}\n.lzp-face-ticks i:nth-child(2){top:0;right:0;border-top-width:1.4px;border-right-width:1.4px}\n.lzp-face-ticks i:nth-child(3){bottom:0;left:0;border-bottom-width:1.4px;border-left-width:1.4px}\n.lzp-face-ticks i:nth-child(4){bottom:0;right:0;border-bottom-width:1.4px;border-right-width:1.4px}\n/* 方正头像三主题细化（外框随角色公开血统评级/种属阶位着色） */\n[data-lzp-theme=\"ivory\"] .lzp-face{\n  padding:3px;background:var(--lzp-bg);border-radius:2px;\n  box-shadow:0 0 0 1px rgba(184,147,82,.42),inset 0 0 0 1px rgba(184,147,82,.35);\n}\n[data-lzp-theme=\"ivory\"] .lzp-face-ticks{inset:5px;opacity:.65}\n[data-lzp-theme=\"minimal\"] .lzp-face{\n  padding:3px;background:var(--lzp-bg);border-radius:0;\n  border-color:var(--lzp-rim,#181818);\n  box-shadow:0 0 0 1px #181818,inset 0 0 0 1px #181818;\n}\n[data-lzp-theme=\"minimal\"] .lzp-face-ring{border-color:#181818;opacity:.75;inset:6px}\n[data-lzp-theme=\"prism\"] .lzp-face{\n  padding:3px;border-radius:3px;background:linear-gradient(145deg,#1A2234,#0C101A);\n  box-shadow:0 0 0 1px rgba(255,255,255,.16),0 0 18px -4px var(--lzp-rim,rgba(120,198,255,.45));\n}\n[data-lzp-theme=\"prism\"] .lzp-face b{color:#F2F6FC;text-shadow:0 0 10px var(--lzp-rim,rgba(120,198,255,.4))}\n[data-lzp-theme=\"prism\"] .lzp-face-ring{opacity:.68;box-shadow:0 0 10px -2px var(--lzp-rim,rgba(120,198,255,.35))}\n.lzp-say:hover .lzp-face{transform:translateY(-1px)}\n[data-lzp-theme=\"prism\"] .lzp-say:hover .lzp-face{box-shadow:0 0 0 1px rgba(255,255,255,.28),0 0 24px -2px var(--lzp-rim,rgba(120,198,255,.72))}\n\n.lzp-col{display:flex;flex-direction:column;align-items:flex-start;gap:6px;min-width:0;max-width:min(38em,calc(100% - var(--lzp-face) - 16px))}\n[data-lzp-theme][data-lzp-hero=\"right\"] .lzp-say[data-side=\"me\"] .lzp-col{align-items:flex-end}\n[data-lzp-theme][data-lzp-hero=\"right\"] .lzp-say[data-side=\"me\"] .lzp-say-hd{justify-content:flex-end}\n[data-lzp-theme] .lzp-bubble{\n  position:relative;padding:2px 0 8px 12px;\n  background:transparent;color:var(--lzp-ink);\n  font-size:1em;line-height:1.72;white-space:pre-wrap;overflow-wrap:anywhere;\n}\n[data-lzp-theme][data-lzp-hero=\"right\"] .lzp-say[data-side=\"me\"] .lzp-bubble{\n  padding:2px 12px 8px 0;text-align:right;\n}\n.lzp-say-bar{\n  position:absolute;left:0;top:4px;bottom:10px;width:1.5px;\n  background:var(--lzp-speech-bar);pointer-events:none;\n}\n[data-lzp-theme][data-lzp-hero=\"right\"] .lzp-say[data-side=\"me\"] .lzp-say-bar{\n  left:auto;right:0;\n}\n/* 对白引号三档：single（默认单引号，居左在句尾 ”、居右在句首 “） / double（成对双引号 “…”） / off（关闭引号） */\n[data-lzp-theme]:not([data-lzp-quote=\"off\"]):not([data-lzp-quote=\"double\"]) .lzp-say[data-side=\"them\"] .lzp-bubble::after,\n[data-lzp-theme]:not([data-lzp-quote=\"off\"]):not([data-lzp-quote=\"double\"]):not([data-lzp-hero=\"right\"]) .lzp-say[data-side=\"me\"] .lzp-bubble::after,\n[data-lzp-theme][data-lzp-quote=\"double\"] .lzp-say .lzp-bubble::after{\n  content:\"\\2060”\";display:inline;margin-left:.22em;white-space:nowrap;\n  font:700 1.2em/.8 var(--lzp-serif);color:var(--lzp-ink2);vertical-align:.08em;\n}\n[data-lzp-theme]:not([data-lzp-quote=\"off\"]):not([data-lzp-quote=\"double\"])[data-lzp-hero=\"right\"] .lzp-say[data-side=\"me\"] .lzp-bubble::before,\n[data-lzp-theme][data-lzp-quote=\"double\"] .lzp-say .lzp-bubble::before{\n  content:\"“\\2060\";display:inline;margin-right:.22em;white-space:nowrap;\n  font:700 1.2em/.8 var(--lzp-serif);color:var(--lzp-ink2);vertical-align:.08em;\n}\n.lzp-say-ul{\n  position:absolute;left:0;right:0;bottom:0;height:1.5px;pointer-events:none;\n  background:var(--lzp-speech-ul);\n}\n[data-lzp-theme=\"minimal\"] .lzp-say-ul{height:2px}\n[data-lzp-theme=\"prism\"] .lzp-say[data-side=\"me\"] .lzp-say-ul{\n  background:linear-gradient(90deg,#5CC8FF,#A682FF,#E7B866);\n}\n.lzp-caret{\n  display:inline-block;width:.42em;height:1em;margin-left:.18em;vertical-align:-.12em;\n  background:var(--lzp-acc);opacity:.72;animation:lzpBlink 1s steps(2,jump-none) infinite;\n}\n@keyframes lzpBlink{50%{opacity:.12}}\n\n/* ════════ 3. 龙族能力签 <skill>（方框单字大印 言/血/龙/炼/契/权/术 + 右侧 [类别] + 方形色标） ════════ */\n.lzp-skill{\n  position:relative;display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;\n  gap:6px 18px;padding:18px 18px 16px;margin:1.25em 0 !important;\n  background:var(--lzp-card-bg);color:var(--lzp-ink);\n  border:1px solid var(--lzp-card-edge);border-top:0;\n  --lzp-rc:var(--lzp-line2);--lzp-rcv:var(--lzp-rc);\n  overflow:visible;\n}\n.lzp-skill[data-dark]{--lzp-rcv:var(--lzp-ring-edge)}\n.lzp-sk-rule{position:absolute;left:0;right:0;top:0;height:1px;pointer-events:none;z-index:2}\n[data-lzp-theme=\"ivory\"] .lzp-skill{\n  border-left:0;border-right:0;border-radius:0;\n  border-top:1px solid rgba(184,147,82,.42);border-bottom:1px solid rgba(184,147,82,.38);\n  padding:20px 10px 18px;\n  background-color:var(--lzp-card-bg);\n}\n[data-lzp-theme=\"ivory\"] .lzp-sk-rule{\n  top:-1px;height:1px;\n  background:linear-gradient(90deg,rgba(184,147,82,.18),rgba(184,147,82,.72) 20%,rgba(184,147,82,.72) 80%,rgba(184,147,82,.18));\n}\n[data-lzp-theme=\"ivory\"] .lzp-sk-rule::after{\n  content:\"\";position:absolute;left:50%;top:50%;width:6px;height:6px;\n  background:var(--lzp-gold);transform:translate(-50%,-50%) rotate(45deg);\n}\n[data-lzp-theme=\"minimal\"] .lzp-skill{border-radius:0;border-left:0;border-right:0;border-bottom:1px solid #161616;padding:20px 8px 16px;background:transparent}\n[data-lzp-theme=\"minimal\"] .lzp-sk-rule{height:5px;border-top:2.5px solid #161616;border-bottom:1px solid #161616}\n[data-lzp-theme=\"prism\"] .lzp-skill{\n  border-radius:3px;border:1px solid rgba(255,255,255,.12);\n  box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 10px 28px -14px rgba(0,0,0,.65);\n}\n[data-lzp-theme=\"prism\"] .lzp-sk-rule{height:1.5px;background:var(--lzp-spec)}\n\n/* 能力签左侧方框单字大印（言 / 血 / 龙 / 炼 / 契 / 权 / 术） */\n.lzp-sk-em{\n  position:relative;flex:none;width:72px;height:72px;\n  display:grid;place-items:center;\n}\n.lzp-sk-box{\n  position:relative;width:100%;height:100%;display:grid;place-items:center;\n  border:1.5px solid var(--lzp-line2);background:var(--lzp-bg);\n}\n.lzp-sk-box svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}\n.lzp-sk-glyph{\n  position:relative;z-index:2;font:700 34px/1 var(--lzp-serif);color:var(--lzp-ink);\n  letter-spacing:0;\n}\n.lzp-sk-corners{position:absolute;inset:4px;pointer-events:none;z-index:3}\n.lzp-sk-corners i{position:absolute;width:8px;height:8px;border-style:solid;border-width:0;border-color:var(--lzp-rcv)}\n.lzp-sk-corners i:nth-child(1){top:0;left:0;border-top-width:1.6px;border-left-width:1.6px}\n.lzp-sk-corners i:nth-child(2){top:0;right:0;border-top-width:1.6px;border-right-width:1.6px}\n.lzp-sk-corners i:nth-child(3){bottom:0;left:0;border-bottom-width:1.6px;border-left-width:1.6px}\n.lzp-sk-corners i:nth-child(4){bottom:0;right:0;border-bottom-width:1.6px;border-right-width:1.6px}\n.lzp-sk-wreath{display:none}\n[data-lzp-theme=\"ivory\"] .lzp-sk-box{\n  border-color:rgba(184,147,82,.65);background:var(--lzp-bg);\n  box-shadow:inset 0 0 0 3px var(--lzp-sheet),inset 0 0 0 4px rgba(184,147,82,.42);\n}\n[data-lzp-theme=\"ivory\"] .lzp-sk-corners{display:none}\n[data-lzp-theme=\"ivory\"] .lzp-sk-wreath{display:block}\n[data-lzp-theme=\"minimal\"] .lzp-sk-box{\n  border:1.5px solid #181818;background:var(--lzp-bg);\n}\n[data-lzp-theme=\"prism\"] .lzp-sk-box{\n  border:1px solid color-mix(in srgb,var(--lzp-rcv) 55%,rgba(255,255,255,.22));\n  background:radial-gradient(circle at 50% 48%,color-mix(in srgb,var(--lzp-rcv) 22%,transparent),rgba(13,17,26,.94) 72%);\n  box-shadow:0 0 22px -6px color-mix(in srgb,var(--lzp-rcv) 55%,transparent),inset 0 0 12px color-mix(in srgb,var(--lzp-rcv) 18%,transparent);\n}\n[data-lzp-theme=\"prism\"] .lzp-sk-glyph{\n  color:color-mix(in srgb,var(--lzp-rcv) 52%,#F4F7FC);\n  text-shadow:0 0 14px color-mix(in srgb,var(--lzp-rcv) 55%,transparent);\n}\n\n.lzp-sk-body{min-width:0;display:flex;flex-direction:column;gap:3px}\n.lzp-sk-top{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 8px;font-size:.82em;color:var(--lzp-ink2)}\n.lzp-sk-top .lzp-name{color:var(--lzp-ink);font-weight:600}\n.lzp-sk-kind{\n  margin-left:auto;font:500 .95em/1.2 var(--lzp-sans);color:var(--lzp-ink2);white-space:nowrap;letter-spacing:.04em;\n}\n.lzp-sk-kind::before{content:\"[ \";opacity:.65}\n.lzp-sk-kind::after{content:\" ]\";opacity:.65}\n[data-lzp-theme=\"ivory\"] .lzp-sk-kind{\n  padding:1px 7px;border:1px solid rgba(184,147,82,.42);border-radius:2px;background-color:var(--lzp-bg);\n}\n.lzp-sk-name{\n  display:block;font:700 1.42em/1.25 var(--lzp-title);letter-spacing:.06em;\n  color:var(--lzp-ink);overflow-wrap:anywhere;margin:1px 0 2px;\n}\n.lzp-sk-meta{\n  display:flex;flex-wrap:wrap;align-items:center;gap:2px 6px;\n  font-size:.82em;color:var(--lzp-ink2);line-height:1.5;\n}\n.lzp-sk-meta > span:not(.lzp-sk-dot):not(.lzp-sk-loose):not(:first-child)::before{\n  content:\"|\";margin-right:6px;opacity:.42;\n}\n.lzp-sk-dot{\n  flex:none;width:.74em;height:.74em;border-radius:1px;\n  background:var(--lzp-rc);box-shadow:0 0 0 1px var(--lzp-ring-edge);margin-right:2px;\n}\n.lzp-sk-meta b{font-weight:600;color:var(--lzp-ink)}\n.lzp-sk-loose{\n  padding:0 5px;font-size:.88em;color:var(--lzp-ink3);border:1px dashed var(--lzp-line2);border-radius:2px;\n}\n[data-lzp-theme] .lzp-sk-fx{\n  margin-top:2px !important;font-size:.88em;line-height:1.68;color:var(--lzp-ink2);\n}\n.lzp-sk-sweep{\n  position:absolute;inset:0;pointer-events:none;overflow:hidden;border-radius:inherit;\n}\n.lzp-sk-sweep::before{\n  content:\"\";position:absolute;inset:0;opacity:0;\n  background:linear-gradient(108deg,transparent 32%,rgba(255,255,255,.22) 50%,transparent 68%);\n  transform:translateX(-110%);\n}\n[data-lzp-theme=\"ivory\"] .lzp-sk-sweep::before{background:linear-gradient(108deg,transparent 32%,rgba(200,169,110,.22) 50%,transparent 68%)}\n[data-lzp-theme=\"minimal\"] .lzp-sk-sweep::before{background:linear-gradient(108deg,transparent 38%,rgba(192,46,46,.10) 50%,transparent 62%)}\n\n/* ════════ 4. 转场 <scene> ════════ */\n.lzp-scene{display:flex;align-items:center;gap:14px;margin:1.3em 0 !important;color:var(--lzp-ink2)}\n.lzp-sc-rule{flex:1 1 0;height:1px;background:var(--lzp-line);position:relative}\n.lzp-sc-tag{display:flex;flex-wrap:wrap;justify-content:center;align-items:baseline;gap:2px 8px;max-width:76%;text-align:center}\n.lzp-sc-tag b{font:600 .94em/1.4 var(--lzp-title);letter-spacing:.08em;color:var(--lzp-ink)}\n.lzp-sc-tag small{font-size:.78em;color:var(--lzp-ink3);font-family:var(--lzp-sans)}\n[data-lzp-theme=\"ivory\"] .lzp-sc-rule:first-child{background:linear-gradient(90deg,transparent,rgba(184,147,82,.65))}\n[data-lzp-theme=\"ivory\"] .lzp-sc-rule:last-child{background:linear-gradient(90deg,rgba(184,147,82,.65),transparent)}\n[data-lzp-theme=\"ivory\"] .lzp-sc-tag::before,[data-lzp-theme=\"ivory\"] .lzp-sc-tag::after{\n  content:\"◆\";font-size:.6em;color:var(--lzp-gold);align-self:center;opacity:.85;\n}\n[data-lzp-theme=\"minimal\"] .lzp-sc-rule{height:1px;background:#181818;opacity:.45}\n[data-lzp-theme=\"minimal\"] .lzp-sc-tag b::before{content:\"〔 \";color:var(--lzp-acc)}\n[data-lzp-theme=\"minimal\"] .lzp-sc-tag b::after{content:\" 〕\";color:var(--lzp-acc)}\n[data-lzp-theme=\"prism\"] .lzp-sc-rule:first-child{background:linear-gradient(90deg,transparent,#5EC8FF,#A682FF)}\n[data-lzp-theme=\"prism\"] .lzp-sc-rule:last-child{background:linear-gradient(90deg,#A682FF,#F278A8,transparent)}\n[data-lzp-theme=\"prism\"] .lzp-sc-tag{padding:2px 12px;border:1px solid rgba(255,255,255,.16);background:rgba(18,24,36,.72);border-radius:2px}\n\n/* ════════ 5. 心声折叠卡 <inner_voice> ════════ */\n[data-lzp-theme] .lzp-voice{\n  --lzp-face:clamp(30px,calc(var(--lzp-av,64px) * .56),48px);margin:.75em 0 !important;max-width:40em;\n  background:var(--lzp-card-bg);color:var(--lzp-ink2);\n  border:1px solid var(--lzp-card-edge);border-left:2.5px solid var(--lzp-acc);border-radius:3px;\n}\n[data-lzp-theme] .lzp-voice > summary{\n  display:flex;align-items:center;gap:10px;padding:7px 12px;cursor:pointer;list-style:none;color:var(--lzp-ink);\n}\n[data-lzp-theme] .lzp-voice > summary::-webkit-details-marker{display:none}\n[data-lzp-theme] .lzp-voice .lzp-face{border-width:1.5px;padding:2px}\n[data-lzp-theme] .lzp-voice .lzp-face-ticks{display:none}\n[data-lzp-theme] .lzp-vo-dots{display:inline-flex;gap:3px;align-items:center}\n[data-lzp-theme] .lzp-vo-dots i{width:4.5px;height:4.5px;border-radius:50%;background:var(--lzp-acc);opacity:.55}\n[data-lzp-theme] .lzp-vo-t small{color:var(--lzp-ink3)}\n[data-lzp-theme] .lzp-vo-b{\n  padding:4px 14px 12px calc(var(--lzp-face) + 22px);font-style:italic;line-height:1.82;color:var(--lzp-ink2);overflow-wrap:anywhere;\n}\n[data-lzp-theme] .lzp-vo-b p{margin:.25em 0}\n[data-lzp-theme][data-lzp-motion=\"full\"] .lzp-voice:not([open]) .lzp-vo-dots i{animation:lzpVo 1.5s ease-in-out infinite}\n[data-lzp-theme][data-lzp-motion=\"full\"] .lzp-voice .lzp-vo-dots i:nth-child(2){animation-delay:.2s}\n[data-lzp-theme][data-lzp-motion=\"full\"] .lzp-voice .lzp-vo-dots i:nth-child(3){animation-delay:.4s}\n@keyframes lzpVo{50%{opacity:1;transform:translateY(-2px)}}\n\n/* ════════ 6. 块标签素框 & 命数气运 <气运> / <结局>（对接龙族顶层 stat.气运） ════════ */\n.lzp-block{margin:1em 0;padding:.3em 0 .3em 1em;border-left:2px solid var(--lzp-line2)}\n.lzp-qy{--q:#8E867B;--q2:#C6BEB2}\n.lzp-qy[data-tier=\"彩\"]{--q:#C96B8C;--q2:#82A8F4}\n.lzp-qy[data-tier=\"金\"]{--q:#B88928;--q2:#E5C264}\n.lzp-qy[data-tier=\"红\"]{--q:#BE3E34;--q2:#E87A6D}\n.lzp-qy[data-tier=\"紫\"]{--q:#7D5BAE;--q2:#B696E8}\n.lzp-qy[data-tier=\"黄\"]{--q:#AE8A32;--q2:#DFBE68}\n.lzp-qy[data-tier=\"白\"]{--q:#8A8680;--q2:#BDB8B0}\n.lzp-qy[data-tier=\"厄\"]{--q:#9B433E;--q2:#CF706A}\n.lzp-qy[data-tier=\"绝\"]{--q:#A82424;--q2:#E45A5A}\n.lzp-qy-line{\n  position:relative;display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px;\n  padding:8px 14px;margin:.85em 0 !important;\n  background:var(--lzp-card-bg);border:1px solid var(--lzp-card-edge);border-left:3px solid var(--q);\n  border-radius:3px;color:var(--lzp-ink);line-height:1.72;\n}\n.lzp-qy-line > b{font-family:var(--lzp-title);font-weight:700;color:var(--q);letter-spacing:.06em;white-space:nowrap}\n[data-lzp-theme=\"prism\"] .lzp-qy-line > b,[data-lzp-polarity=\"dark\"] .lzp-qy-line > b{color:var(--q2)}\n.lzp-qy-line > span{color:var(--lzp-ink2)}\n.lzp-qy-blk{\n  position:relative;overflow:hidden;margin:1.1em 0 !important;padding:15px 18px 14px;\n  background:var(--lzp-card-bg);border:1px solid color-mix(in srgb,var(--q) 46%,var(--lzp-card-edge));\n  border-top:2px solid var(--q);border-radius:3px;color:var(--lzp-ink);\n}\n[data-lzp-theme=\"minimal\"] .lzp-qy-blk{border-radius:0;border-left:0;border-right:0;border-top:2.5px solid var(--q);border-bottom:1px solid var(--lzp-line2)}\n.lzp-qy-blk > header{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px;font-size:.78em;color:var(--lzp-ink2);letter-spacing:.14em}\n.lzp-qy-k{padding:1px 7px;border:1px solid color-mix(in srgb,var(--q) 55%,transparent);color:var(--q);font-weight:600}\n[data-lzp-theme=\"prism\"] .lzp-qy-k,[data-lzp-polarity=\"dark\"] .lzp-qy-k{color:var(--q2);border-color:color-mix(in srgb,var(--q2) 50%,transparent)}\n.lzp-qy-t{margin:2px 0 4px;font:700 1.32em/1.3 var(--lzp-title);letter-spacing:.08em;color:var(--lzp-ink)}\n.lzp-qy-t small{font-size:.66em;margin-left:6px;color:var(--q);font-weight:500}\n.lzp-qy-tr{display:flex;align-items:center;gap:8px;margin:4px 0 6px}\n.lzp-qy-chip{padding:2px 8px;font-size:.76em;border:1px solid var(--lzp-line2);color:var(--lzp-ink2)}\n.lzp-qy-chip.to{border-color:var(--q);color:var(--q);font-weight:700}\n[data-lzp-theme=\"prism\"] .lzp-qy-chip.to,[data-lzp-polarity=\"dark\"] .lzp-qy-chip.to{color:var(--q2);border-color:var(--q2)}\n.lzp-qy-arr{width:20px;height:1px;background:var(--q)}\n.lzp-qy-eff,.lzp-qy-who,.lzp-qy-warn,.lzp-qy-hint{margin:4px 0 !important;font-size:.86em;color:var(--lzp-ink2);line-height:1.6}\n.lzp-qy-warn{color:var(--q);font-weight:500}\n[data-lzp-theme=\"prism\"] .lzp-qy-warn,[data-lzp-polarity=\"dark\"] .lzp-qy-warn{color:var(--q2)}\n.lzp-qy-body{margin-top:8px;padding-top:8px;border-top:1px dashed var(--lzp-line)}\n.lzp-qy-st{margin-left:auto;display:inline-flex;gap:4px}\n.lzp-qy-st i{padding:1px 6px;border:1px solid var(--lzp-line);font-size:.9em;color:var(--lzp-ink3)}\n.lzp-qy-st i.on{border-color:var(--q);color:var(--q)}\n.lzp-qy-st i.cur{background:var(--q);color:#fff;font-weight:700}\n.lzp-qy-crack{position:absolute;right:10px;top:10px;width:120px;height:28px;opacity:.22;pointer-events:none;fill:none;stroke:var(--q);stroke-width:1.4}\n.lzp-qy-end dl{display:grid;grid-template-columns:52px minmax(0,1fr);gap:4px 10px;margin:8px 0;font-size:.88em}\n.lzp-qy-end dt{color:var(--lzp-ink3)}\n.lzp-qy-end dd{margin:0;color:var(--lzp-ink)}\n.lzp-qy-endf{margin-top:10px !important;font-size:.82em;color:var(--lzp-ink3);letter-spacing:.12em}\n\n/* ════════ 7. 克制微动效（仅最新楼层 [data-play] 播一次，历史与离屏自动静默） ════════ */\n@keyframes lzpRise{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}\n@keyframes lzpRuleIn{from{transform:scaleX(.2);opacity:0}to{transform:scaleX(1);opacity:1}}\n@keyframes lzpSweep{0%{opacity:0;transform:translateX(-110%)}25%{opacity:1}100%{opacity:0;transform:translateX(115%)}}\n@keyframes lzpWreathSpin{to{transform:rotate(360deg)}}\n@keyframes lzpPrismGlow{0%,100%{opacity:.82}50%{opacity:1}}\n[data-lzp-theme][data-lzp-motion=\"full\"] .lzp-story[data-play]{animation:lzpRise .42s var(--lzp-ease) both;animation-delay:var(--lzp-t,0s)}\n[data-lzp-theme][data-lzp-motion=\"full\"] .lzp-story[data-play] .lzp-st-div{transform-origin:center;animation:lzpRuleIn .55s var(--lzp-ease) both;animation-delay:var(--lzp-t,0s)}\n[data-lzp-theme][data-lzp-motion=\"full\"] .lzp-skill[data-play]{animation:lzpRise .45s var(--lzp-ease) both;animation-delay:var(--lzp-t,0s)}\n[data-lzp-theme][data-lzp-motion=\"full\"] .lzp-skill[data-play] .lzp-sk-sweep::before{animation:lzpSweep 1.1s var(--lzp-ease) both;animation-delay:calc(var(--lzp-t,0s) + .12s)}\n[data-lzp-theme=\"ivory\"][data-lzp-motion=\"full\"] .lzp-sk-wreath{transform-origin:50% 50%;animation:lzpWreathSpin 34s linear infinite}\n[data-lzp-theme=\"ivory\"][data-lzp-motion=\"full\"] .lzp-orn-tr{transform-origin:50% 50%;animation:lzpWreathSpin 90s linear infinite}\n[data-lzp-theme=\"prism\"][data-lzp-motion=\"full\"]::after{animation:lzpPrismGlow 5s ease-in-out infinite}\n[data-lzp-theme][data-lzp-motion=\"reduced\"] [data-play]{animation:lzpFade .24s ease-out both}\n@keyframes lzpFade{from{opacity:0}to{opacity:1}}\n[data-lzp-theme][data-lzp-motion=\"off\"],\n[data-lzp-theme][data-lzp-motion=\"off\"]::before,\n[data-lzp-theme][data-lzp-motion=\"off\"]::after,\n[data-lzp-theme][data-lzp-motion=\"off\"] :is([class*=\"lzp-\"],.lzp-vo-dots i,.lzp-ctrl *),\n[data-lzp-theme][data-lzp-motion=\"off\"] [class*=\"lzp-\"]::before,\n[data-lzp-theme][data-lzp-motion=\"off\"] [class*=\"lzp-\"]::after{\n  animation:none !important;transition:none !important;\n}\n.mes[data-lz-offscreen=\"1\"] [data-lzp-theme],\n.mes[data-lz-offscreen=\"1\"] [data-lzp-theme]::before,\n.mes[data-lz-offscreen=\"1\"] [data-lzp-theme]::after,\n.mes[data-lz-offscreen=\"1\"] [data-lzp-theme] :is([class*=\"lzp-\"],.lzp-vo-dots i,.lzp-ctrl *),\n.mes[data-lz-offscreen=\"1\"] [data-lzp-theme] [class*=\"lzp-\"]::before,\n.mes[data-lz-offscreen=\"1\"] [data-lzp-theme] [class*=\"lzp-\"]::after{\n  animation-play-state:paused !important;\n}\n@media (prefers-reduced-motion:reduce){\n  [data-lzp-theme],[data-lzp-theme]::before,[data-lzp-theme]::after,\n  [data-lzp-theme] :is([class*=\"lzp-\"],.lzp-vo-dots i,.lzp-ctrl *),\n  [data-lzp-theme] [class*=\"lzp-\"]::before,[data-lzp-theme] [class*=\"lzp-\"]::after{animation:none !important;transition:none !important}\n}\n\n/* ════════ 8. 窄屏响应式（手机与窄聊天气泡） ════════ */\n@container lzp (max-width:520px){\n  [data-lzp-theme]:not(html){padding:38px 14px 20px}\n  [data-lzp-theme][data-lzp-bg=\"native\"]:not(html){padding:36px 0 4px !important}\n  [data-lzp-theme=\"prism\"][data-lzp-host=\"dark\"]:not(html){padding:36px 0 4px}\n  .lzp-story{grid-template-columns:auto minmax(0,1fr);gap:4px 12px;padding-bottom:12px}\n  .lzp-st-mark{width:36px;height:36px;font-size:17px}\n  .lzp-st-no{grid-column:1 / -1;justify-content:flex-end;padding-top:2px}\n  .lzp-st-no-dig em{font-size:1.85em}\n  .lzp-say{--lzp-face:clamp(36px,calc(var(--lzp-av,64px) * .8),78px);gap:10px}\n  .lzp-col{max-width:calc(100% - var(--lzp-face) - 10px)}\n  .lzp-skill{gap:4px 12px;padding:15px 12px 14px}\n  .lzp-sk-em{width:56px;height:56px}\n  .lzp-sk-glyph{font-size:26px}\n  .lzp-sk-name{font-size:1.22em}\n  .lzp-sc-tag{max-width:84%}\n  .lzp-ctrl-btn{min-width:36px;min-height:36px;height:36px;padding:0 10px;justify-content:center}\n  .lzp-cp-size button{min-width:36px;width:36px;min-height:36px;height:36px}\n  .lzp-cp-seg button{min-height:34px;height:auto;padding:5px 4px}\n  .lzp-ctrl-pop{width:min(244px,calc(100cqw - 12px));max-width:calc(100cqw - 12px)}\n}";
const PROSE_CODE = "/* 龙族正文本体（ADR 0008）：象牙暖白 / 极简白 / 光学棱镜 三套独立正文画卷 + 书卷无框对白 + 龙族六类能力签 + 右上角 Aa 阅读控件。\n * 只管“文字 → 节点”与画卷外观/偏好；宿主（楼层脚本）负责取严格行首单行 <content>、取变量、流式挂载。\n * window.LZProse = { build, has, look, getPrefs, setPrefs, detach, THEMES, themeOf, pure }\n */\n(function () {\n  'use strict';\n  const SVGNS = 'http://www.w3.org/2000/svg';\n  const PREFS_KEY = 'lz-prose:v1';\n  const HUD_KEY = 'lz-dragon-raja-hud-v5';\n  const THEMES = ['ivory', 'minimal', 'prism'];\n  const FONTS = ['serif', 'sans', 'kai'];\n  const MOTIONS = ['full', 'reduced', 'off'];\n  const QUOTES = ['single', 'double', 'off'];\n  const HERO_ALIGNS = ['left', 'right'];\n  const DEFAULT_PREFS = { theme: 'ivory', fontSize: 15, font: 'serif', motion: 'full', nativeBg: false, avatarSize: 64, quote: 'single', heroAlign: 'left' };\n\n  function setAttrs(el, attrs) {\n    for (const k in attrs || {}) {\n      const v = attrs[k];\n      if (v == null || v === false) continue;\n      if (k === 'class') el.setAttribute('class', v);\n      else if (k === 'text') el.textContent = v;\n      else if (k === 'style') { for (const p in v) if (v[p] != null) el.style.setProperty(p, v[p]); }\n      else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);\n      else el.setAttribute(k, v === true ? '' : v);\n    }\n  }\n  function add(el, kids) {\n    for (const c of kids.flat(Infinity)) {\n      if (c == null || c === false || c === '') continue;\n      el.append(c.nodeType ? c : document.createTextNode(String(c)));\n    }\n    return el;\n  }\n  const h = (tag, attrs, ...kids) => { const el = document.createElement(tag); setAttrs(el, attrs); return add(el, kids); };\n  const sv = (tag, attrs, ...kids) => { const el = document.createElementNS(SVGNS, tag); setAttrs(el, attrs); return add(el, kids); };\n  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));\n  const entries = (o) => Object.entries(o && typeof o === 'object' ? o : {});\n  const SEP = /[\\s·•・.\\-_]/u;\n  function sharedDict() {\n    try {\n      if (typeof window !== 'undefined' && window && window.__LZ_SHARED_DICT__ && typeof window.__LZ_SHARED_DICT__ === 'object') {\n        return window.__LZ_SHARED_DICT__;\n      }\n      if (typeof window !== 'undefined' && window && window.parent && window.parent !== window && window.parent.__LZ_SHARED_DICT__) {\n        return window.parent.__LZ_SHARED_DICT__;\n      }\n    } catch (_) { /* 离线或跨域安全降级 */ }\n    return null;\n  }\n\n  /* ═══════════════ 0. 独立正文偏好管理与开放主题注册表（与状态栏彻底解耦） ═══════════════ */\n  function themeReg() {\n    if (typeof window !== 'undefined' && window) {\n      if (window.__LZ_THEMES__) return window.__LZ_THEMES__;\n      if (window.LZThemeSandbox && typeof window.LZThemeSandbox.installThemeRegistry === 'function') {\n        return window.LZThemeSandbox.installThemeRegistry(window);\n      }\n    }\n    return null;\n  }\n  function customProseThemes() {\n    const r = themeReg();\n    return r && typeof r.listProse === 'function' ? r.listProse() : [];\n  }\n  function proseThemeDef(id) {\n    if (!id || THEMES.includes(id)) return null;\n    const r = themeReg();\n    return r && typeof r.getProse === 'function' ? r.getProse(id) : null;\n  }\n  function isValidProseTheme(id) {\n    return THEMES.includes(id) || !!proseThemeDef(id);\n  }\n  function proseThemePolarity(id) {\n    if (id === 'prism') return 'dark';\n    if (id === 'ivory' || id === 'minimal') return 'light';\n    const d = proseThemeDef(id);\n    return d && d.polarity === 'dark' ? 'dark' : 'light';\n  }\n  function normPrefs(raw) {\n    const o = raw && typeof raw === 'object' ? raw : {};\n    const fs = Number(o.fontSize);\n    const av = Number(o.avatarSize);\n    return {\n      theme: isValidProseTheme(o.theme) ? o.theme : DEFAULT_PREFS.theme,\n      fontSize: Number.isFinite(fs) ? clamp(Math.round(fs), 13, 20) : DEFAULT_PREFS.fontSize,\n      font: FONTS.includes(o.font) ? o.font : DEFAULT_PREFS.font,\n      motion: MOTIONS.includes(o.motion) ? o.motion : DEFAULT_PREFS.motion,\n      nativeBg: Boolean(o.nativeBg),\n      avatarSize: Number.isFinite(av) ? clamp(Math.round(av), 40, 96) : DEFAULT_PREFS.avatarSize,\n      quote: QUOTES.includes(o.quote) ? o.quote : DEFAULT_PREFS.quote,\n      heroAlign: HERO_ALIGNS.includes(o.heroAlign) ? o.heroAlign : DEFAULT_PREFS.heroAlign,\n    };\n  }\n  function detectNativeSurface() {\n    try {\n      if (typeof document === 'undefined' || typeof window === 'undefined' || !window.getComputedStyle) return 'dark';\n      const hostEl = document.querySelector('#chat .mes_text') || document.getElementById('chat') || document.getElementById('pv-app') || document.body;\n      if (!hostEl) return 'dark';\n      const pv = hostEl.closest && hostEl.closest('[data-chat]');\n      if (pv && (pv.dataset.chat === 'light' || pv.dataset.chat === 'dark')) return pv.dataset.chat;\n      const m = /rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/u.exec(window.getComputedStyle(hostEl).color || '');\n      if (!m) return 'dark';\n      return (0.2126 * Number(m[1]) + 0.7152 * Number(m[2]) + 0.0722 * Number(m[3])) / 255 > 0.5 ? 'dark' : 'light';\n    } catch (_) { return 'dark'; }\n  }\n  let memPrefs = null;\n  let storageBroken = false;\n  function getPrefs() {\n    if (!storageBroken) {\n      try {\n        if (typeof localStorage !== 'undefined') {\n          const s = localStorage.getItem(PREFS_KEY);\n          if (s) return normPrefs(JSON.parse(s));\n        }\n      } catch (_) { storageBroken = true; }\n    }\n    return Object.assign({}, memPrefs || DEFAULT_PREFS);\n  }\n  function syncToolbarDom(wrap, p) {\n    if (!wrap || !p) return;\n    const pop = wrap.querySelector(':scope > .lzp-ctrl-pop');\n    if (!pop) return;\n    for (const b of pop.querySelectorAll('button[data-lzp-act=\"theme\"]')) {\n      const v = String(b.dataset.k === p.theme);\n      if (b.getAttribute('aria-pressed') !== v) b.setAttribute('aria-pressed', v);\n    }\n    for (const b of pop.querySelectorAll('button[data-lzp-act=\"bg\"]')) {\n      const v = String((b.dataset.bg === 'native') === !!p.nativeBg);\n      if (b.getAttribute('aria-pressed') !== v) b.setAttribute('aria-pressed', v);\n    }\n    for (const b of pop.querySelectorAll('button[data-lzp-act=\"font\"]')) {\n      const v = String(b.dataset.k === p.font);\n      if (b.getAttribute('aria-pressed') !== v) b.setAttribute('aria-pressed', v);\n    }\n    for (const b of pop.querySelectorAll('button[data-lzp-act=\"motion\"]')) {\n      const v = String(b.dataset.k === p.motion);\n      if (b.getAttribute('aria-pressed') !== v) b.setAttribute('aria-pressed', v);\n    }\n    for (const b of pop.querySelectorAll('button[data-lzp-act=\"quote\"]')) {\n      const v = String(b.dataset.k === p.quote);\n      if (b.getAttribute('aria-pressed') !== v) b.setAttribute('aria-pressed', v);\n    }\n    for (const b of pop.querySelectorAll('button[data-lzp-act=\"hero-align\"]')) {\n      const v = String(b.dataset.k === p.heroAlign);\n      if (b.getAttribute('aria-pressed') !== v) b.setAttribute('aria-pressed', v);\n    }\n    const fsLabel = pop.querySelector('[data-lzp-fs-lbl]');\n    const fsSlider = pop.querySelector('input[data-lzp-act=\"fs-range\"]');\n    const fsTxt = p.fontSize + 'px';\n    if (fsLabel && fsLabel.textContent !== fsTxt) fsLabel.textContent = fsTxt;\n    if (fsSlider && fsSlider.value !== String(p.fontSize)) fsSlider.value = String(p.fontSize);\n    const avLabel = pop.querySelector('[data-lzp-av-lbl]');\n    const avSlider = pop.querySelector('input[data-lzp-act=\"av-range\"]');\n    const avTxt = p.avatarSize + 'px';\n    if (avLabel && avLabel.textContent !== avTxt) avLabel.textContent = avTxt;\n    if (avSlider && avSlider.value !== String(p.avatarSize)) avSlider.value = String(p.avatarSize);\n  }\n  function syncAllControls(prefs) {\n    if (typeof document === 'undefined') return;\n    if (document.documentElement.dataset.lzpRoot !== prefs.theme) document.documentElement.dataset.lzpRoot = prefs.theme;\n    if (prefs.nativeBg) {\n      if (document.documentElement.dataset.lzpBg !== 'native') document.documentElement.dataset.lzpBg = 'native';\n    } else if (document.documentElement.dataset.lzpBg != null) {\n      delete document.documentElement.dataset.lzpBg;\n    }\n    const hostSurf = detectNativeSurface();\n    if (document.documentElement.dataset.lzpHost !== hostSurf) document.documentElement.dataset.lzpHost = hostSurf;\n    const pol = proseThemePolarity(prefs.theme);\n    const surf = prefs.nativeBg ? hostSurf : pol;\n    const customOrn = proseThemeDef(prefs.theme)?.ornamentSvg || '';\n    const fsVal = prefs.fontSize + 'px', avVal = prefs.avatarSize + 'px';\n    for (const box of document.querySelectorAll('[data-lzp-theme]')) {\n      if (box === document.documentElement) continue;\n      if (box.dataset.lzpTheme !== prefs.theme) box.dataset.lzpTheme = prefs.theme;\n      if (box.dataset.lzpPolarity !== pol) box.dataset.lzpPolarity = pol;\n      if (box.dataset.lzpFont !== prefs.font) box.dataset.lzpFont = prefs.font;\n      if (box.dataset.lzpMotion !== prefs.motion) box.dataset.lzpMotion = prefs.motion;\n      if (box.dataset.lzpQuote !== prefs.quote) box.dataset.lzpQuote = prefs.quote;\n      if (box.dataset.lzpHero !== prefs.heroAlign) box.dataset.lzpHero = prefs.heroAlign;\n      if (box.dataset.lzpSurface !== surf) box.dataset.lzpSurface = surf;\n      if (box.dataset.lzpHost !== hostSurf) box.dataset.lzpHost = hostSurf;\n      if (prefs.nativeBg) { if (box.dataset.lzpBg !== 'native') box.dataset.lzpBg = 'native'; }\n      else if (box.dataset.lzpBg != null) delete box.dataset.lzpBg;\n      if (box.style.getPropertyValue('--lzp-fs') !== fsVal) box.style.setProperty('--lzp-fs', fsVal);\n      if (box.style.getPropertyValue('--lzp-av') !== avVal) box.style.setProperty('--lzp-av', avVal);\n      const cOrn = box.querySelector(':scope > .lzp-orn > .lzp-orn-custom');\n      if (cOrn && cOrn.__lzSvg !== customOrn) { cOrn.__lzSvg = customOrn; cOrn.innerHTML = customOrn; }\n      const ctrl = box.querySelector(':scope > .lzp-ctrl');\n      if (ctrl) syncToolbarDom(ctrl, prefs);\n    }\n  }\n  function setPrefs(patch) {\n    const next = normPrefs(Object.assign(getPrefs(), patch || {}));\n    memPrefs = next;\n    try {\n      if (typeof localStorage !== 'undefined') {\n        localStorage.setItem(PREFS_KEY, JSON.stringify(next));\n        storageBroken = false;\n      }\n    } catch (_) { storageBroken = true; }\n    syncAllControls(next);\n    try {\n      if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function' && typeof CustomEvent === 'function') {\n        window.dispatchEvent(new CustomEvent('lz-prose-prefs-changed', { detail: next }));\n        window.dispatchEvent(new CustomEvent('lzp-prefs-changed', { detail: next }));\n      }\n    } catch (_) { /* ignore */ }\n    return next;\n  }\n\n  /* ═══════════════ 1. 数字、龙族血统/言灵/炼金阶位色盘与内置言灵表 ═══════════════ */\n  const DIGIT = { 零: 0, 〇: 0, 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };\n  const UNIT = { 十: 10, 百: 100, 千: 1000 };\n  const half = (t) => String(t == null ? '' : t).replace(/[０-９]/gu, (d) => String.fromCharCode(d.charCodeAt(0) - 0xfee0));\n  function cnNumber(text) {\n    const s = half(text).replace(/[,，\\s]/gu, '');\n    if (!s) return null;\n    const m = /^(\\d+(?:\\.\\d+)?)(十万|百万|千万|万|千|百|亿)?$/u.exec(s);\n    if (m) return Math.round(parseFloat(m[1]) * ({ 百: 100, 千: 1e3, 万: 1e4, 十万: 1e5, 百万: 1e6, 千万: 1e7, 亿: 1e8 }[m[2]] || 1));\n    let total = 0, section = 0, num = 0;\n    for (const ch of s) {\n      if (ch in DIGIT) num = DIGIT[ch];\n      else if (ch in UNIT) { section += (num || 1) * UNIT[ch]; num = 0; }\n      else if (ch === '万') { total += (section + num || 1) * 1e4; section = 0; num = 0; }\n      else if (ch === '亿') { total = (total + section + num || 1) * 1e8; section = 0; num = 0; }\n      else return null;\n    }\n    return total + section + num;\n  }\n  const CN = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];\n  const cnOrdinal = (n) => (n >= 1 && n <= 10 ? CN[n] : n > 10 && n < 20 ? '十' + CN[n - 10] : String(n));\n\n  // 复用斗罗原装校准色值曲线（银灰白 → 琥珀金黄 → 紫晶 → 曜石黑 → 绯红 → 灿金 → 神辉彩金），映射到龙族血统/序列/品质\n  const TIER_PALETTE = {\n    silver:  { color: '#CFC8B8', dark: false, band: '常阶' },\n    amber:   { color: '#D6A438', dark: false, band: '初阶' },\n    purple:  { color: '#845CC0', dark: false, band: '高阶' },\n    obsidian:{ color: '#26242C', dark: true,  band: '死侍' },\n    crimson: { color: '#B4262F', dark: false, band: '高危' },\n    gold:    { color: '#D9A636', dark: false, band: '君王' },\n    divine:  { color: '#E8C25A', dark: false, band: '神权', rainbow: true },\n  };\n  const QUALITY_TIER = {\n    常规: 'silver', 精良: 'silver', 炼金: 'amber', 高阶炼金: 'purple',\n    传奇炼金: 'crimson', 王权级: 'gold', 神话级: 'divine',\n  };\n  const LOCAL_SPELL_BOOK = {\n    冬: { seq: 1, lineage: '青铜与火', effect: '汲取周遭热量制造低温霜冻领域，迟滞敌方动作并冻结流体' },\n    催眠: { seq: 14, lineage: '白王精神', effect: '以温和龙文韵律诱导低血统目标或凡人陷入恍惚与睡眠' },\n    阴雷: { seq: 17, lineage: '天空与风', effect: '操控潮湿空气中的低频静电与暗雷电弧麻痹神经或干扰电子设备' },\n    蛇: { seq: 18, lineage: '天空与风', effect: '释放无形电波蛇群探测地形并建立心灵通话' },\n    钥匙: { seq: 22, lineage: '白王精神', effect: '感知并拨动精密机械锁芯与初级炼金门禁结构' },\n    王之侍: { seq: 27, lineage: '黑王衍生', effect: '唤醒对王权的绝对服从与古老亲卫战技共鸣' },\n    炽日: { seq: 28, lineage: '青铜与火', effect: '释放刺目强光与灼热辐射剥夺视野' },\n    阴流: { seq: 35, lineage: '天空与风', effect: '操控微风气流偏转暗器与子弹弹道，辅助无声滑翔' },\n    鬼魂: { seq: 37, lineage: '白王精神', effect: '极度压低心跳呼吸与热源特征隐入环境死角' },\n    戒律: { seq: 39, lineage: '精神封禁', effect: '压制领域内一切低于施术者血统者的言灵活化' },\n    镰鼬: { seq: 59, lineage: '天空与风', effect: '放出风妖群全方位捕捉声波与气流轨迹' },\n    天演: { seq: 66, lineage: '白王精神', effect: '大脑超频构建树状推演模型穷举全局最优解' },\n    冥照: { seq: 69, lineage: '海洋与水', effect: '扭曲周身光线折射实现光学隐匿潜行' },\n    吸血镰: { seq: 71, lineage: '天空与风', effect: '镰鼬狂化进阶，无形风刃高速撕裂猎物吸血' },\n    刹那: { seq: 72, lineage: '天空与风', effect: '几何级数倍增爆发速度，瞬息斩出残影连击' },\n    风王之瞳: { seq: 74, lineage: '天空与风', effect: '局部气压塌缩卷起毁灭性龙卷风柱' },\n    无尘之地: { seq: 81, lineage: '天空与风', effect: '展开高密度斥力球形真空护盾排斥外物入侵' },\n    剑御: { seq: 82, lineage: '青铜与火', effect: '以磁场力线远程御使金属刀剑集群杀伐' },\n    时间零: { seq: 84, lineage: '时间权柄', effect: '延缓领域内时间流速，令施术者独享绝对快慢差' },\n    青铜御座: { seq: 87, lineage: '青铜与火', effect: '骨骼肌肉高密度金属化暴涨如青铜巨兽，赋予恐怖巨力与防护' },\n    君焰: { seq: 89, lineage: '青铜与火', high: true, danger: '高危', effect: '高温高压气体瞬时爆轰，掀起焚城烈焰冲击波' },\n    王权: { seq: 91, lineage: '白王皇血', high: true, danger: '高危', effect: '成百上千倍重力场轰然镇压领域内一切生灵' },\n    因陀罗: { seq: 94, lineage: '天空与风', high: true, danger: '高危', effect: '引动大气电离劈落毁天灭地的雷霆风暴' },\n    天地为炉: { seq: 96, lineage: '青铜与火', high: true, danger: '高危', effect: '展开无形高温磁炉瞬熔周遭金属并凭空锻铸百兵利刃' },\n    黑日: { seq: 110, lineage: '青铜与火', high: true, danger: '绝密', effect: '凝聚吞噬光热与生机的漆黑烈日焚灭敌群' },\n    审判: { seq: 111, lineage: '白王系', high: true, danger: '绝密', effect: '对领域内目标下达死亡概念切割命令，万物断绝' },\n    莱茵: { seq: 112, lineage: '周期绝唱', high: true, danger: '绝密', effect: '燃尽龙血引爆堪比热核聚变的毁灭白光' },\n    烛龙: { seq: 114, lineage: '青铜与火', high: true, danger: '绝密', effect: '青铜与火之王灭世终极言灵，熔毁大地与山河' },\n    归墟: { seq: 115, lineage: '海洋与水', high: true, danger: '绝密', effect: '掀动深渊海眼般的万钧漩涡与潮汐崩塌，将舰队与陆架拖入无底归墟' },\n    湿婆业舞: { seq: 117, lineage: '大地与山', high: true, danger: '绝密', effect: '大地与山之王毁灭之舞，引发板块崩解与生态归零' },\n    神谕: { seq: 121, lineage: '白王系', high: true, danger: '绝密', effect: '精神元素极致支配，直接改写认知与灵魂意志' },\n    精神侧写: { seq: null, lineage: '特殊精神天赋', effect: '龙血潜能转化为洞穿现场痕迹与预判死角的高维侧写' },\n    镜瞳: { seq: null, lineage: '白王精神', effect: '洞穿并镜像复刻万物的构造原理与言灵矩阵' },\n    金刚界: { seq: null, lineage: '大地与山', effect: '构筑金石般厚重的不动防御壁障与体表刚化力场' },\n    鬼胜: { seq: null, lineage: '白王皇血', effect: '极东猛鬼血脉激昂战吼，拔高痛觉耐受与爆发肌力' },\n    不要死: { seq: null, lineage: '生命权柄', high: true, danger: '高危', effect: '强行锁死濒死者的生命体征，逆转死亡坠落' },\n    风暴角: { seq: null, lineage: '天空与风', high: true, danger: '高危', effect: '吹响撕裂极地冰海与云层的暴风号角' },\n    梦貘: { seq: null, lineage: '白王系', high: true, danger: '高危', effect: '编织多重深层噩梦迷宫囚禁并瓦解目标心智' },\n    八岐: { seq: null, lineage: '白王血裔', high: true, danger: '绝密', effect: '解放白王圣骸基因蜕变为八首神魔形态' },\n    皇帝: { seq: null, lineage: '黑王权柄', high: true, danger: '绝密', effect: '诸龙始祖至高威压，令万血俯首、言灵熄灭' },\n    九婴: { seq: null, lineage: '水火双极', high: true, danger: '绝密', effect: '水火狂暴交织的远古龙王级灾厄领域' },\n  };\n  function getSpellBook() {\n    const sd = sharedDict();\n    const shared = sd && sd.SPELL_BOOK && typeof sd.SPELL_BOOK === 'object' ? sd.SPELL_BOOK : null;\n    if (!shared) return LOCAL_SPELL_BOOK;\n    const merged = Object.assign({}, LOCAL_SPELL_BOOK);\n    for (const [k, v] of Object.entries(shared)) {\n      if (!v || typeof v !== 'object') continue;\n      const local = LOCAL_SPELL_BOOK[k];\n      const rawDanger = v.danger || v.危险等级 || '';\n      merged[k] = {\n        seq: v.seq !== undefined ? v.seq : (v.序列 !== undefined ? v.序列 : (local ? local.seq : null)),\n        lineage: v.lineage || v.element || v.王系 || (local ? local.lineage : ''),\n        high: Boolean(v.high !== undefined ? v.high : (v.highRisk !== undefined ? v.highRisk : (v.高危 !== undefined ? v.高危 : (local && local.high)))),\n        danger: rawDanger && rawDanger !== '常规' ? rawDanger : (local && local.danger ? local.danger : ''),\n        effect: v.effect || v.效果 || (local ? local.effect : ''),\n      };\n    }\n    return merged;\n  }\n\n  function tierBySpell(seq, high, danger, lineage) {\n    if (/黑王|白王/.test(String(lineage || '')) && (seq == null || seq >= 111)) return seq >= 120 || /皇帝|神谕/.test(String(danger || '')) ? TIER_PALETTE.divine : TIER_PALETTE.gold;\n    if (danger === '绝密' || (typeof seq === 'number' && seq >= 101)) return seq >= 120 ? TIER_PALETTE.divine : TIER_PALETTE.gold;\n    if (high || danger === '高危' || (typeof seq === 'number' && seq >= 89)) return TIER_PALETTE.crimson;\n    if (typeof seq === 'number' && seq >= 59) return TIER_PALETTE.purple;\n    if (typeof seq === 'number' && seq > 0) return TIER_PALETTE.amber;\n    return high ? TIER_PALETTE.crimson : TIER_PALETTE.purple;\n  }\n\n  function parseSaidTier(raw) {\n    const s = half(String(raw || '')).trim();\n    if (!s) return null;\n    const hex = s.match(/^#(?:[0-9a-f]{6}|[0-9a-f]{3})$/iu);\n    if (hex) return { color: hex[0].toUpperCase(), dark: false, band: '异色', text: '' };\n    const seqM = /(?:序列\\s*)?(\\d{1,3})\\s*号?/u.exec(s);\n    if (seqM && !/年|度|级/.test(s)) {\n      const n = Number(seqM[1]);\n      const t = tierBySpell(n, n >= 89, n >= 101 ? '绝密' : n >= 89 ? '高危' : '', s);\n      return { ...t, seq: n, text: `序列 ${n}` };\n    }\n    if (/黑王|白王|神话|终极|双生/u.test(s)) return { ...TIER_PALETTE.divine, text: s };\n    if (/初代种|龙王|君主|君王|王权|绝密/u.test(s)) return { ...TIER_PALETTE.gold, text: s };\n    if (/高危|S级|超限|皇血|四度|三度|传奇|次代种/u.test(s)) return { ...TIER_PALETTE.crimson, text: s };\n    if (/死侍|失控|侵蚀/u.test(s)) return { ...TIER_PALETTE.obsidian, text: s };\n    if (/A级|高阶|二度|三代种|四代种|亚龙/u.test(s)) return { ...TIER_PALETTE.purple, text: s };\n    if (/[BC]级|一度|炼金/u.test(s)) return { ...TIER_PALETTE.amber, text: s };\n    if (/[DEF]级|常规|精良|人类|普通/u.test(s)) return { ...TIER_PALETTE.silver, text: s };\n    return { ...TIER_PALETTE.purple, text: s };\n  }\n\n  function rimByProfile(species, generation, rating) {\n    const sp = String(species || ''), gen = String(generation || ''), rt = String(rating || '');\n    if (/黑王|白王|双生合体/u.test(sp + gen)) return TIER_PALETTE.divine.color;\n    if (/纯血龙族|初代种|次代种|三代种|四代种|龙王/u.test(sp + gen)) return TIER_PALETTE.gold.color;\n    if (/死侍/u.test(sp)) return TIER_PALETTE.obsidian.color;\n    if (/超限|^S$/iu.test(rt) || /超限|S级|皇血|影皇/u.test(sp)) return TIER_PALETTE.crimson.color;\n    if (/^A$/iu.test(rt) || /A级|亚龙种|特殊生命/u.test(sp)) return TIER_PALETTE.purple.color;\n    if (/^[BC]$/iu.test(rt) || /[BC]级|混血种/u.test(sp)) return TIER_PALETTE.amber.color;\n    if (/^[DEF]$/iu.test(rt) || /人类|[DEF]级/u.test(sp)) return TIER_PALETTE.silver.color;\n    return null;\n  }\n\n  /* ═══════════════ 2. 状态栏 165 套头像图床与换肤/裁剪实时同步 ═══════════════ */\n  const GH_REPO = '1798547983tt/NEW-Dragon-Raja';\n  const GH_JSD = 'https://cdn.jsdelivr.net/gh/' + GH_REPO + '@main/statusbar/';\n  const GH_WSRV = 'https://wsrv.nl/?url=raw.githubusercontent.com/' + GH_REPO + '/main/statusbar/';\n  const GH_RAW = 'https://raw.githubusercontent.com/' + GH_REPO + '/main/statusbar/';\n  const ghUrls = (rel) => /^data:image\\//i.test(String(rel || '')) ? [rel] : [GH_JSD + rel, GH_WSRV + rel, GH_RAW + rel];\n\n  const LOCAL_SKIN_GROUPS = {\n    路明非: ['LZ-001','LZ-002','LZ-003','LZ-004','LZ-005','LZ-006','LZ-007','LZ-008','LZ-009','LZ-010','LZ-011','LZ-012','LZ-013'],\n    楚子航: ['LZ-014','LZ-015','LZ-016','LZ-017','LZ-018','LZ-019'],\n    恺撒: ['LZ-020','LZ-021','LZ-022','LZ-023','LZ-024','LZ-025'],\n    诺诺: ['LZ-026','LZ-027','LZ-028','LZ-029','LZ-030','LZ-031','LZ-032','LZ-033','LZ-034','LZ-035','LZ-036'],\n    上杉绘梨衣: ['LZ-037','LZ-038','LZ-039','LZ-040','LZ-041','LZ-042','LZ-043','LZ-044','LZ-045','LZ-046','LZ-047'],\n    夏弥: ['LZ-048','LZ-049','LZ-050','LZ-051','LZ-052','LZ-053','LZ-054'],\n    耶梦加得: ['LZ-055','LZ-056','LZ-057','LZ-058'],\n    零: ['LZ-059','LZ-060','LZ-061','LZ-062','LZ-063','LZ-064','LZ-065','LZ-066','LZ-067'],\n    苏恩曦: ['LZ-068','LZ-069','LZ-070','LZ-071','LZ-072','LZ-073','LZ-074'],\n    酒德麻衣: ['LZ-075','LZ-076','LZ-077','LZ-078','LZ-079','LZ-080','LZ-081'],\n    酒德亚纪: ['LZ-082','LZ-083'],\n    苏茜: ['LZ-084','LZ-085','LZ-086','LZ-087'],\n    矢吹樱: ['LZ-088','LZ-089','LZ-090','LZ-091'],\n    樱井小暮: ['LZ-092','LZ-093','LZ-094','LZ-095'],\n    樱井七海: ['LZ-096','LZ-097'],\n    乔薇尼: ['LZ-098','LZ-099'],\n    诺玛: ['LZ-100','LZ-101','LZ-102'],\n    诺玛EVA: ['LZ-103','LZ-104','LZ-105','LZ-106'],\n    辉夜姬: ['LZ-107'],\n    源稚生: ['LZ-108','LZ-109','LZ-110','LZ-111','LZ-112','LZ-113'],\n    源稚女: ['LZ-114','LZ-115','LZ-116','LZ-117'],\n    风间琉璃: ['LZ-118','LZ-119','LZ-120','LZ-121'],\n    上杉越: ['LZ-122','LZ-123','LZ-124'],\n    昂热: ['LZ-125','LZ-126'],\n    芬格尔: ['LZ-127','LZ-128','LZ-129'],\n    守夜人: ['LZ-130'],\n    帕西: ['LZ-131','LZ-132'],\n    古德里安: ['LZ-133'],\n    曼施坦因: ['LZ-134'],\n    施耐德: ['LZ-135'],\n    曼斯: ['LZ-136'],\n    富山雅史: ['LZ-137'],\n    叶胜: ['LZ-138'],\n    楚天骄: ['LZ-139','LZ-140','LZ-141'],\n    赫尔佐格: ['LZ-142'],\n    路鸣泽: ['LZ-143','LZ-144','LZ-145','LZ-146','LZ-147','LZ-148','LZ-149','LZ-150'],\n    诺顿: ['LZ-151','LZ-152','LZ-153'],\n    康斯坦丁: ['LZ-154','LZ-155','LZ-156','LZ-157'],\n    芬里厄: ['LZ-158','LZ-159','LZ-160'],\n    塞尔玛: ['LZ-161'],\n    万博倩: ['LZ-162'],\n    奇兰: ['LZ-163'],\n    雷蒙德: ['LZ-164'],\n    高幂: ['LZ-165'],\n  };\n  const LOCAL_CHAR_GROUP_ALIAS = {\n    绘梨衣: '上杉绘梨衣', 陈墨瞳: '诺诺', '恺撒·加图索': '恺撒', 凯撒: '恺撒',\n    耶梦加德: '耶梦加得', 雷娜塔: '零', 蕾娜塔: '零', Renata: '零', 麻衣: '酒德麻衣', 亚纪: '酒德亚纪', 樱: '矢吹樱',\n    '诺玛·劳恩斯': '诺玛', '诺玛 EVA': '诺玛EVA', EVA: '诺玛EVA', Eva: '诺玛EVA',\n    '希尔伯特·让·昂热': '昂热', '芬格尔·冯·弗林斯': '芬格尔',\n    弗拉梅尔: '守夜人', '尼古拉斯·弗拉梅尔': '守夜人', 副校长: '守夜人',\n    曼因: '曼施坦因', '卡尔·德·曼施坦因': '曼施坦因', '冯·施耐德': '施耐德', '曼斯·龙德施泰特': '曼斯',\n    '帕西·加图索': '帕西', 王将: '赫尔佐格', 零号: '路鸣泽',\n  };\n  function getSkinGroups() {\n    const sd = sharedDict();\n    const shared = sd && sd.SKIN_GROUPS && typeof sd.SKIN_GROUPS === 'object' ? sd.SKIN_GROUPS : null;\n    if (!shared) return LOCAL_SKIN_GROUPS;\n    const merged = Object.assign({}, LOCAL_SKIN_GROUPS);\n    for (const [grp, val] of Object.entries(shared)) {\n      if (Array.isArray(val)) merged[grp] = val.slice();\n      else if (val && Array.isArray(val.skins)) {\n        const ids = val.skins.map((item) => (Array.isArray(item) ? item[0] : item)).filter(Boolean);\n        if (ids.length) merged[grp] = ids;\n      }\n    }\n    return merged;\n  }\n  function getCharGroupAlias() {\n    const sd = sharedDict();\n    const shared = sd && sd.CHAR_GROUP_ALIAS && typeof sd.CHAR_GROUP_ALIAS === 'object' ? sd.CHAR_GROUP_ALIAS : null;\n    return shared ? Object.assign({}, LOCAL_CHAR_GROUP_ALIAS, shared) : LOCAL_CHAR_GROUP_ALIAS;\n  }\n  const DEFAULT_ONLY_AVATARS = {\"林年\":\"data:image/webp;base64,UklGRlg5AABXRUJQVlA4IEw5AACQDwGdASpoAWgBPmEskkckIiqmpJMLKVAMCWdtmOU2oI7ef9V6uwvsVRWkQRE1gWZgpLeO8M1wY9py5pfe9/mA7gW4Z8z/md+pD0Df2q66j0OfNY9Yyf19Q/yHYE/b9AfqPgZ/MvzD/N/x3qN4n8A73J/v+Dj6r93PUU8Ef9HxadaTxX7Af8//un/a9jf+z5Jfp/sH/0j/QftB7tf+r+3HpO+vf2v+Az+df3//udk394PacJVYcjkzFMoFfIIJq4A35XiFfWtYucSFZGQoeqow/yTisR5mEIEMOFq5IeiOFtKJsdQ2hSzh9v6eJxGnU45ntw4gW9fJkHdbUzAGMSkG/OaKCBZn9J3z35RM1GhPesCITBbjZG1x52+iaAtzokPSVmfFXvlkBhZca33GJm/LZpFTdYwmN0NTu1J6dWZcDl1UTNujUU+ZzzQyQVTLvVLZQhP4Fs7+AT2qJRyxGTG0ytMoeh3+Ew0nWm5RaXzUE2jKsjDEu0sDLl7lY8xVrJd8x3TwLs8UjYZPujLzkb8tF5qEG6DRY4GqU8Ld9pXhPtpGBF4QY+Ec/Yp20bQ51sc3R9eeqqgKxU7uRyNbSNbEyW/K8eWTsGPhbg5exbs0ls/hDD4el5oTPYAoczCvKLL2icnr4rZbVBCuMW+/PrlVbrRW9sQQiGrH3Fr6mFtGRy3bhIGDczIth7TlVU+LNwobdpNJWSXzbr2VSrSoM1UcqFHjjJTRA44UHN6axj6weBdAQOf6Kny0pvWALK1ml6cguwCzrnIpsmN03I0ylLwHAom2ozxTSemamHld+qM3avGpZ+N/fU+PAyROrKmTX87EPCZYvU3YNUjCMHdqC7iG9VO6G22ErueW8eoVMteHu5wsvnP4y7xD0QPML/E5BpPOsrW+S76KeGBiHYivfc63LHAc0vlWN6iGtcJjxzYyExNarQmRgvme7vPyNGUXcW3etnlasT8NYQvBAfljRr+m4q0UtW1SNa46e+HBsBvXIcW7sUNLk5QssZ1yahOjyE29jx1rOMOkMoSIvOsXVl0KTP2jOmNO6dQcmIld4OOAvIsQWM/ouIqoMmBoGpCMqmaNyb20cNfLxGXhBijagynApUTGNRHQtgvtIrB1IqpDM2OcV8RSkq4ZKRFbqpYlhd1UJIVVNJVJvWDCk1KPtCEmshuaObzAIcgtBuJQ80QQf03wH9DwX5vqYffnm7JKFH58iJiwTZ7B2f/hr5WNCx4MfHVBvOehSf12uERdo1OfjQrx7TjCAkYHJrP8JL+59nLWqTxZlU/vH4WyvS90NfhGmimPX1Z0JExjMG/ebvlV5vZ/PgLB4HiZP7s/2JrHeFPMs4rFp645oemIx9fdJ6bvAsrMKjHwn8LQkmferKSqI4pfe/gMVS0Xtzq6AW7ErCdgon7IXdjcDja6wN5F2YDvikwmxsxWXcvJgqwGzTianqcyOc6ClqZTplkZ2lTfQN9z0GiIkWLlNTYgk/lpAutSBnpZs5bHzHBagqqMmfI+W0Fo8choygYyedoGKKCR/E8qDP8ZpgkOX3ysXz33y0ICHMBoJj8biBORRxYxOQK8RIXbLBgVzUxi/jsge0VDYQAhkJ33YuzyuurpNSxHeX8JT3nfapDI+O3pWid0C/CerO+46hmYLop71UrObYxeenBtJfBxOdK9ckvjxPFp3G93P0ocwneBf/y4S3Ke657MGK+uzViIniEckDvPrLLEjjb6jd29S6YyleWOuHKRH8khekiVysu23cOAIoyvzPeKUrwTTs/uiWI69ekyipJlnJCgKiCO9VztmvDo4mPPKhno8PpaBT6YXvGvrLAx2M3DSjMt+L9D+GU844+i2+ZRhL945Cq5V3ndHTVmsqUtUdFYf9YppLheER4MUIpz7xturC86oYteICN3o8YPgdd+hsN58RVJBr6gvFQTjeZ7eYdwSERHpXvv2Ks9NklFjgD0iKoCvZHjWQdgVXdxxVeNBG1JepA81OWNbzfXO9RkhWFERTXf/c6w90LDeI9RdYpY3ILt2Y+S9xrM1dFvbrQ/QlL5p957etBFKadbPIHBdCetGn5FC9bTULA7i0Yl5QW+66cDKJLIQwK1EeIt9Dpgnnxj4NN6UeNHNjg2jIn4ugiqFINFIs16+PzTS8JVPT6qJ/PnYlMavi5nYf0VeJ+STGuu/2h3KLNW7N2+x6MunWMPfgkL6BY6Go326c3ZSU7ro3L+tAXBA+09dUKBfxHCB22Snw/ZfrMWU9iLHLyRJSCe54ezf4OUYr9BVsfEjI0jf5pHhBHK7DRwidsNcxqU9Pkngqpk8bL7oDvy1tVjXwGF6uF17fCEVqewEy62xkISYA/BziW6i9T+yC93jFQwkK3lupXEANnRdVDZOzWskBcRSliPfZtlyL5/BT4jXCNLfq7CaU7WkiKilG8RRW6IBfz7N7+1b8wVJ4Mk0M/GW2OxqGzR1QK5ch4nm7iIvY+svcKpUSCScIH51zoBgaZd1nOa/qouIpsBMEEapMQIHVRdYTcxsCk8hRPnL/RFiaDn6y/rlSAYmx4O0Qqg2wRhPz4ZFiAN6QcUgc4jKD7Vp4eGvuLSJepP+zyIY8WOgeg6iVJS+j9xu45wbDan4dRLBA5P4jnTqy6X16N6CL0FGtTbc9yXQgqSi86qzVp2IpJASB0wnMKv5sFMhxRYwaaGF4ElB7Gd7drCMd7XcFJZEAiachRyInTY6FepDyJdl5rU/596gNEQkrYr7iMiWYhpdUk3a0jVEl3FO8mXu8Avw1muIllyFdSObYJ9oWPF4ddudRjG9Qu/kIHdJiC0zwReQB25crit3Fs9QIGz2yz/74gIn6KYlCyytBix2f1zdYwvVIAW1OtaykM/Br3CgYzGu+FGMAS1K6FVYiFfTQpFncj+8LV8TAAA/v4vptGpPyzdiZpnUt3uwtZrDBHVsMmBwDOjH9IDjd+WEApW66kIg0pvLZvH9isvJjTyAXs6MSxAjgfD/2KYGqh+rBh2UeEgI07KcNsjc9TTGOSzpRd0rqdurmQb8c+Ibpy1Kl/1Bc4xLIRpgEZVWPIg0BS29h+uPprSkXQcMBHziPZDRbjm0veitk3+3QGIU1bFKF6b1rBSZNDs+IJCVLmj4tVflhG0Y4NXnS1WuucATbiNUoxgmiW68QSbg8WA/XbarKes7ISW90SuYRWP+NdxrIL6XIOOdpjHjgsUI1SePjpRUiTiDXvgWBNHrK2ts7fTeX/Y98Tin74OvyzlkNxXF8rQHy97GhxGV7Y+jYK5wKqzFjulBUZJ5BaBVYwNQ0pNmLFI9nidIOTqC1YhFzqWLeuPtudmWKMktwRcjBFXBsviNJW1A75J+OcU+n0erFRtDiE1p4yr1d6TGpyMgoE4gREgISKLq1in5t23qX/D9xrvVGZ/bd3w+m+qMGlKqtCMorxozvDpyJbgBB+URAy8GZ9W6kIICZesgo7tWbFkBuVWhxm4M9nPW4UQ6wineP/XUDDxTnBLR2WQfXQcPnAhMT3ydOjAQhve3jRsEUo6XvYa0rX4XZMmOck8cHK8nFDV66qfvRnjMLX8wqakJtdbMG3kTiciF/+2tx5enlRN3zBsCoY1mDnWpQQ8Onmxze7pHSkmJ79hEe4OJARU74BhOXzSp9kgSCqZCj5umCmmmxDRVlACprzpTdQiam7dmchqbF5Vy1FpXTbMmhVHaUgtaLmbEToMdRz08ahHgpLPF06TBwPubw0VnHJiish/+XNw5iWRRSh37ga1Bxm9HBlqY+X5fy1uKMaQXo+PY5i2GR7vrAG4qx5hYe6sovrlIC5BwTB6sXp5XZ0mw1z0EwFmB6Gb4tvetH8WwnNCQxPJpks+HK9YJJmPp7+Xb2+Bwxahx13uk5SpKep+LfjumkLwekUV7Lsaq3F12ETdXN3QUkkXjCHJEkroeFbUSAN56GF5MIPYGwIQr4/s2yTbtUx/dRlU0PDwfvyeP8gDOmQv8BeFg2cb8oJ+DxXdhZhF4V5A/wWE4zBSo4x8r8zvo1KIR0I4H1+/LFPU5HdC1zj7lI7zDgR3b0A3XPIsoy3veuHKfJIUTrjsmKw9FsOTdSWEjpEREya5grICgV7hyoMX4A+OrAMcFzRAvkgLd5PQsBQG7RQclie1SA3ubV8AiIjSp6ILC8nXwxHvanHQyB1xhzvwIQrbDqraCkYNEMilIaroYqy6YIJJFrrfIG5jzl8xsOATFfZ0iyEO0LwzUusEZcj+9IxBcoDXaB4TEHndMcPGl8iV7wat2uhXeAN8kNrnQq+HHrLb3dJbfwSUPTYsYSyfvGyr5kXccUFwWf/6YaK0LbEX/7tKnbPF3uK7PuSc5dVMN7luo0avuA56ojj6lo6URHE5yl0NaRNsJK0H/st4YkmV2iVeFCYED3ESWCSJWfvmEsE/oJ5YktwPBudN6F53pE7self30/sMGNGQknMpteIfkWp8bewicFnkLCTzE3jzmxrkh4envCAQ+llRj3CkvL2R4vR10ojV5ccfQrktDQiluFoJErHH7CVDbEBfQaAvEJUIbPWEvAqFDUw186mtEbqvREAVytwltTP9ly9bb2t+vBscnXl+2trI0d0mpNkZfRYeC1G7/CPKcEKRJfa3XMWncJL8xcSkWEMwFbOOYRJ5nhEaylUeOws1fLc62nx4e7nOxj3PpZY/2JAF0TM0Js85GTOs4jEbnliuKIatTAtpLZEf/f0EyNFDGnAnpyWdVbU3m7pVu1QMayFu8FnGzttsAsmomDS0D4hxTRH+unvKEVo6gWC4/NZ7fzffotHaMPd6JZw439P8rxHXfFma+jzIidEjGUkDAgbgg3+iZzrbJDrjhW/b16A1lQ/cQaYKdQMN+eamaIRhUopjb2ejnQ9FnbdtafnfDDoXoSiRVHFHQjNFOY7/2k29E9acXp2aiUnsPFQAnqaYYBsz2MyhLW7ZyaHxRYr8xZekympj4+OiyLarz0DmHslEFSjfgSdlBXWzDYgva/Pa9kpz3ad01IxZfKItkJWokRvhtCig8WHcJr/JjzpDTUUqgaepJlxjSD9YdrT+MtHqXcOSlhc/zpi2gDaJrVump4v/pGCB331ZT3NF4F93YsJGSVHe6aPOtpGzjM+43PHULLMNEFQIrI+8cHScGLRI3PcaIT/loT7gnxXfBMaB2/WVxgb2HvAL/KhZvIKXnFlGJ4Q347Z1lnMsUzzONtompc+P46mXbLUV0HUO2Dgy7fLapNz9OjlfEpVRfuq/aUYZLWxBsxutzTmSB5uDnnsmCjc40+83DzXX4oeU1xXIuN8MQhe/Ju7v30o1RQCNIhJ2UyS6ZU6UCLxNAFF+dFsBceB/Ik+9b7P//jFtkYqyZt+Cp50Q4vdklnYROUWEq/wf0OBURbntmVRRtUURZXNgOojJQNsuiFQKZd6UAy7XRwVVWc8fh2/qVfuar3zFvwAXcT6+n/4gzPSqI7pxq4LaSoCfE/O7cwge3EkYWdijoPv5rZMDaE/wlhJMM0g++c/Zb0tRh2rUtsKVTY3A9qKl+TiRT7EZ6SVbodMlAQ6+59pBtRnim+2IcFpB8PziVxT6hTUuijxxyh2kyJC7RN0hipF7Qrb1uIMmmeVGBZi+eLSrtyec2S0C8AMh3Hf+TcyIjS8MBp2VA7xqYN2DeiQE5BjstIQhEuGIC0eJG2gXJyR2anDvT/vyMD+Ig0UCk5AJ0rJZhDVfTzO9sQoe7ZIPWAuIvr+i10lzIr9VEHUWeGK75JDQTF+7h7FLpFrw3xAbnpJfFM6YEvtb1/YDh3iZMLUNZihlbIbrtB8IYNvVtGm3i2GleTDu7jVUbYHJ9jYjeQYaReb+hMhLmr89jrH/NfUOYBOyVNFvGSeFbndtxHwfPowKZ96ayjjdkCx1g3C4gSxa8WmmeNwIE08/M3/5Tm5jO08ZcyucTIkoStlEBMorQp5+DOYbwAhL1ps+G8LrLDFDxh7pBhF8Ez31Bv4t9wNu7dLQXTRSjANVSArHSDhIE8hTBgJ5Zh1FYD0x1z+JX3eJl0yH0lkSmYnXObqYSvzyMzCkbQQ91Uv6H7hYZlKXgmmJLysWBzkGwuo1WbQxgMKtVzC7tWjzRUckg+NC2l1HeH5dIXx4EcsBlqRGNWau6Wa02DWihyvZgGjCk+bUvAAXUTcXlw4bEPo4V9wRZQCJc0aJQNlzVDp52g6GyIhR89EMXod7g1xgpLwx2Xpbmm6uDFtOlxVauSqeuExFHSDRZgosRsZcVKCO8Iic6BeIbKrRBatVhFToadnKP9bReS1IS8ulvDus7dGq/sAgR7VHd5NoflpEKnRphYsl1rtoqF/gIR3RizxrLiZ+Un+txgAUl/5Br0cU5q6XEwcUS7heLJtUBWXfQzTE+w4yJdqgCZclQ9fEkEypVJTtpqb8X/Uva4f/VbPk6t/8LoO0BSPdlSogTk6Go/rmYsct7l61MpErCAKeHsfys7i1MjPLKLQoqMkvQz2PBBDQfd53kwYE6QHMGe/vXNprK/U8AiwDYAZa0LxMb7zpG2xA/68OfN4eVWt8S9CWz7xB1z/csMo95lPOOuxMO2TXHds8YZ9s4HZYB/LaF++yHNYAQUfaFcL32Ay2cHnAXbqJI+cZf/XCzZG3cIP4ZLmnXvULym1ZCRcoHzbrn4GaXZ9IsWZc/WVjwaIFaTkTrAtXf0GsS0qySRJnA4pXYeyMQXEt82MohnNN0dQiGcAFCgw/Lm7xmb37zqhS9MJ9TvpfCitJlQLbMWhzlY/rLEdTPpeHTuO/rzuY1rR/BEixTkGly+VKC7GoFrTePJ1WXaNrqB8oLsqWDptuPU00XeJkHLHMyHbAcf8komyaFPCkOgzCOTn22XTJTe2r/rlJGuyZ1MosaJ+fmgtQJG8H2hGcGxgC+ZFwUQtlzTWo65JtzyWWlJjnvpCxZDpPbnZpbPs4+MDMw5eC8+x9a2KuzxX9e0gf65ghujxJNmxttDV4TILC3IlwUT+ZSGStUJ7MSD8hw+GEXYOFoZhf5fz/JtjV6kibrEqDJw2IZQvI1y7rRuF0GBojISHNi4sFV4YZYaPQyXXB0xHow3aOgLf8aFYZ/MPUTUXz9LEG7Xqed6uyveqqZPuX1w/S5H/l6iu5siNIaFGe9TEutgJ2AfsCAfFZR2lWPWmSsoTUvsY7CwUnRywdNt4RE22PLnArwBeXaScZ4BgSzM3ulD1Oy4iX7nvmv19U4v7ExNbN3lxqygjaw45sC+o5bkWGAffakkroerrMweW/fCdOBp9udID/DJCdoQ/8nXwInUEVDa5HFhRToYYz9F+rQ1SRgbU1yCixg8qiUReFLkLAPKNQG8Bzh9Hu1AjVzve/4tgOPf8xHHOXTOA458hDy3YLLn+YWILxqzqs7Ff/lUN81J927sy1jMP97WpPv5grE+NPhfVF+3yMbpzg7O9D8BuQl5ojRDZav2QkkhJ80is2HE8F9MNjNsD3pKxhPq2gEjFptZRB/Api62T3A+Kq48KK/tOTAbZ/3/L0yDcVbRi39596I+EKDcDp6fI0pLNl/lyMuBNGcRz5ugeM0Svni8CQHy05yxyyGkFKjX5cKk+sd15qRwTxO5ZqxqgSqUMbhQwkdA3YdTnteHtYBwEZiMFehzoce3sR6nqnMGxnOwrgzgsJ/MN+A8jcjzDbAEHdqPlKaIJKV2gkog4JxCzKl9YYrMlk8B+O5/vV6BCGXZS/2UEUegDs7OVr4MGj5jmimUoQLvFML3Wi4S+AbolUmnWYTzHwJCqI3QGN1rerTHFPzlqsTA5OVcotlu8aHgQ7ijDXAJlEJb3YLucmN4yOfkxYZJW6OjUiza2rymlrwa6MdIQWSrqQvoo3WN4O5416/Lp1QhWsSwlw+scngj5Sbm1YDJA2n3vrxO31dLEhuFRy/lzAagGOcP30fajIzj+/6jtjjrYHp76wV/l12IKYSUSOdr9AX1GDohrDxcH2FNDozEgwh6wrmDhX9L95ZdEGn/8uwYxQzcrtt9QO84mrVSNcP14mL13+w9yT1AwXWQRZHwlrFVFMHIB4es2W705/oUACEKuzX7D0idhgWrnjc3Mx1O4W093AxfNun4lh3Wmhx2TPNCTwyvJSvPY6++bNOygFV+HCOYff3KRD/DakR9e4hXINErdcjnAwPFt806fxdexUEaaSTv3ipGOX5M5B5j4X1aJ5ShajW/Sjgu9uI9deEtjzv4yZ1yEamjQGJCpqA7ehSM14Ga5E0+HFXCMz8jCzP3OlGtvFEMXnyK0CtUdVc+8l5CTrlfjicNcVCNFTcQe3vbDjAli0uoWJQrpdGwBq2vPhafG1vjp5YRDRBwmEZ8nX1HyvQyJvsXdI8L0UX1ONErnfINSB1ztNtnPVE03JEjSUc6zVduHVoK5X1pq1Xb5hD3MZ3jgGYgUEdPuEZWA1Vzv4k+6deItUKbNFuE0MYERkEb3FmBX/xapCjZb41rlMW4JWc8rO1neOsVVJIvr6PpB1YanC32Oc6MMdovRt/b4gK/52e5xIeEf9bK41h4OT0MXDwgpL31yPrWzkjUqJ2eu1Z8V5takyk7v4jvpcX0jRTzr4j0ZAx9KIxJI9ItWeRzou9rJ8O8oe7rhy13+lRsHkfMoZGASYUewlK9aDp0/B9JtODKp07XMH9+aBr8xasfnuB6utsCxLk1RAD6cQ896h3cMLoonvk3rLgZpZb4Iq4wKeflmMaiHgNwp5BkkQYK9HAt9qcUZihKOLhij1mbFF+zLJ74oGUndxnlFMhrQvgQ11VL4aflsdRSS89RgBYYuHRNg5OnXtrlzbiZyZjhbydQC3k4rEPaEwPHgbdMxaYfaeFfFqUcDLj2pkrF1wKA+ILYqtkcYZ5NXSlf+MjeJ+gyhEeif/dNlgi/7sH4crtsaCeTTwJYF7OYVloJN1T4KjK8ZsirXf2Yd0eeDeBq3f7nvydubUoaMKXr9/57b5cqINOvWxYmi5wnnGDpaLut3272dsZuOkeqajelVEDYWOeMWGwW7fvHQQKpktc6AfcVw5TRMnUXa3QRcxvG6of3yNil73s1gQCn+VEBEQZSHPyKl52MKvC/M5Bj4tDndqyYQIghLHUcH78WoL2htVabJJUTxScDaVYn0DI1QmQRtfQ6RgbL19b6g2NMMMnuxXARr5p3An81yw6iWew+kIEvWLlbDuJFeVpAFSKvxCH+KKR5UyILaniiq5TYgg8ujvJADYTnMST1bDIQ+rt37qv8u/6OliXhehyNOxJ79Yg12pTCafEkEvCAC1xXQoECYasczdqJss9gOpb5KwLWO/jLYIBK/gCbr/OPrgKc5a38mDkmm9RqRN3DoBWaDJmIrFn/y7gdFMpQHos+Yog3w0CwXJgbv+IONzS6zxOKfgurg//RIfalYcmE92UymjOZrSfYsp4P85mDvQAeM5Y6C/+uEVLG1s+7mTMfziZbIz1/8Y/0f/87ZfjLk5rjui6eKnr+7D9YDlBdcpewtXLVFwUlm7zYcRlrJ4BJwjERha5pKouj8Du928sNZCs151KF7PMJnsTxnRypaQ/sJH0rYeOyggu/HSNbkKy5s4BVcUbYe/SfbXru88NDOZ2R7zhDTPIuOYBwjuGOTSAcywzH5q29rMQRFjwzAxAw4Yn51ewXHhl0nT66Ds8jYKO6MJKQvF1Ag6FNnzJq48S3Q/2IP8gB94NeTNQVukgv7LWwpW6xSzoyoIeGa2EYmf57VCIVxhHDspINBLVjrM1IHjY6vQQWA70TjqDyeJi7hOPCsnsDZSOWwPTOhMV334LDcwssBs4zoxNlguXm9d3A0KDDPwEefnYS1OTF2F1kGcdY6G01phQdqNrkVn0jiCELl3NhTba2jeJBmw30dEFI7WrKqflJsLmWaLM2c0UG9xEDGomhykjGo3hi4mkMqwa/tOmdzZ3eR5lRTkKApzUPD8viAlDFRO+KxKy4f9O4F3C9cTddU+My71NZTEsVcgLNl3MkdjeeU9G21XjMG+l73FCtQEDCLWwoM7gJ+wqvU6RDc7BNCKrH/qcFe5ZKI3Eh3NgmMZ6xd7R83E+WvbTGCYU1eiDexR2iUusizqoK5RGCRrtPUAsZ/IJZeABbJtshRUSb5z/gJ+F5JEm1OY/4Sx4Lwdmv/bI9IWoEWEUjml4Ei0pn5gvN9CgK5vXp+lOmRBIanFBPAmH+IvBpb1Zf64ooyvFyrVqpxvokkZhG+05/nmKrin2v+FZ8pXSAYSNnK4XxjGx8ZhMxKiXQ5m7fMFVhe9V8KNblS6JFxXODnV0Bhjl650fqhZEgE81al7WfRTqD4qQao4rYCEHhjlnInv2t8Xt7YFB8PxjME4C2933H4deT03OeLy2LcuzrLW/QUej1ruzA+TJgbtWO1pruBV8y0KmPhoIXKKyrlMj3DjXSkGabRCrPKZ8pNwGnXFmdN99Cfxq3rD4x3O1AM1PXNH92uK8K4hhTvMVLk5yNro16vXUzUp9o3LGLOjF7ybfXegKwKW20JfJ6goaAWQcYh2ttZIprjaYJ7sgAKzZNx6aZO38qlV0cbj/XGVIaIVNkMSpviVRASkLOHw+jgvFJy9U7G0zCajhO52ji9v9yjpHirkd2y527Qw1yNnFqbPXTrxMiweBhy42qGgiFa6Jx0KKwFnRAFevRWCqkwwCB211RMdpF33BPpvuinc/h0JP1ekcoJXOgf8xkL4JrtdD8R/JT8ZvQCwmPCDGkYKB8ftBs/9ku/sWLEYjRXcqobcYzFrqhgHnAkeJeWydmr7FmX1bLMa7rEYUBjsWT0V72I7Z4RzPCizegiF2+GZy5YkPmWz4H4EaIXSPPATuLYkXA1gG83LMpzUl5w0E2d+melT1WSwQJYDZ4BkX/nsqaFMNCcgjMeKqy8GVFaM9CL+tk9Ct9I98Tl2N9LtZHWh35X5XAfznw66wYEG9TR1BdjYX4kOlCwuHYe9CQWjM0OBq8MQtgThf4wdFbDGqoDyeg/OHDY8BBEStMM/hXyGDp+Z26EOrqx3xuxOTj26hVzC56F6NZSx1uUkzb6o9y3MgCqeM2O7KFII8uqJ2CyQZ4KOHw/ZSuZUMA9FBuM3+Gzau+JAKPcr2YMRIEIJokWkeso5Bs7Yt28L44zEkwIvLM5pgxUvMgPv7VplulghP1RZgBDXt58TC4J5caeL/khFltcbENa3leqcd0m7lrAPpvwB7PWGcEPFqYkf0bB88JdojCFktHhmn1XYB0R4TcGmH04eYgH6tmDjk10Q5Lw5eZV4WwIYar8Scdzq8d+j3oPaRqyxhqBxL+gnEmt543JrfrjF0DDtM/2ZZgFTDycR5ancAnGjyD8yb9ngKl5gXiQCwo7YqrRmzXDVAvSszhpeU1tUft4Zq0P1iGSq8M3TurZV8SYXmgtmLPcaPc4p94RQyZc3IyKDuLJpCilwdLHKfGdvzUoPrkphNuqAAfRtrhQ4RSTlRjXEVZHOfM2YZj1WSjO9UZ3sWyNGhzn7MGf+fSw+kSHI/0kZSsVIeKSw/Sgr8llf7vBql/I6jDpRumsGcsokTAhL6LFc0Q1ebxQ/drt6x21XgWkZahK51Bn/1MXzuoHgA3goKhcDSY1Y3Gzf9SxrbzFg3FeBsLmqXbPbPYb9tJd5NBtXouLPJq94HWhs3XK5sP1y+TaRffv5zemIgMK9Ej2RqOh+5R2nxV5gfMp8HPwYpIStObyHGvi4V2Ub9G4Ds8J9ap3M8Ify73HaJ+AB1jTWZr/yjZVmuElbkVOG6XXsVvdr/lx3fTTLLeeXY+NLEw/0f9xmycMcKFmVpRRNXGFYxh4vCP9sfd831YkAbpDvf/hr5BmuN36log6F+s1BIlviBWnudbgdHNWC7VlcsnHKGt5riYyYZdvYh2bdcNthv64fowSGSNGs+S9fMF89ZUlqyvEGlLpYka6ba/bVtIGiLlMhJNeMjWoO39rGRl0h2poNRWtpKCaU8o5sQCHQllAO5hAGkvmeBD7BOzfiwSAffyEExQ+eR8PaYwGzVO/JZhUQvq7kqE5Ds77X2jTxjAAwYJMJjys5+hFk2txFYDU4+Id+sbul3atDQtS+FzP11oSi9ZBADoOaXU5PZnV8qWxyslsdyvBk11yUB5+m3G3tSLbe8uzOLKBLOan1GhLT5IZw+3Whkazq42AGEcMHFCcaNPImG8IO9YAJ3h/uyaNhK2qlx7UN8l83jGCC/W7cwiwWWlhc+i2DeA3NHcHkqtl9PB6Lr8M2jaKBY74M1jxpJpXjNrfnmVrP8u2BqHuxGHyFkDDkv+hQfKdl17Qmn1XKqLuP8ZgA3knUMuvWnIvgCjVE3j/O26nI0dR/l599FiDhTLgXMfTtOIHC5+BpgneHSgBPmdArGUUd4Ne/WwVFm+cF0kXIerX2hs8FKxDQ/v3+FLQyM7XFXzP9Zg5Gwz0kXRoIfnX3AN+HvUmTMt2GivRMW4Odby3lhLNHM3EeLs7Rkj/L2VTeu2ocU4ByAgQVvSc7HImhONyWHnmhFz1Cc1vcQAEZWFvZjhLEPJDQF5XkoTtMpbr30mxpdEVQ+yliKtm23QMg5mVPHKLHr8lGQF7mA1MC0Ex+9Jdpw6EFAYCvCZRmbF1CG8qvs7W4g4ZdAg2/F1Vwpa0aTQIOmkZYLwPhdUS86QzQLmgQ8A04AC7WdQ2Ax2pfsJNxWz94LVEcxX2LrSkCbgr3cMy7BMO9EHwYbdWkSNZQgFfyV2bcC7nXT3XzPe8b/wBJMnzrt+ygT1Z5DuQr6x0Lm81yBG3hibJHg1CMC2xWBfVdnCK9kMV2Pbva92dTdeH86pUmWkFVp9Hl2ITlU7O4d3ZD4m0Dxo+BGqmjq5OWCcl/Dzjo6FH0t637qYwAw4oXfMV1VkPj4vgU/fNfr1SooNwsXv5RzUvmcMMFQg9H3U5wxwZDUHyHEvK+2gvHGLi+HGGx3qgci7YeFNA4qFmCqQK+s001nETJNzLJOzOsX7C4OFMLcUeZM49u4CHqRF5IfoamVGY3/wwSFbOKTXcrBRYzyTepRJ15f+PfFLo/Qt5Q6HH36TbEveBt7JNumINHHshi3jsQSVg0Cr046h/AORREnST211RJPSxw7rTknleMlZWhQnU7G/AJAv0yXnFg7iftx6q7yPjQOxZto3I5dHG7LX7g/CYwfSFacaRUz3MymdKUaeIoA9N+2oh4da5KLZTQa/6uPoMSSy/fYmq96MSrVbJbby+8CJ8d8KDCVYV4bEDRPPpINykD88IkTBlrA5CMXahsRzpyluDlD0n7SC7Y/khRNmWXlgCuDZSbH6W6kgCFF/QRHfrCRCpiPBHN09tWOZ6Y9OklvdlnH0Wej+XHPm27V2Ye8SiW/+t/JwZY7YPNCLuaKJSh1Sg0yCWk9RLk5o+5zSPofQf9Dp95fGqnjywdwR69As+DI7+MYizXpp/6zdw5EZHogZZSXyuDs+6ck/V/Xy+fLe0ni7Ni61BIMF5MZga47seShj9Qrh1NQBFl+pum2JaPw05E4iEmCtAtTnZtect2q3hYCXPjGfatzRnz/qoVqD01fJQiqOmlKXf8QbqY1ctVQyHUDyGsfmU4UqJM3qdNlpryRYsV1MVBgocUrw5GcvtnENfh2jpl4xioUxjwPXtSqW29/6bHUy0eZVXP2rBxbxTRzIAFy+UhyruFNxktPIi7CVfad4flQTAIvW/B73wgGOQMykchP/gjNMePK8KsIVAA9fySvDSqPDNAN9A01fFpL36o0geA4dpqhG+hXI0svOvtgVCioL3oVoLOxN4foIvHZ9i9MIqUBXWdf+nlp2K9ZPH99Y7ENrMQOtQ/wLwUGKcjc75A/MG9oCWFSe6KEDM2UXZHYvKQSwVZqWVxMpo5zPbT5n0h5tCy8jm5OS0pbDDR3dx15vrIgeBQF0ZGNNG/u5gHgxCZsI6+nY516k7vjjrJRpwW7fOMC4Q6/e8/VRUeXITwpKYn+mIvrtGjPasPq1sb7Ou92eExVlomS+JQkw/Kn0MyjmQvyTEIAKupvC1xn7h4EdsIb8GmYoYxuII+xZEq+DWFh0vpkpM3v53QsA/og/2H2DCTRnjOSQaIdU939EfCRcHOCjjoN2N6htrmZVGppXLO2MqpWgRIikzbo7Vz8yFgP08wDEGyDd2yw6zACYnngh1G9EHu9Rpizh+dKHeEsqD9E2qtZsuRkB2o4LVaO0qs7udFBH/VlY7mPFRLoSBExE1rNi2Ux0FX4xaxyCp6lpAwn0SnkjyLbiuOlmyw/nF3JBGY6zpJ2LJGgFxWjZkejd4uWzFDkXn/mfadj6ZKVVEdP91vIH0yCTVLO7GiyVxVQ3KIaJ0IVFYw2laHq3D+2GEnv1CVS2cIOu26ta2U1legzHo3MrFNj+JdAlhwTVWQrjSMMVARNvJvOSd5O0Met/LjZHnfJCIRiJPGVkRpso/ho0t+HMkMQwBWU+oT+JPCr8L/mxFGjituPr84rwfcT1VZXWBnv/xjL2tYjKudz6c+5iP15lsae/esJzM9eAM3oDOhGyuj6fE2oQsJbFpetQ1cMAC4Ye0fXjwGG9nX2Y2Orc0VjEM4C5UeQQ8IG9q9TLtH0ChLV6ku2MapRyDASgbpntqAIvbL5aI47rn3Hqoq9F0AUUvQ65TUuTcOmleKQG3+9SKR4c+kNcmc1xWk7CEa2zLJnSZRBH2+7yD2iF7XOddm9wmfGRrKejQlOXRfBL2UqFquyKOcvkCIwaO1CDz1JknzhVbtoMu4CxkWtIjZFIH4ADWT63oGtBUfxS3gi0RkB1h/bju2UN9nxBFE3bdzwVLjtkJk2Zf9pW/ngwJrKjpPB/NxdqpxWNthTFDSmSijTUKgHmTf8lKIMBpwDR/HmEEe535oRoqzajZ7iGXwwLzou9dx1ug1njFCv/lh0x1CjVl1vuuXjI4wHNQO39bQKJRlkwUEK6M5zZMARBuglHBpJLO4llFraow5dchbj4ijJn56JD/DOxLbt9xR+jbpu1O+Gyz/RZgkHT9oP1r+U/S7/+arf8JwTi/mc3vvowBYfXEZWAXDgIrB21B0PsrOXp/5ZtGKOwXcVndUnrdw4N+rQEVJlIsml2EG/VqnMtGO9KoSCrYVFhS7iM3ZJvIKiuwGqtIkbFe2hmRHnePuaHqhkimBeb+uWEYBy+Xd36+XDi/VoR3pFZXwRkqXXyJ+LlF+ujpLy/27LvIp1LeU9QAtWaGqEPDF9qXY73ALHP8T+d5aR3O/cMA6o69Qv5Q8r6f7DR3yxfFK30WWF6n934Ktm3PX87iYOmnGZWj6p9CaRM0UjtbjUUUKry9Mau3Du1j9iJoTQxP3+cTZYyE6pC+HuD5gecrg+IrtX8P7S1HZC98mWy2duZbtDeUH8SWD0jEbzTnEmqQ/bf9NxJYDjPyHyivDJGDhfEJGO6MdiOayZ8ruO6fkhxf/Mg7gFK7Mkty5ekz/sffYF67GeoOMpBCivmmFFMAGbWROry3K4Q8jgpKpZ3NfVOJpXN3+xSNuFld63VZ9HBeYUJXSrNYPX8BOmjAC+imr15ckjPjKs8sU3w+joSDKPtp/nheK2CRbQXifjR1kJry89wstZJsp3H8FF8ixjoKVsYlXtLdxtDUlfswlO9W+uICm6ppv225Zpze0OgzZYiRB2eKNDffkgtaOsxGQ7/i9w3xcPr/qyX8smLnB1rgv2VAy3OZtFdZ1I55wSvN3Rs/eH5HZjCjT0W+vSXy/b7bBwcMkqDmluNG6trWdN03jHt50ltHObs/e4YMF2jCCPJkO+f569YQc/zimyUPGHPXBbCFxiq4uEXu3XzALbQRuLkW5cNFj52wVNaC7O+MPujRQYx5JJzDS5+29MrC3KTi4OpY1j7h57Np0xkSRfOP07WE5U596p9xrR9CAXo+G179pkJ4J47TE1CJoe9VADUi6VPMXIsuvraeSc1lmeabtwm9HW6x7BGCfDIHyaUR0NO3zbcCAE/uN7BqlD8XDXzMhQHSO9A7HRbOCp7vCDiBy06FIkTkgGZq6NrMJknwHtGw2YOafQXz6GDyKRr4yf8ebTi6ku2HgJMgUKBEmiYP76jIVHSwuhVoY+dRTGkhKtV4baKWMazlGHirYdwa3ehawWTmtOQQ3CRiH1P4w/h1fHu2cFLQvCIwJaI6F7ke+SM/PYGG2K62MgL6zbZibeIUfkUEqqvKMiPcNx/2xaxv+KxkKHp4yOH5rZnLFHaA76/DSP+noEcVJtLzzzftFoxDgVHNY62Zp4FeDhIm1peJcqp85z6FrcJr9eYInVvFbHp4crKjQTp64WtXcFKJ7Sa55t3YNl9ts+hfyBIwOkV+XDeaGkGetodbh/zAr7LGyqrU2szfEltI0ift0FCD/SCzVfNlulHtlXW7Q6Kvj9ZFP8GM/epQJO9xqrpZ0ukjSXf5RsySuriooMxROA8ZPWtnX9VfQHlhV0Hr11vI2FJRFbUzE/gDYGK3LueZT8F8XXWzqjLplGBxtFLX3xGbq6YZrJE/rrTqrmWKeyjxPCOEbmFhh5qRQVCesnlMf5I5QdLbYJ67wzQWrWxbXLSV4cnnb7u9/zPzjBtDBwgbxE4hndGpREzUSIkNtP7Ba8NfpnQyfuBzzm7twwdDkFsJuLd1CL4gU+SdWTiEs4i7JXM2Aus2jIBieNpUZeaYWDuv3Gmz2eE56V76gVeoxdKKw4QRha40s69yZXt8mV8KNOp8dhcIwdOJGP9ScetC4xq3ORFvnPbbv/jGLeEPTEP0mp6NuSbCIM1YTkaW51j/+LvkOlq92OgSjosO4r5pceM/TJ/GbEJKBmPVwAsvGUPkarvXMQnO+4xVP1ayZAG8/zEw4+HDBPImNRoF6nzKQ5JMtbtQJYyMizSQCnWKKrhKmikjVwQ1T8cU5612ure1uJDgYknmiwRyfFuO1v28SWZtz9ZrwktnGKw8DwH2xBS4n+zjr7jj6Krm2xzuj0u+ZjCx/Ehz4bna5UrB0tn4Drx6wyyfsbiDqMHHYXuG+IrlWAUPBVxpJRGiTpI3a13V1pTqrJjHsDKDE4yF+MP5ASh3ZhJqB/m9Lxc+JgBX7eWI2L3zeN3BHGCsvyfsTmO4cl36TombPHxe8oyaiwNugZSkDYR0KD2INfJTx2upMgEPvXHQcj6OFgraPe+nY6+NwwjT9lf+x1WI+nVZne9jfyZQhwmP4N8dcsnR1ZGbHD1rXRXeM17W4/NOUZskVK3o3dzwzr3q/HR3gzIqkQCBRO0DVbFSBHKiwTQobcV1r4XBw3pDImfJKDbsto6sLs52FkxN2rLl9O3IfUwPQUaynnO2X/VjuEp6NkAam+RYmxokbzxjd/bC8yo8lSXsyYGqlwe+Afs0rci9mTKNwSGtMgEie5KtSKwVRFTfG7Ae4cu096qXmtRX99Gqk1RgiR7OvKJDVHMaELyY2jlhS2OMO/m2wsOJ8L9lvJrS211xGCvh3hqs2ScQg4303cOZ/F69BptEjE+N/xrO0WVA9WYsdY/cTJ6ibi2fGv2QN0NDikr5qPxaT/gwV2VHP9AqAR+Cw5+Twm0r2p0tkcN28Y58hd7yPeGNvxONfOHyBUBHmJ/hrYZprzbbyyStLmTNBrqcKIDZ7fwy82nIfsvQtNuFTkdbLei3bSk1C1LKXv/hHzuYhwmWx5ffQ7OqeI/yV24Bn8OVkUQmMjny4f50zWInf1cO1A5RAceJJwqhCmCVHY3k9rSTdElueIFYPWd/3kiYR9ojs7+z3MPf/R0tonZ4ZZ4TXzk+oQxlmoTHWV85ZjXLVu2UWxyRDbPK4jDdnctvgguuak4aw5IJCCEV9tnm3Nm+5veyPfJe1RwslJeEjMvZY1Hx3zYNOdvUsksumK3BYFb03SzP9Xg5lvj2G4J68WNeIGKfqd2IBjetyEEt7Yl3fwJ1sQ3wVt2l/k/Wptu6GJslMwrHyyqWbybsadM8dmZ7UrB6TTnRnbe7pVzKE68D0oKuQdYfjanqec+ViugHna4AI+oaH/oqYshpWBA0HONkKvcWXalRNhnYwwhk57Y7Yjgskyq1jLYDdgwNtzkTgMpB8Us1joVthtBlNGjsbxhJMMs1DESed2QUKA8AACXLHd7FjMbSaXoNuHFeAMOVGVSZQbpA7ql/6GrTWbGbJ3weEtDaChACz3XgoGPT0JHHL1HVV32HpuOQ/Lr7pEVClws5KCcXr5aUqmJy7f3Cn/x7EpsW1Ge0S1jQslgUu3EFo/QmJzD0zWV38rvFe2EM2jjtl+tpe92sf1XfUcffFy74P+OM+U/zcktHXboV/0wJqPFlBcdaSXc16u7pS1ULPpPc9gv/YyYCvG91Z633tijKGFESYqGyOuf/Uer5DgHiK59RFwPuWaNPwMhvNuNupn23EpYFmsCNXhhly2A6wKqa229XkZ3p8Zg0YcYXnx8dik082+t/H/KcpTWWM1sdjrr2J+PmGT9zMfCEem7rNZ2oRwStYSLJJB7X3yeLbg056nN+e6DHN/E39i1K9lutS+8NEjHsdm/DbkHprwhE+rhzdLxzWGcqXSRDJdKPdLDBi5UioTdpea39RxJheqHM4fyyN+iXddo/6aiPmJlJaNzSQQZHc9O6dJccRhELzltbWS2+munQef7NuaQAelZvGNo58dtYmNW9JLdCUUcngxfbjOQBdlGbWSr10vn2ly/3awDhz/NP8b+iYQc3Kh5j6FE3R6yJztot2awgrFmVdcUxoPsMzAhU8VqeJB5Af5Edsi2ewcb2V9NrqXKx5u2jrKQTNRSrcXym7RcP+ey4OVrQDUC48Ja9qTBW19aEh2V1DqiE7LRf+m6EKhMxXh3bcRBDSFbSuLPyuC+sagjzPOtkzHXUjup5+7tsc2hD/EeKQ+Ao5AKk10cVfUAOGavdhXQHsj/GChp5npSQ7IcZh/VMoCKDTE660TywO8zBo3kkpSdL1/rRZuBtFXcxGCy1C1+yy21Bf3iAD7YvgwsyMMWj/r36x9TLmrs7UdyFZemTVUtsjanYrkHiU8HMXh7xkuEjY0MWqgD9OcMN6RdXyvkgonHa7VY+OybNiJMpFddKgvihHDbfBtfXqjNuVqcgwuNmzXG75/eYZWf5RX+jlrpK1J6TtlrcwqVkQo8OymYFUOII0XghFKpCNxEYLF/Qb6GgnEoxjhOj4RgXjy/1RKJ0Lg3JeAmoJVV/QRTeGsd8UbCw5c64K8UaDhDgR6Yt5Hxi/MUf7QkYM/UW+rdl++wbnyfqFqm/UO+kpQl6RpXMDN8kP6bWW1XZOlAZtySojf0LaHkWAscuJDuV8i0OtqOTN2Pnozo+Il3rkbHvWslr/7hBdUttBXmIPVCBHcqGAHxLBaQxVGluzeoaBEVfpS2/L52LqoAUfsr3YhtHu3ZiuODgGz4tcrtF7Fb4R9daxQkBiprG9a1ZMBn8N15enSdG2V0ubSiMTvjkICecNtKjAu9dWXw46ca5LZ13bXqHCLKBVhhSyfqwgYGF+l4N5EtnNsgqi1VcfxmfvSMLUXL2vTB9CEmsk/kl8PoXbMi7lPgIX4i/5YIIj7h5xc/5W7IW3XLB1rqRoMKGp2nn0tQN1mWK3v3PnsEi2z+Q0AAAA\",\"玛特维\":\"data:image/webp;base64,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\",\"林弦\":\"data:image/webp;base64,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\",\"曼蒂·冈萨雷斯\":\"data:image/webp;base64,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\",\"曼蒂\":\"data:image/webp;base64,UklGRsAuAABXRUJQVlA4ILQuAAAQPgGdASpoAWgBPkkijUUioiEipNHckFAJCWdtX8iSCtBVU+8RcruPR7am3fkV7ZdSdnZE4+b0t3jQSGi+Kdo/4/Og0n8S4/GHDGAXTxJ94K0bqX0EvU8l5ZlTuAZq9l0LSJuHJD68LfrnQX8/YZ9AW/qDF8ZoTgxp+/JyQMOfm7IB0V0+aKGXX0jOKVWXFYcIod8c26xCZJaHIkKGI4frsBEM6k+9nxOszXoiosE8Ax+CgIir7QvXkK/1kTiFeZbsuCKuFpEMEPxaOt4FvhTuvo7CIZuKWEf/qh/soCflxr4ep6PzJlufNOHsAlZpwJXV089EsLwBf76tau9MO3nptaqKItqBBfkZDnW+777pw+zSu2v7WCTwv/zzy/WgfNhAqLC38e5dd554B9kApOjNynMLap7Isp/kQHIOmbeL9CXGxq3QKni12vr7YPijFXWV62TLudzN7dhBKxxxw045BeKPlGKu2YpOkRMUf24XZsX3elnZWrFTfaaN+oYpfL1kt9YTIlvYDECKemkwGL1y+pOL0Cw73gnVHZ2F4Ac5pbGChypYKWmGDGx7Np+KWgdvXbClHPkj+j+J0L5iS+FwmA3irA3KWM+r6hMrf9Wc/2J6hEzfQHfoeJWMMBBkMXxn/1N4aoOg7krpGEV4aYUgNiQuPepn2HCue/nQj8cshEiHRbQhBxDEgdUedRyMZAJ9xncrZNcqMZjNvkc+6ij8Zzh9Zam+8CtQdfeRcJcZTI8Ej0q+oyhYyINuvXCLbC5SeDaSnKfBdWKqYoNeVwAyutWmqoBScAgXP9nTt1Tp5uFaeAWg6RQ9ERVKaFfWtKZGDr+Gqz8bHq9y1YzmhFjw0ckdLDEkVqDgcFB1DVSRcbBxD1gXrE6a4NuC0mQ6frrlf+B2uR/7JmhRULpx2srb/jvtqqAGqrZm0uE81Lgb3LXR9fr9yinndjO1H6NUd+iGN0tepb6j3O+B5IBZJFhuwAdQGBh7Fx8Vqv786OFk4JyOkdmzoGG6aGtZj5X6hepTyyR6LfSIzOhfWKcnPWNDI4IYfPz8DTC69dgjkhX/4W4I+2bujw9hkmD339QYRBmTjreKn88AOnTpn3Fe77Vsk5F7dvRAoyWl6fzOPk1awXxLDWiM0jfiXnBgVNG2uNB0AOdof0KS94sgE3qprifSfhRKAFK7klkp519uBdk8cpUdR56nYsv7hYfAJS1l8RIgNat/lXghqqL1VWkuCJWg/l2UWG0KJnN1qjF9KmZSdzHRaWu8llzfKQ85SdO7k17+Ja6jTn1K6rCONLyToCRmQWBqaOuuiUiByTBUH/INwDpw5WcwvEe7eFlldlVv+AyYpIkOzgaQZ71voye7qg/0K5ZGgMehuS7shqdIj/j+fc1PMtU7Q6qAceoJyJq5H60Vu+GHMng+5Pli0Fh+80NP6uRHdAKwvY6SUjOg13Io9BwlWxAFHrOM38jvGvTAk/l2rimRYuEHGg42p7dexAkFsEVsLyYcG5bZ2YyfVn7cRz9zMGs+2DvRyyfYnA19BZR7Ty4rz7cpT4IFxhpoRQUv8At1JPQ3eMzk65hxSUB7ytXARhb9syOkqljf8FM9Nuj6YdzmiYuMaKLCr+8Quj5M/tajYo5bH9Bslq1Bu0gXaOMhNtDDRg1+BGJR2WamsdIbTgx5P1pL2Xow0+ic9yMk7Z6NXWtsivICmUtT71qkvDe3UCf0XqKoU92oUryCV+ZgEzw270ctRIvJOwgFxGrdB67bYMdCE3CRVsNg9W6wMKrUOk5KFoVHkiv/zaRSVVOxQ2Odt9Gx7CKBPPz+A+Hmo8yp0FCC7mXp10cQvEyqSg8SR8HwTy8KYTtrzc98Ddh1XkBs9mt+vnjywFcR9+VCcL6teaaUFBumaK2RM4oGNILhid8TNGDHqpOpGu8PtivXuqzaln4qcajvBall1D7qi4Y2ZEEg1slyAy6GqjpRelLAmkwWq/f+pMzzp0GvCA9qfoUeljrDZDdXwZu2Y0y5Py6axIfHvBiyH/WboHUzkn6f0WC2EwJlGczbf0YxUIROHC+/tR78JDpfveNJvgA2Q4SiwCB/SnRCTn7jGdFv8z1DWNYyJJdzyf7B3Atp9WpMAb/BSlbLF3CJZs3ioRh/wdWwuz8KxhgwdKscnggkSEm3FfqsgwiNyGaPdYyVMDU6n3K6TMahhUnc/4mS5ABqfvXZBMx/6YwyKgSzBr0th5sAhReecTp65HtzgG1OyVL38sF+0q+qA5kcfqv7nvhYxo7w0C53OfjJwK+fIoZO7sDnSHzgpnkxWfpFxbwy34Wd+pBT4Y2Vl1Sfbf/x9lDm8SQJ59Sfo7BW+DKcHyhoeE9c/daO8fqXWWFCQjUD2xSG/5epiXsm2mUtsY57BGBnNJ73Fl6vj3qluVGSizbE+cWdQVvidflws2zJwDkMe+NS1KqZdzc6YR5knFFazyJOUW1I/xRR8zRKBugJYknn94zPqP+94Geear73A4SuRWHfQwaWGmgGz45UAVVEwQtz/2xngdD0W/Ssnuw/rH+d6cg6xaP1pYGFa3sRFUOEbMUjL8uuSYG5+vQhHIPMs8YjxZwv3vFfsORgZoF5Bc/jg0dD/+dJOp+RmoOfdqA5knfqQkHsWUFNfFuxNqJvLdMv7mWOsks6ke3KvMPDknyC9MudowJOvqj0j6+uQThP2lXbT+ICBIttAz5Ay6eDg2C8zVfvvyhNxgMFh3SYqS3bff+IhmeYyZN9pHBoz4pJxw0fQ9u7a4DMeAKhH6o3fd+DIfZPL5G1QD1X9hYpMs5Ee8RMpQSkDjKe7v2v6pIr+S3H8cG5zaW5Jo3NgQSWNflVmlDhSkWQ4+HFu2ni0ObpHd4JEiUjsFXt8wEmrsDNy5D7l29jhv7DpN8B6gCl0rsXDtPivGpp2IPlppXvKdclg56TJCYSQ34KJlSsR3qaxLzA9GQYqxem9NwIO3o7+vLX5GeL2ZBQasg3mP2Rtm1VG+vEvtfuAqvSYg+iUb8y+OvdewQaGkUe1yFv54C/wGQmT2wbEKJsATFYozE+5ONeM7TsbSc0n9c80RHH59I8LaPCPM48fe2aHPHVT32kgxASq4FPTRiUyD72OKoZ193/oXSb+ovO3tqzlo9uQBilIZpHyAcJCP45DQivax+8WGErECVVyxhhdySoKDFRtU+W2m6k7EZTIvvh0H3sCyTTkcKT3tUNX5A4ESXMNCwgxCIqvVKmwlnusTiqQNXKJ0+EnU4GsG55bzdC7ZqCxgxqtFlgnVlRIs9/4VuMBeSCw0K8K8LEy4hMGZHUy3vE0Xkb2P1wLMDe7v81B+QoANA6UatKTbpa9cIpfgANp5ERnj89VqwjhCoAZSzsKQjsnKf6L/jfc0EXr+X3i4soSYUWgTKAUgcxvKJPKZAA/v6HKhB5Co/taZqtF6CJaDpiJWW1BLntVsS40zKvg+bCrlMFSasO3RA5VrT7n2dlYR96LyLHhaXKW81dYJsA6f3pS4a1aXcpMZgaHFksNds7ZFePSgcI6xFubsBD6kOnxIg/g0QAulQrr7gf+ydTWv/lzfJtQGnhMhyOnkWp9Pu/dz1Q6C3cO7lg+jq1g7ismt2G6wSIyJSdH2bvlnfWs6SP2blm7tPtYwCmJmXcRk1ob0PwsxMiJVLhRpgvcNCRFna2KM+ULT6t6zs8/UEap03fH6df+o7CdGBgv8Zz3oAHW5KL1a5zUe8IpytQxQk/TgKkt676j9MBDSR2Hbqwgq4je4vOSdEKWXAdPnrYDh9uB6CXaFF0kdBMSh9baxyqF04W2NgdP/qmHx6PB9db/8hzFSGSIXGHVkb6x7Z20c/kxVlKC1KtVNV+SmIm7ZrKrKS1puAekmg5+8y/T/wYlFOhyDJLAu2wI5jXwliupx5F3pGhVyU0FvVdK9eQRGFwNUZcmHcCdIKQrLPEXhnRmeExqIqUZUtnGGA6VtpmUcOmVu/DMG5VmpC4KewyBN3PF8vMiotF2AFYJtrg3wDEWkxfNi6EF/3FR5mitjjA7A93UVlTxX5AtOxRyphQ2Wu8hyMPKIUliEaryi4ZGd10QfUlbMpClRQwGZXH6/Ra6E4uO9wascdV9z84Z9/gkcvmpuaz0d0ETv2D+cIisBmjNFGM5R07Gx31daZJG+K+3nbr5XJDD1k8uqjJR1PE/Iut0U15c2yuam3PcwRANIQLFEO7IvJ6UasJl63Cw+hGQp+ZYM0hjh34mi0qU7gfpybWJeB5IaYKfN6PRKWqER5I1oCL0bcAZcj8qMF7nm8njM1JPoH2e1YCpC4K/eF6iVuVpKX4h1zjdG+H2RaTzKgZteRluBZx7IcUuQ4J06PyRaKgWkmUf2xDNyVAs0aZol8ApmjukSDtcv9TNYCRha5eK4c5w5GQ/7z9Q2Zs3qi1Hwz2oHd0GJVfWhbC07TNlwxJclXF0uwh+UX30eFHraJB6gT/XwfGctBTnqFJCGd/TmdnhK6o/AS4cLZHieMXVz7K1jbobW2McRIlQ6BRGkokkgcFOjNGN/5PgeFT0P+wYhSWVzxxWIQUM8/POaQ2+zwrXQooLWaqKWDht2xfXFsRt9fhn7695mbYoF1vB1Y8bgPFwcHzLejHLFOM9lyIWlv/K+QsrxTpmGC24Cp7bKS6Nr0Bn+mlXj5O8rHgXkJNoeFwAUXOLeLPK7gcSoTn2qh4cjaN06B6HCGRBK9WEicO2ZShi3wH7MYiiVheQOhlruqCeCw3cultrgYcyi1ddZ+gSewF/bBtzkeAzzOfmXdAlTj0w2i1+Prtp6KhpAcstnxy4/fBmsvYebcyr+Eh6ATujiiHmZXmUhU3bSpyk1Lv8pvFlDNHoZs0uLM/ilDYPs2wZ0fcbP2bx1MHzq4pKdnMg/wfQNsUztx8tc0dIMcG1tpM3izpIndeeyoLfAWmsnK6v0oFvB6mWXiyzX63aTk01BVMAMgCYzy/gButgpIqpsuqdSAwJivAQfRU2BYx992tGN+r/JueJPvXMyJ8n0HEhJWIlOh4aLQAetdvtqsqAnfoNnM1U9WRBvhxwMD0waC3vXgSHwdl6i2RF5iNkn1TUlju9z0PD0qMxJ1LzlZt2447wbvDnRZCYEyNJpAiWYJcYrw28rKCEZXfMXHVC9z9KpavrFgrbvCn2exJHTzieAh4jBgoyhePB0pU3Oz1zkf077D00Z8s43TGSaIxHpSHtTTBej4uquoq8vVOsj1e06FGEOByeGBCek74YWo+ykrQzam+4OmxZgG9FhXzQEm9QKdLgcc3PT6kXeJd+nvGl7q8ie0k1LtYM+LvredF9Yx436RYBP8d+TAn/1ZaeBjNgfEz/cpGRukxhPAyp+pynO00jx9Z3RLuUMCencTXOIK151zeqj/0MQAsqno6XESIqp4cCxbjpTLmDXMS5wqAIZaJ0vKODPlD7NyeXKXyEPl8L5/GaZxFS5kNZ+g+UOy4GSz5SIEC3D/NBGeHiK02KE0fg7l9Ww0FKhwyEg0iSQGg1AMGIhANRh/4v3w+aDmKSydnURCJrgRljiYmlyh99e5za+M5bfueF0/CYkkg53BC8INJvVI/0ux8iX89O4W1gBq46jF5pd0Q00gNuI/0ZVhzkqByodyptVkGXoLBnCjvJdXnKZfL1dyTAUBMtUHN60liKQ67oAmT5t5bWBvRN1z0ifpFCVzthcabW6JxQMk7aYT86jRbnYM7DRj/ZG3L3FDErZegDex+4SXk/6zV9hHIHustd3Asen+bnx2waQoipXG+SWLChLGScrQgOtiLKVZKGo4ZQ8hzoREnS4tE8VT0bIFTCXtr+EnljF6YcC2nbuoihIx3J50uBgxyNBq5hfUUfRjjRc2VHlFKxy5M5HWNSvSqRZRwkII7i8LPWpuyqLoLcW0XBhEUjfU81R8pQQJkkmQVt1Ba/so4pf+AX/qoGJ5D2VZpXIRJJVo+Unf6VRmp6svDH2uvyfySdmYp83AD4uSKHKzv9DPgVTK++IOdcIlPqnwWSQ/83zzsW65yQrOh5JgyS2unPKJTIaMVsiKF04nQkTFTWJbdL5w1mp4n1KS7nS7iUTr++solv5BGFGcEahbQct25bbxJ4Hb95/o/fP3KHs2Q6ZMsCNtc52Y0/3i2QX/UdY/Krm2xGqXF86Aoppkgg/BelK9iB/B+th2laf/wiHX9gMGazGjkdVo9RJ0XJWRG7gV+GoAYg7wn11gyugXOomUzHCSykhwMEfkuCByFsL7vXz4G4RHTBmO30scIARKTobvI0B0CTkMJKw24c2Ch8+S9+hahRoB/qHFPkiwSQf8TAa3R7IMATYp8cgBHi21SMQoBSl/u5+j+6SmHurrFP9Put4/ypE33uLOTikhNyTHg0HsBUEAxA8PgOvEN4MhsuvvyExL2qF5pyUAh41W27FqnJiTXBa6BRJZrUCkXTR4ZCpowy+s9MqkPf6S0/LCma0sIZ9MIVk9bVIhA+0zKD4dobLfg9Pmgbx9d90xd4Fx/IUjJPDBfu2r5KJyzrotAzaoU5efjwgu0cD6496cPTtOBIzas2ooRmGYMAzqIlBJk9aPmN+/WVFU7NuhO2tC7ZAnnbutl7mpfCMs+DrsQDe6HegmhFp1/heJIEpo8hoAgQvRSAN4u0u0Nxb3akxWlz6puECSEsQTUFL96egc6jJdZ5so+Rg1hvZOJYVq1eTOjQHUAcP1TBLNR7qkreQ2gbsFphs5YnPPtRpiDI6352F497lu2h80HL+No7OpLtVksbKKxSgvt1OUucY870GwM2uD9f/JTc7dHBwnT/y5GLq8Adfh4/PG4/I5yAZvWX3B15zf7mwTlHFPk7A08yjbWAynGmnQfSs4uY2GZuGqmNNCxnoYx9inIkRaZU4C33aPI/j7GWTg3gOXB6S1bcWlTHaYmJJkh6z/luxDuB6JcwL80mKDFSRUXxkKrQZQxgB6PBrCtulcxiJZkwDABShFGnRCKFMIh8iyTJF1c678zuVdlxKwzKEe+bkauxt250JDPtaUxBCFOOVMxE7LYOHQlgnwwpqD0gVBgkzLPqTq0LMdzf/ttpFGR3VEBOodgYVXqPp7Xvr/zk4pzeQbigGsBp3XmSyCN2bBnEz9cucCuDGw6badqLKnoO9ZYhDTi6VKKgZ+OZDFBXsOQ4fCijp7/AvKV14QsJo1yI0k/Ut4g6rtpqTCu2VSATgqhJrzKikAL8aZIyUxxAI0fDBu/PmIw8GLv9+1+dG+DFn+sXNJgl8SAxzMtIO6Z0gCtgETjBP8/0as0AoCiYuRx2Y61iSuhDPA4wRWe1oG8r9WZQVGJlUW7pv2HM2oFMdiKIj7RV0Ap0IHa1k0elhWXB9V8dwR2F1fuiLN7zUP+hpNjjfr9+IC+R7q9cVqZTeOFzTcSfiw5aw2FNDItarb9GTI4XPVQSuH3nRuap9cBWnyLrnH3MKYdGPWHHlDdkAd7DT2g7NDsQFWWxFOJb+ajvAJoInwubH7C+4+35iFhS5bLn7Sv+wjQXszCX9G0a4wX10cfPnrSbhaJZtlLMice36c+NnhvWdEpeehIUL1Q+KA9NqnBH6E50BD8FeowxLmTK7eUZou9q/GQ/MHyNkmeOTfe3zS6IFsrOnOOnCPZCKEKSq9VtaGxcLnjWttWJODnpjiwO9ZBKbA6xk8wWqHMOCvm7trOBnRdnticiyc2CeVtLbZBs/y6auftIHkyjBtqiAA/MNhQl9rq/NL2MKTwM29vt2ic9VHJ0pHBiZNS0+I51fHB9iMHbV8FnVR+U++7aVg9KHi3vN1Y4lIZC+Z3CqE9vnz7EwhF20G/ahcl2GKcPgN+7aF0D5KZUFLnWUayBt7fEBKyw5Qu1tT0KuOEUGMqApzctrH6D8jyMxRnP3HNG8Sf2Rau4ZYn9zEbCPqXlPUP43rWM6s0bKSdrq8ZEmpboOy+oUrak5/iGhEzVlj0gvnzn4btDnpC6pfAXOj8a6VJZIbQvkVCvSuTcyAABpAK3bItIoQAW3lDh/OMUhzB7cf+YrMXdYUuXjAYfSqpwncFBPGg6S+8bDGr86bf/MHViNrLno/ir/umwafeVGM4ZaflcShQ9anLz8+28VKBq0A+8rDfn2Knlw3M9s24OcIW9YN2RaRC407QpvF7UxMaWRmB8AspegXACLAEjFjdTIcpNEg2d2kLxdmE0UXOyPjtwOKmtlAX9OiUxGMusod4VBw3izWVTzjMGSFGFoVUuCF+xQytnvE1kNUJi7iIXKUQlaB9m35J8rThyry2fxLd6ueE8bWW4H9Nz2k+ZHq2SWWPTK3igeo8Glz3YeKxUR++NwL8ZEIylIZS9lgxTgn7+v7lhlTVGw8MvyEt7Qdk5RjORewjjwwQVCkVrbdvPdNrLV4GTTJhaMVsTyrgynt8e3JTXIu6QOK7i8W+vlfRD9KjKyVP3pg0ATBC1n7/K+zG22Yu7I4r9OayjVtKpLJ7DEoEhIHKA7ns9DGCyrLLHTXNB8B0n/u/HuLkSniryxc/oT1xWGmroPvpEoEgeUuKjPWHzLOaGOr3ZI0hfx6qlbA9HA7agWjvH8wB6HDwA3kowcGvfUOMi53jsO5/KkiDcMLIVmE4gwP8x/eS/YytFgmvlrwr1cfJce5ZvnLDYwOA0a2B7nlXcU7CEFgSlxbJcCf2kTjIyzVboyM4EXhwZTh3m9j8InjmdB6YqbUGewwLMqz9n8/W4CcvN/XLYru+sfg4TkxnBaRZ4BMls1u0io2YTPFYfR13xADtuTbb4A0TvhvHyrDFj2EUVlfxYmXaDMC3JB96jfOPqfzSudrahmfG6zfO1T3oYuxXTTlxrCn9hEIT8ngiZK9Jtf3HPWdYh4uKN5QXvRanwu1/Af4Wt/9xSLc3wc22stcoJ6hItwX4sL3lC/KIW2VLFrh0npLolWoPsZuNYlxeWZrqAOjc6Ojc1ZAA7Dsso8FHlH+zepxahv0EJCF5Z22Pr1Kyt5aNmZmS3tmsqFte0wG5oAb1qQMvvo7OYmjkqJhZVngYl/w/dJkAQEkPm2jp998rSMxPxmavzH72r/7eLJTf7eDW07ZGPZ0BtP1aPYHudGCDNNC3wbClCLlHyK1SxdCZt+715NtyeQDiEHx/Pq9tMqVKCSIGW32EudMsCV0e69h9zVxd+0pddSVdChNewCfLueDIEwm+QjgZ0QkpAw8iMo3lWMqYb0RgC3NWFb1HFTE8qBkf95SzTCWRTcf4TK7YHWvJgxj8j9isBQ0nSckBnwA1YRoYV2uB37awTN+5M0mbtBPU4iT8+4uBh07T4eHdF0bu1jMD+6h1TGtZm6WMxkzwdcZpL+WCe5QV6eVRXHxdauShiGDslxb0PXVtDjzOBBZEoKJsWEMO8Wp+8jVZiCmmf1YOWTk4V+1FFD9agVm/xqtwT6mDzn86+0cqgg1cF9AZQm9AePm6Ok9vQ2qwKGjwks54VOy/9CB/kYt6ITQ/EwyeoyadvuLdRVhImVuRtjaKpK/OCJBqg71PxsTXh8CHhqGrfJPea9czhLJZvz7/7hXZM5d6rKMkZ2+5tXTXEqVyz7xVnR+5/iD0hnwWtpGPsG3FI5qxUrPa9NB5rvHihO47HgIvnvBdF93afztUEB57OTdHx9qEuIOgRdIOmlQ18Kuv7bvywh8lds2u0/96gDdvzrYUk0sb4pSmCqMUsIJHUikqY5DXKlxmf3JqIQ4HJbIW1BE7SuUeRr0HRQff5dU1PwPbtVdQV9XEp73H2KtOX2nLpGZ2N3Ddj7GpkR6gYpJQvNZ4Ag864mB6AuUbDNRxdBPfdzXEL67whEGiOKYJiDAH5Dd+ocKtCm+YxKVBtqovkPlWXYTqxygaSVuvi5DZlvbuM8DJzT8dDYZJg+55c48oQ/U5DblrG03aYJV7BeadMIP8/gOw2uqkXFqouVtkwxlhf1J68OPiYFtUqr+Vk9w5wD3jJdXmDYbal6gF+b/aoDVtYmoMT4IjK7OMSs5GEXXVGFh73Ns7sSDx4yee6tPh5zcgJ7xpKCWxaf2bMIDMIBzX8oKAqNVnfCqS2FJ/QoT9o5OUhTZ2WOq1GIB9DGPGekhjCX4sxxOj151AIx61/WzUglCENMNJK6I8OkvkA5M+wGLfM7skdyzwpj1o0ZaLo33r2T7HHIYgIOcF6OD87IQLGMwY/pA+lvorLE9SI6Db0VjsUhVZHhs6F4nKdmam9X62+GjqqmT4d8no7EYZOScxXt7lQXfF/48EusF4gwY1yvktCfJf4o+1lt0uIqky6mW+pye7XwptaPAH86lAkyD5eo+EXZPWhoo8i6efEeXKSYodHAYKcEJDGkesEl0LcQqBcVr3/lk5v2tA72kCy2PtdBCrLE8wZKpRkS0g8J13k4V3etVzZxJAcRxTtBzNOIA1eFNLhGRJkdrTCkcGUyxDxeRalCYU07APDFNgnF0wOuN7Li0HS3VxS5v701/+MP3N9C3aURFsTWFroCrQuHNazfmN3U2UJDXe2GLRxKUJKtxts0o1hkZoBoMMFngo34v3hhyffHfkqVS2bSkylx51PHnOhzWaZ6MXb6Kpd+rEjEOSAe2hVDDeZiuvM9t0+VPy7bdlXMk+vyNLd8dUQbIJnplWRY6pyzduuZmo+hi/L/xpBOsGFZwO7rwucHHGf03h1+ODfd20Z/V7ui4lZRV3i8l/TnKlAWWmB66/K55ppZd4yXc9JHtNYsJNqcPqPaBOinvKpQOJox1Lq1oT81Py1K7Th/Z9KfcC4PwOECnsfMVEV0enAPIW3iF8zcuasy0R8Nb+c9TychaCoQliGJT5WtcKHyNC9qThryBV1MlmO98YATcS6zvSBPg7Rgj/GxexRQTlB3M4KniieFMmZXsEGvp7AemyXnN44MY/torGw7UpoEXguiLFVal2QPr18MOgsGnSSS4K4K01Gt/7EMC+axLAUq2PSqo1XTh6XmK7oqejSkFQtMVnOgkL1Fpi8jSovj0ExbafBp5QPb7ByUIW5BqK50iTIrbQaWx5W+rks+2WYv9n1zoccR9XsZukLxp2nG46vmyjI9EoRx0QSVJpwKM+TMxVe3enxfC3X3pQkZcqXVpq+HCqHyPOYvfEHNkKvQHcE5AU0NvmG/3hpgcGxRwU6H0BIsj1jXUYaeYXjH3W30fEiykopba7r3OJuNzS4alm78IymMra7ZB5rqpndg4V6fkHUNJyg0xiX0fEMl5tW1CPO4kdAUCanczB9Q9kSfqluThesbr1JI7LwOZ/klN7A11cVUhrOS2V0yxBsPH7sIE8De0BnI/zlLIL2OdhfFK0u4dqTdseu8Wwp54shbGYf8v5MTQcpWRuPevX50KCvD4PwHlfy61WHVolMjsQkl06egO95w7Ir/fnJ1u9LvPL1YFcugPU6HIskclA5cEwgiykWJj/GfsX2qyqX+gNruYZ3umRQMt/F8+SNwlULIVfkahSQh83yLy39cNo9ufF+O0l4Aglu2f0hQ613v963w11gZdHyHK6wf5sMot1Z4g35J+SKSb3zso0SIK9eOaPtvJgJe+LAJAw1zikOlKJwQxXd2kjy/yCwzTeRu4XmxI/ROgSDJlHa4PX73tV2tPLok3gaJIZtwacn35og0XhhcU0RUBmwLWwIkYwWu3zJUIQAGxWcoTkMa2Gdj9wrnDbAOXgEPFEm4nu6MF3viAvc+tAeQzlwFaZVN7v0WNJ9zGZ6ISuhgQqJ2agQs+a4tzqGTmNCtGyLGp9mVJh2SOdy4M8urteo6rEFZ5NgBkndeGEduZ/IlBvIN/yZdVj2Lie2RwlAfFwglo2kyV1R8F2bap055IpZPfEBegjaOVVlLl6gE/5dJKuIDD/4dC5xxdy0Lw1oHIPi65dNhPHLKbFS/UCoAa9n1Ba8FFN/Lr5snHXdnoAi/aewwRFqg4XJC4QV/KmbwAXS71oGCmJ43RF+eJL8FojZ7N5gqTESt1Bn2nFB4FQVl76PscVQlMN0s3fN0cMn79WBXpei4yQWLv7DWHs23ZUx4an+/etQcCqfI1ixUYsrRi4+DApcZbnWHqnPvlV8LX49rQkZ7DWdlUFKVR7DKgd/4F4yS431Y1/3BLEo9OHa9LYVw2J9L85EMho/WCAyMNyEzmEnEFv/t38lJhiosa8CEwg52JaMUgnTPWDiEup1wrt1wanZYkBI40JnF2RmYiHC0rqCdQSYAy+4CRg+exDlkI8rnnMQa4jWOcnvsQPg3jE93JatkhEptPSaCYmLMQ5iLh3mqO+z69Li/WVbtSQa673I3TGjdeKJlZdUYGiDiHqJ3b7nHC4uKbVc039rh8ks/kzJ/zT2H3DbjCDIQy+8lHlFfc/9Q3A8A6EPX1ODylVU8qp7vz22t7I0tMy2u4ara7VKE1kz8UiBnoHLU+GLr1lO2rXjELNaMGjwV0+i1fM95dpAuYDbcSSV6Jmwtu592qvIzOBGSW/TNthKtc3nBl8J6YVTSXv214iAqutnaFPiPqJ93Y7hwqIba8KySXDd8tjDcvdi92fpE5Cfc/1FKyI07zrKl0Y4OMXGUTCnadSoGkjjqdY2p+taCMUmP0AbIZ2RuGWo4yMqcOfgWzX6qAfYn20Vdz/pio7Yjy69v1FQx5VU7r5YZj+oCD5CKCxOWcAB1z11wV8pffxvBoQRh0i6zz+md7IcyRcvJ5THuIuGcqA3UpS3Q5kMgK89n1Z4C45YS/o7DyhX5c5F+sQjcsFmzjdnxNrIRthwYYk6tAcklgPxtbne/S80jbsATmV/zb+we+MHAAdAmG56JckjnTfXZSBR8Fp+cXKUvfV+sw9MZjUNbkSMJqa3tDGjXmybrbmVodnOUjCq36XxXAUIB+hGIvLfV3/jpLIdMsZlRQbFGQIvXO5q7TLSTqCujOEbWPfMVswsVp2TjxbCPbEXvibDdZkoVG+XdzSPdN6L2YumjKyIlqvMh8DltSx6Ekbj6rQT/2AVbsRCZi9InPAHztVPB8QxMLmTSTAzVKPS9KXMfAQpcfSxfe6KzqXTfdvSovDuUsorygAYE65+30Bi6HUATjTCir+Sms81C+Hf6k8jElTulAJpwQaIyXq2jtFuYPse9K5kUBm8uqVn1kJRKc4PQ4jOXqQSoR33YoF3vIwJxd5rocK79ErvtL1n/8O3gDUUN0goe/H6L8BIzEtvpT/9x9vgUeCOYk42rNhIxNcGn7jbR/iobpfAi8/Enzd+tcNMIlJUyWgbg10xNopqnIonmzE3aKtXjlWiJKB79B0VOpe4Kg49ZZQTJemMtSufQjIcnOi//BFSxQJKloInK3b36NIigpft7aoBfd80kH13pl7e0YgewE5e2xNmUG0n2iqK6m+fdLRZ31GzuvK1HTirMNl1X1ROMYC8l6l9buYIG1W1YsF2pSVPYjZ2GE+D8DskFDaLXrnjWm8x3MqO1EYvVzOUJi2TWfSAKsMncy9IOLSEAtSa/FrGXmEs2mDQwwJMVs94D8PVYQZ2PP3I/vl+xikRw3d44DX8JOJeZ/nsdSsQX6ecV5yV/iqMgu0htttcAk6vhmVx7gk0DDaDqFzJXHSgJLvJ8MsFZI3d6pJ6S9IAtRpGfMAt4qJWIdWxFZFMJod/STYVkd9HR1EIf+7+Uc7BleTjOmR4plS56ZVpjbdZZpEdhPKj4ZkbHf0SGAiK0TH00Gb2DRWH/D75iEDuL/mltoEnuyBimhhknc+Kms4hg15gBbrxWjShyapfxdggqsy12d6ZSEWw7MONhjOb7I3TGALCIbzxq2oQLrLAQimbiXIzuUoqRRXqxoTsnGUKjTqgd8IOFIiVo0O7l/GbNv/46ATuM6KmI3SPxbvM4q3iWqrdz7HzshchDRbtCL/IH66wgNpcFuDPkGq8X3/Q/iiU+3zpyh5MlELw+BmOuc3prtdWyapCNIqa3jNGprZv17Q4qJhbEO7QLg5CeG4SOY8lcXVOxTrlqHNQvN/VLQ5dyQymG6YrSs8ncik0re6QcPQV2V5xxrWWDZECH2ETY8772gmLmHg3SgK/+7IlO3HjAGwkb/PLn58L6Or6b2nHDMHhMYB61dmmLbr/RuFunOQD3edzW03eS41bFWo7G85ADbrATte7G7NnbA1av1L1IgmOUEoE0yPE3GvX2oHctvOhJciH5qLfvcB8u0P/rvOCST0100X3oOOekYUdZw3ztyfFW+T6FEKOZSBVHjSdNw1veZkFjujCkaHpGnrGZrPOv+Iu1pWUKJrtGTdrqsyEuJkmZ0zdc+HC+Gsmjbr9C6wtjJWbsVJXwx/16/BBNajro/iV3/rrCGD2F2f0N8ZBCwEZwkGdXlgThcIej7/Hqh5avHt7RU+6VbfdotG2/yWvDZA9wOBczEYBhFtojzU9O7DHwC0cEibkYJonHd+j2j7nnxerHTX11gw3nu8NSfVeVHpa3t6/cnByOtNmmmiwy4DtTxjzJ9UGJjH+sWQGRMGJWTj2GyLgKg+LfYZwF5YXzNuM/8l3lUDHX/Zdj7HKb6n4h8/qc+F7l/pjvfFjHwPebb+v5WOqvMBnVi+Tdh/y0S4gLknXWJ7UKJDmkwrIanERFkGqkSCGpB5rm9JUfCN/nPHjGVwWOhocxNohKOi01Mm3mmJylAptuqgGdFuunKdaKczJjRNE3KHiaLt8rvzBZPEQGw74oXt58Zq4rk1U/IqZ3yL6sMnGi//I2neb8MbQRWApzBXzu11Fik0zPHDLeBL6Za0EtGIMZvS544gc/H03OqU5IT4UkjCt6nrySdbIlIzbHtvtQbMVbmCt8qffz+ZGmfNFqqtbvs+RGQk8iF+/4SLsTv3/MNFFzW+cut9aR0UWskeNuH2iiwxBx1+4nCaDSEyHV++eCfJS1miGkL6FAhr++CGIzcu3gi7n8XEdMjE9vNHTBu2gsjGwsqnCLoHxGjHlm6Ri5V8kF7ZyClQLWMQqKL7n+Jpi6tnymzw8l/6O8P1HZ66Vh0NhvHzeIOgX00tx8MDVuZ5tOljgkbC6n2diQlYTozJCaYM15cp31tYCP8THiVSqfptHSJqsgVXeydQUdyGQVeMa+5lGGR7yXDVBKCZMTojLOQm9PZYmwdcPGWxZ4zRQslf6SLJBhtT/MhtPajJjsA6VclrMMqUBW3jFgPr6wiUojbXexftrTJ3CJbhFUHtkGxmm0NaglVwboZim8cxma9n3+kNG6tJIjScUVkcEp25kKzZq67JMKUFEytCzBe/UyKYJoSY9kjztX9Paj/JH3Bd2uVTsyIbqVe9f3JxT1yR2nt+u16MFhzEvNjO+9K1CGS/Cx8z5FACx4dENQw+LWpRDlnGqQbxJ2+TxA2tGCPZeuU0+ZK6vVN4+KuxXza6Rh39vKxShykJDbS28R6hOPVLqfkEqLNsXo6uYM3hMmdyqyJq/fXpnMeSZ22vVNDLge9k3bmLAfKW76jdgqeHOf3kcVmNn5HPNOcLaL42F6Y1+5fqEnY+8T5Ri9IR0TX4M3mJbDyjpGBpntH2CfBKnAY2RiWQ7Uac7YATkT1WjVgq2xu53DL0Bv3UO5X3s0Nwk/yphubTHQokwGf2tQOmPm4LqENXneSNHxtqpyYm6D+HQGC45lbOJfkSAZs/n2SayYD2UohpvH1z2NHBO7nvB2edaHIh1bm27t6jE9ZrHQhC0BLgeZgpcI+6tBfF9EBRU3cfYQzY+vScvkMh+JC3eCDntF5y+RC0x5zkIEox03XoikrC7gHJwcLo2uNvh8jffgcURtlgcWt6Z5EwA6cTyoftcONxz64xFUm7PvRZ21G2e0QRFVV0j6X5Zng+cQE5zG7nWedA13GRrExx7Dvh3NwcTXSKV9wAUF9C8ufak5IxCFSogBW4h3yRuBTcB82k2tgEvjF6PyiNB5lgktcagIpfgYZxO8qFEssy3YkcXxFclr1lcYl95JnGzwARB2TcEzhDhUQoBXiM70NYFSY49YgcfDY43YMmDqwrgSOkzVfDFhmooBAwgAAA\",\"Mandy\":\"data:image/webp;base64,UklGRsAuAABXRUJQVlA4ILQuAAAQPgGdASpoAWgBPkkijUUioiEipNHckFAJCWdtX8iSCtBVU+8RcruPR7am3fkV7ZdSdnZE4+b0t3jQSGi+Kdo/4/Og0n8S4/GHDGAXTxJ94K0bqX0EvU8l5ZlTuAZq9l0LSJuHJD68LfrnQX8/YZ9AW/qDF8ZoTgxp+/JyQMOfm7IB0V0+aKGXX0jOKVWXFYcIod8c26xCZJaHIkKGI4frsBEM6k+9nxOszXoiosE8Ax+CgIir7QvXkK/1kTiFeZbsuCKuFpEMEPxaOt4FvhTuvo7CIZuKWEf/qh/soCflxr4ep6PzJlufNOHsAlZpwJXV089EsLwBf76tau9MO3nptaqKItqBBfkZDnW+777pw+zSu2v7WCTwv/zzy/WgfNhAqLC38e5dd554B9kApOjNynMLap7Isp/kQHIOmbeL9CXGxq3QKni12vr7YPijFXWV62TLudzN7dhBKxxxw045BeKPlGKu2YpOkRMUf24XZsX3elnZWrFTfaaN+oYpfL1kt9YTIlvYDECKemkwGL1y+pOL0Cw73gnVHZ2F4Ac5pbGChypYKWmGDGx7Np+KWgdvXbClHPkj+j+J0L5iS+FwmA3irA3KWM+r6hMrf9Wc/2J6hEzfQHfoeJWMMBBkMXxn/1N4aoOg7krpGEV4aYUgNiQuPepn2HCue/nQj8cshEiHRbQhBxDEgdUedRyMZAJ9xncrZNcqMZjNvkc+6ij8Zzh9Zam+8CtQdfeRcJcZTI8Ej0q+oyhYyINuvXCLbC5SeDaSnKfBdWKqYoNeVwAyutWmqoBScAgXP9nTt1Tp5uFaeAWg6RQ9ERVKaFfWtKZGDr+Gqz8bHq9y1YzmhFjw0ckdLDEkVqDgcFB1DVSRcbBxD1gXrE6a4NuC0mQ6frrlf+B2uR/7JmhRULpx2srb/jvtqqAGqrZm0uE81Lgb3LXR9fr9yinndjO1H6NUd+iGN0tepb6j3O+B5IBZJFhuwAdQGBh7Fx8Vqv786OFk4JyOkdmzoGG6aGtZj5X6hepTyyR6LfSIzOhfWKcnPWNDI4IYfPz8DTC69dgjkhX/4W4I+2bujw9hkmD339QYRBmTjreKn88AOnTpn3Fe77Vsk5F7dvRAoyWl6fzOPk1awXxLDWiM0jfiXnBgVNG2uNB0AOdof0KS94sgE3qprifSfhRKAFK7klkp519uBdk8cpUdR56nYsv7hYfAJS1l8RIgNat/lXghqqL1VWkuCJWg/l2UWG0KJnN1qjF9KmZSdzHRaWu8llzfKQ85SdO7k17+Ja6jTn1K6rCONLyToCRmQWBqaOuuiUiByTBUH/INwDpw5WcwvEe7eFlldlVv+AyYpIkOzgaQZ71voye7qg/0K5ZGgMehuS7shqdIj/j+fc1PMtU7Q6qAceoJyJq5H60Vu+GHMng+5Pli0Fh+80NP6uRHdAKwvY6SUjOg13Io9BwlWxAFHrOM38jvGvTAk/l2rimRYuEHGg42p7dexAkFsEVsLyYcG5bZ2YyfVn7cRz9zMGs+2DvRyyfYnA19BZR7Ty4rz7cpT4IFxhpoRQUv8At1JPQ3eMzk65hxSUB7ytXARhb9syOkqljf8FM9Nuj6YdzmiYuMaKLCr+8Quj5M/tajYo5bH9Bslq1Bu0gXaOMhNtDDRg1+BGJR2WamsdIbTgx5P1pL2Xow0+ic9yMk7Z6NXWtsivICmUtT71qkvDe3UCf0XqKoU92oUryCV+ZgEzw270ctRIvJOwgFxGrdB67bYMdCE3CRVsNg9W6wMKrUOk5KFoVHkiv/zaRSVVOxQ2Odt9Gx7CKBPPz+A+Hmo8yp0FCC7mXp10cQvEyqSg8SR8HwTy8KYTtrzc98Ddh1XkBs9mt+vnjywFcR9+VCcL6teaaUFBumaK2RM4oGNILhid8TNGDHqpOpGu8PtivXuqzaln4qcajvBall1D7qi4Y2ZEEg1slyAy6GqjpRelLAmkwWq/f+pMzzp0GvCA9qfoUeljrDZDdXwZu2Y0y5Py6axIfHvBiyH/WboHUzkn6f0WC2EwJlGczbf0YxUIROHC+/tR78JDpfveNJvgA2Q4SiwCB/SnRCTn7jGdFv8z1DWNYyJJdzyf7B3Atp9WpMAb/BSlbLF3CJZs3ioRh/wdWwuz8KxhgwdKscnggkSEm3FfqsgwiNyGaPdYyVMDU6n3K6TMahhUnc/4mS5ABqfvXZBMx/6YwyKgSzBr0th5sAhReecTp65HtzgG1OyVL38sF+0q+qA5kcfqv7nvhYxo7w0C53OfjJwK+fIoZO7sDnSHzgpnkxWfpFxbwy34Wd+pBT4Y2Vl1Sfbf/x9lDm8SQJ59Sfo7BW+DKcHyhoeE9c/daO8fqXWWFCQjUD2xSG/5epiXsm2mUtsY57BGBnNJ73Fl6vj3qluVGSizbE+cWdQVvidflws2zJwDkMe+NS1KqZdzc6YR5knFFazyJOUW1I/xRR8zRKBugJYknn94zPqP+94Geear73A4SuRWHfQwaWGmgGz45UAVVEwQtz/2xngdD0W/Ssnuw/rH+d6cg6xaP1pYGFa3sRFUOEbMUjL8uuSYG5+vQhHIPMs8YjxZwv3vFfsORgZoF5Bc/jg0dD/+dJOp+RmoOfdqA5knfqQkHsWUFNfFuxNqJvLdMv7mWOsks6ke3KvMPDknyC9MudowJOvqj0j6+uQThP2lXbT+ICBIttAz5Ay6eDg2C8zVfvvyhNxgMFh3SYqS3bff+IhmeYyZN9pHBoz4pJxw0fQ9u7a4DMeAKhH6o3fd+DIfZPL5G1QD1X9hYpMs5Ee8RMpQSkDjKe7v2v6pIr+S3H8cG5zaW5Jo3NgQSWNflVmlDhSkWQ4+HFu2ni0ObpHd4JEiUjsFXt8wEmrsDNy5D7l29jhv7DpN8B6gCl0rsXDtPivGpp2IPlppXvKdclg56TJCYSQ34KJlSsR3qaxLzA9GQYqxem9NwIO3o7+vLX5GeL2ZBQasg3mP2Rtm1VG+vEvtfuAqvSYg+iUb8y+OvdewQaGkUe1yFv54C/wGQmT2wbEKJsATFYozE+5ONeM7TsbSc0n9c80RHH59I8LaPCPM48fe2aHPHVT32kgxASq4FPTRiUyD72OKoZ193/oXSb+ovO3tqzlo9uQBilIZpHyAcJCP45DQivax+8WGErECVVyxhhdySoKDFRtU+W2m6k7EZTIvvh0H3sCyTTkcKT3tUNX5A4ESXMNCwgxCIqvVKmwlnusTiqQNXKJ0+EnU4GsG55bzdC7ZqCxgxqtFlgnVlRIs9/4VuMBeSCw0K8K8LEy4hMGZHUy3vE0Xkb2P1wLMDe7v81B+QoANA6UatKTbpa9cIpfgANp5ERnj89VqwjhCoAZSzsKQjsnKf6L/jfc0EXr+X3i4soSYUWgTKAUgcxvKJPKZAA/v6HKhB5Co/taZqtF6CJaDpiJWW1BLntVsS40zKvg+bCrlMFSasO3RA5VrT7n2dlYR96LyLHhaXKW81dYJsA6f3pS4a1aXcpMZgaHFksNds7ZFePSgcI6xFubsBD6kOnxIg/g0QAulQrr7gf+ydTWv/lzfJtQGnhMhyOnkWp9Pu/dz1Q6C3cO7lg+jq1g7ismt2G6wSIyJSdH2bvlnfWs6SP2blm7tPtYwCmJmXcRk1ob0PwsxMiJVLhRpgvcNCRFna2KM+ULT6t6zs8/UEap03fH6df+o7CdGBgv8Zz3oAHW5KL1a5zUe8IpytQxQk/TgKkt676j9MBDSR2Hbqwgq4je4vOSdEKWXAdPnrYDh9uB6CXaFF0kdBMSh9baxyqF04W2NgdP/qmHx6PB9db/8hzFSGSIXGHVkb6x7Z20c/kxVlKC1KtVNV+SmIm7ZrKrKS1puAekmg5+8y/T/wYlFOhyDJLAu2wI5jXwliupx5F3pGhVyU0FvVdK9eQRGFwNUZcmHcCdIKQrLPEXhnRmeExqIqUZUtnGGA6VtpmUcOmVu/DMG5VmpC4KewyBN3PF8vMiotF2AFYJtrg3wDEWkxfNi6EF/3FR5mitjjA7A93UVlTxX5AtOxRyphQ2Wu8hyMPKIUliEaryi4ZGd10QfUlbMpClRQwGZXH6/Ra6E4uO9wascdV9z84Z9/gkcvmpuaz0d0ETv2D+cIisBmjNFGM5R07Gx31daZJG+K+3nbr5XJDD1k8uqjJR1PE/Iut0U15c2yuam3PcwRANIQLFEO7IvJ6UasJl63Cw+hGQp+ZYM0hjh34mi0qU7gfpybWJeB5IaYKfN6PRKWqER5I1oCL0bcAZcj8qMF7nm8njM1JPoH2e1YCpC4K/eF6iVuVpKX4h1zjdG+H2RaTzKgZteRluBZx7IcUuQ4J06PyRaKgWkmUf2xDNyVAs0aZol8ApmjukSDtcv9TNYCRha5eK4c5w5GQ/7z9Q2Zs3qi1Hwz2oHd0GJVfWhbC07TNlwxJclXF0uwh+UX30eFHraJB6gT/XwfGctBTnqFJCGd/TmdnhK6o/AS4cLZHieMXVz7K1jbobW2McRIlQ6BRGkokkgcFOjNGN/5PgeFT0P+wYhSWVzxxWIQUM8/POaQ2+zwrXQooLWaqKWDht2xfXFsRt9fhn7695mbYoF1vB1Y8bgPFwcHzLejHLFOM9lyIWlv/K+QsrxTpmGC24Cp7bKS6Nr0Bn+mlXj5O8rHgXkJNoeFwAUXOLeLPK7gcSoTn2qh4cjaN06B6HCGRBK9WEicO2ZShi3wH7MYiiVheQOhlruqCeCw3cultrgYcyi1ddZ+gSewF/bBtzkeAzzOfmXdAlTj0w2i1+Prtp6KhpAcstnxy4/fBmsvYebcyr+Eh6ATujiiHmZXmUhU3bSpyk1Lv8pvFlDNHoZs0uLM/ilDYPs2wZ0fcbP2bx1MHzq4pKdnMg/wfQNsUztx8tc0dIMcG1tpM3izpIndeeyoLfAWmsnK6v0oFvB6mWXiyzX63aTk01BVMAMgCYzy/gButgpIqpsuqdSAwJivAQfRU2BYx992tGN+r/JueJPvXMyJ8n0HEhJWIlOh4aLQAetdvtqsqAnfoNnM1U9WRBvhxwMD0waC3vXgSHwdl6i2RF5iNkn1TUlju9z0PD0qMxJ1LzlZt2447wbvDnRZCYEyNJpAiWYJcYrw28rKCEZXfMXHVC9z9KpavrFgrbvCn2exJHTzieAh4jBgoyhePB0pU3Oz1zkf077D00Z8s43TGSaIxHpSHtTTBej4uquoq8vVOsj1e06FGEOByeGBCek74YWo+ykrQzam+4OmxZgG9FhXzQEm9QKdLgcc3PT6kXeJd+nvGl7q8ie0k1LtYM+LvredF9Yx436RYBP8d+TAn/1ZaeBjNgfEz/cpGRukxhPAyp+pynO00jx9Z3RLuUMCencTXOIK151zeqj/0MQAsqno6XESIqp4cCxbjpTLmDXMS5wqAIZaJ0vKODPlD7NyeXKXyEPl8L5/GaZxFS5kNZ+g+UOy4GSz5SIEC3D/NBGeHiK02KE0fg7l9Ww0FKhwyEg0iSQGg1AMGIhANRh/4v3w+aDmKSydnURCJrgRljiYmlyh99e5za+M5bfueF0/CYkkg53BC8INJvVI/0ux8iX89O4W1gBq46jF5pd0Q00gNuI/0ZVhzkqByodyptVkGXoLBnCjvJdXnKZfL1dyTAUBMtUHN60liKQ67oAmT5t5bWBvRN1z0ifpFCVzthcabW6JxQMk7aYT86jRbnYM7DRj/ZG3L3FDErZegDex+4SXk/6zV9hHIHustd3Asen+bnx2waQoipXG+SWLChLGScrQgOtiLKVZKGo4ZQ8hzoREnS4tE8VT0bIFTCXtr+EnljF6YcC2nbuoihIx3J50uBgxyNBq5hfUUfRjjRc2VHlFKxy5M5HWNSvSqRZRwkII7i8LPWpuyqLoLcW0XBhEUjfU81R8pQQJkkmQVt1Ba/so4pf+AX/qoGJ5D2VZpXIRJJVo+Unf6VRmp6svDH2uvyfySdmYp83AD4uSKHKzv9DPgVTK++IOdcIlPqnwWSQ/83zzsW65yQrOh5JgyS2unPKJTIaMVsiKF04nQkTFTWJbdL5w1mp4n1KS7nS7iUTr++solv5BGFGcEahbQct25bbxJ4Hb95/o/fP3KHs2Q6ZMsCNtc52Y0/3i2QX/UdY/Krm2xGqXF86Aoppkgg/BelK9iB/B+th2laf/wiHX9gMGazGjkdVo9RJ0XJWRG7gV+GoAYg7wn11gyugXOomUzHCSykhwMEfkuCByFsL7vXz4G4RHTBmO30scIARKTobvI0B0CTkMJKw24c2Ch8+S9+hahRoB/qHFPkiwSQf8TAa3R7IMATYp8cgBHi21SMQoBSl/u5+j+6SmHurrFP9Put4/ypE33uLOTikhNyTHg0HsBUEAxA8PgOvEN4MhsuvvyExL2qF5pyUAh41W27FqnJiTXBa6BRJZrUCkXTR4ZCpowy+s9MqkPf6S0/LCma0sIZ9MIVk9bVIhA+0zKD4dobLfg9Pmgbx9d90xd4Fx/IUjJPDBfu2r5KJyzrotAzaoU5efjwgu0cD6496cPTtOBIzas2ooRmGYMAzqIlBJk9aPmN+/WVFU7NuhO2tC7ZAnnbutl7mpfCMs+DrsQDe6HegmhFp1/heJIEpo8hoAgQvRSAN4u0u0Nxb3akxWlz6puECSEsQTUFL96egc6jJdZ5so+Rg1hvZOJYVq1eTOjQHUAcP1TBLNR7qkreQ2gbsFphs5YnPPtRpiDI6352F497lu2h80HL+No7OpLtVksbKKxSgvt1OUucY870GwM2uD9f/JTc7dHBwnT/y5GLq8Adfh4/PG4/I5yAZvWX3B15zf7mwTlHFPk7A08yjbWAynGmnQfSs4uY2GZuGqmNNCxnoYx9inIkRaZU4C33aPI/j7GWTg3gOXB6S1bcWlTHaYmJJkh6z/luxDuB6JcwL80mKDFSRUXxkKrQZQxgB6PBrCtulcxiJZkwDABShFGnRCKFMIh8iyTJF1c678zuVdlxKwzKEe+bkauxt250JDPtaUxBCFOOVMxE7LYOHQlgnwwpqD0gVBgkzLPqTq0LMdzf/ttpFGR3VEBOodgYVXqPp7Xvr/zk4pzeQbigGsBp3XmSyCN2bBnEz9cucCuDGw6badqLKnoO9ZYhDTi6VKKgZ+OZDFBXsOQ4fCijp7/AvKV14QsJo1yI0k/Ut4g6rtpqTCu2VSATgqhJrzKikAL8aZIyUxxAI0fDBu/PmIw8GLv9+1+dG+DFn+sXNJgl8SAxzMtIO6Z0gCtgETjBP8/0as0AoCiYuRx2Y61iSuhDPA4wRWe1oG8r9WZQVGJlUW7pv2HM2oFMdiKIj7RV0Ap0IHa1k0elhWXB9V8dwR2F1fuiLN7zUP+hpNjjfr9+IC+R7q9cVqZTeOFzTcSfiw5aw2FNDItarb9GTI4XPVQSuH3nRuap9cBWnyLrnH3MKYdGPWHHlDdkAd7DT2g7NDsQFWWxFOJb+ajvAJoInwubH7C+4+35iFhS5bLn7Sv+wjQXszCX9G0a4wX10cfPnrSbhaJZtlLMice36c+NnhvWdEpeehIUL1Q+KA9NqnBH6E50BD8FeowxLmTK7eUZou9q/GQ/MHyNkmeOTfe3zS6IFsrOnOOnCPZCKEKSq9VtaGxcLnjWttWJODnpjiwO9ZBKbA6xk8wWqHMOCvm7trOBnRdnticiyc2CeVtLbZBs/y6auftIHkyjBtqiAA/MNhQl9rq/NL2MKTwM29vt2ic9VHJ0pHBiZNS0+I51fHB9iMHbV8FnVR+U++7aVg9KHi3vN1Y4lIZC+Z3CqE9vnz7EwhF20G/ahcl2GKcPgN+7aF0D5KZUFLnWUayBt7fEBKyw5Qu1tT0KuOEUGMqApzctrH6D8jyMxRnP3HNG8Sf2Rau4ZYn9zEbCPqXlPUP43rWM6s0bKSdrq8ZEmpboOy+oUrak5/iGhEzVlj0gvnzn4btDnpC6pfAXOj8a6VJZIbQvkVCvSuTcyAABpAK3bItIoQAW3lDh/OMUhzB7cf+YrMXdYUuXjAYfSqpwncFBPGg6S+8bDGr86bf/MHViNrLno/ir/umwafeVGM4ZaflcShQ9anLz8+28VKBq0A+8rDfn2Knlw3M9s24OcIW9YN2RaRC407QpvF7UxMaWRmB8AspegXACLAEjFjdTIcpNEg2d2kLxdmE0UXOyPjtwOKmtlAX9OiUxGMusod4VBw3izWVTzjMGSFGFoVUuCF+xQytnvE1kNUJi7iIXKUQlaB9m35J8rThyry2fxLd6ueE8bWW4H9Nz2k+ZHq2SWWPTK3igeo8Glz3YeKxUR++NwL8ZEIylIZS9lgxTgn7+v7lhlTVGw8MvyEt7Qdk5RjORewjjwwQVCkVrbdvPdNrLV4GTTJhaMVsTyrgynt8e3JTXIu6QOK7i8W+vlfRD9KjKyVP3pg0ATBC1n7/K+zG22Yu7I4r9OayjVtKpLJ7DEoEhIHKA7ns9DGCyrLLHTXNB8B0n/u/HuLkSniryxc/oT1xWGmroPvpEoEgeUuKjPWHzLOaGOr3ZI0hfx6qlbA9HA7agWjvH8wB6HDwA3kowcGvfUOMi53jsO5/KkiDcMLIVmE4gwP8x/eS/YytFgmvlrwr1cfJce5ZvnLDYwOA0a2B7nlXcU7CEFgSlxbJcCf2kTjIyzVboyM4EXhwZTh3m9j8InjmdB6YqbUGewwLMqz9n8/W4CcvN/XLYru+sfg4TkxnBaRZ4BMls1u0io2YTPFYfR13xADtuTbb4A0TvhvHyrDFj2EUVlfxYmXaDMC3JB96jfOPqfzSudrahmfG6zfO1T3oYuxXTTlxrCn9hEIT8ngiZK9Jtf3HPWdYh4uKN5QXvRanwu1/Af4Wt/9xSLc3wc22stcoJ6hItwX4sL3lC/KIW2VLFrh0npLolWoPsZuNYlxeWZrqAOjc6Ojc1ZAA7Dsso8FHlH+zepxahv0EJCF5Z22Pr1Kyt5aNmZmS3tmsqFte0wG5oAb1qQMvvo7OYmjkqJhZVngYl/w/dJkAQEkPm2jp998rSMxPxmavzH72r/7eLJTf7eDW07ZGPZ0BtP1aPYHudGCDNNC3wbClCLlHyK1SxdCZt+715NtyeQDiEHx/Pq9tMqVKCSIGW32EudMsCV0e69h9zVxd+0pddSVdChNewCfLueDIEwm+QjgZ0QkpAw8iMo3lWMqYb0RgC3NWFb1HFTE8qBkf95SzTCWRTcf4TK7YHWvJgxj8j9isBQ0nSckBnwA1YRoYV2uB37awTN+5M0mbtBPU4iT8+4uBh07T4eHdF0bu1jMD+6h1TGtZm6WMxkzwdcZpL+WCe5QV6eVRXHxdauShiGDslxb0PXVtDjzOBBZEoKJsWEMO8Wp+8jVZiCmmf1YOWTk4V+1FFD9agVm/xqtwT6mDzn86+0cqgg1cF9AZQm9AePm6Ok9vQ2qwKGjwks54VOy/9CB/kYt6ITQ/EwyeoyadvuLdRVhImVuRtjaKpK/OCJBqg71PxsTXh8CHhqGrfJPea9czhLJZvz7/7hXZM5d6rKMkZ2+5tXTXEqVyz7xVnR+5/iD0hnwWtpGPsG3FI5qxUrPa9NB5rvHihO47HgIvnvBdF93afztUEB57OTdHx9qEuIOgRdIOmlQ18Kuv7bvywh8lds2u0/96gDdvzrYUk0sb4pSmCqMUsIJHUikqY5DXKlxmf3JqIQ4HJbIW1BE7SuUeRr0HRQff5dU1PwPbtVdQV9XEp73H2KtOX2nLpGZ2N3Ddj7GpkR6gYpJQvNZ4Ag864mB6AuUbDNRxdBPfdzXEL67whEGiOKYJiDAH5Dd+ocKtCm+YxKVBtqovkPlWXYTqxygaSVuvi5DZlvbuM8DJzT8dDYZJg+55c48oQ/U5DblrG03aYJV7BeadMIP8/gOw2uqkXFqouVtkwxlhf1J68OPiYFtUqr+Vk9w5wD3jJdXmDYbal6gF+b/aoDVtYmoMT4IjK7OMSs5GEXXVGFh73Ns7sSDx4yee6tPh5zcgJ7xpKCWxaf2bMIDMIBzX8oKAqNVnfCqS2FJ/QoT9o5OUhTZ2WOq1GIB9DGPGekhjCX4sxxOj151AIx61/WzUglCENMNJK6I8OkvkA5M+wGLfM7skdyzwpj1o0ZaLo33r2T7HHIYgIOcF6OD87IQLGMwY/pA+lvorLE9SI6Db0VjsUhVZHhs6F4nKdmam9X62+GjqqmT4d8no7EYZOScxXt7lQXfF/48EusF4gwY1yvktCfJf4o+1lt0uIqky6mW+pye7XwptaPAH86lAkyD5eo+EXZPWhoo8i6efEeXKSYodHAYKcEJDGkesEl0LcQqBcVr3/lk5v2tA72kCy2PtdBCrLE8wZKpRkS0g8J13k4V3etVzZxJAcRxTtBzNOIA1eFNLhGRJkdrTCkcGUyxDxeRalCYU07APDFNgnF0wOuN7Li0HS3VxS5v701/+MP3N9C3aURFsTWFroCrQuHNazfmN3U2UJDXe2GLRxKUJKtxts0o1hkZoBoMMFngo34v3hhyffHfkqVS2bSkylx51PHnOhzWaZ6MXb6Kpd+rEjEOSAe2hVDDeZiuvM9t0+VPy7bdlXMk+vyNLd8dUQbIJnplWRY6pyzduuZmo+hi/L/xpBOsGFZwO7rwucHHGf03h1+ODfd20Z/V7ui4lZRV3i8l/TnKlAWWmB66/K55ppZd4yXc9JHtNYsJNqcPqPaBOinvKpQOJox1Lq1oT81Py1K7Th/Z9KfcC4PwOECnsfMVEV0enAPIW3iF8zcuasy0R8Nb+c9TychaCoQliGJT5WtcKHyNC9qThryBV1MlmO98YATcS6zvSBPg7Rgj/GxexRQTlB3M4KniieFMmZXsEGvp7AemyXnN44MY/torGw7UpoEXguiLFVal2QPr18MOgsGnSSS4K4K01Gt/7EMC+axLAUq2PSqo1XTh6XmK7oqejSkFQtMVnOgkL1Fpi8jSovj0ExbafBp5QPb7ByUIW5BqK50iTIrbQaWx5W+rks+2WYv9n1zoccR9XsZukLxp2nG46vmyjI9EoRx0QSVJpwKM+TMxVe3enxfC3X3pQkZcqXVpq+HCqHyPOYvfEHNkKvQHcE5AU0NvmG/3hpgcGxRwU6H0BIsj1jXUYaeYXjH3W30fEiykopba7r3OJuNzS4alm78IymMra7ZB5rqpndg4V6fkHUNJyg0xiX0fEMl5tW1CPO4kdAUCanczB9Q9kSfqluThesbr1JI7LwOZ/klN7A11cVUhrOS2V0yxBsPH7sIE8De0BnI/zlLIL2OdhfFK0u4dqTdseu8Wwp54shbGYf8v5MTQcpWRuPevX50KCvD4PwHlfy61WHVolMjsQkl06egO95w7Ir/fnJ1u9LvPL1YFcugPU6HIskclA5cEwgiykWJj/GfsX2qyqX+gNruYZ3umRQMt/F8+SNwlULIVfkahSQh83yLy39cNo9ufF+O0l4Aglu2f0hQ613v963w11gZdHyHK6wf5sMot1Z4g35J+SKSb3zso0SIK9eOaPtvJgJe+LAJAw1zikOlKJwQxXd2kjy/yCwzTeRu4XmxI/ROgSDJlHa4PX73tV2tPLok3gaJIZtwacn35og0XhhcU0RUBmwLWwIkYwWu3zJUIQAGxWcoTkMa2Gdj9wrnDbAOXgEPFEm4nu6MF3viAvc+tAeQzlwFaZVN7v0WNJ9zGZ6ISuhgQqJ2agQs+a4tzqGTmNCtGyLGp9mVJh2SOdy4M8urteo6rEFZ5NgBkndeGEduZ/IlBvIN/yZdVj2Lie2RwlAfFwglo2kyV1R8F2bap055IpZPfEBegjaOVVlLl6gE/5dJKuIDD/4dC5xxdy0Lw1oHIPi65dNhPHLKbFS/UCoAa9n1Ba8FFN/Lr5snHXdnoAi/aewwRFqg4XJC4QV/KmbwAXS71oGCmJ43RF+eJL8FojZ7N5gqTESt1Bn2nFB4FQVl76PscVQlMN0s3fN0cMn79WBXpei4yQWLv7DWHs23ZUx4an+/etQcCqfI1ixUYsrRi4+DApcZbnWHqnPvlV8LX49rQkZ7DWdlUFKVR7DKgd/4F4yS431Y1/3BLEo9OHa9LYVw2J9L85EMho/WCAyMNyEzmEnEFv/t38lJhiosa8CEwg52JaMUgnTPWDiEup1wrt1wanZYkBI40JnF2RmYiHC0rqCdQSYAy+4CRg+exDlkI8rnnMQa4jWOcnvsQPg3jE93JatkhEptPSaCYmLMQ5iLh3mqO+z69Li/WVbtSQa673I3TGjdeKJlZdUYGiDiHqJ3b7nHC4uKbVc039rh8ks/kzJ/zT2H3DbjCDIQy+8lHlFfc/9Q3A8A6EPX1ODylVU8qp7vz22t7I0tMy2u4ara7VKE1kz8UiBnoHLU+GLr1lO2rXjELNaMGjwV0+i1fM95dpAuYDbcSSV6Jmwtu592qvIzOBGSW/TNthKtc3nBl8J6YVTSXv214iAqutnaFPiPqJ93Y7hwqIba8KySXDd8tjDcvdi92fpE5Cfc/1FKyI07zrKl0Y4OMXGUTCnadSoGkjjqdY2p+taCMUmP0AbIZ2RuGWo4yMqcOfgWzX6qAfYn20Vdz/pio7Yjy69v1FQx5VU7r5YZj+oCD5CKCxOWcAB1z11wV8pffxvBoQRh0i6zz+md7IcyRcvJ5THuIuGcqA3UpS3Q5kMgK89n1Z4C45YS/o7DyhX5c5F+sQjcsFmzjdnxNrIRthwYYk6tAcklgPxtbne/S80jbsATmV/zb+we+MHAAdAmG56JckjnTfXZSBR8Fp+cXKUvfV+sw9MZjUNbkSMJqa3tDGjXmybrbmVodnOUjCq36XxXAUIB+hGIvLfV3/jpLIdMsZlRQbFGQIvXO5q7TLSTqCujOEbWPfMVswsVp2TjxbCPbEXvibDdZkoVG+XdzSPdN6L2YumjKyIlqvMh8DltSx6Ekbj6rQT/2AVbsRCZi9InPAHztVPB8QxMLmTSTAzVKPS9KXMfAQpcfSxfe6KzqXTfdvSovDuUsorygAYE65+30Bi6HUATjTCir+Sms81C+Hf6k8jElTulAJpwQaIyXq2jtFuYPse9K5kUBm8uqVn1kJRKc4PQ4jOXqQSoR33YoF3vIwJxd5rocK79ErvtL1n/8O3gDUUN0goe/H6L8BIzEtvpT/9x9vgUeCOYk42rNhIxNcGn7jbR/iobpfAi8/Enzd+tcNMIlJUyWgbg10xNopqnIonmzE3aKtXjlWiJKB79B0VOpe4Kg49ZZQTJemMtSufQjIcnOi//BFSxQJKloInK3b36NIigpft7aoBfd80kH13pl7e0YgewE5e2xNmUG0n2iqK6m+fdLRZ31GzuvK1HTirMNl1X1ROMYC8l6l9buYIG1W1YsF2pSVPYjZ2GE+D8DskFDaLXrnjWm8x3MqO1EYvVzOUJi2TWfSAKsMncy9IOLSEAtSa/FrGXmEs2mDQwwJMVs94D8PVYQZ2PP3I/vl+xikRw3d44DX8JOJeZ/nsdSsQX6ecV5yV/iqMgu0htttcAk6vhmVx7gk0DDaDqFzJXHSgJLvJ8MsFZI3d6pJ6S9IAtRpGfMAt4qJWIdWxFZFMJod/STYVkd9HR1EIf+7+Uc7BleTjOmR4plS56ZVpjbdZZpEdhPKj4ZkbHf0SGAiK0TH00Gb2DRWH/D75iEDuL/mltoEnuyBimhhknc+Kms4hg15gBbrxWjShyapfxdggqsy12d6ZSEWw7MONhjOb7I3TGALCIbzxq2oQLrLAQimbiXIzuUoqRRXqxoTsnGUKjTqgd8IOFIiVo0O7l/GbNv/46ATuM6KmI3SPxbvM4q3iWqrdz7HzshchDRbtCL/IH66wgNpcFuDPkGq8X3/Q/iiU+3zpyh5MlELw+BmOuc3prtdWyapCNIqa3jNGprZv17Q4qJhbEO7QLg5CeG4SOY8lcXVOxTrlqHNQvN/VLQ5dyQymG6YrSs8ncik0re6QcPQV2V5xxrWWDZECH2ETY8772gmLmHg3SgK/+7IlO3HjAGwkb/PLn58L6Or6b2nHDMHhMYB61dmmLbr/RuFunOQD3edzW03eS41bFWo7G85ADbrATte7G7NnbA1av1L1IgmOUEoE0yPE3GvX2oHctvOhJciH5qLfvcB8u0P/rvOCST0100X3oOOekYUdZw3ztyfFW+T6FEKOZSBVHjSdNw1veZkFjujCkaHpGnrGZrPOv+Iu1pWUKJrtGTdrqsyEuJkmZ0zdc+HC+Gsmjbr9C6wtjJWbsVJXwx/16/BBNajro/iV3/rrCGD2F2f0N8ZBCwEZwkGdXlgThcIej7/Hqh5avHt7RU+6VbfdotG2/yWvDZA9wOBczEYBhFtojzU9O7DHwC0cEibkYJonHd+j2j7nnxerHTX11gw3nu8NSfVeVHpa3t6/cnByOtNmmmiwy4DtTxjzJ9UGJjH+sWQGRMGJWTj2GyLgKg+LfYZwF5YXzNuM/8l3lUDHX/Zdj7HKb6n4h8/qc+F7l/pjvfFjHwPebb+v5WOqvMBnVi+Tdh/y0S4gLknXWJ7UKJDmkwrIanERFkGqkSCGpB5rm9JUfCN/nPHjGVwWOhocxNohKOi01Mm3mmJylAptuqgGdFuunKdaKczJjRNE3KHiaLt8rvzBZPEQGw74oXt58Zq4rk1U/IqZ3yL6sMnGi//I2neb8MbQRWApzBXzu11Fik0zPHDLeBL6Za0EtGIMZvS544gc/H03OqU5IT4UkjCt6nrySdbIlIzbHtvtQbMVbmCt8qffz+ZGmfNFqqtbvs+RGQk8iF+/4SLsTv3/MNFFzW+cut9aR0UWskeNuH2iiwxBx1+4nCaDSEyHV++eCfJS1miGkL6FAhr++CGIzcu3gi7n8XEdMjE9vNHTBu2gsjGwsqnCLoHxGjHlm6Ri5V8kF7ZyClQLWMQqKL7n+Jpi6tnymzw8l/6O8P1HZ66Vh0NhvHzeIOgX00tx8MDVuZ5tOljgkbC6n2diQlYTozJCaYM15cp31tYCP8THiVSqfptHSJqsgVXeydQUdyGQVeMa+5lGGR7yXDVBKCZMTojLOQm9PZYmwdcPGWxZ4zRQslf6SLJBhtT/MhtPajJjsA6VclrMMqUBW3jFgPr6wiUojbXexftrTJ3CJbhFUHtkGxmm0NaglVwboZim8cxma9n3+kNG6tJIjScUVkcEp25kKzZq67JMKUFEytCzBe/UyKYJoSY9kjztX9Paj/JH3Bd2uVTsyIbqVe9f3JxT1yR2nt+u16MFhzEvNjO+9K1CGS/Cx8z5FACx4dENQw+LWpRDlnGqQbxJ2+TxA2tGCPZeuU0+ZK6vVN4+KuxXza6Rh39vKxShykJDbS28R6hOPVLqfkEqLNsXo6uYM3hMmdyqyJq/fXpnMeSZ22vVNDLge9k3bmLAfKW76jdgqeHOf3kcVmNn5HPNOcLaL42F6Y1+5fqEnY+8T5Ri9IR0TX4M3mJbDyjpGBpntH2CfBKnAY2RiWQ7Uac7YATkT1WjVgq2xu53DL0Bv3UO5X3s0Nwk/yphubTHQokwGf2tQOmPm4LqENXneSNHxtqpyYm6D+HQGC45lbOJfkSAZs/n2SayYD2UohpvH1z2NHBO7nvB2edaHIh1bm27t6jE9ZrHQhC0BLgeZgpcI+6tBfF9EBRU3cfYQzY+vScvkMh+JC3eCDntF5y+RC0x5zkIEox03XoikrC7gHJwcLo2uNvh8jffgcURtlgcWt6Z5EwA6cTyoftcONxz64xFUm7PvRZ21G2e0QRFVV0j6X5Zng+cQE5zG7nWedA13GRrExx7Dvh3NwcTXSKV9wAUF9C8ufak5IxCFSogBW4h3yRuBTcB82k2tgEvjF6PyiNB5lgktcagIpfgYZxO8qFEssy3YkcXxFclr1lcYl95JnGzwARB2TcEzhDhUQoBXiM70NYFSY49YgcfDY43YMmDqwrgSOkzVfDFhmooBAwgAAA\",\"叶列娜\":\"data:image/webp;base64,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\",\"罗曼诺夫·叶列娜\":\"data:image/webp;base64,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\",\"金发女孩\":\"data:image/webp;base64,UklGRg42AABXRUJQVlA4IAI2AABwBwGdASpoAWgBPkkijkUioiEmpdRaYNAJCWVuDjL5/PfFV6Ja3KDUi/V+6D3A+Q/NrLrnNEA2rfUh5jX6+f6zrdebv9z/VJ9Sf9h9Qr+zf6rrwvRZ8vD2lv3eyiads1o2S7zeabEj8Q85Pb3wDn79o1BMfP+oJ/QfQPwjqAn6e9J/Qw9k+wb+xXXj9Jkpj7YbXSCz55lX6X+QbJsOf0bfwJon680GPCiZv+MUP9uLsvY118irTqmjDVXJWyr5Rxkf+k6PCNk8FkjRbq/8dUWYuPTs2fQEJUD3ZcL4wNEp5jPYptOwKFELyV5uuCRZq32vd4A5Oxsv//+wTll2hYkEET3e4Qit54ZRVuOy3eL+aGUsanaR232nGhKrqW1Q0qseF9RqvEUoHEM1plbtEqnKm2tvgmm86uG7/zzrIjkorL95I1oKQo3yxhh27qhqhxh3JsVKbQ+7zrLGqIDX6OsErgnGGslI/O9gjW8enduG/elHJmky1Ppq+EpTvbb2N1BySLyVArVqTRUVn/TVstjvDr+aQkHZFeCcnlk9unk2nD1pctfu5vUSzZe/tTk21jvYn7sgvLKcwWROUDKpxNhaKSPzguunFbQc00qcW3hfKva5JknOFB2QLNR18b/evZAJhQpyiOLrwQVEvqGLZpYvSnmZv5uy3JXbyMbyiIi2XcAtfFOkKkS0O5E1Mv7jSaEO1GUrhSLok7RVsji7AfW6Db5RcSqVDV7icetj25dJh3QJySALZjS6ULQ3x+b+0vWRLnJrifG27T8Ytk/bbKH4jzUt/RVgPXQSN/GF6qH23QcUJYdXVpohlzxN6tQj0R8bDU37zLM1UHjBCzXW3ZgpBWjY3My3SMMOTcW4aao8wCgW3JiPGb/APo8l7/P4SVhn+8QneKDqUntQfDt9nQ51KHlDcFCk1lKJD/eCTefRn7xngoC+lURVQn5WMq/bQXdnB8cfK2d26zRRGMV2gvuO7/hAxGzMTfQgJdmV1XzFW7TrfHM8XGBaCg/qmxXmKP+4wcBrDJor3cCUwhKNFGozRugI6onhvPYQTxrTKZr2SIgeQbdDMHITUTfop4Yhv+nc7PoRp5IWMoo2hHJGOS1wWQwfQWHD+ve7g+ZN/7df+R2TLGncYvtFDkinJFUIm0lIlQGFWIJXC/SHf7Kw0yG+toM9+royIlf1pa78007ttoBa/FzdVy/TmsICmN57gRRSS3JHpdcA/Lxkewt22lZ/2kvVnO1FA6ATtjALUzofRCST6+wI+EskUqeVBJMfV5jRPfWXoD7SlKtAZKdgkv4F85UB4pr8/7OCIXNcemMtW6XHdgRI82OdD/92ybYJwZuyixTaCG6/DU1Q1usPHQBeSu217B/yTbaoUDAaShrQcbuW5oHcgL5euYDeRLqkjz04jy/+yDkUrvgX27an4mzoKWuQF8b9tFG4+PganvQvwkON57VtBOgKJrrMbE9vng3xBYSsQRDqRFwusXoLo4eNsl01nQllKl4tnpjhJOVb0NbE2fldaRndPJfPE8mchVCaOGVlvZtsqPaQkr0ON9BihMDU5tDR9yzDGPPeOkYO0rLOhHWNyjThiTEbOXtVjrTdlJK0Z9DeFOQF2sH2skAlL72eReOgoUj5BNck1qLUd1RDA2xp7i3sB0fVzVbbxv2c2CyoQ48qzauExp2VTVJXAIxkLr+LePpRg95/Dkj904G6o8gkQzbruxEuRp0XZW8O8w+zbGiQ3xvWBhqgzpE5CkhYYVBs9a7577mvnd9AZCR+PUf1iGoLcBNFNfzSFdkrEWYnAQeeR499bu4yXbXmaaaq9fl1EtD+SvmImc5OmX2MrrNNlYuWkVWDIuSiKtkastAcP+30670CF1TWEpdWU98leO9CCz///dXu/Ta/sdacK7VVwDeSy4+IQVc0QSxZpYJqO0DO7gmHLrl0jHwbK/4G7aJRkGZSQv8Y7t9GEYkVInGOT5s2v4rC9NLDiZ//okxnCVSw62R3eM3bfFd7ZQxquIh0Wq1NYLxuYs+tCx8x+yg7HoFF0REZ0kVZr75b+u/bLhV867LmVG3DSIS/RhjZViYRx96WEUX/GNCoeYKBkbICkaDDtrmbKJ/j3+jCY6UGStD7XBW3MO1rmD3XKwj0gBhUFtxMNsNoztzZH/UNfIFXnt+k4R+BVGSRywomTZdRfrQVg7RTpxYswipG3KEsFeaBssjvs8Tek2/4rtnh5xm05Acc0zc9byrqci77+jlv5JUXYYj7KxKaKee/S8YHoFqtmbaSDeE1GraQ/1ShGzIm3ruHXpczHcHaXpMqQPyfpMUtCv6dHNdX+Qq/hwKa0SVWOepdP0+/adWnlAtbm2punJd/ugkWS1ORuxYxTDIl/nodLzhDsg/YJqRuUNULUjAWlR/Ss1Aig0+l/CD8Fo1KDupG3sr0IUooJLml7eotKLodHI3/ezrqLa3atJxZuLhh/aeJkKTgV7SlRYYyxLx30/D+ejL+H774uBzrMdak879lwXq+Ed8OpHuveHEmzDJEOZ3OodBCFGKx3By4lML7SRR3nYl0kcrIRydKksJn2UYARG8AL9X266ymk0+1M/x4ffjsouKYn7SgOD5+6qhE/5qofWY0W2YvD+VCFLpgOfH2/uucydE+E507kRrIof1fL/+YT/k+PLJ2pY9TPEXCMfL5BH8/kAlDuOzxnhtv8QGUlv6fOGiva1ocQ7c/Nhmgry13oEcgCYYUPXntmLziO/VRJF/Zs/pdBXeYFOHge7N+5q/la8VDsUphNhoa+BfOGu9RkXQDcflgbvGkH43Kk8v/xr8I6nvn3Sjdi0cAAP72QbOS/6pws+qUUA//wIJf8JW/8JW/hGrn26luGywdEtekowUzTXTrmI6k0y37Fv7XL7JToMhsITuiphc7Fy4V5iDm6+oej1vBTVV8tG8KneyYsxU5Sn/juExEIuR7qRxKmV7fOAtL5RdpROzJheGfWN3hdn3ehY5mEZUu7ar22VLoJtW8XLpZVauNw5w5GFaJ2er0JCbDC3Qv83eGCDdZ/8UU/tUpSEJDx9aXWV/VQWfRp8k37o9CSQ85ILzN/S4YWpZ4Vd5AWhhp+/P7PvGdi/gPdqOWQdyFplEF1EJf07fDWqYkbwxpUZ9OkkASLdld0vJ+oxdse3RbaRRb81S0OkpxuTxAyJiY9nQf4UelqPMnHf0jwmPMVXjKFk1HizZ4jMFNWBuBfRW9iOIM/tkpwi16wap4rXlMYEpBl06Xg/b8d9vX1EITOaXhatXhj4JdqpNOpKJ9Ma0XZ4m0nr3wNf4ahnzL12nxFOfEzgC3NThVL8wEcUlnmZz/Fw9eaRZ+PlqG2xWAfn4dAqAiWdKtEuqaK6z34jnsPz+iROVq5Wt4JX5p4ZYSWo/DRggOs6CB6+h499LLRFOzjp81oGU8waLC4nSZfxLButj6d3qrOfQ32hCf0DOENBgM+qHks7xir76Tj3iUHRROYhjWByLWxTCtFoDRuKkYBnBuIzGuSYb2GJHZCj8wyomx6qcMPsfDc+6xw6YXPK+5pUed0hq5A31fmAv9aJDnROL0iWqEIjdtx6ocBCDbOlApewR4lLJYQuBcMhBE9AeKwG1uoRqWXU3URr+ygnq0ScWJE7ODRJmODKjWTEzvtBrCik/1DH7a8xPhlx7Ep0/SF1QVtFKZZWmXOIFoAGvcIPSYpPXSDTH37QQ6iRkk0UhwMyZgGqVXvszg7TLEMm40LXff/x81gCkUxo2XRXcV/Pmf3CzTuHWjOy3pzL56XPlPN0imvQRDZh2/dr8KlHZhvqysn56SXBHHMVaJvMVDb1+RieqmNE7FAzuan0uq8ZVXoL+9I5Bk2+a8WrlKRUWyAaDKHvGRfcKKcuUCwmKj687D7DEQqu5s2RObi0znQlPgnT7toGs8HCqVL9uYKPYoXcoi7GTnMcm6D9tkRBNPz860z+NKbK0zvt/ZNBCvJp9iNc7L8giYB8wnbPID8Kd/+UUb3DNxu5J3nGsPN4dr/SCT/wSdBBDcwQ+5s+U+eiAQbDopV6zkTGttWdWXL/NO62IIEPKTV5qm/HeEnfgyRjYEymbzYp3/ALSmo3R/zkG945ArbVwS1KHQcBeB7Slew/4CblyWrJY1rljuZfOwUncI/yI6+ZcR3BNTU+P6K2S0p5hOC3lDCoYnZjkx8iwXp2mS+V6f1xfiZ+heMJXcuZZq0Ckv8cCbImXvXpvB7vXZN/A1G3jDfkPV3pMJxKcCT7/N3hIfd5jVFcdCWojaWorkzMUoLnwwSSbmpFinLQ9WxKn4+p4tqwnZV5cvwM3LksRxtcEKdm4XXL3YpdR0tnv6LJoW9ueMeg3HNl1NPVaGmuInRzfHlXfMPFoMEBr8g5xxqk0Pd5EQ/mchalbzFf230FWo0iqTHbJIcyLaHO89LWpHJVl720LltXpMn2RkiLwr/lsX8R0yybgU+dDH/18vMTVA0Vh+bWgaD9OfPizEePwWdW9xGO0N/JfwrViMHFT4T7dm9NZlWpeFRijxPPtlIu4jiZt+n/DYm5UDRIVLHAme1Vynvmfy8z+CXjediwu/EAIIF17GfEvAqaduOPNOZLh2VAKPR7LFzCKipcrMkxH7L1YiSmES2nKcq1lWsJYOp+XrpyRov+ORTZ84eWFlu7Dw4uDzMJhCT0h1QU1Acr0yQqSMg28hpZpqLJj7OAXxsLRKNtKfBYIchF74N5tl/fF9et5SwOCXojaST+F4ZrSlj6o1nT4iqcKxaLIBzO3OW2JE7E7TU+kL6bngjYp1T2+HVHQpbxgJMgwGRSzIMNugbfBEzg95ppwfaz2yX06TPRQqgWbfO5eI+P30PQ7Yao0WCODZRZUHnrFt81ByzL2X9bcOj67f8Md1L+WWQGsTG+YCaa/aHBaCjFcNk1cNc6Y2a3iGQ/poiJGN63Y3MQf+leMWlxSBxrxGnFA9HYUoaSBMXUT4ovbSx0n5ZlSHtJbRc7BdinuB1HVxvcusQsiNNLK16rAuR5tTIagMXu0qc1/ZPNyfkMiLZf4YeULPZrhiVJL9PD0t5YOupGpeSR911OEWTUx9G9kR6S0ZVmuui9Z6w6w2ag+379gZz9WUqVCBHZhvZgfSP8TS4w9HnV9RV5BRrDP5a7LuQDeu32ocyrGl9sWYlfmbzZKZ+QBmJ3RXJcB0b5YlHJKEVkT75Bf6+X522a26BmMcDlsrs8qQ+tSN7T1FXsp0n8ROV6D6X+rXf49y9djGMHdP15sv9qZLbU+5HrEb8Js7Gf1OwnBX1bua5GHbwL6+qDeGF2wyt1Fjlp76kzAEbbN6wrw3gsGYchMZzntDUD5udm2ZGytTTdeAXLRaUTm1awueC4npAxzZfjpu7Xfw1cN9qKuWmyuJBgJu4s/IRxddnE2G4etkD+Kb7lrYRSisLf2ZuaVp5XvPHdavWRZbrEG2GLg56w+5r/k6uPmMlMgD+EROtEiaJvFpiFNW7g+E+TBJ8EnAd+J3qIEoMXh5qXG6ca7ohtSZq7IKZ/Yd3jyljne7nfdD5uxoiG0JeoCmhDAlOW9WhBy+Si66s/vDaA3ysT7frDN2qDAsP+uILh4KbwIR5HBXiRQIOYYrlDRtUJ/+f9XTbpkDbknCaJC9IPE+U2q2TcGqQig6hLCUTpzCbYelNV/Bipz1DEN0IU0H5qDrRnWGNxk0Ff5dKNI22u1hs0Kjshcpe3Uhjh21ApG5K19mVjPNmOxPyhUZdfVY/fnSmLn5tH9BLgwcz4x5ij1ATARsjqXdyCfPK3D9NEG18fMA4yr/hRv98DmgJAogcDQbqQ/W7kNUN47mF3tvc5xyiLYY6V+U+FOX80DWtQkoAZ5IoWA6v2YB2gjgdsmi9C6kAZP8EhCeUp96ed716IDOmf3dUVdjFiuXd9a0W0fgMH2Ww9ophJK0H46lLU6MYUhthhxRdGZWb02M2Ty4svJGWShFBNVitdm1Tiv1AfM9g+Y0DtQkODTWOz4I7oVL85ffLEKSOWvAyWqjgWlI2JS5fTS7BHtHAK+MYwbzlGRk2dGhZO8euSNNxQDlbWmv4/Htof+2pycIEuwrXx5MPOvsMaZjVphaFLZD7c5EWRo7oAMvvUsr/EZFis0NgBJTvObOv+a/MO66a2eYJhk8IB9q/tM+oxW+OmbXg7R20MeyZ1KeRb+fDPcNBjLVOvoZLKEnOxs765MXB67pu7/jhXeXHkbCxkrLfFeKUs+CpSbsTCjJcwO3dwCpul+dXmbmL36uSOE6hRkw4LWVbzHykhuXq6YsFaAnn4NfEW0Z9Ya/1g5Thve+8szxe/1+NVVnTnfP+g959ZJd+C/tuzDb0sT6zi0Qb0mZ7YibPbG7Sjko5ojxWAWygVp0UD7MNvmgeMeG0nZiQ4hz4KsGXvD4gQa76c6aqsMlT3zGWaT0gSkIBfcNs6xdoa0l+Ip73/UzVEoxE1jtWVzBZ9vSZPdfNrwcTjC4yDPS0IYYUT1oxRWCUO85LZIz2iE9V74Sg2BOauNIgEDhfbQWhy/wuIPSMaPSU7PefDD48EX9BE/6mtrhnuqFuUiVm4neuhls+lhhyFs3QmkUahSeyEE/J/f/3K17eBERd4d9MpueFb1SEvuKRwu+95lne26e96YTQUuf80Uotb6nksRo/HAAJVSPPaMC6Z/6MMRfKna0Iam/QT2VleupszAI5qYPbswgANFSYCjAQto39zptlt1B5jXu/MgAZarb5JUTK0qI/Lg3ZfJWIqVwCIm2tmWy2OMmfecoZ5Ob6H/RigtbE5zy5Y1i815Ki2DE3M8OBMdQgo1+mlwJVljJMy5br/Vx6G9gtqsYReq9WG1SJhn4ynVMvHbjPLEPGh26FXf0h5lIsv2n7ck6NkHlhGdU3bN45m19uZVNFNTwNzyNHaJjyHhBUQiUdv8o0f/WwhAcne/t85QN/hkdYY5pfKd9p+5k3o26vPnu4nXWJl07/57mV8iFqh2VkTw4b2J5OmfvMY6tIsUb5urGFd6sk8l2zhreHOfjDz3BcMki6KP42yowmQSP9Zd/zR0iK9Mix/j8av/Vz+dBQ5MAQMR9++VJX0l6IKowHEHsSdYx5K2YR/tBH60HBW8kIHCN0BYA/mJ/QRPpR1Fx9qRUn6dbKa34HJ3JQ3H+nNdubZF8esR4bDSbSeBZ1gpslxGX+j26HjmnxqQHGYiZlYlaIUvhfpI0EUpOU3mUBe4JUjTQmj3cUQ6CGbn2Hgx/Af/cq3e3VXAVmjwKaMze2SmXduSvx87UhRB1dtpzvbHdcwRfmKNqgnHrxYlhOpObdgOjjlBS6KqrQDYgOLvJ9VP5me/Ncpose58ILrm6j4uZBmUOr+MRc1mloWfPKZx0QZ7NL7n8uS1xNnTrpZh7LtWAbAzmvOVNsEZk8E3Gx0HLxKI4QCpDP042JCO6hScGsstpzfdio08sTgaB3d6gVoQYBNDOrJfz66wlx2RPLkLQbuY4jLq6J7sr17THDQIC5gtVq/+TynnPlneDoFpSwLOYvasWN/eOOkIjO2NDGF0BZYEAJxI8hP9+gNi02bhIo88EmE7UNqmyzU5txxQ46TDG73foiv2mmBCsHB9NE+LgAB7iElrMJWLgClv8JSb/t9HFQL34OmT4WSIqDEmnZ0h+3wBPmukKIJiFj/rlSA3lEkRK9ajuP3J8s6q5Ko8XMdifNYfKByn2sfw+OXaO6wUXnVZ0VnAmzHyKZ+od86TOf8mKLPz2YMWjot2KrHYc7t9QjBBd4joJAXvI43uXV8377jSqVZazZrLe/RAMj6q15zvLVHhraDtzB9pdW0w0Q4J4C0hILRRto4EG4HALeY/dhuMXjgeHZPAM8Mp2dh4hWu7V8iJUBX3agd1wigHAY4Nqw9zEuXhRt5zBDP4VKaczdF5rD18NX5slpz4pTbMjZ42sfXhvWbemeRlP8f1fhUfNjombp16B2Vj18H8Yyp6UI8YTqUUZSUZar2dB9IaCLXRh+gT0fgSrV3A/kkhkqzie1gsKh6RV4IXZb4GbAb0k/7kW5HFBpXZBQss7FIgR1qD42GyzJFf512cCBdb/v4M+KTd6jzCA0ATfWcvKn0doxB92o5XP+tS6Gpf5n3gSOoZLL9m59Ejf/vS5BbW7w4Jn3wH+7h/glAGd2dT27hNNXSB8/8eJP2ZM8+DLrRBFZ3+w2Xp8sxLUHi0ylipibm5alS3WdaZ+89Xt35rKYnc3aOs2/LUkg9IcbIekcOKX8QPAbU2QeGRhtQr8jvsbV/WjDK0cTv0BYdacxLl0SOErJczTaaz/t4tFK/3f1NQkhy3Cl6lJjgOjwHekpoSkcig3yLAsBrZZXmukMl6HdlxmQOduxBM2aCRFNjdAoLvCC2DyWpoLwHnrhG1MWNUEzemHFYbS7owPwdSMPzDiTSpF7yzJL84IsMHDfA3hDTko7Od52AAK9Ax6UQ5TrglBLPJDcNoX0TFMObdNbmINKGcb+SGEkLBuRMCM5Bd+GAivmkBGjCAoxjdwuYZlE++zASV2995IzVYA9kQo8PS+sADgKBEZaL7Jh6ssWzYVBkiggPpx+yFfsetsmLAft3xyY4Rfb+ueAoS3SybrFd3Bzt+8R0HIwz5dVlYRvWHQu4C9Z9ZZJQ65vpoy98qTIGgDLK9hVUV+ltG6zobFV5AYRFTv1xP5+oQHbmfz42BElXG/2zMTPpvC2YtzJ9PVCdcaBz+UYmM/yYhUvPnNGIVysM+hfkElOq+AL1G/x+MQTZERzbbGQKYSDZBJDs4B5sAXJrZfU4/t4FJrr5z7HRJvOoDXwLtWt5iXOoOajqKLvJw7tvn+u3SSVDaM/az067gZWWkb466TwBbTVfyehX78CPXONLsIip9rvKoglt+Ae9fmxNxFZOTQ7wOBXhYlSm/oKsROruNfEOFOKFOvAP345FTRtOvJiWWxlOKHPLwb+NR8JNoIyzcHDg64gvRyPDMw86aqBp3MOvoCWeyf5qHnnJudxZYpO7nci0KrYT8mb20dOq3Yqk4tDrW07jYu11MhWzbjUBlbkteNaSJ+c/PHRWLvyL/GaA4G4JdX+z5F76jlyGrzCjxuhvkJ+AZ37U3iTAKFdCLw55Oj10vuEPs2iIaMV8xho54/HahXXd9mhDmXpYVOmcbshxno7YdcjQpqtl/8q/Trag6hb8lCx6TMsJ+C2P8IxqWN/9H4qXzYBwru3mKF0p1SfUOGE0yD0Ho018vX5MfkhCm5QBgvMHQtqylgbN36FZPjKnRRvgwJN+dXHuuyvtVN/oftxlWqXGY3++8d259NLQPJme0yD2qJxYBwHF+X+NWsYJzd7Zr/fW10zfeJ1a0H24gmbTSvwY13GPbXpqEvbLdE1AL3eatdUURIPqUvn9365QFIXicExxEAntqwB9h9Wgpr+7bmHEeBGTJPhNnDGrZ/NgAxWBg3DToWXTkjd/As+HV7Kr6CoLwOLKYI2wrgp18A6FWAqblfrChkiycMpvMWml4uivDlIOAQ7jDdvEZ5LTV9qhSHbyOVHd9hKRq3lThD4STfnb5jOJv/V2l3sWKsOB55Aa6sFlBd8U2RhmKAUa0lRN0dgqNa13MBEZuaytW+ECpMbZP6DDqtbCL+38Nx7xPzB2+D8r/ARD5NioRRk7Suywcnqd8OoCkJVQwwl5A0+4R1eJd3TPnBlUdU505mGaR60/ojJ1RBFkl60jxabAE0K+lAG0c2RzGYDP/b68/MPJ/Y7sk84zHf0ZigWeMyxP9+ry54fmZaX0C6HARzyZRNsQLCUSFB/v142z12oVWPcI5iozF0k+ON05djm/FS7HEBaauwNLSQqC6yVpuRolXrM3bpxa6vguejTF7hu/6he2/rjK1D3tZUZvFaEERuFf+Hio4j+UYLpU33KTAH3Rus6kjW8gZdNr+IsPPj40LZCouV7AguhBHMbC5i0H372KVZaA1xiKuwXFgzl/vQfjD83jqRNsWyzZwWfRgGf2DevC+VU8xbttHS24SLTfU/I/O6+cLHT1usdqhY1H7rLCvubaulwAaDxePCl4Edqt1jZDkEAGswY3AI0un0f+46V6yurVqQ2ZNhFj5sq5wxnYtYoIMNqljZOMEp/vJfBazHp3SKvWSlO9R0mnBWyBj79/lETE7NKyNa36XUgv8VAMhleCoSrZUKNcvRLMS4s/DMgaqjEIasy2MoBdjHYiSbaWe5iqmYpsHx/mIyL5VJQPJ668npKDe8fR7xjp3xyua0Wn+g86c3g8CmZyUu6mFvCUTScCFkc3qEvH0kILvDRUydgrQzLDLtBUekrF36hebI4ch7qTIlzc36TcPCpHoVLtGpxiJTsyXWYCuNTcCA4Sp0PJosoH7A6Uy3ImC30YB5GKmQyYnLJnU6/yN+hkLBnLy9/FU86TDBD+S8uoo0Ar8JUvpVa+PB796rWxO0S1li8s1osIQaxWK6qO/civQzrRgR9lnyCpdTjxTMfkKLcXgIQP2COTrm/Yxy+L2LU5MtuOS455jwpHbeJtAQRFnVY2Ez7lvds1FqZaFKBiloGBHu0Jl64l1HdfS/Ju6VZaMvb4oRXsDvrRabn/Z6dqYQ37lS1rBnkxUUzxMGhRc3iKHvgj22JnEAHIGTTX0ehVK86640YqiQsHGYjJeDqGMgGl/Z4E58ci88mVbl18uetQaJB0aMoJhRq5lWtJR49+D4azGoBt7CwCIjfelbK51rhB6NxKYcSX7T/pEJO/TPN7xfFP/ceeblCiqVMziov9Q0dmiznhYPtcBjTUZfbbDLVJyIlrG5t10yRy+3bBHrbP9OhiZDEoBRUJ8pI1XBmn2z2IZXmGS6UFrukGaKrrSYd3wT5r2JshJooOam3n5vxpuTdzHRngbRHTD+xlj4wNm3eL+RV+uo+1yt/Zk++9DWbYQSYKzndoEKWEUEAXw8tGE6ViJHPQfAhGJ4YUPddYtkmu1ht0YZ/ougm5rSOuL34pY5twh8JAsDprkBX4HCgP4NLeDAns6WrR9X7l9/sh+hEvQRR4n5iWGR3WeaUuLjvIVMiOJ6Q3Hbnp0T2hzIfYqHpRNr8pHEZncPIuKux3bTRHQJZaEEHhY68jWYEXzpMxZw+TGNaYU21MSdzL6HbRCxOOBaWD+QCHVvOgdfrjWRDaBwumzDerF5vPTodqicZZHzYC8tbi0Nv2yiPSXfVgkm6keTQ63AQXOgFsttEpdD0wEDJ4ZTnx875Pz2SjxOXiATz5lZDVndlUbW94PzdAYBgtMTXq+fAGwxOUE7qYJhjjbmOpuAkWYrReYfV7VGaoTw2b4wSTlBv+HQsNCkXuxb+I4gOprL4KwXNkLisnhYT2oACkkaFH8MeX38Wu0mLO9V7WT/DenYJ+ZQ462lWvY3+KFqL/J2xxBS0FvwHaI7M2y8iZPGQ77jN286ZySEeyIL+OuhLQ+UhPg7pgCVJlJHRAA1T57jXA+Qc7HBXs6VZ1ZzV6aML4U7m2DXXX0ISwlMg8jollkH2JmBh9FtJIpLpdZ6vh86CqvVfUo0QuSYHGSXWQLxkBvzoKRvtSt2E1z7FBRNcQnBSbTb6qj3OhZYNQ0e5mUlXs+bRC4MqHhhpI6Ld8/8UdlZTzxiC2v07zJTjZKpPDqup7XqWJ184iB61VDDzz5xZL6UY+QHogNQN4xjVG2u5msZVm9/7/XOHSECFHJoeZ9L3/q06cxySJ1+cLFVIdZucUCm+l8W3On7bai7i1qkPO6E4ljPunPFAaCF3ugCmm8YylB0v9ufvi6L5LJn8dUkNaYU+FJQASi3/sP3bvyQJV5FaCLROMWgpy0QV30mDu/vrx5HGuPUCsXL8BpTxEdpFPHN6+7uNMKG+q4YzK4A0lhv9bRCFz9pFIFQqLqGbZJa5x2euMY3o1W/LP8qD5mqSGzblKbf4dyGtqjjXt2TbLB3S0tajkThvLaRo2q6hANeSZDRs0pOdEjp6eLQpFZvk7erSzqmdMKdLzEhiCqB7QTJ3Lbv1MdxXeTucufvnE/y7P5BQtDHcp/cekhsPTetDyDteQaky66vJE5q1VIGaIM3xCQAwSvOquZiI3rwekl+nn/HZcOaEhuqGxhQMzM3vp3KIaPwpiGcpAui/+cuAR2zRr8+N+XGP0L71by/PJgNTF34YUyK7rUofU7uA4jlT2rfEmQsotwHZYHTkb3s9UnkkQxO/mbmfY+rCVhBlK0+xy3nlo8ETv8slAGegMwvLKl/a/VUxkUbvdcIToKvLAp9bLEpBxRRlIG8gndHehKYq0nFKgkEwoaNRHzjHAi6AxzlFPw9gzGRyGvHoR/mJZ2uOyn/h6wUzdaOVAV1TO5Gl00bq3qan5PWCSG6zWAbx3uqyYQp6482i0Yn3tLbL6T8/Ld59XRRUEnDYEwg4tlM8EKeUgDMeBIvZHMkIODtSUN0uJSVUf+E9tQkfBzgrf4w0VG7dDq0yIVkdqJTo/j0hHKBsvhIBwTP3pp5JnHKy003udh7Yc79vpU2KWdDyI+N1336AHvPemRrOMjDNViE6VUw6jdyjUAZBRIt8yj/JWED5QpgmY5K22jkyIQOnD6AzlMMK0logLHmR4Vum0tpOdChJ8Ibqdi2dV0UHHiPww2mS8eQ9mXsYYQAp5Eg8BIxpFC1RwUM6tmqimfIsu9clhjMMVx62NKQ8t/WTACm3t3MQeq0dCgrrDQy9q+pU+YUlgtuvhChnRxXSAextwfhrCVvPP9YukJXCSJsQbirYVAYoC2+h+vJrbONfkEWSw3YNbURSVjpgan5NugIJD8AVi2etuzTiMaoQGoMbxBKiLAL1E5/FkzhfbSWy4qUtovra6SDdW5OCOcPzHqoNfRoiJf0EzOWl/FGNNo/szPrVGUrPRf9aQChIBhzrFUMkVGiYkKauWridE5xC2enPaAZcnBN7LW8caNbD/TliJ6Lm2LNQTUPBEdWo5CugCTnOktNQ1VhrjEvu21LquqkuKV9vYTWtar1gMgf/70O+Hl6EPSurSlQkrnBw1J1V9yJjDv6GDVgwe71CnVnLtcLqyUwL3o3CuW7mDn7XejpvubIf7TPDalGCk+OjPUwKSTeSDjZLw6CdAuw5cD1svRSeiO2zR9uJ2iYbt1fD5OQ5QjwVYrCLCWdeU1S6lPDUTJQt9oI/GIr+Rrwqm9BufRT509DyrZsI9IGfeC0zI9KZZ3d/zHUKUXIKfEPMNnzdN8m6TmpaTpdTt5nX5MULQqhHqlg5buJpC/gT8rBbG2klKAfppdIdKap9xGzIipgR6UDUvpcGe5HKFPB66l/41FZUkz96AyP3XIliwrtXpY6muMFm9FBCpnF4jp8cloDiDxvPFQGpaFebAx9dwg8vlZynWleGqW3J3wHp8xsuj7E7dBh+8a/TbmbuZQW8zGQwtV8VqvVmI5Y2CFTUHpJD8Zvfd1tAelT9zbhkV8lMgcPSlQKrb65jv0e5ZsLkfwJd5GJbrZTUYpCzyerHrNkm71jyQYn9IAEwqwAdr683UCGOXxwzW2G4actdldZLGO8T5MJuV5SF5M/NKTSb5AzlpbYEnGWzeRYXZFP51wE+Fwv9ZdtJ44NG7rQZGzdQAT2zzIC/AxQG25T+Z4PhUaFsQ8qXubRoTp2uScBt25n0v3dwhm7t88EpWDtXf2WexxYNu/g9UXsPgqx9bOmQXaiSP/SuCrnfLSru65r25mkPqWtKogFovUwJnwULY6ia9NKG8BBjBqN9+Rty1tR4g5RmyhHwLY0Ta5P+Pz3EYTcJZYzRwu1Iamlh+p9K3dlK5ZqSUP4IIpSJXubEjkZO53DVcvAT6V7zQHsDctJMEHT1yt9WXy6CH1dEeegOjZzannE9b0LxiEDAdFnh0qTqg95TvocI+bfG6Hgmf2Um4awUc7//1GWi0aRKmp1sqDqAp6pN38RcIGiTRzApRWbbx7510njfm9UdiSiqD9uCyflc16udf2i7mQyKcQZQ44pyQjWlvdAhnp7FSgJuYdYfNwu4Ia4zPLv6kclR8vGJCCzy/Mbon1QiWEX/isOJaaBrqBsrXGTveYrDfBl8Y+f2r3Jg4lGkilbkCmXr0S6CpZQs/Jpf1xqHaNLJ32CRSwFjt7KtUxILrMMha3M6Vvh+sK6HZVN1fxQfVr8mdQhorOMaAZlgeR0UOvVhN1E+FvN2uE4m7wNUdCWR7idjscy+YridBp4PECOypW4eQvjIJSY+Dp8F04oWA1Rou5AZQVTtDA92DMoqifX3nO11B3hABJYSGNCC4T05LLAnWcRw66iw2O9Hod3D4QakXkTWpYxUrKOaNmMFVSyQ7+/7KHJ/Kav3OhaAwR8LA4uyH6GUSrMXrrlIrlVl7EJjTUqH78IYi3cu8K/LkWjA5xwOwgrWLdFt0IHL8+qIoZHp0Xu57Zz085hTkj7MSwhoROe3MvyQYdbX82Wm+kj2WJCT9SxrQ7Obl37VFtwbO/O4wdzVfQNxrt9O8aMJabuHTfAH6aDHYb0a2AU4JBHNyQWXtJKHIF2FDv/pHDGVTLdO4dyfcq3Ad8KHhQIrTJyQBYBlSnbG6kX81tT7MY05HcmQlssqRU/dsGIVgRtqI3LRjkeU806M5Ca85enM1JXUEB3hQ2xcaM7cHAT+rDeeQKE5D1P0goW1/T+mqiZt+tAqL4fUHYcG1JCJGrRlTmjnh3N545NfdTiHxLSM4VYpYB0zrO2dnm/KAhX/ikqUXFA26lZmqdgRmk+IFf9vHhkjTg4utUwPQ3OdoKoCF7Y7cPsSrrSAQjcls/qfdT86YyCc/KEPIVoRYFPD10KhSGHnNDRai5yNEFMABK0a4Bdxw4ABL9DPfVESsXGGN5jxeBpOMs8S/p7nzY129iO3tqUBdn80aQz6NDjHKzHkkDOsSBtnnx+1E3oHAxSVyh1Fm7RFQssoCOi0d++PIf2gkwJ+g8Y/h5YXQe/169Q8geBskpwDeas619VkueALq5i6C+hTORrbdbM/8czx/rsJl0g7IYP9M438aweH5iGQx8Ezg2aiG06jKshsp2kk+haqBj0DuDmYT41e6LKMOhH44iJh9KByX16L0qSkYBCpbrFQaDwt+Atlq86KgvwoFeQha86k/TzjLUlgr3TvIKNnnqmeJ3SVliBI6yxbyjXgMzy58oioKl+7BF4o/3Bz8PIR15tAz9q5V0feSYgWKCb4mK5URuotDBIHRYFVp4HwYO5dpS87b3RolWQ8mozBIDrR5/JE/6/fpasRVLN1i1ZVhEJL3n8S4r464DvN7yEcBKNm4lwI4r3S6T/PQAKgP0ue+Yhqq2I9GrcC6JFkv8GjlsiwXkeN0iz+vcUaS/Gj60DcTtZXg1yrLUorOOe/yb/L2og9S7mNVq0j7xI9x9+bEfbCVB68NM9h7woLn5T59KkneCul8GlN/TeKyGy6Fm5AgBpa/KfYI/drGNpFLkCZBfVJDeV6v+/8P6AUpkE5oS0rLRr+eEuNP1aHoYnLy6tFYJMZVl6IuUl126A3DBnxYo/A22GK8WYlnZgjMbicyg6lvp5dP/pt1tO2+k1ujToJXtJS18N2zh9kMCRTs8zw4ixQbKYRMxadMf384YgcZNdNV0iXwGIRZV5Sx9srn0fYG6kDsUy3jf57FJHuUwlnqn7hvL+91WzqFKOUSraA55g3gJlBfqACxRTV3QT89s/uQptYqancW6mU05tEVQPCrn0stD6f7m7voSgVdr51+zwvHphWvRRV648CawAk18bMAXz353kCPidgpcTW/5VHBya6Kdj193P6UpW7DNpRuaRIViq0wEBJ+2QlgZBajsjFazjPw5q9cM/QQUg3+WF4v0npoDns7a/sLwwYi1cINJFmTQTKV/y8Y0ZIski9c5cgX+RPILSMnbg0Ul6Bz7t3ktJCE/HilV5M1DKX0i5sSy80hr6w0jbQi/vfstsum4lLxxb6poXrEH4NocCYFmZPj+aH/qCY48SHLZzyHx/NMgi/bFBNhSeFIKo3WZNMm88HQbVe3sl/9gYmaEX7ai3+s1kRLV3FEM8eidkVsW0OAvZmWlW3Nf/i4WUfdZEJ1sN/sFtOBNLEdFRnHb29bCFan79kz1PUidRgWsSaojFs4xE7KjgtiApaWDMZsOFkuxIGOG9V+7jtve8tuWv/H9xSk0fNFE8R0b1O4s1l2nnSKX8sTKk8HKqMFgT1Kf0dI+D+QvPlo5YJJdFZpAh88gRVlgi0Yg/sELT/3LkTmNp4vUt3inXE3nx9Ch+rgbjd8XncGf+jdSsn7vhdRzAuV2+uqqte8X67li/S9M3rOpBAv3/hCKm0AF49qNSNXrVdnqnt93V/FuRg3C8K/VXDZ6J+I0r+/1idgoofO0ERUSvzJaRh1gBnJyjpaj97NXar2dP5+318bo9BlJ6G8Hd8aw4uDFV1UimaOqMFxYQRlH7Q4XjqS5ufXlisBndgSJT/K0c4+lRHKaFKz86ShN4V0P1i6aPbhmHy2P8dhjo3098sIZMjGSEIqWNgD23wH9/PNIaJkRmUaybRb2BImCbdfLlJg1VJfJjGF1t7pid1fC9gZRQeomblpFysebuXzHhVzy55OKYa3P79Qxz4ksvBXJaeryi8CsDX4HSSew5f/YhSvzlvK+Nhfhe+RUpXbHCluvo3BSRHZLTAaGgO6l6UmO3Fhn6BsJCkVmwTXxIiTFAS6gX4u1FTODK6Gjv3h1ONQKpzQL6bQMdhD8kKCbiqqzeWWy/Sq9PVOt95NCqhB3QeEEU+Bq47gGErmDeg+0qeRJtXQFVrEbEJu3RSxal3rNwgFyXujlsz+TpwViASfbt6R+4zM49Y7+nIbMIaXodDnFZFiA7YchBng1RjX4ixvNW8VbNT5p5E43YKrB/UDNulPzXBCCrKjhzu4bivdzzS+9Q2zoMysoR+6xxiuxIOnecYwhO04qcU3zHWRnTOKXyrbDAjMZ+q0BOhpj3fpLT9dqX8CTnokh+ICiSfoCAV3v33z65p66igyEmlczP1KzDgkNDmB5LKB1pOXJtXEHs1+h7OWMHQKI+1BOp858PkcypskO399M+Fs+cFpdREpRkV6YQG0GssvF9SC2oUK0s9gRYx0A22ajThnT2xPsL2FKoWu3hfq5Hpyvzr7/blJDW6nP/7+zw3AafrK3eI3FFE1DUgWLDGUzJ1fOXhV3p3VIbzAPEebRdfsXOhlzDKYI3kQYBqzRmNUEF4wLQuJAQSm7sLCVA5E7G4PBPwr0PGybxUefB6tYM3uZwaNfdCo+hCG1O2pBHg6Qyfc3qjDy3XTCTFnxlsc7/EOMPTtc2f6JSnnwDl+2Ezi/P9uKUHlKmNatTKhgOpqszIRGJkDC5T3GvU/Narbjzae2oyyd5Vz1mb9+JY75awdbKzIKvjw+shCoxwTW8uGa+Ee1PWvGxFge9MgohVrIDNctzT2IU3GKY/7qokevd69EkjwBbc+INDfofqyhPqKpjIGntQoaTDqKN70MgT7LYGEPzwP60AYzgpESEJe+ZLkPG7D2IkKF2AgR1czjczCvvxFds3C7Q68RhnI7CwpIn1bxyPsM2kXPoCElXXDqgvLmEcX1ccDxua0OrXVFpCludkZimndg7DzPXXm8QUdY4M3x2Los1bWoqjmnbZtffLHl9O1S2jeUJOUl+HieFAjy/DgNSgw5vE29NB01qUpSl9dY7IZd65A8EVur+LAd3Xfeq1If50E6v6DWUIQ1VQk5Vzjy/tg2SweQl8a2fq7zTtPTVq6OeK4qVyXaD4oX4tKaHCt1VxTKh+9z1eQdAJf5xLSRXGAYC2Y0lovXRsRo84ifV01DAjEP1+EwwxkR6czhC7IDxdM+9yFQ/Fc9NZm43AXmzrj5AH2frA/bZmXj4silx33EzyArLlARKK8wjFG7LrgsUlUGn6QN9RKmhUa5USMWmwa0aLAQVLr95cTT0WOeBZj5rLucdkVGLQ16We9jDnldRuILxpGjnvVP4SM7lwlhcgrfdvVPmUJxfHOmyn+jRNTLM0mnI7UnaJZfY4r3SWVdMiR92xfEJNrqtGw9IHmEtxxLA39ZzNpWJuFcd1oqiFBsP/x/zzBq9ev1/yMplLgN2Pi+DoM24NTb3lArHvmmFaaSOPx1hlZQExveS8uBbxMakaK8hfaKYa/LBbuRus2ZvccAxMwkmvxQl+xKNc08QB9/caWiQEJyCGIoZAjYE7iCKF/41wbPTX3n2F8WQ/K16tjIxBKSyyzcNNdvaeVfFYA+2+rFmItCfT8VYIGQQ8sT8NCTxE56YOgW6owh9MAHFTAa11auV75wd+fclr204+J5jTdJcj7vj/CDLiqJ1W4+x/VyCnQ3GW47e2kkh7inL8nluxOsPOxkXTMADLkQSjRI6yrj8zrV7LFqI3sR7lW0pXkOBEm1RpMtiHZJthIOfMpGX+YJW81+p8YU+c2bQX2Y1+EJGVdMKei+llRfZInD1jY98Ba+A6Pd9zOecEBF93afWfTINBnSQAA==\",\"莉莉丝\":\"data:image/webp;base64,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\",\"李获月\":\"data:image/webp;base64,UklGRrgwAABXRUJQVlA4IKwwAAAQ1gCdASpoAWgBPkkgjkWioaEkI3F70IAJCWduzAMmFQXZM0K6RiDnAZJ+5Z+/W7vGUpyx5ynUfns9QH929GD01+of/r+kDpAeST16+9W4/q0z/Y+Jf499Q/rf7t+7Xvx/hOlPzL+/8yf4996f4n+E9P/EH56aiP5Z5pcBD4f9l6Cn2t+A8cz7P/u+l/5r/ov+v6p/6t/yvWb/deZz+B/5PsN/zn++f+f/G/5v4Zf7/9tPUb+if53/5/7H4G/55/e/+52JvRX/bEs4XBnHvYmMSMQTyzbc+8+xj+nual7QPBTw57VexZUqk+8slaB9u06EmTLlX8Nl901/Fa5Jw4m9VgZAT3gFnJKcmjhUzr7+Mvy3ppVTl70SpPCWYa7+Y8/Gj6j7MnpHv+HPoMcWgmdkuJSNtdwyN1EZ8xtLTFzdXdnnWpBpvhfK/dbV0zDNKfcaX2+D32Bc7JEP+h0PVUm0fQI0O8pgA60BAWkw4Bk4ohmCm1uwX7wicNCpipzTIFy3JKSizcQUuU+i8GUNz5g9MWCz6NF3OZtc/k3TbjRXo8gh6ksLD5v+kuXL5fC27Zdny/CaKNHM3k4F4YAo9ZO5n2MzFL7Yf4p86D6WcoQRwo8JhPvb03PBxdYI4HuMH35Ns/CYICuGjCVAY69tRphcjWhc393z29NpdIHe9r0Zb3F6L+o9Mvm7DhIu50I3mVemWbtuUO+BAIbS2s1esatHvnZsPShyAyi/jqexXWtIC2uai7frH9DhczCU24q7dLmJJZC+4oMvFV/3tAsw46MhAz34pJwndJ3QasRsADVyTZIyuANu4B8fHQoQM4FY6Dijcug5MGhtUfptIgDR8Kf0zEErjOaRIycZ5BaqPz36IKjbqcVOc5xpG/bZQkyojeFkLnat/XoRKJs4DT1MnIK/N2v1MTDY29NpQU1xuuj87R4safFwsQUgrNQa2/ibKE4FDdVae8V6LwqCYsd7600R3hcYnRaGTeCIKTVNgelmWXOnZiLiWVBc5sJhtQvoeRqxsnmPe9uqSIEp9W7PWQ7vDOBjxE3aycp0JKW6jPCN3wkzAqR8aWTInL94e5v15GU16QpgxtChGHIXxKCr/Oe6BXNH3zwDAY9+LEouvCpgha0MVcfq4Ehw8pwm0De6LCdMO8pfAzQFsMh7P6kSZIDAH0r5QXuBM3/qyMGDW6bhwDI/13gLaeaaLTn/z3LhxF8ad3TGbCUQDniNZfiLm7ZxZQsyfj1NCijz2CJywwvH8q9OsFEM94W0yqL/DnNqFt0uD7kh0dJtsZ7bLQM9g6KyCg98bBsTV+IL4RH8AWSIjnoGj3LA9grTaM3U2HvVLykSNpULAdvexZhL5NvECi8jO77OV0+Ra8xiIt2j2nmnQq2HBm9LetQYp4lsEScPXYJZjgqHT1rZLe7+D0HkaMopTqgX7lLx36ehs2T6Cev5QY9FSKqe4WZ5TiH3cT5pTDGFMnDUjO2/UasKuLBvswTCZr5vgKOCH5148B3yEV5fuqiTQjGnbH/3C6N5en6wgr2MXFx4/8icGg42aEtlh/RrTBZRTsM9aqWd2jD2H6/zQLComZoW/NLIRvF0B+1+5ZaigceL+ZDekjkVcjnF+pGzTm2b4UtQWzgf3iilcFt1ZTyyo2BtSVSngbfdQJPLZ7FLEmTqKPKn2JRGb2W39fTspIwXElEe1cw1q/soxA+uBMaqycSdQrPMD8fLZeZxZpIfdFAfBPay+HCXxIxKh6OJjRQDr4XKQhHN5ucKqDPx08uTRBOlmt6piszwNI4bCsNv2P2v9AZGzrDllMTQpHGR+6IRSaUJXbDgqCdgXF5BpGoxZny95VY8Fqw3hMvFauJSe7HCsTyKZavl8ZSqFui1fq8U2vST5FSTiGeMxrYJV4b2wXFy7ziCXNBZe0w36UJkEqn4T87jkhfqzfajve2CitiUDeCwT9hyy8cmIXGWOulvJoYiqIOAsxs9nlhrnppk+zVFtNKskfBrNFYfQQjvkZS3sHv6ObbsOF/49KbWF7iomsED9fXP79eqrkeaiEjrH5YbTc9pKcrKsBNqVrXydiDX01/+PJ1uJpimRNlWeMcMkaJsWmaRci48WwdaERywjDgtvg72oa/bkY717OVmz0VK01YIBUNcG3t71md2OWIOkpvv9hrB1EzEzbUQTUtgvm1nLTxDyZDxVR2MwoKZvuKlP9fuR1FLYbX4Q+wMhZjubDKISf2pUExUcbyRNKEL73eEwCI4UnV+0cyabuZHsiD8YMnHJzeG2jcNkfOrxI7Xqy2FNhzEAAD+9QCPvEaZC0LMjNaKblOREGCNIfhIxOmT4Gzemeri34Lb+XMz3CQieRPHnPJbbztMGLkWwVfH+BsxXR+Hw386T7IHehXB60lGnknBJ2w5ajehUaWSis/rhejuEGG7drQOkgHq0ppW1X/yZCgzUMkkpKNOtw3jc422ZeFRaThS4TjykLDqoqF/+XQoYrkc7rDuj+dVpp42K8/IyZ0/e/hIi3KL7GtkzDF9bnZmxs3v/QE5Irh+4wdL6kJ5Qq3AACfV19tPS5//R2MdgS+GWRPV5XGZZUXlzQTwrlZg5A8ImUAmgrygsMgg7fWnW3CpyY0ouO14pvvRTijAQDRtcLuSqwVajM4Who2sY63NOcH5w8eR6L6alsKIHS9VF6G7g79FDX/PrA6IQz2LrTc8xwbDxNSgfx0K0Qu+iosuI2xNPVt/XmF1yQDd2DlOOicqfWxMLX4PfuxfbUCO2T3kRwveYzuVYP+2cvKq2k/kaRB6y2aFiFjv10s+SmyQlduczTv95kqg/SJu0ICauBz4Cg+akWI+7GkfTrvHmDIHvQB2Xw173oUvJzoAHGJs9Za93JUuF1w5siLYzVLcsuB+9SfkmpSjdZqlOw6IfArvVGvmXZCx/KzkjjGHQ8rYllLYOIXOdsJkTWPGDjWlbwKlR47ZEp8qwbtF9f6EX4mtmqEBCDZvu9kKduhT++Lzv5DwAytZ3nhk8+nPqneqEoO9rlP3B3TWMYMWrzI71aGpJhJjdGpEAAslre5rB9u5wVQDq3V2sdKjqbdLzhm6suFe9M3bQtzPshNB/bZ4vgEVYs4hiC1XkaUjtOZtlaFdcBz7tr3ov38X2/qEI+dFC0rOBLe0v4GxV4gD7GJjJmU02Fq09wFU8P0i8qmMNpho0XoS14gW3kkUs3P8DBlLkTCvc+37QV+G5JnOySpPj96APegIkqEAASt1pofSlIqlelOuugMP0VFDiF34z8ZNPtBi8HOgMCLQ09w+hWutNs53aIp6cIGRB6kwZe2g7zNVhlTtBuFhSD9wzv7BhXUs/PUjcelLkx/+pemQEZWyNxGYT1Hous2PzkG07Z7MltVj2qf9uQHMlIzBiOlvPgnu/YffSAgzslk4SG3du2P7mvs2Qg4MHBSPnDL2sgvcukMS7xY/nxlB/xQHPTl/ECAGQDVSmZThSpWY0yO+hMNkfGfUSvLUV0LmH41oYXYgEmOIIThltU0JsCzf7GGlL/tbFYT5a+P7j9RgQv18lmmjZEp1ArBk+0BMJKQo4SSoebp10YJKo6nsQnVp7fsUGsqp53U1LFtUFc7XA6HLO/qazKrQUegeZvSKcgZ/a6IXGGOe8ocpMKCTITmNI1vyPVzVAGIoRbSYbwmnfFzMod8vHsxNrmgp3XYehrzogUlFQpyPAvZOeg98Wl5FTHfvvWDn4Pj6PT0AN+eAhaX1UzCoiCRiwIl014nD3U4ss5P57GtyXD5cjxCErK/iLM1Iw7cyT+NVZ0Q286FdnK2LVtDv7GFyPdQ8652MTr51Xei3BVkBeOCI8fIAneSNQiMIwyDrVNgYoW+5yFchKGazrciP4NmVauugOOL3B2UUS8GoN2VAOZaF6QNQTW92TuWdSN8NFOQBsG6O2CV9zGYEfKxa+46y/+rKzeEgnb1ie5R+fPiRsfspdtzVPlH+707LFnNgc+MWcO6kPdDfyOsGgtFlx6r6HsYHWA2DcKZXO2hfrxYOXjXOn2/zh1UNmIpbIAvY5xL3mzoAwBTeFhDLPLFq2HZHSuqIlI4QbDUq/MuxHeUAM+Xaalb/9ZyGj0huYAl8vqVPpi/3Jt/hBYIs5b6M/gHWryV44q4tjRFrNGxO0GEfx/PmQICAYboORvD5as6aHyx01wtwtMBfRIIAhbgRvsTHNjrwY4AhMi+Bhr+WPI88HFx3O4XTU7IbaCeNwtKl/KmE9vv8DYsxLUXJe0/skQTePShHP+4B0NAs90jwzpYjD5rsKK+oTz4XYP4EiJeTz+zS9EqgE4ZVZwmEwKbBSrYoZxM0d7RDNDlTfm1M/V1LUmbcsL6ksvsZfFNigzWJxIz8ojsidY2Qd6zM/O2dUzALgJW/XEEIezQDgxpAir/SkRPJsyGlZUa6AKkumDb8JisPrSU9yvLxzMpkPfE0bjacAD5nJYbO6KdOuw7FVjeJJTySLX9+xnKdlkU9Ft6hR/4Bk6riwrw5nXdsPoXxPmnuOGXHeLxcbdQVvjb1ZlJW6fitJzzNf5qvZ55TY0XOugckFnZlbn2eTpqKLk7aLc8SFe1HhgYV87y/nwdGkWFPXymqH4i5KX+gvN4I5RgP2I6ZpKjvFn3/krBH9A7D8zATyBOMvu7CP9NngPEj0E+KQO4TxIYdpQrslu9ApW+y54MqDNtEEMnVoOwWq1BM6iCauPHZscfGRtwPVAjqgGJy3s535+S2O4/muq1UnZSC2ljLqeE3chhEFB2oZN6oLJO9bsSzFriyLQXtzIVsYsU4wDEI0tHX2g0N/LFpBXutfvLepa5n7Jz20DmmZnMZynCT9qF09pXysjy9FKZlpmAVfPHyMOrIlQWB2TUAjF5RKIDi0OXuSOXPwXjoVw6SdDv90yWW1UgiYGBU3kzroP0I2ms4GrBRYEgYm8gw4cVVOnT4L/GAyVQlz3TYSb3vuJvc/E5fh63/6zSkDUoB1h4xHymyYdhRE2ijYMJHPLlKuXKDHcY8E3NO7HJUvdo2nhGxwQIyXijEXZ2ukxBukQWERqe4hHjZPMt+4W7hXUzsLEw4lGWmjtkdRKDemntdwN5mPprVMn8/AH/FC6B7xCPf61FRT8i2IlVuOTkZ02CSeW952uxr4yupVY4kffYGkj0wn+X9ft8oQlCLfgFngCb2Ux1LpfVueVK6X1CeOGYYSlf+uJa8S1N8JWGTwU4F8+WPJ7ve6kC9QdjOd9nS7hvRRWwBPC+xspmNpk06ydWjBdaec7V+doOTx8WFnXU59lL87LJ2B78rfkVddQwAt0uN8NiA+9rMIuLPaMVbtzo69UEtJS8rB7uv7y2Q3MfzZLZW1h7XXGXtZPr0vRlIkE+zl902ZhrRlJ0DfwGPxHehD3hFYDC5xFWnNjoITYu2/7Mj4FvZ9nA938izNwsZihzEACL3KKVldODWRtH1f0LEwe7KkODXgRuqr6eoMcQuJDv/nZDRS3mxYHn0pkFVBuQsd/h5Su+BBoj44rICldO7oZWJoWwa7LmSs3TrOjygPxk/nRz5qmTmI9GthIOHsL2qpujpXHYt2O6knH2Lt2oFnb1tzUg5EXAmzGmgy6DPDbq6s/ZlQDX7R7UICHa3mZ92g91l2vRyQ7SBLOJtC+P/ePyQUJmRj5Jotk0RFVhmk3+H0xPiUAejUmJdzjlfIXK+5s5xCghQbgzlYlJPuN6i+La20x/OAiCHJrwwXXGLv9kHDZ5sz8Dtud0c3M5bmVJvf3XhsYUe53orowIIZL7nYxONZLyCn0E0nmlnJTDx2h7PV6WiKvQ7qMcDt/zq7ZPAA7X3WDAgkv+hQejh5Va72KB/hdeoSTO8xOwfhJis60pNRJS9oiHUDsPys2rIFMtIZuAUN54SBf6gCZ+pzE2krvYo74wNH7lmPcY9equ7OctgUZS0t8+2PcDizGftH4CBVY+IXpvQKFupgStml8xCAQ+6VPyHvYvuyTtGyJks6invVTIVcaZDOv4tQ4itlBHWHt/aNE38Bxk0q3G16jqPfpxh3pruhqDszNabuxQN4namDIH2ugvYOWkBBa0dkeAP4eAbVS9a26ttgkt6T91KeVlatuJIB3vgflL4Nkj/JbmpEZKxrSI1x72W9wbBs7llhZHQY8fqzdwnuyWPP4hmXhcafZ0G2BgG2RZFGc86yApNXFw91slH7iRqfA+2eN/tsSvIZcOUxIrLukcdyJuiH9XIVptRFwEnLZvYHY152pNgvgovX5WNTquRYD4M4suDTMd5xWg8qbQvAOtGwQBAR9OS2AO3VscWAZ7jNVMMSk4/c/+ibJ6pfH0QQztTf1B9Po3G3/dhVMwjzYhWf25iDSxdo0KoLVn1xKqfrpvLKBsSb0tUyc+COs2TZXfVBVVmnUvPcP6t32WqTs+ZNuFt3/55rVqrS44ObDXPqq6uHLWmEYD0QM6GQ4S5y7ZsFO6WPmHfYPPzFijGyLbrMP2Y7A6VaGLEUIwhqpvjC+wQ1dYHby8GNoignmkMD1KCiJ2BpPXkPSX/SqobO0cSqH4IkhlGC/NSiP5saO8YGs+YRVbQDIoE9BQq+yVfJQNQGEiHgzHIURzukZh+oE+96pdPilyJ4vxAggmdjcqBsuj06k9FUjfjTpsSlyRRe51ue07OfGuEvzKEte71eTB8Hag7x3cC8jpR/K2b4NFBHg8cvKcnRokXC2mYGBIVd66tw9tbI5OH7roQ22OWJ0/umT40dWVNEOPxfPV0o+usqejJd5gbyeUUSqIsik5A59Vba+Rx2B53eKQMtjEoaKuJ32nzgjdBp5MeO/stprnecXhPYQ9eLuW0NBI0nTrDMoMI2Dvn2GGHGLgmH2CX78jbZnLy6YjKY5TJ/rtm7TC04MAUF2VXKQazDmXu20jGbusY5CtJGcYsUPNIu5cwi/p5qxDM+iG3JmiiyyBwv5RqGOI+m3BFYvfA0ml+QM0vXscvU01SGyb8Honv74t4DL0Kb6zkUm8CyuyEfwW1SXS85adQq7zvJkkAPnjFRlLV+ws1ZDSmVktUlEhSOYI9q0nxQf63uFntvWX7LznZxuo+aqJVHpNGJpJyVUlWyTTqTdl+RBv68lvEUIDnv2S0qaOsT3Fcu/dArQDLJjMBWo7+3uKBAy38VHHFmIKeYJK6b0E2NQ9eMNPdCGKHrA+25Ea/pHBiHcb7py6eop/wKFzeEA9AVe0yj8azKF417OHoaFRBdDOurV6NYcPR3lCI6+Sy93uSpwUqzw9/RgYBhdBipJ6chYHhiiHSajMIPSl4+SZuqQABtMN9d1Zjaq0QN/bwmyn6bkP5M7FfD8t8QdjgThlnJkkcRfNvaNoglMEboegCO1VszakSAY5K2/BvdUTOWA3cu/WxcPSOiLdW2wHr1JH9n+p7HA9ISYfJvlwPVOY+JF5rsfgjxInJ2re3ls0VCFRgLwf/dLQqeTemXgS9qGJhDKkRASL9I6aujKVgDzkm3tlLotWyETaLEmPNG9KqLbmq2h9vPm/JWcK4sBjdu9j9FHEFmL5ng/2Uprz/uDv00Ja6Zx9jiexyq+WW8YfX0Ix5Didm21cnLKXsqsxnWGuuJDpWQyLNfyoP34MQp7FkfV1TA1qpH8+IJMZsc+o8aFvwKsrXochnnS+F3mmOWllcJax26v3xq7JDgNa3YWOtzcK5ydW7z2OgQNCpVsMVw5tSTEi7vtTLpKCQRifi9l4HRBznuWXxjTdtn7IRasJLBYnCl6WN7AvgzlPMZPIUAqW/GXhZ7Qh+tcSdBYP4eFwJxAWq3lsJdW+vBsE9FLOAWi4RZiu8TVr2VgcclcasJjfNRb8mfY9m9T358eOkulttNJW/7z+v+YRdIhihS0mMUoYx7xdfZ4Qzq41PZbDf/q2U5/rcW8H0j4urFOfxZr/L6gkUb1vcK0P8iRtmJXJl8iMbTu4vjOOXbcQflL2kd1Ofby+ZN+EK14jbcbAJE+VZKt+k2MwZvN1gIdoyhe/UWPP02fv5X+7/kj8g326ZIds49zS8x5nouKRQ6v7m5hWnNgvB2cbFc6wCBzWPT/+mG00TuO8+eU0dlwIcD2RY+vfzOVU37WrD0qglcA/dbMmlQXPzx4nTFaTCLXwYZO3TrQh08I1z43ZIVvERjAVI7tEjSRXvMnt5CVia9aOYqxw2R5h4IW+eJAOaAp8erK+Mr5U8aA7BpfNvAiQ/82YbAhTgeLtOZ0okGNYlMpgE49Psy2iyJZ9JPCTYr8boR9aeNbWHUTfWWoS8IWhZWZAX+SG3VFSEbWNvy6OQgpVmAa9+1CwgvPcluW/cVF4a28qru0PKHVezWVbL+6uk60pB5Lx9ul5ZRk1wiPywppxCocWi/ANVpbszBsq/njbudrcWGpG/oSDMzaBxSyVSQL8gVl/F0VYX/ZzNQJu5KVjlPQFfkEVUJVea59y3hgGc+e/oDSISEaeiHKGxJJ1JGQQgQT+PpMwKM4WCP8LZ/pbMaP7q3JvX3KtytlLPxDgdZfIHxQqPkioCIOIQmS+WYkfvpRyy0X3g6Jz8lwGDFYQ4LR0qIopodYOBUIsrLdqr5YjvPcYA4Ru7pK+bINnK62tNoGhV9Tz6FeORtj19MLA+Ghh/9yW+x0kqQdSijIvKuT3Y9YxlylNQw9Gs4mLUSKC0aWf5upcnfo/lqgcVopZx9Hz99fAFipumWaufNGbVfNarC7p0q7lPfmwj5fD4HbZOGY9Cr7oX7XuGiTYRbX0PDLpNU1M7Txg7PM+jSy/afNexxDc8kWZ/+6K8WcX9R65qaY9ot44ExgKt3srAtiNYC9mwjxF+nXhkQH5iiGTJq4+X8wEByzWX1NV2jY8JwOn6KFkdrj/bDQYMslIseNReTI58hSp/bknOZefEehdl3F6GxyGUl9MA6EspoK4Qtts1gILNOvEe5yAhrfhCVlR/uHwgiZgKcsCoxgCjcoDwyUiAN2cOseNbScT+92Qh9nhv6Dk8trfqFkKOCXOx4getH/2di57iK8ztCm+qgs7Vubz2EcZXdfbmdIqi/1lxopr4fc5wqu3XefgX0Dq8BKU11A8bf4z+zhEgP7c/0yKB9iflX08k1k7HF7XgQ2QkpbNEA+mzIZf1F6npyXgYiT8Talb5BVK8BFPcBLt5oYoAFMlvRKzfqOALTif7WiL7TLQD5lKCOJJhCx9ilMtkgZ+BRZiWt9gxJxL/t/vrCTfuKHLvWCGjFHBGgFSyP035AtNFInq2Ms5GeQFL8tXwSMfc9ynz+jibF9CQH0O2WpWJOco6SKVJ8whSI/uum+jds9sRTUKLvDJm3wA4vob4oqVZlVP1zDVUNZyGpPFn+0uTO2/UPJGgMrj8CNuyjdkD1Wagp+xsenugWmcIXemUxk6ShysbCRQuTCNyydTLUKMAKiv8ydwWqVyITa/QlkKIju/tnhYE3J0DLX45min0GcvE4okrBvjA7ZspTNLh3HoNKGGm6uQFaOZVeIvJf3EQaoD9emsbQxA8nd7iAj6ftio5wFH21ecumYcBmwy8ViNsAZ56OSTUG+KMK+XZymWzX00+Q+f70LkI8EBDnIHTcjRiaIvQMdbybPcmCxxFmH6hOe7xRJnWTgs3tZzCqbSYIWojCek0/TD1EjFO6XP8IBjw9R2g9Xh9Op/dk6cpOQAKzKA4jG0G4kaSmjWzq8dOT/gWW7X/Df3LJB6PQwAd/cNBJjxICehoYJyaXWFLpdAh19Zh92fGebSutUXUhPcfvSDDP8yStui/FdmUT3SF5ZMjgsHpvFlPNvYF0a2LWnEtKzIcJRcCmiJ2ueNjkC75jjMTLw5IYI3eeGlzmUCBjdutJYHTmsIfuZoCGHjIh8VVrIEwv+58pXPLA2PGnuhN4J7kpdXWLBsdPPkUwDQdu4cRqnXy9an1P7hC0WS9kUOdoGoudGz1CoL/YB0GnZLpNdVZj+tS2ot4dZotv16J1tfrmNADi/onK7QCTzM6FC+glxsa10ZO4DJCmgiGDAqscDi8onu1Irh2rzk8Mf0Wmkk00VSAX8qSB0rz0+eXZT/Skia6nxVLc86xc3uQpcUTS1HtNPys5P+ruGskNPD7nB0aCxnTS2Ce9LhJuRS4xK7rfBoyaGEAiIzbSjKI2J8l1rnA+Sqc7YC6NHhFhqBw9PejOjjYDeVeaDj/0a7ZV2/FBwv+tyJFx9TifnCXGCKhcUee2PCzhdIvcMkaID4tHyFXP5N5Xft5LNH5vLIm9U3rO497JE9lXqJVjq/fv9tKEtu/TBelQw788EQPYoDhQikHCNtB3vgWxFXE5vn5gmfSUI7TyTstnB0xUbAAWPUjKSy/rOPHjoxDQQ0mmt30GRR89rqtucWlyEtgbAV53Ui+V/yDc6p4UCDUHXm5jFoqwz7o+bZVzpabA+UYYE5pIB9++p8IGDGY5/02cE9HfxAABA9EG3GgLi1TSp4GR8ZN6TWUzrKFo0ejJTdNeamJDwxHzA3iCbGDU2dWvVuI92zZqXSmSW02EJp3UQUvd1jLGT4WZzJ8pxAps0M04EmZO33Uhtb5Zs/EavRDkL7J09nvMXlK2k2i17vQ3dfPDL45TPUZwloPfKyurjg0NaFg99QSu18vvX+0tyYbP2NiMPLL6k3+Vvo4serTXl9eSjujrCmfLfkrWpEBHvr31nqzCb/rspQRF0CBGxrECXRYgBA5ycMkLnpw/0wNGkd/oJrX3gjKp1CkIDPU1+uXWCJU1meT2a5mK8Q7MH4qFuM5nj7WGCa5IfqB/KZsClsRNPlQcUoHB4RNfmwTgqyym9cA9FuSS8bGyCOvKYoV3LYS+LSGev2bMiyzvp0dFUYeD3XqtNs031B8ZJUzaDpXYn7yqruR0V17iV+LAreB6+6vtRWxKqr8WgxYkrNs01EsUOe7RvMCfIPP+5MS2f+bJxnx35m4xzmabh4So/L+Oe3jMD1Zgr7QcMgOozaxx8tr+AWlvF+4+iKjdtOkcKoAPEVRWZoWMaAnYtZ9hnjUjcs4zAEKk8c/7W0jVuYz2lhl01GgLF8jv6i5c886E43P/6blMqWcmZ8neCn+qDn2UMW0Ho/qIRoSh31d715J7N5iiaIWmCE3W4TaHEg58CYf2lfeJHYTkzhtiZZaWFnmxmzhukN2iUdJcekgAAOoGsjMA8LjOW0CABJjqhmzY/CDdrVgA6O80Vg08eCPqMJZddChZh8f0GDbmEoxv3vBStkiygr9RGcahbuuc2jp/xYAKIuYt1LOU0tUEO/u9LzecYFD+5j1nWGNS8ljNYj1WRXNWKRF7akZO9VhBME8a05gKOOj/GmYCYUzuZnyCFC45aseuHI3l6vfqQQ1mnGCVe4+2akSYCy9tZI/bQd0TxJARPQDMzQnfOQ+SL+r5gYnD1SLBnIkj2gdGsbiAraep0tc+UsUT/OfruZ/BbeZ0YX1vMW9mXVJo4uyjGvhXFlGMOVt2uo02/4LVmS4y/EiKsArM5/QB/YNeMyuMYA3u11R6544LZQIkjxYF66su3/lXS+Gq7v4BDTgBsRPCC6wuT9V9TW6etnh7ZVZm18Dp0Tsm/hbvQOHukDhNXTl0cAj3awew+uVhA+LA86WXc3euOhqvAF9jCBygb3w9rteecF11ZrrxKih9pjLpKIQBH91WFNa3I6MV7z/3azwIEYa3bQ+t6K8HXQ+OTayAneVDcKgEAhP90RF9jgMJRb8395mfH6tORnLjhOiC30rXJmFg4Qi6W1soOxVjaWoa+2sWyC2q7FS6Zk568fF5kqa2UTtQlV5X9Xe+SWqyV/hsaCmxKTEVTltffvJ2894zGzdbLR1QwXe3ETbKJ+2VWNXKrflVB4ZewRDmX+rvbUdqC7DsoyQvQBzgrHWzklm+kjgo0P8sekO0x7TJaY+O/lLxO0SmadX/GyJz+wocopWwprsMCUkSHazsA5cz2JndD01PsYNLguFUElHu5W/G+F6JohKE2gPbw3BdFx4YiVNx3fVyfQ8i89Iivc9zkZ4L6DvrDwxevmE6XqTrtYysVEkK1XZfFT7bNQz69u1kDVxpv66tO6914ho2urmqjRYtSziRlcb+Xq5rXM4VNmJZBo7q4iLM/PoWIbkHU1mGtZMGayrubGpyfdFd5hM5GuOPo+pShzdqcmMJOZSloYVLQKo6OYl8msV1xXWLQ5EjZIkjgK0gkwOo2DAR2GeR3dct53Byphcdq+TlDLdroyHODrTL9s6S6j9l0Zcu+BBy+/1Nr7ETnWBy9WwnexKGVLFF8wlEN9enh4x5gKRBKWcSqzlDg+wKHnlI+nTjRJC53H+OOvTqtt5euu1BNn0QgRg7fjGqOH0MgRTFUcI8InaBAmtWQibIeGhDYaqP7q5wf/MWrArHkifFvUsTgRbuPOphkaZ15v40Wey9YJP2goumtIKeCkyRiuNk9SjhMuDLYQi3A0W4H72Y0OyvNEffrQi369F0XNCSwxWXGEUotWJRWnIWPIsJMSo9BGfFDOsn077FnVjCjmaatDVx46pT/bhWSsG2kHWIHfwSzKmT1wbyverfnM6tvmnthJH8YdG4CCJKB2je1k65zvoT46ULWIiXZJ8xda1yL6K0nyoQOE+3T9gv15tIZcJmFWv2/mJRMomH403PNcbbuMxa/uAZqVDlVBRLmGp0PixIEZHqASEKRt4tux1+yfyZxJCbiycOj6f8TMn2oDDkW1CSgw/qgXWrGS5Fr17JBz6/SVWR63hfj41LKKPJLvfEbCILSJQfx+TaIiZnhfcPLidEHrXOn/ii0D+0ux86AuW4Us8Hj7gHiAAZxCqa9iUPDeb9OXnLHPZ0AosOvjun/kekEsIWMBwyhcyeSieoXowVNw9jun62UiFIncEqXhQGk+KF6DYAKVn6oVPfCMSPAQlSs/GctrZv9QBQlhFgqSSfnOpcpUDSTFIC8dQlR5gc6ciAZEA6/jS3L7SbOAQy00HDNO/TmHpcfY1EB21WbZmZ9Wxooa+ylIhpBrhao101i66VIXvVM/F4VE+aE6BSpQMPDLH/hHzQ3p5wcpzQcRz3JKTkAA5FaNExkipjRMs+pHPzOvfqs7iRomSff8uKJyDr4aRAQm8SawB+3UzK2u275NcleXXPuj1YhP+9CEulpRDHETuBJsVyazRyJBbqz5lRWyVVGFTabka/kQxXICjc9m1qyscvBh4b1fw//FVRobaDR7XlMKdSWxr9PDQmsM2goVfsD9UX+qyAtdv9OvcjXmPxcGPD6lNHVMdHeBvDEUQ02nyvab2WA5iHNO0VWNHy/jL3RfW4xQe7HT8NCcBjvhfu1AjIM0f4sFNGyTuXPZinolWhnNNz5JZ4p5rfmfZsI++PTyW8/Q7l98Qr2ghTcUcjTx7/OwopQ1K1hQbWXvCs15XceNndBYMho0cAORgo0Si8T+Y4wLk/n3DyrR6Y4W0QOpyTeQcHuT29kPADULrD8DpebAmg5x8XaRKMxScVfUsuO2DvPdS3cWp8PXWmVAF9T+TBs2r+OJAbnFGncIZVD5T26ze/JUVy/ERhZyca2h4wbJEtPGnfKaaSHIRr13BTEYxZhby2kPWzzYx7VKgIeRlRpjKvh3q36fn0VRkHJEwOXGJoHjpB0dHGye1fXfonDIckq5rVihYlh997F+5z4jySU4cHib7paLR2Z/0RFQDoy0uxgeaw7e9X/5BpIpa9Uph1u1rx9FA3LC1XTE3siSH7DNuNvwkzyNy5DMnWKDdmL8cmK6WOFhLH29w7PRuXViUVr0WaKBSoroj+BKStdjLvhW9MVIj3ljQ1vwDRXWuvarSedbaECR+dnNSkJcjDydPROwDD1pB+NB9drqE1hHaASDFCm+/ESAlp4iADnVwnnqDjseyQXJwiYwZDYxspTtsk2dxREGgejBm2CiLd8dl1X1Uwnl2oQRriCUgyPcwpx0FUxWNLhK9pscZATNUrkNvWkkIVZcPHG8dun4bZnpDxOtv5oDKD5sSlku2p2bmVC5I59QSWBWpzvHfVIwhiMz39P0ZjW4MMCAvfukM5icEvYIihAfg07eFyDMht7k7Za9gZmnrrLxk/K8zFfwpqQg9QpSdVoceMs4ppwvVHn/GNxJ1/8jvM6TB5vnye2VdCwF1Tu/OxbC+WIck2RI+11DZXT1LnEeQ4PZTbL4D27wVk6Hygb4n/XiHHFi4rAveWh0gEygU75/rRBHu1Xn+liikqVuZyhAHMDzkrcMu8nX9De5XhQDXdTNQFK6WobL166i/JbwZuaN2HDAKq2m70c1M08ufKKn98R4k4s9zf/fpHuwDJbKzTuqKQrMR61XmsYBRQ3jaPWKTbQVxHAcjJli6jGwaex+vmW5LZeg+IpHQoAY2133wXiq026L8HvtQpkCYLPT1JMznWdCJAjAhEJNbGMsBqnBATSg1uBn0if49hhDp4t6/43jJtOAytyMT8q8Vhk1Oi2uhKKrTN+cZv+GMrFNWvLU7f551zExCk16Behq6zFqd4YVPrIz3Pfi04zu2v5CKePjqkXzKpoFjzUuJiFGyQtXbT8APM+hd6J1iWDgVGwJ8BXxdLBtnR5Zeikzo3a4zsVKry6UDOKMvTn5kKXaCWfQ4aLSYgQYii+nePX9Tw++SqCrqYOq/1ZhFyzixSoXaryIHuKl7D9Wlgs93nDRAI4Sc6Fvp1ksgS4tzuGPcsM7JyEzORa7+lG9/WFNo6ShEd3lvphzfuLhSyX3hCE+lM+Lc64TpNSym2W8dfzGRu+7yX/9GoEz7GWrydIwS/LmsE/st5KfJzfcBewDBLsz/UubMHqSSF5wa/gTGsgdm6bulQinDS/yVb1QLig/GfSYSvSkv3iaYxhLkDKZ2p2fCXS40fxSTFzvxgxPqiYZiXLL8BM3PROFoPYrhLG+THi03XMsYsARfAitWo1bOHwl0vWJ3EfwfnGqwuXDi6TTx/QKtljGceXXQS3mC9BAcgmmqF0tguoAAJoG7p1OuU2vVQC5sEERfRQpInzobxJYufCAOBalbTLirN/O3LzdHh6QQLoXYL6QDhOiqnTFpkSEGAr2fpSAUnMxHbmhL5iNkec9/yMtFntAF8NGvHskqz+dZj8xl0FKGZldbo0hyDMuPhZ+6Vf+GFC50h7WpuPJWvDTOhNZmQhDfP5QjHIrFJB5ZMKhh2dA6dLSSgmCJbqFqCsvplh7ivrZt/DM2/vjXMzDLzuI/7pkTdpo5jZIb3JLRjUWb21+gorHqHyBMo50JJodNc9x+J27HreOiE6QD+cCDIp3iUGFyxBFczea4kTkahX4QxMmsvIIe1DjpwkNl2cvnHdpcvaBSgN0NJ+FbUwoGCDCCNSCqkmiNxVMmp4hWSZEFAgYQEgZuZsRfJP+SMyFdjOjGkE79wgHk4nzqJB1rtD2FvIwplLOn34HqhTevs4cyqJfw52PmdkzJhi5Q+N25+19Yfwkxded2XvuQdKa8F67Q6zlgHu30/uS2uIPRXN5zHKSJy19dNfhKY1AXYSyzXpZyuW/Oa/lTnnpduvK0+D2eoEGx2tqKe6WsyKbXMPQ0hvJxelxSQ6/RkHZ+MA+cR9BASMJz2l99jqyXN4ZYJpXgs03CtFKPQ5mM/RWSH1LFs9F/7CQjGQ6Vet0uxOnxJWblAEROwFWa8dNSubNljH1mnhOtKpvSpHlINp7+li1K9XwX61OiwC+bZoaqRlnGcFusdletgP1m3v/UH0SRSOIz0mf+mTBT/dtgHGYWOIcTPUe+Mf0mQmVlT8WC/FUVJHR9xqI9O68w3c4Om60+AvNwb27SMbWRbkXoK7YmBY+yOXLFtncfJ1yqL7Iq/WyGTBRv4die5V48/u8dnSjstKS3HcG0jua/6A+M/YpAFlhpj4udSSh7tZhMQnTW9+Pg/9iLiWqg2+cxl+YOwoenVL3wS9E01AsjqWKXMovjmS0CsTqQKTMJpJmA1dKKjPsmG1UyoRLawpOO6a5pZ7YKnweX+9xT79LqwrBJWwqE9gVqjOQ01e2uPQKfsCIsL7fQcco73LQVfybxILMUbBgXeDW8tjKZZVrInwlin6fvaG55m/g5PW2cZ+kXqoglEXmblducMAMFUJwqqMJuBFUvNWpC9PEkg/xuN0W84N8Hdxu4Of7uheRZMCx0REbSf73/Vmmz1lY3X6/WS4BoxfrOL7G7k5O95H0xKTC1iwl9K756kXDzqqoces/t44mTgIGsX7nEgKBYHUnLVhyVgifOWPb2QaTh1nhXirtQAZIukXg81CGadXqlTjnc32k4x7sc3eAioknTLjJFoSxvMl5F8M92B4yZY7hSkVrV/AI4UYk9CnunkysnSj/8xPI9OJ/pDmfrj/rfQEg1JYdS1yk9AF/CqdlGmp4aLSg6e6LRIbIXFa//kZXNxtzzNvDdR8zhc4G+A6cP2Uz6Hxd41BhVM8Qpgoj1jeVEpEUahNEsKj1k4XBlQmTsyWcDcGi0bDqeb2mxkUzT1hgyOqXuOSwoWusSFV+ntPtop70f6GlKyz8JVC4vOAJr0xiLIOB4jbB2/q9h3fDgBity/muNyfnAPOLPGfx6dFJZPG9FLt+3LviNbN3R1sIRDOG9MdpR4s1avrY8nLnmClduUAIWk186tenS8KL3+bRoXObY6WZBWB/sM0zZGO2TpZlDgAQQFFoAAAAA\",\"李月弦\":\"data:image/webp;base64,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\",\"获月\":\"data:image/webp;base64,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\",\n    苏晓樯: 'avatars/defaults/D32.webp', 苏小樯: 'avatars/defaults/D32.webp', 苏晓嫱: 'avatars/defaults/D32.webp', 小天女: 'avatars/defaults/D32.webp',\n    陈雯雯: 'avatars/defaults/D44.webp', 文学社社长: 'avatars/defaults/D44.webp',\n    柳淼淼: 'avatars/defaults/D20.webp',\n    '伊丽莎白·洛朗': 'avatars/defaults/D05.webp', 伊丽莎白: 'avatars/defaults/D05.webp',\n    凯莎: 'avatars/defaults/D49.webp', 楚紫涵: 'avatars/defaults/D50.webp', 路明妃: 'avatars/defaults/D51.webp', 路茗子: 'avatars/defaults/D52.webp',\n  };\n  // 双重真身集合与日常昵称白名单（与 共用/契约词典.js & 龙族ZOD 投影规则严格对齐；绝不受 设置.沉浸遮罩 门控）\n  const LOCAL_DUAL_ACTORS = new Set(['夏弥', '耶梦加得', '诺顿', '赫尔佐格', '源稚女', '亚历山大·布宁', '芬格尔·冯·弗林斯', '诺玛']);\n  function isDualActorName(name) {\n    if (!name) return false;\n    if (LOCAL_DUAL_ACTORS.has(name)) return true;\n    const sd = sharedDict();\n    const da = sd && sd.DUAL_ACTORS;\n    if (!da) return false;\n    if (da instanceof Set) return da.has(name);\n    if (Array.isArray(da)) return da.includes(name);\n    if (typeof da === 'object') {\n      if (Object.prototype.hasOwnProperty.call(da, name)) return true;\n      for (const cfg of Object.values(da)) {\n        if (!cfg || typeof cfg !== 'object') continue;\n        if (cfg.surface === name || (Array.isArray(cfg.trueNames) && cfg.trueNames.includes(name))) return true;\n      }\n    }\n    return false;\n  }\n  const NICKNAME_PAIRS = new Set([\n    '陈墨瞳:诺诺', '恺撒·加图索:恺撒', '恺撒·加图索:凯撒', '上杉绘梨衣:绘梨衣',\n    '希尔伯特·让·昂热:昂热', '芬格尔·冯·弗林斯:芬格尔', '酒德麻衣:麻衣', '酒德亚纪:亚纪',\n    '矢吹樱:樱', '零:蕾娜塔', '弗拉梅尔:守夜人', '冯·施耐德:施耐德', '曼斯·龙德施泰特:曼斯',\n    '帕西·加图索:帕西', '苏晓樯:小天女', '诺玛:EVA',\n  ]);\n  // 叙述裸词扫描排除词：单字名（零/樱/雪/鬼等）已由长度 ≥ 2 硬性过滤，此处排除易与日常名词/职称撞车的泛称别名\n  const AMBIGUOUS_BARE_NAMES = new Set([\n    '校长', '副校长', '副会长', '叔叔', '婶婶', '老爹', '老板', '杀胚', '长腿妞', '薯片妞',\n    '三无少女', '文学社社长', '狮心会副会长', '执行部部长', '风纪主任', '拉面师傅', '迈巴赫司机',\n    '时间零专员', '独眼神王', '圣骸', '白王', '黑王', '梦貘', '天照命', '最高管理员', '守望者',\n    '老林', '安娜', '卡尔', '唐森', '文森特', '维多利亚', '伊莎贝尔', '爱德华', '图灵', '阿尔法',\n  ]);\n\n  function normalizeHudFaceSpec(spec) {\n    if (!spec || typeof spec !== 'object') return null;\n    if (spec.none) return { none: true };\n    const out = {};\n    const primaryUrl = typeof spec.url === 'string' && spec.url ? spec.url : '';\n    const legacyUrl = !primaryUrl && typeof (spec.standee || spec.full) === 'string' ? (spec.standee || spec.full) : '';\n    if (primaryUrl) {\n      out.url = primaryUrl;\n      if (Array.isArray(spec.urlCrop) && spec.urlCrop.length === 3) out.urlCrop = spec.urlCrop;\n    } else if (legacyUrl) {\n      out.url = legacyUrl;\n      const box = Array.isArray(spec.urlCrop) && spec.urlCrop.length === 3 ? spec.urlCrop : (Array.isArray(spec.crop) && spec.crop.length === 3 ? spec.crop : null);\n      if (box) out.urlCrop = box;\n    }\n    if (typeof spec.skinId === 'string' && spec.skinId) out.skinId = spec.skinId;\n    if (typeof spec.defKey === 'string' && spec.defKey) out.defKey = spec.defKey;\n    return Object.keys(out).length ? out : null;\n  }\n\n  function readHudFaces(env) {\n    let rawFaces = null;\n    if (env && env.hudFaces && typeof env.hudFaces === 'object') rawFaces = env.hudFaces;\n    else {\n      try {\n        if (typeof localStorage !== 'undefined') {\n          const raw = localStorage.getItem(HUD_KEY);\n          if (raw) {\n            const parsed = JSON.parse(raw);\n            if (parsed && typeof parsed.faces === 'object' && parsed.faces) rawFaces = parsed.faces;\n          }\n        }\n      } catch (_) { /* ignore */ }\n    }\n    if (!rawFaces) return {};\n    const out = {};\n    for (const [k, v] of Object.entries(rawFaces)) {\n      const norm = normalizeHudFaceSpec(v);\n      if (norm) out[k] = norm;\n    }\n    return out;\n  }\n\n  function applyFaceCrop(pic, customCrop) {\n    const w = pic.naturalWidth, h = pic.naturalHeight;\n    if (!w || !h || !Array.isArray(customCrop) || customCrop.length !== 3) {\n      pic.removeAttribute('style');\n      return;\n    }\n    const [cxP, cyP, szP] = customCrop;\n    const cs = Math.max(16, (Math.min(w, h) * Number(szP || 100)) / 100);\n    const cw = Math.min(w, cs), ch = Math.min(h, cs);\n    const x0 = clamp((w * Number(cxP || 50)) / 100 - cw / 2, 0, Math.max(0, w - cw));\n    const y0 = clamp((h * Number(cyP || 50)) / 100 - ch / 2, 0, Math.max(0, h - ch));\n    pic.style.position = 'absolute';\n    pic.style.inset = 'auto';\n    pic.style.objectFit = 'fill';\n    pic.style.width = ((w / cw) * 100).toFixed(2) + '%';\n    pic.style.height = ((h / ch) * 100).toFixed(2) + '%';\n    pic.style.left = ((-x0 / cw) * 100).toFixed(2) + '%';\n    pic.style.top = ((-y0 / ch) * 100).toFixed(2) + '%';\n  }\n\n  /* ═══════════════ 3. 拆分：文字 → 结构化段（保留外部预设标签与代码块掩码） ═══════════════ */\n  const TAGS = ['story', 'scene', 'skill'];\n  const TAG_OPEN = /<(story|scene|skill)\\b[^<>]*>/giu;\n  const NAME_BODY = '[^{}｛｝\\\\n「」『』“”\"\\'：:，,。！？!?<>=;/\\\\\\\\]{1,20}?';\n  const MOOD_BODY = '[^()（）\\\\n「」『』“”\"\\'{}｛｝]+?';\n  const SAY_START = new RegExp(`^[ \\\\t]*[\\\\{｛]\\\\s*(${NAME_BODY})\\\\s*[\\\\}｝][ \\\\t]*(?:[(（]\\\\s*(${MOOD_BODY})\\\\s*[)）])?[ \\\\t]*[：:]?[ \\\\t]*(?=[「“\"『])`, 'u');\n  const NAME_ONLY = new RegExp(`^[ \\\\t]*[\\\\{｛]\\\\s*(${NAME_BODY})\\\\s*[\\\\}｝][ \\\\t]*(?:[(（][^()（）\\\\n「」『』“”\"'{}｛｝]*[)）]?)?[ \\\\t]*[：:]?[ \\\\t]*$`, 'u');\n  const VOICE_OPEN = /<inner_voice\\b([^<>]*)>/giu;\n  const VOICE_HALF = /^<\\/?(?:i(?:n(?:n(?:e(?:r(?:_(?:v(?:o(?:i(?:c(?:e)?)?)?)?)?)?)?)?)?)?)?$|^<inner_voice\\b[^>\\n]*$/u;\n  const INLINE_NAME = `(?<![\\\\{｛])[\\\\{｛]\\\\s*(${NAME_BODY})\\\\s*[\\\\}｝](?![\\\\}｝])`;\n  const CLOSE_OF = { '「': '」', '『': '』', '“': '”', '\"': '\"' };\n  const TRAILING = /^[\\s。．.，,、！!？?…—\\-~～）)]*$/u;\n  const NAME_LIMIT = 21;\n  const isName = (name) => /\\p{L}/u.test(String(name == null ? '' : name));\n\n  function blockTable() {\n    const m = typeof window !== 'undefined' && window && window.__LZ_PROSE_BLOCKS__;\n    if (!(m && typeof m.get === 'function' && m.size)) return OWN_BLOCKS;\n    const all = new Map(OWN_BLOCKS);\n    for (const [tag, spec] of m) {\n      if (tag === '气运') continue;\n      all.set(tag, spec);\n    }\n    return all;\n  }\n\n  /* 命数气运内置块（<气运>、<结局>，对接龙族顶层 stat.气运，无强制锁死聊天的结局锁） */\n  const QY_TN = { 彩: '彩阶', 金: '金阶', 红: '红阶', 紫: '紫阶', 黄: '黄阶', 白: '白阶', 厄: '厄运', 绝: '绝命' };\n  const QY_DOWN = { 彩: '金', 金: '红', 红: '紫', 紫: '黄', 黄: '白' };\n  const QY_OMEN = ['未显', '将至', '临头'];\n  const QY_HEAD = ['词条', '事件', '死因', '下手'];\n  const qyOf = (stat) => {\n    if (!stat || typeof stat !== 'object') return null;\n    if (stat.气运 && typeof stat.气运 === 'object') return stat.气运;\n    if (stat.主角 && stat.主角.气运 && typeof stat.主角.气运.词条 === 'object') return stat.主角.气运.词条;\n    return null;\n  };\n  const qyEntry = (stat, n) => { const q = qyOf(stat); return (q && q[n]) || null; };\n  function qyHead(inner) {\n    const lines = String(inner || '').replace(/^\\s*\\n|\\n\\s*$/gu, '').split('\\n');\n    const meta = {};\n    let i = 0;\n    for (; i < lines.length; i++) {\n      const m = /^\\s*([^｜|\\s]{1,4})\\s*[｜|]\\s*(.*)$/u.exec(lines[i]);\n      if (!m || !QY_HEAD.includes(m[1])) break;\n      meta[m[1]] = m[2].trim();\n    }\n    return { meta, body: lines.slice(i).join('\\n').trim() };\n  }\n  const qyPlay = (kit) => { const t = kit && typeof kit.playAt === 'function' ? kit.playAt() : null; return t == null ? {} : { 'data-play': true, style: { '--lzp-t': `-${t.toFixed(2)}s` } }; };\n  function qyStageIndex(e) {\n    if (!e) return 1;\n    const omen = String((e.死劫 && e.死劫.劫兆) || e.劫兆 || '');\n    if (QY_OMEN.includes(omen)) return QY_OMEN.indexOf(omen);\n    if (e.状态 === '爆发' || (typeof e.剩余日 === 'number' && e.剩余日 <= 1)) return 2;\n    if (typeof e.剩余日 === 'number' && e.剩余日 > 7) return 0;\n    return 1;\n  }\n  function qyBlock(part, kit) {\n    const stat = kit.env && kit.env.stat, raw = String(part.inner || '').trim(), writing = part.closed ? null : true;\n    const shell = (cls, tier, more) => Object.assign({ class: 'lzp lzp-qy ' + cls, 'data-tier': tier, 'data-writing': writing }, qyPlay(kit), more || {});\n    if (!raw.includes('\\n')) {\n      const cut = raw.search(/[｜|]/u);\n      const name = (cut < 0 ? raw : raw.slice(0, cut)).trim(), line = cut < 0 ? '' : raw.slice(cut + 1).trim();\n      const e = qyEntry(stat, name);\n      return h('div', shell('lzp-qy-line', (e && e.品阶) || '白'), h('b', { text: name }), line ? h('span', { text: line }) : null);\n    }\n    const { meta, body } = qyHead(raw);\n    const name = meta.词条 || '', e = qyEntry(stat, name);\n    const ev = meta.事件 || (e && ['厄', '绝'].includes(e.品阶) ? '劫兆' : '');\n    const text = body ? h('div', { class: 'lzp-qy-body' }, kit.sub(body)) : null;\n    if (ev === '晋阶') {\n      const to = e && QY_TN[e.品阶] ? e.品阶 : null, from = to && QY_DOWN[to];\n      return h('section', shell('lzp-qy-blk lzp-qy-up', to || '金'),\n        h('header', null, h('span', { class: 'lzp-qy-k', text: '命数 · 晋阶' })),\n        from ? h('div', { class: 'lzp-qy-tr' }, h('span', { class: 'lzp-qy-chip', 'data-tier': from, text: QY_TN[from] }), h('i', { class: 'lzp-qy-arr', 'aria-hidden': 'true' }), h('span', { class: 'lzp-qy-chip to', 'data-tier': to, text: QY_TN[to] })) : null,\n        h('h4', { class: 'lzp-qy-t', text: name }),\n        e && e.效果 ? h('p', { class: 'lzp-qy-eff', text: e.效果 }) : null, text);\n    }\n    if (ev === '化解' || ev === '压制') {\n      const press = ev === '压制' || !!(e && e.状态 === '压制');\n      const cond = e && (e.化解条件 || (e.化解 && e.化解.条件));\n      return h('section', shell('lzp-qy-blk lzp-qy-fix', (e && e.品阶) || '厄', { 'data-kind': press ? 'press' : 'free' }),\n        h('header', null, h('span', { class: 'lzp-qy-k', text: press ? '命数 · 压制' : '命数 · 化解' })),\n        h('h4', { class: 'lzp-qy-t' }, press ? name : h('s', { text: name })),\n        cond ? h('p', { class: 'lzp-qy-eff', text: cond }) : null, text);\n    }\n    if (ev === '劫兆' || ev === '爆发') {\n      const idx = ev === '爆发' ? 2 : qyStageIndex(e), stage = QY_OMEN[idx];\n      const warn = (e && e.劫兆 && !QY_OMEN.includes(e.劫兆) ? e.劫兆 : '') || (e && e.触发条件 ? '触发：' + e.触发条件 : '');\n      const leftDays = e && (e.剩余日 != null ? e.剩余日 : e.倒计时);\n      const resolveCond = e && (e.化解条件 || (e.化解 && e.化解.条件));\n      return h('section', shell('lzp-qy-blk lzp-qy-omen', (e && e.品阶) || '绝', { 'data-stage': String(idx) }),\n        sv('svg', { class: 'lzp-qy-crack', viewBox: '0 0 120 28', 'aria-hidden': 'true' }, sv('path', { d: 'M0 16 L24 10 L42 20 L68 6 L92 18 L120 12' })),\n        h('header', null, h('span', { class: 'lzp-qy-k', text: '命数 · 劫兆' }),\n          h('span', { class: 'lzp-qy-st' }, QY_OMEN.map((s, i) => h('i', { class: (i <= idx ? 'on' : '') + (i === idx ? ' cur' : '') || null, text: s })))),\n        h('h4', { class: 'lzp-qy-t', 'data-text': '劫兆' + stage, text: '劫兆' + stage }),\n        h('p', { class: 'lzp-qy-who' }, name, leftDays != null ? [' · ', h('b', { text: leftDays }), ' 天'] : (e && e.期限 ? [' · 期限 ', h('b', { text: e.期限 })] : null)),\n        warn ? h('p', { class: 'lzp-qy-warn', text: warn }) : null, text,\n        (idx === 2 || resolveCond) ? h('p', { class: 'lzp-qy-hint', text: '化解：' + (resolveCond || '条件不明') }) : null);\n    }\n    return h('section', shell('lzp-qy-line', (e && e.品阶) || '白', { style: { display: 'block' } }), h('b', { text: name || '命数' }), text);\n  }\n  function qyEnding(part, kit) {\n    const { meta, body } = qyHead(part.inner);\n    const rows = [['死因', meta.死因], ['下手', meta.下手]].filter(([, v]) => v);\n    return h('section', Object.assign({ class: 'lzp lzp-qy lzp-qy-blk lzp-qy-end', 'data-tier': '绝', 'data-writing': part.closed ? null : true }, qyPlay(kit)),\n      h('header', null, h('span', { class: 'lzp-qy-k', text: '命数终章' })),\n      h('h4', { class: 'lzp-qy-t' }, meta.词条 || '终局', h('small', { text: '落幕' })),\n      rows.length ? h('dl', null, rows.map(([k, v]) => [h('dt', { text: k }), h('dd', { text: v })])) : null,\n      body ? h('div', { class: 'lzp-qy-body' }, kit.sub(body)) : null,\n      part.closed ? h('p', { class: 'lzp-qy-endf', text: '凡王之血，必以剑终。' }) : null);\n  }\n  const OWN_BLOCKS = new Map([['气运', { render: qyBlock }], ['结局', { render: qyEnding }]]);\n\n  // 掩码保护：代码块、st-chatu8 生图提示词标签与配对的非龙族容器标签原样保留，绝不拆坏\n  const escRe = (s) => String(s).replace(/[.*+?^${}()|[\\]\\\\]/gu, '\\\\$&');\n  function chatu8TagPattern() {\n    let startTag = 'image###', endTag = '###';\n    try {\n      if (typeof window !== 'undefined' && window) {\n        const ctxSettings = window.SillyTavern && typeof window.SillyTavern.getContext === 'function' && window.SillyTavern.getContext().extensionSettings;\n        const cfg = (ctxSettings && ctxSettings['st-chatu8']) || (window.extension_settings && window.extension_settings['st-chatu8']);\n        if (cfg && typeof cfg.startTag === 'string' && cfg.startTag) startTag = cfg.startTag;\n        if (cfg && typeof cfg.endTag === 'string' && cfg.endTag) endTag = cfg.endTag;\n      }\n    } catch (_) { /* 读不到扩展配置时用默认标签 */ }\n    return new RegExp(`${escRe(startTag)}[\\\\s\\\\S]*?${escRe(endTag)}`, 'gu');\n  }\n  const INLINE_HTML = new Set(['a', 'b', 'strong', 'i', 'em', 'u', 's', 'del', 'ins', 'mark', 'small', 'sub', 'sup', 'span', 'font', 'ruby', 'rt', 'rp', 'q', 'cite', 'abbr', 'kbd']);\n  const VOID_HTML = new Set(['br', 'hr', 'img', 'input', 'meta', 'link', 'wbr', 'col', 'area', 'base', 'embed', 'param', 'source', 'track']);\n  const FOREIGN_TOK = /<(\\/?)([A-Za-z][\\w:-]{0,31}|[\\u4e00-\\u9fa5][\\w\\u4e00-\\u9fa5:-]{0,15})(?:\\s[^<>]*?)?(\\/?)>/gu;\n  function ownTagSet() {\n    const set = new Set(['story', 'scene', 'skill', 'content', 'updatevariable', 'inner_voice']);\n    const table = blockTable();\n    if (table) for (const k of table.keys()) if (typeof k === 'string' && k) set.add(k.toLowerCase());\n    return set;\n  }\n  function maskCode(text) {\n    let coded = String(text).replace(/(`{3,}|~{3,})[\\s\\S]*?(?:\\1|$)|`[^`\\n]*`/gu, (m) => m.replace(/[^\\n]/gu, ' '));\n    const imgRe = chatu8TagPattern();\n    coded = coded.replace(imgRe, (m) => m.replace(/[^\\n]/gu, ' '));\n    if (!coded.includes('<')) return coded;\n    const own = ownTagSet(), stack = [], spans = [];\n    FOREIGN_TOK.lastIndex = 0;\n    for (let m = FOREIGN_TOK.exec(coded); m; m = FOREIGN_TOK.exec(coded)) {\n      const closing = m[1] === '/', name = m[2].toLowerCase(), self = m[3] === '/';\n      if (self || own.has(name) || INLINE_HTML.has(name) || VOID_HTML.has(name)) continue;\n      if (!closing) { stack.push({ name, start: m.index }); continue; }\n      for (let k = stack.length - 1; k >= 0; k -= 1) {\n        if (stack[k].name !== name) continue;\n        spans.push([stack[k].start, m.index + m[0].length]);\n        stack.length = k;\n        break;\n      }\n    }\n    if (!spans.length) return coded;\n    spans.sort((a, b) => a[0] - b[0] || b[1] - a[1]);\n    let out = '', pos = 0;\n    for (const [s, e] of spans) {\n      if (e <= pos) continue;\n      if (s > pos) out += coded.slice(pos, s);\n      const from = Math.max(s, pos);\n      out += coded.slice(from, e).replace(/[^\\n]/gu, ' ');\n      pos = e;\n    }\n    return out + coded.slice(pos);\n  }\n  function blockRanges(masked) {\n    const table = blockTable();\n    if (!table) return [];\n    const names = [...table.keys()].filter((t) => typeof t === 'string' && t);\n    if (!names.length) return [];\n    const open = new RegExp(`^[ \\\\t]*<(${names.map(escRe).join('|')})(?:\\\\s[^<>]*)?>`, 'gmu');\n    const out = [];\n    for (let m = open.exec(masked); m; m = open.exec(masked)) {\n      const tag = m[1], from = m.index + m[0].length;\n      const close = new RegExp(`</${escRe(tag)}\\\\s*>`, 'u').exec(masked.slice(from));\n      const innerEnd = close ? from + close.index : masked.length, end = close ? innerEnd + close[0].length : masked.length;\n      out.push({ start: m.index, from, innerEnd, end, tag, closed: !!close });\n      open.lastIndex = end;\n    }\n    return out;\n  }\n  function pendingCut(masked) {\n    let cut = -1;\n    const lt = masked.lastIndexOf('<');\n    if (lt !== -1) {\n      const tail = masked.slice(lt).toLowerCase();\n      const table = blockTable(), tags = table ? TAGS.concat([...table.keys()]) : TAGS;\n      if (!tail.includes('>') && !/\\n/u.test(tail) && (tail === '<' || tail === '</' || tags.some((t) => `<${t}>`.startsWith(tail) || `</${t}>`.startsWith(tail) || tail.startsWith(`<${t} `) || tail.startsWith(`<${t}\\t`)) || VOICE_HALF.test(tail))) cut = lt;\n    }\n    const brace = Math.max(masked.lastIndexOf('{'), masked.lastIndexOf('｛'));\n    if (brace !== -1 && !/[}｝\\n]/u.test(masked.slice(brace)) && masked.length - brace <= NAME_LIMIT) cut = cut === -1 ? brace : Math.min(cut, brace);\n    const lineStart = masked.lastIndexOf('\\n') + 1;\n    const only = NAME_ONLY.exec(masked.slice(lineStart));\n    if (only && isName(only[1])) cut = cut === -1 ? lineStart : Math.min(cut, lineStart);\n    return cut;\n  }\n  function closeQuote(line, at) {\n    const open = line[at], close = CLOSE_OF[open];\n    let depth = 0;\n    for (let i = at; i < line.length; i++) {\n      const ch = line[i];\n      if (open === close) { if (i > at && ch === close) return i; }\n      else if (ch === open) depth++;\n      else if (ch === close && --depth === 0) return i;\n    }\n    return -1;\n  }\n  function sayLine(line, masked) {\n    const items = [];\n    let rest = line, restMasked = masked;\n    for (;;) {\n      const m = SAY_START.exec(restMasked);\n      if (!m || !isName(m[1])) break;\n      const quoteAt = m[0].length, end = closeQuote(restMasked, quoteAt);\n      items.push({ type: 'say', name: m[1].trim(), mood: (m[2] || '').trim(), speech: rest.slice(quoteAt + 1, end === -1 ? rest.length : end).trim(), closed: end !== -1 });\n      const after = end === -1 ? rest.length : end + 1;\n      rest = rest.slice(after); restMasked = restMasked.slice(after);\n    }\n    if (!items.length) return null;\n    if (!TRAILING.test(rest)) items.push({ type: 'text', text: rest.trim() });\n    return items;\n  }\n  function textParts(text, masked, out) {\n    let offset = 0;\n    for (const line of text.split(/(?<=\\n)/u)) {\n      const body = line.replace(/\\r?\\n$/u, '');\n      const items = sayLine(body, masked.slice(offset, offset + body.length));\n      if (items) out.push(...items, { type: 'text', text: line.slice(body.length) });\n      else out.push({ type: 'text', text: line });\n      offset += line.length;\n    }\n  }\n  const cells = (inner) => String(inner).split(/[｜|]/u).map((c) => c.trim());\n  const STORY_LAYERS = ['现实主线', '世界γ线', '读档循环', '尼伯龙根幻境', '历史往事', '神话纪元'];\n  function storyFields(inner) {\n    const out = { date: '', layer: '', arc: '', no: null, title: '' };\n    const raw = String(inner).replace(/(当前(?:时间|日期|时层)|当前篇章?|当前幕)\\s*[:：]\\s*/gu, '｜').replace(/\\s{2,}/gu, '｜');\n    for (const cell of cells(raw)) {\n      if (!cell) continue;\n      if (!out.date && /^神话纪元$/u.test(cell)) { out.date = '神话纪元'; continue; }\n      if (!out.layer && STORY_LAYERS.includes(cell)) { out.layer = cell === '现实主线' ? '' : cell; continue; }\n      const act = /^第\\s*([0-9〇零一二两三四五六七八九十]{1,4})\\s*幕[\\s·:：、.\\-—]*(.*)$/u.exec(cell);\n      if (act) { out.no = cnNumber(act[1]); out.title = act[2].trim(); continue; }\n      if (!out.date && (/(?:公元前?|前)?\\s*\\d+\\s*年/u.test(half(cell)) || /^-?\\d{1,6}[-/.]\\d{1,2}[-/.]\\d{1,2}$/u.test(half(cell)))) { out.date = cell; continue; }\n      const both = /^(.+?篇)[\\s·]*第\\s*([0-9〇零一二两三四五六七八九十]{1,4})\\s*幕[\\s·:：、.\\-—]*(.*)$/u.exec(cell);\n      if (both) { out.arc = both[1]; out.no = cnNumber(both[2]); out.title = both[3].trim(); continue; }\n      if (!out.arc && /篇$/u.test(cell)) { out.arc = cell; continue; }\n      if (!out.title) out.title = cell;\n    }\n    return out;\n  }\n  function storyDate(text) {\n    const s = half(String(text || '')).trim();\n    if (!s) return null;\n    if (/^神话纪元$/u.test(s)) return { myth: true };\n    const m = /^(?:公元)?\\s*(前|-)?\\s*(\\d{1,6})\\s*[年\\-/.]\\s*(\\d{1,2})\\s*[月\\-/.]\\s*(\\d{1,2})\\s*日?$/u.exec(s);\n    return m ? { myth: false, bc: !!m[1], y: +m[2], m: +m[3], d: +m[4] } : null;\n  }\n  function skillFields(inner) {\n    const raw = String(inner || '').trim();\n    if (!raw) return null;\n    const c = /[｜|]/u.test(raw)\n      ? cells(raw)\n      : raw.split(/\\r?\\n+/u).map((s) => s.trim()).filter(Boolean);\n    if (c.length < 2 || !c[0]) return null;\n    const cleanHead = (s) => String(s || '').replace(/\\s*\\r?\\n\\s*/gu, ' ').trim();\n    if (c.length === 2) {\n      const nlAt = c[1].indexOf('\\n');\n      if (nlAt >= 0) return { who: cleanHead(c[0]), kind: '', name: c[1].slice(0, nlAt).trim(), rank: '', effect: c[1].slice(nlAt + 1).trim() };\n      return { who: cleanHead(c[0]), kind: '', name: c[1], rank: '', effect: '' };\n    }\n    let name = c[2] || '', rank = c[3] || '', effect = c.slice(4).join('｜');\n    if (!effect && !rank && name.includes('\\n')) {\n      const nlAt = name.indexOf('\\n');\n      effect = name.slice(nlAt + 1).trim();\n      name = name.slice(0, nlAt).trim();\n    } else if (!effect && rank.includes('\\n')) {\n      const nlAt = rank.indexOf('\\n');\n      effect = rank.slice(nlAt + 1).trim();\n      rank = rank.slice(0, nlAt).trim();\n    }\n    return { who: cleanHead(c[0]), kind: cleanHead(c[1]), name: cleanHead(name), rank: cleanHead(rank), effect: effect.trim() };\n  }\n  const moodKey = (m) => String(m == null ? '' : m).replace(/\\s+/gu, '');\n  function voiceRanges(text, masked) {\n    const out = [];\n    VOICE_OPEN.lastIndex = 0;\n    for (let m = VOICE_OPEN.exec(masked); m; m = VOICE_OPEN.exec(masked)) {\n      const open = text.slice(m.index, m.index + m[0].length);\n      const attr = (k) => { const r = new RegExp(`\\\\b${k}\\\\s*=\\\\s*(?:\"([^\"]*)\"|'([^']*)'|([^\\\\s\"'>]+))`, 'iu').exec(open); return r ? [r[1], r[2], r[3]].find((x) => x != null).trim() : ''; };\n      const from = m.index + m[0].length;\n      const close = /<\\/inner_voice\\s*>/iu.exec(masked.slice(from));\n      const innerEnd = close ? from + close.index : masked.length, end = close ? innerEnd + close[0].length : masked.length;\n      out.push({ start: m.index, from, innerEnd, end, voice: true, name: attr('name') || attr('role'), mood: attr('mood'), closed: !!close });\n      VOICE_OPEN.lastIndex = end;\n    }\n    return out;\n  }\n  function flatParts(text, masked, parts) {\n    const marks = [];\n    TAG_OPEN.lastIndex = 0;\n    for (let m = TAG_OPEN.exec(masked); m; m = TAG_OPEN.exec(masked)) {\n      const tag = m[1].toLowerCase(), from = m.index + m[0].length;\n      const nl = masked.indexOf('\\n', from), lineEnd = nl === -1 ? masked.length : nl;\n      const closeRe = new RegExp(`</${tag}\\\\s*>`, 'iu');\n      let close = closeRe.exec(masked.slice(from, lineEnd));\n      let innerEnd, end;\n      if (close) {\n        innerEnd = from + close.index;\n        end = innerEnd + close[0].length;\n      } else {\n        // 支持跨多行闭合（尤其 <skill>...\\n...</skill>），但绝不越过下一个同级开启标签\n        const rest = masked.slice(from);\n        const multiClose = closeRe.exec(rest);\n        const nextOpen = /<(?:story|scene|skill)\\b[^<>]*>/iu.exec(rest);\n        const multiAllowed = multiClose && (!nextOpen || multiClose.index < nextOpen.index) && (tag === 'skill' || multiClose.index <= 400);\n        if (multiAllowed) {\n          innerEnd = from + multiClose.index;\n          end = innerEnd + multiClose[0].length;\n        } else if (nl === -1) {\n          marks.push({ start: m.index, end: masked.length, part: null });\n          break;\n        } else if (tag === 'skill' && !text.slice(from, lineEnd).trim() && !/\\r?\\n[ \\t]*\\r?\\n/u.test(rest) && !nextOpen && rest.length <= 200) {\n          marks.push({ start: m.index, end: masked.length, part: null });\n          break;\n        } else {\n          innerEnd = lineEnd;\n          end = lineEnd;\n        }\n      }\n      const inner = text.slice(from, innerEnd).trim();\n      let part = null;\n      if (tag === 'story') { const f = storyFields(inner.replace(/\\r?\\n+/gu, '｜')); if (f.date || f.layer || f.arc || f.no || f.title) part = { type: 'story', fields: f }; }\n      else if (tag === 'scene') { const c = cells(inner.replace(/\\r?\\n+/gu, '｜')); if (c[0] || c[1]) part = { type: 'scene', place: c[0] || '', time: c.slice(1).join(' ') }; }\n      else { const f = skillFields(inner); if (f) part = { type: 'skill', ...f }; }\n      marks.push({ start: m.index, end, part });\n      TAG_OPEN.lastIndex = end;\n    }\n    let cursor = 0;\n    for (const mark of marks) {\n      textParts(text.slice(cursor, mark.start), masked.slice(cursor, mark.start), parts);\n      if (mark.part) parts.push(mark.part);\n      cursor = mark.end;\n    }\n    textParts(text.slice(cursor), masked.slice(cursor), parts);\n  }\n  function parse(raw) {\n    let text = String(raw == null ? '' : raw), masked = maskCode(text);\n    const cut = pendingCut(masked);\n    if (cut !== -1) { text = text.slice(0, cut); masked = masked.slice(0, cut); }\n    const parts = [];\n    let at = 0;\n    const ranges = blockRanges(masked).concat(voiceRanges(text, masked)).sort((a, b) => a.start - b.start);\n    for (const b of ranges) {\n      if (b.start < at) continue;\n      flatParts(text.slice(at, b.start), masked.slice(at, b.start), parts);\n      const inner = text.slice(b.from, b.innerEnd).replace(/^[ \\t]*\\r?\\n/u, '').replace(/\\s+$/u, '');\n      if (!b.voice) parts.push({ type: 'block', tag: b.tag, inner, closed: b.closed });\n      else {\n        const body = inner.replace(/^\\$\\{\\s*/u, '').replace(/\\s*\\}$/u, '').trim();\n        if (b.name && (body || !b.closed)) parts.push({ type: 'voice', name: b.name, mood: b.mood, body, closed: b.closed });\n        else flatParts(inner, maskCode(inner), parts);\n      }\n      at = b.end;\n    }\n    flatParts(text.slice(at), masked.slice(at), parts);\n    const merged = [];\n    let last = null, lastMood = '';\n    for (const part of parts) {\n      if (part.type === 'text') {\n        if (!part.text) continue;\n        const prev = merged[merged.length - 1];\n        if (prev && prev.type === 'text') prev.text += part.text; else merged.push({ ...part });\n        if (part.text.trim()) last = null;\n      } else if (part.type === 'say') {\n        const k = moodKey(part.mood), same = last === part.name;\n        merged.push({ ...part, cont: same && !(k && k !== lastMood) });\n        lastMood = k || (same ? lastMood : '');\n        last = part.name;\n      } else { merged.push(part); last = null; }\n    }\n    return { parts: merged, cut: cut !== -1 };\n  }\n  function has(text) {\n    const value = maskCode(String(text == null ? '' : text));\n    if (/<\\/?(?:story|scene|skill)\\b[^<>]*>/iu.test(value)) return true;\n    if (blockRanges(value).length || /<inner_voice\\b/iu.test(value)) return true;\n    for (const m of value.matchAll(new RegExp(INLINE_NAME, 'gu'))) if (isName(m[1])) return true;\n    return pendingCut(value) !== -1;\n  }\n\n  /* ═══════════════ 4. 认人：角色色号、165 套头像与裁剪、伪装防剧透遮罩、血统边框色 ═══════════════ */\n  function context(env) {\n    const e = env || {};\n    const stat = e.stat || null;\n    const catalog = e.catalog || null;\n    const aliases = (catalog && catalog.aliases) || {};\n    const vol = (stat && stat.时空 && String(stat.时空.当前卷 ?? '')) || null;\n    const hero = (stat && stat.主角) || null;\n    const hudFaces = readHudFaces(e);\n    const sd = sharedDict();\n    const skinGroups = getSkinGroups();\n    const skinIds = new Set(Object.values(skinGroups).flat());\n    const charGroupAlias = getCharGroupAlias();\n    const groupMembers = {};\n    for (const g of Object.keys(skinGroups)) groupMembers[g] = new Set([g]);\n    for (const [al, g] of Object.entries(charGroupAlias)) {\n      if (groupMembers[g]) groupMembers[g].add(al);\n    }\n\n    // 别名 → 唯一人物ID 映射\n    const aliasMap = new Map();\n    for (const [al, ids] of entries(aliases)) {\n      if (Array.isArray(ids) && ids.length === 1 && ids[0]) aliasMap.set(al, ids[0]);\n    }\n    const EXTRA_CANON = {\n      凯撒: '恺撒·加图索', 恺撒: '恺撒·加图索', 绘梨衣: '上杉绘梨衣', 诺诺: '陈墨瞳',\n      '路鸣泽(堂弟)': '路鸣泽·堂弟', '路鸣泽（堂弟）': '路鸣泽·堂弟', 魔鬼路鸣泽: '路鸣泽',\n      耶梦加德: '夏弥', 耶梦加得: '夏弥', 老唐: '诺顿', 橘政宗: '赫尔佐格', 邦达列夫: '赫尔佐格',\n      风间琉璃: '源稚女', 昂热: '希尔伯特·让·昂热', 芬格尔: '芬格尔·冯·弗林斯',\n      施耐德: '冯·施耐德', 曼斯: '曼斯·龙德施泰特', 帕西: '帕西·加图索', 守夜人: '弗拉梅尔',\n      蕾娜塔: '零', Renata: '零', 麻衣: '酒德麻衣', 亚纪: '酒德亚纪', 樱: '矢吹樱', 小天女: '苏晓樯',\n    };\n    function canonId(raw) {\n      const n = String(raw || '').trim();\n      if (!n) return '';\n      if (hero && (n === hero.姓名 || (hero.原作ID && n === hero.原作ID) || (Array.isArray(hero.别名) && hero.别名.includes(n)))) {\n        return hero.姓名 || hero.原作ID || n;\n      }\n      if (stat && stat.人物 && stat.人物[n]) return n;\n      if (stat && stat.人物归档 && stat.人物归档[n]) return n;\n      if (EXTRA_CANON[n]) return EXTRA_CANON[n];\n      if (aliasMap.has(n)) return aliasMap.get(n);\n      return n;\n    }\n    const heroId = hero && (hero.姓名 || hero.原作ID) ? (hero.姓名 || hero.原作ID) : null;\n    function isHeroName(raw) {\n      const n = String(raw || '').trim();\n      if (!hero || !n) return false;\n      if (n === hero.姓名 || (hero.原作ID && n === hero.原作ID)) return true;\n      if (Array.isArray(hero.别名) && hero.别名.includes(n)) return true;\n      return canonId(n) === heroId;\n    }\n    function sharedResolveName(rawName, opts) {\n      if (!sd || typeof sd.resolveAntiSpoilerName !== 'function') return '';\n      try {\n        const r = sd.resolveAntiSpoilerName(stat, rawName, opts || { aliases, vol, heroId });\n        if (typeof r === 'string') return r.trim();\n        if (r && typeof r === 'object') return String(r.name || r.shown || r.display || '').trim();\n      } catch (_) { /* 降级走本地防剧透逻辑 */ }\n      return '';\n    }\n    function defaultSurfaceForDual(baseId) {\n      const v = String(vol || '');\n      if (baseId === '诺顿') return v === '0' ? '李熊' : '老唐';\n      if (baseId === '赫尔佐格') return v === '0' ? '邦达列夫' : '橘政宗';\n      if (baseId === '源稚女') return v === '0' ? '源稚女' : '风间琉璃';\n      if (baseId === '耶梦加得' || baseId === '夏弥') return '夏弥';\n      if (baseId === '芬格尔·冯·弗林斯') return '芬格尔';\n      if (baseId === '诺玛') return '诺玛';\n      return baseId;\n    }\n\n    // 构建伪装角色防剧透投影：彻底断开 设置.沉浸遮罩 门控！\n    // 只要属于双重真身且未揭晓（知情者不含主角 / 表面:true），无论 沉浸遮罩 真假，永远锁定表层身份、表层头像与表层边框。\n    const disguised = new Map(); // actorKey -> { raw, show, surfaceSpecies, surfaceRating }\n    const conceal = [];\n    const secretTokens = new Set();\n    const seenRevealKeys = new Set();\n    if (stat) {\n      const registerDisguise = (key, baseId, a, show, surfSp) => {\n        const surfRt = (surfSp.match(/(超限|[SABCDEF])级?/u) || [])[1] || '未知';\n        const rec = { raw: a, show, surfaceSpecies: surfSp, surfaceRating: surfRt };\n        disguised.set(key, rec);\n        if (baseId && baseId !== key) disguised.set(baseId, rec);\n        if (show) disguised.set(show, rec);\n        const secrets = new Set([key, a && a.原作ID, a && a.姓名]);\n        for (const [al, ids] of entries(aliases)) {\n          if (Array.isArray(ids) && ids.length === 1 && (ids[0] === key || ids[0] === baseId)) secrets.add(al);\n        }\n        if (show === '夏弥') { secrets.add('耶梦加得'); secrets.add('耶梦加德'); }\n        if (show === '芬格尔') secrets.add('肯德基先生');\n        if (show === '橘政宗' || show === '邦达列夫') { secrets.add('赫尔佐格'); secrets.add('王将'); }\n        if (show === '老唐' || show === '李熊') secrets.add('诺顿');\n        if (show === '风间琉璃') secrets.add('源稚女');\n        for (const tok of secrets) {\n          if (tok && tok !== show && [...tok].length >= 2 && !show.includes(tok)) {\n            secretTokens.add(tok);\n            if (!disguised.has(tok)) disguised.set(tok, rec);\n            conceal.push([tok, show]);\n          }\n        }\n      };\n      for (const pool of [stat.人物, stat.人物归档]) {\n        for (const [key, a] of entries(pool)) {\n          if (!a || typeof a !== 'object') continue;\n          const baseId = a.原作ID || a.姓名 || key;\n          const isDual = !!(a.原作档案 && a.原作档案.双重真身) || isDualActorName(baseId) || isDualActorName(key) || a.表面 === true;\n          const pairKey = `${baseId}:${a.表层姓名 || ''}`;\n          const hasDiffSurface = !!(a.表层姓名 && a.表层姓名 !== (a.姓名 || key) && !NICKNAME_PAIRS.has(pairKey));\n          const hasHidden = isDual || !!(a.表层种属 || a.表层战力) || hasDiffSurface;\n          const heroKnows = Array.isArray(a.知情者) && (a.知情者.includes('主角') || (heroId && a.知情者.includes(heroId)) || (hero && hero.姓名 && a.知情者.includes(hero.姓名)));\n          const known = a.表面 === true ? false : (!hasHidden || a.揭晓 === true || heroKnows);\n          seenRevealKeys.add(key);\n          if (baseId) seenRevealKeys.add(baseId);\n          const cKey = canonId(key), cBase = canonId(baseId);\n          if (cKey) seenRevealKeys.add(cKey);\n          if (cBase) seenRevealKeys.add(cBase);\n          if (key === '耶梦加得' || baseId === '耶梦加得') seenRevealKeys.add('夏弥');\n          if (key === '夏弥' || baseId === '夏弥') seenRevealKeys.add('耶梦加得');\n          if (known) continue;\n          const sharedShow = sharedResolveName(key, { aliases, vol, heroId });\n          const fallbackShow = defaultSurfaceForDual(baseId) || key;\n          const show = a.表层姓名 || (sharedShow && sharedShow !== key && sharedShow !== baseId ? sharedShow : '') || sharedShow || fallbackShow;\n          const surfSp = a.表层种属 || (show === '夏弥' ? '混血种 · A级' : (show === '老唐' || show === '李熊') ? '人类' : (show === '橘政宗' || show === '邦达列夫') ? '混血种 · A级' : show === '风间琉璃' ? '混血种 · 皇血' : '混血种');\n          registerDisguise(key, baseId, a, show, surfSp);\n        }\n      }\n      // 对尚未建档的经典双重真身核心角色（如首轮未入 stat.人物 时），仍按未揭晓表层兜底防剧透\n      for (const [dualId, surfSp] of [['诺顿', '人类'], ['夏弥', '混血种 · A级'], ['赫尔佐格', '混血种 · A级'], ['源稚女', '混血种 · 皇血']]) {\n        if (seenRevealKeys.has(dualId) || isHeroName(dualId)) continue;\n        const sharedShow = sharedResolveName(dualId, { aliases, vol, heroId });\n        const show = sharedShow || defaultSurfaceForDual(dualId);\n        if (show && show !== dualId || dualId === '夏弥') {\n          registerDisguise(dualId, dualId, null, show || dualId, surfSp);\n        }\n      }\n      const dedup = new Map();\n      for (const [tok, safe] of conceal) if (!dedup.has(tok)) dedup.set(tok, safe);\n      conceal.length = 0;\n      for (const pair of dedup.entries()) conceal.push(pair);\n      conceal.sort((a, b) => b[0].length - a[0].length);\n    }\n\n    function concealText(s) {\n      let out = String(s == null ? '' : s);\n      if (!conceal.length || !out) return out;\n      for (const [tok, safe] of conceal) {\n        if (!tok || !out.includes(tok)) continue;\n        if (tok === '诺顿') out = out.replace(/诺顿(?!馆)/gu, () => safe);\n        else if (tok === '赫尔佐格') out = out.replace(/(老?)赫尔佐格(博士)?/gu, (m, pre, suf) => (pre || (safe === '邦达列夫' && suf) ? m : safe + (suf || '')));\n        else out = out.split(tok).join(safe);\n      }\n      return out;\n    }\n\n    function findRawPerson(name) {\n      if (!stat) return null;\n      const n = String(name || '').trim();\n      if (isHeroName(n)) return Object.assign({ __isHero: true, 姓名: hero.姓名 || n }, hero);\n      const cid = canonId(n);\n      for (const pool of [stat.人物, stat.人物归档]) {\n        if (!pool) continue;\n        if (pool[n]) return Object.assign({ __key: n, 姓名: pool[n].姓名 || n }, pool[n]);\n        if (cid && pool[cid]) return Object.assign({ __key: cid, 姓名: pool[cid].姓名 || cid }, pool[cid]);\n        for (const [k, a] of entries(pool)) {\n          if (a && (a.姓名 === n || a.表层姓名 === n || a.原作ID === n || (cid && a.原作ID === cid))) {\n            return Object.assign({ __key: k, 姓名: a.姓名 || k }, a);\n          }\n        }\n      }\n      return null;\n    }\n\n    function maskInfo(name, p) {\n      const n = String(name || '').trim();\n      if (disguised.has(n)) return disguised.get(n);\n      if (p && p.__key && disguised.has(p.__key)) return disguised.get(p.__key);\n      if (p && p.原作ID && disguised.has(p.原作ID)) return disguised.get(p.原作ID);\n      const cid = canonId(n);\n      if (cid && disguised.has(cid)) return disguised.get(cid);\n      return null;\n    }\n\n    function shown(name) {\n      const n = String(name || '').trim();\n      if (!n) return '';\n      if (isHeroName(n)) return hero.姓名 || n;\n      const p = findRawPerson(n);\n      const m = maskInfo(n, p);\n      if (m) return m.show;\n      if (p && p.表层姓名 && NICKNAME_PAIRS.has(`${p.__key || p.原作ID || p.姓名}:${p.表层姓名}`) && n === p.表层姓名) return n;\n      if (stat && !/诺顿馆|老赫尔佐格/u.test(n)) {\n        const sharedShow = sharedResolveName(n, { aliases, vol, heroId });\n        if (sharedShow && sharedShow !== n) return sharedShow;\n      }\n      return concealText(n);\n    }\n\n    function idOf(name) {\n      const n = String(name || '').trim();\n      if (isHeroName(n)) return heroId || n;\n      const p = findRawPerson(n);\n      const m = maskInfo(n, p);\n      if (m) return 'public:' + m.show;\n      return canonId(n) || n;\n    }\n\n    function tone(name) {\n      if (isHeroName(name)) return 'hero';\n      const id = idOf(name);\n      let hash = 2166136261;\n      for (const ch of id) { hash ^= ch.codePointAt(0); hash = Math.imul(hash, 16777619); }\n      return String((hash >>> 0) % 8);\n    }\n\n    function groupOfName(n) {\n      if (!n) return null;\n      if (skinGroups[n]) return n;\n      const al = charGroupAlias[n];\n      return al && skinGroups[al] ? al : null;\n    }\n\n    // 解析头像候选队列 + 可选 1:1 自定义裁剪框（完全同步状态栏 localStorage['lz-dragon-raja-hud-v5'].faces）\n    function avatarInfo(name) {\n      const n = String(name || '').trim();\n      const isHero = isHeroName(n);\n      const p = findRawPerson(n);\n      const m = maskInfo(n, p);\n      const disp = m ? m.show : (isHero ? (hero.姓名 || n) : (p ? (p.姓名 || n) : n));\n      const faceKeys = [];\n      const pushKey = (k) => { if (k && !faceKeys.includes(k)) faceKeys.push(k); };\n      const pushNpcAndPublic = (nm) => {\n        if (!nm) return;\n        pushKey('npc:' + nm);\n        pushKey('public:' + nm);\n      };\n      if (isHero) {\n        pushKey('hero:' + disp);\n        pushKey('hero:' + n);\n        if (hero && hero.姓名) pushKey('hero:' + hero.姓名);\n        if (hero && hero.原作ID) {\n          pushKey('hero:' + hero.原作ID);\n          pushNpcAndPublic(hero.原作ID);\n        }\n        pushNpcAndPublic(disp);\n      } else if (m) {\n        pushKey('public:' + m.show);\n        pushKey('npc:' + m.show);\n      } else {\n        const seeds = [disp, canonId(n), n, p && p.姓名, p && p.原作ID, p && p.__key].filter(Boolean);\n        for (const sName of seeds) {\n          pushNpcAndPublic(sName);\n          const cid = canonId(sName);\n          if (cid) pushNpcAndPublic(cid);\n          const grp = groupOfName(sName) || (cid ? groupOfName(cid) : null);\n          if (grp) {\n            pushNpcAndPublic(grp);\n            for (const mem of groupMembers[grp] || []) pushNpcAndPublic(mem);\n            const gcid = canonId(grp);\n            if (gcid) pushNpcAndPublic(gcid);\n          }\n        }\n      }\n      let ownSpec = null;\n      for (const fk of faceKeys) {\n        if (hudFaces && hudFaces[fk]) { ownSpec = hudFaces[fk]; break; }\n      }\n      if (ownSpec && ownSpec.none) return { urls: [], crop: null };\n      const urls = [];\n      let crop = null;\n      if (ownSpec && ownSpec.url) {\n        urls.push(ownSpec.url);\n        if (Array.isArray(ownSpec.urlCrop) && ownSpec.urlCrop.length === 3) crop = { url: ownSpec.url, box: ownSpec.urlCrop };\n      }\n      if (ownSpec && ownSpec.defKey && DEFAULT_ONLY_AVATARS[ownSpec.defKey]) {\n        urls.push(...ghUrls(DEFAULT_ONLY_AVATARS[ownSpec.defKey]));\n      }\n      if (ownSpec && ownSpec.skinId && skinIds.has(ownSpec.skinId)) {\n        urls.push(...ghUrls('avatars/skins/' + ownSpec.skinId + '.webp'));\n      }\n      // 外部 chosen（创意工坊导入头像）覆盖兼容；未揭晓伪装角色仅允许匹配表层公开名\n      const chosen = e.chosen || {};\n      const chCid = !m ? canonId(n) : '';\n      const chHit = chosen[disp] || (!m && chosen[n]) || (chCid && chosen[chCid]);\n      if (chHit && chHit.src) urls.push(chHit.src);\n\n      const candidateNames = m\n        ? [m.show]\n        : isHero\n          ? [hero && hero.原作ID, disp, ...(Array.isArray(hero && hero.别名) ? hero.别名 : [])].filter(Boolean)\n          : [n, disp, p && p.原作ID, p && p.姓名, p && p.表层姓名, canonId(n)].filter(Boolean);\n      // 注意：若角色已揭晓且直呼“耶梦加得”，优先匹配耶梦加得组；若写“夏弥”则匹配夏弥组\n      for (const cn of candidateNames) {\n        const grp = groupOfName(cn);\n        if (grp && skinGroups[grp] && skinGroups[grp][0]) {\n          urls.push(...ghUrls('avatars/skins/' + skinGroups[grp][0] + '.webp'));\n          break;\n        }\n      }\n      for (const cn of candidateNames) {\n        if (DEFAULT_ONLY_AVATARS[cn]) {\n          urls.push(...ghUrls(DEFAULT_ONLY_AVATARS[cn]));\n          break;\n        }\n      }\n      if (isHero && e.persona) urls.push(e.persona);\n      return { urls: [...new Set(urls.filter(Boolean))], crop };\n    }\n\n    function rim(name) {\n      const n = String(name || '').trim();\n      const p = findRawPerson(n);\n      const m = maskInfo(n, p);\n      if (m) return rimByProfile(m.surfaceSpecies, '未知', m.surfaceRating);\n      if (p) {\n        const archSp = p.原作档案 && p.原作档案.种属;\n        const hit = rimByProfile(p.种属 || archSp, p.世代, p.评级) || (archSp ? rimByProfile(archSp, p.世代, p.评级) : null);\n        if (hit) return hit;\n      }\n      // 无变量档案时的原著常见角色静态兜底（绝不泄露未入档之外的隐藏身份）\n      const cid = canonId(n);\n      if (['黑王尼德霍格', '白王'].includes(cid)) return TIER_PALETTE.divine.color;\n      if (['诺顿', '康斯坦丁', '耶梦加得', '芬里厄', '奥丁', '路鸣泽', '李雾月'].includes(n) || ['康斯坦丁', '芬里厄', '奥丁', '路鸣泽', '李雾月'].includes(cid)) return TIER_PALETTE.gold.color;\n      if (['路明非', '希尔伯特·让·昂热', '昂热', '上杉绘梨衣', '绘梨衣', '源稚生', '上杉越', '楚天骄', '梅涅克·卡塞尔', '路麟城'].includes(cid)) return TIER_PALETTE.crimson.color;\n      if (['楚子航', '恺撒·加图索', '陈墨瞳', '夏弥', '零', '酒德麻衣', '苏恩曦', '矢吹樱', '苏茜', '帕西·加图索', '风间琉璃', '源稚女'].includes(cid)) return TIER_PALETTE.purple.color;\n      if (['陈雯雯', '苏晓樯', '柳淼淼', '赵孟华', '路谷城', '婶婶', '路鸣泽·堂弟', '老唐'].includes(cid) || n === '老唐') return TIER_PALETTE.silver.color;\n      return null;\n    }\n\n    // 叙述无括号自动扫名词表：严格限制字数 ≥ 2、排除歧义泛称，且绝不把未揭晓真名放进公开高亮词表\n    const known = new Set();\n    const pushKnown = (nm) => {\n      const s = String(nm || '').trim();\n      if (!s || [...s].length < 2) return;\n      if (AMBIGUOUS_BARE_NAMES.has(s)) return;\n      if (secretTokens.has(s)) return;\n      if (/[()（）/]/u.test(s)) return;\n      known.add(s);\n    };\n    if (hero && hero.姓名) pushKnown(hero.姓名);\n    for (const [k, a] of entries(stat && stat.人物)) {\n      const m = maskInfo(k, a);\n      if (m) { pushKnown(m.show); continue; }\n      pushKnown(k);\n      if (a && a.姓名) pushKnown(a.姓名);\n      if (a && a.表层姓名) pushKnown(a.表层姓名);\n    }\n    for (const k of Object.keys(skinGroups)) if (!secretTokens.has(k)) pushKnown(k);\n    for (const k of Object.keys(charGroupAlias)) if (!secretTokens.has(k)) pushKnown(k);\n    for (const k of Object.keys(DEFAULT_ONLY_AVATARS)) if (!secretTokens.has(k)) pushKnown(k);\n    for (const [al, ids] of entries(aliases)) {\n      if (Array.isArray(ids) && ids.length === 1 && !secretTokens.has(al) && !secretTokens.has(ids[0])) pushKnown(al);\n    }\n    const list = [...known].sort((a, b) => b.length - a.length);\n    const finder = new RegExp(INLINE_NAME + (list.length ? '|(' + list.map(escRe).join('|') + ')' : ''), 'gu');\n\n    return {\n      env: e, stat, vol, hero, heroId, isHeroName, idOf, findRawPerson, maskInfo,\n      tone, avatarInfo, rim, finder, shown, concealText,\n    };\n  }\n\n  function nameGlyphs(name) {\n    const chars = [...String(name == null ? '' : name)];\n    let marked;\n    if (/^[A-Za-z]/u.test(chars[0] || '')) marked = [0];\n    else {\n      const counted = chars.map((ch, i) => (SEP.test(ch) ? -1 : i)).filter((i) => i !== -1);\n      marked = counted.length <= 1 ? counted : counted.filter((_, k) => k % 2 === 0 && k < counted.length - 1);\n    }\n    return chars.map((ch, i) => ({ ch, hi: marked.includes(i) }));\n  }\n  function nameTag(name, ctx) {\n    const disp = ctx.shown(name);\n    return h('span', { class: 'lzp-name', 'data-lzp-tone': ctx.tone(name), 'data-id': ctx.idOf(name) },\n      nameGlyphs(disp).map(({ ch, hi }) => (hi ? h('b', { text: ch }) : ch)));\n  }\n\n  /* ═══════════════ 5. 龙族六类能力签解析（查 stat_data 优先，内置言灵表辅助，正文补写兜底） ═══════════════ */\n  function skillKind(raw) {\n    const s = String(raw || '').replace(/\\s+/gu, '');\n    if (/言灵/u.test(s)) return { kind: 'spell', label: s || '言灵', glyph: '言' };\n    if (/暴血|爆血|皇血|鬼化|血统|黄金瞳|神格面具/u.test(s)) return { kind: 'blood', label: s || '血统爆发', glyph: '血' };\n    if (/龙躯|龙化|龙形|双生融合|龙王真身|八岐|茧化/u.test(s)) return { kind: 'dragon', label: s || '龙躯解放', glyph: '龙' };\n    if (/炼金|武装|名器|七宗罪|矩阵|贤者之石|装备|武器/u.test(s)) return { kind: 'alchemy', label: s || '炼金武装', glyph: '炼' };\n    if (/权柄|王座/u.test(s)) return { kind: 'pact', label: s || '王座权柄', glyph: '权' };\n    if (/契约|交易|融合/u.test(s)) return { kind: 'pact', label: s || '生命契约', glyph: '契' };\n    if (/秘术|体术|刀术|剑术|枪术|格斗|战技|狙击/u.test(s)) return { kind: 'art', label: s || '秘术体术', glyph: '术' };\n    return { kind: 'other', label: s || '能力', glyph: '技' };\n  }\n  const cleanSpellName = (n) => String(n || '').replace(/^言灵[·・:：\\-\\s]*/u, '').trim();\n  const sameName = (a, b) => !!a && !!b && (a === b || a.includes(b) || b.includes(a));\n\n  function resolveSkill(tag, ctx) {\n    const k = skillKind(tag.kind);\n    const pRaw = ctx.findRawPerson(tag.who);\n    const m = ctx.maskInfo(tag.who, pRaw);\n    // 未揭晓伪装角色不可通过 <skill> 反向扒取其后台隐藏的龙王权柄或真身档案字段\n    const p = m ? null : pRaw;\n    const said = parseSaidTier(tag.rank);\n    const rawName = String(tag.name || '').trim();\n    const spKey = cleanSpellName(rawName);\n    const out = {\n      who: tag.who, kind: k.kind, label: k.label, glyph: k.glyph,\n      name: rawName, sub: '', look: null, meta: [], effect: '', cost: '', loose: false,\n    };\n    let hit = false;\n\n    const tryMatchSpell = () => {\n      const dict = p && p.言灵;\n      const found = entries(dict).find(([n, v]) => cleanSpellName(n) === spKey || cleanSpellName(v && v.名称) === spKey)\n        || entries(dict).find(([n, v]) => sameName(cleanSpellName(n), spKey) || sameName(cleanSpellName(v && v.名称), spKey));\n      const book = getSpellBook()[spKey] || null;\n      if (!found && !book && k.kind !== 'spell') return false;\n      out.kind = 'spell';\n      out.glyph = '言';\n      out.label = k.kind === 'spell' ? k.label : '言灵';\n      if (found) {\n        hit = true;\n        const [fn, svObj] = found;\n        const seq = svObj.序列 != null ? svObj.序列 : (Array.isArray(svObj.候选序列) && svObj.候选序列.length ? svObj.候选序列[0] : (book ? book.seq : null));\n        const lineage = svObj.王系 || (book ? book.lineage : '');\n        const danger = svObj.危险等级 || (svObj.高危 ? '高危' : (book && book.danger) || '');\n        out.name = '言灵·' + cleanSpellName(svObj.名称 || fn || spKey);\n        out.sub = lineage;\n        out.look = tierBySpell(seq, svObj.高危 || (book && book.high), danger, lineage);\n        if (seq != null) out.meta.push({ bold: `序列 ${seq}` });\n        else out.meta.push({ bold: lineage ? lineage : '无序列言灵' });\n        if (danger) out.meta.push({ text: danger });\n        if (svObj.领域半径 > 0) out.meta.push({ text: `半径 ${svObj.领域半径}m` });\n        if (svObj.开发度 > 0) out.meta.push({ text: `开发度 ${Math.round(svObj.开发度)}%` });\n        out.effect = svObj.效果 || (book ? book.effect : '');\n        out.cost = svObj.代价 || '';\n        return true;\n      }\n      if (book) {\n        hit = true;\n        out.name = '言灵·' + spKey;\n        out.sub = book.lineage || '';\n        out.look = tierBySpell(book.seq, book.high, book.danger, book.lineage);\n        out.meta.push({ bold: book.seq != null ? `序列 ${book.seq}` : (book.lineage || '特殊言灵') });\n        if (book.danger) out.meta.push({ text: book.danger });\n        out.effect = book.effect || '';\n        return true;\n      }\n      if (spKey) out.name = /^言灵/u.test(rawName) ? rawName : '言灵·' + spKey;\n      return false;\n    };\n\n    const tryMatchAlchemy = () => {\n      const gear = p && p.装备;\n      const found = entries(gear).find(([n, w]) => n === rawName || (w && w.名称 === rawName))\n        || entries(gear).find(([n, w]) => sameName(n, rawName) || sameName(w && w.名称, rawName));\n      if (!found) return false;\n      hit = true;\n      const [gn, w] = found;\n      out.kind = 'alchemy';\n      out.glyph = '炼';\n      out.label = k.kind === 'alchemy' ? k.label : '炼金武装';\n      out.name = w.名称 || gn;\n      out.sub = w.类别 || '';\n      const qTier = TIER_PALETTE[QUALITY_TIER[w.品质] || 'amber'];\n      out.look = qTier;\n      if (w.品质) out.meta.push({ bold: w.品质 });\n      if (Array.isArray(w.破防) && w.破防.length) out.meta.push({ text: '破防：' + w.破防.join(' / ') });\n      if (w.弹药) out.meta.push({ text: '弹药：' + w.弹药 });\n      if (w.发挥 > 0 && w.发挥 < 100) out.meta.push({ text: `发挥 ${Math.round(w.发挥)}%` });\n      out.effect = w.附加效果 || '';\n      return true;\n    };\n\n    const tryMatchPact = () => {\n      const pacts = p && p.契约;\n      const auths = p && p.权柄;\n      const fp = entries(pacts).find(([n, c]) => sameName(n, rawName) || sameName(c && c.模板, rawName));\n      if (fp) {\n        hit = true;\n        const [pn, c] = fp;\n        out.kind = 'pact';\n        out.glyph = '契';\n        out.label = '生命契约';\n        out.name = rawName || c.模板 || pn;\n        out.sub = c.对象 ? '契约对象 · ' + ctx.concealText(c.对象) : '';\n        out.look = c.终极协同 ? TIER_PALETTE.divine : TIER_PALETTE.gold;\n        out.meta.push({ bold: c.终极协同 ? '终极协同' : (c.模板 || '生命契约') });\n        if (c.总份额 > 0) out.meta.push({ text: `已付 ${c.已付 || 0}/${c.总份额}` });\n        if (c.融合程度 > 0) out.meta.push({ text: `融合度 ${Math.round(c.融合程度)}%` });\n        out.effect = c.条款 || '';\n        out.cost = c.代价 || '';\n        return true;\n      }\n      const fa = entries(auths).find(([n]) => sameName(n, rawName));\n      if (fa) {\n        hit = true;\n        const [an, a] = fa;\n        out.kind = 'pact';\n        out.glyph = '权';\n        out.label = '王座权柄';\n        out.name = rawName || an;\n        out.look = TIER_PALETTE.gold;\n        out.meta.push({ bold: '权柄解放' });\n        if (a.方向 && a.方向 !== '全局') out.meta.push({ text: a.方向 });\n        out.effect = a.条件 ? '条件：' + a.条件 : '';\n        out.cost = a.代价 || '';\n        return true;\n      }\n      return false;\n    };\n\n    const tryMatchArt = () => {\n      const arts = p && p.秘术与体术;\n      const fa = entries(arts).find(([n]) => n === rawName) || entries(arts).find(([n]) => sameName(n, rawName));\n      if (!fa) return false;\n      hit = true;\n      const [an, a] = fa;\n      out.kind = 'art';\n      out.glyph = '术';\n      out.label = k.kind === 'art' ? k.label : '秘术体术';\n      out.name = rawName || an;\n      out.sub = a.来源 || '';\n      out.look = a.熟练度 >= 85 ? TIER_PALETTE.purple : TIER_PALETTE.amber;\n      if (a.阶段) out.meta.push({ bold: a.阶段 });\n      else if (a.熟练度 > 0) out.meta.push({ bold: `熟练度 ${Math.round(a.熟练度)}%` });\n      if (Array.isArray(a.分支) && a.分支.length) out.meta.push({ text: a.分支.join(' · ') });\n      out.effect = a.说明 || '';\n      return true;\n    };\n\n    const tryMatchBloodOrDragon = () => {\n      if (k.kind === 'blood') {\n        const depthMatch = /(一度|二度|三度|四度)/u.exec(rawName + k.label) || (p && p.暴血 && p.暴血 !== '未开启' ? [null, p.暴血] : null);\n        if (depthMatch || /皇血|鬼化|神格面具|黄金瞳/u.test(rawName + k.label)) {\n          if (p) hit = true;\n          const depth = depthMatch ? depthMatch[1] : '';\n          out.look = /四度|神格|皇血/u.test(rawName + depth) ? TIER_PALETTE.gold : /三度|二度/u.test(depth) ? TIER_PALETTE.crimson : TIER_PALETTE.purple;\n          out.meta.push({ bold: /皇血/u.test(rawName + k.label) ? '皇血临界解放' : depth ? `${depth}暴血` : '血统临界激发' });\n          if (p && p.血统判定 && p.血统判定.有效纯度 != null) out.meta.push({ text: `有效纯度 ${Math.round(p.血统判定.有效纯度)}%` });\n          if (p && p.血统 && p.血统.侵蚀度 > 0) out.meta.push({ text: `侵蚀度 ${Math.round(p.血统.侵蚀度)}%` });\n          return true;\n        }\n      }\n      if (k.kind === 'dragon') {\n        if (p) hit = true;\n        const isTwin = /双生|合体/u.test(rawName + k.label) || !!(p && p.双生融合);\n        out.look = isTwin ? TIER_PALETTE.divine : TIER_PALETTE.gold;\n        out.meta.push({ bold: isTwin ? '双生合体神躯' : (p && p.世代 && p.世代 !== '未知' ? `${p.世代}龙躯` : '纯血龙躯解放') });\n        if (p && p.王座主场) out.meta.push({ text: '王座主场' });\n        return true;\n      }\n      return false;\n    };\n\n    if (k.kind === 'spell') tryMatchSpell();\n    else if (k.kind === 'alchemy') tryMatchAlchemy();\n    else if (k.kind === 'pact') tryMatchPact();\n    else if (k.kind === 'art') tryMatchArt();\n    else if (k.kind === 'blood' || k.kind === 'dragon') tryMatchBloodOrDragon();\n    else {\n      tryMatchSpell() || tryMatchAlchemy() || tryMatchPact() || tryMatchArt();\n    }\n\n    if (!out.look && said) {\n      out.look = said;\n      if (said.text) out.meta.unshift({ bold: said.text });\n      out.loose = true;\n    } else if (said && said.text && !out.meta.length) {\n      out.meta.push({ bold: said.text });\n      if (!hit) out.loose = true;\n    }\n    if (!out.effect && tag.effect) {\n      out.effect = tag.effect;\n      if (!hit) out.loose = true;\n    }\n    if (!hit && !out.loose && (tag.rank || tag.effect)) out.loose = true;\n    if (!out.look) {\n      const fallbackColor = ctx.rim(tag.who);\n      if (fallbackColor) out.look = { color: fallbackColor, dark: fallbackColor === TIER_PALETTE.obsidian.color, band: '' };\n    }\n    return out;\n  }\n\n  /* ═══════════════ 6. 渲染节点（严格对齐三主题画卷与书卷无框对白） ═══════════════ */\n  const VOL_MARK = { '0': '史', '1': '壹', '2': '贰', '3': '叁', '4A': '肆', '4B': '肆', '5A': '伍' };\n  const two = (v) => String(v).padStart(2, '0');\n\n  function storyCard(fields, ctx, key) {\n    const act = ctx.env.acts && ctx.env.acts.resolve ? ctx.env.acts.resolve({ arc: fields.arc, no: fields.no, title: fields.title, vol: ctx.vol }) : null;\n    const known = !!(act && act.known);\n    const vol = String((act && act.vol) || ctx.vol || '');\n    const ymd = storyDate(fields.date);\n    const no = known ? act.no : fields.no;\n    const mark = VOL_MARK[vol] || '卷';\n    const statLayer = ctx.stat && ctx.stat.时空 && ctx.stat.时空.时层;\n    const layer = fields.layer || (statLayer && statLayer !== '现实主线' && (!ymd || !ymd.myth || statLayer !== '神话纪元') ? statLayer : '');\n    const dateTxt = ymd\n      ? (ymd.myth ? '神话纪元' : `公元${ymd.bc ? '前 ' : ' '}${ymd.y}年${two(ymd.m)}月${two(ymd.d)}日`)\n      : fields.date;\n    const t = ctx.env.playAt ? ctx.env.playAt(key) : null;\n    return h('div', { class: 'lzp lzp-story', 'data-known': String(known), 'data-play': t != null ? true : null, style: { '--lzp-t': t != null ? `-${t.toFixed(2)}s` : null } },\n      h('span', { class: 'lzp-st-mark', 'aria-hidden': 'true', text: mark }),\n      h('span', { class: 'lzp-st-main' },\n        h('span', { class: 'lzp-st-top' },\n          dateTxt ? h('span', { class: 'lzp-st-date', text: dateTxt }) : null,\n          layer ? h('span', { class: 'lzp-st-layer', text: layer }) : null,\n          (known ? act.arc : fields.arc) ? h('span', { text: known ? act.arc : fields.arc }) : null),\n        h('strong', { class: 'lzp-st-title', text: ctx.concealText((known ? act.title : fields.title) || (no ? `第${cnOrdinal(no)}幕` : '')) })),\n      no ? h('span', { class: 'lzp-st-no' },\n        h('span', { class: 'lzp-st-no-lbl' }, h('b', { text: `第${cnOrdinal(no)}幕` }), known ? h('small', { text: '本篇' }) : null),\n        known ? h('span', { class: 'lzp-st-no-dig' }, h('em', { text: two(act.at) }), h('span', { text: '/' + two(act.of) })) : null) : null,\n      h('i', { class: 'lzp-st-div', 'aria-hidden': 'true' }));\n  }\n\n  function sceneLine(part, ctx) {\n    return h('div', { class: 'lzp lzp-scene' },\n      h('i', { class: 'lzp-sc-rule', 'aria-hidden': 'true' }),\n      h('span', { class: 'lzp-sc-tag' }, h('span', { class: 'lzp-sr', text: '转场：' }), part.place ? h('b', { text: ctx.concealText(part.place) }) : null, part.time ? h('small', { text: ctx.concealText(part.time) }) : null),\n      h('i', { class: 'lzp-sc-rule', 'aria-hidden': 'true' }));\n  }\n\n  function face(rawName, dispName, ctx) {\n    const info = ctx.avatarInfo(rawName), rim = ctx.rim(rawName);\n    const glyph = () => [h('i', { class: 'lzp-face-ring', 'aria-hidden': 'true' }), h('b', { text: ([...dispName].find((ch) => !SEP.test(ch)) || '?').toUpperCase() })];\n    const inner = h('span', { class: 'lzp-face-in' });\n    const queue = info.urls.slice();\n    if (!queue.length) {\n      add(inner, glyph());\n    } else {\n      const img = h('img', { alt: '', decoding: 'async', draggable: 'false', referrerpolicy: 'no-referrer' });\n      const loadNext = () => {\n        const nextUrl = queue.shift();\n        if (!nextUrl) { inner.replaceChildren(...glyph()); return; }\n        img.onerror = loadNext;\n        img.onload = () => {\n          if (info.crop && info.crop.url === nextUrl) applyFaceCrop(img, info.crop.box);\n          else img.removeAttribute('style');\n        };\n        img.src = nextUrl;\n      };\n      inner.append(img);\n      loadNext();\n    }\n    return h('span', { class: 'lzp-face', 'aria-hidden': 'true', style: { '--lzp-rim': rim } },\n      inner,\n      h('span', { class: 'lzp-face-ticks', 'aria-hidden': 'true' }, h('i'), h('i'), h('i'), h('i')));\n  }\n\n  function sayRow(part, ctx) {\n    const me = ctx.isHeroName(part.name);\n    const disp = ctx.shown(part.name);\n    const moodTxt = part.mood ? ctx.concealText(part.mood) : '';\n    const speechTxt = ctx.concealText(part.speech);\n    return h('div', { class: 'lzp lzp-say', 'data-side': me ? 'me' : 'them', 'data-cont': part.cont || null, 'data-lzp-tone': ctx.tone(part.name), 'data-mood': moodTxt || null },\n      part.cont ? h('span', { class: 'lzp-gap', 'aria-hidden': 'true' }) : face(part.name, disp, ctx),\n      h('div', { class: 'lzp-col' },\n        part.cont\n          ? (moodTxt ? h('span', { class: 'lzp-say-hd' }, h('span', { class: 'lzp-sr', text: disp + '：' }), h('span', { class: 'lzp-mood', text: moodTxt })) : h('span', { class: 'lzp-sr', text: disp + '：' }))\n          : h('span', { class: 'lzp-say-hd' }, nameTag(part.name, ctx), moodTxt ? h('span', { class: 'lzp-mood', text: moodTxt }) : null),\n        h('p', { class: 'lzp-bubble' }, h('i', { class: 'lzp-say-bar', 'aria-hidden': 'true' }), speechTxt, part.closed ? null : h('i', { class: 'lzp-caret', 'aria-hidden': 'true' }), h('i', { class: 'lzp-say-ul', 'aria-hidden': 'true' }))));\n  }\n\n  function voiceCard(part, ctx) {\n    const disp = ctx.shown(part.name);\n    const moodTxt = part.mood ? ctx.concealText(part.mood) : '';\n    const paras = ctx.concealText(part.body).split(/\\n+/u).map((t) => t.trim()).filter(Boolean);\n    return h('details', { class: 'lzp lzp-voice', 'data-lzp-tone': ctx.tone(part.name), 'data-mood': moodTxt || null },\n      h('summary', { class: 'lzp-vo-h' }, face(part.name, disp, ctx),\n        h('span', { class: 'lzp-vo-dots', 'aria-hidden': 'true' }, h('i'), h('i'), h('i')),\n        h('span', { class: 'lzp-vo-t' }, nameTag(part.name, ctx), h('small', { text: moodTxt ? ` 的心声（${moodTxt}）` : ' 的心声' }))),\n      h('div', { class: 'lzp-vo-b' }, paras.map((t) => h('p', { text: t })), part.closed ? null : h('i', { class: 'lzp-caret', 'aria-hidden': 'true' })));\n  }\n\n  // 象牙暖白专属交织花环 SVG（围绕方框单字大印，颜色随本招阶位色）\n  function ivoryWreathSvg() {\n    const s = sv('svg', { class: 'lzp-sk-wreath', viewBox: '0 0 80 80', 'aria-hidden': 'true' });\n    const g = sv('g', { fill: 'none', stroke: 'var(--lzp-rcv)', 'stroke-width': 1.25, opacity: .82 });\n    g.append(\n      sv('circle', { cx: 40, cy: 40, r: 30, opacity: .45 }),\n      sv('circle', { cx: 40, cy: 40, r: 25, 'stroke-dasharray': '3 3', opacity: .55 }),\n    );\n    for (let i = 0; i < 8; i++) {\n      g.appendChild(sv('ellipse', { cx: 40, cy: 40, rx: 31, ry: 21, transform: `rotate(${i * 22.5} 40 40)`, opacity: i % 2 ? .32 : .55 }));\n    }\n    s.appendChild(g);\n    return s;\n  }\n\n  function skillCard(part, ctx, key) {\n    const info = resolveSkill(part, ctx);\n    const look = info.look;\n    const color = look && look.color ? look.color : null;\n    const t = ctx.env.playAt ? ctx.env.playAt(key) : null;\n    const metaNodes = [];\n    if (color) metaNodes.push(h('span', { class: 'lzp-sk-dot', 'aria-hidden': 'true' }));\n    for (const item of info.meta) {\n      if (item.bold) metaNodes.push(h('b', { text: ctx.concealText(item.bold) }));\n      else if (item.text) metaNodes.push(h('span', { text: ctx.concealText(item.text) }));\n    }\n    if (info.cost) metaNodes.push(h('span', { text: '代价：' + ctx.concealText(info.cost) }));\n    if (info.loose) metaNodes.push(h('span', { class: 'lzp-sk-loose', title: '这张能力签的阶位或效果取自正文，变量里尚未建档', text: '未入档' }));\n\n    return h('div', {\n      class: 'lzp lzp-skill', 'data-kind': info.kind, 'data-dark': look && look.dark ? true : null,\n      'data-play': t != null ? true : null, 'data-lzp-tone': ctx.tone(info.who),\n      style: { '--lzp-rc': color, '--lzp-t': t != null ? `-${t.toFixed(2)}s` : null },\n    },\n    h('i', { class: 'lzp-sk-rule', 'aria-hidden': 'true' }),\n    h('span', { class: 'lzp-sk-em', 'aria-hidden': 'true' },\n      h('span', { class: 'lzp-sk-box' },\n        ivoryWreathSvg(),\n        h('span', { class: 'lzp-sk-corners' }, h('i'), h('i'), h('i'), h('i')),\n        h('span', { class: 'lzp-sk-glyph', text: info.glyph }))),\n    h('div', { class: 'lzp-sk-body' },\n      h('div', { class: 'lzp-sk-top' }, nameTag(info.who, ctx),\n        info.sub ? h('span', { text: ctx.concealText(info.sub) }) : null,\n        h('b', { class: 'lzp-sk-kind', text: ctx.concealText(info.label) })),\n      h('strong', { class: 'lzp-sk-name', text: ctx.concealText(info.name || info.label) }),\n      metaNodes.length ? h('div', { class: 'lzp-sk-meta' }, metaNodes) : null,\n      info.effect ? h('p', { class: 'lzp-sk-fx', text: ctx.concealText(info.effect) }) : null),\n    h('i', { class: 'lzp-sk-sweep', 'aria-hidden': 'true' }));\n  }\n\n  /* ── 名字着色、伪装真名遮罩与关键节点首段汉字首字放大（跳过第三方按钮与生图提示词区间） ── */\n  const EXT_SKIP_SEL = 'button, .TH-render, [class*=\"custom-\"], .image-tag-button, .st-chatu8-image-button, .st-chatu8-image-span, .st-chatu8-image-container, .st-chatu8-collapse-wrapper, [data-chatu8-managed]';\n  const NAME_SKIP = `code, pre, textarea, script, style, details, summary, ${EXT_SKIP_SEL}, .lzp-story, .lzp-scene, .lzp-name, .lzp-face, .lzp-sk-meta, .lzp-sk-name, .lzp-sk-kind, .lzp-nodeco, .lzp-ctrl`;\n  function decorateNames(root, ctx) {\n    const imgRe = chatu8TagPattern();\n    const walker = document.createTreeWalker(root, 4);\n    const hits = [];\n    for (let node = walker.nextNode(); node; node = walker.nextNode()) if (node.nodeValue.trim() && !(node.parentElement && node.parentElement.closest(NAME_SKIP))) hits.push(node);\n    for (const node of hits) {\n      const rawText = node.nodeValue;\n      const text = ctx.concealText(rawText);\n      const pieces = [];\n      const skipRanges = [];\n      imgRe.lastIndex = 0;\n      for (let im = imgRe.exec(text); im; im = imgRe.exec(text)) skipRanges.push([im.index, im.index + im[0].length]);\n      let cursor = 0;\n      ctx.finder.lastIndex = 0;\n      for (const m of text.matchAll(ctx.finder)) {\n        const name = (m[1] != null ? m[1] : m[2] || '').trim();\n        if (!name || (m[1] != null && !isName(name))) continue;\n        const ms = m.index, me = ms + m[0].length;\n        if (skipRanges.some(([s, e]) => ms < e && me > s)) continue;\n        pieces.push(text.slice(cursor, ms), nameTag(name, ctx));\n        cursor = me;\n      }\n      if (!pieces.length) {\n        if (text !== rawText) node.nodeValue = text;\n        continue;\n      }\n      pieces.push(text.slice(cursor));\n      node.replaceWith(...pieces.filter((p) => p !== ''));\n    }\n  }\n  function markLeadParagraphs(holder) {\n    const imgRe = chatu8TagPattern();\n    let wantLead = true;\n    for (const node of [...holder.children]) {\n      if (node.classList && (node.classList.contains('lzp-story') || node.classList.contains('lzp-skill') || node.classList.contains('lzp-scene') || node.classList.contains('lzp-qy-blk') || node.classList.contains('lzp-block'))) {\n        wantLead = true;\n        continue;\n      }\n      if (node.classList && (node.classList.contains('lzp-say') || node.classList.contains('lzp-voice') || node.classList.contains('TH-render'))) {\n        wantLead = false;\n        continue;\n      }\n      if (wantLead && node.tagName === 'P' && !node.classList.contains('lzp') && !node.closest(EXT_SKIP_SEL) && !node.querySelector(EXT_SKIP_SEL)) {\n        const txt = (node.textContent || '').trim();\n        imgRe.lastIndex = 0;\n        if (txt.length >= 12 && /^[\\u4e00-\\u9fa5]/u.test(txt) && !imgRe.test(txt)) {\n          node.classList.add('lzp-lead');\n          wantLead = false;\n        }\n      }\n    }\n  }\n\n  function blockEl(part, env, key) {\n    const table = blockTable(), spec = table && table.get(part.tag);\n    const renderFn = typeof spec === 'function' ? spec : (spec && typeof spec.render === 'function' ? spec.render : null);\n    const sub = (text) => build(String(text == null ? '' : text), env);\n    if (renderFn) {\n      try {\n        const out = renderFn(part, { h, sv, sub, env, key, playAt: env && env.playAt ? () => env.playAt(key) : () => null });\n        if (out && out.nodeType) return out;\n      } catch (e) { console.error(`[龙族正文本体] 块标签 <${part.tag}> 没画出来，按普通正文显示`, e); }\n    }\n    return h('div', { class: 'lzp lzp-block', 'data-tag': part.tag }, sub(part.inner));\n  }\n\n  const SLOT = /LZPSLOT(\\d+)Q/gu;\n  function build(text, env) {\n    const ctx = context(env || {});\n    const { parts } = parse(text);\n    const made = [];\n    let source = '', skills = 0, stories = 0, blocksSeen = 0;\n    for (const part of parts) {\n      if (part.type === 'text') { source += part.text; continue; }\n      const floor = env && env.floor != null ? env.floor : '';\n      const el = part.type === 'story' ? storyCard(part.fields, ctx, `${floor}:st${stories++}`)\n        : part.type === 'scene' ? sceneLine(part, ctx)\n        : part.type === 'skill' ? skillCard(part, ctx, `${floor}:${skills++}:${part.who}:${part.name}`)\n        : part.type === 'block' ? blockEl(part, env, `${floor}:b${blocksSeen++}:${part.tag}`)\n        : part.type === 'voice' ? voiceCard(part, ctx)\n        : sayRow(part, ctx);\n      source += `\\n\\nLZPSLOT${made.length}Q\\n\\n`;\n      made.push(el);\n    }\n    const holder = document.createElement('div');\n    if (source.trim()) holder.innerHTML = env && env.format ? env.format(source) : '';\n    const placed = new Set();\n    const take = (i) => { const el = made[+i]; if (!el || placed.has(el)) return null; placed.add(el); return el; };\n    const SLOT_SKIP = 'code, pre, textarea, script, style';\n    const walker = document.createTreeWalker(holder, 4), hits = [];\n    for (let node = walker.nextNode(); node; node = walker.nextNode()) if (node.nodeValue.includes('LZPSLOT') && !(node.parentElement && node.parentElement.closest(SLOT_SKIP))) hits.push(node);\n    for (const node of hits) {\n      const tokens = [...node.nodeValue.matchAll(SLOT)], parent = node.parentElement;\n      if (tokens.length === 1 && parent && parent !== holder && parent.textContent.trim() === tokens[0][0]) { const el = take(tokens[0][1]); if (el) parent.replaceWith(el); else parent.remove(); continue; }\n      const out = [];\n      let cursor = 0;\n      for (const tk of tokens) { out.push(node.nodeValue.slice(cursor, tk.index)); const el = take(tk[1]); if (el) out.push(el); cursor = tk.index + tk[0].length; }\n      out.push(node.nodeValue.slice(cursor));\n      node.replaceWith(...out.filter((p) => p !== ''));\n    }\n    if (placed.size < made.length && env && env.format) {\n      holder.replaceChildren();\n      let i = 0;\n      for (const part of parts) {\n        if (part.type !== 'text') { holder.append(made[i++]); continue; }\n        if (!part.text.trim()) continue;\n        const box = document.createElement('div');\n        box.innerHTML = env.format(part.text);\n        holder.append(...box.childNodes);\n      }\n    }\n    for (const el of made) if (!holder.contains(el)) holder.append(el);\n    decorateNames(holder, ctx);\n    markLeadParagraphs(holder);\n    if (env && env.streaming) {\n      const last = holder.lastElementChild;\n      if (last && last.tagName === 'P' && !last.classList.contains('lzp') && !last.querySelector('.lzp-caret')) {\n        last.append(h('i', { class: 'lzp-caret', 'aria-hidden': 'true' }));\n      }\n    }\n    return [...holder.childNodes];\n  }\n\n  /* ═══════════════ 7. 画卷背景装饰与右上角 Aa 控制浮层（仅保留书卷无框 8 项控件） ═══════════════ */\n  let ornUid = 0;\n  function createOrnaments() {\n    const gid = 'lzp-pg-' + (++ornUid);\n    const ivoryAstro = (cls) => sv('svg', { class: cls, viewBox: '0 0 160 160', 'aria-hidden': 'true' },\n      sv('g', { fill: 'none', stroke: '#B89352', 'stroke-width': .9 },\n        sv('circle', { cx: 80, cy: 80, r: 66 }), sv('circle', { cx: 80, cy: 80, r: 52, 'stroke-dasharray': '2 4' }),\n        sv('circle', { cx: 80, cy: 80, r: 34 }),\n        sv('line', { x1: 80, y1: 6, x2: 80, y2: 154, opacity: .6 }),\n        sv('line', { x1: 6, y1: 80, x2: 154, y2: 80, opacity: .6 }),\n        sv('path', { d: 'M80 28 L85 75 L132 80 L85 85 L80 132 L75 85 L28 80 L75 75 Z', fill: 'rgba(184,147,82,.10)' })));\n    const seal = sv('svg', { class: 'lzp-orn-seal', viewBox: '0 0 36 36', 'aria-hidden': 'true' },\n      sv('rect', { x: 2, y: 2, width: 32, height: 32, rx: 3, fill: 'none', stroke: '#B8473C', 'stroke-width': 1.8 }),\n      sv('text', { x: 18, y: 23, 'text-anchor': 'middle', fill: '#B8473C', 'font-size': 15, 'font-family': 'Noto Serif SC, serif', 'font-weight': 700, text: '卷' }));\n    const p1 = sv('svg', { class: 'lzp-orn-p1', viewBox: '0 0 300 220', 'aria-hidden': 'true' },\n      sv('defs', null,\n        sv('linearGradient', { id: gid, x1: 0, y1: 0, x2: 1, y2: 1 },\n          sv('stop', { offset: '0%', 'stop-color': '#5EC8FF', 'stop-opacity': '.34' }),\n          sv('stop', { offset: '50%', 'stop-color': '#A682FF', 'stop-opacity': '.14' }),\n          sv('stop', { offset: '100%', 'stop-color': '#F278A8', 'stop-opacity': '.04' }))),\n      sv('polygon', { points: '120,0 300,0 240,128', fill: `url(#${gid})`, stroke: 'rgba(150,210,255,.26)', 'stroke-width': .8 }),\n      sv('polygon', { points: '220,30 300,90 265,215 170,130', fill: 'rgba(166,130,255,.07)', stroke: 'rgba(242,120,168,.24)', 'stroke-width': .8 }),\n      sv('polygon', { points: '250,0 300,0 300,82', fill: 'rgba(95,228,196,.12)', stroke: 'rgba(255,255,255,.2)', 'stroke-width': .6 }));\n    const p2 = sv('svg', { class: 'lzp-orn-p2', viewBox: '0 0 240 190', 'aria-hidden': 'true' },\n      sv('polygon', { points: '240,30 240,190 90,190 165,98', fill: 'rgba(94,200,255,.07)', stroke: 'rgba(140,210,255,.22)', 'stroke-width': .8 }),\n      sv('polygon', { points: '140,190 240,118 240,190', fill: 'rgba(242,198,109,.06)', stroke: 'rgba(242,198,109,.2)', 'stroke-width': .7 }));\n    const p3 = sv('svg', { class: 'lzp-orn-p3', viewBox: '0 0 110 160', 'aria-hidden': 'true' },\n      sv('polygon', { points: '0,16 74,78 0,144', fill: 'rgba(166,130,255,.06)', stroke: 'rgba(166,130,255,.22)', 'stroke-width': .8 }));\n    return h('div', { class: 'lzp-orn', 'aria-hidden': 'true' },\n      h('div', { class: 'lzp-orn-ivory' }, ivoryAstro('lzp-orn-tr'), ivoryAstro('lzp-orn-bl'), seal),\n      h('div', { class: 'lzp-orn-prism' }, p1, p2, p3),\n      h('div', { class: 'lzp-orn-custom' }));\n  }\n\n  const OWNER_TOKEN = {};\n  let openKey = null;\n  function createPopover() {\n    const themeBtns = [\n      ['ivory', '象牙暖白', '#EFE5CE'],\n      ['minimal', '极简白', '#FFFFFF'],\n      ['prism', '光学棱镜', '#161E30'],\n      ...customProseThemes().map((t) => [t.id, t.name, t.swatch || (t.polarity === 'dark' ? '#161E30' : '#EFE5CE')]),\n    ].map(([k, lbl, sw]) => h('button', { type: 'button', 'data-lzp-act': 'theme', 'data-k': k, title: lbl }, h('i', { class: 'lzp-cp-sw', style: { background: sw } }), lbl));\n\n    const bgBtns = [\n      ['card', '画卷背景'],\n      ['native', '原生背景'],\n    ].map(([k, lbl]) => h('button', { type: 'button', 'data-lzp-act': 'bg', 'data-bg': k }, lbl));\n\n    const fsLabel = h('b', { 'data-lzp-fs-lbl': '1', text: '15px' });\n    const fsSlider = h('input', { type: 'range', 'data-lzp-act': 'fs-range', min: '13', max: '20', step: '1', value: '15', 'aria-label': '正文字号' });\n    const fsMinus = h('button', { type: 'button', 'data-lzp-act': 'fs-dec', 'aria-label': '减小字号' }, 'A-');\n    const fsPlus = h('button', { type: 'button', 'data-lzp-act': 'fs-inc', 'aria-label': '增大字号' }, 'A+');\n\n    const avLabel = h('b', { 'data-lzp-av-lbl': '1', text: '64px' });\n    const avSlider = h('input', { type: 'range', 'data-lzp-act': 'av-range', min: '40', max: '96', step: '2', value: '64', 'aria-label': '正文头像大小' });\n    const avMinus = h('button', { type: 'button', 'data-lzp-act': 'av-dec', 'aria-label': '缩小头像' }, '−');\n    const avPlus = h('button', { type: 'button', 'data-lzp-act': 'av-inc', 'aria-label': '放大头像' }, '+');\n\n    const fontBtns = [\n      ['serif', '宋体'],\n      ['sans', '黑体'],\n      ['kai', '楷体'],\n    ].map(([k, lbl]) => h('button', { type: 'button', 'data-lzp-act': 'font', 'data-k': k }, lbl));\n\n    const motionBtns = [\n      ['full', '完整'],\n      ['reduced', '减弱'],\n      ['off', '关闭'],\n    ].map(([k, lbl]) => h('button', { type: 'button', 'data-lzp-act': 'motion', 'data-k': k }, lbl));\n\n    const quoteBtns = [\n      ['single', '单引号'],\n      ['double', '双引号'],\n      ['off', '关闭'],\n    ].map(([k, lbl]) => h('button', { type: 'button', 'data-lzp-act': 'quote', 'data-k': k }, lbl));\n\n    const heroBtns = [\n      ['left', '主角居左'],\n      ['right', '主角居右'],\n    ].map(([k, lbl]) => h('button', { type: 'button', 'data-lzp-act': 'hero-align', 'data-k': k }, lbl));\n\n    return h('div', { class: 'lzp-ctrl-pop', role: 'dialog', 'aria-label': '正文画卷设置' },\n      h('div', { class: 'lzp-cp-row' }, h('div', { class: 'lzp-cp-hd' }, h('span', { text: '正文主题' })), h('div', { class: 'lzp-cp-seg' }, themeBtns)),\n      h('div', { class: 'lzp-cp-row' }, h('div', { class: 'lzp-cp-hd' }, h('span', { text: '正文背景' })), h('div', { class: 'lzp-cp-seg lzp-cp-seg--2' }, bgBtns)),\n      h('div', { class: 'lzp-cp-row' }, h('div', { class: 'lzp-cp-hd' }, h('span', { text: '阅读字号' }), fsLabel), h('div', { class: 'lzp-cp-size' }, fsMinus, fsSlider, fsPlus)),\n      h('div', { class: 'lzp-cp-row' }, h('div', { class: 'lzp-cp-hd' }, h('span', { text: '头像大小' }), avLabel), h('div', { class: 'lzp-cp-size' }, avMinus, avSlider, avPlus)),\n      h('div', { class: 'lzp-cp-row' }, h('div', { class: 'lzp-cp-hd' }, h('span', { text: '对白引号' })), h('div', { class: 'lzp-cp-seg' }, quoteBtns)),\n      h('div', { class: 'lzp-cp-row' }, h('div', { class: 'lzp-cp-hd' }, h('span', { text: '对白方向' })), h('div', { class: 'lzp-cp-seg lzp-cp-seg--2' }, heroBtns)),\n      h('div', { class: 'lzp-cp-row' }, h('div', { class: 'lzp-cp-hd' }, h('span', { text: '字体样式' })), h('div', { class: 'lzp-cp-seg' }, fontBtns)),\n      h('div', { class: 'lzp-cp-row' }, h('div', { class: 'lzp-cp-hd' }, h('span', { text: '微动效' })), h('div', { class: 'lzp-cp-seg' }, motionBtns)));\n  }\n  function closeAllPopovers(except) {\n    if (!except) openKey = null;\n    if (typeof document === 'undefined') return;\n    for (const c of document.querySelectorAll('.lzp-ctrl.open')) {\n      if (c === except) continue;\n      c.classList.remove('open');\n      const b = c.querySelector('.lzp-ctrl-btn');\n      if (b) b.setAttribute('aria-expanded', 'false');\n      const pop = c.querySelector(':scope > .lzp-ctrl-pop');\n      if (pop) pop.remove();\n      const box = c.closest('[data-lzp-theme]');\n      if (box && box !== document.documentElement) delete box.dataset.lzpOpen;\n    }\n  }\n  function openToolbar(wrap, prefs) {\n    if (!wrap) return;\n    closeAllPopovers(wrap);\n    if (!wrap.querySelector(':scope > .lzp-ctrl-pop')) wrap.append(createPopover());\n    wrap.classList.add('open');\n    const b = wrap.querySelector('.lzp-ctrl-btn');\n    if (b) b.setAttribute('aria-expanded', 'true');\n    const box = wrap.closest('[data-lzp-theme]');\n    if (box && box !== document.documentElement) box.dataset.lzpOpen = '1';\n    openKey = box && box.dataset ? box.dataset.lzpKey || null : null;\n    syncToolbarDom(wrap, prefs || getPrefs());\n  }\n  function bindDocEvents() {\n    if (typeof document === 'undefined' || !document || typeof document.addEventListener !== 'function' || typeof window === 'undefined' || !window) return;\n    if (window.__LZ_PROSE_CLOSE__) {\n      if (window.__LZ_PROSE_CLOSE__.owner === OWNER_TOKEN) return;\n      try { if (typeof window.__LZ_PROSE_CLOSE__.off === 'function') window.__LZ_PROSE_CLOSE__.off(); } catch (_) { /* ignore */ }\n    }\n    const targetEl = (e) => (e && e.target ? (e.target.nodeType === 1 ? e.target : e.target.parentElement) : null);\n    const onClick = (e) => {\n      const t = targetEl(e);\n      if (!t || !t.closest) { closeAllPopovers(null); return; }\n      const toggleBtn = t.closest('.lzp-ctrl-btn');\n      if (toggleBtn) {\n        const wrap = toggleBtn.closest('.lzp-ctrl');\n        if (!wrap) return;\n        e.preventDefault();\n        e.stopPropagation();\n        if (wrap.classList.contains('open')) closeAllPopovers(null);\n        else openToolbar(wrap, getPrefs());\n        return;\n      }\n      const actBtn = t.closest('.lzp-ctrl-pop button[data-lzp-act]');\n      if (actBtn) {\n        e.preventDefault();\n        e.stopPropagation();\n        const act = actBtn.dataset.lzpAct;\n        if (act === 'theme' && actBtn.dataset.k) setPrefs({ theme: actBtn.dataset.k });\n        else if (act === 'bg') setPrefs({ nativeBg: actBtn.dataset.bg === 'native' });\n        else if (act === 'font' && actBtn.dataset.k) setPrefs({ font: actBtn.dataset.k });\n        else if (act === 'motion' && actBtn.dataset.k) setPrefs({ motion: actBtn.dataset.k });\n        else if (act === 'quote' && actBtn.dataset.k) setPrefs({ quote: actBtn.dataset.k });\n        else if (act === 'hero-align' && actBtn.dataset.k) setPrefs({ heroAlign: actBtn.dataset.k });\n        else if (act === 'fs-dec') setPrefs({ fontSize: getPrefs().fontSize - 1 });\n        else if (act === 'fs-inc') setPrefs({ fontSize: getPrefs().fontSize + 1 });\n        else if (act === 'av-dec') setPrefs({ avatarSize: getPrefs().avatarSize - 4 });\n        else if (act === 'av-inc') setPrefs({ avatarSize: getPrefs().avatarSize + 4 });\n        return;\n      }\n      if (t.closest('.lzp-ctrl')) return;\n      closeAllPopovers(null);\n    };\n    const onRange = (e) => {\n      const t = targetEl(e);\n      if (!t || !t.matches) return;\n      if (t.matches('.lzp-ctrl-pop input[data-lzp-act=\"fs-range\"]')) setPrefs({ fontSize: Number(t.value) });\n      else if (t.matches('.lzp-ctrl-pop input[data-lzp-act=\"av-range\"]')) setPrefs({ avatarSize: Number(t.value) });\n    };\n    const onKey = (e) => { if (e.key === 'Escape') closeAllPopovers(null); };\n    const onThemeReg = () => {\n      closeAllPopovers(null);\n      syncAllControls(getPrefs());\n    };\n    document.addEventListener('click', onClick, true);\n    document.addEventListener('input', onRange, true);\n    document.addEventListener('change', onRange, true);\n    document.addEventListener('keydown', onKey);\n    if (typeof window.addEventListener === 'function') window.addEventListener('lz-theme-registry-changed', onThemeReg);\n    window.__LZ_PROSE_CLOSE__ = {\n      owner: OWNER_TOKEN,\n      off() {\n        document.removeEventListener('click', onClick, true);\n        document.removeEventListener('input', onRange, true);\n        document.removeEventListener('change', onRange, true);\n        document.removeEventListener('keydown', onKey);\n        if (typeof window.removeEventListener === 'function') window.removeEventListener('lz-theme-registry-changed', onThemeReg);\n        if (window.__LZ_PROSE_CLOSE__ && window.__LZ_PROSE_CLOSE__.owner === OWNER_TOKEN) delete window.__LZ_PROSE_CLOSE__;\n      },\n    };\n  }\n  bindDocEvents();\n\n  function createToolbar() {\n    bindDocEvents();\n    return h('div', { class: 'lzp-ctrl' },\n      h('button', {\n        type: 'button', class: 'lzp-ctrl-btn', 'data-lzp-act': 'toggle', 'aria-haspopup': 'dialog', 'aria-expanded': 'false',\n        title: '正文外观设置（主题 · 背景 · 字号 · 头像 · 引号 · 方向 · 字体 · 动效）',\n      }, h('i', { class: 'lzp-ctrl-dot', 'aria-hidden': 'true' }), 'Aa'));\n  }\n\n  function look(el, o) {\n    if (!el) return;\n    if (!o) {\n      delete el.dataset.lzpTheme; delete el.dataset.lzpPolarity; delete el.dataset.lzpMotion; delete el.dataset.lzpSurface; delete el.dataset.lzpHost; delete el.dataset.lzpFont; delete el.dataset.lzpBg; delete el.dataset.lzpOpen; delete el.dataset.lzpQuote; delete el.dataset.lzpHero;\n      el.style.removeProperty('--lzp-fs');\n      el.style.removeProperty('--lzp-av');\n      const orn = el.querySelector(':scope > .lzp-orn'); if (orn) orn.remove();\n      const ctrl = el.querySelector(':scope > .lzp-ctrl'); if (ctrl) ctrl.remove();\n      return;\n    }\n    if (el.classList && el.classList.contains('lz-raw-fallback')) el.classList.remove('lz-raw-fallback');\n    const p = normPrefs(Object.assign(getPrefs(), o));\n    const pol = proseThemePolarity(p.theme);\n    const hostSurf = (o.hostSurface === 'dark' || o.hostSurface === 'light') ? o.hostSurface : detectNativeSurface();\n    const surf = p.nativeBg\n      ? ((o.surface === 'dark' || o.surface === 'light') ? o.surface : hostSurf)\n      : pol;\n    if (el.dataset.lzpTheme !== p.theme) el.dataset.lzpTheme = p.theme;\n    if (el.dataset.lzpPolarity !== pol) el.dataset.lzpPolarity = pol;\n    if (el.dataset.lzpFont !== p.font) el.dataset.lzpFont = p.font;\n    if (el.dataset.lzpMotion !== p.motion) el.dataset.lzpMotion = p.motion;\n    if (el.dataset.lzpQuote !== p.quote) el.dataset.lzpQuote = p.quote;\n    if (el.dataset.lzpHero !== p.heroAlign) el.dataset.lzpHero = p.heroAlign;\n    if (el.dataset.lzpSurface !== surf) el.dataset.lzpSurface = surf;\n    if (el.dataset.lzpHost !== hostSurf) el.dataset.lzpHost = hostSurf;\n    if (p.nativeBg) { if (el.dataset.lzpBg !== 'native') el.dataset.lzpBg = 'native'; }\n    else if (el.dataset.lzpBg != null) delete el.dataset.lzpBg;\n    const fsVal = p.fontSize + 'px', avVal = p.avatarSize + 'px';\n    if (el.style.getPropertyValue('--lzp-fs') !== fsVal) el.style.setProperty('--lzp-fs', fsVal);\n    if (el.style.getPropertyValue('--lzp-av') !== avVal) el.style.setProperty('--lzp-av', avVal);\n    if (typeof document !== 'undefined') {\n      if (document.documentElement.dataset.lzpRoot !== p.theme) document.documentElement.dataset.lzpRoot = p.theme;\n      if (document.documentElement.dataset.lzpHost !== hostSurf) document.documentElement.dataset.lzpHost = hostSurf;\n      if (p.nativeBg) { if (document.documentElement.dataset.lzpBg !== 'native') document.documentElement.dataset.lzpBg = 'native'; }\n      else if (document.documentElement.dataset.lzpBg != null) delete document.documentElement.dataset.lzpBg;\n      if (!el.querySelector(':scope > .lzp-orn')) el.prepend(createOrnaments());\n      const customOrn = proseThemeDef(p.theme)?.ornamentSvg || '';\n      const cOrn = el.querySelector(':scope > .lzp-orn > .lzp-orn-custom');\n      if (cOrn && cOrn.__lzSvg !== customOrn) { cOrn.__lzSvg = customOrn; cOrn.innerHTML = customOrn; }\n      let ctrl = el.querySelector(':scope > .lzp-ctrl');\n      if (!ctrl) {\n        ctrl = createToolbar();\n        el.append(ctrl);\n        if (openKey && el.dataset.lzpKey === openKey) openToolbar(ctrl, p);\n      } else if (ctrl.classList.contains('open')) syncToolbarDom(ctrl, p);\n    }\n  }\n  const themeOf = () => getPrefs().theme;\n  function detach() {\n    if (typeof window !== 'undefined' && window.__LZ_PROSE_CLOSE__ && typeof window.__LZ_PROSE_CLOSE__.off === 'function') {\n      window.__LZ_PROSE_CLOSE__.off();\n    }\n    openKey = null;\n  }\n\n  const pureExports = {\n    parse, nameGlyphs, cnNumber, storyFields, storyDate, skillKind, resolveSkill,\n    context, normPrefs, tierBySpell, rimByProfile, parseSaidTier,\n  };\n  Object.defineProperty(pureExports, 'SPELL_BOOK', { enumerable: true, get: getSpellBook });\n  Object.defineProperty(pureExports, 'SKIN_GROUPS', { enumerable: true, get: getSkinGroups });\n\n  window.LZProse = {\n    build, has, look, getPrefs, setPrefs, detach, THEMES, themeOf,\n    polarityOf: proseThemePolarity,\n    registerTheme: (def, opts) => themeReg()?.registerProse(def, opts),\n    unregisterTheme: (id, opts) => themeReg()?.unregister('prose', id, opts),\n    listThemes: () => [\n      ['ivory', '象牙暖白'],\n      ['minimal', '极简白'],\n      ['prism', '光学棱镜'],\n      ...customProseThemes().map((t) => [t.id, t.name, t]),\n    ],\n    pure: pureExports,\n  };\n})();";
const LZ_ACTS = [["0","哀悼之翼",["交易","实验（一）","实验（二）","战斗","逃亡","血战","银翼","勇气","对决"]],["0","冰海王座",["楔子","钦差大臣","末代皇孙","零号","誓言","燃烧的圣诞夜","王的裁决","新约"]],["1","卷1·卡塞尔之门",["剑道与立春招生","入学抉择与卡塞尔之门","异国专列与三个箱子","体测纪录与3E灵视","档案失踪与安铂馆宴会","宫本一心与十番打","居合对决与演习课","战争实践课与医院卧底","血脸杀手与海伦娜真相","刹那初现与ACE下午茶"]],["2","卷2·东行磨刀",["东行启程与暴血理论","新宿车队与三人小队","四谷之澜与青坊组逼供","歌舞伎町与富士赛道","极乐馆对峙与狸猫换太子","大阪赌场与王将初现","笼中鸟、御令与诈位落幕","软禁悬红与金字塔狙击","paco、绘梨衣与铃木袭击","潜入源氏重工与噬罪者","酒德麻衣与疾风三月斩","高一班旧地与时间零复合领域","曼蒂与审判寿喜烧协议","返校扛把子与瓦特阿尔海姆","铁人四项与暴风雨夜苏醒"]],["3","卷3·雨落狂流与流金之夜",["雨落狂流之暗与楚子航","归乡抢车与000号高架路觐见","福园酒楼聚餐与楚天骄往事","滨海追查与必然巧合","王牌狗仔、邵公子与品酒会","绑架师姐与时间零旧案","安全屋与命运的守望者","流金之夜与菊一文字则宗","水蛭、欧米茄小队与御令揭幕","逆君之臣、老板与校董会起航","学院战场狙击与牙小队三方会谈","屠龙战役、狮心会与灵视","叶列娜往事、末代公主与混血君主"]],["4","卷4·卡梅尔小镇与永固化风暴",["继任仪式、生日与惊悚事发","卡梅尔小镇转校生与审讯室","密谈歧路与言灵蛇","林年与林弦的凶杀游戏","暴雨神道与1984复生之赌","最后一战、效忠与皇帝迷宫","终身监禁、四个月回廊与高危言灵","洛朗家族指控与危险血统觐见","复苏征兆、禁闭室暴动与出逃","博物馆圣婴与布鲁克林地下赛车","布鲁克林潮热、凤头百灵与全城封锁","交接接机与向冷酷兄长背叛","卡通城追击与正义刀术决战","白石隆浩大逃亡与龙马熏之皇","将棋祝酒与潜水集体灵视"]],["5","卷5·弃族之瞳与明珠塔",["路明非高中与志愿面包梦蝶","Scanner Sweep觉醒与编外小组","面包重水、塔班雇主与心理辅导","窃听器做局与明珠塔异变","死侍军团、Ⅲ型产品与肉搏乱战","魔鬼天使、皇帝庇护与禁忌之匙","特别汇报复盘与维乐娃面试","考官交锋、别墅训练与退路","远梦赴美与伊利诺伊入学辅导","三人寝室、那一千年完了与抢亲","路明非争夺战、零与老唐EVA","3E考试灵视尼伯龙根与游戏"]],["6","卷6·青铜城、入侵夜与白帝城",["三峡迫降、正统姐妹与历史正文","门与钥匙、蛙人袭杀与龙侍斩龙","第二次契约、黄铜球与底线终局","李获月现身与十年旧事（上中下尾）","永生之茧、灵魂探戈与入侵前夜","安铂馆停电、阳雷磁化与楚子航君焰","控制室之变、林弦蜕变与蝴蝶起源","花开觐见、康斯坦丁与龙王狙击战","第二套屠龙计划、契约交换与登基黄昏","战后传唤、青铜计划与最强组合","罗纳德·唐、剑仙与夔门飓风汇合","诡异启程、魂灵与白帝城下潜试炼","罪与罚反叛、龙王酒席与剜心八岐","跟进下潜入渊、尸变刽子手与绝境","老唐诺顿、龙骨十字与生离死聚","Noglues医生、青铜炼狱与BBQ下午茶","蝉鸣第六人、公投出局与医生"]],["7","卷7·芝加哥风云与校长弹劾",["衣锦还乡、北旗公馆与文学部","绕城高速血迹与心理治疗答案","炎魔刀坦白局与奥丁云流","神言伏击与炎魔决战","夏日炎炎、屠夫与同学少年","新视野构筑与雷蒙德意外","五觉律禁对决与路专员敌友","雷暴一刀火葬、土龙与火车南站天堑","Utero计划、换血疗法与胶片早餐","基地入侵、骑士林弦屠龙与失控远去","暴风雪日1991、克格勃与强盗兄妹","一路向西、王车易位与谈判破裂","试炼苏醒与神之子实验日记","十二作福音灵构、相繇与七天之花果","民风淳朴芝加哥、风王之瞳与夏弥","程霜繁、沙滩排球与孤儿院风云","世界树端倪与Anthem号邮轮启航","筹码漩涡、摩天轮与德州All in","第五层验牌、冤家牌与集装箱对峙","身份置换真相与路明非月蚀战邵南音","林年时间零、UII八人编制与孤儿院往事","英灵殿校长弹劾、审判列车与水族馆","渊墟契约、三英战蛇精与阁楼密谈","调查团、诺顿炼金课与间谍活动","斗兽场遇袭、斯纳特莫之剑与地铁铃声","复盘漏洞、红墙倒计时与变革融合","终焉后的终焉、投影理论与听证前夜","听证会激辩、皇帝御驾亲征与最后证人","夜间茶话会、龙吟剑匣与新七宗罪"]],["8","卷8·北京地铁尼伯龙根与螺旋的血恨",["赴京小赌注、空中灾难与灰质物","玉漏迫降、不动如山与灵针","正统如意宴、说话艺术与地铁线索","宣武门地铁猎杀、手链与重逢","鉴碧亭药方、蓝色港湾与大杂院画眉","蔹蔓宗族、下一代月与挟圣令侯","内鬼视频、九重鬼域与苹果园幽灵列车","九州七星、如意八卦洪炉与狙杀","13号线血之哀与真正阴谋汇合","兰斯洛特VS皇帝与死亡讯息","分道密话、鬼市情报与超级混血种之匙","宿命与牧月（一至终）","月黑风高、血天使黑炎十字与惊变之夜","李月弦获月与一更至四更天","黎明漩涡、背叛幻象与送棺人","纸人之谜、人力板车与肉猪林油锅烹","寻猎龙雀刀与谁想成为屠龙勇士问答","命运纺线、幸运A与前目的地","安全屋河图、前任文化与青春恰自来","查无此人：没有林年的世界（一至十二）","千丝红线、太古权现河图洛书与赵筎笙VS皇帝","灵柩九针、夜话虚实与莅位","李嘉图、二代恐虐与盗窃权柄囚禁","众生视角：楚子航、曼蒂、路明非、绘梨衣与赫尔佐格","推测风暴、零与关底BOSS","甘露之殇、挑战者路明非、阳雷与青铜黑棺","白骨之路与螺旋的血恨（李获月决战司马栩栩）","拔除龙心、代理人战争与最后问答道别","华灯初上、夏弥现身耶梦加得与终点站","Born a stranger、兄弟阋墙与撤销","降生魔鬼、倾落皇冠、Checkmate与生路","皇帝当面、王权枪响与龙渊钥匙","古龙脱离、残月新月与黎明胜利者"]],["9","卷9·马尔代夫与亚特兰提斯试验岛",["丢文件、幼发拉底楼与惊天魔盗团","马尔代夫七天六夜、坦白局与末日预言","维特尔斯巴赫、扫黄插曲与墓志铭","Atlantis、皇帝代价与曼蒂做局","马代分部、登岛古龙与老同事偶遇","奇怪三方会谈、T-800上强度与重赛","绝对爆发力、人工泻湖与刹那芳华","残次品、安娜交易与亚特兰提斯芙洛拉","自由意志、海底拾月与龙血水蛭","连锁反应、蕾娜塔启航与沉没货船","应许之地、夺船暴风雨与登岛","侏罗纪黄金海岸、永恒之王与海上芭蕾","多方登陆实验岛与太古权现初揭","骇龙鲸、神霄发波与居家形态山脉","骸骨之路阶下囚、血祭驮天与神选之族","古龙血祭、后手控场与黄金书库宝藏","熔瞳换心仪式、福音对福音与血统坍缩狩龙王","大崩溃、鲸落、wonderpus审判与救援","篝火晚会、白色噩梦与渊源始因1945","返航港口、查岗分赃与第三种选择"]],["10","卷10·日本时局、暗杀风暴与台场战役",["战鼓之心、苏晓樯与落地日本","迎宾地狱、歌舞伎町兴师问罪与未来情报","上杉家主、极乐水与构筑审判疑云","涩谷金粉天堂、烤肉调停与干女儿","图穷匕见、奶妈组窥探与溜家计划","六本木VIC、樱井小暮新猛鬼众与审判本质","绘梨衣去留、洲际导弹突袭与捕兽夹","酒吞复合领域、落雷与我即是皇帝","本家劫道、蒙面狂徒漂移与上杉越拉面","三个地址、庭院合作与赤汤疗养院","暗杀名单、八岐大蛇与吉田咲袭击","骨瓷之女、福音骨权王座与血裔力之眼","龙血斗蛐蛐、御灵前与另一个八岐","雨夜噩梦家长训话与曼蒂的十字路口","新rockza秀场：曼蒂VS三岛由乃（一至九）","战前会议、面壁者恺撒与肃清内乱","阶梯原罪、约见惊变与改新","兄弟拷打、自闭黑道公主与暴风雨前宁静","台场战役（一至八）","葛西杀局暴露、梆子本家之变与火力祈福","真正援军、林年高空龙王狩、常态半融合与诺顿顶号","君焰伴生、地下工厂血缘与神葬所谢罪","ICU诺顿再授课、洗血抽骨与太古权现会议"]],["11","卷11·岩流、海洋之王与东京事变",["代理会长、岩流研究所下潜与九道福音超级龙王狩","炎拳论文、隐神秘辛与犯人回现场","红色沙漠小黑屋、须弥座受肉与三面间谍","巨塔列宁号、海洋与水之王与北美家族雷殛","圣殿骑士、祭祀场与太古权现亚伊尔圣化仪式","作弊对作弊、熔炉之心与烛龙三阶段","薇得布莱因之火、斧王互砍与太古权现对决","鲸跃皇纪闻、八岐极意蛇蜕与鲸歌","归墟前兆、亚伊尔王座与东京事变爆发","土屋凑斗、两个月封锁与非标准型言灵","反叛前序、崩溃的大义、真相与东京落雷","登山牙狩坏、故人来与试金石","狙击直觉、空投福利与白雾冰花"]],["12","卷12·东京围城、高天原净土与王从天降",["前进新宿、芬格尔与被围剿的秘党","穿越涩谷、高天原巢穴与牛郎出道","BOSS直聘、Sakura前辈与出道宣言","谈判12人名单、玛特维娅与世界第一公主殿下","代理人战争、新宿之王与高天原最强宣言","合格受术者、三番御定加权积分与中大奖","密钥、天谴计划七灾威慑与朝暮之起主厅","第一番试炼生放送与上清川五大诡谈","侧写公开、三角定位与枪鸣孤身一人","拦路虎、死人复生、斩鬼人与进攻准备","小林健一、后门程序技术言灵与孤独冰原","不限人数群英荟萃、一骑讨与白衣浪客lyaan","打爆猎龙、温驯权能与叛徒黑哨","打沉日本、象龟与高天原入侵剧本","恶鬼出笼驰援、君焰青花与电子幽灵AI交锋","血战源稚生解法、程霜繁警告与Anna人造之神","千军万马王从天降、提丰失控与高天原谢幕仪式","苏曼夜谈、撒哈拉之眼与全视之眼Hamal","弗拉梅尔现身、白鳞伤势与高天原套房修罗场"]]];
const LZ_ALIASES = {"路明非":["路明非"],"李嘉图·M·路":["路明非"],"李嘉图":["路明非"],"夕阳的刻痕":["路明非"],"S级新生":["路明非"],"零号病人":["路明非"],"楚子航":["楚子航"],"杀胚":["楚子航"],"楚师兄":["楚子航"],"戴奥丁面具的骑士":["楚子航"],"少年楚子航":["楚子航"],"奥丁烙印操控下的楚子航":["楚子航"],"恺撒·加图索":["恺撒·加图索"],"恺撒":["恺撒·加图索"],"凯撒":["恺撒·加图索"],"陈墨瞳":["陈墨瞳"],"诺诺":["陈墨瞳"],"红发巫女":["陈墨瞳"],"幼年诺诺":["陈墨瞳"],"芬格尔·冯·弗林斯":["芬格尔·冯·弗林斯"],"芬格尔":["芬格尔·冯·弗林斯"],"废柴师兄":["芬格尔·冯·弗林斯"],"肯德基先生":["芬格尔·冯·弗林斯"],"青铜面具":["芬格尔·冯·弗林斯"],"炎之龙斩者":["芬格尔·冯·弗林斯"],"离线芬格尔":["芬格尔·冯·弗林斯"],"路鸣泽":["路鸣泽"],"路鸣泽（魔鬼）":["路鸣泽"],"小魔鬼":["路鸣泽"],"零号":["路鸣泽"],"黑西装瓷娃娃男孩":["路鸣泽"],"源稚生":["源稚生"],"天照命":["源稚生"],"源家大家长":["源稚生"],"希尔伯特·让·昂热":["希尔伯特·让·昂热"],"昂热":["希尔伯特·让·昂热"],"校长":["希尔伯特·让·昂热"],"昂热校长":["希尔伯特·让·昂热"],"酒德麻衣":["酒德麻衣"],"长腿妞":["酒德麻衣"],"麻衣":["酒德麻衣"],"老板麾下忍者":["酒德麻衣"],"三无少女":["酒德麻衣"],"鹭鸶":["酒德麻衣"],"零":["零"],"蕾娜塔":["零"],"Renata":["零"],"冰山女王":["零"],"镜瞳少女":["零"],"蕾娜塔/零":["零"],"苏恩曦":["苏恩曦"],"薯片妞":["苏恩曦"],"天演少女":["苏恩曦"],"买家“ENXI”":["苏恩曦"],"亚历山大·布宁":["亚历山大·布宁"],"年轻的亚历山大·布宁":["亚历山大·布宁"],"亚历山大·布宁本体":["亚历山大·布宁"],"亚历山大·布宁克隆体":["亚历山大·布宁"],"赫尔佐格":["赫尔佐格"],"邦达列夫":["赫尔佐格"],"橘政宗":["赫尔佐格"],"王将（本尊）":["赫尔佐格"],"白王赫尔佐格":["赫尔佐格"],"王将":["赫尔佐格"],"化名邦达列夫的神秘引路人":["赫尔佐格"],"冯·施耐德":["冯·施耐德"],"施耐德":["冯·施耐德"],"施耐德教授":["冯·施耐德"],"执行部部长":["冯·施耐德"],"乌鸦":["乌鸦"],"佐伯龙治":["乌鸦"],"诺玛":["诺玛"],"诺玛·劳恩斯":["诺玛"],"EVA":["诺玛"],"Eva":["诺玛"],"源稚女":["源稚女"],"风间琉璃":["源稚女"],"梦貘":["源稚女"],"须佐之男命":["源稚女"],"上杉绘梨衣":["上杉绘梨衣"],"绘梨衣":["上杉绘梨衣"],"红发巫女公主":["上杉绘梨衣"],"夏弥":["夏弥"],"耶梦加得":["夏弥"],"大地与山之王（妹）":["夏弥"],"耶梦加得/夏弥":["夏弥"],"矢吹樱":["矢吹樱"],"樱":["矢吹樱"],"曼施坦因":["曼施坦因"],"曼施坦因教授":["曼施坦因"],"风纪主任":["曼施坦因"],"萨沙·雷巴尔科":["萨沙·雷巴尔科"],"萨沙":["萨沙·雷巴尔科"],"奥丁":["奥丁"],"独眼神王":["奥丁"],"迈巴赫骑士":["奥丁"],"“奥丁”":["奥丁"],"弗拉梅尔":["弗拉梅尔"],"尼古拉斯·弗拉梅尔":["弗拉梅尔"],"佛拉梅尔":["弗拉梅尔"],"副校长":["弗拉梅尔"],"守夜人":["弗拉梅尔"],"守夜人弗拉梅尔":["弗拉梅尔"],"副校长弗拉梅尔":["弗拉梅尔"],"弗拉梅尔导师":["弗拉梅尔"],"帕西·加图索":["帕西·加图索"],"帕西":["帕西·加图索"],"秘书帕西":["帕西·加图索"],"古德里安":["古德里安"],"古德里安教授":["古德里安"],"陈雯雯":["陈雯雯"],"文学社社长":["陈雯雯"],"阿巴斯":["阿巴斯"],"阿巴斯·扎希尔":["阿巴斯"],"阿卜杜拉·阿巴斯":["阿巴斯"],"克里斯廷娜·卡巴耶娃":["克里斯廷娜·卡巴耶娃"],"克里斯廷娜":["克里斯廷娜·卡巴耶娃"],"克里斯廷娜血茧":["克里斯廷娜·卡巴耶娃"],"路麟城":["路麟城"],"路谷城":["路谷城"],"叔叔":["路谷城"],"奥金涅茨":["奥金涅茨"],"奥金涅茨备份体":["奥金涅茨"],"奥金涅茨蜕生体":["奥金涅茨"],"乔薇尼":["乔薇尼"],"苏茜":["苏茜"],"狮心会副会长":["苏茜"],"赵孟华":["赵孟华"],"赵公子":["赵孟华"],"兰斯洛特":["兰斯洛特"],"副会长":["兰斯洛特"],"守望者":["兰斯洛特"],"诺顿":["诺顿"],"老唐":["诺顿"],"罗纳德·唐":["诺顿"],"青铜与火之王（兄）":["诺顿"],"李熊":["诺顿"],"座头鲸":["座头鲸"],"贝奥武夫":["贝奥武夫"],"瑞吉蕾芙":["瑞吉蕾芙"],"柳淼淼":["柳淼淼"],"麦卡伦":["麦卡伦"],"夜叉":["夜叉"],"源氏重工巨汉":["夜叉"],"苏晓樯":["苏晓樯"],"苏小樯":["苏晓樯"],"苏晓嫱":["苏晓樯"],"小天女":["苏晓樯"],"弗罗斯特·加图索":["弗罗斯特·加图索"],"弗罗斯特":["弗罗斯特·加图索"],"庞贝代理":["弗罗斯特·加图索"],"苏小妍":["苏小妍"],"楚子航母亲":["苏小妍"],"维多利亚·斯诺顿":["维多利亚·斯诺顿"],"维多利亚":["维多利亚·斯诺顿"],"风魔小太郎":["风魔小太郎"],"上杉越":["上杉越"],"拉面师傅":["上杉越"],"老爹":["上杉越"],"前代影皇":["上杉越"],"伊莎贝尔":["伊莎贝尔"],"伊莎贝拉":["伊莎贝尔"],"文森特·冯·安德烈斯":["文森特·冯·安德烈斯"],"文森特":["文森特·冯·安德烈斯"],"婶婶":["婶婶"],"庞贝·加图索":["庞贝·加图索"],"庞贝":["庞贝·加图索"],"雪":["雪"],"宫本志雄":["宫本志雄"],"樱井七海":["樱井七海"],"邵一峰":["邵一峰"],"邵公子":["邵一峰"],"童年邵公子":["邵一峰"],"冈萨雷斯":["冈萨雷斯"],"图灵":["图灵"],"梅涅克·卡塞尔":["梅涅克·卡塞尔"],"梅涅克":["梅涅克·卡塞尔"],"初代狮心会长":["梅涅克·卡塞尔"],"犬山贺":["犬山贺"],"犬山家主":["犬山贺"],"初代日本分部长":["犬山贺"],"藤原信之介":["藤原信之介"],"路山彦":["路山彦"],"山彦老师":["路山彦"],"汉高":["汉高"],"菲德里斯·冯·汉高":["汉高"],"快手汉高":["汉高"],"楚天骄":["楚天骄"],"迈巴赫司机":["楚天骄"],"时间零专员":["楚天骄"],"楚天骄全息残影":["楚天骄"],"康斯坦丁":["康斯坦丁"],"青铜与火之王（弟）":["康斯坦丁"],"李雾月":["李雾月"],"嵬名雾月":["李雾月"],"西夏古尸少年":["李雾月"],"芬里厄":["芬里厄"],"大地与山之王（兄）":["芬里厄"],"海拉":["芬里厄"],"叶胜":["叶胜"],"叶胜师兄":["叶胜"],"奥列夫":["奥列夫"],"路鸣泽·堂弟":["路鸣泽·堂弟"],"路鸣泽（堂弟）":["路鸣泽·堂弟"],"麻生真":["麻生真"],"索尼娅":["索尼娅"],"龙马弦一郎":["龙马弦一郎"],"曼斯·龙德施泰特":["曼斯·龙德施泰特"],"曼斯":["曼斯·龙德施泰特"],"三峡端的曼斯":["曼斯·龙德施泰特"],"娜塔莎":["娜塔莎"],"老赫尔佐格博士":["老赫尔佐格博士"],"酒德亚纪":["酒德亚纪"],"亚纪":["酒德亚纪"],"藤原勘助":["藤原勘助"],"藤原堪助":["藤原勘助"],"伊丽莎白·洛朗":["伊丽莎白·洛朗"],"洛朗女爵":["伊丽莎白·洛朗"],"夏洛子爵":["夏洛子爵"],"富山雅史":["富山雅史"],"徐淼淼":["徐淼淼"],"杜登":["杜登"],"樱井小暮":["樱井小暮"],"甘贝特侯爵":["甘贝特侯爵"],"范德比尔特":["范德比尔特"],"初代星之玛利亚":["初代星之玛利亚"],"利维坦":["利维坦"],"唐森":["唐森"],"罗马里奥·唐森":["唐森"],"安娜":["安娜"],"木村浩":["木村浩"],"海狗爪子":["海狗爪子"],"瓦洛佳":["瓦洛佳"],"黑王尼德霍格":["黑王尼德霍格"],"尼德霍格":["黑王尼德霍格"],"黑王尼德霍格胚胎":["黑王尼德霍格"],"卡尔副部长":["卡尔副部长"],"卡尔":["卡尔副部长"],"塞尔玛":["塞尔玛"],"屠小娇":["屠小娇"],"巴布鲁":["巴布鲁"],"林凤隆":["林凤隆"],"弗里德里希·冯·隆":["林凤隆"],"张伯伦少校":["张伯伦少校"],"徐岩岩":["徐岩岩"],"樱井明":["樱井明"],"赫尔薇尔":["赫尔薇尔"],"阿尔法":["阿尔法"],"鬼":["鬼"],"万博倩":["万博倩"],"博倩":["万博倩"],"中岛早苗":["中岛早苗"],"公猪尼奥":["公猪尼奥"],"唐威":["唐威"],"奥尔露恩":["奥尔露恩"],"安东":["安东"],"安德鲁·加图索":["安德鲁·加图索"],"宫本泽":["宫本泽"],"小钱形平次":["小钱形平次"],"布莱尔·比特纳":["布莱尔·比特纳"],"帕西诺":["帕西诺"],"森隆子":["森隆子"],"烟灰":["烟灰"],"爱德华":["爱德华"],"白王":["白王"],"圣骸":["白王"],"绫小路熏":["绫小路熏"],"老林":["老林"],"舞王":["舞王"],"莫德勒":["莫德勒"],"辉夜姬":["辉夜姬"],"野田寿":["野田寿"],"长谷川义隆":["长谷川义隆"],"青木千夏":["青木千夏"],"马克西姆":["马克西姆"],"马耶克勋爵":["马耶克勋爵"],"陈墨瞳之父":["陈墨瞳之父"],"陈先生":["陈墨瞳之父"],"诺诺生父":["陈墨瞳之父"],"林年":["林年"],"玛特维":["林年"],"林年（S级）":["林年"],"林弦":["林弦"],"叶列娜":["叶列娜"],"罗曼诺夫·叶列娜":["叶列娜"],"金发女孩":["叶列娜"],"末代公主":["叶列娜"],"莉莉丝":["叶列娜"],"曼蒂·冈萨雷斯":["曼蒂·冈萨雷斯"],"曼蒂":["曼蒂·冈萨雷斯"],"Mandy":["曼蒂·冈萨雷斯"],"金丽人":["曼蒂·冈萨雷斯"],"李获月":["李获月"],"李月弦":["李获月"],"获月":["李获月"],"小月亮":["李获月"],"皇帝":["皇帝"],"司马栩栩":["司马栩栩"],"赵筎笙":["赵筎笙"],"程霜繁":["程霜繁"],"羽月莲":["羽月莲"],"邵南音":["邵南音"],"邵南琴":["邵南琴"],"paco":["paco"],"wonderpus":["wonderpus"],"宫本一心":["宫本一心"]};
/* 龙族楼层（酒馆助手脚本宿主适配层 · ADR 0008）
 * 构建楼层.cjs 在此段之前注入四个常量：
 *   PROSE_CSS    样稿/正文样稿.html 的 <style id="lzp-style"> 全文
 *   PROSE_CODE   样稿/正文样稿.html 的 <script id="lzp-prose"> 全文（注册 window.LZProse）
 *   LZ_ACTS      [[卷, 篇名, [幕名…]]…]，核对 131 幕进度用
 *   LZ_ALIASES   编译期 132 位角色别名索引（供认人与伪装防剧透遮罩使用）
 * 职责：
 * 1 AI 回复里的 <UpdateVariable> 块显示成可折叠“变量更新”卡片；流式未闭合时显示“变量更新中…”。
 * 2 正文区：严格仅认行首第 0 列单独成行的 <content>…</content>，交由 window.LZProse 渲染三主题书卷无框画卷、幕签、对白、转场、六类能力签与命数气运。
 * 3 发给 AI 之前：只裁剪最近 N 层以外的旧 <UpdateVariable> 块（默认 3 层）并清理 <StatusPlaceHolderImpl/>；2d10 发前投骰维持由 龙族ZOD 唯一执行，本层只读已落库的 stat_data.战斗.裁决 渲染只读交锋折叠卡。
 * 4 在每层 AI 回复末尾留快照徽章位 [data-lz-snap]，与 龙族状态栏 无缝对接；实时同步 localStorage['lz-dragon-raja-hud-v5'] 换肤与自定义裁剪头像。
 * 5 脚本按钮“排除渲染”：隐藏自定义起止标签包住的思维链等内容，自动清理 <thinking>/<think> 等预设标签（仅改显示，不改原文）。
 */
(function () {
  'use strict';
  const NAME = '龙族楼层';
  const GLOBAL = '__LZ_FLOOR__';
  const KEEP_KEY = '保留更新块层数';
  const DEFAULT_KEEP = 3;
  const OPEN = '<UpdateVariable>', CLOSE = '</UpdateVariable>';
  const BLOCKS = /<UpdateVariable\b[^>]*>[\s\S]*?<\/UpdateVariable\s*>/giu;
  const HAS_BLOCK = /<UpdateVariable\b[^>]*>[\s\S]*?<\/UpdateVariable\s*>/iu;
  const UNCLOSED = /<UpdateVariable\b[^>]*>(?:(?!<\/UpdateVariable\s*>)[\s\S])*$/iu;
  // 宽容匹配行首（允许缩进、可选属性、同行正文、</content><UpdateVariable> 紧邻），仍不吞思维链行内提及
  const CONTENT_ALL = /^[ \t]*<content\b[^>]*>(?:[ \t]*\r?\n)?((?:(?!^[ \t]*<content\b[^>]*>)[\s\S])*?)(?:(<\/content\s*>)|(?=(?:^[ \t]*|(?<=<\/content\s*>[ \t]*))<UpdateVariable\b[^>]*>)|(?![\s\S]))/gimu;
  const HAS_CONTENT = /^[ \t]*<content\b[^>]*>/imu;
  const UPD_ALL = /(?:^[ \t]*|(?<=<\/(?:content|div)\s*>[ \t]*))<UpdateVariable\b[^>]*>((?:(?!<UpdateVariable\b[^>]*>)[\s\S])*?)(<\/UpdateVariable\s*>|(?![\s\S]))/gimu;
  const SLOT_CONTENT = '[data-lz-content]', SLOT_UPD = '[data-lz-upd]';
  const EXT_LIVE_SEL = '.TH-render, .image-tag-button, .st-chatu8-image-button, .st-chatu8-image-span, .st-chatu8-image-container, .st-chatu8-collapse-wrapper, [data-chatu8-managed], button, iframe';
  const EXT_WIDGET_SEL = '.TH-render, .TH-streaming, .lzp-ctrl, .lzp-orn, .lz-first-guard, .image-tag-button, .st-chatu8-image-button, .st-chatu8-image-span, .st-chatu8-image-container, .st-chatu8-collapse-wrapper, [data-chatu8-managed]';
  const OWN_REGEX = /^龙族正文区/u;
  const FMT_HOOK = '__LZ_FMT_HOOK__';
  const IS_FRONTEND = /html>|<head>|<body/u;
  const PLACEHOLDER = /<StatusPlaceHolderImpl\s*\/?>/giu;
  const HAS_PLACEHOLDER = /<StatusPlaceHolderImpl\s*\/?>/iu;
  const HUD_STORE_KEY = 'lz-dragon-raja-hud-v5';
  const PROSE_KEY = 'lz-prose:v1';
  const EX_START = '排除渲染起始标签', EX_END = '排除渲染结束标签';
  const REVIEW_KEY = '显示核心审查';
  const REVIEW = /<(核心审查|战斗审查)\b[^>]*>([\s\S]*?)(?:<\/\1\s*>|(?=^[ \t]*<content\b[^>]*>)|(?![\s\S]))/mu;
  const REVIEW_ALL = /<(?:核心审查|战斗审查)\b[^>]*>([\s\S]*?)(?:<\/(?:核心审查|战斗审查)\s*>|(?=^[ \t]*<content\b[^>]*>)|(?![\s\S]))/gmu;
  const ANALYSIS_GROUPS = ['时空', '时空与地图', '时空与原作', '原作指导', '蝴蝶效应', '人物在场', '人物与成长', '人物', '关系', '关系与记忆', '成长', '主角成长', '资源与伤势', '资源战斗', '生效状态', '战斗', '物品与钱包', '资产组织', '组织', '社团与组织', '地图', '地图与行程', '气运', '气运契约', '契约与交易', '交易', '扩展', '叙事核心', '金手指', '轮回'];

  const W = (() => { try { if (window.parent && window.parent !== window && window.parent.document) return window.parent; } catch (_) { /* 跨域退回本窗口 */ } return window; })();
  const D = W.document;
  const ctx = () => { try { return W.SillyTavern && W.SillyTavern.getContext ? W.SillyTavern.getContext() : null; } catch (_) { return null; } };
  const chat = () => { const c = ctx(); return c && Array.isArray(c.chat) ? c.chat : []; };
  const mvu = () => (typeof Mvu === 'object' && Mvu) || window.Mvu || W.Mvu || null;

  // ───────── 0. 显示前文字清理（纯函数，不改聊天记录原文） ─────────
  function unwrapProtocolFences(raw) {
    const text = String(raw == null ? '' : raw);
    const opening = /(^|\n)[ \t]{0,3}(`{3,}|~{3,})[^\n]*\n/gu;
    let out = '', cursor = 0, match;
    while ((match = opening.exec(text))) {
      const bodyStart = opening.lastIndex;
      const protocol = /^\s*<(content|UpdateVariable|Interleaving)\b[^>]*>/iu.exec(text.slice(bodyStart));
      const closeFence = new RegExp(`^[ \\t]{0,3}${match[2][0]}{${match[2].length},}[ \\t]*$`, 'gmu');
      if (protocol) {
        const element = new RegExp(`<(content|UpdateVariable|Interleaving|thinking|think|type)\\b[^>]*>|^[ \\t]{0,3}${match[2][0]}{${match[2].length},}[ \\t]*$`, 'gimu');
        element.lastIndex = bodyStart;
        let item, fence = null;
        while ((item = element.exec(text))) {
          if (!item[1]) { fence = item; break; }
          const closeTag = new RegExp(`<\\/${item[1]}\\s*>`, 'giu');
          closeTag.lastIndex = element.lastIndex;
          if (!closeTag.exec(text)) break;
          element.lastIndex = closeTag.lastIndex;
        }
        out += text.slice(cursor, match.index) + match[1] + text.slice(bodyStart, fence ? fence.index : text.length);
        cursor = fence ? fence.index + fence[0].length : text.length;
        opening.lastIndex = cursor;
        continue;
      }
      closeFence.lastIndex = bodyStart;
      const fence = closeFence.exec(text);
      const from = cursor;
      cursor = fence ? fence.index + fence[0].length : text.length;
      out += text.slice(from, cursor);
      opening.lastIndex = cursor;
    }
    return out + text.slice(cursor);
  }

  function cleanPresetTags(raw, keep) {
    const text = unwrapProtocolFences(raw);
    const token = /^[ \t]{0,3}(`{3,}|~{3,})[^\n]*$|<(think(?:ing)?)\b[^>]*>|<\/?Interleaving\b[^>]*>|<type\b[^>]*>/gimu;
    let out = '', cursor = 0, protectedTail = false, match;
    while ((match = token.exec(text))) {
      out += text.slice(cursor, match.index);
      if (match[1]) {
        const endFence = new RegExp(`^[ \\t]{0,3}${match[1][0]}{${match[1].length},}[ \\t]*$`, 'gmu');
        endFence.lastIndex = token.lastIndex + 1;
        const close = endFence.exec(text);
        cursor = close ? close.index + close[0].length : text.length;
        out += text.slice(match.index, cursor);
        protectedTail = !close;
      } else if (match[2]) {
        const close = new RegExp(`<\\/${match[2]}\\s*>`, 'giu');
        close.lastIndex = token.lastIndex;
        const end = close.exec(text);
        cursor = end ? close.lastIndex : text.length;
        if (keep && keep.think) out += text.slice(match.index, cursor);
      } else if (/^<type\b/iu.test(match[0])) {
        const close = /<\/type\s*>/giu;
        close.lastIndex = token.lastIndex;
        const end = close.exec(text);
        cursor = end ? close.lastIndex : text.length;
        const value = text.slice(token.lastIndex, end ? end.index : text.length).trim();
        if ((keep && keep.type) || !/^(?:non|none|normal)$/iu.test(value)) out += text.slice(match.index, cursor);
      } else {
        cursor = token.lastIndex;
        if (keep && keep.interleave) out += match[0];
      }
      token.lastIndex = cursor;
    }
    out += text.slice(cursor);
    if (!protectedTail) {
      const tags = [];
      if (!(keep && keep.think)) tags.push('<thinking>', '<think>');
      if (!(keep && keep.interleave)) tags.push('<interleaving>', '</interleaving>');
      if (!(keep && keep.type)) tags.push('<type>');
      const at = tags.length ? out.lastIndexOf('<') : -1;
      if (at >= 0) {
        const tail = out.slice(at).toLowerCase();
        if (tail.length >= 3 && tags.some((tag) => tag.startsWith(tail))) out = out.slice(0, at);
      }
    }
    return out;
  }

  function excludeFloorText(raw, range) {
    const text = String(raw == null ? '' : raw);
    const start = (range && range.start) || '', end = (range && range.end) || '';
    if (!end) return text;
    if (!start) {
      const at = text.indexOf(end);
      if (at !== -1) return text.slice(at + end.length);
      const opening = end.startsWith('</') && end.endsWith('>') ? `<${end.slice(2)}` : '';
      return opening && text.includes(opening) ? '' : text;
    }
    let out = '', cursor = 0, at;
    while ((at = text.indexOf(start, cursor)) !== -1) {
      out += text.slice(cursor, at);
      const close = text.indexOf(end, at + start.length);
      if (close === -1) return out;
      cursor = close + end.length;
    }
    const tail = text.slice(cursor);
    for (let size = Math.min(start.length - 1, tail.length); size >= 2; size -= 1) {
      if (tail.endsWith(start.slice(0, size))) return out + tail.slice(0, -size);
    }
    return out + tail;
  }

  // ───────── 1. 变量更新块拆块与解析（纯函数，含宽容围栏/尾逗号/非对象项容错） ─────────
  function splitBlocks(text) {
    const s = String(text || '');
    const parts = [];
    const openRe = /<UpdateVariable\b[^>]*>/giu;
    const closeRe = /<\/UpdateVariable\s*>/giu;
    let pos = 0;
    for (;;) {
      openRe.lastIndex = pos;
      const om = openRe.exec(s);
      if (!om) { parts.push({ text: s.slice(pos) }); break; }
      parts.push({ text: s.slice(pos, om.index) });
      const bodyStart = om.index + om[0].length;
      closeRe.lastIndex = bodyStart;
      const cm = closeRe.exec(s);
      if (!cm) { parts.push({ block: s.slice(bodyStart), closed: false }); break; }
      parts.push({ block: s.slice(bodyStart, cm.index), closed: true });
      pos = cm.index + cm[0].length;
    }
    return parts;
  }
  function pickTag(body, tag) {
    const s = String(body || '');
    const m = s.match(new RegExp(`<${tag}(?:\\s[^<>]*)?>([\\s\\S]*?)(?:</${tag}\\s*>|$)`, 'iu'));
    return m ? m[1].trim() : '';
  }
  function stripTrailingCommas(src) {
    let out = '', inStr = false, esc = false;
    for (let i = 0; i < src.length; i += 1) {
      const ch = src[i];
      if (inStr) {
        out += ch;
        if (esc) esc = false;
        else if (ch === '\\') esc = true;
        else if (ch === '"') inStr = false;
        continue;
      }
      if (ch === '"') { inStr = true; out += ch; continue; }
      if (ch === ',') {
        let j = i + 1;
        while (j < src.length && /\s/u.test(src[j])) j += 1;
        if (j < src.length && (src[j] === ']' || src[j] === '}')) continue;
      }
      out += ch;
    }
    return out;
  }
  function cleanJsonPatchText(raw) {
    let s = String(raw || '').trim();
    const fenced = s.match(/^(?:`{3,}|~{3,})[^\n]*\r?\n([\s\S]*?)(?:\r?\n[ \t]*(?:`{3,}|~{3,})[ \t]*)?$/u);
    if (fenced) s = fenced[1].trim();
    return stripTrailingCommas(s);
  }
  function parseBlock(body) {
    const analysis = pickTag(body, 'analysis');
    const patchText = pickTag(body, 'JSONPatch');
    const rows = analysis.split(/\r?\n/u).map((l) => l.trim()).filter(Boolean).map((l) => {
      const k = l.indexOf('｜') >= 0 ? l.indexOf('｜') : l.indexOf('|');
      return k > 0 ? [l.slice(0, k).trim(), l.slice(k + 1).trim()] : ['', l];
    });
    let ops = null, notes = [], error = '';
    if (patchText) {
      try {
        const cleaned = cleanJsonPatchText(patchText);
        const v = JSON.parse(cleaned);
        if (Array.isArray(v)) {
          ops = [];
          for (const item of v) {
            if (item && typeof item === 'object' && !Array.isArray(item)) ops.push(item);
            else if (typeof item === 'string' && item.trim()) notes.push(item.trim());
            else if (item != null) notes.push(String(item));
          }
        } else error = 'JSONPatch 不是数组';
      } catch (e) { error = 'JSONPatch 不是合法 JSON：' + e.message; }
    } else error = '没有 JSONPatch';
    return { rows, ops, notes, error };
  }
  const stringifyVal = (v) => { try { return typeof v === 'string' ? v : JSON.stringify(v); } catch (_) { return String(v); } };
  const short = (v, n = 90, transform) => {
    let s = stringifyVal(v);
    if (typeof transform === 'function' && s) s = transform(s);
    return s && s.length > n ? s.slice(0, n) + '…' : s;
  };
  const decodePathSegments = (p) => String(p || '').split('/').slice(1).map((x) => x.replace(/~1/gu, '/').replace(/~0/gu, '~'));
  const decodePath = (p, guard) => {
    const segs = decodePathSegments(p);
    if (!guard) return segs.join(' › ');
    return segs.map((seg) => guard.maskSegment(seg)).join(' › ');
  };
  const OP_NAME = { add: '新增', replace: '改为', remove: '删除', move: '移动' };
  const fmtPower = (n) => {
    const v = Number(n);
    if (!Number.isFinite(v)) return String(n ?? '—');
    if (v >= 1e8) return (Math.round((v / 1e8) * 100) / 100) + '亿';
    if (v >= 1e4) return (Math.round((v / 1e4) * 10) / 10) + '万';
    return Math.round(v).toLocaleString('en-US');
  };

  function sharedDict() {
    try {
      if (W && W.__LZ_SHARED_DICT__ && typeof W.__LZ_SHARED_DICT__ === 'object') return W.__LZ_SHARED_DICT__;
      if (window && window.__LZ_SHARED_DICT__ && typeof window.__LZ_SHARED_DICT__ === 'object') return window.__LZ_SHARED_DICT__;
    } catch (_) { /* ignore */ }
    return null;
  }

  function makeSpoilerGuard(stat) {
    const pCtx = Prose && Prose.pure && typeof Prose.pure.context === 'function'
      ? Prose.pure.context({ stat, catalog: CATALOG })
      : null;
    const sd = sharedDict();
    const vol = (stat && stat.时空 && String(stat.时空.当前卷 ?? '')) || '';
    const hero = (stat && stat.主角) || null;
    const heroId = hero && (hero.姓名 || hero.原作ID) ? (hero.姓名 || hero.原作ID) : '';

    const fallbackPairs = [];
    const fallbackMap = new Map();
    if (!pCtx && stat) {
      const defaults = [
        ['诺顿', vol === '0' ? '李熊' : '老唐', ['诺顿']],
        ['夏弥', '夏弥', ['耶梦加得', '耶梦加德']],
        ['赫尔佐格', vol === '0' ? '邦达列夫' : '橘政宗', ['赫尔佐格', '王将']],
        ['源稚女', vol === '0' ? '源稚女' : '风间琉璃', ['源稚女']],
      ];
      const seenKey = new Set();
      for (const pool of [stat.人物, stat.人物归档]) {
        if (!pool || typeof pool !== 'object') continue;
        for (const [k, a] of Object.entries(pool)) {
          if (!a || typeof a !== 'object') continue;
          const baseId = a.原作ID || a.姓名 || k;
          seenKey.add(k);
          if (baseId) seenKey.add(baseId);
          if (k === '耶梦加得' || baseId === '耶梦加得') seenKey.add('夏弥');
          if (k === '夏弥' || baseId === '夏弥') seenKey.add('耶梦加得');
          if (k === '老唐' || baseId === '老唐') seenKey.add('诺顿');
          if (k === '橘政宗' || k === '邦达列夫') seenKey.add('赫尔佐格');
          if (k === '风间琉璃') seenKey.add('源稚女');
          const isDual = !!(a.原作档案 && a.原作档案.双重真身) || ['诺顿', '夏弥', '耶梦加得', '赫尔佐格', '源稚女', '亚历山大·布宁', '芬格尔·冯·弗林斯', '诺玛'].includes(baseId) || a.表面 === true;
          const hasHidden = isDual || !!(a.表层种属 || a.表层战力) || !!(a.表层姓名 && a.表层姓名 !== (a.姓名 || k));
          const knowers = Array.isArray(a.知情者) ? a.知情者 : [];
          const known = a.表面 === true ? false : (!hasHidden || a.揭晓 === true || knowers.includes('主角') || (heroId && knowers.includes(heroId)) || (hero && hero.姓名 && knowers.includes(hero.姓名)));
          if (known) continue;
          let show = a.表层姓名 || '';
          if (!show && sd && typeof sd.resolveAntiSpoilerName === 'function') {
            try { show = String(sd.resolveAntiSpoilerName(stat, k) || ''); } catch (_) {}
          }
          if (!show) {
            const def = defaults.find(([id]) => id === baseId || id === k);
            show = def ? def[1] : k;
          }
          const toks = new Set([k, baseId, a.姓名]);
          if (show === '夏弥') { toks.add('耶梦加得'); toks.add('耶梦加德'); }
          if (show === '老唐' || show === '李熊') toks.add('诺顿');
          if (show === '橘政宗' || show === '邦达列夫') { toks.add('赫尔佐格'); toks.add('王将'); }
          if (show === '风间琉璃') toks.add('源稚女');
          for (const t of toks) {
            if (t && t !== show && [...t].length >= 2 && !show.includes(t)) {
              fallbackMap.set(t, show);
              fallbackPairs.push([t, show]);
            }
          }
        }
      }
      for (const [id, surf, toks] of defaults) {
        if (seenKey.has(id) || (heroId && heroId === id)) continue;
        let show = surf;
        if (sd && typeof sd.resolveAntiSpoilerName === 'function') {
          try { const r = sd.resolveAntiSpoilerName(stat, id); if (typeof r === 'string' && r) show = r; } catch (_) {}
        }
        for (const t of toks) {
          if (t && t !== show && !fallbackMap.has(t)) {
            fallbackMap.set(t, show);
            fallbackPairs.push([t, show]);
          }
        }
      }
      fallbackPairs.sort((a, b) => b[0].length - a[0].length);
    }

    const concealText = (text) => {
      let out = String(text == null ? '' : text);
      if (!out) return out;
      if (pCtx) return pCtx.concealText(out);
      for (const [tok, safe] of fallbackPairs) {
        if (!tok || !out.includes(tok)) continue;
        if (tok === '诺顿') out = out.replace(/诺顿(?!馆)/gu, () => safe);
        else if (tok === '赫尔佐格') out = out.replace(/(老?)赫尔佐格(博士)?/gu, (m, pre, suf) => (pre || (safe === '邦达列夫' && suf) ? m : safe + (suf || '')));
        else out = out.split(tok).join(safe);
      }
      return out;
    };
    const shown = (name) => {
      const n = String(name == null ? '' : name).trim();
      if (!n) return '';
      if (pCtx) return pCtx.shown(n);
      if (fallbackMap.has(n)) return fallbackMap.get(n);
      if (stat && sd && typeof sd.resolveAntiSpoilerName === 'function' && !/诺顿馆|老赫尔佐格/u.test(n)) {
        try {
          const r = sd.resolveAntiSpoilerName(stat, n);
          if (typeof r === 'string' && r.trim()) return r.trim();
        } catch (_) {}
      }
      return concealText(n);
    };
    const maskSegment = (seg) => {
      const s = String(seg == null ? '' : seg);
      if (!s) return s;
      const direct = shown(s);
      if (direct && direct !== s) return direct;
      return concealText(s);
    };
    const keyParts = [];
    if (stat) {
      for (const pool of [stat.人物, stat.人物归档]) {
        if (!pool || typeof pool !== 'object') continue;
        for (const [k, a] of Object.entries(pool)) {
          if (!a || typeof a !== 'object') continue;
          if (a.表层姓名 || a.表面 === true || a.揭晓 === true || (a.原作档案 && a.原作档案.双重真身) || (Array.isArray(a.知情者) && a.知情者.length)) {
            keyParts.push(`${k}:${a.表面 ? 'S' : ''}${a.揭晓 ? 'R' : 'H'}:${a.表层姓名 || ''}:${Array.isArray(a.知情者) ? a.知情者.length : 0}`);
          }
        }
      }
    }
    return { shown, concealText, maskSegment, key: vol + '|' + keyParts.join(',') };
  }

  // ───────── 2. 区外折叠卡片（变量更新 / 审查 / 2d10 战斗裁决） ─────────
  function el(tag, attrs, ...kids) {
    const n = D.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'text') n.textContent = v; else n.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat()) if (c != null && c !== false) n.append(c.nodeType ? c : D.createTextNode(String(c)));
    return n;
  }
  function card(part, stat) {
    if (!part.closed) {
      return el('div', { class: 'lz-upd', 'data-pending': true, role: 'status' },
        el('span', { class: 'lz-upd-dot', 'aria-hidden': 'true' }), '变量更新中…',
        el('small', { text: '生成结束后仍停在这里，说明更新块没写完整（缺 </UpdateVariable>），这一轮变量不会更新。' }));
    }
    try {
      const r = parseBlock(part.block);
      const guard = makeSpoilerGuard(stat);
      const validOps = Array.isArray(r.ops) ? r.ops : [];
      const notes = Array.isArray(r.notes) ? r.notes : [];
      const changes = validOps.length;
      const kept = r.rows.filter(([, v]) => /^保持/u.test(v)).length;
      const summaryLabel = r.error
        ? guard.concealText(r.error)
        : changes
          ? `改动 ${changes} 处`
          : notes.length ? `无改动（略过 ${notes.length} 项非补丁说明）` : '无改动';
      const sum = el('summary', null,
        el('b', { text: '变量更新' }),
        el('span', { class: 'lz-upd-n', text: summaryLabel }),
        r.rows.length ? el('span', { class: 'lz-upd-n', text: `${r.rows.length - kept} 项有变化` }) : null);
      const rows = r.rows.map(([k, v]) => el('div', { class: 'lz-upd-r', 'data-keep': /^保持/u.test(v) ? 'true' : null, 'data-unknown': k && !ANALYSIS_GROUPS.includes(k) ? 'true' : null },
        el('span', { class: 'lz-upd-k', text: guard.concealText(k) || '—' }), el('span', { text: guard.concealText(v) })));
      const ops = [];
      for (const o of validOps) {
        if (!o || typeof o !== 'object' || Array.isArray(o)) {
          ops.push(el('li', null, el('code', { text: '说明' }), ' ', el('span', { class: 'lz-upd-v', text: short(o, 90, guard.concealText) })));
          continue;
        }
        const opKey = typeof o.op === 'string' ? o.op : '';
        const isMove = opKey === 'move';
        const firstPath = isMove ? (o.from || o.path) : (o.path || o.from);
        const hasVal = Object.prototype.hasOwnProperty.call(o, 'value');
        ops.push(el('li', null,
          el('code', { text: OP_NAME[opKey] || (opKey || '未知') }), ' ',
          el('span', { class: 'lz-upd-p', text: decodePath(firstPath, guard) }),
          isMove ? el('span', { text: ' → ' + decodePath(o.path || o.to, guard) }) : null,
          hasVal ? el('span', { class: 'lz-upd-v', text: ' ＝ ' + short(o.value, 90, guard.concealText) }) : null));
      }
      for (const note of notes) {
        ops.push(el('li', null, el('code', { text: '说明' }), ' ', el('span', { class: 'lz-upd-v', text: short(note, 90, guard.concealText) })));
      }
      return el('details', { class: 'lz-upd', 'data-error': r.error ? 'true' : null }, sum,
        el('div', { class: 'lz-upd-b' }, rows.length ? el('div', { class: 'lz-upd-rows' }, rows) : null, ops.length ? el('ol', { class: 'lz-upd-ops' }, ops) : null));
    } catch (e) {
      return el('details', { class: 'lz-upd', 'data-error': 'true' },
        el('summary', null, el('b', { text: '变量更新' }), el('span', { class: 'lz-upd-n', text: '展示异常已容错跳过' })),
        el('div', { class: 'lz-upd-b' }, el('span', { class: 'lz-upd-v', text: String((e && e.message) || e) })));
    }
  }

  const CSS = `
:is(.mes_text,.TH-streaming) .lz-upd{margin:.6em 0;border:1px solid var(--SmartThemeBorderColor,#5557);border-left-width:3px;padding:0;font-size:.92em;line-height:1.55;background:color-mix(in srgb,var(--SmartThemeBlurTintColor,#000) 35%,transparent)}
:is(.mes_text,.TH-streaming) .lz-upd>summary{cursor:pointer;display:flex;flex-wrap:wrap;gap:.3em .9em;align-items:baseline;padding:.35em .7em;list-style:none}
:is(.mes_text,.TH-streaming) .lz-upd>summary::-webkit-details-marker{display:none}
:is(.mes_text,.TH-streaming) .lz-upd>summary::before{content:"▸";opacity:.7}
:is(.mes_text,.TH-streaming) .lz-upd[open]>summary::before{content:"▾"}
:is(.mes_text,.TH-streaming) .lz-upd-n{opacity:.75;font-size:.92em}
:is(.mes_text,.TH-streaming) .lz-upd[data-error] .lz-upd-n:first-of-type{color:var(--warning,#d98b3a);opacity:1}
:is(.mes_text,.TH-streaming) .lz-upd-b{padding:.2em .7em .6em;border-top:1px dashed var(--SmartThemeBorderColor,#5557)}
:is(.mes_text,.TH-streaming) .lz-upd-r{display:grid;grid-template-columns:6.8em minmax(0,1fr);gap:.6em;padding:.12em 0}
:is(.mes_text,.TH-streaming) .lz-upd-r[data-keep]{opacity:.55}
:is(.mes_text,.TH-streaming) .lz-upd-k{font-weight:600}
:is(.mes_text,.TH-streaming) .lz-upd-r[data-unknown] .lz-upd-k{text-decoration:underline dotted}
:is(.mes_text,.TH-streaming) .lz-upd-ops{margin:.4em 0 0;padding-left:1.6em;font-size:.92em}
:is(.mes_text,.TH-streaming) .lz-upd-ops code{font-size:.92em}
:is(.mes_text,.TH-streaming) .lz-upd-v{opacity:.8;word-break:break-all}
:is(.mes_text,.TH-streaming) .lz-review-b{white-space:pre-wrap;font-size:.92em;opacity:.85}
:is(.mes_text,.TH-streaming) .lz-upd[data-pending]{display:flex;flex-wrap:wrap;align-items:center;gap:.5em;padding:.35em .7em}
:is(.mes_text,.TH-streaming) .lz-upd[data-pending] small{flex-basis:100%;opacity:.6}
:is(.mes_text,.TH-streaming) .lz-upd-dot{width:.55em;height:.55em;border-radius:50%;background:currentColor;opacity:.6;animation:lz-upd-pulse 1.2s ease-in-out infinite}
@keyframes lz-upd-pulse{50%{opacity:.15}}
@media (prefers-reduced-motion:reduce){:is(.mes_text,.TH-streaming) .lz-upd-dot{animation:none}}
:is(.mes_text,.TH-streaming) .lz-snap-slot:empty{display:none}
:is(.mes_text,.TH-streaming) .lz-first-guard{display:none!important}
:is(.mes_text,.TH-streaming) .lz-verdict{margin:.55em 0;border:1px solid color-mix(in srgb,var(--SmartThemeQuoteColor,#d4af37) 48%,#5557);border-left:3px solid var(--SmartThemeQuoteColor,#d4af37);background:color-mix(in srgb,var(--SmartThemeBlurTintColor,#000) 42%,transparent);font-size:.9em;line-height:1.55;border-radius:4px}
:is(.mes_text,.TH-streaming) .lz-verdict>summary{cursor:pointer;display:flex;flex-wrap:wrap;gap:.3em .75em;align-items:center;padding:.38em .75em;list-style:none}
:is(.mes_text,.TH-streaming) .lz-verdict>summary::-webkit-details-marker{display:none}
:is(.mes_text,.TH-streaming) .lz-verdict-tag{padding:1px 7px;border-radius:2px;font-weight:700;font-size:.88em;background:color-mix(in srgb,var(--SmartThemeQuoteColor,#d4af37) 22%,transparent);border:1px solid color-mix(in srgb,var(--SmartThemeQuoteColor,#d4af37) 55%,transparent)}
:is(.mes_text,.TH-streaming) .lz-verdict[data-bad="1"]{border-left-color:#d9534f}
:is(.mes_text,.TH-streaming) .lz-verdict[data-bad="1"] .lz-verdict-tag{background:rgba(217,83,79,.2);border-color:rgba(217,83,79,.6);color:#ffb3b0}
:is(.mes_text,.TH-streaming) .lz-verdict-b{padding:.35em .8em .65em;border-top:1px dashed var(--SmartThemeBorderColor,#5557);font-size:.92em;display:grid;gap:.25em}
/* 区外折叠条（变量更新 / 审查 / 2d10 交锋）跟随正文画卷三主题视觉和谐；切回原生背景时自动退回酒馆原生样式 */
html:not([data-lzp-bg="native"])[data-lzp-root="ivory"] :is(.mes_text,.TH-streaming) .lz-upd{background:#F6F1E6;color:#28221B;border-color:rgba(184,151,98,.42);border-left-color:#B89352;border-radius:4px}
html:not([data-lzp-bg="native"])[data-lzp-root="ivory"] :is(.mes_text,.TH-streaming) .lz-upd-b{border-top-color:rgba(184,151,98,.35)}
html:not([data-lzp-bg="native"])[data-lzp-root="ivory"] :is(.mes_text,.TH-streaming) .lz-verdict{background:#F8F2E7;color:#28221B;border-color:rgba(184,151,98,.46);border-left-color:#C66E4B}
html:not([data-lzp-bg="native"])[data-lzp-root="ivory"] :is(.mes_text,.TH-streaming) .lz-verdict-tag{background:rgba(198,110,75,.12);border-color:rgba(198,110,75,.48);color:#9B4527}
html:not([data-lzp-bg="native"])[data-lzp-root="ivory"] :is(.mes_text,.TH-streaming) .lz-verdict[data-bad="1"] .lz-verdict-tag{background:rgba(192,46,46,.12);border-color:rgba(192,46,46,.5);color:#A82424}
html:not([data-lzp-bg="native"])[data-lzp-root="ivory"] :is(.mes_text,.TH-streaming) .lz-verdict-b{border-top-color:rgba(184,151,98,.35)}
html:not([data-lzp-bg="native"])[data-lzp-root="minimal"] :is(.mes_text,.TH-streaming) .lz-upd{background:#FAF9F5;color:#181818;border-color:rgba(24,24,24,.18);border-left-color:#181818;border-radius:2px}
html:not([data-lzp-bg="native"])[data-lzp-root="minimal"] :is(.mes_text,.TH-streaming) .lz-upd-b{border-top-color:rgba(24,24,24,.16)}
html:not([data-lzp-bg="native"])[data-lzp-root="minimal"] :is(.mes_text,.TH-streaming) .lz-verdict{background:#FAF9F5;color:#181818;border-color:rgba(24,24,24,.22);border-left-color:#C02E2E;border-radius:2px}
html:not([data-lzp-bg="native"])[data-lzp-root="minimal"] :is(.mes_text,.TH-streaming) .lz-verdict-tag{background:rgba(192,46,46,.08);border-color:rgba(192,46,46,.42);color:#A31F1F}
html:not([data-lzp-bg="native"])[data-lzp-root="minimal"] :is(.mes_text,.TH-streaming) .lz-verdict-b{border-top-color:rgba(24,24,24,.16)}
html:not([data-lzp-bg="native"])[data-lzp-root="prism"] :is(.mes_text,.TH-streaming) .lz-upd{background:color-mix(in srgb,var(--SmartThemeBlurTintColor,#0e131f) 72%,rgba(255,255,255,.04));color:var(--SmartThemeBodyColor,#E4E9F5);border-color:rgba(128,176,255,.26);border-left-color:#72B6FF;border-radius:5px}
html:not([data-lzp-bg="native"])[data-lzp-root="prism"] :is(.mes_text,.TH-streaming) .lz-upd-b{border-top-color:rgba(128,176,255,.2)}
html:not([data-lzp-bg="native"])[data-lzp-root="prism"] :is(.mes_text,.TH-streaming) .lz-verdict{background:color-mix(in srgb,var(--SmartThemeBlurTintColor,#101624) 74%,rgba(255,255,255,.04));color:var(--SmartThemeBodyColor,#E4E9F5);border-color:rgba(166,130,255,.32);border-left-color:#A682FF;border-radius:5px}
html:not([data-lzp-bg="native"])[data-lzp-root="prism"] :is(.mes_text,.TH-streaming) .lz-verdict-tag{background:rgba(114,182,255,.16);border-color:rgba(114,182,255,.48);color:#AEE0FF}
html:not([data-lzp-bg="native"])[data-lzp-root="prism"] :is(.mes_text,.TH-streaming) .lz-verdict[data-bad="1"]{border-left-color:#FF6E8A}
html:not([data-lzp-bg="native"])[data-lzp-root="prism"] :is(.mes_text,.TH-streaming) .lz-verdict[data-bad="1"] .lz-verdict-tag{background:rgba(255,110,138,.18);border-color:rgba(255,110,138,.55);color:#FFB3C1}
html:not([data-lzp-bg="native"])[data-lzp-root="prism"] :is(.mes_text,.TH-streaming) .lz-verdict-b{border-top-color:rgba(166,130,255,.22)}
#lz-ex{box-sizing:border-box;width:min(32rem,calc(100vw - 24px));max-width:none;max-height:calc(100dvh - 32px);margin:auto;padding:20px;overflow:auto;border:1px solid #6c6658;border-radius:2px;background:#191b1d;color:#e4dfd3;font:14px/1.65 system-ui,"Microsoft YaHei",sans-serif;text-align:left}
#lz-ex::backdrop{background:rgba(0,0,0,.65)}
#lz-ex form{display:grid;gap:10px;margin:0}
#lz-ex h2{margin:0;color:inherit;font-size:18px}
#lz-ex p{margin:0;color:#c1bbaf;overflow-wrap:anywhere}
#lz-ex label{color:inherit;font-weight:600}
#lz-ex input:not([type="checkbox"]){box-sizing:border-box;width:100%;min-width:0;min-height:44px;margin:0;padding:8px;border:1px solid #6c6658;border-radius:2px;background:#111315;color:#eee9df;font:14px/1.5 ui-monospace,Consolas,monospace}
#lz-ex .lz-ex-check{display:flex;align-items:center;gap:10px;min-height:40px;cursor:pointer;font-weight:600;user-select:none}
#lz-ex input[type="checkbox"]{width:20px;height:20px;min-height:0;margin:0;padding:0;accent-color:#e4dfd3;cursor:pointer;flex:none}
#lz-ex footer{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px}
#lz-ex button{min-height:40px;padding:6px 14px;border:1px solid #6c6658;border-radius:2px;background:#24272a;color:#eee9df;font:inherit;cursor:pointer}
#lz-ex button[type="submit"]{background:#e4dfd3;color:#191b1d;border-color:#e4dfd3}`;

  // ───────── 3. 正文本体加载与 131 幕索引、楼层变量、状态栏头像同步 ─────────
  let Prose = null;
  function loadProse() {
    try {
      if (typeof LZThemeSandbox !== 'undefined' && LZThemeSandbox && typeof LZThemeSandbox.installThemeRegistry === 'function') {
        W.LZThemeSandbox = W.LZThemeSandbox || LZThemeSandbox;
        LZThemeSandbox.installThemeRegistry(W);
      }
      new W.Function('window', 'document', 'localStorage', PROSE_CODE)(W, D, W.localStorage);
      Prose = W.LZProse || null;
    } catch (e) {
      console.error(`[${NAME}] 正文本体加载失败，正文按酒馆原样显示`, e);
      Prose = null;
    }
  }
  const CATALOG = { aliases: LZ_ALIASES || {} };
  const ACTS = (() => {
    const byArc = new Map(), byTitle = new Map();
    for (const [vol, arc, titles] of LZ_ACTS || []) {
      byArc.set(arc, { vol, titles });
      titles.forEach((t, i) => { if (!byTitle.has(t)) byTitle.set(t, [arc, i + 1]); });
    }
    return {
      resolve(q) {
        const arcName = String((q && q.arc) || '').replace(/\s+/gu, '');
        let hit = byArc.has(arcName) && q.no >= 1 && q.no <= byArc.get(arcName).titles.length ? [arcName, q.no] : null;
        if (!hit && q && q.title && byTitle.has(q.title)) hit = byTitle.get(q.title);
        if (!hit) return null;
        const a = byArc.get(hit[0]);
        return { known: true, vol: a.vol, arc: hit[0], no: hit[1], title: a.titles[hit[1] - 1], at: hit[1], of: a.titles.length };
      },
    };
  })();

  const statCache = new Map();
  function readMessageVars(id) {
    const M = mvu();
    if (M && typeof M.getMvuData === 'function') {
      try {
        const mv = M.getMvuData({ type: 'message', message_id: id });
        if (mv && mv.stat_data) return mv;
      } catch (_) { /* 回退 getVariables */ }
    }
    if (typeof getVariables === 'function') return getVariables({ type: 'message', message_id: id });
    if (typeof W.getVariables === 'function') return W.getVariables({ type: 'message', message_id: id });
    return null;
  }
  function statAt(id) {
    try {
      const v = readMessageVars(id);
      const st = v && v.stat_data;
      return st && typeof st === 'object' && st.主角 && st.时空 ? st : null;
    } catch (_) { return null; }
  }
  function statFor(id) {
    if (statCache.has(id)) return statCache.get(id);
    let found = null;
    for (let i = id, n = 0; i >= 0 && n < 8 && !found; i -= 1, n += 1) found = statAt(i);
    statCache.set(id, found);
    return found;
  }
  let hudFacesCache = null;
  let workshopChosenCache = null;
  function normalizeHudFaces(rawFaces) {
    const out = {};
    if (!rawFaces || typeof rawFaces !== 'object') return out;
    for (const [k, spec] of Object.entries(rawFaces)) {
      if (!spec || typeof spec !== 'object') continue;
      if (spec.none) { out[k] = { none: true }; continue; }
      const item = {};
      const primaryUrl = typeof spec.url === 'string' && spec.url ? spec.url : '';
      const legacyUrl = !primaryUrl && typeof (spec.standee || spec.full) === 'string' ? (spec.standee || spec.full) : '';
      if (primaryUrl) {
        item.url = primaryUrl;
        if (Array.isArray(spec.urlCrop) && spec.urlCrop.length === 3) item.urlCrop = spec.urlCrop;
      } else if (legacyUrl) {
        item.url = legacyUrl;
        const box = Array.isArray(spec.urlCrop) && spec.urlCrop.length === 3 ? spec.urlCrop : (Array.isArray(spec.crop) && spec.crop.length === 3 ? spec.crop : null);
        if (box) item.urlCrop = box;
      }
      if (typeof spec.skinId === 'string' && spec.skinId) item.skinId = spec.skinId;
      if (typeof spec.defKey === 'string' && spec.defKey) item.defKey = spec.defKey;
      if (Object.keys(item).length) out[k] = item;
    }
    return out;
  }
  function hudFaces() {
    if (hudFacesCache) return hudFacesCache;
    try {
      const parsed = JSON.parse(W.localStorage.getItem(HUD_STORE_KEY) || '{}');
      hudFacesCache = normalizeHudFaces(parsed && parsed.faces);
    } catch (_) { hudFacesCache = {}; }
    return hudFacesCache;
  }
  function workshopChosen() {
    if (workshopChosenCache) return workshopChosenCache;
    const map = {};
    try {
      let rows = W.__LZ_WORKSHOP_AVATARS__ && Array.isArray(W.__LZ_WORKSHOP_AVATARS__.rows) ? W.__LZ_WORKSHOP_AVATARS__.rows : null;
      if (!rows) {
        const g = (typeof getVariables === 'function' ? getVariables({ type: 'global' }) : typeof W.getVariables === 'function' ? W.getVariables({ type: 'global' }) : null) || {};
        const raw = g['龙族工坊头像'];
        if (raw && Array.isArray(raw.列表)) rows = raw.列表;
      }
      if (Array.isArray(rows)) {
        const hasDefault = new Set();
        for (const r of rows) {
          if (!r || typeof r.key !== 'string' || typeof r.src !== 'string' || !r.src) continue;
          const idx = r.key.indexOf('|');
          const full = (idx >= 0 ? r.key.slice(0, idx) : r.key).trim();
          const variant = (idx >= 0 ? r.key.slice(idx + 1) : '').trim();
          if (!full) continue;
          if (!variant) {
            map[full] = { src: r.src };
            hasDefault.add(full);
          } else if (!hasDefault.has(full)) {
            map[full] = { src: r.src };
          }
        }
      }
    } catch (_) {}
    workshopChosenCache = map;
    return map;
  }
  const persona = () => { try { return (typeof getPersonaAvatarPath === 'function' && getPersonaAvatarPath('current')) || null; } catch (_) { return null; } };
  function surface() {
    try {
      const m = /rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/u.exec(W.getComputedStyle(D.querySelector('#chat .mes_text') || D.getElementById('chat') || D.body).color || '');
      if (!m) return 'dark';
      return (0.2126 * Number(m[1]) + 0.7152 * Number(m[2]) + 0.0722 * Number(m[3])) / 255 > 0.5 ? 'dark' : 'light';
    } catch (_) { return 'dark'; }
  }

  let version = 0;
  let statVersion = 0;
  function currentLook() {
    const p = Prose && typeof Prose.getPrefs === 'function'
      ? Prose.getPrefs()
      : { theme: 'ivory', fontSize: 15, font: 'serif', motion: 'full', nativeBg: false, avatarSize: 64, quote: 'single', heroAlign: 'left' };
    let motion = p.motion;
    if (motion === 'full') {
      try { if (W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches) motion = 'reduced'; } catch (_) { /* ignore */ }
    }
    const nativeBg = !!p.nativeBg;
    const hostSurf = surface();
    const pol = Prose && typeof Prose.polarityOf === 'function' ? Prose.polarityOf(p.theme) : (p.theme === 'prism' ? 'dark' : 'light');
    const look = {
      theme: p.theme,
      fontSize: p.fontSize,
      font: p.font,
      motion,
      nativeBg,
      avatarSize: p.avatarSize || 64,
      quote: p.quote || 'single',
      heroAlign: p.heroAlign || 'left',
      hostSurface: hostSurf,
      surface: nativeBg ? hostSurf : pol,
    };
    look.key = String(version);
    return look;
  }

  const played = new Map();
  let generating = false, generatedAt = -1e9, streamGuardUntil = 0;
  const isHostGenerating = () => generating || !!(D.body && D.body.dataset && D.body.dataset.generating === 'true');
  const isStreamActive = () => isHostGenerating() || W.performance.now() < streamGuardUntil;
  const chatKey = () => { try { const c = ctx(); return String(c && c.getCurrentChatId ? c.getCurrentChatId() : c && (c.chatId || c.chat_id) || ''); } catch (_) { return ''; } };
  function playAt(key, id) {
    const now = W.performance.now();
    if (played.has(key)) { const t = (now - played.get(key)) / 1000; return t < 3 ? t : null; }
    const live = (isHostGenerating() || now - generatedAt < 2500) && id === chat().length - 1;
    played.set(key, live ? now : -1e9);
    return live ? 0 : null;
  }

  // ───────── 4. 排除渲染与审查调试折叠卡 ─────────
  function readExclusion() {
    try {
      const v = (typeof getVariables === 'function' ? getVariables({ type: 'script' }) : null) || {};
      return { start: typeof v[EX_START] === 'string' ? v[EX_START].trim() : '', end: typeof v[EX_END] === 'string' ? v[EX_END].trim() : '' };
    } catch (_) { return { start: '', end: '' }; }
  }
  let exclusion = { start: '', end: '' };
  let showReview = false;
  function readReview() {
    try { const v = ((typeof getVariables === 'function' ? getVariables({ type: 'script' }) : null) || {})[REVIEW_KEY]; return v === true || v === 'true'; } catch (_) { return false; }
  }
  function syncReview(textEl, raw) {
    const old = textEl.querySelector('.lz-review');
    const all = showReview ? [...raw.matchAll(new RegExp(REVIEW.source, 'gmu'))] : [];
    const body = all.map((m) => `【${m[1]}】\n${m[2].trim()}`).filter(Boolean).join('\n\n');
    if (!body) { if (old) old.remove(); return; }
    if (old && old.__lzSrc === body) return;
    const node = el('details', { class: 'lz-upd lz-review' },
      el('summary', null, el('b', { text: '审查记录（核心 / 战斗）' }), el('span', { class: 'lz-upd-n', text: '调试显示（脚本变量“显示核心审查”）；AI 看不到这段' })),
      el('div', { class: 'lz-upd-b lz-review-b', text: body }));
    node.__lzSrc = body;
    if (old) { old.replaceWith(node); return; }
    const slot = textEl.querySelector(SLOT_CONTENT);
    if (slot && slot.parentNode) slot.parentNode.insertBefore(node, slot); else textEl.prepend(node);
  }

  // ───────── 5. 只读渲染 龙族ZOD 已落库的 2d10 战斗对抗骰裁决折叠卡（绝不重复投骰；全字段套用防剧透） ─────────
  function syncBattleWidgets(textEl, id) {
    const oldCard = textEl.querySelector('.lz-verdict');
    const ownStat = statAt(id);
    const v = ownStat && ownStat.战斗 && ownStat.战斗.裁决;
    if (!v || typeof v !== 'object' || !v.结果 || !v.目标) {
      if (oldCard) oldCard.remove();
      return;
    }
    const guard = makeSpoilerGuard(ownStat);
    const heroName = guard.shown((ownStat.主角 && ownStat.主角.姓名) || '主角');
    const foeName = guard.shown(v.目标);
    const bad = /^(?:严重失利|明显受挫)$/u.test(v.结果 || '');
    const myPts = v.我方骰 && Array.isArray(v.我方骰.点数) ? `${v.我方骰.点数[0]}+${v.我方骰.点数[1]}` : '—';
    const foePts = v.敌方骰 && Array.isArray(v.敌方骰.点数) ? `${v.敌方骰.点数[0]}+${v.敌方骰.点数[1]}` : '—';
    const modSign = (n) => (Number(n) >= 0 ? '+' + Number(n) : String(n));
    const diceTxt = `2d10 [${myPts}] vs [${foePts}]（修正 ${modSign(v.总修正 || 0)}，净 ${modSign(v.净胜点 || 0)}）`;
    const sumText = `${heroName} ${v.维度 || ''} ${fmtPower(v.我方战力)} vs ${foeName} ${v.敌方维度 || ''} ${fmtPower(v.敌方战力)}`.replace(/\s+/gu, ' ').trim();
    const rawParticipants = []
      .concat(Array.isArray(v.参与者) ? v.参与者 : [])
      .concat(Array.isArray(v.队友) ? v.队友 : [])
      .concat(Array.isArray(v.敌援) ? v.敌援 : [])
      .concat(Array.isArray(v.对手) ? v.对手 : []);
    const maskedParticipants = [...new Set(rawParticipants.map((nm) => guard.shown(nm)).filter(Boolean))];
    const vKey = JSON.stringify([v.回合, v.结果, v.净胜点, foeName, guard.key, maskedParticipants]);

    if (!oldCard || oldCard.__lzKey !== vKey) {
      const modParts = [];
      if (v.战力修正) modParts.push(`战力差 ${modSign(v.战力修正)}`);
      for (const [mk, mv] of Object.entries(v.修正 || {})) if (mv) modParts.push(`${guard.concealText(mk)} ${modSign(mv)}`);
      const dmg = v.伤势参考 && typeof v.伤势参考 === 'object'
        ? `伤势参考：对方约 ${Array.isArray(v.伤势参考.对方) ? v.伤势参考.对方.join('%～') + '%' : '—'} ｜ 己方约 ${Array.isArray(v.伤势参考.己方) ? v.伤势参考.己方.join('%～') + '%' : '—'}`
        : null;
      const cardNode = el('details', { class: 'lz-verdict', 'data-bad': bad ? '1' : null },
        el('summary', null,
          el('b', { text: `⚔️ 第 ${v.回合 || 1} 回合交锋` }),
          el('span', { class: 'lz-verdict-tag', text: v.结果 }),
          el('span', { class: 'lz-upd-n', text: `${sumText} ｜ ${diceTxt}` })),
        el('div', { class: 'lz-verdict-b' },
          el('div', { text: `战术：${guard.concealText(v.战术 || '常规交锋')} ｜ 行动：${guard.concealText(v.行动 || '') || '—'} ｜ 口径：${guard.concealText(v.伤害口径 || '实战')}${v.可破防 === false ? '（难穿龙躯）' : ''}` }),
          maskedParticipants.length ? el('div', { text: `参与者：${maskedParticipants.join('、')}` }) : null,
          modParts.length ? el('div', { text: `修正明细：${modParts.join('；')}` }) : null,
          v.战果参考 ? el('div', { text: `战果参考：${guard.concealText(v.战果参考)}` }) : null,
          dmg ? el('div', { text: dmg }) : null));
      cardNode.__lzKey = vKey;
      if (oldCard) oldCard.replaceWith(cardNode);
      else {
        const anchor = textEl.querySelector(SLOT_CONTENT) || textEl.querySelector('[data-lz-zone]') || textEl.firstChild;
        if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(cardNode, anchor);
        else textEl.prepend(cardNode);
      }
    }
  }

  // ───────── 6. 与酒馆正则及外部前端协同 ─────────
  let inInnerFormat = false;
  let keepsCache;
  let selfEmitDepth = 0;
  const pendingNotify = new Map();

  function beforeRegex(mes, info) {
    if (inInnerFormat || typeof mes !== 'string' || !mes) return mes;
    if (info && (info.isSystem || info.isUser || info.isReasoning)) return mes;
    if (info && Number(info.messageId) === 0 && mes.includes('<开局创建角色>')) return mes;
    const s = /(`{3,}|~{3,})/u.test(mes) ? unwrapProtocolFences(mes) : mes;
    if (!HAS_CONTENT.test(s)) return mes;
    return s
      .replace(REVIEW_ALL, '')
      .replace(CONTENT_ALL, '<div data-lz-content="1"></div>')
      .replace(UPD_ALL, '<div data-lz-upd="1"></div>');
  }
  function ensureFormatHook() {
    const c = ctx(), mf = c && c.messageFormatter;
    if (!mf || typeof mf.addHook !== 'function' || W[FMT_HOOK]) return;
    const stage = (mf.stage && mf.stage.BEFORE_REGEX) || 'beforeRegex';
    const order = mf.order && typeof mf.order.EARLIEST === 'number' ? mf.order.EARLIEST : 0;
    try {
      mf.addHook((mes, info) => {
        const cur = W[GLOBAL];
        return cur && typeof cur._beforeRegex === 'function' ? cur._beforeRegex(mes, info) : mes;
      }, { stage, order });
      W[FMT_HOOK] = true;
    } catch (_) { /* 旧版酒馆无此接口时仍靠角色显示正则 */ }
  }
  function activeDisplayRegexes() {
    if (typeof getTavernRegexes !== 'function') return [];
    const all = [];
    let ok = false;
    for (const opt of [{ type: 'global' }, { type: 'preset', name: 'in_use' }, { type: 'character', name: 'current' }]) {
      try {
        const res = getTavernRegexes(opt);
        if (Array.isArray(res)) { ok = true; all.push(...res); }
      } catch (_) { /* 旧版酒馆助手退回 scope 写法 */ }
    }
    if (!ok) {
      try { const res = getTavernRegexes({ scope: 'all', enable_state: 'enabled' }); if (Array.isArray(res)) all.push(...res); } catch (_) { return []; }
    }
    return all.filter((r) => r && r.enabled !== false && !OWN_REGEX.test(String(r.script_name || '')) && !/^龙族核心审查/u.test(String(r.script_name || ''))
      && (!r.destination || r.destination.display !== false) && (!r.source || r.source.ai_output !== false));
  }
  function currentKeeps() {
    if (keepsCache !== undefined) return keepsCache;
    const list = activeDisplayRegexes();
    if (!list.length) { keepsCache = null; return null; }
    let think = false, interleave = false, type = false;
    for (const r of list) {
      const f = String(r.find_regex || '');
      if (!think && /think/iu.test(f)) think = true;
      if (!interleave && /interleaving/iu.test(f)) interleave = true;
      if (!type && /<\\?\/?type\b/iu.test(f)) type = true;
    }
    keepsCache = think || interleave || type ? { think, interleave, type } : null;
    return keepsCache;
  }
  function hasUnrenderedFrontend(root) {
    if (!root) return false;
    for (const pre of root.querySelectorAll('pre')) {
      if (!pre.closest('.TH-render') && IS_FRONTEND.test(pre.textContent || '')) return true;
    }
    return false;
  }
  function syncStreamingMirror(mes, textEl, now) {
    if (!mes || !textEl || !Prose) return;
    const streamEl = mes.querySelector('.TH-streaming');
    if (!streamEl) return;
    const srcSlots = [...textEl.querySelectorAll(SLOT_CONTENT)];
    const dstSlots = [...streamEl.querySelectorAll(SLOT_CONTENT)];
    dstSlots.forEach((mSlot, i) => {
      const sSlot = srcSlots[i];
      if (!sSlot) return;
      if (mSlot.classList && mSlot.classList.contains('lz-raw-fallback')) {
        mSlot.classList.remove('lz-raw-fallback');
        if (!mSlot.querySelector(':scope > .lzp-flow')) mSlot.replaceChildren();
      }
      if (sSlot.dataset.lzpKey && mSlot.dataset.lzpKey !== sSlot.dataset.lzpKey) mSlot.dataset.lzpKey = sSlot.dataset.lzpKey;
      const sFlow = sSlot.querySelector(':scope > .lzp-flow');
      if (sFlow) {
        let mFlow = mSlot.querySelector(':scope > .lzp-flow');
        if (!mFlow) {
          mFlow = D.createElement('div');
          mFlow.className = 'lzp-flow';
          mSlot.replaceChildren(mFlow);
        }
        const clones = [...sFlow.childNodes].map((n) => n.cloneNode(true));
        patchFlow(mFlow, clones, true);
      }
      Prose.look(mSlot, now);
    });
    const srcUpds = [...textEl.querySelectorAll(SLOT_UPD)];
    const dstUpds = [...streamEl.querySelectorAll(SLOT_UPD)];
    dstUpds.forEach((mUpd, i) => {
      const sUpd = srcUpds[i];
      if (!sUpd || mUpd.__lzSrc === sUpd.__lzSrc) return;
      mUpd.replaceChildren(...[...sUpd.childNodes].map((n) => n.cloneNode(true)));
      mUpd.__lzSrc = sUpd.__lzSrc;
    });
  }
  function notifyFrontend(mes, textEl, id, notifyKey) {
    if (generating || !mes || !Number.isInteger(id) || id < 0) return;
    if (mes.__lzNotifiedSrc === notifyKey) return;
    const unrendered = hasUnrenderedFrontend(textEl);
    const streamingHost = !!mes.querySelector('.TH-streaming');
    if (pendingNotify.has(id)) return;
    const tid = W.setTimeout(() => {
      pendingNotify.delete(id);
      if (!W[GLOBAL] || !mes.isConnected) return;
      const needPre = hasUnrenderedFrontend(textEl);
      const needStream = !!mes.querySelector('.TH-streaming');
      mes.__lzNotifiedSrc = notifyKey;
      // 仅派发龙族专属内部联动事件，停止无差别补发酒馆宿主 MESSAGE_UPDATED 干扰其他扩展
      try {
        if (typeof W.dispatchEvent === 'function' && typeof W.CustomEvent === 'function') {
          W.dispatchEvent(new W.CustomEvent('lz-prose-updated', {
            detail: { messageId: id, hasUnrenderedFrontend: needPre || unrendered, hasStreamingHost: needStream || streamingHost },
          }));
        }
      } catch (_) { /* ignore */ }
    }, 0);
    pendingNotify.set(id, tid);
  }

  // ───────── 7. 增量 DOM 补丁与流式防回顶 ─────────
  const seen = new WeakMap();
  const streamCache = new WeakMap();
  let streamFloor = { textEl: null, maxH: 0, timer: 0 };
  function releaseStreamFloor(immediate) {
    if (streamFloor.timer) { W.clearTimeout(streamFloor.timer); streamFloor.timer = 0; }
    const clear = () => {
      if (streamFloor.textEl) {
        try { streamFloor.textEl.style.removeProperty('min-height'); delete streamFloor.textEl.dataset.lzStreamLock; } catch (_) { /* ignore */ }
      }
      streamFloor.textEl = null;
      streamFloor.maxH = 0;
      streamFloor.timer = 0;
    };
    if (immediate || !streamFloor.textEl) { clear(); return; }
    streamFloor.timer = W.setTimeout(clear, 260);
  }
  function pinStreamHeight(textEl) {
    if (!textEl || !textEl.isConnected) return;
    if (streamFloor.timer) { W.clearTimeout(streamFloor.timer); streamFloor.timer = 0; }
    if (streamFloor.textEl && streamFloor.textEl !== textEl) releaseStreamFloor(true);
    const h = Math.ceil(Math.max(textEl.offsetHeight || 0, (textEl.getBoundingClientRect && textEl.getBoundingClientRect().height) || 0));
    if (h <= 0) return;
    if (streamFloor.textEl !== textEl) { streamFloor.textEl = textEl; streamFloor.maxH = h; }
    else if (h > streamFloor.maxH) streamFloor.maxH = h;
    const px = streamFloor.maxH + 'px';
    if (textEl.style.minHeight !== px) textEl.style.minHeight = px;
    if (textEl.dataset.lzStreamLock !== '1') textEl.dataset.lzStreamLock = '1';
  }
  function nodeSig(n) {
    if (!n) return '';
    if (n.nodeType === 3) return '#t:' + n.nodeValue;
    if (n.nodeType === 1) return n.outerHTML;
    return '#o:' + n.nodeType;
  }
  function hasExtLive(n) {
    return !!(n && n.nodeType === 1 && ((n.matches && n.matches(EXT_LIVE_SEL)) || (n.querySelector && n.querySelector(EXT_LIVE_SEL))));
  }
  function ensureFirstDivGuard(textEl) {
    if (!textEl) return;
    const firstDiv = textEl.querySelector(':scope > div');
    if (!firstDiv || firstDiv.classList.contains('lz-first-guard')) return;
    if (firstDiv.matches(SLOT_CONTENT + ', [data-lz-zone]') || firstDiv.querySelector(SLOT_CONTENT + ', [data-lz-zone]')) {
      const guard = textEl.querySelector(':scope > .lz-first-guard') || el('div', { class: 'lz-first-guard', hidden: true, 'aria-hidden': 'true' });
      textEl.prepend(guard);
    }
  }
  function resetStaleChatu8Markers(textEl) {
    if (!textEl || textEl.querySelector('.image-tag-button, .st-chatu8-image-button, .st-chatu8-image-container')) return;
    if (textEl.dataset) {
      if ('chatu8Processed' in textEl.dataset) delete textEl.dataset.chatu8Processed;
      if ('chatu8ContentLength' in textEl.dataset) delete textEl.dataset.chatu8ContentLength;
    }
    for (const attr of [...(textEl.attributes || [])]) {
      if (attr.name && attr.name.startsWith('data-tag-inserted-')) textEl.removeAttribute(attr.name);
    }
  }
  function syncSayPreservingBubble(a, b) {
    let changed = false;
    if (a.dataset.side !== b.dataset.side) { a.dataset.side = b.dataset.side; changed = true; }
    if (a.dataset.lzpTone !== b.dataset.lzpTone) { a.dataset.lzpTone = b.dataset.lzpTone; changed = true; }
    const fa = a.querySelector(':scope > .lzp-face'), fb = b.querySelector(':scope > .lzp-face');
    if (fa && fb && fa.outerHTML !== fb.outerHTML) { fa.replaceWith(fb); changed = true; }
    const na = a.querySelector(':scope > .lzp-col .lzp-say-hd'), nb = b.querySelector(':scope > .lzp-col .lzp-say-hd');
    if (na && nb && na.outerHTML !== nb.outerHTML) { na.replaceWith(nb); changed = true; }
    return changed;
  }
  function patchFlow(flow, nextNodes, preserveExt) {
    const cur = [...flow.childNodes];
    if (preserveExt && cur.length === nextNodes.length) {
      let changed = false;
      for (let i = 0; i < cur.length; i += 1) {
        const a = cur[i], b = nextNodes[i];
        if (a.nodeType === b.nodeType && nodeSig(a) === nodeSig(b)) continue;
        if (a.nodeType === 1 && b.nodeType === 1 && a.classList.contains('lzp-say') && b.classList.contains('lzp-say')) {
          if (hasExtLive(a)) {
            if (syncSayPreservingBubble(a, b)) changed = true;
            continue;
          }
          const na = a.querySelector(':scope > .lzp-col .lzp-name'), nb = b.querySelector(':scope > .lzp-col .lzp-name');
          const ba = a.querySelector(':scope > .lzp-col > .lzp-bubble'), bb = b.querySelector(':scope > .lzp-col > .lzp-bubble');
          if (ba && bb && a.dataset.side === b.dataset.side && a.hasAttribute('data-cont') === b.hasAttribute('data-cont')
            && ((na && nb && na.textContent === nb.textContent) || (!na && !nb))) {
            if (syncSayPreservingBubble(a, b)) changed = true;
            if (ba.outerHTML !== bb.outerHTML) { ba.replaceWith(bb); changed = true; }
            continue;
          }
        }
        if (hasExtLive(a)) continue;
        a.replaceWith(b);
        changed = true;
      }
      return changed;
    }
    if (preserveExt && flow.querySelector(EXT_LIVE_SEL)) {
      let changed = false;
      for (const cls of ['lzp-story', 'lzp-skill', 'lzp-qy', 'lzp-voice', 'lzp-say']) {
        const curList = cur.filter((n) => n.nodeType === 1 && n.classList.contains(cls));
        const nextList = nextNodes.filter((n) => n.nodeType === 1 && n.classList.contains(cls));
        if (curList.length !== nextList.length) continue;
        for (let i = 0; i < curList.length; i += 1) {
          const a = curList[i], b = nextList[i];
          if (nodeSig(a) === nodeSig(b)) continue;
          if (hasExtLive(a)) {
            if (cls === 'lzp-say' && syncSayPreservingBubble(a, b)) changed = true;
            continue;
          }
          a.replaceWith(b);
          changed = true;
        }
      }
      return changed;
    }
    let i = 0;
    const min = Math.min(cur.length, nextNodes.length);
    let sayPatched = false;
    while (i < min) {
      const a = cur[i], b = nextNodes[i];
      if (a.nodeType === b.nodeType && nodeSig(a) === nodeSig(b)) { i += 1; continue; }
      if (a.nodeType === 1 && b.nodeType === 1 && a.classList.contains('lzp-say') && b.classList.contains('lzp-say')
        && a.dataset.side === b.dataset.side && a.hasAttribute('data-cont') === b.hasAttribute('data-cont')) {
        const na = a.querySelector(':scope > .lzp-col .lzp-name'), nb = b.querySelector(':scope > .lzp-col .lzp-name');
        const ba = a.querySelector(':scope > .lzp-col > .lzp-bubble'), bb = b.querySelector(':scope > .lzp-col > .lzp-bubble');
        if (ba && bb && ((na && nb && na.textContent === nb.textContent) || (!na && !nb))) {
          if (syncSayPreservingBubble(a, b)) sayPatched = true;
          if (ba.outerHTML !== bb.outerHTML) { ba.replaceWith(bb); sayPatched = true; }
          i += 1;
          continue;
        }
      }
      break;
    }
    if (i === cur.length && i === nextNodes.length) return sayPatched;
    while (flow.childNodes.length > i) flow.lastChild.remove();
    if (i < nextNodes.length) flow.append(...nextNodes.slice(i));
    return true;
  }
  function slotBucket(mes) {
    let m = streamCache.get(mes);
    if (!m) { m = new Map(); streamCache.set(mes, m); }
    return m;
  }
  function formatted(text, msg, id) {
    const t = String(text || '').replace(PLACEHOLDER, '');
    if (!t.trim()) return '';
    const c = ctx();
    inInnerFormat = true;
    try {
      try { if (c && typeof c.messageFormatting === 'function') return c.messageFormatting(t, msg.name, !!msg.is_system, !!msg.is_user, id); } catch (_) { /* ignore */ }
      try { if (typeof formatAsDisplayedMessage === 'function') return formatAsDisplayedMessage(t, { message_id: id }); } catch (_) { /* ignore */ }
      const p = D.createElement('p'); p.textContent = t; return p.outerHTML;
    } finally {
      inInnerFormat = false;
    }
  }
  // 在每层 AI 回复末尾挂载 [data-lz-snap]，与 龙族状态栏 状态栏宿主.js 第 525 行快照徽章位无缝对接
  function ensureSlot(textEl, id) {
    if (textEl.querySelector(':scope > [data-lz-snap]')) return;
    textEl.append(el('div', { class: 'lz-snap-slot', 'data-lz-snap': String(id) }));
  }
  function proseNodes(text, msg, id, partNo, _look, streaming) {
    const clean = String(text || '').replace(PLACEHOLDER, '');
    if (!clean.trim()) return [];
    if (Prose) {
      try {
        const base = `${chatKey()}:${id}:${msg.swipe_id || 0}:${partNo}`;
        return Prose.build(clean, {
          format: (src) => formatted(src, msg, id),
          stat: statFor(id),
          acts: ACTS,
          catalog: CATALOG,
          hudFaces: hudFaces(),
          chosen: workshopChosen(),
          persona: persona(),
          floor: base,
          playAt: (key) => playAt(key, id),
          streaming: !!streaming,
        });
      } catch (e) { console.error(`[${NAME}] 第 ${id} 层正文没画出来，按酒馆原样显示`, e); }
    }
    const box = D.createElement('div');
    box.innerHTML = formatted(clean, msg, id);
    return [...box.childNodes];
  }

  let warnedNoSlot = false;
  function fillSlots(mes, textEl, raw, msg, id, look) {
    let slots = [...textEl.querySelectorAll(SLOT_CONTENT)];
    if (!slots.length && W[FMT_HOOK] && textEl.__lzReformatted !== raw) {
      const c = ctx();
      if (c && typeof c.messageFormatting === 'function') {
        try {
          textEl.__lzReformatted = raw;
          textEl.innerHTML = c.messageFormatting(raw, msg.name, !!msg.is_system, !!msg.is_user, id);
          mes.__lzNotifiedSrc = '';
          slots = [...textEl.querySelectorAll(SLOT_CONTENT)];
        } catch (_) { /* ignore */ }
      }
    }
    if (!slots.length) {
      if (!warnedNoSlot) {
        warnedNoSlot = true;
        const text = '回复里有 <content>，但卡里的“龙族正文区”显示正则未生效（角色正则未允许或被关闭）。本层先按严格 <content> 切片回退渲染；建议在正则设置中启用本角色正则。';
        console.warn(`[${NAME}]`, text);
        try { if (W.toastr && W.toastr.warning) W.toastr.warning(text, NAME, { timeOut: 12000 }); } catch (_) { /* ignore */ }
      }
      return false;
    }
    const now = look || currentLook();
    const keeps = currentKeeps();
    const keepsKey = keeps ? `${+!!keeps.think}${+!!keeps.interleave}${+!!keeps.type}` : '';
    const inners = [...raw.matchAll(CONTENT_ALL)].map((m) => ({ body: m[1], closed: !!m[2] }));
    const recentFloor = id >= chat().length - 2;
    const isLast = id === chat().length - 1;
    const genNow = isHostGenerating();
    const bucket = isLast ? slotBucket(mes) : null;
    const srcParts = [];
    let textRebuilt = false;
    let domChanged = false;
    slots.forEach((slot, i) => {
      const entry = inners[i] || { body: '', closed: true };
      const inner = cleanPresetTags(excludeFloorText(entry.body, exclusion), keeps);
      const isStreaming = genNow && isLast && !entry.closed;
      const live = recentFloor ? statVersion : (slot.__lzLiveVer ?? 0);
      const textKey = [inner, msg.swipe_id || 0, keepsKey, isStreaming ? 1 : 0].join('\u0000');
      const src = [textKey, now.key, live].join('\u0000');
      srcParts.push(src);
      const sKey = `${id}:c${i}`;
      slot.dataset.lzpKey = sKey;
      let flow = slot.querySelector(':scope > .lzp-flow');
      if (slot.classList && slot.classList.contains('lz-raw-fallback')) {
        slot.classList.remove('lz-raw-fallback');
        if (!flow) slot.replaceChildren();
        domChanged = true;
      }
      let restored = false;
      if (!flow && bucket && bucket.has(sKey)) {
        const cached = bucket.get(sKey);
        if (cached && cached.flow) {
          const restoreKids = [];
          if (cached.orn) restoreKids.push(cached.orn);
          restoreKids.push(cached.flow);
          if (cached.ctrl) restoreKids.push(cached.ctrl);
          slot.replaceChildren(...restoreKids);
          flow = cached.flow;
          restored = true;
          domChanged = true;
        }
      }
      if (slot.__lzSrc !== src || !flow) {
        const sameText = slot.__lzTextKey === textKey && !!flow;
        if (!flow) {
          flow = el('div', { class: 'lzp-flow' });
          slot.replaceChildren(flow);
        }
        const nextNodes = proseNodes(inner, msg, id, i, now, isStreaming);
        if (sameText && flow.childNodes.length) {
          if (patchFlow(flow, nextNodes, true)) domChanged = true;
        } else if (isLast && (genNow || restored || flow.childNodes.length)) {
          if (patchFlow(flow, nextNodes, false)) domChanged = true;
        } else {
          flow.replaceChildren(...nextNodes);
          domChanged = true;
        }
        if (!sameText) textRebuilt = true;
        slot.__lzTextKey = textKey;
        slot.__lzLiveVer = live;
        slot.__lzSrc = src;
      }
      if (Prose) Prose.look(slot, now);
      if (bucket) {
        bucket.set(sKey, {
          flow,
          orn: slot.querySelector(':scope > .lzp-orn'),
          ctrl: slot.querySelector(':scope > .lzp-ctrl'),
        });
      }
    });
    const floorStat = statFor(id);
    const updGuardKey = makeSpoilerGuard(floorStat).key;
    const blocks = [...raw.matchAll(UPD_ALL)].map((m) => ({ block: m[1], closed: !!m[2] }));
    [...textEl.querySelectorAll(SLOT_UPD)].forEach((slot, i) => {
      const part = blocks[i];
      const src = part ? `${part.closed}\u0000${updGuardKey}\u0000${part.block}` : '';
      srcParts.push(src);
      if (slot.__lzSrc === src) return;
      slot.replaceChildren(...(part ? [card(part, floorStat)] : []));
      slot.__lzSrc = src;
      domChanged = true;
    });
    if (domChanged) mes.__lzNotifiedSrc = '';
    if (textEl.dataset.lzpTheme && Prose) Prose.look(textEl, null);
    ensureFirstDivGuard(textEl);
    if (textRebuilt) resetStaleChatu8Markers(textEl);
    syncReview(textEl, raw);
    syncBattleWidgets(textEl, id);
    if (!genNow || !isLast) ensureSlot(textEl, id);
    if (isLast && genNow) pinStreamHeight(textEl);
    else if (streamFloor.textEl === textEl && !isStreamActive()) releaseStreamFloor(true);
    syncStreamingMirror(mes, textEl, now);
    const notifyKey = domChanged || !mes.__lzNotifiedSrc ? srcParts.join('\u0001') : mes.__lzNotifiedSrc;
    notifyFrontend(mes, textEl, id, notifyKey);
    return true;
  }

  function plainNodes(text, msg, id) {
    const clean = String(text || '').replace(PLACEHOLDER, '');
    if (!clean.trim()) return [];
    const box = D.createElement('div');
    box.innerHTML = formatted(clean, msg, id);
    return [...box.childNodes];
  }
  function process(mes, look) {
    if (!mes || !mes.isConnected) return;
    const id = Number(mes.getAttribute('mesid'));
    if (!Number.isInteger(id) || mes.getAttribute('is_user') === 'true' || mes.getAttribute('is_system') === 'true') return;
    const textEl = mes.querySelector('.mes_text');
    if (!textEl || textEl.querySelector('textarea')) return;
    const msg = chat()[id];
    if (!msg || msg.is_user || msg.is_system) return;
    const raw = String(msg.extra && typeof msg.extra.display_text === 'string' ? msg.extra.display_text : msg.mes == null ? '' : msg.mes);
    if (id === 0 && raw.includes('<开局创建角色>')) return;
    if (HAS_CONTENT.test(raw) && fillSlots(mes, textEl, raw, msg, id, look)) return;
    const keeps = currentKeeps();
    const keepsKey = keeps ? `${+!!keeps.think}${+!!keeps.interleave}${+!!keeps.type}` : '';
    const shown = cleanPresetTags(excludeFloorText(raw, exclusion), keeps);
    const zoned = HAS_CONTENT.test(shown);
    if (zoned || shown !== raw || shown.includes(OPEN) || HAS_PLACEHOLDER.test(shown) || seen.has(textEl)) {
      const now = look || currentLook();
      const isLast = id === chat().length - 1;
      const genNow = isHostGenerating();
      const zLive = zoned ? (id >= chat().length - 2 ? statVersion : (textEl.__lzZoneLiveVer ?? 0)) : 0;
      const zoneTextKey = [shown, msg.swipe_id || 0, keepsKey, zoned && genNow && isLast ? 1 : 0].join('\u0000');
      const src = [zoneTextKey, zoned ? now.key : '', zLive].join('\u0000');
      if (seen.get(textEl) !== src || ((!genNow || !isLast) && !textEl.querySelector(':scope > [data-lz-snap]'))) {
        const sameZoneText = zoned && textEl.__lzZoneTextKey === zoneTextKey;
        const liveZones = sameZoneText ? [...textEl.querySelectorAll('[data-lz-zone]')] : [];
        if (sameZoneText && liveZones.length) {
          let zi = 0;
          splitBlocks(shown).forEach((part, i) => {
            if (part.block != null) return;
            let k = 0;
            for (const m of part.text.matchAll(CONTENT_ALL)) {
              const box = liveZones[zi++];
              const flow = box && box.querySelector(':scope > .lzp-flow');
              if (box && flow) {
                const isStreaming = genNow && isLast && !m[2];
                const nextNodes = proseNodes(m[1], msg, id, `${i}.${k}`, now, isStreaming);
                patchFlow(flow, nextNodes, true);
                if (Prose) Prose.look(box, now);
              }
              k += 1;
            }
          });
          textEl.__lzZoneLiveVer = zLive;
          seen.set(textEl, src);
          mes.__lzNotifiedSrc = '';
        } else {
          const bucket = zoned && isLast ? slotBucket(mes) : null;
          const floorStat = statFor(id);
          const nodes = [];
          splitBlocks(shown).forEach((part, i) => {
            if (part.block != null) nodes.push(card(part, floorStat));
            else if (!zoned) nodes.push(...plainNodes(part.text, msg, id));
            else {
              let pos = 0, k = 0;
              for (const m of part.text.matchAll(CONTENT_ALL)) {
                nodes.push(...plainNodes(part.text.slice(pos, m.index), msg, id));
                const isStreaming = genNow && isLast && !m[2];
                const zKey = `${id}:z${i}.${k}`;
                const cached = bucket && bucket.get(zKey);
                let flow, box;
                const nextNodes = proseNodes(m[1], msg, id, `${i}.${k}`, now, isStreaming);
                if (cached && cached.box && cached.flow) {
                  box = cached.box;
                  flow = cached.flow;
                  patchFlow(flow, nextNodes, false);
                } else {
                  flow = el('div', { class: 'lzp-flow' }, ...nextNodes);
                  box = el('div', { 'data-lz-zone': '', 'data-lzp-key': zKey }, flow);
                }
                k += 1;
                if (Prose) Prose.look(box, now);
                if (bucket) bucket.set(zKey, { box, flow });
                nodes.push(box);
                pos = m.index + m[0].length;
              }
              nodes.push(...plainNodes(part.text.slice(pos), msg, id));
            }
          });
          textEl.replaceChildren(...nodes);
          textEl.__lzZoneTextKey = zoneTextKey;
          textEl.__lzZoneLiveVer = zLive;
          if (!sameZoneText) resetStaleChatu8Markers(textEl);
          seen.set(textEl, src);
          mes.__lzNotifiedSrc = '';
        }
      } else if (zoned && Prose) {
        textEl.querySelectorAll('[data-lz-zone]').forEach((box) => Prose.look(box, now));
      }
      if (textEl.dataset.lzpTheme && Prose) Prose.look(textEl, null);
      if (zoned) ensureFirstDivGuard(textEl);
      syncReview(textEl, raw);
      syncBattleWidgets(textEl, id);
      if (!genNow || !isLast) ensureSlot(textEl, id);
      if (zoned && isLast && genNow) pinStreamHeight(textEl);
      else if (streamFloor.textEl === textEl && (!zoned || !isStreamActive())) releaseStreamFloor(true);
      notifyFrontend(mes, textEl, id, src);
      return;
    } else if (textEl.dataset.lzpTheme && Prose) Prose.look(textEl, null);
    if (streamFloor.textEl === textEl && !isStreamActive()) releaseStreamFloor(true);
    syncReview(textEl, raw);
    syncBattleWidgets(textEl, id);
    ensureSlot(textEl, id);
  }
  function rescan() { keepsCache = undefined; showReview = readReview(); const look = currentLook(); for (const mes of D.querySelectorAll('#chat .mes')) process(mes, look); }

  // ───────── 8. 安全发前裁剪旧更新块（严禁按文本相等误删 system/user 示范或最近 N 轮） ─────────
  function keepCount() {
    try {
      const v = getVariables({ type: 'script' })[KEEP_KEY];
      const n = Number(v);
      return Number.isFinite(n) && n >= 0 ? Math.floor(n) : DEFAULT_KEEP;
    } catch (_) { return DEFAULT_KEEP; }
  }
  const textOf = (m) => (typeof m.content === 'string' ? m.content : Array.isArray(m.content) ? m.content.filter((p) => p && p.type === 'text').map((p) => p.text).join('\n') : '');
  function mapText(m, fn) {
    if (typeof m.content === 'string') m.content = fn(m.content);
    else if (Array.isArray(m.content)) m.content.forEach((p) => { if (p && p.type === 'text' && typeof p.text === 'string') p.text = fn(p.text); });
  }
  const isRealAssistantMsg = (m) => !!(m && m.role === 'assistant' && m.name !== 'example_assistant' && !m.is_example);
  function trimChat(list, n) {
    if (!Array.isArray(list) || !list.length) return 0;
    const keepN = Number.isFinite(Number(n)) && Number(n) >= 0 ? Math.floor(Number(n)) : DEFAULT_KEEP;
    let removed = 0;
    const withBlock = [];
    list.forEach((m, i) => {
      if (isRealAssistantMsg(m) && HAS_BLOCK.test(textOf(m))) withBlock.push(i);
    });
    const keep = new Set(withBlock.slice(Math.max(0, withBlock.length - keepN)));
    for (const i of withBlock) {
      if (keep.has(i)) continue;
      mapText(list[i], (t) => t.replace(BLOCKS, () => { removed += 1; return ''; }));
    }
    list.forEach((m) => {
      if (!isRealAssistantMsg(m)) return;
      mapText(m, (t) => {
        let out = t.replace(UNCLOSED, () => { removed += 1; return ''; });
        out = out.replace(PLACEHOLDER, '');
        return out;
      });
    });
    return removed;
  }
  function trimText(prompt, n) {
    if (typeof prompt !== 'string' || !prompt) return { out: prompt, removed: 0 };
    const keepN = Number.isFinite(Number(n)) && Number(n) >= 0 ? Math.floor(Number(n)) : DEFAULT_KEEP;
    const history = chat();
    if (!history.length) return { out: prompt, removed: 0 };

    // 仅从真实聊天记录中收集历史 AI 消息，并排除任何与 user/system 原文完全一致的文本以防误伤
    const nonAiTexts = new Set();
    const aiMsgs = [];
    for (const m of history) {
      if (!m || typeof m.mes !== 'string' || !m.mes) continue;
      if (m.is_user || m.is_system) nonAiTexts.add(m.mes);
      else aiMsgs.push(m.mes);
    }
    if (!aiMsgs.length) return { out: prompt, removed: 0 };

    const withBlockIdx = [];
    aiMsgs.forEach((txt, idx) => {
      if (HAS_BLOCK.test(txt)) withBlockIdx.push(idx);
    });
    const keepAiIdx = new Set(withBlockIdx.slice(Math.max(0, withBlockIdx.length - keepN)));

    // 由尾向头严格按历史顺序定位每个 AI 消息在合并文本中的归属区间；无法确认唯一归属时宁可保留不删
    let out = prompt;
    let searchEnd = out.length;
    let removed = 0;
    for (let k = aiMsgs.length - 1; k >= 0; k -= 1) {
      let rawMes = aiMsgs[k];
      if (!rawMes) continue;
      let pos = rawMes.length <= searchEnd ? out.lastIndexOf(rawMes, searchEnd - rawMes.length) : -1;
      if (pos < 0 && HAS_PLACEHOLDER.test(rawMes)) {
        const noPh = rawMes.replace(PLACEHOLDER, '');
        if (noPh && noPh.length <= searchEnd) {
          pos = out.lastIndexOf(noPh, searchEnd - noPh.length);
          if (pos >= 0) rawMes = noPh;
        }
      }
      if (pos < 0) continue;
      // 保留区（最近 N 轮）只推进游标，绝不裁剪其 UpdateVariable（仅清理自身占位标签）
      if (keepAiIdx.has(k)) {
        if (HAS_PLACEHOLDER.test(rawMes)) {
          const cleaned = rawMes.replace(PLACEHOLDER, '');
          out = out.slice(0, pos) + cleaned + out.slice(pos + rawMes.length);
        }
        searchEnd = pos;
        continue;
      }
      // 若与 system/user 消息相同、仅为裸更新块无正文锚点、或在游标之前重复出现导致归属不明，则保守跳过绝不误删
      const hasDistinctBody = rawMes.replace(BLOCKS, '').replace(UNCLOSED, '').replace(PLACEHOLDER, '').trim().length > 0;
      const prevDup = pos > 0 ? out.lastIndexOf(rawMes, pos - 1) : -1;
      if (nonAiTexts.has(rawMes) || !hasDistinctBody || prevDup >= 0) {
        searchEnd = pos;
        continue;
      }
      if (HAS_BLOCK.test(rawMes) || UNCLOSED.test(rawMes) || HAS_PLACEHOLDER.test(rawMes)) {
        let localRemoved = 0;
        const trimmedMes = rawMes
          .replace(BLOCKS, () => { localRemoved += 1; return ''; })
          .replace(UNCLOSED, () => { localRemoved += 1; return ''; })
          .replace(PLACEHOLDER, '');
        if (trimmedMes !== rawMes) {
          out = out.slice(0, pos) + trimmedMes + out.slice(pos + rawMes.length);
          removed += localRemoved;
        }
      }
      searchEnd = pos;
    }
    return { out, removed };
  }

  // ───────── 9. “排除渲染”设置框（含“显示核心审查”开关） ─────────
  let exDialog = null;
  function closeExclusion() { if (exDialog) { try { if (exDialog.open) exDialog.close(); } catch (_) { /* ignore */ } exDialog.remove(); exDialog = null; } }
  function openExclusion(onSaved) {
    if (exDialog && exDialog.isConnected) { const first = exDialog.querySelector('input'); if (first) first.focus(); return; }
    const saved = readExclusion();
    const input = (id, value, hint) => el('input', { id, type: 'text', value, maxlength: '200', autocomplete: 'off', spellcheck: 'false', placeholder: hint });
    const start = input('lz-ex-start', saved.start, '<thinking>'), end = input('lz-ex-end', saved.end, '</thinking>');
    const reviewCheck = el('input', { id: 'lz-ex-review', type: 'checkbox' });
    reviewCheck.checked = readReview();
    const reviewRow = el('label', { class: 'lz-ex-check', for: 'lz-ex-review' },
      reviewCheck,
      el('span', { text: '显示核心审查（调试用，折叠展示 <核心审查>/<战斗审查>；AI 看不到）' }));
    const status = el('p', { role: 'status', 'aria-live': 'polite' });
    const button = (text, type) => el('button', { type: type || 'button', text });
    const save = button('保存并应用', 'submit'), clear = button('清空停用'), cancel = button('取消');
    const form = el('form', null,
      el('h2', { id: 'lz-ex-title', text: '排除渲染' }),
      el('p', { text: '填两个标签，隐藏它们包着的内容和标签本身。只填结束标签时，隐藏这一层从开头到结束标签的全部文字。' }),
      el('label', { for: 'lz-ex-start', text: '起始标签（可留空）' }), start,
      el('label', { for: 'lz-ex-end', text: '结束标签' }), end,
      reviewRow,
      el('p', { text: '只影响楼层显示，不改聊天记录，也不改发给 AI 的内容。保存后对已有和以后的楼层都生效。' }),
      status, el('footer', null, clear, cancel, save));
    const dialog = el('dialog', { id: 'lz-ex', 'aria-labelledby': 'lz-ex-title' }, form);
    let busy = false;
    async function toggleReview() {
      const checked = !!reviewCheck.checked;
      showReview = checked;
      try {
        if (typeof insertOrAssignVariables === 'function') {
          await insertOrAssignVariables({ [REVIEW_KEY]: checked }, { type: 'script' });
        }
        status.textContent = checked ? '已开启「显示核心审查」，楼层已刷新。' : '已关闭「显示核心审查」，楼层已刷新。';
        onSaved();
      } catch (e) {
        status.textContent = '切换核心审查失败：' + ((e && e.message) || '请重试');
      }
    }
    async function apply(disable) {
      if (busy) return;
      const next = disable ? { start: '', end: '' } : { start: start.value.trim(), end: end.value.trim() };
      const revOn = !!reviewCheck.checked;
      if (next.start && !next.end) { status.textContent = '请填写结束标签；只按结束标签排除时，把起始标签留空。'; end.focus(); return; }
      if (next.start && next.start === next.end) { status.textContent = '起始和结束标签要不一样。'; end.focus(); return; }
      busy = true;
      status.textContent = '正在保存…';
      try {
        if (typeof insertOrAssignVariables !== 'function') throw new Error('找不到脚本变量的保存接口，请确认酒馆助手已启用');
        await insertOrAssignVariables({ [EX_START]: next.start, [EX_END]: next.end, [REVIEW_KEY]: revOn }, { type: 'script' });
        showReview = revOn;
        closeExclusion();
        onSaved();
      } catch (e) { status.textContent = '保存失败：' + ((e && e.message) || '请重试'); } finally { busy = false; }
    }
    reviewCheck.addEventListener('change', () => { toggleReview(); });
    form.addEventListener('submit', (e) => { e.preventDefault(); apply(false); });
    clear.addEventListener('click', () => apply(true));
    cancel.addEventListener('click', closeExclusion);
    dialog.addEventListener('close', closeExclusion);
    exDialog = dialog;
    D.body.append(dialog);
    try { dialog.showModal(); } catch (_) { dialog.setAttribute('open', ''); }
    start.focus();
  }

  function warnRegexes() {
    const list = activeDisplayRegexes();
    const hit = list.filter((r) => {
      const find = String(r.find_regex || '');
      if (!W[FMT_HOOK] && /UpdateVariable/iu.test(find)) return true;
      return /StatusPlaceHolder|<\\?\/?(?:story|scene|skill)\b/iu.test(find) || (/\\\{|\{\(/u.test(find) && /[「“]/u.test(find));
    }).map((r) => `「${r.script_name || '未命名'}」`);
    if (!hit.length) return;
    const text = `这些开着的正则也在处理变量更新块、幕签、转场、能力签或对白：${hit.join('、')}。这些现在由“${NAME}”脚本渲染，建议关掉避免重复处理。`;
    console.warn(`[${NAME}]`, text);
    try { if (W.toastr && W.toastr.warning) W.toastr.warning(text, NAME, { timeOut: 15000 }); } catch (_) { /* ignore */ }
  }

  // ───────── 10. 生命周期 ─────────
  function start() {
    try { if (W[GLOBAL] && typeof W[GLOBAL].destroy === 'function') W[GLOBAL].destroy(); } catch (_) { /* ignore */ }
    const style = D.createElement('style');
    style.id = 'lz-floor-style';
    style.textContent = CSS;
    const old = D.getElementById(style.id);
    if (old) old.remove();
    D.head.append(style);
    const proseStyle = D.createElement('style');
    proseStyle.id = 'lzp-style';
    proseStyle.textContent = PROSE_CSS;
    const oldProse = D.getElementById(proseStyle.id);
    if (oldProse) oldProse.remove();
    D.head.append(proseStyle);
    loadProse();
    exclusion = readExclusion();

    let dead = false;
    const stops = [];
    const removeEv = (evName, fn) => {
      try { if (typeof eventRemoveListener === 'function') eventRemoveListener(evName, fn); } catch (_) { /* ignore */ }
      try {
        if (W && typeof W.eventRemoveListener === 'function' && W.eventRemoveListener !== (typeof eventRemoveListener === 'function' ? eventRemoveListener : null)) {
          W.eventRemoveListener(evName, fn);
        }
      } catch (_) { /* ignore */ }
      try {
        if (W && W.TavernHelper && typeof W.TavernHelper.eventRemoveListener === 'function') {
          W.TavernHelper.eventRemoveListener(evName, fn);
        }
      } catch (_) { /* ignore */ }
    };
    const on = (name, fn) => {
      if (!name || dead) return;
      try {
        const listenFn = (typeof eventOn === 'function' && eventOn)
          || (W && W.TavernHelper && typeof W.TavernHelper.eventOn === 'function' && W.TavernHelper.eventOn)
          || (W && typeof W.eventOn === 'function' && W.eventOn);
        if (typeof listenFn !== 'function') return;
        const r = listenFn(name, fn);
        stops.push(() => {
          try { if (r && typeof r.stop === 'function') r.stop(); } catch (_) { /* ignore */ }
          removeEv(name, fn);
        });
      } catch (e) { console.warn(`[${NAME}] 监听 ${name} 失败`, e); }
    };
    let timer = 0;
    let mvuDelayTimer = 0;
    const later = () => {
      if (dead || selfEmitDepth > 0) return;
      statCache.clear();
      keepsCache = undefined;
      if (!timer) {
        timer = W.setTimeout(() => {
          timer = 0;
          if (!dead) rescan();
        }, 40);
      }
    };
    const restyle = () => { version += 1; hudFacesCache = null; workshopChosenCache = null; later(); };
    const root = D.getElementById('chat');
    let lastUserInputAt = -1e9;
    let scrollGuardRaf = 0;
    const scrollTrack = { top: 0, atBottom: true, valid: false };
    function resetScrollTrack() {
      scrollTrack.top = 0; scrollTrack.atBottom = true; scrollTrack.valid = false;
      if (scrollGuardRaf && W.cancelAnimationFrame) { W.cancelAnimationFrame(scrollGuardRaf); scrollGuardRaf = 0; }
    }
    function armSendScrollGuard(ms = 1800) {
      const nowT = W.performance.now();
      streamGuardUntil = Math.max(streamGuardUntil, nowT + ms);
      if (!root) return;
      const curTop = root.scrollTop;
      const curMax = Math.max(0, root.scrollHeight - root.clientHeight);
      if (curTop > 40 || curMax - curTop < 120) {
        scrollTrack.top = Math.max(curTop, scrollTrack.valid ? scrollTrack.top : 0);
        scrollTrack.atBottom = curMax - curTop < 120 || (scrollTrack.valid && scrollTrack.atBottom && curTop === 0);
        scrollTrack.valid = true;
      }
    }

    const E = typeof tavern_events === 'object' && tavern_events ? tavern_events : {};
    ['CHARACTER_MESSAGE_RENDERED', 'MESSAGE_UPDATED', 'MESSAGE_EDITED', 'MESSAGE_SWIPED', 'MESSAGE_DELETED', 'MORE_MESSAGES_LOADED', 'CHAT_CHANGED'].forEach((k) => on(E[k], later));
    on(E.MESSAGE_SENT || 'message_sent', () => armSendScrollGuard(2200));
    on(E.USER_MESSAGE_RENDERED || 'user_message_rendered', () => {
      armSendScrollGuard(2000);
      later();
    });
    on(E.GENERATION_STARTED, (_type, _opt, dryRun) => {
      if (dryRun) return;
      generating = true;
      armSendScrollGuard(2200);
    });
    const ended = () => {
      if (generating) { generating = false; generatedAt = W.performance.now(); }
      streamGuardUntil = W.performance.now() + 300;
      releaseStreamFloor(false);
      later();
    };
    on(E.GENERATION_ENDED, ended);
    on(E.GENERATION_STOPPED, ended);
    on(E.CHAT_CHANGED, () => {
      generating = false; generatedAt = -1e9; streamGuardUntil = 0; played.clear();
      releaseStreamFloor(true);
      resetScrollTrack();
    });
    (async () => {
      try {
        if (typeof waitGlobalInitialized === 'function') await waitGlobalInitialized('Mvu');
        if (dead) return;
        const M = mvu();
        if (!M || !M.events) return;
        const bump = () => { if (dead) return; statVersion += 1; later(); };
        const onMvuUpdateEnded = () => {
          if (dead) return;
          bump();
          if (mvuDelayTimer) W.clearTimeout(mvuDelayTimer);
          mvuDelayTimer = W.setTimeout(() => {
            mvuDelayTimer = 0;
            if (!dead) bump();
          }, 900);
        };
        on(M.events.VARIABLE_INITIALIZED, bump);
        on(M.events.VARIABLE_UPDATE_ENDED, onMvuUpdateEnded);
      } catch (_) { /* 无 MVU 时用正文补写兜底 */ }
    })();

    const syncProseLook = () => {
      if (!Prose) return;
      const now = currentLook();
      D.documentElement.dataset.lzpRoot = now.theme;
      D.documentElement.dataset.lzpHost = now.hostSurface;
      if (now.nativeBg) D.documentElement.dataset.lzpBg = 'native';
      else delete D.documentElement.dataset.lzpBg;
      D.querySelectorAll('#chat [data-lzp-theme]').forEach((s) => Prose.look(s, now));
    };
    syncProseLook();
    const onThemeRegistryChanged = () => { syncProseLook(); restyle(); };
    W.addEventListener('lz-ext-changed', restyle);
    W.addEventListener('lz-theme-registry-changed', onThemeRegistryChanged);
    W.addEventListener('lz-prose-prefs-changed', syncProseLook);
    W.addEventListener('lzp-prefs-changed', syncProseLook);
    // 统一事件驱动同步头像与换肤（同窗口靠 lz-hud-faces-changed / lz-workshop-avatars-changed，跨标签靠 storage，零轮询）
    const onHudFacesChanged = () => { restyle(); };
    W.addEventListener('lz-hud-faces-changed', onHudFacesChanged);
    W.addEventListener('lz-workshop-avatars-changed', onHudFacesChanged);
    const onStorage = (e) => {
      if (!e || e.key === HUD_STORE_KEY) restyle();
      else if (e.key === PROSE_KEY) syncProseLook();
    };
    W.addEventListener('storage', onStorage);
    try { if (typeof getButtonEvent === 'function') on(getButtonEvent('排除渲染'), () => openExclusion(() => { exclusion = readExclusion(); showReview = readReview(); restyle(); })); } catch (e) { console.warn(`[${NAME}] “排除渲染”按钮未挂载`, e); }

    on(E.CHAT_COMPLETION_PROMPT_READY, (data) => {
      if (!data || !Array.isArray(data.chat)) return;
      const removed = trimChat(data.chat, keepCount());
      if (removed && !data.dryRun) console.info(`[${NAME}] 发给 AI 前删去 ${removed} 处旧的变量更新块，保留最近 ${keepCount()} 层`);
    });
    on(E.GENERATE_AFTER_COMBINE_PROMPTS, (data) => {
      if (!data || typeof data.prompt !== 'string') return;
      const r = trimText(data.prompt, keepCount());
      data.prompt = r.out;
      if (r.removed && !data.dryRun) console.info(`[${NAME}] 发给 AI 前删去 ${r.removed} 处旧的变量更新块`);
    });

    let io = null;
    const observedMes = new WeakSet();
    function watchOffscreen(mes) {
      if (!io || !mes || observedMes.has(mes)) return;
      observedMes.add(mes);
      io.observe(mes);
    }
    if (W.IntersectionObserver) {
      io = new W.IntersectionObserver((entries) => {
        const lastIdx = chat().length - 1;
        for (const ent of entries) {
          const mes = ent.target;
          const id = Number(mes.getAttribute('mesid'));
          const recent = Number.isInteger(id) && lastIdx >= 0 && id >= lastIdx - 1;
          if (ent.isIntersecting || recent) mes.removeAttribute('data-lz-offscreen');
          else mes.setAttribute('data-lz-offscreen', '1');
        }
      }, { rootMargin: '200px 0px' });
    }
    const baseRescan = rescan;
    rescan = () => {
      baseRescan();
      if (io) D.querySelectorAll('#chat .mes').forEach(watchOffscreen);
    };

    const queue = new Set();
    let mo = null;
    const SCROLL_KEYS = new Set(['PageUp', 'PageDown', 'Home', 'End', 'ArrowUp', 'ArrowDown', ' ']);
    const isEditableTarget = (t) => {
      if (!t || t.nodeType !== 1) return false;
      const tag = t.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
      return !!(t.isContentEditable || (t.closest && t.closest('textarea, input, select, [contenteditable="true"]')));
    };
    const onUserInput = (e) => {
      if (!e || !root) return;
      const t = e.target && e.target.nodeType === 1 ? e.target : (e.target && e.target.parentElement);
      if (e.type === 'wheel' || e.type === 'touchmove') {
        if (!root.contains(t)) return;
      } else if (e.type === 'pointerdown') {
        // 仅直接拖拽 #chat 原生滚动条本身才视为主动滚动；点击发送按钮或输入框绝不误关防回顶保护
        if (t !== root) return;
      } else if (e.type === 'keydown') {
        if (!SCROLL_KEYS.has(e.key) || isEditableTarget(t)) return;
      } else {
        return;
      }
      lastUserInputAt = W.performance.now();
      if (scrollGuardRaf && W.cancelAnimationFrame) { W.cancelAnimationFrame(scrollGuardRaf); scrollGuardRaf = 0; }
    };
    const USER_EVENTS = ['wheel', 'touchmove', 'pointerdown', 'keydown'];
    USER_EVENTS.forEach((ev) => D.addEventListener(ev, onUserInput, { capture: true, passive: true }));
    const onChatScroll = () => {
      if (!root) return;
      const nowT = W.performance.now();
      const top = root.scrollTop;
      const maxTop = Math.max(0, root.scrollHeight - root.clientHeight);
      const userRecent = nowT - lastUserInputAt < 400;
      if (!userRecent && isStreamActive() && scrollTrack.valid && (scrollTrack.top > 80 || scrollTrack.atBottom) && top < Math.max(40, scrollTrack.top - 60) && maxTop > 80) {
        const target = scrollTrack.atBottom ? maxTop : Math.min(scrollTrack.top, maxTop);
        if (target > top + 40) {
          root.scrollTop = target;
          if (W.requestAnimationFrame && !scrollGuardRaf) {
            scrollGuardRaf = W.requestAnimationFrame(() => {
              scrollGuardRaf = 0;
              if (dead || !root.isConnected || W.performance.now() - lastUserInputAt < 400) return;
              const nextMax = Math.max(0, root.scrollHeight - root.clientHeight);
              if (nextMax > 80 && root.scrollTop < 40) {
                root.scrollTop = scrollTrack.atBottom ? nextMax : Math.min(scrollTrack.top, nextMax);
              }
            });
          }
          return;
        }
      }
      scrollTrack.top = top;
      scrollTrack.atBottom = maxTop - top < 28;
      scrollTrack.valid = true;
    };
    if (root) {
      root.addEventListener('scroll', onChatScroll, { passive: true });
      const initMax = Math.max(0, root.scrollHeight - root.clientHeight);
      scrollTrack.top = root.scrollTop;
      scrollTrack.atBottom = initMax - root.scrollTop < 28;
      scrollTrack.valid = true;
    }
    if (root && W.MutationObserver) {
      mo = new W.MutationObserver((records) => {
        for (const r of records) {
          const t = r.target.nodeType === 1 ? r.target : r.target.parentElement;
          const thStream = t && t.closest ? t.closest('.TH-streaming') : null;
          if (thStream) {
            if (thStream.querySelector('[data-lz-content]:not([data-lzp-theme])')) {
              const m = thStream.closest('.mes');
              if (m) queue.add(m);
            }
            continue;
          }
          if (t && t.closest && t.closest(EXT_WIDGET_SEL)) continue;
          const changed = [...(r.addedNodes || []), ...(r.removedNodes || [])];
          if (r.type === 'childList' && changed.length && changed.every((n) => n.nodeType === 1 && n.matches && n.matches(EXT_WIDGET_SEL))) {
            for (const n of r.addedNodes || []) {
              if (n.nodeType === 1 && n.matches && n.matches('.TH-streaming') && n.querySelector('[data-lz-content]:not([data-lzp-theme])')) {
                const m = n.closest('.mes');
                if (m) queue.add(m);
              }
            }
            continue;
          }
          const mes = t && t.closest ? t.closest('.mes') : null;
          if (mes) queue.add(mes);
          for (const n of r.addedNodes || []) if (n.nodeType === 1) { if (n.matches && n.matches('.mes')) queue.add(n); else if (n.querySelectorAll) n.querySelectorAll('.mes').forEach((m) => queue.add(m)); }
        }
        const batch = [...queue];
        queue.clear();
        if (!batch.length || dead) return;
        const nowT = W.performance.now();
        const streamGuard = isStreamActive() && (nowT - lastUserInputAt >= 400);
        const beforeTop = root.scrollTop;
        const beforeMax = Math.max(0, root.scrollHeight - root.clientHeight);
        const jumpedBefore = streamGuard && scrollTrack.valid && scrollTrack.top > 80 && beforeTop < scrollTrack.top - 60;
        const anchorTop = jumpedBefore ? scrollTrack.top : beforeTop;
        const anchorBottom = jumpedBefore ? scrollTrack.atBottom : (beforeMax - beforeTop < 28);
        const look = currentLook();
        batch.forEach((mes) => { if (mes.isConnected) { process(mes, look); watchOffscreen(mes); } });
        if (streamGuard && anchorTop > 40) {
          const restore = () => {
            if (dead || !root.isConnected || W.performance.now() - lastUserInputAt < 400) return;
            const curMax = Math.max(0, root.scrollHeight - root.clientHeight);
            if (curMax <= 40) return;
            const curTop = root.scrollTop;
            if (anchorBottom) {
              if (curTop < Math.max(0, anchorTop - 40)) root.scrollTop = Math.max(anchorTop, curMax);
            } else if (curTop < anchorTop - 40) {
              root.scrollTop = Math.min(anchorTop, curMax);
            }
          };
          restore();
          if (W.requestAnimationFrame) {
            if (scrollGuardRaf && W.cancelAnimationFrame) W.cancelAnimationFrame(scrollGuardRaf);
            scrollGuardRaf = W.requestAnimationFrame(() => { scrollGuardRaf = 0; restore(); });
          }
        }
      });
      mo.observe(root, { childList: true, subtree: true, characterData: true });
    }

    const onPageHide = () => api.destroy();
    const api = {
      rescan,
      _beforeRegex: beforeRegex,
      destroy() {
        if (dead) return;
        dead = true;
        stops.splice(0).forEach((f) => { try { f(); } catch (_) { /* ignore */ } });
        if (mo) mo.disconnect();
        if (io) io.disconnect();
        if (timer) { W.clearTimeout(timer); timer = 0; }
        if (mvuDelayTimer) { W.clearTimeout(mvuDelayTimer); mvuDelayTimer = 0; }
        releaseStreamFloor(true);
        resetScrollTrack();
        USER_EVENTS.forEach((ev) => D.removeEventListener(ev, onUserInput, { capture: true }));
        if (root) root.removeEventListener('scroll', onChatScroll);
        pendingNotify.forEach((tid) => W.clearTimeout(tid));
        pendingNotify.clear();
        W.removeEventListener('lz-ext-changed', restyle);
        W.removeEventListener('lz-theme-registry-changed', onThemeRegistryChanged);
        W.removeEventListener('lz-hud-faces-changed', onHudFacesChanged);
        W.removeEventListener('lz-workshop-avatars-changed', onHudFacesChanged);
        W.removeEventListener('lz-prose-prefs-changed', syncProseLook);
        W.removeEventListener('lzp-prefs-changed', syncProseLook);
        W.removeEventListener('storage', onStorage);
        try { window.removeEventListener('pagehide', onPageHide); } catch (_) { /* ignore */ }
        closeExclusion();
        style.remove();
        proseStyle.remove();
        D.querySelectorAll('#chat .lz-first-guard').forEach((g) => g.remove());
        D.querySelectorAll('#chat [data-lzp-theme]').forEach((t) => {
          if (Prose && typeof Prose.look === 'function') Prose.look(t, null);
        });
        delete D.documentElement.dataset.lzpRoot;
        delete D.documentElement.dataset.lzpHost;
        delete D.documentElement.dataset.lzpBg;
        try { if (Prose && typeof Prose.detach === 'function') Prose.detach(); } catch (_) { /* ignore */ }
        try { if (Prose && W.LZProse === Prose) delete W.LZProse; } catch (_) { /* ignore */ }
        if (W[GLOBAL] === api) delete W[GLOBAL];
      },
      pure: { splitBlocks, parseBlock, card, makeSpoilerGuard, trimChat, trimText, acts: ACTS, playAt, cleanPresetTags, excludeFloorText, unwrapProtocolFences, normalizeHudFaces },
    };
    W[GLOBAL] = api;
    ensureFormatHook();
    rescan();
    warnRegexes();
    window.addEventListener('pagehide', onPageHide, { once: true });
  }

  try { start(); } catch (e) { console.error(`[${NAME}] 启动失败`, e); }
})();


// 龙族远程正文结束
