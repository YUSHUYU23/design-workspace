(function () {
  "use strict";

  const STORAGE_KEY = "local.design-atelier.library.v1";
  const LEGACY_STORAGE_KEYS = [
    "dsh.design-atelier.library.v2",
    "dsh.design-atelier.records.v1",
  ];
  const MEDIA_DB_NAME = "dsh.design-atelier.media";
  const MEDIA_STORE = "assets";
  const MAX_TAGS = 8;
  const MAX_MEDIA = 20;
  const MAX_CHAPTERS = 500;

  const BUILTIN_CATEGORIES = [
    {
      id: "painting",
      name: "绘画作品",
      short: "绘画",
      en: "PAINTING",
      mark: "绘",
      color: "#6f96c8",
      base: "#1b2b3e",
      accent: "#7ea5d4",
      glow: "#bcd4ee",
      desc: "色彩、笔触与纸面之间的实验。",
    },
    {
      id: "novel",
      name: "小说作品",
      short: "小说",
      en: "FICTION",
      mark: "文",
      color: "#8c95a5",
      base: "#252931",
      accent: "#9aa6b8",
      glow: "#e0e5ec",
      desc: "长篇、短篇与仍在生长的叙事。",
    },
    {
      id: "photography",
      name: "摄影作品",
      short: "摄影",
      en: "PHOTOGRAPHY",
      mark: "影",
      color: "#7c8fa0",
      base: "#1e2931",
      accent: "#8fa7b8",
      glow: "#d5e0e6",
      desc: "光线停留的瞬间与城市观察。",
    },
    {
      id: "video",
      name: "视频剪辑",
      short: "视频",
      en: "FILM & VIDEO",
      mark: "剪",
      color: "#5f78c4",
      base: "#1a2338",
      accent: "#728bce",
      glow: "#b9c8f2",
      desc: "剪辑、调色与动态影像的集合。",
    },
    {
      id: "music",
      name: "原创音乐",
      short: "音乐",
      en: "ORIGINAL MUSIC",
      mark: "音",
      color: "#7c79b8",
      base: "#26253b",
      accent: "#9694d2",
      glow: "#d3d1f3",
      desc: "旋律、编曲和声音设计的留档。",
    },
    {
      id: "architecture",
      name: "建筑与景观",
      short: "建筑",
      en: "ARCHITECTURE",
      mark: "筑",
      color: "#6f928c",
      base: "#21302e",
      accent: "#87a9a3",
      glow: "#cfe1dd",
      desc: "建筑、景观与空间构想的图纸。",
    },
    {
      id: "craft",
      name: "手工制品",
      short: "手作",
      en: "CRAFT",
      mark: "作",
      color: "#9a8f86",
      base: "#2a2522",
      accent: "#b0a49a",
      glow: "#e6ddd5",
      desc: "陶土、织物、木作与双手留下的痕迹。",
    },
    {
      id: "character",
      name: "人物作品",
      short: "人物",
      en: "CHARACTER",
      mark: "人",
      color: "#c47d6a",
      base: "#33211d",
      accent: "#d59a87",
      glow: "#f3d7cd",
      desc: "角色、人设与故事人物的设定档案。",
    },
  ];

  const TONE_PALETTE = [
    { color: "#6f96c8", base: "#1b2b3e", accent: "#7ea5d4", glow: "#bcd4ee" },
    { color: "#8c95a5", base: "#252931", accent: "#9aa6b8", glow: "#e0e5ec" },
    { color: "#7c8fa0", base: "#1e2931", accent: "#8fa7b8", glow: "#d5e0e6" },
    { color: "#5f78c4", base: "#1a2338", accent: "#728bce", glow: "#b9c8f2" },
    { color: "#7c79b8", base: "#26253b", accent: "#9694d2", glow: "#d3d1f3" },
    { color: "#6f928c", base: "#21302e", accent: "#87a9a3", glow: "#cfe1dd" },
    { color: "#9a8f86", base: "#2a2522", accent: "#b0a49a", glow: "#e6ddd5" },
    { color: "#c47d6a", base: "#33211d", accent: "#d59a87", glow: "#f3d7cd" },
  ];

  const ICONS = {
    archive:
      '<path d="M4 7.5h16v12H4z"/><path d="M3 4.5h18v3H3z"/><path d="M9 11h6"/>',
    grid:
      '<rect x="3.5" y="3.5" width="7" height="7" rx="1"/><rect x="13.5" y="3.5" width="7" height="7" rx="1"/><rect x="3.5" y="13.5" width="7" height="7" rx="1"/><rect x="13.5" y="13.5" width="7" height="7" rx="1"/>',
    folder:
      '<path d="M3.5 6.5h6l2-2h9v15h-17z"/><path d="M3.5 9h17"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    settings:
      '<circle cx="12" cy="12" r="3"/><path d="M19 13.5v-3l-2-.7-.8-1.9 1-1.9-2.1-2.1-1.9 1-1.9-.8L10.5 2h-3l-.7 2-1.9.8-1.9-1L.9 5.9l1 1.9-.8 1.9-2 .8v3l2 .7.8 1.9-1 1.9L3 20.1l1.9-1 1.9.8.7 2h3l.7-2 1.9-.8 1.9 1 2.1-2.1-1-1.9.8-1.9z" transform="translate(2.1 0) scale(.82)"/>',
    edit:
      '<path d="m4 20 4.2-1 10.3-10.3a2.1 2.1 0 0 0-3-3L5.2 16z"/><path d="m14.8 6.4 3 3"/>',
    trash:
      '<path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5"/>',
    download:
      '<path d="M12 3v12M7.5 10.5 12 15l4.5-4.5M4 20h16"/>',
    upload:
      '<path d="M12 16V4M7.5 8.5 12 4l4.5 4.5M4 20h16"/>',
    chevronLeft: '<path d="m15 18-6-6 6-6"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    arrowUp: '<path d="M12 19V5M6.5 10.5 12 5l5.5 5.5"/>',
    arrowDown: '<path d="M12 5v14M6.5 13.5 12 19l5.5-5.5"/>',
    arrowRight: '<path d="M5 12h14M14 7l5 5-5 5"/>',
    image:
      '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m4 17 5-5 4 4 2-2 5 4"/>',
    video:
      '<rect x="3" y="5" width="13" height="14" rx="2"/><path d="m16 10 5-3v10l-5-3z"/>',
    audio:
      '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
    book:
      '<path d="M4 4.5h7a3 3 0 0 1 3 3V20a3 3 0 0 0-3-3H4z"/><path d="M20 4.5h-3a3 3 0 0 0-3 3V20a3 3 0 0 1 3-3h3z"/>',
    sliders:
      '<path d="M5 4v16M12 4v16M19 4v16"/><circle cx="5" cy="9" r="2" fill="currentColor" stroke="none"/><circle cx="12" cy="15" r="2" fill="currentColor" stroke="none"/><circle cx="19" cy="7" r="2" fill="currentColor" stroke="none"/>',
    spark:
      '<path d="m12 3 1.4 4.1L17.5 8 14 10.3 12 15l-1.9-4.7L6.5 8l4-1z"/><path d="m18 15 .7 2.3L21 18l-2.3.7L18 21l-.7-2.3L15 18l2.3-.7z"/>',
  };

  const CATEGORY_BY_ID = Object.fromEntries(
    BUILTIN_CATEGORIES.map((category) => [category.id, category]),
  );

  const state = {
    library: loadLibrary(),
    view: { type: "overview", id: "" },
    search: "",
    tag: "",
    sort: "publishedDesc",
    sidebarOpen: false,
    detail: null,
    reader: null,
    editor: null,
    projectEditor: null,
    categoryEditor: null,
    showCategories: false,
    confirm: null,
    pendingImport: null,
    assetUrls: new Map(),
    assetMeta: new Map(),
    focusSearch: false,
  };

  let mediaDbPromise = null;
  let toastTimer = 0;

  function uid(prefix) {
    const random = Math.random().toString(36).slice(2, 9);
    return `${prefix || "item"}-${Date.now().toString(36)}-${random}`;
  }

  function deepClone(value) {
    if (typeof structuredClone === "function") return structuredClone(value);
    return JSON.parse(JSON.stringify(value));
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function escapeXml(value) {
    return escapeHtml(value);
  }

  function safeColor(value, fallback) {
    const text = String(value || "");
    return /^#[0-9a-f]{6}$/i.test(text) ? text : fallback;
  }

  function icon(name, size) {
    const content = ICONS[name] || ICONS.archive;
    const dimension = Number(size) || 16;
    return `<svg width="${dimension}" height="${dimension}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${content}</svg>`;
  }

  function pad2(value) {
    return String(value).padStart(2, "0");
  }

  function dateInputValue(value) {
    const date = value ? new Date(value) : new Date();
    if (Number.isNaN(date.getTime())) return new Date().toISOString().slice(0, 10);
    return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
  }

  function formatDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "日期未定";
    return `${date.getFullYear()}.${pad2(date.getMonth() + 1)}.${pad2(date.getDate())}`;
  }

  function formatDateTime(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "未知";
    return `${formatDate(value)} ${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
  }

  function formatSize(bytes) {
    const value = Number(bytes);
    if (!Number.isFinite(value) || value <= 0) return "";
    if (value >= 1024 ** 3) return `${(value / 1024 ** 3).toFixed(1)} GB`;
    if (value >= 1024 ** 2) return `${(value / 1024 ** 2).toFixed(1)} MB`;
    return `${Math.max(1, Math.round(value / 1024))} KB`;
  }

  function normalizeTag(value) {
    return String(value || "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 20);
  }

  function parseTags(value) {
    const result = [];
    String(value || "")
      .split(/[,，、#]/)
      .forEach((tag) => {
        const clean = normalizeTag(tag);
        if (clean && !result.includes(clean) && result.length < MAX_TAGS) result.push(clean);
      });
    return result;
  }

  function mediaTypeFromMime(mime, name) {
    const type = String(mime || "").toLowerCase();
    if (type.startsWith("video/")) return "video";
    if (type.startsWith("audio/")) return "audio";
    if (type.startsWith("image/")) return "image";
    const extension = String(name || "")
      .toLowerCase()
      .split(/[?#]/)[0]
      .split(".")
      .pop();
    if (["mp4", "webm", "mov", "m4v", "ogv"].includes(extension)) return "video";
    if (["mp3", "wav", "ogg", "m4a", "aac", "flac"].includes(extension)) return "audio";
    return "image";
  }

  function mediaTypeLabel(type) {
    if (type === "video") return "视频";
    if (type === "audio") return "音频";
    return "图片 / GIF";
  }

  function chapterTitle(chapter, index) {
    return String(chapter && chapter.title ? chapter.title : `第${index + 1}章`).trim();
  }

  function countWords(text) {
    const value = String(text || "");
    const cjk = (value.match(/[\u3400-\u9fff]/g) || []).length;
    const latin = (value.match(/[A-Za-z0-9]+/g) || []).length;
    return cjk + latin;
  }

  function normalizeMedia(raw) {
    if (!raw || typeof raw !== "object") return null;
    const assetId = String(raw.assetId || "").trim().slice(0, 160);
    const url = String(raw.url || "").trim().slice(0, 2000);
    if (!assetId && !url) return null;
    const name = String(raw.name || "媒体文件").trim().slice(0, 180);
    const mime = String(raw.mime || "").trim().slice(0, 160);
    const type = ["image", "video", "audio"].includes(raw.type)
      ? raw.type
      : mediaTypeFromMime(mime, name || url);
    return {
      id: String(raw.id || uid("media")).slice(0, 160),
      assetId,
      url: /^(https?:|data:|blob:)/i.test(url) ? url : "",
      name,
      mime,
      type,
      size: Number(raw.size) || 0,
    };
  }

  function normalizeChapter(raw) {
    if (!raw || typeof raw !== "object") return null;
    const content = String(raw.content || "").replace(/\r\n?/g, "\n").slice(0, 200000);
    const title = String(raw.title || "").trim().slice(0, 120);
    if (!title && !content.trim()) return null;
    return {
      id: String(raw.id || uid("chapter")).slice(0, 160),
      title,
      content,
    };
  }

  function normalizeCategory(raw, index) {
    if (!raw || typeof raw !== "object") return null;
    const name = String(raw.name || "").trim().slice(0, 24);
    if (!name) return null;
    const tone = TONE_PALETTE[index % TONE_PALETTE.length];
    return {
      id: String(raw.id || uid("category")).trim().slice(0, 120),
      name,
      short: String(raw.short || name).trim().slice(0, 12),
      en: String(raw.en || "CUSTOM").trim().slice(0, 32).toUpperCase(),
      mark: String(raw.mark || name.slice(0, 1) || "档").trim().slice(0, 2),
      color: safeColor(raw.color, tone.color),
      base: safeColor(raw.base, tone.base),
      accent: safeColor(raw.accent, tone.accent),
      glow: safeColor(raw.glow, tone.glow),
      desc: String(raw.desc || "").trim().slice(0, 160),
    };
  }

  function normalizeProject(raw, index) {
    if (!raw || typeof raw !== "object") return null;
    const name = String(raw.name || "").trim().slice(0, 48);
    if (!name) return null;
    const tone = TONE_PALETTE[index % TONE_PALETTE.length];
    const now = new Date().toISOString();
    return {
      id: String(raw.id || uid("project")).trim().slice(0, 120),
      name,
      description: String(raw.description || "").trim().slice(0, 500),
      color: safeColor(raw.color, tone.color),
      base: safeColor(raw.base, tone.base),
      accent: safeColor(raw.accent, tone.accent),
      glow: safeColor(raw.glow, tone.glow),
      createdAt: validDate(raw.createdAt) ? new Date(raw.createdAt).toISOString() : now,
      updatedAt: validDate(raw.updatedAt) ? new Date(raw.updatedAt).toISOString() : now,
    };
  }

  function validDate(value) {
    return value && !Number.isNaN(new Date(value).getTime());
  }

  function normalizeCover(raw) {
    if (typeof raw === "string") {
      return /^(https?:|data:image\/|blob:)/i.test(raw) ? raw : "";
    }
    if (!raw || typeof raw !== "object") return "";
    if (raw.assetId) {
      return {
        assetId: String(raw.assetId).slice(0, 160),
        name: String(raw.name || "封面").slice(0, 180),
        mime: String(raw.mime || "").slice(0, 160),
        size: Number(raw.size) || 0,
      };
    }
    if (raw.url && /^(https?:|data:image\/)/i.test(String(raw.url))) {
      return String(raw.url).slice(0, 2_000_000);
    }
    return "";
  }

  function normalizeRecord(raw, categoryIds) {
    if (!raw || typeof raw !== "object") return null;
    const title = String(raw.title || "").trim().slice(0, 120);
    if (!title) return null;
    const allowed = categoryIds && categoryIds.size ? categoryIds : new Set(["painting"]);
    const fallback = allowed.has("painting") ? "painting" : Array.from(allowed)[0];
    const category = allowed.has(raw.category) ? raw.category : fallback;
    const tags = [];
    (Array.isArray(raw.tags) ? raw.tags : []).forEach((tag) => {
      const clean = normalizeTag(tag);
      if (clean && !tags.includes(clean) && tags.length < MAX_TAGS) tags.push(clean);
    });
    const media = [];
    (Array.isArray(raw.media) ? raw.media : []).forEach((item) => {
      const clean = normalizeMedia(item);
      if (clean && media.length < MAX_MEDIA) media.push(clean);
    });
    const chapters = [];
    (Array.isArray(raw.chapters) ? raw.chapters : []).forEach((chapter) => {
      const clean = normalizeChapter(chapter);
      if (clean && chapters.length < MAX_CHAPTERS) chapters.push(clean);
    });
    const now = new Date().toISOString();
    const publishedAt = validDate(raw.publishedAt) ? new Date(raw.publishedAt).toISOString() : now;
    return {
      id: String(raw.id || uid("work")).trim().slice(0, 160),
      title,
      category,
      projectId: String(raw.projectId || "").trim().slice(0, 120),
      tags,
      description: String(raw.description || "").slice(0, 1600),
      link: String(raw.link || "").trim().slice(0, 600),
      cover: normalizeCover(raw.cover),
      media,
      chapters,
      relatedIds: [],
      publishedAt,
      createdAt: validDate(raw.createdAt) ? new Date(raw.createdAt).toISOString() : publishedAt,
      updatedAt: validDate(raw.updatedAt) ? new Date(raw.updatedAt).toISOString() : publishedAt,
      demo: raw.demo === true,
      character: raw.character && typeof raw.character === "object" ? raw.character : null,
    };
  }

  function normalizeLibrary(raw) {
    const source = Array.isArray(raw) ? { records: raw } : raw && typeof raw === "object" ? raw : {};
    const savedCategories = Array.isArray(source.categories) ? source.categories : [];
    const categories = savedCategories
      .map(normalizeCategory)
      .filter(Boolean)
      .filter((category, index, list) => list.findIndex((item) => item.id === category.id) === index);
    const finalCategories = categories.length ? categories : deepClone(BUILTIN_CATEGORIES);
    const categoryIds = new Set(finalCategories.map((category) => category.id));
    const projects = (Array.isArray(source.projects) ? source.projects : [])
      .map(normalizeProject)
      .filter(Boolean)
      .filter((project, index, list) => list.findIndex((item) => item.id === project.id) === index);
    const projectIds = new Set(projects.map((project) => project.id));
    const records = (Array.isArray(source.records) ? source.records : [])
      .map((record) => normalizeRecord(record, categoryIds))
      .filter(Boolean)
      .filter((record, index, list) => list.findIndex((item) => item.id === record.id) === index)
      .map((record) => ({
        ...record,
        projectId: projectIds.has(record.projectId) ? record.projectId : "",
      }));
    const known = new Set(records.map((record) => record.id));
    const rawRecordById = new Map(
      (Array.isArray(source.records) ? source.records : [])
        .filter((item) => item && typeof item === "object")
        .map((item) => [String(item.id || ""), item]),
    );
    records.forEach((record) => {
      const rawRecord = rawRecordById.get(record.id);
      const relatedIds = Array.isArray(rawRecord?.relatedIds) ? rawRecord.relatedIds : [];
      record.relatedIds = Array.from(
        new Set(
          relatedIds
            .map((id) => String(id))
            .filter((id) => id !== record.id && known.has(id)),
        ),
      );
    });
    return { version: 1, categories: finalCategories, projects, records };
  }

  function seedProject() {
    return normalizeProject(
      {
        id: "demo-project-1",
        name: "雾港计划",
        description: "围绕《雾港来信》展开的绘画、音乐与文本实验。",
        color: "#5f78c4",
        base: "#1a2338",
        accent: "#728bce",
        glow: "#b9c8f2",
        createdAt: "2026-09-20T10:00:00+08:00",
        updatedAt: "2026-10-24T09:15:00+08:00",
      },
      3,
    );
  }

  function seedLibrary() {
    const projects = [seedProject()];
    const rawRecords = [
      {
        id: "demo-painting-1",
        title: "潮汐之后",
        category: "painting",
        projectId: "demo-project-1",
        tags: ["抽象", "海面", "蓝调"],
        description:
          "一组关于退潮后光线的布面丙烯实验。保留了颜料干涸前的刮痕，让海面看起来像一张被反复书写的纸。",
        publishedAt: "2026-10-18T21:40:00+08:00",
        demo: true,
      },
      {
        id: "demo-painting-2",
        title: "夜航手记 No.7",
        category: "painting",
        tags: ["手绘", "夜色", "系列"],
        description: "夜航系列第七张。纸本综合材料，铅笔、炭笔与一点几乎看不见的银粉。",
        publishedAt: "2026-09-26T01:15:00+08:00",
        demo: true,
      },
      {
        id: "demo-novel-1",
        title: "雾港来信",
        category: "novel",
        projectId: "demo-project-1",
        tags: ["悬疑", "长篇", "连载"],
        description:
          "一封没有寄件人的信，把两座相隔二十年的港口城市连在一起。目前完成前三章，仍在继续。",
        chapters: [
          {
            id: "demo-novel-1-ch-1",
            title: "雾从海上来",
            content:
              "凌晨四点，雾港的潮声比平时更近。\n\n邮差把一封信塞进旧公寓的门缝时，海风正沿着楼梯往上爬。信封没有寄件人，只有一行被水汽晕开的字：请在第七码头等我。\n\n林见夏没有立刻拆信。她认得那个字迹——二十年前，母亲在同样的信纸上写下过最后一句话。窗外，第一班渡轮拉响了汽笛，声音穿过浓雾，像某种迟到的回答。",
          },
          {
            id: "demo-novel-1-ch-2",
            title: "第七码头",
            content:
              "第七码头早已停用。生锈的系船柱上缠着几圈发白的麻绳，像有人刚刚离开。\n\n潮水退到最低的时候，露出石阶下一只铁皮盒。盒子里没有信，只有一卷受潮的磁带和一张车票。车票上的日期是二十年前的今天。\n\n她把磁带收进外套口袋，听见身后有人踩过碎石。回头时，雾里只有一盏忽明忽暗的灯。",
          },
          {
            id: "demo-novel-1-ch-3",
            title: "磁带另一面",
            content:
              "录音机在旧货店的后间转起来，先是长长的空白，然后是母亲年轻时的声音。\n\n“如果你听见这段话，说明雾港又起雾了。”\n\n背景里有海浪、有汽笛，还有一个男人很轻的咳嗽声。林见夏把音量调低，忽然意识到，那个声音她也在自己的梦里听过。",
          },
        ],
        publishedAt: "2026-10-02T23:10:00+08:00",
        demo: true,
      },
      {
        id: "demo-photography-1",
        title: "天台上的蓝调时刻",
        category: "photography",
        tags: ["城市", "蓝调", "胶片"],
        description: "日落后第十八分钟，城市灯光刚刚亮起。使用 35mm 胶片拍摄，没有裁切。",
        publishedAt: "2026-10-21T18:32:00+08:00",
        demo: true,
      },
      {
        id: "demo-photography-2",
        title: "无人海岸线",
        category: "photography",
        tags: ["黑白", "海岸", "极简"],
        description: "长曝光下的海岸线与一块礁石。试图把潮汐的声音压成一条安静的水平线。",
        publishedAt: "2026-08-17T05:48:00+08:00",
        demo: true,
      },
      {
        id: "demo-video-1",
        title: "城市呼吸 · 三分钟短片",
        category: "video",
        tags: ["短片", "城市", "调色"],
        description:
          "从清晨六点到午夜，记录同一街区的声音与光线。剪辑上保留了两次呼吸般的黑场。",
        publishedAt: "2026-09-08T20:05:00+08:00",
        demo: true,
      },
      {
        id: "demo-music-1",
        title: "低温信号",
        category: "music",
        projectId: "demo-project-1",
        tags: ["电子", "氛围", "原创"],
        description:
          "以合成器琶音和磁带噪声为主的氛围小品，写给凌晨还没有睡着的城市。",
        publishedAt: "2026-10-11T00:26:00+08:00",
        demo: true,
      },
      {
        id: "demo-architecture-1",
        title: "临江艺术中心",
        category: "architecture",
        tags: ["公共建筑", "概念", "滨水"],
        description:
          "一个以退台和半室外连廊组织的滨水艺术中心概念方案。关注洪水线与公共空间的关系。",
        publishedAt: "2026-07-30T16:20:00+08:00",
        demo: true,
      },
      {
        id: "demo-architecture-2",
        title: "山脊步道",
        category: "architecture",
        tags: ["景观", "步道", "生态"],
        description:
          "沿山脊展开的低干预步道系统，用耐候钢与碎石回应地形，不砍伐任何一棵成年乔木。",
        publishedAt: "2026-10-24T09:15:00+08:00",
        demo: true,
      },
      {
        id: "demo-craft-1",
        title: "陶土与银线",
        category: "craft",
        tags: ["陶艺", "手作", "器物"],
        description:
          "一组以粗陶和银线修补为线索的器物实验。保留裂纹与手工痕迹，让修补本身成为作品的一部分。",
        publishedAt: "2026-10-26T15:05:00+08:00",
        demo: true,
      },
      {
        id: "demo-character-1",
        title: "白鸦",
        category: "character",
        tags: ["人物设定", "记忆修复师", "白鸦"],
        description:
          "「记忆是一种可以被修补的织物，而我擅长在它的破洞上绣出新的线。」行走在雾港旧城区的记忆修复师，以一枚白鸦徽记和一台老式收音机为伴。",
        publishedAt: "2026-12-10T22:35:00+08:00",
        demo: true,
      },
    ];
    return normalizeLibrary({
      version: 1,
      categories: deepClone(BUILTIN_CATEGORIES),
      projects,
      records: rawRecords,
    });
  }

  function loadLibrary() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) return normalizeLibrary(JSON.parse(raw));
    } catch (error) {
      console.warn("无法读取本地档案", error);
    }

    for (const key of LEGACY_STORAGE_KEYS) {
      try {
        const raw = window.localStorage.getItem(key);
        if (!raw) continue;
        const parsed = JSON.parse(raw);
        const migrated = normalizeLibrary(parsed);
        if (migrated.records.length) {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
          return migrated;
        }
      } catch (error) {
        console.warn("无法迁移旧版档案", key, error);
      }
    }

    const seeded = seedLibrary();
    saveLibrary(seeded);
    return seeded;
  }

  function saveLibrary(library) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(library || state.library));
      return true;
    } catch (error) {
      console.error("档案保存失败", error);
      showToast("浏览器存储空间不足，档案未能保存", true);
      return false;
    }
  }

  function categoryOf(id) {
    return (
      state.library.categories.find((category) => category.id === id) ||
      CATEGORY_BY_ID[id] ||
      state.library.categories[0] ||
      BUILTIN_CATEGORIES[0]
    );
  }

  function projectOf(id) {
    return state.library.projects.find((project) => project.id === id) || null;
  }

  function recordOf(id) {
    return state.library.records.find((record) => record.id === id) || null;
  }

  function allTags(records) {
    const result = [];
    (records || state.library.records).forEach((record) => {
      record.tags.forEach((tag) => {
        if (!result.includes(tag)) result.push(tag);
      });
    });
    return result;
  }

  function categoryCount(id) {
    return state.library.records.filter((record) => record.category === id).length;
  }

  function projectRecords(id) {
    return state.library.records.filter((record) => record.projectId === id);
  }

  function categoryOrderMap() {
    return new Map(state.library.categories.map((category, index) => [category.id, index]));
  }

  function sortRecords(records) {
    const categoryOrder = categoryOrderMap();
    return records.slice().sort((left, right) => {
      let dateDiff = 0;
      if (state.sort === "publishedAsc") {
        dateDiff = new Date(left.publishedAt) - new Date(right.publishedAt);
      } else if (state.sort === "updatedDesc") {
        dateDiff = new Date(right.updatedAt) - new Date(left.updatedAt);
      } else {
        dateDiff = new Date(right.publishedAt) - new Date(left.publishedAt);
      }
      if (dateDiff !== 0) return dateDiff;
      const categoryDiff =
        (categoryOrder.get(left.category) || 0) - (categoryOrder.get(right.category) || 0);
      if (categoryDiff !== 0) return categoryDiff;
      return left.title.localeCompare(right.title, "zh-CN");
    });
  }

  function baseRecordsForView() {
    if (state.search.trim()) return state.library.records;
    if (state.view.type === "category") {
      return state.library.records.filter((record) => record.category === state.view.id);
    }
    if (state.view.type === "project") {
      return state.library.records.filter((record) => record.projectId === state.view.id);
    }
    return state.library.records;
  }

  function filteredRecords() {
    const query = state.search.trim().toLowerCase();
    return sortRecords(
      baseRecordsForView().filter((record) => {
        if (state.tag && !record.tags.includes(state.tag)) return false;
        if (!query) return true;
        const category = categoryOf(record.category);
        const project = projectOf(record.projectId);
        return [
          record.title,
          record.description,
          record.tags.join(" "),
          category.name,
          project ? project.name : "",
        ]
          .join(" ")
          .toLowerCase()
          .includes(query);
      }),
    );
  }

  function openMediaDb() {
    if (typeof indexedDB === "undefined") {
      return Promise.reject(new Error("当前浏览器不支持 IndexedDB"));
    }
    if (mediaDbPromise) return mediaDbPromise;
    mediaDbPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(MEDIA_DB_NAME, 1);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(MEDIA_STORE)) {
          db.createObjectStore(MEDIA_STORE, { keyPath: "id" });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("无法打开媒体库"));
    }).catch((error) => {
      mediaDbPromise = null;
      throw error;
    });
    return mediaDbPromise;
  }

  async function saveAsset(file) {
    const db = await openMediaDb();
    const id = uid("asset");
    await new Promise((resolve, reject) => {
      const transaction = db.transaction(MEDIA_STORE, "readwrite");
      transaction.objectStore(MEDIA_STORE).put({
        id,
        blob: file,
        name: file.name,
        mime: file.type,
        size: file.size,
        createdAt: new Date().toISOString(),
      });
      transaction.oncomplete = resolve;
      transaction.onerror = () =>
        reject(transaction.error || new Error("媒体保存失败"));
      transaction.onabort = () =>
        reject(transaction.error || new Error("媒体保存中止"));
    });
    const url = URL.createObjectURL(file);
    state.assetUrls.set(id, url);
    state.assetMeta.set(id, {
      id,
      name: file.name,
      mime: file.type,
      size: file.size,
    });
    return id;
  }

  async function deleteAssets(ids) {
    const cleanIds = Array.from(new Set(ids || [])).filter(Boolean);
    if (!cleanIds.length) return;
    cleanIds.forEach((id) => {
      const url = state.assetUrls.get(id);
      if (url) URL.revokeObjectURL(url);
      state.assetUrls.delete(id);
      state.assetMeta.delete(id);
    });
    try {
      const db = await openMediaDb();
      await new Promise((resolve, reject) => {
        const transaction = db.transaction(MEDIA_STORE, "readwrite");
        const store = transaction.objectStore(MEDIA_STORE);
        cleanIds.forEach((id) => store.delete(id));
        transaction.oncomplete = resolve;
        transaction.onerror = () =>
          reject(transaction.error || new Error("媒体删除失败"));
      });
    } catch (error) {
      console.warn("媒体文件清理失败", error);
    }
  }

  async function hydrateAssets() {
    try {
      const db = await openMediaDb();
      const entries = await new Promise((resolve, reject) => {
        const transaction = db.transaction(MEDIA_STORE, "readonly");
        const request = transaction.objectStore(MEDIA_STORE).getAll();
        request.onsuccess = () => resolve(request.result || []);
        request.onerror = () => reject(request.error || new Error("媒体读取失败"));
      });
      entries.forEach((entry) => {
        if (!entry || !entry.id || !(entry.blob instanceof Blob)) return;
        const oldUrl = state.assetUrls.get(entry.id);
        if (oldUrl) URL.revokeObjectURL(oldUrl);
        state.assetUrls.set(entry.id, URL.createObjectURL(entry.blob));
        state.assetMeta.set(entry.id, {
          id: entry.id,
          name: entry.name || "媒体文件",
          mime: entry.mime || entry.blob.type || "",
          size: entry.size || entry.blob.size || 0,
        });
      });
    } catch (error) {
      console.warn("媒体库不可用，将只显示媒体索引", error);
    }
  }

  function assetIdsOfRecord(record) {
    if (!record) return [];
    const ids = [];
    if (record.cover && typeof record.cover === "object" && record.cover.assetId) {
      ids.push(record.cover.assetId);
    }
    (record.media || []).forEach((item) => {
      if (item.assetId) ids.push(item.assetId);
    });
    return Array.from(new Set(ids));
  }

  function coverSource(cover) {
    if (!cover) return "";
    if (typeof cover === "string") return cover;
    if (cover.assetId) return state.assetUrls.get(cover.assetId) || "";
    if (cover.url) return cover.url;
    return "";
  }

  function mediaSource(item) {
    if (!item) return "";
    if (item.assetId) return state.assetUrls.get(item.assetId) || "";
    return item.url || "";
  }

  function generatedCover(record, category) {
    const cat = category || categoryOf(record.category);
    const title = String(record.title || "未命名作品");
    const shortTitle = title.length > 12 ? `${title.slice(0, 12)}…` : title;
    const seed = Array.from(title).reduce((sum, char) => sum + char.charCodeAt(0), 0);
    const offset = seed % 43;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${cat.base}"/>
          <stop offset="1" stop-color="${cat.accent}"/>
        </linearGradient>
        <pattern id="grid" width="56" height="56" patternUnits="userSpaceOnUse">
          <path d="M56 0H0V56" fill="none" stroke="${cat.glow}" stroke-opacity=".09" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="800" height="600" fill="url(#bg)"/>
      <rect width="800" height="600" fill="url(#grid)"/>
      <circle cx="${585 + offset}" cy="${125 + (seed % 35)}" r="150" fill="${cat.glow}" fill-opacity=".11"/>
      <circle cx="${585 + offset}" cy="${125 + (seed % 35)}" r="105" fill="none" stroke="${cat.glow}" stroke-opacity=".24"/>
      <path d="M-40 ${420 + (seed % 45)} C 150 ${305 + (seed % 70)}, 290 ${545 - (seed % 40)}, 470 ${390 + (seed % 40)} S 710 ${280 + (seed % 30)}, 850 ${365 + (seed % 55)}" fill="none" stroke="${cat.glow}" stroke-opacity=".35" stroke-width="2"/>
      <path d="M-30 ${468 + (seed % 30)} C 160 ${365 + (seed % 50)}, 330 ${585 - (seed % 45)}, 520 ${442 + (seed % 30)} S 720 ${340 + (seed % 30)}, 830 ${420 + (seed % 40)}" fill="none" stroke="${cat.accent}" stroke-opacity=".35" stroke-width="1.5"/>
      <rect x="54" y="52" width="58" height="58" rx="10" fill="${cat.glow}" fill-opacity=".1" stroke="${cat.glow}" stroke-opacity=".42"/>
      <text x="83" y="92" text-anchor="middle" fill="${cat.glow}" font-family="Microsoft YaHei, sans-serif" font-size="28" font-weight="700">${escapeXml(cat.mark)}</text>
      <text x="54" y="176" fill="${cat.glow}" fill-opacity=".72" font-family="Segoe UI, sans-serif" font-size="12" font-weight="700" letter-spacing="3">${escapeXml(cat.en)}</text>
      <text x="54" y="520" fill="#f8fbff" font-family="Microsoft YaHei, sans-serif" font-size="34" font-weight="600">${escapeXml(shortTitle)}</text>
      <text x="56" y="553" fill="${cat.glow}" fill-opacity=".62" font-family="Microsoft YaHei, sans-serif" font-size="13">DESIGN ATELIER · ${escapeXml(formatDate(record.publishedAt))}</text>
      <path d="M686 486h60M716 456v60" stroke="${cat.glow}" stroke-opacity=".48" stroke-width="1"/>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function coverMarkup(record, category, className) {
    const cat = category || categoryOf(record.category);
    const source = coverSource(record.cover) || generatedCover(record, cat);
    return `<img class="${className || "cover-art"}" src="${escapeHtml(source)}" alt="${escapeHtml(record.title)} 封面" loading="lazy">`;
  }

  function coverMarkupFromDraft(draft, category) {
    const source = coverSource(draft.cover) || generatedCover(draft, category);
    return `<img src="${escapeHtml(source)}" alt="封面预览">`;
  }

  function appShellMarkup() {
    return `<div class="app-shell">
      ${sidebarMarkup()}
      <main class="main">
        ${topbarMarkup()}
        <div class="content">${viewMarkup()}</div>
      </main>
      ${state.sidebarOpen ? '<button class="sidebar-overlay" data-action="close-sidebar" aria-label="关闭导航"></button>' : ""}
    </div>`;
  }

  function navButton(action, label, count, iconName, category) {
    const active =
      (action === "nav-overview" && state.view.type === "overview" && !state.search) ||
      (action === "nav-all" &&
        state.view.type === "all" &&
        !state.search &&
        !state.tag) ||
      (action === "nav-category" &&
        state.view.type === "category" &&
        state.view.id === category?.id);
    return `<button class="nav-item${active ? " is-active" : ""}" data-action="${action}"${category ? ` data-id="${escapeHtml(category.id)}"` : ""} style="--cat:${category ? category.color : "#3d648b"}">
      ${
        category
          ? `<span class="nav-mark">${escapeHtml(category.mark)}</span>`
          : `<span class="nav-icon">${icon(iconName, 16)}</span>`
      }
      <span class="nav-copy">
        <span>${escapeHtml(label)}</span>
        <span class="nav-count">${count == null ? "" : count}</span>
      </span>
    </button>`;
  }

  function sidebarMarkup() {
    const categoryItems = state.library.categories
      .map((category) =>
        navButton(
          "nav-category",
          category.short || category.name,
          categoryCount(category.id),
          "",
          category,
        ),
      )
      .join("");
    const projects = state.library.projects
      .map(
        (project) => `<button class="nav-item${state.view.type === "project" && state.view.id === project.id ? " is-active" : ""}" data-action="nav-project" data-id="${escapeHtml(project.id)}" style="--cat:${project.color}">
          <span class="nav-icon">${icon("folder", 15)}</span>
          <span class="nav-copy"><span>${escapeHtml(project.name)}</span><span class="nav-count">${projectRecords(project.id).length}</span></span>
        </button>`,
      )
      .join("");
    return `<aside class="sidebar${state.sidebarOpen ? " is-open" : ""}">
      <div class="brand">
        <div class="brand-mark"><img src="icon.svg" alt=""></div>
        <div class="brand-copy"><strong>设计工作台</strong><span>DESIGN ATELIER</span></div>
      </div>
      <div class="sidebar-nav">
        <div class="sidebar-label">档案馆</div>
        ${navButton("nav-overview", "总览", "", "grid")}
        ${navButton("nav-all", "全部作品", state.library.records.length, "archive")}
        ${navButton("nav-projects", "项目空间", state.library.projects.length, "folder")}
        <div class="nav-divider"></div>
        <div class="nav-section-head">
          <span>作品分类</span>
          <button data-action="open-category-actions" title="管理分类" aria-label="管理分类">${icon("settings", 15)}</button>
        </div>
        ${categoryItems}
        <div class="nav-section-head">
          <span>项目</span>
          <button data-action="new-project" title="新建项目" aria-label="新建项目">${icon("plus", 15)}</button>
        </div>
        ${projects || '<div class="field-hint" style="padding:4px 10px 10px">还没有项目</div>'}
      </div>
      <div class="storage-card">
        <div class="storage-card-head">${icon("archive", 14)}<span>本机档案库</span></div>
        <p>数据保存在此浏览器；JSON 备份包含作品索引，不包含大体积媒体文件。</p>
        <div class="storage-actions">
          <button class="small-button" data-action="export-library">${icon("download", 12)}导出</button>
          <button class="small-button" data-action="import-library">${icon("upload", 12)}导入</button>
          <button class="small-button" data-action="open-category-actions">${icon("sliders", 12)}分类</button>
          <button class="small-button" data-action="clear-demo" ${state.library.records.some((record) => record.demo) ? "" : "disabled"}>${icon("spark", 12)}清示例</button>
        </div>
      </div>
    </aside>`;
  }

  function breadcrumbMarkup() {
    if (state.search) {
      return `<div class="breadcrumb">${icon("archive", 14)}<span>档案馆</span><span>/</span><strong>搜索结果</strong></div>`;
    }
    if (state.view.type === "overview") {
      return `<div class="breadcrumb">${icon("archive", 14)}<span>档案馆</span><span>/</span><strong>总览</strong></div>`;
    }
    if (state.view.type === "projects") {
      return `<div class="breadcrumb">${icon("archive", 14)}<span>档案馆</span><span>/</span><strong>项目空间</strong></div>`;
    }
    if (state.view.type === "project") {
      const project = projectOf(state.view.id);
      return `<div class="breadcrumb">${icon("folder", 14)}<span>项目空间</span><span>/</span><strong>${escapeHtml(project ? project.name : "项目")}</strong></div>`;
    }
    if (state.view.type === "category") {
      const category = categoryOf(state.view.id);
      return `<div class="breadcrumb">${icon("archive", 14)}<span>档案馆</span><span>/</span><strong>${escapeHtml(category.name)}</strong></div>`;
    }
    return `<div class="breadcrumb">${icon("archive", 14)}<span>档案馆</span><span>/</span><strong>全部作品</strong></div>`;
  }

  function topbarMarkup() {
    return `<header class="topbar">
      <div class="topbar-left">
        <button class="icon-button mobile-menu" data-action="toggle-sidebar" title="打开导航" aria-label="打开导航">${icon("menu", 18)}</button>
        ${breadcrumbMarkup()}
      </div>
      <div class="topbar-actions">
        <label class="topbar-search">
          ${icon("search", 14)}
          <input id="globalSearch" type="search" value="${escapeHtml(state.search)}" placeholder="搜索作品、标签或项目" autocomplete="off" aria-label="搜索档案">
          ${state.search ? `<button class="search-clear" type="button" data-action="clear-search" aria-label="清除搜索">${icon("close", 13)}</button>` : ""}
        </label>
        <button class="button primary" data-action="new-work">${icon("plus", 15)}<span class="button-label">登记作品</span></button>
      </div>
    </header>`;
  }

  function viewMarkup() {
    if (state.view.type === "overview" && !state.search && !state.tag) {
      return `<div class="content-inner">${overviewMarkup()}</div>`;
    }
    if (state.view.type === "projects" && !state.search && !state.tag) {
      return `<div class="content-inner">${projectsMarkup()}</div>`;
    }
    if (state.view.type === "project" && !state.search && !state.tag) {
      return `<div class="content-inner">${projectDetailMarkup()}</div>`;
    }
    return `<div class="content-inner">${worksViewMarkup()}</div>`;
  }

  function overviewMarkup() {
    const records = state.library.records;
    const sorted = sortRecords(records);
    const recent = sorted.slice(0, 4);
    const usedCategories = state.library.categories.filter((category) => categoryCount(category.id));
    const latest = records
      .slice()
      .sort((left, right) => new Date(right.updatedAt) - new Date(left.updatedAt))[0];
    const dots = state.library.categories
      .slice(0, 4)
      .map(
        (category, index) =>
          `<span class="index-mark" style="--dot:${category.color};--i:${index}">${escapeHtml(category.mark)}</span>`,
      )
      .join("");
    return `
      <section class="hero">
        <div class="hero-copy">
          <div class="hero-kicker">LOCAL CREATIVE ARCHIVE</div>
          <h1>让每一件作品，<br>都有被重新看见的位置。</h1>
          <p>绘画、小说、影像、音乐与空间构想在同一个本机档案馆中沉淀。按分类和项目整理作品，记录创作时间，并把重要媒体留在自己的电脑里。</p>
          <div class="hero-actions">
            <button class="button primary" data-action="new-work">${icon("plus", 15)}登记新作品</button>
            <button class="button" data-action="nav-projects">${icon("folder", 15)}查看项目空间</button>
          </div>
        </div>
        <div class="hero-index">
          <div class="index-disc">
            <div class="index-core"><strong>${records.length}</strong><span>件馆藏作品</span></div>
            ${dots}
          </div>
        </div>
      </section>
      <div class="stats-strip">
        <div class="stat"><div class="stat-label">全部作品</div><div class="stat-value"><strong>${records.length}</strong><span>件</span></div><div class="stat-meta">${recent[0] ? `最近登记：${escapeHtml(recent[0].title)}` : "等待第一件作品"}</div></div>
        <div class="stat"><div class="stat-label">使用中的分类</div><div class="stat-value"><strong>${usedCategories.length}</strong><span>类</span></div><div class="stat-meta">共建立 ${state.library.categories.length} 个分类</div></div>
        <div class="stat"><div class="stat-label">项目空间</div><div class="stat-value"><strong>${state.library.projects.length}</strong><span>个</span></div><div class="stat-meta">${state.library.projects.filter((project) => projectRecords(project.id).length).length} 个项目已有作品</div></div>
        <div class="stat"><div class="stat-label">最近更新</div><div class="stat-value"><strong>${latest ? formatDate(latest.updatedAt).slice(5) : "—"}</strong></div><div class="stat-meta">${latest ? escapeHtml(latest.title) : "尚无更新记录"}</div></div>
      </div>
      <section class="section">
        <div class="section-heading">
          <div><h2>最近入档</h2><p>按作品日期回看最近完成或登记的创作。</p></div>
          <button class="text-button" data-action="nav-all">查看全部${icon("arrowRight", 13)}</button>
        </div>
        ${recent.length ? `<div class="works-grid">${recent.map(workCardMarkup).join("")}</div>` : emptyMarkup("还没有作品", "登记第一件作品，让档案馆开始生长。", "new-work", "登记作品")}
      </section>
      <section class="section">
        <div class="section-heading">
          <div><h2>作品分类</h2><p>每一类都是观察创作的一条线索。</p></div>
          <button class="text-button" data-action="open-category-actions">${icon("settings", 13)}管理分类</button>
        </div>
        <div class="category-grid">${state.library.categories.map(categoryCardMarkup).join("")}</div>
      </section>
      <section class="section">
        <div class="section-heading">
          <div><h2>创作节奏</h2><p>近 30 天的作品登记分布，颜色对应作品分类。</p></div>
        </div>
        ${heatmapMarkup()}
      </section>`;
  }

  function categoryCardMarkup(category) {
    return `<button class="category-card" data-action="nav-category" data-id="${escapeHtml(category.id)}" style="--cat:${category.color}">
      <div class="category-card-head">
        <span class="category-mark">${escapeHtml(category.mark)}</span>
        <span class="category-en">${escapeHtml(category.en)}</span>
      </div>
      <h3>${escapeHtml(category.name)}</h3>
      <p>${escapeHtml(category.desc || "为这一类作品保留一个独立的位置。")}</p>
      <div class="category-foot"><span>馆藏作品</span><strong>${categoryCount(category.id)}</strong></div>
    </button>`;
  }

  function workCardMarkup(record) {
    const category = categoryOf(record.category);
    const project = projectOf(record.projectId);
    const tags = record.tags
      .slice(0, 3)
      .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
      .join("");
    const mediaBadge = record.media.length
      ? `<span class="work-cover-badge">${icon(
          record.media[0].type === "video"
            ? "video"
            : record.media[0].type === "audio"
              ? "audio"
              : "image",
          10,
        )}${record.media.length} 个媒体</span>`
      : "";
    return `<button class="work-card" data-action="open-work" data-id="${escapeHtml(record.id)}" style="--cat:${category.color}">
      <div class="work-cover">
        ${coverMarkup(record, category)}
        ${mediaBadge}
      </div>
      <div class="work-body">
        <div class="work-meta">
          <span class="work-category">${escapeHtml(category.short)}</span>
          <span class="work-date">${formatDate(record.publishedAt)}</span>
        </div>
        <h3 class="work-title">${escapeHtml(record.title)}</h3>
        <p class="work-desc">${escapeHtml(record.description || project?.description || "尚未补充作品说明。")}</p>
        ${tags ? `<div class="tag-row">${tags}${record.tags.length > 3 ? `<span class="tag-more">+${record.tags.length - 3}</span>` : ""}</div>` : ""}
      </div>
    </button>`;
  }

  function heatmapMarkup() {
    const categoryOrder = categoryOrderMap();
    const counts = new Map();
    state.library.records.forEach((record) => {
      const date = new Date(record.publishedAt);
      if (Number.isNaN(date.getTime())) return;
      const key = `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
      const list = counts.get(key) || [];
      list.push(record);
      counts.set(key, list);
    });
    const today = new Date();
    const cells = [];
    for (let offset = 29; offset >= 0; offset -= 1) {
      const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - offset);
      const key = `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
      const works = counts.get(key) || [];
      const first = works[0];
      const cat = first ? categoryOf(first.category) : null;
      const tooltip = works.length
        ? `${formatDate(date)} · ${works.length} 件作品`
        : `${formatDate(date)} · 暂无登记`;
      cells.push(
        `<span class="heat-cell${works.length ? " has-work" : ""}" style="${cat ? `--cat:${cat.color}` : ""}" data-tooltip="${escapeHtml(tooltip)}"></span>`,
      );
    }
    const legend = state.library.categories
      .filter((category) => categoryCount(category.id))
      .sort((left, right) => categoryCount(right.id) - categoryCount(left.id))
      .slice(0, 8)
      .map(
        (category) =>
          `<div class="legend-row" style="--cat:${category.color}"><i></i><span>${escapeHtml(category.name)}</span><strong>${categoryCount(category.id)}</strong></div>`,
      )
      .join("");
    const recentTotal = Array.from(counts.entries()).reduce((sum, [key, works]) => {
      const date = new Date(`${key}T12:00:00`);
      return today - date <= 30 * 86400000 ? sum + works.length : sum;
    }, 0);
    return `<div class="heatmap">
      <div class="heatmap-main">
        <div class="heatmap-head">
          <div><h3>近 30 天登记</h3><p>查看创作与档案整理的频率。</p></div>
          <div class="heatmap-total"><strong>${recentTotal}</strong>件作品</div>
        </div>
        <div class="heatmap-grid">${cells.join("")}</div>
      </div>
      <div class="heatmap-side">
        <h3>分类分布</h3>
        <p>按当前馆藏数量排序。</p>
        <div class="category-legend">${legend || '<div class="field-hint">还没有分类统计数据。</div>'}</div>
      </div>
    </div>`;
  }

  function pageHeadingMarkup(title, description, eyebrow, actions) {
    return `<div class="view-heading">
      <div class="view-heading-copy">
        <div class="eyebrow">${escapeHtml(eyebrow || "ARCHIVE")}</div>
        <h1>${escapeHtml(title)}</h1>
        <p>${escapeHtml(description)}</p>
      </div>
      <div class="heading-actions">${actions || ""}</div>
    </div>`;
  }

  function worksViewMarkup() {
    const records = filteredRecords();
    let title = "全部作品";
    let description = "浏览所有已登记作品，按分类、标签或更新时间重新整理。";
    let eyebrow = "ALL WORKS";
    let defaultCategory = state.library.categories[0]?.id || "painting";

    if (state.search.trim() && !state.tag) {
      title = "搜索结果";
      description = `在全部档案中查找与“${state.search.trim()}”相关的作品、标签和项目。`;
      eyebrow = "SEARCH RESULTS";
    } else if (state.view.type === "category") {
      const category = categoryOf(state.view.id);
      title = category.name;
      description = category.desc || "这一类作品的独立档案页。";
      eyebrow = category.en || "CATEGORY";
      defaultCategory = category.id;
    } else if (state.view.type === "project") {
      const project = projectOf(state.view.id);
      title = project ? project.name : "项目作品";
      description = project?.description || "项目中的全部作品。";
      eyebrow = "PROJECT WORKS";
    }

    const tagSource = baseRecordsForView();
    const tags = allTags(tagSource).slice(0, 10);
    const tagMarkup = tags
      .map(
        (tag) =>
          `<button class="tag${state.tag === tag ? " is-active" : ""}" data-action="toggle-tag" data-tag="${escapeHtml(tag)}">${escapeHtml(tag)}</button>`,
      )
      .join("");

    const actions = `
      <button class="button" data-action="open-category-actions">${icon("settings", 15)}分类管理</button>
      <button class="button primary" data-action="new-work" data-category="${escapeHtml(defaultCategory)}">${icon("plus", 15)}登记作品</button>`;

    return `${pageHeadingMarkup(title, description, eyebrow, actions)}
      <div class="toolbar">
        <div class="toolbar-left">
          <span class="result-count">${records.length} 件作品</span>
          ${
            state.search
              ? `<span class="active-filter">关键词：${escapeHtml(state.search)}<button data-action="clear-search" aria-label="清除搜索">${icon("close", 11)}</button></span>`
              : ""
          }
          ${
            state.tag
              ? `<span class="active-filter">标签：${escapeHtml(state.tag)}<button data-action="clear-tag" aria-label="清除标签">${icon("close", 11)}</button></span>`
              : ""
          }
          ${tagMarkup}
        </div>
        <div class="toolbar-right">
          <label class="active-filter" style="padding-left:9px;color:var(--muted)">${icon("sliders", 12)}
            <select class="filter-select" data-sort-select aria-label="作品排序">
              <option value="publishedDesc"${state.sort === "publishedDesc" ? " selected" : ""}>作品日期：新到旧</option>
              <option value="publishedAsc"${state.sort === "publishedAsc" ? " selected" : ""}>作品日期：旧到新</option>
              <option value="updatedDesc"${state.sort === "updatedDesc" ? " selected" : ""}>最近修改</option>
            </select>
          </label>
        </div>
      </div>
      ${records.length ? `<div class="works-grid">${records.map(workCardMarkup).join("")}</div>` : emptyMarkup("没有匹配的作品", "换一个关键词、标签或分类继续查找。", "clear-search-tag", "清除筛选")}`;
  }

  function emptyMarkup(title, description, action, buttonLabel) {
    return `<div class="empty-state">
      <div class="empty-icon">${icon("archive", 22)}</div>
      <h3>${escapeHtml(title)}</h3>
      <p>${escapeHtml(description)}</p>
      ${
        action && action !== "none"
          ? `<button class="button primary" data-action="${action}">${icon(action === "clear-search-tag" ? "close" : "plus", 14)}${escapeHtml(buttonLabel)}</button>`
          : ""
      }
    </div>`;
  }

  function projectsMarkup() {
    const total = state.library.records.length;
    return `${pageHeadingMarkup(
      "项目空间",
      "把分散在不同分类里的作品，组织成可以持续推进的创作计划。",
      "PROJECTS",
      `<button class="button primary" data-action="new-project">${icon("plus", 15)}新建项目</button>`,
    )}
      <div class="project-grid">
        ${state.library.projects
          .map((project) => {
            const works = projectRecords(project.id);
            const percent = total ? Math.round((works.length / total) * 100) : 0;
            return `<button class="project-card" data-action="nav-project" data-id="${escapeHtml(project.id)}" style="--cat:${project.color}">
              <div class="project-card-top">
                <span class="project-mark">${escapeHtml(project.name.slice(0, 1))}</span>
                <span class="project-count">${works.length} 件作品</span>
              </div>
              <h3>${escapeHtml(project.name)}</h3>
              <p>${escapeHtml(project.description || "尚未补充项目说明。")}</p>
              <div class="project-progress">
                <div class="project-progress-bar"><i style="width:${percent}%"></i></div>
                <span>占全部档案 ${percent}% · 更新于 ${formatDate(project.updatedAt)}</span>
              </div>
            </button>`;
          })
          .join("")}
        <button class="project-add-card" data-action="new-project">
          <span class="project-add-icon">${icon("plus", 18)}</span>
          <span>建立一个新项目</span>
        </button>
      </div>`;
  }

  function projectDetailMarkup() {
    const project = projectOf(state.view.id);
    if (!project) return emptyMarkup("项目不存在", "这个项目可能已被删除。", "nav-projects", "返回项目空间");
    const records = sortRecords(projectRecords(project.id));
    const total = state.library.records.length;
    const percent = total ? Math.round((records.length / total) * 100) : 0;
    return `
      <button class="text-button" data-action="nav-projects" style="margin-bottom:14px">${icon("chevronLeft", 13)}返回项目空间</button>
      <section class="project-hero" style="--cat:${project.color}">
        <div class="project-hero-main">
          <div class="project-hero-mark">${escapeHtml(project.name.slice(0, 1))}</div>
          <div>
            <div class="eyebrow" style="color:${project.color}">CREATIVE PROJECT</div>
            <h1>${escapeHtml(project.name)}</h1>
            <p>${escapeHtml(project.description || "尚未补充项目说明。")}</p>
          </div>
        </div>
        <div class="project-hero-side">
          <div class="project-ring">
            <div class="project-ring-copy"><strong>${records.length}</strong><span>件作品</span></div>
          </div>
          <div class="project-side-copy">
            <span>项目占比</span>
            <strong>${percent}%</strong>
            <span>最近更新 ${formatDate(project.updatedAt)}</span>
          </div>
        </div>
      </section>
      <div style="display:flex;justify-content:flex-end;gap:7px;margin-top:12px">
        <button class="button" data-action="edit-project" data-id="${escapeHtml(project.id)}">${icon("edit", 14)}编辑项目</button>
        <button class="button danger" data-action="delete-project" data-id="${escapeHtml(project.id)}">${icon("trash", 14)}删除项目</button>
      </div>
      <section class="section">
        <div class="section-heading">
          <div><h2>项目作品</h2><p>跨越分类汇集在这个项目中的创作。</p></div>
          <button class="button primary" data-action="new-work" data-project="${escapeHtml(project.id)}">${icon("plus", 14)}登记到项目</button>
        </div>
        ${records.length ? `<div class="works-grid">${records.map(workCardMarkup).join("")}</div>` : emptyMarkup("项目还没有作品", "登记一件作品，并把它归入这个项目。", "new-work", "登记作品")}
      </section>`;
  }

  function renderApp(resetScroll, focusSearch) {
    const oldContent = document.querySelector(".content");
    const scrollTop = oldContent ? oldContent.scrollTop : 0;
    const app = document.getElementById("app");
    app.innerHTML = appShellMarkup();
    const newContent = document.querySelector(".content");
    if (newContent) newContent.scrollTop = resetScroll ? 0 : scrollTop;
    if (focusSearch || state.focusSearch) {
      state.focusSearch = false;
      requestAnimationFrame(() => {
        const input = document.getElementById("globalSearch");
        if (!input) return;
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      });
    }
  }

  function renderModal() {
    const root = document.getElementById("modalRoot");
    if (!root) return;
    if (state.confirm) {
      root.innerHTML = confirmModalMarkup();
      return;
    }
    if (state.editor) {
      root.innerHTML = workEditorMarkup();
      return;
    }
    if (state.categoryEditor) {
      root.innerHTML = categoryEditorMarkup();
      return;
    }
    if (state.projectEditor) {
      root.innerHTML = projectEditorMarkup();
      return;
    }
    if (state.detail) {
      root.innerHTML = workDetailMarkup();
      return;
    }
    if (state.reader) {
      root.innerHTML = readerMarkup();
      return;
    }
    if (state.showCategories) {
      root.innerHTML = categoryManagerMarkup();
      return;
    }
    root.innerHTML = "";
  }

  function renderAll(options) {
    const opts = options || {};
    renderApp(Boolean(opts.resetScroll), Boolean(opts.focusSearch));
    renderModal();
  }

  function navigate(type, id) {
    state.view = { type, id: id || "" };
    state.search = "";
    state.tag = "";
    state.sidebarOpen = false;
    renderAll({ resetScroll: true });
  }

  function showToast(message, isError) {
    const root = document.getElementById("toastRoot");
    if (!root) return;
    window.clearTimeout(toastTimer);
    root.innerHTML = `<div class="toast${isError ? " is-error" : ""}">${isError ? icon("close", 13) : icon("spark", 13)}<span>${escapeHtml(message)}</span></div>`;
    toastTimer = window.setTimeout(() => {
      root.innerHTML = "";
    }, 3200);
  }

  function closeOtherModals() {
    state.detail = null;
    state.reader = null;
    state.projectEditor = null;
    state.categoryEditor = null;
    state.showCategories = false;
    state.confirm = null;
  }

  function cleanupEditorStagedAssets() {
    if (!state.editor || !state.editor.newAssetIds?.size) return;
    const keep = new Set(assetIdsOfRecord(state.editor.draft));
    const remove = Array.from(state.editor.newAssetIds).filter((id) => !keep.has(id));
    if (remove.length) deleteAssets(remove);
  }

  function closeModal() {
    if (state.editor) cleanupEditorStagedAssets();
    state.editor = null;
    closeOtherModals();
    renderModal();
  }

  function newWorkDraft(categoryId, projectId) {
    return {
      id: uid("work"),
      title: "",
      category: categoryId || state.library.categories[0]?.id || "painting",
      projectId: projectId || "",
      tags: [],
      description: "",
      link: "",
      cover: "",
      media: [],
      chapters: [],
      relatedIds: [],
      publishedAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      demo: false,
    };
  }

  function openWorkEditor(record, categoryId, projectId) {
    closeOtherModals();
    state.editor = {
      mode: record ? "edit" : "create",
      draft: record ? deepClone(record) : newWorkDraft(categoryId, projectId),
      newAssetIds: new Set(),
      originalAssetIds: record ? assetIdsOfRecord(record) : [],
    };
    renderModal();
  }

  function openWorkDetail(id) {
    closeOtherModals();
    state.editor = null;
    state.detail = { recordId: id, mediaId: "" };
    renderModal();
  }

  function openReader(recordId, index) {
    const record = recordOf(recordId);
    if (!record || !record.chapters.length) return;
    state.detail = null;
    state.reader = { recordId, index: Math.max(0, Math.min(index || 0, record.chapters.length - 1)) };
    renderModal();
  }

  function openProjectEditor(project) {
    closeOtherModals();
    state.projectEditor = {
      mode: project ? "edit" : "create",
      draft: project
        ? deepClone(project)
        : {
            id: uid("project"),
            name: "",
            description: "",
            ...TONE_PALETTE[state.library.projects.length % TONE_PALETTE.length],
          },
    };
    renderModal();
  }

  function openCategoryEditor(category) {
    state.showCategories = false;
    state.categoryEditor = {
      mode: category ? "edit" : "create",
      draft: category
        ? deepClone(category)
        : {
            id: uid("category"),
            name: "",
            short: "",
            en: "CUSTOM CATEGORY",
            mark: "新",
            desc: "",
            ...TONE_PALETTE[state.library.categories.length % TONE_PALETTE.length],
          },
    };
    renderModal();
  }

  function openConfirm(options) {
    state.confirm = {
      title: options.title || "确认操作",
      message: options.message || "",
      confirmLabel: options.confirmLabel || "确认",
      cancelLabel: options.cancelLabel || "取消",
      secondaryLabel: options.secondaryLabel || "",
      onSecondary: options.onSecondary,
      danger: options.danger !== false,
      onConfirm: options.onConfirm,
    };
    renderModal();
  }

  function modalFrame(content, className, label) {
    return `<div class="modal-backdrop" data-action="close-modal">
      <section class="modal${className ? ` ${className}` : ""}" role="dialog" aria-modal="true" aria-label="${escapeHtml(label || "对话框")}">
        ${content}
      </section>
    </div>`;
  }

  function modalHeadMarkup(kicker, title, description, closeAction) {
    return `<div class="modal-head">
      <div class="modal-head-copy">
        <div class="modal-kicker">${escapeHtml(kicker || "DESIGN ATELIER")}</div>
        <h2>${escapeHtml(title)}</h2>
        ${description ? `<p>${escapeHtml(description)}</p>` : ""}
      </div>
      <button class="icon-button" data-action="${closeAction || "modal-close"}" title="关闭" aria-label="关闭">${icon("close", 18)}</button>
    </div>`;
  }

  function confirmModalMarkup() {
    const confirm = state.confirm;
    if (!confirm) return "";
    const content = `${modalHeadMarkup("CONFIRM", confirm.title, confirm.message, "confirm-cancel")}
      <div class="modal-foot">
        <span class="form-hint">此操作只影响保存在当前浏览器中的档案。</span>
        <div class="modal-foot-actions">
          <button class="button" data-action="confirm-cancel">${escapeHtml(confirm.cancelLabel)}</button>
          ${confirm.secondaryLabel ? `<button class="button" data-action="confirm-secondary">${escapeHtml(confirm.secondaryLabel)}</button>` : ""}
          <button class="button ${confirm.danger ? "danger" : "primary"}" data-action="confirm-accept">${escapeHtml(confirm.confirmLabel)}</button>
        </div>
      </div>`;
    return modalFrame(content, "modal-small", confirm.title);
  }

  function mediaIconName(type) {
    if (type === "video") return "video";
    if (type === "audio") return "audio";
    return "image";
  }

  function toneButtonsMarkup(mode, selectedColor) {
    return `<div class="cover-actions">
      ${TONE_PALETTE.map(
        (tone, index) =>
          `<button class="small-button" data-action="choose-${mode}-tone" data-tone="${index}" title="使用这组色彩" style="--cat:${tone.color};border-color:${selectedColor === tone.color ? tone.color : "var(--line)"};background:${selectedColor === tone.color ? `color-mix(in srgb, ${tone.color} 10%, white)` : "var(--surface-soft)"}">
            <span style="width:10px;height:10px;border-radius:50%;background:${tone.color}"></span>${index + 1}
          </button>`,
      ).join("")}
    </div>`;
  }

  function workEditorMarkup() {
    const editor = state.editor;
    if (!editor) return "";
    const draft = editor.draft;
    const category = categoryOf(draft.category);
    const chaptersVisible = draft.category === "novel" || draft.chapters.length > 0;
    const categoryOptions = state.library.categories
      .map(
        (item) =>
          `<option value="${escapeHtml(item.id)}"${draft.category === item.id ? " selected" : ""}>${escapeHtml(item.name)}</option>`,
      )
      .join("");
    const projectOptions = [
      `<option value="">不归入项目</option>`,
      ...state.library.projects.map(
        (project) =>
          `<option value="${escapeHtml(project.id)}"${draft.projectId === project.id ? " selected" : ""}>${escapeHtml(project.name)}</option>`,
      ),
    ].join("");
    const mediaRows = draft.media.length
      ? draft.media
          .map((item, index) => {
            const meta = state.assetMeta.get(item.assetId);
            const name = meta?.name || item.name || `媒体 ${index + 1}`;
            const size = formatSize(meta?.size || item.size);
            return `<div class="media-row">
              <span class="media-type-icon">${icon(mediaIconName(item.type), 15)}</span>
              <div class="media-copy">
                <strong>${escapeHtml(name)}</strong>
                <span>${escapeHtml(mediaTypeLabel(item.type))}${size ? ` · ${escapeHtml(size)}` : ""}</span>
              </div>
              <button class="media-remove" data-action="remove-media" data-media-id="${escapeHtml(item.id)}" title="移除媒体" aria-label="移除媒体">${icon("trash", 13)}</button>
            </div>`;
          })
          .join("")
      : `<div class="media-empty">还没有媒体文件。可添加图片、GIF、视频或音频。</div>`;
    const chapterRows = draft.chapters.length
      ? draft.chapters
          .map(
            (chapter, index) => `<div class="chapter-editor" data-chapter-id="${escapeHtml(chapter.id)}">
              <div class="chapter-editor-head">
                <span class="detail-badge">${pad2(index + 1)}</span>
                <input data-chapter-field="title" value="${escapeHtml(chapter.title)}" maxlength="120" placeholder="章节标题（可留空）" aria-label="第 ${index + 1} 章标题">
                <button class="small-button" data-action="move-chapter-up" data-chapter-id="${escapeHtml(chapter.id)}" ${index === 0 ? "disabled" : ""} title="上移章节" aria-label="上移章节">${icon("arrowUp", 12)}</button>
                <button class="small-button" data-action="move-chapter-down" data-chapter-id="${escapeHtml(chapter.id)}" ${index === draft.chapters.length - 1 ? "disabled" : ""} title="下移章节" aria-label="下移章节">${icon("arrowDown", 12)}</button>
                <button class="small-button" data-action="remove-chapter" data-chapter-id="${escapeHtml(chapter.id)}" title="删除章节" aria-label="删除章节">${icon("trash", 12)}</button>
              </div>
              <textarea data-chapter-field="content" maxlength="200000" placeholder="在这里粘贴或撰写章节正文…" aria-label="第 ${index + 1} 章正文">${escapeHtml(chapter.content)}</textarea>
              <div class="field-hint">${countWords(chapter.content).toLocaleString("zh-CN")} 字</div>
            </div>`,
          )
          .join("")
      : `<div class="media-empty">还没有章节。可以手动添加，或从 TXT、Markdown、HTML、DOCX 文件识别章节。</div>`;
    const coverMeta =
      draft.cover && typeof draft.cover === "object"
        ? state.assetMeta.get(draft.cover.assetId)
        : null;
    const coverName = coverMeta?.name || draft.cover?.name || "";

    const content = `${modalHeadMarkup(
      editor.mode === "edit" ? "EDIT WORK" : "NEW WORK",
      editor.mode === "edit" ? "编辑作品档案" : "登记新作品",
      "作品索引、文字说明与本地媒体会一起保存在这台电脑上。",
    )}
      <div class="modal-body">
        <div class="form-grid">
          <div class="field full">
            <label for="workTitle">作品名称<span class="required">*</span></label>
            <input id="workTitle" data-editor-field="title" data-autofocus value="${escapeHtml(draft.title)}" maxlength="120" placeholder="例如：潮汐之后">
          </div>
          <div class="field">
            <label for="workCategory">作品分类</label>
            <select id="workCategory" data-editor-field="category">${categoryOptions}</select>
          </div>
          <div class="field">
            <label for="workProject">所属项目</label>
            <select id="workProject" data-editor-field="projectId">${projectOptions}</select>
          </div>
          <div class="field">
            <label for="workDate">作品日期</label>
            <input id="workDate" type="date" data-editor-field="publishedAt" value="${dateInputValue(draft.publishedAt)}">
          </div>
          <div class="field">
            <label for="workTags">标签</label>
            <input id="workTags" data-editor-field="tags" value="${escapeHtml(draft.tags.join(", "))}" placeholder="用逗号分隔，最多 ${MAX_TAGS} 个">
          </div>
          <div class="field full">
            <label for="workDescription">作品说明</label>
            <textarea id="workDescription" data-editor-field="description" maxlength="1600" placeholder="记录创作背景、材料、过程，或想留给未来自己的话。">${escapeHtml(draft.description)}</textarea>
          </div>
          <div class="field full">
            <label for="workLink">外部链接</label>
            <input id="workLink" type="url" data-editor-field="link" value="${escapeHtml(draft.link)}" maxlength="600" placeholder="https://">
            <div class="field-hint">可填写作品发布页、网盘或项目文档地址。</div>
          </div>
        </div>

        <section class="form-section">
          <div class="form-section-head">
            <div>
              <h3>作品封面</h3>
              <p>不上传时，会根据分类和标题自动生成一张档案封面。</p>
            </div>
          </div>
          <div class="cover-editor">
            <div class="cover-preview">${coverMarkupFromDraft(draft, category)}</div>
            <div>
              <div class="cover-actions">
                <label class="button file-button">
                  ${icon("image", 14)}${draft.cover ? "更换封面" : "上传封面"}
                  <input type="file" accept="image/*" data-file-input="cover">
                </label>
                ${draft.cover ? `<button class="button danger" data-action="remove-cover">${icon("trash", 14)}移除封面</button>` : ""}
              </div>
              <div class="field-hint" style="margin-top:9px">
                ${coverName ? `当前封面：${escapeHtml(coverName)}` : "支持 JPG、PNG、WebP、GIF 等浏览器可显示的图片格式。"}
              </div>
            </div>
          </div>
        </section>

        <section class="form-section">
          <div class="form-section-head">
            <div>
              <h3>作品媒体</h3>
              <p>可添加图片、GIF、视频与音频，单个作品最多 ${MAX_MEDIA} 个。</p>
            </div>
            <label class="button file-button">
              ${icon("plus", 14)}添加媒体
              <input type="file" accept="image/*,video/*,audio/*" multiple data-file-input="media" ${draft.media.length >= MAX_MEDIA ? "disabled" : ""}>
            </label>
          </div>
          <div class="media-list">${mediaRows}</div>
        </section>

        ${
          chaptersVisible
            ? `<section class="form-section">
                <div class="form-section-head">
                  <div>
                    <h3>小说章节</h3>
                    <p>支持章节识别与本地阅读，最多 ${MAX_CHAPTERS} 章。</p>
                  </div>
                  <div class="row-actions">
                    <label class="button file-button">
                      ${icon("upload", 14)}导入文稿
                      <input type="file" accept=".txt,.md,.markdown,.html,.htm,.docx,text/plain,text/markdown,text/html" data-file-input="novel">
                    </label>
                    <button class="button" data-action="add-chapter" ${draft.chapters.length >= MAX_CHAPTERS ? "disabled" : ""}>${icon("plus", 14)}新增章节</button>
                  </div>
                </div>
                <div class="field-hint" style="margin-bottom:9px">TXT、Markdown、HTML 与 DOCX 会按“第 X 章”、序章、番外或 Chapter 等标题自动拆分章节。</div>
                <div class="chapter-list">${chapterRows}</div>
              </section>`
            : ""
        }
      </div>
      <div class="modal-foot">
        <div>
          ${editor.mode === "edit" ? `<button class="button danger" data-action="delete-work" data-id="${escapeHtml(draft.id)}">${icon("trash", 14)}删除作品</button>` : ""}
        </div>
        <div class="modal-foot-actions">
          <button class="button" data-action="modal-close">取消</button>
          <button class="button primary" data-action="save-work">${icon("archive", 14)}保存档案</button>
        </div>
      </div>`;
    return modalFrame(content, "", editor.mode === "edit" ? "编辑作品" : "登记作品");
  }

  function projectEditorMarkup() {
    const editor = state.projectEditor;
    if (!editor) return "";
    const draft = editor.draft;
    const content = `${modalHeadMarkup(
      editor.mode === "edit" ? "EDIT PROJECT" : "NEW PROJECT",
      editor.mode === "edit" ? "编辑项目" : "建立新项目",
      "项目可以跨越作品分类，把同一创作计划中的档案聚集起来。",
    )}
      <div class="modal-body">
        <div class="form-grid">
          <div class="field full">
            <label for="projectName">项目名称<span class="required">*</span></label>
            <input id="projectName" data-project-field="name" data-autofocus value="${escapeHtml(draft.name)}" maxlength="48" placeholder="例如：雾港计划">
          </div>
          <div class="field full">
            <label for="projectDescription">项目说明</label>
            <textarea id="projectDescription" data-project-field="description" maxlength="500" placeholder="这个项目想完成什么？">${escapeHtml(draft.description)}</textarea>
          </div>
          <div class="field full">
            <label>项目色彩</label>
            ${toneButtonsMarkup("project", draft.color)}
            <div class="field-hint">色彩会用于项目卡片与项目页面。</div>
          </div>
        </div>
        ${
          editor.mode === "edit"
            ? `<div class="delete-panel">
                <h3>删除这个项目</h3>
                <p>项目中的 ${projectRecords(draft.id).length} 件作品不会被删除，它们只会从项目中移出。</p>
                <div class="delete-panel-actions">
                  <button class="button danger" data-action="delete-project" data-id="${escapeHtml(draft.id)}">${icon("trash", 14)}删除项目</button>
                </div>
              </div>`
            : ""
        }
      </div>
      <div class="modal-foot">
        <span class="form-hint">项目只组织作品，不复制作品文件。</span>
        <div class="modal-foot-actions">
          <button class="button" data-action="modal-close">取消</button>
          <button class="button primary" data-action="save-project">${icon("folder", 14)}保存项目</button>
        </div>
      </div>`;
    return modalFrame(content, "modal-small", editor.mode === "edit" ? "编辑项目" : "新建项目");
  }

  function categoryEditorMarkup() {
    const editor = state.categoryEditor;
    if (!editor) return "";
    const draft = editor.draft;
    const otherCategories = state.library.categories.filter((category) => category.id !== draft.id);
    const targetOptions = otherCategories
      .map(
        (category) =>
          `<option value="${escapeHtml(category.id)}">${escapeHtml(category.name)}</option>`,
      )
      .join("");
    const content = `${modalHeadMarkup(
      editor.mode === "edit" ? "EDIT CATEGORY" : "NEW CATEGORY",
      editor.mode === "edit" ? "编辑作品分类" : "建立作品分类",
      "分类名称、标记与色彩会同步出现在侧栏、封面和统计中。",
    )}
      <div class="modal-body">
        <div class="form-grid">
          <div class="field full">
            <label for="categoryName">分类名称<span class="required">*</span></label>
            <input id="categoryName" data-category-field="name" data-autofocus value="${escapeHtml(draft.name)}" maxlength="24" placeholder="例如：版画作品">
          </div>
          <div class="field">
            <label for="categoryShort">侧栏短名</label>
            <input id="categoryShort" data-category-field="short" value="${escapeHtml(draft.short)}" maxlength="12" placeholder="版画">
          </div>
          <div class="field">
            <label for="categoryMark">单字标记</label>
            <input id="categoryMark" data-category-field="mark" value="${escapeHtml(draft.mark)}" maxlength="2" placeholder="版">
          </div>
          <div class="field full">
            <label for="categoryEn">英文眉题</label>
            <input id="categoryEn" data-category-field="en" value="${escapeHtml(draft.en)}" maxlength="32" placeholder="PRINTMAKING">
          </div>
          <div class="field full">
            <label for="categoryDescription">分类说明</label>
            <textarea id="categoryDescription" data-category-field="desc" maxlength="160" placeholder="用一句话说明这一类作品的共同线索。">${escapeHtml(draft.desc)}</textarea>
          </div>
          <div class="field full">
            <label>分类色彩</label>
            ${toneButtonsMarkup("category", draft.color)}
            <div class="field-hint">当前标记：<strong style="color:${draft.color}">${escapeHtml(draft.mark || draft.name.slice(0, 1) || "新")}</strong> · ${escapeHtml(draft.en || "CUSTOM")}</div>
          </div>
        </div>
        ${
          editor.mode === "edit"
            ? `<div class="delete-panel">
                <h3>删除这个分类</h3>
                <p>分类中的作品不会被删除，可选择迁移到另一个分类。当前共有 ${categoryCount(draft.id)} 件作品。</p>
                ${
                  otherCategories.length
                    ? `<div class="field">
                        <label for="categoryDeleteTarget">迁移到</label>
                        <select id="categoryDeleteTarget" data-category-delete-target>${targetOptions}</select>
                      </div>
                      <div class="delete-panel-actions">
                        <button class="button danger" data-action="request-delete-category" data-id="${escapeHtml(draft.id)}">${icon("trash", 14)}删除并迁移</button>
                      </div>`
                    : `<div class="field-hint">至少需要保留一个作品分类，因此当前分类不能删除。</div>`
                }
              </div>`
            : ""
        }
      </div>
      <div class="modal-foot">
        <span class="form-hint">删除分类前，作品会先迁移到指定分类。</span>
        <div class="modal-foot-actions">
          <button class="button" data-action="modal-close">取消</button>
          <button class="button primary" data-action="save-category">${icon("archive", 14)}保存分类</button>
        </div>
      </div>`;
    return modalFrame(content, "modal-small", editor.mode === "edit" ? "编辑分类" : "新建分类");
  }

  function categoryManagerMarkup() {
    const rows = state.library.categories
      .map(
        (category, index) => `<div class="category-manager-row" style="--cat:${category.color}">
          <span class="category-mark">${escapeHtml(category.mark)}</span>
          <div class="category-manager-copy">
            <strong>${escapeHtml(category.name)}</strong>
            <span>${escapeHtml(category.en || "CUSTOM")} · ${categoryCount(category.id)} 件作品</span>
          </div>
          <div class="row-actions">
            <button class="small-button" data-action="move-category-up" data-id="${escapeHtml(category.id)}" ${index === 0 ? "disabled" : ""} title="上移分类" aria-label="上移分类">${icon("arrowUp", 12)}</button>
            <button class="small-button" data-action="move-category-down" data-id="${escapeHtml(category.id)}" ${index === state.library.categories.length - 1 ? "disabled" : ""} title="下移分类" aria-label="下移分类">${icon("arrowDown", 12)}</button>
            <button class="small-button" data-action="edit-category" data-id="${escapeHtml(category.id)}">${icon("edit", 12)}编辑</button>
          </div>
        </div>`,
      )
      .join("");
    const content = `${modalHeadMarkup(
      "CATEGORIES",
      "分类管理",
      "调整分类顺序、名称与色彩。删除分类时，可先把已有作品迁移到其他分类。",
    )}
      <div class="modal-body">
        <div class="category-manager-list">${rows}</div>
      </div>
      <div class="modal-foot">
        <span class="form-hint">共 ${state.library.categories.length} 个分类</span>
        <div class="modal-foot-actions">
          <button class="button" data-action="modal-close">关闭</button>
          <button class="button primary" data-action="new-category">${icon("plus", 14)}新增分类</button>
        </div>
      </div>`;
    return modalFrame(content, "modal-small", "分类管理");
  }

  function mediaThumbMarkup(item, active) {
    const source = mediaSource(item);
    const preview =
      item.type === "image" && source
        ? `<img src="${escapeHtml(source)}" alt="">`
        : icon(mediaIconName(item.type), 16);
    return `<button class="media-thumb${active ? " is-active" : ""}" data-action="set-media" data-media-id="${escapeHtml(item.id)}" title="${escapeHtml(item.name || mediaTypeLabel(item.type))}" aria-label="${escapeHtml(item.name || mediaTypeLabel(item.type))}">
      ${preview}
    </button>`;
  }

  function detailStageMarkup(record, category) {
    const selected = record.media.find((item) => item.id === state.detail.mediaId) || record.media[0] || null;
    if (!selected) {
      return `<div class="detail-stage">${coverMarkup(record, category)}</div>`;
    }
    const source = mediaSource(selected);
    let stage = "";
    if (!source) {
      stage = `<div class="detail-placeholder">${icon("archive", 24)}<strong>媒体文件未载入</strong><span>作品索引仍在，但原始文件可能来自另一台电脑，或在清理浏览器数据时被移除。</span></div>`;
    } else if (selected.type === "video") {
      stage = `<video src="${escapeHtml(source)}" controls preload="metadata"></video>`;
    } else if (selected.type === "audio") {
      stage = `<div class="detail-audio">
        <div class="audio-orbit">${icon("audio", 27)}</div>
        <strong>${escapeHtml(selected.name || "音频作品")}</strong>
        <div class="field-hint" style="margin-top:5px">${escapeHtml(mediaTypeLabel(selected.type))}</div>
        <audio src="${escapeHtml(source)}" controls preload="metadata"></audio>
      </div>`;
    } else {
      stage = `<img src="${escapeHtml(source)}" alt="${escapeHtml(selected.name || record.title)}">`;
    }
    const strip = record.media.length
      ? `<div class="media-strip">${record.media
          .map((item) => mediaThumbMarkup(item, item.id === selected.id))
          .join("")}</div>`
      : "";
    return `<div class="detail-stage">${stage}${strip}</div>`;
  }

  function workDetailMarkup() {
    const record = recordOf(state.detail?.recordId);
    if (!record) return "";
    const category = categoryOf(record.category);
    const project = projectOf(record.projectId);
    const link = normalizeLink(record.link);
    const tags = record.tags
      .map((tag) => `<span class="detail-badge">${escapeHtml(tag)}</span>`)
      .join("");
    const chapterWords = record.chapters.reduce(
      (sum, chapter) => sum + countWords(chapter.content),
      0,
    );
    const content = `${modalHeadMarkup(
      category.en || "WORK DETAIL",
      record.title,
      project ? `项目：${project.name}` : "独立作品档案",
      "modal-close",
    )}
      <div class="detail-layout">
        ${detailStageMarkup(record, category)}
        <div class="detail-info">
          <div class="detail-badges" style="--cat:${category.color}">
            <span class="detail-badge cat">${escapeHtml(category.name)}</span>
            <span class="detail-badge">${formatDate(record.publishedAt)}</span>
            ${record.chapters.length ? `<span class="detail-badge">${record.chapters.length} 章 · ${chapterWords.toLocaleString("zh-CN")} 字</span>` : ""}
            ${record.media.length ? `<span class="detail-badge">${record.media.length} 个媒体</span>` : ""}
          </div>
          <h2 class="detail-title">${escapeHtml(record.title)}</h2>
          <p class="detail-desc">${escapeHtml(record.description || "尚未补充作品说明。")}</p>
          ${tags ? `<div class="detail-badges" style="margin-top:15px">${tags}</div>` : ""}
          <div class="meta-grid">
            <div class="meta-item"><span>作品分类</span><strong>${escapeHtml(category.name)}</strong></div>
            <div class="meta-item"><span>所属项目</span><strong>${escapeHtml(project?.name || "未归入项目")}</strong></div>
            <div class="meta-item"><span>作品日期</span><strong>${formatDate(record.publishedAt)}</strong></div>
            <div class="meta-item"><span>最近更新</span><strong>${formatDateTime(record.updatedAt)}</strong></div>
          </div>
          <div class="detail-actions">
            ${record.chapters.length ? `<button class="button primary" data-action="read-work" data-id="${escapeHtml(record.id)}">${icon("book", 14)}开始阅读</button>` : ""}
            <button class="button" data-action="edit-work" data-id="${escapeHtml(record.id)}">${icon("edit", 14)}编辑档案</button>
            ${link ? `<a class="button" href="${escapeHtml(link)}" target="_blank" rel="noopener noreferrer">${icon("arrowRight", 14)}打开链接</a>` : ""}
            <button class="button danger" data-action="delete-work" data-id="${escapeHtml(record.id)}">${icon("trash", 14)}删除</button>
          </div>
        </div>
      </div>`;
    return modalFrame(content, "modal-detail", record.title);
  }

  function readerParagraphsMarkup(content) {
    const text = String(content || "").replace(/\r\n?/g, "\n").trim();
    if (!text) return `<p class="field-hint">这一章还没有正文。</p>`;
    return text
      .split(/\n{2,}/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean)
      .map(
        (paragraph) =>
          `<p>${escapeHtml(paragraph).replace(/\n/g, "<br>")}</p>`,
      )
      .join("");
  }

  function readerMarkup() {
    const record = recordOf(state.reader?.recordId);
    if (!record || !record.chapters.length) return "";
    const category = categoryOf(record.category);
    const index = Math.max(0, Math.min(state.reader.index, record.chapters.length - 1));
    state.reader.index = index;
    const chapter = record.chapters[index];
    const title = chapterTitle(chapter, index);
    const toc = record.chapters
      .map(
        (item, itemIndex) => `<button class="reader-toc-item${itemIndex === index ? " is-active" : ""}" data-action="reader-go" data-index="${itemIndex}" style="--cat:${category.color}">
          <span>${pad2(itemIndex + 1)}</span>
          <span>${escapeHtml(chapterTitle(item, itemIndex))}</span>
        </button>`,
      )
      .join("");
    const selectOptions = record.chapters
      .map(
        (item, itemIndex) =>
          `<option value="${itemIndex}"${itemIndex === index ? " selected" : ""}>${pad2(itemIndex + 1)} · ${escapeHtml(chapterTitle(item, itemIndex))}</option>`,
      )
      .join("");
    const content = `${modalHeadMarkup(
      category.en || "READER",
      record.title,
      `${record.chapters.length} 章 · ${record.chapters.reduce((sum, item) => sum + countWords(item.content), 0).toLocaleString("zh-CN")} 字`,
      "modal-close",
    )}
      <div class="reader-layout">
        <aside class="reader-toc">
          <div class="reader-toc-head">
            <span>CONTENTS</span>
            <h3>${escapeHtml(record.title)}</h3>
          </div>
          <div class="reader-toc-list" style="--cat:${category.color}">${toc}</div>
        </aside>
        <main class="reader-main">
          <div class="reader-page" data-reader-page>
            <div class="reader-page-head">
              <span>${pad2(index + 1)} / ${pad2(record.chapters.length)}</span>
              <strong>${countWords(chapter.content).toLocaleString("zh-CN")} 字</strong>
            </div>
            <h1 class="reader-title">${escapeHtml(title)}</h1>
            <article class="reader-content">${readerParagraphsMarkup(chapter.content)}</article>
          </div>
          <div class="reader-nav">
            <button class="button" data-action="reader-prev" ${index === 0 ? "disabled" : ""}>${icon("chevronLeft", 14)}上一章</button>
            <label class="reader-select">
              <select data-reader-select aria-label="选择章节">${selectOptions}</select>
            </label>
            <button class="button primary" data-action="reader-next" ${index === record.chapters.length - 1 ? "disabled" : ""}>下一章${icon("chevronRight", 14)}</button>
          </div>
        </main>
      </div>`;
    return modalFrame(content, "modal-reader", `${record.title}阅读器`);
  }

  function normalizeLink(value) {
    let text = String(value || "").trim();
    if (!text) return "";
    if (!/^[a-z][a-z0-9+.-]*:/i.test(text) && /^[\w.-]+\.[a-z]{2,}(?:[/?#]|$)/i.test(text)) {
      text = `https://${text}`;
    }
    try {
      const url = new URL(text);
      return ["http:", "https:"].includes(url.protocol) ? url.href : "";
    } catch (error) {
      return "";
    }
  }

  function isoFromDateInput(value) {
    const match = String(value || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!match) return new Date().toISOString();
    const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12, 0, 0);
    return Number.isNaN(date.getTime()) ? new Date().toISOString() : date.toISOString();
  }

  const NOVEL_CHAPTER_HEADING =
    /^第\s*([0-9零〇一二两三四五六七八九十百千万]+)\s*([章回卷篇部集])([\s、：:.·\-—]*)(.*)$/;
  const NOVEL_SPECIAL_HEADING =
    /^(序章|序言|楔子|引子|尾声|后记|前记|前言|番外[一二三四五六七八九十0-9]*)\s*$/;
  const NOVEL_WESTERN_HEADING =
    /^(?:chapter|part|book)\s+[0-9ivxlcdm]+\b[\s.:：\-—]*(.*)$/i;

  function matchNovelHeading(line) {
    const trimmed = String(line || "").trim();
    if (!trimmed || trimmed.length > 48) return null;
    const markdown = trimmed.match(/^(#{1,6})\s+(.+?)\s*#*$/);
    if (markdown) {
      const headingText = markdown[2].trim();
      const inner = headingText.match(NOVEL_CHAPTER_HEADING);
      if (inner) {
        const innerName = (inner[4] || "").trim();
        if (
          innerName.length <= 30 &&
          ((inner[3] || "").trim() ? true : innerName.length <= 8)
        ) {
          return { level: markdown[1].length, text: innerName };
        }
      }
      return { level: markdown[1].length, text: headingText };
    }
    const chinese = trimmed.match(NOVEL_CHAPTER_HEADING);
    if (chinese) {
      const separator = (chinese[3] || "").trim();
      const name = (chinese[4] || "").trim();
      if (name.length > 30) return null;
      if (!separator && name.length > 8) return null;
      return { level: 0, text: name };
    }
    if (NOVEL_SPECIAL_HEADING.test(trimmed)) return { level: 0, text: trimmed };
    const western = trimmed.match(NOVEL_WESTERN_HEADING);
    if (western) return { level: 0, text: (western[1] || "").trim() };
    return null;
  }

  function splitNovelChapters(rawText, fallbackTitle) {
    const text = String(rawText || "").replace(/\r\n?/g, "\n");
    const fallback = String(fallbackTitle || "").trim();
    const lines = text.split("\n");
    const headingAt = [];
    lines.forEach((line, index) => {
      const heading = matchNovelHeading(line);
      if (heading) headingAt.push({ index, heading });
    });
    if (!headingAt.length) {
      const content = text.trim();
      return {
        title: fallback || "未命名小说",
        chapters: content
          ? [{ id: uid("chapter"), title: fallback || "", content }]
          : [],
      };
    }
    const firstNonEmpty = lines.findIndex((line) => line.trim());
    let title = fallback || "未命名小说";
    let start = 0;
    const first = headingAt[0];
    if (
      first.index === firstNonEmpty &&
      first.heading.level === 1 &&
      headingAt.length >= 2
    ) {
      title = first.heading.text || title;
      start = 1;
    }
    const chapters = [];
    for (let index = start; index < headingAt.length; index += 1) {
      const current = headingAt[index];
      const next = headingAt[index + 1];
      let content = lines
        .slice(current.index + 1, next ? next.index : lines.length)
        .join("\n")
        .trim();
      if (index === start && start === 0) {
        const preamble = lines.slice(0, first.index).join("\n").trim();
        if (preamble && (preamble.includes("\n") || preamble.length > 40)) {
          content = `${preamble}\n\n${content}`.trim();
        }
      }
      chapters.push({
        id: uid("chapter"),
        title: current.heading.text || "",
        content,
      });
    }
    return {
      title: title || "未命名小说",
      chapters: chapters.slice(0, MAX_CHAPTERS),
    };
  }

  function docxXmlToText(xml) {
    let text = String(xml || "")
      .replace(/<w:tab[^>]*\/>/g, "\t")
      .replace(/<w:br[^>]*\/>/g, "\n")
      .replace(/<\/w:p>/g, "\n")
      .replace(/<[^>]+>/g, "");
    text = text
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&apos;/g, "'")
      .replace(/&amp;/g, "&");
    return text;
  }

  async function inflateRawBytes(bytes) {
    if (typeof DecompressionStream === "undefined") {
      throw new Error("当前浏览器不支持 DOCX 解压，请改用 TXT 或 Markdown");
    }
    const stream = new Blob([bytes])
      .stream()
      .pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }

  async function readDocxText(file) {
    const buffer = await file.arrayBuffer();
    const view = new DataView(buffer);
    let eocd = -1;
    for (
      let index = buffer.byteLength - 22;
      index >= 0 && index >= buffer.byteLength - 22 - 65535;
      index -= 1
    ) {
      if (view.getUint32(index, true) === 0x06054b50) {
        eocd = index;
        break;
      }
    }
    if (eocd < 0) throw new Error("无法读取 DOCX 文件结构");
    const count = view.getUint16(eocd + 10, true);
    let offset = view.getUint32(eocd + 16, true);
    for (let index = 0; index < count; index += 1) {
      if (view.getUint32(offset, true) !== 0x02014b50) break;
      const compressedSize = view.getUint32(offset + 20, true);
      const nameLength = view.getUint16(offset + 28, true);
      const extraLength = view.getUint16(offset + 30, true);
      const commentLength = view.getUint16(offset + 32, true);
      const localOffset = view.getUint32(offset + 42, true);
      const entryName = new TextDecoder().decode(
        new Uint8Array(buffer, offset + 46, nameLength),
      );
      if (entryName === "word/document.xml") {
        const localNameLength = view.getUint16(localOffset + 26, true);
        const localExtraLength = view.getUint16(localOffset + 28, true);
        const dataStart = localOffset + 30 + localNameLength + localExtraLength;
        const xmlBytes = await inflateRawBytes(
          new Uint8Array(buffer, dataStart, compressedSize),
        );
        return docxXmlToText(new TextDecoder().decode(xmlBytes));
      }
      offset += 46 + nameLength + extraLength + commentLength;
    }
    throw new Error("DOCX 文件中没有可读取的正文");
  }

  async function readNovelSourceFile(file) {
    const name = String(file?.name || "");
    const extension = ((name.match(/\.([^.]+)$/) || [])[1] || "").toLowerCase();
    if (extension === "doc") {
      throw new Error("暂不支持旧版 DOC，请另存为 DOCX 或 TXT");
    }
    if (extension === "docx") return readDocxText(file);
    const bytes = new Uint8Array(await file.arrayBuffer());
    let text = new TextDecoder("utf-8", { fatal: false }).decode(bytes);
    const broken = (text.match(/\uFFFD/g) || []).length;
    if (broken > 0 && broken / Math.max(1, text.length) > 0.008) {
      try {
        text = new TextDecoder("gbk").decode(bytes);
      } catch (error) {
        console.warn("GBK 文稿解码失败", error);
      }
    }
    if (extension === "html" || extension === "htm") {
      const documentText = new DOMParser().parseFromString(text, "text/html");
      text = documentText.body?.innerText || documentText.body?.textContent || "";
    }
    return text.replace(/^\uFEFF/, "");
  }

  function updateProjectTimestamp(projectId) {
    const project = projectOf(projectId);
    if (project) project.updatedAt = new Date().toISOString();
  }

  async function cleanupUnreferencedAssets(candidateIds) {
    const clean = Array.from(new Set(candidateIds || [])).filter(Boolean);
    if (!clean.length) return;
    const referenced = new Set();
    state.library.records.forEach((record) => {
      assetIdsOfRecord(record).forEach((id) => referenced.add(id));
    });
    const remove = clean.filter((id) => !referenced.has(id));
    if (remove.length) await deleteAssets(remove);
  }

  function syncWorkDraftFromForm() {
    if (!state.editor) return;
    const draft = state.editor.draft;
    const read = (field) =>
      document.querySelector(`[data-editor-field="${field}"]`)?.value ?? "";
    draft.title = read("title");
    draft.category = read("category");
    draft.projectId = read("projectId");
    draft.tags = parseTags(read("tags"));
    draft.description = read("description");
    draft.link = read("link");
    const publishedValue = read("publishedAt");
    if (publishedValue) draft.publishedAt = isoFromDateInput(publishedValue);
    document.querySelectorAll("[data-chapter-id]").forEach((element) => {
      const chapter = draft.chapters.find((item) => item.id === element.dataset.chapterId);
      if (!chapter) return;
      const title = element.querySelector('[data-chapter-field="title"]');
      const content = element.querySelector('[data-chapter-field="content"]');
      if (title) chapter.title = title.value;
      if (content) chapter.content = content.value;
    });
  }

  async function saveWorkEditor() {
    if (!state.editor) return;
    syncWorkDraftFromForm();
    const draft = state.editor.draft;
    draft.title = String(draft.title || "").trim().slice(0, 120);
    if (!draft.title) {
      showToast("请填写作品名称", true);
      document.getElementById("workTitle")?.focus();
      return;
    }
    const categoryIds = new Set(state.library.categories.map((category) => category.id));
    if (!categoryIds.has(draft.category)) draft.category = state.library.categories[0]?.id || "painting";
    if (draft.projectId && !projectOf(draft.projectId)) draft.projectId = "";
    const previous = recordOf(draft.id);
    const previousProjectId = previous?.projectId || "";
    const nextRecord = normalizeRecord(
      {
        ...draft,
        link: normalizeLink(draft.link),
        updatedAt: new Date().toISOString(),
        demo: false,
      },
      categoryIds,
    );
    if (!nextRecord) return;
    if (previous) {
      const index = state.library.records.findIndex((record) => record.id === previous.id);
      if (index >= 0) state.library.records[index] = nextRecord;
    } else {
      state.library.records.unshift(nextRecord);
    }
    updateProjectTimestamp(previousProjectId);
    updateProjectTimestamp(nextRecord.projectId);
    if (!saveLibrary()) return;
    const oldAssetIds = state.editor.originalAssetIds || [];
    state.editor = null;
    state.detail = null;
    state.reader = null;
    await cleanupUnreferencedAssets(oldAssetIds);
    renderAll();
    showToast("作品已保存到本机档案");
  }

  function syncProjectDraftFromForm() {
    if (!state.projectEditor) return;
    const draft = state.projectEditor.draft;
    const read = (field) =>
      document.querySelector(`[data-project-field="${field}"]`)?.value ?? "";
    draft.name = read("name");
    draft.description = read("description");
  }

  function saveProjectEditor() {
    if (!state.projectEditor) return;
    syncProjectDraftFromForm();
    const draft = state.projectEditor.draft;
    draft.name = String(draft.name || "").trim().slice(0, 48);
    if (!draft.name) {
      showToast("请填写项目名称", true);
      document.getElementById("projectName")?.focus();
      return;
    }
    draft.description = String(draft.description || "").trim().slice(0, 500);
    draft.updatedAt = new Date().toISOString();
    const existing = projectOf(draft.id);
    if (existing) {
      Object.assign(existing, draft);
    } else {
      state.library.projects.push({
        ...draft,
        createdAt: new Date().toISOString(),
      });
    }
    if (!saveLibrary()) return;
    state.projectEditor = null;
    renderAll();
    showToast(existing ? "项目已更新" : "项目已建立");
  }

  function syncCategoryDraftFromForm() {
    if (!state.categoryEditor) return;
    const draft = state.categoryEditor.draft;
    const read = (field) =>
      document.querySelector(`[data-category-field="${field}"]`)?.value ?? "";
    draft.name = read("name");
    draft.short = read("short");
    draft.mark = read("mark");
    draft.en = read("en");
    draft.desc = read("desc");
  }

  function saveCategoryEditor() {
    if (!state.categoryEditor) return;
    syncCategoryDraftFromForm();
    const draft = state.categoryEditor.draft;
    draft.name = String(draft.name || "").trim().slice(0, 24);
    if (!draft.name) {
      showToast("请填写分类名称", true);
      document.getElementById("categoryName")?.focus();
      return;
    }
    draft.short = String(draft.short || draft.name).trim().slice(0, 12);
    draft.mark = String(draft.mark || draft.name.slice(0, 1) || "档").trim().slice(0, 2);
    draft.en = String(draft.en || "CUSTOM").trim().toUpperCase().slice(0, 32);
    draft.desc = String(draft.desc || "").trim().slice(0, 160);
    const existingIndex = state.library.categories.findIndex(
      (category) => category.id === draft.id,
    );
    if (existingIndex >= 0) {
      state.library.categories[existingIndex] = draft;
    } else {
      state.library.categories.push(draft);
    }
    if (!saveLibrary()) return;
    state.categoryEditor = null;
    state.showCategories = true;
    renderModal();
    renderApp(false);
    showToast(existingIndex >= 0 ? "分类已更新" : "分类已建立");
  }

  async function removeWork(recordId) {
    const record = recordOf(recordId);
    if (!record) return;
    const assetIds = assetIdsOfRecord(record);
    state.library.records = state.library.records.filter((item) => item.id !== recordId);
    updateProjectTimestamp(record.projectId);
    if (!saveLibrary()) return;
    state.confirm = null;
    state.editor = null;
    state.detail = null;
    state.reader = null;
    await cleanupUnreferencedAssets(assetIds);
    if (
      (state.view.type === "category" && !state.library.categories.length) ||
      (state.view.type === "project" && !projectOf(state.view.id))
    ) {
      state.view = { type: "all", id: "" };
    }
    renderAll({ resetScroll: true });
    showToast("作品已删除");
  }

  async function removeProject(projectId) {
    const project = projectOf(projectId);
    if (!project) return;
    const count = projectRecords(projectId).length;
    const now = new Date().toISOString();
    state.library.records.forEach((record) => {
      if (record.projectId === projectId) {
        record.projectId = "";
        record.updatedAt = now;
      }
    });
    state.library.projects = state.library.projects.filter((item) => item.id !== projectId);
    if (!saveLibrary()) return;
    state.confirm = null;
    state.projectEditor = null;
    if (state.view.type === "project" && state.view.id === projectId) {
      state.view = { type: "projects", id: "" };
    }
    renderAll({ resetScroll: true });
    showToast(count ? `项目已删除，${count} 件作品已移出项目` : "项目已删除");
  }

  async function removeCategory(categoryId, targetId) {
    const category = categoryOf(categoryId);
    const target = state.library.categories.find((item) => item.id === targetId);
    if (!category || !target || target.id === category.id) {
      showToast("请选择另一个分类作为迁移目标", true);
      return;
    }
    const affected = categoryCount(category.id);
    const now = new Date().toISOString();
    state.library.records.forEach((record) => {
      if (record.category === category.id) {
        record.category = target.id;
        record.updatedAt = now;
      }
    });
    state.library.categories = state.library.categories.filter(
      (item) => item.id !== category.id,
    );
    if (!saveLibrary()) return;
    state.confirm = null;
    state.categoryEditor = null;
    state.showCategories = true;
    if (state.view.type === "category" && state.view.id === category.id) {
      state.view = { type: "category", id: target.id };
    }
    renderAll();
    showToast(affected ? `分类已删除，${affected} 件作品已迁移` : "分类已删除");
  }

  function moveItem(list, index, direction) {
    const target = index + direction;
    if (index < 0 || target < 0 || target >= list.length) return false;
    const [item] = list.splice(index, 1);
    list.splice(target, 0, item);
    return true;
  }

  async function handleAssetSelection(files, mode) {
    if (!state.editor || !files?.length) return;
    const list = Array.from(files);
    if (mode === "cover") {
      const file = list[0];
      if (!file.type.startsWith("image/")) {
        showToast("封面需要选择图片文件", true);
        return;
      }
      try {
        const assetId = await saveAsset(file);
        state.editor.draft.cover = {
          assetId,
          name: file.name,
          mime: file.type,
          size: file.size,
        };
        state.editor.newAssetIds.add(assetId);
        renderModal();
        showToast("封面已载入");
      } catch (error) {
        console.error(error);
        showToast("封面保存失败，浏览器可能没有足够的本地空间", true);
      }
      return;
    }
    if (mode !== "media") return;
    const remaining = MAX_MEDIA - state.editor.draft.media.length;
    if (remaining <= 0) {
      showToast(`每件作品最多添加 ${MAX_MEDIA} 个媒体`, true);
      return;
    }
    const selected = list.slice(0, remaining);
    let added = 0;
    for (const file of selected) {
      try {
        const assetId = await saveAsset(file);
        const type = mediaTypeFromMime(file.type, file.name);
        state.editor.draft.media.push({
          id: uid("media"),
          assetId,
          url: "",
          name: file.name,
          mime: file.type,
          type,
          size: file.size,
        });
        state.editor.newAssetIds.add(assetId);
        added += 1;
      } catch (error) {
        console.error("媒体保存失败", file.name, error);
      }
    }
    renderModal();
    if (added) {
      showToast(`已添加 ${added} 个媒体文件`);
    } else {
      showToast("媒体文件未能保存，浏览器可能没有足够的本地空间", true);
    }
  }

  async function importNovelFile(file) {
    if (!state.editor || !file) return;
    if (file.size > 30 * 1024 * 1024) {
      showToast("文稿文件不能超过 30 MB", true);
      return;
    }
    try {
      const text = await readNovelSourceFile(file);
      const fallback = file.name.replace(/\.[^.]+$/, "").trim();
      const parsed = splitNovelChapters(text, fallback);
      if (!parsed.chapters.length) {
        showToast("没有从文件中识别到可导入的正文", true);
        return;
      }
      const remaining = MAX_CHAPTERS - state.editor.draft.chapters.length;
      if (remaining <= 0) {
        showToast(`最多保留 ${MAX_CHAPTERS} 章`, true);
        return;
      }
      const chapters = parsed.chapters.slice(0, remaining);
      state.editor.draft.chapters.push(...chapters);
      if (!String(state.editor.draft.title || "").trim() && parsed.title) {
        state.editor.draft.title = parsed.title;
      }
      renderModal();
      showToast(`已导入 ${chapters.length} 章`);
    } catch (error) {
      console.error("文稿导入失败", error);
      showToast(error.message || "文稿导入失败", true);
    }
  }

  function exportLibrary() {
    const payload = {
      format: "design-atelier-local",
      version: 1,
      exportedAt: new Date().toISOString(),
      note: "此备份包含作品索引与媒体引用，不包含保存在 IndexedDB 中的图片、视频或音频二进制文件。",
      library: state.library,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const date = new Date();
    const stamp = `${date.getFullYear()}${pad2(date.getMonth() + 1)}${pad2(date.getDate())}-${pad2(date.getHours())}${pad2(date.getMinutes())}`;
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `设计工作台-档案备份-${stamp}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("档案索引已导出");
  }

  async function handleLibraryImportFile(file) {
    if (!file) return;
    if (file.size > 30 * 1024 * 1024) {
      showToast("JSON 备份不能超过 30 MB", true);
      return;
    }
    try {
      const parsed = JSON.parse(await file.text());
      const source = parsed && parsed.library ? parsed.library : parsed;
      const imported = normalizeLibrary(source);
      state.pendingImport = imported;
      openConfirm({
        title: "导入档案",
        message: `备份中有 ${imported.records.length} 件作品、${imported.projects.length} 个项目。选择合并会保留当前档案，选择覆盖会替换当前档案。`,
        confirmLabel: "合并导入",
        secondaryLabel: "覆盖档案",
        cancelLabel: "取消",
        danger: false,
        onConfirm: () => commitLibraryImport("merge"),
        onSecondary: () => commitLibraryImport("overwrite"),
      });
    } catch (error) {
      console.error("档案导入失败", error);
      showToast("无法读取这个 JSON 备份", true);
    }
  }

  async function commitLibraryImport(mode) {
    const imported = state.pendingImport;
    if (!imported) return;
    state.confirm = null;
    state.pendingImport = null;
    if (mode === "overwrite") {
      state.library = imported;
    } else {
      const merged = deepClone(state.library);
      imported.categories.forEach((category) => {
        const index = merged.categories.findIndex((item) => item.id === category.id);
        if (index >= 0) merged.categories[index] = category;
        else merged.categories.push(category);
      });
      imported.projects.forEach((project) => {
        const index = merged.projects.findIndex((item) => item.id === project.id);
        if (index >= 0) merged.projects[index] = project;
        else merged.projects.push(project);
      });
      imported.records.forEach((record) => {
        const index = merged.records.findIndex((item) => item.id === record.id);
        if (index >= 0) merged.records[index] = record;
        else merged.records.push(record);
      });
      state.library = normalizeLibrary(merged);
    }
    if (!saveLibrary()) return;
    closeModal();
    navigate("overview");
    await hydrateAssets();
    renderAll();
    showToast(mode === "overwrite" ? "档案已覆盖导入" : "备份已合并到当前档案");
  }

  async function clearDemoRecords() {
    const demoRecords = state.library.records.filter((record) => record.demo);
    if (!demoRecords.length) return;
    const assetIds = demoRecords.flatMap(assetIdsOfRecord);
    const demoIds = new Set(demoRecords.map((record) => record.id));
    state.library.records = state.library.records.filter((record) => !demoIds.has(record.id));
    state.library.projects = state.library.projects.filter(
      (project) =>
        project.id !== "demo-project-1" ||
        state.library.records.some((record) => record.projectId === project.id),
    );
    if (!saveLibrary()) return;
    state.confirm = null;
    renderAll({ resetScroll: false });
    await cleanupUnreferencedAssets(assetIds);
    showToast(`已清除 ${demoRecords.length} 条示例作品`);
  }

  function requestDeleteWork(recordId) {
    const record = recordOf(recordId);
    if (!record) return;
    openConfirm({
      title: "删除作品",
      message: `确定删除“${record.title}”吗？作品索引会被移除，不再被其他作品引用的本地媒体也会一并清理。`,
      confirmLabel: "删除作品",
      cancelLabel: "保留",
      danger: true,
      onConfirm: () => removeWork(recordId),
    });
  }

  function requestDeleteProject(projectId) {
    const project = projectOf(projectId);
    if (!project) return;
    openConfirm({
      title: "删除项目",
      message: `确定删除“${project.name}”吗？其中的 ${projectRecords(projectId).length} 件作品会被保留，但不再属于这个项目。`,
      confirmLabel: "删除项目",
      cancelLabel: "取消",
      danger: true,
      onConfirm: () => removeProject(projectId),
    });
  }

  function requestDeleteCategory() {
    if (!state.categoryEditor) return;
    syncCategoryDraftFromForm();
    const draft = state.categoryEditor.draft;
    const targetId = document.querySelector("[data-category-delete-target]")?.value || "";
    const target = state.library.categories.find((category) => category.id === targetId);
    if (!target) {
      showToast("请选择另一个分类作为迁移目标", true);
      return;
    }
    openConfirm({
      title: "删除并迁移分类",
      message: `“${draft.name}”中的 ${categoryCount(draft.id)} 件作品会迁移到“${target.name}”。这个操作不会删除任何作品。`,
      confirmLabel: "删除并迁移",
      cancelLabel: "取消",
      danger: true,
      onConfirm: () => removeCategory(draft.id, target.id),
    });
  }

  function requestClearDemo() {
    const count = state.library.records.filter((record) => record.demo).length;
    if (!count) {
      showToast("当前没有示例数据");
      return;
    }
    openConfirm({
      title: "清除示例数据",
      message: `将从档案馆移除 ${count} 条示例作品。自己登记的作品不会受影响。`,
      confirmLabel: "清除示例",
      cancelLabel: "取消",
      danger: true,
      onConfirm: clearDemoRecords,
    });
  }

  function hasOpenModal() {
    return Boolean(
      state.confirm ||
        state.editor ||
        state.categoryEditor ||
        state.projectEditor ||
        state.detail ||
        state.reader ||
        state.showCategories,
    );
  }

  function dismissConfirm() {
    state.confirm = null;
    renderModal();
  }

  function navigateWithModalClose(type, id) {
    if (hasOpenModal()) closeModal();
    navigate(type, id);
  }

  async function runConfirmCallback(kind) {
    const confirm = state.confirm;
    if (!confirm) return;
    const callback = kind === "secondary" ? confirm.onSecondary : confirm.onConfirm;
    state.confirm = null;
    if (typeof callback !== "function") {
      renderModal();
      return;
    }
    try {
      await callback();
    } catch (error) {
      console.error("确认操作失败", error);
      showToast(error.message || "操作未能完成", true);
      renderModal();
    }
  }

  function focusModalField() {
    requestAnimationFrame(() => {
      const field = document.querySelector("#modalRoot [data-autofocus]");
      if (!field) return;
      field.focus();
      if (typeof field.select === "function" && field.tagName !== "TEXTAREA") {
        field.select();
      }
    });
  }

  function scrollReaderToTop() {
    requestAnimationFrame(() => {
      const page = document.querySelector("[data-reader-page]");
      if (page) page.scrollTop = 0;
    });
  }

  async function handleAction(action, trigger) {
    const id = trigger.dataset.id || "";
    switch (action) {
      case "toggle-sidebar":
        state.sidebarOpen = !state.sidebarOpen;
        renderApp(false);
        return;
      case "close-sidebar":
        state.sidebarOpen = false;
        renderApp(false);
        return;
      case "nav-overview":
        navigateWithModalClose("overview");
        return;
      case "nav-all":
        navigateWithModalClose("all");
        return;
      case "nav-projects":
        navigateWithModalClose("projects");
        return;
      case "nav-category":
        navigateWithModalClose("category", id);
        return;
      case "nav-project":
        navigateWithModalClose("project", id);
        return;
      case "new-work":
        openWorkEditor(null, trigger.dataset.category || "", trigger.dataset.project || "");
        focusModalField();
        return;
      case "open-work":
        openWorkDetail(id);
        return;
      case "edit-work": {
        const record = recordOf(id);
        if (record) openWorkEditor(record);
        focusModalField();
        return;
      }
      case "delete-work":
        requestDeleteWork(id);
        return;
      case "clear-search":
        state.search = "";
        renderAll({ resetScroll: true });
        return;
      case "toggle-tag": {
        const tag = trigger.dataset.tag || "";
        state.tag = state.tag === tag ? "" : tag;
        renderAll({ resetScroll: false });
        return;
      }
      case "clear-tag":
        state.tag = "";
        renderAll({ resetScroll: false });
        return;
      case "clear-search-tag":
        state.search = "";
        state.tag = "";
        renderAll({ resetScroll: false });
        return;
      case "open-category-actions":
        closeModal();
        state.showCategories = true;
        state.sidebarOpen = false;
        renderApp(false);
        renderModal();
        return;
      case "new-project":
        openProjectEditor();
        focusModalField();
        return;
      case "edit-project":
        openProjectEditor(projectOf(id));
        focusModalField();
        return;
      case "delete-project":
        requestDeleteProject(id);
        return;
      case "save-project":
        saveProjectEditor();
        return;
      case "new-category":
        openCategoryEditor();
        focusModalField();
        return;
      case "edit-category":
        openCategoryEditor(
          state.library.categories.find((category) => category.id === id),
        );
        focusModalField();
        return;
      case "save-category":
        saveCategoryEditor();
        return;
      case "request-delete-category":
        requestDeleteCategory();
        return;
      case "choose-project-tone": {
        syncProjectDraftFromForm();
        const tone = TONE_PALETTE[Number(trigger.dataset.tone)] || TONE_PALETTE[0];
        Object.assign(state.projectEditor.draft, tone);
        renderModal();
        return;
      }
      case "choose-category-tone": {
        syncCategoryDraftFromForm();
        const tone = TONE_PALETTE[Number(trigger.dataset.tone)] || TONE_PALETTE[0];
        Object.assign(state.categoryEditor.draft, tone);
        renderModal();
        focusModalField();
        return;
      }
      case "move-category-up":
      case "move-category-down": {
        const index = state.library.categories.findIndex((category) => category.id === id);
        const direction = action === "move-category-up" ? -1 : 1;
        if (moveItem(state.library.categories, index, direction)) {
          saveLibrary();
          renderApp(false);
          renderModal();
        }
        return;
      }
      case "save-work":
        await saveWorkEditor();
        return;
      case "remove-cover":
        if (state.editor) {
          state.editor.draft.cover = "";
          renderModal();
        }
        return;
      case "remove-media":
        if (state.editor) {
          state.editor.draft.media = state.editor.draft.media.filter(
            (item) => item.id !== trigger.dataset.mediaId,
          );
          renderModal();
        }
        return;
      case "add-chapter":
        if (state.editor && state.editor.draft.chapters.length < MAX_CHAPTERS) {
          state.editor.draft.chapters.push({
            id: uid("chapter"),
            title: "",
            content: "",
          });
          renderModal();
          focusModalField();
        }
        return;
      case "remove-chapter":
        if (state.editor) {
          state.editor.draft.chapters = state.editor.draft.chapters.filter(
            (chapter) => chapter.id !== trigger.dataset.chapterId,
          );
          renderModal();
        }
        return;
      case "move-chapter-up":
      case "move-chapter-down":
        if (state.editor) {
          const index = state.editor.draft.chapters.findIndex(
            (chapter) => chapter.id === trigger.dataset.chapterId,
          );
          const direction = action === "move-chapter-up" ? -1 : 1;
          if (moveItem(state.editor.draft.chapters, index, direction)) renderModal();
        }
        return;
      case "set-media":
        if (state.detail) {
          state.detail.mediaId = trigger.dataset.mediaId || "";
          renderModal();
        }
        return;
      case "read-work":
        openReader(id, 0);
        scrollReaderToTop();
        return;
      case "reader-go":
        if (state.reader) {
          state.reader.index = Math.max(0, Number(trigger.dataset.index) || 0);
          renderModal();
          scrollReaderToTop();
        }
        return;
      case "reader-prev":
        if (state.reader && state.reader.index > 0) {
          state.reader.index -= 1;
          renderModal();
          scrollReaderToTop();
        }
        return;
      case "reader-next": {
        if (!state.reader) return;
        const record = recordOf(state.reader.recordId);
        if (record && state.reader.index < record.chapters.length - 1) {
          state.reader.index += 1;
          renderModal();
          scrollReaderToTop();
        }
        return;
      }
      case "export-library":
        exportLibrary();
        return;
      case "import-library":
        document.getElementById("libraryImportInput")?.click();
        return;
      case "clear-demo":
        requestClearDemo();
        return;
      case "confirm-accept":
        await runConfirmCallback("primary");
        return;
      case "confirm-secondary":
        await runConfirmCallback("secondary");
        return;
      case "confirm-cancel":
        dismissConfirm();
        return;
      case "close-modal":
        closeModal();
        return;
      case "modal-close":
        closeModal();
        return;
      default:
        console.warn("未处理的界面动作", action);
    }
  }

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-action]");
    if (!trigger) return;
    const action = trigger.dataset.action;
    if (action === "close-modal" && event.target.closest(".modal")) return;
    if (action === "close-modal" && state.confirm) {
      dismissConfirm();
      return;
    }
    event.preventDefault();
    handleAction(action, trigger).catch((error) => {
      console.error("界面操作失败", error);
      showToast(error.message || "操作未能完成", true);
    });
  });

  document.addEventListener("input", (event) => {
    const target = event.target;
    if (target.id === "globalSearch") {
      state.search = target.value;
      renderApp(false, true);
      return;
    }
    if (state.editor && target.dataset.editorField) {
      const field = target.dataset.editorField;
      if (field === "tags") state.editor.draft.tags = parseTags(target.value);
      else state.editor.draft[field] = target.value;
      return;
    }
    if (state.editor && target.dataset.chapterField) {
      const row = target.closest("[data-chapter-id]");
      const chapter = state.editor.draft.chapters.find(
        (item) => item.id === row?.dataset.chapterId,
      );
      if (chapter) chapter[target.dataset.chapterField] = target.value;
      return;
    }
    if (state.projectEditor && target.dataset.projectField) {
      state.projectEditor.draft[target.dataset.projectField] = target.value;
      return;
    }
    if (state.categoryEditor && target.dataset.categoryField) {
      state.categoryEditor.draft[target.dataset.categoryField] = target.value;
    }
  });

  document.addEventListener("change", (event) => {
    const target = event.target;
    if (target.matches("[data-sort-select]")) {
      state.sort = target.value;
      renderAll({ resetScroll: false });
      return;
    }
    if (target.matches("[data-reader-select]") && state.reader) {
      state.reader.index = Number(target.value) || 0;
      renderModal();
      scrollReaderToTop();
      return;
    }
    if (target.dataset.editorField === "category" && state.editor) {
      state.editor.draft.category = target.value;
      renderModal();
      return;
    }
    if (target.dataset.fileInput === "cover") {
      handleAssetSelection(target.files, "cover").finally(() => {
        target.value = "";
      });
      return;
    }
    if (target.dataset.fileInput === "media") {
      handleAssetSelection(target.files, "media").finally(() => {
        target.value = "";
      });
      return;
    }
    if (target.dataset.fileInput === "novel") {
      const file = target.files?.[0];
      importNovelFile(file).finally(() => {
        target.value = "";
      });
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (state.confirm) {
        dismissConfirm();
      } else if (hasOpenModal()) {
        closeModal();
      } else if (state.sidebarOpen) {
        state.sidebarOpen = false;
        renderApp(false);
      }
      return;
    }
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (hasOpenModal()) return;
      state.sidebarOpen = false;
      renderApp(false);
      requestAnimationFrame(() => {
        const input = document.getElementById("globalSearch");
        if (!input) return;
        input.focus();
        input.select();
      });
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    const importInput = document.getElementById("libraryImportInput");
    importInput?.addEventListener("change", () => {
      const file = importInput.files?.[0];
      handleLibraryImportFile(file).finally(() => {
        importInput.value = "";
      });
    });
    renderAll({ resetScroll: true });
    hydrateAssets().then(() => {
      renderAll({ resetScroll: false });
    });
  });
})();
