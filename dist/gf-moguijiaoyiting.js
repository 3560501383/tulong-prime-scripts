// 龙族远程正文 gf-moguijiaoyiting.js 2.0.12
// Upstream: https://github.com/1798547983tt/longzu-prime-scripts (2.0.0) | Adapted for 没钱上大学的我只能去屠龙了
// 龙族金手指·魔鬼交易厅 2.0.0 · 由 变量系统/源码/构建扩展.cjs 自动生成（请勿手改成品）
/* 龙族金手指 · 魔鬼交易厅（独立官方扩展模块 · ADR-0009）
 * 完全剥离自 龙族ZOD，通过 window.LZExt.registerGf 接入：
 *   1. 与顶层 s.交易 及 s.主角.契约.<默认契约> 原生贯通：derive() 自动从 s.交易 派生未结算的 待履约 列表；
 *   2. 玩家主权红线：AI 提议未获玩家明确首肯时仅能停留在 履约="提议"、接受=false；玩家可在状态栏「交易厅」页签一键亲自签署召唤、发起不限字数议价、定制新愿望或撤回草稿；
 *   3. 正文专属回执块：注册 `<魔鬼交易>` 契约羊皮黑金回执渲染器。
 */
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = factory();
  } else {
    const mod = factory();
    if (root) root.LZGfDevilExchange = mod;
  }
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  const GF_ID = '魔鬼交易厅';
  const COST_TYPES = ['生命', '记忆', '寿命', '能力', '感情', '控制权', '因果', '其他'];

  const DEFAULT_GOODS = Object.freeze({
    临界血限豁免: {
      内容: '单场战斗内临时接管并镇压龙血侵蚀，豁免四度暴血或皇血解放后的死侍化失控',
      报价: '1 份生命（或等价宿命记忆）',
      附加条款: '战斗结束后保留轻度精神疲惫，不增加永久侵蚀',
    },
    言灵阶位越权: {
      内容: '在接下来一次关键出手中将指定言灵临时推升至王座级领域威能（如君焰→烛龙级、审判→神谕级）',
      报价: '1 份生命',
      附加条款: '需自身体魄承受反冲余热',
    },
    炼金武装圣裁: {
      内容: '立即召唤七宗罪级别炼金兵装或贤者之石弹药支援当前战场',
      报价: '1 份生命（可按战果议价折抵）',
      附加条款: '仅限针对纯血龙类、高危死侍或神明化身解封',
    },
    宿命死劫改判: {
      内容: '在关键人物濒死或红井/地铁终局节点强行介入因果，开启一次魔鬼时停救援窗口',
      报价: '1 份生命',
      附加条款: '需主角亲临现场伸手拉住对方',
    },
  });

  function isObj(v) {
    return !!v && typeof v === 'object' && !Array.isArray(v);
  }

  function cleanStr(v) {
    return typeof v === 'string' ? v : v == null ? '' : String(v);
  }

  function clone(v) {
    return v === undefined ? undefined : JSON.parse(JSON.stringify(v));
  }

  function normGoods(raw) {
    if (raw === undefined) return clone(DEFAULT_GOODS);
    if (!isObj(raw)) return clone(DEFAULT_GOODS);
    const out = {};
    for (const [k, v] of Object.entries(raw)) {
      const name = cleanStr(k).trim();
      if (!name || ['__proto__', 'constructor', 'prototype'].includes(name)) continue;
      if (typeof v === 'string') {
        out[name] = { 内容: v, 报价: '1 份生命', 附加条款: '' };
      } else if (isObj(v)) {
        out[name] = {
          内容: cleanStr(v.内容),
          报价: cleanStr(v.报价) || '1 份生命',
          附加条款: cleanStr(v.附加条款),
        };
      }
    }
    return out;
  }

  function normLogs(raw) {
    if (!Array.isArray(raw)) return [];
    const out = [];
    for (const it of raw) {
      if (!isObj(it)) continue;
      const req = cleanStr(it.诉求).trim();
      const rep = cleanStr(it.回应).trim();
      const good = cleanStr(it.商品).trim();
      if (!req && !rep && !good) continue;
      out.push({
        时间: cleanStr(it.时间),
        商品: good || '自由议价',
        诉求: cleanStr(it.诉求),
        回应: cleanStr(it.回应),
        状态: cleanStr(it.状态) || '待决',
      });
    }
    return out;
  }

  function classifyQuoteCostType(quoteText) {
    const q = cleanStr(quoteText);
    if (!q) return '生命';
    if (/寿命/.test(q) && !/生命/.test(q)) return '寿命';
    if (/记忆/.test(q) && !/生命/.test(q)) return '记忆';
    if (/能力|言灵|血统/.test(q) && !/生命/.test(q)) return '能力';
    if (/感情|情感|爱意/.test(q) && !/生命/.test(q)) return '感情';
    if (/控制权|支配|身体/.test(q) && !/生命/.test(q)) return '控制权';
    if (/因果|命运|气运/.test(q) && !/生命/.test(q)) return '因果';
    if (/生命/.test(q)) return '生命';
    return '其他';
  }

  function clampShares(v, def = 4) {
    const n = Number(v);
    if (!Number.isFinite(n) || n < 1) return def;
    return Math.min(99, Math.max(1, Math.round(n)));
  }

  function buildDevilExchangeSchema(z) {
    return z.any().transform((raw) => {
      const src = isObj(raw) ? raw : {};
      return {
        交易对象: cleanStr(src.交易对象).trim() || '路鸣泽',
        默认契约: cleanStr(src.默认契约).trim() || '魔鬼',
        总份额: src.总份额 != null ? clampShares(src.总份额, 4) : 4,
        允许议价: src.允许议价 !== false,
        商品: normGoods(src.商品),
        待履约: Array.isArray(src.待履约) ? src.待履约.map(cleanStr).filter(Boolean) : [],
        协商记录: normLogs(src.协商记录),
      };
    });
  }

  function computePendingDeals(s) {
    const deals = (s && isObj(s.交易)) ? s.交易 : {};
    const pending = [];
    for (const [id, d] of Object.entries(deals)) {
      if (!isObj(d) || d.已结算) continue;
      if (d.接受 || d.已开启 || d.履约 === '待履约') {
        pending.push(id);
      }
    }
    return pending;
  }

  const DEVIL_CSS = `
.lzp.lzp-devil-blk{position:relative;margin:.9em 0;padding:13px 16px 13px 18px;border:1px solid rgba(201,59,91,.34);border-left:3px solid #C93B5B;background:linear-gradient(135deg,rgba(201,59,91,.10),rgba(212,175,106,.05) 70%,transparent);border-radius:4px 10px 10px 4px}
.lzp-devil-hd{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:6px;padding-bottom:5px;border-bottom:1px dashed rgba(201,59,91,.24);font-size:.82em;letter-spacing:.08em}
.lzp-devil-tag{display:inline-flex;align-items:center;gap:6px;font-weight:700;color:#C93B5B}
.lzp-devil-cost{padding:1px 8px;border-radius:999px;background:rgba(212,175,106,.16);color:var(--lzp-ac,#B8893A);font-weight:600}
.lzp-devil-body{font-size:.95em;line-height:1.72}
.lzp-devil-body > p:first-child{margin-top:0}
.lzp-devil-body > p:last-child{margin-bottom:0}
`.trim();

  function parseDevilBlockInner(inner) {
    const raw = cleanStr(inner).replace(/^\s*\n|\n\s*$/gu, '');
    const lines = raw.split(/\r?\n/u);
    const meta = {};
    let i = 0;
    for (; i < lines.length; i++) {
      const m = /^\s*(阶段|契约|项目|商品|代价|对象)\s*[｜|]\s*(.*)$/u.exec(lines[i]);
      if (!m) break;
      meta[m[1]] = m[2].trim();
    }
    return { meta, body: lines.slice(i).join('\n').trim() };
  }

  function renderDevilDealBlock(part, kit) {
    const { h, sub, playAt } = kit;
    const { meta, body } = parseDevilBlockInner(part.inner);
    const t = typeof playAt === 'function' ? playAt() : null;
    const stage = meta.阶段 || '契约回执';
    const item = meta.项目 || meta.商品 || '';
    const cost = meta.代价 || '';
    return h(
      'div',
      {
        class: 'lzp lzp-devil-blk',
        'data-play': t != null ? true : null,
        style: t != null ? { '--lzp-t': `-${t.toFixed(2)}s` } : null,
      },
      h(
        'div',
        { class: 'lzp-devil-hd' },
        h('span', {
          class: 'lzp-devil-tag',
          text: `✦ 魔鬼交易 · ${stage}${item ? '｜' + item : ''}`,
        }),
        cost ? h('span', { class: 'lzp-devil-cost', text: `代价：${cost}` }) : null,
      ),
      h('div', { class: 'lzp-devil-body' }, sub(body || part.inner)),
    );
  }

  function ensureHeroContract(stat, contractKey, dealer, totalShares = 4) {
    stat.主角 = isObj(stat.主角) ? stat.主角 : {};
    stat.主角.契约 = isObj(stat.主角.契约) ? stat.主角.契约 : {};
    const targetShares = clampShares(totalShares, 4);
    if (!isObj(stat.主角.契约[contractKey])) {
      stat.主角.契约[contractKey] = {
        模板: '魔鬼生命契约',
        对象: dealer || '路鸣泽',
        总份额: targetShares,
        初始已付: 0,
        已付: 0,
        剩余: targetShares,
        开启: false,
        开启记录: [],
        倍率: 1,
        方向: '全局',
        终极协同: false,
        融合程度: 0,
        条款: '以四分之一生命或议定筹码换取魔鬼越权履约',
        代价: '生命份额',
        债务: {},
        跨轮: true,
      };
    } else {
      const c = stat.主角.契约[contractKey];
      if (dealer && (!c.对象 || c.对象 === '路鸣泽' || dealer !== '路鸣泽')) c.对象 = dealer;
      const paid = Math.max(0, Number(c.已付) || 0);
      if (targetShares !== 4 || !Number.isFinite(Number(c.总份额)) || Number(c.总份额) < paid) {
        c.总份额 = Math.max(paid, targetShares);
      }
      c.剩余 = Math.max(0, (Number(c.总份额) || targetShares) - paid);
    }
    return stat.主角.契约[contractKey];
  }

  function createDevilExchangeDef() {
    return {
      id: GF_ID,
      标题: GF_ID,
      页签: '交易厅',
      简介: '与小魔鬼路鸣泽（或自定义契约主）共用生命契约账本，支持商品陈列、在线讨价还价、亲自签署召唤与履约结算保护。',
      签: ['生命契约', '魔鬼议价', '履约结算'],
      css: DEVIL_CSS,
      schema: buildDevilExchangeSchema,
      opening: {
        defaults() {
          return {
            交易对象: '路鸣泽',
            默认契约: '魔鬼',
            总份额: 4,
            允许议价: true,
            商品: clone(DEFAULT_GOODS),
          };
        },
        fields: [
          { key: '交易对象', label: '契约交易对象', type: 'text', placeholder: '路鸣泽' },
          { key: '默认契约', label: '契约槽名称', type: 'text', placeholder: '魔鬼' },
          { key: '总份额', label: '生命契约总份额', type: 'number', min: 1, max: 12 },
          { key: '允许议价', label: '允许讨价还价', type: 'toggle' },
        ],
        toInitialData(form = {}) {
          return {
            交易对象: cleanStr(form.交易对象).trim() || '路鸣泽',
            默认契约: cleanStr(form.默认契约).trim() || '魔鬼',
            总份额: clampShares(form.总份额, 4),
            允许议价: form.允许议价 !== false,
            商品: form.商品 ? normGoods(form.商品) : clone(DEFAULT_GOODS),
          };
        },
      },

      derive(data, s) {
        const ck = data.默认契约 || '魔鬼';
        const c = s?.主角?.契约?.[ck];
        const total = c && Number.isFinite(Number(c.总份额)) ? Math.max(Number(c.总份额), clampShares(data.总份额, 4)) : clampShares(data.总份额, 4);
        return {
          ...data,
          总份额: total,
          待履约: computePendingDeals(s),
        };
      },

      project(data, s) {
        const ck = data.默认契约 || '魔鬼';
        const c = s?.主角?.契约?.[ck];
        const publicGoods = {};
        for (const [name, g] of Object.entries(data.商品 || {})) {
          publicGoods[name] = { 内容: g.内容, 报价: g.报价 };
        }
        const livePending = computePendingDeals(s);
        const totalShares = c ? c.总份额 : clampShares(data.总份额, 4);
        const remShares = c ? c.剩余 : totalShares;
        return {
          交易对象: data.交易对象,
          默认契约: ck,
          允许议价: data.允许议价,
          契约剩余份额: remShares,
          契约总份额: totalShares,
          待履约: livePending,
          可交易商品: publicGoods,
          最近协商: (data.协商记录 || []).slice(-6),
        };
      },

      act(action, payload, ctx) {
        const { stat, data } = ctx;
        const ck = data.默认契约 || '魔鬼';
        const dealer = data.交易对象 || '路鸣泽';
        const sharesCap = clampShares(data.总份额, 4);
        const today = cleanStr(stat?.时空?.日期 || '');
        stat.交易 = isObj(stat.交易) ? stat.交易 : {};

        if (action === 'proposeDeal') {
          const name = cleanStr(payload?.名称).trim().replace(/[.[\]/\\]/gu, '·');
          if (!name) return { ok: false, why: '请填写交易或愿望名称' };
          const c = ensureHeroContract(stat, ck, dealer, sharesCap);
          const costType = COST_TYPES.includes(payload?.代价类型)
            ? payload.代价类型
            : classifyQuoteCostType(payload?.代价);
          const shares = Math.max(0, Math.round(Number(payload?.份额 ?? 1) || 0));
          if (costType === '生命' && shares > (c.剩余 ?? (c.总份额 - c.已付))) {
            return { ok: false, why: `当前契约「${ck}」剩余生命份额不足（仅剩 ${c.剩余} 份）` };
          }
          // 2.0.0: 无论既有同名交易是否已结算，均自动递增编号，严禁覆盖未结清草稿或旧单
          let dealKey = name;
          let seq = 2;
          while (Object.prototype.hasOwnProperty.call(stat.交易, dealKey)) {
            dealKey = `${name}·${seq++}`;
          }
          stat.交易[dealKey] = {
            契约: ck,
            对象: dealer,
            要求: cleanStr(payload?.要求 || name),
            内容: cleanStr(payload?.内容),
            代价类型: costType,
            代价: cleanStr(payload?.代价) || (costType === '生命' ? `${shares} 份生命` : `${shares} 份${costType}`),
            份额: shares,
            免费: shares === 0,
            接受: true,
            接受依据: '玩家在状态栏魔鬼交易厅亲自签署',
            已开启: true,
            履约: '待履约',
            部分应付: null,
            隐藏条款: '',
            支付结果: '',
            已结算: false,
          };
          c.开启 = true;
          c.开启记录 = [...new Set([...(Array.isArray(c.开启记录) ? c.开启记录 : []), dealKey])];
          data.待履约 = computePendingDeals(stat);
          return { ok: true, allowDealDraft: true, preserveDeals: true, dealKey };
        }

        if (action === 'acceptProposal') {
          const dealKey = cleanStr(payload?.dealKey).trim();
          const target = stat.交易[dealKey];
          if (!isObj(target) || target.已结算) return { ok: false, why: '未找到可签署的待决提议' };
          const c = ensureHeroContract(stat, target.契约 || ck, target.对象 || dealer, sharesCap);
          if (target.代价类型 === '生命' && !target.免费 && (target.份额 || 1) > (c.剩余 ?? sharesCap)) {
            return { ok: false, why: '剩余生命份额不足，无法签署该提议' };
          }
          target.接受 = true;
          target.接受依据 = '玩家在状态栏魔鬼交易厅确认接受提议';
          target.已开启 = true;
          target.履约 = '待履约';
          c.开启 = true;
          c.开启记录 = [...new Set([...(Array.isArray(c.开启记录) ? c.开启记录 : []), dealKey])];
          data.待履约 = computePendingDeals(stat);
          return { ok: true, allowDealDraft: true, preserveDeals: true };
        }

        if (action === 'bargain') {
          if (data.允许议价 === false) return { ok: false, why: '本局契约已锁定为不可议价' };
          const goodName = cleanStr(payload?.商品).trim() || '自由契约议价';
          const ask = cleanStr(payload?.诉求).trim();
          if (!ask) return { ok: false, why: '请先输入你的议价条件或诉求' };
          data.协商记录 = Array.isArray(data.协商记录) ? data.协商记录.slice() : [];
          data.协商记录.push({
            时间: today,
            商品: goodName,
            诉求: ask,
            回应: '等待交易对象在下一轮正文中答复',
            状态: '待决',
          });
          ensureHeroContract(stat, ck, dealer, sharesCap);
          const g = data.商品?.[goodName];
          let targetKey = goodName;
          if (stat.交易[targetKey] && (stat.交易[targetKey].接受 || stat.交易[targetKey].已结算)) {
            let seq = 2;
            while (Object.prototype.hasOwnProperty.call(stat.交易, `${goodName}·议价${seq}`)) seq++;
            targetKey = `${goodName}·议价${seq}`;
          }
          if (!stat.交易[targetKey]) {
            const quoteText = g ? g.报价 : '待议定';
            stat.交易[targetKey] = {
              契约: ck,
              对象: dealer,
              要求: ask,
              内容: g ? g.内容 : ask,
              代价类型: g ? classifyQuoteCostType(quoteText) : '其他',
              代价: quoteText,
              份额: 1,
              免费: false,
              接受: false,
              接受依据: '',
              已开启: false,
              履约: '提议',
              部分应付: null,
              隐藏条款: '',
              支付结果: '',
              已结算: false,
            };
          } else {
            stat.交易[targetKey].要求 = ask;
          }
          data.待履约 = computePendingDeals(stat);
          return { ok: true, allowDealDraft: true, preserveDeals: true, dealKey: targetKey };
        }

        if (action === 'addCustomGood') {
          const name = cleanStr(payload?.名称).trim().replace(/[.[\]/\\]/gu, '·');
          const desc = cleanStr(payload?.内容).trim();
          if (!name || !desc) return { ok: false, why: '请填写定制商品名称与期望效果' };
          data.商品 = isObj(data.商品) ? { ...data.商品 } : {};
          data.商品[name] = {
            内容: desc,
            报价: cleanStr(payload?.报价).trim() || '1 份生命（待议价）',
            附加条款: cleanStr(payload?.附加条款).trim(),
          };
          return { ok: true };
        }

        if (action === 'cancelDraft') {
          const dealKey = cleanStr(payload?.dealKey).trim();
          const target = stat.交易[dealKey];
          if (!isObj(target)) return { ok: false, why: '未找到该交易草稿' };
          if (target.接受 || target.已结算) return { ok: false, why: '已正式签署或已结清的契约不可直接撤回' };
          delete stat.交易[dealKey];
          data.待履约 = computePendingDeals(stat);
          return { ok: true, allowDealDraft: true, preserveDeals: true };
        }

        return { ok: false, why: `未知的魔鬼交易厅动作：${action}` };
      },

      page(data, st, kit, bridge) {
        const { h, masthead, section, caliper, box, between, row, stamp, slip, fold, copy, small, empty, btn, b, select } = kit;
        const ck = data.默认契约 || '魔鬼';
        const dealer = data.交易对象 || '路鸣泽';
        const c = st?.主角?.契约?.[ck] || { 总份额: 4, 已付: 0, 剩余: 4 };
        const totalShares = Math.max(1, Number(c.总份额) || 4);
        const paidShares = Math.max(0, Number(c.已付) || 0);
        const remShares = Math.max(0, c.剩余 != null ? Number(c.剩余) : totalShares - paidShares);
        const remPct = Math.round((remShares / totalShares) * 100);
        const lockWhy = bridge.disabledReason();

        const deals = isObj(st?.交易) ? Object.entries(st.交易) : [];
        const activeDeals = deals.filter(([, d]) => isObj(d) && !d.已结算);
        const settledDeals = deals.filter(([, d]) => isObj(d) && d.已结算);
        const goods = isObj(data.商品) ? Object.entries(data.商品) : [];
        const logs = Array.isArray(data.协商记录) ? data.协商记录 : [];
        const statusMsg = small('');

        const goodNodes = goods.length
          ? goods.map(([gName, g]) => {
              const askInput = h('input', {
                type: 'text',
                class: 'lz-input',
                placeholder: `就「${gName}」提出你的议价条件（如：改以一段记忆折抵 / 附带保护同伴）…`,
                'aria-label': gName + ' 议价诉求',
              });
              return slip(
                'crimson',
                between(b(gName), stamp(g.报价 || '1 份生命', 'ochre')),
                copy(g.内容 || ''),
                row(
                  btn(
                    '亲自签署召唤',
                    async () => {
                      const m = String(g.报价 || '').match(/(\d+)/);
                      const sh = m ? Number(m[1]) : 1;
                      const res = await bridge.act('proposeDeal', {
                        名称: gName,
                        要求: `请求履约商品「${gName}」`,
                        内容: g.内容,
                        代价类型: classifyQuoteCostType(g.报价),
                        代价: g.报价,
                        份额: sh,
                      });
                      statusMsg.textContent = res?.ok ? `已签署「${gName}」，等待下一轮正文魔鬼履约。` : (res?.why || '签署失败');
                    },
                    'stamp',
                    { 'data-tone': 'crimson', disabled: !!lockWhy, title: lockWhy || '签署并写入最新楼层交易账本' },
                  ),
                ),
                data.允许议价 !== false
                  ? box(
                      'search',
                      askInput,
                      btn(
                        '发起议价',
                        async () => {
                          const res = await bridge.act('bargain', { 商品: gName, 诉求: askInput.value });
                          if (res?.ok) {
                            askInput.value = '';
                            statusMsg.textContent = `已向 ${dealer} 递出关于「${gName}」的议价诉求。`;
                          } else {
                            statusMsg.textContent = res?.why || '议价提交失败';
                          }
                        },
                        'btn',
                        { disabled: !!lockWhy },
                      ),
                    )
                  : null,
              );
            })
          : [empty('当前陈列柜暂无预设商品，可在下方直接定制新愿望。')];

        const activeNodes = activeDeals.length
          ? activeDeals.map(([dKey, d]) =>
              slip(
                d.接受 ? 'crimson' : 'ochre',
                between(
                  row(b(dKey), stamp(d.接受 ? (d.履约 || '待履约') : '待确认提议', d.接受 ? 'crimson' : 'ochre')),
                  stamp(`${d.免费 ? '免收' : `${d.份额 ?? 1} 份 · ${d.代价类型 || '生命'}`}`, 'slate'),
                ),
                d.要求 ? copy('诉求：' + d.要求) : null,
                d.内容 && d.内容 !== d.要求 ? small('承诺：' + d.内容) : null,
                !d.接受 && !lockWhy
                  ? row(
                      btn('确认接受并签约', () => bridge.act('acceptProposal', { dealKey: dKey }), 'stamp', { 'data-tone': 'crimson' }),
                      btn('撤回提议', () => bridge.act('cancelDraft', { dealKey: dKey }), 'btn'),
                    )
                  : null,
              ),
            )
          : [empty('当前没有悬而未决的交易单。')];

        let customCostType = '生命';
        const wishName = h('input', { type: 'text', class: 'lz-input', placeholder: '定制愿望名称（如：逆转高架桥神枪）', 'aria-label': '定制愿望名称' });
        const wishShares = h('input', { type: 'number', min: '0', max: '12', value: '1', class: 'lz-input', style: { width: '76px' }, 'aria-label': '份额' });
        const costPicker = select(COST_TYPES.map((t) => [t, `代价：${t}`]), customCostType, '代价类型', (v) => { customCostType = v; });
        const wishDesc = h('textarea', {
          class: 'lz-input',
          rows: 3,
          placeholder: '详细写明你向魔鬼要求兑现的效果、边界或议价条件（零字数上限）…',
          'aria-label': '定制愿望内容',
          style: { width: '100%', resize: 'vertical', minHeight: '64px' },
        });

        return [
          masthead(
            `魔鬼交易厅 · ${dealer}`,
            `DEVIL EXCHANGE · 契约槽「${ck}」`,
            `生命份额剩余 ${remShares} / ${totalShares}（已核销 ${paidShares} 份）· ${data.允许议价 !== false ? '支持自由讨价还价' : '一口价契约'}`,
          ),
          section(
            '生命契约天平',
            lockWhy || '仅在契约愿望实际履约完成时扣减份额；履约失败自动免收',
            'crimson',
            caliper(`剩余生命份额 (${remShares}/${totalShares})`, remPct, remShares <= 1 ? 'crimson' : 'ochre', `${remShares} / ${totalShares} 份`),
            statusMsg,
          ),
          section(`进行中与待决提议 · ${activeDeals.length}`, `待履约 ${(data.待履约 || []).length} 笔`, 'ochre', ...activeNodes),
          section(`魔鬼陈列柜 · ${goods.length}`, `交易对象：${dealer}`, 'crimson', ...goodNodes),
          section(
            '向魔鬼提出自定义愿望或上架新商品',
            '玩家自由文本零截断',
            'ochre',
            box('search', wishName, costPicker, wishShares),
            wishDesc,
            row(
              btn(
                '直接签署召唤魔鬼',
                async () => {
                  const res = await bridge.act('proposeDeal', {
                    名称: wishName.value,
                    要求: wishDesc.value || wishName.value,
                    内容: wishDesc.value,
                    代价类型: customCostType,
                    份额: Number(wishShares.value),
                  });
                  if (res?.ok) {
                    wishName.value = '';
                    wishDesc.value = '';
                    statusMsg.textContent = `已亲自签署「${res.dealKey}」！`;
                  } else {
                    statusMsg.textContent = res?.why || '签署失败';
                  }
                },
                'stamp',
                { 'data-tone': 'crimson', disabled: !!lockWhy },
              ),
              data.允许议价 !== false
                ? btn(
                    '仅递交议价（暂不扣约）',
                    async () => {
                      const res = await bridge.act('bargain', {
                        商品: wishName.value || '自定义契约',
                        诉求: wishDesc.value || wishName.value,
                      });
                      if (res?.ok) {
                        wishName.value = '';
                        wishDesc.value = '';
                        statusMsg.textContent = '已递交议价诉求，等待下一轮魔鬼报价。';
                      } else {
                        statusMsg.textContent = res?.why || '议价失败';
                      }
                    },
                    'btn',
                    { disabled: !!lockWhy },
                  )
                : null,
              btn(
                '存入陈列柜商品',
                async () => {
                  const res = await bridge.act('addCustomGood', {
                    名称: wishName.value,
                    内容: wishDesc.value,
                    报价: `${wishShares.value || 1} 份${customCostType}`,
                  });
                  statusMsg.textContent = res?.ok ? '已加入魔鬼陈列柜。' : (res?.why || '添加失败');
                },
                'btn',
                { disabled: !!lockWhy },
              ),
            ),
          ),
          section(
            '协商流水与历史结清账本',
            `协商 ${logs.length} 条 · 已结清 ${settledDeals.length} 笔`,
            'slate',
            fold(
              `议价协商记录 · ${logs.length}`,
              logs.length
                ? logs.slice().reverse().map((lg) =>
                    slip(
                      'slate',
                      between(b(lg.商品 || '议价'), stamp(lg.状态 || '待决', 'slate')),
                      lg.诉求 ? copy('诉求：' + lg.诉求) : null,
                      lg.回应 ? small('答复：' + lg.回应) : null,
                    ),
                  )
                : [empty('暂无议价往来记录。')],
              'devil-bargain-logs',
            ),
            fold(
              `已结清历史契约 · ${settledDeals.length}`,
              settledDeals.length
                ? settledDeals.map(([dKey, d]) =>
                    slip(
                      'slate',
                      between(b(dKey), stamp(d.支付结果 || d.履约 || '已结算', 'slate')),
                      d.要求 ? small(d.要求) : null,
                    ),
                  )
                : [empty('尚无已结算的历史交易。')],
              'devil-settled-deals',
            ),
          ),
        ];
      },

      blocks: {
        魔鬼交易: renderDevilDealBlock,
      },
    };
  }

  function installDevilExchange(target, opts = {}) {
    const def = createDevilExchangeDef();
    if (target && typeof target.registerGf === 'function') {
      return target.registerGf(def, opts);
    }
    if (target && typeof target.registerExtension === 'function') {
      const zInst = opts.z;
      if (!zInst) throw new Error('installDevilExchange 直接注册到 DragonVariables 时需传入 opts.z');
      return target.registerExtension('金手指', def.id, def.schema(zInst), {
        derive: (d, s) => def.derive(d, s),
        project: (d, s) => def.project(d, s),
      });
    }
    throw new Error('installDevilExchange 未识别的目标宿主');
  }

  function autoRegister(win, extraOpts = {}) {
    const W = (() => {
      try {
        if (win && win.parent && win.parent !== win && win.parent.document) return win.parent;
      } catch (_) {}
      return win || (typeof window !== 'undefined' ? window : globalThis);
    })();
    const def = createDevilExchangeDef();
    const opts = { scriptWin: win || W, ...extraOpts };
    if (W && W.LZExt && typeof W.LZExt.registerGf === 'function') {
      return W.LZExt.registerGf(def, opts);
    }
    if (W) {
      W.__LZ_EXT_QUEUE__ = Array.isArray(W.__LZ_EXT_QUEUE__) ? W.__LZ_EXT_QUEUE__ : [];
      W.__LZ_EXT_QUEUE__.push(['gf', def, opts]);
    }
    return null;
  }

  return {
    GF_ID,
    DEFAULT_GOODS,
    COST_TYPES,
    classifyQuoteCostType,
    createDevilExchangeDef,
    installDevilExchange,
    autoRegister,
  };
});
;(function(){
  if (typeof window === 'undefined' || window.__LZ_EXT_AUTO_GF_DEVILEXCHANGE__) return;
  const mod = window.LZGfDevilExchange;
  if (mod && typeof mod.autoRegister === 'function') {
    window.__LZ_EXT_AUTO_GF_DEVILEXCHANGE__ = true;
    mod.autoRegister(window);
  }
})();

// 龙族远程正文结束
