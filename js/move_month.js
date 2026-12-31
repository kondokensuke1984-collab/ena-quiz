// 📦 単元の 月を うつしたとき、その子の きろく（⭐・正解した日・苦手・メモ・メダルの台帳）も 新しい月へ うつす。
//   きろくは「ena_mastered_<月>」のように 月ごとに 入っているので、問題の month だけ かえると ⭐が きえたように 見え、
//   メダルの台帳も「<月>|<単元>」なので 同じ単元で 2回 もらえてしまう。
//   なんど 読んでも 同じ けっかに なる（うつす ものが なければ なにも しない）。index.html と rpg.html が いちばん さきに 読む。
//   つぎに 月を うつすときは MOVES に 足す。ids＝問題IDの はじまり、units＝親の単元キー
(function () {
  const MOVES = [
    { from: '202610', to: '202611', ids: ['sr10_', 'nog5_'], units: ['suiri10', 'nougyou5'] },    // 推理・農業５（10/30〜31に うつした。きろくは 2026-12-31 から）
    { from: '202611', to: '202612', ids: ['km1_'], units: ['kumo1'] },                             // 雲と雨１（11/26に うつした。きろくは 2026-12-31 から）
    { from: 'eikoh_term10', to: 'eikoh_202611', ids: ['kf_'], units: ['kifuyu'] },                 // 栄光の 期末（きろくは 2026-12-31 から）
    { from: '202612', to: '202701', ids: ['hyb_', 'ksg_'], units: ['hayasa12b', 'kosan'] },   // 速さ２・鉱産資源（2026-12-27 ケンさん）
  ];
  const LISTS = ['ena_wrong_', 'ena_super_wrong_', 'ena_mastered_'];
  const COUNTS = ['ena_correct_count_', 'ena_wrong_count_'];
  const MAPS = ['ena_correct_days_', 'ena_last_result_', 'ena_memos_', 'ena_stats_'];
  const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v && typeof v === 'object' && Array.isArray(v) === Array.isArray(d) ? v : d; } catch (e) { return d; } };
  const put = (k, v) => localStorage.setItem(k, JSON.stringify(v));

  MOVES.forEach(m => {
    const isUnit = k => m.units.some(u => k === u || k.startsWith(u + '_'));
    const hit = k => m.ids.some(p => String(k).startsWith(p)) || isUnit(String(k));
    try {
      // さきに 新しい月へ 書いてから 古い月を けす（とちゅうで 止まっても きろくは なくならない）
      LISTS.forEach(p => {
        const old = get(p + m.from, []), mv = old.filter(hit);
        if (!mv.length) return;
        // 新しい月で もう といた問題は、新しい月の「苦手」の ほうが 正しい（正解して 外れたものを もどさない）
        const done = p === 'ena_wrong_' ? get('ena_last_result_' + m.to, {}) : {};
        put(p + m.to, [...new Set(get(p + m.to, []).concat(mv.filter(x => !(x in done))))]);
        put(p + m.from, old.filter(x => !hit(x)));
      });
      COUNTS.concat(MAPS).forEach(p => {
        const old = get(p + m.from, {}), keys = Object.keys(old).filter(hit);
        if (!keys.length) return;
        const now = get(p + m.to, {});
        keys.forEach(k => {
          if (!(k in now)) now[k] = old[k];
          else if (COUNTS.includes(p)) now[k] = Math.max(Number(now[k]) || 0, Number(old[k]) || 0);
          else if (Array.isArray(now[k]) && Array.isArray(old[k])) now[k] = [...new Set(old[k].concat(now[k]))].sort();
          else if (p === 'ena_stats_' && now[k] && old[k]) now[k] = Object.assign({}, now[k], { correct: (Number(now[k].correct) || 0) + (Number(old[k].correct) || 0), total: (Number(now[k].total) || 0) + (Number(old[k].total) || 0) });
          else if (p === 'ena_memos_' && typeof now[k] === 'string' && typeof old[k] === 'string' && old[k] && !now[k].includes(old[k])) now[k] = now[k] ? old[k] + '\n' + now[k] : old[k];
          delete old[k];
        });
        put(p + m.to, now);
        put(p + m.from, old);
      });
      // メダルの台帳：まいすうは かえずに 月の なまえだけ かえる
      const led = get('ena_anrino_medals', {});
      if (led.units && typeof led.units === 'object') {
        let ch = false;
        Object.keys(led.units).forEach(k => {
          const x = /^([^|]+)\|(first:|weak:)?([^|:]+)$/.exec(k);
          if (!x || x[1] !== m.from || !isUnit(x[3])) return;
          const to = m.to + '|' + (x[2] || '') + x[3];
          led.units[to] = (Number(led.units[to]) || 0) + (Number(led.units[k]) || 0);
          delete led.units[k]; ch = true;
        });
        if (ch) put('ena_anrino_medals', led);
      }
      // とちゅうまで といた つづき
      Object.keys(localStorage).filter(k => k.startsWith('ena_resume_' + m.from + '_') && isUnit(k.slice(('ena_resume_' + m.from + '_').length))).forEach(k => {
        const to = 'ena_resume_' + m.to + '_' + k.slice(('ena_resume_' + m.from + '_').length);
        if (!localStorage.getItem(to)) localStorage.setItem(to, localStorage.getItem(k));
        localStorage.removeItem(k);
      });
    } catch (e) { /* 容量が いっぱい などで うつせなくても 画面は 止めない */ }
  });
})();
