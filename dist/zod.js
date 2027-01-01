// 龙族远程正文 zod.js 2.14.0
// Upstream: https://github.com/1798547983tt/longzu-prime-scripts (2.0.0) | Adapted for 没钱上大学的我只能去屠龙了
import { registerMvuSchema } from 'https://testingcf.jsdelivr.net/gh/StageDog/tavern_resource/dist/util/mvu_zod.js';
// 龙族ZOD 2.0.0 · 由 变量系统/源码/构建.cjs 自动生成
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

/* 龙族Prime · 四槽位官方扩展主机（window.LZExt / window.__LZ_EXT__ · ADR-0009）
 * 由 龙族ZOD 启动时挂载至酒馆主窗口 W，无脚本加载先后依赖：
 *   - 扩展脚本若早于 龙族ZOD 执行，可将扩展描述项推入预注册队列，本模块启动即刻排空接管；
 *   - 统一纳管四大开放接口：
 *       1) 叙事核心（core）   —— 独立 Zod 子结构 + MVU 守卫 + 开局第 07 步卡片表单 + 状态栏交互页签 + 正文块标签
 *       2) 金手指（gf）       —— 独立 Zod 子结构 + MVU 守卫 + 最新 AI 楼层安全交互写回 act() + 开局卡片 + 状态栏页签 + 正文块标签
 *       3) 状态栏主题（bar-theme）   —— 语义令牌 + 极性继承 + 默认壁纸/纹章 + 作用域沙盒 CSS
 *       4) 正文画卷主题（prose-theme）—— 语义令牌 + 极性继承 + 版式参数 + 作用域沙盒 CSS + 第 0 毫秒流式零频闪预着色
 *   - 同时托管创意工坊零代码数据包（命格气运包 luckPacks、言灵武备包 arsenalPacks、工坊壁纸库 wallpapers），支持卸载即净。
 */
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory();
  else {
    const api = factory();
    if (root) root.LZExtHostFactory = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const EXT_ID_RE = /^[^\s/\\]{1,28}$/u;
  const DATA_STORE_KEY = 'lz-workshop-data:v1';
  const OPENING_RECORD_KEY = '龙族开局记录';
  const LOCK_TTL_MS = 20000;

  function isPlainObj(v) {
    return !!v && typeof v === 'object' && !Array.isArray(v);
  }

  function clone(v) {
    return v === undefined ? undefined : JSON.parse(JSON.stringify(v));
  }

  function resolveSource(opts, item) {
    const raw = (opts && opts.source) || (item && item.source) || 'script';
    return String(raw).trim() || 'script';
  }

  function createLZExtHost(deps = {}) {
    const {
      W: passedW,
      dragon,
      themeSandbox,
      hostZ,
      hostEventOn,
      hostEventRemoveListener,
      hostGetVariables,
      hostReplaceVariables,
    } = deps;

    const W = passedW || (() => {
      try {
        if (typeof window !== 'undefined' && window.parent && window.parent !== window && window.parent.document) {
          return window.parent;
        }
      } catch (_) {}
      return typeof window !== 'undefined' ? window : globalThis;
    })();
    const D = W && W.document ? W.document : null;
    const MapCtor = (W && W.Map) || Map;

    const themes = themeSandbox && typeof themeSandbox.installThemeRegistry === 'function'
      ? themeSandbox.installThemeRegistry(W)
      : (W && W.__LZ_THEMES__) || null;

    const extRoot = (W && isPlainObj(W.__LZ_EXT__)) ? W.__LZ_EXT__ : {};
    extRoot.version = 1;
    const ensureMap = (k) => {
      if (!extRoot[k] || typeof extRoot[k].get !== 'function') extRoot[k] = new MapCtor();
      return extRoot[k];
    };
    const cores = ensureMap('cores');
    const gfs = ensureMap('gfs');
    const luckPacks = ensureMap('luckPacks');
    const arsenalPacks = ensureMap('arsenalPacks');
    const wallpapers = ensureMap('wallpapers');
    if (W) W.__LZ_EXT__ = extRoot;

    function emit(name, detail) {
      if (!W || typeof W.dispatchEvent !== 'function') return;
      try {
        const CEv = W.CustomEvent || (typeof CustomEvent === 'function' ? CustomEvent : null);
        if (CEv) W.dispatchEvent(new CEv(name, { detail }));
      } catch (_) {}
    }

    function notifyChanged(detail) {
      emit('lz-ext-registry-changed', detail);
      emit('lz-ext-changed', detail);
      try {
        if (W.LZBar && typeof W.LZBar.refresh === 'function') {
          W.LZBar.refresh(detail && detail.reload ? { reload: true } : undefined);
        }
      } catch (_) {}
      try { if (W.__LZ_OPENING_HOST__ && typeof W.__LZ_OPENING_HOST__.mount === 'function') W.__LZ_OPENING_HOST__.mount(); } catch (_) {}
    }

    function persistDataPacks() {
      try {
        if (!W || !W.localStorage) return;
        const payload = {
          luck: [...luckPacks.entries()],
          arsenal: [...arsenalPacks.entries()],
          wallpapers: [...wallpapers.entries()],
        };
        W.localStorage.setItem(DATA_STORE_KEY, JSON.stringify(payload));
      } catch (_) {}
    }

    // 启动即恢复本地已装的工坊纯数据包（命格气运、言灵武备、壁纸），保留 source 元数据
    try {
      const rawData = W && W.localStorage && W.localStorage.getItem(DATA_STORE_KEY);
      if (rawData) {
        const parsed = JSON.parse(rawData);
        for (const [k, v] of Array.isArray(parsed?.luck) ? parsed.luck : []) {
          if (k && isPlainObj(v)) luckPacks.set(k, { source: 'script', ...v });
        }
        for (const [k, v] of Array.isArray(parsed?.arsenal) ? parsed.arsenal : []) {
          if (k && isPlainObj(v)) arsenalPacks.set(k, { source: 'script', ...v });
        }
        for (const [k, v] of Array.isArray(parsed?.wallpapers) ? parsed.wallpapers : []) {
          if (k && isPlainObj(v)) wallpapers.set(k, { source: 'script', ...v });
        }
      }
    } catch (_) {}

    function makeDragonHelpers(d) {
      return d ? {
        DB: d.DB,
        resolveName: d.resolveName,
        rank: d.rank,
        powerAt: d.powerAt,
      } : {};
    }

    // 龙族ZOD 单独重载时，自动向新 dragon 实例补注册已挂载的核心/金手指并更新注销句柄，防重载后失活
    if (dragon && typeof dragon.registerExtension === 'function') {
      for (const [slotLabel, map] of [['叙事核心', cores], ['金手指', gfs]]) {
        for (const [id, rec] of map.entries()) {
          if (!rec) continue;
          try {
            if (typeof rec._rebindDragon === 'function') {
              rec._rebindDragon(dragon);
            } else if (rec.schema && typeof rec.schema.safeParse === 'function') {
              const rd = rec.def || {};
              const bindTo = (nextDragon) => {
                if (typeof rec._dragonUnreg === 'function') {
                  try { rec._dragonUnreg(); } catch (_) {}
                }
                const nh = makeDragonHelpers(nextDragon);
                rec._dragonUnreg = nextDragon && typeof nextDragon.registerExtension === 'function'
                  ? nextDragon.registerExtension(slotLabel, id, rec.schema, {
                      derive: typeof rd.derive === 'function' ? (d, s, old) => rd.derive(d, s, old, nh) : undefined,
                      settle: typeof rd.settle === 'function' ? (d, s, old) => rd.settle(d, s, old, nh) : undefined,
                      project: typeof rd.project === 'function' ? (d, s) => rd.project(d, s, nh) : undefined,
                    })
                  : () => {};
              };
              bindTo(dragon);
              rec._rebindDragon = bindTo;
              if (typeof rec.destroy === 'function' && !rec._wrappedDestroy) {
                const origDestroy = rec.destroy;
                rec._wrappedDestroy = true;
                rec.destroy = (dOpts) => {
                  if (typeof rec._dragonUnreg === 'function') {
                    try { rec._dragonUnreg(); } catch (_) {}
                    rec._dragonUnreg = () => {};
                  }
                  return origDestroy(dOpts);
                };
              }
            }
          } catch (e) {
            console.warn(`[LZExt] 龙族ZOD 重载后自动补注册 ${slotLabel}「${id}」失败`, e);
          }
        }
      }
    }

    function ctxOf() {
      try { return W && W.SillyTavern && W.SillyTavern.getContext ? W.SillyTavern.getContext() : null; } catch (_) { return null; }
    }

    function mvuOf(sw) {
      return (sw && sw.Mvu) || (W && W.Mvu) || null;
    }

    function callGetVars(sw, opt) {
      for (const fn of [sw && sw.getVariables, hostGetVariables, W && W.getVariables, W && W.TavernHelper && W.TavernHelper.getVariables]) {
        if (typeof fn !== 'function') continue;
        try { return fn(opt); } catch (_) {}
      }
      return {};
    }

    function openingRecord(sw) {
      try {
        const v = callGetVars(sw, { type: 'chat' });
        const r = v && v[OPENING_RECORD_KEY];
        return isPlainObj(r) ? r : null;
      } catch (_) { return null; }
    }

    function latestAiFloor(sw) {
      const c = ctxOf();
      const list = c && Array.isArray(c.chat) ? c.chat : [];
      for (let i = list.length - 1; i >= 0; i -= 1) {
        const m = list[i];
        if (!m || m.is_user || m.is_system) continue;
        try {
          const M = mvuOf(sw);
          const v = M && typeof M.getMvuData === 'function'
            ? M.getMvuData({ type: 'message', message_id: i })
            : callGetVars(sw, { type: 'message', message_id: i });
          if (v && isPlainObj(v.stat_data) && v.stat_data.时空) {
            return { floor: i, data: v, stat: v.stat_data };
          }
        } catch (_) {}
      }
      // 0 楼兜底（刚开局尚未发送第 1 楼时允许查看与交互）
      if (list.length > 0) {
        try {
          const M = mvuOf(sw);
          const v0 = M && typeof M.getMvuData === 'function'
            ? M.getMvuData({ type: 'message', message_id: 0 })
            : callGetVars(sw, { type: 'message', message_id: 0 });
          if (v0 && isPlainObj(v0.stat_data) && v0.stat_data.时空) {
            return { floor: 0, data: v0, stat: v0.stat_data };
          }
        } catch (_) {}
      }
      return null;
    }

    async function writeFloor(sw, floor, data) {
      const M = mvuOf(sw);
      if (M && typeof M.replaceMvuData === 'function') {
        await M.replaceMvuData(data, { type: 'message', message_id: floor });
        return;
      }
      for (const rep of [sw && sw.replaceVariables, hostReplaceVariables, W && W.replaceVariables, W && W.TavernHelper && W.TavernHelper.replaceVariables]) {
        if (typeof rep === 'function') {
          await rep(data, { type: 'message', message_id: floor });
          return;
        }
      }
      throw new Error('未检测到 Mvu.replaceMvuData 或 replaceVariables 接口');
    }

    function disabledReason() {
      try {
        if (W && W.LZBar && W.LZBar.state && W.LZBar.state.floor != null) {
          return '当前正在回看历史楼层快照（只读），请先切回最新楼层再操作';
        }
      } catch (_) {}
      if (D && D.body && D.body.dataset && D.body.dataset.generating === 'true') {
        return 'AI 正在生成正文，请等本轮完成后再操作';
      }
      return '';
    }

    function activeSlotName(kind, sw) {
      const slotKey = kind === 'core' ? '叙事核心' : '金手指';
      const hit = latestAiFloor(sw);
      const fromStat = hit && hit.stat && hit.stat[slotKey] && hit.stat[slotKey].名称;
      if (typeof fromStat === 'string' && fromStat.trim()) return fromStat.trim();
      const rec = openingRecord(sw);
      const fromRec = rec && rec[slotKey];
      return typeof fromRec === 'string' ? fromRec.trim() : '';
    }

    function inlineCaptureTarget(floor) {
      const c = ctxOf() || {};
      const chat = Array.isArray(c.chat) ? c.chat : [];
      const chatId = String((typeof c.getCurrentChatId === 'function' ? c.getCurrentChatId() : null) ?? c.chatId ?? c.chat_id ?? '');
      const charId = String(c.characterId ?? c.this_chid ?? '');
      const mes = floor != null && floor >= 0 ? chat[floor] : null;
      const swipeId = mes && mes.swipe_id != null ? mes.swipe_id : 0;
      return { charId, chatId, floor, mesId: floor, swipeId, hasChat: chat.length > 0, mesExists: !!mes };
    }

    function captureFloorTarget(floor) {
      const c = ctxOf();
      const inlineSnap = inlineCaptureTarget(floor);
      let sharedSnap = null;
      try {
        const dict = W && W.__LZ_SHARED_DICT__;
        if (dict && typeof dict.captureTarget === 'function') {
          const arg = c
            ? { ...c, characterId: inlineSnap.charId, chatId: inlineSnap.chatId, mesId: floor, swipeId: inlineSnap.swipeId }
            : { charId: inlineSnap.charId, chatId: inlineSnap.chatId, mesId: floor, swipeId: inlineSnap.swipeId };
          sharedSnap = dict.captureTarget(arg);
        }
      } catch (_) {
        sharedSnap = null;
      }
      return { inlineSnap, sharedSnap };
    }

    function assertFloorTarget(snap, floor) {
      if (!snap) return;
      const c = ctxOf();
      const cur = inlineCaptureTarget(floor);
      if (snap.sharedSnap) {
        const dict = W && W.__LZ_SHARED_DICT__;
        if (dict && typeof dict.assertSameTarget === 'function') {
          const arg = c
            ? { ...c, characterId: cur.charId, chatId: cur.chatId, mesId: floor, swipeId: cur.swipeId }
            : { charId: cur.charId, chatId: cur.chatId, mesId: floor, swipeId: cur.swipeId };
          const ok = dict.assertSameTarget(snap.sharedSnap, arg);
          if (ok === false) throw new Error('目标聊天或楼层已切换，已中止写回');
        }
      }
      if (snap.inlineSnap) {
        const prev = snap.inlineSnap;
        if (prev.charId !== cur.charId || prev.chatId !== cur.chatId) {
          throw new Error('角色或聊天已切换，已中止写回');
        }
        if (prev.hasChat && (!cur.hasChat || prev.floor !== cur.floor || (prev.mesExists && !cur.mesExists) || prev.swipeId !== cur.swipeId)) {
          throw new Error('目标楼层或分支已变更，已中止写回');
        }
      }
    }

    function removeHostEventListener(sw, evName, fn) {
      if (!evName || typeof fn !== 'function') return;
      for (const rem of [
        sw && typeof sw.eventRemoveListener === 'function' ? sw.eventRemoveListener.bind(sw) : null,
        typeof hostEventRemoveListener === 'function' ? hostEventRemoveListener : null,
        W && W.TavernHelper && typeof W.TavernHelper.eventRemoveListener === 'function' ? W.TavernHelper.eventRemoveListener.bind(W.TavernHelper) : null,
        W && typeof W.eventRemoveListener === 'function' ? W.eventRemoveListener.bind(W) : null,
        typeof eventRemoveListener === 'function' ? eventRemoveListener : null,
      ]) {
        if (!rem) continue;
        try { rem(evName, fn); } catch (_) {}
      }
    }

    function mountModule(kind, rawDef, opts = {}) {
      if (!isPlainObj(rawDef)) throw new TypeError(`${kind} 扩展定义须为对象`);
      const id = String(rawDef.id ?? rawDef.名称 ?? '').trim();
      if (!id || !EXT_ID_RE.test(id)) {
        throw new Error(`扩展 id「${id}」无效（须为 1～28 字且不含空白或斜杠）`);
      }
      const sw = opts.scriptWin || null;
      const zInst = (sw && sw.z) || hostZ;
      if (typeof rawDef.schema !== 'function' && typeof rawDef.schema?.safeParse !== 'function') {
        throw new Error(`扩展「${id}」缺少 schema 定义`);
      }
      const zodSchema = typeof rawDef.schema === 'function' ? rawDef.schema(zInst) : rawDef.schema;
      if (!zodSchema || typeof zodSchema.safeParse !== 'function') {
        throw new Error(`扩展「${id}」schema 未返回有效的 Zod 结构`);
      }

      const map = kind === 'core' ? cores : gfs;
      const slotLabel = kind === 'core' ? '叙事核心' : '金手指';
      if (map.has(id)) {
        try { map.get(id).destroy({ silent: true }); } catch (_) {}
      }

      // 1. 注册到 DragonVariables 内核（由 ZOD 统一维护单一 MVU Schema 与 createGame / settle / 修档 / projection 全链路）
      let helpers = makeDragonHelpers(dragon);
      let unregisterDragon = () => {};
      function rebindDragon(nextDragon) {
        try { unregisterDragon(); } catch (_) {}
        helpers = makeDragonHelpers(nextDragon);
        unregisterDragon = nextDragon && typeof nextDragon.registerExtension === 'function'
          ? nextDragon.registerExtension(slotLabel, id, zodSchema, {
              derive: typeof rawDef.derive === 'function' ? (d, s, old) => rawDef.derive(d, s, old, helpers) : undefined,
              settle: typeof rawDef.settle === 'function' ? (d, s, old) => rawDef.settle(d, s, old, helpers) : undefined,
              project: typeof rawDef.project === 'function' ? (d, s) => rawDef.project(d, s, helpers) : undefined,
            })
          : () => {};
      }
      rebindDragon(dragon);

      let destroyed = false;
      let writing = false;
      let writingSince = 0;
      let writeSeq = 0;
      let lockTimer = 0;
      let mountedUi = null;
      const stops = [];

      const clearLockTimer = () => {
        if (lockTimer) {
          try { ((W && W.clearTimeout) || clearTimeout)(lockTimer); } catch (_) {}
          lockTimer = 0;
        }
      };

      // 2. 最新 AI 楼层安全交互写入器 act()（含目标一致性校验、20s 自动解锁、withLzLock 兼容与 allowDealDraft 正门修档）
      async function act(action, payload = {}) {
        if (destroyed) return { ok: false, why: '扩展已卸载' };
        const why = disabledReason();
        if (why) return { ok: false, why };
        if (writing) {
          if (Date.now() - writingSince < LOCK_TTL_MS) {
            return { ok: false, why: '上一项操作正在写入，请稍候' };
          }
          clearLockTimer();
          writing = false;
          writingSince = 0;
        }
        const hit = latestAiFloor(sw);
        if (!hit || !hit.stat) return { ok: false, why: '当前聊天尚未初始化楼层变量' };
        if ((hit.stat[slotLabel]?.名称 || '') !== id) {
          return { ok: false, why: `当前聊天未启用${slotLabel}「${id}」` };
        }
        if (typeof rawDef.act !== 'function') {
          return { ok: false, why: `扩展「${id}」未定义交互动作 ${action}` };
        }

        const runCore = async () => {
          const mySeq = ++writeSeq;
          writing = true;
          writingSince = Date.now();
          clearLockTimer();
          lockTimer = ((W && W.setTimeout) || setTimeout)(() => {
            if (writeSeq === mySeq) {
              writing = false;
              writingSince = 0;
              lockTimer = 0;
            }
          }, LOCK_TTL_MS);

          try {
            const targetSnap = captureFloorTarget(hit.floor);
            const before = clone(hit.stat);
            const draftStat = clone(hit.stat);
            draftStat[slotLabel] = draftStat[slotLabel] || { 名称: id, 数据: {} };
            const curParsed = zodSchema.safeParse(draftStat[slotLabel].数据 || {});
            draftStat[slotLabel].数据 = curParsed.success ? curParsed.data : {};

            const res = await rawDef.act(action, payload, {
              stat: draftStat,
              data: draftStat[slotLabel].数据,
              floor: hit.floor,
              W,
              D,
              helpers,
            });
            if (res && res.ok === false) return res;

            const checked = zodSchema.safeParse(draftStat[slotLabel].数据);
            if (!checked.success) return { ok: false, why: '操作结果未通过扩展变量结构校验' };
            draftStat[slotLabel].数据 = checked.data;

            let finalStat = draftStat;
            if (W && W.DragonVariables && typeof W.DragonVariables.修档 === 'function' && before.结算?.楼层) {
              finalStat = W.DragonVariables.修档(before, draftStat, { allowDealDraft: true });
              // 兼容未支持 allowDealDraft 参数的旧版 ZOD 内核
              const dealsChanged = isPlainObj(draftStat.交易) && JSON.stringify(draftStat.交易) !== JSON.stringify(before.交易 || {});
              if ((res?.preserveDeals || dealsChanged) && isPlainObj(draftStat.交易)) {
                const finalDeals = isPlainObj(finalStat?.交易) ? finalStat.交易 : {};
                const revertedByOldKernel =
                  JSON.stringify(finalDeals) === JSON.stringify(before.交易 || {}) &&
                  JSON.stringify(finalDeals) !== JSON.stringify(draftStat.交易);
                if (revertedByOldKernel) {
                  finalStat.交易 = clone(draftStat.交易);
                  if (isPlainObj(draftStat.主角?.契约)) finalStat.主角.契约 = clone(draftStat.主角.契约);
                  if (typeof rawDef.derive === 'function') {
                    const derived = rawDef.derive(clone(finalStat[slotLabel].数据), finalStat, before[slotLabel]?.数据, helpers);
                    const reparsed = zodSchema.safeParse(derived ?? finalStat[slotLabel].数据);
                    if (reparsed.success) finalStat[slotLabel].数据 = reparsed.data;
                  }
                }
              }
            }

            if (destroyed) return { ok: false, why: '扩展已卸载' };
            if (writeSeq !== mySeq) return { ok: false, why: '写入已超时并被后续操作取代' };
            assertFloorTarget(targetSnap, hit.floor);

            const nextWrapper = Object.assign({}, hit.data, { stat_data: finalStat });
            await writeFloor(sw, hit.floor, nextWrapper);
            try { if (W.LZBar && typeof W.LZBar.refresh === 'function') W.LZBar.refresh({ reload: true }); } catch (_) {}
            emit('lz-ext-changed', { kind, id, action, reload: true });
            return { ok: true, ...(isPlainObj(res) ? res : {}), floor: hit.floor, stat: finalStat };
          } finally {
            if (writeSeq === mySeq) {
              clearLockTimer();
              writing = false;
              writingSince = 0;
            }
          }
        };

        try {
          const dict = W && W.__LZ_SHARED_DICT__;
          if (dict && typeof dict.withLzLock === 'function') {
            return await dict.withLzLock(W, `lz-ext:${kind}:${id}`, runCore, LOCK_TTL_MS);
          }
          return await runCore();
        } catch (e) {
          return { ok: false, why: String(e?.message || e) };
        }
      }

      const bridge = Object.freeze({
        id,
        kind,
        act,
        disabledReason,
        refreshBar: (rOpts) => { try { W.LZBar?.refresh?.(rOpts); } catch (_) {} },
      });

      function mountUi() {
        if (mountedUi || destroyed) return;
        let styleEl = null;
        if (D && D.head && typeof rawDef.css === 'string' && rawDef.css.trim()) {
          const sid = `lz-ext-style-${kind}-${id}`;
          const old = D.getElementById ? D.getElementById(sid) : null;
          if (old && typeof old.remove === 'function') old.remove();
          styleEl = D.createElement('style');
          styleEl.id = sid;
          styleEl.textContent = rawDef.css;
          if (typeof D.head.append === 'function') D.head.append(styleEl);
          else if (typeof D.head.appendChild === 'function') D.head.appendChild(styleEl);
        }
        const barMap = W ? (W.__LZ_BAR_EXT__ || (W.__LZ_BAR_EXT__ = new MapCtor())) : null;
        const proseMap = W ? (W.__LZ_PROSE_BLOCKS__ || (W.__LZ_PROSE_BLOCKS__ = new MapCtor())) : null;
        const barKey = `${kind}:${id}`;
        let barSpec = null;
        if (barMap && (typeof rawDef.page === 'function' || isPlainObj(rawDef.bar))) {
          const baseBar = isPlainObj(rawDef.bar) ? rawDef.bar : {};
          const tabName = baseBar.tab || rawDef.页签 || slotLabel;
          barSpec = {
            ...baseBar,
            kind,
            extId: id,
            slot: slotLabel,
            tab: tabName,
            when: (st) => !!(st && st[slotLabel] && st[slotLabel].名称 === id),
            page: (st, kit) => (baseBar.page || rawDef.page)(st?.[slotLabel]?.数据 || {}, st, kit, bridge),
          };
          barMap.set(barKey, barSpec);
        }
        const registeredTags = [];
        if (proseMap && isPlainObj(rawDef.blocks)) {
          for (const [tag, renderer] of Object.entries(rawDef.blocks)) {
            if (!tag || tag === '气运' || typeof renderer !== 'function') continue;
            proseMap.set(tag, renderer);
            registeredTags.push([tag, renderer]);
          }
        }
        mountedUi = { styleEl, barKey, barSpec, registeredTags };
        emit('lz-ext-changed', { kind, id, mounted: true });
      }

      function unmountUi() {
        if (!mountedUi) return;
        const { styleEl, barKey, barSpec, registeredTags } = mountedUi;
        mountedUi = null;
        try {
          if (styleEl && typeof styleEl.remove === 'function') styleEl.remove();
          if (W && W.__LZ_BAR_EXT__ && W.__LZ_BAR_EXT__.get(barKey) === barSpec) W.__LZ_BAR_EXT__.delete(barKey);
          if (W && W.__LZ_PROSE_BLOCKS__) {
            for (const [tag, fn] of registeredTags) {
              if (W.__LZ_PROSE_BLOCKS__.get(tag) === fn) W.__LZ_PROSE_BLOCKS__.delete(tag);
            }
          }
        } catch (_) {}
        emit('lz-ext-changed', { kind, id, mounted: false });
      }

      function syncMountState() {
        if (destroyed) return;
        // 只要注册了就挂载样式与 __LZ_BAR_EXT__.when 按需激活守卫，确保切聊天时零闪烁无缝响应
        if (!mountedUi) mountUi();
        else if (activeSlotName(kind, sw) === id) {
          try { if (typeof rawDef.onSync === 'function') rawDef.onSync(latestAiFloor(sw)?.stat || null, bridge); } catch (_) {}
        }
      }

      const evOn = (sw && typeof sw.eventOn === 'function') ? sw.eventOn : hostEventOn;
      if (typeof evOn === 'function') {
        const tev = (sw && sw.tavern_events) || (W && W.tavern_events) || {};
        for (const evKey of ['CHAT_CHANGED', 'MESSAGE_RECEIVED', 'MESSAGE_SWIPED', 'MESSAGE_UPDATED', 'MESSAGE_DELETED']) {
          const evName = tev[evKey] || evKey.toLowerCase();
          try {
            const onEv = () => syncMountState();
            const r = evOn(evName, onEv);
            stops.push(() => {
              try {
                if (typeof r === 'function') r();
                else if (r && typeof r.stop === 'function') r.stop();
              } catch (_) {}
              removeHostEventListener(sw, evName, onEv);
            });
          } catch (_) {}
        }
      }

      if (sw && sw !== W && typeof sw.addEventListener === 'function') {
        try {
          const onBye = () => destroy();
          sw.addEventListener('pagehide', onBye, { once: true });
          sw.addEventListener('unload', onBye, { once: true });
          stops.push(() => {
            try { sw.removeEventListener('pagehide', onBye); } catch (_) {}
            try { sw.removeEventListener('unload', onBye); } catch (_) {}
          });
        } catch (_) {}
      }

      function destroy(dOpts = {}) {
        if (destroyed) return;
        destroyed = true;
        clearLockTimer();
        writing = false;
        writingSince = 0;
        for (const st of stops.splice(0)) { try { st(); } catch (_) {} }
        try { unregisterDragon(); } catch (_) {}
        unmountUi();
        if (map.get(id) === rec) map.delete(id);
        if (!dOpts.silent) notifyChanged({ kind, id, action: 'destroy' });
      }

      const rec = {
        kind,
        id,
        def: {
          ...rawDef,
          id,
          标题: rawDef.标题 || rawDef.全名 || id,
          简介: rawDef.简介 || rawDef.述 || rawDef.说明 || '',
          签: Array.isArray(rawDef.签) ? rawDef.签 : [],
          页签: rawDef.页签 || (isPlainObj(rawDef.bar) && rawDef.bar.tab) || slotLabel,
          工坊: !!rawDef.工坊,
        },
        schema: zodSchema,
        act,
        bridge,
        refresh: syncMountState,
        destroy,
        _rebindDragon: rebindDragon,
      };
      map.set(id, rec);
      syncMountState();
      notifyChanged({ kind, id, action: 'register' });
      return rec;
    }

    function register(kind, def, opts = {}) {
      if (kind === 'core' || kind === '叙事核心') return mountModule('core', def, opts);
      if (kind === 'gf' || kind === '金手指') return mountModule('gf', def, opts);
      if (kind === 'bar-theme' || kind === '状态栏主题') {
        if (!themes) throw new Error('主题沙盒尚未初始化');
        return themes.registerBar(def, opts);
      }
      if (kind === 'prose-theme' || kind === '正文主题') {
        if (!themes) throw new Error('主题沙盒尚未初始化');
        return themes.registerProse(def, opts);
      }
      throw new Error(`未知的 LZExt 扩展类型：${kind}`);
    }

    const hostApi = Object.freeze({
      version: 1,
      register,
      registerCore: (def, opts) => mountModule('core', def, opts),
      registerGf: (def, opts) => mountModule('gf', def, opts),
      registerBarTheme: (def, opts) => themes && themes.registerBar(def, opts),
      registerProseTheme: (def, opts) => themes && themes.registerProse(def, opts),
      unregisterTheme: (target, id, opts) => themes && themes.unregister(target, id, opts),
      listCores: () => [...cores.values()].map((r) => r.def),
      listGfs: () => [...gfs.values()].map((r) => r.def),
      getCore: (id) => cores.get(id) || null,
      getGf: (id) => gfs.get(id) || null,
      listBarThemes: () => (themes ? themes.listBar() : []),
      listProseThemes: () => (themes ? themes.listProse() : []),
      registerLuckPack(packId, pack, opts = {}) {
        if (!packId || !isPlainObj(pack) || !Array.isArray(pack.词条)) throw new Error('命格气运包格式不正确');
        const id = String(packId);
        const source = resolveSource(opts, pack);
        luckPacks.set(id, { ...clone(pack), source });
        if (opts.persist !== false) persistDataPacks();
        if (!opts.silent) notifyChanged({ kind: 'luck', id, source, action: 'register' });
        return (uOpts = opts) => hostApi.unregisterLuckPack(id, uOpts);
      },
      unregisterLuckPack(packId, opts = {}) {
        const id = String(packId);
        const prev = luckPacks.get(id);
        const ok = luckPacks.delete(id);
        if (ok && opts.persist !== false) persistDataPacks();
        if (ok && !opts.silent) notifyChanged({ kind: 'luck', id, source: prev?.source || 'script', action: 'unregister' });
        return ok;
      },
      listLuckPacks: () => [...luckPacks.entries()].map(([id, p]) => ({ source: 'script', ...p, id })),
      registerArsenalPack(packId, pack, opts = {}) {
        if (!packId || !isPlainObj(pack)) throw new Error('言灵武备包格式不正确');
        const id = String(packId);
        const source = resolveSource(opts, pack);
        arsenalPacks.set(id, { ...clone(pack), source });
        if (opts.persist !== false) persistDataPacks();
        if (!opts.silent) notifyChanged({ kind: 'arsenal', id, source, action: 'register' });
        return (uOpts = opts) => hostApi.unregisterArsenalPack(id, uOpts);
      },
      unregisterArsenalPack(packId, opts = {}) {
        const id = String(packId);
        const prev = arsenalPacks.get(id);
        const ok = arsenalPacks.delete(id);
        if (ok && opts.persist !== false) persistDataPacks();
        if (ok && !opts.silent) notifyChanged({ kind: 'arsenal', id, source: prev?.source || 'script', action: 'unregister' });
        return ok;
      },
      listArsenalPacks: () => [...arsenalPacks.entries()].map(([id, p]) => ({ source: 'script', ...p, id })),
      registerWallpaper(wpId, meta, opts = {}) {
        if (!wpId || !isPlainObj(meta) || !meta.url) throw new Error('工坊壁纸项缺少 url');
        const id = String(wpId);
        const source = resolveSource(opts, meta);
        wallpapers.set(id, {
          label: String(meta.label || meta.名称 || id),
          url: String(meta.url),
          kind: meta.kind || 'wallpaper',
          source,
        });
        if (opts.persist !== false) persistDataPacks();
        if (!opts.silent) notifyChanged({ kind: 'wallpaper', id, source, action: 'register' });
        return (uOpts = opts) => hostApi.unregisterWallpaper(id, uOpts);
      },
      unregisterWallpaper(wpId, opts = {}) {
        const id = String(wpId);
        const prev = wallpapers.get(id);
        const ok = wallpapers.delete(id);
        if (ok && opts.persist !== false) persistDataPacks();
        if (ok && !opts.silent) notifyChanged({ kind: 'wallpaper', id, source: prev?.source || 'script', action: 'unregister' });
        return ok;
      },
      listWallpapers: () => [...wallpapers.entries()].map(([id, w]) => ({ source: 'script', ...w, id })),
      unregisterBySource(kind, source, opts = {}) {
        const targetSource = String(source || '').trim();
        if (!targetSource) return 0;
        const kindList = Array.isArray(kind) ? kind : [kind];
        const mapByKind = {
          luck: luckPacks,
          luckPacks,
          arsenal: arsenalPacks,
          arsenalPacks,
          wallpaper: wallpapers,
          wallpapers,
        };
        const targetMaps = new Set();
        for (const k of kindList) {
          if (k === 'all' || k === '*') {
            targetMaps.add(luckPacks);
            targetMaps.add(arsenalPacks);
            targetMaps.add(wallpapers);
          } else if (mapByKind[k]) {
            targetMaps.add(mapByKind[k]);
          }
        }
        let removed = 0;
        for (const m of targetMaps) {
          for (const [k, v] of [...m.entries()]) {
            if (((v && v.source) || 'script') === targetSource) {
              m.delete(k);
              removed += 1;
            }
          }
        }
        if (removed > 0 && opts.persist !== false) persistDataPacks();
        if (removed > 0 && !opts.silent) {
          notifyChanged({ kind: Array.isArray(kind) ? kind.join(',') : String(kind), source: targetSource, action: 'unregisterBySource', count: removed });
        }
        return removed;
      },
      flushDataPacks(opts = {}) {
        if (opts.persist !== false) persistDataPacks();
        if (!opts.silent) {
          notifyChanged({ kind: opts.kind || 'data-packs', source: opts.source || '', action: 'flush' });
        }
        return true;
      },
      themes,
    });

    if (W) {
      W.LZExt = hostApi;
      W.registerLZExt = (kind, def, opts) => hostApi.register(kind, def, opts);
      // 排空早于 龙族ZOD 执行的扩展脚本排队项（动态属性键避免被工坊静态正则误判为扩展脚本）
      const queueKey = '__LZ_EXT_' + 'QUEUE__';
      const q = Array.isArray(W[queueKey]) ? W[queueKey].splice(0) : [];
      for (const item of q) {
        try {
          if (Array.isArray(item)) hostApi.register(item[0], item[1], item[2]);
          else if (typeof item === 'function') item(hostApi);
        } catch (e) {
          console.error('[LZExt] 排空预注册扩展失败', e);
        }
      }
    }

    return hostApi;
  }

  return { EXT_ID_RE, DATA_STORE_KEY, OPENING_RECORD_KEY, createLZExtHost };
});

function createDragon(z, DB) {
'use strict';
const own = (o, k) => o != null && Object.hasOwn(o, k);
const obj = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
const ZW_RE = /[\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g;
const stripZw = (x) => String(x ?? '').replace(ZW_RE, '');
const safeKey = (k) => {
  if (typeof k !== 'string') return false;
  const s = stripZw(k).trim();
  return s !== '' && !['__proto__', 'constructor', 'prototype'].includes(s);
};
const entries = (o) => Object.entries(o || {}).filter(([k]) => safeKey(k));
const copy = (x) =>
  x === undefined ? undefined : JSON.parse(JSON.stringify(x, (k, v) => (!k || safeKey(k) ? v : undefined)));
const clamp = (x, a = 0, b = 100) => Math.max(a, Math.min(b, x));
const unique = (a) => [...new Set(a.filter((x) => x != null && x !== ''))];
const round = (x) => Math.round(x * 1e6) / 1e6;
const clean = (x) =>
  stripZw(x)
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\s_-]/g, '');
const split = (x) =>
  stripZw(x || '')
    .split(/[、,，|]/)
    .map((s) => s.trim())
    .filter(Boolean);
const volumes = ["0","1","2","3","4","5","6","7","8","9","10","11","12"];
const branch = (v) => (v.endsWith('A') ? '旧版线' : v === '4B' ? '重启线' : '共享');
const pathFor = (b) => volumes.filter((v) => branch(v) === '共享' || branch(v) === b);
const events = DB.events.map(([卡号, 幕ID, 日期, 结束日, 轮回段, 时层, 标题, 场景], i) => ({
  卡号,
  幕ID,
  日期,
  结束日,
  轮回段,
  时层,
  标题,
  场景,
  卷: 幕ID.split('/')[0],
  i,
}));
const byId = Object.fromEntries(events.map((e) => [e.卡号, e]));
const acts = Object.fromEntries(Object.keys(DB.stages).map((id) => [id, events.filter((e) => e.幕ID === id)]));
const volumeEvents = Object.fromEntries(volumes.map((v) => [v, events.filter((e) => e.卷 === v)]));
const validAct = (id) => own(acts, id);
function iso(x) {
  if (x === '神话纪元') return x;
  if (typeof x !== 'string') return;
  const m = String(x)
    .normalize('NFKC')
    .trim()
    .match(/^(公元前|-|公元)?(\d{1,4})[年/.-](\d{1,2})[月/.-](\d{1,2})日?$/);
  if (!m || +m[2] === 0) return;
  const bce = m[1] === '-' || m[1] === '公元前',
    y = bce ? 1 - m[2] : +m[2],
    mo = +m[3],
    d = +m[4];
  const last = [
    0,
    31,
    y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0) ? 29 : 28,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31,
  ];
  if (!last[mo] || d < 1 || d > last[mo]) return;
  return (bce ? '-' : '') + m[2].padStart(4, '0') + '-' + m[3].padStart(2, '0') + '-' + m[4].padStart(2, '0');
}
function day(s) {
  if (s === '神话纪元') return -Infinity;
  if (!iso(s)) return NaN;
  const [y, m, d] = s.replace(/^-/, '').split('-').map(Number);
  const date = new Date(0);
  date.setUTCFullYear(s[0] === '-' ? 1 - y : y, m - 1, d);
  return date.getTime() / 86400000;
}
function clock(s) {
  if (!s) return '';
  if (typeof s !== 'string') return;
  const m = String(s)
    .normalize('NFKC')
    .match(/^(\d{1,2}):(\d{2})$/);
  if (m && +m[1] < 24 && +m[2] < 60) return m[1].padStart(2, '0') + ':' + m[2];
}
const personas = new Map();
for (const [name, ids] of entries(DB.aliases)) {
  const key = clean(name);
  personas.set(key, unique([...(personas.get(key) || []), ...ids]));
}
const NON_MERGE_ACTORS = new Set(['三无少女', '王将影武者', '王将替身']);
const EXTRA_NAME_MAP = {
  凯撒: '恺撒·加图索',
  恺撒会长: '恺撒·加图索',
  凯撒会长: '恺撒·加图索',
  绘梨衣: '上杉绘梨衣',
  小怪兽: '上杉绘梨衣',
  上杉家主: '上杉绘梨衣',
  诺诺: '陈墨瞳',
  诺诺师姐: '陈墨瞳',
  红发师姐: '陈墨瞳',
  '路鸣泽(堂弟)': '路鸣泽·堂弟',
  胖堂弟: '路鸣泽·堂弟',
  堂弟路鸣泽: '路鸣泽·堂弟',
  魔鬼路鸣泽: '路鸣泽',
  明非: '路明非',
  路师兄: '路明非',
  路主席: '路明非',
  子航: '楚子航',
  楚会长: '楚子航',
  芬格尔师兄: '芬格尔·冯·弗林斯',
  狗仔师兄: '芬格尔·冯·弗林斯',
  稚生: '源稚生',
  源局长: '源稚生',
  象龟: '源稚生',
  稚女: '源稚女',
  琉璃: '源稚女',
  越师傅: '上杉越',
  恩曦: '苏恩曦',
  虾米: '夏弥',
  夏弥师妹: '夏弥',
  耶梦加德: '夏弥',
  雷娜塔: '零',
  守夜人副校长: '弗拉梅尔',
  曼因: '曼施坦因',
  '卡尔·德·曼施坦因': '曼施坦因',
  老古: '古德里安',
  富山: '富山雅史',
  富山教员: '富山雅史',
  老赫尔佐格: '老赫尔佐格博士',
  邦达列夫少校: '赫尔佐格',
  少校邦达列夫: '赫尔佐格',
  克格勃少校邦达列夫: '赫尔佐格',
  伊丽莎白: '伊丽莎白·洛朗',
  洛朗小姐: '伊丽莎白·洛朗',
  张伯伦: '张伯伦少校',
  夏洛: '夏洛子爵',
  甘贝特: '甘贝特侯爵',
  马耶克: '马耶克勋爵',
  晓樯: '苏晓樯',
  小天女: '苏晓樯',
  淼淼: '柳淼淼',
  雯雯: '陈雯雯',
  文学社社长: '陈雯雯',
  拉面师傅: '上杉越',
  拉面老爹: '上杉越',
  前代影皇: '上杉越',
  薯片妞: '苏恩曦',
  长腿妞: '酒德麻衣',
  副校长: '弗拉梅尔',
  守夜人: '弗拉梅尔',
  诺玛主机: '诺玛',
  诺玛EVA: '诺玛',
  EVA: '诺玛',
  Eva: '诺玛',
  小魔鬼: '路鸣泽',
  零号: '路鸣泽',
  天照命: '源稚生',
  风纪主任: '曼施坦因',
  施耐德: '冯·施耐德',
  执行部部长: '冯·施耐德',
  校长: '希尔伯特·让·昂热',
  昂热校长: '希尔伯特·让·昂热',
  老唐: '诺顿',
  '罗纳德·唐': '诺顿',
  橘政宗: '赫尔佐格',
  邦达列夫: '赫尔佐格',
  风间琉璃: '源稚女',
  梦貘: '源稚女',
  '路鸣泽（堂弟）': '路鸣泽·堂弟',
  狮心会副会长: '苏茜',
  秘书帕西: '帕西·加图索',
  快手汉高: '汉高',
  洛朗女爵: '伊丽莎白·洛朗',
  亚纪: '酒德亚纪',
  楚师兄: '楚子航',
  杀胚: '楚子航',
  红发巫女: '陈墨瞳',
  红发巫女公主: '上杉绘梨衣',
  冰山女王: '零',
  镜瞳少女: '零',
  废柴师兄: '芬格尔·冯·弗林斯',
  肯德基先生: '芬格尔·冯·弗林斯',
  陈先生: '陈墨瞳之父',
  独眼神王: '奥丁',
  佐伯龙治: '乌鸦',
};
const HONORIFIC_PREFIX_RE = /^(?:克格勃少校|少校|中校|上校|将军|校长|副校长|老院长|大家长|局长|副部长|部长|会长|副会长|导师|教授|专员)(?=.{2,})/u;
const HONORIFIC_SUFFIX_RE = /(?<=.{2,})(?:少校|中校|上校|少尉|中尉|上尉|将军|教授|导师|教员|老师|师兄|师姐|师妹|师弟|学长|学姐|会长|副会长|大家长|家主|局长|专员|组长|先生|小姐|女士|大人)$/u;
function resolveName(x) {
  if (!x || typeof x !== 'string') return '';
  const name = stripZw(x).trim();
  if (!name) return '';
  if (own(DB.cast, name)) return name;
  if (NON_MERGE_ACTORS.has(name)) return name;
  if (own(EXTRA_NAME_MAP, name)) return EXTRA_NAME_MAP[name];
  const ids = personas.get(clean(name));
  if (ids?.length === 1) return ids[0];
  const stripped = name.replace(HONORIFIC_PREFIX_RE, '').replace(HONORIFIC_SUFFIX_RE, '').trim();
  if (stripped && stripped !== name && !NON_MERGE_ACTORS.has(stripped)) {
    if (own(DB.cast, stripped)) return stripped;
    if (own(EXTRA_NAME_MAP, stripped)) return EXTRA_NAME_MAP[stripped];
    const subIds = personas.get(clean(stripped));
    if (subIds?.length === 1) return subIds[0];
  }
  return name;
}
const ALIAS = {
  现实主线: '现实|主线|现实世界',
  尼伯龙根幻境: '尼伯龙根|尼布龙根|幻境',
  神话纪元: '神话|神话时代',
  历史往事: '往事|历史',
  读档循环: '循环|读档',
  世界γ线: '伽马线|γ线|gamma线',
  重启线: '重启|B|新版|4B|重启版',
  旧版线: '旧版|旧|A|4A|5A|连载',
  共享: '主干|未选|共通',
  常规: '正常|普通|标准|常规制式',
  精良: '精工特配',
  传奇炼金: '七宗罪级',
  王权级: '神明炼金',
  神话级: '龙王权柄',
  近战搏杀: '近战杀伤',
  防御再生: '躯体强度',
  精神与炼金: '精神感知|炼金武装',
  宿命: '劫数',
  α: 'alpha|阿尔法|α线',
  β: 'beta|贝塔|β线',
  γ: 'gamma|伽马|γ线|世界γ线',
  人类: '普通人|普通人类|凡人|人',
  混血种: '混血|龙血混血种|混血人类',
  纯血龙族: '纯血龙类|龙族|纯血龙|龙类',
  死侍: '尸守|死侍化',
  亚龙种: '亚龙',
  未知: '不明|无评级',
  已发生: '发生|完成|已完成',
  未发生: '未完成|待发生',
  已改写: '改写|改变|扭转',
  无法发生: '不可能|作废|取消',
  常规交锋: '攻击|常规|普通攻击',
  全力强攻: '强攻|猛攻',
  防守掩护: '防守|格挡|防御',
  强行突围: '逃跑|撤退|脱离',
  动用底牌: '爆发|底牌',
  游斗蓄势: '游斗|蓄势',
  彩: '彩色|七彩',
  金: '金色',
  红: '红色',
  黄: '黄色',
  紫: '紫色',
  白: '白色',
  厄: '厄运',
  绝: '绝命|死劫',
  穿越者: '穿越|异界来客',
  原住民: '本地人|原生',
  课单: '训练簿|训练',
  叙事: '自由|叙事升级',
  开启: '已开启|激活|开',
  关闭: '已关闭|未开启|关',
  在途: '途中|移动中|行驶中',
  抵达: '已抵达|到达',
  演习: '演练|训练|非致命',
  一度: '一度暴血|一度爆血|1度|1',
  二度: '二度暴血|二度爆血|2度|2',
  三度: '三度暴血|三度爆血|3度|3',
  四度: '四度暴血|四度爆血|4度|4',
  未开启: '无|关闭|0|未暴血',
};
const FIELD_ALIAS = {
  地点: '位置|所在地|当前位置',
  日期: '外界日期|当前日期|公历日期',
  时刻: '时间|外界时刻',
  当前卷: '卷|卷号',
  正典分支: '分支|世界线分支',
  主角: '玩家|角色',
  姓名: '名字|名称',
  种属: '生命种属|种族',
  体能开发: '体能|体能开发度',
  稳定开发: '血统开发度|稳定血统开发度',
  血统纯度: '纯度',
  临界血限: '血限',
  侵蚀度: '侵蚀|龙化侵蚀度',
  暴血: '爆血|暴血深度',
  言灵: '言灵槽',
  秘术与体术: '技能|体术',
  装备: '武装|炼金武装',
  契约: '生命契约|权柄融合',
  资源: '资源与伤势',
  体魄: 'hp|生命体魄|气血|生命值',
  精神: 'san|精神意志|精神稳定',
  龙血活性: '活性',
  言灵负荷: '负荷|言灵余热',
  好感: '好感度',
  信任: '信任度',
  羁绊: '羁绊值',
  情意: '情意值',
  数量: '个数|count',
  人物: '在场人物',
  金手指: '外挂',
  组织: '势力|宗门',
  行囊: '背包',
  美元: 'usd|美金',
  人民币: 'cny|rmb|元',
  日元: 'jpy|日圆',
};
const synonyms = (table) =>
  Object.fromEntries(Object.entries(table).flatMap(([k, v]) => v.split('|').map((s) => [clean(s), k])));
const fieldNames = synonyms(FIELD_ALIAS);
function enumValue(vals, x) {
  if (!['number', 'string'].includes(typeof x)) return;
  const s = clean(x);
  const exact = vals.find((v) => clean(v) === s);
  if (exact !== undefined) return exact;
  if (vals === volumes || vals.includes('4A'))
    return vals.find((v) => clean(v) === s.replace(/^第?卷?/, '').replace(/卷$/, ''));
  if (vals.includes('S')) return vals.find((v) => clean(v) === s.replace(/级$/, ''));
  const matches = vals.filter((v) => (ALIAS[v] || '').split('|').some((a) => a && clean(a) === s));
  if (matches.length === 1) return matches[0];
}
function numberValue(x) {
  if (typeof x === 'number') return Number.isFinite(x) ? x : undefined;
  if (typeof x !== 'string') return;
  const s = x
    .normalize('NFKC')
    .trim()
    .replace(/(?<=\d),(?=\d{3}(\D|$))/g, '')
    .replace(/[%点级]$/, '');
  if (/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(s) && Number.isFinite(+s)) return +s;
}
function boolValue(x) {
  if (typeof x === 'boolean') return x;
  if (!['string', 'number'].includes(typeof x)) return;
  const s = clean(x);
  if (/^(true|1|是|有|开|开启|是的|启用|已开启|yes|on|在场|激活)$/.test(s)) return true;
  if (/^(false|0|否|无|关|关闭|未开启|禁用|no|off|离场|未激活)$/.test(s)) return false;
}

const anchors = Object.freeze([
  100, 150, 225, 350, 500, 700, 1000, 1400, 2000, 2800, 4000, 6000, 9000, 13500, 20000, 42000, 64000, 100000,
  160000, 250000, 400000, 1000000, 1600000, 4000000, 6400000, 10000000, 16000000, 40000000, 72000000, 130000000,
  240000000, 450000000, 900000000, 2000000000,
]);
function powerAt(t) {
  const idx = typeof t === 'string' && DB.titles.includes(t) ? DB.titles.indexOf(t) : numberValue(t);
  if (idx == null || idx < 0 || idx > 33) return null;
  const i = Math.floor(idx);
  return i === 33 ? anchors[i] : anchors[i] * (anchors[i + 1] / anchors[i]) ** (idx - i);
}
function rank(p) {
  const n = clamp(Number.isFinite(p) ? p : 0, 0, Number.MAX_SAFE_INTEGER);
  const i = Math.max(
    0,
    anchors.findLastIndex((a) => n >= a),
  );
  const ref = i === 33 || n <= 100 ? i : i + Math.log(n / anchors[i]) / Math.log(anchors[i + 1] / anchors[i]);
  return {
    数值: n,
    档位: String(i).padStart(2, '0'),
    称谓: DB.titles[i],
    参考阶数: ref,
    超顶倍率: n > anchors[33] ? n / anchors[33] : null,
  };
}
const dimensions = ['无', '极弱', '弱', '中', '强', '极强'];
const levels = [0, 10, 30, 50, 75, 95];
// 序列仅作知识属性。官方《言灵周期表》与连载/修订各版存在异文，首项放官方标准序列，多个候选时不替使用者强裁单一值。
const spellBook = {
  冬: [[1], '言灵威能', '青铜与火'],
  催眠: [[14], '精神与炼金', '白王精神'],
  阴雷: [[17], '言灵威能', '天空与风'],
  蛇: [[18, 19, 14], '战术素养', '天空与风'],
  钥匙: [[22], '精神与炼金', '白王精神'],
  王之侍: [[27, 28], '近战搏杀', '黑王衍生'],
  炽日: [[28], '言灵威能', '青铜与火'],
  阴流: [[35], '速度机动', '天空与风'],
  鬼魂: [[37], '战术素养', '白王精神'],
  戒律: [[39, 80, 107], '精神与炼金', '精神封禁'],
  镰鼬: [[59], '战术素养', '天空与风'],
  天演: [[66, 70, 33], '战术素养', '白王精神'],
  冥照: [[69, 54, 57], '速度机动', '海洋与水'],
  吸血镰: [[71], '言灵威能', '天空与风'],
  刹那: [[72], '速度机动', '天空与风'],
  风王之瞳: [[74], '言灵威能', '天空与风'],
  无尘之地: [[81, 68], '防御再生', '天空与风'],
  剑御: [[82, 83], '言灵威能', '青铜与火'],
  时间零: [[84], '速度机动', '时间权柄'],
  青铜御座: [[87], '防御再生', '青铜与火'],
  君焰: [[89], '言灵威能', '青铜与火'],
  王权: [[91], '言灵威能', '白王皇血'],
  因陀罗: [[94], '言灵威能', '天空与风'],
  天地为炉: [[96], '精神与炼金', '青铜与火'],
  黑日: [[110], '言灵威能', '青铜与火'],
  审判: [[111], '言灵威能', '白王'],
  莱茵: [[112, 113], '言灵威能'],
  烛龙: [[114], '言灵威能', '青铜与火'],
  归墟: [[115], '言灵威能', '海洋与水'],
  湿婆业舞: [[117], '言灵威能', '大地与山'],
  神谕: [[121], '精神与炼金', '白王'],
  精神侧写: [[], '精神与炼金', '特殊精神天赋'],
  镜瞳: [[], '精神与炼金', '白王精神'],
  金刚界: [[], '防御再生', '大地与山'],
  鬼胜: [[], '近战搏杀', '白王皇血'],
  不要死: [[], '防御再生', '魔鬼契约'],
  风暴角: [[], '言灵威能', '天空与风'],
  梦貘: [[], '精神与炼金', '白王精神'],
  皇帝: [[], '精神与炼金', '黑王'],
  九婴: [[], '言灵威能', '海洋与水'],
};
function fillSpell(s, key, input) {
  const name = (s.名称 || key).replace(/^言灵[·・:：\s]*/, '').trim();
  const row = own(spellBook, name) ? spellBook[name] : null;
  s.名称 = name;
  s.能力ID = row ? '言灵/' + name : '自创/' + key;
  s.候选序列 = row?.[0]?.slice() || [];
  if (!row) return;
  if (s.序列 == null && row[0].length === 1) s.序列 = row[0][0];
  if (!s.王系 && row[2]) s.王系 = row[2];
  if (!own(input, '方向') && row[1]) s.方向 = row[1];
  if (!own(input, '高危') && (s.序列 >= 89 || ['君焰', '王权', '因陀罗', '天地为炉', '黑日', '审判', '风暴角', '梦貘', '莱茵', '烛龙', '归墟', '湿婆业舞', '神谕', '皇帝'].includes(name))) s.高危 = true;
  if (!s.危险等级 && s.高危) s.危险等级 = s.序列 >= 111 || ['审判', '莱茵', '烛龙', '归墟', '湿婆业舞', '神谕', '皇帝'].includes(name) ? '绝密' : '高危';
  if (name === '镰鼬') s.进阶 = unique([...s.进阶, '吸血镰']);
}
const depthOf = (h) => ['未开启', '一度', '二度', '三度', '四度'].indexOf(h.暴血);
const maxOf = (a, f) => a.reduce((n, v) => Math.max(n, f(v)), 0);
function bloodStatus(h) {
  const b = h.血统,
    r = h.资源,
    exempt = ['纯血龙族', '死侍'].includes(h.种属);
  const risk = exempt
    ? '不适用'
    : ['稳定', '异兆', '失衡', '深度龙化', '临界失控', '最终危机'][Math.floor(b.侵蚀度 / 20)];
  const active = Object.values(b.源流).filter((x) => x.觉醒);
  const roots = {};
  for (const x of active)
    if (safeKey(x.同源组 || x.血系)) {
      const k = x.同源组 || x.血系;
      roots[k] = Math.max(roots[k] || 0, x.浓度);
    }
  const limit = clamp(b.临界血限 + b.血限调整);
  const exposure = b.血统纯度 == null ? null : clamp(b.血统纯度 + b.临时纯度);
  const over = exempt || exposure === null ? null : exposure > limit;
  const warnings = [
    depthOf(h) > 0 && h.暴血 + '暴血',
    over && '越过血限',
    h.黄金瞳失控 && '黄金瞳失控',
    b.血清生效 && '血清抑制',
    h.神格面具 && '神格面具',
    h.控制者 && '控制者·' + h.控制者,
    r.精神 < 25 && '精神濒危',
    r.体魄 < 30 && '重伤',
    r.言灵负荷 >= 80 && '言灵过载',
    r.龙血活性 >= 90 && '龙血躁动',
    b.侵蚀度 >= 20 && !exempt && risk,
    h.皇血解放 && '皇血解放',
    h.龙躯解放 && '龙躯解放',
  ].filter(Boolean);
  const potential = exempt || b.血统纯度 === null ? null : clamp((100 * b.血统纯度) / Math.max(1, limit));
  return {
    有效纯度: exposure,
    有效血限: limit,
    越界: over,
    开发潜力参考: potential,
    侵蚀阶段: risk,
    同源统合: roots,
    自动状态: warnings,
  };
}
function buildPower(h) {
  const b = h.血统,
    t = h.体能开发;
  const skills = Object.values(h.秘术与体术).filter((s) => s.参战);
  const gear = Object.values(h.装备).filter((w) => w.装备中 && w.完好);
  const spells = Object.values(h.言灵);
  const skill = Math.max(
    h.实战技艺,
    maxOf(skills, (s) => s.熟练度),
  );
  const c = Math.max(
    h.常备构筑,
    maxOf(
      gear.filter((w) => w.常备),
      (w) => w.发挥,
    ),
    maxOf(
      spells.filter((s) => s.常备 && !s.爆发限定),
      (s) => s.开发度,
    ),
  );
  let base = 100;
  if (h.种属 === '混血种' && b.觉醒) base = 350 + 4150 * (b.稳定开发 / 100) ** 2;
  if (h.种属 === '纯血龙族')
    base = powerAt(
      { 四代种: 13, 三代种: 15, 次代种: 16, 初代种: 21, 双生合体: 27, 白王: 31, 黑王: 33 }[h.世代] ?? 13,
    );
  if (h.种属 === '死侍') base = powerAt(h.龙形 ? 10 : 6);
  if (h.种属 === '亚龙种' || h.种属 === '特殊生命') base = 100 + 3400 * (b.稳定开发 / 100) ** 2;
  const raw = base * (1 + t / 200) * (1 + skill / 200) * (1 + c / 100);
  const dims = [
    (skill + t) / 2,
    maxOf(spells, (s) => s.开发度),
    Math.max(t, h.机动训练),
    Math.max(t, b.再生),
    Math.max(h.炼金造诣, b.控制力),
    h.战术素养,
  ];
  return { raw, base, skill, c, gear, dims };
}
function statusModifier(h) {
  const groups = new Map();
  const injury =
    h.资源.体魄 <= 0 ? 0.1 : h.资源.体魄 < 30 ? 0.35 : h.资源.体魄 < 60 ? 0.6 : h.资源.体魄 < 85 ? 0.8 : 1;
  if (injury < 1) groups.set('伤势', injury - 1);
  for (const [name, s] of entries(h.生效状态)) {
    if (!s.有效 || s.剩余回合 === 0) continue;
    const k = s.同源 || name;
    if (h.血统判定.自动状态.includes(k) || ['暴血', '契约', '龙躯', '皇血'].includes(k)) continue;
    const i = ['轻微', '一般', '强烈', '极端'].indexOf(s.强度);
    const m = s.性质 === '增益' ? [0.1, 0.2, 0.35, 0.6][i] : s.性质 === '减益' ? [-0.1, -0.2, -0.4, -0.65][i] : 0;
    if (Math.abs(m) > Math.abs(groups.get(k) || 0)) groups.set(k, m);
  }
  let bonus = 0,
    loss = 0;
  for (const v of groups.values())
    if (v > 0) bonus += v * (1 - bonus);
    else loss -= v * (1 - loss);
  return clamp((1 + bonus) * (1 - loss), 0.1, 2);
}
function combatPower(h, canonical, baseline, freePower = false) {
  const built = buildPower(h);
  const ratios = baseline && baseline !== built.raw ? built.raw / baseline : 1;
  const hasOverride = freePower && typeof h.战力覆写 === 'number' && Number.isFinite(h.战力覆写) && h.战力覆写 > 0;
  const normal = hasOverride
    ? h.战力覆写
    : freePower && (!canonical || !baseline)
      ? built.raw
      : canonical
        ? ratios === 1
          ? canonical.基准数值
          : canonical.基准数值 * ratios
        : built.raw;
  const depth = depthOf(h),
    id = canonical?.人物ID,
    v = canonical?.卷;
  const peaks = {};
  function offer(name, value, scope = '全局', active = false) {
    if (safeKey(name) && value > 0) peaks[name] = { ...rank(value), 适用: scope, 开启: active };
  }
  if (canonical) {
    const limit = canonical.可用峰值;
    const active = h.原作爆发 || (id === '楚子航' && v === '4B' && h.托管龙躯 && h.双骨刀);
    offer('原作峰值', powerAt(limit) * ratios, canonical.方向, active);
    if (id === '上杉绘梨衣' && v === '3')
      offer(
        '审判',
        powerAt(22) * ratios,
        '言灵威能',
        Object.entries(h.言灵).some(([k, s]) => s.开启 && /审判/.test(s.名称 || k)),
      );
  }
  let x = normal;
  if (depth > 0) {
    let mult = [1, 1.5, 2.5, 4.5, 8][depth];
    if (id === '楚子航') {
      const idx = [0, 14, 15, 16, 19][depth];
      x = Math.max(normal, powerAt(Math.min(idx, canonical.暴血上界)) * ratios);
    } else x = normal * mult;
  }
  if (h.皇血解放) x = Math.max(x, canonical && id === '源稚生' ? powerAt(16) * ratios : normal * 3);
  if (h.龙躯解放 && h.种属 === '纯血龙族')
    x = Math.max(x, canonical ? canonical.基准数值 * ratios : h.世代 === '初代种' ? powerAt(24) : normal * 1.5);
  if (h.双生融合) x = Math.max(x, powerAt(27));
  if (h.王座主场 && h.龙躯解放) x = Math.max(x, h.世代 === '初代种' ? powerAt(26) : normal * 1.5);
  for (const [k, a] of entries(h.权柄)) {
    offer(k, normal * a.倍率, a.方向, a.开启);
  }
  for (const [k, s] of entries(h.言灵)) {
    if (s.爆发限定 || s.倍率 > 1) offer('言灵·' + k, normal * s.倍率, s.方向, s.开启);
  }
  for (const [k, a] of entries(h.契约)) {
    if (!a.开启) continue;
    let n = normal * a.倍率;
    if (id === '路明非' && a.模板 === '魔鬼生命契约') {
      const tier = { 1: 17, 2: a.终极协同 ? 29 : 25, 3: a.终极协同 ? 29 : 25, '4A': 32, '4B': 32, '5A': 25 }[v];
      if (tier) n = powerAt(tier) * ratios;
    }
    offer('契约·' + k, n, a.方向, true);
  }
  for (const item of built.gear) if (item.激发 && item.倍率 >= 1) x = Math.max(x, normal * item.倍率);
  for (const a of Object.values(peaks)) if (a.开启 && a.适用 === '全局') x = Math.max(x, a.数值);
  let gearSuppress = 1;
  const hasExplicitSuppressStatus = entries(h.生效状态).some(
    ([sk, sv]) =>
      sv.有效 &&
      sv.剩余回合 !== 0 &&
      sv.性质 === '减益' &&
      /抑制|拘束|封禁|压制|锁血/u.test(sk + ' ' + (sv.说明 || '') + ' ' + (sv.同源 || '')),
  );
  for (const [gk, item] of entries(h.装备)) {
    if (!item || !item.装备中 || !item.完好) continue;
    if (item.倍率 > 0 && item.倍率 < 1) {
      gearSuppress *= item.倍率;
    } else if (
      item.倍率 === 1 &&
      !hasExplicitSuppressStatus &&
      /抑制环|抑制器|拘束衣|拘束具|封禁环|血统封禁|言灵封禁|压制环|锁血环|水银回路.*(?:锁|封|抑|压)/u.test(
        [gk, item.名称, item.类别, item.附加效果].filter(Boolean).join(' '),
      )
    ) {
      gearSuppress *= 0.35;
    }
  }
  const factor = h.失能 ? 0 : clamp(statusModifier(h) * gearSuppress, 0.05, 2);
  const axes = Object.fromEntries(
    DB.vector.map((k, i) => {
      const val = h.六维调整[k] ?? canonical?.向量?.[i] ?? built.dims[i];
      const action = Math.max(
        x,
        ...Object.values(peaks)
          .filter((p) => p.开启 && p.适用 === k)
          .map((p) => p.数值),
      );
      return [
        k,
        {
          程度: dimensions[levels.findLastIndex((l) => val >= l)],
          强度: val,
          行动战力: rank(action * factor).数值,
        },
      ];
    }),
  );
  return {
    常态: rank(normal),
    实战: rank(x * factor),
    条件峰值: peaks,
    六维: axes,
    临场倍率: factor,
    破防: unique(built.gear.flatMap((g) => g.破防)),
  };
}
function powerBreakdown(actorOrName, stat) {
  const s = obj(stat) ? stat : null;
  let rawActor = actorOrName;
  if (typeof actorOrName === 'string' && s) {
    const key = resolveName(actorOrName) || actorOrName;
    if (key === '主角' || key === s.主角?.姓名 || key === s.主角?.原作ID) rawActor = s.主角;
    else rawActor = s.人物?.[actorOrName] || s.人物?.[key] || s.人物归档?.[actorOrName] || s.人物归档?.[key] || null;
  }
  const src = obj(rawActor) ? rawActor : {};
  const h = {
    姓名: src.姓名 || '',
    原作ID: src.原作ID || '',
    种属: src.种属 || '人类',
    世代: src.世代 || '未知',
    血统: {
      觉醒: Boolean(src.血统?.觉醒),
      血统纯度: src.血统?.血统纯度 ?? null,
      临界血限: Number(src.血统?.临界血限 ?? 50),
      血限调整: Number(src.血统?.血限调整 ?? 0),
      临时纯度: Number(src.血统?.临时纯度 ?? 0),
      稳定开发: Number(src.血统?.稳定开发 ?? 0),
      控制力: Number(src.血统?.控制力 ?? 0),
      再生: Number(src.血统?.再生 ?? 0),
      侵蚀度: Number(src.血统?.侵蚀度 ?? 0),
      永久侵蚀: Number(src.血统?.永久侵蚀 ?? 0),
      血清生效: Boolean(src.血统?.血清生效),
      源流: obj(src.血统?.源流) ? src.血统.源流 : {},
    },
    资源: {
      体魄: Number(src.资源?.体魄 ?? 100),
      精神: Number(src.资源?.精神 ?? 100),
      龙血活性: Number(src.资源?.龙血活性 ?? 20),
      稳定活性: Number(src.资源?.稳定活性 ?? 20),
      言灵负荷: Number(src.资源?.言灵负荷 ?? 0),
    },
    体能开发: Number(src.体能开发 ?? 0),
    实战技艺: Number(src.实战技艺 ?? 0),
    常备构筑: Number(src.常备构筑 ?? 0),
    机动训练: Number(src.机动训练 ?? 0),
    炼金造诣: Number(src.炼金造诣 ?? 0),
    战术素养: Number(src.战术素养 ?? 0),
    暴血: src.暴血 || '未开启',
    黄金瞳失控: Boolean(src.黄金瞳失控),
    神格面具: Boolean(src.神格面具),
    控制者: src.控制者 || '',
    皇血解放: Boolean(src.皇血解放),
    龙躯解放: Boolean(src.龙躯解放),
    龙形: Boolean(src.龙形),
    双生融合: Boolean(src.双生融合),
    托管龙躯: Boolean(src.托管龙躯),
    双骨刀: Boolean(src.双骨刀),
    王座主场: Boolean(src.王座主场),
    失能: Boolean(src.失能),
    原作爆发: Boolean(src.原作爆发),
    战力覆写: src.战力覆写 != null ? Number(src.战力覆写) : null,
    原作构筑基准: Number(src.原作构筑基准 ?? 0),
    言灵: obj(src.言灵) ? src.言灵 : {},
    秘术与体术: obj(src.秘术与体术) ? src.秘术与体术 : {},
    装备: obj(src.装备) ? src.装备 : {},
    契约: obj(src.契约) ? src.契约 : {},
    权柄: obj(src.权柄) ? src.权柄 : {},
    生效状态: obj(src.生效状态) ? src.生效状态 : {},
    六维调整: obj(src.六维调整) ? src.六维调整 : {},
  };
  h.血统判定 = obj(src.血统判定) && Array.isArray(src.血统判定.自动状态) ? src.血统判定 : bloodStatus(h);
  const canonical =
    obj(src.原作档案) && Number.isFinite(src.原作档案.基准数值)
      ? src.原作档案
      : s?.时空 && (h.原作ID || h.姓名)
        ? profile(s, h.原作ID || h.姓名, h)
        : null;
  const baseline = h.原作构筑基准 || 0;
  const freePower = Boolean(s?.设置?.自由战力);
  const built = buildPower(h);
  const ratios = baseline && baseline !== built.raw ? built.raw / baseline : 1;
  const combat = combatPower(h, canonical, baseline, freePower);
  const stMod = statusModifier(h);
  let gearSuppress = 1;
  const hasExplicitSuppressStatus = entries(h.生效状态).some(
    ([sk, sv]) =>
      sv &&
      sv.有效 &&
      sv.剩余回合 !== 0 &&
      sv.性质 === '减益' &&
      /抑制|拘束|封禁|压制|锁血/u.test(sk + ' ' + (sv.说明 || '') + ' ' + (sv.同源 || '')),
  );
  for (const [gk, item] of entries(h.装备)) {
    if (!item || !item.装备中 || !item.完好) continue;
    if (item.倍率 > 0 && item.倍率 < 1) gearSuppress *= item.倍率;
    else if (
      item.倍率 === 1 &&
      !hasExplicitSuppressStatus &&
      /抑制环|抑制器|拘束衣|拘束具|封禁环|血统封禁|言灵封禁|压制环|锁血环|水银回路.*(?:锁|封|抑|压)/u.test(
        [gk, item.名称, item.类别, item.附加效果].filter(Boolean).join(' '),
      )
    ) {
      gearSuppress *= 0.35;
    }
  }
  const activeFactor = combat.临场倍率 || 0;
  const burstMult =
    combat.常态.数值 > 0 && activeFactor > 0
      ? round(combat.实战.数值 / (combat.常态.数值 * activeFactor))
      : 1;
  return {
    权威: true,
    种属: h.种属,
    世代: h.世代,
    基准底值: round(built.base),
    体能倍率: round(1 + h.体能开发 / 200),
    技艺值: round(built.skill),
    技艺倍率: round(1 + built.skill / 200),
    构筑值: round(built.c),
    构筑倍率: round(1 + built.c / 100),
    构筑原值: round(built.raw),
    原作基准: canonical?.基准数值 != null ? round(canonical.基准数值) : null,
    原作构筑基准: baseline ? round(baseline) : null,
    成长倍率: round(ratios),
    自由战力: freePower,
    常态: combat.常态,
    实战: combat.实战,
    条件峰值: combat.条件峰值,
    六维: combat.六维,
    状态倍率: round(stMod),
    装备压制: round(gearSuppress),
    临场倍率: round(combat.临场倍率),
    爆发倍率: burstMult,
    破防: combat.破防,
  };
}

// 地球坐标用 [经度,纬度]（coordType='geo'），局部示意坐标用 0..100 的 [x,y]（coordType='xy'），二者绝不互填。
const geoNames = new Set(
  '芝加哥 纽约 古巴 格陵兰 北京 长江三峡 白帝城 上海 香港 澳门 北海道 东京 东京塔 东京湾 东京迪士尼乐园 明治神宫 成田机场 京都 大阪 富士山 西伯利亚 莫斯科 罗马 伦敦 皮卡迪利广场 巴黎'.split(
    ' ',
  ),
);
const atlas = Object.fromEntries(
  DB.atlas.map(([id, parent, alias, xy, hidden, coordType]) => {
    const isGeo = coordType ? coordType === 'geo' : geoNames.has(id);
    return [
      id,
      {
        id,
        parent,
        keys: unique([id, ...alias.split('|')]),
        coordType: xy ? (isGeo ? 'geo' : 'xy') : '',
        geo: isGeo ? xy || null : null,
        xy: isGeo ? null : xy || null,
        hidden: !!hidden,
      },
    ];
  }),
);
function locationOf(s, raw = s.时空.地点) {
  const m = s.地图,
    t = s.时空,
    all = { ...atlas };
  for (const [id, v] of entries(m.自定义地点))
    if (!own(all, id))
      all[id] = {
        id,
        parent: v.上级,
        keys: [id, ...v.别名],
        geo: v.经度 != null && v.纬度 != null ? [v.经度, v.纬度] : null,
        xy: v.X != null && v.Y != null ? [v.X, v.Y] : null,
        hidden: v.秘密,
      };
  const chain = (node) => {
    const out = [];
    while (node && !out.includes(node)) {
      out.unshift(node);
      node = own(all, node.parent) ? all[node.parent] : null;
    }
    return out;
  };
  const text = clean(raw);
  const matches = Object.values(all)
    .map((n) => {
      const length = maxOf(n.keys, (k) => (k && text.includes(clean(k)) ? clean(k).length : 0));
      if (!length) return;
      const lineage = chain(n);
      // 同一词不能既命中自己又充当上级证据（“高天原”也是海底古城和幻象的共同别名）。
      const context = lineage
        .slice(0, -1)
        .filter((p) =>
          p.keys.some(
            (k) => k && text.includes(clean(k)) && !n.keys.some((alias) => clean(alias).includes(clean(k))),
          ),
        ).length;
      const score = length + context * 100 + (text === clean(n.id) ? 10000 : 0);
      return { n, score, lineage };
    })
    .filter(Boolean);
  let chosen;
  if (text.includes('高天原')) {
    if (/幻象|幻境|皇道|陆上/.test(text)) chosen = all['陆上高天原幻象'];
    else if (/海床|深海|海底|古城|水下|遗迹|残骸|太平洋|列宁号/.test(text)) chosen = all['高天原海底古城'];
    else if (/夜总会|东京|新宿|歌舞伎町|牛郎|四楼|地下室|浴室|酒吧|俱乐部/.test(text))
      chosen = all[text.includes('四楼') ? '大海厅' : '高天原夜总会'];
  } else if (text.includes('西伯利亚')) {
    if (/黑天鹅港|黑天鹅/.test(text)) chosen = all['黑天鹅港'];
    else if (/023|零二三|废城|聚变/.test(text)) chosen = all['023号城'];
  }
  matches.sort((a, b) => b.score - a.score);
  if (!chosen && matches.length && matches[0].score !== matches[1]?.score) chosen = matches[0].n;
  if (!chosen && m.定位提示 && own(all, m.定位提示) && matches.some((q) => q.n.id === m.定位提示))
    chosen = all[m.定位提示];
  const parts = chain(chosen),
    id = chosen?.id || '';
  const key = [t.正典分支, t.世界, t.时层, t.轮回段, id || raw].join('｜');
  const accessible = (n) => !n.hidden || own(m.已知地点, n.id) || own(m.探索足迹, n.id) || n.id === id;
  const geo = parts.findLast((n) => n.geo);
  const children = chosen ? Object.values(all).filter((n) => accessible(n) && n.parent === id) : [];
  const nearby = chosen
    ? (children.length
        ? children
        : Object.values(all).filter((n) => accessible(n) && n !== chosen && n.parent === chosen.parent)
      ).map((n) => n.id)
    : [];
  const r = m.当前行程;
  let progress = r.进度;
  if (r.状态 === '抵达') progress = 100;
  else if (r.状态 === '在途' && r.预计分钟 > 0 && progress == null)
    progress = clamp((100 * r.已行分钟) / r.预计分钟, 0, 99.99);
  return {
    地点ID: id,
    原文: raw,
    路径: parts.map((n) => n.id),
    实例: key,
    所属地图: chosen?.parent || '',
    经纬度: geo?.geo || null,
    地理参考点: geo?.id || '',
    局部坐标: chosen?.xy || null,
    定位精度: !chosen
      ? matches.length
        ? '同名待辨'
        : '文字'
      : chosen.geo
        ? '地理近似'
        : chosen.xy
          ? '局部示意'
          : atlas[id]
            ? '区域'
            : '文字',
    楼层: raw.match(/(?:地下|地上|负|B)?[一二三四五六七八九十百零\d]+[楼层]/i)?.[0] || '',
    周边: nearby,
    环境: m.地点状态[key] ?? '',
    行程进度: progress,
    在途: r.状态 === '在途',
    特殊空间: m.特殊空间.名称,
  };
}
function mapLayers(s) {
  const m = s.地图,
    points = [{ 图层: '玩家', 地点: s.时空.地点, 名称: s.主角.姓名 || '主角' }];
  for (const [name, a] of entries(m.人物行踪)) {
    const who = s.人物[name] || s.人物归档[name];
    const publicName = who && !who.揭晓 ? who.表层姓名 || name : name;
    if (a.地点 && a.来源)
      points.push({ 图层: who?.在场 || who?.共享定位 ? '同伴' : '人物', 名称: publicName, ...a });
  }
  for (const [name, a] of entries(m.标记))
    if (a.可见) points.push({ 图层: a.图层, 名称: name, 地点: a.地点, 说明: a.说明 });
  for (const [name, o] of entries(s.组织))
    for (const [base, b] of entries(o.据点))
      if (b.地点) points.push({ 图层: '势力', 名称: name + '·' + base, 地点: b.地点 });
  if (m.特殊空间.入口) points.push({ 图层: '特殊空间', 名称: m.特殊空间.名称, 地点: m.特殊空间.入口 });
  if (m.当前行程.状态 === '在途') points.push({ 图层: '行程', 名称: '目的地', 地点: m.当前行程.目的地 });
  for (const [k, a] of entries(m.探索足迹)) points.push({ 图层: '足迹', 名称: k, 地点: k, ...a });
  return points;
}
function visit(s, prev) {
  const m = s.地图,
    t = s.时空,
    r = m.当前行程;
  if (r.状态 === '抵达' && r.目的地 && prev?.地图.当前行程.状态 !== '抵达' && (!prev || t.地点 === prev.时空.地点))
    t.地点 = r.目的地;
  const p = locationOf(s),
    k = p.地点ID || p.原文;
  if (!safeKey(k) || k === '未知') return;
  if (m.环境变化) {
    m.地点状态[p.实例] = m.环境变化;
    m.环境变化 = '';
  }
  const prevVisit = m.探索足迹[k];
  if (!prevVisit || prev?.地图.当前位置?.实例 !== p.实例) {
    m.探索足迹[k] = {
      首次: prevVisit?.首次 || t.日期,
      最近: t.日期,
      次数: (prevVisit?.次数 || 0) + 1,
      回忆: prevVisit?.回忆 || '',
    };
  }
  if (!p.地点ID && p.定位精度 === '文字' && !own(m.自定义地点, k))
    m.自定义地点[k] = { 上级: m.上级提示 || '', 别名: [], 秘密: false, 经度: null, 纬度: null, X: null, Y: null };
  for (const [k, a] of entries(s.人物)) {
    if (a.在场 || a.共享定位)
      m.人物行踪[k] = { 地点: a.在场 ? t.地点 : a.位置, 来源: a.在场 ? '在场' : '共享', 日期: t.日期 };
    else if (['在场', '共享'].includes(m.人物行踪[k]?.来源)) m.人物行踪[k].来源 = '最后目击';
  }
}

function route(t) {
  const path = pathFor(t.正典分支);
  return path.flatMap((v) => volumeEvents[v]);
}
function completed(s, id) {
  if (!own(byId, id)) return false;
  const e = byId[id],
    g = s.原作指导;
  if (!e || !pathFor(s.时空.正典分支).includes(e.卷)) return false;
  const status = g.事件[id];
  const inPast = e.i < (byId[g.游标]?.i ?? (g.已完结 ? Infinity : 0));
  if (status) return status === '已发生' && (inPast || e.幕ID === byId[g.游标]?.幕ID);
  if (
    inPast &&
    g.开局卡号 &&
    g.游标 === g.开局卡号 &&
    day(s.时空.日期) < day(byId[g.开局卡号]?.日期) &&
    Number.isFinite(day(e.日期)) &&
    day(e.日期) > day(s.时空.日期)
  ) {
    return false;
  }
  return inPast;
}
const deathCards = {
  '0-0002-08': '鬼',
  '0-0002-09': '路山彦',
  '1-0005-01': '叶胜、酒德亚纪',
  '1-0005-05': '曼斯·龙德施泰特',
  '1-0008-06': '康斯坦丁',
  '1-0010-08': '诺顿',
  '2-0015-08': '夏弥',
  '2-0016-07': '芬里厄',
  '3-0003-06': '樱井明',
  '3-0015-13': '犬山贺',
  '3-0017-03': '樱井小暮',
  '3-0030-06': '矢吹樱',
  '3-0032-02': '龙马弦一郎',
  '3-0032-06': '宫本志雄',
  '3-0034-12': '风魔小太郎',
  '3-0035-06': '夜叉',
  '3-0036-08': '上杉越',
  '3-0038-05': '源稚生、源稚女、上杉绘梨衣',
  '3-0039-06': '赫尔佐格',
  '4A-0004-04': '弗罗斯特·加图索',
  '4B-0008-04': '弗罗斯特·加图索',
  '5A-0008-06': '苏茜',
  '5A-0008-10': '乌鸦',
};
const milestones = {
  '0-0005-08': '楚天骄失踪，楚子航继承村雨',
  '1-0001-01': '路明非获得诺基亚N96',
  '1-0001-10': '声纹激活S级权限',
  '1-0002-06': '自由一日获胜，诺顿馆使用权一年',
  '1-0002-08': 'S级学生证',
  '1-0006-03': '获赠布加迪威龙',
  '1-0008-07': '路明非加入学生会龙血团',
  '1-0010-11': '契约手机到账',
  '2-0006-12': '学院拍回七宗罪',
  '2-0012-09': '恺撒与诺诺订婚',
  '2-0015-08': '楚子航获得夏弥的钥匙',
  '3-0011-08': '绘梨衣赠潜水头盔和小黄鸭',
  '3-0039-09': '楚子航获赠蜘蛛切、童子切，EVA交还诺玛权限',
  '4A-0002-04': '路明非任学生会主席，安珀馆',
  '4B-0006-04': '路明非任学生会主席，诺顿馆',
  '4A-0011-05': '路明非取得村雨和军火',
  '4A-0012-04': '村雨交给芬格尔',
  '5A-0001-04': '诺诺获得离线EVA手机',
  '5A-0002-01': '面具摘除，楚子航心智退回十五岁',
  '4B-0013-01': '路明非从现实密室取军火',
  '4B-0014-06': '芬格尔接过村雨',
  '4B-0014-07': '路明非抹除诺诺道标',
};
const lifePaid = ['1-0010-11', '2-0016-10', '3-0039-06'];
// 只将有明确授予/交接证据的物品注入中途开局。未确定所有权的借用、远程火力仅在档案中说明。
function openingKit(s, id, override = {}) {
  const done = (k) => completed(s, k),
    h = s.主角,
    t = s.时空;
  const field = (q, val) => readField(q, val, undefined, '', () => {});
  const equip = (k, q, cat = '冷兵器') => {
    if (!own(override, '装备')) h.装备[k] ??= field(weapon, { 名称: k, 类别: cat, 品质: q, 来源: '原作开局' });
  };
  const item = (k, category) => {
    if (!own(override, '行囊')) s.行囊[k] ??= field(quantity, { 类别: category, 说明: '原作开局' });
  };
  const speech = (k) => {
    if (!own(override, '言灵')) h.言灵[k] ??= readField(spell, { 名称: k }, undefined, k, () => {});
  };
  if (id === '路明非') {
    if (done('1-0001-01')) item('诺基亚N96', '终端');
    if (done('1-0001-10')) {
      h.权限.学院 ??= 'S级声纹';
      if (!override.评级) h.评级 = 'S';
    }
    if (done('1-0002-08')) item('卡塞尔学生证', '证件');
    if (done('1-0010-06')) speech('不要死');
    if (done('1-0010-11')) item('契约手机', '终端');
    if (done('3-0011-08')) item('小黄鸭', '纪念品');
    if ((done('4A-0011-05') && !done('4A-0012-04')) || (done('4B-0014-03') && !done('4B-0014-06')))
      equip('村雨', '传奇炼金');
    if (done('1-0008-07')) h.职位.学生会 ??= done('4A-0002-04') || done('4B-0006-04') ? '主席' : '成员';
    if (!own(override, '学籍') && done('1-0002-08')) {
      h.学籍.学院 = '卡塞尔学院';
      h.学籍.学段 = '本科';
      h.学籍.年级 =
        1 +
        Number(day(t.日期) >= day('2010-09-01')) +
        Number(day(t.日期) >= day('2011-09-01')) +
        Number(day(t.日期) >= day('2012-09-01'));
    }
  }
  if (id === '楚子航') {
    if (done('0-0005-08') && !done('2-0015-08')) equip('村雨', '传奇炼金');
    if (done('2-0015-08')) {
      item('夏弥的钥匙', '纪念品');
      if (!done('3-0039-09')) {
        item('村雨断刃碎片', '信物');
        equip('无铭长刀', '炼金');
      }
    }
    if (done('3-0039-09')) {
      equip('蜘蛛切', '传奇炼金');
      equip('童子切', '传奇炼金');
    }
    if (t.当前卷 !== '0' || done('2-0009-03')) speech('君焰');
    if (done('4B-0004-01')) speech('风暴角');
  }
  if (id === '恺撒·加图索' && t.当前卷 !== '0') {
    equip('狄克推多', '传奇炼金');
    equip('沙漠之鹰', '精良', '双枪');
    speech('镰鼬');
    if (done('2-0016-02')) speech('吸血镰');
  }
  if (id === '上杉绘梨衣' && t.当前卷 !== '0') speech('审判');
}
function historyOf(s) {
  const done = (k) => completed(s, k),
    dead = {};
  for (const [id, people] of entries(deathCards)) if (done(id)) for (const who of split(people)) dead[who] = id;
  const paid = lifePaid.filter(done).length;
  const opened = done('4A-0012-06') || done('4B-0014-08');
  const forgotten = done('4A-0002-07') || done('4B-0006-07');
  return {
    死亡: dead,
    要事: entries(milestones)
      .filter(([id]) => done(id))
      .map(([, line]) => line),
    路明非契约: {
      实付份额: paid,
      剩余份额: 4 - paid,
      第四次: done('5A-0003-04') ? '履约失败' : opened ? '待履约' : '未签',
    },
    楚子航记录: forgotten ? '遭抹除' : '正常',
    记得楚子航: forgotten ? ['路明非', ...(done('4A-0012-03') || done('4B-0014-05') ? ['苏小妍'] : [])] : [],
  };
}
function initGuide(s, at, keepDate = false) {
  const t = s.时空,
    g = s.原作指导;
  const start = own(byId, at) ? byId[at] : null;
  if (start) {
    t.当前卷 = start.卷;
    if (!keepDate || !t.日期) t.日期 = start.日期;
    t.轮回段 = start.轮回段;
    t.时层 = start.时层;
  }
  const b = branch(t.当前卷);
  if (b !== '共享') t.正典分支 = b;
  const vol = volumeEvents[t.当前卷];
  const e =
    start ||
    vol.find((a) => a.轮回段 === t.轮回段 && day(a.结束日) >= day(t.日期)) ||
    vol.find((a) => day(a.结束日) >= day(t.日期)) ||
    vol.at(-1);
  if (!start && e.轮回段 !== t.轮回段 && t.轮回段 === '常规主线' && day(e.日期) <= day(t.日期)) {
    t.轮回段 = e.轮回段;
    t.时层 = e.时层;
  }
  if (start || (!g.游标 && !g.已完结)) {
    g.游标 = e.卡号;
    g.已完结 = false;
  }
  if (t.当前卷 === '4B' && t.世界 === '常规')
    t.世界 = /γ|读档|循环后/.test(t.轮回段) ? 'γ' : completed(s, '4B-0005-08') ? 'β' : 'α';
}
function currentGuide(s) {
  const g = s.原作指导,
    t = s.时空;
  const path = route(t),
    start = byId[g.游标];
  const lock = validAct(g.手动锁幕) && path.some((e) => e.幕ID === g.手动锁幕) ? g.手动锁幕 : '';
  const act = lock || start?.幕ID || '';
  const list = acts[act] || [];
  const next = path[path.indexOf(list.at(-1)) + 1];
  const due = list.filter(
    (e) =>
      day(e.日期) <= day(t.日期) &&
      e.轮回段 === t.轮回段 &&
      !completed(s, e.卡号) &&
      (!g.事件[e.卡号] || g.事件[e.卡号] === '未发生'),
  );
  const pending = !!start && start.卷 !== t.当前卷;
  const between = !!start && (pending || day(start.日期) > day(t.日期) || start.轮回段 !== t.轮回段);
  const overdue = due.filter((e) => Number.isFinite(day(e.结束日)) && Number.isFinite(day(t.日期)) && day(e.结束日) < day(t.日期));
  return {
    当前篇: DB.stages[act]?.[0] || '',
    当前幕: DB.stages[act]?.[1] || '',
    幕ID: act,
    下一幕: list.length && next ? next.幕ID : '',
    下一幕名: list.length && next ? DB.stages[next.幕ID][1] : '',
    当前事件: lock ? due[0]?.卡号 || list[0].卡号 : g.游标,
    当前事件日期: (lock ? due[0] || list[0] : start)?.日期 || '',
    到期: due.map((e) => e.卡号),
    逾期未决: overdue.map((e) => e.卡号),
    待分支: g.已完结 && t.正典分支 === '共享',
    自由间期: between && !lock,
    待转场: pending ? start.卷 : '',
    场景候选: (lock ? due[0] : start)?.场景 || [],
    事件表: list.map((e) => [e.卡号, e.标题, g.事件[e.卡号] || (completed(s, e.卡号) ? '已发生' : '未发生'), e.日期]),
  };
}
function advance(s, old, ctx) {
  const g = s.原作指导,
    t = s.时空;
  const prev = old.时空;
  if (!ctx.rewrite && prev.正典分支 !== '共享' && prev.正典分支 !== t.正典分支) t.正典分支 = prev.正典分支;
  if (validAct(g.手动锁幕)) {
    const lockVol = acts[g.手动锁幕][0].卷;
    const lockBranch = branch(lockVol);
    if (lockBranch !== '共享' && (prev.正典分支 === '共享' || ctx.rewrite)) t.正典分支 = lockBranch;
  }
  const path = route(t);
  if (!pathFor(t.正典分支).includes(t.当前卷)) t.当前卷 = prev.当前卷;
  if (!ctx.rewrite && old.原作指导.已完结 && prev.正典分支 === '共享' && t.正典分支 !== '共享') {
    g.游标 = (volumeEvents[t.正典分支 === '重启线' ? '4B' : '4A'] || volumeEvents['4'] || volumeEvents['1'])?.[0]?.卡号 || g.游标;
    g.已完结 = false;
  }
  if (ctx.rewrite && t.当前卷 !== prev.当前卷 && !g.定位卡号) {
    g.游标 = '';
    g.已完结 = false;
    initGuide(s);
  }
  if (g.定位卡号 && path.some((e) => e.卡号 === g.定位卡号)) {
    const e = byId[g.定位卡号];
    if (ctx.rewrite || e.i >= (byId[g.游标]?.i ?? 0)) {
      if (ctx.rewrite) {
        g.游标 = e.卡号;
        g.已完结 = false;
        t.当前卷 = e.卷;
      } else g.跳至 = g.定位卡号;
    }
  }
  g.定位卡号 = '';
  for (const id of Object.keys(g.事件)) {
    if (!own(byId, id) || !path.includes(byId[id])) delete g.事件[id];
    else if (!ctx.rewrite && completed(old, id) && g.事件[id] !== '已发生' && !own(old.原作指导.事件, id))
      delete g.事件[id];
    else if (
      !ctx.rewrite &&
      byId[id].i > byId[g.游标]?.i &&
      byId[id].幕ID !== byId[g.游标]?.幕ID &&
      byId[id].幕ID !== g.手动锁幕 &&
      !own(old.原作指导.事件, id) &&
      g.事件[id] !== '已改写' &&
      g.事件[id] !== '无法发生' &&
      !(Number.isFinite(day(t.日期)) && Number.isFinite(day(byId[id].日期)) && day(t.日期) >= day(byId[id].日期))
    ) {
      delete g.事件[id];
      s.结算.警告.push('跨幕事件暂缓 ' + id);
    } else if (
      !ctx.rewrite &&
      g.事件[id] === '已发生' &&
      byId[id].i >= (byId[g.游标]?.i ?? -1) &&
      Number.isFinite(day(byId[id].日期)) &&
      Number.isFinite(day(t.日期)) &&
      day(byId[id].日期) > day(t.日期) &&
      !own(old.原作指导.事件, id)
    ) {
      delete g.事件[id];
      const curHint = g.游标 && byId[g.游标] ? `（当前到期应核对 ${g.游标}「${byId[g.游标].标题}」）` : '';
      s.结算.警告.push(`未到期事件暂缓 ${id}（原定 ${byId[id].日期}）${curHint}`);
    }
  }
  if (!ctx.rewrite) {
    for (const [id, state] of entries(old.原作指导.事件))
      if (state !== '未发生' && path.includes(byId[id])) g.事件[id] = state;
    for (const [id, rw] of entries(old.原作指导.改写)) {
      if (!path.includes(byId[id])) continue;
      if (!g.改写[id]) g.改写[id] = copy(rw);
      else {
        g.改写[id] = {
          走向: g.改写[id].走向 || rw.走向 || '',
          关联蝴蝶: unique([...(rw.关联蝴蝶 || []), ...(g.改写[id].关联蝴蝶 || [])]),
        };
      }
    }
  }
  for (const id of Object.keys(g.改写)) {
    if (!own(byId, id) || !path.includes(byId[id])) delete g.改写[id];
  }
  if (g.手动锁幕 && (!validAct(g.手动锁幕) || !path.includes(acts[g.手动锁幕][0]))) g.手动锁幕 = '';
  if (g.手动锁幕) {
    t.当前卷 = acts[g.手动锁幕][0].卷;
    g.跳至 = '';
    g.跳时 = false;
    return;
  }
  let i = path.findIndex((e) => e.卡号 === g.游标);
  if (i < 0) return;
  const target = path.findIndex((e) => e.卡号 === g.跳至);
  const watched = new Set([...Object.values(s.蝴蝶效应), ...Object.values(s.永久改写)].flatMap((a) => a.影响卡号));
  const start = path[i];
  const autoElapsed = [];
  for (; i < path.length; i++) {
    const e = path[i],
      result = g.事件[e.卡号];
    if (result && result !== '未发生') {
      if (result === '已发生') delete g.事件[e.卡号];
      continue;
    }
    const curDayNum = day(t.日期);
    const endDayNum = day(e.结束日 || e.日期);
    const sameFlow =
      e.轮回段 === start.轮回段 ||
      e.轮回段 === t.轮回段 ||
      (t.轮回段 === '常规主线' && e.轮回段 === '分支前史');
    const overdueByDate =
      Number.isFinite(endDayNum) &&
      Number.isFinite(curDayNum) &&
      curDayNum > endDayNum &&
      sameFlow;
    if (overdueByDate && i >= target) {
      if (watched.has(e.卡号)) {
        g.事件[e.卡号] = '已改写';
        s.结算.记录.push(`原著事件过期改写：${e.卡号}（${e.标题}）因蝴蝶效应自动标为已改写`);
      } else {
        autoElapsed.push(e.卡号);
      }
      continue;
    }
    const explicitlyHeld = result === '未发生' && !g.跳时 && i >= target;
    const skipped = i < target;
    if (!skipped || watched.has(e.卡号) || g.关键抉择.includes(e.卡号) || explicitlyHeld) break;
  }
  if (autoElapsed.length) {
    s.结算.记录.push(
      '场外原著推进 ' +
        (autoElapsed.length > 3 ? `${autoElapsed[0]}..${autoElapsed.at(-1)}(${autoElapsed.length}项)` : autoElapsed.join('、')),
    );
  }
  const end = path[i];
  g.跳时 = false;
  g.跳至 = '';
  g.游标 = end?.卡号 || '';
  g.已完结 = !end;
  const point = end || path.at(-1);
  if (target >= 0 && end) {
    t.日期 = end.日期;
    t.时层 = end.时层;
    t.轮回段 = end.轮回段;
  }
  if (!ctx.rewrite && t.当前卷 !== point.卷 && t.当前卷 !== prev.当前卷) t.当前卷 = prev.当前卷;
  if (
    point.卷 === prev.当前卷 ||
    t.当前卷 === point.卷 ||
    target >= 0 ||
    (point.轮回段 !== '分支前史' && day(t.日期) >= day(point.日期))
  ) {
    t.当前卷 = point.卷;
  }
  if (
    end &&
    (i > path.indexOf(start) || t.当前卷 !== prev.当前卷) &&
    end.卷 === t.当前卷 &&
    end.轮回段 !== start.轮回段
  ) {
    t.轮回段 = end.轮回段;
    t.时层 = end.时层;
  }
  if (t.当前卷 === '4B' && t.世界 === prev.世界)
    t.世界 = /γ|读档|循环后/.test(t.轮回段) ? 'γ' : completed(s, '4B-0005-08') ? 'β' : 'α';
}
const phaseCards = {
  '0/楚子航': '2-0009-03',
  '0/恺撒·加图索': '3-0007-02',
  '0/矢吹樱': '3-0030-04',
  '0/希尔伯特·让·昂热': '3-0020-07',
  '0/源稚女': '3-0023-03',
  '0/零': '0-0004-06',
  '1/陈墨瞳': '1-0009-04',
  '1/楚子航': '1-0007-05',
  '1/恺撒·加图索': '1-0007-04',
  '1/路明非': '1-0008-08',
  '2/恺撒·加图索': '1-0007-04',
  '4A/路明非': '4A-0002-03',
  '4B/路明非': '4B-0013-07',
  '5A/亚历山大·布宁': '5A-0020-07',
};
const SECOND_FORM_EQUIP = {
  诺顿: '水下活体魔方青铜城、铁面龙侍「参孙」巨躯与灭世言灵·烛龙',
  赫尔佐格: '远古炼金真神剑「天丛云（草薙剑）」与纯白白王龙躯',
  '亚历山大·布宁': '023号城自动火力网芯片、地狱犬群、夺自战场的铭文名刀「蜘蛛切」与畸变多肢骨爪刃',
};
function selectCanonVolume(actorId, statOrTime) {
  const id = resolveName(actorId);
  if (!id || !own(DB.cast, id)) return null;
  const t = obj(statOrTime?.时空) ? statOrTime.时空 : obj(statOrTime) ? statOrTime : { 当前卷: '1', 正典分支: '共享' };
  const v = volumes.includes(t.当前卷) ? t.当前卷 : '1';
  const b = ['共享', '旧版线', '重启线'].includes(t.正典分支) ? t.正典分支 : branch(v);
  const p = pathFor(b);
  const has = (vol) => own(DB.cast[id], vol);
  const idx = p.indexOf(v);
  let period = null;
  if (v === '0') {
    period = has('0') ? '0' : null;
  } else {
    period =
      (idx >= 0 ? p.slice(1, idx + 1).reverse().find(has) : null) ||
      (idx >= 0 ? p.slice(idx + 1).find(has) : p.slice(1).find(has)) ||
      (has('0') ? '0' : null) ||
      (b === '共享' && ['4A', '5A'].some(has) && has('4B') ? (has('4A') ? '4A' : '5A') : null);
  }
  if (period) {
    return {
      人物ID: id,
      卷: period,
      分支: b,
      命中: true,
      中性降级: false,
      档案: DB.cast[id][period],
    };
  }
  // 严格禁止跨越互斥分支读取未来/异线卷档（4A/5A 与 4B 互不串线，共享不读 4A/5A/4B）
  // 仅当该角色存在于另一互斥分支且当前不在卷 0 时，返回无未来剧透的中性基础身份资料供外部选卷调用者安全降级
  const otherVols = Object.keys(DB.cast[id]);
  if (v !== '0' && otherVols.length) {
    const sample = DB.cast[id][otherVols[0]];
    const rawSp = String(sample?.种属 || '');
    const neutralSpecies = /纯血龙|初代种|次代种|三代种|四代种|黑王|白王/u.test(rawSp)
      ? '未知高危龙裔'
      : /人工智能|AI/u.test(rawSp)
        ? '特殊生命'
        : /死侍|尸守/u.test(rawSp)
          ? '死侍'
          : /人类|普通人/u.test(rawSp) && !/混血/u.test(rawSp)
            ? '人类'
            : '混血种';
    return {
      人物ID: id,
      卷: null,
      分支: b,
      命中: false,
      中性降级: true,
      档案: {
        档位: '未知',
        种属: neutralSpecies,
        能力: '（当前分支尚无正典定档，保持中性未知基础资料）',
        武装: '',
        形态: [{ 常态: [3], 峰值: [5], 条件: '', 六维: ['弱', '弱', '弱', '弱', '弱', '弱'] }],
      },
    };
  }
  return null;
}
function profile(s, name, h = {}) {
  const id = resolveName(h.原作ID || name);
  const picked = selectCanonVolume(id, s);
  if (!picked || !picked.命中 || !picked.卷) return null;
  const period = picked.卷;
  const a = picked.档案,
    done = (k) => completed(s, k);
  const second =
    h.形态 === '第二形态' ||
    (h.形态 !== '第一形态' &&
      ((id === '夏弥' && h.龙躯解放) ||
        (id === '诺顿' && (h.龙躯解放 || done('1-0008-06'))) ||
        (id === '源稚女' && h.人格 === '本心') ||
        (id === '赫尔佐格' && done('3-0038-05')) ||
        (id === '亚历山大·布宁' && h.实例 === '年轻本体')));
  const isSecondForm = second && a.形态.length > 1;
  const f = a.形态[isSecondForm ? 1 : 0] || a.形态[0];
  const late =
    h.成长期 === '后期' ||
    (h.成长期 !== '前期' && (done(phaseCards[period + '/' + id]) || (id === '源稚生' && h.皇血解放)));
  const base = late ? f.常态.at(-1) : f.常态[0];
  const unleashed =
    id === '楚子航'
      ? (period === '3' && depthOf(h) === 4) || (period === '4B' && h.托管龙躯 && h.双骨刀)
      : id === '恺撒·加图索' && period === '2' && done('2-0016-06');
  const peak = unleashed ? f.峰值.at(-1) : f.峰值[0];
  const rows = DB.order[base] || [],
    ix = rows.indexOf([id, period, '常态'].join('/'));
  const offset = ix < 0 || rows.length < 2 || base === 33 ? 0 : (0.12 * (rows.length - 1 - ix)) / (rows.length - 1);
  const vec = f.六维.map((x) => {
    const labels = x.split('·')[0].split('→');
    return levels[dimensions.indexOf(late ? labels.at(-1) : labels[0])] ?? 50;
  });
  const direction = { 上杉绘梨衣: '言灵威能', 楚天骄: '速度机动', 酒德麻衣: '近战搏杀' }[id] || '全局';
  const equipText = isSecondForm ? (f.武装 || SECOND_FORM_EQUIP[id] || a.武装) : a.武装;
  return {
    人物ID: id,
    卷: period,
    双重真身: DB.dual.includes(id),
    形态: isSecondForm ? 2 : 1,
    常态: base,
    基准数值: powerAt(base + offset),
    可用峰值: peak,
    条件: f.条件,
    暴血上界: period === '4B' ? 16 : Math.min(peak, 19),
    方向: direction,
    向量: vec,
    种属: a.种属,
    能力: a.能力,
    武装: equipText,
  };
}

const plugins = new Map();
function registerExtension(kind, name, schema, hooks = {}) {
  if (!['叙事核心', '金手指', '扩展'].includes(kind) || !safeKey(name) || typeof schema?.safeParse !== 'function')
    throw TypeError('扩展需要槽位、名称和子 Schema');
  const key = kind + '/' + name;
  plugins.set(key, { schema, ...hooks });
  return () => {
    const cur = plugins.get(key);
    if (cur && cur.schema === schema) plugins.delete(key);
  };
}
function extensions(s, prev, phase = 'derive') {
  const calls = ['叙事核心', '金手指'].map((k) => [
    k,
    s[k].名称,
    s[k],
    prev?.[k]?.名称 === s[k].名称 ? prev?.[k]?.数据 : null,
  ]);
  for (const [k] of entries(s.扩展)) calls.push(['扩展', k, null, prev?.扩展?.[k]]);
  const output = {};
  for (const [kind, name, slot, old] of calls) {
    if (!name) continue;
    const mod = plugins.get(kind + '/' + name);
    if (!mod) continue;
    let data = slot ? slot.数据 : s.扩展[name];
    try {
      const parsed = mod.schema.safeParse(data);
      if (!parsed.success) throw Error('子结构无效');
      data = parsed.data;
      if (phase === 'project') {
        if (mod.project) output[name] = mod.project(data, s);
        continue;
      }
      const value = mod[phase] ? (mod[phase](data, copy(s), copy(old)) ?? data) : data;
      const valid = mod.schema.safeParse(value);
      if (!valid.success) throw Error('扩展结果无效');
      if (slot) slot.数据 = valid.data;
      else s.扩展[name] = valid.data;
    } catch (e) {
      if (phase !== 'project') {
        if (slot) slot.数据 = copy(old || {});
        else s.扩展[name] = copy(old || {});
        s.结算.警告.push(name + ' 扩展已回退');
      }
    }
  }
  return output;
}
function settleDeals(s, old, ctx) {
  const contracts = s.主角.契约;
  if (!ctx.rewrite) {
    for (const [name, c] of entries(old.主角.契约)) {
      if (!contracts[name] && (c.已付 || c.开启记录.length)) contracts[name] = copy(c);
      if (contracts[name]) {
        const d = contracts[name];
        d.已付 = c.已付;
        d.初始已付 = c.初始已付;
        d.总份额 = Math.max(c.已付, d.总份额);
        d.开启记录 = copy(c.开启记录);
        d.债务 = copy(c.债务);
      }
    }
    for (const [name, c] of entries(contracts))
      if (!own(old.主角.契约, name)) {
        c.已付 = 0;
        c.初始已付 = 0;
        c.开启记录 = [];
        c.债务 = {};
      }
    for (const [k, a] of entries(old.交易)) if (a.已结算 || (a.接受 && !s.交易[k])) s.交易[k] = copy(a);
  }
  for (const [k, d] of entries(s.交易)) {
    const last = old.交易[k];
    if (last?.已结算 && !ctx.rewrite) continue;
    if (ctx.rewrite && d.已结算) continue;
    d.已结算 = false;
    d.支付结果 = '';
    if (last?.接受 && !ctx.rewrite)
      for (const attr of ['接受', '接受依据', '契约', '份额', '代价类型', '代价', '免费', '对象'])
        d[attr] = last[attr];
    const c = contracts[d.契约];
    if (!c) {
      d.支付结果 = '缺少契约';
      continue;
    }
    if (!d.接受 || !d.接受依据.trim() || /^(?:无|自动|默认|待定|系统|AI代签)$/i.test(d.接受依据.trim())) {
      d.接受 = false;
      d.已开启 = false;
      d.支付结果 = '未确认接受';
      continue;
    }
    // 玩家主权红线：AI 常规回合严禁在玩家当轮未表态时替玩家私自签署生命份额契约
    if (
      !ctx.rewrite &&
      !ctx.allowDealDraft &&
      !last?.接受 &&
      ctx.generating &&
      d.代价类型 === '生命' &&
      !d.免费 &&
      typeof ctx.utterance === 'string' &&
      ctx.utterance.trim() &&
      !/(?:同意|接受|答应|成交|签约|签下|签字|签署|交易|换吧|卖了|卖给|拿去|可以|好吧|行吧|允许|开启契约|四分之一|生命份额|魔鬼|路鸣泽|yes|deal|accept|agree)/iu.test(
        ctx.utterance,
      )
    ) {
      d.接受 = false;
      d.已开启 = false;
      d.履约 = '提议';
      d.支付结果 = '需玩家当轮明确确认';
      s.结算.警告.push(`交易「${k}」涉及生命份额，玩家当轮未确认，已回退为提议`);
      continue;
    }
    if (d.已开启) {
      c.开启记录 = unique([...c.开启记录, k]);
      if (!last?.已开启) c.开启 = true;
    }
    if (d.履约 === '提议') d.履约 = '待履约';
    if (!['完成', '部分履约', '失败', '拒绝'].includes(d.履约)) continue;
    if (d.履约 === '部分履约' && d.部分应付 === null && !d.免费) {
      d.支付结果 = '待按条款议定';
      continue;
    }
    const cost =
      d.免费 || ['失败', '拒绝'].includes(d.履约)
        ? 0
        : d.履约 === '部分履约'
          ? Math.min(d.份额, d.部分应付)
          : d.份额;
    if (d.代价类型 === '生命') {
      if (c.已付 + cost > c.总份额) {
        d.支付结果 = '剩余份额不足';
        continue;
      }
      c.已付 += cost;
    } else if (cost) c.债务[k] = d.代价类型 + '·' + (d.代价 || String(cost));
    d.支付结果 = cost ? '实付 ' + cost + ' · ' + d.代价类型 : '免收';
    d.已结算 = true;
    if (Array.isArray(s.结算?.回执)) {
      s.结算.回执.push({
        类别: '契约',
        标题: `交易结清 · ${k}`,
        摘要: `${d.履约}（${d.支付结果}）`,
        日期: s.时空.日期,
        时刻: s.时空.时刻,
      });
    }
  }
}
function guardLuck(s, old, ctx) {
  const prev = old?.气运 || {};
  const bad = (a) => ['厄', '绝'].includes(a.品阶);
  if (!s.设置.启用气运) {
    s.气运 = copy(prev);
    return;
  }
  if (!ctx.rewrite)
    for (const [k, a] of entries(prev)) {
      if (!s.气运[k]) s.气运[k] = copy(a);
      const d = s.气运[k];
      if (bad(a)) {
        for (const attr of ['品阶', '化解条件', '触发条件', '期限']) d[attr] = a[attr];
        if (a.状态 === '化解') s.气运[k] = copy(a);
        else if (d.状态 === '化解' && !(d.已达成 && d.化解依据.trim() && a.化解条件)) d.状态 = a.状态;
      }
    }
  const accepted = {},
    opening = !old;
  let pos = 0,
    neg = 0,
    gold = 0,
    color = 0;
  const all = entries(s.气运).sort(
    ([k, a], [l, b]) =>
      Number(bad(b)) - Number(bad(a)) ||
      Number(!!prev[l]) - Number(!!prev[k]) ||
      Number(prev[l]?.品阶 === '彩') - Number(prev[k]?.品阶 === '彩'),
  );
  for (const [k, x] of all) {
    let a = x;
    if (bad(a)) {
      if (!a.化解条件.trim() || (a.品阶 === '绝' && (!a.期限 || !a.触发条件)) || (opening && neg >= 3)) {
        s.结算.警告.push(k + ' 死劫条件不足或超过开局额度');
        continue;
      }
      neg++;
      if (!prev[k] && !ctx.rewrite && a.状态 === '化解') a.状态 = '生效';
      if (a.品阶 === '绝' && a.状态 !== '化解' && day(a.期限) <= day(s.时空.日期)) a.状态 = '爆发';
    } else {
      if (
        pos >= (opening ? 3 + Math.min(neg, 3) : 9) ||
        (a.品阶 === '彩' && color >= (opening ? 1 : 2)) ||
        (opening && a.品阶 === '金' && gold >= 2)
      ) {
        s.结算.警告.push(k + ' 超过气运额度');
        if (!prev[k]) continue;
        a = copy(prev[k]);
      }
      if (a.品阶 === '金') gold++;
      if (a.品阶 === '彩') color++;
      pos++;
    }
    if (!prev[k] && entries(accepted).some(([name, b]) => b.互斥.includes(k) || a.互斥.includes(name))) {
      s.结算.警告.push(k + ' 互斥');
      continue;
    }
    accepted[k] = a;
  }
  s.气运 = accepted;
}

// 描述符同时生成强类型 Zod 树和逐字段预处理。容错发生在叶子级，保留同批其他命令。
const N = (min = 0, max = 100, def = 0, int = false) => ({ type: 'n', min, max, def, int });
const I = (def = 0, max = Number.MAX_SAFE_INTEGER) => N(0, max, def, true);
const E = (s, d) => {
  const vals = Array.isArray(s) ? s : s.split(' ');
  return { type: 'e', vals, def: d ?? vals[0] };
};
const T = (def = '') => ({ type: 't', def }),
  B = (def = false) => ({ type: 'b', def });
const R = (item) => ({ type: 'r', item }),
  L = (item) => ({ type: 'l', item });
const O = (shape) => ({ type: 'o', shape });
const D = { type: 'd' },
  Day = (def = '') => ({ type: 'date', def }),
  Hour = { type: 'clock', def: '' };
const text = T(),
  flag = B(),
  pct = N(),
  full = N(0, 100, 100),
  count = I(),
  tags = L(text),
  dict = R(text);
const scope = E(['全局', ...DB.vector]);
const quality = E('常规 精良 炼金 高阶炼金 传奇炼金 王权级 神话级');
const rate = N(0, 100000000, 1);
const skill = O({ 熟练度: pct, 阶段: text, 参战: B(true), 分支: tags, 来源: text, 说明: text });
const spell = O({
  名称: text,
  能力ID: text,
  序列: I(null, 9999),
  候选序列: L(I()),
  王系: text,
  高危: flag,
  周期: flag,
  危险等级: text,
  开发度: pct,
  精度: pct,
  领域半径: N(0, 1e9),
  进阶: tags,
  开启: flag,
  常备: flag,
  爆发限定: flag,
  方向: E(['言灵威能', ...DB.vector.filter((x) => x !== '言灵威能'), '全局']),
  倍率: rate,
  效果: text,
  代价: text,
});
const weapon = O({
  名称: text,
  类别: text,
  品质: quality,
  常备: B(true),
  装备中: B(true),
  完好: B(true),
  发挥: pct,
  激发: flag,
  倍率: rate,
  破防: tags,
  弹药: text,
  附加效果: text,
  来源: text,
  归属: text,
  位置: text,
});
const contract = O({
  模板: E('自定义 魔鬼生命契约'),
  对象: text,
  总份额: I(4),
  初始已付: count,
  已付: count,
  剩余: count,
  开启: flag,
  开启记录: tags,
  倍率: rate,
  方向: scope,
  终极协同: flag,
  融合程度: pct,
  条款: text,
  代价: text,
  债务: dict,
  跨轮: flag,
});
const statuses = R(
  O({
    性质: E('中性 增益 减益'),
    强度: E('轻微 一般 强烈 极端'),
    同源: text,
    有效: B(true),
    剩余回合: I(null),
    说明: text,
  }),
);
const quantity = O({ 数量: I(1), 单位: text, 类别: text, 品质: quality, 说明: text, 跨轮: flag });
const inv = R(quantity);
const money = O({ 人民币: N(0, 1e14), 美元: N(0, 1e14), 日元: N(0, 1e14), 其他: R(N(0, 1e14)) });
const blood = O({
  觉醒: flag,
  血统纯度: N(0, 100, null),
  临界血限: N(0, 100, 50),
  血限调整: N(-100, 100),
  临时纯度: N(-100, 100),
  稳定开发: pct,
  控制力: pct,
  再生: pct,
  侵蚀度: pct,
  永久侵蚀: pct,
  血清生效: flag,
  血清说明: text,
  源流: R(O({ 血系: text, 同源组: text, 王座: text, 主脉: flag, 觉醒: flag, 浓度: pct, 特性: tags })),
  王座权柄: tags,
});
const relation = O({
  好感: N(-200, 200),
  信任: N(-100, 100),
  情意: N(0, 100, null),
  羁绊: pct,
  关系: tags,
  记忆: tags,
  好感阶段: text,
  羁绊阶段: text,
});
const fighter = {
  姓名: text,
  原作ID: text,
  实例: text,
  形态: E('自动 第一形态 第二形态'),
  成长期: E('自动 前期 后期'),
  人格: text,
  种属: E('人类 混血种 死侍 亚龙种 纯血龙族 特殊生命'),
  世代: E('未知 四代种 三代种 次代种 初代种 双生合体 白王 黑王'),
  血裔: tags,
  评级: E('未知 F E D C B A S 超限'),
  血统: blood,
  黄金瞳失控: flag,
  暴血: E('未开启 一度 二度 三度 四度'),
  掌握暴血: I(0, 4),
  皇血解放: flag,
  龙躯解放: flag,
  龙形: flag,
  双生融合: flag,
  神格面具: flag,
  控制者: text,
  托管龙躯: flag,
  双骨刀: flag,
  王座主场: flag,
  失能: flag,
  原作爆发: flag,
  体能开发: pct,
  实战技艺: pct,
  常备构筑: pct,
  机动训练: pct,
  炼金造诣: pct,
  战术素养: pct,
  言灵: R(spell),
  秘术与体术: R(skill),
  装备: R(weapon),
  契约: R(contract),
  权柄: R(O({ 开启: flag, 倍率: rate, 方向: scope, 条件: text, 代价: text })),
  资源: O({
    体魄: full,
    精神: full,
    龙血活性: N(0, 100, 20),
    稳定活性: N(0, 100, 20),
    言灵负荷: pct,
    伤势: R(O({ 程度: E('轻伤 重伤 永久'), 部位: text, 描述: text, 治疗中: flag })),
  }),
  生效状态: statuses,
  六维调整: R(pct),
  战力覆写: N(0, Number.MAX_SAFE_INTEGER, null),
  原作构筑基准: N(0, Number.MAX_SAFE_INTEGER),
  原作档案: D,
  战力: D,
  血统判定: D,
};
const actor = O({
  ...fighter,
  在场: flag,
  位置: text,
  共享定位: flag,
  表层姓名: text,
  表层种属: text,
  表层战力: text,
  揭晓: flag,
  知情者: tags,
  现实存在: B(true),
  世界记录: E('沿用 正常 遭抹除 被替代'),
  记录判定: text,
  记得的人: tags,
  生死: E('沿用 在世 死亡 失踪 假死 沉睡'),
  生死判定: text,
  归档: flag,
  最后出场: text,
  关系: relation,
  处境: text,
  宿命事件: tags,
  随身资产: tags,
  行囊: inv,
});
const hero = O({
  ...fighter,
  来历: E('原住民 穿越者'),
  性别: text,
  生日: text,
  身份: text,
  外貌: text,
  性格: text,
  背景: text,
  简介: text,
  原作知识: text,
  别名: tags,
  前世身份: tags,
  生死: E('在世 死亡 失踪 假死 沉睡'),
  学籍: O({
    学院: text,
    学段: text,
    年级: I(0, 100),
    专业: text,
    学号: text,
    入学日期: Day(),
    学分: N(0, 1e6),
    绩点: N(0, 100, null),
    课程: R(O({ 成绩: text, 学分: N(0, 1e4), 状态: text })),
  }),
  权限: dict,
  职位: dict,
});
const effect = O({ 名称: text, 起因: text, 原作走向: text, 影响卡号: tags, 说明: text, 结果: text, 收束: flag, 人物: tags });
const trait = O({
  品阶: E('白 黄 紫 红 金 彩 厄 绝'),
  类别: E('命格 血统 体质 机缘 心性 宿命'),
  效果: text,
  代价: text,
  来源: text,
  进度: pct,
  互斥: tags,
  化解条件: text,
  化解依据: text,
  已达成: flag,
  状态: E('生效 压制 化解 爆发'),
  触发条件: text,
  劫兆: text,
  期限: Day(),
  剩余日: N(-1e8, 1e8, null, true),
});
const task = O({
  说明: text,
  负责人: text,
  参与者: tags,
  开始: Day(),
  到期: Day(),
  状态: E('筹备 进行中 停工 待结算 完成 失败'),
  进度: pct,
  结果: text,
  预算: N(0, 1e14),
  材料: dict,
});
const org = O({
  类型: text,
  自建: flag,
  职位: text,
  权限: tags,
  身份: E('成员 骨干 领导'),
  人事: R(O({ 职务: text, 权限: tags, 忠诚: pct, 派系: text, 状态: text })),
  据点: R(O({ 地点: text, 设施: tags, 等级: count, 控制者: text })),
  工程: R(task),
  任务: R(task),
  内部局势: dict,
  影响力: pct,
  凝聚力: pct,
  公库: money,
  仓库: inv,
  每日收支: R(N(-1e10, 1e10)),
  上次结算: Day(),
});
const deal = O({
  契约: text,
  对象: text,
  要求: text,
  内容: text,
  代价类型: E('生命 记忆 寿命 能力 感情 控制权 因果 其他'),
  代价: text,
  份额: I(1),
  免费: flag,
  接受: flag,
  接受依据: text,
  已开启: flag,
  履约: E('提议 待履约 完成 部分履约 失败 拒绝'),
  部分应付: I(null),
  隐藏条款: text,
  支付结果: text,
  已结算: flag,
});
const transaction = O({ 来源: text, 去向: text, 币种: text, 物品: text, 数量: N(0, 1e14), 事由: text });
const opponent = O({
  目标: text,
  行动: text,
  维度: scope,
  我方手段: text,
  敌方手段: text,
  伤害口径: E('自动 实战 演习 幻境 循环'),
  队友: tags,
  敌援: tags,
  地形: N(-3, 3, 0, true),
  龙威: N(-3, 3, 0, true),
  情报: N(-2, 2, 0, true),
  战术: N(-3, 3, 0, true),
  元素: text,
  环境: text,
  弱点: text,
  弹药: text,
  用量: I(1),
  真实交锋: B(true),
});
const node = O({
  上级: text,
  别名: tags,
  秘密: flag,
  经度: N(-180, 180, null),
  纬度: N(-90, 90, null),
  X: N(0, 100, null),
  Y: N(0, 100, null),
  说明: text,
});
const receipt = O({ 类别: text, 标题: text, 摘要: text, 日期: text, 时刻: text });
const root = O({
  版本: text,
  设置: O({ 训练: E('课单 叙事'), 沉浸遮罩: flag, 启用气运: B(true), 同楼修档: B(true), 对抗骰: B(true), 自由战力: flag }),
  时空: O({
    日期: Day('2009-05-15'),
    时刻: Hour,
    地点: T('南方小城'),
    当前卷: E(volumes, '1'),
    正典分支: E('共享 旧版线 重启线'),
    世界: E('常规 α β γ'),
    时层: E('现实主线 世界γ线 读档循环 尼伯龙根幻境 历史往事 神话纪元'),
    轮回段: T('常规主线'),
    场景日期: text,
    跳时总结: text,
  }),
  原作指导: O({
    开局卡号: text,
    游标: text,
    已完结: flag,
    手动锁幕: text,
    定位卡号: text,
    跳时: flag,
    跳至: text,
    关键抉择: tags,
    事件: R(E('未发生 已发生 已改写 无法发生')),
    改写: R(O({ 走向: text, 关联蝴蝶: tags })),
    定位: D,
    基准: D,
  }),
  蝴蝶效应: R(effect),
  永久改写: R(effect),
  轮回: O({
    指令: E('无 建立 读档 收束'),
    尝试: count,
    跳过次数: count,
    记忆资格: tags,
    跨轮物资: tags,
    保留线索: tags,
    锚点: text,
    快照: D,
    外界日期: Day(),
    外界时刻: Hour,
    疲劳: pct,
  }),
  主角: hero,
  人物: R(actor),
  人物归档: R(actor),
  训练簿: R(
    O({
      项目: text,
      类别: E('技艺 言灵 体能 血统 炼金 战术 机动'),
      次数: N(0, 1e6, 1),
      效率: N(0, 5, 1),
      依据: text,
    }),
  ),
  休养: O({ 小时: N(0, 1e6), 质量: N(0, 2, 1), 治疗: flag, 透支: flag, 永久损伤: pct }),
  气运: R(trait),
  战斗: O({
    交战中: flag,
    战术: E('常规交锋 全力强攻 游斗蓄势 防守掩护 动用底牌 强行突围'),
    主动: flag,
    对手: tags,
    本合: opponent,
    回合: count,
    蓄势: I(0, 3),
    裁决: D,
  }),
  组织: R(org),
  钱包: money,
  行囊: inv,
  专项资产: O({
    黑卡: R(
      O({
        发行: text,
        持卡人: text,
        额度: N(0, 1e14, null),
        已用: N(0, 1e14),
        币种: text,
        用途: text,
        有效: B(true),
      }),
    ),
    支票: dict,
    权限配额: R(count),
  }),
  调拨: R(transaction),
  交易: R(deal),
  叙事核心: O({ 名称: text, 数据: D }),
  金手指: O({ 名称: text, 数据: D }),
  扩展: R(D),
  扩展提示: D,
  终端: O({ 状态: text, 身份: text, 会话锚点: text, 论坛锚点: text, 未读: count, 权限: tags }),
  天机: O({ 当前节点: text, 父节点: text, 分支: tags, 推演锚点: text }),
  地图: O({
    当前位置: D,
    定位提示: text,
    上级提示: text,
    当前行程: O({
      状态: E('停留 在途 抵达 中止'),
      起点: text,
      目的地: text,
      交通工具: text,
      载具内: text,
      路线: tags,
      进度: N(0, 100, null),
      预计分钟: count,
      已行分钟: count,
    }),
    特殊空间: O({ 名称: text, 入口: text, 出口: text, 内部位置: text }),
    已知地点: dict,
    探索足迹: R(O({ 首次: Day(), 最近: Day(), 次数: count, 回忆: text })),
    人物行踪: R(O({ 地点: text, 日期: Day(), 来源: text })),
    标记: R(O({ 图层: text, 地点: text, 说明: text, 可见: B(true) })),
    地点状态: dict,
    环境变化: text,
    自定义地点: R(node),
  }),
  结算: O({ 楼层: text, 账本: dict, 记录: tags, 回执: L(receipt), 警告: tags }),
});
function zTree(q) {
  switch (q.type) {
    case 'o':
      return z.object(Object.fromEntries(entries(q.shape).map(([k, d]) => [k, zTree(d)])));
    case 'l':
      return z.array(zTree(q.item));
    case 'r':
      return z.record(z.string(), zTree(q.item));
    case 'b':
      return z.boolean();
    case 'e':
      return z.enum(q.vals);
    case 'n': {
      let n = z.number().min(q.min).max(q.max);
      if (q.int) n = n.int();
      return q.def === null ? n.nullable() : n;
    }
    case 'd':
      return z.unknown();
    default:
      return z.string();
  }
}
function readField(q, x, prev, path, warn) {
  const bad = () => {
    if (x !== undefined) warn(path + ' 值无效，已回退');
    if (prev !== undefined) return readField(q, prev, undefined, path, () => {});
    if (q.type === 'l') return [];
    if (q.type === 'r' || q.type === 'd') return {};
    if (q.type === 'o') return readField(q, {}, undefined, path, warn);
    return q.def;
  };
  if (x === undefined) return bad();
  if (q.type === 'd') return obj(x) ? copy(x) : bad();
  if (q.type === 'o' || q.type === 'r') {
    if (typeof x === 'string' && x.trim().startsWith('{'))
      try {
        x = JSON.parse(x);
      } catch {}
    if (!obj(x)) return bad();
    if (q.type === 'r') {
      const out = {};
      for (const [rawK, v] of Object.entries(x)) {
        if (typeof rawK !== 'string' || rawK.startsWith('$')) continue;
        const k = stripZw(rawK).trim();
        if (!safeKey(k)) continue;
        const prevVal = own(prev, k) ? prev[k] : own(prev, rawK) ? prev[rawK] : undefined;
        let itemVal = v;
        if (q.item.type === 'o' && !obj(v) && prevVal === undefined) {
          if (q.item === quantity && numberValue(v) != null) itemVal = { 数量: v };
          else if (q.item === skill && numberValue(v) != null) itemVal = { 熟练度: v };
          else {
            warn(path + '/' + k + ' 条目无效');
            continue;
          }
        }
        if (own(out, k) && obj(out[k]) && obj(itemVal)) itemVal = { ...out[k], ...itemVal };
        out[k] = readField(q.item, itemVal, prevVal, path + '/' + k, warn);
      }
      return out;
    }
    const input = { ...x };
    for (const [k, v] of entries(x)) {
      if (k.startsWith('$')) continue;
      if (!own(q.shape, k)) {
        const canonical = fieldNames[clean(k)];
        if (own(q.shape, canonical)) input[canonical] = v;
        else if (q === effect && (k === '标题' || k === '蝴蝶名称')) input.名称 = v;
        else if (q === effect && (k === '后果' || k === '影响' || k === '连锁')) {
          if (!input.说明) input.说明 = v;
          else if (!input.结果) input.结果 = v;
        } else if (q === effect && k === '等级') {
          // 兼容跨卡习惯写的蝴蝶等级字段，不报非登记字段警告
        } else if (q === transaction && (k === '目标' || k === '接收方')) {
          if (!input.去向) input.去向 = v;
        } else warn(path + '/' + k + ' 非登记字段');
      }
    }
    const result = Object.fromEntries(
      entries(q.shape).map(([k, d]) => [k, readField(d, input[k], prev?.[k], path + '/' + k, warn)]),
    );
    if (q === spell) fillSpell(result, path.slice(path.lastIndexOf('/') + 1), input);
    if (q === trait && Array.isArray(result.互斥))
      result.互斥 = unique(result.互斥.map((t) => stripZw(t).trim()).filter(Boolean));
    return result;
  }
  if (q.type === 'l') {
    if (typeof x === 'string' && q.item.type === 't') x = split(x);
    return Array.isArray(x)
      ? x.map((v, i) => readField(q.item, v, prev?.[i], path + '/' + i, warn)).filter((v) => v !== '')
      : bad();
  }
  if (q.type === 'n') {
    if (x === null && q.def === null) return null;
    const n = numberValue(x);
    if (n == null) return bad();
    if (n < q.min || n > q.max) warn(path + ' 已限幅');
    return clamp(q.int ? Math.trunc(n) : n, q.min, q.max);
  }
  const isNullishText =
    x === null || (typeof x === 'string' && /^(?:null|undefined|nil|none)$/i.test(x.trim()));
  if (q.type === 'b') return boolValue(x) ?? bad();
  if (q.type === 'e') return enumValue(q.vals, x) ?? bad();
  if (q.type === 'date') return !q.def && (x === '' || isNullishText) ? '' : (iso(x) ?? bad());
  if (q.type === 'clock') return !q.def && (x === '' || isNullishText) ? '' : (clock(x) ?? bad());
  if (isNullishText) return !q.def ? '' : bad();
  return ['string', 'number'].includes(typeof x) ? String(x) : bad();
}
function mergeRawActorInput(base, inc, preferInc = false) {
  if (!obj(base)) return { ...inc };
  if (!obj(inc)) return { ...base };
  const incOnStage = Boolean(inc.在场) && !Boolean(base.在场);
  const out = { ...base, ...inc };
  if (!preferInc && (base.在场 || inc.在场)) out.在场 = true;
  if (base.揭晓 || inc.揭晓) out.揭晓 = true;
  for (const f of ['处境', '位置', '表层姓名', '表层种属', '表层战力', '最后出场', '人格']) {
    const bv = typeof base[f] === 'string' ? base[f].trim() : '';
    const iv = typeof inc[f] === 'string' ? inc[f].trim() : '';
    if (preferInc) {
      if (iv) out[f] = inc[f];
      else if (bv && inc[f] === undefined) out[f] = base[f];
    } else {
      if (bv && (!iv || (!incOnStage && (f === '处境' || f === '位置')))) out[f] = base[f];
      else if (iv) out[f] = inc[f];
    }
  }
  for (const arrKey of ['血裔', '知情者', '记得的人', '宿命事件', '随身资产']) {
    if (Array.isArray(base[arrKey]) || Array.isArray(inc[arrKey])) {
      out[arrKey] = unique([...(Array.isArray(base[arrKey]) ? base[arrKey] : []), ...(Array.isArray(inc[arrKey]) ? inc[arrKey] : [])]);
    }
  }
  for (const dictKey of ['言灵', '秘术与体术', '装备', '契约', '权柄', '生效状态', '行囊']) {
    if (obj(base[dictKey]) || obj(inc[dictKey])) {
      out[dictKey] = { ...(obj(base[dictKey]) ? base[dictKey] : {}), ...(obj(inc[dictKey]) ? inc[dictKey] : {}) };
    }
  }
  if (obj(base.关系) || obj(inc.关系)) {
    const br = obj(base.关系) ? base.关系 : {};
    const ir = obj(inc.关系) ? inc.关系 : {};
    const mr = { ...br, ...ir };
    if (preferInc) {
      for (const nk of ['好感', '信任', '羁绊', '情意']) {
        const inum = numberValue(ir[nk]);
        if (inum != null) mr[nk] = inum;
        else if (ir[nk] === null && nk === '情意') mr.情意 = null;
        else if (br[nk] !== undefined) mr[nk] = br[nk];
      }
    } else {
      for (const nk of ['好感', '信任']) {
        const bn = numberValue(br[nk]);
        const inum = numberValue(ir[nk]);
        if (bn != null && inum != null) mr[nk] = bn !== 0 && inum === 0 ? bn : Math.abs(bn) > Math.abs(inum) ? bn : inum;
        else if (bn != null) mr[nk] = bn;
      }
      if (numberValue(br.羁绊) != null || numberValue(ir.羁绊) != null) {
        mr.羁绊 = Math.max(numberValue(br.羁绊) || 0, numberValue(ir.羁绊) || 0);
      }
      if (br.情意 != null && ir.情意 == null) mr.情意 = br.情意;
      else if (numberValue(br.情意) != null && numberValue(ir.情意) != null) {
        mr.情意 = Math.max(numberValue(br.情意), numberValue(ir.情意));
      }
    }
    if (Array.isArray(br.关系) || Array.isArray(ir.关系)) {
      mr.关系 = preferInc && Array.isArray(ir.关系) ? unique(ir.关系) : unique([...(Array.isArray(br.关系) ? br.关系 : []), ...(Array.isArray(ir.关系) ? ir.关系 : [])]);
    }
    if (Array.isArray(br.记忆) || Array.isArray(ir.记忆)) {
      mr.记忆 = preferInc && Array.isArray(ir.记忆) ? unique(ir.记忆) : unique([...(Array.isArray(br.记忆) ? br.记忆 : []), ...(Array.isArray(ir.记忆) ? ir.记忆 : [])]);
    }
    out.关系 = mr;
  }
  return out;
}
function findSavedActorBySurface(rawName, prev) {
  const k = stripZw(rawName || '').trim();
  if (!k) return ['人物', ''];
  if (!obj(prev)) {
    const canon0 = resolveName(k);
    return ['人物', canon0 || k];
  }
  for (const poolName of ['人物', '人物归档']) {
    const pool = prev[poolName];
    if (!obj(pool)) continue;
    if (own(pool, k)) return [poolName, k];
    const canon = resolveName(k);
    if (canon && own(pool, canon)) return [poolName, canon];
  }
  for (const poolName of ['人物', '人物归档']) {
    const pool = prev[poolName];
    if (!obj(pool)) continue;
    const hits = [];
    for (const [pk, pa] of entries(pool)) {
      if (!obj(pa)) continue;
      const surf = stripZw(pa.表层姓名 || '').trim();
      const nm = stripZw(pa.姓名 || '').trim();
      if ((surf && surf === k) || (nm && nm === k)) hits.push(pk);
    }
    if (hits.length === 1) return [poolName, hits[0]];
  }
  const canon = resolveName(k);
  if (canon && own(DB.cast, canon)) return ['人物', canon];
  return ['人物', canon || k];
}
function splitJointActorNames(rawKey, prev) {
  const k = stripZw(rawKey || '').trim();
  if (!k || own(DB.cast, k) || !/[&＆／]/u.test(k)) return null;
  const parts = k
    .split(/[&＆／]/u)
    .map((s) => stripZw(s).trim())
    .filter(Boolean);
  if (parts.length < 2) return null;
  const targets = [];
  for (const p of parts) {
    const [poolName, id] = findSavedActorBySurface(p, prev);
    const known = own(DB.cast, id) || own(prev?.人物, id) || own(prev?.人物归档, id);
    if (!known || !safeKey(id)) return null;
    if (!targets.some((t) => t[1] === id)) targets.push([poolName, id]);
  }
  return targets.length >= 2 ? targets : null;
}
function parseMvuPathSegs(rawPath) {
  if (typeof rawPath !== 'string') return null;
  let s = rawPath.trim().replace(/^[\\"'` ]*(.*?)[\\"'` ]*$/, '$1');
  s = s.replace(/^(?:stat_data|status_current_variables)\.?/, '');
  if (!s) return [];
  if (s.startsWith('/')) {
    return s
      .slice(1)
      .split('/')
      .map((x) => x.replaceAll('~1', '/').replaceAll('~0', '~'));
  }
  const segs = [];
  const re = /\[("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|[^[\]]+)\]|([^.[\]]+)/g;
  let m;
  while ((m = re.exec(s)) !== null) {
    if (m[1] !== undefined) {
      const inner = m[1].trim();
      if ((inner.startsWith('"') && inner.endsWith('"')) || (inner.startsWith("'") && inner.endsWith("'"))) {
        try {
          segs.push(String(JSON.parse(inner.startsWith("'") ? '"' + inner.slice(1, -1).replace(/"/g, '\\"') + '"' : inner)));
          continue;
        } catch {}
      }
      segs.push(inner);
    } else if (m[2] !== undefined) {
      segs.push(m[2]);
    }
  }
  return segs;
}
function encodeMvuPathSegs(segs) {
  return segs.map((x) => '[' + JSON.stringify(String(x)) + ']').join('');
}
function decodeArgScalar(raw) {
  if (typeof raw !== 'string') return raw;
  const t = raw.trim();
  try {
    return JSON.parse(t);
  } catch {
    return t.replace(/^[\\"'` ]*(.*?)[\\"'` ]*$/, '$1');
  }
}
function rewriteCommandPaths(cmds, prev) {
  if (!Array.isArray(cmds)) return cmds;
  const rewriteSingleSegs = (segs) => {
    if (!Array.isArray(segs) || !segs.length) return null;
    // 兼容 /原作指导/事件/<卡号>/走向 -> /原作指导/改写/<卡号>/走向
    if (segs[0] === '原作指导' && segs[1] === '事件' && segs.length >= 4) {
      const sub = segs[3];
      if (sub === '状态' || sub === '结局') return [['原作指导', '事件', segs[2]]];
      if (['走向', '改写', '实际走向', '原因', '说明'].includes(sub))
        return [['原作指导', '改写', segs[2], '走向', ...segs.slice(4)]];
      if (['关联蝴蝶', '蝴蝶'].includes(sub))
        return [['原作指导', '改写', segs[2], '关联蝴蝶', ...segs.slice(4)]];
    }
    if ((segs[0] === '已建档离场人物' || segs[0] === '人物') && segs.length >= 2) {
      const joint = splitJointActorNames(segs[1], prev);
      if (joint) return joint.map(([pool, id]) => [pool, id, ...segs.slice(2)]);
      const [pool, id] = findSavedActorBySurface(segs[1], prev);
      if (pool !== segs[0] || id !== segs[1]) return [[pool, id, ...segs.slice(2)]];
    }
    return null;
  };

  for (let i = 0; i < cmds.length; i++) {
    const cmd = cmds[i];
    if (!cmd || !Array.isArray(cmd.args) || !cmd.args.length) continue;
    if (cmd.type === 'insert' && cmd.args.length >= 3) {
      const parentSegs = parseMvuPathSegs(cmd.args[0]);
      if (parentSegs && parentSegs.length === 1 && parentSegs[0] === '调拨' && decodeArgScalar(cmd.args[1]) === '-') {
        cmd.args[1] = JSON.stringify('T' + (i + 1));
        continue;
      }
      if (parentSegs && parentSegs.length === 1 && (parentSegs[0] === '已建档离场人物' || parentSegs[0] === '人物')) {
        const rawActorKey = String(decodeArgScalar(cmd.args[1]) ?? '');
        const joint = splitJointActorNames(rawActorKey, prev);
        if (joint) {
          const clones = joint.map(([pool, id]) => ({
            ...cmd,
            args: [encodeMvuPathSegs([pool]), JSON.stringify(id), cmd.args[2]],
          }));
          cmds.splice(i, 1, ...clones);
          i += clones.length - 1;
          continue;
        }
        const [pool, id] = findSavedActorBySurface(rawActorKey, prev);
        if (pool !== parentSegs[0] || id !== rawActorKey) {
          const valDecoded = decodeArgScalar(cmd.args[2]);
          if (obj(valDecoded) && rawActorKey !== id && !valDecoded.表层姓名 && own(DB.cast, id)) {
            valDecoded.表层姓名 = rawActorKey;
            cmd.args[2] = JSON.stringify(valDecoded);
          }
          cmd.args[0] = encodeMvuPathSegs([pool]);
          cmd.args[1] = JSON.stringify(id);
        }
        continue;
      }
      if (parentSegs) {
        const mapped = rewriteSingleSegs(parentSegs);
        if (mapped && mapped.length === 1) cmd.args[0] = encodeMvuPathSegs(mapped[0]);
        else if (mapped && mapped.length > 1) {
          const clones = mapped.map((s) => ({ ...cmd, args: [encodeMvuPathSegs(s), ...cmd.args.slice(1)] }));
          cmds.splice(i, 1, ...clones);
          i += clones.length - 1;
        }
      }
    } else if (cmd.type === 'move' && cmd.args.length >= 2) {
      const s0 = parseMvuPathSegs(cmd.args[0]);
      const s1 = parseMvuPathSegs(cmd.args[1]);
      const m0 = s0 && rewriteSingleSegs(s0);
      const m1 = s1 && rewriteSingleSegs(s1);
      if (m0 && m0.length === 1) cmd.args[0] = encodeMvuPathSegs(m0[0]);
      if (m1 && m1.length === 1) cmd.args[1] = encodeMvuPathSegs(m1[0]);
    } else {
      const segs = parseMvuPathSegs(cmd.args[0]);
      const mapped = segs && rewriteSingleSegs(segs);
      if (mapped && mapped.length === 1) {
        cmd.args[0] = encodeMvuPathSegs(mapped[0]);
      } else if (mapped && mapped.length > 1) {
        const clones = mapped.map((s) => ({ ...cmd, args: [encodeMvuPathSegs(s), ...cmd.args.slice(1)] }));
        cmds.splice(i, 1, ...clones);
        i += clones.length - 1;
      }
    }
  }
  return cmds;
}
let parseContext = null;
const schemaTree = zTree(root);
function prepare(input) {
  const warnings = new Set();
  const prev = parseContext?.prev;
  // 兼容斗罗式扁平路径（/叙事核心/<字段>、/叙事核心/核心）与龙族嵌套路径（/叙事核心/数据/<字段>）自动归一，零补丁丢失
  if (obj(input)) {
    let patchedSlots = null;
    for (const [slotKey, idAlias] of [['叙事核心', '核心'], ['金手指', '类型']]) {
      if (!obj(input[slotKey])) continue;
      const rawSlot = input[slotKey];
      const nameVal =
        typeof rawSlot.名称 === 'string' && rawSlot.名称 !== ''
          ? rawSlot.名称
          : typeof rawSlot[idAlias] === 'string' && rawSlot[idAlias] !== ''
            ? rawSlot[idAlias]
            : rawSlot.名称 === '' || rawSlot[idAlias] === ''
              ? ''
              : (prev?.[slotKey]?.名称 || '');
      const extra = {};
      for (const [ek, ev] of entries(rawSlot)) {
        if (ek !== '名称' && ek !== idAlias && ek !== '启用' && ek !== '数据') extra[ek] = ev;
      }
      if (Object.keys(extra).length || own(rawSlot, idAlias) || own(rawSlot, '启用')) {
        const mergedData = Object.keys(extra).length
          ? {
              ...(obj(prev?.[slotKey]?.数据) ? copy(prev[slotKey].数据) : {}),
              ...extra,
              ...(obj(rawSlot.数据) ? rawSlot.数据 : {}),
            }
          : (rawSlot.数据 !== undefined ? rawSlot.数据 : prev?.[slotKey]?.数据);
        patchedSlots = patchedSlots || { ...input };
        patchedSlots[slotKey] = {
          名称: nameVal,
          ...(mergedData !== undefined ? { 数据: mergedData } : {}),
        };
      }
    }
    if (patchedSlots) input = patchedSlots;
    // 兼容 /原作指导/事件/<卡号> 传对象 {状态, 走向/改写/原因, 关联蝴蝶} 以及 /原作指导/改写/<卡号> 传简写字符串
    if (obj(input.原作指导) && (obj(input.原作指导.事件) || obj(input.原作指导.改写))) {
      let evChanged = false,
        rwChanged = false;
      const evCopy = obj(input.原作指导.事件) ? { ...input.原作指导.事件 } : undefined;
      const rwCopy = obj(input.原作指导.改写)
        ? { ...input.原作指导.改写 }
        : obj(prev?.原作指导?.改写)
          ? copy(prev.原作指导.改写)
          : {};
      if (evCopy) {
        for (const [cid, val] of entries(evCopy)) {
          if (!obj(val)) continue;
          evCopy[cid] = val.状态 ?? val.结局 ?? '已改写';
          evChanged = true;
          const desc = val.走向 ?? val.改写 ?? val.实际走向 ?? val.说明 ?? val.原因;
          const bfs = val.关联蝴蝶 ?? val.蝴蝶;
          if (desc !== undefined || bfs !== undefined) {
            const baseRw = obj(rwCopy[cid]) ? rwCopy[cid] : {};
            rwCopy[cid] = {
              ...baseRw,
              ...(desc !== undefined ? { 走向: desc } : {}),
              ...(bfs !== undefined ? { 关联蝴蝶: bfs } : {}),
            };
            rwChanged = true;
          }
        }
      }
      if (obj(input.原作指导.改写)) {
        for (const [cid, val] of entries(input.原作指导.改写)) {
          if (typeof val === 'string') {
            const baseRw = obj(prev?.原作指导?.改写?.[cid]) ? prev.原作指导.改写[cid] : {};
            rwCopy[cid] = { ...baseRw, 走向: val };
            rwChanged = true;
          } else if (obj(val) && val.走向 === undefined && (val.改写 || val.实际走向 || val.说明 || val.原因)) {
            rwCopy[cid] = { ...val, 走向: val.改写 || val.实际走向 || val.说明 || val.原因 };
            rwChanged = true;
          }
        }
      }
      if (evChanged || rwChanged) {
        input = {
          ...input,
          原作指导: {
            ...input.原作指导,
            ...(evChanged ? { 事件: evCopy } : {}),
            ...(rwChanged ? { 改写: rwCopy } : {}),
          },
        };
      }
    }
    // 自由战力模式下允许世界书/MOD 直接写 /主角/战力/常态/数值 或 /人物/<名>/战力/常态/数值 生效
    const freePowerOn = Boolean(
      own(input.设置 || {}, '自由战力') ? boolValue(input.设置.自由战力) : prev?.设置?.自由战力,
    );
    if (freePowerOn) {
      if (obj(input.主角) && (input.主角.战力覆写 == null || input.主角.战力覆写 === prev?.主角?.战力覆写)) {
        const directHeroP = numberValue(input.主角?.战力?.常态?.数值);
        if (directHeroP != null && directHeroP !== prev?.主角?.战力?.常态?.数值) {
          input = { ...input, 主角: { ...input.主角, 战力覆写: directHeroP } };
        }
      }
      if (obj(input.人物)) {
        let ppatched = false;
        const pMap = { ...input.人物 };
        for (const [pk, pv] of entries(pMap)) {
          const prevNpc = prev?.人物?.[pk] ?? prev?.人物?.[resolveName(pk)];
          if (!obj(pv) || (pv.战力覆写 != null && pv.战力覆写 !== prevNpc?.战力覆写)) continue;
          const directNpcP = numberValue(pv?.战力?.常态?.数值);
          const prevNpcP = prevNpc?.战力?.常态?.数值;
          if (directNpcP != null && directNpcP !== prevNpcP) {
            pMap[pk] = { ...pv, 战力覆写: directNpcP };
            ppatched = true;
          }
        }
        if (ppatched) input = { ...input, 人物: pMap };
      }
    }
  }
  // 兼容 AI 误将 <本局事实>.已建档离场人物 作为 JSONPatch 根路径提交：零警告无损合入 人物
  let offstageIncomingKeys = null;
  if (obj(input) && own(input, '已建档离场人物')) {
    const { 已建档离场人物: rawOff, ...restInput } = input;
    if (obj(rawOff)) {
      const mergedPeople = obj(restInput.人物) ? { ...restInput.人物 } : {};
      offstageIncomingKeys = new Set();
      for (const [ok, ov] of entries(rawOff)) {
        const offTag = '$offstage$' + ok;
        mergedPeople[offTag] = ov;
        offstageIncomingKeys.add(offTag);
      }
      input = { ...restInput, 人物: mergedPeople };
    } else {
      input = restInput;
    }
  }
  // 归档人物可以只写本轮差异重新入场。主键、别名、姓名字段与前一条补丁都共享同一份旧档。
  if (obj(input?.人物)) {
    const people = {};
    const expandedEntries = [];
    for (const [rawK, raw] of entries(input.人物)) {
      const isOffstagePatch = Boolean(offstageIncomingKeys?.has(rawK));
      const actualRawK = isOffstagePatch ? rawK.slice('$offstage$'.length) : rawK;
      if (actualRawK.startsWith('$')) continue;
      const joint = splitJointActorNames(actualRawK, prev);
      if (joint && obj(raw)) {
        for (const [, jid] of joint) expandedEntries.push([jid, copy(raw), true]);
      } else {
        expandedEntries.push([actualRawK, raw, isOffstagePatch]);
      }
    }
    const sourceWasSavedMain = new Set();
    for (const [rawK, raw, isOverlayPatch] of expandedEntries) {
      const k = stripZw(rawK).trim();
      const rawNameField = obj(raw) && typeof raw.姓名 === 'string' ? stripZw(raw.姓名).trim() : '';
      const byKey = resolveName((obj(raw) && typeof raw.原作ID === 'string' && raw.原作ID) || k);
      const byName = !own(DB.cast, byKey) && rawNameField ? resolveName(rawNameField) : '';
      let id = raw?.实例 ? k : own(DB.cast, byKey) ? byKey : own(DB.cast, byName) ? byName : byKey;
      if (!raw?.实例 && !own(DB.cast, id) && !own(prev?.人物, id) && !own(prev?.人物归档, id)) {
        const [, surfMatchedId] = findSavedActorBySurface(k, prev);
        if (surfMatchedId) id = surfMatchedId;
      }
      if (!safeKey(id)) continue;
      const saved =
        prev?.人物?.[id] ||
        prev?.人物归档?.[id] ||
        prev?.人物?.[k] ||
        prev?.人物归档?.[k] ||
        prev?.人物?.[rawK] ||
        prev?.人物归档?.[rawK];
      if (!obj(raw)) {
        people[id] = raw;
        continue;
      }
      const isExactSavedMain = !isOverlayPatch && k === id && Boolean(prev?.人物?.[id]);
      const preferIncoming = Boolean(prev) && (isOverlayPatch || (sourceWasSavedMain.has(id) && !isExactSavedMain));
      if (own(people, id)) {
        people[id] = isExactSavedMain && !sourceWasSavedMain.has(id)
          ? mergeRawActorInput(raw, people[id], true)
          : mergeRawActorInput(people[id], raw, preferIncoming);
      } else {
        people[id] = { ...raw };
      }
      if (isExactSavedMain) sourceWasSavedMain.add(id);
      if (k !== id && !people[id].表层姓名) people[id].表层姓名 = rawNameField && rawNameField !== id ? rawNameField : k;
      if (saved && (prev.人物归档?.[id] || prev.人物归档?.[k]) && (raw.在场 || isOverlayPatch)) {
        const nextArchiveFlag = raw.在场 ? false : Boolean(saved.归档);
        people[id] = readField(actor, { ...people[id], 归档: nextArchiveFlag }, saved, '/人物/' + id, (w) => warnings.add(w));
      }
    }
    input = { ...input, 人物: people };
  }
  const value = readField(root, input, prev, '', (s) => warnings.add(s));
  value.结算.警告 = unique([...(parseContext?.warnings || []), ...warnings]);
  if (parseContext?.warnings) for (const w of warnings) parseContext.warnings.add(w);
  return value;
}
const Schema = z.preprocess(prepare, schemaTree).transform((s) => {
  if (parseContext?.batch) {
    parseContext.prev = copy(s);
    return s;
  }
  return finishRoot(s, parseContext);
});
function normalize(input, prev, extra = {}) {
  const old = parseContext;
  parseContext = { prev, ...extra };
  try {
    return Schema.parse(input);
  } finally {
    parseContext = old;
  }
}

const heroNames = (s) => unique([s.主角.姓名, s.主角.原作ID, ...s.主角.别名, ...s.主角.前世身份].map(resolveName));
function excluded(s, name) {
  return heroNames(s).includes(resolveName(name));
}
const stageAt = (score, max, text) => text[max.findIndex((n) => score <= n)];
function isUnhydratedLegacyActor(h) {
  return (
    h.血统.血统纯度 === null &&
    !h.血统.觉醒 &&
    h.血统.稳定开发 === 0 &&
    h.体能开发 === 0 &&
    h.实战技艺 === 0 &&
    h.常备构筑 === 0 &&
    h.机动训练 === 0 &&
    h.炼金造诣 === 0 &&
    h.战术素养 === 0 &&
    Object.keys(h.言灵).length === 0 &&
    Object.keys(h.秘术与体术).length === 0 &&
    Object.keys(h.装备).length === 0
  );
}
function hydrateActor(s, h, id, isHero = false) {
  const p = profile(s, id, h);
  if (id === '楚子航' && h.关系 && s.原作指导.基准.楚子航记录 === '遭抹除' && h.世界记录 === '沿用') {
    h.记得的人 = unique([...h.记得的人, ...s.原作指导.基准.记得楚子航]);
  }
  h.原作档案 = p || {};
  const legacyBlank = !isHero && p && h.原作构筑基准 > 0 && isUnhydratedLegacyActor(h);
  if (p && (!h.原作构筑基准 || legacyBlank)) {
    if (legacyBlank) h.种属 = '人类';
    restoreDefaults(h, p, { isHero });
    h.原作构筑基准 = buildPower(h).raw;
  }
  const b = h.血统;
  let primary = false;
  for (const src of Object.values(b.源流))
    if (src.主脉) {
      src.主脉 = !primary;
      primary = true;
    }
  b.侵蚀度 = Math.max(b.永久侵蚀, b.侵蚀度);
  h.血统判定 = bloodStatus(h);
  h.战力 = combatPower(h, p, h.原作构筑基准, Boolean(s.设置?.自由战力));
  for (const c of Object.values(h.契约)) {
    c.已付 = Math.min(c.总份额, Math.max(c.已付, c.初始已付));
    c.剩余 = c.总份额 - c.已付;
  }
  if (!h.关系) return;
  const r = h.关系;
  if (Array.isArray(r.记忆) && r.记忆.length > 1) {
    const dedup = [];
    const seenMem = new Set();
    for (const m of r.记忆) {
      const t = stripZw(m).trim();
      if (!t) continue;
      const norm = t.replace(/\s+/g, '');
      if (seenMem.has(norm)) continue;
      seenMem.add(norm);
      dedup.push(t);
    }
    // 2.0.0: 存档全量保真不截断，仅在 投影.js 面向模型上下文摘要压缩
    r.记忆 = dedup;
  }
  r.好感阶段 = stageAt(
    r.好感,
    [-151, -101, -51, -21, 20, 50, 100, 150, 200],
    ['不共戴天', '仇视', '敌意', '戒备', '平淡', '友善', '欣赏', '亲近', '至亲至重'],
  );
  r.羁绊阶段 = stageAt(
    r.羁绊,
    [0, 19, 39, 59, 79, 99, 100],
    ['未结', '相识', '相知', '相依', '深交', '生死相托', '不可分割'],
  );
  h.生死判定 = h.生死 === '沿用' ? (own(s.原作指导.基准.死亡, id) ? '死亡' : '在世') : h.生死;
  h.记录判定 = h.世界记录 === '沿用' ? (id === '楚子航' ? s.原作指导.基准.楚子航记录 : '正常') : h.世界记录;
}
function mergeActorInto(dst, src) {
  if (!dst || !src || dst === src) return dst;
  const srcOnStage = !!src.在场 && !dst.在场;
  if (src.在场) dst.在场 = true;
  if (src.揭晓) dst.揭晓 = true;
  for (const f of ['处境', '位置', '表层姓名', '表层种属', '表层战力', '最后出场', '人格']) {
    if ((!dst[f] || (srcOnStage && (f === '处境' || f === '位置'))) && src[f]) dst[f] = src[f];
  }
  if (dst.种属 === '人类' && src.种属 && src.种属 !== '人类') dst.种属 = src.种属;
  if (dst.评级 === '未知' && src.评级 && src.评级 !== '未知') dst.评级 = src.评级;
  if (dst.生死 === '沿用' && src.生死 && src.生死 !== '沿用') dst.生死 = src.生死;
  if (dst.世界记录 === '沿用' && src.世界记录 && src.世界记录 !== '沿用') dst.世界记录 = src.世界记录;
  for (const arrKey of ['血裔', '知情者', '记得的人', '宿命事件', '随身资产']) {
    if (Array.isArray(src[arrKey]) && src[arrKey].length) {
      dst[arrKey] = unique([...(dst[arrKey] || []), ...src[arrKey]]);
    }
  }
  for (const dictKey of ['言灵', '秘术与体术', '装备', '契约', '权柄', '生效状态', '行囊']) {
    for (const [k, v] of entries(src[dictKey])) dst[dictKey][k] ??= v;
  }
  if (dst.关系 && src.关系) {
    for (const numKey of ['好感', '信任']) {
      if (dst.关系[numKey] === 0 && src.关系[numKey] !== 0) dst.关系[numKey] = src.关系[numKey];
    }
    dst.关系.羁绊 = Math.max(dst.关系.羁绊 || 0, src.关系.羁绊 || 0);
    if (dst.关系.情意 == null && src.关系.情意 != null) dst.关系.情意 = src.关系.情意;
    dst.关系.关系 = unique([...(dst.关系.关系 || []), ...(src.关系.关系 || [])]);
    dst.关系.记忆 = unique([...(dst.关系.记忆 || []), ...(src.关系.记忆 || [])]);
  }
  return dst;
}
function mergeIdentities(s, old = null) {
  const defaultSurfaceMap = {
    诺顿: '老唐',
    赫尔佐格: s.时空.当前卷 === '0' ? '邦达列夫' : '橘政宗',
    '芬格尔·冯·弗林斯': '芬格尔',
    源稚女: '风间琉璃',
    叶列娜: Number(s.时空.当前卷 || 1) >= 4 ? '叶列娜' : '金发女孩',
    林弦: '林弦',
    皇帝: '神秘执棋者',
    '曼蒂·冈萨雷斯': '曼蒂·冈萨雷斯',
    大久保良一: '大久保良一',
    邵南音: '邵南音',
  };
  const heroCanonId = resolveName(s.主角.原作ID || '');
  const existedBefore = (id, name) =>
    Boolean(
      old &&
        (own(old.人物, id) ||
          own(old.人物归档, id) ||
          own(old.人物, name) ||
          own(old.人物归档, name)) &&
        !excluded(old, id) &&
        !excluded(old, name),
    );
  for (const pool of [s.人物, s.人物归档]) {
    for (const [name, h] of entries(pool)) {
      const byKey = resolveName(h.原作ID || name);
      const byName = !own(DB.cast, byKey) && h.姓名 ? resolveName(h.姓名) : '';
      const id = own(DB.cast, byKey) ? byKey : own(DB.cast, byName) ? byName : byName || byKey;
      if (excluded(s, id) || excluded(s, h.姓名) || excluded(s, name)) {
        // 保护既有 NPC：主角局中改名撞车已建档 NPC 时，绝不静默删档（除非主角原作ID本就是该角色）
        if (existedBefore(id, name) && (!heroCanonId || heroCanonId !== id)) {
          s.结算.警告.push('主角改名与既有NPC ' + id + ' 重名，已保留原NPC档案');
        } else {
          delete pool[name];
          continue;
        }
      }
      const key = h.实例 ? name : id;
      if (!safeKey(key)) continue;
      if (key !== name) {
        if (!h.表层姓名) h.表层姓名 = h.姓名 && h.姓名 !== key ? h.姓名 : name;
        if (!own(pool, key)) {
          pool[key] = h;
        } else {
          mergeActorInto(pool[key], h);
          s.结算.警告.push(name + ' 与 ' + key + ' 同一身份，已合并至主档');
        }
        delete pool[name];
      }
      const target = pool[key];
      if (!target) continue;
      if (own(DB.cast, id)) {
        target.原作ID = id;
        if (!target.姓名 || target.姓名 !== id) {
          if (target.姓名 && target.姓名 !== id && !target.表层姓名) target.表层姓名 = target.姓名;
          target.姓名 = id;
        }
      } else if (!target.姓名) {
        target.姓名 = id;
      }
      if (!target.表层姓名 && own(DB.cast, id)) target.表层姓名 = defaultSurfaceMap[id] || id;
      if (target.实例 && id === '王将') target.原作ID = '';
    }
  }
  for (const [k, arch] of entries(s.人物归档)) {
    if (own(s.人物, k)) {
      mergeActorInto(s.人物[k], arch);
      delete s.人物归档[k];
    }
  }
}
function finishRoot(s, ctx = {}) {
  s.版本 = '2.0.0';
  const g = s.原作指导;
  if (!own(byId, g.游标) && g.已完结) g.游标 = '';
  if (!own(byId, g.游标) && !g.已完结) initGuide(s, g.开局卡号, Boolean(ctx?.keepDate));
  g.定位 = currentGuide(s);
  g.基准 = historyOf(s);
  mergeIdentities(s, ctx?.prev || null);
  hydrateActor(s, s.主角, s.主角.原作ID, true);
  for (const pool of [s.人物, s.人物归档])
    for (const [name, a] of entries(pool)) hydrateActor(s, a, resolveName(a.原作ID || name), false);
  for (const a of Object.values(s.气运)) {
    const n = day(a.期限) - day(s.时空.日期);
    a.剩余日 = Number.isFinite(n) ? Math.max(0, n) : null;
  }
  s.地图.当前位置 = locationOf(s);
  extensions(s, ctx?.rewrite ? null : ctx?.prev);
  s.扩展提示 = extensions(s, null, 'project');
  s.结算.警告 = unique(s.结算.警告);
  return s;
}
function extractCanonSpells(p) {
  const rawAb = String(p.能力 || '').trim();
  if (/^(?:无言灵|无公开言灵|未觉醒言灵)/u.test(rawAb)) return [];
  const text = [p.能力, p.种属].filter(Boolean).join('；');
  if (!text) return [];
  const found = [];
  const denyPrefix = /(?:克制|抗衡|抵御|免疫|区别于|区别|并非|不同于|不惧|破除|承受|压制|对抗|硬抗|无视|疑似对标)$/u;
  const re = /言灵[·・:：]([一-龥]{1,6})/gu;
  let m;
  while ((m = re.exec(text)) !== null) {
    const pre = text.slice(Math.max(0, m.index - 6), m.index);
    if (denyPrefix.test(pre)) continue;
    let cand = m[1];
    if (!own(spellBook, cand)) {
      const hit = Object.keys(spellBook)
        .sort((a, b) => b.length - a.length)
        .find((k) => cand.startsWith(k));
      if (hit) cand = hit;
    }
    if (own(spellBook, cand) && !found.includes(cand)) found.push(cand);
    if (found.length >= 4) break;
  }
  return found;
}
function restoreDefaults(h, p, opts = {}) {
  if (!p) return;
  const isHero = !!opts.isHero;
  const rawSp = String(p.种属 || '').trim();
  const baseSp = rawSp.split('→')[0].trim();
  const headSp = baseSp.replace(/（[^）]*）|\([^)]*\)/g, ' ').trim();
  if (h.种属 === '人类') {
    if (/纯血人类|普通人类|^人类$|^凡人/u.test(headSp)) h.种属 = '人类';
    else if (/人工智能|双生契约体|电子人格|AI主脑/u.test(headSp)) h.种属 = '特殊生命';
    else if (
      /^(?:死侍|尸守|人形死侍|龙形死侍|高危死侍|蛇形死侍)/u.test(headSp) ||
      (/死侍|尸守/u.test(headSp) && !/混血种|纯血龙|未沦为|退化风险/u.test(headSp))
    )
      h.种属 = '死侍';
    else if (/亚龙/u.test(headSp)) h.种属 = '亚龙种';
    else if (
      /纯血龙|初代种|次代种|三代种|四代种|龙族始祖|远古双王|^龙族/u.test(headSp) &&
      !/寄生混血种|混血种血裔/u.test(headSp)
    )
      h.种属 = '纯血龙族';
    else if (/混血种|皇血|血裔|混血/u.test(baseSp)) h.种属 = '混血种';
  }
  if (h.世代 === '未知' && h.种属 === '纯血龙族') {
    if (/黑王|众龙之王|龙族始祖/u.test(baseSp)) h.世代 = '黑王';
    else if (/远古双王|白王/u.test(headSp)) h.世代 = '白王';
    else if (/双生合体/u.test(baseSp)) h.世代 = '双生合体';
    else h.世代 = baseSp.match(/初代种|次代种|三代种|四代种/)?.[0] || '未知';
  }
  if (h.评级 === '未知' && h.种属 !== '人类') {
    if (/超A级/u.test(baseSp)) h.评级 = 'A';
    else h.评级 = baseSp.match(/(超限|[SABCDEF])级/)?.[1] || '未知';
  }
  const b = h.血统,
    r = h.资源,
    v = Array.isArray(p.向量) && p.向量.length === 6 ? p.向量 : [10, 0, 10, 10, 10, 10];
  if (b.血统纯度 === null && !b.觉醒 && b.稳定开发 === 0) {
    if (h.种属 === '人类') {
      b.觉醒 = false;
      b.血统纯度 = 0;
      b.稳定开发 = 0;
      b.控制力 = 0;
      b.再生 = 0;
      if (r.龙血活性 === 20 && r.稳定活性 === 20) {
        r.龙血活性 = 0;
        r.稳定活性 = 0;
      }
    } else if (h.种属 === '特殊生命') {
      if (/人工智能|电子人格|AI/u.test(headSp)) {
        b.觉醒 = false;
        b.血统纯度 = 0;
        b.稳定开发 = 0;
        b.控制力 = 95;
        b.再生 = 0;
        if (r.龙血活性 === 20 && r.稳定活性 === 20) {
          r.龙血活性 = 0;
          r.稳定活性 = 0;
        }
      } else {
        b.觉醒 = true;
        b.血统纯度 = 100;
        b.临界血限 = 100;
        b.稳定开发 = 100;
        b.控制力 = 100;
        b.再生 = 100;
        if (r.龙血活性 === 20 && r.稳定活性 === 20) {
          r.龙血活性 = 80;
          r.稳定活性 = 80;
        }
      }
    } else if (h.种属 === '纯血龙族') {
      const genScale =
        { 黑王: 100, 白王: 98, 双生合体: 96, 初代种: 94, 次代种: 86, 三代种: 78, 四代种: 70 }[h.世代] ?? 80;
      b.觉醒 = true;
      b.血统纯度 = 100;
      b.临界血限 = 100;
      b.稳定开发 = genScale;
      b.控制力 = clamp(genScale, 60, 100);
      b.再生 = clamp(v[3] || genScale, 50, 100);
      if (r.龙血活性 === 20 && r.稳定活性 === 20) {
        const act = clamp(Math.round(genScale * 0.75), 40, 85);
        r.龙血活性 = act;
        r.稳定活性 = act;
      }
    } else if (h.种属 === '死侍') {
      if (/龙形/u.test(baseSp)) h.龙形 = true;
      b.觉醒 = true;
      b.血统纯度 = h.龙形 ? 88 : 72;
      b.临界血限 = 50;
      b.稳定开发 = clamp(20 + (p.常态 || 6) * 4, 25, 85);
      b.控制力 = 10;
      b.再生 = clamp(v[3] || 65, 35, 95);
      b.侵蚀度 = Math.max(b.侵蚀度, 85);
      if (r.龙血活性 === 20 && r.稳定活性 === 20) {
        r.龙血活性 = 85;
        r.稳定活性 = 85;
      }
    } else {
      const awakened = !/未觉醒|潜伏未觉醒/u.test(baseSp);
      const gradePurity = { 超限: 68, S: 48, A: 42, B: 32, C: 24, D: 18, E: 12, F: 8 }[h.评级];
      let purity = gradePurity ?? clamp(12 + Math.round((p.常态 || 4) * 2.4), 10, 48);
      let limit = 50;
      if (/极高纯度皇|鬼（高危皇|神女|八岐/u.test(baseSp)) {
        purity = 76;
        limit = 60;
      } else if (/皇血|超级混血种|皇/u.test(baseSp)) {
        purity = 58;
        limit = 65;
      }
      b.觉醒 = awakened;
      b.血统纯度 = purity;
      b.临界血限 = limit;
      b.稳定开发 = awakened ? clamp(15 + Math.round((p.常态 || 4) * 4.2), 15, 95) : 0;
      b.控制力 = clamp(Math.max(v[4] || 40, 25 + Math.round((p.常态 || 4) * 3)), 20, 96);
      b.再生 = clamp(v[3] || 20 + Math.round((p.常态 || 4) * 3), 15, 96);
      if (r.龙血活性 === 20 && r.稳定活性 === 20) {
        const act = awakened ? clamp(18 + Math.round((p.常态 || 4) * 2.2), 20, 65) : 8;
        r.龙血活性 = act;
        r.稳定活性 = act;
      }
    }
  }
  if (h.掌握暴血 === 0 && h.种属 === '混血种') {
    const bloodTxt = [p.种属, p.能力, p.条件].filter(Boolean).join('；');
    if (!/尚未接触暴血|(?:不会|未掌握|不懂|未习)暴血/u.test(bloodTxt)) {
      if (/四度(?:暴血|神格|临界)|逼近四度/u.test(bloodTxt)) h.掌握暴血 = 4;
      else if (/三度暴血|高阶暴血|深度暴血|多次叠加暴血/u.test(bloodTxt)) h.掌握暴血 = 3;
      else if (/二度暴血/u.test(bloodTxt)) h.掌握暴血 = 2;
      else if (/一度暴血|暴血秘术|禁术「暴血」|禁忌「暴血」|狮心会暴血/u.test(bloodTxt)) h.掌握暴血 = 1;
    }
  }
  if (
    h.体能开发 === 0 &&
    h.实战技艺 === 0 &&
    h.常备构筑 === 0 &&
    h.机动训练 === 0 &&
    h.炼金造诣 === 0 &&
    h.战术素养 === 0
  ) {
    const scale = h.种属 === '人类' ? 0.55 : 1;
    h.体能开发 = clamp(Math.round(((v[0] + v[3]) / 2) * scale), 0, 98);
    h.实战技艺 = clamp(Math.round(v[0] * scale), 0, 98);
    h.常备构筑 = clamp(Math.round(Math.max(v[0], v[1]) * 0.85 * scale), 0, 96);
    h.机动训练 = clamp(Math.round(v[2] * scale), 0, 98);
    h.炼金造诣 = clamp(Math.round(v[4] * scale), 0, 98);
    h.战术素养 = clamp(Math.round(v[5] * scale), 0, 98);
  }
  if (!isHero && h.种属 !== '人类' && Object.keys(h.言灵).length === 0) {
    const spells = extractCanonSpells(p);
    for (const spName of spells) {
      if (spName === '精神侧写') {
        h.秘术与体术['精神侧写'] ??= readField(
          skill,
          { 熟练度: clamp(v[4] || 75, 40, 98), 阶段: '原著天赋', 参战: true },
          null,
          '',
          () => {},
        );
      } else {
        const dev = clamp(Math.max(v[1] || 60, 45 + Math.round((p.常态 || 4) * 2.5)), 40, 98);
        h.言灵[spName] = readField(
          spell,
          { 名称: spName, 开发度: dev, 精度: dev, 常备: true, 开启: false, 爆发限定: false, 倍率: 1 },
          null,
          spName,
          () => {},
        );
      }
    }
  }
}
function createGame(input = {}) {
  const customDateRaw = input?.时空?.日期 ?? input?.时空?.外界日期 ?? input?.时空?.当前日期 ?? input?.时空?.公历日期;
  const customDateIso = typeof customDateRaw === 'string' && customDateRaw.trim() ? iso(customDateRaw.trim()) : undefined;
  const hasCustomDate = Boolean(customDateIso);
  const s = normalize(input, undefined, { keepDate: hasCustomDate });
  const g = s.原作指导,
    t = s.时空;
  if (customDateIso) t.日期 = customDateIso;
  const v = t.当前卷;
  g.游标 = '';
  g.已完结 = false;
  if (!hasCustomDate && !g.开局卡号) {
    const e = volumeEvents[v].find((e) => e.轮回段 === '常规主线') || volumeEvents[v][0];
    t.日期 = e.日期;
    t.时层 = e.时层;
    t.轮回段 = e.轮回段;
  }
  initGuide(s, g.开局卡号, hasCustomDate);
  if (!input?.时空?.地点 && !input?.时空?.位置 && !input?.时空?.所在地) {
    const spots = byId[g.游标]?.场景 || [];
    if (spots.length === 1) t.地点 = spots[0];
    else if (t.当前卷 !== '1') t.地点 = '未知';
  }
  const h = s.主角,
    id = resolveName(h.原作ID);
  if (id) {
    h.原作ID = id;
    if (!h.姓名) h.姓名 = id;
    if (!input?.主角?.种属) restoreDefaults(h, profile(s, id, h), { isHero: true });
    const override = { ...input?.主角 };
    if (input?.行囊 !== undefined) override.行囊 = input.行囊;
    openingKit(s, id, override);
    h.原作构筑基准 = profile(s, id, h) ? buildPower(h).raw : 0;
    if (id === '路明非' && !own(h.契约, '魔鬼')) {
      const c = historyOf(s).路明非契约;
      h.契约.魔鬼 = readField(
        contract,
        { 模板: '魔鬼生命契约', 对象: '路鸣泽', 初始已付: c.实付份额, 已付: c.实付份额, 跨轮: true },
        null,
        '',
        () => {},
      );
      if (c.第四次 !== '未签')
        s.交易.第四次 = readField(
          deal,
          {
            契约: '魔鬼',
            接受: true,
            接受依据: '原作开局',
            已开启: true,
            履约: c.第四次 === '待履约' ? '待履约' : '失败',
            已结算: c.第四次 !== '待履约',
            支付结果: c.第四次 === '待履约' ? '' : '免收',
          },
          null,
          '',
          () => {},
        );
    }
  }
  for (const [name, a] of entries(s.人物)) {
    const p = profile(s, name, a);
    if (!input?.人物?.[name]?.种属) restoreDefaults(a, p, { isHero: false });
    a.原作构筑基准 = p ? buildPower(a).raw : 0;
  }
  guardLuck(s, null, {});
  visit(s, null);
  cleanInventory(s);
  return finishRoot(s);
}
function pushReceipt(s, 类别, 标题, 摘要) {
  if (!Array.isArray(s.结算?.回执)) return;
  if (s.结算.回执.length >= 30) return;
  s.结算.回执.push({
    类别: String(类别 || '记录'),
    标题: String(标题 || ''),
    摘要: String(摘要 || ''),
    日期: s.时空?.日期 || '',
    时刻: s.时空?.时刻 || '',
  });
}
function moveButterflyToPermanent(s, k, a) {
  let targetKey = k;
  if (own(s.永久改写, targetKey)) {
    const existing = s.永久改写[targetKey];
    const same =
      existing &&
      existing.名称 === a.名称 &&
      existing.起因 === a.起因 &&
      JSON.stringify(existing.影响卡号 || []) === JSON.stringify(a.影响卡号 || []);
    if (!same) {
      let seq = 2;
      while (own(s.永久改写, `${k}#${seq}`)) seq++;
      targetKey = `${k}#${seq}`;
      s.结算.警告.push(`永久改写编号 ${k} 已存在，已自动顺延归档为 ${targetKey}`);
    }
  }
  s.永久改写[targetKey] = a;
  return targetKey;
}
function buildSlimSnapshot(s) {
  const { 轮回, 结算, 扩展提示, ...snap } = copy(s);
  snap.训练簿 = {};
  snap.调拨 = {};
  snap.休养 = { 小时: 0, 质量: 1, 治疗: false, 透支: false, 永久损伤: 0 };
  if (snap.原作指导) {
    snap.原作指导.定位 = {};
    snap.原作指导.基准 = {};
  }
  if (snap.地图) snap.地图.当前位置 = {};
  const stripFighterDerived = (f) => {
    if (!obj(f)) return;
    f.原作档案 = {};
    f.战力 = {};
    f.血统判定 = {};
  };
  stripFighterDerived(snap.主角);
  for (const pool of [snap.人物, snap.人物归档]) {
    if (!obj(pool)) continue;
    for (const a of Object.values(pool)) stripFighterDerived(a);
  }
  return snap;
}
function train(s) {
  const h = s.主角;
  if (s.设置.训练 === '课单')
    for (const [k, a] of entries(s.训练簿)) {
      const name = a.项目 || k;
      if (!safeKey(name)) continue;
      let dst = h,
        field = { 体能: '体能开发', 战术: '战术素养', 机动: '机动训练', 炼金: '炼金造诣' }[a.类别];
      if (a.类别 === '技艺') {
        dst = h.秘术与体术[name] ??= readField(skill, {}, null, '', () => {});
        field = '熟练度';
      } else if (a.类别 === '血统') {
        dst = h.血统;
        field = '稳定开发';
      } else if (a.类别 === '言灵') {
        dst = h.言灵[name];
        field = '开发度';
      }
      if (!dst) {
        s.结算.警告.push('尚未掌握 ' + name);
        continue;
      }
      const start = dst[field];
      let x = start,
        n = a.次数;
      // 通过区间步进批量结算，不随跳时长度线性循环。
      for (const [limit, gain] of [
        [30, 3],
        [60, 2],
        [90, 1],
        [100, 0.5],
      ]) {
        if (x >= limit || n <= 0 || !a.效率) continue;
        const used = Math.min(n, Math.ceil((limit - x) / (gain * a.效率)));
        x = clamp(x + used * gain * a.效率);
        n -= used;
      }
      const delta = round(x - start);
      dst[field] = round(x);
      s.结算.记录.push(name + ' +' + delta);
      pushReceipt(s, '修行', name, `${a.类别} +${delta}（${a.次数}次${a.依据 ? ' · ' + a.依据 : ''}）`);
    }
  s.训练簿 = {};
}
function recover(s, old, ctx) {
  const h = s.主角,
    b = h.血统,
    r = h.资源,
    rest = s.休养;
  const d = depthOf(h),
    last = depthOf(old.主角);
  if (d > last || (d && rest.透支)) {
    const gain = ([0, 0, 1, 3, 8][d] + (rest.透支 ? 1 : 0)) * (1 - b.控制力 / 200) * (b.血清生效 ? 0.5 : 1);
    if (h.种属 === '混血种') {
      b.侵蚀度 = clamp(round(b.侵蚀度 + gain));
      r.龙血活性 = clamp(r.龙血活性 + d * 10);
      r.精神 = clamp(r.精神 - d * 2);
    }
  }
  if (rest.永久损伤) b.永久侵蚀 = clamp(b.永久侵蚀 + rest.永久损伤);
  let hours = rest.小时 * rest.质量;
  if (!hours && s.时空.跳时总结 !== old.时空.跳时总结 && /睡眠|睡觉|休息|熟睡|睡了|静养/.test(s.时空.跳时总结)) {
    const minutes = (x) => (x ? Number(x.slice(0, 2)) * 60 + Number(x.slice(3)) : 0);
    const delta =
      (day(s.时空.日期) - day(old.时空.日期)) * 24 + (minutes(s.时空.时刻) - minutes(old.时空.时刻)) / 60;
    if (Number.isFinite(delta) && delta > 0) hours = Math.min(delta, 8) * rest.质量;
  }
  if (hours > 0) {
    const severe = Object.values(r.伤势).some((a) => a.程度 === '重伤' && !a.治疗中);
    r.体魄 = clamp(r.体魄 + hours * (rest.治疗 ? 3 : severe ? 0 : 1));
    r.精神 = clamp(r.精神 + hours * 6);
    r.龙血活性 += clamp(r.稳定活性 - r.龙血活性, -5 * hours, 5 * hours);
    if (!Object.values(h.言灵).some((a) => a.开启)) r.言灵负荷 = clamp(r.言灵负荷 - hours * 4);
    if (rest.治疗) b.侵蚀度 = clamp(b.侵蚀度 - hours * 0.25, b.永久侵蚀);
    pushReceipt(s, '休养', rest.治疗 ? '医疗救治' : '休养恢复', `耗时 ${round(hours)}h（体魄 ${round(r.体魄)} / 精神 ${round(r.精神)}）`);
  }
  s.休养 = { 小时: 0, 质量: 1, 治疗: false, 透支: false, 永久损伤: 0 };
}
function cleanInventory(s) {
  for (const bag of [
    s.行囊,
    ...Object.values(s.组织).map((o) => o.仓库),
    ...Object.values(s.人物).map((a) => a.行囊),
    ...Object.values(s.人物归档).map((a) => a.行囊),
  ])
    if (bag) for (const [name, item] of entries(bag)) if (item.数量 <= 0) delete bag[name];
}
function accounting(s, old) {
  const now = s.时空.日期;
  for (const [name, o] of entries(s.组织)) {
    const last = old.组织[name]?.上次结算 || old.时空.日期;
    const span = day(now) - day(last);
    if (span > 0 && Number.isFinite(span) && s.时空.时层 === '现实主线') {
      for (const [k, n] of entries(o.每日收支))
        if (typeof o.公库[k] === 'number') o.公库[k] = clamp(round(o.公库[k] + n * span), 0, 1e14);
      o.上次结算 = now;
    } else if (!o.上次结算) o.上次结算 = now;
    for (const a of [...Object.values(o.工程), ...Object.values(o.任务)]) {
      if (a.状态 !== '进行中' || !a.到期) continue;
      const duration = day(a.到期) - day(a.开始);
      if (day(now) >= day(a.到期)) {
        a.进度 = 100;
        a.状态 = '待结算';
      } else if (Number.isFinite(duration) && duration > 0)
        a.进度 = clamp((100 * (day(now) - day(a.开始))) / duration);
    }
  }
  const findActorHolder = (name) => {
    if (!name) return null;
    const id = resolveName(name);
    const target = s.人物[name] || s.人物[id] || s.人物归档[name] || s.人物归档[id];
    return target ? { 公库: null, 仓库: target.行囊, isNpc: true } : null;
  };
  const isHeroRef = (name) => name === '主角' || (Boolean(name) && excluded(s, name));
  const get = (name) => (isHeroRef(name) ? { 公库: s.钱包, 仓库: s.行囊 } : s.组织[name] || findActorHolder(name));
  for (const [k, a] of entries(s.调拨)) {
    const src = get(a.来源),
      dst = get(a.去向),
      n = a.数量;
    let ok = false;
    let failReason = '';
    if (src && dst && src.仓库 !== dst.仓库 && a.来源 !== a.去向 && n > 0) {
      if (a.物品 && safeKey(a.物品) && src.仓库 && dst.仓库) {
        const x = src.仓库[a.物品];
        if (Number.isSafeInteger(n) && x?.数量 >= n) {
          const y = (dst.仓库[a.物品] ??= { ...x, 数量: 0 });
          x.数量 -= n;
          y.数量 += n;
          ok = true;
        }
      } else if (['美元', '日元', '人民币'].includes(a.币种)) {
        if (src.公库 && dst.公库 && src.公库[a.币种] >= n) {
          src.公库[a.币种] = round(src.公库[a.币种] - n);
          dst.公库[a.币种] = round(dst.公库[a.币种] + n);
          ok = true;
        } else if (src.isNpc || dst.isNpc) {
          failReason = '（仅主角钱包与组织公库支持货币划拨；NPC 仅支持行囊物品调拨）';
        }
      }
    }
    if (ok) {
      s.结算.记录.push(k + ' 已调拨');
      pushReceipt(
        s,
        '调拨',
        `${a.来源} → ${a.去向}`,
        (a.物品 ? `${a.物品} ×${n}` : `${n} ${a.币种}`) + (a.事由 ? ` · ${a.事由}` : ''),
      );
    } else {
      s.结算.警告.push(k + ' 调拨未完成' + failReason);
    }
  }
  s.调拨 = {};
}
function checkpoint(s, old, phase = 'pre') {
  const l = s.轮回,
    was = old.轮回;
  if (phase === 'establish') {
    l.外界日期 = s.时空.日期;
    l.外界时刻 = s.时空.时刻;
    l.尝试 = 1;
    l.跳过次数 = 0;
    l.快照 = buildSlimSnapshot(s);
    s.结算.记录.push('已建立轮回检查点' + (l.锚点 ? ' · ' + l.锚点 : ''));
    pushReceipt(s, '轮回', '建立检查点', l.锚点 || `${s.时空.日期} ${s.时空.时刻}`.trim());
    return false;
  }
  l.快照 = copy(was.快照);
  l.尝试 = was.尝试;
  const op = l.指令;
  l.指令 = '无';
  if (op === '建立') {
    return 'establish';
  }
  if (op === '收束') {
    l.快照 = {};
    l.跳过次数 = 0;
    s.结算.记录.push('轮回已收束');
    pushReceipt(s, '轮回', '收束轮回', l.锚点 || '跳出循环');
    return false;
  }
  if (op !== '读档') return false;
  if (!l.快照?.时空) {
    s.结算.警告.push('读档缺少检查点');
    return false;
  }
  const n = Math.max(1, l.跳过次数);
  l.尝试 += n;
  l.跳过次数 = 0;
  l.疲劳 = clamp(l.疲劳 + Math.sqrt(n) * 1.5);
  const restored = normalize(copy(l.快照)),
    h = restored.主角;
  const memories = new Set(l.记忆资格.map(resolveName));
  const keep = memories.has('主角') || memories.has(resolveName(s.主角.姓名));
  if (keep) {
    const factor = 1 / Math.sqrt(Math.max(1, l.尝试 - 1));
    for (const [k, skill] of entries(s.主角.秘术与体术)) {
      const base = h.秘术与体术[k]?.熟练度 || 0;
      const gain = Math.max(0, skill.熟练度 - base);
      if (gain) h.秘术与体术[k] = { ...skill, 熟练度: round(base + gain * factor) };
    }
    h.资源.精神 = clamp(h.资源.精神 - l.疲劳);
    Object.assign(restored.地图.已知地点, s.地图.已知地点);
  } else l.保留线索 = [];
  for (const k of memories) {
    const actor = s.人物[k] || s.人物归档[k];
    const dst = restored.人物[k] || restored.人物归档[k];
    if (actor && dst) dst.关系.记忆 = copy(actor.关系.记忆);
  }
  for (const k of unique([
    ...l.跨轮物资,
    ...entries(s.行囊)
      .filter(([, a]) => a.跨轮)
      .map(([k]) => k),
  ])) {
    if (s.行囊[k]) restored.行囊[k] = copy(s.行囊[k]);
    else delete restored.行囊[k];
  }
  for (const [k, c] of entries(s.主角.契约))
    if (c.跨轮) {
      h.契约[k] = copy(c);
      for (const [id, d] of entries(s.交易)) if (d.契约 === k) restored.交易[id] = copy(d);
    }
  const { 轮回, 结算, ...fields } = restored;
  Object.assign(s, fields);
  s.结算.记录.push('已回到检查点 · 第' + l.尝试 + '次');
  pushReceipt(s, '轮回', `回溯读档 · 第${l.尝试}次`, l.锚点 || `${s.时空.日期} ${s.时空.时刻}`.trim());
  return true;
}
function seal(s, old, ctx) {
  const g = s.原作指导,
    before = old.原作指导;
  if (!ctx.rewrite) {
    g.游标 = before.游标;
    g.开局卡号 = before.开局卡号;
    g.已完结 = before.已完结;
    if (old.时空.正典分支 !== '共享') s.时空.正典分支 = old.时空.正典分支;
    s.主角.血统.永久侵蚀 = Math.max(s.主角.血统.永久侵蚀, old.主角.血统.永久侵蚀);
    if (old.主角.生死 === '死亡') s.主角.生死 = '死亡';
    s.主角.原作构筑基准 = old.主角.原作构筑基准;
    if (old.主角.原作ID) s.主角.原作ID = old.主角.原作ID;
    for (const k of ['叙事核心', '金手指']) if (old[k].名称 && old[k].名称 !== s[k].名称) s[k] = copy(old[k]);
    const _v4MergeText = (a, b) => {
      const sa = typeof a === 'string' ? a.trim() : '';
      const sb = typeof b === 'string' ? b.trim() : '';
      if (!sb) return sa;
      if (!sa || sa === sb) return sb;
      return sb;
    };
    const _v4MergeEff = (prevEff, nextEff) => ({
      ...copy(prevEff),
      起因: (typeof prevEff.起因 === 'string' && prevEff.起因.trim()) || (typeof nextEff.起因 === 'string' ? nextEff.起因.trim() : ''),
      影响卡号: unique([...(prevEff.影响卡号 || []), ...(nextEff.影响卡号 || [])]),
      说明: _v4MergeText(prevEff.说明, nextEff.说明),
      结果: _v4MergeText(prevEff.结果, nextEff.结果),
      收束: true,
      人物: unique([...(prevEff.人物 || []), ...(nextEff.人物 || [])]),
    });
    for (const [k, a] of entries(old.永久改写)) {
      s.永久改写[k] = own(s.永久改写, k) ? _v4MergeEff(a, s.永久改写[k]) : copy(a);
      s.永久改写[k].收束 = true;
    }
    for (const [k, a] of entries(s.人物)) if (!old.人物[k] && !old.人物归档[k]) a.原作构筑基准 = 0;
    for (const [k, a] of entries({ ...old.人物归档, ...old.人物 })) {
      const b = s.人物[k] || s.人物归档[k];
      if (!b) {
        // 2.0.0: 同楼修档允许玩家彻底清理误建的非原著杂鱼/错字人物，不再死灰复燃
        if (ctx.repair && !own(DB.cast, resolveName(a.原作ID || k))) continue;
        s.人物归档[k] = { ...copy(a), 在场: false, 归档: true };
        continue;
      }
      if (a.生死 === '死亡') b.生死 = '死亡';
      b.原作构筑基准 = a.原作构筑基准;
      if (a.揭晓) b.揭晓 = true;
      b.血统.永久侵蚀 = Math.max(a.血统.永久侵蚀, b.血统.永久侵蚀);
      if (!ctx.repair)
        for (const key of ['好感', '信任', '羁绊', '情意']) {
          const x = a.关系[key],
            y = b.关系[key];
          if (x != null && y != null) b.关系[key] = clamp(y, x - 20, x + 20);
        }
    }
  }
  for (const [k, a] of entries(s.蝴蝶效应))
    if (a.收束) {
      moveButterflyToPermanent(s, k, a);
      delete s.蝴蝶效应[k];
    }
}
function consolidateButterflies(s, old) {
  // [v4] 同起因 + 同影响卡号的活跃蝴蝶效应自动去重合并
  {
    const seenSig = new Map();
    for (const [bk, bv] of entries(s.蝴蝶效应)) {
      if (!obj(bv) || bv.收束) continue;
      const sig = clean(bv.起因 || '') + '||' + unique(bv.影响卡号 || []).sort().join(',');
      if (!clean(bv.起因 || '')) continue;
      if (seenSig.has(sig)) {
        const keepKey = seenSig.get(sig);
        const keep = s.蝴蝶效应[keepKey];
        if (keep) {
          keep.影响卡号 = unique([...(keep.影响卡号 || []), ...(bv.影响卡号 || [])]);
          keep.人物 = unique([...(keep.人物 || []), ...(bv.人物 || [])]);
          if (bv.说明 && bv.说明 !== keep.说明) keep.说明 = keep.说明 ? keep.说明 + '；' + bv.说明 : bv.说明;
          if (bv.结果 && bv.结果 !== keep.结果) keep.结果 = keep.结果 ? keep.结果 + '；' + bv.结果 : bv.结果;
        }
        delete s.蝴蝶效应[bk];
      } else {
        seenSig.set(sig, bk);
      }
    }
  }
  const g = s.原作指导;
  const cursorIdx = byId[g.游标]?.i ?? (g.已完结 ? Infinity : 0);
  const isCardSettled = (cid) =>
    own(byId, cid) &&
    (completed(s, cid) ||
      ['已发生', '已改写', '无法发生'].includes(g.事件[cid]) ||
      byId[cid].i < cursorIdx);

  // 1. 关联卡号全部已落地的活跃蝴蝶自动收束归入永久改写，防止旧蝴蝶无限堆积
  for (const [k, a] of entries(s.蝴蝶效应)) {
    const validCards = (a.影响卡号 || []).filter((cid) => own(byId, cid));
    if (a.收束 || (validCards.length > 0 && validCards.every(isCardSettled))) {
      a.收束 = true;
      moveButterflyToPermanent(s, k, a);
      delete s.蝴蝶效应[k];
    }
  }
  // 2. 活跃蝴蝶上限 8 条：超出时优先保留本轮新增/变更项，最旧的发酵项自动沉淀为永久改写
  const activeEntries = entries(s.蝴蝶效应);
  if (activeEntries.length > 8) {
    const scored = activeEntries.map(([k, a], idx) => {
      const oldEntry = old?.蝴蝶效应?.[k];
      const touched = !oldEntry || JSON.stringify(oldEntry) !== JSON.stringify(a);
      return { k, a, idx, touched };
    });
    scored.sort((x, y) => Number(x.touched) - Number(y.touched) || x.idx - y.idx);
    const overflow = activeEntries.length - 8;
    for (let i = 0; i < overflow; i++) {
      const item = scored[i];
      item.a.收束 = true;
      moveButterflyToPermanent(s, item.k, item.a);
      delete s.蝴蝶效应[item.k];
    }
  }
  // 3. 自动将蝴蝶效应/永久改写反向补齐到已改写/无法发生事件的关联蝴蝶与走向兜底
  for (const pool of [s.蝴蝶效应, s.永久改写]) {
    for (const [bid, bf] of entries(pool)) {
      for (const cid of bf.影响卡号 || []) {
        if (!own(byId, cid)) continue;
        const st = g.事件[cid];
        if (st !== '已改写' && st !== '无法发生' && !g.改写[cid]) continue;
        const cur = g.改写[cid] || { 走向: '', 关联蝴蝶: [] };
        const nextBfs = unique([...(cur.关联蝴蝶 || []), bid]);
        const fallbackDesc = cur.走向 || bf.结果 || bf.说明 || '';
        g.改写[cid] = { 走向: fallbackDesc, 关联蝴蝶: nextBfs };
      }
    }
  }
}
function archive(s, old) {
  for (const [k, a] of entries(s.人物)) {
    if (a.在场) {
      a.最后出场 = s.时空.当前卷;
      delete s.人物归档[k];
    }
    if (
      a.归档 ||
      (!a.在场 && (a.生死 === '死亡' || (old.时空.当前卷 !== s.时空.当前卷 && a.最后出场 !== old.时空.当前卷)))
    ) {
      a.在场 = false;
      a.归档 = true;
      s.人物归档[k] = a;
      delete s.人物[k];
    }
  }
  for (const [k, a] of entries(s.人物归档))
    if (a.在场) {
      a.归档 = false;
      s.人物[k] = a;
      delete s.人物归档[k];
    }
}
function settle(before, proposed, ctx = {}) {
  if (!before?.时空) return createGame(proposed);
  const old = normalize(before);
  const s = normalize(proposed, old, { warnings: ctx.warnings, rewrite: ctx.rewrite });
  const same = !ctx.generating && !!ctx.floor && old.结算.楼层 === ctx.floor;
  ctx = { ...ctx, repair: !!ctx.repair || same };
  if (ctx.repair && !old.设置.同楼修档 && !ctx.rewrite) {
    // 2.0.0: 即使关了同楼修档，也永远允许玩家把 同楼修档 开关本身重新打开
    if (s.设置.同楼修档) {
      const unlocked = copy(old);
      unlocked.设置.同楼修档 = true;
      return finishRoot(unlocked, { prev: old });
    }
    return old;
  }
  s.结算.楼层 = ctx.floor || old.结算.楼层;
  s.结算.账本 = copy(old.结算.账本);
  if (ctx.repair && !ctx.rewrite) {
    s.结算.记录 = copy(old.结算.记录 || []);
    s.结算.回执 = copy(old.结算.回执 || []);
  } else {
    s.结算.记录 = [];
    s.结算.回执 = [];
  }
  seal(s, old, ctx);
  if (ctx.repair && !ctx.rewrite) {
    s.轮回 = copy(old.轮回);
    s.训练簿 = {};
    s.调拨 = {};
    s.休养 = copy(old.休养);
    for (const k of ['回合', '蓄势', '裁决']) s.战斗[k] = copy(old.战斗[k]);
  }
  if (!ctx.repair) {
    s.轮回.外界日期 = old.轮回.外界日期;
    s.轮回.外界时刻 = old.轮回.外界时刻;
  }
  advance(s, old, ctx);
  consolidateButterflies(s, old);
  const cpState = !ctx.repair ? checkpoint(s, old, 'pre') : false;
  if (cpState === true) return finishRoot(s, { prev: old });
  guardLuck(s, old, ctx);
  if (!ctx.repair || ctx.rewrite || ctx.allowDealDraft) settleDeals(s, old, ctx);
  else {
    s.交易 = copy(old.交易);
    for (const [name, c] of entries(old.主角.契约)) {
      const a = (s.主角.契约[name] ??= copy(c));
      for (const k of ['已付', '初始已付', '开启记录', '债务']) a[k] = copy(c[k]);
      a.总份额 = Math.max(a.总份额, c.已付);
    }
  }
  if (!ctx.repair) {
    train(s);
    recover(s, old, ctx);
    accounting(s, old);
    settleCombat(s, old, ctx.verdict);
    extensions(s, old, 'settle');
  }
  archive(s, old);
  cleanInventory(s);
  visit(s, old);
  if (cpState === 'establish') checkpoint(s, old, 'establish');
  return finishRoot(s, { prev: old, rewrite: ctx.rewrite });
}

function twoDice(random) {
  const d = () => clamp(Math.floor(random() * 10) + 1, 1, 10);
  const a = d(),
    b = d();
  return { 点数: [a, b], 合计: a + b + (a + b === 2 ? -2 : a + b === 20 ? 2 : 0) };
}
function actionAxis(q, tactic) {
  if (q.维度 !== '全局') return q.维度;
  const a = q.行动 + q.我方手段;
  if (/撤退|营救|逃跑|突围|时间零|刹那/.test(a) || tactic === '强行突围') return '速度机动';
  if (/审判|君焰|言灵|释放/.test(a)) return '言灵威能';
  if (/防御|掩护|承伤/.test(a) || tactic === '防守掩护') return '防御再生';
  if (/炼金|精神|幻术|解除/.test(a)) return '精神与炼金';
  if (/情报|埋伏|狙击|枪击/.test(a)) return '战术素养';
  return '近战搏杀';
}
function damageMode(t, q, foe) {
  if (/弗里嘉|麻醉弹/.test(q.我方手段 + q.弹药))
    return foe.种属 === '纯血龙族' || /^纯血/.test(foe.原作档案.种属) ? '冲击推移' : '麻醉出局';
  if (q.伤害口径 !== '自动') return q.伤害口径;
  if (/实弹|真刀|致命|炼金弹|贤者之石/.test(q.我方手段)) return '实战';
  if (/演习|自由一日|模拟战/.test(q.环境)) return '演习';
  if (t.时层 === '读档循环' || t.世界 === 'γ') return '循环';
  if (t.时层 === '尼伯龙根幻境' && /梦境|投影|幻象|幻境/.test(q.环境)) return '幻境';
  return '实战';
}
function duel(s, random = Math.random, utterance = '') {
  const b = copy(s.战斗),
    q = b.本合,
    h = s.主角;
  const command = String(utterance).match(/(?:战术|战斗指令)[：:]\s*([^\n]+)/)?.[1];
  if (command || (b.交战中 && utterance)) {
    const sentence = command || String(utterance);
    if (/停手|停止战斗|不再交战|议和/.test(sentence)) return null;
    const tactic = [
      ['强行突围', /撤退|突围|脱离/],
      ['游斗蓄势', /蓄势|游斗/],
      ['防守掩护', /防守|掩护/],
      ['全力强攻', /强攻|猛攻/],
      ['动用底牌', /底牌|孤注一掷/],
    ].find(([, re]) => re.test(sentence));
    if (tactic) b.战术 = tactic[0];
    if (command) {
      b.主动 = true;
      q.行动 = command;
      const target = unique([...b.对手, ...Object.keys(s.人物)])
        .sort((x, y) => y.length - x.length)
        .find((n) => sentence.includes(n));
      if (target) q.目标 = target;
    }
  }
  if ((!b.交战中 && !b.主动) || !q.真实交锋) return null;
  const name = q.目标 || b.对手[0],
    id = resolveName(name);
  if (!safeKey(id) || excluded(s, id)) return null;
  let foe = s.人物[id] || s.人物[name];
  if (!foe && profile(s, id)) {
    foe = readField(actor, { 姓名: name, 原作ID: id }, undefined, '', () => {});
    restoreDefaults(foe, profile(s, id));
    hydrateActor(s, foe, id);
  }
  if (!foe) return null;
  const axis = actionAxis(q, b.战术);
  const oppAxis = /审判|君焰|言灵/.test(q.敌方手段)
    ? '言灵威能'
    : /反击|近战|刀/.test(q.敌方手段)
      ? '近战搏杀'
      : axis === '言灵威能' || axis === '近战搏杀'
        ? '防御再生'
        : axis;
  const a = h.战力.六维[axis],
    z = foe.战力.六维[oppAxis];
  const ratio = Math.max(1, a.行动战力) / Math.max(1, z.行动战力);
  const power = clamp(Math.sign(ratio - 1) * Math.round(Math.abs(8 * Math.log10(ratio))), -8, 8);
  const deity = (x) => x.世代 === '初代种' || x.皇血解放 || x.双生融合 || x.世代 === '黑王' || x.世代 === '白王';
  const pressure = (src, dst) =>
    deity(src) && !deity(dst) && ['混血种', '死侍'].includes(dst.种属) && !dst.血裔.includes('龙威免疫')
      ? dst.种属 === '死侍'
        ? 3
        : 1
      : 0;
  const team = (arr) =>
    unique(arr.map(resolveName)).filter((k) => s.人物[k]?.在场 && !s.人物[k].失能 && k !== id && !excluded(s, k))
      .length;
  const terrain = /水下|深海/.test(q.环境) && /火|君焰/.test(q.元素 + q.我方手段) ? -2 : 0;
  const detection = /冥照/.test(q.我方手段) ? (/雨|镰鼬|听觉/.test(q.环境 + q.敌方手段) ? 0 : 2) : 0;
  const tactic = { 全力强攻: 1, 防守掩护: 1, 强行突围: 1, 游斗蓄势: -1, 动用底牌: 1 }[b.战术] || 0;
  const mods = {
    六维: clamp(Math.round((a.强度 - z.强度) / 30), -2, 2),
    地形: clamp(q.地形 + terrain, -3, 3),
    龙威: q.龙威 || pressure(h, foe) - pressure(foe, h),
    情报: clamp(q.情报 + detection, -2, 2),
    协同: clamp(team(q.队友) - team(q.敌援), -3, 3),
    战术: clamp(q.战术 + tactic + (b.战术 === '动用底牌' ? b.蓄势 : 0), -3, 3),
  };
  const total = clamp(
    power +
      clamp(
        Object.values(mods).reduce((x, y) => x + y, 0),
        -5,
        5,
      ),
    -11,
    11,
  );
  const my = twoDice(random),
    enemy = twoDice(random),
    net = my.合计 - enemy.合计 + total;
  if (!q.环境 && /自由一日/.test(s.原作指导.定位.当前幕)) q.环境 = '自由一日';
  const mode = damageMode(s.时空, q, foe);
  const protection = foe.龙躯解放 && deity(foe);
  const penetrates =
    !protection ||
    (deity(h) && h.龙躯解放) ||
    h.战力.破防.includes('龙躯') ||
    /七宗罪|昆古尼尔|同级王权/.test(q.我方手段) ||
    (!!q.弱点 && /贤者之石|炼金/.test(q.弹药 + q.我方手段));
  const i = net >= 9 ? 4 : net >= 4 ? 3 : net >= -3 ? 2 : net >= -8 ? 1 : 0;
  const result = ['严重失利', '明显受挫', '胶着交锋', '明显占优', '压倒性成功'][i];
  const hints = ['撤离或失去主动', '受阻或消耗资源', '局部推进', '完成阶段目标', '突破或达成目标'];
  const damage = [
    [35, 85],
    [15, 35],
    [5, 18],
    [0, 10],
    [0, 5],
  ];
  return {
    回合: b.回合 + 1,
    目标: name,
    战术: b.战术,
    行动: q.行动 || b.战术,
    维度: axis,
    敌方维度: oppAxis,
    我方战力: a.行动战力,
    敌方战力: z.行动战力,
    战力修正: power,
    修正: mods,
    总修正: total,
    我方骰: my,
    敌方骰: enemy,
    净胜点: net,
    结果: result,
    伤害口径: mode,
    可破防: penetrates,
    战果参考: penetrates ? hints[i] : '难穿透完整龙躯，可争取救援、脱离或打断',
    伤势参考:
      mode === '实战' && penetrates && !/撤退|救援|营救|突围|拖延/.test(q.行动 + b.战术)
        ? { 己方: damage[i], 对方: damage[4 - i] }
        : null,
    弹药: q.弹药,
    用量: q.用量,
  };
}
function report(v) {
  if (!v) return '';
  return (
    '《本轮对抗骰检定》' +
    JSON.stringify(v) +
    '。仅供本合行动参考。正文实际停手、议和或脱离时直接收战。胜点可用于营救和撤退，无强制伤亡。'
  );
}
function settleCombat(s, old, v) {
  const b = s.战斗;
  b.回合 = old.战斗.回合;
  b.蓄势 = old.战斗.蓄势;
  b.裁决 = {};
  const isFinishingBlow = b.本合.行动 === '收尾攻击' && Boolean(old.战斗.交战中);
  const diceRound = Boolean(v && ((b.本合.真实交锋 && b.交战中) || isFinishingBlow));
  const noDiceRound = Boolean(!v && s.设置?.对抗骰 === false && ((b.本合.真实交锋 && b.交战中) || isFinishingBlow));
  if (diceRound || noDiceRound) {
    b.回合++;
    const tacticUsed = diceRound ? v.战术 : b.战术;
    if (diceRound) {
      b.裁决 = copy(v);
      if (Array.isArray(s.结算?.回执)) {
        s.结算.回执.push({
          类别: '战斗',
          标题: `第${b.回合}合 · ${v.目标 || '交锋'}`,
          摘要: `${v.结果 || '交锋'}（净胜点 ${v.净胜点 ?? 0} · ${v.伤害口径 || '实战'}）`,
          日期: s.时空.日期,
          时刻: s.时空.时刻,
        });
      }
    }
    b.蓄势 = tacticUsed === '游斗蓄势' ? clamp(b.蓄势 + 1, 0, 3) : tacticUsed === '动用底牌' ? 0 : b.蓄势;
    const ammoName = diceRound ? v.弹药 : b.本合.弹药;
    const ammoQty = diceRound ? v.用量 : b.本合.用量;
    if (safeKey(ammoName) && ammoQty) {
      const item = s.行囊[ammoName],
        before = old.行囊[ammoName]?.数量 || 0;
      if (item && item.数量 === before) item.数量 = Math.max(0, item.数量 - ammoQty);
      if (before < ammoQty) s.结算.警告.push(ammoName + ' 需要补给');
    }
    for (const a of [s.主角, ...Object.values(s.人物).filter((x) => x.在场)])
      for (const status of Object.values(a.生效状态)) if (status.剩余回合 > 0) status.剩余回合--;
  }
  b.主动 = false;
  if (!b.交战中) {
    b.回合 = 0;
    b.蓄势 = 0;
    b.对手 = [];
    b.本合 = readField(opponent, {}, undefined, '', () => {});
  }
}

// 该函数也在独立 EJS 沙盒里执行，保持 100% 零外部宿主依赖。隐藏档案的展示与存档实体分离。
function projection(s, audience = '角色') {
  const out = {};
  const isObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
  const nonEmptyObj = (o) => (isObj(o) && Object.keys(o).length ? o : undefined);
  const compactAxes = (axes) =>
    isObj(axes)
      ? Object.fromEntries(
          Object.entries(axes).map(([k, v]) => [
            k,
            isObj(v) ? `${v.程度}(${Math.round(v.强度 ?? 0)})` : v,
          ]),
        )
      : undefined;

  const h = isObj(s?.主角) ? s.主角 : {};
  const t = isObj(s?.时空) ? s.时空 : {};
  const m = isObj(s?.地图) ? s.地图 : {};
  const g = isObj(s?.原作指导) ? s.原作指导 : {};
  const b = isObj(s?.战斗) ? s.战斗 : {};
  const settings = isObj(s?.设置) ? s.设置 : {};
  const reader = audience === '读者' && !settings.沉浸遮罩;
  const heroName = typeof h.姓名 === 'string' ? h.姓名.trim() : '';
  const heroId = typeof h.原作ID === 'string' ? h.原作ID.trim() : '';
  const curVol = String(t.当前卷 || '');

  // 自包含双重真身防剧透词典（不依赖外部闭包，且在角色视角绝不受 设置.沉浸遮罩 开关放行！）
  const dualSpecs = {
    诺顿: {
      surface: curVol === '0' ? '李熊' : '老唐',
      trueNames: ['青铜与火之王（兄）', '青铜与火之王', '火王诺顿', '诺顿'],
      places: ['诺顿馆露台', '诺顿馆'],
    },
    夏弥: {
      surface: '夏弥',
      trueNames: ['大地与山之王（妹）', '大地与山之王', '耶梦加得/夏弥', '耶梦加得'],
      places: [],
    },
    赫尔佐格: {
      surface: curVol === '0' ? '邦达列夫' : '橘政宗',
      trueNames: ['白王赫尔佐格', '王将（本尊）', '赫尔佐格', '王将'],
      places: [],
    },
    源稚女: {
      surface: curVol === '0' ? '源稚女' : '风间琉璃',
      trueNames: ['须佐之男命', '源稚女'],
      places: [],
    },
    '芬格尔·冯·弗林斯': {
      surface: '芬格尔',
      trueNames: ['炎之龙斩者', '青铜面具'],
      places: [],
    },
    诺玛: {
      surface: '诺玛',
      trueNames: ['诺玛EVA', 'EVA', 'Eva'],
      places: [],
    },
    '亚历山大·布宁': {
      surface: '亚历山大·布宁',
      trueNames: ['亚历山大·布宁本体', '年轻的亚历山大·布宁'],
      places: [],
    },
    叶列娜: {
      surface: Number(curVol || 1) >= 4 ? '叶列娜' : '金发女孩',
      trueNames: ['太古真名尤弥尔', '太古零代种', '零代种', '尤弥尔', '莉莉丝', '末代公主', '罗曼诺夫·叶列娜'],
      places: [],
    },
    林弦: {
      surface: '林弦',
      trueNames: ['皇帝执行者', '林弦半融合', '常态半融合者'],
      places: [],
    },
    皇帝: {
      surface: '神秘执棋者',
      trueNames: ['幕后皇帝', '旧日皇帝', '尤弥尔另一面', '四条锁链幕后'],
      places: ['言灵·皇帝', '言灵皇帝', '黑王的皇帝', '皇帝威压', '皇帝序列', '序列皇帝'],
    },
    '曼蒂·冈萨雷斯': {
      surface: '曼蒂·冈萨雷斯',
      trueNames: ['皇帝间谍007', '代号007', '十狱囚犯A5237', 'A5237', '音无神教神使'],
      places: [],
    },
    大久保良一: {
      surface: '大久保良一',
      trueNames: ['猛鬼众内鬼', '流金之夜主谋'],
      places: [],
    },
    邵南音: {
      surface: '邵南音',
      trueNames: ['天空与风之王一脉四代种', '纯血四代种'],
      places: [],
    },
  };

  const peoplePool = isObj(s?.人物) ? s.人物 : {};
  const archivePool = isObj(s?.人物归档) ? s.人物归档 : {};
  const findRecord = (rawName) => {
    const nm = String(rawName || '').trim();
    if (!nm) return null;
    for (const pool of [peoplePool, archivePool]) {
      if (Object.prototype.hasOwnProperty.call(pool, nm) && isObj(pool[nm])) return { key: nm, a: pool[nm] };
      for (const [k, a] of Object.entries(pool)) {
        if (!isObj(a)) continue;
        if (a.原作ID === nm || a.姓名 === nm || a.表层姓名 === nm) return { key: k, a };
      }
    }
    return null;
  };
  const isActorKnown = (key, a) => {
    const arch = isObj(a?.原作档案) ? a.原作档案 : {};
    const canonId = arch.人物ID || a?.原作ID || key;
    const isDual = Boolean(
      arch.双重真身 ||
        Object.prototype.hasOwnProperty.call(dualSpecs, canonId) ||
        (a?.表层姓名 && a.表层姓名 !== (a.姓名 || key)) ||
        a?.表层种属 ||
        a?.表层战力,
    );
    if (!isDual) return true;
    const knowers = Array.isArray(a?.知情者) ? a.知情者 : [];
    const heroKnows = Boolean(
      a?.揭晓 ||
        knowers.includes('主角') ||
        (heroName && knowers.includes(heroName)) ||
        (heroId && knowers.includes(heroId)) ||
        (heroId && heroId === canonId),
    );
    // 角色视角铁律：双重真身未揭晓且主角不知情时永走表层；仅显式读者视角且未开沉浸遮罩时才允许预览真身
    return audience === '读者' ? reader || heroKnows : heroKnows;
  };

  const displayName = (rawName) => {
    const nm = String(rawName || '').trim();
    if (!nm) return '';
    // 先检查是否命中某个双重真身的真名
    let matchedDualId = '';
    for (const [did, cfg] of Object.entries(dualSpecs)) {
      if (did === nm || cfg.trueNames.includes(nm)) {
        matchedDualId = did;
        break;
      }
    }
    const found = findRecord(matchedDualId || nm);
    if (found) {
      const known = isActorKnown(found.key, found.a);
      if (known) return matchedDualId ? (found.a.姓名 || found.key) : nm;
      const cfg = dualSpecs[found.a.原作ID || found.key || matchedDualId];
      const surf = String(found.a.表层姓名 || '').trim();
      if (surf && (!cfg || !cfg.trueNames.includes(surf) || surf === cfg.surface)) return surf;
      return cfg ? cfg.surface : found.a.姓名 || found.key;
    }
    if (matchedDualId) {
      if (audience === '读者' && reader) return nm;
      if (heroId && heroId === matchedDualId) return nm;
      return dualSpecs[matchedDualId].surface;
    }
    return nm;
  };

  const maskText = (rawText) => {
    if (typeof rawText !== 'string' || !rawText) return rawText;
    if (audience === '读者' && reader) return rawText;
    let text = rawText;
    for (const [did, cfg] of Object.entries(dualSpecs)) {
      const found = findRecord(did);
      if (found && isActorKnown(found.key, found.a)) continue;
      if (!found && heroId && heroId === did) continue;
      const surf = (found && found.a.表层姓名 && !cfg.trueNames.includes(found.a.表层姓名))
        ? found.a.表层姓名
        : cfg.surface;
      for (const tn of cfg.trueNames) {
        if (!tn || tn === surf || !text.includes(tn)) continue;
        const held = [];
        for (const pl of cfg.places || []) {
          if (pl && text.includes(pl)) {
            const tok = `\uE000P${held.length}\uE001`;
            held.push([tok, pl]);
            text = text.split(pl).join(tok);
          }
        }
        text = text.split(tn).join(surf);
        for (const [tok, pl] of held) text = text.split(tok).join(pl);
      }
    }
    return text;
  };

  // 仅在面向模型的投影层摘要长共同记忆（存档 stat_data 保持全量无损）
  const projectRelation = (rel) => {
    if (!isObj(rel)) return {};
    const outRel = { ...rel };
    if (Array.isArray(rel.记忆) && rel.记忆.length > 10) {
      const rawMem = rel.记忆.map((x) => String(x || '').replace(/[\u200B-\u200F\uFEFF]/g, '').trim()).filter(Boolean);
      const summaryRe = /^\s*【(?:阶段总结|记忆总览|总结)】/;
      const recentStart = Math.max(0, rawMem.length - 8);
      const kept = rawMem.filter((m, idx) => idx >= recentStart || summaryRe.test(m));
      const folded = rawMem.length - kept.length;
      outRel.记忆 = folded > 0
        ? [...kept, `[共 ${rawMem.length} 条记忆，已折叠较早 ${folded} 条，请用 replace 合并为【阶段总结】]`]
        : kept;
    }
    if (Array.isArray(outRel.记忆)) outRel.记忆 = outRel.记忆.map(maskText);
    return outRel;
  };

  // 2.0.0: 取消虚构顶层键 已建档离场人物 —— 在场与离场人物统一归于 人物 下，通过 在场: true/false 区分，避免 AI 误写根路径
  const actorView = {};
  for (const [name, a] of Object.entries(peoplePool)) {
    if (!isObj(a)) continue;
    const arch = isObj(a.原作档案) ? a.原作档案 : {};
    const rel = isObj(a.关系) ? a.关系 : {};
    const power = isObj(a.战力) ? a.战力 : {};
    const known = isActorKnown(name, a);
    const alias = displayName(name);
    const outKey = known ? name : alias;

    if (!a.在场) {
      actorView[outKey] = {
        在场: false,
        位置: a.位置 || '',
        生死: a.生死判定 || a.生死 || '在世',
        好感: rel.好感 ?? 0,
        好感阶段: rel.好感阶段 || '',
        关系: Array.isArray(rel.关系) ? rel.关系 : [],
        ...(nonEmptyObj(a.行囊) ? { 行囊: Object.keys(a.行囊) } : {}),
      };
      continue;
    }

    const view = {
      在场: true,
      处境: maskText(a.处境 || ''),
      关系: projectRelation(rel),
      位置: a.位置 || '',
      生死: a.生死判定 || a.生死 || '在世',
    };
    if (known) {
      const spEntries = Object.entries(a.言灵 || {}).filter(([, sp]) => isObj(sp));
      const gearEntries = Object.entries(a.装备 || {}).filter(([, w]) => isObj(w) && w.装备中 !== false);
      const skEntries = Object.entries(a.秘术与体术 || {}).filter(([, sk]) => isObj(sk));
      Object.assign(view, {
        姓名: a.姓名 || name,
        种属: (reader && arch.种属) || a.种属 || '人类',
        ...(power.常态 ? { 常态: power.常态 } : {}),
        ...(power.实战 ? { 实战: power.实战 } : {}),
        ...(power.六维 ? { 六维: compactAxes(power.六维) } : {}),
        ...(isObj(a.资源) ? { 资源: a.资源 } : {}),
        ...(spEntries.length
          ? {
              言灵: Object.fromEntries(
                spEntries.map(([k, sp]) => [
                  k,
                  {
                    ...(sp.序列 != null ? { 序列: sp.序列 } : {}),
                    开发度: sp.开发度 ?? 0,
                    ...(sp.开启 ? { 开启: true } : {}),
                    ...(sp.效果 ? { 效果: sp.效果 } : {}),
                    ...(sp.代价 ? { 代价: sp.代价 } : {}),
                  },
                ]),
              ),
            }
          : {}),
        ...(skEntries.length
          ? {
              秘术与体术: Object.fromEntries(skEntries.map(([k, sk]) => [k, sk.熟练度 ?? 0])),
            }
          : {}),
        ...(gearEntries.length
          ? {
              装备: Object.fromEntries(
                gearEntries.map(([k, w]) => [
                  k,
                  {
                    品质: w.品质 || '常规',
                    ...(w.激发 ? { 激发: true } : {}),
                    ...(w.附加效果 ? { 附加效果: w.附加效果 } : {}),
                  },
                ]),
              ),
            }
          : {}),
        ...(nonEmptyObj(a.权柄) ? { 权柄: a.权柄 } : {}),
        ...(nonEmptyObj(a.生效状态) ? { 生效状态: a.生效状态 } : {}),
        ...(nonEmptyObj(a.行囊) ? { 行囊: a.行囊 } : {}),
      });
    } else {
      Object.assign(view, {
        种属: a.表层种属 || '',
        战力: a.表层战力 || '',
        ...(nonEmptyObj(a.生效状态) ? { 生效状态: a.生效状态 } : {}),
        ...(nonEmptyObj(a.行囊) ? { 行囊: a.行囊 } : {}),
      });
    }
    actorView[outKey] = view;
  }

  const { 背景, 原作档案, 原作构筑基准, 前世身份, 别名, 战力, 战力覆写, ...rest } = h;
  const bgTrimmed = typeof 背景 === 'string' ? 背景.trim() : '';
  const heroBg = bgTrimmed ? (bgTrimmed.length > 4000 ? bgTrimmed.slice(0, 4000) + '…' : bgTrimmed) : '';
  const heroPower = isObj(战力) ? 战力 : {};
  const hero = {
    ...rest,
    ...(Array.isArray(别名) && 别名.length ? { 别名 } : {}),
    ...(heroBg ? { 背景: heroBg } : {}),
    战力: b.交战中
      ? heroPower
      : {
          ...(heroPower.常态 ? { 常态: heroPower.常态 } : {}),
          ...(heroPower.实战 ? { 实战: heroPower.实战 } : {}),
          ...(heroPower.六维 ? { 六维: compactAxes(heroPower.六维) } : {}),
          ...(heroPower.临场倍率 != null && heroPower.临场倍率 !== 1 ? { 临场倍率: heroPower.临场倍率 } : {}),
        },
  };

  const p = isObj(m.当前位置) ? m.当前位置 : {};
  const guide = isObj(g.定位) ? g.定位 : {};
  const seen = Object.entries(m.标记 || {}).filter(
    ([, a]) => isObj(a) && a.可见 && [p.地点ID, ...(Array.isArray(p.周边) ? p.周边 : [])].includes(a.地点),
  );
  const dateOrderKey = (v) => {
    if (v === '神话纪元') return -1e12;
    const mt = typeof v === 'string' && v.trim().match(/^(公元前|-|公元)?(\d{1,4})[年/.-](\d{1,2})[月/.-](\d{1,2})日?$/);
    if (!mt) return NaN;
    const y = Number(mt[2]),
      mo = Number(mt[3]),
      d = Number(mt[4]);
    if (mo < 1 || mo > 12 || d < 1 || d > 31) return NaN;
    return (mt[1] === '-' || mt[1] === '公元前' ? -y : y) * 10000 + mo * 100 + d;
  };
  const curDateKey = dateOrderKey(t.日期);
  const anchorDateKey = dateOrderKey(guide.当前事件日期);
  const preCanonEarly =
    guide.自由间期 &&
    guide.当前事件日期 &&
    Number.isFinite(curDateKey) &&
    Number.isFinite(anchorDateKey) &&
    curDateKey < anchorDateKey;

  const actRewrites = {};
  if (isObj(g.改写) && Array.isArray(guide.事件表)) {
    for (const [cid] of guide.事件表) {
      const rw = g.改写[cid];
      if (isObj(rw) && (rw.走向 || (Array.isArray(rw.关联蝴蝶) && rw.关联蝴蝶.length))) {
        actRewrites[cid] = {
          ...(rw.走向 ? { 走向: maskText(rw.走向) } : {}),
          ...(Array.isArray(rw.关联蝴蝶) && rw.关联蝴蝶.length ? { 关联蝴蝶: rw.关联蝴蝶 } : {}),
        };
      }
    }
  }

  Object.assign(out, {
    设置: {
      训练: settings.训练 || '课单',
      启用气运: settings.启用气运 !== false,
      ...(settings.对抗骰 === false ? { 对抗骰: false } : {}),
      ...(settings.自由战力 ? { 自由战力: true } : {}),
    },
    时空: t,
    原作指导: {
      当前篇: guide.当前篇 || '',
      当前幕: guide.当前幕 || '',
      当前事件: guide.当前事件 || '',
      ...(preCanonEarly
        ? {
            下一事件原定日期: guide.当前事件日期,
            提前入局说明: `当前公历（${t.日期}）早于锚定原著事件【${guide.当前事件}】原定日期（${guide.当前事件日期}），尚未进入该幕原著剧情；未到期原著事件严禁提前强行发生，允许主角自由布局改写因果。`,
          }
        : {}),
      到期: Array.isArray(guide.事件表) && Array.isArray(guide.到期)
        ? guide.事件表.filter(([k]) => guide.到期.includes(k))
        : [],
      ...(Array.isArray(guide.逾期未决) && guide.逾期未决.length ? { 逾期未决: guide.逾期未决 } : {}),
      本幕事件: Array.isArray(guide.事件表) ? guide.事件表 : [],
      ...(Object.keys(actRewrites).length ? { 本幕改写: actRewrites } : {}),
      自由间期: Boolean(guide.自由间期),
      待分支: Boolean(guide.待分支),
      锁幕: g.手动锁幕 || '',
    },
    主角: hero,
    人物: actorView,
    ...(Object.keys(archivePool).length
      ? {
          已归档人物键: Object.entries(archivePool)
            .filter(([, a]) => isObj(a))
            .map(([k, a]) => (isActorKnown(k, a) ? k : displayName(k))),
        }
      : {}),
    钱包: s.钱包,
    行囊: s.行囊,
    地图: {
      地点: p.路径 || [],
      楼层: p.楼层 || '',
      周边: p.周边 || [],
      环境: p.环境 || '',
      特殊空间: p.特殊空间 || '',
      在途: p.在途 ? m.当前行程 : undefined,
      附近标记: seen,
    },
  });

  // 2.0.0: 补充投影非空 专项资产 与 终端，避免 AI 看不见黑卡/支票/诺玛终端动态
  if (isObj(s.专项资产)) {
    const sp = {};
    if (nonEmptyObj(s.专项资产.黑卡)) sp.黑卡 = s.专项资产.黑卡;
    if (nonEmptyObj(s.专项资产.支票)) sp.支票 = s.专项资产.支票;
    if (nonEmptyObj(s.专项资产.权限配额)) sp.权限配额 = s.专项资产.权限配额;
    if (Object.keys(sp).length) out.专项资产 = sp;
  }
  if (isObj(s.终端)) {
    const term = {};
    if (s.终端.状态) term.状态 = s.终端.状态;
    if (s.终端.身份) term.身份 = s.终端.身份;
    if (s.终端.会话锚点) term.会话锚点 = s.终端.会话锚点;
    if (s.终端.论坛锚点) term.论坛锚点 = s.终端.论坛锚点;
    if (s.终端.未读) term.未读 = s.终端.未读;
    if (Array.isArray(s.终端.权限) && s.终端.权限.length) term.权限 = s.终端.权限;
    if (Object.keys(term).length) out.终端 = term;
  }

  if (!heroName) out.开局背景 = 背景;
  if (b.交战中 || b.主动) {
    const maskedCombat = {
      ...b,
      对手: Array.isArray(b.对手) ? b.对手.map(displayName) : [],
      本合: isObj(b.本合)
        ? {
            ...b.本合,
            目标: displayName(b.本合.目标),
            队友: Array.isArray(b.本合.队友) ? b.本合.队友.map(displayName) : [],
            敌援: Array.isArray(b.本合.敌援) ? b.本合.敌援.map(displayName) : [],
          }
        : b.本合,
      裁决: undefined,
    };
    out.战斗 = maskedCombat;
  }

  for (const k of ['气运', '组织']) {
    if (nonEmptyObj(s[k])) out[k] = s[k];
  }
  {
    const bfEntries = Object.entries(s.蝴蝶效应 || {}).filter(([, ef]) => isObj(ef) && !ef.收束);
    if (bfEntries.length) {
      const shownBf = bfEntries.length > 12 ? bfEntries.slice(-12) : bfEntries;
      out.蝴蝶效应 = Object.fromEntries(
        shownBf.map(([id, ef]) => [
          id,
          {
            ...ef,
            名称: maskText(ef.名称),
            起因: maskText(ef.起因),
            原作走向: maskText(ef.原作走向),
            说明: maskText(ef.说明),
            结果: maskText(ef.结果),
            人物: Array.isArray(ef.人物) ? ef.人物.map(displayName) : [],
          },
        ]),
      );
      if (bfEntries.length > 12) {
        const omitted = bfEntries.length - 12;
        out.蝴蝶效应省略提示 = {
          已省略早期项数: omitted,
          总活跃数: bfEntries.length,
          建议: `当前活跃蝴蝶效应共 ${bfEntries.length} 条，仅投影最近 12 条（已省略早期 ${omitted} 条），请及时收束已定局因果或用 replace 合并同类条目`,
        };
      }
    }
    const permEntries = Object.entries(s.永久改写 || {}).filter(([, ef]) => isObj(ef));
    if (permEntries.length) {
      out.永久改写 = Object.fromEntries(
        permEntries.map(([id, ef]) => [
          id,
          permEntries.length > 8
            ? {
                起因: maskText(ef.起因),
                结果: maskText(ef.结果),
                影响卡号: Array.isArray(ef.影响卡号) ? ef.影响卡号 : [],
              }
            : {
                ...ef,
                名称: maskText(ef.名称),
                起因: maskText(ef.起因),
                原作走向: maskText(ef.原作走向),
                说明: maskText(ef.说明),
                结果: maskText(ef.结果),
                人物: Array.isArray(ef.人物) ? ef.人物.map(displayName) : [],
              },
        ]),
      );
    }
  }

  if (s.轮回?.尝试 && s.轮回?.快照?.时空)
    out.轮回 = { 尝试: s.轮回.尝试, 锚点: s.轮回.锚点, 保留线索: s.轮回.保留线索, 疲劳: s.轮回.疲劳 };
  if (nonEmptyObj(s.交易)) {
    const openDeals = Object.entries(s.交易)
      .filter(([, a]) => isObj(a) && !a.已结算)
      .map(([k, { 隐藏条款, ...v }]) => [k, v]);
    if (openDeals.length) out.待处理交易 = Object.fromEntries(openDeals);
  }
  if (s.叙事核心?.名称) out.叙事核心 = s.叙事核心.名称;
  if (s.金手指?.名称) out.金手指 = s.金手指.名称;
  if (Array.isArray(s.结算?.警告) && s.结算.警告.length) out.上轮校验提醒 = s.结算.警告;
  if (nonEmptyObj(s.扩展提示)) out.扩展提示 = s.扩展提示;
  return out;
}
function beginBatch(previous, warnings) {
  parseContext = { prev: previous, warnings, batch: true };
}
function endBatch() {
  parseContext = null;
}

const apiObj = {Schema,normalize,settle,createGame,finishRoot,profile,locationOf,mapLayers,rank,powerAt,duel,report,projection,registerExtension,resolveName,rewriteCommandPaths,DB,anchors,events,beginBatch,endBatch};
if (typeof previewOpening === 'function') apiObj.previewOpening = previewOpening;
if (typeof powerBreakdown === 'function') apiObj.powerBreakdown = powerBreakdown;
if (typeof selectCanonVolume === 'function') apiObj.selectCanonVolume = selectCanonVolume;
return apiObj;
}
const dragon = createDragon(z,{"titles":["凡人·普通市民","凡人·受训武装","凡人·特种兵王","混血种·E级实战","混血种·D级实战","混血种·C级初阶","混血种·C级高阶","混血种·B级初阶","混血种·B级高阶","混血种·B级极限","高阶死侍·龙形统领","混血种·A级初阶","混血种·A级稳固","混血种·A级王牌","混血种·A级绝顶","超A级·初入鬼神","超A级·皇血中坚","超A级·人间绝顶","次代种·顶尖","超级次代种·准王门槛","超级次代种·影皇绝顶","初代种·虚弱破茧态","初代种·残缺复苏态","初代种·完全体君主下等","初代种·完全体君主标准","初代种·完全体君主上等","初代种·完全体君主绝顶","双生合体·神格初成级","双生合体·神格稳固级","双生合体·完全龙王极境","白王·圣骸新神极限","白王·远古全盛本尊","准黑王·终极契约解封态","黑王尼德霍格·至高始祖级"],"vector":["近战搏杀","言灵威能","速度机动","防御再生","精神与炼金","战术素养"],"cast":{"路明非":{"0":{"档位":"T1","种属":"混血种｜卡塞尔学院唯一S级评级（双S级父母之子，天生免疫言灵·皇帝压制与龙王基因污染，左右半脑可独立运作）","能力":"血统深藏未显，尚不知晓言灵与混血种世界，仅具备极佳的电子游戏反应神经","武装":"无特殊武装（日常仅随身带旧手机、钥匙与零花钱）","形态":[{"常态":[0],"峰值":[0],"条件":"日常未受军事训练且未缔结契约全力奔跑自保时","六维":["极弱","无","弱","弱","中·潜伏","弱·网游微操"]}]},"1":{"档位":"T1","种属":"混血种｜卡塞尔学院唯一S级评级（双S级父母之子，天生免疫言灵·皇帝压制与龙王基因污染，左右半脑可独立运作）","能力":"表面无常规言灵显化；凭路鸣泽梦境作弊码解析龙文地图，绝境签订首份1/4生命契约获赐言灵·不要死与高阶融合战力","武装":"训练用制式手枪（弗里嘉麻醉弹）、钟楼重型狙击枪；契约融合时短暂执掌七宗罪重剑","形态":[{"常态":[0,4],"峰值":[17],"条件":"首次交易1/4生命开启契约融合并执七宗罪潜入水下死战时","六维":["弱","强·不要死初醒","中","中","强·龙文破图","中·精准射击"]}]},"2":{"档位":"T1","种属":"混血种｜卡塞尔学院唯一S级评级（双S级父母之子，天生免疫言灵·皇帝压制与龙王基因污染，左右半脑可独立运作）","能力":"掌握基础战术射击与翻滚格斗；签订第二份1/4生命契约触发深层融合与君王言出法随「撤销」权柄","武装":"制式战术手枪、卡塞尔黑卡；契约融合态可尽拔「七宗罪」全套七柄炼金刀剑","形态":[{"常态":[5],"峰值":[29],"条件":"交易第二个1/4生命开启深度融合并尽拔七宗罪全套审判时","六维":["弱","极强·撤销神舞","中","强","极强·免疫龙威","中"]}]},"3":{"档位":"T1","种属":"混血种｜卡塞尔学院唯一S级评级（双S级父母之子，天生免疫言灵·皇帝压制与龙王基因污染，左右半脑可独立运作）","能力":"可自主对镜开启黄金瞳释放言灵·不要死超速缝合濒死创伤；极致专注下触发远程射击「龙骨状态」；三签1/4生命开启深度融合转化死侍鬼军","武装":"伯莱塔92FS手枪（填汞破甲弹）、MP7冲锋枪、轻型狙击步枪；高空融合死斗时徒手熔铸仿神剑","形态":[{"常态":[6],"峰值":[29],"条件":"交易第三个1/4生命开启深度融合率死侍鬼军升空协同天谴弑神时","六维":["中","极强·五响指抹言灵","强·飙车与空战","强·不要死自愈","极强","强·龙骨神射"]}]},"4A":{"档位":"T1","种属":"混血种｜卡塞尔学院唯一S级评级（双S级父母之子，天生免疫言灵·皇帝压制与龙王基因污染，左右半脑可独立运作）","能力":"精通富山雅史传授的日本刀术与现代格斗、言灵·不要死；医院绝境以心挡枪破因果必中，交易第四个1/4生命达成十六倍增益完全融合","武装":"定制双枪、执行部短弧刀、楚天骄遗留的御神刀「村雨」与重军火箱","形态":[{"常态":[8,11],"峰值":[32],"条件":"以心挡枪后交易第四个1/4生命开启十六倍增益完全融合时","六维":["强","极强·终极解封","强","极强","极强·锚定记忆","强"]}]},"5A":{"档位":"T1","种属":"混血种｜卡塞尔学院唯一S级评级（双S级父母之子，天生免疫言灵·皇帝压制与龙王基因污染，左右半脑可独立运作）","能力":"近身短弧刀格斗已堪与常态楚子航比肩；受黑木梆音频刺激会失控半龙化，与路鸣泽情绪深度共鸣时可免交易吐出单字死亡律令，但因历次超速自愈导致脏器早衰","武装":"双袖短弧刀、改装手枪与反坦克手雷","形态":[{"常态":[12],"峰值":[25],"条件":"未耗新契约仅与路鸣泽情绪深度共鸣吐出单字血雪杀令或半龙化时","六维":["强","极强·共鸣律令","强","强·脏器透支","极强","强"]}]},"4B":{"档位":"T1","种属":"混血种｜S级（经学院「尼伯龙根方案」活体强化跃升至A级肉身体魄，左右半脑独立运作，具备穿透世界线的「绝对真实」属性）","能力":"精通四门以上综合格斗术与百零八轮读档锤炼的刀枪车技；言灵·不要死；终幕交易最后1/4生命触发「不朽之躯」与「万军之主」完全合体","武装":"日本分部赠予的尺长藏袖古刀「虎牙丸」、双持改装沙漠之鹰、楚天骄密室重军火箱与长矛火箭筒","形态":[{"常态":[12,13],"峰值":[32],"条件":"以心头血震爆神矛魔眼后交易最后1/4生命完全合体时","六维":["极强·百轮千锤","极强·万军之主","极强","极强","极强·绝对真实","极强·五分速通"]}]}},"楚子航":{"0":{"档位":"T1","种属":"混血种｜十五岁雨夜受刺激开启灵视并觉醒永燃黄金瞳，入读卡塞尔学院后评定为A级并初触一度暴血","能力":"言灵·君焰（序列号89，初醒摸索至学院系统受训阶段）；大一后期初学狮心会「一度暴血」","武装":"炼金铭文太刀「村雨」（楚天骄遗留的无镡再生金属妖刀）","形态":[{"常态":[0,11],"峰值":[14],"条件":"卡塞尔受训后开启一度暴血催动君焰时","六维":["强","强·高爆","中","中","中","强"]}]},"1":{"档位":"T1","种属":"混血种｜卡塞尔学院评级A级（借狮心会暴血秘术可强行跨入超A皇血临界，双目因血统过载成为永不熄灭的黄金瞳）","能力":"言灵·君焰（序列号89，青铜与火之王系高危高温爆破言灵）；狮心会秘传禁术「暴血」（通过激发体内龙血基因突破血统临界值，代价是逐步滑向死侍深渊）","武装":"炼金铭文太刀「村雨」（楚天骄遗留的无镡再生金属妖刀）","形态":[{"常态":[11,12],"峰值":[15],"条件":"开启二度暴血并释放高阶言灵·君焰时","六维":["极强","强·高爆","强","强","中","极强"]}]},"2":{"档位":"T1","种属":"混血种｜卡塞尔学院评级A级（借狮心会暴血秘术可强行跨入超A皇血临界，双目因血统过载成为永不熄灭的黄金瞳）","能力":"言灵·君焰（序列号89，借暴血可压缩成高热熔铁毁灭轰击）；突破至「三度暴血」临界，面临学院血统听证会死侍化审查风险","武装":"炼金铭文太刀「村雨」（楚天骄遗留的无镡再生金属妖刀）","形态":[{"常态":[12],"峰值":[16],"条件":"强行开启三度暴血释放极境君焰死战时","六维":["极强","极强·焚城","强","强","中","极强"]}]},"3":{"档位":"T1","种属":"混血种｜卡塞尔学院评级A级（借狮心会暴血秘术可强行跨入超A皇血临界，双目因血统过载成为永不熄灭的黄金瞳）","能力":"言灵·君焰（序列号89，青铜与火之王系高危高温爆破言灵）；狮心会秘传禁术「暴血」（通过激发体内龙血基因突破血统临界值，代价是逐步滑向死侍深渊）","武装":"炼金太刀「村雨」；东京历战中获借源稚生真品名刀「蜘蛛切」并修习二天一流双刀术","形态":[{"常态":[13],"峰值":[16,19],"条件":"绝境多次叠加暴血逼近四度神格面具临界并挥动炼金名刀时","六维":["极强","极强·焚城","极强","强","中","极强"]}]},"4A":{"档位":"T1","种属":"混血种→奥丁神格烙印与夏弥龙王残血共生体（戴上面具受奥丁支配，摘下面具后退回十五岁记忆但保留百战宗师肌肉本能与三度暴血君焰）","能力":"言灵·君焰（序列号89，青铜与火之王系高危高温爆破言灵）；狮心会秘传禁术「暴血」（通过激发体内龙血基因突破血统临界值，代价是逐步滑向死侍深渊）","武装":"铭文名刀「蜘蛛切」、「童子切」与奥丁青铜面具","形态":[{"常态":[16],"峰值":[19],"条件":"受奥丁神格烙印面具驱动或四度暴血临界狂暴杀伐时","六维":["极强","极强","极强","极强","弱·记忆断层","强"]}]},"5A":{"档位":"T1","种属":"混血种→奥丁神格烙印与夏弥龙王残血共生体（戴上面具受奥丁支配，摘下面具后退回十五岁记忆但保留百战宗师肌肉本能与三度暴血君焰）","能力":"言灵·君焰（序列号89，青铜与火之王系高危高温爆破言灵）；狮心会秘传禁术「暴血」（通过激发体内龙血基因突破血统临界值，代价是逐步滑向死侍深渊）","武装":"铭文名刀「蜘蛛切」、「童子切」与奥丁青铜面具","形态":[{"常态":[16],"峰值":[19],"条件":"受奥丁神格烙印面具驱动或四度暴血临界狂暴杀伐时","六维":["极强","极强","极强","极强","弱·记忆断层","强"]}]},"4B":{"档位":"T1","种属":"混血种｜卡塞尔学院评级A级（借狮心会暴血秘术可强行跨入超A皇血临界，双目因血统过载成为永不熄灭的黄金瞳）","能力":"言灵·君焰（序列号89）与三度暴血下新觉醒的高阶风系言灵·风暴角；北极神战终幕获体内耶梦加得托管亚成体初代龙躯拔出双骨刀","武装":"双持名刀「蜘蛛切」与「童子切」；托管龙躯态可自肩胛抽出双骨刀「村雨」与「村正」","形态":[{"常态":[13],"峰值":[16,23],"条件":"三度暴血开启风暴角，至北极终幕获耶梦加得托管亚成体龙躯拔双骨刀时","六维":["极强","极强·风火交融","极强","极强","强","极强"]}]}},"恺撒·加图索":{"0":{"档位":"T1","种属":"混血种｜卡塞尔学院评级A级（欧洲顶级秘党世家加图索嫡系血脉，体魄与五感均衡强悍）","能力":"言灵·镰鼬（序列号59，自幼觉醒并熟练掌控听风辨位）；尚未接触暴血秘术","武装":"炼金重型猎刀「狄克推多」（刀柄暗藏火元素炼金弹药焚烧之血）、双持加长版定制沙漠之鹰手枪（装填银汞实弹或弗里嘉弹）","形态":[{"常态":[8,11],"峰值":[12],"条件":"全力张开言灵·镰鼬配合双枪与猎刀作战时","六维":["强","中·听风索敌","强","中","中","强"]}]},"1":{"档位":"T1","种属":"混血种｜卡塞尔学院评级A级（欧洲顶级秘党世家加图索嫡系血脉，体魄与五感均衡强悍）","能力":"言灵·镰鼬（序列号59，三峡一战曾蒙眼极限听风致双耳短暂震聋）；北京任务前夕由苏茜处交易取得狮心会「暴血」秘卷，在西单大厦绝境首次开启暴血进化出言灵·吸血镰","武装":"炼金重型猎刀「狄克推多」（刀柄暗藏火元素炼金弹药焚烧之血）、双持加长版定制沙漠之鹰手枪（装填银汞实弹或弗里嘉弹）","形态":[{"常态":[11,12],"峰值":[13,14],"条件":"西单大厦开启暴血催动吸血镰并与帕西双刀共鸣激发炼金领域时","六维":["强","强·镰鼬进阶吸血镰","强","强","中","极强"]}]},"2":{"档位":"T1","种属":"混血种｜卡塞尔学院评级A级（欧洲顶级秘党世家加图索嫡系血脉，体魄与五感均衡强悍）","能力":"言灵·镰鼬（序列号59，三峡一战曾蒙眼极限听风致双耳短暂震聋）；北京任务前夕由苏茜处交易取得狮心会「暴血」秘卷，在西单大厦绝境首次开启暴血进化出言灵·吸血镰","武装":"炼金重型猎刀「狄克推多」（刀柄暗藏火元素炼金弹药焚烧之血）、双持加长版定制沙漠之鹰手枪（装填银汞实弹或弗里嘉弹）","形态":[{"常态":[11,12],"峰值":[13,14],"条件":"西单大厦开启暴血催动吸血镰并与帕西双刀共鸣激发炼金领域时","六维":["强","强·镰鼬进阶吸血镰","强","强","中","极强"]}]},"3":{"档位":"T1","种属":"混血种｜卡塞尔学院评级A级（欧洲顶级秘党世家加图索嫡系血脉，体魄与五感均衡强悍）","能力":"言灵·镰鼬（序列号59，天空与风之王系风妖听觉与三维回声构图言灵，蒙眼剥夺视觉时感知范围倍增）；中期习得禁术「暴血」，可令镰鼬进阶为实体风刃杀伐言灵·吸血镰（序列号71）","武装":"猎刀「狄克推多」（内藏康斯坦丁遗骨炼制的火元素弹焚烧之血）、双持沙漠之鹰；海萤岛死战时曾协持七宗罪弧刀","形态":[{"常态":[13],"峰值":[15],"条件":"开启暴血催动吸血镰并配合焚烧之血与炼金刀枪死战尸守潮时","六维":["强","强·吸血镰","极强","强","中","极强"]}]},"4A":{"档位":"T1","种属":"混血种｜卡塞尔学院评级A级（欧洲顶级秘党世家加图索嫡系血脉，体魄与五感均衡强悍）","能力":"言灵·镰鼬（序列号59，天空与风之王系风妖听觉与三维回声构图言灵，蒙眼剥夺视觉时感知范围倍增）；中期习得禁术「暴血」，可令镰鼬进阶为实体风刃杀伐言灵·吸血镰（序列号71）","武装":"炼金重型猎刀「狄克推多」（刀柄暗藏火元素炼金弹药焚烧之血）、双持加长版定制沙漠之鹰手枪（装填银汞实弹或弗里嘉弹）","形态":[{"常态":[13],"峰值":[15],"条件":"开启暴血吸血镰并调动加图索家族最高武装权限时","六维":["强","强","强","强","强","极强"]}]},"5A":{"档位":"T1","种属":"混血种｜卡塞尔学院评级A级（欧洲顶级秘党世家加图索嫡系血脉，体魄与五感均衡强悍）","能力":"言灵·镰鼬（序列号59，天空与风之王系风妖听觉与三维回声构图言灵，蒙眼剥夺视觉时感知范围倍增）；中期习得禁术「暴血」，可令镰鼬进阶为实体风刃杀伐言灵·吸血镰（序列号71）","武装":"猎刀「狄克推多」、定制沙漠之鹰、重型反器材火箭筒与破冰船火元素暴风鱼雷指挥权","形态":[{"常态":[13],"峰值":[15],"条件":"开启暴血吸血镰配合加图索重火力搏杀北冰洋五首海德拉时","六维":["强","强·次声鲸歌感知","强","强","强","极强"]}]},"4B":{"档位":"T1","种属":"混血种｜卡塞尔学院评级A级（欧洲顶级秘党世家加图索嫡系血脉，体魄与五感均衡强悍）","能力":"言灵·镰鼬（序列号59，天空与风之王系风妖听觉与三维回声构图言灵，蒙眼剥夺视觉时感知范围倍增）；中期习得禁术「暴血」，可令镰鼬进阶为实体风刃杀伐言灵·吸血镰（序列号71）","武装":"炼金重型猎刀「狄克推多」（刀柄暗藏火元素炼金弹药焚烧之血）、双持加长版定制沙漠之鹰手枪（装填银汞实弹或弗里嘉弹）","形态":[{"常态":[13],"峰值":[15],"条件":"携带世界树重装黑箱开启暴血吸血镰驰援风暴孤城时","六维":["强","强","强","强","强","极强"]}]}},"陈墨瞳":{"0":{"档位":"T1","种属":"混血种｜卡塞尔学院评级A级（天生高纯度特殊血统，无任何言灵周期表内常规言灵显化，却具备超越高阶精神言灵的侧写异能）","能力":"无常规言灵显化；特殊精神天赋「侧写（观想）」（无需刑侦学习即可凭现场器物痕迹高维重现当事人记忆、情绪与下一步动作预判，燃安息香配合活人触媒可潜入他人深层潜意识）；精通二天一流双刀术、《单刀法选》与自由深潜","武装":"双持改装手枪或乌兹、蝎式冲锋枪（装填弗里嘉弹或实弹）、战术短刀及炼金死金属名刀「童子切」、暗红色法拉利超跑","形态":[{"常态":[9,11],"峰值":[11],"条件":"运用侧写回溯现场心理并以敏捷格斗枪术作战时","六维":["强","无·天生侧写","强","中","强·心理侧写","强"]}]},"1":{"档位":"T1","种属":"混血种｜卡塞尔学院评级A级（天生高纯度特殊血统，无任何言灵周期表内常规言灵显化，却具备超越高阶精神言灵的侧写异能）","能力":"无常规言灵显化；特殊精神天赋「侧写（观想）」（无需刑侦学习即可凭现场器物痕迹高维重现当事人记忆、情绪与下一步动作预判，燃安息香配合活人触媒可潜入他人深层潜意识）；精通二天一流双刀术、《单刀法选》与自由深潜","武装":"双持改装手枪或乌兹、蝎式冲锋枪（装填弗里嘉弹或实弹）、战术短刀及炼金死金属名刀「童子切」、暗红色法拉利超跑","形态":[{"常态":[9,11],"峰值":[11],"条件":"运用侧写回溯现场心理并以敏捷格斗枪术作战时","六维":["强","无·天生侧写","强","中","强·心理侧写","强"]}]},"2":{"档位":"T1","种属":"混血种｜卡塞尔学院评级A级（天生高纯度特殊血统，无任何言灵周期表内常规言灵显化，却具备超越高阶精神言灵的侧写异能）","能力":"无常规言灵显化；特殊精神天赋「侧写（观想）」（无需刑侦学习即可凭现场器物痕迹高维重现当事人记忆、情绪与下一步动作预判，燃安息香配合活人触媒可潜入他人深层潜意识）；精通二天一流双刀术、《单刀法选》与自由深潜","武装":"改装双枪、随手截断的双钢管（施展二天一流双刀术）","形态":[{"常态":[11],"峰值":[12],"条件":"侧写预判配合二天一流双刀术反锁围猎群魔时","六维":["强","无·侧写","强","中","强","极强"]}]},"4A":{"档位":"T1","种属":"混血种｜卡塞尔学院评级A级（天生高纯度特殊血统，无任何言灵周期表内常规言灵显化，却具备超越高阶精神言灵的侧写异能）","能力":"无常规言灵显化；特殊精神天赋「侧写（观想）」（无需刑侦学习即可凭现场器物痕迹高维重现当事人记忆、情绪与下一步动作预判，燃安息香配合活人触媒可潜入他人深层潜意识）；精通二天一流双刀术、《单刀法选》与自由深潜","武装":"双持改装手枪或乌兹、蝎式冲锋枪（装填弗里嘉弹或实弹）、战术短刀及炼金死金属名刀「童子切」、暗红色法拉利超跑","形态":[{"常态":[11],"峰值":[12],"条件":"双持沙漠之鹰配合深度侧写在医院尼伯龙根护人突围时","六维":["强","无·深度侧写","强","中","极强","极强"]}]},"5A":{"档位":"T1","种属":"混血种｜卡塞尔学院评级A级（天生高纯度特殊血统，无任何言灵周期表内常规言灵显化，却具备超越高阶精神言灵的侧写异能）","能力":"无常规言灵显化；特殊精神天赋「侧写（观想）」（无需刑侦学习即可凭现场器物痕迹高维重现当事人记忆、情绪与下一步动作预判，燃安息香配合活人触媒可潜入他人深层潜意识）；精通二天一流双刀术、《单刀法选》与自由深潜","武装":"乌兹冲锋枪、EVA空投重装武器箱及炼金死金属名刀「童子切」","形态":[{"常态":[11],"峰值":[12],"条件":"手执死金属名刀童子切施展《单刀法选》智破剑御磁场时","六维":["强·名刀近战","无·侧写","强","强·顽强抗伤","极强·侧写绘梨衣旧居","极强"]}]},"4B":{"档位":"T1","种属":"混血种｜卡塞尔学院评级A级（天生高纯度特殊血统，无任何言灵周期表内常规言灵显化，却具备超越高阶精神言灵的侧写异能）","能力":"无常规言灵显化；特殊精神天赋「侧写（观想）」（无需刑侦学习即可凭现场器物痕迹高维重现当事人记忆、情绪与下一步动作预判，燃安息香配合活人触媒可潜入他人深层潜意识）；精通二天一流双刀术、《单刀法选》与自由深潜","武装":"蝎式冲锋枪、双持手枪与锯齿方头短刀","形态":[{"常态":[11],"峰值":[12],"条件":"燃安息香深度侧写潜入记忆及在医院尼伯龙根设高温弹药陷阱诱敌时","六维":["强","无·观想侧写","强·七分钟水下闭气","中","极强","极强"]}]}},"芬格尔·冯·弗林斯":{"1":{"档位":"T1","种属":"混血种｜表面因血统退化降为F级（实为隐藏极深的原A级顶尖混血种，兼具超强抗击打体魄与神秘炼金催化权能）","能力":"真实言灵名号深藏不露（自称青铜御座系体术强化，并掌握将炼金古刀村雨异化延展为黑焰巨刃「暝杀炎魔刀」的未知高阶秘术）；全球顶尖黑客隐匿技术（与主机底层人格EVA有生死旧交）","武装":"狗仔单反相机、笔记本电脑、双管霰弹枪；决战断后时执掌催化黑焰的「暝杀炎魔刀」及装备部改装突击装甲车","形态":[{"常态":[3],"峰值":[13],"条件":"卸下F级伪装展露昔日A级格斗体魄与双霰弹枪杀穿走廊时","六维":["强·藏拙","中·隐匿","强","强","极强·A级黑客","极强"]}]},"2":{"档位":"T1","种属":"混血种｜表面因血统退化降为F级（实为隐藏极深的原A级顶尖混血种，兼具超强抗击打体魄与神秘炼金催化权能）","能力":"真实言灵名号深藏不露（自称青铜御座系体术强化，并掌握将炼金古刀村雨异化延展为黑焰巨刃「暝杀炎魔刀」的未知高阶秘术）；全球顶尖黑客隐匿技术（与主机底层人格EVA有生死旧交）","武装":"狗仔单反相机、笔记本电脑、双管霰弹枪；决战断后时执掌催化黑焰的「暝杀炎魔刀」及装备部改装突击装甲车","形态":[{"常态":[3],"峰值":[13],"条件":"卸下F级伪装展露昔日A级格斗体魄与双霰弹枪杀穿走廊时","六维":["强·藏拙","中·隐匿","强","强","极强·A级黑客","极强"]}]},"3":{"档位":"T1","种属":"混血种｜表面因血统退化降为F级（实为隐藏极深的原A级顶尖混血种，兼具超强抗击打体魄与神秘炼金催化权能）","能力":"真实言灵名号深藏不露（自称青铜御座系体术强化，并掌握将炼金古刀村雨异化延展为黑焰巨刃「暝杀炎魔刀」的未知高阶秘术）；全球顶尖黑客隐匿技术（与主机底层人格EVA有生死旧交）","武装":"狗仔单反相机、笔记本电脑、双管霰弹枪；决战断后时执掌催化黑焰的「暝杀炎魔刀」及装备部改装突击装甲车","形态":[{"常态":[3],"峰值":[13],"条件":"卸下F级伪装展露昔日A级格斗体魄与双霰弹枪杀穿走廊时","六维":["强·藏拙","中·隐匿","强","强","极强·A级黑客","极强"]}]},"4A":{"档位":"T1","种属":"混血种｜表面因血统退化降为F级（实为隐藏极深的原A级顶尖混血种，兼具超强抗击打体魄与神秘炼金催化权能）","能力":"真实言灵名号深藏不露（自称青铜御座系体术强化，并掌握将炼金古刀村雨异化延展为黑焰巨刃「暝杀炎魔刀」的未知高阶秘术）；全球顶尖黑客隐匿技术（与主机底层人格EVA有生死旧交）","武装":"改装突击战车与催化变形黑焰巨刃「暝杀炎魔刀」","形态":[{"常态":[13],"峰值":[15],"条件":"将村雨催化为黑焰巨刃暝杀炎魔刀一刀斩断高架桥时","六维":["极强","强·黑焰断桥","强","极强","极强","极强"]}]},"5A":{"档位":"T1","种属":"混血种｜表面因血统退化降为F级（实为隐藏极深的原A级顶尖混血种，兼具超强抗击打体魄与神秘炼金催化权能）","能力":"真实言灵名号深藏不露（自称青铜御座系体术强化，并掌握将炼金古刀村雨异化延展为黑焰巨刃「暝杀炎魔刀」的未知高阶秘术）；全球顶尖黑客隐匿技术（与主机底层人格EVA有生死旧交）","武装":"白磷燃烧手雷、军用霰弹枪及植入初代iPhone的EVA同源逻辑离线导航分身","形态":[{"常态":[13],"峰值":[13],"条件":"在破冰船淋浴间配合酒德麻衣以白磷弹与高阶体术清剿龙血巨蛇群时","六维":["强","中","强","强","极强·双线博弈","极强"]}]},"4B":{"档位":"T1","种属":"混血种｜表面因血统退化降为F级（实为隐藏极深的原A级顶尖混血种，兼具超强抗击打体魄与神秘炼金催化权能）","能力":"真实言灵名号深藏不露（自称青铜御座系体术强化，并掌握将炼金古刀村雨异化延展为黑焰巨刃「暝杀炎魔刀」的未知高阶秘术）；全球顶尖黑客隐匿技术（与主机底层人格EVA有生死旧交）","武装":"装备部改装洋红色比亚迪轻型突击装甲车（内置双联加特林与火箭发射器）、黑焰巨刃「暝杀炎魔刀」","形态":[{"常态":[13],"峰值":[15],"条件":"驾武装装甲车冲阵并将村雨化作暝杀炎魔刀劈断0号高架路时","六维":["极强","强·黑焰巨刃","强","极强","极强","极强"]}]}},"路鸣泽":{"0":{"档位":"T1","种属":"至高龙族本源双生契约体（非普通人类或寻常混血种，自认立于俯瞰四大君主与新白王的食物链顶端）","能力":"四次1/4生命交换契约（赐予路明非言灵·不要死、全图破译、多倍融合增益与言出法随权柄）；局部时间凝滞、高维精神幻境构筑、无视物理距离的金属军刺御使与死龙敕令唤醒、高维世界线存档回退与概念武装具现","武装":"克格勃公文包与古老黑色三棱军刺","形态":[{"常态":[22],"峰值":[32],"条件":"破背展森白骨翼御百发机枪弹并跨四十公里敕令枯骨古龙灭敌时","六维":["极强","极强·生命洗礼与敕令","极强","极强","极强·实体幻影","极强"]}]},"1":{"档位":"T1","种属":"至高龙族本源双生契约体（非普通人类或寻常混血种，自认立于俯瞰四大君主与新白王的食物链顶端）","能力":"四次1/4生命交换契约（赐予路明非言灵·不要死、全图破译、多倍融合增益与言出法随权柄）；局部时间凝滞、高维精神幻境构筑、无视物理距离的金属军刺御使与死龙敕令唤醒、高维世界线存档回退与概念武装具现","武装":"1991年黑天鹅港携出的古老黑色三棱军刺、纯银餐刀；与路明非深度融合时可随手统御「七宗罪」全匣或现场熔铸神剑","形态":[{"常态":[22],"峰值":[29],"条件":"与路明非达成前两次1/4生命契约深度融合并代掌躯体执七宗罪弑王时","六维":["极强","极强·撤销神舞","极强","极强","极强·扭曲赌局概率","极强"]}]},"2":{"档位":"T1","种属":"至高龙族本源双生契约体（非普通人类或寻常混血种，自认立于俯瞰四大君主与新白王的食物链顶端）","能力":"四次1/4生命交换契约（赐予路明非言灵·不要死、全图破译、多倍融合增益与言出法随权柄）；局部时间凝滞、高维精神幻境构筑、无视物理距离的金属军刺御使与死龙敕令唤醒、高维世界线存档回退与概念武装具现","武装":"1991年黑天鹅港携出的古老黑色三棱军刺、纯银餐刀；与路明非深度融合时可随手统御「七宗罪」全匣或现场熔铸神剑","形态":[{"常态":[22],"峰值":[29],"条件":"与路明非达成前两次1/4生命契约深度融合并代掌躯体执七宗罪弑王时","六维":["极强","极强·撤销神舞","极强","极强","极强·扭曲赌局概率","极强"]}]},"3":{"档位":"T1","种属":"至高龙族本源双生契约体（非普通人类或寻常混血种，自认立于俯瞰四大君主与新白王的食物链顶端）","能力":"四次1/4生命交换契约（赐予路明非言灵·不要死、全图破译、多倍融合增益与言出法随权柄）；局部时间凝滞、高维精神幻境构筑、无视物理距离的金属军刺御使与死龙敕令唤醒、高维世界线存档回退与概念武装具现","武装":"1991年黑天鹅港携出的古老黑色三棱军刺、纯银餐刀；与路明非深度融合时可随手统御「七宗罪」全匣或现场熔铸神剑","形态":[{"常态":[22],"峰值":[29],"条件":"与路明非三签契约深度融合率飞行死侍军团将新白王锁入三万米无风死区时","六维":["极强","极强·五响指抹言灵","极强","极强","极强","极强"]}]},"4A":{"档位":"T1","种属":"至高龙族本源双生契约体（非普通人类或寻常混血种，自认立于俯瞰四大君主与新白王的食物链顶端）","能力":"四次1/4生命交换契约（赐予路明非言灵·不要死、全图破译、多倍融合增益与言出法随权柄）；局部时间凝滞、高维精神幻境构筑、无视物理距离的金属军刺御使与死龙敕令唤醒、高维世界线存档回退与概念武装具现","武装":"1991年黑天鹅港携出的古老黑色三棱军刺、纯银餐刀；与路明非深度融合时可随手统御「七宗罪」全匣或现场熔铸神剑","形态":[{"常态":[22],"峰值":[32],"条件":"圣心医院决战与哥哥达成四分之四100%融合十六倍增益压制奥丁时","六维":["极强","极强","极强","强·本体受钉封","极强","极强"]}]},"5A":{"档位":"T1","种属":"至高龙族本源双生契约体（非普通人类或寻常混血种，自认立于俯瞰四大君主与新白王的食物链顶端）","能力":"四次1/4生命交换契约（赐予路明非言灵·不要死、全图破译、多倍融合增益与言出法随权柄）；局部时间凝滞、高维精神幻境构筑、无视物理距离的金属军刺御使与死龙敕令唤醒、高维世界线存档回退与概念武装具现","武装":"1991年黑天鹅港携出的古老黑色三棱军刺、纯银餐刀；与路明非深度融合时可随手统御「七宗罪」全匣或现场熔铸神剑","形态":[{"常态":[22],"峰值":[32],"条件":"圣心医院决战与哥哥达成四分之四100%融合十六倍增益压制奥丁时","六维":["极强","极强","极强","强·本体受钉封","极强","极强"]}]},"4B":{"档位":"T1","种属":"至高龙族本源双生契约体（非普通人类或寻常混血种，自认立于俯瞰四大君主与新白王的食物链顶端）","能力":"四次1/4生命交换契约（赐予路明非言灵·不要死、全图破译、多倍融合增益与言出法随权柄）；局部时间凝滞、高维精神幻境构筑、无视物理距离的金属军刺御使与死龙敕令唤醒、高维世界线存档回退与概念武装具现","武装":"1991年黑天鹅港携出的古老黑色三棱军刺、纯银餐刀；与路明非深度融合时可随手统御「七宗罪」全匣或现场熔铸神剑","形态":[{"常态":[22],"峰值":[32],"条件":"下达不朽之躯与万军之主敕令与路明非达成四分之四完全合体时","六维":["极强","极强·生命缔造与时空回退","极强","极强","极强·高维读档","极强"]}]}},"源稚生":{"0":{"档位":"T1","种属":"混血种｜东方白王血裔超级混血种「皇」（基因稳定的天照命正统皇血，全身多骨骼结构可开启三倍肌力的龙骨状态与全身关节自由脱臼解缚）","能力":"皇血天照命觉醒，修习心形刀流剑术，初掌言灵·王权","武装":"橘政宗初授的名刀「蜘蛛切」","形态":[{"常态":[13],"峰值":[14],"条件":"开启少年皇血龙骨状态挥动蜘蛛切施展心形刀流时","六维":["强","强·王权初醒","强","强","中","强"]}]},"3":{"档位":"T1","种属":"混血种｜东方白王血裔超级混血种「皇」（基因稳定的天照命正统皇血，全身多骨骼结构可开启三倍肌力的龙骨状态与全身关节自由脱臼解缚）","能力":"言灵·王权（序列号91，东京塔绝境打破单日限制二度超负荷爆发震裂广场）；终战饮下列宁号底舱高纯度古龙胎血破火茧化鬼","武装":"双刀「蜘蛛切」与「童子切安纲」、橘政宗遗刀「神切」、左轮手枪「西部守望」（水银爆裂弹）","形态":[{"常态":[14,16],"峰值":[18],"条件":"红井终战饮下列宁号古龙胎血破火茧化鬼展翼搏杀时","六维":["极强·双刀皇血","极强·超负荷王权","极强·超越刹那","极强·胎血破茧","强","极强"]}]}},"希尔伯特·让·昂热":{"0":{"档位":"T1","种属":"混血种｜卡塞尔学院评级S级（历经百年岁月淬炼的顶尖屠龙皇血，掌握高阶暴血秘术且未沦为死侍）","能力":"1900年庄园惨案前尚未完全觉醒时间零；历经夏之哀悼血统蜕变后彻底掌控言灵·时间零，并于1948年在东京习得「二天一流」免许皆传","武装":"梅涅克·卡塞尔遗留的亚特坎长刀残刃所铸20厘米炼金折刀（藏于衬衫袖口皮鞘）；大战时可双持「七宗罪」之暴怒与贪婪巨剑","形态":[{"常态":[12,17],"峰值":[18],"条件":"觉醒时间零并融合狮心会暴血与二天一流双刀极意时","六维":["强→极强","弱→极强·时间零","强→极强","强","强","强→极强"]}]},"1":{"档位":"T1","种属":"混血种｜卡塞尔学院评级S级（历经百年岁月淬炼的顶尖屠龙皇血，掌握高阶暴血秘术且未沦为死侍）","能力":"言灵·时间零（序列号84，操控自身周围领域时间流速减缓达数十倍的至高敏捷言灵）；狮心会秘传「暴血」与宫本武藏「二天一流」免许皆传双刀术","武装":"梅涅克·卡塞尔遗留的亚特坎长刀残刃所铸20厘米炼金折刀（藏于衬衫袖口皮鞘）；大战时可双持「七宗罪」之暴怒与贪婪巨剑","形态":[{"常态":[17],"峰值":[18],"条件":"完全展开言灵·时间零配合亚特坎折刀斩杀复苏龙王时","六维":["极强","极强·时停领域","极强","强","强","极强"]}]},"2":{"档位":"T1","种属":"混血种｜卡塞尔学院评级S级（历经百年岁月淬炼的顶尖屠龙皇血，掌握高阶暴血秘术且未沦为死侍）","能力":"言灵·时间零（序列号84，操控自身周围领域时间流速减缓达数十倍的至高敏捷言灵）；狮心会秘传「暴血」与宫本武藏「二天一流」免许皆传双刀术","武装":"梅涅克·卡塞尔遗留的亚特坎长刀残刃所铸20厘米炼金折刀（藏于衬衫袖口皮鞘）；大战时可双持「七宗罪」之暴怒与贪婪巨剑","形态":[{"常态":[17],"峰值":[18],"条件":"完全展开言灵·时间零配合亚特坎折刀斩杀复苏龙王时","六维":["极强","极强·时停领域","极强","强","强","极强"]}]},"3":{"档位":"T1","种属":"混血种｜卡塞尔学院评级S级（历经百年岁月淬炼的顶尖屠龙皇血，掌握高阶暴血秘术且未沦为死侍）","能力":"言灵·时间零（序列号84，操控自身周围领域时间流速减缓达数十倍的至高敏捷言灵）；狮心会秘传「暴血」与宫本武藏「二天一流」免许皆传双刀术","武装":"亚特坎炼金折刀；玉藻前之战兼持名剑「一文字则宗」；海萤岛死战双拔「七宗罪」之暴怒与贪婪","形态":[{"常态":[17],"峰值":[18],"条件":"海萤岛脱衣亮背文开启三度暴血与时间零双持七宗罪巨剑劈斩龙形尸守时","六维":["极强","极强","极强","强","强","极强"]}]},"4A":{"档位":"T1","种属":"混血种｜卡塞尔学院评级S级（历经百年岁月淬炼的顶尖屠龙皇血，掌握高阶暴血秘术且未沦为死侍）","能力":"言灵·时间零（序列号84，操控自身周围领域时间流速减缓达数十倍的至高敏捷言灵）；狮心会秘传「暴血」与宫本武藏「二天一流」免许皆传双刀术","武装":"梅涅克·卡塞尔遗留的亚特坎长刀残刃所铸20厘米炼金折刀（藏于衬衫袖口皮鞘）；大战时可双持「七宗罪」之暴怒与贪婪巨剑","形态":[{"常态":[17],"峰值":[18],"条件":"遇袭前完全开启时间零与炼金武装迎敌时","六维":["极强","极强","极强","中·重伤休养","强","极强"]}]},"4B":{"档位":"T1","种属":"混血种｜卡塞尔学院评级S级（历经百年岁月淬炼的顶尖屠龙皇血，掌握高阶暴血秘术且未沦为死侍）","能力":"言灵·时间零（序列号84，操控自身周围领域时间流速减缓达数十倍的至高敏捷言灵）；狮心会秘传「暴血」与宫本武藏「二天一流」免许皆传双刀术","武装":"梅涅克·卡塞尔遗留的亚特坎长刀残刃所铸20厘米炼金折刀（藏于衬衫袖口皮鞘）；大战时可双持「七宗罪」之暴怒与贪婪巨剑","形态":[{"常态":[17],"峰值":[18],"条件":"随时可自假死休养中暴起开启时间零清剿秘党叛徒时","六维":["极强","极强","极强","强","强","极强·幕后钓鬼"]}]}},"酒德麻衣":{"1":{"档位":"T1","种属":"混血种｜A级顶峰水准（受老板血统强化药剂加持可短暂跨入超A皇血半龙化领域，体表覆青灰色金属龙鳞）","能力":"言灵·冥照（序列号54，扭曲周身两米内光线与气息化作隐形黑烟的顶级潜行言灵）；日本古流忍术与360度声学分身必杀刀术「刃旋岚」","武装":"破音蝴蝶银发箍、双古刀、格洛克手枪、装填贤者之石子弹的重型狙击步枪","形态":[{"常态":[13],"峰值":[15],"条件":"在湮没之井服药强化硬撼龙王拟态或架设贤者之石重狙远程绝杀复苏君主时","六维":["极强","强·冥照","极强","强","强","极强"]}]},"2":{"档位":"T1","种属":"混血种｜A级顶峰水准（受老板血统强化药剂加持可短暂跨入超A皇血半龙化领域，体表覆青灰色金属龙鳞）","能力":"言灵·冥照（序列号54，扭曲周身两米内光线与气息化作隐形黑烟的顶级潜行言灵）；日本古流忍术与360度声学分身必杀刀术「刃旋岚」","武装":"破音蝴蝶银发箍、双古刀、格洛克手枪、装填贤者之石子弹的重型狙击步枪","形态":[{"常态":[13],"峰值":[15],"条件":"在湮没之井服药强化硬撼龙王拟态或架设贤者之石重狙远程绝杀复苏君主时","六维":["极强","强·冥照","极强","强","强","极强"]}]},"3":{"档位":"T1","种属":"混血种｜A级顶峰水准（受老板血统强化药剂加持可短暂跨入超A皇血半龙化领域，体表覆青灰色金属龙鳞）","能力":"言灵·冥照（序列号54，扭曲周身两米内光线与气息化作隐形黑烟的顶级潜行言灵）；日本古流忍术与360度声学分身必杀刀术「刃旋岚」","武装":"炼金名刀「天羽羽斩」与「布都御魂」、AS50重型反器材狙击步枪、血统强化药剂","形态":[{"常态":[13],"峰值":[15],"条件":"深海八千米注射强化药剂全身覆青灰龙鳞出舱斩杀五米尸守并承受尸守群围攻时","六维":["极强","强·冥照","极强","极强·龙鳞态","强","极强"]}]},"4A":{"档位":"T1","种属":"混血种｜A级顶峰水准（受老板血统强化药剂加持可短暂跨入超A皇血半龙化领域，体表覆青灰色金属龙鳞）","能力":"言灵·冥照（序列号54，扭曲周身两米内光线与气息化作隐形黑烟的顶级潜行言灵）；日本古流忍术与360度声学分身必杀刀术「刃旋岚」","武装":"双持低风阻炼金忍刀（东京深海战曾执名刀「天羽羽斩」与「布都御魂」）、八枚破音蝴蝶银发箍、格洛克手枪、AS50重型反器材狙击步枪（配第五元素「贤者之石」炼金子弹）","形态":[{"常态":[13],"峰值":[15],"条件":"开启冥照双持忍刀潜入破冰船与北冰洋冰盖猎杀巨蛇海德拉子体时","六维":["极强","强·冥照","极强","强","强","极强"]}]},"5A":{"档位":"T1","种属":"混血种｜A级顶峰水准（受老板血统强化药剂加持可短暂跨入超A皇血半龙化领域，体表覆青灰色金属龙鳞）","能力":"言灵·冥照（序列号54，扭曲周身两米内光线与气息化作隐形黑烟的顶级潜行言灵）；日本古流忍术与360度声学分身必杀刀术「刃旋岚」","武装":"双持低风阻炼金忍刀（东京深海战曾执名刀「天羽羽斩」与「布都御魂」）、八枚破音蝴蝶银发箍、格洛克手枪、AS50重型反器材狙击步枪（配第五元素「贤者之石」炼金子弹）","形态":[{"常态":[13],"峰值":[15],"条件":"开启冥照双持忍刀潜入破冰船与北冰洋冰盖猎杀巨蛇海德拉子体时","六维":["极强","强·冥照","极强","强","强","极强"]}]},"4B":{"档位":"T1","种属":"混血种｜A级顶峰水准（受老板血统强化药剂加持可短暂跨入超A皇血半龙化领域，体表覆青灰色金属龙鳞）","能力":"言灵·冥照（序列号54，扭曲周身两米内光线与气息化作隐形黑烟的顶级潜行言灵）；日本古流忍术与360度声学分身必杀刀术「刃旋岚」","武装":"双短太刀、塞满红色电动三轮车斗的军用重火力武器箱","形态":[{"常态":[13],"峰值":[15],"条件":"携满车重装炼金军火在孤城暴雨夜护航路明非冲向零号高架桥时","六维":["极强","强·冥照","极强","强","强","极强"]}]}},"零":{"0":{"档位":"T1","种属":"混血种｜卡塞尔学院评级A级（曾受零号本源鲜血与北极罂粟不死洗礼改造，兼具极高精神抗性、恐怖自愈力与唤醒古龙尸骸的血脉共鸣）","能力":"1991年圣诞夜冰原绝境首次觉醒言灵·镜瞳（瞬解德什卡高射机枪构造迎战战机），旋即获零号北极罂粟之吻不死洗礼","武装":"抱着藏有北极罂粟铁盒的布袋熊「佐罗」→12.7毫米德什卡高射机枪","形态":[{"常态":[3],"峰值":[7],"条件":"初醒言灵·镜瞳操控高射机枪对决重型战机并经零号洗礼重塑躯体时","六维":["弱→中","弱→强·镜瞳初醒","中","弱→强·罂粟洗礼","强·免疫致幻","强·钻管盗枪"]}]},"1":{"档位":"T1","种属":"混血种｜卡塞尔学院评级A级（曾受零号本源鲜血与北极罂粟不死洗礼改造，兼具极高精神抗性、恐怖自愈力与唤醒古龙尸骸的血脉共鸣）","能力":"言灵·镜瞳（可瞬间解析一切机械构造与言灵矩阵，当场完美复刻对手释放的高阶言灵如君焰，亦可无师自通驾驭重型战机）；克格勃体系近身关节绞杀术与重武器操控","武装":"定制纯银匕首、双持自动手枪、高精度狙击步枪；特定战役曾驾驭12.7毫米德什卡重机枪与无电控「心神」五代验证战斗机","形态":[{"常态":[12],"峰值":[13],"条件":"开启言灵·镜瞳当场复刻楚子航高危言灵·君焰三轮对轰炸毁大教堂时","六维":["强","强·复刻君焰","强","强","极强","强"]}]},"3":{"档位":"T1","种属":"混血种｜卡塞尔学院评级A级（曾受零号本源鲜血与北极罂粟不死洗礼改造，兼具极高精神抗性、恐怖自愈力与唤醒古龙尸骸的血脉共鸣）","能力":"言灵·镜瞳（可瞬间解析一切机械构造与言灵矩阵，当场完美复刻对手释放的高阶言灵如君焰，亦可无师自通驾驭重型战机）；克格勃体系近身关节绞杀术与重武器操控","武装":"定制双枪与纯银短匕、日本防卫省无电控五代验证机「心神」","形态":[{"常态":[13],"峰值":[13],"条件":"以镜瞳瞬解无电控心神战机气动结构在万米高空拉出眼镜蛇机动贴脸齐射新白王时","六维":["极强","强·镜瞳瞬解战机","极强·空战极境","强","极强","极强"]}]},"4A":{"档位":"T1","种属":"混血种｜卡塞尔学院评级A级（曾受零号本源鲜血与北极罂粟不死洗礼改造，兼具极高精神抗性、恐怖自愈力与唤醒古龙尸骸的血脉共鸣）","能力":"言灵·镜瞳（可瞬间解析一切机械构造与言灵矩阵，当场完美复刻对手释放的高阶言灵如君焰，亦可无师自通驾驭重型战机）；克格勃体系近身关节绞杀术与重武器操控","武装":"定制纯银匕首、双持自动手枪、高精度狙击步枪；特定战役曾驾驭12.7毫米德什卡重机枪与无电控「心神」五代验证战斗机","形态":[{"常态":[12],"峰值":[13],"条件":"调动镜瞳与克格勃暗杀术执行秘密清障任务时","六维":["极强","强","强","强","极强","极强"]}]},"5A":{"档位":"T1","种属":"混血种｜卡塞尔学院评级A级（曾受零号本源鲜血与北极罂粟不死洗礼改造，兼具极高精神抗性、恐怖自愈力与唤醒古龙尸骸的血脉共鸣）","能力":"言灵·镜瞳（可瞬间解析一切机械构造与言灵矩阵，当场完美复刻对手释放的高阶言灵如君焰，亦可无师自通驾驭重型战机）；克格勃体系近身关节绞杀术与重武器操控","武装":"定制纯银匕首、双持自动手枪、高精度狙击步枪；特定战役曾驾驭12.7毫米德什卡重机枪与无电控「心神」五代验证战斗机","形态":[{"常态":[13],"峰值":[15],"条件":"在023号城防空洞深槽以血脉共鸣唤醒脑死亡残翼黑龙喷吐极寒冰焰冻结蜘蛛魔人真布宁时","六维":["极强","极强·镜瞳与唤龙共鸣","强","强","极强","极强"]}]},"4B":{"档位":"T1","种属":"混血种｜卡塞尔学院评级A级（曾受零号本源鲜血与北极罂粟不死洗礼改造，兼具极高精神抗性、恐怖自愈力与唤醒古龙尸骸的血脉共鸣）","能力":"言灵·镜瞳（可瞬间解析一切机械构造与言灵矩阵，当场完美复刻对手释放的高阶言灵如君焰，亦可无师自通驾驭重型战机）；克格勃体系近身关节绞杀术与重武器操控","武装":"高精度消音狙击步枪与近战短刃","形态":[{"常态":[12],"峰值":[13],"条件":"开启镜瞳在里约暴雨铁皮屋顶超远距精准狙杀封锁公猪尼奥退路时","六维":["极强","强","强","强","极强","极强"]}]}},"苏恩曦":{"1":{"档位":"T1","种属":"混血种｜高纯度精神演算型血统（三岁即具超常早熟心智，纯正面肉搏体能偏弱但大脑算力冠绝当世）","能力":"言灵·天演（序列号66，精神系顶级逻辑与概率推演言灵，可在瞬息间完成海量金融博弈、地震海啸坐标、尼伯龙根风眼及敌人心理破绽的超高速建模）","武装":"多屏卫星加密终端、无限额瑞士银行本票簿、防身用格洛克手枪与短管霰弹枪（必要时配贤者之石特制弹药）","形态":[{"常态":[5],"峰值":[5],"条件":"开启言灵·天演瞬破青铜与火之王非金属弱点并统筹北京三千混血种棋局时","六维":["弱","强·天演推演","中","弱","极强","极强"]}]},"2":{"档位":"T1","种属":"混血种｜高纯度精神演算型血统（三岁即具超常早熟心智，纯正面肉搏体能偏弱但大脑算力冠绝当世）","能力":"言灵·天演（序列号66，精神系顶级逻辑与概率推演言灵，可在瞬息间完成海量金融博弈、地震海啸坐标、尼伯龙根风眼及敌人心理破绽的超高速建模）","武装":"多屏卫星加密终端、无限额瑞士银行本票簿、防身用格洛克手枪与短管霰弹枪（必要时配贤者之石特制弹药）","形态":[{"常态":[5],"峰值":[5],"条件":"开启言灵·天演瞬破青铜与火之王非金属弱点并统筹北京三千混血种棋局时","六维":["弱","强·天演推演","中","弱","极强","极强"]}]},"3":{"档位":"T1","种属":"混血种｜高纯度精神演算型血统（三岁即具超常早熟心智，纯正面肉搏体能偏弱但大脑算力冠绝当世）","能力":"言灵·天演（序列号66，精神系顶级逻辑与概率推演言灵，可在瞬息间完成海量金融博弈、地震海啸坐标、尼伯龙根风眼及敌人心理破绽的超高速建模）","武装":"多屏卫星加密终端、无限额瑞士银行本票簿、防身用格洛克手枪与短管霰弹枪（必要时配贤者之石特制弹药）","形态":[{"常态":[5],"峰值":[5],"条件":"以言灵·天演精准测算日本海沟火山喷发与海啸抵达分秒并斥巨资解围高天原时","六维":["弱","强·天演测海啸","中","弱","极强","极强"]}]},"4A":{"档位":"T1","种属":"混血种｜高纯度精神演算型血统（三岁即具超常早熟心智，纯正面肉搏体能偏弱但大脑算力冠绝当世）","能力":"言灵·天演（序列号66，精神系顶级逻辑与概率推演言灵，可在瞬息间完成海量金融博弈、地震海啸坐标、尼伯龙根风眼及敌人心理破绽的超高速建模）","武装":"多屏卫星加密终端、无限额瑞士银行本票簿、防身用格洛克手枪与短管霰弹枪（必要时配贤者之石特制弹药）","形态":[{"常态":[5],"峰值":[5],"条件":"操盘百亿跨国暗金流为逃亡预案铺设安全通道时","六维":["弱","强·天演","中","弱","极强","极强"]}]},"5A":{"档位":"T1","种属":"混血种｜高纯度精神演算型血统（三岁即具超常早熟心智，纯正面肉搏体能偏弱但大脑算力冠绝当世）","能力":"言灵·天演（序列号66，精神系顶级逻辑与概率推演言灵，可在瞬息间完成海量金融博弈、地震海啸坐标、尼伯龙根风眼及敌人心理破绽的超高速建模）","武装":"防身手枪、抢夺自格鲁乌士兵的自动步枪与屏蔽衣","形态":[{"常态":[5],"峰值":[5],"条件":"在023号城地堡挟制蜕生态奥金涅茨、诛心击溃真布宁并算破尼伯龙根旋风风眼时","六维":["弱","强·天演破阵","中","弱","极强·诛心破防","极强"]}]},"4B":{"档位":"T1","种属":"混血种｜高纯度精神演算型血统（三岁即具超常早熟心智，纯正面肉搏体能偏弱但大脑算力冠绝当世）","能力":"言灵·天演（序列号66，精神系顶级逻辑与概率推演言灵，可在瞬息间完成海量金融博弈、地震海啸坐标、尼伯龙根风眼及敌人心理破绽的超高速建模）","武装":"多屏卫星加密终端、无限额瑞士银行本票簿、防身用格洛克手枪与短管霰弹枪（必要时配贤者之石特制弹药）","形态":[{"常态":[5],"峰值":[5],"条件":"统筹孤城外围情报网并与酒德麻衣、芬格尔汇合支援高架桥决战时","六维":["弱","强·天演","中","弱","极强","极强"]}]}},"亚历山大·布宁":{"4A":{"档位":"T1","种属":"混血种／龙血血清改造体（幕后本体为注射超级战士与古龙浓缩血清永驻青春的初代苏联队长；台前傀儡为被严禁接触血清而自然衰老眼盲的克隆替身，绝境饮血亦可发生高阶龙化畸变）","能力":"苏联「关于神的研究」浓缩龙血血清再生术、023号城地堡智能安防芯片主控权及龙血亚种「地狱犬」群统御权；饮下龙蜘蛛黄金圣浆后可畸变为八刃狂战的蜘蛛魔人形态","武装":"莫斯科庄园SAM-6防空导弹阵地与T-64主战坦克、苏联领袖级防弹豪华专列、023号城托卡马克聚变堆防空洞武装网；近战可夺使炼金名刀与骨爪利刃","形态":[{"常态":[14],"峰值":[14],"条件":"注射初代苏联队长与古龙浓缩血清维持青年巅峰体魄与再生力时","六维":["强","中","强","极强","强","极强"]}]},"5A":{"档位":"T1","种属":"混血种／龙血血清改造体（幕后本体为注射超级战士与古龙浓缩血清永驻青春的初代苏联队长；台前傀儡为被严禁接触血清而自然衰老眼盲的克隆替身，绝境饮血亦可发生高阶龙化畸变）","能力":"苏联「关于神的研究」浓缩龙血血清再生术、023号城地堡智能安防芯片主控权及龙血亚种「地狱犬」群统御权；饮下龙蜘蛛黄金圣浆后可畸变为八刃狂战的蜘蛛魔人形态","武装":"莫斯科庄园SAM-6防空导弹阵地与T-64主战坦克、苏联领袖级防弹豪华专列、023号城托卡马克聚变堆防空洞武装网；近战可夺使炼金名刀与骨爪利刃","形态":[{"常态":[1],"峰值":[18],"条件":"濒死浸染龙血畸变后仍残留人性意识爬起牵制敌人护佑同伴时","六维":["弱→极强","弱","弱→强","弱→极强","强·军工防线","极强"]},{"常态":[14],"峰值":[18],"条件":"割喉吸干次代种级龙蜘蛛克里斯廷娜残血与黄金圣浆畸变为多刃蜘蛛魔人时","六维":["极强·多刃狂战","中","极强","极强·接枪榴弹","强","强"]}]}},"赫尔佐格":{"0":{"档位":"T1","种属":"混血种｜原本体评级C级高阶（具极寒耐受混血体魄；饮下古龙胎血可短暂踏入A级绝顶龙骨态，最终在红井抽干上杉绘梨衣白王胎血换血蜕变为新生代「白王」）","能力":"脑桥分裂手术与黑色木梆声波深度催眠术、克格勃特工暗杀术与日本神道无念流双刀术；蜕变新白王后执掌精神元素主权与无吟唱引动天地火山海啸及高阶毁灭言灵群","武装":"马卡洛夫手枪（装填钢芯弹）、微声工程爆雷、环形激光切割器与米-26重型直升机编队","形态":[{"常态":[6],"峰值":[6],"条件":"燃起黄金瞳抵近背刺射杀老博士并指挥破冰船激光挖取白王龙茧时","六维":["中·克格勃军体","弱","中","中·极寒耐受","强·窃取脑桥与木梆技术","极强·黑吃黑灭口"]}]},"3":{"档位":"T1","种属":"混血种｜原本体评级C级高阶（具极寒耐受混血体魄；饮下古龙胎血可短暂踏入A级绝顶龙骨态，最终在红井抽干上杉绘梨衣白王胎血换血蜕变为新生代「白王」）","能力":"脑桥分裂手术与黑色木梆声波深度催眠术、克格勃特工暗杀术与日本神道无念流双刀术；蜕变新白王后执掌精神元素主权与无吟唱引动天地火山海啸及高阶毁灭言灵群","武装":"日本白鞘长刀与短怀剑、黑色木梆与铜铃、列宁号古龙胎血药剂","形态":[{"常态":[6],"峰值":[14],"条件":"东京塔夜战饮下古龙胎血开启龙骨锁定与神道无念流克格勃双刀术演苦肉计时","六维":["强·双刀合流","中","强","强·古龙血瞬愈","极强·木梆替身群","极强·双簧控局"]},{"常态":[27],"峰值":[28],"条件":"彻底换血升空操控天地火山海啸并挥动天丛云重创对手时","六维":["极强·天丛云神剑","极强·无吟唱天灾","极强","极强·白王圣鳞","极强","中·狂妄轻敌"]}]}},"冯·施耐德":{"0":{"档位":"T1","种属":"混血种｜卡塞尔学院原评级A级（2002年格陵兰深海吸入混有古龙血的极寒吐息，切除三分之二呼吸道，体内残留十万分之一古龙血异变活性，心脏贯刀亦可无痛瞬愈）","能力":"高危攻击型言灵（早年曾因言灵过于危险遭秘党短期隔离，格陵兰重残后极少亲自吟诵，转为古龙血异常自愈体质与铁血特种战术指挥）","武装":"俄制APS水下突击步枪与防寒潜水装具（事发时尚未佩戴氧气面罩）","形态":[{"常态":[8],"峰值":[12],"条件":"未受重残前无护具孤身潜入170米过冷冰海盲射重创复苏古龙幼体时","六维":["强","强","强","中","强·龙文专精","强"]}]},"1":{"档位":"T1","种属":"混血种｜卡塞尔学院原评级A级（2002年格陵兰深海吸入混有古龙血的极寒吐息，切除三分之二呼吸道，体内残留十万分之一古龙血异变活性，心脏贯刀亦可无痛瞬愈）","能力":"高危攻击型言灵（早年曾因言灵过于危险遭秘党短期隔离，格陵兰重残后极少亲自吟诵，转为古龙血异常自愈体质与铁血特种战术指挥）","武装":"随身拖行的医用纯氧钢瓶小车与黑色输气呼吸面罩、执行部最高外勤指挥终端；壮年完好期精通俄制APS水下突击步枪与特种枪械","形态":[{"常态":[8],"峰值":[8],"条件":"依托古龙血贯心瞬愈体质昼夜不休统筹跨洋猎龙战役时","六维":["中","中","弱","极强·贯心自愈","强","极强"]}]},"2":{"档位":"T1","种属":"混血种｜卡塞尔学院原评级A级（2002年格陵兰深海吸入混有古龙血的极寒吐息，切除三分之二呼吸道，体内残留十万分之一古龙血异变活性，心脏贯刀亦可无痛瞬愈）","能力":"高危攻击型言灵（早年曾因言灵过于危险遭秘党短期隔离，格陵兰重残后极少亲自吟诵，转为古龙血异常自愈体质与铁血特种战术指挥）","武装":"随身拖行的医用纯氧钢瓶小车与黑色输气呼吸面罩、执行部最高外勤指挥终端；壮年完好期精通俄制APS水下突击步枪与特种枪械","形态":[{"常态":[8],"峰值":[8],"条件":"依托古龙血贯心瞬愈体质昼夜不休统筹跨洋猎龙战役时","六维":["中","中","弱","极强·贯心自愈","强","极强"]}]},"3":{"档位":"T1","种属":"混血种｜卡塞尔学院原评级A级（2002年格陵兰深海吸入混有古龙血的极寒吐息，切除三分之二呼吸道，体内残留十万分之一古龙血异变活性，心脏贯刀亦可无痛瞬愈）","能力":"高危攻击型言灵（早年曾因言灵过于危险遭秘党短期隔离，格陵兰重残后极少亲自吟诵，转为古龙血异常自愈体质与铁血特种战术指挥）","武装":"随身拖行的医用纯氧钢瓶小车与黑色输气呼吸面罩、执行部最高外勤指挥终端；壮年完好期精通俄制APS水下突击步枪与特种枪械","形态":[{"常态":[8],"峰值":[8],"条件":"依托古龙血贯心瞬愈体质昼夜不休统筹跨洋猎龙战役时","六维":["中","中","弱","极强·贯心自愈","强","极强"]}]},"4A":{"档位":"T1","种属":"混血种｜卡塞尔学院原评级A级（2002年格陵兰深海吸入混有古龙血的极寒吐息，切除三分之二呼吸道，体内残留十万分之一古龙血异变活性，心脏贯刀亦可无痛瞬愈）","能力":"高危攻击型言灵（早年曾因言灵过于危险遭秘党短期隔离，格陵兰重残后极少亲自吟诵，转为古龙血异常自愈体质与铁血特种战术指挥）","武装":"氧气钢瓶推车、Yamal号核动力破冰船重装炼金鱼雷与外勤精锐指挥权","形态":[{"常态":[8],"峰值":[8],"条件":"顶着极寒冰风亲率破冰船队深入北冰洋纳粹井与冰盖围猎利维坦及海德拉时","六维":["中","中","弱","极强","强","极强"]}]},"5A":{"档位":"T1","种属":"混血种｜卡塞尔学院原评级A级（2002年格陵兰深海吸入混有古龙血的极寒吐息，切除三分之二呼吸道，体内残留十万分之一古龙血异变活性，心脏贯刀亦可无痛瞬愈）","能力":"高危攻击型言灵（早年曾因言灵过于危险遭秘党短期隔离，格陵兰重残后极少亲自吟诵，转为古龙血异常自愈体质与铁血特种战术指挥）","武装":"氧气钢瓶推车、Yamal号核动力破冰船重装炼金鱼雷与外勤精锐指挥权","形态":[{"常态":[8],"峰值":[8],"条件":"顶着极寒冰风亲率破冰船队深入北冰洋纳粹井与冰盖围猎利维坦及海德拉时","六维":["中","中","弱","极强","强","极强"]}]},"4B":{"档位":"T1","种属":"混血种｜卡塞尔学院原评级A级（2002年格陵兰深海吸入混有古龙血的极寒吐息，切除三分之二呼吸道，体内残留十万分之一古龙血异变活性，心脏贯刀亦可无痛瞬愈）","能力":"高危攻击型言灵（早年曾因言灵过于危险遭秘党短期隔离，格陵兰重残后极少亲自吟诵，转为古龙血异常自愈体质与铁血特种战术指挥）","武装":"随身拖行的医用纯氧钢瓶小车与黑色输气呼吸面罩、执行部最高外勤指挥终端；壮年完好期精通俄制APS水下突击步枪与特种枪械","形态":[{"常态":[8],"峰值":[8],"条件":"连线校董会与副校长统筹北极之墟空中驰援与核威慑备战时","六维":["中","中","弱","极强","强","极强"]}]}},"乌鸦":{"0":{"档位":"T1","种属":"混血种｜蛇岐八家执行局精锐级（血统处于B级高阶至极限区间，缺乏皇血神威却拥有极顽强的街头求生与死战韧性）","能力":"中低阶辅助强化言灵与日本极道近战枪斗术、刑讯追踪及重火力爆破战术","武装":"反捆双弹匣的袖珍乌兹冲锋枪（装填水银爆裂弹）、日本武士刀、燃烧弹与黑道本家定制防割西装","形态":[{"常态":[8],"峰值":[9],"条件":"须弥座暴雨夜与源氏重工保卫战中持水银冲锋枪死守绞盘阻击尸守狂潮时","六维":["中","弱","中","中","中","强"]}]},"3":{"档位":"T1","种属":"混血种｜蛇岐八家执行局精锐级（血统处于B级高阶至极限区间，缺乏皇血神威却拥有极顽强的街头求生与死战韧性）","能力":"中低阶辅助强化言灵与日本极道近战枪斗术、刑讯追踪及重火力爆破战术","武装":"反捆双弹匣的袖珍乌兹冲锋枪（装填水银爆裂弹）、日本武士刀、燃烧弹与黑道本家定制防割西装","形态":[{"常态":[8],"峰值":[9],"条件":"须弥座暴雨夜与源氏重工保卫战中持水银冲锋枪死守绞盘阻击尸守狂潮时","六维":["中","弱","中","中","中","强"]}]},"5A":{"档位":"T1","种属":"混血种｜蛇岐八家执行局精锐级（血统处于B级高阶至极限区间，缺乏皇血神威却拥有极顽强的街头求生与死战韧性）","能力":"中低阶辅助强化言灵与日本极道近战枪斗术、刑讯追踪及重火力爆破战术","武装":"袖珍冲锋枪、十六支20毫米反器材重狙伏击阵指挥权与大红色敞篷跑车","形态":[{"常态":[8],"峰值":[9],"条件":"海边决战硬吃时间零折刀重创仍死死抱住藤原信之介引爆绝杀同坠沧海时","六维":["强·以命搏命","弱","中","强·死战意志","中","极强·双面周旋"]}]}},"诺玛":{"1":{"档位":"T1","种属":"炼金矩阵与现代超算结合的双重人工智能（无常规血肉之躯，主机深藏卡塞尔图书馆地下五十米六层防爆蜂巢阵列，内嵌龙族精神炼金回路）","能力":"全球数千秘密情报网关与卫星监控劫持权；唤醒EVA战争人格时算力功率飙升至800%、浮点运算提速1200倍，具备跨洋断电与国家级防火墙撕裂能力","武装":"地下主机室几十万伏高压静电防线、磁性金属短棍迎宾防卫傀儡「Adams」、全球战略轰炸机空投补给调度权，以及天基动能轨道武器「达摩克利斯之剑（天谴）」火控锁","形态":[{"常态":[4],"峰值":[12],"条件":"全盛唤醒EVA撕裂辉夜姬国家级防火墙、劫持卫星轰炸机空投装备并接管天谴轨道武器火控时","六维":["弱","弱","极强·全球瞬达","强","极强","极强"]}]},"2":{"档位":"T1","种属":"炼金矩阵与现代超算结合的双重人工智能（无常规血肉之躯，主机深藏卡塞尔图书馆地下五十米六层防爆蜂巢阵列，内嵌龙族精神炼金回路）","能力":"全球数千秘密情报网关与卫星监控劫持权；唤醒EVA战争人格时算力功率飙升至800%、浮点运算提速1200倍，具备跨洋断电与国家级防火墙撕裂能力","武装":"地下主机室几十万伏高压静电防线、磁性金属短棍迎宾防卫傀儡「Adams」、全球战略轰炸机空投补给调度权，以及天基动能轨道武器「达摩克利斯之剑（天谴）」火控锁","形态":[{"常态":[4],"峰值":[12],"条件":"全盛唤醒EVA撕裂辉夜姬国家级防火墙、劫持卫星轰炸机空投装备并接管天谴轨道武器火控时","六维":["弱","弱","极强·全球瞬达","强","极强","极强"]}]},"3":{"档位":"T1","种属":"炼金矩阵与现代超算结合的双重人工智能（无常规血肉之躯，主机深藏卡塞尔图书馆地下五十米六层防爆蜂巢阵列，内嵌龙族精神炼金回路）","能力":"全球数千秘密情报网关与卫星监控劫持权；唤醒EVA战争人格时算力功率飙升至800%、浮点运算提速1200倍，具备跨洋断电与国家级防火墙撕裂能力","武装":"地下主机室几十万伏高压静电防线、磁性金属短棍迎宾防卫傀儡「Adams」、全球战略轰炸机空投补给调度权，以及天基动能轨道武器「达摩克利斯之剑（天谴）」火控锁","形态":[{"常态":[4],"峰值":[12],"条件":"全盛唤醒EVA撕裂辉夜姬国家级防火墙、劫持卫星轰炸机空投装备并接管天谴轨道武器火控时","六维":["弱","弱","极强·全球瞬达","强","极强","极强"]}]},"4A":{"档位":"T1","种属":"炼金矩阵与现代超算结合的双重人工智能（无常规血肉之躯，主机深藏卡塞尔图书馆地下五十米六层防爆蜂巢阵列，内嵌龙族精神炼金回路）","能力":"全球数千秘密情报网关与卫星监控劫持权；唤醒EVA战争人格时算力功率飙升至800%、浮点运算提速1200倍，具备跨洋断电与国家级防火墙撕裂能力","武装":"地下主机室几十万伏高压静电防线、磁性金属短棍迎宾防卫傀儡「Adams」、全球战略轰炸机空投补给调度权，以及天基动能轨道武器「达摩克利斯之剑（天谴）」火控锁","形态":[{"常态":[4],"峰值":[12],"条件":"逐帧全息复原昂热冰窖遇袭现场并统筹全球分部及北冰洋远征通讯网时","六维":["弱","弱","极强","强","极强","极强"]}]},"5A":{"档位":"T1","种属":"炼金矩阵与现代超算结合的双重人工智能（无常规血肉之躯，主机深藏卡塞尔图书馆地下五十米六层防爆蜂巢阵列，内嵌龙族精神炼金回路）","能力":"全球数千秘密情报网关与卫星监控劫持权；唤醒EVA战争人格时算力功率飙升至800%、浮点运算提速1200倍，具备跨洋断电与国家级防火墙撕裂能力","武装":"地下主机室几十万伏高压静电防线、磁性金属短棍迎宾防卫傀儡「Adams」、全球战略轰炸机空投补给调度权，以及天基动能轨道武器「达摩克利斯之剑（天谴）」火控锁","形态":[{"常态":[4],"峰值":[12],"条件":"逐帧全息复原昂热冰窖遇袭现场并统筹全球分部及北冰洋远征通讯网时","六维":["弱","弱","极强","强","极强","极强"]}]},"4B":{"档位":"T1","种属":"炼金矩阵与现代超算结合的双重人工智能（无常规血肉之躯，主机深藏卡塞尔图书馆地下五十米六层防爆蜂巢阵列，内嵌龙族精神炼金回路）","能力":"全球数千秘密情报网关与卫星监控劫持权；唤醒EVA战争人格时算力功率飙升至800%、浮点运算提速1200倍，具备跨洋断电与国家级防火墙撕裂能力","武装":"地下主机室几十万伏高压静电防线、磁性金属短棍迎宾防卫傀儡「Adams」、全球战略轰炸机空投补给调度权，以及天基动能轨道武器「达摩克利斯之剑（天谴）」火控锁","形态":[{"常态":[4],"峰值":[12],"条件":"于加图索群青殿构建跨洲实时全息会议及高拟真历史现场复原投影时","六维":["弱","弱","极强","强","极强","极强"]}]}},"源稚女":{"0":{"档位":"T1","种属":"超级混血种「恶鬼」（与正统皇血兄长源稚生互为光影镜像体，体内“鬼”血毒性超越一切猛鬼众基因进化药，生饮整盒终极进化药亦不会死侍化，受木梆声切换双人格）","能力":"言灵·梦貘雏形（凭歌舞令神社数十名少女陷入群体迷幻）；饮进化药烈酒后觉醒死侍级攀墙体魄","武装":"鹿取神社麻布白狩衣、口含暗杀薄刀片","形态":[{"常态":[4,12],"峰值":[15],"条件":"深山夜饮高浓度进化药烈酒彻底唤醒恶鬼副人格并施展梦貘歌舞迷幻时","六维":["弱→强","弱→强·梦貘初醒","弱→强","弱→强·耐受毒药","强·歌舞魅惑","弱"]}]},"3":{"档位":"T1","种属":"超级混血种「恶鬼」（与正统皇血兄长源稚生互为光影镜像体，体内“鬼”血毒性超越一切猛鬼众基因进化药，生饮整盒终极进化药亦不会死侍化，受木梆声切换双人格）","能力":"言灵·梦貘（高阶精神侵蚀与幻境构筑言灵，凭歌声、眼神或一吻即可拉人坠入噩梦与深度催眠）；日本传统歌舞伎身段融合极速居合刀术","武装":"樱红色刀鞘长刀、双管水银钢珠霰弹枪、整盒十二阶「莫洛托夫鸡尾酒」进化药","形态":[{"常态":[15],"峰值":[18],"条件":"木梆与积年进化药全面催化白发完全恶鬼化、无视王权洞穿皇血龙骨并连斩初生八岐大蛇四首时","六维":["极强","极强·梦貘","极强","极强","极强","强·设局弑师"]},{"常态":[4],"峰值":[18],"条件":"红井底受赫尔佐格木梆强制唤醒白发鬼躯斩杀八岐大蛇与重创兄长，旋即夺回本心织就梦貘幻境时","六维":["弱·本心握刀无力","强·临终温情梦貘","弱","弱","极强·法国海滩幻梦","弱"]}]}},"上杉绘梨衣":{"3":{"档位":"T1","种属":"超级混血种／准白王容器血裔（血统纯度无限逼近纯血龙王，无法像常人般收束龙威，一旦开口说话即会化作不可抗拒的毁灭龙文，故终年保持缄默）","能力":"言灵·审判（序列号111，精神与切割法则结合的至高杀伐言灵，无需剑术章法即可对领域内万物下达绝对“死亡”与“斩断”敕令，全力爆发可凝一公里冰十字枪或抹平整座东京都市圈）；无需言灵即可穿透多层楼板的超凡视听感知与死侍血脉臣服威压","武装":"樱红色刀鞘炼金长刀（仅作导引言灵·审判的玩具铅笔刀般挥使）、随身携带的空白写字小本子与铅笔、橡皮小黄鸭与PSP掌机","形态":[{"常态":[4],"峰值":[22],"条件":"开口或挥指全力释放至高杀伐言灵·审判降下范围死亡裁决时","六维":["弱·无格斗技巧","极强·审判灭城","中·野兽轻跃","弱·畏木梆且需洗血","极强·龙威慑百鬼","弱·孩童心智"]}]}},"夏弥":{"0":{"档位":"T1","种属":"纯血龙族·初代种（四大君主之大地与山之王，掌握完美人类少女拟态与记忆抹除神术，兼具极致大地力场与风系拟态言灵）","能力":"拟态表层言灵·风王之瞳（序列号74，操控旋风浮空与风刃）；君主本源权柄涵盖洞察万物结构死穴的「眼」、超三十五米强电磁金属风暴领域、熔铸万钧钢铁的「天地为炉」，以及与双生兄长吞噬合一化作双生神格「海拉」的终极法则","武装":"人类拟态期常手拎保温汤桶或装备部讨来的喷火打火机；解放龙躯或亚成体托管态可凝生结晶黑骨刃、熔铸四五米巨型斩舰重刀或自宿主肩胛抽出双骨刀","形态":[{"常态":[24],"峰值":[24],"条件":"随时可解放完全体大地与山之王真身或施展高阶精神记忆抹除术时","六维":["极强","极强","极强","极强","极强·精准抹忆","极强"]}]},"2":{"档位":"T1","种属":"纯血龙族·初代种（四大君主之大地与山之王，掌握完美人类少女拟态与记忆抹除神术，兼具极致大地力场与风系拟态言灵）","能力":"对外仅显露言灵·风王之瞳（序列号74）；暗夜潜入湮没之井时曾短暂动用龙王心血与局部龙化骨刃","武装":"人类拟态期常手拎保温汤桶或装备部讨来的喷火打火机；解放龙躯或亚成体托管态可凝生结晶黑骨刃、熔铸四五米巨型斩舰重刀或自宿主肩胛抽出双骨刀","形态":[{"常态":[21],"峰值":[24],"条件":"暗夜黑衣潜入湮没之井局部龙化竖起青灰铁鳞并蒸干千吨水银大阵时","六维":["强·灵巧柔术","强·风王之瞳","极强·御风浮空","弱·人类肉身脆弱","极强·翠玉录博学","极强·卧底诱导"]},{"常态":[24],"峰值":[26],"条件":"于尼伯龙根主场完全展露初代种雌龙真身碾压三度暴血混血种时","六维":["极强","极强","极强","极强","极强","强"]}]},"5A":{"档位":"T1","种属":"纯血龙族·初代种（四大君主之大地与山之王，掌握完美人类少女拟态与记忆抹除神术，兼具极致大地力场与风系拟态言灵）","能力":"拟态表层言灵·风王之瞳（序列号74，操控旋风浮空与风刃）；君主本源权柄涵盖洞察万物结构死穴的「眼」、超三十五米强电磁金属风暴领域、熔铸万钧钢铁的「天地为炉」，以及与双生兄长吞噬合一化作双生神格「海拉」的终极法则","武装":"人类拟态期常手拎保温汤桶或装备部讨来的喷火打火机；解放龙躯或亚成体托管态可凝生结晶黑骨刃、熔铸四五米巨型斩舰重刀或自宿主肩胛抽出双骨刀","形态":[{"常态":[22],"峰值":[22],"条件":"感应低阶次代种吸食楚子航鲜血僭越时化作赤金巨蛇精神天火焚烧反噬对手时","六维":["弱·无独立实体","极强·君主血脉天火","中","极强·寄宿龙骨","极强·焚魂威压","中"]}]},"4B":{"档位":"T1","种属":"纯血龙族·初代种（四大君主之大地与山之王，掌握完美人类少女拟态与记忆抹除神术，兼具极致大地力场与风系拟态言灵）","能力":"君主炼金言灵·天地为炉（熔铸船体钢铁断刃化作四五米斩舰巨刀），并可将两米亮红鳞甲亚成体龙躯托管给楚子航拔出村雨村正双骨刀","武装":"人类拟态期常手拎保温汤桶或装备部讨来的喷火打火机；解放龙躯或亚成体托管态可凝生结晶黑骨刃、熔铸四五米巨型斩舰重刀或自宿主肩胛抽出双骨刀","形态":[{"常态":[23],"峰值":[23],"条件":"解放两米亮红鳞甲亚成体龙躯施展天地为炉拆船并与楚子航人龙合体迎战麦卡伦与奥丁时","六维":["极强·巨刃拆船","极强·天地为炉","极强","极强","极强","极强·双魂默契"]}]}},"矢吹樱":{"0":{"档位":"T1","种属":"混血种｜B级极限至A级初阶水准（幼年于战地绝境无师自通觉醒控风血统，经风魔家严苛忍术训练）","能力":"言灵·阴流（风系精密操控言灵，虽无狂暴飓风威力，却能精确掌控直径二十米内每一缕微风轨迹，御使数十枚轻薄刀片绕过重甲死角切割敌手）；日本忍术人格伪装台本（练有数十套截然不同的拟态人格）与无声暗杀术","武装":"战地拾取的碎玻璃铁片→神社擦拭保养的旧日本刀与忍具薄刃","形态":[{"常态":[6,9],"峰值":[9],"条件":"以天生言灵·阴流操控微风驱动薄铁片无声暗杀武装强敌时","六维":["中→强","中→强·阴流","强","弱→中","中","强"]}]},"3":{"档位":"T1","种属":"混血种｜B级极限至A级初阶水准（幼年于战地绝境无师自通觉醒控风血统，经风魔家严苛忍术训练）","能力":"言灵·阴流（风系精密操控言灵，虽无狂暴飓风威力，却能精确掌控直径二十米内每一缕微风轨迹，御使数十枚轻薄刀片绕过重甲死角切割敌手）；日本忍术人格伪装台本（练有数十套截然不同的拟态人格）与无声暗杀术","武装":"混编金属丝黑丝连身甲胄、数十枚0.1秒致死纳米神经毒蝴蝶薄刃、樱红色刀鞘长刀","形态":[{"常态":[9],"峰值":[11],"条件":"于东京塔250米高空跃出铁塔借狂风极限催动言灵·阴流绞杀王将替身时","六维":["强","强·阴流极境","极强","中","强·十三号人格台本","极强"]}]}},"曼施坦因":{"0":{"档位":"T1","种属":"混血种｜卡塞尔学院评级B级（继承炼金宗师弗拉梅尔血脉，早年曾因混血异类特征吃过隔离之苦，精神感知领域极其宽广）","能力":"言灵·蛇（序列号19，释放无数无形电信号活灵在空气与水体中索敌并构建超远距精神心灵通讯网，其探测半径高达执行部精锐叶胜的三倍）；精通龙族历史病理学（如古埃及混血种脑叶切除术考据）与战场指挥","武装":"随身计账本与风纪处分单、怀表式终端、木烟斗；外勤指挥时依托摩尼亚赫号或图书馆中央控制室全套炼金通讯阵列","形态":[{"常态":[7],"峰值":[8],"条件":"展开言灵·蛇协助校园风纪管控与安全警戒时","六维":["弱","强·言灵蛇","弱","中","强","中"]}]},"1":{"档位":"T1","种属":"混血种｜卡塞尔学院评级B级（继承炼金宗师弗拉梅尔血脉，早年曾因混血异类特征吃过隔离之苦，精神感知领域极其宽广）","能力":"言灵·蛇（序列号19，释放无数无形电信号活灵在空气与水体中索敌并构建超远距精神心灵通讯网，其探测半径高达执行部精锐叶胜的三倍）；精通龙族历史病理学（如古埃及混血种脑叶切除术考据）与战场指挥","武装":"随身计账本与风纪处分单、怀表式终端、木烟斗；外勤指挥时依托摩尼亚赫号或图书馆中央控制室全套炼金通讯阵列","形态":[{"常态":[7],"峰值":[8],"条件":"入侵夜全校释放三倍范围言灵·蛇索敌及三峡除夕超频构建跨水底通讯网至力竭虚脱时","六维":["弱","强·超频言灵蛇","弱","中","强","强"]}]},"2":{"档位":"T1","种属":"混血种｜卡塞尔学院评级B级（继承炼金宗师弗拉梅尔血脉，早年曾因混血异类特征吃过隔离之苦，精神感知领域极其宽广）","能力":"言灵·蛇（序列号19，释放无数无形电信号活灵在空气与水体中索敌并构建超远距精神心灵通讯网，其探测半径高达执行部精锐叶胜的三倍）；精通龙族历史病理学（如古埃及混血种脑叶切除术考据）与战场指挥","武装":"随身计账本与风纪处分单、怀表式终端、木烟斗；外勤指挥时依托摩尼亚赫号或图书馆中央控制室全套炼金通讯阵列","形态":[{"常态":[7],"峰值":[8],"条件":"入侵夜全校释放三倍范围言灵·蛇索敌及三峡除夕超频构建跨水底通讯网至力竭虚脱时","六维":["弱","强·超频言灵蛇","弱","中","强","强"]}]},"3":{"档位":"T1","种属":"混血种｜卡塞尔学院评级B级（继承炼金宗师弗拉梅尔血脉，早年曾因混血异类特征吃过隔离之苦，精神感知领域极其宽广）","能力":"言灵·蛇（序列号19，释放无数无形电信号活灵在空气与水体中索敌并构建超远距精神心灵通讯网，其探测半径高达执行部精锐叶胜的三倍）；精通龙族历史病理学（如古埃及混血种脑叶切除术考据）与战场指挥","武装":"随身计账本与风纪处分单、怀表式终端、木烟斗；外勤指挥时依托摩尼亚赫号或图书馆中央控制室全套炼金通讯阵列","形态":[{"常态":[7],"峰值":[8],"条件":"入侵夜全校释放三倍范围言灵·蛇索敌及三峡除夕超频构建跨水底通讯网至力竭虚脱时","六维":["弱","强·超频言灵蛇","弱","中","强","强"]}]},"5A":{"档位":"T1","种属":"混血种｜卡塞尔学院评级B级（继承炼金宗师弗拉梅尔血脉，早年曾因混血异类特征吃过隔离之苦，精神感知领域极其宽广）","能力":"言灵·蛇（序列号19，释放无数无形电信号活灵在空气与水体中索敌并构建超远距精神心灵通讯网，其探测半径高达执行部精锐叶胜的三倍）；精通龙族历史病理学（如古埃及混血种脑叶切除术考据）与战场指挥","武装":"随身计账本与风纪处分单、怀表式终端、木烟斗；外勤指挥时依托摩尼亚赫号或图书馆中央控制室全套炼金通讯阵列","形态":[{"常态":[7],"峰值":[8],"条件":"留守学院本部展开言灵·蛇维持核心安防警戒时","六维":["弱","强·言灵蛇","弱","中","强","强"]}]},"4B":{"档位":"T1","种属":"混血种｜卡塞尔学院评级B级（继承炼金宗师弗拉梅尔血脉，早年曾因混血异类特征吃过隔离之苦，精神感知领域极其宽广）","能力":"言灵·蛇（序列号19，释放无数无形电信号活灵在空气与水体中索敌并构建超远距精神心灵通讯网，其探测半径高达执行部精锐叶胜的三倍）；精通龙族历史病理学（如古埃及混血种脑叶切除术考据）与战场指挥","武装":"随身计账本与风纪处分单、怀表式终端、木烟斗；外勤指挥时依托摩尼亚赫号或图书馆中央控制室全套炼金通讯阵列","形态":[{"常态":[7],"峰值":[8],"条件":"留守学院本部展开言灵·蛇维持核心安防警戒时","六维":["弱","强·言灵蛇","弱","中","强","强"]}]}},"萨沙·雷巴尔科":{"4A":{"档位":"T2","种属":"纯血人类（无龙族血统加持，凭百战锤炼的顶尖特种兵体魄、钢铁神经与人工耳蜗在极海神魔战场上存活搏杀）","能力":"无言灵；精通俄军特种枪械战术、极地破冰航海驾驶、重火力协同，左耳植入的人工耳蜗可意外捕捉低频次声波龙王鲸歌","武装":"AK-74／AK-47突击步枪、军用战术匕首、整艘双核反应堆破冰船指挥权；特定战役曾披挂俄军「勇士-21」型军用单兵机械外骨骼驱动四支冲锋枪","形态":[{"常态":[2],"峰值":[2],"条件":"持AK-74突击步枪潜入冰海水镜率队探索阿瓦隆巨石阵并掷枪助战楚子航时","六维":["中","弱","中","中","中","强"]}]},"5A":{"档位":"T2","种属":"纯血人类（无龙族血统加持，凭百战锤炼的顶尖特种兵体魄、钢铁神经与人工耳蜗在极海神魔战场上存活搏杀）","能力":"无言灵；精通俄军特种枪械战术、极地破冰航海驾驶、重火力协同，左耳植入的人工耳蜗可意外捕捉低频次声波龙王鲸歌","武装":"AK-74／AK-47突击步枪、军用战术匕首、整艘双核反应堆破冰船指挥权；特定战役曾披挂俄军「勇士-21」型军用单兵机械外骨骼驱动四支冲锋枪","形态":[{"常态":[2],"峰值":[2],"条件":"于极地冰风暴中操控双核破冰船抗击幽灵黑船横撞并持枪弹压底舱哗变时","六维":["中","弱","中","中","中","极强"]}]},"4B":{"档位":"T2","种属":"纯血人类（无龙族血统加持，凭百战锤炼的顶尖特种兵体魄、钢铁神经与人工耳蜗在极海神魔战场上存活搏杀）","能力":"无言灵；精通俄军特种枪械战术、极地破冰航海驾驶、重火力协同，左耳植入的人工耳蜗可意外捕捉低频次声波龙王鲸歌","武装":"AK突击步枪、「勇士-21」型军用单兵机械外骨骼（可同步架设四支冲锋枪开火）","形态":[{"常态":[2],"峰值":[6],"条件":"披挂勇士-21型军用机械外骨骼同时操控四支冲锋枪配合楚子航杀穿死侍包围网时","六维":["强·外骨骼巨力","弱","中","强·装甲防护","中","极强"]}]}},"奥丁":{"0":{"档位":"T2","种属":"初代种君主级神明／高维尼伯龙根主宰（位格凌驾时间零与常规空间物理壁垒，可跨界改写全球人类记忆因果律，并以神格面具侵蚀转化高阶混血种）","能力":"因果律必中投枪神术（命运丝线锁死心脏）、无视地下八百米防核金库与水镜跨界穿行的高维尼伯龙根折叠术、全球范围存在痕迹与记忆抹除权柄、常驻熔弹高温空气障壁与活人碳元素瞬时金刚石化神威","武装":"世界树枝条所制因果律必中神枪「昆古尼尔（大神宣言）」、铁灰色弧形斩舰重剑、八足雷电天马「斯莱普尼斯」、白银或青铜独眼面具与骷髅面具英灵死侍大军","形态":[{"常态":[20],"峰值":[20],"条件":"骑八足神马斯莱普尼斯无视时间零挥动昆古尼尔重创吞没楚天骄时","六维":["极强","极强","极强·免疫时间零","极强","极强·抹除道路痕迹","强"]}]},"4A":{"档位":"T2","种属":"初代种君主级神明／高维尼伯龙根主宰（位格凌驾时间零与常规空间物理壁垒，可跨界改写全球人类记忆因果律，并以神格面具侵蚀转化高阶混血种）","能力":"因果律必中投枪神术（命运丝线锁死心脏）、无视地下八百米防核金库与水镜跨界穿行的高维尼伯龙根折叠术、全球范围存在痕迹与记忆抹除权柄、常驻熔弹高温空气障壁与活人碳元素瞬时金刚石化神威","武装":"世界树枝条所制因果律必中神枪「昆古尼尔（大神宣言）」、铁灰色弧形斩舰重剑、八足雷电天马「斯莱普尼斯」、白银或青铜独眼面具与骷髅面具英灵死侍大军","形态":[{"常态":[20],"峰值":[26],"条件":"于阿瓦隆主场抹除楚子航、高温金刚石化焚毙弗罗斯特及跨城投掷因果律昆古尼尔时","六维":["极强·水镜断客机","极强·因果必中","极强","极强·熔弹气墙","极强·全球记忆改写","极强"]}]},"4B":{"档位":"T2","种属":"初代种君主级神明／高维尼伯龙根主宰（位格凌驾时间零与常规空间物理壁垒，可跨界改写全球人类记忆因果律，并以神格面具侵蚀转化高阶混血种）","能力":"因果律必中投枪神术（命运丝线锁死心脏）、无视地下八百米防核金库与水镜跨界穿行的高维尼伯龙根折叠术、全球范围存在痕迹与记忆抹除权柄、常驻熔弹高温空气障壁与活人碳元素瞬时金刚石化神威","武装":"世界树枝条所制因果律必中神枪「昆古尼尔（大神宣言）」、铁灰色弧形斩舰重剑、八足雷电天马「斯莱普尼斯」、白银或青铜独眼面具与骷髅面具英灵死侍大军","形态":[{"常态":[20],"峰值":[26],"条件":"于高维彭罗斯阶梯深层尼伯龙根主场携八足天马与重剑迎战终极合体路明非时","六维":["极强","极强","极强","极强","极强·彭罗斯高维神国","极强"]}]}},"弗拉梅尔":{"0":{"档位":"T2","种属":"混血种｜S级／秘党元老级高纯血统（历经百年岁月而不衰，精神力与炼金矩阵造诣冠绝秘党）","能力":"言灵·戒律（序列号80，精神与规则压制言灵，日常仅靠钟楼桌上一支十余年不灭的长明蜡烛即可覆盖全院压制数百名混血种无法动用言灵，坐镇地下金字塔水银矩阵时可百倍增幅或联动全校撑起「琉璃梵城」防护罩）；当世最高阶龙族炼金术与EVA核心导师权限","武装":"钟楼十余年不熄的戒律长明烛、卡塞尔地下金字塔水银炼金大阵、西部牛仔皮带与冰镇啤酒罐；手握天基动能武器「达摩克利斯之剑（天谴）」最高火控授权之一","形态":[{"常态":[14],"峰值":[16],"条件":"调动全院炼金矩阵压制数百高阶混血种或亲赴东京接管铁穹与天谴轨道武器火控时","六维":["中","极强·全域戒律","中","强","极强","极强"]}]},"1":{"档位":"T2","种属":"混血种｜S级／秘党元老级高纯血统（历经百年岁月而不衰，精神力与炼金矩阵造诣冠绝秘党）","能力":"言灵·戒律（序列号80，精神与规则压制言灵，日常仅靠钟楼桌上一支十余年不灭的长明蜡烛即可覆盖全院压制数百名混血种无法动用言灵，坐镇地下金字塔水银矩阵时可百倍增幅或联动全校撑起「琉璃梵城」防护罩）；当世最高阶龙族炼金术与EVA核心导师权限","武装":"钟楼十余年不熄的戒律长明烛、卡塞尔地下金字塔水银炼金大阵、西部牛仔皮带与冰镇啤酒罐；手握天基动能武器「达摩克利斯之剑（天谴）」最高火控授权之一","形态":[{"常态":[14],"峰值":[16],"条件":"调动全院炼金矩阵压制数百高阶混血种或亲赴东京接管铁穹与天谴轨道武器火控时","六维":["中","极强·全域戒律","中","强","极强","极强"]}]},"2":{"档位":"T2","种属":"混血种｜S级／秘党元老级高纯血统（历经百年岁月而不衰，精神力与炼金矩阵造诣冠绝秘党）","能力":"言灵·戒律（序列号80，精神与规则压制言灵，日常仅靠钟楼桌上一支十余年不灭的长明蜡烛即可覆盖全院压制数百名混血种无法动用言灵，坐镇地下金字塔水银矩阵时可百倍增幅或联动全校撑起「琉璃梵城」防护罩）；当世最高阶龙族炼金术与EVA核心导师权限","武装":"钟楼十余年不熄的戒律长明烛、卡塞尔地下金字塔水银炼金大阵、西部牛仔皮带与冰镇啤酒罐；手握天基动能武器「达摩克利斯之剑（天谴）」最高火控授权之一","形态":[{"常态":[14],"峰值":[16],"条件":"调动全院炼金矩阵压制数百高阶混血种或亲赴东京接管铁穹与天谴轨道武器火控时","六维":["中","极强·全域戒律","中","强","极强","极强"]}]},"3":{"档位":"T2","种属":"混血种｜S级／秘党元老级高纯血统（历经百年岁月而不衰，精神力与炼金矩阵造诣冠绝秘党）","能力":"言灵·戒律（序列号80，精神与规则压制言灵，日常仅靠钟楼桌上一支十余年不灭的长明蜡烛即可覆盖全院压制数百名混血种无法动用言灵，坐镇地下金字塔水银矩阵时可百倍增幅或联动全校撑起「琉璃梵城」防护罩）；当世最高阶龙族炼金术与EVA核心导师权限","武装":"钟楼十余年不熄的戒律长明烛、卡塞尔地下金字塔水银炼金大阵、西部牛仔皮带与冰镇啤酒罐；手握天基动能武器「达摩克利斯之剑（天谴）」最高火控授权之一","形态":[{"常态":[14],"峰值":[16],"条件":"调动全院炼金矩阵压制数百高阶混血种或亲赴东京接管铁穹与天谴轨道武器火控时","六维":["中","极强·全域戒律","中","强","极强","极强"]}]},"4A":{"档位":"T2","种属":"混血种｜S级／秘党元老级高纯血统（历经百年岁月而不衰，精神力与炼金矩阵造诣冠绝秘党）","能力":"言灵·戒律（序列号80，精神与规则压制言灵，日常仅靠钟楼桌上一支十余年不灭的长明蜡烛即可覆盖全院压制数百名混血种无法动用言灵，坐镇地下金字塔水银矩阵时可百倍增幅或联动全校撑起「琉璃梵城」防护罩）；当世最高阶龙族炼金术与EVA核心导师权限","武装":"钟楼十余年不熄的戒律长明烛、卡塞尔地下金字塔水银炼金大阵、西部牛仔皮带与冰镇啤酒罐；手握天基动能武器「达摩克利斯之剑（天谴）」最高火控授权之一","形态":[{"常态":[14],"峰值":[16],"条件":"于元老会全息复原现场催动高阶言灵压制躁动并推演时间零刺客真相时","六维":["中","极强","中","强","极强","极强"]}]},"5A":{"档位":"T2","种属":"混血种｜S级／秘党元老级高纯血统（历经百年岁月而不衰，精神力与炼金矩阵造诣冠绝秘党）","能力":"言灵·戒律（序列号80，精神与规则压制言灵，日常仅靠钟楼桌上一支十余年不灭的长明蜡烛即可覆盖全院压制数百名混血种无法动用言灵，坐镇地下金字塔水银矩阵时可百倍增幅或联动全校撑起「琉璃梵城」防护罩）；当世最高阶龙族炼金术与EVA核心导师权限","武装":"钟楼十余年不熄的戒律长明烛、卡塞尔地下金字塔水银炼金大阵、西部牛仔皮带与冰镇啤酒罐；手握天基动能武器「达摩克利斯之剑（天谴）」最高火控授权之一","形态":[{"常态":[14],"峰值":[16],"条件":"于元老会全息复原现场催动高阶言灵压制躁动并推演时间零刺客真相时","六维":["中","极强","中","强","极强","极强"]}]},"4B":{"档位":"T2","种属":"混血种｜S级／秘党元老级高纯血统（历经百年岁月而不衰，精神力与炼金矩阵造诣冠绝秘党）","能力":"言灵·戒律（序列号80，精神与规则压制言灵，日常仅靠钟楼桌上一支十余年不灭的长明蜡烛即可覆盖全院压制数百名混血种无法动用言灵，坐镇地下金字塔水银矩阵时可百倍增幅或联动全校撑起「琉璃梵城」防护罩）；当世最高阶龙族炼金术与EVA核心导师权限","武装":"钟楼十余年不熄的戒律长明烛、卡塞尔地下金字塔水银炼金大阵、西部牛仔皮带与冰镇啤酒罐；手握天基动能武器「达摩克利斯之剑（天谴）」最高火控授权之一","形态":[{"常态":[14],"峰值":[16],"条件":"坐镇卡塞尔地下金字塔水银矩阵联动全校灵力撑起琉璃梵城防御罩硬抗天基轰击时","六维":["中","极强·琉璃梵城","中","极强","极强","极强"]}]}},"帕西·加图索":{"2":{"档位":"T2","种属":"混血种｜A级绝顶畸变高纯血裔（天生左眼海蓝、右眼永燃淡金的「黄金独目」异种，血统霸道却伴随严重折寿绝症，需常年服药压制病痛）","能力":"言灵·无尘之地（序列号81，风系高阶绝对排斥领域，不仅能隔绝大爆炸高温烈焰，更被其异化开发出抽干密闭空间全部空气制造高真空风刃、切断雷电介质及赋予金属餐刀超音速摩擦生火动能的恐怖杀法）；无痕穿透特级电子门禁的潜行秘术","武装":"炼金双生重猎刀之一「奥古斯都」（与恺撒的狄克推多交击可激发大范围紫色静电炼金领域）、填装贤者之石弹头的古典燧发枪、校董会最高权限「白卡」及随身银质餐刀","形态":[{"常态":[12],"峰值":[14],"条件":"湮没之井张开无尘之地硬抗半神爆炸烈焰及西单大厦与恺撒双刀共鸣展开静电炼金领域时","六维":["强","极强·无尘之地","强","极强","强","极强"]}]},"3":{"档位":"T2","种属":"混血种｜A级绝顶畸变高纯血裔（天生左眼海蓝、右眼永燃淡金的「黄金独目」异种，血统霸道却伴随严重折寿绝症，需常年服药压制病痛）","能力":"言灵·无尘之地（序列号81，风系高阶绝对排斥领域，不仅能隔绝大爆炸高温烈焰，更被其异化开发出抽干密闭空间全部空气制造高真空风刃、切断雷电介质及赋予金属餐刀超音速摩擦生火动能的恐怖杀法）；无痕穿透特级电子门禁的潜行秘术","武装":"炼金双生重猎刀之一「奥古斯都」（与恺撒的狄克推多交击可激发大范围紫色静电炼金领域）、填装贤者之石弹头的古典燧发枪、校董会最高权限「白卡」及随身银质餐刀","形态":[{"常态":[12],"峰值":[14],"条件":"湮没之井张开无尘之地硬抗半神爆炸烈焰及西单大厦与恺撒双刀共鸣展开静电炼金领域时","六维":["强","极强·无尘之地","强","极强","强","极强"]}]},"4A":{"档位":"T2","种属":"混血种｜A级绝顶畸变高纯血裔（天生左眼海蓝、右眼永燃淡金的「黄金独目」异种，血统霸道却伴随严重折寿绝症，需常年服药压制病痛）","能力":"言灵·无尘之地（序列号81，风系高阶绝对排斥领域，不仅能隔绝大爆炸高温烈焰，更被其异化开发出抽干密闭空间全部空气制造高真空风刃、切断雷电介质及赋予金属餐刀超音速摩擦生火动能的恐怖杀法）；无痕穿透特级电子门禁的潜行秘术","武装":"炼金双生重猎刀之一「奥古斯都」（与恺撒的狄克推多交击可激发大范围紫色静电炼金领域）、填装贤者之石弹头的古典燧发枪、校董会最高权限「白卡」及随身银质餐刀","形态":[{"常态":[12],"峰值":[14],"条件":"破冰船掀发亮黄金独目以高真空无尘之地飞餐刀屠杀二十米巨蛇并球形真空镇压因陀罗雷电哗变时","六维":["极强·超音速餐刀","极强·高真空克雷电","强","极强","强","极强"]}]},"5A":{"档位":"T2","种属":"混血种｜A级绝顶畸变高纯血裔（天生左眼海蓝、右眼永燃淡金的「黄金独目」异种，血统霸道却伴随严重折寿绝症，需常年服药压制病痛）","能力":"言灵·无尘之地（序列号81，风系高阶绝对排斥领域，不仅能隔绝大爆炸高温烈焰，更被其异化开发出抽干密闭空间全部空气制造高真空风刃、切断雷电介质及赋予金属餐刀超音速摩擦生火动能的恐怖杀法）；无痕穿透特级电子门禁的潜行秘术","武装":"炼金双生重猎刀之一「奥古斯都」（与恺撒的狄克推多交击可激发大范围紫色静电炼金领域）、填装贤者之石弹头的古典燧发枪、校董会最高权限「白卡」及随身银质餐刀","形态":[{"常态":[12],"峰值":[14],"条件":"破冰船掀发亮黄金独目以高真空无尘之地飞餐刀屠杀二十米巨蛇并球形真空镇压因陀罗雷电哗变时","六维":["极强·超音速餐刀","极强·高真空克雷电","强","极强","强","极强"]}]},"4B":{"档位":"T2","种属":"混血种｜A级绝顶畸变高纯血裔（天生左眼海蓝、右眼永燃淡金的「黄金独目」异种，血统霸道却伴随严重折寿绝症，需常年服药压制病痛）","能力":"言灵·无尘之地（序列号81，风系高阶绝对排斥领域，不仅能隔绝大爆炸高温烈焰，更被其异化开发出抽干密闭空间全部空气制造高真空风刃、切断雷电介质及赋予金属餐刀超音速摩擦生火动能的恐怖杀法）；无痕穿透特级电子门禁的潜行秘术","武装":"炼金双生重猎刀之一「奥古斯都」（与恺撒的狄克推多交击可激发大范围紫色静电炼金领域）、填装贤者之石弹头的古典燧发枪、校董会最高权限「白卡」及随身银质餐刀","形态":[{"常态":[12],"峰值":[14],"条件":"开启黄金独目与无尘之地执行家族最高级别秘密押送与清障指令时","六维":["极强","极强","强","极强","强","极强"]}]}},"古德里安":{"1":{"档位":"T2","种属":"混血种｜卡塞尔学院评级E级（血统纯度处于混血种底层门槛，幼年曾因言灵异状与曼施坦因一同被关在铁栏杆后当作隔离标本）","能力":"脑域记忆扩容类辅助言灵（开启后大脑如超大容量硬盘般永久解锁记忆区，可将整座图书馆的龙族古籍、历史年表与生僻语种一字不差背诵检索，代价是挤占日常生活常识区导致行事极度脱线迷糊）","武装":"塞满学术资料的破旧公文包；校园战备或自由一日时偶配装填弗里嘉麻醉弹的制式手枪（常因自己误触弹头残药把自己麻翻）","形态":[{"常态":[3],"峰值":[3],"条件":"开启脑域记忆言灵深夜翻检绝密铜卷并与施耐德、曼施坦因结成护犊同盟焚毁敏感档案时","六维":["弱","弱","弱","弱","强","弱"]}]},"2":{"档位":"T2","种属":"混血种｜卡塞尔学院评级E级（血统纯度处于混血种底层门槛，幼年曾因言灵异状与曼施坦因一同被关在铁栏杆后当作隔离标本）","能力":"脑域记忆扩容类辅助言灵（开启后大脑如超大容量硬盘般永久解锁记忆区，可将整座图书馆的龙族古籍、历史年表与生僻语种一字不差背诵检索，代价是挤占日常生活常识区导致行事极度脱线迷糊）","武装":"塞满学术资料的破旧公文包；校园战备或自由一日时偶配装填弗里嘉麻醉弹的制式手枪（常因自己误触弹头残药把自己麻翻）","形态":[{"常态":[3],"峰值":[3],"条件":"开启脑域记忆言灵深夜翻检绝密铜卷并与施耐德、曼施坦因结成护犊同盟焚毁敏感档案时","六维":["弱","弱","弱","弱","强","弱"]}]},"5A":{"档位":"T2","种属":"混血种｜卡塞尔学院评级E级（血统纯度处于混血种底层门槛，幼年曾因言灵异状与曼施坦因一同被关在铁栏杆后当作隔离标本）","能力":"脑域记忆扩容类辅助言灵（开启后大脑如超大容量硬盘般永久解锁记忆区，可将整座图书馆的龙族古籍、历史年表与生僻语种一字不差背诵检索，代价是挤占日常生活常识区导致行事极度脱线迷糊）","武装":"塞满学术资料的破旧公文包；校园战备或自由一日时偶配装填弗里嘉麻醉弹的制式手枪（常因自己误触弹头残药把自己麻翻）","形态":[{"常态":[3],"峰值":[3],"条件":"于英灵殿元老质询与北极失联紧急会议上调用毕生文献学识维护学院与学生时","六维":["弱","弱","弱","弱","强","弱"]}]},"4B":{"档位":"T2","种属":"混血种｜卡塞尔学院评级E级（血统纯度处于混血种底层门槛，幼年曾因言灵异状与曼施坦因一同被关在铁栏杆后当作隔离标本）","能力":"脑域记忆扩容类辅助言灵（开启后大脑如超大容量硬盘般永久解锁记忆区，可将整座图书馆的龙族古籍、历史年表与生僻语种一字不差背诵检索，代价是挤占日常生活常识区导致行事极度脱线迷糊）","武装":"塞满学术资料的破旧公文包；校园战备或自由一日时偶配装填弗里嘉麻醉弹的制式手枪（常因自己误触弹头残药把自己麻翻）","形态":[{"常态":[3],"峰值":[3],"条件":"于英灵殿元老质询与北极失联紧急会议上调用毕生文献学识维护学院与学生时","六维":["弱","弱","弱","弱","强","弱"]}]}},"陈雯雯":{"1":{"档位":"T2","种属":"纯血人类（与混血种及龙族世界毫无血脉交集的普通文艺少女）","能力":"无言灵；擅长现代散文诗歌写作、文艺活动组织与合唱团领唱","武装":"无武装（日常随身物品多为精装诗集、白色蝴蝶发卡与雨伞）","形态":[{"常态":[0],"峰值":[0],"条件":"暴雨夜独自通过QQ显IP追到北京网吧求路明非营救失踪男友时","六维":["弱","弱","弱","弱","弱","弱"]}]},"2":{"档位":"T2","种属":"纯血人类（与混血种及龙族世界毫无血脉交集的普通文艺少女）","能力":"无言灵；擅长现代散文诗歌写作、文艺活动组织与合唱团领唱","武装":"无武装（日常随身物品多为精装诗集、白色蝴蝶发卡与雨伞）","形态":[{"常态":[0],"峰值":[0],"条件":"暴雨夜独自通过QQ显IP追到北京网吧求路明非营救失踪男友时","六维":["弱","弱","弱","弱","弱","弱"]}]},"4A":{"档位":"T2","种属":"纯血人类（与混血种及龙族世界毫无血脉交集的普通文艺少女）","能力":"无言灵；擅长现代散文诗歌写作、文艺活动组织与合唱团领唱","武装":"无武装（日常随身物品多为精装诗集、白色蝴蝶发卡与雨伞）","形态":[{"常态":[0],"峰值":[0],"条件":"不惧精神病房偏见温和探视被捆拘束衣的老同学路明非时","六维":["弱","弱","弱","弱","弱","弱"]}]},"5A":{"档位":"T2","种属":"纯血人类（与混血种及龙族世界毫无血脉交集的普通文艺少女）","能力":"无言灵；擅长现代散文诗歌写作、文艺活动组织与合唱团领唱","武装":"无武装（日常随身物品多为精装诗集、白色蝴蝶发卡与雨伞）","形态":[{"常态":[0],"峰值":[0],"条件":"不惧精神病房偏见温和探视被捆拘束衣的老同学路明非时","六维":["弱","弱","弱","弱","弱","弱"]}]},"4B":{"档位":"T2","种属":"纯血人类（与混血种及龙族世界毫无血脉交集的普通文艺少女）","能力":"无言灵；擅长现代散文诗歌写作、文艺活动组织与合唱团领唱","武装":"无武装（日常随身物品多为精装诗集、白色蝴蝶发卡与雨伞）","形态":[{"常态":[0],"峰值":[0],"条件":"于校庆雨幕台阶与丽晶谢师宴上面对昔日暗恋少年吐露心曲时","六维":["弱","弱","弱","弱","弱","弱"]}]}},"阿巴斯":{"4A":{"档位":"T2","种属":"混血种｜卡塞尔学院评级A级绝顶（体魄强悍如波斯猛虎，在无楚子航的因果分支中顶替了北京屠龙与狮心会领袖功勋，心脏部位曾受秘党特殊心锁牵制）","能力":"言灵·因陀罗（序列号94，天空与风之王系高危雷电杀伐言灵，全力激发时浑身缠绕狂暴高压电弧与强静电场，一拳雷霆足以轰碎巨蛇头颅或麻痹同舱A级混血种心脏）","武装":"千锤百炼的古波斯炼金大马士革弯刀；北冰洋决战时曾获恺撒抛借重猎刀「狄克推多」双刀狂战","形态":[{"常态":[14],"峰值":[15],"条件":"解放言灵·因陀罗雷霆之力随恺撒专机跨洋奔赴风暴祭坛时","六维":["极强","极强·因陀罗","强","强","强","极强"]}]},"5A":{"档位":"T2","种属":"混血种｜卡塞尔学院评级A级绝顶（体魄强悍如波斯猛虎，在无楚子航的因果分支中顶替了北京屠龙与狮心会领袖功勋，心脏部位曾受秘党特殊心锁牵制）","能力":"言灵·因陀罗（序列号94，天空与风之王系高危雷电杀伐言灵，全力激发时浑身缠绕狂暴高压电弧与强静电场，一拳雷霆足以轰碎巨蛇头颅或麻痹同舱A级混血种心脏）","武装":"古波斯大马士革弯刀；北冰洋海德拉之战双持弯刀与恺撒抛借的「狄克推多」","形态":[{"常态":[14],"峰值":[15],"条件":"全力开启言灵·因陀罗雷电重拳正面轰碎五首海德拉巨蛇及底舱护女暴走放电时","六维":["极强·双刀雷拳","极强·因陀罗","强","强","强","极强"]}]},"4B":{"档位":"T2","种属":"混血种｜卡塞尔学院评级A级绝顶（体魄强悍如波斯猛虎，在无楚子航的因果分支中顶替了北京屠龙与狮心会领袖功勋，心脏部位曾受秘党特殊心锁牵制）","能力":"言灵·因陀罗（序列号94，天空与风之王系高危雷电杀伐言灵，全力激发时浑身缠绕狂暴高压电弧与强静电场，一拳雷霆足以轰碎巨蛇头颅或麻痹同舱A级混血种心脏）","武装":"千锤百炼的古波斯炼金大马士革弯刀；北冰洋决战时曾获恺撒抛借重猎刀「狄克推多」双刀狂战","形态":[{"常态":[14],"峰值":[15],"条件":"携世界树重装武器箱与恺撒并肩突破风暴封锁线驰援高架桥战场时","六维":["极强","极强·因陀罗","强","强","强","极强"]}]}},"克里斯廷娜·卡巴耶娃":{"5A":{"档位":"T2","种属":"高纯度龙血潜伏混血种→超进化次代种级亚种「龙蜘蛛」（原躯患活不过四十岁的遗传渐冻人症，在023号城遭剧毒古龙水蛭血清催化未死，连续经历破胸蜕壳与结血茧二次孵化，蜕变为上身少女、腰下蛇尾、背生霜刃骨翼且血液化为「黄金圣浆」的新生女王）","能力":"初次蜕壳即无师自通觉醒顶级隐匿刺杀言灵·冥照（序列号54）与S级元素乱流威压；二次破茧完全体兼具强腐蚀生物丝织茧术、篡改人类嗅觉感官的精神意念场、徒手碎钻怪力及超音速指端断爪弹射技","武装":"人类少尉期佩俄制特工手枪、战术匕首、闪光弹与亡母遗留的百万美元古黄钻项链；超进化态全身霜刃无膜骨翼与可再生的十指飞梭利爪即为致命神兵","形态":[{"常态":[16],"峰值":[18],"条件":"二次破血茧化为蛇尾霜刃骨翼完全体龙蜘蛛女王并弹射断爪搏杀时","六维":["极强·碎刃利爪与蛇尾","强·天生顶级冥照","极强·暗影鬼魅","极强·琥珀血茧再生","强·嗅觉精神篡改与黄金圣浆","中·特工急智转龙心本能"]}]}},"路麟城":{"0":{"档位":"T2","种属":"混血种｜卡塞尔学院历史罕见评级S级（具备极高龙文共鸣与战略推演头脑，虽自谦文职学者，实则拥有顶尖特种战术指挥与机枪重火控场实力）","能力":"高阶精神领域系秘术（可在无物理信号线的古董电话上跨万里构建屏蔽EVA监听的独立通话领域）；主持操控以路鸣泽为活体阵主的巨型水银池炼金增幅矩阵","武装":"秘党空投唯一真品炼金神枪「昆古尼尔」","形态":[{"常态":[12],"峰值":[12],"条件":"徒步深入言灵·莱茵核爆中心趁零号重伤将其一枪钉封于西伯利亚冻土时","六维":["中","强","中","中","极强","强"]}]},"4A":{"档位":"T2","种属":"混血种｜卡塞尔学院历史罕见评级S级（具备极高龙文共鸣与战略推演头脑，虽自谦文职学者，实则拥有顶尖特种战术指挥与机枪重火控场实力）","能力":"高阶精神领域系秘术（可在无物理信号线的古董电话上跨万里构建屏蔽EVA监听的独立通话领域）；主持操控以路鸣泽为活体阵主的巨型水银池炼金增幅矩阵","武装":"秘党空投唯一真品炼金神枪「昆古尼尔」","形态":[{"常态":[12],"峰值":[12],"条件":"徒步深入言灵·莱茵核爆中心趁零号重伤将其一枪钉封于西伯利亚冻土时","六维":["中","强","中","中","极强","强"]}]},"5A":{"档位":"T2","种属":"混血种｜卡塞尔学院历史罕见评级S级（具备极高龙文共鸣与战略推演头脑，虽自谦文职学者，实则拥有顶尖特种战术指挥与机枪重火控场实力）","能力":"高阶精神领域系秘术（可在无物理信号线的古董电话上跨万里构建屏蔽EVA监听的独立通话领域）；主持操控以路鸣泽为活体阵主的巨型水银池炼金增幅矩阵","武装":"雪地装甲车车载大口径重机枪、特制炼金手枪；1992年曾奉秘党空投执掌唯一真品炼金神枪「昆古尼尔」钉封零号心脏","形态":[{"常态":[12],"峰值":[12],"条件":"跨空无源传音指引儿子及冰湖追击战操控车载重机枪震退地狱犬群调虎离山护妻时","六维":["中","强·无源电话领域","中","中","极强","极强"]}]}},"路谷城":{"1":{"档位":"T2","种属":"纯血人类（毫无龙血言灵的市井中年男人）","能力":"无言灵；精通中国式酒桌应酬挡酒术、藏私房钱绝技与小市民夹缝生存智慧","武装":"随身塞在袜子或旧金利来钱包夹层里的现金私房钱、白色宝马三系轿车钥匙","形态":[{"常态":[0],"峰值":[0],"条件":"于东京街头冲破防暴警察阻拦抢夺媒体话筒为生死未卜的侄子讨公道时","六维":["弱","弱","弱","弱","弱","弱"]}]},"2":{"档位":"T2","种属":"纯血人类（毫无龙血言灵的市井中年男人）","能力":"无言灵；精通中国式酒桌应酬挡酒术、藏私房钱绝技与小市民夹缝生存智慧","武装":"随身塞在袜子或旧金利来钱包夹层里的现金私房钱、白色宝马三系轿车钥匙","形态":[{"常态":[0],"峰值":[0],"条件":"于东京街头冲破防暴警察阻拦抢夺媒体话筒为生死未卜的侄子讨公道时","六维":["弱","弱","弱","弱","弱","弱"]}]},"3":{"档位":"T2","种属":"纯血人类（毫无龙血言灵的市井中年男人）","能力":"无言灵；精通中国式酒桌应酬挡酒术、藏私房钱绝技与小市民夹缝生存智慧","武装":"随身塞在袜子或旧金利来钱包夹层里的现金私房钱、白色宝马三系轿车钥匙","形态":[{"常态":[0],"峰值":[0],"条件":"于东京街头冲破防暴警察阻拦抢夺媒体话筒为生死未卜的侄子讨公道时","六维":["弱","弱","弱","弱","弱","弱"]}]},"4A":{"档位":"T2","种属":"纯血人类（毫无龙血言灵的市井中年男人）","能力":"无言灵；精通中国式酒桌应酬挡酒术、藏私房钱绝技与小市民夹缝生存智慧","武装":"随身塞在袜子或旧金利来钱包夹层里的现金私房钱、白色宝马三系轿车钥匙","形态":[{"常态":[0],"峰值":[0],"条件":"谢师宴车轮战灌醉校领导并在天台吐酒点拨侄子回乡安居时","六维":["弱","弱","弱","弱","弱","弱"]}]},"5A":{"档位":"T2","种属":"纯血人类（毫无龙血言灵的市井中年男人）","能力":"无言灵；精通中国式酒桌应酬挡酒术、藏私房钱绝技与小市民夹缝生存智慧","武装":"随身塞在袜子或旧金利来钱包夹层里的现金私房钱、白色宝马三系轿车钥匙","形态":[{"常态":[0],"峰值":[0],"条件":"谢师宴车轮战灌醉校领导并在天台吐酒点拨侄子回乡安居时","六维":["弱","弱","弱","弱","弱","弱"]}]},"4B":{"档位":"T2","种属":"纯血人类（毫无龙血言灵的市井中年男人）","能力":"无言灵；精通中国式酒桌应酬挡酒术、藏私房钱绝技与小市民夹缝生存智慧","武装":"随身塞在袜子或旧金利来钱包夹层里的现金私房钱、白色宝马三系轿车钥匙","形态":[{"常态":[0],"峰值":[0],"条件":"包下丽晶酒店百人谢师宴为侄子撑腰并在天台苦劝侄子吃矿门软饭享福时","六维":["弱","弱","弱","弱","弱","弱"]}]}},"奥金涅茨":{"4A":{"档位":"T2","种属":"后天龙血血清转化混血种→高纯血清蛇蜕新生体（长期靠023号城水蛭血清续命驻颜；濒死吸收高纯度六号血清后自干瘪原躯背部裂口蜕皮为六七岁金发苍白男孩形态，重获嗜血狂暴的A级稳固战力；其年轻克隆备份体则负责统率地狱犬群）","能力":"无高阶原生言灵；精通苏联特种部队绝密生死格斗术（含断臂喂犬刺破钛板处决窗战法），蜕皮新生态具备微光夜视、超敏嗅觉、鬼魅高速移动与徒手瞬摘特种兵心脏的利爪杀力","武装":"俄制军用匕首、特种手枪、藏有023号城地下结构微缩胶片的火柴盒及六号高纯度水蛭血清手提箱","形态":[{"常态":[9],"峰值":[12],"条件":"濒死吸收高纯血清破背蜕皮化作金发苍白男孩形态施展鬼魅摘心刺杀并自断左臂反杀地狱犬时","六维":["极强·特种断腕与摘心爪","弱·后天血清","极强·蜕生鬼魅","强·蛇蜕换躯","中·受血清毒瘾支配","强·二战老贼"]}]},"5A":{"档位":"T2","种属":"后天龙血血清转化混血种→高纯血清蛇蜕新生体（长期靠023号城水蛭血清续命驻颜；濒死吸收高纯度六号血清后自干瘪原躯背部裂口蜕皮为六七岁金发苍白男孩形态，重获嗜血狂暴的A级稳固战力；其年轻克隆备份体则负责统率地狱犬群）","能力":"无高阶原生言灵；精通苏联特种部队绝密生死格斗术（含断臂喂犬刺破钛板处决窗战法），蜕皮新生态具备微光夜视、超敏嗅觉、鬼魅高速移动与徒手瞬摘特种兵心脏的利爪杀力","武装":"俄制军用匕首、特种手枪、藏有023号城地下结构微缩胶片的火柴盒及六号高纯度水蛭血清手提箱","形态":[{"常态":[9],"峰值":[12],"条件":"濒死吸收高纯血清破背蜕皮化作金发苍白男孩形态施展鬼魅摘心刺杀并自断左臂反杀地狱犬时","六维":["极强·特种断腕与摘心爪","弱·后天血清","极强·蜕生鬼魅","强·蛇蜕换躯","中·受血清毒瘾支配","强·二战老贼"]}]}},"乔薇尼":{"0":{"档位":"T2","种属":"混血种｜卡塞尔学院最高评级S级（与丈夫路麟城同属触发秘党“纯化效应”恐慌的双S级血裔，兼具单手将少年高举过顶的惊人膂力、大师级近身格斗术与顶级黑客潜入水准）","能力":"高阶S级强化与感知血统（连丈夫路麟城亦直言同等条件下她能无声击杀S级女战士娜塔莎三次）；精通中控系统延迟断电黑客术、泰拳融合合气道秒杀技与极地雷区盲驾记忆术","武装":"1990年产大口径柯尔特「巨蟒」左轮手枪（可加装消音夜视套件改作短狙，装填第五元素「贤者之石」子弹及中世纪绝版炼金弹药「龙息弹」）、强效脊椎神经兴奋针与坤包战术工具","形态":[{"常态":[12],"峰值":[12],"条件":"不经意展露S级混血种惊人膂力单手高举初中生儿子及冷眸慑退众人时","六维":["强","强","强","强","强","强"]}]},"4A":{"档位":"T2","种属":"混血种｜卡塞尔学院最高评级S级（与丈夫路麟城同属触发秘党“纯化效应”恐慌的双S级血裔，兼具单手将少年高举过顶的惊人膂力、大师级近身格斗术与顶级黑客潜入水准）","能力":"高阶S级强化与感知血统（连丈夫路麟城亦直言同等条件下她能无声击杀S级女战士娜塔莎三次）；精通中控系统延迟断电黑客术、泰拳融合合气道秒杀技与极地雷区盲驾记忆术","武装":"1990年产大口径柯尔特「巨蟒」左轮手枪（可加装消音夜视套件改作短狙，装填第五元素「贤者之石」子弹及中世纪绝版炼金弹药「龙息弹」）、强效脊椎神经兴奋针与坤包战术工具","形态":[{"常态":[12],"峰值":[12],"条件":"不经意展露S级混血种惊人膂力单手高举初中生儿子及冷眸慑退众人时","六维":["强","强","强","强","强","强"]}]},"5A":{"档位":"T2","种属":"混血种｜卡塞尔学院最高评级S级（与丈夫路麟城同属触发秘党“纯化效应”恐慌的双S级血裔，兼具单手将少年高举过顶的惊人膂力、大师级近身格斗术与顶级黑客潜入水准）","能力":"高阶S级强化与感知血统（连丈夫路麟城亦直言同等条件下她能无声击杀S级女战士娜塔莎三次）；精通中控系统延迟断电黑客术、泰拳融合合气道秒杀技与极地雷区盲驾记忆术","武装":"1990年产柯尔特「巨蟒」左轮改装短狙、贤者之石子弹与中世纪炼金「龙息弹」","形态":[{"常态":[12],"峰值":[14],"条件":"黑掉避风港电网秒杀暗哨、忍毒刺重伤横渡冰湖并连射龙息弹筑起巨龙火翼阻截百犬与车队时","六维":["极强·泰拳合气道","强","极强","强","强·龙息弹火墙","极强"]}]}},"苏茜":{"1":{"档位":"T2","种属":"混血种｜卡塞尔学院评级A级（为陪伴在学院隐藏无言灵异常的室友陈墨瞳，在校期间长期对外隐瞒自身高阶言灵，后期更秘密修习狮心会禁术「暴血」）","能力":"言灵·剑御（序列号83，青铜与火之王系高阶强电磁控金言灵，常态可多线程隔空驾驭十二柄特制高磁感柳叶黑刃沿磁力线潜行绞杀，最大超负荷开启可扯出建筑地底钢筋结网）；精通反器材超远距狙击与狮心会一阶暴血","武装":"巴雷特M82A1重型狙击步枪与近战作战刀（对外隐瞒言灵·剑御）","形态":[{"常态":[9],"峰值":[9],"条件":"于自由一日及校园防卫战架设巴雷特重狙实施超远距精准狙杀压制时","六维":["强","中·藏拙未露","强","中","强","强"]}]},"2":{"档位":"T2","种属":"混血种｜卡塞尔学院评级A级（为陪伴在学院隐藏无言灵异常的室友陈墨瞳，在校期间长期对外隐瞒自身高阶言灵，后期更秘密修习狮心会禁术「暴血」）","能力":"言灵·剑御（序列号83，青铜与火之王系高阶强电磁控金言灵，常态可多线程隔空驾驭十二柄特制高磁感柳叶黑刃沿磁力线潜行绞杀，最大超负荷开启可扯出建筑地底钢筋结网）；精通反器材超远距狙击与狮心会一阶暴血","武装":"巴雷特M82A1重型狙击步枪与近战作战刀（对外隐瞒言灵·剑御）","形态":[{"常态":[9],"峰值":[9],"条件":"于自由一日及校园防卫战架设巴雷特重狙实施超远距精准狙杀压制时","六维":["强","中·藏拙未露","强","中","强","强"]}]},"5A":{"档位":"T2","种属":"混血种｜卡塞尔学院评级A级（为陪伴在学院隐藏无言灵异常的室友陈墨瞳，在校期间长期对外隐瞒自身高阶言灵，后期更秘密修习狮心会禁术「暴血」）","能力":"言灵·剑御（序列号83，青铜与火之王系高阶强电磁控金言灵，常态可多线程隔空驾驭十二柄特制高磁感柳叶黑刃沿磁力线潜行绞杀，最大超负荷开启可扯出建筑地底钢筋结网）；精通反器材超远距狙击与狮心会一阶暴血","武装":"十二柄特制高磁感柳叶黑刃与言灵·剑御、一阶暴血秘术","形态":[{"常态":[12],"峰值":[13],"条件":"开启暴血覆鳞并超负荷展开言灵·剑御扯出钢筋与十二黑刃结网死战时","六维":["强","强·剑御全开","强","中","强","极强"]}]},"4B":{"档位":"T2","种属":"混血种｜卡塞尔学院评级A级（为陪伴在学院隐藏无言灵异常的室友陈墨瞳，在校期间长期对外隐瞒自身高阶言灵，后期更秘密修习狮心会禁术「暴血」）","能力":"言灵·剑御（序列号83，青铜与火之王系高阶强电磁控金言灵，常态可多线程隔空驾驭十二柄特制高磁感柳叶黑刃沿磁力线潜行绞杀，最大超负荷开启可扯出建筑地底钢筋结网）；精通反器材超远距狙击与狮心会一阶暴血","武装":"巴雷特M82A1重型反器材狙击步枪、藏于裙摆与背囊的十二柄特制高磁感柳叶黑刃及近战长刀","形态":[{"常态":[12],"峰值":[13],"条件":"单骑展开言灵·剑御操控飞刃风暴高效清剿非法混血种地下据点时","六维":["强","强·剑御","强","中","强","极强"]}]}},"赵孟华":{"1":{"档位":"T2","种属":"纯血人类（家境富足、成绩优异但毫无龙族血统的世俗青年）","能力":"无言灵；擅长英语演讲、校园社交活动策划与商科学习","武装":"无武装（日常炫耀行头多为劳力士游艇名仕型金表、深红玫瑰花束或福音班白十字架胸针）","形态":[{"常态":[0],"峰值":[0],"条件":"困于北京地铁尼伯龙根九天脱水濒死仍撑到福寿岭赌局获救时","六维":["弱","弱","弱","弱","弱","弱"]}]},"2":{"档位":"T2","种属":"纯血人类（家境富足、成绩优异但毫无龙族血统的世俗青年）","能力":"无言灵；擅长英语演讲、校园社交活动策划与商科学习","武装":"无武装（日常炫耀行头多为劳力士游艇名仕型金表、深红玫瑰花束或福音班白十字架胸针）","形态":[{"常态":[0],"峰值":[0],"条件":"困于北京地铁尼伯龙根九天脱水濒死仍撑到福寿岭赌局获救时","六维":["弱","弱","弱","弱","弱","弱"]}]},"4A":{"档位":"T2","种属":"纯血人类（家境富足、成绩优异但毫无龙族血统的世俗青年）","能力":"无言灵；擅长英语演讲、校园社交活动策划与商科学习","武装":"无武装（日常炫耀行头多为劳力士游艇名仕型金表、深红玫瑰花束或福音班白十字架胸针）","形态":[{"常态":[0],"峰值":[0],"条件":"在谢师宴与夜店散场时顶着醋意接送守护女友陈雯雯时","六维":["弱","弱","弱","弱","弱","弱"]}]},"5A":{"档位":"T2","种属":"纯血人类（家境富足、成绩优异但毫无龙族血统的世俗青年）","能力":"无言灵；擅长英语演讲、校园社交活动策划与商科学习","武装":"无武装（日常炫耀行头多为劳力士游艇名仕型金表、深红玫瑰花束或福音班白十字架胸针）","形态":[{"常态":[0],"峰值":[0],"条件":"在谢师宴与夜店散场时顶着醋意接送守护女友陈雯雯时","六维":["弱","弱","弱","弱","弱","弱"]}]},"4B":{"档位":"T2","种属":"纯血人类（家境富足、成绩优异但毫无龙族血统的世俗青年）","能力":"无言灵；擅长英语演讲、校园社交活动策划与商科学习","武装":"无武装（日常炫耀行头多为劳力士游艇名仕型金表、深红玫瑰花束或福音班白十字架胸针）","形态":[{"常态":[0],"峰值":[0],"条件":"于雨夜校庆与夜店聚会散场时坚持接走女友陈雯雯时","六维":["弱","弱","弱","弱","弱","弱"]}]}},"兰斯洛特":{"1":{"档位":"T2","种属":"混血种｜卡塞尔学院原评级B级极限→后期经秘党极端血统强化跃升至A级绝顶（强行驾驭七宗罪与高负荷屏障导致身体严重透支崩坏，需以烈酒送服特效药续命）","能力":"高阶斥力屏障与火焰收束言灵（双拔七宗罪交叉可撑起正面阻停坠落武装直升机与直瞄榴弹炮的无形斥力盾，更能一步踏入大爆炸核心将整团爆轰烈焰与冲击波徒手压缩为“火焰种子”抛入大海）","武装":"M4突击步枪挂载40毫米榴弹发射器","形态":[{"常态":[9],"峰值":[9],"条件":"康斯坦丁入侵夜率领精锐火力组以钢芯弹与枪榴弹集火阻击强敌掩护撤退时","六维":["中","中","中","中","中","强"]}]},"2":{"档位":"T2","种属":"混血种｜卡塞尔学院原评级B级极限→后期经秘党极端血统强化跃升至A级绝顶（强行驾驭七宗罪与高负荷屏障导致身体严重透支崩坏，需以烈酒送服特效药续命）","能力":"高阶斥力屏障与火焰收束言灵（双拔七宗罪交叉可撑起正面阻停坠落武装直升机与直瞄榴弹炮的无形斥力盾，更能一步踏入大爆炸核心将整团爆轰烈焰与冲击波徒手压缩为“火焰种子”抛入大海）","武装":"M4突击步枪挂载40毫米榴弹发射器","形态":[{"常态":[9],"峰值":[9],"条件":"康斯坦丁入侵夜率领精锐火力组以钢芯弹与枪榴弹集火阻击强敌掩护撤退时","六维":["中","中","中","中","中","强"]}]},"5A":{"档位":"T2","种属":"混血种｜卡塞尔学院原评级B级极限→后期经秘党极端血统强化跃升至A级绝顶（强行驾驭七宗罪与高负荷屏障导致身体严重透支崩坏，需以烈酒送服特效药续命）","能力":"高阶斥力屏障与火焰收束言灵（双拔七宗罪交叉可撑起正面阻停坠落武装直升机与直瞄榴弹炮的无形斥力盾，更能一步踏入大爆炸核心将整团爆轰烈焰与冲击波徒手压缩为“火焰种子”抛入大海）","武装":"特制机匣镇压的炼金刀剑「七宗罪」（主使饕餮、暴怒双刃）、冰封「不朽者」部队遥控指挥权与续命特效药","形态":[{"常态":[12],"峰值":[14],"条件":"双拔七宗罪撑屏障硬抗坠机与直瞄火炮、踏入爆心徒手擒焰及一刀斩断装甲列车联动轴时","六维":["极强","极强·爆心擒焰","强","强·本体油尽灯枯","强","极强"]}]}},"诺顿":{"0":{"档位":"T2","种属":"纯血龙族·初代种（四大君主之青铜与火之王，在未吞噬同生幼弟康斯坦丁的情况下亦能通过焚脑融合高阶龙侍参孙瞬间重临完全体巨龙真身）","能力":"言灵·烛龙（序列号114，火系绝密级灭世终极言灵，点燃自身与周边一切碳基金属物质化作焚毁山川江河的毁灭白焰）；至高「再生金属」活灵炼金术（亲手铸造三峡活体魔方机械青铜城与审判诸王的「七宗罪」）；即便在人类失忆拟态下亦自带吓退大白鲨的潜藏君主龙威","武装":"老唐时期配廉价霰弹枪、改装手枪与幕后雇主寄来的元老级无标特权黑卡；火王完全体统御水下活体青铜城、铁面护墓龙侍「参孙」及滔天烈焰龙躯","形态":[{"常态":[24],"峰值":[24],"条件":"执掌青铜与火之王完全体烈焰龙躯焚毁白帝城重围时","六维":["极强","极强·烛龙","极强","极强","极强·铸双腔骨殖瓶","强"]}]},"1":{"档位":"T2","种属":"纯血龙族·初代种（四大君主之青铜与火之王，在未吞噬同生幼弟康斯坦丁的情况下亦能通过焚脑融合高阶龙侍参孙瞬间重临完全体巨龙真身）","能力":"言灵·烛龙（序列号114，火系绝密级灭世终极言灵，点燃自身与周边一切碳基金属物质化作焚毁山川江河的毁灭白焰）；至高「再生金属」活灵炼金术（亲手铸造三峡活体魔方机械青铜城与审判诸王的「七宗罪」）；即便在人类失忆拟态下亦自带吓退大白鲨的潜藏君主龙威","武装":"雇主预寄的元老级无标特权黑卡、普通霰弹枪与灰锡溶液瓶","形态":[{"常态":[8],"峰值":[8],"条件":"刷特权黑卡直入卡塞尔地下主机室并在生态池以潜藏龙威吓退大白鲨抵近冰窖时","六维":["中","弱·未觉醒","中","强·天生龙躯底子","中·血脉潜威","弱·重度路痴"]},{"常态":[22],"峰值":[24],"条件":"徒手拆毁战舰声呐、焚脑融合龙侍参孙化作完全体青铜巨龙并吟诵言灵·烛龙时","六维":["极强","极强·烛龙","极强","极强","极强","强"]}]}},"座头鲸":{"3":{"档位":"T2","种属":"混血种｜中阶野生混血种（早年服役海上自卫队，未入蛇岐八家核心谱系，拥有远超普通人类的马熊般体魄与抗击打韧性，海啸酒窖死战断去一臂）","能力":"低阶体魄强化血统与自卫队军用射击格斗术；精通数十载风月场顶级识人相面术（「男人的花道」哲学与男人花语品鉴）及东京黑白灰三道情报打听网","武装":"军用伯莱塔M92F手枪（或大口径左轮手枪）、随身精钢水管；日常道具为黑羽毛天使吊威亚翅膀、大墨镜与古巴雪茄","形态":[{"常态":[8],"峰值":[8],"条件":"百米海啸淹没新宿酒窖时反锁铁门单持伯莱塔手枪如马熊般独战死侍护住满堂女客时","六维":["强·舍身抱摔死侍","弱","中","强·断臂死战","中·识人慧眼","强·前海自军官与情报魁首"]}]},"5A":{"档位":"T2","种属":"混血种｜中阶野生混血种（早年服役海上自卫队，未入蛇岐八家核心谱系，拥有远超普通人类的马熊般体魄与抗击打韧性，海啸酒窖死战断去一臂）","能力":"低阶体魄强化血统与自卫队军用射击格斗术；精通数十载风月场顶级识人相面术（「男人的花道」哲学与男人花语品鉴）及东京黑白灰三道情报打听网","武装":"军用伯莱塔M92F手枪（或大口径左轮手枪）、随身精钢水管；日常道具为黑羽毛天使吊威亚翅膀、大墨镜与古巴雪茄","形态":[{"常态":[8],"峰值":[8],"条件":"百米海啸淹没新宿酒窖时反锁铁门单持伯莱塔手枪如马熊般独战死侍护住满堂女客时","六维":["强·舍身抱摔死侍","弱","中","强·断臂死战","中·识人慧眼","强·前海自军官与情报魁首"]}]}},"贝奥武夫":{"4A":{"档位":"T2","种属":"混血种｜超A临界高纯血裔（家族世代恪守自男婴起喂食剧毒龙血结晶、饮龙血毒酒搏杀的酷烈传统，长年注射龙类血清使双手与躯体生出细密白鳞，却凭钢铁意志终身压制死侍化）","能力":"高阶狂暴强化言灵·嗜龙血者领域（全面激发时浑身骨骼如爆雷般炸响、肌肉暴涨生鳞，散发令满堂高阶混血种窒息臣服的恐怖古龙威压）","武装":"金链怀表、元老会最高表决黑卡；手握秘党冰库终极禁忌武装「冰下的怪物（不朽者）」解封权、保育箱「钥匙」男婴调度权与跨国空降重装师团指挥权","形态":[{"常态":[14],"峰值":[15],"条件":"浑身骨骼爆响展开世代饮龙血淬炼的嗜龙血者领域威压英灵殿迎敌时","六维":["极强·白鳞狂战","强·嗜龙血领域","强","极强·百三十载龙血体魄","强·抗拒死侍化","极强·秘党千年铁血统帅"]}]},"5A":{"档位":"T2","种属":"混血种｜超A临界高纯血裔（家族世代恪守自男婴起喂食剧毒龙血结晶、饮龙血毒酒搏杀的酷烈传统，长年注射龙类血清使双手与躯体生出细密白鳞，却凭钢铁意志终身压制死侍化）","能力":"高阶狂暴强化言灵·嗜龙血者领域（全面激发时浑身骨骼如爆雷般炸响、肌肉暴涨生鳞，散发令满堂高阶混血种窒息臣服的恐怖古龙威压）","武装":"金链怀表、元老会最高表决黑卡；手握秘党冰库终极禁忌武装「冰下的怪物（不朽者）」解封权、保育箱「钥匙」男婴调度权与跨国空降重装师团指挥权","形态":[{"常态":[14],"峰值":[15],"条件":"浑身骨骼爆响展开世代饮龙血淬炼的嗜龙血者领域威压英灵殿迎敌时","六维":["极强·白鳞狂战","强·嗜龙血领域","强","极强·百三十载龙血体魄","强·抗拒死侍化","极强·秘党千年铁血统帅"]}]},"4B":{"档位":"T2","种属":"混血种｜超A临界高纯血裔（家族世代恪守自男婴起喂食剧毒龙血结晶、饮龙血毒酒搏杀的酷烈传统，长年注射龙类血清使双手与躯体生出细密白鳞，却凭钢铁意志终身压制死侍化）","能力":"高阶狂暴强化言灵·嗜龙血者领域（全面激发时浑身骨骼如爆雷般炸响、肌肉暴涨生鳞，散发令满堂高阶混血种窒息臣服的恐怖古龙威压）","武装":"金链怀表、元老会最高表决黑卡；手握秘党冰库终极禁忌武装「冰下的怪物（不朽者）」解封权、保育箱「钥匙」男婴调度权与跨国空降重装师团指挥权","形态":[{"常态":[14],"峰值":[15],"条件":"浑身骨骼爆响展开世代饮龙血淬炼的嗜龙血者领域威压英灵殿迎敌时","六维":["极强·白鳞狂战","强·嗜龙血领域","强","极强·百三十载龙血体魄","强·抗拒死侍化","极强·秘党千年铁血统帅"]}]}},"瑞吉蕾芙":{"4B":{"档位":"T2","种属":"特殊冠位混血种／黑王直系女嗣克隆体（承载黑王孵化场海眼直接赋予的女嗣基因，体魄爆发力与瞬时自愈力凌驾常规A级混血种，血液具抚平临界血限狂暴的“圣杯”奇效，且天然免疫白王至高精神言灵·娑婆世界的奴役）","能力":"黑王女嗣血脉共鸣与猫头鹰声波唤骨术（可唤醒并号令初代星之玛利亚遍布整艘破冰船钢铁夹层的巨蟒状活性龙骨水银触手）；近战盾斧格斗术","武装":"挂于圣殿墙上的古典长柄斧枪、圆形小铜盾（可正面硬接楚子航云耀太刀全力斩击）及夺自女武神刺客的陨铁马来克力士剑；日常伪装常套一身粉红色绒毛兔子玩偶服","形态":[{"常态":[12],"峰值":[14],"条件":"觉醒黑王女嗣冠位血统免疫娑婆世界、以声波唤醒全船龙骨触手并持斧枪杀穿甲板人墙唤醒楚子航时","六维":["极强·斧枪铜盾杀穿人墙","强·唤船体龙骨触手","强·徒手攀冰舷","极强·三十重鞭片刻结痂","极强·免疫娑婆世界与圣杯神血","中·深闺悍勇"]}]}},"柳淼淼":{"0":{"档位":"T2","种属":"纯血人类（家境优渥、多才多艺的普通人类女大学生）","能力":"无言灵；拥有钢琴十级演奏造诣与良好的校园文艺素养","武装":"无武装（日常随身多为精致银发卡、名牌手包与手机）","形态":[{"常态":[0],"峰值":[0],"条件":"为解救困于精神病院的老同学联合同窗搬来救兵并在酒后仗义呛退黑脸前男友时","六维":["弱","弱","弱","弱","弱","弱"]}]},"2":{"档位":"T2","种属":"纯血人类（家境优渥、多才多艺的普通人类女大学生）","能力":"无言灵；拥有钢琴十级演奏造诣与良好的校园文艺素养","武装":"无武装（日常随身多为精致银发卡、名牌手包与手机）","形态":[{"常态":[0],"峰值":[0],"条件":"为解救困于精神病院的老同学联合同窗搬来救兵并在酒后仗义呛退黑脸前男友时","六维":["弱","弱","弱","弱","弱","弱"]}]},"4A":{"档位":"T2","种属":"纯血人类（家境优渥、多才多艺的普通人类女大学生）","能力":"无言灵；拥有钢琴十级演奏造诣与良好的校园文艺素养","武装":"无武装（日常随身多为精致银发卡、名牌手包与手机）","形态":[{"常态":[0],"峰值":[0],"条件":"为解救困于精神病院的老同学联合同窗搬来救兵并在酒后仗义呛退黑脸前男友时","六维":["弱","弱","弱","弱","弱","弱"]}]},"5A":{"档位":"T2","种属":"纯血人类（家境优渥、多才多艺的普通人类女大学生）","能力":"无言灵；拥有钢琴十级演奏造诣与良好的校园文艺素养","武装":"无武装（日常随身多为精致银发卡、名牌手包与手机）","形态":[{"常态":[0],"峰值":[0],"条件":"为解救困于精神病院的老同学联合同窗搬来救兵并在酒后仗义呛退黑脸前男友时","六维":["弱","弱","弱","弱","弱","弱"]}]},"4B":{"档位":"T2","种属":"纯血人类（家境优渥、多才多艺的普通人类女大学生）","能力":"无言灵；拥有钢琴十级演奏造诣与良好的校园文艺素养","武装":"无武装（日常随身多为精致银发卡、名牌手包与手机）","形态":[{"常态":[0],"峰值":[0],"条件":"为解救困于精神病院的老同学联合同窗搬来救兵并在酒后仗义呛退黑脸前男友时","六维":["弱","弱","弱","弱","弱","弱"]}]}},"麦卡伦":{"4B":{"档位":"T2","种属":"纯血龙族·初代种（四大君主中号称智慧第一的天空与风之王，打破黑王绝育法则结合现代基因科学与炼金术繁衍家族，并跨系吞噬大地、白王残骸集四大至高权能于一身）","能力":"本源序列116「太古权现·因陀罗之怒」（极致雷霆神威）、吞噬芬里厄所得序列117「湿婆业舞」、吞噬赫尔佐格新白王残骸所得至高精神言灵「娑婆世界／森罗」（构筑覆盖全舰混淆生死的群体幻梦）及无序列水火白王复合召唤神术「九婴」；另掌握超越常规言灵范畴的数秒「时间与因果律微调回拨神术」与血盟强制反噬法则","武装":"平时仅端一只盛满麦卡伦威士忌的水晶酒杯（随手捏碎杯子即可打出秒断古龙骨爪的星爆，折取船体钢管即可蓄满白紫雷电格挡神刀），战斗态执掌缠绕电弧的黑晶短刃，终幕吹哨唤出八足天马与神枪「昆古尼尔」；随船押运亚瑟王等八具历代S级以上古王不腐干尸棺材充作钓黑王鱼饵","形态":[{"常态":[24],"峰值":[25],"条件":"显露天空与风之王本源倾尽因陀罗、湿婆业舞、娑婆世界与九婴四大至高权现轰杀黑王早夭胚胎第一形态时","六维":["极强·黑晶雷刃与时间回拨","极强·兼修四王灭世权现","极强·鬼魅瞬移","极强·因果回拨免死","极强·娑婆世界奴役全船","极强·千年算计黄雀"]}]}},"夜叉":{"0":{"档位":"T2","种属":"混血种｜蛇岐八家执行局精锐级（B级高阶至极限区间，偏向极致肌肉爆发力与抗冲击强壮体魄的近卫巨汉型混血种）","能力":"肉体怪力强化类血统与黑道重火器近距轰杀术、现场封锁清理及审讯威慑技艺","武装":"装填红色特种大号水银霰弹的双管猎枪、大口径手枪、日本长刀与焚尸毁迹用煤油喷枪","形态":[{"常态":[8],"峰值":[9],"条件":"须弥座暴雨夜持双管红霰弹枪近距轰碎尸守并凭巨汉怪力单手死转深潜回收绞盘时","六维":["强·天生怪力","弱","中","强·铁塔体魄","中","强·执行局贴身铁卫"]}]},"3":{"档位":"T2","种属":"混血种｜蛇岐八家执行局精锐级（B级高阶至极限区间，偏向极致肌肉爆发力与抗冲击强壮体魄的近卫巨汉型混血种）","能力":"肉体怪力强化类血统与黑道重火器近距轰杀术、现场封锁清理及审讯威慑技艺","武装":"装填红色特种大号水银霰弹的双管猎枪、大口径手枪、日本长刀与焚尸毁迹用煤油喷枪","形态":[{"常态":[8],"峰值":[9],"条件":"须弥座暴雨夜持双管红霰弹枪近距轰碎尸守并凭巨汉怪力单手死转深潜回收绞盘时","六维":["强·天生怪力","弱","中","强·铁塔体魄","中","强·执行局贴身铁卫"]}]}},"苏晓樯":{"1":{"档位":"T2","种属":"纯血人类（毫无龙族血统，却凭过人魄力、千亿矿门财力与敢爱敢恨的侠气在凡俗商海独当一面的普通人类奇女子）","能力":"无言灵；精通家族矿业经营谈判、识破工程虚报账目及用钞能力与气场弹压医院官僚和豪门叔辈","武装":"无武力装备（日常“武器”为无限额家族黑金银行卡、一叠五十万现金支票与踩人脚面极疼的红底细高跟鞋）","形态":[{"常态":[0],"峰值":[0],"条件":"在丽晶酒店面试及校园日常中展现富家大小姐骄傲气场时","六维":["弱","弱","弱","弱","弱","弱"]}]},"4A":{"档位":"T2","种属":"纯血人类（毫无龙族血统，却凭过人魄力、千亿矿门财力与敢爱敢恨的侠气在凡俗商海独当一面的普通人类奇女子）","能力":"无言灵；精通家族矿业经营谈判、识破工程虚报账目及用钞能力与气场弹压医院官僚和豪门叔辈","武装":"无武力装备（日常“武器”为无限额家族黑金银行卡、一叠五十万现金支票与踩人脚面极疼的红底细高跟鞋）","形态":[{"常态":[0],"峰值":[0],"条件":"穿Dior黑套裙冲入市精神病院舌战医生强签假条救出路明非时","六维":["弱","弱","弱","弱","中","强"]}]},"5A":{"档位":"T2","种属":"纯血人类（毫无龙族血统，却凭过人魄力、千亿矿门财力与敢爱敢恨的侠气在凡俗商海独当一面的普通人类奇女子）","能力":"无言灵；精通家族矿业经营谈判、识破工程虚报账目及用钞能力与气场弹压医院官僚和豪门叔辈","武装":"无武力装备（日常“武器”为无限额家族黑金银行卡、一叠五十万现金支票与踩人脚面极疼的红底细高跟鞋）","形态":[{"常态":[0],"峰值":[0],"条件":"穿Dior黑套裙冲入市精神病院舌战医生强签假条救出路明非时","六维":["弱","弱","弱","弱","中","强"]}]},"4B":{"档位":"T2","种属":"纯血人类（毫无龙族血统，却凭过人魄力、千亿矿门财力与敢爱敢恨的侠气在凡俗商海独当一面的普通人类奇女子）","能力":"无言灵；精通家族矿业经营谈判、识破工程虚报账目及用钞能力与气场弹压医院官僚和豪门叔辈","武装":"无武力装备（日常“武器”为无限额家族黑金银行卡、一叠五十万现金支票与踩人脚面极疼的红底细高跟鞋）","形态":[{"常态":[0],"峰值":[0],"条件":"在医院以脑筋急转弯力证路明非正常签条救人并在凉亭雨夜赤足共勉道别时","六维":["弱","弱","弱","弱","中","强"]}]}},"弗罗斯特·加图索":{"2":{"档位":"T2","种属":"混血种｜A级王牌世家高纯血统（虽因早年伤病常拄手杖、足不出户坐镇罗马办公，实则潜修日本东密手印与西洋击剑合流的顶尖武技）","能力":"高阶空气限制型言灵（展开领域后可将周遭空气化作粘稠胶质大幅迟滞敌人动作）及日本东密「外狮子印」秘术激发法","武装":"藏有锋利西洋刺剑的贵族手杖（杖剑）、提炼自康斯坦丁龙骨的火元素炼金杀器「火之牙（焚烧之血）」、校董会最高权限白卡及罗马银行地下八百米防核金库酸液琥珀封锁系统","形态":[{"常态":[13],"峰值":[13],"条件":"远程调度校董会白卡、康斯坦丁贤者之石武装与全球家族情报网控局时","六维":["强","强","中","中","强","极强"]}]},"3":{"档位":"T2","种属":"混血种｜A级王牌世家高纯血统（虽因早年伤病常拄手杖、足不出户坐镇罗马办公，实则潜修日本东密手印与西洋击剑合流的顶尖武技）","能力":"高阶空气限制型言灵（展开领域后可将周遭空气化作粘稠胶质大幅迟滞敌人动作）及日本东密「外狮子印」秘术激发法","武装":"藏有锋利西洋刺剑的贵族手杖（杖剑）、提炼自康斯坦丁龙骨的火元素炼金杀器「火之牙（焚烧之血）」、校董会最高权限白卡及罗马银行地下八百米防核金库酸液琥珀封锁系统","形态":[{"常态":[13],"峰值":[13],"条件":"远程调度校董会白卡、康斯坦丁贤者之石武装与全球家族情报网控局时","六维":["强","强","中","中","强","极强"]}]},"4A":{"档位":"T2","种属":"混血种｜A级王牌世家高纯血统（虽因早年伤病常拄手杖、足不出户坐镇罗马办公，实则潜修日本东密手印与西洋击剑合流的顶尖武技）","能力":"高阶空气限制型言灵（展开领域后可将周遭空气化作粘稠胶质大幅迟滞敌人动作）及日本东密「外狮子印」秘术激发法","武装":"藏有锋利西洋刺剑的贵族手杖（杖剑）、提炼自康斯坦丁龙骨的火元素炼金杀器「火之牙（焚烧之血）」、校董会最高权限白卡及罗马银行地下八百米防核金库酸液琥珀封锁系统","形态":[{"常态":[13],"峰值":[14],"条件":"率骨质化精锐保镖死战白衣死神并授权熔毁万亿黄金储备锁死金库时","六维":["强","强","中","中","强","极强"]}]},"4B":{"档位":"T2","种属":"混血种｜A级王牌世家高纯血统（虽因早年伤病常拄手杖、足不出户坐镇罗马办公，实则潜修日本东密手印与西洋击剑合流的顶尖武技）","能力":"高阶空气限制型言灵（展开领域后可将周遭空气化作粘稠胶质大幅迟滞敌人动作）及日本东密「外狮子印」秘术激发法","武装":"黑檀杖剑、康斯坦丁「火之牙」炼金炸弹与金库强酸琥珀封锁系统","形态":[{"常态":[13],"峰值":[14],"条件":"假跪诱敌突结东密外狮子印拔杖剑展开粘稠空气领域刺敌并投火之牙灌酸同归时","六维":["强·东密杖剑","强·粘稠空气领域","中","中","强","极强"]}]}},"苏小妍":{"0":{"档位":"T2","种属":"普通人类（无龙族血统，对混血种与尼伯龙根世界一无所知）","能力":"无","武装":"无（日常随身仅带名牌手袋、巧克力糖果或偷偷藏起解馋的小酒壶）","形态":[{"常态":[0],"峰值":[0],"条件":"日常健康状态无任何超凡血统与格斗训练加持时","六维":["无","无","弱","弱","弱·母爱执念","无"]}]},"2":{"档位":"T2","种属":"普通人类（无龙族血统，对混血种与尼伯龙根世界一无所知）","能力":"无","武装":"无（日常随身仅带名牌手袋、巧克力糖果或偷偷藏起解馋的小酒壶）","形态":[{"常态":[0],"峰值":[0],"条件":"日常健康状态无任何超凡血统与格斗训练加持时","六维":["无","无","弱","弱","弱·母爱执念","无"]}]},"4A":{"档位":"T2","种属":"普通人类（无龙族血统，对混血种与尼伯龙根世界一无所知）","能力":"无","武装":"无（日常随身仅带名牌手袋、巧克力糖果或偷偷藏起解馋的小酒壶）","形态":[{"常态":[0],"峰值":[0],"条件":"日常健康状态无任何超凡血统与格斗训练加持时","六维":["无","无","弱","弱","弱·母爱执念","无"]}]},"4B":{"档位":"T2","种属":"普通人类（无龙族血统，对混血种与尼伯龙根世界一无所知）","能力":"无","武装":"无（日常随身仅带名牌手袋、巧克力糖果或偷偷藏起解馋的小酒壶）","形态":[{"常态":[0],"峰值":[0],"条件":"日常健康状态无任何超凡血统与格斗训练加持时","六维":["无","无","弱","弱","弱·母爱执念","无"]}]}},"维多利亚·斯诺顿":{"4A":{"档位":"T2","种属":"混血种｜英国古老贵族混血世家B+级血统","能力":"言灵·刹那（序列号72，可短时倍增自身神经反应与拔枪扣扳机速率，实现密集高速连射与精准锁敌）","武装":"双持格洛克手枪、SDM-R精确射手步枪；东京围猎期间执掌装备部特制三公里卫星直联智能制导重型狙击枪（配红外热成像瞄准头盔、贤者之石子弹及康斯坦丁骨骸火元素晶石弹）","形态":[{"常态":[7],"峰值":[8],"条件":"开启言灵·刹那配合双枪或精确步枪高速点射诱敌时","六维":["中","强·刹那速射","强","中","强·重狙制导","强"]}]},"5A":{"档位":"T2","种属":"混血种｜英国古老贵族混血世家B+级血统","能力":"言灵·刹那（序列号72，可短时倍增自身神经反应与拔枪扣扳机速率，实现密集高速连射与精准锁敌）","武装":"双持格洛克手枪、SDM-R精确射手步枪；东京围猎期间执掌装备部特制三公里卫星直联智能制导重型狙击枪（配红外热成像瞄准头盔、贤者之石子弹及康斯坦丁骨骸火元素晶石弹）","形态":[{"常态":[7],"峰值":[13],"条件":"架设装备部三公里卫星直联智能制导重狙装填贤者之石或火元素晶石弹远程猎杀时","六维":["中","强·刹那速射","强","中","强·重狙制导","强"]}]},"4B":{"档位":"T2","种属":"混血种｜英国古老贵族混血世家B+级血统","能力":"言灵·刹那（序列号72，可短时倍增自身神经反应与拔枪扣扳机速率，实现密集高速连射与精准锁敌）","武装":"双持格洛克手枪、SDM-R精确射手步枪；东京围猎期间执掌装备部特制三公里卫星直联智能制导重型狙击枪（配红外热成像瞄准头盔、贤者之石子弹及康斯坦丁骨骸火元素晶石弹）","形态":[{"常态":[7],"峰值":[8],"条件":"开启言灵·刹那配合双枪或精确步枪高速点射诱敌时","六维":["中","强·刹那速射","强","中","强·重狙制导","强"]}]}},"风魔小太郎":{"3":{"档位":"T2","种属":"混血种｜白王血裔（蛇岐八家外五家历代传承的高纯度古流忍者血脉）","能力":"风魔一族古流忍术与气息隐匿暗杀术（擅长潜伏侦察、高速攀跃与近身短刃割喉）","武装":"家主贴身切腹白鞘怀剑（短刀）、忍者战术暗器；绝境断后时亦敢徒手抱起引燃的汽油桶发起同归冲锋","形态":[{"常态":[9],"峰值":[11],"条件":"拔出切腹怀剑杀穿猛鬼众蛙人阵线或浑身浴血抱燃桶决死突击时","六维":["强·古流短刃忍术","中","强·忍者身法","中·年迈","强·玉石俱焚意志","极强"]}]}},"上杉越":{"0":{"档位":"T2","种属":"混血种｜白王血裔·正统自然「皇」（中日法三国混血，未经基因试管改造而自然降生的最高阶人形巨龙，纯粹血统强度与龙骨肉身凌驾于试管双子之上，晚年全身器官衰竭三十年仍凭皇血强行吊命）","能力":"禁忌言灵·黑日（超越言灵周期表常规序列的皇血极意，高速吞噬空气制造超高温低压黑色日轮力场将卷入万物炭化粉化，施术者陨落瞬间坍缩为吞没一切的超高引力场，唯后背留有防御盲区）；融会贯通全日本古流剑术，可开启坚韧逼近纯血龙躯的「龙骨状态」","武装":"日常仅执拉面竹筷与汤勺；披挂出征时背负一整袋和泉守兼定、三日月宗近、唐样大刀等日本国宝级古名刀（随手用废即弃），并能零排斥瞬间唤醒驾驭炼金神兵「七宗罪」之暴怒与贪婪","形态":[{"常态":[16],"峰值":[18],"条件":"开启正统皇血龙骨状态燃烧生命展开最强禁忌言灵·黑日坍缩时","六维":["极强·融通日本古流刀术","极强·黑日湮灭坍缩","强","极强·正统皇龙骨","强·零排斥唤醒七宗罪","强"]}]},"3":{"档位":"T2","种属":"混血种｜白王血裔·正统自然「皇」（中日法三国混血，未经基因试管改造而自然降生的最高阶人形巨龙，纯粹血统强度与龙骨肉身凌驾于试管双子之上，晚年全身器官衰竭三十年仍凭皇血强行吊命）","能力":"禁忌言灵·黑日（超越言灵周期表常规序列的皇血极意，高速吞噬空气制造超高温低压黑色日轮力场将卷入万物炭化粉化，施术者陨落瞬间坍缩为吞没一切的超高引力场，唯后背留有防御盲区）；融会贯通全日本古流剑术，可开启坚韧逼近纯血龙躯的「龙骨状态」","武装":"日常仅执拉面竹筷与汤勺；披挂出征时背负一整袋和泉守兼定、三日月宗近、唐样大刀等日本国宝级古名刀（随手用废即弃），并能零排斥瞬间唤醒驾驭炼金神兵「七宗罪」之暴怒与贪婪","形态":[{"常态":[17],"峰值":[18],"条件":"开启正统皇血龙骨状态燃烧生命展开最强禁忌言灵·黑日坍缩时","六维":["极强·融通日本古流刀术","极强·黑日湮灭坍缩","强","极强·正统皇龙骨","强·零排斥唤醒七宗罪","强"]}]}},"伊莎贝尔":{"4A":{"档位":"T2","种属":"混血种｜西班牙混血世家B级高阶精锐血统","能力":"失传古西班牙战舞近身搏杀术（将佛朗明哥式的凌厉旋转步法融入高爆发旋踢与突袭锁技）","武装":"平时驾驶敞篷布加迪威龙处理学生会公务；狩猎外勤期配备战术防毒面具、执行部制式冲锋枪及武装直升机重火力指挥终端","形态":[{"常态":[8],"峰值":[8],"条件":"施展古西班牙战舞步法近身旋踢突袭配合战术枪械作战时","六维":["强·古西班牙战舞旋踢","中","强·舞步身法","中","中","强·临危夺权决断"]}]},"5A":{"档位":"T2","种属":"混血种｜西班牙混血世家B级高阶精锐血统","能力":"失传古西班牙战舞近身搏杀术（将佛朗明哥式的凌厉旋转步法融入高爆发旋踢与突袭锁技）","武装":"平时驾驶敞篷布加迪威龙处理学生会公务；狩猎外勤期配备战术防毒面具、执行部制式冲锋枪及武装直升机重火力指挥终端","形态":[{"常态":[8],"峰值":[8],"条件":"施展古西班牙战舞步法近身旋踢突袭配合战术枪械作战时","六维":["强·古西班牙战舞旋踢","中","强·舞步身法","中","中","强·临危夺权决断"]}]},"4B":{"档位":"T2","种属":"混血种｜西班牙混血世家B级高阶精锐血统","能力":"失传古西班牙战舞近身搏杀术（将佛朗明哥式的凌厉旋转步法融入高爆发旋踢与突袭锁技）","武装":"平时驾驶敞篷布加迪威龙处理学生会公务；狩猎外勤期配备战术防毒面具、执行部制式冲锋枪及武装直升机重火力指挥终端","形态":[{"常态":[8],"峰值":[8],"条件":"施展古西班牙战舞步法近身旋踢突袭配合战术枪械作战时","六维":["强·古西班牙战舞旋踢","中","强·舞步身法","中","中","强·临危夺权决断"]}]}},"文森特·冯·安德烈斯":{"4A":{"档位":"T2","种属":"混血种｜受1943年北极神国之门外溢力量洗礼延寿的B级高阶混血种（苟活近百岁仍保有超常记牌算力与混血体魄，实则外强中干）","能力":"超常瞬时记忆心算力（可在赌场精准记下八副扑克牌序列）；掌控破冰船圣女克隆体惩戒密钥与底舱水银镇压机关","武装":"电动代步轮椅、武装侍女及女武神护卫队、惩罚克隆圣女的皮鞭，以及封存二战北极神门航迹星图的黑木秘匣","形态":[{"常态":[8],"峰值":[8],"条件":"依仗神门洗礼延寿的混血体魄调度破冰船武装护卫与底舱水银机关时","六维":["弱·年迈佝偻","中","弱·依赖轮椅","中·神门延寿","强·八副记牌与克隆看守","中·欺软怕硬"]}]},"4B":{"档位":"T2","种属":"混血种｜受1943年北极神国之门外溢力量洗礼延寿的B级高阶混血种（苟活近百岁仍保有超常记牌算力与混血体魄，实则外强中干）","能力":"超常瞬时记忆心算力（可在赌场精准记下八副扑克牌序列）；掌控破冰船圣女克隆体惩戒密钥与底舱水银镇压机关","武装":"电动代步轮椅、武装侍女及女武神护卫队、惩罚克隆圣女的皮鞭，以及封存二战北极神门航迹星图的黑木秘匣","形态":[{"常态":[8],"峰值":[8],"条件":"依仗神门洗礼延寿的混血体魄调度破冰船武装护卫与底舱水银机关时","六维":["弱·年迈佝偻","中","弱·依赖轮椅","中·神门延寿","强·八副记牌与克隆看守","中·欺软怕硬"]}]}},"婶婶":{"1":{"档位":"T2","种属":"普通人类（无任何龙族血统，百分百现实市井烟火气代表）","能力":"无（拥有令少年路明非闻声秒怂的六年屋檐余威与麻将桌狮吼功）","武装":"锅铲、盐罐、麻将牌及给醉酒老公灌姜茶的漏斗","形态":[{"常态":[0],"峰值":[0],"条件":"以为侄子在日本遭黑社会毒手时冲入防暴警群捶打警察撒泼讨命态","六维":["无·盐罐锅铲","无","弱","弱","弱·市井泼辣","无"]}]},"2":{"档位":"T2","种属":"普通人类（无任何龙族血统，百分百现实市井烟火气代表）","能力":"无（拥有令少年路明非闻声秒怂的六年屋檐余威与麻将桌狮吼功）","武装":"锅铲、盐罐、麻将牌及给醉酒老公灌姜茶的漏斗","形态":[{"常态":[0],"峰值":[0],"条件":"以为侄子在日本遭黑社会毒手时冲入防暴警群捶打警察撒泼讨命态","六维":["无·盐罐锅铲","无","弱","弱","弱·市井泼辣","无"]}]},"3":{"档位":"T2","种属":"普通人类（无任何龙族血统，百分百现实市井烟火气代表）","能力":"无（拥有令少年路明非闻声秒怂的六年屋檐余威与麻将桌狮吼功）","武装":"锅铲、盐罐、麻将牌及给醉酒老公灌姜茶的漏斗","形态":[{"常态":[0],"峰值":[0],"条件":"以为侄子在日本遭黑社会毒手时冲入防暴警群捶打警察撒泼讨命态","六维":["无·盐罐锅铲","无","弱","弱","弱·市井泼辣","无"]}]},"4A":{"档位":"T2","种属":"普通人类（无任何龙族血统，百分百现实市井烟火气代表）","能力":"无（拥有令少年路明非闻声秒怂的六年屋檐余威与麻将桌狮吼功）","武装":"锅铲、盐罐、麻将牌及给醉酒老公灌姜茶的漏斗","形态":[{"常态":[0],"峰值":[0],"条件":"以为侄子在日本遭黑社会毒手时冲入防暴警群捶打警察撒泼讨命态","六维":["无·盐罐锅铲","无","弱","弱","弱·市井泼辣","无"]}]},"4B":{"档位":"T2","种属":"普通人类（无任何龙族血统，百分百现实市井烟火气代表）","能力":"无（拥有令少年路明非闻声秒怂的六年屋檐余威与麻将桌狮吼功）","武装":"锅铲、盐罐、麻将牌及给醉酒老公灌姜茶的漏斗","形态":[{"常态":[0],"峰值":[0],"条件":"以为侄子在日本遭黑社会毒手时冲入防暴警群捶打警察撒泼讨命态","六维":["无·盐罐锅铲","无","弱","弱","弱·市井泼辣","无"]}]}},"庞贝·加图索":{"0":{"档位":"T2","种属":"混血种｜加图索家族嫡系超凡血统（平日装作沉迷女色的花花公子种马，实则深藏与昂热同源的时间系绝顶血统底蕴，无形屏障足以不动声色抵消嗜龙血者贝奥武夫的全开威压）","能力":"高阶时间系言灵·时间零级隐秘权能与无形力场屏障（深藏不露，唯在英灵殿逼宫与压服长老团时偶露峥嵘）","武装":"本人日常不佩刀枪，仅把玩昂热式最高权限黑卡；战略层面执掌加图索家族与俄航天局联合研制的1020公里极轨天基动能武器「天谴（达摩克利斯之剑）」及跨国调动攻击核潜艇舰队的世俗霸权","形态":[{"常态":[13],"峰值":[15],"条件":"卸下纨绔伪装展露加图索家主隐藏的时间零级血统底蕴与无形威压屏障时","六维":["强·深藏不露","强·时间系高阶底蕴","极强","强·无形力场抵威压","极强·天基战略与地球物理","极强·老狐狸政略"]}]},"3":{"档位":"T2","种属":"混血种｜加图索家族嫡系超凡血统（平日装作沉迷女色的花花公子种马，实则深藏与昂热同源的时间系绝顶血统底蕴，无形屏障足以不动声色抵消嗜龙血者贝奥武夫的全开威压）","能力":"高阶时间系言灵·时间零级隐秘权能与无形力场屏障（深藏不露，唯在英灵殿逼宫与压服长老团时偶露峥嵘）","武装":"本人日常不佩刀枪，仅把玩昂热式最高权限黑卡；战略层面执掌加图索家族与俄航天局联合研制的1020公里极轨天基动能武器「天谴（达摩克利斯之剑）」及跨国调动攻击核潜艇舰队的世俗霸权","形态":[{"常态":[13],"峰值":[15],"条件":"卸下纨绔伪装展露加图索家主隐藏的时间零级血统底蕴与无形威压屏障时","六维":["强·深藏不露","强·时间系高阶底蕴","极强","强·无形力场抵威压","极强·天基战略与地球物理","极强·老狐狸政略"]}]},"4A":{"档位":"T2","种属":"混血种｜加图索家族嫡系超凡血统（平日装作沉迷女色的花花公子种马，实则深藏与昂热同源的时间系绝顶血统底蕴，无形屏障足以不动声色抵消嗜龙血者贝奥武夫的全开威压）","能力":"高阶时间系言灵·时间零级隐秘权能与无形力场屏障（深藏不露，唯在英灵殿逼宫与压服长老团时偶露峥嵘）","武装":"本人日常不佩刀枪，仅把玩昂热式最高权限黑卡；战略层面执掌加图索家族与俄航天局联合研制的1020公里极轨天基动能武器「天谴（达摩克利斯之剑）」及跨国调动攻击核潜艇舰队的世俗霸权","形态":[{"常态":[13],"峰值":[15],"条件":"卸下纨绔伪装展露加图索家主隐藏的时间零级血统底蕴与无形威压屏障时","六维":["强·深藏不露","强·时间系高阶底蕴","极强","强·无形力场抵威压","极强·天基战略与地球物理","极强·老狐狸政略"]}]},"5A":{"档位":"T2","种属":"混血种｜加图索家族嫡系超凡血统（平日装作沉迷女色的花花公子种马，实则深藏与昂热同源的时间系绝顶血统底蕴，无形屏障足以不动声色抵消嗜龙血者贝奥武夫的全开威压）","能力":"高阶时间系言灵·时间零级隐秘权能与无形力场屏障（深藏不露，唯在英灵殿逼宫与压服长老团时偶露峥嵘）","武装":"本人日常不佩刀枪，仅把玩昂热式最高权限黑卡；战略层面执掌加图索家族与俄航天局联合研制的1020公里极轨天基动能武器「天谴（达摩克利斯之剑）」及跨国调动攻击核潜艇舰队的世俗霸权","形态":[{"常态":[13],"峰值":[15],"条件":"卸下纨绔伪装展露加图索家主隐藏的时间零级血统底蕴与无形威压屏障时","六维":["强·深藏不露","强·时间系高阶底蕴","极强","强·无形力场抵威压","极强·天基战略与地球物理","极强·老狐狸政略"]}]},"4B":{"档位":"T2","种属":"混血种｜加图索家族嫡系超凡血统（平日装作沉迷女色的花花公子种马，实则深藏与昂热同源的时间系绝顶血统底蕴，无形屏障足以不动声色抵消嗜龙血者贝奥武夫的全开威压）","能力":"高阶时间系言灵·时间零级隐秘权能与无形力场屏障（深藏不露，唯在英灵殿逼宫与压服长老团时偶露峥嵘）","武装":"本人日常不佩刀枪，仅把玩昂热式最高权限黑卡；战略层面执掌加图索家族与俄航天局联合研制的1020公里极轨天基动能武器「天谴（达摩克利斯之剑）」及跨国调动攻击核潜艇舰队的世俗霸权","形态":[{"常态":[13],"峰值":[15],"条件":"卸下纨绔伪装展露加图索家主隐藏的时间零级血统底蕴与无形威压屏障时","六维":["强·深藏不露","强·时间系高阶底蕴","极强","强·无形力场抵威压","极强·天基战略与地球物理","极强·老狐狸政略"]}]}},"雪":{"5A":{"档位":"T2","种属":"混血种｜极高危原生神秘龙裔血统（受「落日地」远古神明气息与冰海惨剧刺激觉醒，威压令五首海德拉幼蛇群天生畏惧退避，无需龙文即可凭母语吼出范围咒杀言灵）","能力":"死字声波言灵（类似序列号111至高杀伐言灵·审判的原生母语诅咒，无需吟唱龙文，仅凭爱斯基摩语吼出高亢“死”字即可穿透全舰钢铁舱壁直击生物意识与脏器，瞬灭千百条龙血幼蛇并震退成年巨蛇群，过近的普通人类亦会遭受脏器延迟灰化的致命余波）","武装":"随身紧握一枚拆掉引信芯子的旧手榴弹（后期扎束北极熊皮腰别长柄手榴弹以备随时自尽免落神手）；心脏主动脉被施耐德安排植入铂金细丝微创「动脉锁」","形态":[{"常态":[11],"峰值":[14],"条件":"为护阿巴斯燃起金瞳爆发死字声波言灵瞬灭海德拉千百幼蛇并震退全船巨蛇群时","六维":["弱·幼女体格与野性撕咬","极强·无差别死字声波咒杀","中","中","强·龙威慑蛇","弱·原始猎人直觉"]}]}},"宫本志雄":{"3":{"档位":"T2","种属":"混血种｜白王血裔（蛇岐八家外五家技术派高血统家主，偏向科研与炼金工程专精，单兵武力在众家主中相对薄弱）","能力":"未知（专精炼金军工改造、深海抗压装备研发、地质声波探测及重型工程机械极限超载操控）","武装":"家主礼仪佩刀（红井督战时获赐大家长信物名刀「菊一文字则宗」）；主持研发悬浮平面钢珠深水炸弹网、记忆金属改装版「迪里雅斯特号」深潜器，以及红井屠神五千吨水银池配3000摄氏度铝热剂燃烧弹与120吨超级掘进机系统","形态":[{"常态":[9],"峰值":[9],"条件":"佩戴名刀菊一文字则宗立于红井一线超载操控百吨超级掘进机决死凿岩时","六维":["中·学者家主","中","中","中","极强·岩流炼金军工与屠神工程","极强·双声波破局智将"]}]}},"樱井七海":{"3":{"档位":"T2","种属":"混血种｜白王血裔（蛇岐八家外五家掌管政商财权与监察的高纯度女家主血统）","能力":"未知（精通日本古流剑道居合与近身刀术体技，徒手一记刀术耳光「右雉」即可扇懵疏于防备的高阶混血种）","武装":"家主贴身切腹白鞘怀剑；继任代理大家长后执掌红鞘白木装家传太刀，统率蛇岐八家残部精锐与暴走族机车军团","形态":[{"常态":[9],"峰值":[9],"条件":"拔出切腹怀剑护卫源稚生杀出高天原重围时","六维":["强·古流刀术右雉","中","强","中","强·豪门铁腕与黑道大义","强·政商调度与全局决断"]}]},"5A":{"档位":"T2","种属":"混血种｜白王血裔（蛇岐八家外五家掌管政商财权与监察的高纯度女家主血统）","能力":"未知（精通日本古流剑道居合与近身刀术体技，徒手一记刀术耳光「右雉」即可扇懵疏于防备的高阶混血种）","武装":"家主贴身切腹白鞘怀剑；继任代理大家长后执掌红鞘白木装家传太刀，统率蛇岐八家残部精锐与暴走族机车军团","形态":[{"常态":[11],"峰值":[11],"条件":"提红鞘白木太刀率蛇岐八家全军与暴走族机车队雨夜封院死保陈墨瞳时","六维":["强·古流刀术右雉","中","强","中","强·豪门铁腕与黑道大义","强·政商调度与全局决断"]}]}},"邵一峰":{"4A":{"档位":"T2","种属":"普通人类（无龙族血统，曾接受过诺诺四十八小时记忆消除针剂善后）","能力":"无","武装":"无（坐拥红色法拉利、无牌德国走私越野房车、黑太子集团铂金名片及私人高端医疗诊所资源）","形态":[{"常态":[0],"峰值":[0],"条件":"日常状态无任何龙血言灵与格斗训练加持时","六维":["无","无","弱","弱","无","无"]}]},"5A":{"档位":"T2","种属":"普通人类（无龙族血统，曾接受过诺诺四十八小时记忆消除针剂善后）","能力":"无","武装":"无（坐拥红色法拉利、无牌德国走私越野房车、黑太子集团铂金名片及私人高端医疗诊所资源）","形态":[{"常态":[0],"峰值":[0],"条件":"日常状态无任何龙血言灵与格斗训练加持时","六维":["无","无","弱","弱","无","无"]}]},"4B":{"档位":"T2","种属":"普通人类（无龙族血统，曾接受过诺诺四十八小时记忆消除针剂善后）","能力":"无","武装":"无（坐拥红色法拉利、无牌德国走私越野房车、黑太子集团铂金名片及私人高端医疗诊所资源）","形态":[{"常态":[0],"峰值":[0],"条件":"日常状态无任何龙血言灵与格斗训练加持时","六维":["无","无","弱","弱","无","无"]}]}},"冈萨雷斯":{"4A":{"档位":"T2","种属":"混血种｜卡塞尔学院C级常规混血血统（无显赫贵族家世与顶尖杀伐言灵，胜在观察敏锐与绝境舍身血性）","能力":"未知（专精高倍光学观察索敌、战术越野驾驶与小队重火力协同）","武装":"高倍军用望远镜、执行部制式手枪与冲锋枪（装填弗里嘉麻醉弹或实弹）、战术越野接应车辆","形态":[{"常态":[7],"峰值":[8],"条件":"克服高阶龙威恐惧飞身舍命护住搭档或参与狩猎组重火力索降协同时","六维":["中·舍身抱腿","弱","中·战术驾驶","中","强·克服龙威勇气","强·观察索敌与接应"]}]},"5A":{"档位":"T2","种属":"混血种｜卡塞尔学院C级常规混血血统（无显赫贵族家世与顶尖杀伐言灵，胜在观察敏锐与绝境舍身血性）","能力":"未知（专精高倍光学观察索敌、战术越野驾驶与小队重火力协同）","武装":"高倍军用望远镜、执行部制式手枪与冲锋枪（装填弗里嘉麻醉弹或实弹）、战术越野接应车辆","形态":[{"常态":[7],"峰值":[8],"条件":"克服高阶龙威恐惧飞身舍命护住搭档或参与狩猎组重火力索降协同时","六维":["中·舍身抱腿","弱","中·战术驾驶","中","强·克服龙威勇气","强·观察索敌与接应"]}]},"4B":{"档位":"T2","种属":"混血种｜卡塞尔学院C级常规混血血统（无显赫贵族家世与顶尖杀伐言灵，胜在观察敏锐与绝境舍身血性）","能力":"未知（专精高倍光学观察索敌、战术越野驾驶与小队重火力协同）","武装":"高倍军用望远镜、执行部制式手枪与冲锋枪（装填弗里嘉麻醉弹或实弹）、战术越野接应车辆","形态":[{"常态":[7],"峰值":[8],"条件":"克服高阶龙威恐惧飞身舍命护住搭档或参与狩猎组重火力索降协同时","六维":["中·舍身抱腿","弱","中·战术驾驶","中","强·克服龙威勇气","强·观察索敌与接应"]}]}},"图灵":{"4A":{"档位":"T2","种属":"混血种｜秘党古老世家B级高阶延寿混血血统（凭高纯度血统与现代医疗休眠技术存活逾百岁，偏向智略推演与高层议事决策，非一线冲锋武斗派）","能力":"未知（深谙电子网络逻辑、言灵机制推演与全球战略风险管控）","武装":"秘党元老最高权限表决黑卡；决策层面与贝奥武夫、范德比尔特共同执掌战争人格EVA调度权及全球秘党分部动员令","形态":[{"常态":[7],"峰值":[7],"条件":"坐镇卡塞尔学院英灵殿参与元老会最高战时戒严与跨国督战决策时","六维":["弱·百岁高龄","中","弱","中·混血长寿","强·网络与战略洞察","强·全局审慎制衡"]}]},"5A":{"档位":"T2","种属":"混血种｜秘党古老世家B级高阶延寿混血血统（凭高纯度血统与现代医疗休眠技术存活逾百岁，偏向智略推演与高层议事决策，非一线冲锋武斗派）","能力":"未知（深谙电子网络逻辑、言灵机制推演与全球战略风险管控）","武装":"秘党元老最高权限表决黑卡；决策层面与贝奥武夫、范德比尔特共同执掌战争人格EVA调度权及全球秘党分部动员令","形态":[{"常态":[7],"峰值":[7],"条件":"坐镇卡塞尔学院英灵殿参与元老会最高战时戒严与跨国督战决策时","六维":["弱·百岁高龄","中","弱","中·混血长寿","强·网络与战略洞察","强·全局审慎制衡"]}]}},"梅涅克·卡塞尔":{"0":{"档位":"T2","种属":"混血种｜秘党青年一代最强超A级混血血统（黄金瞳过于炽烈常年需戴茶色眼镜遮掩；掌握深度暴血秘术，不仅可免疫初代种龙威跪拜压制并维持近一小时巅峰战力，更能突破人形极限在背后生出铁青色龙类膜翼）","能力":"言灵·莱茵（序列号112，超越常规混血种承载极限的毁灭性高危言灵，引爆瞬间释放堪比小型战术核爆的光热冲击波与空间撕裂伟力，施展即意味着与强敌同归于尽）","武装":"十八世纪失传的奥斯曼帝国冷锻花纹钢特长「亚特坎长刀」（泛幽蓝微光，其折断的陨铁刀头后被昂热重铸为随身折刀传承百年），辅以浸渍银汞毒剂的犍陀罗花纹枪弹防线","形态":[{"常态":[14],"峰值":[18],"条件":"开启深度暴血生出铁青膜翼并引爆序列112毁灭言灵·莱茵与复苏初代种李雾月同归殉道时","六维":["极强·亚特坎冷锻长刀","极强·序列112莱茵同归","极强·膜翼暴血","强·免疫龙威维持一小时","极强·狮心薪火意志","强"]}]}},"犬山贺":{"0":{"档位":"T2","种属":"混血种｜白王血裔（皇血之下蛇岐八家顶尖高纯度混血种，晚年血统趋向鬼化临界）","能力":"言灵·刹那（序列号72，青铜与火之王／天空与风之王复合极速言灵，毕生在昂热仇恨教育鞭策下苦修推至八阶256倍超音速极限，超负荷释放会令衰老骨骼与肌肉寸寸崩裂）","武装":"日本古流炼金铭刀（居合拔刀斩配置，私藏名剑「一文字则宗」赠师切磋）与家主黑纹羽织礼服","形态":[{"常态":[13],"峰值":[15],"条件":"强行开启八阶256倍言灵·刹那突破音障施展居合极速拔刀斩时","六维":["极强·居合拔刀","强·八阶神速","极强·破音速","中·年迈","中","极强"]}]},"3":{"档位":"T2","种属":"混血种｜白王血裔（皇血之下蛇岐八家顶尖高纯度混血种，晚年血统趋向鬼化临界）","能力":"言灵·刹那（序列号72，青铜与火之王／天空与风之王复合极速言灵，毕生在昂热仇恨教育鞭策下苦修推至八阶256倍超音速极限，超负荷释放会令衰老骨骼与肌肉寸寸崩裂）","武装":"日本古流炼金铭刀（居合拔刀斩配置，私藏名剑「一文字则宗」赠师切磋）与家主黑纹羽织礼服","形态":[{"常态":[13],"峰值":[15],"条件":"强行开启八阶256倍言灵·刹那突破音障施展居合极速拔刀斩时","六维":["极强·居合拔刀","强·八阶神速","极强·破音速","中·年迈","中","极强"]}]}},"藤原信之介":{"5A":{"档位":"T2","种属":"混血种｜加图索长老团暗藏的超A级门槛刺客血统（天生一张人畜无害的娃娃脸极具欺骗性，言灵位阶极高但纯粹肉体肌力并不出众）","能力":"言灵·时间零（序列号84，与校长昂热同序列的超高阶时间系言灵，可大幅压缩自身周围时间流速实现近乎瞬移的折刀必杀，唯领域压缩倍率与持续力尚不及百岁昂热）","武装":"刺客贴身炼金折刀、消音手枪，以及可暗中切入卡塞尔狩猎组最高指挥专用加密频道的通讯终端","形态":[{"常态":[13],"峰值":[15],"条件":"撕下唯诺伪装开启隐藏高阶言灵·时间零实施极速折刀斩首时","六维":["强·时间零折刀暗杀","极强·序列84时间零","极强·时间流速压缩","中·肉体肌力偏弱","强·绵里藏针潜伏","强·借刀杀人算计"]}]}},"路山彦":{"0":{"档位":"T2","种属":"混血种｜东方古老S／超A潜力路氏混血家族血统（在国内早有妻儿延续血脉；掌握狮心会禁忌「暴血」秘术，开启后全身刺破皮肤覆满铁青龙鳞，虽承受十倍银汞蒸气剧毒反噬仍能硬顶初代种王域）","能力":"言灵·镰鼬（序列号59，释放成群风妖全方位听风锁敌，配合双枪百发百中）→ 暴血进阶「言灵·吸血镰」（序列号71，将侦测风妖化为撕裂实体的狂暴风刃镰鼬群，可切入初代种浓雾王域近身搏杀）","武装":"梅涅克委托克虏伯枪械技师量身特制的大容量弹仓双支银色大口径左轮手枪（单轮可连续倾泻四十发浸渍银汞毒剂的犍陀罗花纹重弹，双枪齐发可同时贯穿两只飞鸟双目）","形态":[{"常态":[13],"峰值":[15],"条件":"开启暴血覆满铁青龙鳞令镰鼬进阶言灵·吸血镰顶住王域与十倍汞毒死锁龙王时","六维":["强·双枪近战与肉身锁翼","强·镰鼬进阶吸血镰","强·四十发双枪速射","强·铁青龙鳞硬抗穿心","极强·自毁双目破龙瞳","极强·师徒狙杀喂靶战术"]}]}},"汉高":{"2":{"档位":"T2","种属":"混血种｜欧洲古老贵族迁美超A级枪神血统（年逾百岁干枯瘦小、对外甚至夸大脑溢血半身偏瘫病情麻痹政敌，一旦拔枪仍具令整个混血种世界震栗的顶级杀伐威压）","能力":"言灵·圣裁（极高阶神秘杀伐言灵，连执掌时间零的昂热亦高度忌惮，配合双左轮可在极短时间窗口内打出锁定导弹尾翼与高速无人机的必杀弹道）","武装":"与昂热亚特坎折刀齐名的成名炼金双转轮手枪「德州拂晓」（三发大口径定制结构，装填刻有精密炼金花纹的0.5英寸马格努姆银弹）","形态":[{"常态":[14],"峰值":[15],"条件":"哪怕半身偏瘫平躺草地拔出炼金双左轮德州拂晓并发动高危言灵·圣裁极速精准射击时","六维":["中·百岁老牛仔","极强·高危言灵圣裁","极强·快手拔枪神射","中·年迈伪瘫","极强·德州拂晓与四维物理","极强·百年老狐狸"]}]},"5A":{"档位":"T2","种属":"混血种｜欧洲古老贵族迁美超A级枪神血统（年逾百岁干枯瘦小、对外甚至夸大脑溢血半身偏瘫病情麻痹政敌，一旦拔枪仍具令整个混血种世界震栗的顶级杀伐威压）","能力":"言灵·圣裁（极高阶神秘杀伐言灵，连执掌时间零的昂热亦高度忌惮，配合双左轮可在极短时间窗口内打出锁定导弹尾翼与高速无人机的必杀弹道）","武装":"与昂热亚特坎折刀齐名的成名炼金双转轮手枪「德州拂晓」（三发大口径定制结构，装填刻有精密炼金花纹的0.5英寸马格努姆银弹）","形态":[{"常态":[14],"峰值":[15],"条件":"哪怕半身偏瘫平躺草地拔出炼金双左轮德州拂晓并发动高危言灵·圣裁极速精准射击时","六维":["中·百岁老牛仔","极强·高危言灵圣裁","极强·快手拔枪神射","中·年迈伪瘫","极强·德州拂晓与四维物理","极强·百年老狐狸"]}]},"4B":{"档位":"T2","种属":"混血种｜欧洲古老贵族迁美超A级枪神血统（年逾百岁干枯瘦小、对外甚至夸大脑溢血半身偏瘫病情麻痹政敌，一旦拔枪仍具令整个混血种世界震栗的顶级杀伐威压）","能力":"言灵·圣裁（极高阶神秘杀伐言灵，连执掌时间零的昂热亦高度忌惮，配合双左轮可在极短时间窗口内打出锁定导弹尾翼与高速无人机的必杀弹道）","武装":"与昂热亚特坎折刀齐名的成名炼金双转轮手枪「德州拂晓」（三发大口径定制结构，装填刻有精密炼金花纹的0.5英寸马格努姆银弹）","形态":[{"常态":[14],"峰值":[15],"条件":"哪怕半身偏瘫平躺草地拔出炼金双左轮德州拂晓并发动高危言灵·圣裁极速精准射击时","六维":["中·百岁老牛仔","极强·高危言灵圣裁","极强·快手拔枪神射","中·年迈伪瘫","极强·德州拂晓与四维物理","极强·百年老狐狸"]}]}},"楚天骄":{"0":{"档位":"T2","种属":"混血种｜秘党灰色名单顶尖超凡血统（执掌与校长昂热同源的时间系皇牌言灵，绝境断后时可激发周身蒸腾浓郁血红雾气、双目赤红的禁忌燃血杀招）","能力":"言灵·时间零（序列号84，大幅拖慢周遭空间时间流速，令暴雨、子弹与死侍群如慢放胶片般凝滞，配合250公里时速狂飙驾驶可实现刺门凌空腰斩群魔的神技）","武装":"炼金再生金属重铸并在京都祇园神社供奉十年养出凛冽刀气的无镡妖刀「御神刀·村雨」、改装防弹黑色迈巴赫62轿车，以及封存于工厂地下三层密室的全套卡塞尔装备部重军火箱（含手工刻制十字开花弹、长矛火箭筒、铝热剂纵火弹、乌兹冲锋枪与钛锰爪刀）","形态":[{"常态":[14],"峰值":[18],"条件":"2004台风夜高架桥开启言灵·时间零并燃血蒸腾红雾掷出村雨惊退八足神马逆伐奥丁断后时","六维":["极强·村雨拔刀与时间零","极强·序列84时间零","极强·250码人车合一","强·燃血死战","极强·百年红线推演与弑神孤勇","极强·灰色名单顶级特工"]}]},"4B":{"档位":"T2","种属":"混血种｜秘党灰色名单顶尖超凡血统（执掌与校长昂热同源的时间系皇牌言灵，绝境断后时可激发周身蒸腾浓郁血红雾气、双目赤红的禁忌燃血杀招）","能力":"言灵·时间零（序列号84，大幅拖慢周遭空间时间流速，令暴雨、子弹与死侍群如慢放胶片般凝滞，配合250公里时速狂飙驾驶可实现刺门凌空腰斩群魔的神技）","武装":"炼金再生金属重铸并在京都祇园神社供奉十年养出凛冽刀气的无镡妖刀「御神刀·村雨」、改装防弹黑色迈巴赫62轿车，以及封存于工厂地下三层密室的全套卡塞尔装备部重军火箱（含手工刻制十字开花弹、长矛火箭筒、铝热剂纵火弹、乌兹冲锋枪与钛锰爪刀）","形态":[{"常态":[14],"峰值":[18],"条件":"2004台风夜高架桥开启言灵·时间零并燃血蒸腾红雾掷出村雨惊退八足神马逆伐奥丁断后时","六维":["极强·村雨拔刀与时间零","极强·序列84时间零","极强·250码人车合一","强·燃血死战","极强·百年红线推演与弑神孤勇","极强·灰色名单顶级特工"]}]}},"康斯坦丁":{"0":{"档位":"T2","种属":"纯血龙族·初代种（四大君主青铜与火之王双生幼弟；因在骨殖瓶内被灰锡溶液提前腐蚀惊醒破茧，未及铸成完全体巨龙躯壳便以清秀孱弱的人类少年形态现世，血统位阶仍绝对凌驾于守夜人言灵·戒律之上）","能力":"无形控金暗火领域（周身两米环绕超高温金属支配力场，可熔穿厚重合金电梯门并将来袭钢芯弹与40毫米枪榴弹瞬间化作液态钢水护盾，唯额心第三只龙眼受创方会消散）及初代种本源级巨型「言灵·君焰」","武装":"无外置兵刃（肉身自带太阳表面级超高温熔岩裂纹、额心第三只金色龙眼，绝境可撕裂少年脊背张开挡下数千发实弹的血肉龙翼；陨落后遗骸化为蕴含纯粹火元素晶体的「龙骨十字」）","形态":[{"常态":[21],"峰值":[21],"条件":"周身张开两米控金暗火领域释放本源君焰或撕裂后背张开双翼硬抗万弹护兄时","六维":["中·孱弱少年躯壳","极强·初代种本源君焰与熔金热场","强·展翼扑救","强·两米熔弹护盾与双翼挡弹","强·位格免疫戒律","弱·迷茫寻兄孩童心性"]}]},"1":{"档位":"T2","种属":"纯血龙族·初代种（四大君主青铜与火之王双生幼弟；因在骨殖瓶内被灰锡溶液提前腐蚀惊醒破茧，未及铸成完全体巨龙躯壳便以清秀孱弱的人类少年形态现世，血统位阶仍绝对凌驾于守夜人言灵·戒律之上）","能力":"无形控金暗火领域（周身两米环绕超高温金属支配力场，可熔穿厚重合金电梯门并将来袭钢芯弹与40毫米枪榴弹瞬间化作液态钢水护盾，唯额心第三只龙眼受创方会消散）及初代种本源级巨型「言灵·君焰」","武装":"无外置兵刃（肉身自带太阳表面级超高温熔岩裂纹、额心第三只金色龙眼，绝境可撕裂少年脊背张开挡下数千发实弹的血肉龙翼；陨落后遗骸化为蕴含纯粹火元素晶体的「龙骨十字」）","形态":[{"常态":[21],"峰值":[21],"条件":"周身张开两米控金暗火领域释放本源君焰或撕裂后背张开双翼硬抗万弹护兄时","六维":["中·孱弱少年躯壳","极强·初代种本源君焰与熔金热场","强·展翼扑救","强·两米熔弹护盾与双翼挡弹","强·位格免疫戒律","弱·迷茫寻兄孩童心性"]}]}},"李雾月":{"0":{"档位":"T2","种属":"纯血龙族·初代种（两心房一心室、全身约八百块高密度龙骨，曾被中国古术士以道教开旗咒银牌、锁心针银珠及二十余根朱砂锁魂钉封印千年脱水；初醒时尚处千年脱水恢复期，展翼全开后尽显初代种恐怖统治力）","能力":"初代种「王域」（周身自带直径两米的精神烈焰领域，普通言灵如镰鼬触之即如飞蛾扑火湮灭，上位龙威可直接令混血种窒息失语）与「龙之瞳」（直视即可凭绝对血统精神威压强制高阶混血种大脑空白跪伏），并能高速呼吸排解银汞蒸气毒素、催动毒雾风刃反杀","武装":"肉身即最强神兵（手背青鳞坚若冷锻花纹钢可卡住亚特坎折刀，破背展开的铁青色扇形膜翼硬抗近距银砂霰弹与四十发大口径银弹，膜翼边缘骨刺更可如暗器般脱离激射远程毙敌；苏醒片刻即学会运用近代烈性黑索炸药爆破突围）","形态":[{"常态":[19],"峰值":[20],"条件":"破封展满铁青膜翼张开精神烈焰王域与深度暴血梅涅克的言灵·莱茵死斗极值时","六维":["极强·八百龙骨与青鳞膜翼","极强·两米精神烈焰王域","极强·振翼升空与翼刺激射","极强·硬抗四十发银弹与排汞毒","极强·龙之瞳强制跪伏","极强·瞬通近代炸药与诱杀"]}]}},"芬里厄":{"2":{"档位":"T2","种属":"纯血龙族·初代种（体长三四十米、遍体覆盖青黑色金属巨鳞的完全体史前巨龙真身，日常后半截粗大脊椎尚处石化骨骼状态嵌连于山腹岩壁；虽生具零距离直接震碎高阶混血种心脏的初代种龙威与最顶级力量体魄，心智却停留在未满五岁的懵懂幼童阶段）","能力":"灭世言灵·湿婆业舞（序列号117，大地与山之王最高阶灭世权能；无需声音吟唱，纯凭巨龙腾空旋转的宏大舞姿在虚空书写龙文，吟舞期间周身自带焚灭轰飞一切闯入生灵的绝对毁灭结界，常规手段不可中断，唯路明非深度融合态上位权柄连喝三声“撤销”方可强行碾碎）","武装":"三四十米青黑金属鳞甲巨躯、撕裂音障的火色音锥肉搏巨爪、七八米长的黑蟒长舌（并非用来吞食妹妹，而是将夏弥遗体小心藏在口中保护）；窝棚内珍藏着大堆汽水瓶盖、薯片袋与一台播放《赌圣》的老式彩色电视机","形态":[{"常态":[24],"峰值":[28],"条件":"目睹妹妹夏弥惨死并未忍心吞噬其遗体、纯凭先天强悍君主血统与丧妹悲怒腾空全力展开灭世言灵·湿婆业舞时","六维":["极强·四十米金属巨龙破音速冲撞","极强·序列117湿婆业舞灭世结界","强·前半期嵌岩受限／腾空后音速对冲","极强·初代种青黑重鳞与副脑生命力","强·维持整座北京地铁尼伯龙根","弱·五岁幼童心智"]}]}},"叶胜":{"1":{"档位":"T3","种属":"混血种（学院B级高阶骨干专员）","能力":"言灵·蛇（序列号14，可在空气与水体中释放成千上万生物电流斥候探路索敌、构建五公里三维水下地图并实现无缆语音传讯，施展时体温心率骤降且无直接物理杀伤力）","武装":"执行部制式改装手枪（装填弗里嘉麻醉弹或炼金实弹）与深潜重装水下抗压维生服","形态":[{"常态":[8],"峰值":[8],"条件":"展开言灵·蛇五公里水下索敌配合制式炼金枪械深潜作战时","六维":["中","中·五公里水下侦察","中","中·开言灵时怕冷虚弱","强·感知测绘","强"]}]}},"奥列夫":{"4B":{"档位":"T3","种属":"普通人类（无龙族血统与言灵，依靠顶尖工程学素养与阿尔法特种作战经验直面深海古龙地狱）","能力":"","武装":"俄制军用自动步枪、C4高爆炸药、微型隐蔽侦察摄像头、防辐射重装防护服及反应堆化验绘图工具","形态":[{"常态":[2],"峰值":[2],"条件":"前阿尔法特种部队爆破老兵布设C4防线并死守核反应堆控制室时","六维":["弱·凡人极限","无","弱","弱","中·核动力工程与活体采样","强·特种爆破与卧底侦察"]}]}},"路鸣泽·堂弟":{"1":{"档位":"T3","种属":"普通人类（无任何龙族血统与超凡感知，与黑西装小魔鬼路鸣泽仅同名同姓而实非一人）","能力":"","武装":"无（日常仅拥戴电脑耳麦、智能手机与母亲买单的名牌休闲装）","形态":[{"常态":[0],"峰值":[0],"条件":"身高一米六体重一百六十斤的普通宅男学生日常状态","六维":["无","无","弱","弱","无","无"]}]},"2":{"档位":"T3","种属":"普通人类（无任何龙族血统与超凡感知，与黑西装小魔鬼路鸣泽仅同名同姓而实非一人）","能力":"","武装":"无（日常仅拥戴电脑耳麦、智能手机与母亲买单的名牌休闲装）","形态":[{"常态":[0],"峰值":[0],"条件":"身高一米六体重一百六十斤的普通宅男学生日常状态","六维":["无","无","弱","弱","无","无"]}]},"3":{"档位":"T3","种属":"普通人类（无任何龙族血统与超凡感知，与黑西装小魔鬼路鸣泽仅同名同姓而实非一人）","能力":"","武装":"无（日常仅拥戴电脑耳麦、智能手机与母亲买单的名牌休闲装）","形态":[{"常态":[0],"峰值":[0],"条件":"身高一米六体重一百六十斤的普通宅男学生日常状态","六维":["无","无","弱","弱","无","无"]}]}},"麻生真":{"3":{"档位":"T3","种属":"普通人类（无任何龙族血统，凭平凡少女的善良勇气在危急关头掩护卡塞尔三人组）","能力":"","武装":"无（随身仅带擦鞋工具箱、皱巴巴的打工零钱与野田寿所赠中指银戒）","形态":[{"常态":[0],"峰值":[0],"条件":"在暴走族铲车与火场绝境中镇定掩护同伴藏入铁柜的无血统少女状态","六维":["无","无","弱","弱","弱·纯粹善意","无"]}]}},"索尼娅":{"5A":{"档位":"T3","种属":"混血种（经脑死亡古龙血清定期注射转化延寿的后天低阶混血种，兼具前体操名将的敏捷身手）","能力":"无显著攻击言灵","武装":"贴身藏于裙下的小口径防卫手枪与锋利的纯银裁纸刀","形态":[{"常态":[7],"峰值":[7],"条件":"看穿爱人被害真相后假意拥抱以纯银裁纸刀背刺奥金涅茨心脏搏命时","六维":["中·体操柔韧暗刺","无","强·体操身法","弱·依赖血清续命","中·殉情决绝","中"]}]}},"龙马弦一郎":{"3":{"档位":"T3","种属":"混血种（白王血裔，蛇岐八家掌管军方联络与重火力防务的B级极限家主）","能力":"言灵未显露（专精现代陆空重火协同指挥与武士剑道）","武装":"家主制式日本刀、航空自卫队一等空佐指挥配枪及联动卡美拉雷达与木更津基地F-2战机中队的军方通讯终端","形态":[{"常态":[9],"峰值":[9],"条件":"统率250名自卫队官兵封锁红井公路及喉骨被咬碎绝境敲出摩尔斯电码示警时","六维":["中","中","中","强·断喉不倒钢铁意志","强·至死守职","极强·陆空导弹联防指挥"]}]}},"曼斯·龙德施泰特":{"1":{"档位":"T3","种属":"混血种（学院B级资深实战派教授）","能力":"言灵·不尘之地／进阶言灵·无尘之地（序列号81，可在百米深水高压下开辟无水真空球壳，全力催动时构筑由内而外的超高气压绝对防御屏障硬抗贴脸剧烈爆炸）","武装":"英制L115A3远程重型狙击步枪、胸前带透明护婴硬囊的特制重型潜水服、炼金水雷及古埃及红漆强酸锡瓶","形态":[{"常态":[7],"峰值":[8],"条件":"开启言灵·无尘之地硬抗贴脸爆炸并持L115A3重狙与三峡船闸设局腰斩十五米龙侍时","六维":["中","强·序列81无尘之地","中","极强·超高压真空护盾","强·古墓强酸诱饵战法","极强·舰船诱杀统帅"]}]}},"娜塔莎":{"5A":{"档位":"T3","种属":"混血种（避风港培育的顶尖A级王牌／准S潜力高纯度混血女战士，体魄强悍可单手轻松提携重型反器材狙击步枪）","能力":"高危杀伐言灵与精密神经体征监控辅助","武装":"大口径重型军用狙击步枪及避风港委员会直通战术对讲机","形态":[{"常态":[13],"峰值":[14],"条件":"随追击车队深入冰湖架设重型狙击步枪实施致命远程狙杀时","六维":["强·高纯度混血肌力","强","强","中","中·妒火易失控","中·重狙精确射击"]}]}},"老赫尔佐格博士":{"0":{"档位":"T3","种属":"普通人类（无龙族血统的老年人类科学家，依靠脑桥分裂手术与声波催眠手段奴役港内高危混血种孤儿）","能力":"","武装":"操控实验体双重人格的黑色催眠木梆、防卫手枪、通风管强效致幻剂开关及预埋港底的四十八枚高爆粉尘真空炸弹遥控器","形态":[{"常态":[0],"峰值":[0],"条件":"无龙血年迈科学家持手枪与黑色木梆操控脑桥分裂实验体威慑访客时","六维":["无·年迈凡人","无","弱","弱","强·龙血遗传学与木梆脑控技术","中·天鹅之死灭口毒计"]}]}},"酒德亚纪":{"1":{"档位":"T3","种属":"混血种（学院B级高阶外勤骨干专员）","能力":"言灵未显露（专精水下考古鉴定、古龙文拍摄取样与深潜战术协防）","武装":"执行部制式防卫枪械、水下高清强光龙文摄像机、深潜重型抗压维生服及毁卵炼金炸药盒","形态":[{"常态":[8],"峰值":[8],"条件":"三峡百米深水协防叶胜抵御激流并舍命将诺顿骨殖铜罐推上甲板时","六维":["中","中","中·深潜泳技","中","中·易受高阶古龙文灵视冲击","强·五年默契协防"]}]}},"藤原勘助":{"3":{"档位":"T3","种属":"混血种（混迹东京风月场的低阶E级混血种，无高阶攻击言灵，全凭相扑力士般的魁梧体魄护店控场）","能力":"","武装":"无（曾拎起两整箱现钞吓退追债黑道，日常仅佩麦克风或踩着47码特制高跟鞋登台）","形态":[{"常态":[3],"峰值":[3],"条件":"两米两百余斤壮汉发挥相扑级怪力举重若轻抱开巨型富婆解救后辈及维持夜店秩序时","六维":["弱·相扑体魄","无","弱","中·皮糙肉厚","无","弱·夜店圆滑控场"]}]}},"伊丽莎白·洛朗":{"2":{"档位":"T3","种属":"混血种（欧洲古老秘党贵族洛朗家族嫡系B级血统，深谙炼金术七大王国理论与秘党高密级血统工程档案）","能力":"","武装":"校董最高表决权印信（随身由家族精锐护卫随行，不直接参与一线肉搏）","形态":[{"常态":[7],"峰值":[7],"条件":"秘党洛朗家族女家主高血统贵族自卫及坐镇英灵殿与群青殿最高决策态","六维":["弱·贵族家主","中","中","中","强·精通炼金七大王国学识","强·校董会政治制衡"]}]},"4A":{"档位":"T3","种属":"混血种（欧洲古老秘党贵族洛朗家族嫡系B级血统，深谙炼金术七大王国理论与秘党高密级血统工程档案）","能力":"","武装":"校董最高表决权印信（随身由家族精锐护卫随行，不直接参与一线肉搏）","形态":[{"常态":[7],"峰值":[7],"条件":"秘党洛朗家族女家主高血统贵族自卫及坐镇英灵殿与群青殿最高决策态","六维":["弱·贵族家主","中","中","中","强·精通炼金七大王国学识","强·校董会政治制衡"]}]},"4B":{"档位":"T3","种属":"混血种（欧洲古老秘党贵族洛朗家族嫡系B级血统，深谙炼金术七大王国理论与秘党高密级血统工程档案）","能力":"","武装":"校董最高表决权印信（随身由家族精锐护卫随行，不直接参与一线肉搏）","形态":[{"常态":[7],"峰值":[7],"条件":"秘党洛朗家族女家主高血统贵族自卫及坐镇英灵殿与群青殿最高决策态","六维":["弱·贵族家主","中","中","中","强·精通炼金七大王国学识","强·校董会政治制衡"]}]}},"夏洛子爵":{"0":{"档位":"T3","种属":"混血种（欧洲秘党古老贵族高阶血统，曾将速度言灵推至八阶256倍神速纪录）","能力":"言灵·刹那（序列号72，可将自身时间感与动作速率按2的幂次倍增，眨眼间完成繁琐的前膛燧发枪火药与纯银弹丸装填，系时间零的同源前置速度言灵）","武装":"祖传雕花前膛燧发手枪与近代转轮手枪双枪配置（装填纯银弹丸与银汞毒弹）","形态":[{"常态":[9],"峰值":[11],"条件":"齿叼纯银弹丸立于暴雨马车辕头开启高阶言灵·刹那一人威慑数百死侍并双枪清剿敌群时","六维":["中·年迈","强·高阶言灵刹那","极强·眨眼装填神速点射","中·苍老之躯","强·老派贵族死战风骨","极强·百年猎龙宿将"]}]}},"富山雅史":{"1":{"档位":"T3","种属":"混血种（学院学术与辅助系E级教员，凭高阶精神催眠言灵承担全院保密洗脑与心理危机干预重任）","能力":"言灵·修普诺斯（高阶精神催眠与记忆重塑言灵，配合倒走怀表与乐声引导可令普通人乃至高阶混血种陷入深度催眠并定向改写或抹除记忆）","武装":"指针逆向倒走的银质雕花怀表、铜制小号、心理急救箱及弗里嘉麻醉训练枪","形态":[{"常态":[3],"峰值":[5],"条件":"动用倒走雕花怀表吹奏小号施展言灵·修普诺斯试图深度催眠S级路明非时","六维":["弱·自由一日开场即中弹","强·修普诺斯催眠洗脑","弱","弱","强·心理暗示与东大材料学","中·战后保密善后"]}]},"4A":{"档位":"T3","种属":"混血种（学院学术与辅助系E级教员，凭高阶精神催眠言灵承担全院保密洗脑与心理危机干预重任）","能力":"言灵·修普诺斯（高阶精神催眠与记忆重塑言灵，配合倒走怀表与乐声引导可令普通人乃至高阶混血种陷入深度催眠并定向改写或抹除记忆）","武装":"指针逆向倒走的银质雕花怀表、铜制小号、心理急救箱及弗里嘉麻醉训练枪","形态":[{"常态":[3],"峰值":[5],"条件":"动用倒走雕花怀表吹奏小号施展言灵·修普诺斯试图深度催眠S级路明非时","六维":["弱·自由一日开场即中弹","强·修普诺斯催眠洗脑","弱","弱","强·心理暗示与东大材料学","中·战后保密善后"]}]},"4B":{"档位":"T3","种属":"混血种（学院学术与辅助系E级教员，凭高阶精神催眠言灵承担全院保密洗脑与心理危机干预重任）","能力":"言灵·修普诺斯（高阶精神催眠与记忆重塑言灵，配合倒走怀表与乐声引导可令普通人乃至高阶混血种陷入深度催眠并定向改写或抹除记忆）","武装":"指针逆向倒走的银质雕花怀表、铜制小号、心理急救箱及弗里嘉麻醉训练枪","形态":[{"常态":[3],"峰值":[5],"条件":"动用倒走雕花怀表吹奏小号施展言灵·修普诺斯试图深度催眠S级路明非时","六维":["弱·自由一日开场即中弹","强·修普诺斯催眠洗脑","弱","弱","强·心理暗示与东大材料学","中·战后保密善后"]}]}},"徐淼淼":{"1":{"档位":"T3","种属":"普通人类（无任何龙族血统与超凡感知，仕兰中学世俗同学圈的喜剧气氛组代表）","能力":"","武装":"无","形态":[{"常态":[0],"峰值":[0],"条件":"普通人类高中胖墩及大学瘦身青年日常状态","六维":["无","无","弱","弱","无","无"]}]},"4A":{"档位":"T3","种属":"普通人类（无任何龙族血统与超凡感知，仕兰中学世俗同学圈的喜剧气氛组代表）","能力":"","武装":"无","形态":[{"常态":[0],"峰值":[0],"条件":"普通人类高中胖墩及大学瘦身青年日常状态","六维":["无","无","弱","弱","无","无"]}]},"5A":{"档位":"T3","种属":"普通人类（无任何龙族血统与超凡感知，仕兰中学世俗同学圈的喜剧气氛组代表）","能力":"","武装":"无","形态":[{"常态":[0],"峰值":[0],"条件":"普通人类高中胖墩及大学瘦身青年日常状态","六维":["无","无","弱","弱","无","无"]}]},"4B":{"档位":"T3","种属":"普通人类（无任何龙族血统与超凡感知，仕兰中学世俗同学圈的喜剧气氛组代表）","能力":"","武装":"无","形态":[{"常态":[0],"峰值":[0],"条件":"普通人类高中胖墩及大学瘦身青年日常状态","六维":["无","无","弱","弱","无","无"]}]}},"杜登":{"5A":{"档位":"T3","种属":"混血种（避风港学术决策层E级年迈学者混血种，无正面搏杀能力，专精深层精神病理剖析与催眠识海切割工程）","能力":"","武装":"多通道精密神经血压测谎仪、大剂量深层催眠药剂与「识海」精神切割监控终端","形态":[{"常态":[3],"峰值":[3],"条件":"主持避风港委员会全员测谎审讯及操控高剂量催眠识海精神切割系统时","六维":["无·年迈学者","弱","弱","弱","极强·认知学解构与识海切割","中·冷酷防卫止损"]}]}},"樱井小暮":{"3":{"档位":"T3","种属":"混血种（白王血裔，因血统逼近危险临界遭樱井家放逐的B级高阶混血种）","能力":"精通人体穴位经络的深度催眠按摩秘术（可令常人乃至混血种卸下防备沉睡，唯对位阶远高于己的风间琉璃无效）","武装":"白鞘日本短太刀及风间琉璃留赐的「莫洛托夫鸡尾酒」深紫色终极基因进化药原液","形态":[{"常态":[8],"峰值":[8],"条件":"在极乐馆火海饮尽深紫色终极进化药化为青鳞恶鬼跃起四五米执刀死战时","六维":["强·龙化跃劈刀术","中","强","中·饮药短期青鳞强化","强·穴位深度催眠与识人攻心","强·极乐馆博彩情报网掌控"]}]}},"甘贝特侯爵":{"0":{"档位":"T3","种属":"混血种（欧洲秘党古老法兰西裔贵族B级学者血统）","能力":"言灵·天演（序列号66，具备堪比精密机械计算机的脑内超高速信息建模与情报逻辑推演力，无直接物理杀伤力）","武装":"玳瑁烟斗、刻录秘党S级机密的纯铜档案片及重型突围四轮马车","形态":[{"常态":[7],"峰值":[7],"条件":"开启言灵·天演勘破统万城陷阱封存铜片密档并亲自驾马车撞碎死侍首领无尘之地时","六维":["弱·终身文职长老","强·序列66天演推演","中·驾车决死冲撞","弱·年迈","极强·史官建模与建校制度设计","强·物理质量破领域奇策"]}]}},"范德比尔特":{"4A":{"档位":"T3","种属":"混血种（欧美古老豪门范德比尔特家族百岁高阶延寿混血种，坐镇后方英灵殿执掌秘党最高议政表决权）","能力":"","武装":"秘党元老最高表决黑卡及跨国秘党分部与冰库武装调遣令","形态":[{"常态":[7],"峰值":[7],"条件":"百岁秘党保守派元老坐镇卡塞尔英灵殿参与全球通缉及抵制独裁逼宫议事时","六维":["弱·百岁高龄","中","弱","中·混血延寿","强·古典共和宪制执念","强·高层战略统筹"]}]},"5A":{"档位":"T3","种属":"混血种（欧美古老豪门范德比尔特家族百岁高阶延寿混血种，坐镇后方英灵殿执掌秘党最高议政表决权）","能力":"","武装":"秘党元老最高表决黑卡及跨国秘党分部与冰库武装调遣令","形态":[{"常态":[7],"峰值":[7],"条件":"百岁秘党保守派元老坐镇卡塞尔英灵殿参与全球通缉及抵制独裁逼宫议事时","六维":["弱·百岁高龄","中","弱","中·混血延寿","强·古典共和宪制执念","强·高层战略统筹"]}]}},"初代星之玛利亚":{"4B":{"档位":"T3","种属":"混血种／龙化古龙共生体（1943年亲睹北极神国之门受外溢神力洗礼延寿并不可逆龙血畸变，晚年下半身化为扎穿全船夹层钢板的泰坦巨蟒龙骨触手，彻底接管两座重水核反应堆）","能力":"","武装":"遍布YAMAL号船体夹层流淌水银血液的巨型龙骨触手群，以及全功率干烧引爆的两座舰载重水核反应堆","形态":[{"常态":[10],"峰值":[13],"条件":"饮下瑞吉蕾芙神血重返青春活力挣断水泥铁箱锁链、全面接管YAMAL号龙骨触手与双核反应堆发起同归自爆冲锋时","六维":["强·全船龙骨触手绞杀","强·活体接管万吨核动力巨舰","弱·与船体焊死共生","极强·饮圣女血瞬复青春","强·七十年怨毒复仇意志","中·干烧核炉芯同归"]}]}},"利维坦":{"5A":{"档位":"T3","种属":"远古纯血龙裔神兽（体型庞大堪比翼覆山巅的太古黑王，体内拥有十余颗并列心脏协同供血，受伤状态下深海冲刺极速仍逾三十五节）","能力":"次声波鲸歌与极寒晶格改写领域（可改写地表冰晶格结构令致命淡青色冰晶灌木疯长，活物触之十秒内冻脆碎裂，且不伤及伴游鳕鱼与受护鲸群）","武装":"披覆珍珠白坚鳞的山岳级高额抹香鲸巨躯（一口即可叼碎百米九首海德拉，甩尾猛撞足以崩裂数十米厚的永久冰架）","形态":[{"常态":[20],"峰值":[20],"条件":"释放极寒晶格领域冰封整座冰峰或循声呐垂直扑入深海一口叼碎九首海德拉时","六维":["极强·山岳鲸躯撕咬撞冰","极强·次声波鲸歌与晶格急冻","极强·深海三十五节极速","极强·珍珠白龙鳞与十余并列心脏","强·高频鲸歌王者灵智","强·压低心跳避声呐与护群克制"]}]}},"唐森":{"2":{"档位":"T3","种属":"混血种（北美世俗混血家族C级初阶混血种，自知血统偏低不敢近距离触碰初代种龙威，但具备常规言灵协同防御力）","能力":"","武装":"随身冷热自卫武装及北京秀水街团购的明黄色清朝龙袍、明珠顶戴花翎与圆框茶色墨镜","形态":[{"常态":[5],"峰值":[5],"条件":"身披明黄清朝龙袍率三十余名欧美混血种焊死西单婚庆大厦门窗张开言灵死守地陷黑洞阻截镰鼬狂潮时","六维":["中","弱·低阶协同防卫","中","中","中·死守防线骨气","中·急智掩护保密"]}]}},"安娜":{"5A":{"档位":"T3","种属":"普通人类／后天低阶血清延寿者（借脑死亡古龙血清锁住年轻外貌，无超自然攻击言灵，全凭二战尸山血海淬炼的顶级狙击与近战杀敌本领）","能力":"","武装":"细跟高跟鞋（强磁缴械环境下直接当碎颅凶器使用），夺取自格鲁乌突袭部队的铜丝电磁屏蔽服、工程塑料AN94突击步枪、3D打印透明非金属匕首及烟雾弹","形态":[{"常态":[0],"峰值":[0],"条件":"二战击毙118名敌军的英雄女狙击手顶住强磁生物电幻觉以高跟鞋跟砸碎敌兵头骨夺取塑料步枪反杀时","六维":["中·高跟鞋碎颅与透明匕首","无","中","弱·凡人躯壳","强·顶住强磁致幻的铁血神经","极强·卫国战争王牌狙击老兵"]}]}},"木村浩":{"0":{"档位":"T3","种属":"普通人类（无任何龙族血统与格斗战力，凭极致管家职业素养在尸守海啸夜稳撑雨伞按键点火）","能力":"","武装":"巡夜白纸灯笼、黑雨伞，以及苏恩曦交付的嵌有遥控美军第七舰队战斧导弹与硫磺炸药船点火按钮的木雕菩萨像","形态":[{"常态":[0],"峰值":[0],"条件":"年迈普通人类管家在五米尸守扑崖绝境中克服恐惧飞扑打翻托盘按下木菩萨像0号绝杀键救主时","六维":["无","无","弱","弱","弱·十年守宅职业信念","弱·严守主命按键点火"]}]},"3":{"档位":"T3","种属":"普通人类（无任何龙族血统与格斗战力，凭极致管家职业素养在尸守海啸夜稳撑雨伞按键点火）","能力":"","武装":"巡夜白纸灯笼、黑雨伞，以及苏恩曦交付的嵌有遥控美军第七舰队战斧导弹与硫磺炸药船点火按钮的木雕菩萨像","形态":[{"常态":[0],"峰值":[0],"条件":"年迈普通人类管家在五米尸守扑崖绝境中克服恐惧飞扑打翻托盘按下木菩萨像0号绝杀键救主时","六维":["无","无","弱","弱","弱·十年守宅职业信念","弱·严守主命按键点火"]}]}},"海狗爪子":{"4B":{"档位":"T3","种属":"普通人类（无龙族血统与言灵，凭北极原住民世代锤炼的冰海深潜绝技与过人胆魄协同特种作战）","能力":"","武装":"极地抗寒重型深潜装具、C4高爆炸药、俄制军用步枪，终战杀回停机坪时披挂俄军「勇士-21型」重装军用机械外骨骼与多联冲锋枪","形态":[{"常态":[2],"峰值":[2],"条件":"冰海深潜违令舍命死拽眩晕楚子航及披挂勇士军用外骨骼杀上停机坪火力突袭时","六维":["中·外骨骼加持","无","中·冰海深潜好手","中·军用外骨骼防护","弱·敬畏极地古传说","强·极地向导与爆破协同"]}]}},"瓦洛佳":{"5A":{"档位":"T3","种属":"混血种（经古龙提纯血清转化锁龄的后天低阶混血种，兼具二战老兵强悍的冷热兵器搏杀素养）","能力":"无显著高阶言灵","武装":"随身防卫礼剑／手枪，以及强磁乱战中夺取的铜丝屏蔽服、工程塑料突击步枪、3D打印透明非金属匕首与烟雾弹","形态":[{"常态":[7],"峰值":[7],"条件":"顶住超强磁场致幻电流与安娜、马克西姆配合投掷烟雾弹持3D打印透明匕首屠灭格鲁乌重火力点时","六维":["强·透明匕首突袭近战","弱","中","中","强·二战老兵抗致幻意志","强·步兵班组烟雾破阵"]}]}},"黑王尼德霍格":{"0":{"档位":"T3","种属":"纯血龙族·至高始祖（独立于地球生物三域之外的第四域绝对源头，其鲜血如沸腾岩浆可改易天象，唯“新的黑王”方可真正将其彻底杀死）","能力":"言灵·皇帝（无序列至高血脉敕令，可无条件支配除白王神谕豁免外一切龙族与混血种的生死膝跪）与言灵·归墟等创世灭世权能","武装":"太古本尊拥有翼覆山巅、立百公里冰海十字铜柱的不灭黑龙皇躯；北极深海早夭圣胎第一形态为体长超百米、生两排六角复眼龙瞳与巨盾黑鳞的鳐鱼状行星级巨兽，濒死可剥落皮骨突入释放实质灭世威压的第二形态","形态":[{"常态":[27],"峰值":[33],"条件":"神话纪元全盛本尊执掌言灵·皇帝与至高权柄正面击败冰封白王统治万族时","六维":["极强·行星级始祖龙躯","极强·言灵皇帝至高法则","极强","极强·唯新黑王可杀","极强·造物主级血脉威压","极强·太古帝王／圣胎期尚未醒神智"]}]},"4B":{"档位":"T3","种属":"纯血龙族·至高始祖（独立于地球生物三域之外的第四域绝对源头，其鲜血如沸腾岩浆可改易天象，唯“新的黑王”方可真正将其彻底杀死）","能力":"言灵·皇帝（无序列至高血脉敕令，可无条件支配除白王神谕豁免外一切龙族与混血种的生死膝跪）与言灵·归墟等创世灭世权能","武装":"太古本尊拥有翼覆山巅、立百公里冰海十字铜柱的不灭黑龙皇躯；北极深海早夭圣胎第一形态为体长超百米、生两排六角复眼龙瞳与巨盾黑鳞的鳐鱼状行星级巨兽，濒死可剥落皮骨突入释放实质灭世威压的第二形态","形态":[{"常态":[27],"峰值":[33],"条件":"神话纪元全盛本尊执掌言灵·皇帝与至高权柄正面击败冰封白王统治万族时","六维":["极强·行星级始祖龙躯","极强·言灵皇帝至高法则","极强","极强·唯新黑王可杀","极强·造物主级血脉威压","极强·太古帝王／圣胎期尚未醒神智"]}]}},"卡尔副部长":{"3":{"档位":"T3","种属":"混血种（卡塞尔装备部E级科研疯子混血种，单兵肉搏能力低下，专精极端炼金爆破军工与天基轨道武器火控破解）","能力":"","武装":"瓦特阿尔海姆便携式深海声呐阵列、一公里覆盖型「精炼硫磺炸弹」调配权，以及15分钟逆向接管的14枚卫星联动「天谴（达摩克利斯之剑）」火控终端","形态":[{"常态":[3],"峰值":[5],"条件":"在前线被昂热扫毁逃生直升机断绝退路后爆发科研凶性调配精炼硫磺重弹并锁定天谴轨道制导时","六维":["弱·科研宅男","弱","弱","弱","极强·天基火控逆向破解与炼金炸弹","强·用科学凌辱神的工程狂热"]}]}},"塞尔玛":{"1":{"档位":"T3","种属":"混血种（卡塞尔学院C级初阶年轻实习专员，专精深水声呐信号追踪、心率遥测与龙文图像数据实时备份）","能力":"","武装":"摩尼亚赫号舰载高频声呐监控台、执行部制式防卫手枪及重狙备用弹匣","形态":[{"常态":[5],"峰值":[5],"条件":"摩尼亚赫号声呐监控及夜雨甲板冒死为曼斯船长递送重狙弹匣协防龙侍时","六维":["弱·年轻实习生","弱","中","弱","中·声呐遥测与数据抢救","中·临危坚守甲板"]}]}},"屠小娇":{"4A":{"档位":"T3","种属":"普通人类（无任何龙族血统与超凡感知，名利场虚荣小明星代表）","能力":"","武装":"无（全身披挂蒂凡尼、梵克雅宝名贵珠宝与细高跟鞋充作争宠战袍）","形态":[{"常态":[0],"峰值":[0],"条件":"盛妆打扮在办公室孔雀开屏般向正牌白月光示威却遭气场秒杀的普通女演员状态","六维":["无","无","弱","弱","无","无"]}]},"4B":{"档位":"T3","种属":"普通人类（无任何龙族血统与超凡感知，名利场虚荣小明星代表）","能力":"","武装":"无（全身披挂蒂凡尼、梵克雅宝名贵珠宝与细高跟鞋充作争宠战袍）","形态":[{"常态":[0],"峰值":[0],"条件":"盛妆打扮在办公室孔雀开屏般向正牌白月光示威却遭气场秒杀的普通女演员状态","六维":["无","无","弱","弱","无","无"]}]}},"巴布鲁":{"4A":{"档位":"T3","种属":"混血种（卡塞尔学院B级高阶／准A潜力实战派社团领袖，身手矫健抗摔打）","能力":"言灵未显露（精通狮心会传统近身格斗与全球气象元素乱流监测通报）","武装":"狮心会会长高权限门禁学生证及执行部外勤制式武装","形态":[{"常态":[8],"峰值":[9],"条件":"身为狮心会现任会长全力投入外勤实战与紧急战备驰援时","六维":["强·狮心会精锐体术","中","强","强·挨路明非暴摔无碍","中","强·社团统率与仗义掩护"]}]},"4B":{"档位":"T3","种属":"混血种（卡塞尔学院B级高阶／准A潜力实战派社团领袖，身手矫健抗摔打）","能力":"言灵未显露（精通狮心会传统近身格斗与全球气象元素乱流监测通报）","武装":"狮心会会长高权限门禁学生证及执行部外勤制式武装","形态":[{"常态":[8],"峰值":[9],"条件":"身为狮心会现任会长全力投入外勤实战与紧急战备驰援时","六维":["强·狮心会精锐体术","中","强","强·挨路明非暴摔无碍","中","强·社团统率与仗义掩护"]}]}},"林凤隆":{"2":{"档位":"T3","种属":"混血种（存活逾百岁的秘党高阶延寿混血种）","能力":"未知高阶消音中和言灵（可悄无声息在室内中和并屏蔽恺撒序列59言灵·镰鼬的声波侦测领域，令自身气息深不可测）","武装":"无外显凶器（店内藏有记载明代天启王恭厂大爆炸龙王复苏秘辛的孤本《天变邸抄》、清代大红凤冠喜服及前明人首蛇身堪舆风水罗盘）","形态":[{"常态":[8],"峰值":[9],"条件":"催动高阶言灵无声中和镰鼬领域及在湿婆业舞微震初起时折返西单大厦指挥焊封防线时","六维":["中·百岁老躯","强·无声中和镰鼬领域","强·遇震如兔狂奔","中·百岁延寿","强·精通明清龙脉堪舆古物","极强·第一时间嗅出灭世震源"]}]}},"张伯伦少校":{"5A":{"档位":"T3","种属":"普通人类／低阶炼金机械军官（以海军潜艇特种军官素养与炼金机械专长操舰，单兵战力按海军特种军官核定）","能力":"","武装":"机敏级攻击核潜艇「鹦鹉螺号」火控系统（单数管装填常规高速「旗鱼」重型鱼雷，双数管装填针对龙类剧毒的「精炼硫磺改造旗鱼鱼雷」）及主动高频声呐阵列","形态":[{"常态":[2],"峰值":[2],"条件":"接掌千米深海受困核潜艇指挥权开启主动声呐诱鲸解围并执行三管旗鱼鱼雷齐射时","六维":["弱·海军军官","无","中·三十二节核潜艇操舰","中","强·85级炼金机械系底蕴","极强·深海潜艇死战决断"]}]}},"徐岩岩":{"1":{"档位":"T3","种属":"普通人类（无任何龙族血统与超凡感知，仕兰中学普通高中同学代表）","能力":"","武装":"无","形态":[{"常态":[0],"峰值":[0],"条件":"普通人类高中胖男生及大学减肥成功后的日常状态","六维":["无","无","弱","弱","无","无"]}]},"4A":{"档位":"T3","种属":"普通人类（无任何龙族血统与超凡感知，仕兰中学普通高中同学代表）","能力":"","武装":"无","形态":[{"常态":[0],"峰值":[0],"条件":"普通人类高中胖男生及大学减肥成功后的日常状态","六维":["无","无","弱","弱","无","无"]}]},"4B":{"档位":"T3","种属":"普通人类（无任何龙族血统与超凡感知，仕兰中学普通高中同学代表）","能力":"","武装":"无","形态":[{"常态":[0],"峰值":[0],"条件":"普通人类高中胖男生及大学减肥成功后的日常状态","六维":["无","无","弱","弱","无","无"]}]}},"樱井明":{"3":{"档位":"T3","种属":"混血种→龙化死侍临界者（原为低阶缺陷血统混血种，连续注射十二支渐进式「莫洛托夫鸡尾酒」基因进化药后骨骼二次生长、双臂覆满青鳞生出切割精钢的十指骨刺巨爪，视网膜焚毁失明，彻底踏入高危龙化领域）","能力":"","武装":"装有十二支渐进式基因进化药剂的黑色旅行袋，终极进化后直接以切割列车钢板的十指青鳞巨爪为武器","形态":[{"常态":[7],"峰值":[10],"条件":"捏碎第十二支深紫色终极基因进化药双目焚毁失明、双臂化为青鳞钢爪在峡山大桥车厢困兽死斗时","六维":["强·青鳞钢爪撕裂车厢","中","强·飞跃电网狂暴突袭","强·半死侍化强横体魄","弱·嗜血失控唯留一缕残情","弱·野兽嗅觉困兽搏命"]}]}},"赫尔薇尔":{"4B":{"档位":"T3","种属":"混血种（由初代星之玛利亚基因批量培育、后颈打有序列条形码的A级初阶克隆混血战士）","能力":"暗影潜行瞬移言灵（可将身躯化作一团诡异黑墨烟雾潜入他人影子并在阴影间实现短距无声瞬移突袭）","武装":"一对淬有剧毒的陨铁锻造蛇形「马来克力士双剑」（后期围堵圣女时亦配西洋刺击利刃）","形态":[{"常态":[11],"峰值":[11],"条件":"持淬毒陨铁马来克力士双剑施展墨烟影瞬移与奥尔露恩联手夹击楚子航时","六维":["强·淬毒双剑诡刺","强·化烟潜影瞬移","极强·阴影短距闪现","中·逊于二代圣女瑞吉蕾芙","中·克隆死士服从","强·双姝影杀合击"]}]}},"阿尔法":{"5A":{"档位":"T3","种属":"混血种（加图索家族古老源头超长寿高纯度混血种，十二长老通过现代医学与古老巫医术将大脑意识并联直连，如同群龙共议的统一集体意志）","能力":"","武装":"低温休眠维生系统、罢免与册立加图索家主的白色最高权限信封，以及直辖调遣家族影子刺客团（如时间零刺客藤原信之介）与独眼秘书帕西的绝对权威","形态":[{"常态":[11],"峰值":[11],"条件":"自低温休眠舱苏醒与十一长老意识并联坐镇先贤祠群青殿执掌加图索家族最高生杀裁决时","六维":["弱·三百岁枯槁之躯","强·十二长老并联精神威压","弱·久居休眠冷库","强·三百载低温延寿秘术","极强·群龙意识并联与血统配种算计","极强·凌驾世俗国家之上的百年布局"]}]},"4B":{"档位":"T3","种属":"混血种（加图索家族古老源头超长寿高纯度混血种，十二长老通过现代医学与古老巫医术将大脑意识并联直连，如同群龙共议的统一集体意志）","能力":"","武装":"低温休眠维生系统、罢免与册立加图索家主的白色最高权限信封，以及直辖调遣家族影子刺客团（如时间零刺客藤原信之介）与独眼秘书帕西的绝对权威","形态":[{"常态":[11],"峰值":[11],"条件":"自低温休眠舱苏醒与十一长老意识并联坐镇先贤祠群青殿执掌加图索家族最高生杀裁决时","六维":["弱·三百岁枯槁之躯","强·十二长老并联精神威压","弱·久居休眠冷库","强·三百载低温延寿秘术","极强·群龙意识并联与血统配种算计","极强·凌驾世俗国家之上的百年布局"]}]}},"鬼":{"0":{"档位":"T3","种属":"混血种（北美印第安原住民高纯度A级混血种，天生拥有鹰隼般的超凡远视动态视觉）","能力":"言灵·冬（可将自身体温、呼吸与血液流速降至冷血动物冬眠极限，在暴雨冰冷草丛中潜伏数小时而不泄半点生命气息，连初代种龙王亦难预先察觉）","武装":"早期在保留地持印第安传统木弓；加入狮心会后执掌精密改装远射程膛线来福狙击步枪（枪膛装填由埃及法老木乃伊额头取下、千人鲜血凝炼足以彻底湮灭纯血龙王的唯一一发「贤者之石」子弹）","形态":[{"常态":[13],"峰值":[14],"条件":"开启言灵·冬将生命体征降至冬眠极限俯卧雨草数小时并以贤者之石狙击枪必杀锁定初代种李雾月头颅时","六维":["中","强·言灵冬极致隐匿","强","中","极强·贤者之石绝杀狙击","极强·唯对恩师心软一秒"]}]}},"万博倩":{"2":{"档位":"T3","种属":"混血种（卡塞尔学院C级高阶执行部外勤女专员）","能力":"侦测辅助类言灵（擅长地下复杂结构力学排查与先遣渗透索敌）","武装":"执行部便衣外勤防卫枪械及福寿岭地铁站炼金赌局发放的孤独筹码","形态":[{"常态":[6],"峰值":[6],"条件":"受困北京地铁尼伯龙根半月干瘦如柴仍看破九头镰鼬荷官贪念、不看底牌直接Show hand助攻路明非破局时","六维":["中","中·地下排查","中","中·断粮半月苦撑","强·力学系专精与赌桌破局胆魄","强·情侣生死默契"]}]}},"中岛早苗":{"3":{"档位":"T3","种属":"普通人类（无任何龙族血统与超凡感知，东京上流名媛圈独立知性女性代表）","能力":"","武装":"无（坐拥贴有特别通行证的豪华跑车与不设上限的黑金信用卡）","形态":[{"常态":[0],"峰值":[0],"条件":"高天原遭百米海啸淹没沦为水牢绝境时抱住失温伤员取暖并协助烈酒消毒急救的坚韧状态","六维":["无","无","弱","弱","弱·灾难中的名媛镇定","无"]}]}},"公猪尼奥":{"4B":{"档位":"T3","种属":"混血种（原为卡塞尔学院B级混血种，饮下泛彩虹微光的黑色终极基因进化药后强行拔升至A+级狂暴巨猿态）","能力":"言灵·青铜御座（肉体强化系巅峰言灵，开启后全身肌肉骨骼暴涨硬化覆满暗金色鳞质，可主动封闭全身毛孔免疫常规弗里嘉麻醉弹并徒手震碎普通钢刃）","武装":"里约旧宫埋设的烈性遥控炸药、贴身冷热黑帮军火及彩虹微光黑色基因进化药剂","形态":[{"常态":[11],"峰值":[13],"条件":"饮下彩虹微光黑色进化药开启言灵·青铜御座化为刀枪不入的暗金鳞质巨猿搏杀时","六维":["极强·青铜御座徒手碎刃","强·巅峰肉体硬化强化","强·贫民窟攀楼狂奔","极强·闭毛孔免疫常规麻醉弹","中·孤狼决绝泵血自尽","中·炸宫垫背黑帮凶悍"]}]}},"唐威":{"2":{"档位":"T3","种属":"混血种（散落民间的C级高阶野生混血种赏金猎人，未受过卡塞尔学院正统暴血与炼金战术教育，面对高纯度A级以上黄金瞳威压会本能窒息战栗）","能力":"","武装":"猎人小组自备冷兵器、近距离破甲强弩及润德大厦21层布防警戒线","形态":[{"常态":[6],"峰值":[6],"条件":"藏身润德大厦顶层黄花梨办公桌下趁楚子航逼近时暴起近距发射强弩搏命时","六维":["中·野生赏金猎人","弱","中·车站窃密身手","中","弱·难抗楚子航黄金瞳威压","中·布哨防卫与急智求生"]}]}},"奥尔露恩":{"4B":{"档位":"T3","种属":"混血种（由初代星之玛利亚基因克隆培育、后颈烙有序列条形码的A级初阶混血女武神）","能力":"暗影潜行瞬移言灵（可化作浓郁黑墨烟雾潜入地面与墙壁阴影，在影子之间高速闪现发动冷兵器奇袭）","武装":"锋利沉重的「古罗马式投刺短矛」及中世纪骑士长剑","形态":[{"常态":[11],"峰值":[11],"条件":"持古罗马短矛施展墨烟潜影瞬移与赫尔薇尔长短兵配合夹击楚子航时","六维":["强·古罗马短矛中距突刺","强·墨烟潜影瞬移","极强·影间闪现夹击","中·逊于完美体瑞吉蕾芙","中·克隆工具宿命","强·双姝长短兵合击"]}]}},"安东":{"0":{"档位":"T3","种属":"混血种（黑天鹅港第一代高纯度混血种活体实验体，因脑桥分裂手术切断左右脑连接形成受木梆控制的战斗副人格）","能力":"高密度凝胶空气言灵（未公开标准序列名，开启瞬间可将周身领域内的空气凝固为高密度透明凝胶，既能剥夺敌人呼吸使其窒息、完全瓦解近距离手枪钢芯弹动能，又能意外固定显现出隐形言灵使用者的空气轮廓）","武装":"无外置冷热兵器（日常依靠金属轮椅代步，本身即是老赫尔佐格博士用来震慑访客的活体言灵武器）","形态":[{"常态":[5],"峰值":[7],"条件":"受黑色木梆声波唤醒开启凝胶空气言灵瞬间凝固近距手枪钢芯弹并剥夺邦达列夫呼吸时","六维":["弱·轮椅少年","强·凝固空气定弹窒息","弱·下肢行动受限","强·凝胶空气瓦解钢芯弹","弱·脑桥分裂受木梆与致幻剂支配","弱·催眠应激反击"]}]}},"安德鲁·加图索":{"2":{"档位":"T3","种属":"混血种（加图索家族外围文职法律精英C级初阶混血种，专精秘党法典条文诉讼与账目证据链罗织，非战斗专员）","能力":"","武装":"秘党最高钢铁法典《亚伯拉罕血统契》卷宗、全球媒体破坏案剪报、高级餐厅消费账单及自以为十拿九稳的楚子航秘密采血物证管","形态":[{"常态":[5],"峰值":[5],"条件":"率校董会调查团在英灵殿听证法庭引《亚伯拉罕血统契》拍桌质询试图定罪楚子航与昂热时","六维":["弱·文职律师","弱","弱","弱","中·耶鲁法学诉讼功底","中·脱离学院无赖生态易抓狂"]}]}},"宫本泽":{"3":{"档位":"T3","种属":"混血种（白王血裔，宫本家非战斗科研观测型E级文职混血种，专精地球物理气象灾变监测与卫星大数据备份）","能力":"","武装":"无战斗兵刃（执掌东京都气象局国家级地震海啸卫星监测主控制台、直通首相官邸与蛇岐八家高层的紧急热线，以及一把替副校长遮雨的大阳伞）","形态":[{"常态":[3],"峰值":[3],"条件":"在富士山喷发与八级强震危楼中喝退首相与全体下属独自留守控制台向哥本哈根备份神醒灾难数据时","六维":["无·五旬文职学者","无","弱","弱","强·气象地质灾变科学观测与殉道骨气","中·第一时间向八家发出神醒警报"]}]}},"小钱形平次":{"3":{"档位":"T3","种属":"普通人类（无任何龙族血统与超自然知识，受过常规政要安保与危机应急演练的世俗三线政客）","能力":"","武装":"无（手握东京都行政戒严签署权、防灾全城户外大屏直播频道及一瓶壮胆烧酒）","形态":[{"常态":[1],"峰值":[1],"条件":"在东京都气象局直播镜头前饮尽烧酒砸碎酒瓶踏上办公桌代表千万留守市民向恐怖分子王将咆哮宣战时","六维":["无","无","弱","弱","中·爱女唤醒的凡人父爱血性","弱·授权昂热接管东京防务"]}]}},"布莱尔·比特纳":{"2":{"档位":"T3","种属":"混血种（卡塞尔学院C级初阶年迈学术泰斗混血种，久居象牙塔潜心数学力学与古龙典籍研究，威望崇高连校董会调查团亦须仰其裁决）","能力":"","武装":"镶象牙柄的黑色硬木手杖、英灵殿主审法官木槌及秘党最高法典《亚伯拉罕血统契》正本","形态":[{"常态":[5],"峰值":[5],"条件":"拄象牙黑手杖坐镇冰窖会诊一锤定音锁定大地君主及执木槌主审英灵殿听证法庭时","六维":["弱·年迈学者","弱","弱·拄杖而行","弱","极强·数学界所罗门王力学推演","中·脱离现代狗仔花边传媒"]}]}},"帕西诺":{"1":{"档位":"T3","种属":"混血种（卡塞尔学院C级高阶学生会骨干专员，兼通舰船损管操控与水上战术协防）","能力":"","武装":"学生会「龙血团」准入黑卡、执行部制式防卫枪械及摩尼亚赫号水密舱损管与鱼雷舱控船设备","形态":[{"常态":[6],"峰值":[6],"条件":"除夕风暴夜在青铜与火之王诺顿毁雷破舱的绝境下死守摩尼亚赫号岗位全力抢修控船时","六维":["中","弱","中","中","中·直面初代种威压不溃","强·舰船损管与学生会联络"]}]}},"森隆子":{"3":{"档位":"T3","种属":"普通人类（无任何龙族血统，坐拥东京政阀世家顶级人脉与财力的普通人类豪门主母）","能力":"","武装":"无（出行乘坐贴有政要特别通行证的豪车，刷卡开香槟一掷千金）","形态":[{"常态":[0],"峰值":[0],"条件":"高天原遭百米海啸淹没水牢绝境中保持政阀主母镇定、与准儿媳默契用60度烧酒为重伤员消毒救护状态","六维":["无","无","弱","弱","弱·政坛铁娘子泰山崩于前不乱","无"]}]}},"烟灰":{"0":{"档位":"T3","种属":"混血种（欧洲秘党初代狮心会B级高阶实战骨干混血种，沉稳老练精通近代重型火炮测距与炼金弹药齐射战术）","能力":"","武装":"两辆重型军火马车牵引的八门德国克虏伯特制加农炮（装填外壁铭刻古龙文、内充剧毒银汞齐的炼金开花炮弹，爆炸后可挥发封锁全场的致命银汞毒雾）","形态":[{"常态":[8],"峰值":[8],"条件":"率两辆马车八门克虏伯加农炮先以银汞毒雾困锁初代种、再疾驰苜蓿田万炮齐发轰碎五百死侍包围圈殉道时","六维":["中","中","中·双车八炮机动驰援","中","强·龙文银汞炼金重炮操演","极强·重炮阵地毒封与突围火力覆盖"]}]}},"爱德华":{"5A":{"档位":"T3","种属":"混血种／血清强化半死侍改造人（经高浓度龙类血清深度改造的「不朽者」，除大脑核心被焚毁或神枪抽干生机外无视常规枪弹与高压电击，可如壁虎蜘蛛般倒悬舱顶无声爬行）","能力":"集体防御合唱言灵（绝境可率残部齐诵古老龙文构筑联合防御，但在奥丁级神罚前不堪一击）","武装":"焊连于手掌指骨的「大马士革钢五爪利刃」及深海潜袭黑橡胶蛙人装具","形态":[{"常态":[10],"峰值":[10],"条件":"倒悬船舱顺吊车钢索奇袭锁喉楚子航并以大马士革钢五爪一击贯胸重创陈墨瞳时","六维":["极强·大马士革钢五爪贯胸","中·不朽者合诵言灵","强·倒悬无声爬行奇袭","极强·硬抗高压电击与常规弹雨","弱·畏惧暴血与奥丁威压","强·利用巨汉同伙诱饵偷袭侧舷"]}]}},"白王":{"0":{"档位":"T3","种属":"纯血龙族·至高副王（位阶凌驾地水风火四大君主之上、太古全盛期实力直追黑王；被黑王冰封焚灰前演化出金色独眼加外突尖肋脊骨的不死寄生胚胎「圣骸」，必须诱惑高纯度皇血宿主血肉融合方可破茧重塑神躯）","能力":"言灵·神谕（无序列至高精神法则，可永久豁免麾下血裔所受黑王言灵·皇帝的血脉支配），兼掌「梦貘」「森罗／娑婆世界」及引动百米海啸与火山群喷发的天地元素操控权柄","武装":"神话骨剑「天丛云（草薙剑）」（圣骸寄生初生十吨八首八岐大蛇及后续新白王态皆可自血肉召唤执掌的弑神级纯血龙骨利刃）","形态":[{"常态":[21],"峰值":[31],"条件":"神话纪元全盛本尊执掌精神元素与言灵·神谕统率三分之一龙族反叛黑王时","六维":["中·圣骸寄生残态／极强·全盛本尊与天丛云","极强·言灵神谕豁免黑王","弱·初生八岐大蛇呆滞／极强·完全体","强·不死寄生脊骨唯畏水银液氮与抽脊","极强·跨万载亡妻幻梦夺舍","极强·赐圣杯圣骸万古借壳布局"]}]},"3":{"档位":"T3","种属":"纯血龙族·至高副王（位阶凌驾地水风火四大君主之上、太古全盛期实力直追黑王；被黑王冰封焚灰前演化出金色独眼加外突尖肋脊骨的不死寄生胚胎「圣骸」，必须诱惑高纯度皇血宿主血肉融合方可破茧重塑神躯）","能力":"言灵·神谕（无序列至高精神法则，可永久豁免麾下血裔所受黑王言灵·皇帝的血脉支配），兼掌「梦貘」「森罗／娑婆世界」及引动百米海啸与火山群喷发的天地元素操控权柄","武装":"神话骨剑「天丛云（草薙剑）」（圣骸寄生初生十吨八首八岐大蛇及后续新白王态皆可自血肉召唤执掌的弑神级纯血龙骨利刃）","形态":[{"常态":[21],"峰值":[31],"条件":"神话纪元全盛本尊执掌精神元素与言灵·神谕统率三分之一龙族反叛黑王时","六维":["中·圣骸寄生残态／极强·全盛本尊与天丛云","极强·言灵神谕豁免黑王","弱·初生八岐大蛇呆滞／极强·完全体","强·不死寄生脊骨唯畏水银液氮与抽脊","极强·跨万载亡妻幻梦夺舍","极强·赐圣杯圣骸万古借壳布局"]}]}},"绫小路熏":{"3":{"档位":"T3","种属":"普通人类（无任何龙族血统与超自然知识，尽忠职守的日本年轻公务员女性）","能力":"","武装":"无（日常仅执成田机场海关入境放行印章与贵宾通道引导牌）","形态":[{"常态":[0],"峰值":[0],"条件":"在百米海啸与强震引发成田机场大暴乱而自身毫无登机逃生卡时仍坚守海关通道维持秩序的状态","六维":["无","无","弱","弱","弱·温柔守职的平民善意","无"]}]}},"老林":{"5A":{"档位":"T3","种属":"普通人类／克隆寡头微服伪装（无龙族言灵，具备老练商海阅人眼力与枪械自卫底子，一念之间可调动整座莫斯科庄园私人防空导弹与装甲卫队）","能力":"","武装":"随身揣着一瓶陈年贵州茅台酒；撕开伪装即执掌卡洛明斯克庄园俄国防部特批独立禁飞区、实弹待命的SAM-6防空导弹阵地、T-64主战坦克及手持波波沙冲锋枪的庄园铁卫","形态":[{"常态":[1],"峰值":[1],"条件":"卸下门外落魄茅台老客伪装调动卡洛明斯克庄园SAM-6防空导弹与装甲卫队逼退卡塞尔俄罗斯分部时","六维":["弱·微服老客","无","弱","弱","中·老狐狸微服识人","强·坐拥庄园重装防空军力"]}]}},"舞王":{"4A":{"档位":"T3","种属":"混血种／临界血限高阶死侍化畸变体（体重达两百公斤，兼具防弹厚油脂层、骨骼合金化与恐怖巨力异变，可无视常规大口径子弹动能与三倍剂量弗里嘉麻醉弹）","能力":"大范围群体精神致幻控舞言灵（可借助音乐节奏强制支配整条街区的普通市民陷入失控狂舞形成人潮肉盾）","武装":"包裹巨躯的高强度特制塑形舞衣与黑帮武装掩护，近战直接凭两百公斤合金骨骼肉身冲撞碾压","形态":[{"常态":[10],"峰值":[10],"条件":"哈瓦那狂欢夜借断电登彩车释放精神言灵操控满街人潮并撑裂舞衣攀上四楼屋顶碾压重创专员时","六维":["极强·两百公斤合金骨肉重击","强·整街人群狂舞精神支配","强·巨躯敏捷攀爬四层楼房","极强·防弹厚脂吸能抗三倍麻药","中·越界疯魔暴虐","中·裹挟狂欢平民阻隔合围"]}]}},"莫德勒":{"0":{"档位":"T3","种属":"普通人类（无任何龙族血统的十九世纪末顶尖人类解剖学名医，对初代种龙王的恐怖复苏力缺乏猎人式的敬畏）","能力":"","武装":"外科解剖刀组、骨骼脏器素描本及致命的一管高浓度肾上腺素注射器","形态":[{"常态":[0],"峰值":[0],"条件":"在卡塞尔庄园地下酒窖汗流浃背解剖千年西夏古尸并颤抖执针注射肾上腺素时的普通人类医生状态","六维":["无","无","弱","弱","中·顶尖近代外科解剖学","无·科学狂热酿成灭顶大祸"]}]}},"辉夜姬":{"3":{"档位":"T3","种属":"超级人工智能（非血肉混血种，运算矩阵融入炼金与神代文字逻辑架构，可在数毫秒内入侵锁定全球各大语言研究所服务器执行每秒数千万次比对，亦可完美伪装模拟诺玛界面诱捕本部专员）","能力":"","武装":"源氏重工大厦30秒全封闭钢铁装甲闸门防线、日本全国电信基站与市政交通红绿灯控制网，以及对抗战争人格EVA跨洋强攻的国家级防火墙","形态":[{"常态":[4],"峰值":[8],"条件":"全面接管源氏重工钢铁囚笼防线、跨网伪装诺玛追踪专员及在防火墙被EVA攻陷前最后一秒抹除路明非出境档案并联动全城红灯送别乌鸦时","六维":["无·无实体肉身","无","极强·毫秒级全球网络渗透","强·国家级网络防火墙与水泥封门机房","极强·神代伪文破译与跨洋算力对抗","极强·全域电子战与温情遗命执行"]}]},"5A":{"档位":"T3","种属":"超级人工智能（非血肉混血种，运算矩阵融入炼金与神代文字逻辑架构，可在数毫秒内入侵锁定全球各大语言研究所服务器执行每秒数千万次比对，亦可完美伪装模拟诺玛界面诱捕本部专员）","能力":"","武装":"源氏重工大厦30秒全封闭钢铁装甲闸门防线、日本全国电信基站与市政交通红绿灯控制网，以及对抗战争人格EVA跨洋强攻的国家级防火墙","形态":[{"常态":[4],"峰值":[8],"条件":"全面接管源氏重工钢铁囚笼防线、跨网伪装诺玛追踪专员及在防火墙被EVA攻陷前最后一秒抹除路明非出境档案并联动全城红灯送别乌鸦时","六维":["无·无实体肉身","无","极强·毫秒级全球网络渗透","强·国家级网络防火墙与水泥封门机房","极强·神代伪文破译与跨洋算力对抗","极强·全域电子战与温情遗命执行"]}]}},"野田寿":{"3":{"档位":"T3","种属":"混血种（蛇岐八家外围黑道底层边缘低纯度混血少年，在真正本家少主与卡塞尔A级专员面前弱小如绵羊，唯具一身热血极道义气）","能力":"","武装":"悄悄刻着暗恋心意的「大号铝合金棒球棍」与准备切指谢罪的传统黑道短刀","形态":[{"常态":[6],"峰值":[6],"条件":"在矢吹樱死神刀威压迫下克服恐惧跪地握紧短刀决意切指一人揽罪护住麻生真时","六维":["中·街头铝球棒","弱","中","中","中·切指护心上人的少年血性","弱·街头不良混混"]}]}},"长谷川义隆":{"3":{"档位":"T3","种属":"混血种（白王血裔，犬山家资深C级高阶实战老干部，兼具卡塞尔精密机械系学识与极道古流刀枪素养）","能力":"","武装":"随身极道短刃（弹指间即可悄无声息挑断国际机场海关隐蔽报警线路）与犬山家精锐黑衣卫队调度权","形态":[{"常态":[6],"峰值":[6],"条件":"率数十名黑衣干部封锁成田机场海关挑断报警线高调接迎老校长昂热时","六维":["中·年迈老臣","弱","中·利落挑断警报线","中","强·卡塞尔55级精密机械系功底","强·极道门阀仪仗与危机善后"]}]}},"青木千夏":{"3":{"档位":"T3","种属":"普通人类（无任何龙族血统与超凡感知，兼具政阀大小姐特权与朋克摇滚热血的东京叛逆名媛）","能力":"","武装":"无（常年背着一把心爱的电吉他、驾驶贴有家族特别通行证的豪车出入歌舞伎町）","形态":[{"常态":[0],"峰值":[0],"条件":"高天原海啸水牢绝境中机智呼唤藤原勘助救醒路明非并与未来婆婆森隆子默契用烈酒救护伤员状态","六维":["无","无","弱","弱","弱·摇滚少女泼辣豪爽胆气","无"]}]}},"马克西姆":{"5A":{"档位":"T3","种属":"混血种（经古龙提纯血清转化锁龄的后天C级高阶混血种，兼具卫国战争老兵狠辣娴熟的夺枪近战与班组突击技艺）","能力":"","武装":"强磁乱战中自格鲁乌特种部队手中夺取的铜丝电磁屏蔽服、工程塑料AN94突击步枪、3D打印透明非金属匕首及军用烟雾弹","形态":[{"常态":[6],"峰值":[6],"条件":"在023号城聚变强磁重启致幻混乱中协同安娜、瓦洛佳夺枪投烟雾弹屠灭格鲁乌重火力点时","六维":["强·透明匕首夺枪老兵","弱","中","中","强·二战战场淬炼的抗致幻神经","强·步兵烟雾破阵与冷酷竞拍截胡"]}]}},"马耶克勋爵":{"0":{"档位":"T3","种属":"混血种（欧洲秘党古老世袭贵族B级高阶延寿长老血统，深通太古黑王预言与秘党千年秘史）","能力":"","武装":"贵族银头手杖、秘党最高领袖传承印信，以及用于伪装黑王尼德霍格之卵吸引追兵的诱饵空黑皮箱与单骑马车","形态":[{"常态":[7],"峰值":[7],"条件":"在初代种李雾月破地升空绝境下解散长老会传位梅涅克并手提空黑箱独自驾车引开死侍追兵殉道时","六维":["弱·白发拄杖老首领","中","中·单骑驾车诱敌","弱·年迈","极强·洞悉黑王铁律与革故鼎新胸襟","强·以身为饵保全真圣卵"]}]}},"陈墨瞳之父":{"4A":{"档位":"T3","种属":"混血种（东方隐秘混血世家家主血统，本人非一线搏杀武斗派，痴迷于高纯度龙族血统基因的广泛繁衍与优胜劣汰筛选）","能力":"","武装":"无个人冷热凶器（执掌跨国财阀资本、豢养猛犬与私人安保庄园，以及与加图索家族平起平坐的联姻谈判筹码）","形态":[{"常态":[4],"峰值":[4],"条件":"执掌陈氏跨国混血财阀以企业奖惩制度管束五十五名血裔子女并出海与庞贝敲定豪门联姻时的文职家主态","六维":["弱·财阀家主","弱","弱","弱","中·冷酷基因优生筛选执念","强·跨国豪门联姻政治算计"]}]},"4B":{"档位":"T3","种属":"混血种（东方隐秘混血世家家主血统，本人非一线搏杀武斗派，痴迷于高纯度龙族血统基因的广泛繁衍与优胜劣汰筛选）","能力":"","武装":"无个人冷热凶器（执掌跨国财阀资本、豢养猛犬与私人安保庄园，以及与加图索家族平起平坐的联姻谈判筹码）","形态":[{"常态":[4],"峰值":[4],"条件":"执掌陈氏跨国混血财阀以企业奖惩制度管束五十五名血裔子女并出海与庞贝敲定豪门联姻时的文职家主态","六维":["弱·财阀家主","弱","弱","弱","中·冷酷基因优生筛选执念","强·跨国豪门联姻政治算计"]}]}},"林年":{"1":{"档位":"T1","种属":"混血种｜卡塞尔学院S级特招、十二作福音承载者","能力":"言灵·刹那（高阶）与十二作福音渐进觉醒，极致体术与剑道杀伐","武装":"竹剑/炼金短刀/战术手枪","形态":[{"常态":[10,12],"峰值":[16],"条件":"开启刹那与高阶福音爆发时","六维":["极强","强","极强","强","中","极强"]}]},"6":{"档位":"T0","种属":"超级混血种｜半融合临界与十二作福音深度觉醒","能力":"刹那、阳雷/太古权现对抗与复数福音叠加，实战杀伐无双","武装":"炼金刀锋与重型装备","形态":[{"常态":[14,16],"峰值":[20],"条件":"福音全开与龙王狩级死斗时","六维":["极强","极强","极强","极强","强","极强"]}]}},"林弦":{"1":{"档位":"T0","种属":"特殊生命｜常态半融合未知体（林年之姐，无原生言灵与十二福音）","能力":"摄取纯化复数言灵与超常规半融合战力，极度护短","武装":"日常伪装与隐秘炼金器","形态":[{"常态":[16,18],"峰值":[22],"条件":"解除压制展露半融合真力时","六维":["极强","极强","极强","极强","极强","极强"]}]}},"叶列娜":{"1":{"档位":"T1","种属":"混血种｜神秘金发女孩、末代公主与多重身份执棋者","能力":"高阶精神操控与情报博弈，深涉黑天鹅港与Utero暗线","武装":"隐蔽暗器与炼金礼装","形态":[{"常态":[11,13],"峰值":[16],"条件":"动用深层血统与暗线底牌时","六维":["强","强","强","中","极强","极强"]}]}},"曼蒂·冈萨雷斯":{"1":{"档位":"T1","种属":"混血种｜加图索/秘党关联S级战力、高阶言灵·戒律持有者","能力":"言灵·戒律（强压制混血种言灵）与顶级剑道实战","武装":"炼金长剑与制式武器","形态":[{"常态":[12,14],"峰值":[17],"条件":"张开戒律领域压制全场时","六维":["极强","强","强","强","强","极强"]}]}},"李获月":{"1":{"档位":"T0","种属":"混血种｜中国正统「获月」宗主级超级混血种","能力":"正统秘传真言术·剑御与神霄·沦精魄，太古权现级战力","武装":"炼金古剑「青芜」","形态":[{"常态":[15,17],"峰值":[21],"条件":"催动神霄与青芜全力御敌时","六维":["极强","极强","极强","强","极强","极强"]}]}},"皇帝":{"1":{"档位":"T0","种属":"纯血龙族｜深藏幕后的黑王系/至尊龙影执棋者","能力":"至高龙威与超限权柄，跨千年布局四条锁链","武装":"龙王权柄","形态":[{"常态":[22,24],"峰值":[26],"条件":"真身降临动用王座权柄时","六维":["极强","极强","极强","极强","极强","极强"]}]}},"司马栩栩":{"1":{"档位":"T1","种属":"混血种｜正统年轻一代核心、获月继任候补","能力":"正统真言术与高阶体术","武装":"正统炼金器","形态":[{"常态":[11,13],"峰值":[16],"条件":"全力迎战强敌时","六维":["强","强","强","中","强","强"]}]}},"赵筎笙":{"1":{"档位":"T0","种属":"混血种｜正统元老级强者、真言术·河图玉漏持有者","能力":"真言术·河图与玉漏，千丝红线系相思炼金领域","武装":"正统秘宝","形态":[{"常态":[14,16],"峰值":[19],"条件":"燃命施展最后的河图时","六维":["强","极强","极强","中","极强","极强"]}]}},"程霜繁":{"1":{"档位":"T1","种属":"混血种｜白王血系异能者、言灵·天数持有者","能力":"言灵·天数（预判局部未来走向与破绽）","武装":"轻型战术武装","形态":[{"常态":[10,12],"峰值":[15],"条件":"全力推演战局破绽时","六维":["中","强","强","中","极强","极强"]}]}},"羽月莲":{"1":{"档位":"T0","种属":"超级混血种｜日本东京事变核心骨权王座载体","能力":"骨权王座高危龙化武装与音速骨刺齐射","武装":"骨甲与骨刺武装","形态":[{"常态":[15,17],"峰值":[20],"条件":"骨权王座全面解放时","六维":["极强","极强","极强","极强","中","强"]}]}}},"aliases":{"路明非":["路明非"],"李嘉图·M·路":["路明非"],"李嘉图":["路明非"],"夕阳的刻痕":["路明非"],"S级新生":["路明非"],"零号病人":["路明非"],"楚子航":["楚子航"],"杀胚":["楚子航"],"楚师兄":["楚子航"],"戴奥丁面具的骑士":["楚子航"],"少年楚子航":["楚子航"],"奥丁烙印操控下的楚子航":["楚子航"],"恺撒·加图索":["恺撒·加图索"],"恺撒":["恺撒·加图索"],"凯撒":["恺撒·加图索"],"陈墨瞳":["陈墨瞳"],"诺诺":["陈墨瞳"],"红发巫女":["陈墨瞳"],"幼年诺诺":["陈墨瞳"],"芬格尔·冯·弗林斯":["芬格尔·冯·弗林斯"],"芬格尔":["芬格尔·冯·弗林斯"],"废柴师兄":["芬格尔·冯·弗林斯"],"肯德基先生":["芬格尔·冯·弗林斯"],"青铜面具":["芬格尔·冯·弗林斯"],"炎之龙斩者":["芬格尔·冯·弗林斯"],"离线芬格尔":["芬格尔·冯·弗林斯"],"路鸣泽":["路鸣泽"],"路鸣泽（魔鬼）":["路鸣泽"],"小魔鬼":["路鸣泽"],"零号":["路鸣泽"],"黑西装瓷娃娃男孩":["路鸣泽"],"源稚生":["源稚生"],"天照命":["源稚生"],"源家大家长":["源稚生"],"希尔伯特·让·昂热":["希尔伯特·让·昂热"],"昂热":["希尔伯特·让·昂热"],"校长":["希尔伯特·让·昂热"],"昂热校长":["希尔伯特·让·昂热"],"酒德麻衣":["酒德麻衣"],"长腿妞":["酒德麻衣"],"麻衣":["酒德麻衣"],"老板麾下忍者":["酒德麻衣"],"三无少女":["酒德麻衣"],"鹭鸶":["酒德麻衣"],"零":["零"],"蕾娜塔":["零"],"Renata":["零"],"冰山女王":["零"],"镜瞳少女":["零"],"蕾娜塔/零":["零"],"苏恩曦":["苏恩曦"],"薯片妞":["苏恩曦"],"天演少女":["苏恩曦"],"买家“ENXI”":["苏恩曦"],"亚历山大·布宁":["亚历山大·布宁"],"年轻的亚历山大·布宁":["亚历山大·布宁"],"亚历山大·布宁本体":["亚历山大·布宁"],"亚历山大·布宁克隆体":["亚历山大·布宁"],"赫尔佐格":["赫尔佐格"],"邦达列夫":["赫尔佐格"],"橘政宗":["赫尔佐格"],"王将（本尊）":["赫尔佐格"],"白王赫尔佐格":["赫尔佐格"],"王将":["赫尔佐格"],"化名邦达列夫的神秘引路人":["赫尔佐格"],"冯·施耐德":["冯·施耐德"],"施耐德":["冯·施耐德"],"施耐德教授":["冯·施耐德"],"执行部部长":["冯·施耐德"],"乌鸦":["乌鸦"],"佐伯龙治":["乌鸦"],"诺玛":["诺玛"],"诺玛·劳恩斯":["诺玛"],"EVA":["诺玛"],"Eva":["诺玛"],"源稚女":["源稚女"],"风间琉璃":["源稚女"],"梦貘":["源稚女"],"须佐之男命":["源稚女"],"上杉绘梨衣":["上杉绘梨衣"],"绘梨衣":["上杉绘梨衣"],"红发巫女公主":["上杉绘梨衣"],"夏弥":["夏弥"],"耶梦加得":["夏弥"],"大地与山之王（妹）":["夏弥"],"耶梦加得/夏弥":["夏弥"],"矢吹樱":["矢吹樱"],"樱":["矢吹樱"],"曼施坦因":["曼施坦因"],"曼施坦因教授":["曼施坦因"],"风纪主任":["曼施坦因"],"萨沙·雷巴尔科":["萨沙·雷巴尔科"],"萨沙":["萨沙·雷巴尔科"],"奥丁":["奥丁"],"独眼神王":["奥丁"],"迈巴赫骑士":["奥丁"],"“奥丁”":["奥丁"],"弗拉梅尔":["弗拉梅尔"],"尼古拉斯·弗拉梅尔":["弗拉梅尔"],"佛拉梅尔":["弗拉梅尔"],"副校长":["弗拉梅尔"],"守夜人":["弗拉梅尔"],"守夜人弗拉梅尔":["弗拉梅尔"],"副校长弗拉梅尔":["弗拉梅尔"],"弗拉梅尔导师":["弗拉梅尔"],"帕西·加图索":["帕西·加图索"],"帕西":["帕西·加图索"],"秘书帕西":["帕西·加图索"],"古德里安":["古德里安"],"古德里安教授":["古德里安"],"陈雯雯":["陈雯雯"],"文学社社长":["陈雯雯"],"阿巴斯":["阿巴斯"],"阿巴斯·扎希尔":["阿巴斯"],"阿卜杜拉·阿巴斯":["阿巴斯"],"克里斯廷娜·卡巴耶娃":["克里斯廷娜·卡巴耶娃"],"克里斯廷娜":["克里斯廷娜·卡巴耶娃"],"克里斯廷娜血茧":["克里斯廷娜·卡巴耶娃"],"路麟城":["路麟城"],"路谷城":["路谷城"],"叔叔":["路谷城"],"奥金涅茨":["奥金涅茨"],"奥金涅茨备份体":["奥金涅茨"],"奥金涅茨蜕生体":["奥金涅茨"],"乔薇尼":["乔薇尼"],"苏茜":["苏茜"],"狮心会副会长":["苏茜"],"赵孟华":["赵孟华"],"赵公子":["赵孟华"],"兰斯洛特":["兰斯洛特"],"副会长":["兰斯洛特"],"守望者":["兰斯洛特"],"诺顿":["诺顿"],"老唐":["诺顿"],"罗纳德·唐":["诺顿"],"青铜与火之王（兄）":["诺顿"],"李熊":["诺顿"],"座头鲸":["座头鲸"],"贝奥武夫":["贝奥武夫"],"瑞吉蕾芙":["瑞吉蕾芙"],"柳淼淼":["柳淼淼"],"麦卡伦":["麦卡伦"],"夜叉":["夜叉"],"源氏重工巨汉":["夜叉"],"苏晓樯":["苏晓樯"],"苏小樯":["苏晓樯"],"苏晓嫱":["苏晓樯"],"小天女":["苏晓樯"],"弗罗斯特·加图索":["弗罗斯特·加图索"],"弗罗斯特":["弗罗斯特·加图索"],"庞贝代理":["弗罗斯特·加图索"],"苏小妍":["苏小妍"],"楚子航母亲":["苏小妍"],"维多利亚·斯诺顿":["维多利亚·斯诺顿"],"维多利亚":["维多利亚·斯诺顿"],"风魔小太郎":["风魔小太郎"],"上杉越":["上杉越"],"拉面师傅":["上杉越"],"老爹":["上杉越"],"前代影皇":["上杉越"],"伊莎贝尔":["伊莎贝尔"],"伊莎贝拉":["伊莎贝尔"],"文森特·冯·安德烈斯":["文森特·冯·安德烈斯"],"文森特":["文森特·冯·安德烈斯"],"婶婶":["婶婶"],"庞贝·加图索":["庞贝·加图索"],"庞贝":["庞贝·加图索"],"雪":["雪"],"宫本志雄":["宫本志雄"],"樱井七海":["樱井七海"],"邵一峰":["邵一峰"],"邵公子":["邵一峰"],"童年邵公子":["邵一峰"],"冈萨雷斯":["冈萨雷斯"],"图灵":["图灵"],"梅涅克·卡塞尔":["梅涅克·卡塞尔"],"梅涅克":["梅涅克·卡塞尔"],"初代狮心会长":["梅涅克·卡塞尔"],"犬山贺":["犬山贺"],"犬山家主":["犬山贺"],"初代日本分部长":["犬山贺"],"藤原信之介":["藤原信之介"],"路山彦":["路山彦"],"山彦老师":["路山彦"],"汉高":["汉高"],"菲德里斯·冯·汉高":["汉高"],"快手汉高":["汉高"],"楚天骄":["楚天骄"],"迈巴赫司机":["楚天骄"],"时间零专员":["楚天骄"],"楚天骄全息残影":["楚天骄"],"康斯坦丁":["康斯坦丁"],"青铜与火之王（弟）":["康斯坦丁"],"李雾月":["李雾月"],"嵬名雾月":["李雾月"],"西夏古尸少年":["李雾月"],"芬里厄":["芬里厄"],"大地与山之王（兄）":["芬里厄"],"海拉":["芬里厄"],"叶胜":["叶胜"],"叶胜师兄":["叶胜"],"奥列夫":["奥列夫"],"路鸣泽·堂弟":["路鸣泽·堂弟"],"路鸣泽（堂弟）":["路鸣泽·堂弟"],"麻生真":["麻生真"],"索尼娅":["索尼娅"],"龙马弦一郎":["龙马弦一郎"],"曼斯·龙德施泰特":["曼斯·龙德施泰特"],"曼斯":["曼斯·龙德施泰特"],"三峡端的曼斯":["曼斯·龙德施泰特"],"娜塔莎":["娜塔莎"],"老赫尔佐格博士":["老赫尔佐格博士"],"酒德亚纪":["酒德亚纪"],"亚纪":["酒德亚纪"],"藤原勘助":["藤原勘助"],"藤原堪助":["藤原勘助"],"伊丽莎白·洛朗":["伊丽莎白·洛朗"],"洛朗女爵":["伊丽莎白·洛朗"],"夏洛子爵":["夏洛子爵"],"富山雅史":["富山雅史"],"徐淼淼":["徐淼淼"],"杜登":["杜登"],"樱井小暮":["樱井小暮"],"甘贝特侯爵":["甘贝特侯爵"],"范德比尔特":["范德比尔特"],"初代星之玛利亚":["初代星之玛利亚"],"利维坦":["利维坦"],"唐森":["唐森"],"罗马里奥·唐森":["唐森"],"安娜":["安娜"],"木村浩":["木村浩"],"海狗爪子":["海狗爪子"],"瓦洛佳":["瓦洛佳"],"黑王尼德霍格":["黑王尼德霍格"],"尼德霍格":["黑王尼德霍格"],"黑王尼德霍格胚胎":["黑王尼德霍格"],"卡尔副部长":["卡尔副部长"],"卡尔":["卡尔副部长"],"塞尔玛":["塞尔玛"],"屠小娇":["屠小娇"],"巴布鲁":["巴布鲁"],"林凤隆":["林凤隆"],"弗里德里希·冯·隆":["林凤隆"],"张伯伦少校":["张伯伦少校"],"徐岩岩":["徐岩岩"],"樱井明":["樱井明"],"赫尔薇尔":["赫尔薇尔"],"阿尔法":["阿尔法"],"鬼":["鬼"],"万博倩":["万博倩"],"博倩":["万博倩"],"中岛早苗":["中岛早苗"],"公猪尼奥":["公猪尼奥"],"唐威":["唐威"],"奥尔露恩":["奥尔露恩"],"安东":["安东"],"安德鲁·加图索":["安德鲁·加图索"],"宫本泽":["宫本泽"],"小钱形平次":["小钱形平次"],"布莱尔·比特纳":["布莱尔·比特纳"],"帕西诺":["帕西诺"],"森隆子":["森隆子"],"烟灰":["烟灰"],"爱德华":["爱德华"],"白王":["白王"],"圣骸":["白王"],"绫小路熏":["绫小路熏"],"老林":["老林"],"舞王":["舞王"],"莫德勒":["莫德勒"],"辉夜姬":["辉夜姬"],"野田寿":["野田寿"],"长谷川义隆":["长谷川义隆"],"青木千夏":["青木千夏"],"马克西姆":["马克西姆"],"马耶克勋爵":["马耶克勋爵"],"陈墨瞳之父":["陈墨瞳之父"],"陈先生":["陈墨瞳之父"],"诺诺生父":["陈墨瞳之父"],"林年":["林年"],"玛特维":["林年"],"林年（S级）":["林年"],"林弦":["林弦"],"叶列娜":["叶列娜"],"罗曼诺夫·叶列娜":["叶列娜"],"金发女孩":["叶列娜"],"末代公主":["叶列娜"],"莉莉丝":["叶列娜"],"曼蒂·冈萨雷斯":["曼蒂·冈萨雷斯"],"曼蒂":["曼蒂·冈萨雷斯"],"Mandy":["曼蒂·冈萨雷斯"],"金丽人":["曼蒂·冈萨雷斯"],"李获月":["李获月"],"李月弦":["李获月"],"获月":["李获月"],"小月亮":["李获月"],"皇帝":["皇帝"],"司马栩栩":["司马栩栩"],"赵筎笙":["赵筎笙"],"程霜繁":["程霜繁"],"羽月莲":["羽月莲"],"邵南音":["邵南音"],"邵南琴":["邵南琴"],"paco":["paco"],"wonderpus":["wonderpus"],"宫本一心":["宫本一心"]},"events":[["0-0101-01","0/01/01","1900-08-29","1900-08-29","常规主线","现实主线","梅涅克与路山彦冒雨候船",["德国"]],["0-0101-02","0/01/01","1900-08-29","1900-08-29","常规主线","现实主线","玛丽皇后号如幽灵船靠港",["德国"]],["0-0101-03","0/01/01","1900-08-29","1900-08-29","常规主线","现实主线","昂热验货，对方拒收五万马克",["德国"]],["0-0101-04","0/01/01","1900-08-29","1900-08-29","常规主线","现实主线","玛丽皇后号冒着风暴离港",["德国"]],["0-0101-05","0/01/01","1900-08-29","1900-08-29","常规主线","现实主线","箱中是一口西夏古棺",["德国"]],["0-0102-01","0/01/02","1900-08-29","1900-08-29","常规主线","现实主线","三长老在庄园迎接标本",["德国"]],["0-0102-02","0/01/02","1900-08-29","1900-08-29","常规主线","现实主线","昂热随汉堡名医进入酒窖",["德国"]],["0-0102-03","0/01/02","1900-08-29","1900-08-29","常规主线","现实主线","夏洛与梅涅克谈“年轻人的时代”",["德国"]],["0-0102-04","0/01/02","1900-08-29","1900-08-29","常规主线","现实主线","狮心会雨中击掌",["德国"]],["0-0102-05","0/01/02","1900-08-29","1900-08-29","常规主线","现实主线","开棺：党项少年与镇邪法器",["德国"]],["0-0102-06","0/01/02","1900-08-29","1900-08-29","常规主线","现实主线","第一刀渗出鲜血",["德国"]],["0-0103-01","0/01/03","1900-08-29","1900-08-29","常规主线","现实主线","三长老密议尼德霍格",["德国"]],["0-0103-02","0/01/03","1900-08-29","1900-08-29","常规主线","现实主线","表决新领袖，议定卡塞尔学院",["德国"]],["0-0103-03","0/01/03","1900-08-30","1900-08-30","常规主线","现实主线","解剖：全新的物种",["德国"]],["0-0103-04","0/01/03","1900-08-30","1900-08-30","常规主线","现实主线","心跳与锁心针",["德国"]],["0-0103-05","0/01/03","1900-08-30","1900-08-30","常规主线","现实主线","长老会表决焚毁标本",["德国"]],["0-0103-06","0/01/03","1900-08-30","1900-08-30","常规主线","现实主线","莫德勒注射肾上腺素",["德国"]],["0-0104-01","0/01/04","1900-08-30","1900-08-30","常规主线","现实主线","昂热狂奔回酒窖",["德国"]],["0-0104-02","0/01/04","1900-08-30","1900-08-30","常规主线","现实主线","解剖室只剩血肉",["德国"]],["0-0104-03","0/01/04","1900-08-30","1900-08-30","常规主线","现实主线","开旗咒逼出敌人",["德国"]],["0-0104-04","0/01/04","1900-08-30","1900-08-30","常规主线","现实主线","骨翼与初代种的一击",["德国"]],["0-0104-05","0/01/04","1900-08-30","1900-08-30","常规主线","现实主线","酋长与老虎断后，梅涅克锁门",["德国"]],["0-0105-01","0/01/05","1900-08-30","1900-08-30","常规主线","现实主线","马耶克以空包为饵",["德国"]],["0-0105-02","0/01/05","1900-08-30","1900-08-30","常规主线","现实主线","长老会解散，梅涅克接任",["德国"]],["0-0105-03","0/01/05","1900-08-30","1900-08-30","常规主线","现实主线","古龙炸开地面破土而出",["德国"]],["0-0105-04","0/01/05","1900-08-30","1900-08-30","常规主线","现实主线","路山彦留下断后",["德国"]],["0-0105-05","0/01/05","1900-08-30","1900-08-30","常规主线","现实主线","镰鼬与王域",["德国"]],["0-0105-06","0/01/05","1900-08-30","1900-08-30","常规主线","现实主线","马车遭清廷武官死侍伏击",["德国"]],["0-0106-01","0/01/06","1900-08-30","1900-08-30","常规主线","现实主线","银汞炮雾与龙类的呼吸",["德国"]],["0-0106-02","0/01/06","1900-08-30","1900-08-30","常规主线","现实主线","底牌：鬼与贤者之石子弹",["德国"]],["0-0106-03","0/01/06","1900-08-30","1900-08-30","常规主线","现实主线","龙类的低语",["德国"]],["0-0106-04","0/01/06","1900-08-30","1900-08-30","常规主线","现实主线","吸血镰与爆血",["德国"]],["0-0106-05","0/01/06","1900-08-30","1900-08-30","常规主线","现实主线","“前面是皇宫，我们就开炮”",["德国"]],["0-0107-01","0/01/07","1900-08-30","1900-08-30","常规主线","现实主线","一刀斩五与看不见的刺客",["德国"]],["0-0107-02","0/01/07","1900-08-30","1900-08-30","常规主线","现实主线","“银翼”重现战场",["德国"]],["0-0107-03","0/01/07","1900-08-30","1900-08-30","常规主线","现实主线","甘贝特在01:23:45写下档案",["德国"]],["0-0107-04","0/01/07","1900-08-30","1900-08-30","常规主线","现实主线","逆袈裟斩出冥照",["德国"]],["0-0107-05","0/01/07","1900-08-30","1900-08-30","常规主线","现实主线","无尘之地与黑王之卵",["德国"]],["0-0107-06","0/01/07","1900-08-30","1900-08-30","常规主线","现实主线","烟灰炮击，甘贝特撞车，卵被送走",["德国"]],["0-0108-01","0/01/08","1900-08-30","1900-08-30","常规主线","现实主线","鬼在冬眠般的潜伏中等待",["德国"]],["0-0108-02","0/01/08","1900-08-30","1900-08-30","常规主线","现实主线","她想起十四岁那夜",["德国"]],["0-0108-03","0/01/08","1900-08-30","1900-08-30","常规主线","现实主线","四十发子弹与铜钟般的龙躯",["德国"]],["0-0108-04","0/01/08","1900-08-30","1900-08-30","常规主线","现实主线","勇气的意思",["德国"]],["0-0108-05","0/01/08","1900-08-30","1900-08-30","常规主线","现实主线","鬼迟疑一秒，战死",["德国"]],["0-0109-01","0/01/09","1900-08-30","1900-08-30","常规主线","现实主线","龙类坐在台阶上等人",["德国"]],["0-0109-02","0/01/09","1900-08-30","1900-08-30","常规主线","现实主线","最后的对话",["德国"]],["0-0109-03","0/01/09","1900-08-30","1900-08-30","常规主线","现实主线","“我们就是狮心会”",["德国"]],["0-0109-04","0/01/09","1900-08-30","1900-08-30","常规主线","现实主线","嵬名雾月与同归于尽",["德国"]],["0-0109-05","0/01/09","1900-08-30","1900-08-30","常规主线","现实主线","幸存者爬出地窖",["德国"]],["0-0201-01","0/02/01","1991-10-23","1991-10-23","常规主线","现实主线","雷娜塔等待月圆异象",["黑天鹅港"]],["0-0201-02","0/02/01","1991-10-23","1991-10-23","常规主线","现实主线","黑蛇破门释放雷娜塔",["黑天鹅港"]],["0-0201-03","0/02/01","1991-10-23","1991-10-23","常规主线","现实主线","雷娜塔追随黑蛇登上屋顶",["黑天鹅港"]],["0-0201-04","0/02/01","1991-10-23","1991-10-23","常规主线","现实主线","黑蛇占据礼拜堂预示归来",["黑天鹅港"]],["0-0202-01","0/02/02","1991-11-20","1991-11-20","常规主线","现实主线","邦达列夫冒雪抵达黑天鹅港",["黑天鹅港"]],["0-0202-02","0/02/02","1991-11-20","1991-11-20","常规主线","现实主线","邦达列夫试探赫尔佐格",["黑天鹅港"]],["0-0202-03","0/02/02","1991-11-20","1991-11-20","常规主线","现实主线","赫尔佐格展示实验儿童",["黑天鹅港"]],["0-0202-04","0/02/02","1991-11-20","1991-11-20","常规主线","现实主线","邦达列夫注意到雷娜塔",["黑天鹅港"]],["0-0202-05","0/02/02","1991-11-20","1991-11-20","常规主线","现实主线","木梆暴露孤儿院控制机制",["黑天鹅港"]],["0-0203-01","0/02/03","1991-11-21","1991-11-21","常规主线","现实主线","邦达列夫潜入秘密隧道",["黑天鹅港"]],["0-0203-02","0/02/03","1991-11-21","1991-11-21","常规主线","现实主线","地下骨骸与封印揭示龙巢",["黑天鹅港"]],["0-0203-03","0/02/03","1991-11-21","1991-11-21","常规主线","现实主线","邦达列夫自述皇族血缘",["黑天鹅港"]],["0-0203-04","0/02/03","1908-01-01","1908-01-01","常规主线","现实主线","历史资料：拉斯普京调查龙巢",["黑天鹅港"]],["0-0203-05","0/02/03","1991-11-21","1991-11-21","常规主线","现实主线","赫尔佐格展示混血种实验",["黑天鹅港"]],["0-0204-01","0/02/04","1991-11-21","1991-11-21","常规主线","现实主线","雷娜塔午夜潜入零号房",["黑天鹅港"]],["0-0204-02","0/02/04","1991-11-21","1991-11-21","常规主线","现实主线","雷娜塔发现被拘束的零号",["黑天鹅港"]],["0-0204-03","0/02/04","1991-11-21","1991-11-21","常规主线","现实主线","雷娜塔与零号建立信任",["黑天鹅港"]],["0-0204-04","0/02/04","1991-11-21","1991-11-21","常规主线","现实主线","透明入侵者逃离地下龙巢",["黑天鹅港"]],["0-0204-05","0/02/04","1991-11-21","1991-11-21","常规主线","现实主线","零号伪装失控保护雷娜塔",["黑天鹅港"]],["0-0205-01","0/02/05","1991-11-21","1991-11-21","常规主线","现实主线","邦达列夫识破零号房假现场",["黑天鹅港"]],["0-0205-02","0/02/05","1991-11-21","1991-11-21","常规主线","现实主线","基地启动迁移与灭口计划",["黑天鹅港"]],["0-0205-03","0/02/05","1991-12-21","1991-12-21","常规主线","现实主线","零号乘黑蛇再见雷娜塔",["黑天鹅港"]],["0-0205-04","0/02/05","1991-12-21","1991-12-21","常规主线","现实主线","雷娜塔与零号立下逃亡誓约",["黑天鹅港"]],["0-0205-05","0/02/05","1991-12-21","1991-12-21","常规主线","现实主线","邦达列夫部署“天鹅之死”",["黑天鹅港"]],["0-0206-01","0/02/06","1991-12-22","1991-12-22","常规主线","现实主线","圣诞庆典掩盖清洗准备",["黑天鹅港"]],["0-0206-02","0/02/06","1991-12-24","1991-12-24","常规主线","现实主线","赫尔佐格锁死圣诞舞会",["黑天鹅港"]],["0-0206-03","0/02/06","1991-12-24","1991-12-24","常规主线","现实主线","零号现身并陪雷娜塔跳舞",["黑天鹅港"]],["0-0206-04","0/02/06","1991-12-24","1991-12-24","常规主线","现实主线","邦达列夫背叛并掠走龙骨",["黑天鹅港"]],["0-0206-05","0/02/06","1991-12-24","1991-12-24","常规主线","现实主线","雷娜塔带零号逃离火海",["黑天鹅港"]],["0-0207-01","0/02/07","1991-12-24","1991-12-24","常规主线","现实主线","真空炸弹摧毁黑天鹅港",["黑天鹅港"]],["0-0207-02","0/02/07","1991-12-25","1991-12-25","常规主线","现实主线","战斗机折返追杀雷娜塔",["黑天鹅港"]],["0-0207-03","0/02/07","1991-12-25","1991-12-25","常规主线","现实主线","雷娜塔觉醒镜瞳仍遭重创",["黑天鹅港"]],["0-0207-04","0/02/07","1991-12-25","1991-12-25","常规主线","现实主线","零号复活雷娜塔并裁决空军",["黑天鹅港"]],["0-0207-05","0/02/07","1991-12-25","1991-12-25","常规主线","现实主线","古龙复苏并追随零号",["黑天鹅港"]],["0-0208-01","0/02/08","1992-01-25","1992-01-25","常规主线","现实主线","零号追查雷娜塔父母",["黑天鹅港"]],["0-0208-02","0/02/08","1992-01-25","1992-01-25","常规主线","现实主线","雷娜塔父母再次出卖女儿",["黑天鹅港"]],["0-0208-03","0/02/08","1992-01-25","1992-01-25","常规主线","现实主线","零号与雷娜塔准备离开莫斯科",["黑天鹅港"]],["0-0208-04","0/02/08","1992-01-25","1992-01-25","常规主线","现实主线","两人沿K4铁路线徒步逃亡",["黑天鹅港"]],["0-0208-05","0/02/08","1992-01-27","1992-01-27","常规主线","现实主线","雷娜塔接受新名“零”与新约",["黑天鹅港"]],["1-0101-01","1/01/01","2009-02-04","2009-02-04","常规主线","现实主线","剑道表演赛与立春家谈",["南方小城"]],["1-0101-02","1/01/01","2009-02-04","2009-02-04","常规主线","现实主线","班级群KY、CS鏖战与“剑道爱好者”",["南方小城"]],["1-0101-03","1/01/01","2009-02-04","2009-02-04","常规主线","现实主线","丽晶酒店密谈与林年“日常”",["南方小城"]],["1-0101-04","1/01/01","2009-02-05","2009-02-05","常规主线","现实主线","南山咖啡厅初晤与转机",["南方小城"]],["1-0101-05","1/01/01","2009-02-05","2009-02-05","常规主线","现实主线","路明非、火灾噩梦与丽晶会面",["南方小城"]],["1-0102-01","1/01/02","2009-02-06","2009-02-06","常规主线","现实主线","丽晶酒店签约与特聘林弦",["南方小城"]],["1-0102-02","1/01/02","2009-02-06","2009-02-06","常规主线","现实主线","河岸既视感与奔驰车谈",["南方小城"]],["1-0102-03","1/01/02","2009-02-06","2009-02-06","常规主线","现实主线","火锅诀别与曼蒂的人生警示",["南方小城"]],["1-0102-04","1/01/02","2009-02-09","2009-02-09","常规主线","现实主线","退租辞行、别楚子航与机上浅梦",["南方小城"]],["1-0103-01","1/01/03","2009-02-19","2009-02-19","常规主线","现实主线","机场遇芬格尔与登CC1000次快车",["南方小城"]],["1-0103-02","1/01/03","2009-02-19","2009-02-19","常规主线","现实主线","列车辅导：尼德霍格、秘党与死侍正史",["南方小城"]],["1-0103-03","1/01/03","2009-02-19","2009-02-19","常规主线","现实主线","入校、S级期许与初见富山雅史",["南方小城"]],["1-0103-04","1/01/03","2009-02-19","2009-02-19","常规主线","现实主线","三个密码箱与红龙幼崽回音",["南方小城"]],["1-0104-01","1/01/04","2009-02-19","2009-02-19","常规主线","现实主线","守夜人论坛赌盘与诺顿馆的恺撒",["南方小城"]],["1-0104-02","1/01/04","2009-02-20","2009-02-20","常规主线","现实主线","钟楼秘密、7秒28破纪录与食堂抢人",["南方小城"]],["1-0104-03","1/01/04","2009-02-21","2009-02-21","常规主线","现实主线","3E单独补考、灵视与黄金瞳初现",["南方小城"]],["1-0104-04","1/01/04","2009-02-21","2009-02-21","常规主线","现实主线","课表下达、未觉言灵与画中女孩",["南方小城"]],["1-0105-01","1/01/05","2009-02-22","2009-02-22","常规主线","现实主线","夜探地下档案室与施耐德对峙",["南方小城"]],["1-0105-02","1/01/05","2009-02-22","2009-02-22","常规主线","现实主线","昂热首课留堂与晋升S级",["南方小城"]],["1-0105-03","1/01/05","2009-02-22","2009-02-22","常规主线","现实主线","禁书区、信息部与安铂馆红毯",["南方小城"]],["1-0105-04","1/01/05","2009-02-22","2009-02-22","常规主线","现实主线","宴会“行路难”与初遇宫本一心",["南方小城"]],["1-0106-01","1/01/06","2009-02-22","2009-02-22","常规主线","现实主线","安铂馆试探与“拍刀刃”破局",["南方小城"]],["1-0106-02","1/01/06","2009-02-22","2009-02-22","常规主线","现实主线","恺撒结交与只奏华尔兹的舞会",["南方小城"]],["1-0106-03","1/01/06","2009-02-25","2009-02-25","常规主线","现实主线","图书馆打趣与战争实践课风声",["南方小城"]],["1-0106-04","1/01/06","2009-02-25","2009-02-25","常规主线","现实主线","昂热代课、“十番打”与“先先之先”",["南方小城"]],["1-0106-05","1/01/06","2009-02-25","2009-02-25","常规主线","现实主线","狮虎战平与林年一个照面制胜",["南方小城"]],["1-0107-01","1/01/07","2009-02-25","2009-02-25","常规主线","现实主线","二天一流断剑与校长“居合”对决",["南方小城"]],["1-0107-02","1/01/07","2009-03-01","2009-03-01","常规主线","现实主线","守夜人论坛热爆与执行部“赚钱”路",["南方小城"]],["1-0107-03","1/01/07","2009-03-01","2009-03-01","常规主线","现实主线","南北纪念医院接管与安德雷殉职",["南方小城"]],["1-0107-04","1/01/07","2009-03-02","2009-03-02","常规主线","现实主线","3区教学楼演习课与自由一日邀约",["南方小城"]],["1-0107-05","1/01/07","2009-03-02","2009-03-02","常规主线","现实主线","作战服领发、临界血限与一颗实弹",["南方小城"]],["1-0108-01","1/01/08","2009-03-03","2009-03-03","常规主线","现实主线","土豆汤梦境与CC1000上的《十日谈》",["南方小城"]],["1-0108-02","1/01/08","2009-03-03","2009-03-03","常规主线","现实主线","威利斯大厦任务简报与抛硬币定卧底",["南方小城"]],["1-0108-03","1/01/08","2009-03-03","2009-03-03","常规主线","现实主线","“贝塔”潜伏1201病房与初遇“海伦娜”",["南方小城"]],["1-0108-04","1/01/08","2009-03-03","2009-03-03","常规主线","现实主线","卡莱尔·卡佩粉丝暴动与女厕惊变",["南方小城"]],["1-0108-05","1/01/08","2009-03-03","2009-03-03","常规主线","现实主线","巨汉破门挟持与恺撒鸣枪喊“抢劫”控场",["南方小城"]],["1-0109-01","1/01/09","2009-03-03","2009-03-03","常规主线","现实主线","三米巨人异变与林年浅度释放言灵毙敌",["南方小城"]],["1-0109-02","1/01/09","2009-03-03","2009-03-03","常规主线","现实主线","白鸽殉职、误判“时间零”与烛光晚餐",["南方小城"]],["1-0109-03","1/01/09","2009-03-04","2009-03-04","常规主线","现实主线","停尸间无龙血女尸惊变",["南方小城"]],["1-0109-04","1/01/09","2009-03-04","2009-03-04","常规主线","现实主线","五铁链长廊抉择与言灵·刹那正式解封",["南方小城"]],["1-0109-05","1/01/09","2009-03-04","2009-03-04","常规主线","现实主线","《不灭之诗》破伪装与“海伦娜”真相",["南方小城"]],["1-0110-01","1/01/10","2009-03-04","2009-03-04","常规主线","现实主线","1301病房审讯：卡莱尔与“迟到的正义”",["南方小城"]],["1-0110-02","1/01/10","2009-03-04","2009-03-04","常规主线","现实主线","刹那斩伪龙形死侍与月光下一枪饯别",["南方小城"]],["1-0110-03","1/01/10","2009-03-04","2009-03-04","常规主线","现实主线","施耐德收尾、特洛伊赠语与A+绝密封存",["南方小城"]],["1-0110-04","1/01/10","2009-03-06","2009-03-06","常规主线","现实主线","暴雨返校、食堂猪肘子与《睡美人》热帖",["南方小城"]],["1-0110-05","1/01/10","2009-03-06","2009-03-06","常规主线","现实主线","黑苦荞下午茶、时间零演示与赴日邀请",["南方小城"]],["2-0101-01","2/01/01","2009-03-10","2009-03-10","常规主线","现实主线","校长室下午茶与东行之议",["日本"]],["2-0101-02","2/01/01","2009-02-04","2009-02-04","常规主线","现实主线","校长室密谈与“敲打”日本分部",["日本"]],["2-0101-03","2/01/01","2009-02-04","2009-02-04","常规主线","现实主线","303寝室、守夜人帖子与楚子航来讯",["日本"]],["2-0101-04","2/01/01","2009-03-11","2009-03-11","常规主线","现实主线","道馆早谈、阴流秘辛与一剑胜负",["日本"]],["2-0101-05","2/01/01","2009-02-04","2009-02-04","常规主线","现实主线","诺顿馆包场与“释放狮子之心”",["日本"]],["2-0101-06","2/01/01","2009-02-04","2009-02-04","常规主线","现实主线","学分危机、五语破译与暴血激素论",["日本"]],["2-0102-01","2/01/02","2009-02-04","2009-02-04","常规主线","现实主线","新宿夜总会逼供与犬山家急令",["日本"]],["2-0102-02","2/01/02","2009-02-04","2009-02-04","常规主线","现实主线","黑色车队与玉藻前俱乐部1946旧史",["日本"]],["2-0102-03","2/01/02","2009-02-04","2009-02-04","常规主线","现实主线","破译收官与三人小队加急启程",["日本"]],["2-0102-04","2/01/02","2009-02-04","2009-02-04","常规主线","现实主线","斯莱普尼尔、S级绝密与黑天鹅港浅梦",["日本"]],["2-0102-05","2/01/02","2009-02-04","2009-02-04","常规主线","现实主线","切指交代与成田接机",["日本"]],["2-0103-01","2/01/03","2009-02-04","2009-02-04","常规主线","现实主线","四谷之澜与一刀毙命",["日本"]],["2-0103-02","2/01/03","2009-02-04","2009-02-04","常规主线","现实主线","源氏重工执行局会议与猛鬼众露头",["日本"]],["2-0103-03","2/01/03","2009-02-04","2009-02-04","常规主线","现实主线","玉藻前接风宴、“若众”乌龙与黑道真相",["日本"]],["2-0103-04","2/01/03","2009-02-04","2009-02-04","常规主线","现实主线","柏悦酒店套房与战力自评",["日本"]],["2-0103-05","2/01/03","2009-02-04","2009-02-04","常规主线","现实主线","红川堂巡街、霸王餐与禁药风波",["日本"]],["2-0103-06","2/01/03","2009-02-04","2009-02-04","常规主线","现实主线","夜总会交锋与加油站汽油逼供",["日本"]],["2-0104-01","2/01/04","2009-02-04","2009-02-04","常规主线","现实主线","歌舞伎町一番街与青坊会社血战",["日本"]],["2-0104-02","2/01/04","2009-02-04","2009-02-04","常规主线","现实主线","无尘之地、关东煮夜话与广撒网定爆",["日本"]],["2-0104-03","2/01/04","2009-02-04","2009-02-04","常规主线","现实主线","204室无血缘兄妹与第六场爆炸",["日本"]],["2-0104-04","2/01/04","2009-02-04","2009-02-04","常规主线","现实主线","极乐酆都金属卡与源稚生开战令",["日本"]],["2-0104-05","2/01/04","2009-02-04","2009-02-04","常规主线","现实主线","国宝战车与富士国际赛车场探路",["日本"]],["2-0105-01","2/01/05","2009-02-04","2009-02-04","常规主线","现实主线","富士内场得号与单刀斩铁柱破围",["日本"]],["2-0105-02","2/01/05","2009-02-04","2009-02-04","常规主线","现实主线","以死人预约“极乐馆”与飞车枪战",["日本"]],["2-0105-03","2/01/05","2009-02-04","2009-02-04","常规主线","现实主线","初次血战、五阶刹那与蜘蛛切",["日本"]],["2-0105-04","2/01/05","2009-02-04","2009-02-04","常规主线","现实主线","狸猫换太子与绝密旧照",["日本"]],["2-0105-05","2/01/05","2009-02-04","2009-02-04","常规主线","现实主线","东京警视厅审讯室的“花瓶”",["日本"]],["2-0106-01","2/01/06","2009-03-20","2009-03-20","常规主线","现实主线","奔袭大阪、劫富商获赌本与“曼陀罗”噱头",["日本"]],["2-0106-02","2/01/06","2009-03-20","2009-03-20","常规主线","现实主线","地狱变相图、柏青哥试水与不限红破局法",["日本"]],["2-0106-03","2/01/06","2009-03-21","2009-03-21","常规主线","现实主线","枯坐两小时、三副牌记三鬼与初押两亿",["日本"]],["2-0106-04","2/01/06","2009-03-21","2009-03-21","常规主线","现实主线","男厕《失乐园》怪客、千亿巴别塔与樱井小暮",["日本"]],["2-0106-05","2/01/06","2009-03-21","2009-03-21","常规主线","现实主线","公卿王将降临、枪塞利齿与“故人”话术交锋",["日本"]],["2-0106-06","2/01/06","2009-03-21","2009-03-21","常规主线","现实主线","断帧斩五枪手、供出平田大友与五阶刹那强袭",["日本"]],["2-0107-01","2/01/07","2009-03-21","2009-03-21","常规主线","现实主线","青鳞改造体、无效木梆子与拼臂断颈杀招",["日本"]],["2-0107-02","2/01/07","2009-03-21","2009-03-21","常规主线","现实主线","肃清王之侍、王将“复活”与围笼绝境",["日本"]],["2-0107-03","2/01/07","2009-03-21","2009-03-21","常规主线","现实主线","远洋来电触发安全阀门、食堂梦境与三度暴血时间零",["日本"]],["2-0107-04","2/01/07","2009-03-21","2009-03-21","常规主线","现实主线","警视厅诈位、焚馆悬红与垃圾车获救",["日本"]],["2-0107-05","2/01/07","2009-03-24","2009-03-24","常规主线","现实主线","源氏重工病房探视、守口如瓶与远洋死契",["日本"]],["2-0108-01","2/01/08","2009-02-04","2009-02-04","常规主线","现实主线","33层软禁、三度暴血后遗症与守夜人吃瓜",["日本"]],["2-0108-02","2/01/08","2009-02-04","2009-02-04","常规主线","现实主线","醒神寺茶会、辉夜姬删帖与橘政宗放血定计",["日本"]],["2-0108-03","2/01/08","2009-02-04","2009-02-04","常规主线","现实主线","“求不挂科”翻车、林年破壁撞墙与苏丹金字塔取心",["日本"]],["2-0108-04","2/01/08","2009-02-04","2009-02-04","常规主线","现实主线","大陆银行开户、2800米“圣裁”狙击与赴日航班暗潮",["日本"]],["2-0109-01","2/01/09","2009-03-28","2009-03-28","常规主线","现实主线","成田机场会面paco与五百万美元“快递”契约",["日本"]],["2-0109-02","2/01/09","2009-02-04","2009-02-04","常规主线","现实主线","33层魔鬼训练、局域网冷枪结识“绘梨衣のPSN”与拳皇十割",["日本"]],["2-0109-03","2/01/09","2009-02-04","2009-02-04","常规主线","现实主线","绘梨衣离家出走、樱花大道炸法拉利与强攻大厦",["日本"]],["2-0109-04","2/01/09","2009-02-04","2009-02-04","常规主线","现实主线","煤气皮卡爆破、退役特警铃木芳子反杀与诡异电台回音",["日本"]],["2-0109-05","2/01/09","2009-02-04","2009-02-04","常规主线","现实主线","良一托刀、时间零越狱与35层铅笔钉尸揭晓“S”级密令",["日本"]],["2-0110-01","2/01/10","2009-02-04","2009-02-04","常规主线","现实主线","徒脚踹门、跨洋连线施耐德与诺玛背刺辉夜姬",["日本"]],["2-0110-02","2/01/10","2009-02-04","2009-02-04","常规主线","现实主线","寸劲开柜、铃木芳子甩血与百名“活死人”围猎",["日本"]],["2-0110-03","2/01/10","2009-02-04","2009-02-04","常规主线","现实主线","“一百零八”斩首清场与U盘锁闸",["日本"]],["2-0110-04","2/01/10","2009-02-04","2009-02-04","常规主线","现实主线","噬罪者铁腕、过载焚库绝杀“仙蒂瑞拉”",["日本"]],["2-0110-05","2/01/10","2009-02-04","2009-02-04","常规主线","现实主线","“血缘”揭秘、素妆男人俯瞰与源稚生断敌归来",["日本"]],["2-0111-01","2/01/11","2009-02-04","2009-02-04","常规主线","现实主线","雇佣兵撤逃与酒德麻衣截停源稚生",["日本"]],["2-0111-02","2/01/11","2009-02-04","2009-02-04","常规主线","现实主线","辉夜姬爆炸与走廊油脂阳谋",["日本"]],["2-0111-03","2/01/11","2009-02-04","2009-02-04","常规主线","现实主线","投掷曼蒂破局与“圣裁”重创",["日本"]],["2-0111-04","2/01/11","2009-02-04","2009-02-04","常规主线","现实主线","剖析圣裁与风间琉璃现身",["日本"]],["2-0111-05","2/01/11","2009-02-04","2009-02-04","常规主线","现实主线","疾风三月斩、居合破示现与曼蒂神枪",["日本"]],["2-0112-01","2/01/12","2009-02-04","2009-02-04","常规主线","现实主线","皮卡丘递箱、魔方契约与白衣吃面",["日本"]],["2-0112-02","2/01/12","2009-02-04","2009-02-04","常规主线","现实主线","Cube安全阀门与黑龙尾椎球棒",["日本"]],["2-0112-03","2/01/12","2009-02-04","2009-02-04","常规主线","现实主线","曼蒂仙贝装死、破楼坠街与白雾劝降",["日本"]],["2-0112-04","2/01/12","2009-02-04","2009-02-04","常规主线","现实主线","九阶刹那级血战、苍白龙鳞与言灵·梦貘",["日本"]],["2-0112-05","2/01/12","2009-02-04","2009-02-04","常规主线","现实主线","维多邦秘辛、复合领域与后翼弃兵",["日本"]],["2-0113-01","2/01/13","2009-02-04","2009-02-04","常规主线","现实主线","曼蒂“戒律”处决玛利亚与大久保改命",["日本"]],["2-0113-02","2/01/13","2009-02-04","2009-02-04","常规主线","现实主线","“源”字烟袋与上杉绘梨衣言灵·审判",["日本"]],["2-0113-03","2/01/13","2009-02-04","2009-02-04","常规主线","现实主线","拳皇虐源稚生与寿喜烧试探",["日本"]],["2-0113-04","2/01/13","2009-02-04","2009-02-04","常规主线","现实主线","神乐舞、遣返书与保密协议",["日本"]],["2-0113-05","2/01/13","2009-02-04","2009-02-04","常规主线","现实主线","茶烟论道与六阶胜七阶",["日本"]],["2-0114-01","2/01/14","2009-03-22","2009-03-22","常规主线","现实主线","红眼包机归程与彩虹大桥故人",["日本"]],["2-0114-02","2/01/14","2009-04-06","2009-04-06","常规主线","现实主线","解禁、“比武招亲”与直播翻车",["日本"]],["2-0114-03","2/01/14","2009-04-06","2009-04-06","常规主线","现实主线","淳咖啡、“夏弥”谜团与施耐德短信",["日本"]],["2-0114-04","2/01/14","2009-04-09","2009-04-09","常规主线","现实主线","行车记录仪孤本与执行部临时专员",["日本"]],["2-0114-05","2/01/14","2009-04-01","2009-04-01","常规主线","现实主线","深入地下120米瓦特阿尔海姆",["日本"]],["2-0115-01","2/01/15","2009-02-04","2009-02-04","常规主线","现实主线","魔改跑步机爆炸与“五挺机枪之力”",["日本"]],["2-0115-02","2/01/15","2009-02-04","2009-02-04","常规主线","现实主线","金发女孩借体放风与龙谱周考画王八",["日本"]],["2-0115-03","2/01/15","2009-02-04","2009-02-04","常规主线","现实主线","冷知识破绽与“那就好”",["日本"]],["2-0115-04","2/01/15","2009-05-20","2009-05-20","常规主线","现实主线","台风“洋葱”、木棺与七阶刹那斩三代种",["日本"]],["2-0115-05","2/01/15","2009-05-20","2009-05-20","常规主线","现实主线","摩尼亚赫号封棺与电召查楚子航",["日本"]],["3-0101-01","3/01/01","2004-07-03","2004-07-03","常规主线","现实主线","仕兰屋檐初遇与迈巴赫62",["卡塞尔学院"]],["3-0101-02","3/01/01","2009-07-03","2009-07-03","常规主线","现实主线","6路公交、卡塞尔执念与世界树校徽",["卡塞尔学院"]],["3-0101-03","3/01/01","2009-07-03","2009-07-03","常规主线","现实主线","八宝山疾追、血系结罗与实弹对峙",["卡塞尔学院"]],["3-0101-04","3/01/01","2009-07-03","2009-07-03","常规主线","现实主线","废教堂“永生”骗局与火钳破局",["卡塞尔学院"]],["3-0101-05","3/01/01","2009-07-03","2009-07-03","常规主线","现实主线","熔盛铸钢厂问谈与“请客”短信",["卡塞尔学院"]],["3-0102-01","3/01/02","2009-02-04","2009-02-04","常规主线","现实主线","客机降落、后勤部长接机与强抢奔驰S500",["卡塞尔学院"]],["3-0102-02","3/01/02","2009-02-04","2009-02-04","常规主线","现实主线","金发女孩陪驾与幽灵迈巴赫撞击",["卡塞尔学院"]],["3-0102-03","3/01/02","2009-02-04","2009-02-04","常规主线","现实主线","000号高架路、暴血撕裂领域与八足神骏",["卡塞尔学院"]],["3-0102-04","3/01/02","2009-02-04","2009-02-04","常规主线","现实主线","250码冲锋、屠戮死侍与奥丁降临",["卡塞尔学院"]],["3-0102-05","3/01/02","2009-02-04","2009-02-04","常规主线","现实主线","王域压制、昆古尼尔七创与真正目标",["卡塞尔学院"]],["3-0102-06","3/01/02","2009-02-04","2009-02-04","常规主线","现实主线","命运之线、四道锁链与“言灵·浮生”",["卡塞尔学院"]],["3-0103-01","3/01/03","2009-02-04","2009-02-04","常规主线","现实主线","雨字号包厢聚首与楚子航降临",["卡塞尔学院"]],["3-0103-02","3/01/03","2009-02-04","2009-02-04","常规主线","现实主线","Alinea食演、试探血统与执行部透底",["卡塞尔学院"]],["3-0103-03","3/01/03","2009-02-04","2009-02-04","常规主线","现实主线","浮生后遗症爆发与苏晓樯尴尬冷场",["卡塞尔学院"]],["3-0103-04","3/01/03","2009-02-04","2009-02-04","常规主线","现实主线","大丽菊、“浮生”109秘辛与生父“楚天骄”",["卡塞尔学院"]],["3-0103-05","3/01/03","2009-02-04","2009-02-04","常规主线","现实主线","04年蒲公英台风夜与编号a.d.0043",["卡塞尔学院"]],["3-0104-01","3/01/04","2009-02-04","2009-02-04","常规主线","现实主线","水管借口、追查“犹太人大亨”与启程案发地",["卡塞尔学院"]],["3-0104-02","3/01/04","2009-02-04","2009-02-04","常规主线","现实主线","煎饼果子、灵魂审问与“原始血统精炼”",["卡塞尔学院"]],["3-0104-03","3/01/04","2009-02-04","2009-02-04","常规主线","现实主线","冤家路窄、转轮立威与丽晶流星灯误拍",["卡塞尔学院"]],["3-0104-04","3/01/04","2009-02-04","2009-02-04","常规主线","现实主线","群照绯闻、乌龙放行与“浮生”失控",["卡塞尔学院"]],["3-0105-01","3/01/05","2009-02-04","2009-02-04","常规主线","现实主线","误会暂解、留宿小天女与薯片笑脸",["卡塞尔学院"]],["3-0105-02","3/01/05","2009-02-04","2009-02-04","常规主线","现实主线","高架路复盘与白王系“言灵·浮生”真谛",["卡塞尔学院"]],["3-0105-03","3/01/05","2009-02-04","2009-02-04","常规主线","现实主线","《围城》早安与永不猜中的硬币之约",["卡塞尔学院"]],["3-0105-04","3/01/05","2009-02-04","2009-02-04","常规主线","现实主线","王牌狗仔芬格尔、11G拍卖情报与邵一峰",["卡塞尔学院"]],["3-0105-05","3/01/05","2009-02-04","2009-02-04","常规主线","现实主线","时间零无影潜入第31届Petrus品酒会",["卡塞尔学院"]],["3-0106-01","3/01/06","2009-02-04","2009-02-04","常规主线","现实主线","邵公子的“师姐”与拉三“界面复刻演示绑架”",["卡塞尔学院"]],["3-0106-02","3/01/06","2009-02-04","2009-02-04","常规主线","现实主线","“守门小费”反杀与匕首审出雾尼歌剧院",["卡塞尔学院"]],["3-0106-03","3/01/06","2009-02-04","2009-02-04","常规主线","现实主线","“记忆回廊”、浮生试斩与惊觉奥丁“时间零”",["卡塞尔学院"]],["3-0106-04","3/01/06","2009-02-04","2009-02-04","常规主线","现实主线","私查楚天骄、校董会暗线与咖啡厅档案",["卡塞尔学院"]],["3-0107-01","3/01/07","2009-02-04","2009-02-04","常规主线","现实主线","楚天骄二十年履历、硬币三猜与拍立得",["卡塞尔学院"]],["3-0107-02","3/01/07","2009-02-04","2009-02-04","常规主线","现实主线","老梁追忆老楚与床下暗门",["卡塞尔学院"]],["3-0107-03","3/01/07","2009-02-04","2009-02-04","常规主线","现实主线","黑胶侧写、红线天网与黑王尼德霍格",["卡塞尔学院"]],["3-0107-04","3/01/07","2009-02-04","2009-02-04","常规主线","现实主线","“狮心会”之嘱",["卡塞尔学院"]],["3-0108-01","3/01/08","2009-02-04","2009-02-04","常规主线","现实主线","虚假风浪清场、世家云集与A级升级",["卡塞尔学院"]],["3-0108-02","3/01/08","2009-02-04","2009-02-04","常规主线","现实主线","黑鹰直升机、“师姐”陈墨瞳登场与时间零潜入",["卡塞尔学院"]],["3-0108-03","3/01/08","2009-02-04","2009-02-04","常规主线","现实主线","“亚伯拉罕”真相与后台急电007",["卡塞尔学院"]],["3-0108-04","3/01/08","2009-02-04","2009-02-04","常规主线","现实主线","20倍慢放不可见的掷匕警告",["卡塞尔学院"]],["3-0109-01","3/01/09","2009-02-04","2009-02-04","常规主线","现实主线","66号包场、“永生”水蛭与“血统重铸技术”",["卡塞尔学院"]],["3-0109-02","3/01/09","2009-02-04","2009-02-04","常规主线","现实主线","007棋局、T1级黄金瞳与“和氏璧”",["卡塞尔学院"]],["3-0109-03","3/01/09","2009-02-04","2009-02-04","常规主线","现实主线","“幸运弹”、镰鼬配蛇与百米瞬杀",["卡塞尔学院"]],["3-0110-01","3/01/10","2009-02-04","2009-02-04","常规主线","现实主线","皇帝窃禁书、paco连死两次与喝退酒德麻衣",["卡塞尔学院"]],["3-0110-02","3/01/10","2009-02-04","2009-02-04","常规主线","现实主线","冰窖水银矩阵、校董会摊牌与一刀捅毁“永生”水蛭",["卡塞尔学院"]],["3-0110-03","3/01/10","2009-02-04","2009-02-04","常规主线","现实主线","“斩美人”秘辛与paco七窍流血暴毙",["卡塞尔学院"]],["3-0110-04","3/01/10","2009-02-04","2009-02-04","常规主线","现实主线","“第二张面子”、右手硬币与叶列娜旧梦",["卡塞尔学院"]],["3-0111-01","3/01/11","2009-02-04","2009-02-04","常规主线","现实主线","生存指南与林弦接站",["卡塞尔学院"]],["3-0111-02","3/01/11","2009-02-04","2009-02-04","常规主线","现实主线","刀鞘拍弹、林弦晕厥与入局",["卡塞尔学院"]],["3-0111-03","3/01/11","2009-02-04","2009-02-04","常规主线","现实主线","兼容性分析钳形与“牙”小队惨案",["卡塞尔学院"]],["3-0111-04","3/01/11","2009-02-04","2009-02-04","常规主线","现实主线","永固化猜想与枪阵瞬灭",["卡塞尔学院"]],["3-0111-05","3/01/11","2009-02-04","2009-02-04","常规主线","现实主线","道德制高点与无声敌意",["卡塞尔学院"]],["3-0112-01","3/01/12","2009-02-04","2009-02-04","常规主线","现实主线","八阶刹那、浮生闪袭与迫击炮洗地",["卡塞尔学院"]],["3-0112-02","3/01/12","2009-02-04","2009-02-04","常规主线","现实主线","菊一文字则宗斗狄克推多",["卡塞尔学院"]],["3-0112-03","3/01/12","2009-02-04","2009-02-04","常规主线","现实主线","三千美元会费与十八秒",["卡塞尔学院"]],["3-0112-04","3/01/12","2009-02-04","2009-02-04","常规主线","现实主线","塞勒姆记忆与“两件”疑云",["卡塞尔学院"]],["3-0112-05","3/01/12","2009-02-04","2009-02-04","常规主线","现实主线","“小怪物”与叶列娜之约",["卡塞尔学院"]],["3-0113-01","3/01/13","2009-02-04","2009-02-04","常规主线","现实主线","迟到七分钟、维乐娃索签与群魔乱舞",["卡塞尔学院"]],["3-0113-02","3/01/13","1990-01-01","1990-01-01","常规主线","现实主线","葬礼雪人、玛特维与篡改认知",["卡塞尔学院"]],["3-0113-03","3/01/13","2009-02-04","2009-02-04","常规主线","现实主线","末代沙皇公主、猎杀龙王与“混血君主”",["卡塞尔学院"]],["3-0113-04","3/01/13","2009-02-04","2009-02-04","常规主线","现实主线","认知干扰与临界血限",["卡塞尔学院"]],["3-0113-05","3/01/13","2009-02-04","2009-02-04","常规主线","现实主线","生日杀机与十克走私钚",["卡塞尔学院"]],["4-0101-01","4/01/01","2009-02-04","2009-02-04","常规主线","现实主线","诺顿馆交接与“S”级荣誉会员",["卡塞尔学院"]],["4-0101-02","4/01/01","2009-02-04","2009-02-04","常规主线","现实主线","曼蒂生日、子弹吊坠与“黑色皇帝”",["卡塞尔学院"]],["4-0101-03","4/01/01","2009-02-04","2009-02-04","常规主线","现实主线","全校接力情歌与维乐娃告白",["卡塞尔学院"]],["4-0101-04","4/01/01","2009-02-04","2009-02-04","常规主线","现实主线","影院抓捕与《血情小镇》异变",["卡塞尔学院"]],["4-0101-05","4/01/01","2009-02-04","2009-02-04","常规主线","现实主线","梦中弈者与“1984年”失忆清醒",["卡塞尔学院"]],["4-0102-01","4/01/02","2009-02-04","2009-02-04","常规主线","现实主线","保时捷风云人物与三名诡异转校生",["卡塞尔学院"]],["4-0102-02","4/01/02","2009-02-04","2009-02-04","常规主线","现实主线","999分幻境、叶列娜揭密阳谋与施耐德邀影",["卡塞尔学院"]],["4-0102-03","4/01/02","2009-02-04","2009-02-04","常规主线","现实主线","快棋斩亚军、老师遇刺与记忆侵蚀",["卡塞尔学院"]],["4-0102-04","4/01/02","2009-02-04","2009-02-04","常规主线","现实主线","派对来电与“倒立大牙怪物”惊魂",["卡塞尔学院"]],["4-0102-05","4/01/02","2009-02-04","2009-02-04","常规主线","现实主线","警署审讯室、血腥现场与陈墨瞳试探",["卡塞尔学院"]],["4-0102-06","4/01/02","2009-02-04","2009-02-04","常规主线","现实主线","窗外流量采样苏茜与维乐娃，“林年”入耳",["卡塞尔学院"]],["4-0103-01","4/01/03","2009-02-04","2009-02-04","常规主线","现实主线","流量采样密谈与锁疑“女主角”",["卡塞尔学院"]],["4-0103-02","4/01/03","2009-02-04","2009-02-04","常规主线","现实主线","黄金瞳指印、曲光排斥与仙贝脱身",["卡塞尔学院"]],["4-0103-03","4/01/03","2009-02-04","2009-02-04","常规主线","现实主线","“言灵·歧路”与“言灵·蛇”",["卡塞尔学院"]],["4-0103-04","4/01/03","2009-02-04","2009-02-04","常规主线","现实主线","叶列娜冷笑话与肉身入镇",["卡塞尔学院"]],["4-0103-05","4/01/03","2009-02-04","2009-02-04","常规主线","现实主线","新邻居“林年与林弦”与一句“师弟”",["卡塞尔学院"]],["4-0104-01","4/01/04","2009-02-04","2009-02-04","常规主线","现实主线","六亲不认暴打转校生与校长室训话",["卡塞尔学院"]],["4-0104-02","4/01/04","2009-02-04","2009-02-04","常规主线","现实主线","奥卡姆剃刀、帐篷钉虐杀与《圣经》死法",["卡塞尔学院"]],["4-0104-03","4/01/04","2009-02-04","2009-02-04","常规主线","现实主线","天罗地网诱饵阵与“两轮圆日”",["卡塞尔学院"]],["4-0104-04","4/01/04","2009-02-04","2009-02-04","常规主线","现实主线","白蜡像天使、第三轮太阳与斩裂曜日",["卡塞尔学院"]],["4-0104-05","4/01/04","2009-02-04","2009-02-04","常规主线","现实主线","尼伯龙根计划与“最后一天”",["卡塞尔学院"]],["4-0104-06","4/01/04","2009-02-04","2009-02-04","常规主线","现实主线","8.2分金发数轴、旧情与“竖旗挡刀”",["卡塞尔学院"]],["4-0105-01","4/01/05","2009-02-04","2009-02-04","常规主线","现实主线","暴雨袭镇、劫军火库备战与体育馆阳谋",["卡塞尔学院"]],["4-0105-02","4/01/05","2009-02-04","2009-02-04","常规主线","现实主线","摩西分雨“神道”、二度暴血与水刺虐杀",["卡塞尔学院"]],["4-0105-03","4/01/05","2009-02-04","2009-02-04","常规主线","现实主线","八阶刹那、浮生交锋与九百米一赌",["卡塞尔学院"]],["4-0105-04","4/01/05","2009-02-04","2009-02-04","常规主线","现实主线","“молодцы”惊变、天台危机与血字“1”",["卡塞尔学院"]],["4-0105-05","4/01/05","2009-02-04","2009-02-04","常规主线","现实主线","维乐娃自裁救曼蒂与最后“十二点”",["卡塞尔学院"]],["4-0106-01","4/01/06","2009-02-04","2009-02-04","常规主线","现实主线","出征学院、厨房亮明身份与操场斩局",["卡塞尔学院"]],["4-0106-02","4/01/06","2009-02-04","2009-02-04","常规主线","现实主线","意面摊牌、复盘全局与曼蒂效忠",["卡塞尔学院"]],["4-0106-03","4/01/06","2009-02-04","2009-02-04","常规主线","现实主线","三方对谈与“皇帝”组织核心情报",["卡塞尔学院"]],["4-0106-04","4/01/06","2009-02-04","2009-02-04","常规主线","现实主线","迷宫收尾、影院“卵”裂解与戒律枪击",["卡塞尔学院"]],["4-0106-05","4/01/06","2009-12-25","2009-12-25","常规主线","现实主线","床边六访与圣诞节警报",["卡塞尔学院"]],["4-0107-01","4/01/07","2009-12-25","2009-12-25","常规主线","现实主线","破舱苏醒、贤者之石秘闻与英灵殿审判",["卡塞尔学院"]],["4-0107-02","4/01/07","2009-02-04","2009-02-04","常规主线","现实主线","康复重聚、昂热残红夜谈与切尔诺贝利真相",["卡塞尔学院"]],["4-0107-03","4/01/07","2009-02-04","2009-02-04","常规主线","现实主线","钟楼血液样本实验与“蚕食”之谜",["卡塞尔学院"]],["4-0107-04","4/01/07","2009-02-04","2009-02-04","常规主线","现实主线","雪原记忆回廊与叶列娜沉睡真相",["卡塞尔学院"]],["4-0107-05","4/01/07","2009-02-04","2009-02-04","常规主线","现实主线","诺顿馆宿敌暗涌、303重聚与高危言灵君焰",["卡塞尔学院"]],["4-0108-01","4/01/08","2009-02-04","2009-02-04","常规主线","现实主线","淳咖啡暴血秘辛、月光杀人案与封神之路",["卡塞尔学院"]],["4-0108-02","4/01/08","2009-02-04","2009-02-04","常规主线","现实主线","大雾候机闲聊与头等舱昂热站队摊牌",["卡塞尔学院"]],["4-0108-03","4/01/08","2009-02-04","2009-02-04","常规主线","现实主线","赤脚屠夫标杆、时间零打雪仗与洛朗豪车棋局",["卡塞尔学院"]],["4-0108-04","4/01/08","2009-02-04","2009-02-04","常规主线","现实主线","秘党紧急会议、日本录像指控与暴血论文",["卡塞尔学院"]],["4-0108-05","4/01/08","2009-02-04","2009-02-04","常规主线","现实主线","大一S级觐见长老会与风暴前奏",["卡塞尔学院"]],["4-0109-01","4/01/09","2009-02-04","2009-02-04","常规主线","现实主线","拆铃舌立威、血统摊牌与“尼伯龙根计划”",["卡塞尔学院"]],["4-0109-02","4/01/09","2009-02-04","2009-02-04","常规主线","现实主线","套房密谈、昂热撮合与“第二道保险”",["卡塞尔学院"]],["4-0109-03","4/01/09","2009-02-04","2009-02-04","常规主线","现实主线","禁闭室斗殴、言灵血泉与“皇帝”密晤",["卡塞尔学院"]],["4-0109-04","4/01/09","2010-01-20","2010-01-20","常规主线","现实主线","开学暴动追捕令与演习场双枪封神",["卡塞尔学院"]],["4-0109-05","4/01/09","2009-02-04","2009-02-04","常规主线","现实主线","白帝城下潜部署与CC1000诺玛奇刊",["卡塞尔学院"]],["4-0110-01","4/01/10","2009-02-04","2009-02-04","常规主线","现实主线","芝加哥宾利、云端谈心与大都会闭馆密晤",["卡塞尔学院"]],["4-0110-02","4/01/10","2009-02-04","2009-02-04","常规主线","现实主线","《圣母与圣婴》诡谲解说与林弦反客为主",["卡塞尔学院"]],["4-0110-03","4/01/10","2009-02-04","2009-02-04","常规主线","现实主线","东河畔求婚试探与唐人街金玫瑰旗袍",["卡塞尔学院"]],["4-0110-04","4/01/10","2009-02-04","2009-02-04","常规主线","现实主线","凌晨密信与Horsepower提走One：1",["卡塞尔学院"]],["4-0110-05","4/01/10","2009-02-04","2009-02-04","常规主线","现实主线","布鲁克林追捕档案与“布鲁克林潮热”",["卡塞尔学院"]],["4-0111-01","4/01/11","2009-02-04","2009-02-04","常规主线","现实主线","布鲁克林潮热与林弦“侧写”",["卡塞尔学院"]],["4-0111-02","4/01/11","2009-02-04","2009-02-04","常规主线","现实主线","后巷密谈、吧台拔枪与多姆现身",["卡塞尔学院"]],["4-0111-03","4/01/11","2009-02-04","2009-02-04","常规主线","现实主线","凤头百灵、警网封锁与《DejaVu》飙车",["卡塞尔学院"]],["4-0111-04","4/01/11","2009-02-04","2009-02-04","常规主线","现实主线","铁柱清障、时间零突进与帝国大厦夺车",["卡塞尔学院"]],["4-0111-05","4/01/11","2009-02-04","2009-02-04","常规主线","现实主线","白石桥永固化与十狱暴动秘辛",["卡塞尔学院"]],["4-0112-01","4/01/12","2009-02-04","2009-02-04","常规主线","现实主线","多姆复仇誓言、两月宽限与“网恋女友”曝光",["卡塞尔学院"]],["4-0112-02","4/01/12","2009-02-04","2009-02-04","常规主线","现实主线","灰狗巴士交接与叶胜、酒德亚纪潜水伏笔",["卡塞尔学院"]],["4-0112-03","4/01/12","2009-02-04","2009-02-04","常规主线","现实主线","白石隆浩档案与羽田机场黄鸭接机",["卡塞尔学院"]],["4-0112-04","4/01/12","2009-02-04","2009-02-04","常规主线","现实主线","羽田封锁与“向冷酷兄长的背叛”",["卡塞尔学院"]],["4-0112-05","4/01/12","2009-02-04","2009-02-04","常规主线","现实主线","大田区谈心、涩谷换装与迪士尼金色公主",["卡塞尔学院"]],["4-0113-01","4/01/13","2009-02-04","2009-02-04","常规主线","现实主线","尊享导览、神秘奖券与paco幕后控场",["卡塞尔学院"]],["4-0113-02","4/01/13","2009-02-04","2009-02-04","常规主线","现实主线","金发执念、黑道“公司团建”与苏丹王子登台",["卡塞尔学院"]],["4-0113-03","4/01/13","2009-02-04","2009-02-04","常规主线","现实主线","人工湖破围、三公主茶话会与“沉睡魔咒”破局",["卡塞尔学院"]],["4-0113-04","4/01/13","2009-02-04","2009-02-04","常规主线","现实主线","卡通城游园车追击与加勒比海盗隧道刀术决战",["卡塞尔学院"]],["4-0113-05","4/01/13","2009-02-04","2009-02-04","常规主线","现实主线","黑珍珠号四番八相与斜桅“借位拥吻”谢幕",["卡塞尔学院"]],["4-0114-01","4/01/14","2009-02-04","2009-02-04","常规主线","现实主线","交野市离家少女与“大久保良一”骗局",["卡塞尔学院"]],["4-0114-02","4/01/14","2009-02-04","2009-02-04","常规主线","现实主线","“Tamao”便当客、1303室逆转与“血”药死局",["卡塞尔学院"]],["4-0114-03","4/01/14","2009-02-04","2009-02-04","常规主线","现实主线","SAT强袭、肉身扑雷与伪装特警狙杀",["卡塞尔学院"]],["4-0114-04","4/01/14","2009-02-04","2009-02-04","常规主线","现实主线","威尼斯大厦放血、五人脚步与阿帕奇天降",["卡塞尔学院"]],["4-0114-05","4/01/14","2009-02-04","2009-02-04","常规主线","现实主线","龙马熏护航、高空跃落与“年轻之皇”",["卡塞尔学院"]],["4-0115-01","4/01/15","2009-02-04","2009-02-04","常规主线","现实主线","良一催眠释怀与白石隆浩酷刑",["卡塞尔学院"]],["4-0115-02","4/01/15","2009-02-04","2009-02-04","常规主线","现实主线","三局将棋屠杀与血统重测试探",["卡塞尔学院"]],["4-0115-03","4/01/15","2009-02-04","2009-02-04","常规主线","现实主线","宗师“毕业传授”之谜与“归来仍是少年”",["卡塞尔学院"]],["4-0115-04","4/01/15","2009-02-04","2009-02-04","常规主线","现实主线","京川舞新生、九阶刹那清剿与金色幻影",["卡塞尔学院"]],["4-0115-05","4/01/15","2009-02-04","2009-02-04","常规主线","现实主线","江佩玖司南定龙穴与摩尼亚赫号集体灵视",["卡塞尔学院"]],["5-0101-01","5/01/01","2009-02-04","2009-02-04","常规主线","现实主线","《是谁杀了赵先生》片场“搞笑角色”",["上海"]],["5-0101-02","5/01/01","2009-02-04","2009-02-04","常规主线","现实主线","走廊暗恋、志愿调查与“面包”传言",["上海"]],["5-0101-03","5/01/01","2009-02-04","2009-02-04","常规主线","现实主线","黑网吧连线林年与隐晦警告",["上海"]],["5-0101-04","5/01/01","2009-02-04","2009-02-04","常规主线","现实主线","厕所截胡五彩注射器",["上海"]],["5-0101-05","5/01/01","2009-02-04","2009-02-04","常规主线","现实主线","失眠踌躇、谎掩同窗与暴雨梦蝶",["上海"]],["5-0102-01","5/01/02","2009-02-04","2009-02-04","常规主线","现实主线","弃族命运与深水百米巨影",["上海"]],["5-0102-02","5/01/02","2009-02-04","2009-02-04","常规主线","现实主线","解封Scanner Sweep与坠落闪回",["上海"]],["5-0102-03","5/01/02","2009-02-04","2009-02-04","常规主线","现实主线","作弊码照入现实与三围探测",["上海"]],["5-0102-04","5/01/02","2009-02-04","2009-02-04","常规主线","现实主线","碎花伞将告白与血红死侍拦截",["上海"]],["5-0102-05","5/01/02","2009-02-04","2009-02-04","常规主线","现实主线","一级警督程怀周血战“浅度死侍”",["上海"]],["5-0102-06","5/01/02","2009-02-04","2009-02-04","常规主线","现实主线","负伤审讯、林年错位与注射器逼问",["上海"]],["5-0103-01","5/01/03","2009-02-04","2009-02-04","常规主线","现实主线","社死坦白与“面包/进化药”真相",["上海"]],["5-0103-02","5/01/03","2009-02-04","2009-02-04","常规主线","现实主线","镜影叹息与断臂血案",["上海"]],["5-0103-03","5/01/03","2009-02-04","2009-02-04","常规主线","现实主线","影缝追杀、掷鞋与言灵·重水",["上海"]],["5-0103-04","5/01/03","2009-02-04","2009-02-04","常规主线","现实主线","林年荡平“塔班”与清算违约",["上海"]],["5-0103-05","5/01/03","2009-02-04","2009-02-04","常规主线","现实主线","校董封锁、水蛭变种与校长托付",["上海"]],["5-0103-06","5/01/03","2009-02-04","2009-02-04","常规主线","现实主线","富山雅史“言灵·催眠”失效",["上海"]],["5-0104-01","5/01/04","2009-02-04","2009-02-04","常规主线","现实主线","陈雯雯失踪满月与暗塞纸条",["上海"]],["5-0104-02","5/01/04","2009-02-04","2009-02-04","常规主线","现实主线","苏家拆窃听器与CK反受雇",["上海"]],["5-0104-03","5/01/04","2009-02-04","2009-02-04","常规主线","现实主线","试验品黑幕、校董放线与明珠塔请柬",["上海"]],["5-0104-04","5/01/04","2009-02-04","2009-02-04","常规主线","现实主线","冒名赴塔与洛朗注资之谜",["上海"]],["5-0104-05","5/01/04","2009-02-04","2009-02-04","常规主线","现实主线","真迹画廊、假面大厅与“全问号”大神",["上海"]],["5-0104-06","5/01/04","2009-02-04","2009-02-04","常规主线","现实主线","四怪谈拼图与白西装主持登台",["上海"]],["5-0105-01","5/01/05","2009-02-04","2009-02-04","常规主线","现实主线","水蛭药剂与Ⅰ型量产死侍出笼",["上海"]],["5-0105-02","5/01/05","2009-02-04","2009-02-04","常规主线","现实主线","Ⅱ型死侍、Paco“言灵·副本”与白衣金发女孩",["上海"]],["5-0105-03","5/01/05","2009-02-04","2009-02-04","常规主线","现实主线","卫星遭劫持、底牌暗涌与陈雯雯现身",["上海"]],["5-0105-04","5/01/05","2009-02-04","2009-02-04","常规主线","现实主线","Ⅲ型人造混血种、林年摘面具与连刀秒杀Paco",["上海"]],["5-0105-05","5/01/05","2009-02-04","2009-02-04","常规主线","现实主线","“龙骨状态”肉搏屠七侍与窗外死侍大潮",["上海"]],["5-0106-01","5/01/06","2009-02-04","2009-02-04","常规主线","现实主线","撤离遇阻与小魔鬼突现",["上海"]],["5-0106-02","5/01/06","2009-02-04","2009-02-04","常规主线","现实主线","魔鬼与“天使”交锋",["上海"]],["5-0106-03","5/01/06","2009-02-04","2009-02-04","常规主线","现实主线","《天鹅湖》与黄金瞳苏醒",["上海"]],["5-0106-04","5/01/06","2009-02-04","2009-02-04","常规主线","现实主线","逆转分解与纪元竞赛",["上海"]],["5-0106-05","5/01/06","2009-02-04","2009-02-04","常规主线","现实主线","半秒处刑、毁药调酒与跃井登顶",["上海"]],["5-0106-06","5/01/06","2009-02-04","2009-02-04","常规主线","现实主线","世界树死侍与“大图书馆”",["上海"]],["5-0107-01","5/01/07","2009-02-04","2009-02-04","常规主线","现实主线","拒绝对弈、炽日斩侍与“妹妹”告别",["上海"]],["5-0107-02","5/01/07","2009-02-04","2009-02-04","常规主线","现实主线","卡尔殿后、割腕诱敌与二度暴血屠杀",["上海"]],["5-0107-03","5/01/07","2009-02-04","2009-02-04","常规主线","现实主线","青鳞护花与打断富山雅史",["上海"]],["5-0107-04","5/01/07","2009-02-04","2009-02-04","常规主线","现实主线","“特别汇报”、科学科普与招生邀约",["上海"]],["5-0107-05","5/01/07","2009-02-04","2009-02-04","常规主线","现实主线","十八岁庆生预言与校董黑手复盘",["上海"]],["5-0108-01","5/01/08","2009-02-04","2009-02-04","常规主线","现实主线","紫罗兰邀请函与父母夜话",["上海"]],["5-0108-02","5/01/08","2009-02-04","2009-02-04","常规主线","现实主线","班群轰动、盗号试探与维乐娃密谈",["上海"]],["5-0108-03","5/01/08","2009-02-04","2009-02-04","常规主线","现实主线","丽晶候考与林弦空降",["上海"]],["5-0108-04","5/01/08","2009-02-04","2009-02-04","常规主线","现实主线","苏晓樯与路明非的考官交锋",["上海"]],["5-0108-05","5/01/08","2009-02-04","2009-02-04","常规主线","现实主线","卡死入学、古德里安跳脚与苏家别墅",["上海"]],["5-0109-01","5/01/09","2009-02-04","2009-02-04","常规主线","现实主线","叶列娜赌约与诺玛入学宣誓",["上海"]],["5-0109-02","5/01/09","2009-02-04","2009-02-04","常规主线","现实主线","剑道暴打特训与天台留“退路”",["上海"]],["5-0109-03","5/01/09","2009-02-04","2009-02-04","常规主线","现实主线","表白夜话、洗手间梦碎与直升机赴美",["上海"]],["5-0109-04","5/01/09","2009-02-04","2009-02-04","常规主线","现实主线","“交换”诡梦与CC1000次快车辅导",["上海"]],["5-0109-05","5/01/09","2009-02-04","2009-02-04","常规主线","现实主线","心理部苏醒与次代种龙鳞赌约",["上海"]],["5-0110-01","5/01/10","2009-02-04","2009-02-04","常规主线","现实主线","摩尼亚赫号、钻机与陈家“钥匙”",["上海"]],["5-0110-02","5/01/10","2009-02-04","2009-02-04","常规主线","现实主线","303寝室、龙鳞赌局与论坛核爆",["上海"]],["5-0110-03","5/01/10","2009-02-04","2009-02-04","常规主线","现实主线","女生单间秘史与灵魂“微调”",["上海"]],["5-0110-04","5/01/10","2009-02-04","2009-02-04","常规主线","现实主线","《那一千年完了》末日黄沙异象",["上海"]],["5-0110-05","5/01/10","2009-02-04","2009-02-04","常规主线","现实主线","图书馆押题、双梦互证与社团“抢亲”",["上海"]],["5-0111-01","5/01/11","2009-02-04","2009-02-04","常规主线","现实主线","303“绑架”与花园火并",["上海"]],["5-0111-02","5/01/11","2009-02-04","2009-02-04","常规主线","现实主线","女厕奇遇、零的闺房与备注“Матвей”",["上海"]],["5-0111-03","5/01/11","2009-02-04","2009-02-04","常规主线","现实主线","女装突围与穆斯贝尔海姆林双王对峙",["上海"]],["5-0111-04","5/01/11","2009-02-04","2009-02-04","常规主线","现实主线","图书馆押题、初见零与“夔门计划”急电",["上海"]],["5-0111-05","5/01/11","2009-02-04","2009-02-04","常规主线","现实主线","狮心会连冠、芬格尔开盘与老唐三峡噩梦",["上海"]],["5-0112-01","5/01/12","2009-02-04","2009-02-04","常规主线","现实主线","冰窖负四十层与EVA密谈",["上海"]],["5-0112-02","5/01/12","2009-02-04","2009-02-04","常规主线","现实主线","苏茜护航、拜师曼施坦因与奇兰求签",["上海"]],["5-0112-03","5/01/12","2009-02-04","2009-02-04","常规主线","现实主线","数据扫描、第五钢琴协奏曲与小魔鬼现身",["上海"]],["5-0112-04","5/01/12","2009-02-04","2009-02-04","常规主线","现实主线","瓦特阿尔海姆广播与青铜树海避难所",["上海"]],["5-0112-05","5/01/12","2009-02-04","2009-02-04","常规主线","现实主线","五年绝望、三峡龙骸与左轮“公投”前夜",["上海"]],["6-0101-01","6/01/01","2009-02-04","2009-02-04","常规主线","现实主线","尼伯龙根轮盘赌、赵孟华赴死与三峡夜航",["长江三峡"]],["6-0101-02","6/01/01","2009-02-04","2009-02-04","常规主线","现实主线","暴风雨硬着陆与战前简报",["长江三峡"]],["6-0101-03","6/01/01","2009-02-04","2009-02-04","常规主线","现实主线","指天仪借器、酒德麻衣与钻通岩层",["长江三峡"]],["6-0101-04","6/01/01","2009-02-04","2009-02-04","常规主线","现实主线","抵达青铜巨壁、活灵开门与血滴试探",["长江三峡"]],["6-0101-05","6/01/01","2009-02-04","2009-02-04","常规主线","现实主线","巨齿轮、穹顶龙文与“浮生”入城",["长江三峡"]],["6-0102-01","6/01/02","2009-02-04","2009-02-04","常规主线","现实主线","“门”与大图书馆、巨蛇像与东汉骨海",["长江三峡"]],["6-0102-02","6/01/02","2009-02-04","2009-02-04","常规主线","现实主线","黄金瞳蛙人、手榴弹与江底“呼吸”",["长江三峡"]],["6-0102-03","6/01/02","2009-02-04","2009-02-04","常规主线","现实主线","黄铜罐“茧”、七宗罪与指天仪破局",["长江三峡"]],["6-0102-04","6/01/02","2009-02-04","2009-02-04","常规主线","现实主线","二度暴血、炼金领域与抽肋为刀",["长江三峡"]],["6-0102-05","6/01/02","2009-02-04","2009-02-04","常规主线","现实主线","13号幻听逃生与叶胜永封青铜壁后",["长江三峡"]],["6-0103-01","6/01/03","2009-02-04","2009-02-04","常规主线","现实主线","螺旋铜柱图书室、影鬼癸烬守船与怒龙升天",["长江三峡"]],["6-0103-02","6/01/03","2009-02-04","2009-02-04","常规主线","现实主线","七宗罪苏醒、审判之剑与一刀两断",["长江三峡"]],["6-0103-03","6/01/03","2009-02-04","2009-02-04","常规主线","现实主线","金发女孩、黄铜球与路明非跨洋“开图”",["长江三峡"]],["6-0103-04","6/01/03","2009-02-04","2009-02-04","常规主线","现实主线","“浮生”瞬救、昂热降临与时间零终局",["长江三峡"]],["6-0103-05","6/01/03","2009-02-04","2009-02-04","常规主线","现实主线","暗红玫瑰、谈判底线与白衣背剑客",["长江三峡"]],["6-0104-01","6/01/04","2009-02-04","2009-02-04","常规主线","现实主线","李获月登场、三百年食尸鬼与“剑御”破舰",["长江三峡"]],["6-0104-02","6/01/04","2009-02-04","2009-02-04","常规主线","现实主线","特快棋局、黄铜球与红松林月台一吻",["长江三峡"]],["6-0104-03","6/01/04","2009-02-04","2009-02-04","常规主线","现实主线","心理部直邮信件与尘封药香",["长江三峡"]],["6-0104-04","6/01/04","2009-02-04","2009-02-04","常规主线","现实主线","记忆抹除与雨夜觉醒血系结罗",["长江三峡"]],["6-0104-05","6/01/04","2009-02-04","2009-02-04","常规主线","现实主线","1号港死战、襄阳周家与虎狼药真相",["长江三峡"]],["6-0105-01","6/01/05","2009-02-04","2009-02-04","常规主线","现实主线","303寝室夜谈、钟楼密议与“尼伯龙根计划”",["长江三峡"]],["6-0105-02","6/01/05","2009-02-04","2009-02-04","常规主线","现实主线","维乐娃试探、黑裙舞伴与林弦煮药",["长江三峡"]],["6-0105-03","6/01/05","2009-02-04","2009-02-04","常规主线","现实主线","绝对零度、“永生之茧”与零点解剖",["长江三峡"]],["6-0105-04","6/01/05","2009-02-04","2009-02-04","常规主线","现实主线","《一步之遥》、金发女孩夺舞与咬唇之吻",["长江三峡"]],["6-0105-05","6/01/05","2009-02-04","2009-02-04","常规主线","现实主线","天眼死角、B计划与死寂零点",["长江三峡"]],["6-0106-01","6/01/06","2009-02-04","2009-02-04","常规主线","现实主线","恺撒演说、Paco现身与大停电红色警戒",["长江三峡"]],["6-0106-02","6/01/06","2009-02-04","2009-02-04","常规主线","现实主线","Paco来电、维乐娃遇刺与伞中刀出鞘",["长江三峡"]],["6-0106-03","6/01/06","2009-02-04","2009-02-04","常规主线","现实主线","碳化雕像与路芬锁定凶手",["长江三峡"]],["6-0106-04","6/01/06","2009-02-04","2009-02-04","常规主线","现实主线","丝袜好汉与安铂馆夷平",["长江三峡"]],["6-0106-05","6/01/06","2009-02-04","2009-02-04","常规主线","现实主线","恺撒暴血拖延与楚子航君焰降临",["长江三峡"]],["6-0107-01","6/01/07","2009-02-04","2009-02-04","常规主线","现实主线","控制室聚首、楚子航汇报与明珠塔泄密真相",["长江三峡"]],["6-0107-02","6/01/07","2009-02-04","2009-02-04","常规主线","现实主线","虎狼剧毒、血统蜕变与极夜灵视",["长江三峡"]],["6-0107-03","6/01/07","2009-02-04","2009-02-04","常规主线","现实主线","“蝴蝶计划”与言灵·起源档案",["长江三峡"]],["6-0107-04","6/01/07","2009-02-04","2009-02-04","常规主线","现实主线","深层指令锁死与诺玛建模反转",["长江三峡"]],["6-0107-05","6/01/07","2009-02-04","2009-02-04","常规主线","现实主线","毒牙爆灯反杀与“算无遗漏”",["长江三峡"]],["6-0108-01","6/01/08","2009-02-04","2009-02-04","常规主线","现实主线","图书馆补枪、梧桐“花开”与教堂斩金刚界",["长江三峡"]],["6-0108-02","6/01/08","2009-02-04","2009-02-04","常规主线","现实主线","铁之森重逢曼蒂与双生君王秘辛",["长江三峡"]],["6-0108-03","6/01/08","2009-02-04","2009-02-04","常规主线","现实主线","阿尔伯塔复生、EVA受制与“涅槃”解剖",["长江三峡"]],["6-0108-04","6/01/08","2009-02-04","2009-02-04","常规主线","现实主线","水族馆机锋与侏罗纪“上龙”破壁",["长江三峡"]],["6-0108-05","6/01/08","2009-02-04","2009-02-04","常规主线","现实主线","钟楼拷问、诺顿心血醒王与坠龙狙击战",["长江三峡"]],["6-0109-01","6/01/09","2009-02-04","2009-02-04","常规主线","现实主线","弗里嘉阻断、君焰·五煸与启动第二套计划",["长江三峡"]],["6-0109-02","6/01/09","2009-02-04","2009-02-04","常规主线","现实主线","十阶刹那、罪与罚死笼与软流层活火山",["长江三峡"]],["6-0109-03","6/01/09","2009-02-04","2009-02-04","常规主线","现实主线","三度暴血斩阿耆尼、巨人之枪与浮士德契约",["长江三峡"]],["6-0109-04","6/01/09","2009-02-04","2009-02-04","常规主线","现实主线","钟楼下密谈与叶列娜、皇帝旧约揭秘",["长江三峡"]],["6-0109-05","6/01/09","2009-02-04","2009-02-04","常规主线","现实主线","浮生、四度暴血、八岐觉醒与龙骨十字",["长江三峡"]],["6-0110-01","6/01/10","2009-02-04","2009-02-04","常规主线","现实主线","灾后营地、兰斯洛特传唤与白色大帐篷",["长江三峡"]],["6-0110-02","6/01/10","2009-02-04","2009-02-04","常规主线","现实主线","S级机密会、“龙王血之哀”与青铜计划阳谋",["长江三峡"]],["6-0110-03","6/01/10","2009-02-04","2009-02-04","常规主线","现实主线","303揭晓最强组合与住院部月夜一吻",["长江三峡"]],["6-0110-04","6/01/10","2009-02-04","2009-02-04","常规主线","现实主线","执行部驳回调岗、“造神计划”与后山审讯部",["长江三峡"]],["6-0110-05","6/01/10","2009-02-04","2009-02-04","常规主线","现实主线","纯白无影室“皇帝”降临与诺顿遗产谈判",["长江三峡"]],["6-0111-01","6/01/11","2009-02-04","2009-02-04","常规主线","现实主线","老唐末次诊疗与血药U盘",["长江三峡"]],["6-0111-02","6/01/11","2009-02-04","2009-02-04","常规主线","现实主线","303寝室与老唐留言",["长江三峡"]],["6-0111-03","6/01/11","2009-02-04","2009-02-04","常规主线","现实主线","周正对峙李获月与剑仙东去",["长江三峡"]],["6-0111-04","6/01/11","2009-02-04","2009-02-04","常规主线","现实主线","御舰术死斗与十重君焰",["长江三峡"]],["6-0111-05","6/01/11","2009-02-04","2009-02-04","常规主线","现实主线","飓风淹夔门与龙王请柬",["长江三峡"]],["6-0111-06","6/01/11","2009-02-04","2009-02-04","常规主线","现实主线","青乌尼伯龙根与营帐拦刃",["长江三峡"]],["6-0112-01","6/01/12","2009-02-04","2009-02-04","常规主线","现实主线","重拳逐出李获月与诡异启程",["长江三峡"]],["6-0112-02","6/01/12","2009-02-04","2009-02-04","常规主线","现实主线","编组、风暴鱼雷与水下圣咏",["长江三峡"]],["6-0112-03","6/01/12","2009-02-04","2009-02-04","常规主线","现实主线","尸守狂潮与“言灵·八岐”首现",["长江三峡"]],["6-0112-04","6/01/12","2009-02-04","2009-02-04","常规主线","现实主线","定蛇屠宰、鬼打墙与双S级下潜",["长江三峡"]],["6-0112-05","6/01/12","2009-02-04","2009-02-04","常规主线","现实主线","叶列娜显形与黑卡合作暗示",["长江三峡"]],["6-0112-06","6/01/12","2009-02-04","2009-02-04","常规主线","现实主线","老唐真身、天象定格与七宗罪反叛",["长江三峡"]],["6-0113-01","6/01/13","2009-02-04","2009-02-04","常规主线","现实主线","七剑贯体、八岐锁命与徒手拔剑",["长江三峡"]],["6-0113-02","6/01/13","2009-02-04","2009-02-04","常规主线","现实主线","玉方彝、玉觚与故乡之问",["长江三峡"]],["6-0113-03","6/01/13","2009-02-04","2009-02-04","常规主线","现实主线","言灵·天火与勇敢者的游戏",["长江三峡"]],["6-0113-04","6/01/13","2009-02-04","2009-02-04","常规主线","现实主线","剜心疗伤、盐柱蜕鳞与作弊揭秘",["长江三峡"]],["6-0113-05","6/01/13","2009-02-04","2009-02-04","常规主线","现实主线","言灵禁区与曼蒂携棺而至",["长江三峡"]],["6-0113-06","6/01/13","2009-02-04","2009-02-04","常规主线","现实主线","路明非立约、复数套阵与玉含金属",["长江三峡"]],["6-0114-01","6/01/14","2009-02-04","2009-02-04","常规主线","现实主线","首充契约、作弊码与形单影只",["长江三峡"]],["6-0114-02","6/01/14","2009-02-04","2009-02-04","常规主线","现实主线","曼蒂携康斯坦丁棺椁逼宫",["长江三峡"]],["6-0114-03","6/01/14","2009-02-04","2009-02-04","常规主线","现实主线","CD组护棺下潜",["长江三峡"]],["6-0114-04","6/01/14","2009-02-04","2009-02-04","常规主线","现实主线","双线逆转",["长江三峡"]],["6-0114-05","6/01/14","2009-02-04","2009-02-04","常规主线","现实主线","绝境扛棺",["长江三峡"]],["6-0114-06","6/01/14","2009-02-04","2009-02-04","常规主线","现实主线","规则崩毁龙形破土",["长江三峡"]],["6-0115-01","6/01/15","2009-02-04","2009-02-04","常规主线","现实主线","土猫、血药与残酷解剖录像",["长江三峡"]],["6-0115-02","6/01/15","2009-02-04","2009-02-04","常规主线","现实主线","三度暴血力撼龙王",["长江三峡"]],["6-0115-03","6/01/15","2009-02-04","2009-02-04","常规主线","现实主线","狄克推多碎心骨与棺中呼救",["长江三峡"]],["6-0115-04","6/01/15","2009-02-04","2009-02-04","常规主线","现实主线","烛龙崩碎权与力叛逃",["长江三峡"]],["6-0115-05","6/01/15","2009-02-04","2009-02-04","常规主线","现实主线","“皇帝”记忆言灵与自由筹码",["长江三峡"]],["6-0115-06","6/01/15","2009-02-04","2009-02-04","常规主线","现实主线","记忆抹消与血红夕阳下的逃亡",["长江三峡"]],["6-0116-01","6/01/16","2010-12-21","2010-12-21","常规主线","现实主线","皇帝夺躯、异变七宗罪与“Noglues”破烛龙",["长江三峡"]],["6-0116-02","6/01/16","2010-12-21","2010-12-21","常规主线","现实主线","北川号禁闭室、paco道别与林弦现身",["长江三峡"]],["6-0116-03","6/01/16","2010-12-21","2010-12-21","常规主线","现实主线","青铜炼狱寄生与诺顿确认“死亡”",["长江三峡"]],["6-0116-04","6/01/16","2011-02-01","2011-02-01","常规主线","现实主线","校长室下午茶、植物龙与S级绝密档案",["长江三峡"]],["6-0116-05","6/01/16","2011-02-01","2011-02-01","常规主线","现实主线","1区303寝室BBQ与路明非赴纽约",["长江三峡"]],["6-0117-01","6/01/17","2011-02-01","2011-02-01","常规主线","现实主线","湖岸特急列车、布鲁克林孤儿院与打开的猫笼",["长江三峡"]],["6-0117-02","6/01/17","2009-02-04","2009-02-04","常规主线","现实主线","盛夏蝉鸣、梧桐老屋与夏弥问林年",["长江三峡"]],["6-0117-03","6/01/17","2011-07-16","2011-07-16","常规主线","现实主线","废弃医院苏醒、第六人入席与100公斤TNT",["长江三峡"]],["6-0117-04","6/01/17","2011-07-16","2011-07-16","常规主线","现实主线","真人杀人游戏、蝴蝶黑美瞳与4:1:1公投出局",["长江三峡"]],["6-0117-05","6/01/17","2011-07-16","2011-07-16","常规主线","现实主线","《Non, je ne regrette rien》枪响、平安夜与褚子杰自述",["长江三峡"]],["7-0101-01","7/01/01","2011-07-16","2011-07-16","常规主线","现实主线","冷处理与废弃医院驰援",["芝加哥"]],["7-0101-02","7/01/01","2011-07-16","2011-07-16","常规主线","现实主线","太平间杀人游戏与单臂雪鳞",["芝加哥"]],["7-0101-03","7/01/01","2011-07-16","2011-07-16","常规主线","现实主线","复盘拆局与截弹留口",["芝加哥"]],["7-0101-04","7/01/01","2011-07-16","2011-07-16","常规主线","现实主线","炼金汞芯弹与“见丈母娘”",["芝加哥"]],["7-0101-05","7/01/01","2011-07-16","2011-07-16","常规主线","现实主线","北旗公馆拜岳父母与文学部含金量",["芝加哥"]],["7-0102-01","7/01/02","2011-07-16","2011-07-16","常规主线","现实主线","走廊SS级文件密电与偷听疑云",["芝加哥"]],["7-0102-02","7/01/02","2011-07-16","2011-07-16","常规主线","现实主线","封锁室摊牌与打草惊蛇之局",["芝加哥"]],["7-0102-03","7/01/02","2011-07-16","2011-07-16","常规主线","现实主线","绕城高速反杀与检查站暗锋",["芝加哥"]],["7-0102-04","7/01/02","2011-07-17","2011-07-17","常规主线","现实主线","恐龙睡衣太极交手与心理教员现身",["芝加哥"]],["7-0102-05","7/01/02","2011-07-17","2011-07-17","常规主线","现实主线","无窗书房心诊与重返2004年7月3日",["芝加哥"]],["7-0103-01","7/01/03","2004-07-03","2004-07-03","常规主线","现实主线","重逢楚天骄、七年前林弦与命运岔口",["芝加哥"]],["7-0103-02","7/01/03","2004-07-03","2004-07-03","常规主线","现实主线","父子剖心、二度暴血与炎魔刀",["芝加哥"]],["7-0103-03","7/01/03","2004-07-03","2004-07-03","常规主线","现实主线","坦白局、十阶刹那与奥丁现身",["芝加哥"]],["7-0103-04","7/01/03","2004-07-03","2004-07-03","常规主线","现实主线","双村雨对峙与黑王血肉密码箱",["芝加哥"]],["7-0103-05","7/01/03","2011-07-17","2011-07-17","常规主线","现实主线","现实书房“天书”与草坪云流",["芝加哥"]],["7-0103-06","7/01/03","2004-07-03","2004-07-03","常规主线","现实主线","英灵消耗战、六胴切与等离子君焰",["芝加哥"]],["7-0104-01","7/01/04","2004-07-03","2004-07-03","常规主线","现实主线","脑海神言示警与五十米天堑撤退",["芝加哥"]],["7-0104-02","7/01/04","2004-07-03","2004-07-03","常规主线","现实主线","北欧神话真相与3马赫冲卡",["芝加哥"]],["7-0104-03","7/01/04","2004-07-03","2004-07-03","常规主线","现实主线","铁面弱点与书房“皇帝”现身",["芝加哥"]],["7-0104-04","7/01/04","2004-07-03","2004-07-03","常规主线","现实主线","迈巴赫献祭伏击与君焰·五煸",["芝加哥"]],["7-0104-05","7/01/04","2004-07-03","2004-07-03","常规主线","现实主线","龙骨状态、罗刹鬼骨与触碰铁面",["芝加哥"]],["7-0105-01","7/01/05","2011-07-17","2011-07-17","常规主线","现实主线","40℃停电避暑、惊退“黑鹰”与诺玛急令",["芝加哥"]],["7-0105-02","7/01/05","2011-07-17","2011-07-17","常规主线","现实主线","误乘“鸽屋”奥迪与“魔鬼屠夫”乌龙",["芝加哥"]],["7-0105-03","7/01/05","2011-07-17","2011-07-17","常规主线","现实主线","苏菲拉德披萨馆“路老板”排场",["芝加哥"]],["7-0105-04","7/01/05","2011-07-17","2011-07-17","常规主线","现实主线","擦肩陈雯雯、洗手间魔鬼与言灵升级",["芝加哥"]],["7-0105-05","7/01/05","2011-07-17","2011-07-17","常规主线","现实主线","执行部黑表风波、短信暗涌与零来电",["芝加哥"]],["7-0106-01","7/01/06","2011-07-17","2011-07-17","常规主线","现实主线","零的跨国祝福与新视野“构筑进度”",["芝加哥"]],["7-0106-02","7/01/06","2011-07-17","2011-07-17","常规主线","现实主线","海雕暗语示警与“瓦尔基里”载入",["芝加哥"]],["7-0106-03","7/01/06","2011-07-17","2011-07-17","常规主线","现实主线","一人放倒五汉、走廊备胎论与乌龙真相",["芝加哥"]],["7-0106-04","7/01/06","2011-07-17","2011-07-17","常规主线","现实主线","订婚宴风衣牵手与青春作别",["芝加哥"]],["7-0106-05","7/01/06","2011-07-17","2011-07-17","常规主线","现实主线","李获月留命与雷蒙德抵站腹泻",["芝加哥"]],["7-0107-01","7/01/07","2011-07-17","2011-07-17","常规主线","现实主线","如厕遇袭、炽日突围与保洁小妹缝伤",["芝加哥"]],["7-0107-02","7/01/07","2011-07-17","2011-07-17","常规主线","现实主线","剑御屠杀蜂巢与曼蒂亮牌",["芝加哥"]],["7-0107-03","7/01/07","2011-07-17","2011-07-17","常规主线","现实主线","五觉律禁对决剑御与潜伏第三者",["芝加哥"]],["7-0107-04","7/01/07","2011-07-17","2011-07-17","常规主线","现实主线","鸽屋国家背景、Richard真名与血红扫描",["芝加哥"]],["7-0108-01","7/01/08","2011-07-17","2011-07-17","常规主线","现实主线","青乌术雷暴、白鸿过涧与天地为炉",["芝加哥"]],["7-0108-02","7/01/08","2011-07-17","2011-07-17","常规主线","现实主线","王权百倍重力与浮生断村雨",["芝加哥"]],["7-0108-03","7/01/08","2011-07-17","2011-07-17","常规主线","现实主线","认知遮断、假路明非、铁龙与南站天堑",["芝加哥"]],["7-0109-01","7/01/09","2011-07-17","2011-07-17","常规主线","现实主线","中控室密议与“Utero（子宫）”名单",["芝加哥"]],["7-0109-02","7/01/09","2011-07-17","2011-07-17","常规主线","现实主线","恐龙睡衣自卫反击与双心换血疗法",["芝加哥"]],["7-0109-03","7/01/09","2011-07-18","2011-07-18","常规主线","现实主线","暗室盘问、圣母胶片与菜刀早餐",["芝加哥"]],["7-0110-01","7/01/10","2011-07-18","2011-07-18","常规主线","现实主线","断尾离场、战前宣言与菜刀杀楼",["芝加哥"]],["7-0110-02","7/01/10","2011-07-18","2011-07-18","常规主线","现实主线","镜面尼伯龙根、红马“战争”与手撕三代种",["芝加哥"]],["7-0110-03","7/01/10","2011-07-18","2011-07-18","常规主线","现实主线","雅各之梦、固态君焰与林弦胶片",["芝加哥"]],["7-0110-04","7/01/10","2011-07-18","2011-07-18","常规主线","现实主线","失控断联、安全港逃逸与海岸远去",["芝加哥"]],["7-0111-01","7/01/11","2009-02-04","2009-02-04","常规主线","现实主线","大四喜洗浴中心与C703安全港",["芝加哥"]],["7-0111-02","7/01/11","2009-02-04","2009-02-04","常规主线","现实主线","施耐德专线与风筝线断",["芝加哥"]],["7-0111-03","7/01/11","2009-02-04","2009-02-04","常规主线","现实主线","青石栈桥望海与启封影印胶片",["芝加哥"]],["7-0111-04","7/01/11","1991-12-31","1991-12-31","常规主线","现实主线","老猎人木屋、女猎人与强盗破门",["芝加哥"]],["7-0111-05","7/01/11","1991-12-31","1991-12-31","常规主线","现实主线","克格勃中校进驻与姐弟化名",["芝加哥"]],["7-0111-06","7/01/11","1991-12-31","1991-12-31","常规主线","现实主线","苏联解体噩耗、断粮危机与林中金瞳",["芝加哥"]],["7-0112-01","7/01/12","1991-12-31","1991-12-31","常规主线","现实主线","零下七十度守夜与献祭暗涌",["芝加哥"]],["7-0112-02","7/01/12","1992-01-01","1992-01-01","常规主线","现实主线","一路向西与鬼打墙回原点",["芝加哥"]],["7-0112-03","7/01/12","1992-01-01","1992-01-01","常规主线","现实主线","直线探路证困局与“小心所有人”",["芝加哥"]],["7-0112-04","7/01/12","1992-01-01","1992-01-01","常规主线","现实主线","暗格木玩具、采草归来与极北蝰炖锅",["芝加哥"]],["7-0112-05","7/01/12","1992-01-01","1992-01-01","常规主线","现实主线","国际象棋“王车易位”与精准蛇毒发作",["芝加哥"]],["7-0112-06","7/01/12","1992-01-01","1992-01-01","常规主线","现实主线","黑影贴窗、“δ”计划与黄金瞳枪爆",["芝加哥"]],["7-0113-01","7/01/13","1992-01-01","1992-01-01","常规主线","现实主线","杯口蛇毒曝光与夺枪挟持逃亡",["芝加哥"]],["7-0113-02","7/01/13","1992-01-02","1992-01-02","常规主线","现实主线","杜莎身亡、冻湖冰钓与绊线绝杀",["芝加哥"]],["7-0113-03","7/01/13","1992-01-03","1992-01-03","常规主线","现实主线","切肉饲弟、死侍陷阱阵与血统破茧",["芝加哥"]],["7-0113-04","7/01/13","1992-01-03","1992-01-03","常规主线","现实主线","时间零初现、深度暴血屠戮与拦截",["芝加哥"]],["7-0113-05","7/01/13","1991-12-26","1991-12-26","常规主线","现实主线","42号地堡《红皮书》与神之子日记",["芝加哥"]],["7-0114-01","7/01/14","1992-01-04","1992-01-04","常规主线","现实主线","时间零对决熵减与安德烈陨落",["芝加哥"]],["7-0114-02","7/01/14","1992-01-04","1992-01-04","常规主线","现实主线","亚当摊牌、人偶尸潮与“圣裁”",["芝加哥"]],["7-0114-03","7/01/14","1992-01-04","1992-01-04","常规主线","现实主线","四代尸龙五帝台与“皇帝”苏醒",["芝加哥"]],["7-0114-04","7/01/14","1992-01-04","1992-01-04","常规主线","现实主线","十二作福音灵构、相繇与圣殿起源",["芝加哥"]],["7-0114-05","7/01/14","2011-07-23","2011-07-23","常规主线","现实主线","芝加哥圣名主教座堂与孤儿院备份",["芝加哥"]],["7-0114-06","7/01/14","2011-07-23","2011-07-23","常规主线","现实主线","师徒秘约、校董会暗战与七天假期",["芝加哥"]],["7-0115-01","7/01/15","2009-02-04","2009-02-04","常规主线","现实主线","走出教堂、罢工滞留与龙牙挂坠线索",["芝加哥"]],["7-0115-02","7/01/15","2009-02-04","2009-02-04","常规主线","现实主线","南区野球场Fightball十球零封与二手摊追踪",["芝加哥"]],["7-0115-03","7/01/15","2009-02-04","2009-02-04","常规主线","现实主线","公路桥洞击溃帮派与初见碧蓝之瞳夏望",["芝加哥"]],["7-0115-04","7/01/15","2009-02-04","2009-02-04","常规主线","现实主线","湖边带娃、滑板幻影与跳湖闹剧",["芝加哥"]],["7-0115-05","7/01/15","2009-02-04","2009-02-04","常规主线","现实主线","树荫夏蝉、凯悦酒店与路明非的隐瞒",["芝加哥"]],["7-0115-06","7/01/15","2009-02-04","2009-02-04","常规主线","现实主线","河畔合影、奥斯汀同盟与Giordan's深盘披萨局",["芝加哥"]],["7-0116-01","7/01/16","2011-07-28","2011-07-28","常规主线","现实主线","深盘披萨聚餐与酒店拼酒温存",["芝加哥"]],["7-0116-02","7/01/16","2011-07-29","2011-07-29","常规主线","现实主线","S级程霜繁空降芝加哥与校董会异动",["芝加哥"]],["7-0116-03","7/01/16","2011-07-29","2011-07-29","常规主线","现实主线","苏茜之议、环湖骑行与沙滩排球",["芝加哥"]],["7-0116-04","7/01/16","2011-07-29","2011-07-29","常规主线","现实主线","维乐娃吐露旧约、双胞胎重逢与“太子”往事",["芝加哥"]],["7-0117-01","7/01/17","2009-02-04","2009-02-04","常规主线","现实主线","向日葵之家旧事与路明非“月蚀”辨龙",["芝加哥"]],["7-0117-02","7/01/17","2009-02-04","2009-02-04","常规主线","现实主线","半朽世界树校徽破防与维乐娃暗窥",["芝加哥"]],["7-0117-03","7/01/17","2009-02-04","2009-02-04","常规主线","现实主线","UII收网启动与奥黑尔机场雪茄截机",["芝加哥"]],["7-0117-04","7/01/17","2011-08-01","2011-08-01","常规主线","现实主线","公开“月蚀”与Anthem号登船",["芝加哥"]],["7-0118-01","7/01/18","2009-02-04","2009-02-04","常规主线","现实主线","私查洲际酒店扑空与苏晓樯真名登船",["芝加哥"]],["7-0118-02","7/01/18","2009-02-04","2009-02-04","常规主线","现实主线","维来救美与一枚绿筹码的豪言",["芝加哥"]],["7-0118-03","7/01/18","2009-02-04","2009-02-04","常规主线","现实主线","盲推All in、抓死偷鸡与林年携刀入局",["芝加哥"]],["7-0119-01","7/01/19","2009-02-04","2009-02-04","常规主线","现实主线","UII指挥室震骇与林年“152%抗令”档案",["芝加哥"]],["7-0119-02","7/01/19","2009-02-04","2009-02-04","常规主线","现实主线","一秒验牌、双顺绞杀与逢赌必赢清场",["芝加哥"]],["7-0119-03","7/01/19","2009-02-04","2009-02-04","常规主线","现实主线","金红熔瞳、白帝城诘问与赌命之约",["芝加哥"]],["7-0120-01","7/01/20","2009-02-04","2009-02-04","常规主线","现实主线","开箱惊变与3、4烂牌逼弃三条A",["芝加哥"]],["7-0120-02","7/01/20","2009-02-04","2009-02-04","常规主线","现实主线","雨夜白鳞之约、洗手间隔间换人与淡妆破绽",["芝加哥"]],["7-0120-03","7/01/20","2009-02-04","2009-02-04","常规主线","现实主线","林年“他需要时间”与飞廉昭告",["芝加哥"]],["7-0120-04","7/01/20","2009-02-04","2009-02-04","常规主线","现实主线","五重言灵并释、同频裸绞与「Noglues！」",["芝加哥"]],["7-0120-05","7/01/20","2009-02-04","2009-02-04","常规主线","现实主线","背刺破绞与五米暗金龙翼重创",["芝加哥"]],["7-0121-01","7/01/21","2011-08-03","2011-08-03","常规主线","现实主线","真空碎玉断翼与月蚀到期",["芝加哥"]],["7-0121-02","7/01/21","2011-08-03","2011-08-03","常规主线","现实主线","所罗门之匙与时间零压制",["芝加哥"]],["7-0121-03","7/01/21","2011-08-03","2011-08-03","常规主线","现实主线","UII八人编制与船上伏兵程霜繁",["芝加哥"]],["7-0121-04","7/01/21","2009-02-04","2009-02-04","常规主线","现实主线","孤儿院雪天、小独龙与走廊对峙",["芝加哥"]],["7-0121-05","7/01/21","2011-08-03","2011-08-03","常规主线","现实主线","一拳崩坑、背叛觉悟与叶列娜现身",["芝加哥"]],["7-0122-01","7/01/22","2011-08-04","2011-08-04","常规主线","现实主线","英灵殿长老会与大地与山之王定性",["芝加哥"]],["7-0122-02","7/01/22","2011-08-04","2011-08-04","常规主线","现实主线","港口铁证曝光与昂热遭提弹劾",["芝加哥"]],["7-0122-03","7/01/22","2011-08-05","2011-08-05","常规主线","现实主线","CC1000审判列车与游艇死局回忆",["芝加哥"]],["7-0122-04","7/01/22","2011-08-05","2011-08-05","常规主线","现实主线","凯旋狂欢游行与616寝室“卖上家”",["芝加哥"]],["7-0122-05","7/01/22","2011-08-05","2011-08-05","常规主线","现实主线","金钛合金、刺杀论与冰窖水族馆",["芝加哥"]],["7-0123-01","7/01/23","2011-08-05","2011-08-05","常规主线","现实主线","地下植物园、五大太阳历与玛雅金字塔",["芝加哥"]],["7-0123-02","7/01/23","2011-08-05","2011-08-05","常规主线","现实主线","渊墟青铜炼狱、天工部交易与两大计划",["芝加哥"]],["7-0123-03","7/01/23","2011-08-06","2011-08-06","常规主线","现实主线","富山下药、再会诺顿与三英战森蚺",["芝加哥"]],["7-0123-04","7/01/23","2011-08-06","2011-08-06","常规主线","现实主线","伊甸园禁闭与帕西持铁证劝降",["芝加哥"]],["7-0123-05","7/01/23","2011-08-06","2011-08-06","常规主线","现实主线","钟楼阁楼密谈、三堂会审与芬格尔入局",["芝加哥"]],["7-0124-01","7/01/24","2011-08-07","2011-08-07","常规主线","现实主线","“盟约”噩梦与女寝藏身",["芝加哥"]],["7-0124-02","7/01/24","2011-08-07","2011-08-07","常规主线","现实主线","伊甸园暗号与苹果园反侦察",["芝加哥"]],["7-0124-03","7/01/24","2011-08-07","2011-08-07","常规主线","现实主线","恺撒订婚与安德鲁现身",["芝加哥"]],["7-0124-04","7/01/24","2011-08-07","2011-08-07","常规主线","现实主线","诺顿炼金课、翠玉录与惊悚托梦",["芝加哥"]],["7-0124-05","7/01/24","2011-08-07","2011-08-07","常规主线","现实主线","比逊楼潜入、甜汤暗号与保险柜谍战",["芝加哥"]],["7-0125-01","7/01/25","2011-08-08","2011-08-08","常规主线","现实主线","Utero灭口真相、太子钓饵与冰窖警报",["芝加哥"]],["7-0125-02","7/01/25","2011-08-08","2011-08-08","常规主线","现实主线","肯德基先生入局与渊墟聚首",["芝加哥"]],["7-0125-03","7/01/25","2011-08-08","2011-08-08","常规主线","现实主线","耶梦加得、尤弥尔互揭真名与祭灵古剑",["芝加哥"]],["7-0125-04","7/01/25","2011-08-08","2011-08-08","常规主线","现实主线","八岐十阶刹那、菊一文字则宗与湮没炎柱",["芝加哥"]],["7-0125-05","7/01/25","2011-08-08","2011-08-08","常规主线","现实主线","北京2.1级微震与陈雯雯地铁噩梦",["芝加哥"]],["7-0126-01","7/01/26","2009-02-04","2009-02-04","常规主线","现实主线","北京地铁4号线异状与十三楼心理复诊",["芝加哥"]],["7-0126-02","7/01/26","2009-02-04","2009-02-04","常规主线","现实主线","卫生部复盘、借刀杀人漏洞与Utero秘辛",["芝加哥"]],["7-0126-03","7/01/26","2009-02-04","2009-02-04","常规主线","现实主线","广场帐篷闹鬼、起义陷阱与两道不可逆福音",["芝加哥"]],["7-0126-04","7/01/26","2009-02-04","2009-02-04","常规主线","现实主线","诺顿馆密谈、北京红墙线头与控辩倒计时",["芝加哥"]],["7-0127-01","7/01/27","2009-02-04","2009-02-04","常规主线","现实主线","中央控制室三段绝密录像与神秘女来客",["芝加哥"]],["7-0127-02","7/01/27","2009-02-04","2009-02-04","常规主线","现实主线","钟楼夜话、旧友驰援潮与良一借刀",["芝加哥"]],["7-0127-03","7/01/27","2009-02-04","2009-02-04","常规主线","现实主线","终焉后的终焉：西部荒漠与瓦特阿尔海姆覆灭",["芝加哥"]],["7-0127-04","7/01/27","2009-02-04","2009-02-04","常规主线","现实主线","投影理论、进度条与暴雨峡谷葬礼",["芝加哥"]],["7-0128-01","7/01/28","2009-02-04","2009-02-04","常规主线","现实主线","开庭、索马里“失乐园”翻盘与狮心会担当暴血",["芝加哥"]],["7-0128-02","7/01/28","2009-02-04","2009-02-04","常规主线","现实主线","良一反串、恶龙暴论与路明非踹门切片赌命",["芝加哥"]],["7-0128-03","7/01/28","2009-02-04","2009-02-04","常规主线","现实主线","维乐娃揭穿“人格优化计划”与洛朗女爵暗助",["芝加哥"]],["7-0128-04","7/01/28","2009-02-04","2009-02-04","常规主线","现实主线","芝加哥王牌、三人瞬擒皇帝、李获月反转与一亿悬赏",["芝加哥"]],["7-0129-01","7/01/29","2009-02-04","2009-02-04","常规主线","现实主线","校长顶层夜间茶话会与赴京五组大点兵",["芝加哥"]],["7-0129-02","7/01/29","2009-02-04","2009-02-04","常规主线","现实主线","龙吟剑匣开封、新·七宗罪试剑与暴力镇压",["芝加哥"]],["7-0129-03","7/01/29","2009-02-04","2009-02-04","常规主线","现实主线","诺顿馆B组筹谋与叶列娜夜访“算了吧”忠告",["芝加哥"]],["8-0101-01","8/01/01","2009-02-04","2009-02-04","常规主线","现实主线","诺顿馆晨醒、气态血茧与“血崩”乌龙",["北京"]],["8-0101-02","8/01/01","2009-02-04","2009-02-04","常规主线","现实主线","三组集结、芝加哥蓝线与黑帮小赌注",["北京"]],["8-0101-03","8/01/01","2009-02-04","2009-02-04","常规主线","现实主线","机场同行、波音787与空难预知",["北京"]],["8-0101-04","8/01/01","2009-02-04","2009-02-04","常规主线","现实主线","突袭拆弹、贤者之石与切尔诺贝利灰质物",["北京"]],["8-0102-01","8/01/02","2009-02-04","2009-02-04","常规主线","现实主线","校董会强开航线、UA851起飞与机腹暗裂",["北京"]],["8-0102-02","8/01/02","2009-02-04","2009-02-04","常规主线","现实主线","北京机场波音737劫机与正统“玉漏”首秀",["北京"]],["8-0102-03","8/01/02","2009-02-04","2009-02-04","常规主线","现实主线","金发女孩预警、60倍时间零与群雄空中自救",["北京"]],["8-0102-04","8/01/02","2009-02-04","2009-02-04","常规主线","现实主线","镜瞳倒飞迫降、剑御不动如山与古法灵针",["北京"]],["8-0103-01","8/01/03","2009-02-04","2009-02-04","常规主线","现实主线","高速接应、灰质物真相与正统布局",["北京"]],["8-0103-02","8/01/03","2009-02-04","2009-02-04","常规主线","现实主线","五进亲王府“如意宅”与御膳房如意宴",["北京"]],["8-0103-03","8/01/03","2009-02-04","2009-02-04","常规主线","现实主线","司马栩栩蹭饭求签与“九州”“天定阁”泄底",["北京"]],["8-0103-04","8/01/03","2009-02-04","2009-02-04","常规主线","现实主线","二楼密谈“第十二福音”与入驻王府井酒店",["北京"]],["8-0104-01","8/01/04","2009-02-04","2009-02-04","常规主线","现实主线","王府井重组分组与宣武门反追踪",["北京"]],["8-0104-02","8/01/04","2009-02-04","2009-02-04","常规主线","现实主线","宣武门跳轨诱杀与初次二度暴血",["北京"]],["8-0104-03","8/01/04","2009-02-04","2009-02-04","常规主线","现实主线","全组遇袭、南锣鼓巷解体与惊悚名字“Paco”",["北京"]],["8-0104-04","8/01/04","2009-02-04","2009-02-04","常规主线","现实主线","伪装出洞、贝壳手链与地铁4号线重逢",["北京"]],["8-0105-01","8/01/05","2009-02-04","2009-02-04","常规主线","现实主线","1号线“绯闻女友”风波与圆明园鉴碧亭苏醒",["北京"]],["8-0105-02","8/01/05","2009-02-04","2009-02-04","常规主线","现实主线","矛盾龙血、古方药包与圆明园“公费旅游”",["北京"]],["8-0105-03","8/01/05","2009-02-04","2009-02-04","常规主线","现实主线","蓝色港湾夜谈、情史误会与“变数”棋局",["北京"]],["8-0105-04","8/01/05","2009-02-04","2009-02-04","常规主线","现实主线","北池子豆汁、“Richard老师”与红墙槐树画眉",["北京"]],["8-0106-01","8/01/06","2009-02-04","2009-02-04","常规主线","现实主线","花鸟公司会议室“抢孩子”与《九重妖塔》",["北京"]],["8-0106-02","8/01/06","2009-02-04","2009-02-04","常规主线","现实主线","大杂院梧桐树下，“小月亮”与蔹蔓往事",["北京"]],["8-0106-03","8/01/06","2009-02-04","2009-02-04","常规主线","现实主线","龙凤苑拦截司马栩栩与汉白玉桌初会",["北京"]],["8-0106-04","8/01/06","2009-02-04","2009-02-04","常规主线","现实主线","揭秘初代种“圣意”与下一代“月”禅让",["北京"]],["8-0106-05","8/01/06","2009-02-04","2009-02-04","常规主线","现实主线","血染石桌、时间零夺刃与“挟圣令侯”",["北京"]],["8-0107-01","8/01/07","2009-02-04","2009-02-04","常规主线","现实主线","监控照片、38台检修摄像头与三赢契约",["北京"]],["8-0107-02","8/01/07","2009-02-04","2009-02-04","常规主线","现实主线","巷中慰月与“内鬼”同盟",["北京"]],["8-0107-03","8/01/07","2009-02-04","2009-02-04","常规主线","现实主线","网吧惊魂视频与《九重鬼域》抢码",["北京"]],["8-0107-04","8/01/07","2009-02-04","2009-02-04","常规主线","现实主线","花鸟扑空、电梯井狙击与多点中签",["北京"]],["8-0107-05","8/01/07","2009-02-04","2009-02-04","常规主线","现实主线","苹果园“黄金门票”与000000号幽灵列车",["北京"]],["8-0108-01","8/01/08","2009-02-04","2009-02-04","常规主线","现实主线","李卿验尸刘清妍与血书绝笔“2个”",["北京"]],["8-0108-02","8/01/08","2009-02-04","2009-02-04","常规主线","现实主线","抢码狙击、最后通话与街头暴血反杀",["北京"]],["8-0108-03","8/01/08","2009-02-04","2009-02-04","常规主线","现实主线","电梯龙骨死斗、“九州”接管与幕后黑手",["北京"]],["8-0108-04","8/01/08","2009-02-04","2009-02-04","常规主线","现实主线","万年石密道、正统“七星”与晚商“如意八卦洪炉”",["北京"]],["8-0108-05","8/01/08","2009-02-04","2009-02-04","常规主线","现实主线","欧阳不修暗金重锻“村雨”与古今炼金兵器巡礼",["北京"]],["8-0109-01","8/01/09","2009-02-04","2009-02-04","常规主线","现实主线","天定阁“九州”星图、20毫米爆头狙杀与2号线误判",["北京"]],["8-0109-02","8/01/09","2009-02-04","2009-02-04","常规主线","现实主线","阈限空间、paco现身、血之哀与车厢清场",["北京"]],["8-0109-03","8/01/09","2009-02-04","2009-02-04","常规主线","现实主线","三分钟死局、割颈血溪与司马栩栩天降",["北京"]],["8-0109-04","8/01/09","2009-02-04","2009-02-04","常规主线","现实主线","联手屠场与黄金门票真正阴谋爆发",["北京"]],["8-0109-05","8/01/09","2009-02-04","2009-02-04","常规主线","现实主线","正统封锁、空救护车与林路沉重汇合",["北京"]],["8-0110-01","8/01/10","2009-02-04","2009-02-04","常规主线","现实主线","羊蝎子复盘、资格关联与赵筎笙领命",["北京"]],["8-0110-02","8/01/10","2009-02-04","2009-02-04","常规主线","现实主线","茉莉咖啡香、林弦七字与苏晓樯蒸发",["北京"]],["8-0110-03","8/01/10","2009-02-04","2009-02-04","常规主线","现实主线","兰斯洛特VS皇帝、千秋碧血与三恶趣",["北京"]],["8-0110-04","8/01/10","2009-02-04","2009-02-04","常规主线","现实主线","惊天反转：兰斯洛特已被夺舍",["北京"]],["8-0110-05","8/01/10","2009-02-04","2009-02-04","常规主线","现实主线","叛清月台、所罗门之匙与“月”下总攻军令",["北京"]],["8-0111-01","8/01/11","2009-02-04","2009-02-04","常规主线","现实主线","赤色红线动员与林路分道",["北京"]],["8-0111-02","8/01/11","2009-02-04","2009-02-04","常规主线","现实主线","四出逼宫戏与“活熊取胆”真相",["北京"]],["8-0111-03","8/01/11","2009-02-04","2009-02-04","常规主线","现实主线","交易筹码、京观死士与天堂鸟",["北京"]],["8-0111-04","8/01/11","2009-02-04","2009-02-04","常规主线","现实主线","诺诺侧写破密与猎人后台",["北京"]],["8-0111-05","8/01/11","2009-02-04","2009-02-04","常规主线","现实主线","林凤隆引路与血样破冰",["北京"]],["8-0112-01","8/01/12","2009-02-04","2009-02-04","常规主线","现实主线","血红烟雾与母女揭晓",["北京"]],["8-0112-02","8/01/12","2009-02-04","2009-02-04","常规主线","现实主线","李星楚藏拙从医与桂花树初遇",["北京"]],["8-0112-03","8/01/12","2009-02-04","2009-02-04","常规主线","现实主线","双心调理与1993年奉命大婚",["北京"]],["8-0112-04","8/01/12","2009-02-04","2009-02-04","常规主线","现实主线","李牧自残揭秘“圣意”与雨夜断桂",["北京"]],["8-0112-05","8/01/12","2009-02-04","2009-02-04","常规主线","现实主线","救烈祖、天台坠落与柳工WY40抢亲",["北京"]],["8-0113-01","8/01/13","2009-02-04","2009-02-04","常规主线","现实主线","断电EMP入苑与书房见赵蔹蔓",["北京"]],["8-0113-02","8/01/13","2009-02-04","2009-02-04","常规主线","现实主线","锁龙井禁锢与“血天使”初现",["北京"]],["8-0113-03","8/01/13","2009-02-04","2009-02-04","常规主线","现实主线","脊椎剑、黑炎十字与森罗绝杀",["北京"]],["8-0113-04","8/01/13","2009-02-04","2009-02-04","常规主线","现实主线","梦境短剧与火烧毁迹",["北京"]],["8-0113-05","8/01/13","2009-02-04","2009-02-04","常规主线","现实主线","五大宗长暴毙与三方领域遭镰鼬破局",["北京"]],["8-0114-01","8/01/14","2009-02-04","2009-02-04","常规主线","现实主线","镰鼬回放铁证与点破“李月弦”血恨",["北京"]],["8-0114-02","8/01/14","2009-02-04","2009-02-04","常规主线","现实主线","培元诊所温情与“圣意”危机",["北京"]],["8-0114-03","8/01/14","2009-02-04","2009-02-04","常规主线","现实主线","凌云寺四主持护法与血源刻印·凤里牺",["北京"]],["8-0114-04","8/01/14","2009-02-04","2009-02-04","常规主线","现实主线","蛋糕战、梅园殉道与枯竭龙心",["北京"]],["8-0114-05","8/01/14","2009-02-04","2009-02-04","常规主线","现实主线","秘术藏女、自爆心刺与生剖牧月",["北京"]],["8-0115-01","8/01/15","2009-02-04","2009-02-04","常规主线","现实主线","赵蔹蔓收孤与崩塌的早晨",["北京"]],["8-0115-02","8/01/15","2009-02-04","2009-02-04","常规主线","现实主线","双弈手复盘与嫁祸龙王",["北京"]],["8-0115-03","8/01/15","2009-02-04","2009-02-04","常规主线","现实主线","《九重鬼域》硬核模式与“零”战死亡棋局",["北京"]],["8-0115-04","8/01/15","2009-02-04","2009-02-04","常规主线","现实主线","夺七宗罪、自伤幻象与双囚死局",["北京"]],["8-0115-05","8/01/15","2009-02-04","2009-02-04","常规主线","现实主线","楚子航夏弥脱逃与“送棺人”李秋罗",["北京"]],["8-0116-01","8/01/16","2009-02-04","2009-02-04","常规主线","现实主线","西华门冥照伏击与暴血断后",["北京"]],["8-0116-02","8/01/16","2009-02-04","2009-02-04","常规主线","现实主线","金銮殿斩尸守与五口纸人棺材",["北京"]],["8-0116-03","8/01/16","2009-02-04","2009-02-04","常规主线","现实主线","保姆团转播、幻觉反杀与双生paco板车",["北京"]],["8-0116-04","8/01/16","2009-02-04","2009-02-04","常规主线","现实主线","李卿情报、哑剧小丑与油锅烹屠户",["北京"]],["8-0117-01","8/01/17","2009-02-04","2009-02-04","常规主线","现实主线","油炸死侍肉、燃尽寻猎与龙雀刀觉醒",["北京"]],["8-0117-02","8/01/17","2009-02-04","2009-02-04","常规主线","现实主线","横扫巢穴、邵南音守门与八级地震",["北京"]],["8-0117-03","8/01/17","2009-02-04","2009-02-04","常规主线","现实主线","皇帝HR胁迫与假摩根·弗里曼",["北京"]],["8-0117-04","8/01/17","2009-02-04","2009-02-04","常规主线","现实主线","参孙、千兆法典与六方柱魔锁处刑",["北京"]],["8-0117-05","8/01/17","2009-02-04","2009-02-04","常规主线","现实主线","特权零食、校歌驻留程序与连线楚子航二选一",["北京"]],["8-0118-01","8/01/18","2009-02-04","2009-02-04","常规主线","现实主线","夏弥旧照破失忆、耶梦加得真容与碎首换主持",["北京"]],["8-0118-02","8/01/18","2009-02-04","2009-02-04","常规主线","现实主线","契约真相、黑天鹅港档案与命运纺线第六题",["北京"]],["8-0118-03","8/01/18","2009-02-04","2009-02-04","常规主线","现实主线","双幸运A逢生与皇家同花顺规则杀",["北京"]],["8-0118-04","8/01/18","2009-02-04","2009-02-04","常规主线","现实主线","色欲斩云、高德导航与前目的地血海",["北京"]],["8-0119-01","8/01/19","2009-02-04","2009-02-04","常规主线","现实主线","蝴蝶肉泥、金钛合金补给与赵筎笙太极河图",["北京"]],["8-0119-02","8/01/19","2009-02-04","2009-02-04","常规主线","现实主线","星际作弊码开图、重逢曼蒂与前任交锋",["北京"]],["8-0119-03","8/01/19","2009-02-04","2009-02-04","常规主线","现实主线","水箱缚龙索、弃子三立后与曼蒂反作祭品",["北京"]],["8-0119-04","8/01/19","2009-02-04","2009-02-04","常规主线","现实主线","内定名额、小天女夜话与婶婶家防盗门",["北京"]],["8-0120-01","8/01/20","2009-02-04","2009-02-04","常规主线","现实主线","2018年5月、查无此人与全城寻迹",["北京"]],["8-0120-02","8/01/20","2009-02-04","2009-02-04","常规主线","现实主线","平行线苏晓嫱、双提林年与“权与力”暴起",["北京"]],["8-0120-03","8/01/20","2009-02-04","2009-02-04","常规主线","现实主线","倒吊烤问、诺诺浴血侧写与篝火立约",["北京"]],["8-0120-04","8/01/20","2009-02-04","2009-02-04","常规主线","现实主线","脏刀术压楚子航与双七宗罪灭巢",["北京"]],["8-0121-01","8/01/21","2011-09-13","2011-09-13","常规主线","现实主线","6号线血案、钢筋倒钉与陈雯雯之约",["北京"]],["8-0121-02","8/01/21","2011-09-13","2011-09-13","常规主线","现实主线","7号线理念决裂、海拉终局与锁链归还",["北京"]],["8-0121-03","8/01/21","2011-09-13","2011-09-13","常规主线","现实主线","次级精炼、安全屋与千丝红线系相思",["北京"]],["8-0121-04","8/01/21","2011-09-13","2011-09-13","常规主线","现实主线","太古权现·河图洛书VS琉璃梵城",["北京"]],["8-0121-05","8/01/21","2011-09-13","2011-09-13","常规主线","现实主线","白虹贯日、玉漏破局与灵柩九针求救",["北京"]],["8-0122-01","8/01/22","2011-09-13","2011-09-13","常规主线","现实主线","玉漏施针救筎笙与带走兰斯洛特、夏望",["北京"]],["8-0122-02","8/01/22","2009-02-04","2009-02-04","常规主线","现实主线","CC1000灵视感与“下马威阴谋”横扫自由一日",["北京"]],["8-0122-03","8/01/22","2009-02-04","2009-02-04","常规主线","现实主线","诺顿馆易主与人工湖夜话",["北京"]],["8-0122-04","8/01/22","2009-02-04","2009-02-04","常规主线","现实主线","考场沉睡与世界树“尤克特拉希尔”枝丫论",["北京"]],["8-0122-05","8/01/22","2009-02-04","2009-02-04","常规主线","现实主线","“爱→选择→命运”、皇帝权能与莅位宣言",["北京"]],["8-0123-01","8/01/23","2021-05-12","2021-05-12","常规主线","现实主线","叶列娜罢工与“李嘉图·M·路”",["北京"]],["8-0123-02","8/01/23","2021-05-12","2021-05-12","常规主线","现实主线","女强人苏晓嫱、借车邵一峰与连环摇人",["北京"]],["8-0123-03","8/01/23","2009-02-04","2009-02-04","常规主线","现实主线","“二代”空降摩尼亚赫号与真空之蛇探城",["北京"]],["8-0123-04","8/01/23","2009-02-04","2009-02-04","常规主线","现实主线","双次代种伏击、盗窃权柄与青铜火神阿耆尼",["北京"]],["8-0123-05","8/01/23","2021-05-12","2021-05-12","常规主线","现实主线","医院谈心与高速“空气墙”囚禁",["北京"]],["8-0124-01","8/01/24","2021-05-12","2021-05-12","常规主线","现实主线","咖啡厅顿悟：“观察而非改变”",["北京"]],["8-0124-02","8/01/24","2021-05-13","2021-05-13","常规主线","现实主线","雨夜楚子航、濒危暴血与弑杀耶梦加得",["北京"]],["8-0124-03","8/01/24","2021-05-13","2021-05-13","常规主线","现实主线","西班牙不败女王曼蒂跨洋对弈",["北京"]],["8-0124-04","8/01/24","2021-05-14","2021-05-14","常规主线","现实主线","伪装侍者路明非、揭穿路鸣泽与时间零立威",["北京"]],["8-0124-05","8/01/24","2021-05-14","2021-05-14","常规主线","现实主线","黑史清算、侧写绘梨衣之死与两记人生修正拳",["北京"]],["8-0125-01","8/01/25","2021-05-14","2021-05-14","常规主线","现实主线","屏蔽规则与日本情报“推测风暴”",["北京"]],["8-0125-02","8/01/25","2021-05-14","2021-05-14","常规主线","现实主线","赠予秘法与等来林弦",["北京"]],["8-0125-03","8/01/25","2009-02-04","2009-02-04","常规主线","现实主线","奇兰精神分裂论、零剖心自卑与图书馆起火",["北京"]],["8-0125-04","8/01/25","2009-02-04","2009-02-04","常规主线","现实主线","维度揭秘、“射九日”屠龙与单刷一年",["北京"]],["8-0125-05","8/01/25","2009-02-04","2009-02-04","常规主线","现实主线","金卡入场与路鸣泽“敌在本能寺”自曝",["北京"]],["8-0126-01","8/01/26","2009-02-04","2009-02-04","常规主线","现实主线","初见断首与数值碾压",["北京"]],["8-0126-02","8/01/26","2009-02-04","2009-02-04","常规主线","现实主线","拳停地铁与“唯觐见”老唐",["北京"]],["8-0126-03","8/01/26","2009-02-04","2009-02-04","常规主线","现实主线","诸般火焰权能与极限“阳雷”",["北京"]],["8-0126-04","8/01/26","2009-02-04","2009-02-04","常规主线","现实主线","空棺“暴怒”",["北京"]],["8-0126-05","8/01/26","2009-02-04","2009-02-04","常规主线","现实主线","赵筎笙与司马栩栩赴4号线",["北京"]],["8-0127-01","8/01/27","2009-02-04","2009-02-04","常规主线","现实主线","夏望挡刀与黑衣李获月现身",["北京"]],["8-0127-02","8/01/27","2009-02-04","2009-02-04","常规主线","现实主线","李月弦复仇宣言",["北京"]],["8-0127-03","8/01/27","2009-02-04","2009-02-04","常规主线","现实主线","断肢重创与秘术“点天灯”",["北京"]],["8-0127-04","8/01/27","2009-02-04","2009-02-04","常规主线","现实主线","盲眼诱敌、金属粉尘与赵筎笙入场",["北京"]],["8-0127-05","8/01/27","2009-02-04","2009-02-04","常规主线","现实主线","赵筎笙殉情与血泊拔心",["北京"]],["8-0128-01","8/01/28","2009-02-04","2009-02-04","常规主线","现实主线","夏望暴食自愈与红幕尾随者",["北京"]],["8-0128-02","8/01/28","2009-02-04","2009-02-04","常规主线","现实主线","植入初代种龙心与“皇带走夏”",["北京"]],["8-0128-03","8/01/28","2009-02-04","2009-02-04","常规主线","现实主线","熔红黄金瞳与“代理人战争”",["北京"]],["8-0128-04","8/01/28","2009-02-04","2009-02-04","常规主线","现实主线","耶梦加得真相与黑王血祭",["北京"]],["8-0128-05","8/01/28","2009-02-04","2009-02-04","常规主线","现实主线","诺玛黑客真相与魔方赠礼",["北京"]],["8-0129-01","8/01/29","2009-02-04","2009-02-04","常规主线","现实主线","双福音构筑与穹顶龙吼",["北京"]],["8-0129-02","8/01/29","2009-02-04","2009-02-04","常规主线","现实主线","李秋罗开盒“耶梦加得”",["北京"]],["8-0129-03","8/01/29","2009-02-04","2009-02-04","常规主线","现实主线","仕兰旧忆复苏与全城停电",["北京"]],["8-0129-04","8/01/29","2009-02-04","2009-02-04","常规主线","现实主线","夏望噬肉、邵南音断后与“一切皆徒劳”",["北京"]],["8-0129-05","8/01/29","2009-02-04","2009-02-04","常规主线","现实主线","白衣金发“祂”现身与芬里厄苏醒",["北京"]],["8-0130-01","8/01/30","2009-02-04","2009-02-04","常规主线","现实主线","Born a stranger与陈雯雯之死",["北京"]],["8-0130-02","8/01/30","2009-02-04","2009-02-04","常规主线","现实主线","暴怒重创芬里厄与林年横刀阻路",["北京"]],["8-0130-03","8/01/30","2009-02-04","2009-02-04","常规主线","现实主线","信任崩塌、傲慢对暴怒",["北京"]],["8-0130-04","8/01/30","2009-02-04","2009-02-04","常规主线","现实主线","香槟赌局、封禁言灵与一毫米杀意",["北京"]],["8-0130-05","8/01/30","2009-02-04","2009-02-04","常规主线","现实主线","撕碎黑炎牢狱与魔鬼解封",["北京"]],["8-0131-01","8/01/31","2011-09-18","2011-09-18","常规主线","现实主线","苏晓樯折返与皇帝揭破双生子",["北京"]],["8-0131-02","8/01/31","2011-09-18","2011-09-18","常规主线","现实主线","降生魔鬼与权与力初演",["北京"]],["8-0131-03","8/01/31","2011-09-18","2011-09-18","常规主线","现实主线","曼蒂破局、五觉律禁与8号线真相",["北京"]],["8-0131-04","8/01/31","2011-09-18","2011-09-18","常规主线","现实主线","破契之刃与灵肉融合倾落皇冠",["北京"]],["8-0131-05","8/01/31","2011-09-18","2011-09-18","常规主线","现实主线","Checkmate、雨中白花与生路",["北京"]],["8-0132-01","8/01/32","2011-09-18","2011-09-18","常规主线","现实主线","八岐苏醒与皇帝当面",["北京"]],["8-0132-02","8/01/32","2011-09-18","2011-09-18","常规主线","现实主线","五言灵王权、收殓遗体与血之哀",["北京"]],["8-0132-03","8/01/32","2011-09-18","2011-09-18","常规主线","现实主线","再见浮生与融合排异的代价",["北京"]],["8-0132-04","8/01/32","2011-09-18","2011-09-18","常规主线","现实主线","全城停电星瀑与故宫古镇围龙",["北京"]],["8-0132-05","8/01/32","2011-09-18","2011-09-18","常规主线","现实主线","尼伯龙根的枪响、致电与黄铜钥匙",["北京"]],["8-0133-01","8/01/33","2011-09-19","2011-09-19","常规主线","现实主线","故宫龙渊古龙与大图书馆新契",["北京"]],["8-0133-02","8/01/33","2011-09-19","2011-09-19","常规主线","现实主线","苹果园脱离、芬格尔怒斥与救李月弦",["北京"]],["8-0133-03","8/01/33","2011-09-19","2011-09-19","常规主线","现实主线","残月新生与“司马获月”",["北京"]],["8-0133-04","8/01/33","2011-09-01","2011-09-01","常规主线","现实主线","暴雨归校、众生幽蓝梦境与卷8终章",["北京"]],["8-0133-05","8/01/33","2011-12-01","2011-12-01","常规主线","现实主线","冬晨诺顿馆与新生金智苑",["北京"]],["9-0101-01","9/01/01","2009-02-04","2009-02-04","常规主线","现实主线","主餐厅流言与泄出龙威",["马尔代夫"]],["9-0101-02","9/01/01","2009-02-04","2009-02-04","常规主线","现实主线","执行部“又丢文件”与双线派单",["马尔代夫"]],["9-0101-03","9/01/01","2009-02-04","2009-02-04","常规主线","现实主线","诺顿馆树洞长谈与楚子航托付",["马尔代夫"]],["9-0101-04","9/01/01","2009-02-04","2009-02-04","常规主线","现实主线","芬格尔的吊诡游戏",["马尔代夫"]],["9-0101-05","9/01/01","2009-02-04","2009-02-04","常规主线","现实主线","幼发拉底楼秒杀与密道重逢",["马尔代夫"]],["9-0102-01","9/01/02","2009-02-04","2009-02-04","常规主线","现实主线","放走内应与“真休假”调令",["马尔代夫"]],["9-0102-02","9/01/02","2009-02-04","2009-02-04","常规主线","现实主线","老妈子楚子航与财务室的“练习”",["马尔代夫"]],["9-0102-03","9/01/02","2009-02-04","2009-02-04","常规主线","现实主线","CC1000专列和解与第三方黑手推演",["马尔代夫"]],["9-0102-04","9/01/02","2009-02-04","2009-02-04","常规主线","现实主线","三遇卡莱尔·卡佩与密会“李月弦”",["马尔代夫"]],["9-0102-05","9/01/02","2009-02-04","2009-02-04","常规主线","现实主线","A380坦白局与皇帝观测世界线真相",["马尔代夫"]],["9-0103-01","9/01/03","2009-02-04","2009-02-04","常规主线","现实主线","β世界线末日全史与“人奸”林年",["马尔代夫"]],["9-0103-02","9/01/03","2009-02-04","2009-02-04","常规主线","现实主线","空中小酒吧买醉与多哈连环撞熟人",["马尔代夫"]],["9-0103-03","9/01/03","2009-02-04","2009-02-04","常规主线","现实主线","休战条约与“心君洗礼”血裔秘辛",["马尔代夫"]],["9-0103-04","9/01/03","2009-02-04","2009-02-04","常规主线","现实主线","扫黄插曲、驱散麻瓜与维特尔斯巴赫退散",["马尔代夫"]],["9-0104-01","9/01/04","2009-02-04","2009-02-04","常规主线","现实主线","床底安娜与“老乡见老乡”",["马尔代夫"]],["9-0104-02","9/01/04","2009-02-04","2009-02-04","常规主线","现实主线","冰蓝趾甲油与“墓志铭”",["马尔代夫"]],["9-0104-03","9/01/04","2009-02-04","2009-02-04","常规主线","现实主线","亚特兰提斯血书与林年冷酷拒绝",["马尔代夫"]],["9-0104-04","9/01/04","2009-02-04","2009-02-04","常规主线","现实主线","2.3维美满家庭与神圣契约真相",["马尔代夫"]],["9-0105-01","9/01/05","2009-02-04","2009-02-04","常规主线","现实主线","曼蒂做局小课堂与“心灵的锁链”",["马尔代夫"]],["9-0105-02","9/01/05","2009-02-04","2009-02-04","常规主线","现实主线","机场落地、马代分部接机与沙滩欢迎会",["马尔代夫"]],["9-0105-03","9/01/05","2009-02-04","2009-02-04","常规主线","现实主线","西语复盘、全员会师与“少女宗师”秒敌",["马尔代夫"]],["9-0106-01","9/01/06","2009-02-04","2009-02-04","常规主线","现实主线","古龙揭秘、龙族进化论与黑市产业链",["马尔代夫"]],["9-0106-02","9/01/06","2009-02-04","2009-02-04","常规主线","现实主线","餐厅偶遇wonderpus与皇帝组往事",["马尔代夫"]],["9-0106-03","9/01/06","2009-02-04","2009-02-04","常规主线","现实主线","椰树下奇怪三方会谈与“三角盟约”",["马尔代夫"]],["9-0106-04","9/01/06","2009-02-04","2009-02-04","常规主线","现实主线","T-800五番战与酒德麻衣“上强度”",["马尔代夫"]],["9-0106-05","9/01/06","2009-02-04","2009-02-04","常规主线","现实主线","李获月七番战重赛与主泳池调理",["马尔代夫"]],["9-0107-01","9/01/07","2009-02-04","2009-02-04","常规主线","现实主线","沙滩特训、月系统猜想与“心腹大患”",["马尔代夫"]],["9-0107-02","9/01/07","2009-02-04","2009-02-04","常规主线","现实主线","海边法餐厅夜谈与叶列娜降临",["马尔代夫"]],["9-0107-03","9/01/07","2009-02-04","2009-02-04","常规主线","现实主线","古龙“摆烂”、血统弱点与第四锁链【绝对爆发力】",["马尔代夫"]],["9-0107-04","9/01/07","2009-02-04","2009-02-04","常规主线","现实主线","水淹别墅与惊世“人工泻湖”",["马尔代夫"]],["9-0107-05","9/01/07","2009-02-04","2009-02-04","常规主线","现实主线","“人肉GPS”掘沙出土与曼蒂背信弃义抢人",["马尔代夫"]],["9-0108-01","9/01/08","2009-02-04","2009-02-04","常规主线","现实主线","水上别墅软禁、柏拉图之吻与9×39mm枪击",["马尔代夫"]],["9-0108-02","9/01/08","2009-02-04","2009-02-04","常规主线","现实主线","李获月救场、轮椅社死与“残次品”真相",["马尔代夫"]],["9-0108-03","9/01/08","2009-02-04","2009-02-04","常规主线","现实主线","主酒吧介入安娜交易与巴巴罗萨船长",["马尔代夫"]],["9-0108-04","9/01/08","2009-02-04","2009-02-04","常规主线","现实主线","印度洋三大传说与黄金风暴之争",["马尔代夫"]],["9-0108-05","9/01/08","2009-02-04","2009-02-04","常规主线","现实主线","双狮家徽威慑与考古疯女芙洛拉秘史",["马尔代夫"]],["9-0109-01","9/01/09","2009-02-04","2009-02-04","常规主线","现实主线","酒吧两清、娜塔莉亚破冰与泳池沉睡",["马尔代夫"]],["9-0109-02","9/01/09","2009-02-04","2009-02-04","常规主线","现实主线","噩梦尸山、圣意自由意志与李星楚之赌",["马尔代夫"]],["9-0109-03","9/01/09","2009-02-04","2009-02-04","常规主线","现实主线","惊恐发作投海与五公里深海“拾月”",["马尔代夫"]],["9-0109-04","9/01/09","2009-02-04","2009-02-04","常规主线","现实主线","宿醉裸醒乌龙、1v10护花与纳希莫夫托付",["马尔代夫"]],["9-0109-05","9/01/09","2009-02-04","2009-02-04","常规主线","现实主线","斯米尔诺出海暗线与“第一次”暴击",["马尔代夫"]],["9-0110-01","9/01/10","2009-02-04","2009-02-04","常规主线","现实主线","“多喝菠萝汁”、SPA岛交易与龙血水蛭",["马尔代夫"]],["9-0110-02","9/01/10","2009-02-04","2009-02-04","常规主线","现实主线","主餐厅偶遇林弦、旧约与连锁反应",["马尔代夫"]],["9-0110-03","9/01/10","2009-02-04","2009-02-04","常规主线","现实主线","林弦交易与林年的死敌底线",["马尔代夫"]],["9-0110-04","9/01/10","2009-02-04","2009-02-04","常规主线","现实主线","芙洛拉噩梦、38根金条与蕾娜塔启航",["马尔代夫"]],["9-0110-05","9/01/10","2009-02-04","2009-02-04","常规主线","现实主线","犹大三十枚银币、沉船“女王号”与惊天幌子",["马尔代夫"]],["9-0111-01","9/01/11","2009-02-04","2009-02-04","常规主线","现实主线","海盗蛰伏两年收网",["马尔代夫"]],["9-0111-02","9/01/11","2009-02-04","2009-02-04","常规主线","现实主线","应许之地的回归之谜",["马尔代夫"]],["9-0111-03","9/01/11","2009-02-04","2009-02-04","常规主线","现实主线","烙印携带者真相",["马尔代夫"]],["9-0111-04","9/01/11","2009-02-04","2009-02-04","常规主线","现实主线","克莱因瓶风暴突围",["马尔代夫"]],["9-0111-05","9/01/11","2009-02-04","2009-02-04","常规主线","现实主线","静电炸弹破敌抵岸",["马尔代夫"]],["9-0112-01","9/01/12","2009-02-04","2009-02-04","常规主线","现实主线","棘背龙伏击与炼金砂金",["马尔代夫"]],["9-0112-02","9/01/12","2009-02-04","2009-02-04","常规主线","现实主线","首位血裔的代价",["马尔代夫"]],["9-0112-03","9/01/12","2009-02-04","2009-02-04","常规主线","现实主线","海面浮尸与血裔奖励",["马尔代夫"]],["9-0112-04","9/01/12","2009-02-04","2009-02-04","常规主线","现实主线","所罗门钥匙开海",["马尔代夫"]],["9-0112-05","9/01/12","2009-02-04","2009-02-04","常规主线","现实主线","路明非串联全局",["马尔代夫"]],["9-0112-06","9/01/12","2009-02-04","2009-02-04","常规主线","现实主线","恐龙版混血种真相",["马尔代夫"]],["9-0113-01","9/01/13","2009-02-04","2009-02-04","常规主线","现实主线","真空女王险闯鬼门关",["马尔代夫"]],["9-0113-02","9/01/13","2009-02-04","2009-02-04","常规主线","现实主线","恐龙暴动与中央山脉线索",["马尔代夫"]],["9-0113-03","9/01/13","2009-02-04","2009-02-04","常规主线","现实主线","试验岛假说成型",["马尔代夫"]],["9-0113-04","9/01/13","2009-02-04","2009-02-04","常规主线","现实主线","第四与第五锁链初揭",["马尔代夫"]],["9-0113-05","9/01/13","2009-02-04","2009-02-04","常规主线","现实主线","拆穿叶列娜身世",["马尔代夫"]],["9-0114-01","9/01/14","2009-02-04","2009-02-04","常规主线","现实主线","皇帝踏平试验岛之谜",["马尔代夫"]],["9-0114-02","9/01/14","2009-02-04","2009-02-04","常规主线","现实主线","外科级雷霆开颅取熔瞳",["马尔代夫"]],["9-0114-03","9/01/14","2009-02-04","2009-02-04","常规主线","现实主线","李获月主动受术试错",["马尔代夫"]],["9-0114-04","9/01/14","2009-02-04","2009-02-04","常规主线","现实主线","君焰遇活肤与blacksheepwall",["马尔代夫"]],["9-0114-05","9/01/14","2009-02-04","2009-02-04","常规主线","现实主线","路明非救零汇合",["马尔代夫"]],["9-0114-06","9/01/14","2009-02-04","2009-02-04","常规主线","现实主线","皇帝苏醒与“生死与共”契约",["马尔代夫"]],["9-0115-01","9/01/15","2009-02-04","2009-02-04","常规主线","现实主线","马尔代夫海滩余话",["马尔代夫"]],["9-0115-02","9/01/15","2009-02-04","2009-02-04","常规主线","现实主线","林年独登最高神山",["马尔代夫"]],["9-0115-03","9/01/15","2009-02-04","2009-02-04","常规主线","现实主线","路明非夺药救零",["马尔代夫"]],["9-0115-04","9/01/15","2009-02-04","2009-02-04","常规主线","现实主线","wonderpus以身入局",["马尔代夫"]],["9-0115-05","9/01/15","2009-02-04","2009-02-04","常规主线","现实主线","白骨王座与“你先开的”",["马尔代夫"]],["9-0116-01","9/01/16","2011-11-29","2011-11-29","常规主线","现实主线","山巅三秒交锋与沙滩俘获小女巫",["马尔代夫"]],["9-0116-02","9/01/16","2011-11-29","2011-11-29","常规主线","现实主线","碾压六阶刹那、首现王域与逼问带路",["马尔代夫"]],["9-0116-03","9/01/16","2011-11-29","2011-11-29","常规主线","现实主线","绝壁空城与血祭暴龙噬人",["马尔代夫"]],["9-0116-04","9/01/16","2011-11-29","2011-11-29","常规主线","现实主线","地牢后手、穆蒙断局与AWM狙击控场",["马尔代夫"]],["9-0116-05","9/01/16","2011-11-29","2011-11-29","常规主线","现实主线","埃尔之名、王域遣散与路明非守场",["马尔代夫"]],["9-0116-06","9/01/16","2011-11-29","2011-11-29","常规主线","现实主线","穿行千度火海与黄金书库门扉",["马尔代夫"]],["9-0117-01","9/01/17","2011-11-29","2011-11-29","常规主线","现实主线","黄金书库与契约等价交换",["马尔代夫"]],["9-0117-02","9/01/17","2011-11-29","2011-11-29","常规主线","现实主线","青铜手术台筑熔瞳与浮生急救",["马尔代夫"]],["9-0117-03","9/01/17","2011-11-30","2011-11-30","常规主线","现实主线","再登神山、福音对福音与击坠青龙",["马尔代夫"]],["9-0117-04","9/01/17","2011-11-30","2011-11-30","常规主线","现实主线","泰山压顶、双暴血清场与达摩克利斯之剑",["马尔代夫"]],["9-0117-05","9/01/17","2011-11-30","2011-11-30","常规主线","现实主线","冻土神庙异象、尤弥尔遗恨与血统坍缩·狩龙王",["马尔代夫"]],["9-0118-01","9/01/18","2011-11-30","2011-11-30","常规主线","现实主线","狩龙王戒断与岛屿大崩溃",["马尔代夫"]],["9-0118-02","9/01/18","2011-11-30","2011-11-30","常规主线","现实主线","深渊会大蛇、斯尔本特归墟与鲸落",["马尔代夫"]],["9-0118-03","9/01/18","2011-11-30","2011-11-30","常规主线","现实主线","浮生大转移、皇帝降临与高空审判",["马尔代夫"]],["9-0118-04","9/01/18","2011-11-30","2011-11-30","常规主线","现实主线","黄金书库固化、赤狄恒温与诡异救援",["马尔代夫"]],["9-0119-01","9/01/19","2011-12-01","2011-12-01","常规主线","现实主线","船长室匿名坐标与货船返航善后",["马尔代夫"]],["9-0119-02","9/01/19","2011-12-01","2011-12-01","常规主线","现实主线","603别墅、血海噩梦与篝火晚会",["马尔代夫"]],["9-0119-03","9/01/19","2011-12-03","2011-12-03","常规主线","现实主线","白色大坝噩梦与神户山路三脚钉",["马尔代夫"]],["9-0119-04","9/01/19","2011-12-03","2011-12-03","常规主线","现实主线","1945神户渊源始因与“森罗地狱”教室",["马尔代夫"]],["9-0119-05","9/01/19","2011-12-03","2011-12-03","常规主线","现实主线","血腥《最后的晚餐》、黑袍鬼魅与刀铭“林年”",["马尔代夫"]],["9-0120-01","9/01/20","2013-03-01","2013-03-01","常规主线","现实主线","芝加哥港口接船与九百九十九块金砖",["马尔代夫"]],["9-0120-02","9/01/20","2013-03-01","2013-03-01","常规主线","现实主线","卡塞尔血焰毒蛇夜与守夜人论坛斗嘴",["马尔代夫"]],["9-0120-03","9/01/20","2013-03-01","2013-03-01","常规主线","现实主线","林年暗约、苏晓樯查岗与冥照出逃",["马尔代夫"]],["9-0120-04","9/01/20","2013-03-01","2013-03-01","常规主线","现实主线","红松林五五分赃与“第三种选择”",["马尔代夫"]],["10-0101-01","10/01/01","2009-02-04","2009-02-04","常规主线","现实主线","洗金定策、苏晓樯隔阂与诺玛急讯",["东京"]],["10-0101-02","10/01/01","2009-02-04","2009-02-04","常规主线","现实主线","战鼓之心、猛鬼众暗涌与政治博弈",["东京"]],["10-0101-03","10/01/01","2009-02-04","2009-02-04","常规主线","现实主线","四人先遣小队与环球婚礼插曲",["东京"]],["10-0101-04","10/01/01","2009-02-04","2009-02-04","常规主线","现实主线","616寝室PSN留言、邀李获月与祈福红绳",["东京"]],["10-0101-05","10/01/01","2009-02-04","2009-02-04","常规主线","现实主线","《苏晓樯》葬礼与冰原龙王狩血斗",["东京"]],["10-0101-06","10/01/01","2009-02-04","2009-02-04","常规主线","现实主线","解封SS级档案：列宁号与林弦照片",["东京"]],["10-0102-01","10/01/02","2009-02-04","2009-02-04","常规主线","现实主线","机舱科普格局、林弦警戒与横滨偷渡着陆",["东京"]],["10-0102-02","10/01/02","2009-02-04","2009-02-04","常规主线","现实主线","红毯迎宾大道、糖衣炮弹与外围炮火",["东京"]],["10-0102-03","10/01/02","2009-02-04","2009-02-04","常规主线","现实主线","专机殉爆、空中截弹与千米无头血狱",["东京"]],["10-0102-04","10/01/02","2009-02-04","2009-02-04","常规主线","现实主线","虐杀迎宾队、犬山贺九阶刹那与瞬移逃爆",["东京"]],["10-0102-05","10/01/02","2009-02-04","2009-02-04","常规主线","现实主线","闸断百亿红灯区与落脚八俣俱乐部",["东京"]],["10-0102-06","10/01/02","2009-02-04","2009-02-04","常规主线","现实主线","强势兴师问罪、新猛鬼众内幕与大义灭亲",["东京"]],["10-0103-01","10/01/03","2009-02-04","2009-02-04","常规主线","现实主线","信息孤岛、未来线头脑风暴与“龙王狩”闹剧",["东京"]],["10-0103-02","10/01/03","2009-02-04","2009-02-04","常规主线","现实主线","东京暗面、极乐水掘根与出动上杉家主之争",["东京"]],["10-0103-03","10/01/03","2009-02-04","2009-02-04","常规主线","现实主线","拙劣妆容与“女为悦己者容”",["东京"]],["10-0103-04","10/01/03","2009-02-04","2009-02-04","常规主线","现实主线","全体土下座震慑与绘梨衣的冰冷隔阂",["东京"]],["10-0103-05","10/01/03","2009-02-04","2009-02-04","常规主线","现实主线","宽体金线蛭溯源与“复数超级混血种”",["东京"]],["10-0103-06","10/01/03","2009-02-04","2009-02-04","常规主线","现实主线","宫本一心近况与“月蚀”构筑审判密谋",["东京"]],["10-0104-01","10/01/04","2009-02-04","2009-02-04","常规主线","现实主线","信任危机、绘梨衣病况面板与源稚生现身",["东京"]],["10-0104-02","10/01/04","2009-02-04","2009-02-04","常规主线","现实主线","小山隆造始末、神户血祭与残臂疑云",["东京"]],["10-0104-03","10/01/04","2009-02-04","2009-02-04","常规主线","现实主线","“无刀取”蓄势与首揭皇帝“降临”权柄",["东京"]],["10-0104-04","10/01/04","2009-02-04","2009-02-04","常规主线","现实主线","皇帝三大制约、精神波长验身与约见绘梨衣",["东京"]],["10-0104-05","10/01/04","2009-02-04","2009-02-04","常规主线","现实主线","深海暗查方略与八俣“金粉天堂”",["东京"]],["10-0104-06","10/01/04","2009-02-04","2009-02-04","常规主线","现实主线","“剑御·朝杀”试锋、烤肉调停与猎犬忠告",["东京"]],["10-0105-01","10/01/05","2009-02-04","2009-02-04","常规主线","现实主线","酒池肉林接风宴、四干女儿与洗手间密谋",["东京"]],["10-0105-02","10/01/05","2009-02-04","2009-02-04","常规主线","现实主线","“金毘罗船々”车轮战、迷幻烧酒与林年挡酒",["东京"]],["10-0105-03","10/01/05","2009-02-04","2009-02-04","常规主线","现实主线","三度暴血目压九阶刹那与“天差地别”",["东京"]],["10-0105-04","10/01/05","2009-02-04","2009-02-04","常规主线","现实主线","月蚀筛猛鬼奇谋与“奶妈组”楼顶窥探",["东京"]],["10-0105-05","10/01/05","2009-02-04","2009-02-04","常规主线","现实主线","源稚生离间隐情、咳乌血与暗红深虹药剂",["东京"]],["10-0105-06","10/01/05","2009-02-04","2009-02-04","常规主线","现实主线","神秘“加菲猫”与惊险溜家计划",["东京"]],["10-0106-01","10/01/06","2012-03-01","2012-03-01","常规主线","现实主线","源氏重工29层凶案与绘梨衣跳桥翘家",["东京"]],["10-0106-02","10/01/06","2012-03-01","2012-03-01","常规主线","现实主线","六本木窘境、无上限黑卡与V3闭门",["东京"]],["10-0106-03","10/01/06","2012-03-01","2012-03-01","常规主线","现实主线","镰鼬搜毒、极乐水鉴真与点名妈妈桑",["东京"]],["10-0106-04","10/01/06","2012-03-01","2012-03-01","常规主线","现实主线","樱井小暮土下座、“新猛鬼众”分裂与便签",["东京"]],["10-0106-05","10/01/06","2012-03-01","2012-03-01","常规主线","现实主线","绘梨衣硬闯舞池与VIC炒饭夜谈",["东京"]],["10-0107-01","10/01/07","2012-03-02","2012-03-02","常规主线","现实主线","马扎构筑“审判”与罗曼尼康帝引爆",["东京"]],["10-0107-02","10/01/07","2012-03-02","2012-03-02","常规主线","现实主线","“撤销”实测、绘梨衣去留与工厂便签",["东京"]],["10-0107-03","10/01/07","2012-03-02","2012-03-02","常规主线","现实主线","EMP黑洞、0.26秒袭塔与paco发令",["东京"]],["10-0107-04","10/01/07","2012-03-02","2012-03-02","常规主线","现实主线","新猛鬼众阳谋与“Hello, sis.”撞墙对峙",["东京"]],["10-0107-05","10/01/07","2012-03-02","2012-03-02","常规主线","现实主线","镰鼬清场、般若“毒蛇”与“吸血镰·大群”",["东京"]],["10-0108-01","10/01/08","2012-03-03","2012-03-03","常规主线","现实主线","“太阳时钟”伏击酒吞樱井明与话疗交锋",["东京"]],["10-0108-02","10/01/08","2012-03-03","2012-03-03","常规主线","现实主线","仕兰旧忆、“八岐”接臂与复合领域猛攻",["东京"]],["10-0108-03","10/01/08","2012-03-03","2012-03-03","常规主线","现实主线","河图轰飞、落雷必中与八岐七次重生",["东京"]],["10-0108-04","10/01/08","2012-03-03","2012-03-03","常规主线","现实主线","河图拔楼与李获月“神霄·落雷”破局",["东京"]],["10-0108-05","10/01/08","2012-03-03","2012-03-03","常规主线","现实主线","辉夜姬控评、定向爆楼与天台点破破绽",["东京"]],["10-0109-01","10/01/09","2012-03-04","2012-03-04","常规主线","现实主线","V3战后定调“称皇帝”与朝日电视台劫车",["东京"]],["10-0109-02","10/01/09","2012-03-04","2012-03-04","常规主线","现实主线","本家识破、丝袜蒙面战“阴流”与法拉利死追",["东京"]],["10-0109-03","10/01/09","2012-03-04","2012-03-04","常规主线","现实主线","《东京漂移》砸坡飞车、单手撑漂与曼蒂劫波",["东京"]],["10-0109-04","10/01/09","2012-03-04","2012-03-04","常规主线","现实主线","硬扛王权、曼蒂狙击与兜帽少女逼翻法拉利",["东京"]],["10-0109-05","10/01/09","2012-03-04","2012-03-04","常规主线","现实主线","本乡三丁目、吃玻璃与「天下一品」越师傅拉面",["东京"]],["10-0110-01","10/01/10","2012-03-05","2012-03-05","常规主线","现实主线","三工厂地址与绘梨衣“无遥远未来”便签",["东京"]],["10-0110-02","10/01/10","2012-03-05","2012-03-05","常规主线","现实主线","枯山水庭院疗伤与林弦、王将“田忌赛马”",["东京"]],["10-0110-03","10/01/10","2012-03-05","2012-03-05","常规主线","现实主线","源氏重工火警、皮卡返新宿与橘政宗道破天机",["东京"]],["10-0110-04","10/01/10","2012-03-05","2012-03-05","常规主线","现实主线","橘政宗土下座求援、“口住”压苏生与地下结盟",["东京"]],["10-0110-05","10/01/10","2012-03-05","2012-03-05","常规主线","现实主线","奥多摩町赤汤疗养院、红汤腐化与“烛牙”樱井明",["东京"]],["10-0111-01","10/01/11","2009-02-04","2009-02-04","常规主线","现实主线","樱井姐弟交锋与“阶梯”往事",["东京"]],["10-0111-02","10/01/11","2009-02-04","2009-02-04","常规主线","现实主线","六人暗杀名单、风间琉璃截胡与“八岐大蛇”",["东京"]],["10-0111-03","10/01/11","2009-02-04","2009-02-04","常规主线","现实主线","引路熟人吉田咲与第十五签凶",["东京"]],["10-0111-04","10/01/11","2009-02-04","2009-02-04","常规主线","现实主线","偶遇“夏弥”、地铁脱轨与巷口骨爪袭杀",["东京"]],["10-0112-01","10/01/12","2009-02-04","2009-02-04","常规主线","现实主线","三岛由乃埋C4与羽月莲十六年“功课”",["东京"]],["10-0112-02","10/01/12","2009-02-04","2009-02-04","常规主线","现实主线","“福音·骨权王座”贯胸与血统遏制",["东京"]],["10-0112-03","10/01/12","2009-02-04","2009-02-04","常规主线","现实主线","《山王契约书》与成为耶梦加得血裔",["东京"]],["10-0112-04","10/01/12","2009-02-04","2009-02-04","常规主线","现实主线","破甲羽月莲、林年救场与“过去的战争”",["东京"]],["10-0112-05","10/01/12","2009-02-04","2009-02-04","常规主线","现实主线","“浮生”瞬移与演示“万物之眼”",["东京"]],["10-0113-01","10/01/13","2009-02-04","2009-02-04","常规主线","现实主线","龙血斗蛐蛐与八岐实测“万物之眼”",["东京"]],["10-0113-02","10/01/13","2009-02-04","2009-02-04","常规主线","现实主线","“最强A级”卡BUG火墙与半径20米火星雷阵",["东京"]],["10-0113-03","10/01/13","2009-02-04","2009-02-04","常规主线","现实主线","宫本一心遇刺与恺撒侧写名单",["东京"]],["10-0113-04","10/01/13","2009-02-04","2009-02-04","常规主线","现实主线","正统“月”激斗风间琉璃与另一个“八岐”",["东京"]],["10-0114-01","10/01/14","2009-02-04","2009-02-04","常规主线","现实主线","神霄地雷诀、法拉第笼与连斩八岐七尾",["东京"]],["10-0114-02","10/01/14","2009-02-04","2009-02-04","常规主线","现实主线","复合领域“梦貘”、北京胡同往事与金辉救赎",["东京"]],["10-0114-03","10/01/14","2009-02-04","2009-02-04","常规主线","现实主线","活化旧心、精神之“茧”与脑桥中断手术",["东京"]],["10-0114-04","10/01/14","2009-02-04","2009-02-04","常规主线","现实主线","两尊幕后黑手与曼蒂的十字路口",["东京"]],["10-0115-01","10/01/15","2009-02-04","2009-02-04","常规主线","现实主线","舍A弃C择B与开场反侦察",["东京"]],["10-0115-02","10/01/15","2009-02-04","2009-02-04","常规主线","现实主线","水球自爆、暴民武装与卡座屠杀",["东京"]],["10-0115-03","10/01/15","2009-02-04","2009-02-04","常规主线","现实主线","言灵“冥潮”解码与真假三岛由乃反转",["东京"]],["10-0115-04","10/01/15","2009-02-04","2009-02-04","常规主线","现实主线","“避水/蚣蝮壳刃”与OSS间谍枪",["东京"]],["10-0116-01","10/01/16","2012-03-11","2012-03-11","常规主线","现实主线","八俣俱乐部密谈：内鬼推演与夺取总指挥权",["东京"]],["10-0116-02","10/01/16","2012-03-11","2012-03-11","常规主线","现实主线","面壁者恺撒、隔离楚子航与风间琉璃情报",["东京"]],["10-0116-03","10/01/16","2012-03-11","2012-03-11","常规主线","现实主线","夜游东横：土屋凑斗与犬山家监守自盗",["东京"]],["10-0116-04","10/01/16","2012-03-11","2012-03-11","常规主线","现实主线","风火组肃反：蜘蛛切斩叛徒与后巷王权解围",["东京"]],["10-0117-01","10/01/17","2012-03-11","2012-03-11","常规主线","现实主线","后巷王权诛鬼与醒神寺注射“原罪”",["东京"]],["10-0117-02","10/01/17","2009-02-04","2009-02-04","常规主线","现实主线","赴小樽追捕小山隆造与本家隐痛",["东京"]],["10-0117-03","10/01/17","2009-02-04","2009-02-04","常规主线","现实主线","海景情侣酒店破箱：藤原麻美密码与B2笔迹震惊",["东京"]],["10-0117-04","10/01/17","2009-02-04","2009-02-04","常规主线","现实主线","小樽工地惊变：林弦现身、断蜘蛛切与王权·改新",["东京"]],["10-0117-05","10/01/17","2012-03-12","2012-03-12","常规主线","现实主线","“窃玉偷香”潜入源氏重工与电梯兄弟talk",["东京"]],["10-0118-01","10/01/18","2012-03-12","2012-03-12","常规主线","现实主线","故障电梯兄弟拷打：萤火虫寓言与“三线操作”",["东京"]],["10-0118-02","10/01/18","2012-03-12","2012-03-12","常规主线","现实主线","ξ层拷贝审判与“18+漫画”恋爱观冲击",["东京"]],["10-0118-03","10/01/18","2012-03-12","2012-03-12","常规主线","现实主线","断电夜谈：皇帝亮血条与“最后的保险丝”",["东京"]],["10-0118-04","10/01/18","2012-03-13","2012-03-13","常规主线","现实主线","海浪空电、恺撒号令动手、绘梨衣密聊“加菲猫”与涩谷遇刺",["东京"]],["10-0119-01","10/01/19","2012-03-13","2012-03-13","常规主线","现实主线","涩谷停车场交锋：大久保良一智斗“烛牙”樱井明",["东京"]],["10-0119-02","10/01/19","2012-03-13","2012-03-13","常规主线","现实主线","辉夜姬重启总动员与玉川“白昼”龙王狩",["东京"]],["10-0119-03","10/01/19","2012-03-14","2012-03-14","常规主线","现实主线","玉川王对王：皇帝缺席真相与林年连发龙王狩底牌",["东京"]],["10-0119-04","10/01/19","2012-03-14","2012-03-14","常规主线","现实主线","葛西单刷：审判横扫工厂、撤销破八岐与燃烧鸢尾花",["东京"]],["10-0119-05","10/01/19","2012-03-14","2012-03-14","常规主线","现实主线","台场惊变：耶梦加得统御死侍与樱井明“伊邪那岐”置换",["东京"]],["10-0120-01","10/01/20","2012-03-14","2012-03-14","常规主线","现实主线","4万米平流层放逐与葛西三强杀局暴露",["东京"]],["10-0120-02","10/01/20","2012-03-14","2012-03-14","常规主线","现实主线","酒德麻衣狙击告破、圣十字宣言与梆子压制四度暴血",["东京"]],["10-0120-03","10/01/20","2012-03-14","2012-03-14","常规主线","现实主线","源氏重工偷家之变：吉田咲阴雷、科长殉职与恺撒火力守楼",["东京"]],["10-0120-04","10/01/20","2012-03-14","2012-03-14","常规主线","现实主线","曼蒂真身与自扎进化药、暮光蓝鲸归来与绘梨衣祈福",["东京"]],["10-0121-01","10/01/21","2012-03-14","2012-03-14","常规主线","现实主线","一分半绝境、圣枪审判与叶列娜附身神霄破局",["东京"]],["10-0121-02","10/01/21","2012-03-14","2012-03-14","常规主线","现实主线","四万米高空坠落与龙王狩可控推进",["东京"]],["10-0121-03","10/01/21","2012-03-14","2012-03-14","常规主线","现实主线","常态半融合、诺顿顶号与恒星态秒杀耶梦加得",["东京"]],["10-0121-04","10/01/21","2012-03-14","2012-03-14","常规主线","现实主线","恒星态自省、力竭倒地与“次数耗尽”警示",["东京"]],["10-0121-05","10/01/21","2012-03-14","2012-03-14","常规主线","现实主线","往日流星雨、王权改新与君焰熔岩流换命",["东京"]],["10-0122-01","10/01/22","2012-03-14","2012-03-14","常规主线","现实主线","瞬感反射、君焰伴生风王之瞳救人与三线大捷",["东京"]],["10-0122-02","10/01/22","2012-03-14","2012-03-14","常规主线","现实主线","契约自省、极乐水投毒与直升机汇合",["东京"]],["10-0122-03","10/01/22","2012-03-15","2012-03-15","常规主线","现实主线","东京暴乱、神道《白帝本生》与神葬所秘史",["东京"]],["10-0122-04","10/01/22","2012-03-15","2012-03-15","常规主线","现实主线","那落迦死侍水族馆、橘政宗怀剑谢罪与胎血真相",["东京"]],["10-0122-05","10/01/22","2012-03-15","2012-03-15","常规主线","现实主线","记忆宫殿俄语女孩、叶列娜暴打与太古王座启示",["东京"]],["10-0123-01","10/01/23","2012-03-15","2012-03-15","常规主线","现实主线","昭和第三医院苏醒、失血统危局与镜像白帝城诺顿再授课",["东京"]],["10-0123-02","10/01/23","2012-03-15","2012-03-15","常规主线","现实主线","ICU“谢谢”与白王之茧战后会议（N2计划解码）",["东京"]],["10-0123-03","10/01/23","2012-03-15","2012-03-15","常规主线","现实主线","ξ层“洁净之血”洗血、抽骨吸髓与白王曝光海啸",["东京"]],["10-0123-04","10/01/23","2012-03-15","2012-03-15","常规主线","现实主线","卡塞尔树屋会议、太古权现·神谕与昂热亲征",["东京"]],["10-0123-05","10/01/23","2012-03-16","2012-03-16","常规主线","现实主线","帕劳UII小队与程霜繁“天数”过载血海预言",["东京"]],["11-0101-01","11/01/01","2009-02-04","2009-02-04","常规主线","现实主线","白王征兵令与狮心会代理会长",["东京"]],["11-0101-02","11/01/01","2009-02-04","2009-02-04","常规主线","现实主线","岩流研究所考察与迪利亚斯特号",["东京"]],["11-0101-03","11/01/01","2009-02-04","2009-02-04","常规主线","现实主线","极渊疑云与下潜二人组定案",["东京"]],["11-0101-04","11/01/01","2009-02-04","2009-02-04","常规主线","现实主线","九道福音改造与“龙王狩·破釜”",["东京"]],["11-0101-05","11/01/01","2009-02-04","2009-02-04","常规主线","现实主线","源稚生绝路与“谈判专家”登场",["东京"]],["11-0102-01","11/01/02","2009-02-04","2009-02-04","常规主线","现实主线","双簧挟持、野田组惨案与“炎拳”爆发",["东京"]],["11-0102-02","11/01/02","2009-02-04","2009-02-04","常规主线","现实主线","小山隆造论文、言灵·隐神与“嘎巴”暴毙",["东京"]],["11-0102-03","11/01/02","2009-02-04","2009-02-04","常规主线","现实主线","“新生非进化”研判与警长“征用”和牛",["东京"]],["11-0102-04","11/01/02","2009-02-04","2009-02-04","常规主线","现实主线","耶梦加得揭晓北冰洋孵化场与“审判日演习”",["东京"]],["11-0102-05","11/01/02","2009-02-04","2009-02-04","常规主线","现实主线","辉夜姬疑云与“月”降临东京",["东京"]],["11-0102-06","11/01/02","2009-02-04","2009-02-04","常规主线","现实主线","司马获月摊牌与路明非的修罗场危机感",["东京"]],["11-0103-01","11/01/03","2009-02-04","2009-02-04","常规主线","现实主线","“红色沙漠”密语与五十五倍时间零",["东京"]],["11-0103-02","11/01/03","2009-02-04","2009-02-04","常规主线","现实主线","寄生脑膜无头再生与白王“神谕”警告",["东京"]],["11-0103-03","11/01/03","2009-02-04","2009-02-04","常规主线","现实主线","继任仪式吐黑血与林年“兜底”之约",["东京"]],["11-0103-04","11/01/03","2009-02-04","2009-02-04","常规主线","现实主线","卡塞尔分兵驰援与奇兰言灵“先知”",["东京"]],["11-0103-05","11/01/03","2009-02-04","2009-02-04","常规主线","现实主线","六门近防炮、大图书馆与坐标全面曝光",["东京"]],["11-0104-01","11/01/04","2009-02-04","2009-02-04","常规主线","现实主线","“第三个心跳”与三面间谍曼蒂",["东京"]],["11-0104-02","11/01/04","2009-02-04","2009-02-04","常规主线","现实主线","假源稚生通讯与浮生坐标抹除",["东京"]],["11-0104-03","11/01/04","2009-02-04","2009-02-04","常规主线","现实主线","巨塔、鬼齿龙蝰与八千六百米寻茧",["东京"]],["11-0104-04","11/01/04","2009-02-04","2009-02-04","常规主线","现实主线","幕后女人降临、王将核爆杀局与海洋与水之王",["东京"]],["11-0104-05","11/01/04","2009-02-04","2009-02-04","常规主线","现实主线","北美家族联盟“雷殛·帝刹”与司马获月现身",["东京"]],["11-0105-01","11/01/05","2009-02-04","2009-02-04","常规主线","现实主线","教团、酒德麻衣、肯德基与所罗门龙骑士",["东京"]],["11-0105-02","11/01/05","2009-02-04","2009-02-04","常规主线","现实主线","辉夜姬背叛、天降平台与言灵·阿耆尼硬撼审判",["东京"]],["11-0105-03","11/01/05","2009-02-04","2009-02-04","常规主线","现实主线","鬼齿龙蝰、奇点新权能、涡爆与“祭祀场”真相",["东京"]],["11-0105-04","11/01/05","2009-02-04","2009-02-04","常规主线","现实主线","亘古龙城、太古权现·亚伊尔与禁忌圣化仪式",["东京"]],["11-0106-01","11/01/06","2009-02-04","2009-02-04","常规主线","现实主线","四重旧忆与“黄金瞳包工头”对峙",["东京"]],["11-0106-02","11/01/06","2009-02-04","2009-02-04","常规主线","现实主线","核反应堆投掷与深海博弈",["东京"]],["11-0106-03","11/01/06","2009-02-04","2009-02-04","常规主线","现实主线","作弊对作弊、烛龙起唱与血统无关论",["东京"]],["11-0106-04","11/01/06","2009-02-04","2009-02-04","常规主线","现实主线","放风筝、熔炉之心与烛龙二阶段",["东京"]],["11-0106-05","11/01/06","2009-02-04","2009-02-04","常规主线","现实主线","太阳时钟与穿胸回马拳",["东京"]],["11-0107-01","11/01/07","2009-02-04","2009-02-04","常规主线","现实主线","穿胸反杀、不灭圣火与浮生断联",["东京"]],["11-0107-02","11/01/07","2009-02-04","2009-02-04","常规主线","现实主线","元素失衡、三度暴血八岐与菊一文字则宗",["东京"]],["11-0107-03","11/01/07","2009-02-04","2009-02-04","常规主线","现实主线","爆震矢量喷口、落花有意与斧王互砍",["东京"]],["11-0107-04","11/01/07","2009-02-04","2009-02-04","常规主线","现实主线","鬼齿龙蝰袭船、楚子航救场与正义三打一",["东京"]],["11-0107-05","11/01/07","2009-02-04","2009-02-04","常规主线","现实主线","河图·执枢对撞烛龙·尧与终局撤销",["东京"]],["11-0108-01","11/01/08","2009-02-04","2009-02-04","常规主线","现实主线","兑子收官、穿颅三心与破冰鲸跃",["东京"]],["11-0108-02","11/01/08","2009-02-04","2009-02-04","常规主线","现实主线","昂热夜访上杉越、《皇纪闻》秘辛与定时炸弹",["东京"]],["11-0108-03","11/01/08","2009-02-04","2009-02-04","常规主线","现实主线","涡流坚城破防、八岐极意与“蛇蜕”真相",["东京"]],["11-0108-04","11/01/08","2009-02-04","2009-02-04","常规主线","现实主线","百万海兽黑潮、九婴破灭、素振断尾与海冢鲸歌",["东京"]],["11-0109-01","11/01/09","2009-02-04","2009-02-04","常规主线","现实主线","归墟前兆、钻腹破心与最终鲸跃",["东京"]],["11-0109-02","11/01/09","2009-02-04","2009-02-04","常规主线","现实主线","尸守潮涌、源稚生暴露与言灵·终末地",["东京"]],["11-0109-03","11/01/09","2009-02-04","2009-02-04","常规主线","现实主线","鲸落终寂、扯断锁链与亚伊尔神战",["东京"]],["11-0109-04","11/01/09","2009-02-04","2009-02-04","常规主线","现实主线","东京事变编年史与猛鬼众宣言",["东京"]],["11-0109-05","11/01/09","2009-02-04","2009-02-04","常规主线","现实主线","土屋凑斗逃生与有线广播传闻",["东京"]],["11-0110-01","11/01/10","2009-02-04","2009-02-04","常规主线","现实主线","落难情侣、香川寻衅与林年苏醒",["东京"]],["11-0110-02","11/01/10","2009-02-04","2009-02-04","常规主线","现实主线","极乐水瘟疫真相、两个月流亡与“螃蟹”之泪",["东京"]],["11-0110-03","11/01/10","2009-02-04","2009-02-04","常规主线","现实主线","混血君王威仪与死侍叩拜",["东京"]],["11-0110-04","11/01/10","2009-02-04","2009-02-04","常规主线","现实主线","皇帝咏唱、非标准型言灵“不动尊”与香川逼近",["东京"]],["11-0111-01","11/01/11","2009-02-04","2009-02-04","常规主线","现实主线","香川追踪与林年掷匕钉杀龙介",["东京"]],["11-0111-02","11/01/11","2009-02-04","2009-02-04","常规主线","现实主线","衣冠冢、黄金瞳立威与三楼邀约",["东京"]],["11-0111-03","11/01/11","2009-02-04","2009-02-04","常规主线","现实主线","识破和田组长、反拔刀鞘制A级与死侍朝拜",["东京"]],["11-0111-04","11/01/11","2012-03-18","2012-03-18","常规主线","现实主线","辉夜姬群发黑料与本家解体",["东京"]],["11-0112-01","11/01/12","2009-02-04","2009-02-04","常规主线","现实主线","尸山刀剑冢、观测者与牙狩坏登山",["东京"]],["11-0112-02","11/01/12","2009-02-04","2009-02-04","常规主线","现实主线","洞穿“虚量都神”与凌迟斩杀牙狩坏",["东京"]],["11-0112-03","11/01/12","2009-02-04","2009-02-04","常规主线","现实主线","李秋罗送行、圣意躁动与故人问答",["东京"]],["11-0112-04","11/01/12","2009-02-04","2009-02-04","常规主线","现实主线","目押破五十五倍玉漏、“流云渡厄”对“神霄·沦精魄”",["东京"]],["11-0112-05","11/01/12","2009-02-04","2009-02-04","常规主线","现实主线","留命撑篷、雷焚尸山与无法拒绝的理由",["东京"]],["11-0113-01","11/01/13","2009-02-04","2009-02-04","常规主线","现实主线","“前注意预警系统”P值与力量流动感知",["东京"]],["11-0113-02","11/01/13","2009-02-04","2009-02-04","常规主线","现实主线","天然气爆燃反制与全球生化威慑",["东京"]],["11-0113-03","11/01/13","2009-02-04","2009-02-04","常规主线","现实主线","四大物资箱与阶梯药剂鲶鱼效应",["东京"]],["11-0113-04","11/01/13","2009-02-04","2009-02-04","常规主线","现实主线","苏晓樯借诺玛骇入传十一条生存密令",["东京"]],["12-0101-01","12/01/01","2012-05-22","2012-05-22","常规主线","现实主线","赤备清场与单车追击",["东京"]],["12-0101-02","12/01/01","2009-02-04","2009-02-04","常规主线","现实主线","地牢缝伤与秘党围剿内幕",["东京"]],["12-0101-03","12/01/01","2009-02-04","2009-02-04","常规主线","现实主线","竞马场死亡直播与青铜御座破局",["东京"]],["12-0101-04","12/01/01","2009-02-04","2009-02-04","常规主线","现实主线","金钛破甲弹与智杀“冬”系狙击手",["东京"]],["12-0101-05","12/01/01","2009-02-04","2009-02-04","常规主线","现实主线","死侍行军、动能吸收与重逢维乐娃",["东京"]],["12-0102-01","12/01/02","2012-05-22","2012-05-22","常规主线","现实主线","死侍肉球破阵与“借过一下”斩柳泽",["东京"]],["12-0102-02","12/01/02","2009-02-04","2009-02-04","常规主线","现实主线","竞马场会师、围城算账与三国割据",["东京"]],["12-0102-03","12/01/02","2012-05-23","2012-05-23","常规主线","现实主线","洗劫军火库、穿越涩谷与死侍孵化巢",["东京"]],["12-0102-04","12/01/02","2012-05-24","2012-05-24","常规主线","现实主线","出井歌舞伎町、跨时空《新宝岛》与牛郎三巨头",["东京"]],["12-0102-05","12/01/02","2009-02-04","2009-02-04","常规主线","现实主线","识破“月蚀”盗艺、减压深意与高天原门前认怂",["东京"]],["12-0103-01","12/01/03","2012-05-24","2012-05-24","常规主线","现实主线","围城通胀疑云与“大义”应聘牛郎",["东京"]],["12-0103-02","12/01/03","2009-02-04","2009-02-04","常规主线","现实主线","神代隼识才、四层“大海”与“Sakura前辈”",["东京"]],["12-0103-03","12/01/03","2012-05-25","2012-05-25","常规主线","现实主线","地下室急报与“落水救谁”终极面试",["东京"]],["12-0103-04","12/01/03","2009-02-04","2009-02-04","常规主线","现实主线","暗室保姆交锋、物资真相与赐名“Lyann”",["东京"]],["12-0103-05","12/01/03","2012-05-25","2012-05-25","常规主线","现实主线","【小桜的间】密会与v2.31店规陷阱",["东京"]],["12-0104-01","12/01/04","2012-05-26","2012-05-26","常规主线","现实主线","“实力派”特训、《海屿你》试唱与外围传信",["东京"]],["12-0104-02","12/01/04","2009-02-04","2009-02-04","常规主线","现实主线","山梨高速谈判、12人名单与帕西·加图索入局",["东京"]],["12-0104-03","12/01/04","2012-05-27","2012-05-27","常规主线","现实主线","赤坂离宫四区结盟与新宿“无敌”",["东京"]],["12-0104-04","12/01/04","2012-05-27","2012-05-27","常规主线","现实主线","双雌探报中野文京、特训与薪酬红线",["东京"]],["12-0104-05","12/01/04","2012-05-27","2012-05-27","常规主线","现实主线","记忆宫殿“玛特维娅”、金瞳复燃与开门营业",["东京"]],["12-0105-01","12/01/05","2012-05-28","2012-05-28","常规主线","现实主线","首日雪藏、苏恩曦“极品公主”陷阱与八瓶香槟显“冶胃”",["东京"]],["12-0105-02","12/01/05","2009-02-04","2009-02-04","常规主线","现实主线","夺刃露“时间零”、濑户虎姬纠缠与“一根手指”初苏",["东京"]],["12-0105-03","12/01/05","2012-05-28","2012-05-28","常规主线","现实主线","四楼谈玄与“代理人战争”逼宫",["东京"]],["12-0105-04","12/01/05","2012-05-29","2012-05-29","常规主线","现实主线","街头七步接金钛弹、炸膛绝杀与纯数值真相",["东京"]],["12-0105-05","12/01/05","2012-05-29","2012-05-29","常规主线","现实主线","亮瞳摊牌、风间“塌房”与高天原最强宣言",["东京"]],["12-0106-01","12/01/06","2012-06-01","2012-06-01","常规主线","现实主线","首单纪录与冶胃衰退",["东京"]],["12-0106-02","12/01/06","2012-06-01","2012-06-01","常规主线","现实主线","记忆神殿裂穹与“姐姐”玛特维娅",["东京"]],["12-0106-03","12/01/06","2012-06-02","2012-06-02","常规主线","现实主线","十二作福音摊牌与“合格受术者”",["东京"]],["12-0106-04","12/01/06","2012-06-02","2012-06-02","常规主线","现实主线","人皮书“三番御定”与加权积分制",["东京"]],["12-0106-05","12/01/06","2012-06-02","2012-06-02","常规主线","现实主线","暗巷密谈、白王隐忧与血红传单",["东京"]],["12-0106-06","12/01/06","2012-06-02","2012-06-02","常规主线","现实主线","文京区“音无神”与疑似绘梨衣线索",["东京"]],["12-0107-01","12/01/07","2012-06-02","2012-06-02","常规主线","现实主线","新宿道场陪练与“高速思考”",["东京"]],["12-0107-02","12/01/07","2012-06-03","2012-06-03","常规主线","现实主线","卡塞尔观览密钥与辉夜姬暗战",["东京"]],["12-0107-03","12/01/07","2012-06-03","2012-06-03","常规主线","现实主线","西西里庄园与“天谴·第七灾”",["东京"]],["12-0107-04","12/01/07","2012-06-04","2012-06-04","常规主线","现实主线","高天原香槟出征与安田讲堂朝暮之起",["东京"]],["12-0107-05","12/01/07","2012-06-04","2012-06-04","常规主线","现实主线","狭路遇樱井明与四区群魔登场",["东京"]],["12-0107-06","12/01/07","2012-06-04","2012-06-04","常规主线","现实主线","三评委、王将莅临与校园跳楼映象",["东京"]],["12-0108-01","12/01/08","2009-02-04","2009-02-04","常规主线","现实主线","苏醒空教室、认知混淆与化名“田所浩二”",["东京"]],["12-0108-02","12/01/08","2009-02-04","2009-02-04","常规主线","现实主线","野兽先辈爆笑、座头鲸捏扁PAD与时间跳跃",["东京"]],["12-0108-03","12/01/08","2009-02-04","2009-02-04","常规主线","现实主线","私立上清川高等学校与跳楼霸凌旧案",["东京"]],["12-0108-04","12/01/08","2009-02-04","2009-02-04","常规主线","现实主线","全校傀儡定格与体育馆三方夜谈",["东京"]],["12-0108-05","12/01/08","2009-02-04","2009-02-04","常规主线","现实主线","五大诡谈、无人生还假说与女厕爆破",["东京"]],["12-0108-06","12/01/08","2009-02-04","2009-02-04","常规主线","现实主线","直播蒙太奇之谜与弗罗斯特彻底破防",["东京"]],["12-0109-01","12/01/09","2009-02-04","2009-02-04","常规主线","现实主线","女厕侧写、二度暴血斩杀与神崎枫凭依",["东京"]],["12-0109-02","12/01/09","2009-02-04","2009-02-04","常规主线","现实主线","套问“久我深月”与体育馆公开情报",["东京"]],["12-0109-03","12/01/09","2009-02-04","2009-02-04","常规主线","现实主线","座头鲸硬接铦谷牙、重逢大久保良一与三角定位",["东京"]],["12-0109-04","12/01/09","2009-02-04","2009-02-04","常规主线","现实主线","大雨天台战“阴流”女鬼与恺撒“倒地”",["东京"]],["12-0109-05","12/01/09","2009-02-04","2009-02-04","常规主线","现实主线","“王权”黑影斩佐久间与四人组揭晓",["东京"]],["12-0109-06","12/01/09","2009-02-04","2009-02-04","常规主线","现实主线","帕西冒名“但丁”现身与古井枪鸣",["东京"]],["12-0110-01","12/01/10","2009-02-04","2009-02-04","常规主线","现实主线","月岛美咲拦路屠傀儡与恺撒“死人复生”",["东京"]],["12-0110-02","12/01/10","2009-02-04","2009-02-04","常规主线","现实主线","秘党动态暗码、斩鬼人与体育馆博弈",["东京"]],["12-0110-03","12/01/10","2009-02-04","2009-02-04","常规主线","现实主线","真假引爆、血腥底细与“源”擒获久我深月",["东京"]],["12-0110-04","12/01/10","2009-02-04","2009-02-04","常规主线","现实主线","群体梦境真相与帕西带话",["东京"]],["12-0110-05","12/01/10","2012-06-04","2012-06-04","常规主线","现实主线","血海试炼室、首番夺冠与提前突袭决议",["东京"]],["12-0110-06","12/01/10","2012-06-04","2012-06-04","常规主线","现实主线","凯旋新宿、负二层秘道与第二番布阵",["东京"]],["12-0111-01","12/01/11","2012-06-07","2012-06-07","常规主线","现实主线","费尔蒙纵欲夜宴与红裤卧底小林健一",["东京"]],["12-0111-02","12/01/11","2012-06-07","2012-06-07","常规主线","现实主线","0号房间专线来电与港区炼狱众生相",["东京"]],["12-0111-03","12/01/11","2012-06-07","2012-06-07","常规主线","现实主线","新宿罗森偶遇、后藤凉工作与白发女孩",["东京"]],["12-0111-04","12/01/11","2012-06-07","2012-06-07","常规主线","现实主线","高天原定计、驻留程序U盘与技术言灵",["东京"]],["12-0111-05","12/01/11","2012-06-07","2012-06-07","常规主线","现实主线","出租屋白鳞惊魂与熔岩红瞳篡改记忆",["东京"]],["12-0111-06","12/01/11","2012-06-07","2012-06-07","常规主线","现实主线","Blue Lips血海、恶鬼十一次进化与孤独冰原",["东京"]],["12-0112-01","12/01/12","2012-06-08","2012-06-08","常规主线","现实主线","不限人数新规与“硬汉挑战”一拳飞店长",["东京"]],["12-0112-02","12/01/12","2012-06-08","2012-06-08","常规主线","现实主线","港区招兵买马与圣殿会女骑士契约",["东京"]],["12-0112-03","12/01/12","2012-06-11","2012-06-11","常规主线","现实主线","步行赴关、“一骑讨”新规与公卿面具",["东京"]],["12-0112-04","12/01/12","2012-06-11","2012-06-11","常规主线","现实主线","辉夜姬直播、三大裁判与白衣浪客lyaan",["东京"]],["12-0112-05","12/01/12","2012-06-11","2012-06-11","常规主线","现实主线","空手接狙击与单拳断桥、举桥拍蚊",["东京"]],["12-0113-01","12/01/13","2009-02-04","2009-02-04","常规主线","现实主线","断桥屠暴徒、拔楼砸阵与“田中脊髓剑”",["东京"]],["12-0113-02","12/01/13","2009-02-04","2009-02-04","常规主线","现实主线","硬扛炮火、踢翻主坦与台场放兵",["东京"]],["12-0113-03","12/01/13","2009-02-04","2009-02-04","常规主线","现实主线","旧怨重提、八岐归来与十公里投枪猎龙",["东京"]],["12-0113-04","12/01/13","2009-02-04","2009-02-04","常规主线","现实主线","维乐娃毒杀、破空间膜与曼蒂警示",["东京"]],["12-0113-05","12/01/13","2009-02-04","2009-02-04","常规主线","现实主线","双零分黑哨、满分哲思与咳血少主",["东京"]],["12-0114-01","12/01/14","2009-02-04","2009-02-04","常规主线","现实主线","造神“怜爱之夜”、源稚生现身与“十二道门”情报",["东京"]],["12-0114-02","12/01/14","2009-02-04","2009-02-04","常规主线","现实主线","象龟“乔栀”花名与模仿秀脱身",["东京"]],["12-0114-03","12/01/14","2009-02-04","2009-02-04","常规主线","现实主线","古旧下水道、船坞冷冻舱与“剧本”迷思",["东京"]],["12-0114-04","12/01/14","2009-02-04","2009-02-04","常规主线","现实主线","橘政宗孤注一掷、龙马殉道与楚子航天火驰援",["东京"]],["12-0115-01","12/01/15","2009-02-04","2009-02-04","常规主线","现实主线","熔柱贯楼、耶梦加得现身与“君焰·青花”初展",["东京"]],["12-0115-02","12/01/15","2009-02-04","2009-02-04","常规主线","现实主线","四度暴血、恶鬼断首逃生与三路援兵齐至",["东京"]],["12-0115-03","12/01/15","2009-02-04","2009-02-04","常规主线","现实主线","三文鱼乌龙揭秘与昂热裂痕折刀迎恶鬼",["东京"]],["12-0115-04","12/01/15","2009-02-04","2009-02-04","常规主线","现实主线","时间零屠廊、“电子幽灵”与辉夜姬自我意识",["东京"]],["12-0115-05","12/01/15","2009-02-04","2009-02-04","常规主线","现实主线","EVA携700%算力降临、白王定位90%与大楼倾斜",["东京"]],["12-0116-01","12/01/16","2009-02-04","2009-02-04","常规主线","现实主线","七人围战与犬山贺断臂",["东京"]],["12-0116-02","12/01/16","2009-02-04","2009-02-04","常规主线","现实主线","言灵·终末地与源稚生解法",["东京"]],["12-0116-03","12/01/16","2009-02-04","2009-02-04","常规主线","现实主线","精神融合后手与君焰·青花焚鬼",["东京"]],["12-0116-04","12/01/16","2009-02-04","2009-02-04","常规主线","现实主线","狙击暗杀、II小队入场与程霜繁警告",["东京"]],["12-0116-05","12/01/16","2009-02-04","2009-02-04","常规主线","现实主线","圣婴之血空袭、Anna劫持与辉夜姬毁灭",["东京"]],["12-0116-06","12/01/16","2009-02-04","2009-02-04","常规主线","现实主线","空中再会、一脚塌楼与“人造之神”",["东京"]],["12-0117-01","12/01/17","2009-02-04","2009-02-04","常规主线","现实主线","大军压境、伤员抵店与全城搜白",["东京"]],["12-0117-02","12/01/17","2009-02-04","2009-02-04","常规主线","现实主线","四大领袖逼宫与卡塞尔精锐空降",["东京"]],["12-0117-03","12/01/17","2009-02-04","2009-02-04","常规主线","现实主线","凑斗隐遁、王从天降与先杀一条街",["东京"]],["12-0117-04","12/01/17","2009-02-04","2009-02-04","常规主线","现实主线","提丰失控、剜心樱井小暮与三日之约",["东京"]],["12-0117-05","12/01/17","2009-02-04","2009-02-04","常规主线","现实主线","高天原总动员、谢幕仪式与量子起落潮",["东京"]],["12-0118-01","12/01/18","2012-06-15","2012-06-15","常规主线","现实主线","医护室探伤、犬山贺请罪与苏晓樯点将",["东京"]],["12-0118-02","12/01/18","2012-06-15","2012-06-15","常规主线","现实主线","雨渐歇、耗材论与门前两位访客",["东京"]],["12-0118-03","12/01/18","2012-06-15","2012-06-15","常规主线","现实主线","VIC包厢、月与大图书馆交易",["东京"]],["12-0118-04","12/01/18","2012-06-15","2012-06-15","常规主线","现实主线","白帝城讨租、老唐打星际与“火星”爆料",["东京"]],["12-0118-05","12/01/18","2012-06-15","2012-06-15","常规主线","现实主线","撒哈拉之眼、火星生存与白王阴影",["东京"]],["12-0118-06","12/01/18","2012-06-15","2012-06-15","常规主线","现实主线","三楼套房、全视之眼与Hamal降临",["东京"]],["12-0119-01","12/01/19","2012-06-15","2012-06-15","常规主线","现实主线","牛郎五人组、吧台断片协约与黑闪同好",["东京"]],["12-0119-02","12/01/19","2012-06-15","2012-06-15","常规主线","现实主线","病房问策、中控复联与弗拉梅尔惊醒",["东京"]],["12-0119-03","12/01/19","2012-06-15","2012-06-15","常规主线","现实主线","蔫土豆祷言、白帝城钥匙与撒哈拉之眼",["东京"]],["12-0119-04","12/01/19","2012-06-15","2012-06-15","常规主线","现实主线","静音联机、脚踝白鳞与“连吃带拿”水蛭局",["东京"]],["12-0119-05","12/01/19","2012-06-15","2012-06-15","常规主线","现实主线","神霄雷击、四谷见附尴尬三角与高天原群像",["东京"]],["12-0119-06","12/01/19","2012-06-15","2012-06-15","常规主线","现实主线","滋生的黑暗、套房换心检查与司马栩栩敲门",["东京"]]],"stages":{"0/01/01":["哀悼之翼","交易"],"0/01/02":["哀悼之翼","实验（一）"],"0/01/03":["哀悼之翼","实验（二）"],"0/01/04":["哀悼之翼","战斗"],"0/01/05":["哀悼之翼","逃亡"],"0/01/06":["哀悼之翼","血战"],"0/01/07":["哀悼之翼","银翼"],"0/01/08":["哀悼之翼","勇气"],"0/01/09":["哀悼之翼","对决"],"0/02/01":["冰海王座","楔子"],"0/02/02":["冰海王座","钦差大臣"],"0/02/03":["冰海王座","末代皇孙"],"0/02/04":["冰海王座","零号"],"0/02/05":["冰海王座","誓言"],"0/02/06":["冰海王座","燃烧的圣诞夜"],"0/02/07":["冰海王座","王的裁决"],"0/02/08":["冰海王座","新约"],"1/01/01":["卷1·卡塞尔之门","剑道与立春招生"],"1/01/02":["卷1·卡塞尔之门","入学抉择与卡塞尔之门"],"1/01/03":["卷1·卡塞尔之门","异国专列与三个箱子"],"1/01/04":["卷1·卡塞尔之门","体测纪录与3E灵视"],"1/01/05":["卷1·卡塞尔之门","档案失踪与安铂馆宴会"],"1/01/06":["卷1·卡塞尔之门","宫本一心与十番打"],"1/01/07":["卷1·卡塞尔之门","居合对决与演习课"],"1/01/08":["卷1·卡塞尔之门","战争实践课与医院卧底"],"1/01/09":["卷1·卡塞尔之门","血脸杀手与海伦娜真相"],"1/01/10":["卷1·卡塞尔之门","刹那初现与ACE下午茶"],"2/01/01":["卷2·东行磨刀","东行启程与暴血理论"],"2/01/02":["卷2·东行磨刀","新宿车队与三人小队"],"2/01/03":["卷2·东行磨刀","四谷之澜与青坊组逼供"],"2/01/04":["卷2·东行磨刀","歌舞伎町与富士赛道"],"2/01/05":["卷2·东行磨刀","极乐馆对峙与狸猫换太子"],"2/01/06":["卷2·东行磨刀","大阪赌场与王将初现"],"2/01/07":["卷2·东行磨刀","笼中鸟、御令与诈位落幕"],"2/01/08":["卷2·东行磨刀","软禁悬红与金字塔狙击"],"2/01/09":["卷2·东行磨刀","paco、绘梨衣与铃木袭击"],"2/01/10":["卷2·东行磨刀","潜入源氏重工与噬罪者"],"2/01/11":["卷2·东行磨刀","酒德麻衣与疾风三月斩"],"2/01/12":["卷2·东行磨刀","高一班旧地与时间零复合领域"],"2/01/13":["卷2·东行磨刀","曼蒂与审判寿喜烧协议"],"2/01/14":["卷2·东行磨刀","返校扛把子与瓦特阿尔海姆"],"2/01/15":["卷2·东行磨刀","铁人四项与暴风雨夜苏醒"],"3/01/01":["卷3·雨落狂流与流金之夜","雨落狂流之暗与楚子航"],"3/01/02":["卷3·雨落狂流与流金之夜","归乡抢车与000号高架路觐见"],"3/01/03":["卷3·雨落狂流与流金之夜","福园酒楼聚餐与楚天骄往事"],"3/01/04":["卷3·雨落狂流与流金之夜","滨海追查与必然巧合"],"3/01/05":["卷3·雨落狂流与流金之夜","王牌狗仔、邵公子与品酒会"],"3/01/06":["卷3·雨落狂流与流金之夜","绑架师姐与时间零旧案"],"3/01/07":["卷3·雨落狂流与流金之夜","安全屋与命运的守望者"],"3/01/08":["卷3·雨落狂流与流金之夜","流金之夜与菊一文字则宗"],"3/01/09":["卷3·雨落狂流与流金之夜","水蛭、欧米茄小队与御令揭幕"],"3/01/10":["卷3·雨落狂流与流金之夜","逆君之臣、老板与校董会起航"],"3/01/11":["卷3·雨落狂流与流金之夜","学院战场狙击与牙小队三方会谈"],"3/01/12":["卷3·雨落狂流与流金之夜","屠龙战役、狮心会与灵视"],"3/01/13":["卷3·雨落狂流与流金之夜","叶列娜往事、末代公主与混血君主"],"4/01/01":["卷4·卡梅尔小镇与永固化风暴","继任仪式、生日与惊悚事发"],"4/01/02":["卷4·卡梅尔小镇与永固化风暴","卡梅尔小镇转校生与审讯室"],"4/01/03":["卷4·卡梅尔小镇与永固化风暴","密谈歧路与言灵蛇"],"4/01/04":["卷4·卡梅尔小镇与永固化风暴","林年与林弦的凶杀游戏"],"4/01/05":["卷4·卡梅尔小镇与永固化风暴","暴雨神道与1984复生之赌"],"4/01/06":["卷4·卡梅尔小镇与永固化风暴","最后一战、效忠与皇帝迷宫"],"4/01/07":["卷4·卡梅尔小镇与永固化风暴","终身监禁、四个月回廊与高危言灵"],"4/01/08":["卷4·卡梅尔小镇与永固化风暴","洛朗家族指控与危险血统觐见"],"4/01/09":["卷4·卡梅尔小镇与永固化风暴","复苏征兆、禁闭室暴动与出逃"],"4/01/10":["卷4·卡梅尔小镇与永固化风暴","博物馆圣婴与布鲁克林地下赛车"],"4/01/11":["卷4·卡梅尔小镇与永固化风暴","布鲁克林潮热、凤头百灵与全城封锁"],"4/01/12":["卷4·卡梅尔小镇与永固化风暴","交接接机与向冷酷兄长背叛"],"4/01/13":["卷4·卡梅尔小镇与永固化风暴","卡通城追击与正义刀术决战"],"4/01/14":["卷4·卡梅尔小镇与永固化风暴","白石隆浩大逃亡与龙马熏之皇"],"4/01/15":["卷4·卡梅尔小镇与永固化风暴","将棋祝酒与潜水集体灵视"],"5/01/01":["卷5·弃族之瞳与明珠塔","路明非高中与志愿面包梦蝶"],"5/01/02":["卷5·弃族之瞳与明珠塔","Scanner Sweep觉醒与编外小组"],"5/01/03":["卷5·弃族之瞳与明珠塔","面包重水、塔班雇主与心理辅导"],"5/01/04":["卷5·弃族之瞳与明珠塔","窃听器做局与明珠塔异变"],"5/01/05":["卷5·弃族之瞳与明珠塔","死侍军团、Ⅲ型产品与肉搏乱战"],"5/01/06":["卷5·弃族之瞳与明珠塔","魔鬼天使、皇帝庇护与禁忌之匙"],"5/01/07":["卷5·弃族之瞳与明珠塔","特别汇报复盘与维乐娃面试"],"5/01/08":["卷5·弃族之瞳与明珠塔","考官交锋、别墅训练与退路"],"5/01/09":["卷5·弃族之瞳与明珠塔","远梦赴美与伊利诺伊入学辅导"],"5/01/10":["卷5·弃族之瞳与明珠塔","三人寝室、那一千年完了与抢亲"],"5/01/11":["卷5·弃族之瞳与明珠塔","路明非争夺战、零与老唐EVA"],"5/01/12":["卷5·弃族之瞳与明珠塔","3E考试灵视尼伯龙根与游戏"],"6/01/01":["卷6·青铜城、入侵夜与白帝城","三峡迫降、正统姐妹与历史正文"],"6/01/02":["卷6·青铜城、入侵夜与白帝城","门与钥匙、蛙人袭杀与龙侍斩龙"],"6/01/03":["卷6·青铜城、入侵夜与白帝城","第二次契约、黄铜球与底线终局"],"6/01/04":["卷6·青铜城、入侵夜与白帝城","李获月现身与十年旧事（上中下尾）"],"6/01/05":["卷6·青铜城、入侵夜与白帝城","永生之茧、灵魂探戈与入侵前夜"],"6/01/06":["卷6·青铜城、入侵夜与白帝城","安铂馆停电、阳雷磁化与楚子航君焰"],"6/01/07":["卷6·青铜城、入侵夜与白帝城","控制室之变、林弦蜕变与蝴蝶起源"],"6/01/08":["卷6·青铜城、入侵夜与白帝城","花开觐见、康斯坦丁与龙王狙击战"],"6/01/09":["卷6·青铜城、入侵夜与白帝城","第二套屠龙计划、契约交换与登基黄昏"],"6/01/10":["卷6·青铜城、入侵夜与白帝城","战后传唤、青铜计划与最强组合"],"6/01/11":["卷6·青铜城、入侵夜与白帝城","罗纳德·唐、剑仙与夔门飓风汇合"],"6/01/12":["卷6·青铜城、入侵夜与白帝城","诡异启程、魂灵与白帝城下潜试炼"],"6/01/13":["卷6·青铜城、入侵夜与白帝城","罪与罚反叛、龙王酒席与剜心八岐"],"6/01/14":["卷6·青铜城、入侵夜与白帝城","跟进下潜入渊、尸变刽子手与绝境"],"6/01/15":["卷6·青铜城、入侵夜与白帝城","老唐诺顿、龙骨十字与生离死聚"],"6/01/16":["卷6·青铜城、入侵夜与白帝城","Noglues医生、青铜炼狱与BBQ下午茶"],"6/01/17":["卷6·青铜城、入侵夜与白帝城","蝉鸣第六人、公投出局与医生"],"7/01/01":["卷7·芝加哥风云与校长弹劾","衣锦还乡、北旗公馆与文学部"],"7/01/02":["卷7·芝加哥风云与校长弹劾","绕城高速血迹与心理治疗答案"],"7/01/03":["卷7·芝加哥风云与校长弹劾","炎魔刀坦白局与奥丁云流"],"7/01/04":["卷7·芝加哥风云与校长弹劾","神言伏击与炎魔决战"],"7/01/05":["卷7·芝加哥风云与校长弹劾","夏日炎炎、屠夫与同学少年"],"7/01/06":["卷7·芝加哥风云与校长弹劾","新视野构筑与雷蒙德意外"],"7/01/07":["卷7·芝加哥风云与校长弹劾","五觉律禁对决与路专员敌友"],"7/01/08":["卷7·芝加哥风云与校长弹劾","雷暴一刀火葬、土龙与火车南站天堑"],"7/01/09":["卷7·芝加哥风云与校长弹劾","Utero计划、换血疗法与胶片早餐"],"7/01/10":["卷7·芝加哥风云与校长弹劾","基地入侵、骑士林弦屠龙与失控远去"],"7/01/11":["卷7·芝加哥风云与校长弹劾","暴风雪日1991、克格勃与强盗兄妹"],"7/01/12":["卷7·芝加哥风云与校长弹劾","一路向西、王车易位与谈判破裂"],"7/01/13":["卷7·芝加哥风云与校长弹劾","试炼苏醒与神之子实验日记"],"7/01/14":["卷7·芝加哥风云与校长弹劾","十二作福音灵构、相繇与七天之花果"],"7/01/15":["卷7·芝加哥风云与校长弹劾","民风淳朴芝加哥、风王之瞳与夏弥"],"7/01/16":["卷7·芝加哥风云与校长弹劾","程霜繁、沙滩排球与孤儿院风云"],"7/01/17":["卷7·芝加哥风云与校长弹劾","世界树端倪与Anthem号邮轮启航"],"7/01/18":["卷7·芝加哥风云与校长弹劾","筹码漩涡、摩天轮与德州All in"],"7/01/19":["卷7·芝加哥风云与校长弹劾","第五层验牌、冤家牌与集装箱对峙"],"7/01/20":["卷7·芝加哥风云与校长弹劾","身份置换真相与路明非月蚀战邵南音"],"7/01/21":["卷7·芝加哥风云与校长弹劾","林年时间零、UII八人编制与孤儿院往事"],"7/01/22":["卷7·芝加哥风云与校长弹劾","英灵殿校长弹劾、审判列车与水族馆"],"7/01/23":["卷7·芝加哥风云与校长弹劾","渊墟契约、三英战蛇精与阁楼密谈"],"7/01/24":["卷7·芝加哥风云与校长弹劾","调查团、诺顿炼金课与间谍活动"],"7/01/25":["卷7·芝加哥风云与校长弹劾","斗兽场遇袭、斯纳特莫之剑与地铁铃声"],"7/01/26":["卷7·芝加哥风云与校长弹劾","复盘漏洞、红墙倒计时与变革融合"],"7/01/27":["卷7·芝加哥风云与校长弹劾","终焉后的终焉、投影理论与听证前夜"],"7/01/28":["卷7·芝加哥风云与校长弹劾","听证会激辩、皇帝御驾亲征与最后证人"],"7/01/29":["卷7·芝加哥风云与校长弹劾","夜间茶话会、龙吟剑匣与新七宗罪"],"8/01/01":["卷8·北京地铁尼伯龙根与螺旋的血恨","赴京小赌注、空中灾难与灰质物"],"8/01/02":["卷8·北京地铁尼伯龙根与螺旋的血恨","玉漏迫降、不动如山与灵针"],"8/01/03":["卷8·北京地铁尼伯龙根与螺旋的血恨","正统如意宴、说话艺术与地铁线索"],"8/01/04":["卷8·北京地铁尼伯龙根与螺旋的血恨","宣武门地铁猎杀、手链与重逢"],"8/01/05":["卷8·北京地铁尼伯龙根与螺旋的血恨","鉴碧亭药方、蓝色港湾与大杂院画眉"],"8/01/06":["卷8·北京地铁尼伯龙根与螺旋的血恨","蔹蔓宗族、下一代月与挟圣令侯"],"8/01/07":["卷8·北京地铁尼伯龙根与螺旋的血恨","内鬼视频、九重鬼域与苹果园幽灵列车"],"8/01/08":["卷8·北京地铁尼伯龙根与螺旋的血恨","九州七星、如意八卦洪炉与狙杀"],"8/01/09":["卷8·北京地铁尼伯龙根与螺旋的血恨","13号线血之哀与真正阴谋汇合"],"8/01/10":["卷8·北京地铁尼伯龙根与螺旋的血恨","兰斯洛特VS皇帝与死亡讯息"],"8/01/11":["卷8·北京地铁尼伯龙根与螺旋的血恨","分道密话、鬼市情报与超级混血种之匙"],"8/01/12":["卷8·北京地铁尼伯龙根与螺旋的血恨","宿命与牧月（一至终）"],"8/01/13":["卷8·北京地铁尼伯龙根与螺旋的血恨","月黑风高、血天使黑炎十字与惊变之夜"],"8/01/14":["卷8·北京地铁尼伯龙根与螺旋的血恨","李月弦获月与一更至四更天"],"8/01/15":["卷8·北京地铁尼伯龙根与螺旋的血恨","黎明漩涡、背叛幻象与送棺人"],"8/01/16":["卷8·北京地铁尼伯龙根与螺旋的血恨","纸人之谜、人力板车与肉猪林油锅烹"],"8/01/17":["卷8·北京地铁尼伯龙根与螺旋的血恨","寻猎龙雀刀与谁想成为屠龙勇士问答"],"8/01/18":["卷8·北京地铁尼伯龙根与螺旋的血恨","命运纺线、幸运A与前目的地"],"8/01/19":["卷8·北京地铁尼伯龙根与螺旋的血恨","安全屋河图、前任文化与青春恰自来"],"8/01/20":["卷8·北京地铁尼伯龙根与螺旋的血恨","查无此人：没有林年的世界（一至十二）"],"8/01/21":["卷8·北京地铁尼伯龙根与螺旋的血恨","千丝红线、太古权现河图洛书与赵筎笙VS皇帝"],"8/01/22":["卷8·北京地铁尼伯龙根与螺旋的血恨","灵柩九针、夜话虚实与莅位"],"8/01/23":["卷8·北京地铁尼伯龙根与螺旋的血恨","李嘉图、二代恐虐与盗窃权柄囚禁"],"8/01/24":["卷8·北京地铁尼伯龙根与螺旋的血恨","众生视角：楚子航、曼蒂、路明非、绘梨衣与赫尔佐格"],"8/01/25":["卷8·北京地铁尼伯龙根与螺旋的血恨","推测风暴、零与关底BOSS"],"8/01/26":["卷8·北京地铁尼伯龙根与螺旋的血恨","甘露之殇、挑战者路明非、阳雷与青铜黑棺"],"8/01/27":["卷8·北京地铁尼伯龙根与螺旋的血恨","白骨之路与螺旋的血恨（李获月决战司马栩栩）"],"8/01/28":["卷8·北京地铁尼伯龙根与螺旋的血恨","拔除龙心、代理人战争与最后问答道别"],"8/01/29":["卷8·北京地铁尼伯龙根与螺旋的血恨","华灯初上、夏弥现身耶梦加得与终点站"],"8/01/30":["卷8·北京地铁尼伯龙根与螺旋的血恨","Born a stranger、兄弟阋墙与撤销"],"8/01/31":["卷8·北京地铁尼伯龙根与螺旋的血恨","降生魔鬼、倾落皇冠、Checkmate与生路"],"8/01/32":["卷8·北京地铁尼伯龙根与螺旋的血恨","皇帝当面、王权枪响与龙渊钥匙"],"8/01/33":["卷8·北京地铁尼伯龙根与螺旋的血恨","古龙脱离、残月新月与黎明胜利者"],"9/01/01":["卷9·马尔代夫与亚特兰提斯试验岛","丢文件、幼发拉底楼与惊天魔盗团"],"9/01/02":["卷9·马尔代夫与亚特兰提斯试验岛","马尔代夫七天六夜、坦白局与末日预言"],"9/01/03":["卷9·马尔代夫与亚特兰提斯试验岛","维特尔斯巴赫、扫黄插曲与墓志铭"],"9/01/04":["卷9·马尔代夫与亚特兰提斯试验岛","Atlantis、皇帝代价与曼蒂做局"],"9/01/05":["卷9·马尔代夫与亚特兰提斯试验岛","马代分部、登岛古龙与老同事偶遇"],"9/01/06":["卷9·马尔代夫与亚特兰提斯试验岛","奇怪三方会谈、T-800上强度与重赛"],"9/01/07":["卷9·马尔代夫与亚特兰提斯试验岛","绝对爆发力、人工泻湖与刹那芳华"],"9/01/08":["卷9·马尔代夫与亚特兰提斯试验岛","残次品、安娜交易与亚特兰提斯芙洛拉"],"9/01/09":["卷9·马尔代夫与亚特兰提斯试验岛","自由意志、海底拾月与龙血水蛭"],"9/01/10":["卷9·马尔代夫与亚特兰提斯试验岛","连锁反应、蕾娜塔启航与沉没货船"],"9/01/11":["卷9·马尔代夫与亚特兰提斯试验岛","应许之地、夺船暴风雨与登岛"],"9/01/12":["卷9·马尔代夫与亚特兰提斯试验岛","侏罗纪黄金海岸、永恒之王与海上芭蕾"],"9/01/13":["卷9·马尔代夫与亚特兰提斯试验岛","多方登陆实验岛与太古权现初揭"],"9/01/14":["卷9·马尔代夫与亚特兰提斯试验岛","骇龙鲸、神霄发波与居家形态山脉"],"9/01/15":["卷9·马尔代夫与亚特兰提斯试验岛","骸骨之路阶下囚、血祭驮天与神选之族"],"9/01/16":["卷9·马尔代夫与亚特兰提斯试验岛","古龙血祭、后手控场与黄金书库宝藏"],"9/01/17":["卷9·马尔代夫与亚特兰提斯试验岛","熔瞳换心仪式、福音对福音与血统坍缩狩龙王"],"9/01/18":["卷9·马尔代夫与亚特兰提斯试验岛","大崩溃、鲸落、wonderpus审判与救援"],"9/01/19":["卷9·马尔代夫与亚特兰提斯试验岛","篝火晚会、白色噩梦与渊源始因1945"],"9/01/20":["卷9·马尔代夫与亚特兰提斯试验岛","返航港口、查岗分赃与第三种选择"],"10/01/01":["卷10·日本时局、暗杀风暴与台场战役","战鼓之心、苏晓樯与落地日本"],"10/01/02":["卷10·日本时局、暗杀风暴与台场战役","迎宾地狱、歌舞伎町兴师问罪与未来情报"],"10/01/03":["卷10·日本时局、暗杀风暴与台场战役","上杉家主、极乐水与构筑审判疑云"],"10/01/04":["卷10·日本时局、暗杀风暴与台场战役","涩谷金粉天堂、烤肉调停与干女儿"],"10/01/05":["卷10·日本时局、暗杀风暴与台场战役","图穷匕见、奶妈组窥探与溜家计划"],"10/01/06":["卷10·日本时局、暗杀风暴与台场战役","六本木VIC、樱井小暮新猛鬼众与审判本质"],"10/01/07":["卷10·日本时局、暗杀风暴与台场战役","绘梨衣去留、洲际导弹突袭与捕兽夹"],"10/01/08":["卷10·日本时局、暗杀风暴与台场战役","酒吞复合领域、落雷与我即是皇帝"],"10/01/09":["卷10·日本时局、暗杀风暴与台场战役","本家劫道、蒙面狂徒漂移与上杉越拉面"],"10/01/10":["卷10·日本时局、暗杀风暴与台场战役","三个地址、庭院合作与赤汤疗养院"],"10/01/11":["卷10·日本时局、暗杀风暴与台场战役","暗杀名单、八岐大蛇与吉田咲袭击"],"10/01/12":["卷10·日本时局、暗杀风暴与台场战役","骨瓷之女、福音骨权王座与血裔力之眼"],"10/01/13":["卷10·日本时局、暗杀风暴与台场战役","龙血斗蛐蛐、御灵前与另一个八岐"],"10/01/14":["卷10·日本时局、暗杀风暴与台场战役","雨夜噩梦家长训话与曼蒂的十字路口"],"10/01/15":["卷10·日本时局、暗杀风暴与台场战役","新rockza秀场：曼蒂VS三岛由乃（一至九）"],"10/01/16":["卷10·日本时局、暗杀风暴与台场战役","战前会议、面壁者恺撒与肃清内乱"],"10/01/17":["卷10·日本时局、暗杀风暴与台场战役","阶梯原罪、约见惊变与改新"],"10/01/18":["卷10·日本时局、暗杀风暴与台场战役","兄弟拷打、自闭黑道公主与暴风雨前宁静"],"10/01/19":["卷10·日本时局、暗杀风暴与台场战役","台场战役（一至八）"],"10/01/20":["卷10·日本时局、暗杀风暴与台场战役","葛西杀局暴露、梆子本家之变与火力祈福"],"10/01/21":["卷10·日本时局、暗杀风暴与台场战役","真正援军、林年高空龙王狩、常态半融合与诺顿顶号"],"10/01/22":["卷10·日本时局、暗杀风暴与台场战役","君焰伴生、地下工厂血缘与神葬所谢罪"],"10/01/23":["卷10·日本时局、暗杀风暴与台场战役","ICU诺顿再授课、洗血抽骨与太古权现会议"],"11/01/01":["卷11·岩流、海洋之王与东京事变","代理会长、岩流研究所下潜与九道福音超级龙王狩"],"11/01/02":["卷11·岩流、海洋之王与东京事变","炎拳论文、隐神秘辛与犯人回现场"],"11/01/03":["卷11·岩流、海洋之王与东京事变","红色沙漠小黑屋、须弥座受肉与三面间谍"],"11/01/04":["卷11·岩流、海洋之王与东京事变","巨塔列宁号、海洋与水之王与北美家族雷殛"],"11/01/05":["卷11·岩流、海洋之王与东京事变","圣殿骑士、祭祀场与太古权现亚伊尔圣化仪式"],"11/01/06":["卷11·岩流、海洋之王与东京事变","作弊对作弊、熔炉之心与烛龙三阶段"],"11/01/07":["卷11·岩流、海洋之王与东京事变","薇得布莱因之火、斧王互砍与太古权现对决"],"11/01/08":["卷11·岩流、海洋之王与东京事变","鲸跃皇纪闻、八岐极意蛇蜕与鲸歌"],"11/01/09":["卷11·岩流、海洋之王与东京事变","归墟前兆、亚伊尔王座与东京事变爆发"],"11/01/10":["卷11·岩流、海洋之王与东京事变","土屋凑斗、两个月封锁与非标准型言灵"],"11/01/11":["卷11·岩流、海洋之王与东京事变","反叛前序、崩溃的大义、真相与东京落雷"],"11/01/12":["卷11·岩流、海洋之王与东京事变","登山牙狩坏、故人来与试金石"],"11/01/13":["卷11·岩流、海洋之王与东京事变","狙击直觉、空投福利与白雾冰花"],"12/01/01":["卷12·东京围城、高天原净土与王从天降","前进新宿、芬格尔与被围剿的秘党"],"12/01/02":["卷12·东京围城、高天原净土与王从天降","穿越涩谷、高天原巢穴与牛郎出道"],"12/01/03":["卷12·东京围城、高天原净土与王从天降","BOSS直聘、Sakura前辈与出道宣言"],"12/01/04":["卷12·东京围城、高天原净土与王从天降","谈判12人名单、玛特维娅与世界第一公主殿下"],"12/01/05":["卷12·东京围城、高天原净土与王从天降","代理人战争、新宿之王与高天原最强宣言"],"12/01/06":["卷12·东京围城、高天原净土与王从天降","合格受术者、三番御定加权积分与中大奖"],"12/01/07":["卷12·东京围城、高天原净土与王从天降","密钥、天谴计划七灾威慑与朝暮之起主厅"],"12/01/08":["卷12·东京围城、高天原净土与王从天降","第一番试炼生放送与上清川五大诡谈"],"12/01/09":["卷12·东京围城、高天原净土与王从天降","侧写公开、三角定位与枪鸣孤身一人"],"12/01/10":["卷12·东京围城、高天原净土与王从天降","拦路虎、死人复生、斩鬼人与进攻准备"],"12/01/11":["卷12·东京围城、高天原净土与王从天降","小林健一、后门程序技术言灵与孤独冰原"],"12/01/12":["卷12·东京围城、高天原净土与王从天降","不限人数群英荟萃、一骑讨与白衣浪客lyaan"],"12/01/13":["卷12·东京围城、高天原净土与王从天降","打爆猎龙、温驯权能与叛徒黑哨"],"12/01/14":["卷12·东京围城、高天原净土与王从天降","打沉日本、象龟与高天原入侵剧本"],"12/01/15":["卷12·东京围城、高天原净土与王从天降","恶鬼出笼驰援、君焰青花与电子幽灵AI交锋"],"12/01/16":["卷12·东京围城、高天原净土与王从天降","血战源稚生解法、程霜繁警告与Anna人造之神"],"12/01/17":["卷12·东京围城、高天原净土与王从天降","千军万马王从天降、提丰失控与高天原谢幕仪式"],"12/01/18":["卷12·东京围城、高天原净土与王从天降","苏曼夜谈、撒哈拉之眼与全视之眼Hamal"],"12/01/19":["卷12·东京围城、高天原净土与王从天降","弗拉梅尔现身、白鳞伤势与高天原套房修罗场"]},"atlas":[["地球","","世界"],["北美洲","地球","北美"],["美国","北美洲","美利坚"],["伊利诺伊州","美国","伊州"],["芝加哥","伊利诺伊州","Chicago",[-87.63,41.88],0,"geo"],["芝加哥联合车站","芝加哥","芝加哥火车站|芝加哥站",[25,55],0,"xy"],["芝加哥国际机场","芝加哥","奥黑尔机场",[12,30],0,"xy"],["维达树海","伊利诺伊州","妖精海",[42,38],0,"xy"],["CC1000次列车","伊利诺伊州","CC1000|卡塞尔专列",[45,32],0,"xy"],["卡塞尔学院","伊利诺伊州","卡塞尔大学|卡塞尔校园|Cassell",[53,27],0,"xy"],["学院车站","卡塞尔学院","卡塞尔学院车站",[10,85],0,"xy"],["英灵殿","卡塞尔学院","英灵殿广场",[48,46],0,"xy"],["图书馆","卡塞尔学院","学院图书馆",[65,47],0,"xy"],["中央控制室","图书馆","中央控制大厅|控制中心",[66,20],0,"xy"],["冰窖","卡塞尔学院","地下冰窖",[52,55],0,"xy"],["钟楼","卡塞尔学院","守夜人小屋",[40,37],0,"xy"],["校长办公室","卡塞尔学院","昂热校长室|校长室",[22,18],0,"xy"],["集线器","校长办公室","地下主机房",[50,90],0,"xy"],["安珀馆","卡塞尔学院","学生会总部",[69,74],0,"xy"],["诺顿馆","卡塞尔学院","诺顿馆露台",[36,63],0,"xy"],["狮心会馆","卡塞尔学院","狮心会总部",[30,57],0,"xy"],["学生宿舍","卡塞尔学院","宿舍楼",[81,71],0,"xy"],["303宿舍","学生宿舍","303寝室",[45,41],0,"xy"],["304宿舍","学生宿舍","304寝室",[55,41],0,"xy"],["装备部实验室","卡塞尔学院","瓦特阿尔海姆",[16,66],0,"xy"],["执行部总部","卡塞尔学院","执行部办公室",[71,41],0,"xy"],["学院教堂","卡塞尔学院","卡塞尔教堂",[33,35],0,"xy"],["学院食堂","卡塞尔学院","学生餐厅",[75,68],0,"xy"],["游泳馆","卡塞尔学院","游泳课考场",[65,63],0,"xy"],["纽约","美国","纽约市",[-74.01,40.71],0,"geo"],["古巴","北美洲","古巴共和国",[-79.5,21.5],0,"geo"],["格陵兰","北美洲","格陵兰海域",[-42,72],0,"geo"],["亚洲","地球","亚细亚"],["中国","亚洲","中国境内"],["南方小城","中国","滨海小城|滨海城市|滨海市|南方故乡城市|故乡小城",[77,65],0,"xy"],["仕兰中学","南方小城","仕兰|仕兰学校",[28,51],0,"xy"],["丽晶酒店","南方小城","丽晶大酒店",[57,32],0,"xy"],["叔叔家","南方小城","路明非家|婶婶家",[40,60],0,"xy"],["万达影城","南方小城","万达电影院",[47,56],0,"xy"],["市立第三医院","南方小城","市三院",[64,37],0,"xy"],["狐狸酒吧","南方小城","狐狸小酒吧",[52,31],0,"xy"],["寰亚集团","南方小城","寰亚|寰亚集团办公楼",[15,82],0,"xy"],["楚天骄宿舍","寰亚集团","楚天骄单身宿舍",[30,62],0,"xy"],["楚天骄密室","寰亚集团","地下三层密室|寰亚地下三层|楚天骄的密室",[52,77],1,"xy"],["高架桥","南方小城","城市高架|高架路",[68,48],0,"xy"],["零号高速","南方小城","零号高速公路",[78,45],1,"xy"],["奥丁尼伯龙根","高架桥","奥丁的尼伯龙根|雨夜高架幻境",[51,45],1,"xy"],["北京","中国","北京市",[116.41,39.9],0,"geo"],["北京地铁","北京","地铁一号线|北京地铁一号线",[45,55],0,"xy"],["西单大厦","北京","西单商场",[40,45],0,"xy"],["北京西郊地铁修理厂","北京","废弃地铁修理厂",[17,52],0,"xy"],["大地与山之王的尼伯龙根","北京地铁","北京尼伯龙根|北京地铁尼伯龙根|地铁尼伯龙根",[52,54],1,"xy"],["幽灵列车","大地与山之王的尼伯龙根","幽灵地铁",[15,60],1,"xy"],["废弃站台","大地与山之王的尼伯龙根","废弃月台",[24,64],1,"xy"],["芬里厄巢穴","大地与山之王的尼伯龙根","芬里厄所在空间|芬里厄的巢穴",[82,26],1,"xy"],["长江三峡","中国","三峡水库|三峡库区|三峡",[110.3,31],0,"geo"],["白帝城","长江三峡","夔门",[109.57,31.04],0,"geo"],["青铜城","长江三峡","水下青铜城|青铜与火之王宫殿",[46,76],1,"xy"],["摩尼亚赫号","长江三峡","摩尼亚赫",[39,72],0,"xy"],["上海","中国","上海市",[121.47,31.23],0,"geo"],["香港","中国","香港岛",[114.17,22.32],0,"geo"],["澳门","中国","澳门半岛",[113.54,22.2],0,"geo"],["日本","亚洲","日本国"],["北海道","日本","北海道岛",[142.5,43.2],0,"geo"],["东京","日本","东京都|东京市",[139.69,35.69],0,"geo"],["新宿区","东京","新宿",[35,48],0,"xy"],["歌舞伎町","新宿区","歌舞伎町一番街",[47,62],0,"xy"],["高天原夜总会","歌舞伎町","高天原|高天原牛郎店|高天原俱乐部",[50,55],0,"xy"],["大海厅","高天原夜总会","高天原四楼|环形鱼缸大厅",[60,17],0,"xy"],["源氏重工","东京","源氏重工大厦|蛇岐八家本部",[62,54],0,"xy"],["源氏重工神社","源氏重工","源氏重工顶层神社",[51,14],1,"xy"],["东京塔","东京","东京铁塔",[139.745,35.659],0,"geo"],["东京湾","日本","东京湾海域",[139.8,35.45],0,"geo"],["东京迪士尼乐园","日本","迪士尼乐园|迪士尼",[139.88,35.63],0,"geo"],["明治神宫","东京","明治神宮",[139.7,35.68],0,"geo"],["成田机场","日本","成田国际机场",[140.39,35.77],0,"geo"],["红井","日本","藏骸之井|藏骸井",[55,59],1,"xy"],["京都","日本","京都市",[135.77,35.01],0,"geo"],["大阪","日本","大阪市",[135.5,34.69],0,"geo"],["富士山","日本","富士山麓",[138.73,35.36],0,"geo"],["俄罗斯","地球","俄罗斯联邦"],["西伯利亚","俄罗斯","西伯利亚地区",[99,62],0,"geo"],["黑天鹅港","西伯利亚","黑天鹅港基地|苏联黑天鹅港",[57,12],1,"xy"],["023号城","西伯利亚","零二三号城|023城|聚变废城|西伯利亚废城",[41,28],1,"xy"],["莫斯科","俄罗斯","莫斯科市",[37.62,55.75],0,"geo"],["欧洲","地球","欧陆"],["意大利","欧洲","意大利共和国"],["罗马","意大利","罗马市",[12.5,41.9],0,"geo"],["加图索家族庄园","意大利","加图索庄园",[38,32],0,"xy"],["罗马金库","罗马","罗马地下金库",[51,63],1,"xy"],["英国","欧洲","英格兰"],["伦敦","英国","伦敦市",[-0.13,51.51],0,"geo"],["皮卡迪利广场","伦敦","皮卡迪利",[-0.134,51.51],0,"geo"],["法国","欧洲","法兰西"],["巴黎","法国","巴黎市",[2.35,48.86],0,"geo"],["德国","欧洲","德意志"],["卡塞尔庄园","德国","卡塞尔家族庄园",[55,45],0,"xy"],["北极圈","地球","北冰洋|极北冰海"],["北极之墟","北极圈","北极墟",[52,30],1,"xy"],["太平洋","地球","太平洋海域"],["须弥座","太平洋","须弥座平台",[34,42],0,"xy"],["高天原海底古城","太平洋","高天原|高天原海床|海底高天原|高天原古城|高天原海底废墟",[38,55],1,"xy"],["列宁号残骸","高天原海底古城","列宁号残骸",[48,56],1,"xy"],["陆上高天原幻象","高天原海底古城","高天原|陆上高天原|高天原皇道幻象",[61,25],1,"xy"],["迪里雅斯特号","太平洋","迪里雅斯特",[38,55],0,"xy"],["南极洲","地球","南极"],["非洲","地球","非洲大陆"],["大洋洲","地球","澳洲"],["南美洲","地球","南美"],["明珠塔","上海","地标"],["马尔代夫","亚洲","海域"],["亚特兰提斯试验岛","马尔代夫","秘密基地"],["极乐馆","日本","据点"],["台场","东京","港区"],["高天原净土","东京","秘境"],["上清川学校","东京","地标"],["切尔诺贝利监狱","欧洲","秘密基地"]],"order":{"0":["路明非/0/常态"],"1":["小钱形平次/3/常态","老林/5A/常态"],"2":["奥列夫/4B/常态","海狗爪子/4B/常态","张伯伦少校/5A/常态"],"3":["卡尔副部长/3/常态","杜登/5A/常态","宫本泽/3/常态","藤原勘助/3/常态"],"5":["路明非/2/常态","塞尔玛/1/常态","安德鲁·加图索/2/常态","布莱尔·比特纳/2/常态","卡尔副部长/3/峰值","安东/0/常态"],"6":["路明非/3/常态","帕西诺/1/常态","万博倩/2/常态","唐威/2/常态","长谷川义隆/3/常态","野田寿/3/常态","马克西姆/5A/常态"],"7":["曼斯·龙德施泰特/1/常态","索尼娅/5A/常态","瓦洛佳/5A/常态","甘贝特侯爵/0/常态","马耶克勋爵/0/常态","安东/0/峰值"],"8":["叶胜/1/常态","酒德亚纪/1/常态","曼斯·龙德施泰特/1/峰值","樱井小暮/3/常态","烟灰/0/常态"],"9":["宫本志雄/3/常态","风魔小太郎/3/常态","樱井七海/3/常态","龙马弦一郎/3/常态","夏洛子爵/0/常态"],"10":["舞王/4A/常态","爱德华/5A/常态","樱井明/3/峰值","初代星之玛利亚/4B/常态"],"11":["矢吹樱/3/峰值","风魔小太郎/3/峰值","樱井七海/5A/常态","夏洛子爵/0/峰值","赫尔薇尔/4B/常态","奥尔露恩/4B/常态","公猪尼奥/4B/常态","雪/5A/常态"],"12":["路明非/5A/常态","瑞吉蕾芙/4B/常态","兰斯洛特/5A/常态"],"13":["路山彦/0/常态","鬼/0/常态","藤原信之介/5A/常态","娜塔莎/5A/常态","维多利亚·斯诺顿/5A/峰值","公猪尼奥/4B/峰值","初代星之玛利亚/4B/峰值"],"14":["梅涅克·卡塞尔/0/常态","恺撒·加图索/2/峰值","兰斯洛特/5A/峰值","瑞吉蕾芙/4B/峰值","娜塔莎/5A/峰值","鬼/0/峰值","雪/5A/峰值"],"15":["楚子航/1/峰值","零/5A/峰值","路山彦/0/峰值","藤原信之介/5A/峰值"],"16":["楚子航/2/峰值","源稚生/3/常态","克里斯廷娜·卡巴耶娃/5A/常态"],"17":["上杉越/3/常态","路明非/1/峰值"],"18":["梅涅克·卡塞尔/0/峰值","源稚生/3/峰值","克里斯廷娜·卡巴耶娃/5A/峰值"],"19":["李雾月/0/常态","楚子航/3/峰值"],"20":["李雾月/0/峰值","利维坦/5A/常态"],"22":["上杉绘梨衣/3/峰值"],"24":["麦卡伦/4B/常态","芬里厄/2/常态"],"25":["麦卡伦/4B/峰值","路明非/5A/峰值"],"28":["芬里厄/2/峰值"],"29":["路明非/3/峰值","路明非/2/峰值"],"32":["路明非/4B/峰值","路明非/4A/峰值"]},"dual":["芬格尔·冯·弗林斯","亚历山大·布宁","赫尔佐格","诺玛","源稚女","夏弥","诺顿","叶列娜","林弦","皇帝","曼蒂·冈萨雷斯","大久保良一","邵南音"]});
// 酒馆助手模块入口（2.0.0）。仅使用宿主全局 z。每次生成的裁决与源聊天、目标消息、swipe 绑定。
const W = (() => {
  try {
    return window.parent?.document ? window.parent : window;
  } catch {
    return window;
  }
})();
function hostState(explicitFloorIndex = null) {
  const c = W.SillyTavern?.getContext?.() || {};
  const chat = Array.isArray(c.chat) ? c.chat : [],
    id = String(c.chatId || c.chat_id || '');
  let i =
    typeof explicitFloorIndex === 'number' && Number.isInteger(explicitFloorIndex) && explicitFloorIndex >= 0 && explicitFloorIndex < chat.length
      ? explicitFloorIndex
      : chat.length - 1;
  while (i >= 0 && (chat[i]?.is_user || chat[i]?.is_system)) i--;
  const key = i < 0 ? '' : JSON.stringify([id, i, chat[i]?.swipe_id ?? 0]);
  return { id, i, key, mainApi: String(c.mainApi || ''), chatLen: chat.length };
}
function readLastUserText() {
  const chat = W.SillyTavern?.getContext?.()?.chat;
  if (!Array.isArray(chat)) return '';
  for (let i = chat.length - 1; i >= 0; i--) {
    const m = chat[i];
    if (m && m.is_user && !m.is_system && typeof m.mes === 'string') return m.mes;
  }
  return '';
}
function readStat(i) {
  if (i < 0) return;
  try {
    return getVariables({ type: 'message', message_id: i })?.stat_data;
  } catch {
    return;
  }
}
function startHost() {
  let gen = null,
    batch = null,
    lastFloor = '',
    lastSnapshot = null;
  const ev = window.tavern_events || W.tavern_events || {};
  const boundListeners = [];
  const listen = (name, fn) => {
    if (!name || typeof eventOn !== 'function') return;
    eventOn(name, fn);
    boundListeners.push([name, fn]);
  };
  function syncFloorCache() {
    const h = hostState();
    lastSnapshot = readStat(h.i) || null;
    lastFloor = lastSnapshot?.结算?.楼层 || '';
  }
  function reset() {
    gen = null;
    batch = null;
    dragon.endBatch();
    syncFloorCache();
  }
  function onMessageMutated() {
    syncFloorCache();
    const h = hostState();
    if (gen && (gen.chat !== h.id || (gen.target && gen.target !== h.key))) {
      gen = null;
    }
  }
  function prepareGeneration(type, opts, dry) {
    if (dry || opts?.dryRun || opts?.quiet_prompt || ['quiet', 'impersonate'].includes(type)) return;
    const h = hostState();
    const from = ['swipe', 'regenerate'].includes(type) ? h.i - 1 : h.i;
    let s;
    for (let i = from; i >= 0 && !s; i--) s = readStat(i);
    // ST 1.19 中 sendMessageAsUser 在本事件之后执行，此处不提前锁死 lastText，待 inject 阶段延迟读取当轮最新玩家输入
    gen = {
      chat: h.id,
      source: h.key,
      target: null,
      initialized: false,
      when: Date.now(),
      s,
      used: false,
      lastText: '',
    };
  }
  function inject(data, isChat) {
    if (!gen || gen.used || data?.dryRun || data?.quiet_prompt || !gen.s) return;
    const h = hostState();
    if (gen.chat !== h.id || Date.now() - gen.when > 45000) return;
    if (gen.s?.设置?.对抗骰 === false) return;
    // ST 1.19 Chat Completion 会先触发空 prompt 的 GENERATE_AFTER_COMBINE_PROMPTS，再触发 CHAT_COMPLETION_PROMPT_READY；
    // 严格隔离空文本事件与 openai/Chat Completion 通道，避免提前吃掉 gen.used 导致漏注 <本合检定>
    if (!isChat) {
      if (typeof data?.prompt !== 'string' || !data.prompt.trim()) return;
      if (h.mainApi === 'openai') return;
    } else {
      if (!Array.isArray(data?.chat) || !data.chat.length) return;
    }
    // 若宿主处于非主聊天生成态（例如后台插件调用 generateRaw），仅在主聊天生成态或测试无 DOM 环境放行
    try {
      const ds = W.document?.body?.dataset;
      if (ds && Object.prototype.hasOwnProperty.call(ds, 'generating') && ds.generating !== 'true') return;
    } catch (_) {}

    if (!gen.initialized) {
      gen.lastText = readLastUserText();
      gen.verdict = dragon.duel(dragon.normalize(gen.s), Math.random, gen.lastText);
      gen.initialized = true;
    }
    if (!gen.verdict) return;
    const content = dragon.report(gen.verdict);
    if (isChat) data.chat.splice(Math.max(0, data.chat.length - 1), 0, { role: 'system', content });
    else data.prompt += '\n' + content + '\n';
    gen.used = true;
  }
  const bind = (mesId) => {
    const h = hostState(typeof mesId === 'number' ? mesId : null);
    if (gen && gen.chat === h.id && (!gen.target || gen.target === h.key)) gen.target = h.key;
    else if (gen?.target !== h.key) gen = null;
  };
  listen(ev.CHAT_CHANGED, reset);
  // 优先监听 ST 1.19 GENERATION_AFTER_COMMANDS（斜杠命令中止不再误挂 gen），旧宿主/单测回退 GENERATION_STARTED
  listen(ev.GENERATION_AFTER_COMMANDS || ev.GENERATION_STARTED, prepareGeneration);
  listen(ev.CHAT_COMPLETION_PROMPT_READY, (d) => inject(d, true));
  listen(ev.GENERATE_AFTER_COMBINE_PROMPTS, (d) => inject(d, false));
  listen(ev.GENERATION_STOPPED, () => {
    gen = null;
  });
  listen(ev.MESSAGE_RECEIVED, bind);
  listen(ev.MESSAGE_SWIPED, bind);
  listen(ev.MESSAGE_DELETED, onMessageMutated);
  listen(ev.MESSAGE_EDITED, onMessageMutated);
  listen(ev.MESSAGE_SWIPE_DELETED, onMessageMutated);

  listen('mag_command_parsed_for_zod', (vars, cmds) => {
    const h = hostState();
    batch = {
      key: h.key,
      prev: vars?.stat_data ? JSON.parse(JSON.stringify(vars.stat_data)) : null,
      warnings: new Set(),
    };
    dragon.beginBatch(batch.prev, batch.warnings);
    if (Array.isArray(cmds)) {
      for (let i = cmds.length - 1; i >= 0; i--) {
        const cmd = cmds[i];
        const paths = cmd.type === 'move' ? cmd.args : cmd.args.slice(0, 1);
        if (paths.some((p) => /(?:^|[./["'])(?:__proto__|prototype|constructor)(?:$|[./\]"'])/.test(String(p))))
          cmds.splice(i, 1);
      }
      dragon.rewriteCommandPaths?.(cmds, batch.prev);
    }
  });
  // 辅助脚本初始化时会先补全默认字段。保存原始开局输入，区分玩家明确清空的装备与尚未指定的装备。
  const openings = new WeakMap();
  listen('mag_variable_initialized', (vars) => {
    if (vars && typeof vars === 'object') openings.set(vars, JSON.parse(JSON.stringify(vars.stat_data || {})));
  });
  registerMvuSchema(dragon.Schema);
  listen('mag_command_parsed_for_zod', () => dragon.endBatch());
  listen('mag_command_parsed_ended_for_zod', () => dragon.endBatch());
  listen('mag_variable_initialized', (vars) => {
    if (vars?.stat_data) {
      const raw = openings.get(vars) || vars.stat_data;
      vars.stat_data = raw.结算?.楼层 ? dragon.normalize(raw) : dragon.createGame(raw);
      openings.delete(vars);
    }
  });
  const hook = () => {
    listen(Mvu.events.VARIABLE_UPDATE_ENDED, (vars, before) => {
      const hadBatch = !!batch;
      const batchKey = batch?.key;
      const batchPrev = batch?.prev;
      const batchWarnings = batch?.warnings;
      dragon.endBatch();
      const h = hostState(),
        floor = batchKey || h.key;
      let prior = batchPrev || before?.stat_data;
      const active =
        gen &&
        gen.chat === h.id &&
        (gen.target === floor || (!gen.target && gen.source !== floor)) &&
        floor === h.key &&
        Date.now() - gen.when < 600000;
      if (!hadBatch && !active) {
        try {
          if (vars?.stat_data) {
            vars.stat_data = dragon.normalize(vars.stat_data);
            lastFloor = vars.stat_data.结算?.楼层 || floor;
            lastSnapshot = JSON.parse(JSON.stringify(vars.stat_data));
          }
        } catch (e) {
          console.error('[龙族变量] 直接写档归一化失败，恢复上次快照', e);
          if (prior) vars.stat_data = prior;
        } finally {
          batch = null;
        }
        return;
      }
      const repair = !!floor && !active && (floor === lastFloor || floor === prior?.结算?.楼层);
      if (repair && floor === lastFloor && lastSnapshot && prior?.结算?.楼层 !== floor) prior = lastSnapshot;
      try {
        const turnUtterance = active ? (gen.lastText || readLastUserText()) : '';
        vars.stat_data = dragon.settle(prior, vars.stat_data, {
          floor,
          repair,
          generating: !!active,
          utterance: turnUtterance,
          verdict: active && gen.used ? gen.verdict : null,
          warnings: batchWarnings,
        });
        lastFloor = floor;
        lastSnapshot = JSON.parse(JSON.stringify(vars.stat_data));
        if (active) gen = null;
      } catch (e) {
        console.error('[龙族变量] 结算失败，恢复上次快照', e);
        if (prior) vars.stat_data = prior;
      } finally {
        batch = null;
      }
    });
  };
  reset();
  if (typeof Mvu !== 'undefined' && Mvu.events) hook();
  else waitGlobalInitialized('Mvu').then(hook);

  // 供显式修档、扩展、开局预览与状态栏调用（2.0.0 统一单一内核真值）
  const previewOpening = (input) => dragon.createGame(input || {});
  const breakdownPower = (actor, stat) =>
    typeof dragon.powerBreakdown === 'function' ? dragon.powerBreakdown(actor, stat) : null;
  const selectVolume = (actorId, statOrTime) =>
    typeof dragon.selectCanonVolume === 'function' ? dragon.selectCanonVolume(actorId, statOrTime) : null;

  const api = Object.freeze({
    版本: '2.0.0',
    Schema: dragon.Schema,
    开局: dragon.createGame,
    预览开局: previewOpening,
    previewOpening,
    注册扩展: dragon.registerExtension,
    战力定级: dragon.rank,
    档位锚点: dragon.powerAt,
    战力拆解: breakdownPower,
    powerBreakdown: breakdownPower,
    选卷: selectVolume,
    selectCanonVolume: selectVolume,
    查看: (s) => dragon.projection(dragon.normalize(s), '读者'),
    地点库: () => JSON.parse(JSON.stringify(dragon.DB.atlas)),
    地图图层: (s) => dragon.mapLayers(dragon.normalize(s)),
    解析地点: (s, text) => dragon.locationOf(dragon.normalize(s), text),
    修档: (before, value, opts = {}) =>
      dragon.settle(before, value, {
        ...(opts && typeof opts === 'object' ? opts : {}),
        repair: true,
        floor: before?.结算?.楼层 || '',
      }),
    改写历史: (before, value, reason) => {
      if (typeof reason !== 'string' || !reason.trim()) throw TypeError('请明确改写缘由');
      const result = dragon.settle(before, value, {
        rewrite: true,
        repair: true,
        floor: before?.结算?.楼层 || '',
      });
      result.结算.记录.push('历史改写 · ' + reason);
      if (Array.isArray(result.结算.回执)) {
        result.结算.回执.push({
          类别: '改写',
          标题: '历史改写',
          摘要: reason,
          日期: result.时空?.日期 || '',
          时刻: result.时空?.时刻 || '',
        });
      }
      return result;
    },
  });
  W.DragonVariables = api;
  if (typeof LZExtHostFactory !== 'undefined' && LZExtHostFactory && typeof LZExtHostFactory.createLZExtHost === 'function') {
    LZExtHostFactory.createLZExtHost({
      W,
      dragon,
      themeSandbox: typeof LZThemeSandbox !== 'undefined' ? LZThemeSandbox : null,
      hostZ: z,
      hostEventOn: typeof eventOn === 'function' ? eventOn : null,
      hostRegisterMvuSchema: typeof registerMvuSchema === 'function' ? registerMvuSchema : null,
      hostWaitGlobalInitialized: typeof waitGlobalInitialized === 'function' ? waitGlobalInitialized : null,
      hostGetVariables: typeof getVariables === 'function' ? getVariables : null,
      hostReplaceVariables: typeof replaceVariables === 'function' ? replaceVariables : null,
    });
  }
  window.addEventListener?.(
    'pagehide',
    () => {
      if (typeof eventRemoveListener === 'function') {
        for (const [name, fn] of boundListeners) {
          try {
            eventRemoveListener(name, fn);
          } catch (_) {}
        }
      }
      if (W.DragonVariables === api) delete W.DragonVariables;
    },
    { once: true },
  );
}
$(startHost);

// 龙族远程正文结束
