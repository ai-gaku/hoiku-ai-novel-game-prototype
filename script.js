(() => {
  const state = {
    currentId: "title",
    choices: {},
    autoTimer: null
  };

  const sceneTitle = document.getElementById("sceneTitle");
  const visualStage = document.getElementById("visualStage");
  const backgroundLayer = document.getElementById("backgroundLayer");
  const charactersLayer = document.getElementById("charactersLayer");
  const speakerLabel = document.getElementById("speakerLabel");
  const storyText = document.getElementById("storyText");
  const specialUi = document.getElementById("specialUi");
  const controls = document.getElementById("controls");
  const restartButton = document.getElementById("restartButton");

  restartButton.addEventListener("click", () => {
    resetGame();
  });

  function resetGame() {
    if (state.autoTimer) {
      clearTimeout(state.autoTimer);
      state.autoTimer = null;
    }
    state.currentId = "title";
    state.choices = {};
    render();
  }

  function goto(id) {
    if (!SCENARIO[id]) return;
    if (state.autoTimer) {
      clearTimeout(state.autoTimer);
      state.autoTimer = null;
    }
    state.currentId = id;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function render() {
    const scene = SCENARIO[state.currentId];
    if (!scene) return;

    sceneTitle.textContent = scene.sceneTitle || "保育 × AI ノベルゲーム";
    visualStage.classList.toggle("important", Boolean(scene.important));

    renderBackground(scene.background);
    renderCharacters(scene.characters || []);
    renderSpeaker(scene);
    renderText(scene);
    renderSpecial(scene);
    renderControls(scene);

    if (scene.autoNext) {
      state.autoTimer = setTimeout(() => {
        goto(scene.autoNext);
      }, scene.autoDelay || 1000);
    }
  }

  function renderBackground(backgroundId) {
    backgroundLayer.innerHTML = "";
    backgroundLayer.style.backgroundImage = "";

    const src = IMAGE_REGISTRY[backgroundId];
    if (src) {
      backgroundLayer.style.backgroundImage = `url("${src}")`;
      backgroundLayer.style.backgroundSize = "cover";
      backgroundLayer.style.backgroundPosition = "center";
      return;
    }

    const label = document.createElement("div");
    label.className = "background-placeholder";
    const readable = {
      bg_morning_room: "背景：朝の保育室／職員スペース（仮表示）",
      bg_entrance: "背景：園の玄関〜保育室入口（仮表示）"
    };
    label.textContent = readable[backgroundId] || "背景画像（仮表示）";
    backgroundLayer.appendChild(label);
  }

  function renderCharacters(characters) {
    charactersLayer.innerHTML = "";

    characters.forEach((char) => {
      const wrap = document.createElement("div");
      wrap.className = "character";
      wrap.style.left = `${char.x ?? 50}%`;
      wrap.style.width = `${Math.max(20, 30 * (char.size || 1))}%`;
      wrap.style.zIndex = String(char.z || 1);

      const src = IMAGE_REGISTRY[char.id];
      if (src) {
        const img = document.createElement("img");
        img.src = src;
        img.alt = LABELS[char.id]?.replace(/\n/g, " ") || char.id;
        wrap.appendChild(img);
      } else {
        const placeholder = document.createElement("div");
        placeholder.className = "character-placeholder";
        placeholder.textContent = LABELS[char.id] || char.id;
        wrap.appendChild(placeholder);
      }
      charactersLayer.appendChild(wrap);
    });
  }

  function renderSpeaker(scene) {
    if (scene.speaker) {
      speakerLabel.hidden = false;
      speakerLabel.textContent = scene.speaker.replace("ましろ", GAME_CONFIG.protagonistName);
    } else {
      speakerLabel.hidden = true;
      speakerLabel.textContent = "";
    }
  }

  function renderText(scene) {
    storyText.classList.toggle("thought", Boolean(scene.thought));
    storyText.textContent = String(scene.text || "")
      .replaceAll("ましろ", GAME_CONFIG.protagonistName);
  }

  function renderSpecial(scene) {
    specialUi.innerHTML = "";

    if (!scene.special) return;

    if (scene.special === "records") {
      const grid = document.createElement("div");
      grid.className = "record-grid";

      Object.entries(RECORDS).forEach(([key, value]) => {
        const card = document.createElement("article");
        card.className = "record-card";
        card.innerHTML = `<h3>${key}さん・昨日の記録</h3><p>${value}</p>`;
        grid.appendChild(card);
      });

      specialUi.appendChild(grid);
      const note = document.createElement("p");
      note.className = "prototype-note";
      note.textContent = "※試作版では、AI利用場面の回答は教材用にあらかじめ設定した内容を表示します。";
      specialUi.appendChild(note);
    }

    if (scene.special === "privacyNotice") {
      const notice = document.createElement("div");
      notice.className = "notice-card";
      notice.innerHTML = `
        <strong>生成AIを実際に使うときの注意</strong>
        <p>実際の利用では、名前を置き換えるだけでは不十分な場合があります。所属園のルールやAIサービスの情報管理方法を確認し、個人が特定できる情報や機微な情報を安易に入力しないようにしましょう。</p>
      `;
      specialUi.appendChild(notice);
    }

    if (scene.special === "aiLoading") {
      const loader = document.createElement("div");
      loader.className = "ai-loader";
      loader.setAttribute("aria-label", "AIが整理しています");
      loader.innerHTML = "<span></span><span></span><span></span>";
      specialUi.appendChild(loader);
    }

    if (scene.special === "aiSummary") {
      const heading = document.createElement("p");
      heading.className = "ai-heading";
      heading.textContent = "AIによる整理";
      specialUi.appendChild(heading);

      Object.entries(AI_SUMMARY).forEach(([key, value]) => {
        const card = document.createElement("article");
        card.className = "ai-card";
        card.innerHTML = `<h3>${key}さん</h3><p>${value}</p>`;
        specialUi.appendChild(card);
      });
    }
  }

  function renderControls(scene) {
    controls.innerHTML = "";
    controls.className = "controls";

    if (scene.choices?.length) {
      controls.classList.add("choice-grid");

      scene.choices.forEach((choice, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "choice-button";
        button.textContent = `${index + 1}. ${choice.label}`;
        button.addEventListener("click", () => {
          state.choices[state.currentId] = choice.id;
          goto(choice.next);
        });
        controls.appendChild(button);
      });
      return;
    }

    if (scene.autoNext) {
      return;
    }

    const nextButton = document.createElement("button");
    nextButton.type = "button";
    nextButton.className = "primary-button";
    nextButton.textContent = scene.button || "次へ";
    nextButton.addEventListener("click", () => goto(scene.next || "title"));
    controls.appendChild(nextButton);
  }

  render();
})();
