// ==================== Configuration ====================

let BOT_TOKEN = "TELEGRAM_BOT_TOKEN_HERE"; // Replace with your Telegram bot token
let BOT_WEBHOOK = "/endpoint";

let OPENROUTER_API_KEY = "OPENROUTER_API_KEY_HERE"; // Replace with your OpenRouter key
let OPENROUTER_MODEL = "~deepseek/deepseek-flash-latest"; // Any OpenRouter model

// User Mapping: Telegram Sender → Bale Recipient
// example: { "123456789": "987654321" } means Telegram user with ID 123456789 will have their files sent to Bale user with ID 987654321


let tg_users = ["994385995"]

let words = ["sprint", "defect", "improvise", "encompass", "starve", "vivid", "inhibit", "stab", "tolerate", "bishop", "allegation", "rip", "tear", "concise", "sanitation", "blunt", "prevail", "vogue", "invitation", "infer", "nail", "ambush", "bribery", "tow", "creep", "spontaneous", "plea", "sane", "assess", "sift", "rage", "bail", "crude", "spooky", "mortgage", "mud", "vomit", "dizzy", "squash", "expel", "afflict", "infiltrate", "elude", "riot", "infant", "scoff", "crop", "grasp", "futility", "torment", "foster", "meddle", "delusion", "slap", "wreck", "spit", "dire", "corrosion", "compelling", "savage", "tyranny", "salute", "constitute", "sigh", "alleviate", "repel", "nifty", "staggering", "flatter", "ingenuity", "pundit", "elite", "delve", "sewage", "endeavor", "sanitary", "disparate", "institution", "indigenous", "coerce", "bow", "subdue", "tribute", "spine", "apprehend", "slump", "preach", "slip", "adamant", "stagger", "roar", "notorious", "wage", "shade", "confiscate", "cripple", "clog", "cramp", "sore", "wicked", "cult", "tease", "intrude", "vile", "mow", "bark", "strip", "ditch", "waist", "forge", "corpse", "integrity", "meadow", "cherish", "embark", "avenge", "wrinkle", "traitor", "intricate", "impoverish", "vicinity", "sovereign", "ratify", "fierce", "punch", "ruthless", "defer", "overt", "repulsive", "intercept", "sow", "stew", "burden", "undermine", "stiff", "sanctuary", "repeal", "sacred", "decay", "conceive", "veritable", "rhetoric", "vintage", "pagan", "essence", "peculiar", "condolence", "metaphor", "depart", "depute", "indulge", "stumble", "interject", "grief", "gullible", "asinine", "badger", "postulate", "vulgar", "proximity", "fixate", "conscience", "shatter", "candid", "illusion", "rehab", "slum", "reticent", "hedge", "prolong", "vacate", "intrigue", "hazy", "merit", "filthy", "rinse", "subvert", "sword", "lease", "sulk", "mourn", "demise", "stagnant", "epic", "flock", "concede", "mock", "ailment", "deem", "swing", "consensus", "aloof", "waive", "eminent", "relish", "soggy", "pry", "crave", "soothe", "heinous", "assuage", "staple", "stuff", "turmoil", "gossip", "reign", "sturdy", "thug", "ominous", "penchant", "sack", "cling", "drain", "atrocious", "whisk", "revelation", "devious", "parade", "assail", "drift", "tailor", "chalk", "glare", "competent", "wrestle", "impede", "curse", "consolation", "relinquish", "stink", "sway", "valve", "sludge", "impeccable", "pitch", "odious", "dime", "perk", "stray", "amnesia", "palm", "corpulent", "snob", "sniff", "cavalry", "harness", "aggravate", "bristle", "enchant", "plague", "sew", "bounce", "stitch", "flaw", "fleet", "annihilate", "proclaim", "irrigation", "trophy", "badge", "mold", "clamp", "sweat", "leash", "counselling", "damp", "blush", "snore", "chimney", "toil", "sting", "flirt", "lure", "wrist", "intriguing", "seduce", "siren", "bloom", "stagnate", "imperative", "timber", "vein", "premise", "implore", "salvation", "strife", "braid", "freckle", "gargle", "implode", "undertake", "contend", "flout", "contingency", "analogous", "ledger", "stretch", "discretion", "rupture", "resonate", "quarry", "viper", "infatuate", "scorch", "alibi", "sediment", "agitate", "sentiment", "guise", "euphoria", "divulge", "reside", "inadvertently", "grapple", "flinch", "majestic", "modest", "inoculate", "unravel", "umpire", "inclined", "quarrel", "ample", "denounce", "deteriorate", "ubiquitous", "cane", "cocktail", "tumult", "lurk", "despair", "wasp", "vigor", "utter", "infatuation", "clench", "stale", "wobble", "ponder", "hassle", "weld", "cattle", "vagrant", "stem", "maneuver", "fragrant", "antipathy", "profound", "toss", "grim", "endear", "pathetic", "stifle", "incessant", "succumb", "falter", "fallacious", "tenuous", "abrupt", "tint", "spectacle", "protagonist", "timid", "articulate", "saw", "pale", "wander", "affirm", "requisite", "rake", "reptile", "cradle", "hail", "hill", "hoard", "flourish", "underpin", "hasty", "widow", "flash", "undergo", "hoax", "elbow", "aberration", "cruise", "coincide", "feather", "conserve", "harbor", "endure", "bond", "passion", "utilize", "prevalent", "absurd", "intrinsic", "abide", "choke", "smack", "jaw", "wail", "resort", "draft", "swell", "pioneer", "stimulus", "stun", "decoy", "nasty", "agony", "abrogate", "keen", "gist", "acquaintance", "freak", "glamour", "chew", "splendid", "mince", "steer", "ghost", "awkward", "priest", "tangible", "congestion", "frost", "avert", "resentment", "vigilant", "eligible", "exquisite", "shred", "perpetuate", "furtive", "conjecture", "adhere", "commence", "culprit", "debris", "rash", "convey", "abate", "rally", "envoy", "loathe", "cater", "flay", "impalement", "adore", "dicey", "prospect", "urge", "swear", "pistol", "voyage", "exploit", "recast", "elapse", "vent", "fold", "retain", "assault", "bulky", "contract", "confer", "stain", "courtship", "perception", "incentive", "proliferate", "leverage", "feasible", "prevalence", "immune", "viable", "severely", "shun", "diminish", "exhibit", "slack", "wizard", "embrace", "acquire", "barrier", "covert", "indictment", "seal", "respite", "pension", "artillery", "unleash", "probe", "loom", "spark", "strive", "cope", "vanish", "decisive", "deter", "ignite", "deceive", "predecessor", "sleeve", "extort", "aspire", "mitigate", "relent", "plunge", "straight", "gamble", "unprecedented", "ammunition", "eradicate", "reckless", "innovation", "baffle", "ambiguous", "obsess", "elaborate", "virgin", "breed", "advocate", "wipe", "dignity", "detention", "whisper", "screw", "indecisive", "acquaint", "confine", "arrogant", "abduct", "sophisticated", "recoil", "blast", "compensate", "fraud", "erupt", "redeem", "penetrate", "intimacy", "inflict", "comply", "blatant", "perpetrate", "spectator", "abolish", "dynasty", "stir", "inmate", "misdemeanor", "felony", "acre", "delegate", "dreadful", "barrel", "shove", "apprentice", "endorse", "evict", "vilify", "elusive", "detonate", "defy", "sheer", "coup", "stipulate", "captivate", "slam", "insult", "detain", "exile", "monument", "bald", "dispose", "hilarious", "perish", "evade", "sustain", "betray", "suffocate", "prosperity", "vigorous", "demolish", "consolidate", "knit", "squeamish", "lunatic", "scrub", "expedition", "consent", "venture", "rural", "content", "inception", "emancipate", "maim", "dilute", "fabulous", "marvelous", "elegant", "grind", "dissipate", "swallow", "scatter", "harassment", "naked", "sweeping", "omnipotent", "elicit", "grip"]

// In-memory quiz sessions (key: quizId, value: quiz state)
// Note: Workers isolates are ephemeral — sessions reset on cold start. Fine for a simple game;
// for persistence use KV (see note at bottom).
let quizSessions = new Map();


// ==================== Event Listener ====================

export default {
  async fetch(request, env, ctx) {
    // Read env at first, before anything else runs
    BOT_TOKEN = env.BOT_TOKEN;
    OPENROUTER_API_KEY = env.OPENROUTER_API_KEY;
    if (env.OPENROUTER_MODEL) OPENROUTER_MODEL = env.OPENROUTER_MODEL;

    // Fail fast if required secrets are missing
    if (!BOT_TOKEN || !OPENROUTER_API_KEY) {
      return new Response('Server misconfigured: missing secrets', { status: 500 });
    }

    return handleRequest(request);
  }
};

async function handleRequest(request) {
  const url = new URL(request.url);

  if (url.pathname === BOT_WEBHOOK) {
    return handleWebhook(request);
  }

  if (url.pathname === '/registerWebhook') {
    return registerWebhook(request);
  }

  return new Response('Not Found', { status: 404 });
}

// ==================== Webhook Handlers ====================

async function handleWebhook(request) {
  const update = await request.json();

  if (update.message) {
    await processMessage(update.message);
  }

  if (update.callback_query) {
    await processCallbackQuery(update.callback_query);
  }

  return new Response('OK');
}

async function registerWebhook(request) {
  const url = new URL(request.url);
  const webhookUrl = `${url.protocol}//${url.hostname}${BOT_WEBHOOK}`;

  const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/setWebhook`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      url: webhookUrl
    })
  });

  return new Response(await response.text(), {
    headers: { 'Content-Type': 'application/json' }
  });
}

// ==================== Message Processing ====================

async function processMessage(message) {
  const userId = message.chat.id;

  if (!isAuthorized(userId)) {
    await sendMessage(userId, message.message_id, '❌ You are not authorized to use this bot.');
    return;
  }

  const text = (message.text || '').trim();

  if (text === '/new_quiz' || text === 'new_quiz' || text === '/quiz' || text === '/start') {
    await startNewQuiz(userId, message.message_id);
    return;
  }

  await sendMessage(userId, message.message_id, 'Send /new_quiz to start a quiz.');
}

function isAuthorized(userId) {
  // Fixed the original bug: .find() needs a predicate. Using .includes() on ID array.
  // If tg_users is empty, we treat everyone as unauthorized (fill it from KV/DB in prod).
  return tg_users.includes(userId) || tg_users.includes(String(userId));
}


// ==================== Quiz Logic ====================

async function startNewQuiz(chatId, replyId) {
  if (!words || words.length === 0) {
    await sendMessage(chatId, replyId, '⚠️ No words configured. Add words to the `words` array.');
    return;
  }

  const word = words[Math.floor(Math.random() * words.length)];

  let quiz;
  try {
    quiz = await generateQuiz(word);
  } catch (err) {
    console.error('Quiz generation failed:', err);
    await sendMessage(chatId, replyId, '⚠️ Could not generate a quiz. Try again.');
    return;
  }

  // Basic validation of model output
  if (
    !quiz ||
    typeof quiz.question !== 'string' ||
    !Array.isArray(quiz.options) ||
    quiz.options.length !== 4 ||
    typeof quiz.correctIndex !== 'number' ||
    quiz.correctIndex < 0 ||
    quiz.correctIndex > 3
  ) {
    await sendMessage(chatId, replyId, '⚠️ Quiz generator returned invalid data. Try again.');
    return;
  }

  const quizId = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  quizSessions.set(quizId, {
    chatId,
    word,
    options: quiz.options,
    correctIndex: quiz.correctIndex,
    answered: false,
    createdAt: Date.now()
  });

  const text =
    `🧩 New Quiz\n\n` +
    `${(quiz.question)}\n\n` +
    `Pick the correct word:`;

  await sendMessage(chatId, replyId, text, buildKeyboard(quiz.options, quizId));
}

async function processCallbackQuery(callbackQuery) {
  const data = callbackQuery.data || '';
  const fromId = callbackQuery.from.id;

  if (!isAuthorized(fromId)) {
    await answerCallbackQuery(callbackQuery.id, 'Not authorized');
    return;
  }

  // "New Quiz" button from the result screen
  if (data === 'newquiz') {
    await answerCallbackQuery(callbackQuery.id, 'New quiz!');
    await startNewQuiz(callbackQuery.message.chat.id, null);
    return;
  }

  if (data === 'noop') {
    await answerCallbackQuery(callbackQuery.id, '');
    return;
  }

  if (!data.startsWith('quiz:')) {
    await answerCallbackQuery(callbackQuery.id, 'Unknown action');
    return;
  }

  const [, quizId, idxStr] = data.split(':');
  const session = quizSessions.get(quizId);

  if (!session) {
    await answerCallbackQuery(callbackQuery.id, 'Quiz expired');
    return;
  }

  if (session.answered) {
    await answerCallbackQuery(callbackQuery.id, 'Already answered');
    return;
  }

  const chosen = parseInt(idxStr, 10);
  const isCorrect = chosen === session.correctIndex;
  session.answered = true;

  const correctWord = session.options[session.correctIndex];

  // Rebuild keyboard, marking correct/incorrect with emoji
  const labels = session.options.map((opt, i) => {
    if (i === session.correctIndex) return `✅ ${opt}`;
    if (i === chosen) return `❌ ${opt}`;
    return opt;
  });

  const newKeyboard = [
    [
      { text: labels[0], callback_data: 'noop' },
      { text: labels[1], callback_data: 'noop' }
    ],
    [
      { text: labels[2], callback_data: 'noop' },
      { text: labels[3], callback_data: 'noop' }
    ],
    [{ text: '🔁 New Quiz', callback_data: 'newquiz' }]
  ];

  await answerCallbackQuery(
    callbackQuery.id,
    isCorrect ? '✅ Correct!' : `❌ Wrong — answer was "${correctWord}"`
  );

  const resultText =
    `${isCorrect ? '✅ *Correct!*' : '❌ *Wrong!*'}\n\n` +
    `The answer was: *${escapeMarkdown(correctWord)}*`;

  await editMessageText(
    session.chatId,
    callbackQuery.message.message_id,
    resultText,
    newKeyboard
  );
}

function buildKeyboard(options, quizId) {
  // 2x2 grid of inline ("glass") buttons
  return [
    [
      { text: options[0], callback_data: `quiz:${quizId}:0` },
      { text: options[1], callback_data: `quiz:${quizId}:1` }
    ],
    [
      { text: options[2], callback_data: `quiz:${quizId}:2` },
      { text: options[3], callback_data: `quiz:${quizId}:3` }
    ]
  ];
}


// ==================== OpenRouter Quiz Generator ====================

function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

async function generateQuiz(word) {
  const prompt = `Create one multiple-choice vocabulary question for "${word}".

Return ONLY valid JSON with no markdown or code fences:
{
  "question": "Natural English sentence with ____ where the word goes.",
  "options": ["${word}", "distractor1", "distractor2", "distractor3"]
}

Rules:
- Replace the target word in the sentence with "____".
- Put the exact target word "${word}" first in "options".
- Provide 3 plausible but incorrect English words as distractors.`;

  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://your-worker.example.com',
      'X-Title': 'Telegram Quiz Bot'
    },
    body: JSON.stringify({
      model: OPENROUTER_MODEL,
      response_format: { type: 'json_object' },
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.8
    })
  });

  if (!res.ok) {
    throw new Error(`OpenRouter error ${res.status}: ${await res.text()}`);
  }

  const data = await res.json();
  const raw = data.choices?.[0]?.message?.content?.trim() || '';
  if (!raw) throw new Error('Empty response from OpenRouter');

  const cleaned = raw.replace(/```json|```/g, '').trim();
  const parsed = JSON.parse(cleaned);

  if (!Array.isArray(parsed.options) || parsed.options.length !== 4 || typeof parsed.question !== 'string') {
    throw new Error('Malformed quiz payload from model');
  }

  // Ensure the exact target word is present even if the model altered casing or order
  const correctWord = parsed.options.find(
    (opt) => typeof opt === 'string' && opt.toLowerCase() === word.toLowerCase()
  ) ?? word;

  const distracts = parsed.options
    .filter((opt) => typeof opt === 'string' && opt.toLowerCase() !== correctWord.toLowerCase())
    .slice(0, 3);

  while (distracts.length < 3) {
    distracts.push(`option${distracts.length + 1}`);
  }

  const combined = [correctWord, ...distracts];
  const shuffledOptions = shuffleArray(combined);
  const correctIndex = shuffledOptions.indexOf(correctWord);

  return {
    question: parsed.question,
    options: shuffledOptions,
    correctIndex
  };
}


// ==================== Telegram API Methods ====================

async function sendMessage(chatId, replyId, text, keyboard = null) {
  const params = {
    chat_id: chatId,
    text: text,
  };

  if (replyId) {
    params.reply_to_message_id = replyId;
  }

  if (keyboard) {
    params.reply_markup = { inline_keyboard: keyboard };
  }

  const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params)
  });

  if (!res.ok) {
    console.error('sendMessage failed:', await res.text());
  }
}

async function editMessageText(chatId, messageId, text, keyboard = null) {
  const params = {
    chat_id: chatId,
    message_id: messageId,
    text: text,
    parse_mode: 'Markdown'
  };

  if (keyboard) {
    params.reply_markup = { inline_keyboard: keyboard };
  }

  const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/editMessageText`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params)
  });

  if (!res.ok) {
    console.error('editMessageText failed:', await res.text());
  }
}

async function answerCallbackQuery(callbackQueryId, text) {
  await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/answerCallbackQuery`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ callback_query_id: callbackQueryId, text })
  });
}


// ==================== Utilities ====================

// Escape Markdown special chars to avoid Telegram parse errors on dynamic text
function escapeMarkdown(str) {
  return String(str).replace(/([_*\[\]()~`>#+\-=|{}.!])/g, '\\$1');
}