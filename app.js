const TIME_LIMIT = 20;
const letters = ["A", "B", "C", "D"];

const state = {
  view: "menu",
  index: 0,
  part: 0,
  seconds: TIME_LIMIT,
  timer: null,
  audioDone: false,
  partActive: false,
  partLocked: false,
  recorder: null,
  recordStream: null,
  recordChunks: [],
  recordTimer: null,
  recordStartedAt: 0,
  recordings: {},
  loops: JSON.parse(localStorage.getItem("announcement-april-2026-loops") || "{}"),
  loopRun: null,
  responses: JSON.parse(localStorage.getItem("announcement-april-2026-responses") || "{}"),
  memos: JSON.parse(localStorage.getItem("announcement-april-2026-memos") || "{}")
};

const el = {
  menuView: document.querySelector("#menuView"),
  practiceView: document.querySelector("#practiceView"),
  menuGrid: document.querySelector("#menuGrid"),
  menuProgressText: document.querySelector("#menuProgressText"),
  menuProgressFill: document.querySelector("#menuProgressFill"),
  menuBtn: document.querySelector("#menuBtn"),
  list: document.querySelector("#questionList"),
  progressText: document.querySelector("#progressText"),
  progressFill: document.querySelector("#progressFill"),
  unitBadge: document.querySelector("#unitBadge"),
  unitTitle: document.querySelector("#unitTitle"),
  partStatus: document.querySelector("#partStatus"),
  questionHeading: document.querySelector("#questionHeading"),
  inlineTimer: document.querySelector("#inlineTimer"),
  audio: document.querySelector("#audioPlayer"),
  form: document.querySelector("#questionForm"),
  lockStatus: document.querySelector("#lockStatus"),
  startBtn: document.querySelector("#startBtn"),
  replayBtn: document.querySelector("#replayBtn"),
  resetBtn: document.querySelector("#resetBtn"),
  prevBtn: document.querySelector("#prevBtn"),
  nextBtn: document.querySelector("#nextBtn"),
  checkBtn: document.querySelector("#checkBtn"),
  recordBtn: document.querySelector("#recordBtn"),
  stopRecordBtn: document.querySelector("#stopRecordBtn"),
  playRecordBtn: document.querySelector("#playRecordBtn"),
  downloadRecordBtn: document.querySelector("#downloadRecordBtn"),
  deleteRecordBtn: document.querySelector("#deleteRecordBtn"),
  recordingScope: document.querySelector("#recordingScope"),
  recordingStatus: document.querySelector("#recordingStatus"),
  recordingPlayer: document.querySelector("#recordingPlayer"),
  recordingList: document.querySelector("#recordingList"),
  scoreText: document.querySelector("#scoreText"),
  scoreDetail: document.querySelector("#scoreDetail"),
  answerReview: document.querySelector("#answerReview"),
  speedRange: document.querySelector("#speedRange"),
  speedLabel: document.querySelector("#speedLabel"),
  speedPresets: document.querySelector(".speed-presets"),
  markStartBtn: document.querySelector("#markStartBtn"),
  markEndBtn: document.querySelector("#markEndBtn"),
  playLoopBtn: document.querySelector("#playLoopBtn"),
  clearLoopBtn: document.querySelector("#clearLoopBtn"),
  repeatCount: document.querySelector("#repeatCount"),
  loopStatus: document.querySelector("#loopStatus"),
  loopList: document.querySelector("#loopList"),
  memo: document.querySelector("#memo")
};

function current() {
  return QUESTIONS[state.index];
}

function isGroupedQuestionUnit(item = current()) {
  return item.section === "Announcement"
    || item.section.includes("Campus")
    || item.key.startsWith("academic1-")
    || item.key.startsWith("academic2-")
    || item.key.startsWith("academic-extra-");
}

function responseFor(item = current()) {
  if (!state.responses[item.key] && item.section === "Announcement" && state.responses[item.id]) {
    state.responses[item.key] = state.responses[item.id];
    delete state.responses[item.id];
  }
  if (!state.responses[item.key]) {
    state.responses[item.key] = {
      answers: Array(item.questions.length).fill(""),
      checkedParts: Array(item.questions.length).fill(false),
      lockedParts: Array(item.questions.length).fill(false)
    };
  }
  return state.responses[item.key];
}

function normalizeResponses() {
  QUESTIONS.forEach((item) => {
    if (!state.responses[item.key] && item.section === "Announcement" && state.responses[item.id]) {
      state.responses[item.key] = state.responses[item.id];
      delete state.responses[item.id];
    }
    const saved = state.responses[item.key];
    if (!saved) return;
    saved.answers = saved.answers || Array(item.questions.length).fill("");
    saved.checkedParts = saved.checkedParts || Array(item.questions.length).fill(Boolean(saved.checked));
    saved.lockedParts = saved.lockedParts || Array(item.questions.length).fill(Boolean(saved.locked));
  });
}

function save() {
  localStorage.setItem("announcement-april-2026-responses", JSON.stringify(state.responses));
  localStorage.setItem("announcement-april-2026-memos", JSON.stringify(state.memos));
  localStorage.setItem("announcement-april-2026-loops", JSON.stringify(state.loops));
}

function scoreFor(item) {
  const saved = state.responses[item.key] || { answers: [] };
  return item.answers.reduce((acc, answer, idx) => {
    if (saved.answers?.[idx] === answer) acc.correct += 1;
    acc.total += 1;
    return acc;
  }, { correct: 0, total: 0 });
}

function isUnitDone(item) {
  const saved = state.responses[item.key];
  return Boolean(saved?.checkedParts?.every(Boolean));
}

function isUnitLocked(item = current()) {
  const saved = responseFor(item);
  return saved.lockedParts.every(Boolean);
}

function progressStats() {
  let correct = 0;
  let total = 0;
  let checkedUnits = 0;
  QUESTIONS.forEach((item) => {
    if (isUnitDone(item)) {
      checkedUnits += 1;
      const score = scoreFor(item);
      correct += score.correct;
      total += score.total;
    }
  });
  return { correct, total, checkedUnits };
}

function renderProgress() {
  const { correct, total, checkedUnits } = progressStats();
  const percent = total ? Math.round((correct / total) * 100) : 0;
  const width = `${(checkedUnits / QUESTIONS.length) * 100}%`;

  el.scoreText.textContent = `${percent}%`;
  el.scoreDetail.textContent = total
    ? `${checkedUnits} sets checked, ${correct}/${total} correct`
    : "No checked questions yet.";
  el.progressText.textContent = `${checkedUnits} / ${QUESTIONS.length}`;
  el.menuProgressText.textContent = `${checkedUnits} / ${QUESTIONS.length}`;
  el.progressFill.style.width = width;
  el.menuProgressFill.style.width = width;
}

function renderMenu() {
  renderProgress();
  let lastSection = "";
  const questionCards = QUESTIONS.map((item, index) => {
    const done = isUnitDone(item);
    const score = scoreFor(item);
    const heading = item.section !== lastSection
      ? `<h2 class="menu-section">${item.section}</h2>`
      : "";
    lastSection = item.section;
    return `${heading}<button class="menu-card ${done ? "done" : ""}" data-index="${index}">
      <span>${item.menuTitle || `Question ${item.id}`}</span>
      <strong>${done ? `${score.correct}/${score.total}` : `${item.questions.length} questions`}</strong>
      <em>${done ? "Checked" : "Start practice"}</em>
    </button>`;
  }).join("");

  const placeholders = typeof MENU_PLACEHOLDERS === "undefined" ? [] : MENU_PLACEHOLDERS;
  const placeholderCards = placeholders
    .filter((placeholder) => !QUESTIONS.some((item) => item.section === placeholder.section))
    .map((placeholder) => `<h2 class="menu-section">${placeholder.section}</h2>
      <button class="menu-card placeholder" type="button" disabled>
        <span>${placeholder.title}</span>
        <strong>${placeholder.detail}</strong>
        <em>Coming soon</em>
      </button>`)
    .join("");

  el.menuGrid.innerHTML = `${questionCards}${placeholderCards}`;
}

function sectionPrefix(section) {
  if (section.includes("Campus")) return "C";
  if (section.includes("Academic")) return "AC";
  return "A";
}

function renderList() {
  const section = current().section;
  el.list.innerHTML = QUESTIONS.map((item, index) => ({ item, index }))
    .filter(({ item }) => item.section === section)
    .map(({ item, index }) => {
    const done = isUnitDone(item);
    return `<button class="q-chip ${index === state.index ? "active" : ""} ${done ? "done" : ""}" data-index="${index}">
      <span>${sectionPrefix(item.section)}${item.id}</span><b>${done ? scoreFor(item).correct + "/" + item.answers.length : "Ready"}</b>
    </button>`;
  }).join("");
}

function showMenu() {
  stopActiveRecording();
  state.loopRun = null;
  stopTimer();
  el.audio.pause();
  state.view = "menu";
  el.menuView.classList.remove("hidden");
  el.practiceView.classList.add("hidden");
  renderMenu();
}

function showPractice(index) {
  stopActiveRecording();
  state.loopRun = null;
  state.view = "practice";
  state.index = index;
  state.part = 0;
  state.audioDone = false;
  el.menuView.classList.add("hidden");
  el.practiceView.classList.remove("hidden");
  renderQuestion();
}

function setTimerVisual() {
  el.inlineTimer.textContent = `${state.seconds}s`;
  el.inlineTimer.classList.toggle("urgent", state.seconds <= 5 && state.partActive && !state.partLocked);
  document.body.classList.toggle("urgent", state.seconds <= 5 && state.partActive && !state.partLocked);
}

function stopTimer() {
  clearInterval(state.timer);
  state.timer = null;
  state.partActive = false;
  document.body.classList.remove("urgent");
}

function setInputsDisabled(disabled) {
  el.form.querySelectorAll("input").forEach((input) => {
    input.disabled = disabled;
  });
}

function selectedAnswerFor(part) {
  const answer = current().answers?.[part] || "";
  if (answer.includes("/")) {
    return [...el.form.querySelectorAll(`input[name="part${part}"]:checked`)]
      .map((input) => input.value)
      .sort()
      .join("/");
  }
  return el.form.querySelector(`input[name="part${part}"]:checked`)?.value || "";
}

function saveVisibleAnswers(item = current()) {
  const saved = responseFor(item);
  item.questions.forEach((_, part) => {
    const selected = selectedAnswerFor(part);
    if (selected) saved.answers[part] = selected;
  });
  save();
}

function updateStatus(text) {
  el.lockStatus.textContent = text;
}

function applySpeed(speed = Number(el.speedRange.value)) {
  el.speedRange.value = String(speed);
  el.audio.playbackRate = speed;
  el.audio.defaultPlaybackRate = speed;
  el.speedLabel.textContent = `${speed.toFixed(2)}x`;
  el.speedPresets.querySelectorAll("button").forEach((button) => {
    button.classList.toggle("active", Number(button.dataset.speed) === speed);
  });
}

function loopFor(item = current()) {
  if (!state.loops[item.key]) {
    state.loops[item.key] = {
      start: null,
      end: null,
      repeat: 3
    };
  }
  return state.loops[item.key];
}

function formatAudioTime(seconds) {
  if (!Number.isFinite(seconds)) return "--:--";
  const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
  const rest = String(Math.floor(seconds % 60)).padStart(2, "0");
  return `${minutes}:${rest}`;
}

function hasValidLoop(loop = loopFor()) {
  return Number.isFinite(loop.start) && Number.isFinite(loop.end) && loop.end > loop.start + 0.2;
}

function stopLoopRun(message) {
  state.loopRun = null;
  updateLoopUi();
  if (message) setLoopStatus(message);
}

function setLoopStatus(message) {
  el.loopStatus.textContent = message;
}

function updateLoopUi() {
  const loop = loopFor();
  const running = Boolean(state.loopRun);
  const startText = Number.isFinite(loop.start) ? formatAudioTime(loop.start) : "--:--";
  const endText = Number.isFinite(loop.end) ? formatAudioTime(loop.end) : "--:--";

  el.repeatCount.value = String(loop.repeat || 3);
  el.playLoopBtn.disabled = !hasValidLoop(loop);
  el.clearLoopBtn.disabled = !Number.isFinite(loop.start) && !Number.isFinite(loop.end);

  if (running) {
    setLoopStatus(`Repeating A ${startText} - B ${endText} (${state.loopRun.done + 1}/${state.loopRun.target})`);
  } else if (hasValidLoop(loop)) {
    setLoopStatus(`A ${startText} - B ${endText}, ${loop.repeat || 3} times ready.`);
  } else if (Number.isFinite(loop.start)) {
    setLoopStatus(`A ${startText} set. Now set B.`);
  } else {
    setLoopStatus("Set A and B while listening.");
  }

  renderLoopList();
}

function renderLoopList() {
  const loop = loopFor();
  if (!hasValidLoop(loop)) {
    el.loopList.innerHTML = "";
    el.loopList.classList.remove("ready");
    return;
  }

  el.loopList.classList.add("ready");
  el.loopList.innerHTML = `<div class="loop-item">
    <div>
      <strong>A ${formatAudioTime(loop.start)} - B ${formatAudioTime(loop.end)}</strong>
      <span>${loop.repeat || 3} repeats saved</span>
    </div>
    <button type="button" data-loop-action="play">Play</button>
    <button type="button" data-loop-action="delete">Delete</button>
  </div>`;
}

function markLoopStart() {
  const loop = loopFor();
  loop.start = el.audio.currentTime || 0;
  if (Number.isFinite(loop.end) && loop.end <= loop.start + 0.2) loop.end = null;
  state.loopRun = null;
  save();
  updateLoopUi();
}

function markLoopEnd() {
  const loop = loopFor();
  loop.end = el.audio.currentTime || 0;
  let message = "";
  if (!Number.isFinite(loop.start)) {
    loop.start = Math.max(0, loop.end - 3);
  }
  if (!hasValidLoop(loop)) {
    message = "B should be after A. Try setting B a little later.";
    loop.end = null;
  }
  state.loopRun = null;
  save();
  updateLoopUi();
  if (message) setLoopStatus(message);
}

function updateRepeatCount() {
  const loop = loopFor();
  const value = Math.max(1, Math.min(20, Number(el.repeatCount.value) || 1));
  loop.repeat = value;
  el.repeatCount.value = String(value);
  save();
  updateLoopUi();
}

function playLoop() {
  const loop = loopFor();
  if (!hasValidLoop(loop)) return;
  updateRepeatCount();
  state.loopRun = {
    start: loop.start,
    end: loop.end,
    target: loop.repeat,
    done: 0
  };
  el.audio.currentTime = loop.start;
  el.audio.play();
  updateLoopUi();
}

function clearLoop() {
  const loop = loopFor();
  loop.start = null;
  loop.end = null;
  state.loopRun = null;
  save();
  updateLoopUi();
}

function handleLoopProgress() {
  if (!state.loopRun || el.audio.currentTime < state.loopRun.end) return;
  state.loopRun.done += 1;
  if (state.loopRun.done >= state.loopRun.target) {
    el.audio.pause();
    el.audio.currentTime = state.loopRun.end;
    stopLoopRun(`Completed ${state.loopRun.target} repeats.`);
    return;
  }
  el.audio.currentTime = state.loopRun.start;
  el.audio.play();
  updateLoopUi();
}

function currentRecordingKey(item = current(), part = state.part) {
  return `${item.key}-part-${part}`;
}

function formatRecordTime(seconds) {
  const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
  const rest = String(seconds % 60).padStart(2, "0");
  return `${minutes}:${rest}`;
}

function isRecording() {
  return state.recorder?.state === "recording";
}

function setRecordingStatus(text) {
  el.recordingStatus.textContent = text;
}

function partFromRecordingKey(key) {
  const match = key.match(/-part-(\d+)$/);
  return match ? Number(match[1]) : 0;
}

function recordingsForCurrentUnit() {
  const prefix = `${current().key}-part-`;
  return Object.entries(state.recordings)
    .filter(([key]) => key.startsWith(prefix))
    .map(([key, recording]) => ({
      key,
      recording,
      part: recording.part ?? partFromRecordingKey(key)
    }))
    .sort((a, b) => a.part - b.part);
}

function preferredRecordingType() {
  if (window.lamejs && (window.AudioContext || window.webkitAudioContext)) {
    return { mimeType: "audio/mpeg", extension: "mp3", label: "MP3", encoder: "lamejs" };
  }

  if (!window.MediaRecorder) {
    return { mimeType: "", extension: "webm", label: "Audio" };
  }

  const candidates = [
    { mimeType: "audio/mpeg", extension: "mp3", label: "MP3" },
    { mimeType: "audio/mp3", extension: "mp3", label: "MP3" },
    { mimeType: "audio/webm;codecs=opus", extension: "webm", label: "WebM" },
    { mimeType: "audio/webm", extension: "webm", label: "WebM" },
    { mimeType: "audio/ogg;codecs=opus", extension: "ogg", label: "OGG" }
  ];

  return candidates.find((type) => MediaRecorder.isTypeSupported(type.mimeType)) || {
    mimeType: "",
    extension: "webm",
    label: "Audio"
  };
}

function floatToMp3Pcm(samples) {
  const pcm = new Int16Array(samples.length);
  for (let index = 0; index < samples.length; index += 1) {
    const sample = Math.max(-1, Math.min(1, samples[index]));
    pcm[index] = sample < 0 ? sample * 0x8000 : sample * 0x7fff;
  }
  return pcm;
}

function encodeMp3(samples, sampleRate) {
  const encoder = new lamejs.Mp3Encoder(1, sampleRate, 96);
  const mp3Chunks = [];
  const blockSize = 1152;

  for (let index = 0; index < samples.length; index += blockSize) {
    const chunk = samples.subarray(index, index + blockSize);
    const encoded = encoder.encodeBuffer(chunk);
    if (encoded.length) mp3Chunks.push(encoded);
  }

  const flushed = encoder.flush();
  if (flushed.length) mp3Chunks.push(flushed);
  return new Blob(mp3Chunks, { type: "audio/mpeg" });
}

function recordingFileName(key, recording) {
  const item = current();
  const part = (recording.part ?? partFromRecordingKey(key)) + 1;
  const section = item.section.toLowerCase().replace(/\s+/g, "-");
  return `${section}-${item.id}-question-${part}.${recording.extension || "webm"}`;
}

function renderRecordingList() {
  const recordings = recordingsForCurrentUnit();
  if (!recordings.length) {
    el.recordingList.innerHTML = "";
    el.recordingList.classList.remove("ready");
    return;
  }

  el.recordingList.classList.add("ready");
  el.recordingList.innerHTML = `<div class="recording-list-title">Saved recordings in this set</div>${recordings.map(({ key, recording, part }) => {
    const created = new Date(recording.createdAt).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });
    const active = key === currentRecordingKey() ? " current" : "";
    return `<div class="recording-item${active}" data-recording-key="${key}">
      <div>
        <strong>Question ${part + 1}</strong>
        <span>${created} 쨌 ${recording.label || "Audio"}</span>
      </div>
      <button type="button" data-recording-action="play">Play</button>
      <button type="button" data-recording-action="download">Download</button>
      <button type="button" data-recording-action="delete">Delete</button>
    </div>`;
  }).join("")}`;
}

function updateRecordingUi() {
  const recording = state.recordings[currentRecordingKey()];
  const active = isRecording();
  const supported = Boolean(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
  const item = current();

  el.recordingScope.textContent = `${item.menuTitle || `${item.section} ${item.id}`} - Question ${state.part + 1}`;

  el.recordBtn.disabled = active || !supported;
  el.stopRecordBtn.disabled = !active;
  el.playRecordBtn.disabled = active || !recording;
  el.downloadRecordBtn.disabled = active || !recording;
  el.deleteRecordBtn.disabled = active || !recording;
  el.recordBtn.classList.toggle("recording", active);
  renderRecordingList();

  if (recording) {
    el.recordingPlayer.src = recording.url;
    el.recordingPlayer.classList.add("ready");
    if (!active) setRecordingStatus(`Saved for question ${state.part + 1} as ${recording.label || "Audio"}. Play it back or record again.`);
    return;
  }

  el.recordingPlayer.removeAttribute("src");
  el.recordingPlayer.classList.remove("ready");
  if (!active) setRecordingStatus("Record yourself after listening, then play it back.");
}

function clearRecordTimer() {
  clearInterval(state.recordTimer);
  state.recordTimer = null;
}

function stopActiveRecording(saveRecording = true) {
  if (!state.recorder) return;
  state.recorder.saveRecording = saveRecording;
  if (state.recorder.state === "recording") {
    state.recorder.stop();
  }
}

async function startShadowingRecording() {
  if (isRecording()) return;
  if (!navigator.mediaDevices?.getUserMedia) {
    setRecordingStatus("Recording is not supported in this browser.");
    updateRecordingUi();
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const recordingType = preferredRecordingType();
    if (recordingType.encoder === "lamejs") {
      startMp3Recording(stream, recordingType);
      return;
    }

    if (!window.MediaRecorder) {
      stream.getTracks().forEach((track) => track.stop());
      setRecordingStatus("Recording is not supported in this browser.");
      updateRecordingUi();
      return;
    }

    const recorderOptions = recordingType.mimeType ? { mimeType: recordingType.mimeType } : undefined;
    const recorder = new MediaRecorder(stream, recorderOptions);
    recorder.recordingKey = currentRecordingKey();
    recorder.recordingType = recordingType;
    recorder.saveRecording = true;
    state.recorder = recorder;
    state.recordStream = stream;
    state.recordChunks = [];

    recorder.addEventListener("dataavailable", (event) => {
      if (event.data.size > 0) state.recordChunks.push(event.data);
    });

    recorder.addEventListener("stop", () => {
      clearRecordTimer();
      state.recordStream?.getTracks().forEach((track) => track.stop());
      state.recordStream = null;

      if (recorder.saveRecording && state.recordChunks.length) {
        const blob = new Blob(state.recordChunks, { type: recorder.mimeType || recorder.recordingType.mimeType || "audio/webm" });
        const oldRecording = state.recordings[recorder.recordingKey];
        if (oldRecording) URL.revokeObjectURL(oldRecording.url);
        state.recordings[recorder.recordingKey] = {
          url: URL.createObjectURL(blob),
          blob,
          part: partFromRecordingKey(recorder.recordingKey),
          mimeType: recorder.mimeType || recorder.recordingType.mimeType,
          extension: recorder.recordingType.extension,
          label: recorder.recordingType.label,
          createdAt: Date.now()
        };
      }

      state.recordChunks = [];
      state.recorder = null;
      updateRecordingUi();
    });

    el.recordingPlayer.pause();
    recorder.start();
    state.recordStartedAt = Date.now();
    setRecordingStatus(`Recording ${recordingType.label} 00:00`);
    state.recordTimer = setInterval(() => {
      const elapsed = Math.floor((Date.now() - state.recordStartedAt) / 1000);
      setRecordingStatus(`Recording ${recordingType.label} ${formatRecordTime(elapsed)}`);
    }, 250);
    updateRecordingUi();
  } catch (error) {
    setRecordingStatus("Microphone permission is needed to record shadowing.");
    updateRecordingUi();
  }
}

function startMp3Recording(stream, recordingType) {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  const audioContext = new AudioContext();
  const source = audioContext.createMediaStreamSource(stream);
  const processor = audioContext.createScriptProcessor(4096, 1, 1);
  const recorder = {
    state: "recording",
    saveRecording: true,
    recordingKey: currentRecordingKey(),
    recordingType,
    audioContext,
    source,
    processor,
    samples: [],
    stop() {
      finishMp3Recording(recorder);
    }
  };

  processor.onaudioprocess = (event) => {
    if (recorder.state !== "recording") return;
    const input = event.inputBuffer.getChannelData(0);
    recorder.samples.push(new Float32Array(input));
  };

  source.connect(processor);
  processor.connect(audioContext.destination);
  state.recorder = recorder;
  state.recordStream = stream;
  el.recordingPlayer.pause();
  state.recordStartedAt = Date.now();
  setRecordingStatus("Recording MP3 00:00");
  state.recordTimer = setInterval(() => {
    const elapsed = Math.floor((Date.now() - state.recordStartedAt) / 1000);
    setRecordingStatus(`Recording MP3 ${formatRecordTime(elapsed)}`);
  }, 250);
  updateRecordingUi();
}

function finishMp3Recording(recorder) {
  if (recorder.state !== "recording") return;
  recorder.state = "inactive";
  clearRecordTimer();
  recorder.processor.disconnect();
  recorder.source.disconnect();
  state.recordStream?.getTracks().forEach((track) => track.stop());
  state.recordStream = null;

  if (recorder.saveRecording && recorder.samples.length) {
    const sampleCount = recorder.samples.reduce((total, chunk) => total + chunk.length, 0);
    const combined = new Float32Array(sampleCount);
    let offset = 0;
    recorder.samples.forEach((chunk) => {
      combined.set(chunk, offset);
      offset += chunk.length;
    });
    const blob = encodeMp3(floatToMp3Pcm(combined), recorder.audioContext.sampleRate);
    const oldRecording = state.recordings[recorder.recordingKey];
    if (oldRecording) URL.revokeObjectURL(oldRecording.url);
    state.recordings[recorder.recordingKey] = {
      url: URL.createObjectURL(blob),
      blob,
      part: partFromRecordingKey(recorder.recordingKey),
      mimeType: "audio/mpeg",
      extension: "mp3",
      label: "MP3",
      createdAt: Date.now()
    };
  }

  recorder.audioContext.close();
  state.recorder = null;
  updateRecordingUi();
}

function playShadowingRecording() {
  playRecordingByKey(currentRecordingKey());
}

function playRecordingByKey(key) {
  const recording = state.recordings[key];
  if (!recording) return;
  el.recordingPlayer.src = recording.url;
  el.recordingPlayer.currentTime = 0;
  el.recordingPlayer.play();
}

function downloadShadowingRecording() {
  downloadRecordingByKey(currentRecordingKey());
}

function downloadRecordingByKey(key) {
  const recording = state.recordings[key];
  if (!recording) return;

  const link = document.createElement("a");
  link.href = recording.url;
  link.download = recordingFileName(key, recording);
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function deleteShadowingRecording() {
  deleteRecordingByKey(currentRecordingKey());
}

function deleteRecordingByKey(key) {
  const recording = state.recordings[key];
  if (!recording) return;
  URL.revokeObjectURL(recording.url);
  delete state.recordings[key];
  updateRecordingUi();
}

function startPartTimer() {
  stopTimer();
  const item = current();
  const saved = responseFor();
  const multiQuestion = isGroupedQuestionUnit(item);
  state.seconds = multiQuestion ? TIME_LIMIT * item.questions.length : TIME_LIMIT;
  state.partActive = true;
  state.partLocked = multiQuestion ? saved.lockedParts.every(Boolean) : Boolean(saved.lockedParts[state.part]);
  setInputsDisabled(state.partLocked);
  updateStatus(state.partLocked ? "Locked" : "Answering");
  setTimerVisual();

  if (state.partLocked) return;
  state.timer = setInterval(() => {
    state.seconds -= 1;
    setTimerVisual();
    if (state.seconds <= 0) {
      stopTimer();
      if (multiQuestion) lockCurrentUnit(false);
      else lockCurrentPart(false);
      updateStatus("Time up");
    }
  }, 1000);
}

function lockCurrentUnit(checked) {
  const item = current();
  const saved = responseFor(item);
  item.questions.forEach((_, part) => {
    saved.answers[part] = selectedAnswerFor(part);
    saved.lockedParts[part] = true;
    if (checked) saved.checkedParts[part] = true;
  });
  state.partLocked = true;
  setInputsDisabled(true);
  save();
  renderReview();
  renderProgress();
  renderList();
}

function lockCurrentPart(checked) {
  const saved = responseFor();
  const selected = selectedAnswerFor(state.part);
  saved.answers[state.part] = selected;
  saved.lockedParts[state.part] = true;
  if (checked) saved.checkedParts[state.part] = true;
  state.partLocked = true;
  setInputsDisabled(true);
  save();
  renderReview();
  renderProgress();
  renderList();
}

function renderQuestion() {
  const item = current();
  const saved = responseFor(item);
  const multiQuestion = isGroupedQuestionUnit(item);
  state.partLocked = multiQuestion ? saved.lockedParts.every(Boolean) : Boolean(saved.lockedParts[state.part]);
  stopTimer();
  state.seconds = multiQuestion ? TIME_LIMIT * item.questions.length : TIME_LIMIT;

  el.unitBadge.textContent = `${item.section} ${item.id}`;
  el.unitTitle.textContent = item.prompt;
  el.partStatus.textContent = state.audioDone
    ? (multiQuestion
      ? `${item.questions.length} questions - ${TIME_LIMIT} seconds each`
      : `Question ${state.part + 1} of ${item.questions.length} - 20 seconds`)
    : "Listen to the audio first. The timer starts after it ends.";
  el.questionHeading.textContent = multiQuestion
    ? `${item.menuTitle || `Question ${item.id}`} Questions`
    : `${item.menuTitle || `Question ${item.id}`}-${state.part + 1}`;
  el.audio.src = item.audio;
  applySpeed();
  updateLoopUi();
  el.memo.value = state.memos[item.key] || "";

  const renderBlock = ([question, options], part) => {
    const answer = item.answers?.[part] || "";
    const isMulti = answer.includes("/");
    const savedLetters = String(saved.answers[part] || "").split("/");
    return `
      <fieldset class="question-block">
        <legend><span>${part + 1}</span>${question}</legend>
        <div class="option-grid">
          ${options.map((option, optionIndex) => {
            const letter = letters[optionIndex];
            const checked = isMulti
              ? savedLetters.includes(letter)
              : saved.answers[part] === letter;
            return `<label class="option">
              <input type="${isMulti ? "checkbox" : "radio"}" name="part${part}" value="${letter}" ${checked ? "checked" : ""}>
              <span class="letter">${letter}</span>
              <span>${option}</span>
            </label>`;
          }).join("")}
        </div>
      </fieldset>
    `;
  };

  el.form.innerHTML = multiQuestion
    ? item.questions.map(renderBlock).join("")
    : renderBlock(item.questions[state.part], state.part);

  setInputsDisabled(!state.audioDone || state.partLocked);
  setTimerVisual();
  updateStatus(state.audioDone ? (state.partLocked ? "Locked" : "Ready") : "Listen first");
  updateRecordingUi();
  updateLoopUi();
  renderReview();
  renderProgress();
  renderList();
}

function renderReview() {
  const item = current();
  const saved = responseFor(item);
  if (isGroupedQuestionUnit(item)) {
    if (!saved.checkedParts.some(Boolean)) {
      el.answerReview.innerHTML = "Press Check to see this set's results.";
      return;
    }
    el.answerReview.innerHTML = item.questions.map((_, part) => {
      const user = saved.answers[part] || "-";
      const answer = item.answers[part];
      const ok = user === answer;
      return `<div class="review-row ${ok ? "ok" : "no"}">
        <span>${part + 1}</span>
        <b>${ok ? "Correct" : "Wrong"}</b>
        <em>Your answer ${user} - Correct answer ${answer}</em>
      </div>`;
    }).join("");
    return;
  }

  if (!saved.checkedParts[state.part]) {
    el.answerReview.innerHTML = "Press Check to see this question's result.";
    return;
  }
  const user = saved.answers[state.part] || "-";
  const answer = item.answers[state.part];
  const ok = user === answer;
  el.answerReview.innerHTML = `<div class="review-row ${ok ? "ok" : "no"}">
    <span>${state.part + 1}</span>
    <b>${ok ? "Correct" : "Wrong"}</b>
    <em>Your answer ${user} - Correct answer ${answer}</em>
  </div>`;
}

function checkCurrent() {
  if (!state.audioDone) return;
  stopTimer();
  if (isGroupedQuestionUnit()) {
    lockCurrentUnit(true);
    updateStatus("Checked");
    return;
  }

  const saved = responseFor();
  const selected = selectedAnswerFor(state.part);
  saved.answers[state.part] = selected;
  saved.checkedParts[state.part] = true;
  saved.lockedParts[state.part] = true;
  state.partLocked = true;
  save();
  setInputsDisabled(true);
  updateStatus("Checked");
  renderReview();
  renderProgress();
  renderList();
}

function movePart(delta) {
  stopActiveRecording();
  if (state.audioDone && !state.partLocked) {
    if (isGroupedQuestionUnit()) {
      saveVisibleAnswers();
    } else {
      const saved = responseFor();
      saved.answers[state.part] = selectedAnswerFor(state.part);
      save();
    }
  }

  const item = current();
  if (isGroupedQuestionUnit(item)) {
    const nextIndex = state.index + delta;
    if (nextIndex >= 0 && nextIndex < QUESTIONS.length) showPractice(nextIndex);
    else showMenu();
    return;
  }

  const nextPart = state.part + delta;
  if (nextPart >= 0 && nextPart < item.questions.length) {
    state.part = nextPart;
    renderQuestion();
    if (state.audioDone) startPartTimer();
    return;
  }

  if (delta < 0) {
    showMenu();
    return;
  }

  const nextIndex = state.index + 1;
  if (nextIndex < QUESTIONS.length) showPractice(nextIndex);
  else showMenu();
}

function resetCurrentUnit() {
  const item = current();
  stopActiveRecording(false);
  Object.keys(state.recordings)
    .filter((key) => key.startsWith(`${item.key}-part-`))
    .forEach((key) => {
      URL.revokeObjectURL(state.recordings[key].url);
      delete state.recordings[key];
    });
  delete state.responses[item.key];
  delete state.loops[item.key];
  state.audioDone = false;
  state.part = 0;
  stopTimer();
  save();
  renderQuestion();
}

el.menuGrid.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-index]");
  if (button) showPractice(Number(button.dataset.index));
});

el.menuBtn.addEventListener("click", showMenu);

el.list.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-index]");
  if (button) showPractice(Number(button.dataset.index));
});

el.startBtn.addEventListener("click", () => {
  state.loopRun = null;
  updateLoopUi();
  state.audioDone = false;
  state.part = 0;
  stopTimer();
  el.audio.currentTime = 0;
  el.audio.play();
  setInputsDisabled(true);
  updateStatus("Listening");
  el.partStatus.textContent = "Audio is playing. Questions open after it ends.";
});

el.replayBtn.addEventListener("click", () => {
  state.loopRun = null;
  updateLoopUi();
  state.audioDone = false;
  stopTimer();
  el.audio.currentTime = 0;
  el.audio.play();
  setInputsDisabled(true);
  updateStatus("Listening");
});

el.audio.addEventListener("ended", () => {
  state.loopRun = null;
  updateLoopUi();
  state.audioDone = true;
  state.part = 0;
  renderQuestion();
  startPartTimer();
});

el.resetBtn.addEventListener("click", resetCurrentUnit);
el.checkBtn.addEventListener("click", checkCurrent);
el.prevBtn.addEventListener("click", () => movePart(-1));
el.nextBtn.addEventListener("click", () => movePart(1));
el.markStartBtn.addEventListener("click", markLoopStart);
el.markEndBtn.addEventListener("click", markLoopEnd);
el.playLoopBtn.addEventListener("click", playLoop);
el.clearLoopBtn.addEventListener("click", clearLoop);
el.repeatCount.addEventListener("change", updateRepeatCount);
el.audio.addEventListener("timeupdate", handleLoopProgress);
el.loopList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-loop-action]");
  if (!button) return;
  if (button.dataset.loopAction === "play") playLoop();
  if (button.dataset.loopAction === "delete") clearLoop();
});
el.recordBtn.addEventListener("click", startShadowingRecording);
el.stopRecordBtn.addEventListener("click", () => stopActiveRecording());
el.playRecordBtn.addEventListener("click", playShadowingRecording);
el.downloadRecordBtn.addEventListener("click", downloadShadowingRecording);
el.deleteRecordBtn.addEventListener("click", deleteShadowingRecording);
el.recordingList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-recording-action]");
  const item = event.target.closest(".recording-item[data-recording-key]");
  if (!button || !item) return;

  const key = item.dataset.recordingKey;
  if (button.dataset.recordingAction === "play") playRecordingByKey(key);
  if (button.dataset.recordingAction === "download") downloadRecordingByKey(key);
  if (button.dataset.recordingAction === "delete") deleteRecordingByKey(key);
});

el.form.addEventListener("change", () => {
  if (!state.audioDone || state.partLocked) return;
  if (isGroupedQuestionUnit()) {
    saveVisibleAnswers();
  } else {
    const saved = responseFor();
    saved.answers[state.part] = selectedAnswerFor(state.part);
    save();
  }
});

el.memo.addEventListener("input", () => {
  state.memos[current().key] = el.memo.value;
  save();
});

el.speedRange.addEventListener("input", () => {
  applySpeed(Number(el.speedRange.value));
});

el.speedPresets.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-speed]");
  if (!button) return;
  applySpeed(Number(button.dataset.speed));
});

el.audio.addEventListener("loadedmetadata", () => applySpeed());
el.audio.addEventListener("play", () => applySpeed());

normalizeResponses();
applySpeed();
renderMenu();
