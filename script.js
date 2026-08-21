
(() => {
  const state = {
    id: "title",
    timer: null,
    choices: {},
    ending: null
  };

  const $ = (id) => document.getElementById(id);
  const title = $("title");
  const bg = $("bg");
  const chars = $("chars");
  const speaker = $("speaker");
  const text = $("text");
  const special = $("special");
  const controls = $("controls");

  $("restart").addEventListener("click", reset);

  function reset() {
    if (state.timer) clearTimeout(state.timer);
    state.id = "title";
    state.timer = null;
    state.choices = {};
    state.ending = null;
    render();
  }

  function go(id) {
    if (state.timer) clearTimeout(state.timer);
    state.id = id;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function render() {
    const s = S[state.id];
    title.textContent = s.title;
    bg.textContent = "背景：" + s.bg + "（仮表示）";

    chars.innerHTML = "";
    (s.chars || []).forEach(([label, x, w]) => {
      const e = document.createElement("div");
      e.className = "char";
      e.style.left = x + "%";
      e.style.width = w + "%";
      const b = document.createElement("div");
      b.className = "charbox";
      b.textContent = label;
      e.appendChild(b);
      chars.appendChild(e);
    });

    if (s.speaker) {
      speaker.hidden = false;
      speaker.textContent = s.speaker.replaceAll("ましろ", CONFIG.protagonist);
    } else {
      speaker.hidden = true;
      speaker.textContent = "";
    }

    text.classList.toggle("thought", !!s.thought);
    text.textContent = (s.text || "").replaceAll("ましろ", CONFIG.protagonist);

    special.innerHTML = "";
    renderSpecial(s.special);

    controls.innerHTML = "";
    controls.className = "controls";

    if (s.choices) {
      controls.classList.add("choices");
      s.choices.forEach((c, i) => {
        const [choiceId, label, nextId] = c;
        const b = document.createElement("button");
        b.className = "choice";
        b.type = "button";
        b.textContent = (i + 1) + ". " + label;
        b.addEventListener("click", () => {
          if (s.endingChoice) {
            state.ending = choiceId;
          } else if (s.choiceKey) {
            state.choices[s.choiceKey] = choiceId;
          }
          go(nextId);
        });
        controls.appendChild(b);
      });
    } else if (s.auto) {
      state.timer = setTimeout(() => go(s.auto), 1200);
    } else {
      const b = document.createElement("button");
      b.className = "primary";
      b.type = "button";
      b.textContent = s.button || "次へ";
      b.addEventListener("click", () => go(s.next));
      controls.appendChild(b);
    }
  }

  function card(titleText, body, cls="record-card") {
    const c = document.createElement("article");
    c.className = cls;
    const h = document.createElement("h3");
    h.textContent = titleText;
    const p = document.createElement("p");
    p.textContent = body;
    c.append(h, p);
    return c;
  }

  function renderSpecial(kind) {
    if (!kind) return;

    if (kind === "records") {
      const hint = document.createElement("div");
      hint.className = "scroll-hint";
      hint.innerHTML = "<span>↓</span><strong>記録は下まで続きます</strong>";
      special.appendChild(hint);

      Object.entries(RECORDS).forEach(([k, v]) => {
        special.appendChild(card(`${k}ちゃん・昨日の記録`, v));
      });

      const n = document.createElement("p");
      n.className = "note";
      n.textContent = "※試作版では、AI利用場面の回答は教材用にあらかじめ設定した内容を表示します。";
      special.appendChild(n);
    }

    if (kind === "notice") {
      const c = document.createElement("div");
      c.className = "notice";
      c.innerHTML = "<strong>生成AIを実際に使うときの注意</strong><p>実際の利用では、名前を置き換えるだけでは不十分な場合があります。所属園のルールやAIサービスの情報管理方法を確認し、個人が特定できる情報や機微な情報を安易に入力しないようにしましょう。</p>";
      special.appendChild(c);
    }

    if (kind === "loading") {
      const l = document.createElement("div");
      l.className = "loader";
      l.innerHTML = "<i></i><i></i><i></i>";
      special.appendChild(l);
    }

    if (kind === "summary") {
      Object.entries(AI_SUMMARY).forEach(([k, v]) => {
        special.appendChild(card(`${k}ちゃん`, v, "ai-card"));
      });
    }

    if (kind === "privacyTransform") {
      const expl = document.createElement("p");
      expl.className = "note";
      expl.textContent = "個人が特定されにくい形にするため、名前をそのまま使わず表現を置き換えます。";
      special.appendChild(expl);
      special.appendChild(card("入力前の置き換え", "Bちゃん → 本人\n\nDちゃん → 相手の子", "notice"));
    }

    if (kind === "privacyTransformDay") {
      const expl = document.createElement("p");
      expl.className = "note";
      expl.textContent = "個人が特定されにくい形にするため、名前をそのまま使わず表現を置き換えます。";
      special.appendChild(expl);
      special.appendChild(card("入力前の置き換え", "Aちゃん → 子どもA\n\nBちゃん → 子どもB\n\nCちゃん → 子どもC\n\nDちゃん → 相手の子", "notice"));
    }

    if (kind === "dayRecords") {
      const hint = document.createElement("div");
      hint.className = "scroll-hint";
      hint.innerHTML = "<span>↓</span><strong>記録は下まで続きます</strong>";
      special.appendChild(hint);
      Object.entries(DAY_RECORDS).forEach(([k, items]) => {
        const body = items.map(item => "• " + item).join("\n");
        special.appendChild(card(`${k}ちゃん・今日の記録`, body));
      });
    }

    if (kind === "daySummary") {
      const hint = document.createElement("div");
      hint.className = "scroll-hint";
      hint.innerHTML = "<span>↓</span><strong>整理結果は下まで続きます</strong>";
      special.appendChild(hint);
      Object.entries(AI_DAY_SUMMARY).forEach(([k, v]) => {
        special.appendChild(card(`${k}ちゃん`, `① 今日見られた姿\n${v.today}\n\n② 明日も見ておきたいこと\n${v.tomorrow}`, "ai-card"));
      });
    }

    if (kind === "reflectionAI") {
      const items = [
        "朝、昨日の記録から「今日見るポイント」を整理した",
        "保護者に伝える内容を文章として整理した",
        "一日の記録から「明日見るポイント」を整理した"
      ];
      renderChecklist(items);
    }

    if (kind === "reflectionHuman") {
      const items = [
        "不安そうなAちゃんに、その場でどう関わるか考えたとき",
        "Bちゃんが友だちの遊びに入ろうとしている姿を見守ったとき",
        "BちゃんとDちゃんのトラブルに対応したとき",
        "Cちゃんが自分から片づけ始めるまで様子を見たとき",
        "Bちゃんの保護者と実際に話したとき",
        "先輩保育者と一日の様子を振り返ったとき"
      ];
      renderChecklist(items);
    }

    if (kind === "otherViews") {
      const choiceLabels = {
        s2_choice: {
          s2_a: "同じ目線になり『大丈夫だよ』と声をかける",
          s2_b: "保護者に昨夜や今朝の様子を聞く",
          s2_c: "好きな遊びに誘ってみる",
          s2_d: "先輩保育者に相談する"
        },
        s4_choice: {
          s4_a: "Dちゃんの安全を確保しながらBちゃんにも関わる",
          s4_b: "Bちゃんにすぐ『叩いちゃだめ』と伝える",
          s4_c: "まずBちゃんに理由を聞く",
          s4_d: "少し様子を見て子ども同士の解決を待つ"
        },
        s5_choice: {
          s5_a: "AI案をもとにそのまま伝える",
          s5_b: "Bちゃんが友だちと関わろうとしていた姿も加える",
          s5_c: "叩いた事実をよりはっきり伝える",
          s5_d: "先輩保育者に相談する"
        }
      };
      const labels = {
        s2_choice: "Aちゃんの登園",
        s4_choice: "BちゃんとDちゃんのトラブル",
        s5_choice: "Bちゃんの保護者への伝達"
      };

      ["s2_choice", "s4_choice", "s5_choice"].forEach((key) => {
        const choiceId = state.choices[key];
        if (!choiceId || !OTHER_VIEW[key]?.[choiceId]) return;
        const candidates = OTHER_VIEW[key][choiceId];
        const view = candidates[Math.floor(Math.random() * candidates.length)];
        const wrapper = document.createElement("article");
        wrapper.className = "ai-card";
        const h = document.createElement("h3");
        h.textContent = labels[key];
        const chosen = document.createElement("p");
        chosen.className = "choice-recap";
        chosen.textContent = "あなたが選んだこと： " + (choiceLabels[key][choiceId] || choiceId);
        const alt = document.createElement("p");
        alt.className = "choice-recap-alt";
        alt.textContent = "もう一つの見方： " + view;
        wrapper.append(h, chosen, alt);
        special.appendChild(wrapper);
      });
    }

    if (kind === "endingMessage") {
      const endingLabels = {
        observe: "子どもをよく見ること",
        direct: "子どもと直接関わること",
        wait: "すぐに助けるか、少し待つかを考えること",
        perspectives: "複数の立場から考えること",
        talk: "周囲の保育者や保護者と話すこと",
        aiBoundary: "AIに任せることと、自分たちで担うことを考えること"
      };
      const msg = ENDING_MESSAGES[state.ending] || "今日の一日を通して、自分なりに大切だと思うことが見えてきました。";
      special.appendChild(card("あなたが選んだこと", endingLabels[state.ending] || "", "record-card"));
      special.appendChild(card("コメント", msg, "ai-card"));
    }
  }

  function renderChecklist(items) {
    const wrap = document.createElement("div");
    wrap.className = "checklist";
    items.forEach((item, idx) => {
      const label = document.createElement("label");
      label.className = "checkrow";
      const input = document.createElement("input");
      input.type = "checkbox";
      input.id = "check_" + state.id + "_" + idx;
      const span = document.createElement("span");
      span.textContent = item;
      label.append(input, span);
      wrap.appendChild(label);
    });
    special.appendChild(wrap);
  }

  render();
})();
