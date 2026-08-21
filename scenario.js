/**
 * シナリオデータ
 * -------------------------
 * 文章・選択肢・画像IDはここで管理します。
 * 完成版では画像IDと正式素材の対応だけを差し替えられる設計です。
 */

const GAME_CONFIG = {
  protagonistName: "ましろ"
};

/**
 * 画像ID → 実ファイルの対応表
 * null の間はプレースホルダーを表示します。
 *
 * 例：
 * mashiro_normal: "images/mashiro/mashiro_normal.webp"
 */
const IMAGE_REGISTRY = {
  bg_morning_room: null,
  bg_entrance: null,

  mashiro_normal: null,
  mashiro_thinking: null,
  mashiro_kneeling: null,

  senior_normal: null,

  a_anxious: null,
  a_looking_around: null,
  a_releasing_parent: null,

  parent_a: null
};

const LABELS = {
  mashiro_normal: "ましろ\n通常",
  mashiro_thinking: "ましろ\n考え中",
  mashiro_kneeling: "ましろ\nAさんに合わせてしゃがむ",
  senior_normal: "先輩保育者",
  a_anxious: "Aさん\n不安そう",
  a_looking_around: "Aさん\n少し周囲を見る",
  a_releasing_parent: "Aさん\n手を離して周囲を見る",
  parent_a: "Aさんの保護者"
};

const RECORDS = {
  A: "昨日は登園後、しばらく保育者のそばで過ごしていた。午前中はあまり遊びに入らなかったが、午後は好きなままごとを楽しんでいた。保護者からは、最近、登園時に保護者と離れるのを嫌がることがあると話があった。",
  B: "ブロック遊びで友だちの近くに行く姿が何度かあった。一緒に遊びたそうだったが、うまく声をかけられず、そのまま離れることもあった。外遊びでは友だちと追いかけっこを楽しんでいた。",
  C: "好きな制作には長く集中していた。一方、片づけの時間になってもしばらく遊びを続けていた。保育者が急かさず少し待つと、自分から遊びを終えて片づけ始める姿があった。"
};

const AI_SUMMARY = {
  A: "登園時の不安の強さと、安心してからどのように遊びへ向かっていくかを見る。",
  B: "友だちの遊びにどう入ろうとするか、うまくいかないときにどのような方法を試すかを見る。",
  C: "活動の切り替えにどのくらい時間が必要か、急かさずに待ったときに自分から動き出す場面があるかを見る。"
};

const SCENARIO = {
  title: {
    sceneTitle: "保育 × AI ノベルゲーム",
    mode: "title",
    background: "bg_morning_room",
    characters: [],
    speaker: "",
    text: "新人保育者・ましろの一日を通して、AIの使いどころと、保育者が実際の子どもを見ながら関わることについて考える試作版です。",
    button: "はじめる",
    next: "s1_01"
  },

  s1_01: {
    sceneTitle: "場面①　朝・記録整理",
    background: "bg_morning_room",
    characters: [
      { id: "mashiro_normal", x: 50, size: 1.0 }
    ],
    speaker: "ナレーション",
    text: "出勤して、子どもたちが登園してくる前。\nましろは昨日の記録を確認していた。",
    next: "s1_02"
  },

  s1_02: {
    sceneTitle: "場面①　朝・記録整理",
    background: "bg_morning_room",
    characters: [
      { id: "mashiro_thinking", x: 50, size: 1.0 }
    ],
    speaker: "ましろ（心の声）",
    thought: true,
    text: "昨日のこと、ちゃんと頭に入れておかないと……。",
    button: "昨日の記録を確認する",
    next: "s1_03"
  },

  s1_03: {
    sceneTitle: "場面①　朝・記録整理",
    background: "bg_morning_room",
    characters: [
      { id: "mashiro_thinking", x: 50, size: 0.92 }
    ],
    speaker: "ましろ（心の声）",
    thought: true,
    text: "情報が多い……。頭に入らないな。登園まであまり時間がないのに……。",
    special: "records",
    button: "AIで整理する",
    next: "s1_04"
  },

  s1_04: {
    sceneTitle: "場面①　朝・記録整理",
    background: "bg_morning_room",
    characters: [
      { id: "mashiro_thinking", x: 50, size: 0.92 }
    ],
    speaker: "AI利用前の確認",
    text: "昨日の記録から、今日の保育で見ておきたいことを整理します。",
    special: "privacyNotice",
    button: "AIに整理してもらう",
    next: "s1_05"
  },

  s1_05: {
    sceneTitle: "場面①　朝・記録整理",
    background: "bg_morning_room",
    characters: [
      { id: "mashiro_thinking", x: 50, size: 0.92 }
    ],
    speaker: "AI",
    text: "昨日の記録をもとに、今日の保育で見ておきたいことを子どもごとに整理します。",
    special: "aiLoading",
    autoNext: "s1_06",
    autoDelay: 1200
  },

  s1_06: {
    sceneTitle: "場面①　朝・記録整理",
    background: "bg_morning_room",
    characters: [
      { id: "mashiro_normal", x: 50, size: 0.92 }
    ],
    speaker: "AI",
    text: "今日見ておきたいこと",
    special: "aiSummary",
    next: "s1_07"
  },

  s1_07: {
    sceneTitle: "場面①　朝・記録整理",
    background: "bg_morning_room",
    characters: [
      { id: "mashiro_normal", x: 50, size: 1.0 }
    ],
    speaker: "ましろ（心の声）",
    thought: true,
    text: "昨日の記録を短くまとめただけじゃなくて、今日どこに気をつけて見ればいいかまで整理してくれてるんだ。これは便利かも。",
    next: "s1_08"
  },

  s1_08: {
    sceneTitle: "場面①　朝・記録整理",
    background: "bg_morning_room",
    characters: [
      { id: "mashiro_normal", x: 35, size: 0.95 },
      { id: "senior_normal", x: 68, size: 0.98 }
    ],
    speaker: "先輩保育者",
    text: "こうやって“今日見るポイント”まで整理してもらえると助かるよね。ただ、昨日と今日が同じとは限らないから、今日の様子をちゃんと見て動いていこう。",
    next: "s1_09"
  },

  s1_09: {
    sceneTitle: "場面①　朝・記録整理",
    background: "bg_morning_room",
    characters: [
      { id: "mashiro_normal", x: 50, size: 1.0 }
    ],
    speaker: "ナレーション",
    text: "まもなく、子どもたちの登園時間になった。",
    button: "場面②へ",
    next: "s2_01"
  },

  s2_01: {
    sceneTitle: "場面②　Aさんの登園",
    important: true,
    background: "bg_entrance",
    characters: [
      { id: "parent_a", x: 70, size: 1.0 },
      { id: "a_anxious", x: 56, size: 0.66 },
      { id: "mashiro_normal", x: 22, size: 0.95 }
    ],
    speaker: "ナレーション",
    text: "登園時間。\nAさんが保護者と一緒にやってきた。Aさんは保護者の服をつかみ、少し緊張した表情をしている。",
    next: "s2_02"
  },

  s2_02: {
    sceneTitle: "場面②　Aさんの登園",
    important: true,
    background: "bg_entrance",
    characters: [
      { id: "parent_a", x: 70, size: 1.0 },
      { id: "a_anxious", x: 56, size: 0.66 },
      { id: "mashiro_normal", x: 22, size: 0.95 }
    ],
    speaker: "Aさんの保護者",
    text: "今朝もなかなか家を出たがらなくて。昨日も寝るのが少し遅かったんです。",
    next: "s2_03"
  },

  s2_03: {
    sceneTitle: "場面②　Aさんの登園",
    important: true,
    background: "bg_entrance",
    characters: [
      { id: "parent_a", x: 72, size: 0.92 },
      { id: "a_anxious", x: 56, size: 0.72 },
      { id: "mashiro_thinking", x: 20, size: 0.90 }
    ],
    speaker: "ましろ（心の声）",
    thought: true,
    text: "朝の記録にもあったな……。でも、昨日と同じとは限らない。\n\n「今日の様子をちゃんと見て動いていこう。」",
    next: "s2_choice"
  },

  s2_choice: {
    sceneTitle: "場面②　Aさんの登園",
    important: true,
    background: "bg_entrance",
    characters: [
      { id: "parent_a", x: 72, size: 0.92 },
      { id: "a_anxious", x: 56, size: 0.72 },
      { id: "mashiro_normal", x: 20, size: 0.90 }
    ],
    speaker: "選択",
    text: "あなたなら、まずどう関わりますか？",
    choices: [
      {
        id: "s2_c1",
        label: "すぐにAさんと同じ目線になり、頭をなでながら「大丈夫だよ」と声をかける",
        next: "s2_05a"
      },
      {
        id: "s2_c2",
        label: "まず保護者に、昨夜や今朝の様子をもう少し聞く",
        next: "s2_05b"
      },
      {
        id: "s2_c3",
        label: "Aさんの様子を少し見ながら、好きな遊びに誘ってみる",
        next: "s2_05c"
      },
      {
        id: "s2_c4",
        label: "先輩保育者に、Aさんへの関わり方を相談する",
        next: "s2_05d"
      }
    ]
  },

  s2_05a: {
    sceneTitle: "場面②　Aさんの登園",
    important: true,
    background: "bg_entrance",
    characters: [
      { id: "parent_a", x: 72, size: 0.92 },
      { id: "a_anxious", x: 56, size: 0.72 },
      { id: "mashiro_kneeling", x: 25, size: 0.80 }
    ],
    speaker: "ナレーション",
    text: "ましろはAさんと同じ目線になり、頭をなでながら「大丈夫だよ」と声をかけた。\nAさんは、少し身体を保護者の方へ寄せた。",
    next: "s2_06"
  },

  s2_05b: {
    sceneTitle: "場面②　Aさんの登園",
    important: true,
    background: "bg_entrance",
    characters: [
      { id: "parent_a", x: 72, size: 0.92 },
      { id: "a_anxious", x: 56, size: 0.72 },
      { id: "mashiro_normal", x: 24, size: 0.90 }
    ],
    speaker: "ナレーション",
    text: "ましろは、昨夜や今朝の様子をもう少し保護者に聞いた。\n保護者から家での様子を聞くことができたが、Aさんはまだ服をつかんでいる。",
    next: "s2_06"
  },

  s2_05c: {
    sceneTitle: "場面②　Aさんの登園",
    important: true,
    background: "bg_entrance",
    characters: [
      { id: "parent_a", x: 72, size: 0.92 },
      { id: "a_looking_around", x: 56, size: 0.72 },
      { id: "mashiro_kneeling", x: 25, size: 0.80 }
    ],
    speaker: "ナレーション",
    text: "ましろはAさんの様子を見ながら、好きなままごとに誘ってみた。\nAさんはままごとコーナーの方をちらっと見たが、まだ保護者からは離れない。",
    next: "s2_06"
  },

  s2_05d: {
    sceneTitle: "場面②　Aさんの登園",
    important: true,
    background: "bg_entrance",
    characters: [
      { id: "parent_a", x: 77, size: 0.88 },
      { id: "a_anxious", x: 62, size: 0.68 },
      { id: "mashiro_normal", x: 22, size: 0.88 },
      { id: "senior_normal", x: 40, size: 0.90 }
    ],
    speaker: "先輩保育者",
    text: "今のAさん、どんな様子に見える？",
    next: "s2_05d2"
  },

  s2_05d2: {
    sceneTitle: "場面②　Aさんの登園",
    important: true,
    background: "bg_entrance",
    characters: [
      { id: "parent_a", x: 77, size: 0.88 },
      { id: "a_anxious", x: 62, size: 0.68 },
      { id: "mashiro_thinking", x: 22, size: 0.88 },
      { id: "senior_normal", x: 40, size: 0.90 }
    ],
    speaker: "先輩保育者",
    text: "そうだね。じゃあ、今は“どう離すか”より、“どうしたら安心してここにいられるか”を考えてみようか。",
    next: "s2_06"
  },

  s2_06: {
    sceneTitle: "場面②　Aさんの登園",
    important: true,
    background: "bg_entrance",
    characters: [
      { id: "parent_a", x: 72, size: 0.90 },
      { id: "a_anxious", x: 56, size: 0.70 },
      { id: "mashiro_kneeling", x: 25, size: 0.80 }
    ],
    speaker: "ナレーション",
    text: "しばらく、ましろはAさんの近くで、無理に話しかけすぎずに過ごした。\n必要な範囲で保護者から今朝の様子も聞いた。",
    next: "s2_07"
  },

  s2_07: {
    sceneTitle: "場面②　Aさんの登園",
    important: true,
    background: "bg_entrance",
    characters: [
      { id: "parent_a", x: 72, size: 0.90 },
      { id: "a_looking_around", x: 56, size: 0.72 },
      { id: "mashiro_kneeling", x: 25, size: 0.80 }
    ],
    speaker: "ナレーション",
    text: "Aさんは、少しずつ周囲を見るようになった。\n保護者の服をつかむ手も、少しゆるんできた。",
    next: "s2_08"
  },

  s2_08: {
    sceneTitle: "場面②　Aさんの登園",
    important: true,
    background: "bg_entrance",
    characters: [
      { id: "parent_a", x: 76, size: 0.86 },
      { id: "a_releasing_parent", x: 55, size: 0.72 },
      { id: "mashiro_kneeling", x: 28, size: 0.80 }
    ],
    speaker: "ナレーション",
    text: "やがてAさんは保護者の服から手を離し、ましろの近くで、ままごとコーナーの方を見た。",
    next: "s2_09"
  },

  s2_09: {
    sceneTitle: "場面②　Aさんの登園",
    important: true,
    background: "bg_entrance",
    characters: [
      { id: "a_releasing_parent", x: 58, size: 0.72 },
      { id: "mashiro_normal", x: 30, size: 0.90 }
    ],
    speaker: "Aさんの保護者",
    text: "お願いします。",
    next: "s2_10"
  },

  s2_10: {
    sceneTitle: "場面②　Aさんの登園",
    important: true,
    background: "bg_entrance",
    characters: [
      { id: "a_looking_around", x: 58, size: 0.72 },
      { id: "mashiro_thinking", x: 30, size: 0.90 }
    ],
    speaker: "ましろ（心の声）",
    thought: true,
    text: "すぐに遊び始めたわけじゃない。でも、少しずつ周りを見る余裕が出てきたのかも。",
    next: "prototype_end"
  },

  prototype_end: {
    sceneTitle: "試作版ここまで",
    background: "bg_morning_room",
    characters: [
      { id: "mashiro_normal", x: 50, size: 1.0 }
    ],
    speaker: "PROTOTYPE",
    text: "場面①〜②の操作確認用プロトタイプはここまでです。\n\n次の段階では、この操作感を確認したうえで、場面③〜⑥とエンディングを同じ仕組みに追加できます。",
    button: "最初からもう一度",
    next: "title"
  }
};
