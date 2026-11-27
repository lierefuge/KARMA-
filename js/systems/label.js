/* ============================================================
   KARMA — systems/label.js
   Oyuncunun müzik şirketi (label):
   kurma, güç hesabı, A&R adayları, sözleşme teklifi & karar motoru,
   kadro (roster) yönetimi ve günlük şirket geliri.

   NOT: Feature teklifleri burada DEĞİL, relations.js içindedir.
        Şirket teklifi (kontrat) ile feature kesinlikle ayrıdır.
   ============================================================ */
(function (K) {
  "use strict";

  const U = K.util;
  const MY = "my_label";

  K.label = {

    /* ---------------- kurulum ---------------- */
    canFound() {
      const s = K.state;
      return !s.label && s.balance >= K.ECON.labelFoundCost &&
        s.player.popularity >= K.ECON.labelFoundMinPop &&
        K.playerAge() >= (K.ECON.labelFoundMinAge || 18);
    },

    found(name) {
      const s = K.state;
      if (s.label) { K.toast("Şirketin zaten var", "", "warn"); return false; }
      if (s.balance < K.ECON.labelFoundCost) {
        K.toast("Yetersiz bakiye", `Şirket kurmak için ${U.money(K.ECON.labelFoundCost)} gerekiyor.`, "bad");
        return false;
      }
      if (s.player.popularity < K.ECON.labelFoundMinPop) {
        K.toast("Popülerlik yetersiz", `Şirket kurmak için en az ${K.ECON.labelFoundMinPop} popülerlik gerekli.`, "bad");
        return false;
      }
      /* v10.56 — yaş kapısı: 18 yaşından küçükken şirket kurulamaz. */
      const _minAge = K.ECON.labelFoundMinAge || 18;
      if (K.playerAge() < _minAge) {
        K.toast("Yaş yetersiz", `Şirket kurmak için ${_minAge} yaşında olmalısın (şu an ${K.playerAge()}).`, "bad");
        return false;
      }
      K.economy.spend(K.ECON.labelFoundCost, "label_found");
      s.label = {
        id: MY,
        name: name || (s.player.stageName + " Music"),
        foundedDay: s.day,
        power: 22,
        funds: 0,
        royalty: 30,             // şirketin sanatçıdan aldığı pay (%)
        roster: [],              // artistId listesi
        catalog: [],             // şirket etiketiyle yayınlanan şarkı id'leri
        monthlyStreams: 0,
        totalRevenue: 0,
        level: 1
      };
      s.flags.labelUnlocked = true;
      K.label.ensureLabel2();
      K.toast("🏢 Şirket kuruldu!", `"${s.label.name}" artık aktif.`, "ok");
      K.save(); K.refresh();
      return true;
    },

    hasLabel() { return !!K.state.label; },

    /* ============================================================
       v10.66 — ŞİRKET DEPARTMANLARI (A&R · Pazarlama · Dağıtım)
       Her departmanın 1-3 seviyesi var: aylık gideri ve somut oyun etkisi.
       A&R → yayın kalitesi · Pazarlama → ilk gün erişimi · Dağıtım → teslim hızı
       ============================================================ */
    deptDefs() {
      return [
        { id: "ar", name: "A&R", icon: "🎯", desc: "Repertuar ekibi: kayıt kalitesine katkı.",
          levels: [{ q: 0, cost: 0, upkeep: 0 }, { q: 2, cost: 25000, upkeep: 8000 }, { q: 5, cost: 60000, upkeep: 18000 }] },
        { id: "marketing", name: "Pazarlama", icon: "📣", desc: "Çıkış erişimini büyütür.",
          levels: [{ m: 1, cost: 0, upkeep: 0 }, { m: 1.12, cost: 20000, upkeep: 7000 }, { m: 1.28, cost: 55000, upkeep: 16000 }] },
        { id: "dist", name: "Dağıtım", icon: "🚚", desc: "Mağaza teslimini hızlandırır.",
          levels: [{ d: 0, cost: 0, upkeep: 0 }, { d: 3, cost: 18000, upkeep: 6000 }, { d: 6, cost: 45000, upkeep: 14000 }] }
      ];
    },

    depts() {
      const l = K.state.label;
      if (!l) return { ar: 1, marketing: 1, dist: 1 };
      l.depts = l.depts || { ar: 1, marketing: 1, dist: 1 };
      return l.depts;
    },

    deptLevel(id) { return Number((K.label.depts() || {})[id] || 1); },

    deptUpgradeCost(id) {
      const def = K.label.deptDefs().find(x => x.id === id);
      if (!def) return null;
      const lvl = K.label.deptLevel(id);
      if (lvl >= def.levels.length) return null;
      return def.levels[lvl].cost;
    },

    upgradeDept(id) {
      const l = K.state.label;
      if (!l) return { ok: false, reason: "no-label" };
      const cost = K.label.deptUpgradeCost(id);
      if (cost == null) return { ok: false, reason: "max" };
      if ((l.funds || 0) < cost) return { ok: false, reason: "funds", cost };
      l.funds -= cost;
      const d = K.label.depts();
      d[id] = (d[id] || 1) + 1;
      K.toast("🏢 Departman yükseltildi", `${id.toUpperCase()} seviye ${d[id]} · ${U.money(cost)}`, "ok");
      K.save(); if (K.refresh) K.refresh();
      return { ok: true, level: d[id], cost };
    },

    /* departmanların toplu etkisi (yoksa nötr değerler) */
    deptBonus() {
      const out = { quality: 0, marketingMult: 1, distDays: 0, upkeep: 0 };
      if (!K.state.label) return out;
      K.label.deptDefs().forEach(def => {
        const lvl = K.label.deptLevel(def.id);
        const row = def.levels[Math.min(lvl, def.levels.length) - 1] || def.levels[0];
        out.upkeep += row.upkeep || 0;
        if (def.id === "ar") out.quality += row.q || 0;
        if (def.id === "marketing") out.marketingMult *= (row.m || 1);
        if (def.id === "dist") out.distDays += row.d || 0;
      });
      out.distDays = Math.min(10, out.distDays);
      return out;
    },

    /* ---------------- güç hesabı ---------------- */
    power() {
      const s = K.state;
      if (!s.label) return 0;
      const rosterScore = s.label.roster.reduce((sum, id) => {
        const a = K.artistById(id);
        return sum + (a ? a.popularity * 0.55 : 0);
      }, 0);
      const catalogScore = Math.min(22, s.label.catalog.length * 1.6);
      const fundScore = Math.min(18, (s.balance + s.label.funds) / 60000);
      const levelScore = (s.label.level - 1) * 4;
      const p = 18 + rosterScore * 0.5 + catalogScore + fundScore + levelScore;
      s.label.power = U.clamp(Math.round(p), 5, 100);
      return s.label.power;
    },

    /* ---------------- aday sanatçılar ---------------- */
    candidates() {
      const s = K.state;
      return K.artistList().filter(a =>
        !(s.label && s.label.roster.includes(a.id)) &&
        a.id !== "player"
      ).map(a => ({
        artist: a,
        signed: a.labelId,
        currentLabel: a.labelId ? K.labelById(a.labelId) : null,
        relation: K.relation(a.id)
      }));
    },

    /* ---------------- sözleşme teklifi değerlendirmesi ---------------- */
    /*
      Karar değişkenleri:
        - samimiyet (affinity)
        - sanatçının popülerliği
        - şirketin gücü (labelPower)
        - teklifin şartları (avans + royalty + süre)
        - sanatçının mevcut şirketi (bağlılık + güç)
    */
    evaluate(artistId, terms) {
      const s = K.state;
      const a = K.artistById(artistId);
      const rel = K.relation(artistId);
      const t = a.traits;
      const labelPower = K.label.power();

      const reasons = [];

      // 1) samimiyet
      const affScore = rel.affinity * 0.45;
      if (rel.affinity < 40) reasons.push("Seni yeterince tanımıyor (samimiyet düşük).");
      else if (rel.affinity >= 70) reasons.push("Sana güveniyor ve samimiyetiniz yüksek.");

      // 2) teklif şartları
      const advanceScore = U.clamp(terms.advance / 5000, 0, 38);
      const royaltyScore = (terms.artistRoyalty - 50) * 0.55;
      const lengthScore = terms.lengthDays <= 180 ? 4 : terms.lengthDays <= 365 ? 0 : -6;
      if (terms.artistRoyalty >= 70) reasons.push("Yüksek sanatçı payı cazip.");
      if (terms.advance >= 120000) reasons.push("Avans teklifi güçlü.");

      // 3) şirket gücü vs sanatçı popülerliği
      const powerGap = labelPower - a.popularity * 0.9;
      const powerScore = powerGap * (0.32 + t.ego * 0.05);
      if (powerGap > 10) reasons.push("Şirketinin gücü onun seviyesinin üzerinde.");
      else if (powerGap < -15) reasons.push("Şirketin onun kariyeri için yeterince güçlü görünmüyor.");

      // 4) mevcut şirket bağlılığı
      let currentPenalty = 0;
      if (a.labelId && a.labelId !== MY) {
        const cur = K.labelById(a.labelId);
        currentPenalty = (cur ? cur.power * 0.34 : 0) + t.loyalty * 3.6;
        reasons.push(`${cur ? cur.name : "Mevcut şirketi"} ile bağı var (bağlılık ${t.loyalty}/10).`);
      }

      let score = 18 + affScore + advanceScore + royaltyScore + lengthScore + powerScore - currentPenalty;
      const probability = U.clamp(score / 100, 0.02, 0.96);
      const accepted = rel.affinity >= 40 && Math.random() < probability;

      return { score: Math.round(score), probability, accepted, reasons, labelPower };
    },

    /* ---------------- teklif yap ---------------- */
    offerContract(artistId, terms) {
      const s = K.state;
      if (!K.label.hasLabel()) { K.toast("Şirketin yok", "Önce kendi şirketini kurmalısın.", "warn"); return; }
      const a = K.artistById(artistId);
      const rel = K.relation(artistId);
      if (rel.affinity < 40) {
        K.toast("Samimiyet yetersiz", `${a.stageName} henüz seni yeterince tanımıyor (min. 40).`, "warn");
        return;
      }
      if (s.label.roster.includes(artistId)) { K.toast("Zaten kadroda", `${a.stageName} şirketinde.`, "warn"); return; }

      const res = K.label.evaluate(artistId, terms);
      const arBoost = K.label.staffBonus().signing;
      if (!res.accepted && arBoost > 0 && rel.affinity + arBoost >= 40 && Math.random() < Math.min(0.5, arBoost / 40)) {
        res.accepted = true;
        res.byAR = true;
      }
      if (!res.accepted) {
        rel.affinity = U.clamp(rel.affinity - 2, 0, 100);
        rel.flags.contractOffered = true;
        s.player.reputation = Math.max(0, s.player.reputation - 1);
        K.toast("❌ Teklif reddedildi", `${a.stageName} teklifini kabul etmedi. (Şans: ${Math.round(res.probability * 100)}%)`, "bad");
        // red mesajı DM'e düşer
        K.relations.pushArtistMessage(artistId, K.relations.declineText(a), "system");
        K.save(); K.refresh();
        return { accepted: false, res };
      }

      // kabul: maliyet
      const buyout = a.labelId && a.labelId !== MY ? Math.round((K.labelById(a.labelId)?.fee || 100000) * 1.4) : 0;
      const total = terms.advance + buyout;
      if (!K.economy.canAfford(total)) {
        K.toast("Yetersiz bakiye", `Avans + buyout için ${U.money(total)} gerekiyor.`, "bad");
        return { accepted: false, res, insufficient: true };
      }
      K.economy.spend(total, "contract");

      // transfer
      if (a.labelId) a.labelId = null;
      a.labelId = MY;
      s.label.roster.push(artistId);
      s.label.catalog = s.label.catalog || [];
      s.player.reputation += 6;

      K.relations.pushArtistMessage(artistId,
        K.relations.acceptText(a), "system");
      K.toast("✅ Anlaşma sağlandı!", `${a.stageName} artık şirketinin kadrosunda.`, "ok");
      K.save(); K.refresh();
      return { accepted: true, res, cost: total };
    },

    /* ---------------- kadro ---------------- */
    rosterArtists() {
      if (!K.state.label) return [];
      return K.state.label.roster.map(id => K.artistById(id)).filter(Boolean);
    },

    /* ---------------- EKİP (personel) ---------------- */
    STAFF: {
      manager:  { name: "Menajer",     icon: "🧑‍💼", base: 90000,  max: 5, desc: "Şirket gelirini artırır (+%12/seviye).", effect: "gelir" },
      producer: { name: "Prodüktör",   icon: "🎛️", base: 75000,  max: 5, desc: "Yayın kalitesini artırır (+3/seviye).", effect: "kalite" },
      pr:       { name: "PR Uzmanı",   icon: "📣", base: 60000,  max: 5, desc: "Promosyon etkisini artırır (+%10/seviye).", effect: "promo" },
      ar:       { name: "A&R",         icon: "🔎", base: 110000, max: 5, desc: "Keşif ve imzalama şansını artırır.", effect: "signing" }
    },

    staffLevel(role) { return (K.state.staff && K.state.staff[role]) || 0; },

    staffCost(role) {
      const d = K.label.STAFF[role];
      const lvl = K.label.staffLevel(role);
      return Math.round(d.base * Math.pow(1.75, lvl));
    },

    hireStaff(role) {
      const d = K.label.STAFF[role];
      if (!d) return false;
      if (!K.label.hasLabel()) { K.toast("Şirketin yok", "Önce şirket kur.", "warn"); return false; }
      const lvl = K.label.staffLevel(role);
      if (lvl >= d.max) { K.toast("Maksimum seviye", `${d.name} zaten en üst seviyede.`, "warn"); return false; }
      const cost = K.label.staffCost(role);
      if (!K.economy.canAfford(cost)) { K.toast("Yetersiz bakiye", `${U.money(cost)} gerekiyor.`, "bad"); return false; }
      K.economy.spend(cost, "staff");
      K.state.staff[role] = lvl + 1;
      K.toast(d.icon + " İşe alındı", `${d.name} seviye ${lvl + 1}`, "ok");
      K.save(); K.refresh();
      return true;
    },

    staffBonus() {
      return {
        income: 1 + K.label.staffLevel("manager") * 0.12,
        quality: K.label.staffLevel("producer") * 3,
        promo: 1 + K.label.staffLevel("pr") * 0.10,
        signing: K.label.staffLevel("ar") * 4
      };
    },

    /* ---------------- KATALOG ---------------- */
    catalogAdd(title, artistId) {
      const s = K.state;
      s.catalog = s.catalog || [];
      const entry = { id: U.uid("cat"), title, artistId, day: s.day, revenue: 0 };
      s.catalog.unshift(entry);
      s.catalog = s.catalog.slice(0, 120);
      return entry;
    },

    catalogList() { return (K.state.catalog || []); },

    catalogValue() {
      const roster = K.label.rosterArtists();
      const base = roster.reduce((n, a) => n + a.monthly, 0) * 0.35;
      return Math.round(base + K.label.catalogList().length * 8000);
    },

    /* şirket gücünü yükselt (yatırım) */
    invest(amount) {
      const s = K.state;
      if (!K.economy.canAfford(amount)) { K.toast("Yetersiz bakiye", "", "bad"); return; }
      K.economy.spend(amount, "label_invest");
      s.label.funds += amount;
      const before = s.label.level;
      s.label.level = U.clamp(1 + Math.floor(s.label.funds / 400000), 1, 10);
      if (s.label.level > before) K.toast("🏆 Şirket büyüdü", `Şirket seviyesi ${s.label.level} oldu.`, "ok");
      K.save(); K.refresh();
    },

    /* kadro sanatçısı adına single yayınla (şirket kataloğu) */
    releaseForArtist(artistId, opts) {
      const s = K.state;
      const a = K.artistById(artistId);
      if (!a) return;
      const cost = 45000;
      if (!K.economy.canAfford(cost)) { K.toast("Yetersiz bakiye", `${U.money(cost)} gerekiyor.`, "bad"); return; }
      K.economy.spend(cost, "label_release");
      a.monthly = Math.round(a.monthly * U.rand(1.02, 1.06));
      a.popularity = U.clamp(a.popularity + U.rand(0.2, 0.8), 0, 99);
      const bonus = K.label.staffBonus();
      a.popularity = U.clamp(a.popularity + bonus.quality * 0.15, 0, 99);
      /* DÜZELTME (v10.24): eskiden katalog kaydı eklendikten sonra buraya
         YENİ bir rastgele id push ediliyordu (`U.uid("cat")`), yani
         `label.catalog` içindeki referanslar hiçbir kayda karşılık gelmiyordu
         (boşa düşen id). Şirket gücü `catalog.length` üzerinden hesaplandığı
         için bu, katalog bütünlüğünü bozuyordu. Artık GERÇEK kaydın id'si
         yazılır. */
      const entry = K.label.catalogAdd((opts && opts.title) || (a.stageName + " — yeni single"), artistId);
      if (entry && entry.id) s.label.catalog.push(entry.id);
      s.label.monthlyStreams = K.label.rosterArtists().reduce((x, ar) => x + ar.monthly, 0);
      K.toast("📀 Şirket yayını", `${a.stageName} için yeni yayın çıktı.`, "ok");
      K.save(); K.refresh();
    },

    /* ---------------- OYUNCUNUN ŞİRKET SÖZLEŞMESİ ----------------
       Oyuncu bir şirkete bağlıysa: şartlar, recoup durumu, süre ve
       yayın yükümlülüğü görünür ve oyunu etkiler. */
    myDeal() {
      const p = K.state.player;
      if (!p.labelId || !p.labelDeal) return null;
      const l = K.labelById(p.labelId);
      const d = p.labelDeal;
      return {
        label: l,
        deal: d,
        recoupLeft: Math.max(0, (d.advance || 0) - (d.recouped || 0)),
        recoupPct: d.advance ? Math.round(U.clamp(((d.recouped || 0) / d.advance) * 100, 0, 100)) : 100,
        endDay: (d.startDay || 0) + (d.lengthDays || 180)
      };
    },

    // Snapshot rights at delivery. Expiry ends new obligations, not old master rights.
    releaseTerms() {
      const p = K.state.player, d = p.labelDeal;
      if (!p.labelId) return { labelId: null, royalty: 0, dealId: null };
      if (d && !d.id) d.id = U.uid("deal");
      const l = K.labelById(p.labelId) || {};
      return { labelId: p.labelId, royalty: d && d.labelRoyalty != null ? d.labelRoyalty : (l.royalty == null ? 50 : l.royalty), dealId: d ? d.id : null };
    },

    expirePlayerContract() {
      const s = K.state, p = s.player, d = p.labelDeal;
      if (!p.labelId || !d || s.day < (d.startDay || 0) + (d.lengthDays || 180)) return false;
      const terms = K.label.releaseTerms();
      // Older saves have no per-release snapshot: preserve their existing rights.
      (p.songs || []).concat(p.releases || []).forEach(x => {
        if (x.labelTerms === undefined) x.labelTerms = { ...terms };
      });
      (p.royalties || []).forEach(r => {
        if (r.labelTerms === undefined) {
          const song = (p.songs || []).find(x => x.id === r.songId);
          r.labelTerms = { ...((song && song.labelTerms) || terms) };
        }
      });
      d.endedDay = s.day;
      p.labelHistory = p.labelHistory || [];
      p.labelHistory.push(d);
      p.labelId = null;
      p.labelDeal = null;
      K.toast("🏢 Sözleşmen tamamlandı", "Yeni yayınlarında bağımsızsın. Önceki yayınların hakları ve kalan avans hesabı korunuyor.", "ok");
      return true;
    },

    /* sözleşme yükümlülüğü: uzun süre yayın yoksa şirket uyarır (itibar −) */
    playerContractTick() {
      const s = K.state, p = s.player;
      K.label.expirePlayerContract();
      if (!p.labelId || !p.labelDeal) return;
      const lastRel = Math.max(0, p.labelDeal.startDay || 1, ...(p.songs || []).map(x => x.publishedDay || 0));
      const idle = s.day - lastRel;
      if (idle > 60 && (s.day - (p.labelDeal.warnDay || 0) > 30)) {
        p.labelDeal.warnDay = s.day;
        p.reputation = Math.max(0, (p.reputation || 0) - 2);
        const l = K.labelById(p.labelId);
        K.toast("🏢 Şirket uyarısı", (l ? l.name : "Şirket") + ": 60 gündür yayın yok. İtibar −2.", "warn");
        s.notifications = (s.notifications || []).concat([{
          title: "🏢 Şirket uyarısı", msg: (l ? l.name : "Şirket") + " yeni yayın bekliyor. Aksi hâlde sözleşme riske girer.", kind: "warn", day: s.day
        }]).slice(-60);
      }
    },

    /* ---------------- günlük tick ---------------- */
    dailyTick() {
      const s = K.state;
      if (!s.label) return;
      K.label.ensureLabel2();
      K.label._advanceProjects();

      K.label.power();
      s.label.monthlyStreams = K.label.rosterArtists().reduce((x, ar) => x + ar.monthly, 0);

      // şirket günlük net geliri
      const net = K.economy.labelDailyNet();
      if (net > 0) {
        K.economy.earn(net, "label_income");
        s.label.totalRevenue += net;
      }

      /* ŞİRKET DESTEĞİ — DÜZELTME (v10.8)
         Eskiden kadroya giren sanatçı `dinleyici × rand(1.0,1.012)` ile
         SOYUT biçimde büyüyordu; şirketin gerçek katkısı (yayın, bütçe,
         promo) hiç yoktu — yani "kadro" mekanik bir sayıydı.
         Artık şirket sanatçının YAYIN KADANSINI gerçekten hızlandırır:
         güç ve ekip arttıkça sanatçı daha sık şarkı çıkarır, o şarkılar
         listeye ve sanatçı sayfasına düşer, şirket geliri gerçekten
         kadronun dinlenmesinden gelir. */
      K.label.rosterArtists().forEach(ar => {
        const power = K.label.power();
        const staffBoost = (K.label.staffLevel("pr") || 0) * 0.10 + (K.label.staffLevel("manager") || 0) * 0.07;
        /* Şirketin hedef yayın aralığı: güç ve ekip büyüdükçe kısalır.
           Yeni bir şirket ~50 gün, güçlü bir şirket ~25 gün. */
        const targetGap = Math.round(U.clamp(60 - power * 0.45 - staffBoost * 25, 22, 80));
        if (ar._nextRelease && ar._nextRelease > s.day + targetGap) {
          /* hedefe doğru yumuşak çekme (ani sıçrama yok) */
          const excess = ar._nextRelease - s.day - targetGap;
          ar._nextRelease = Math.max(s.day + 8, ar._nextRelease - Math.max(1, Math.round(excess * 0.08)));
        }
        /* DÜZELTME (v10.24) — KADRO BÜYÜMESİNE GERÇEKÇİ TAVAN
           Eskiden `monthly *= 1..1,008` idi: günde ortalama %0,4 BİLEŞİK
           artış ve HİÇBİR üst sınır yok. 520 günlük simülasyonda kadro
           10M → 70M aylık dinleyiciye çıkıyor, şirket geliri üstel
           patlıyordu (aylık ~3,5M ₺). Oyuncunun kendi eğrisi bu sorundan
           v10.17'de kurtarılmıştı (dikkat dalgası: yüksel→zirve→düş) ama
           kadro NPC'lerine uygulanmamıştı.
           Tavan, oyunun KENDİ kalibrasyonundan alınır (bkz. core/game.js
           `listenerTarget`): aylık dinleyici ≈ popülerlik² × 700.
           Popülerlik 99'da durduğu için tavan da ~6,9M'da durur; sanatçı
           tavana kadar büyür, sonra platoda dalgalanır — gerçek bir
           kariyer gibi (sonsuz büyüme yerine zirve + plato). */
        const ceiling = Math.pow(ar.popularity || 10, 2) * 700;
        ar.monthly = ar.monthly < ceiling
          ? Math.round(ar.monthly * U.rand(1.0, 1.008))
          : Math.round(ar.monthly * U.rand(0.997, 1.002));
        ar.popularity = U.clamp(ar.popularity + U.rand(0, 0.09), 0, 99);
      });

      // rastgele: kadro sanatçısı promosyon isteyebilir
      if (s.label.roster.length && U.chance(0.10)) {
        const ar = U.pick(K.label.rosterArtists());
        if (ar) {
          K.relations.pushArtistMessage(ar.id,
            U.pick([
              "Yeni işim için biraz promo ayarlayabilir misin? Şirket desteği lazım.",
              "Şirket olarak bu parçaya biraz bütçe ayırsak uçardı hocam.",
              "Radyo promosyonu düşünelim mi? Bu şarkının hakkı bu değil."
            ]), "chat", { topic: "promo_request" });
        }
      }
    },

    /* ============================================================
       LABEL 2.0 — Kasa, Sözleşmeler, Projeler ve İtibar
       ============================================================ */
    FORMATS: {
      single: { id: "single", name: "Single", days: 7,  cost: 45000,  mult: 1.0 },
      ep:     { id: "ep",     name: "EP",     days: 21, cost: 120000, mult: 2.4 },
      lp:     { id: "lp",     name: "LP",     days: 45, cost: 280000, mult: 5.2 }
    },

    ensureLabel2() {
      const s = K.state;
      if (!s || !s.label) return null;
      const lb = s.label;
      if (lb.reputation == null) lb.reputation = lb.power || 22;
      if (!lb.contracts || typeof lb.contracts !== "object") lb.contracts = {};
      if (!Array.isArray(lb.projects)) lb.projects = [];
      if (!Array.isArray(lb.ledger)) lb.ledger = [];
      (lb.roster || []).forEach(id => {
        if (!lb.contracts[id]) {
          lb.contracts[id] = {
            startDay: lb.foundedDay || s.day || 1,
            durationDays: 365,
            royalty: lb.royalty || 30,
            morale: 70
          };
        }
      });
      return lb;
    },

    transferFunds(amount) {
      const s = K.state;
      const amt = Math.round(Number(amount) || 0);
      if (!s.label || amt <= 0) return false;
      K.label.ensureLabel2();
      if (!K.economy.canAfford(amt)) {
        K.toast("Yetersiz kişisel bakiye", `${U.money(amt)} gerekiyor.`, "bad");
        return false;
      }
      K.economy.spend(amt, "label_invest");
      s.label.funds += amt;
      s.label.ledger.unshift({ day: s.day, type: "transfer_in", amount: amt });
      s.label.ledger = s.label.ledger.slice(0, 48);
      K.toast("🏦 Sermaye aktarıldı", `${U.money(amt)} şirket kasasına eklendi.`, "ok");
      K.save(); K.refresh();
      return true;
    },

    withdrawProfit(amount) {
      const s = K.state;
      const amt = Math.round(Number(amount) || 0);
      if (!s.label || amt <= 0) return false;
      K.label.ensureLabel2();
      if ((s.label.funds || 0) < amt) {
        K.toast("Şirket kasası yetersiz", `Kasada yalnızca ${U.money(s.label.funds || 0)} var.`, "bad");
        return false;
      }
      s.label.funds -= amt;
      K.economy.earn(amt, "label_income");
      s.label.ledger.unshift({ day: s.day, type: "withdraw", amount: -amt });
      s.label.ledger = s.label.ledger.slice(0, 48);
      K.toast("💸 Kâr çekildi", `${U.money(amt)} kişisel kasana aktarıldı.`, "ok");
      K.save(); K.refresh();
      return true;
    },

    spendLabel(amount, reason) {
      const s = K.state;
      const amt = Math.round(Number(amount) || 0);
      if (!s.label || amt < 0) return false;
      K.label.ensureLabel2();
      if ((s.label.funds || 0) < amt) {
        K.toast("Şirket kasası yetersiz", `${U.money(amt)} gerekiyor — kişisel kasandan sermaye aktar.`, "bad");
        return false;
      }
      s.label.funds -= amt;
      s.label.ledger.unshift({ day: s.day, type: reason || "expense", amount: -amt });
      s.label.ledger = s.label.ledger.slice(0, 48);
      return true;
    },

    startProject(artistId, opts) {
      const s = K.state;
      if (!s.label) return false;
      K.label.ensureLabel2();
      const a = K.artistById(artistId);
      if (!a || !s.label.roster.includes(artistId)) return false;
      const fmt = K.label.FORMATS[(opts && opts.format) || "single"] || K.label.FORMATS.single;
      if (!K.label.spendLabel(fmt.cost, "project_" + fmt.id)) return false;
      const genreMatch = opts && opts.producerGenre && a.genre && opts.producerGenre === a.genre ? 1.25 : 0.95;
      const quality = U.clamp(50 + K.label.staffBonus().quality + (genreMatch > 1 ? 12 : 0), 20, 100);
      s.label.projects.push({
        id: U.uid("proj"),
        artistId,
        format: fmt.id,
        title: (opts && opts.title) || (a.stageName + " — " + fmt.name),
        startDay: s.day,
        endDay: s.day + fmt.days,
        mult: fmt.mult * genreMatch,
        quality
      });
      K.toast("🎬 Proje başlatıldı", `${a.stageName} için ${fmt.name} (${fmt.days} gün).`, "ok");
      K.save(); K.refresh();
      return true;
    },

    _advanceProjects() {
      const s = K.state;
      if (!s.label || !Array.isArray(s.label.projects) || !s.label.projects.length) return;
      const remaining = [];
      s.label.projects.forEach(p => {
        if (s.day >= p.endDay) {
          const a = K.artistById(p.artistId);
          if (a) {
            const ceiling = Math.pow(a.popularity || 10, 2) * 700;
            const gain = 1 + 0.03 * (p.mult || 1);
            a.monthly = Math.min(Math.round(ceiling * 1.1), Math.round((a.monthly || 1000) * gain));
            a.popularity = U.clamp((a.popularity || 10) + 0.4 * (p.mult || 1) * ((p.quality || 60) / 60), 0, 99);
            const entry = K.label.catalogAdd(p.title, p.artistId);
            if (entry && entry.id) s.label.catalog.push(entry.id);
            s.label.reputation = U.clamp((s.label.reputation || 22) + 1.5 * (p.mult || 1), 0, 100);
            const c = s.label.contracts && s.label.contracts[p.artistId];
            if (c) c.morale = U.clamp((c.morale || 70) + 6, 0, 100);
          }
        } else {
          remaining.push(p);
        }
      });
      s.label.projects = remaining;
    },

    renewContract(artistId, terms) {
      const s = K.state;
      if (!s.label) return false;
      K.label.ensureLabel2();
      const c = s.label.contracts[artistId];
      if (!c) return false;
      if ((c.morale || 70) < 45) {
        K.toast("Yenileme reddedildi", "Sanatçının morali çok düşük (< 45).", "bad");
        return false;
      }
      c.startDay = s.day;
      c.durationDays = (terms && terms.durationDays) || 365;
      if (terms && terms.royalty != null) c.royalty = U.clamp(terms.royalty, 10, 60);
      c.morale = U.clamp((c.morale || 70) + 8, 0, 100);
      K.toast("📝 Sözleşme yenilendi", "Yeni dönem başladı.", "ok");
      K.save(); K.refresh();
      return true;
    },

    terminateContract(artistId) {
      const s = K.state;
      if (!s.label) return false;
      K.label.ensureLabel2();
      const c = s.label.contracts[artistId];
      const a = K.artistById(artistId);
      if (!c || !a) return false;
      const remRatio = Math.max(0, ((c.startDay + c.durationDays) - s.day) / (c.durationDays || 365));
      const fee = Math.round(remRatio * Math.max(25000, (a.monthly || 1000) * 0.15));
      if (fee > 0 && !K.label.spendLabel(fee, "termination_fee")) return false;
      s.label.roster = s.label.roster.filter(id => id !== artistId);
      delete s.label.contracts[artistId];
      K.toast("📄 Sözleşme feshedildi", `${a.stageName} kadrodan ayrıldı.`, "warn");
      K.save(); K.refresh();
      return true;
    },

    monthlyTick() {
      const s = K.state;
      if (!s.label) return;
      K.label.ensureLabel2();
      let salary = 0;
      Object.keys(K.label.STAFF).forEach(role => {
        const lvl = K.label.staffLevel(role);
        if (lvl > 0) salary += Math.round(lvl * K.label.STAFF[role].base * 0.045);
      });
      if (salary > 0) {
        if ((s.label.funds || 0) >= salary) {
          s.label.funds -= salary;
          s.label.ledger.unshift({ day: s.day, type: "salaries", amount: -salary });
        } else {
          s.label.funds = 0;
          s.label.ledger.unshift({ day: s.day, type: "salaries_partial", amount: 0 });
          Object.keys(s.label.contracts).forEach(id => {
            const c = s.label.contracts[id];
            if (c) c.morale = U.clamp((c.morale || 70) - 8, 0, 100);
          });
          K.toast("⚠️ Maaş ödenemedi", "Şirket kasası boşaldı; kadro morali düştü.", "bad");
        }
        s.label.ledger = s.label.ledger.slice(0, 48);
      }
      const roster = K.label.rosterArtists();
      const avgMorale = roster.length
        ? roster.reduce((sum, a) => sum + ((s.label.contracts[a.id] && s.label.contracts[a.id].morale) || 70), 0) / roster.length
        : 70;
      const avgPop = roster.length
        ? roster.reduce((sum, a) => sum + (a.popularity || 10), 0) / roster.length
        : 20;
      s.label.reputation = U.clamp(Math.round(avgPop * 0.5 + avgMorale * 0.3 + Math.min(20, (s.label.catalog || []).length)), 0, 100);
    }
  };

  K.MY_LABEL_ID = MY;
})(window.K);
