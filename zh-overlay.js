/*
 * Weird Shards 简体中文运行时覆盖层（路线 O）
 * - 原文 JS 逻辑零改动；只替换 DOM 文本与 aria-label / title / alt 属性
 * - 默认 zh-CN，可在模拟器「数据 → 设置」中切换 English（可逆还原）
 * - 术语表见 docs/glossary.md，方案见 docs/汉化方案.md
 */
(() => {
  "use strict";

  const LANG_KEY = "shard_ui_language";
  const ZH = "zh-CN";
  const EN = "en";

  const TITLES = {
    "/shard-game/": ["怪奇碎晶", "Shards"],
    "/shard-game/simulator/": ["怪奇碎晶 · 模拟器", "Simulator"],
    "/shard-game/shape-sandbox/": ["怪奇碎晶 · 形态沙盒", "Shard Shape Sandbox"],
    "/shard-game/moon-sandbox/": ["怪奇碎晶 · 月球沙盒", "Moon Sandbox"],
    "/shard-game/storybook/": ["怪奇碎晶 · 组件库", "Component Gallery"],
  };

  const DICT = {
    // ===== 游戏名 / 通用名词 =====
    "Shards": "碎晶",
    "Shard": "碎晶",
    "Ship": "飞船",
    "Outpost": "前哨站",
    "Moon": "月球",
    "Moons": "月球",
    "Moonbase": "月球基地",
    "Simulator": "模拟器",
    "Sparkle": "星芒",
    "Sparkles": "星芒",
    "Bonk": "爆鸣",
    "Bonks": "爆鸣",
    "Automation": "自动化",
    "Sandboxes": "沙盒",
    "Shape Sandbox": "形态沙盒",
    "Moon Sandbox": "月球沙盒",
    "Roadmap": "路线图",
    "Coming Soon": "即将推出",

    // ===== 首页 =====
    "Grow Shards and Collect Money.": "培育碎晶，收集财富。",
    "Start New Simulator": "开始新模拟器",
    "Finish Simulator": "完成模拟器",
    "to unlock.": "后解锁。",
    "Locked": "未解锁",
    "Continue": "继续",
    "Completed Simulators": "已完成的模拟器",
    "This will clear the current simulator": "这将清除当前模拟器",
    "When you've mastered the simulator, we'll let you take a crack at a real moon.": "当你精通模拟器后，我们就会让你去真正的月球上大显身手。",
    "Your previous simulator run will be used to automate Moons": "你上一次的模拟器通关记录将用于自动化月球",
    "Investigate": "前往探索",
    "Share Game": "分享游戏",
    "Contact": "联系方式",
    "If you like the game, send me a quick email.": "如果你喜欢这款游戏，欢迎给我发封简短的邮件。",
    "If I get enough interest, I'll start a Discord.": "如果感兴趣的人够多，我会开一个 Discord 频道。",
    "Shards and Moons can get pretty crazy.": "碎晶和月球可以变得相当疯狂。",
    "Play around with the settings to find your favourites.": "随便调整设置，找出你最喜欢的组合。",
    "Dev Stuff": "开发内容",
    "Components": "组件库",
    "Prototype": "原型",
    "Clear all local data": "清除全部本地数据",

    // ===== 首页 · 路线图 =====
    "Dev Focus": "开发重点",
    "Besides general tweaks and bug fixes, the main dev focuses are:": "除了常规调整和错误修复，主要开发重点如下：",
    "Fixing the ship path height around the moon.": "修复飞船在月球周围的路径高度。",
    "Adding Mutliple Ships and Grabbers to up the overall collection rate.": "增加多艘飞船和抓取器，提高整体收集效率。",
    "Question for Players": "想请教玩家的问题",
    "What should the Sparkle and Bonk currency do?": "星芒和爆鸣这两种货币应该有什么用途？",
    "They could be used as Shard bonuses, either with an upgrade purchase or just by having them.": "它们可以用作碎晶加成——无论是通过购买升级获得，还是仅仅持有即可生效。",
    "Upgrade Engine": "升级系统",
    "Lots of upgrades are planned for Shard growth and Collection.": "我们计划为碎晶生长和收集推出大量升级。",
    "Complexity / Branch upgrades.": "复杂度 / 分枝升级。",
    "Make components from shards and branches.": "用碎晶和分枝制造组件。",
    "Smarter Ship shard selection and pathmaking.": "让飞船更智能地选择碎晶和规划路径。",
    "Ship weight limit upgrades.": "飞船载重上限升级。",
    "Outpost filling / collection upgrades.": "前哨站填充 / 收集升级。",
    "Larger outposts with multiple ships.": "拥有多艘飞船的更大前哨站。",
    "A neighbourhood of Moons with nearby players.": "由附近玩家共同组成的一片月球街区。",
    "Sub-moons for your moons. They help with the prevailing (below)": "你的月球可以拥有卫星月球，它们会协助「盛行之力」（见下文）",
    "Moons have limited shard material, buy new ones when they run out.": "月球上的碎晶原料有限，用完后可以购买新的月球。",
    "Moon critters will eat your shards. Fight them off with different critters.": "月球生物会吃掉你的碎晶，用不同的生物把它们赶走。",
    "Prevailing": "盛行之力",
    "The essence of nearby shards floats all around you.": "附近碎晶的精粹漂浮在你四周。",
    "The prevailing can help or hinder your shard's growth.": "盛行之力既能促进，也能阻碍你的碎晶生长。",
    "Different shard shapes and colors have different uses.": "不同形状和颜色的碎晶各有用途。",
    "Building or Fighting": "建造还是战斗",
    "Work together with your neighbours. Or not.": "与邻居携手合作——或者不合作。",
    "Build mega-projects to help your prevailing.": "建造巨型工程来增强你的盛行之力。",
    "Hijack other mega-projects and moons to suit your needs.": "劫持其他巨型工程和月球，让它们为你所用。",
    "Random Tweaks and Additions": "零散调整与新增内容",
    "Sparkle and Bonk Currency. Need to decide how they are spent.": "星芒与爆鸣货币：需要确定它们的消耗方式。",
    "Shard decay: too many loose shards start to act weird.": "碎晶衰变：散落的碎晶太多时会开始出现异常。",
    "remote QR code": "远程访问二维码",

    // ===== 模拟器 · 主按钮 / 弹窗标题 =====
    "home": "主页",
    "KICK": "踢击",
    "Kick": "踢击",
    "BOOST": "强化",
    "COLLECT": "收集",
    "Collect": "收集",
    "collecting...": "收集中…",
    "Enable Auto-Kick": "启用自动踢击",
    "Enable Auto-Collect": "启用自动收集",
    "AUTO-KICK": "自动踢击",
    "AUTO-COLLECT": "自动收集",
    "ENABLED": "已启用",
    "Üpgrades": "升级",
    "Ðata": "数据",
    "Ræset": "重置",
    "Reset": "重置",
    "Settings": "设置",
    "Currency": "货币",
    "Debug": "调试",
    "Add Currency": "添加货币",
    "Show": "显示",
    "Hide": "隐藏",
    "Reset Button": "重置按钮",
    "Heightfield": "高度场",
    "Flight Paths": "飞行路径",
    "Show Heightfield": "显示高度场",
    "Show Flight Paths": "显示飞行路径",
    "Hide Heightfield": "隐藏高度场",
    "Hide Flight Paths": "隐藏飞行路径",
    "Show Reset Button": "显示重置按钮",
    "Hide Reset Button": "隐藏重置按钮",
    "Clear all data": "清除全部数据",
    "Clear calibration": "清除校准数据",
    "Clear all upgrades": "清除全部升级",
    "Clear all currency": "清除全部货币",
    "Clear user stats": "清除用户统计",
    "Clear onboarding": "清除新手引导",
    "Delete current simulator": "删除当前模拟器",
    "Delete all data": "删除全部数据",
    "ON": "开启",
    "OFF": "关闭",
    "Yes": "是",
    "Back to Home": "返回主页",

    // ===== 模拟器 · 数据弹窗 =====
    "Simulator Settings": "模拟器设置",
    "Simulator Stats": "模拟器统计",
    "User Stats": "用户统计",
    "Shards on Moon": "月球碎晶数",
    "Contamination": "污染值",
    "Exploded Shard Value": "爆炸碎晶价值",
    "Boost Kicks": "强化踢击",
    "Manual Complete Kicks": "手动完成踢击",
    "Auto Complete Kicks": "自动完成踢击",
    "Shards Manually Collected": "手动收集碎晶数",
    "Shards Auto Collected": "自动收集碎晶数",
    "Total Shards Collected": "累计收集碎晶",
    "Total Shard Value": "累计碎晶价值",
    "Upgrades Purchased": "已购升级",
    "Upgrade Purchase Value": "升级购买总额",
    "Shard Earned": "获得碎晶",
    "Sparkle Earned": "获得星芒",
    "Bonk Earned": "获得爆鸣",
    "§hards": "碎晶统计",
    "On Surface": "地表",
    "Awake Bodies": "活动刚体",

    // ===== 模拟器 · 升级弹窗 =====
    "Shard Min Value": "碎晶最低价值",
    "Shard Max Value": "碎晶最高价值",
    "Shard Calibration": "碎晶校准度",
    "Shard Current Value": "碎晶当前价值",
    "Projected / min": "预计 / 分钟",
    "Actual / min (last 3 shards)": "实际 / 分钟（最近 3 颗碎晶）",
    "Actual / min (last 3 deliveries)": "实际 / 分钟（最近 3 次交付）",
    "Delivered / min": "交付 / 分钟",
    "Growth Rate": "生长速率",
    "Shard Density": "碎晶密度",
    "Shard Width": "碎晶宽度",
    "Shard Height": "碎晶高度",
    "Grabber Speed": "抓取器速度",
    "Ship Top Speed": "飞船最高速度",
    "Ship Acceleration": "飞船加速度",
    "Grabber Count": "抓取器数量",
    "Top Speed": "最高速度",
    "Acceleration": "加速度",
    "Calibration": "校准",
    "Density": "密度",
    "Width": "宽度",
    "Height": "高度",
    "Level": "等级",
    "Lvl": "等级",
    "Cal.": "校准",
    "Auto Kick": "自动踢击",
    "Auto Collect": "自动收集",
    "Purchase": "购买",
    "Automatically kicks the shard when growth is complete.": "碎晶生长完成后自动踢击。",
    "Automatically collects shards from the moon.": "自动从月球上收集碎晶。",
    "Increases the speed at which the shard grows.": "提高碎晶的生长速度。",
    "Increases the opacity and solidity of the hardened shard crystal.": "提高硬化碎晶的不透明度与坚固度。",
    "Increases the width of the shard core.": "增加碎晶核心的宽度。",
    "Increases the height of the shard core.": "增加碎晶核心的高度。",
    "Increases the speed at which the grabber lowers and raises.": "提高抓取器下降和上升的速度。",
    "Increases the maximum flight speed of the collector ship.": "提高收集飞船的最高飞行速度。",
    "Increases how quickly the collector ship reaches top speed.": "提高收集飞船达到最高速度的加速度。",
    "Adds additional grabbers to the collector ship.": "为收集飞船增加额外的抓取器。",
    "% calibration required for auto-kick": "% 校准即可启用自动踢击",

    // ===== 模拟器 · 实体详情面板 =====
    "Growth Platform": "生长平台",
    "Volume": "体积",
    "Opacity": "不透明度",
    "Value": "价值",
    "Impurities": "杂质",
    "Contaminated": "受污染",
    "Collisions": "碰撞次数",
    "Exploded": "已爆炸",
    "Following": "跟随中",
    "Status": "状态",
    "Instance": "实例",
    "Base Disc": "底盘",
    "Disc": "圆盘",
    "Ring": "环",

    // ===== 模拟器 · 完成弹窗 / 确认 =====
    "Simulator Complete": "模拟器完成",
    "Reached": "目标达成",
    "Duration": "用时",
    "Impurity!": "杂质！",
    "Contaminated!": "已污染！",
    "Fully Calibrated!": "校准完成！",

    // ===== 模拟器 · 新手提示 =====
    "Long press [KICK] to kick harder and calibrate Growth Platform.": "长按 [KICK] 可以更用力地踢击，同时校准生长平台。",
    "Calibrated shards are worth more.": "校准度越高的碎晶越值钱。",
    "Don't kick too hard!": "别踢得太用力！",
    "Click or press [1] for shard details.": "点击或按 [1] 查看碎晶详情。",
    "Press again to rotate through shards.": "再次按下可轮换查看下一颗碎晶。",
    "Collect § from Shards": "从碎晶中收集 §",
    "Time your kicks to collect ¤": "把握踢击时机，收集 ¤",
    "Hit the ship to collect ß": "撞击飞船，收集 ß",
    "Click or press [2] to target the ship.": "点击或按 [2] 锁定飞船。",
    "[click to dismiss]": "[点击关闭]",

    // ===== 形态沙盒 =====
    "refresh": "刷新",
    "Shard Properties": "碎晶属性",
    "Core Width": "核心宽度",
    "Core Height": "核心高度",
    "Core Complexity": "核心复杂度",
    "Core Node Size": "核心节点大小",
    "Branch Count": "分枝数量",
    "Branch Segments": "分枝段数",
    "Branch Length": "分枝长度",
    "Twig Count": "细枝数量",
    "Twig Angle": "细枝角度",
    "Twig Rotation": "细枝旋转",
    "Twig Recursion": "细枝递归",
    "Max Complexity": "最大复杂度",
    "Ripple Amplitude (1 - cal)": "波纹振幅（1 - 校准）",
    "Ripple Bumps": "波纹凸起数",
    "Ripple Angle": "波纹角度",
    "Ripple Jitter": "波纹抖动",
    "Ribbon Twist": "缎带扭转",
    "Ribbon Wave": "缎带波动",
    "Lanes Strength": "通道强度",
    "Lanes Count": "通道数量",
    "Lanes Wiggle": "通道摆动",
    "Lanes Blur": "通道模糊",
    "Even": "均分",
    "Golden": "黄金角",
    "Fixed": "固定",
    "Random": "随机",

    // ===== 月球沙盒 =====
    "Moon Properties": "月球属性",
    "Open seed in new tab": "在新标签页中打开该种子",
    "Debug Overlay": "调试叠加层",
    "Steepness": "陡峭度",
    "Complexity": "复杂度",
    "Octaves": "倍频数",
    "Persistence": "持续度",
    "Lacunarity": "间隙度",
    "Crater Count": "陨石坑数量",
    "Crater Depth": "陨石坑深度",
    "Rock Count": "岩石数量",
    "Elevation Displacement": "高程位移",
    "Blackness": "暗度",
    "Low Threshold": "低阈值",
    "High Threshold": "高阈值",
    "Smoothness": "平滑度",
    "Elevation Depth": "高程深度",
    "Elevation Height": "高程高度",

    // ===== 组件库 =====
    "Component Gallery": "组件库",
    "Title": "标题",
    "Default (Science Gothic)": "默认（Science Gothic）",
    "Heading": "标题",
    "Subheading": "副标题",
    "Condensed": "窄体",
    "Muted": "弱化",
    "Secondary (Space Mono)": "次要（Space Mono）",
    "Text": "文本",
    "Label": "标签",
    "Name": "名称",
    "Hint": "提示",
    "Button": "按钮",
    "Default": "默认",
    "Bordered": "描边",
    "Disabled": "禁用",
    "Inert": "惰性",
    "Confirm / Upgrade": "确认 / 升级",
    "Button (xl)": "按钮（XL）",
    "Press Me": "按我试试",
    "Level Select / Toggle": "等级选择 / 开关",
    "Slider": "滑块",
    "Branch Density": "分枝密度",
    "Modal": "模态框",
    "Open Modal": "打开模态框",
    "Example Modal": "示例模态框",
    "Modal content goes here.": "这里是模态框内容。",
    "TextPopup": "文本弹窗",
    "info": "信息",
    "action": "操作",
    "currency": "货币",
    "currency-negative": "货币负值",
    "timed": "限时",
    "Dismiss": "关闭",
  };

  const state = { lang: ZH, applying: false };
  const textState = new WeakMap();
  const attrState = new WeakMap();
  const ATTRS = ["aria-label", "title", "alt"];
  const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TITLE", "TEXTAREA", "CODE", "PRE"]);
  const OBS_OPTS = {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ATTRS,
  };
  let observer = null;

  // ---------- 基础工具 ----------
  function readLang() {
    try {
      return localStorage.getItem(LANG_KEY) === EN ? EN : ZH;
    } catch (e) {
      return ZH;
    }
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (e) {
      /* 隐私模式等场景忽略 */
    }
  }

  function pageKey() {
    let p = location.pathname || "/";
    if (p.endsWith("/index.html")) p = p.slice(0, -"index.html".length);
    if (!p.endsWith("/")) p += "/";
    return p;
  }

  function updateTitle() {
    const pair = TITLES[pageKey()];
    if (pair) document.title = state.lang === ZH ? pair[0] : pair[1];
  }

  function isIgnored(el) {
    return !!(el && el.closest && el.closest("[data-zh-ignore]"));
  }

  function translateDuration(raw) {
    const s = raw.trim();
    if (!/^\d+\s*[hms](?:\s*\d+\s*[hms])*$/.test(s)) return null;
    const parts = s.match(/\d+\s*[hms]/g);
    if (!parts) return null;
    const unit = { h: "小时", m: "分", s: "秒" };
    return parts
      .map((part) => {
        const m = part.match(/(\d+)\s*([hms])/);
        return m[1] + unit[m[2]];
      })
      .join(" ");
  }

  // ---------- 规则与词典 ----------
  function lookupCore(core, ctx) {
    // 首页 <h1 class="title">Shards</h1> 是游戏名
    if (core === "Shards" && ctx && ctx.node && ctx.node.parentElement) {
      const pe = ctx.node.parentElement;
      if (pe.tagName === "H1" && pe.classList.contains("title")) return "怪奇碎晶";
    }
    if (Object.prototype.hasOwnProperty.call(DICT, core)) return DICT[core];

    let m;
    if ((m = core.match(/^Simulator (§[\d,.]+)$/))) return "模拟器 " + m[1];
    if ((m = core.match(/^Continue (§[\d,.]+) Simulator$/))) return "继续模拟器 " + m[1];
    if ((m = core.match(/^Finish Simulator (§[\d,.]+) to unlock\.$/))) return "完成模拟器 " + m[1] + " 后解锁。";
    if ((m = core.match(/^(.+) Reached$/))) return m[1] + " 目标达成";
    if ((m = core.match(/^Purchase (Shard|Ship|Outpost) (\d+)$/))) return "购买" + DICT[m[1]] + " " + m[2];
    if ((m = core.match(/^(Shard|Ship|Outpost|Growth Platform) (\d+)$/))) return DICT[m[1]] + " " + m[2];
    if ((m = core.match(/^Lvl (\d+)$/))) return "等级 " + m[1];
    if ((m = core.match(/^Select growth platform (\d+)$/))) return "选择生长平台 " + m[1];
    if ((m = core.match(/^Seed: (\d+) \(G to generate\)$/))) return "种子：" + m[1] + "（按 G 生成）";
    if ((m = core.match(/^(\d+)% calibration required for auto-kick$/))) return m[1] + "% 校准即可启用自动踢击";
    if ((m = core.match(/^Actual \/ min \(last (\d+) shards\)$/))) return "实际 / 分钟（最近 " + m[1] + " 颗碎晶）";
    if ((m = core.match(/^Actual \/ min \(last (\d+) deliveries\)$/))) return "实际 / 分钟（最近 " + m[1] + " 次交付）";
    if ((m = core.match(/^(\d{4}\/\d{2}\/\d{2}) in (.+)$/))) {
      const d = translateDuration(m[2]);
      if (d) return m[1] + "，用时 " + d;
    }

    // 形态沙盒多行统计的单行
    if ((m = core.match(/^Core Volume: ([\d.,]+)$/))) return "核心体积：" + m[1];
    if ((m = core.match(/^Node Volume: ([\d.,]+)$/))) return "节点体积：" + m[1];
    if ((m = core.match(/^Branch Volume: ([\d.,]+)$/))) return "分枝体积：" + m[1];
    if ((m = core.match(/^Total Volume: ([\d.,]+)$/))) return "总体积：" + m[1];
    if ((m = core.match(/^Core Scale Y: ([\d.,-]+)$/))) return "核心 Y 缩放：" + m[1];
    if ((m = core.match(/^Core Complexity: (\d+) \| Branch Complexity: (\d+) \| Intersections: (\d+)$/))) {
      return "核心复杂度：" + m[1] + " | 分枝复杂度：" + m[2] + " | 相交数：" + m[3];
    }

    const dur = translateDuration(core);
    if (dur) return dur;
    return null;
  }

  function translateRaw(raw, ctx) {
    if (raw == null) return null;
    const str = String(raw);
    if (!str.trim()) return null;

    // 多行文本节点（形态沙盒统计）逐行翻译
    if (str.indexOf("\n") !== -1) {
      let changed = false;
      const out = str.split("\n").map((line) => {
        if (!line.trim()) return line;
        const prefix = line.match(/^\s*/)[0];
        const suffix = line.match(/\s*$/)[0];
        const core = line.trim();
        const t = lookupCore(core, ctx);
        if (t == null || t === core) return line;
        changed = true;
        return prefix + t + suffix;
      });
      return changed ? out.join("\n") : null;
    }

    const core = str.trim();

    // 首页「继续」按钮：React 把文案拆成 "Continue " / "§5,000" / " Simulator" 三个文本节点，
    // 这里把首尾两个静态片段重新分配，得到「继续模拟器 §5,000」的自然语序。
    if (ctx && ctx.node) {
      const pe = ctx.node.parentElement;
      if (pe && pe.closest && pe.closest(".simulator-panel__continue button")) {
        const parts = Array.from(pe.childNodes).filter((n) => n.nodeType === 3 && n.nodeValue.trim());
        if (core === "Continue" && parts[0] === ctx.node) return "继续模拟器 ";
        if (core === "Simulator" && parts[parts.length - 1] === ctx.node) return "";
      }
    }

    // 首页已完成列表：日期 + " in " + 时长（三个相邻文本节点）
    if (core === "in" && ctx && ctx.dateIn) return "，用时 ";

    const t = lookupCore(core, ctx);
    if (t == null || t === core) return null;

    let prefix = str.match(/^\s*/)[0];
    const suffix = str.match(/\s*$/)[0];

    // "Hide" + " Reset Button"（React 文本节点拆分为两个）拼接时不留空格
    if (
      prefix &&
      /^(Reset Button|Heightfield|Flight Paths)$/.test(core) &&
      ctx &&
      ctx.prevText &&
      /^(Hide|Show|隐藏|显示)$/.test(ctx.prevText)
    ) {
      prefix = "";
    }
    return prefix + t + suffix;
  }

  // ---------- 上下文 ----------
  function getPreviousText(node) {
    let p = node.previousSibling;
    while (p) {
      if (p.nodeType === 3) {
        const t = p.nodeValue.trim();
        if (t) return t;
      } else if (p.nodeType === 1) {
        if (p.hasAttribute && p.hasAttribute("data-zh-ignore")) return "";
        const t = (p.textContent || "").trim();
        if (t) return t;
      }
      p = p.previousSibling;
    }
    return "";
  }

  function makeCtx(node) {
    const prevText = getPreviousText(node);
    const ctx = { node, prevText, dateIn: false };
    if (
      node.nodeValue &&
      node.nodeValue.trim() === "in" &&
      /^\d{4}\/\d{2}\/\d{2}$/.test(prevText) &&
      node.parentElement &&
      node.parentElement.classList.contains("text--hint")
    ) {
      ctx.dateIn = true;
    }
    return ctx;
  }

  // ---------- 文本节点处理 ----------
  function processTextNode(node) {
    if (!node || node.nodeType !== 3) return;
    const pe = node.parentElement;
    if (!pe || SKIP_TAGS.has(pe.tagName) || isIgnored(pe)) return;

    const cur = node.nodeValue;
    if (cur == null || !cur.trim()) return;

    let rec = textState.get(node);
    if (!rec) {
      rec = { orig: cur, written: cur };
      textState.set(node, rec);
    } else if (cur !== rec.written) {
      // React 等外部代码更新了该节点
      rec.orig = cur;
      rec.written = cur;
    }
    if (state.lang !== ZH) return;

    const out = translateRaw(cur, makeCtx(node));
    if (out != null && out !== cur) {
      node.nodeValue = out;
      rec.written = out;
    } else {
      rec.written = cur;
    }
  }

  function restoreTextNode(node) {
    if (!node || node.nodeType !== 3) return;
    const rec = textState.get(node);
    if (!rec) return;
    if (node.nodeValue !== rec.orig) node.nodeValue = rec.orig;
    rec.written = rec.orig;
  }

  // ---------- 属性处理 ----------
  function processAttr(el, name) {
    if (!el || el.nodeType !== 1 || isIgnored(el)) return;
    if (!el.hasAttribute(name)) return;
    const cur = el.getAttribute(name);
    if (cur == null || !cur.trim()) return;

    let map = attrState.get(el);
    if (!map) {
      map = new Map();
      attrState.set(el, map);
    }
    let rec = map.get(name);
    if (!rec) {
      rec = { orig: cur, written: cur };
      map.set(name, rec);
    } else if (cur !== rec.written) {
      rec.orig = cur;
      rec.written = cur;
    }
    if (state.lang !== ZH) return;

    const out = translateRaw(cur, { node: null, el, prevText: "" });
    if (out != null && out !== cur) {
      el.setAttribute(name, out);
      rec.written = out;
    }
  }

  function restoreAttr(el, name) {
    if (!el || el.nodeType !== 1) return;
    const map = attrState.get(el);
    if (!map) return;
    const rec = map.get(name);
    if (!rec) return;
    if (el.getAttribute(name) !== rec.orig) el.setAttribute(name, rec.orig);
    rec.written = rec.orig;
  }

  function processAttrsOn(el) {
    for (const name of ATTRS) {
      if (el.hasAttribute && el.hasAttribute(name)) processAttr(el, name);
    }
  }

  // ---------- 遍历 ----------
  function walkText(root, fn) {
    if (!root) return;
    if (root.nodeType === 3) {
      fn(root);
      return;
    }
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        const pe = n.parentElement;
        if (!pe || SKIP_TAGS.has(pe.tagName) || isIgnored(pe)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    let n;
    while ((n = walker.nextNode())) fn(n);
  }

  function processRoot(root) {
    if (!root) return;
    if (root.nodeType === 3) {
      processTextNode(root);
      return;
    }
    walkText(root, processTextNode);
    if (root.nodeType === 1) {
      processAttrsOn(root);
      root.querySelectorAll("[aria-label], [title], [alt]").forEach(processAttrsOn);
    } else if (root.querySelectorAll) {
      root.querySelectorAll("[aria-label], [title], [alt]").forEach(processAttrsOn);
    }
  }

  function restoreRoot(root) {
    if (!root) return;
    if (root.nodeType === 3) {
      restoreTextNode(root);
      return;
    }
    walkText(root, restoreTextNode);
    const list = [];
    if (root.nodeType === 1) list.push(root);
    if (root.querySelectorAll) root.querySelectorAll("[aria-label], [title], [alt]").forEach((el) => list.push(el));
    for (const el of list) {
      for (const name of ATTRS) {
        if (el.hasAttribute && el.hasAttribute(name)) restoreAttr(el, name);
      }
    }
  }

  // ---------- 设置面板语言入口 ----------
  function injectStyle() {
    if (document.getElementById("zh-overlay-style")) return;
    const style = document.createElement("style");
    style.id = "zh-overlay-style";
    style.setAttribute("data-zh-ignore", "");
    style.textContent =
      'html[lang="zh-CN"]{--font-primary:"Science Gothic","PingFang SC","Microsoft YaHei","Noto Sans SC","Noto Sans CJK SC",sans-serif;--font-secondary:"Space Mono","PingFang SC","Microsoft YaHei","Noto Sans SC","Noto Sans CJK SC",monospace;}' +
      ".zh-lang-btn{flex:1 1 0%;min-width:92px;}" +
      ".zh-lang-field .text--label{letter-spacing:.02em;}" +
      'html[lang="zh-CN"] .action-panel__auto-button{padding-left:4px;padding-right:4px;white-space:nowrap;}';
    (document.head || document.documentElement).appendChild(style);
  }

  function makeLangField() {
    const field = document.createElement("div");
    field.className = "modal-field zh-lang-field";
    field.setAttribute("data-zh-ignore", "");

    const label = document.createElement("span");
    label.className = "text--label";
    label.setAttribute("data-zh-ignore", "");
    label.textContent = "界面语言 / Language";

    const row = document.createElement("div");
    row.className = "modal-button-row";
    row.setAttribute("data-zh-ignore", "");

    const zhBtn = document.createElement("button");
    zhBtn.type = "button";
    zhBtn.className = "button zh-lang-btn";
    zhBtn.setAttribute("data-zh-lang", ZH);
    zhBtn.setAttribute("data-zh-ignore", "");
    zhBtn.textContent = "简体中文";

    const enBtn = document.createElement("button");
    enBtn.type = "button";
    enBtn.className = "button zh-lang-btn";
    enBtn.setAttribute("data-zh-lang", EN);
    enBtn.setAttribute("data-zh-ignore", "");
    enBtn.textContent = "English";

    row.appendChild(zhBtn);
    row.appendChild(enBtn);
    field.appendChild(label);
    field.appendChild(row);
    return field;
  }

  function ensureLangField() {
    const modals = document.querySelectorAll(".modal-content");
    for (const modal of modals) {
      const inner = modal.querySelector(".modal-inner");
      if (!inner) continue;
      let field = inner.querySelector(":scope > .zh-lang-field");
      if (!field) {
        // 本地 localhost 下，数据弹窗保留原版 Dev 用的 Settings / 设置 区块，语言入口跟随其后
        const fields = Array.from(inner.querySelectorAll(":scope > .modal-field"));
        const target = fields.find((f) => {
          if (f.classList.contains("zh-lang-field")) return false;
          const directLabel = Array.from(f.children).find((c) => c.classList && c.classList.contains("text--label"));
          return directLabel && /^(settings|设置)$/i.test(directLabel.textContent.trim());
        });
        if (target) {
          field = makeLangField();
          target.insertAdjacentElement("afterend", field);
        } else {
          // 线上（非 localhost）原版 isLocalhost 会隐藏 Settings / Currency / Debug 区块，
          // 此时把语言入口追加到数据弹窗内容底部（仍是游戏的设置弹窗内，不添加悬浮按钮）
          const title = modal.querySelector(".modal-title-row h2");
          const titleText = title ? title.textContent.trim() : "";
          const isDataModal =
            fields.length > 0 &&
            (/^(Ðata|数据)$/i.test(titleText) ||
              inner.textContent.includes("删除当前模拟器") ||
              inner.textContent.includes("Delete current simulator"));
          if (!isDataModal) continue;
          field = makeLangField();
          inner.appendChild(field);
        }
      }
      for (const btn of field.querySelectorAll(".zh-lang-btn")) {
        const active = btn.getAttribute("data-zh-lang") === state.lang;
        btn.classList.toggle("button--active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      }
    }
  }

  function onDocumentClick(e) {
    const target = e.target;
    if (!target || !target.closest) return;
    const btn = target.closest(".zh-lang-btn");
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    const next = btn.getAttribute("data-zh-lang") === EN ? EN : ZH;
    if (next !== state.lang) setLanguage(next, true);
  }

  // ---------- 语言应用 ----------
  function setLanguage(lang, persist) {
    state.lang = lang === EN ? EN : ZH;
    if (persist !== false) saveLang(state.lang);

    state.applying = true;
    if (observer) observer.disconnect();
    try {
      document.documentElement.lang = state.lang === ZH ? "zh-CN" : "en";
      updateTitle();
      if (state.lang === ZH) processRoot(document.documentElement);
      else restoreRoot(document.documentElement);
      ensureLangField();
    } finally {
      state.applying = false;
      if (observer) observer.observe(document.documentElement, OBS_OPTS);
    }
  }

  function onMutations(records) {
    if (state.applying) return;
    state.applying = true;
    if (observer) observer.disconnect();
    try {
      if (state.lang === ZH) {
        for (const rec of records) {
          if (rec.type === "childList") {
            for (const n of rec.addedNodes) {
              if (n.nodeType === 3) processTextNode(n);
              else if (n.nodeType === 1 && !isIgnored(n)) processRoot(n);
            }
          } else if (rec.type === "characterData") {
            processTextNode(rec.target);
          } else if (rec.type === "attributes") {
            processAttr(rec.target, rec.attributeName);
          }
        }
      }
      ensureLangField();
    } finally {
      state.applying = false;
      if (observer) observer.observe(document.documentElement, OBS_OPTS);
    }
  }

  function init() {
    injectStyle();
    state.lang = readLang();
    observer = new MutationObserver(onMutations);
    document.addEventListener("click", onDocumentClick, true);
    setLanguage(state.lang, false);

    // 调试 / 验收接口（只读数据 + 切换语言）
    window.__SHARDS_ZH__ = {
      get lang() {
        return state.lang;
      },
      dict: DICT,
      titles: TITLES,
      translate(raw, ctx) {
        return translateRaw(raw, ctx || { prevText: "" });
      },
      setLanguage(lang) {
        setLanguage(lang === EN ? EN : ZH, true);
      },
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
