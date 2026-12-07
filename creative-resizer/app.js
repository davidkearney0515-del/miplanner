const SPECS = [
  { width: 416, height: 608, files: "JPEG", slots: "60" },
  { width: 420, height: 160, files: "JPEG", slots: "10" },
  { width: 480, height: 800, files: "JPEG / MP4", slots: "8" },
  { width: 800, height: 208, files: "JPEG", slots: "8 / 10 / 30" },
  { width: 896, height: 288, files: "JPEG", slots: "30" },
  { width: 900, height: 300, files: "JPEG", slots: "45" },
  { width: 1000, height: 260, files: "JPEG", slots: "30" },
  { width: 1120, height: 320, files: "JPEG", slots: "30" },
  { width: 1176, height: 288, files: "JPEG", slots: "30" },
  { width: 1184, height: 280, files: "JPEG", slots: "30" },
  { width: 1200, height: 400, files: "JPEG", slots: "30" },
  { width: 1248, height: 320, files: "JPEG", slots: "8 / 10 / 30 / 45" },
  { width: 1440, height: 480, files: "JPEG", slots: "30" },
  { width: 8960, height: 360, files: "JPEG / MP4", slots: "8" },
].map((spec, index) => ({
  ...spec,
  id: `spec-${index}`,
  selected: true,
  mode: "smart",
  focalX: 50,
  focalY: 50,
  smartFocus: true,
  background: "#f31343",
  showPhoto: true,
  showLogo: true,
  showHeadline: true,
  showTagline: true,
  cgmEnabled: false,
  cgmHeight: 20,
  cgmFit: "contain",
  cgmSource: "auto",
  safeTop: 6,
  safeRight: 6,
  safeBottom: 6,
  safeLeft: 6,
}));

const DEFAULT_SOURCE = "./assets/shaq-master.png";
const VISION_MODULE = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.3.0/+esm";
const VISION_WASM = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.3.0/wasm";
const FACE_MODEL = "https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/latest/blaze_face_short_range.tflite";
const OBJECT_MODEL = "https://storage.googleapis.com/mediapipe-models/object_detector/efficientdet_lite0/int8/1/efficientdet_lite0.tflite";
const BUILT_IN_CGMS = {
  "16x9": { label: "16:9", ratio: 16 / 9, file: "./assets/cgm/CGM_6sec_16x9_SOCIAL.mp4", crop: [.13, .206, .737, .557] },
  "1x1": { label: "1:1", ratio: 1, file: "./assets/cgm/CGM-4_6sec_1x1_SOCIAL.mp4", crop: [.03, .27, .935, .435] },
  "4x5": { label: "4:5", ratio: 4 / 5, file: "./assets/cgm/CGM-4_6sec_4x5_SOCIAL.mp4", crop: [.03, .29, .935, .355] },
  "9x16": { label: "9:16", ratio: 9 / 16, file: "./assets/cgm/CGM-4_6sec_9x16_SOCIAL.mp4", crop: [.03, .345, .935, .267] },
};

if (new URLSearchParams(window.location.search).get("embedded") === "1") {
  document.documentElement.classList.add("embedded");
}
const DEFAULT_NAME = "Shaq concept PSD composite";

const els = {
  upload: document.querySelector("#sourceUpload"),
  uploadZone: document.querySelector("#uploadZone"),
  sourceThumb: document.querySelector("#sourceThumb"),
  sourceName: document.querySelector("#sourceName"),
  sourceDimensions: document.querySelector("#sourceDimensions"),
  resetSource: document.querySelector("#resetSource"),
  activeSizeLabel: document.querySelector("#activeSizeLabel"),
  fitMode: document.querySelector("#fitMode"),
  backgroundGroup: document.querySelector("#backgroundGroup"),
  backgroundColor: document.querySelector("#backgroundColor"),
  backgroundValue: document.querySelector("#backgroundValue"),
  elementToggles: document.querySelector("#elementToggles"),
  showPhoto: document.querySelector("#showPhoto"),
  showLogo: document.querySelector("#showLogo"),
  showHeadline: document.querySelector("#showHeadline"),
  showTagline: document.querySelector("#showTagline"),
  smartFocusBox: document.querySelector(".smart-focus-box"),
  smartFocusStatus: document.querySelector("#smartFocusStatus"),
  useSmartFocus: document.querySelector("#useSmartFocus"),
  analyzeSubject: document.querySelector("#analyzeSubject"),
  focalX: document.querySelector("#focalX"),
  focalY: document.querySelector("#focalY"),
  focalXValue: document.querySelector("#focalXValue"),
  focalYValue: document.querySelector("#focalYValue"),
  applyAll: document.querySelector("#applyAll"),
  resetCrop: document.querySelector("#resetCrop"),
  previewDimensions: document.querySelector("#previewDimensions"),
  previewStage: document.querySelector("#previewStage"),
  canvasShell: document.querySelector("#canvasShell"),
  mainPreview: document.querySelector("#mainPreview"),
  safeAreaToggle: document.querySelector("#safeAreaToggle"),
  safeFrame: document.querySelector("#safeFrame"),
  cgmFrame: document.querySelector("#cgmFrame"),
  cgmUpload: document.querySelector("#cgmUpload"),
  cgmUploadZone: document.querySelector(".mini-upload"),
  cgmSource: document.querySelector("#cgmSource"),
  cgmMatchLabel: document.querySelector("#cgmMatchLabel"),
  cgmUploadLabel: document.querySelector("#cgmUploadLabel"),
  showCgm: document.querySelector("#showCgm"),
  cgmHeight: document.querySelector("#cgmHeight"),
  cgmHeightValue: document.querySelector("#cgmHeightValue"),
  cgmFit: document.querySelector("#cgmFit"),
  removeCgm: document.querySelector("#removeCgm"),
  safeTop: document.querySelector("#safeTop"),
  safeRight: document.querySelector("#safeRight"),
  safeBottom: document.querySelector("#safeBottom"),
  safeLeft: document.querySelector("#safeLeft"),
  sizeGrid: document.querySelector("#sizeGrid"),
  selectedCount: document.querySelector("#selectedCount"),
  selectAll: document.querySelector("#selectAll"),
  selectNone: document.querySelector("#selectNone"),
  outputFormat: document.querySelector("#outputFormat"),
  quality: document.querySelector("#quality"),
  qualityValue: document.querySelector("#qualityValue"),
  downloadZip: document.querySelector("#downloadZip"),
  exportStatus: document.querySelector("#exportStatus"),
};

let sourceImage = new Image();
let sourceObjectUrl = null;
let activeSpecId = SPECS[0].id;
let renderQueued = false;
let smartAssets = null;
let usingSuppliedMaster = true;
let cgmImage = null;
let cgmObjectUrl = null;
let builtInCgms = {};
let faceDetector = null;
let objectDetector = null;
let faceDetectorPromise = null;
let objectDetectorPromise = null;
let detectedSubject = null;
let subjectAnalysisId = 0;

const activeSpec = () => SPECS.find((spec) => spec.id === activeSpecId);
const sizeLabel = (spec) => `${spec.width.toLocaleString()} × ${spec.height.toLocaleString()}`;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function mediaDimensions(media) {
  return {
    width: media.naturalWidth || media.videoWidth || media.width,
    height: media.naturalHeight || media.videoHeight || media.height,
  };
}

function drawImageContain(ctx, image, x, y, width, height) {
  const source = mediaDimensions(image);
  const scale = Math.min(width / source.width, height / source.height);
  const drawWidth = source.width * scale;
  const drawHeight = source.height * scale;
  ctx.drawImage(image, x + (width - drawWidth) / 2, y + (height - drawHeight) / 2, drawWidth, drawHeight);
}

function drawImageCover(ctx, image, x, y, width, height, focalX = 50, focalY = 50) {
  const source = mediaDimensions(image);
  const sourceWidth = source.width;
  const sourceHeight = source.height;
  const cropWidth = Math.min(sourceWidth, sourceHeight * (width / height));
  const cropHeight = Math.min(sourceHeight, sourceWidth * (height / width));
  const sx = clamp(sourceWidth * (focalX / 100) - cropWidth / 2, 0, sourceWidth - cropWidth);
  const sy = clamp(sourceHeight * (focalY / 100) - cropHeight / 2, 0, sourceHeight - cropHeight);
  ctx.drawImage(image, sx, sy, cropWidth, cropHeight, x, y, width, height);
}

function mediaTargetForSpec(spec) {
  const cgmHeight = cgmAssetFor(spec) && spec.cgmEnabled ? spec.height * spec.cgmHeight / 100 : 0;
  const artworkHeight = spec.height - cgmHeight;
  const ratio = spec.width / artworkHeight;
  if (!usingSuppliedMaster || spec.mode !== "smart") return { width: spec.width, height: artworkHeight };
  if (ratio >= 8) return { width: spec.width * .18, height: artworkHeight };
  if (ratio < .9) return { width: spec.width, height: artworkHeight * .49 };
  return { width: spec.width * .425, height: artworkHeight };
}

function subjectFocusFor(spec) {
  if (!detectedSubject) return { x: spec.focalX, y: spec.focalY };
  const target = mediaTargetForSpec(spec);
  const targetRatio = target.width / target.height;
  const subject = detectedSubject;
  const x = (subject.x + subject.width / 2) * 100;
  // Wide crops need the top of a face protected; centring on the whole face is
  // what caused the supplied portrait preview to show only its lower half.
  let verticalAnchor = .5;
  if (targetRatio > 1.2 && subject.kind === "face") verticalAnchor = .02;
  if (targetRatio > 1.2 && subject.kind === "person") verticalAnchor = .25;
  const y = (subject.y + subject.height * verticalAnchor) * 100;
  return { x: clamp(Math.round(x), 0, 100), y: clamp(Math.round(y), 0, 100) };
}

function applySubjectFocus(spec) {
  if (!detectedSubject || !spec.smartFocus) return;
  const focus = subjectFocusFor(spec);
  spec.focalX = focus.x;
  spec.focalY = focus.y;
}

function applySubjectFocusToAll() {
  SPECS.forEach(applySubjectFocus);
}

async function getFaceDetector() {
  if (faceDetector) return faceDetector;
  if (!faceDetectorPromise) {
    faceDetectorPromise = (async () => {
      const { FaceDetector, FilesetResolver } = await import(VISION_MODULE);
      const vision = await FilesetResolver.forVisionTasks(VISION_WASM);
      faceDetector = await FaceDetector.createFromOptions(vision, {
        baseOptions: { modelAssetPath: FACE_MODEL },
        runningMode: "IMAGE",
        minDetectionConfidence: .35,
      });
      return faceDetector;
    })().catch((error) => {
      faceDetectorPromise = null;
      throw error;
    });
  }
  return faceDetectorPromise;
}

async function getObjectDetector() {
  if (objectDetector) return objectDetector;
  if (!objectDetectorPromise) {
    objectDetectorPromise = (async () => {
      const { FilesetResolver, ObjectDetector } = await import(VISION_MODULE);
      const vision = await FilesetResolver.forVisionTasks(VISION_WASM);
      objectDetector = await ObjectDetector.createFromOptions(vision, {
        baseOptions: { modelAssetPath: OBJECT_MODEL },
        runningMode: "IMAGE",
        scoreThreshold: .3,
      });
      return objectDetector;
    })().catch((error) => {
      objectDetectorPromise = null;
      throw error;
    });
  }
  return objectDetectorPromise;
}

function largestDetection(detections) {
  return [...detections].sort((a, b) => {
    const areaA = a.boundingBox.width * a.boundingBox.height;
    const areaB = b.boundingBox.width * b.boundingBox.height;
    const personA = a.categories?.[0]?.categoryName === "person" ? 2 : 1;
    const personB = b.categories?.[0]?.categoryName === "person" ? 2 : 1;
    return areaB * personB - areaA * personA;
  })[0];
}

function setSmartFocusMessage(message, state = "") {
  els.smartFocusStatus.textContent = message;
  els.smartFocusBox.classList.toggle("is-working", state === "working");
  els.smartFocusBox.classList.toggle("is-ready", state === "ready");
}

async function analyseKeyImagery() {
  const analysisId = ++subjectAnalysisId;
  const media = usingSuppliedMaster && smartAssets ? smartAssets.photo : sourceImage;
  if (!media || !mediaDimensions(media).width) return;
  els.analyzeSubject.disabled = true;
  setSmartFocusMessage("Reviewing faces and key imagery locally…", "working");
  try {
    const detector = await getFaceDetector();
    const result = detector.detect(media);
    if (analysisId !== subjectAnalysisId) return;
    let best = largestDetection(result.detections);
    let kind = "face";
    let label = "Primary face";
    if (!best) {
      setSmartFocusMessage("No face found. Looking for the main person or object…", "working");
      const fallback = await getObjectDetector();
      if (analysisId !== subjectAnalysisId) return;
      best = largestDetection(fallback.detect(media).detections);
      kind = best?.categories?.[0]?.categoryName === "person" ? "person" : "object";
      label = kind === "person" ? "Primary person" : `Primary ${best?.categories?.[0]?.categoryName || "object"}`;
    }
    if (best) {
      const source = mediaDimensions(media);
      detectedSubject = {
        x: best.boundingBox.originX / source.width,
        y: best.boundingBox.originY / source.height,
        width: best.boundingBox.width / source.width,
        height: best.boundingBox.height / source.height,
        confidence: best.categories?.[0]?.score || 0,
        kind,
        label,
      };
      SPECS.forEach((spec) => { spec.smartFocus = true; });
      applySubjectFocusToAll();
      const confidence = Math.round(detectedSubject.confidence * 100);
      setSmartFocusMessage(`${label} protected across all sizes (${confidence}% confidence).`, "ready");
    } else {
      detectedSubject = null;
      SPECS.forEach((spec) => { spec.smartFocus = false; });
      setSmartFocusMessage("No clear subject found. Use the focus controls to mark the key area.");
    }
  } catch (error) {
    console.error(error);
    detectedSubject = null;
    SPECS.forEach((spec) => { spec.smartFocus = false; });
    setSmartFocusMessage("AI focus is unavailable offline. Manual focus controls still work.");
  } finally {
    if (analysisId === subjectAnalysisId) {
      els.analyzeSubject.disabled = false;
      syncControls();
      renderCards();
    }
  }
}

function drawCroppedMedia(ctx, media, crop, x, y, width, height, mode = "contain") {
  const source = mediaDimensions(media);
  let sx = source.width * crop[0];
  let sy = source.height * crop[1];
  let sw = source.width * crop[2];
  let sh = source.height * crop[3];
  if (mode === "cover") {
    const targetRatio = width / height;
    const sourceRatio = sw / sh;
    if (sourceRatio > targetRatio) {
      const nextWidth = sh * targetRatio;
      sx += (sw - nextWidth) / 2;
      sw = nextWidth;
    } else {
      const nextHeight = sw / targetRatio;
      sy += (sh - nextHeight) / 2;
      sh = nextHeight;
    }
    ctx.drawImage(media, sx, sy, sw, sh, x, y, width, height);
    return;
  }
  const scale = Math.min(width / sw, height / sh);
  const drawWidth = sw * scale;
  const drawHeight = sh * scale;
  ctx.drawImage(media, sx, sy, sw, sh, x + (width - drawWidth) / 2, y + (height - drawHeight) / 2, drawWidth, drawHeight);
}

function autoCgmKey(spec) {
  const ratio = spec.width / spec.height;
  return Object.entries(BUILT_IN_CGMS).sort((a, b) => Math.abs(Math.log(ratio / a[1].ratio)) - Math.abs(Math.log(ratio / b[1].ratio)))[0][0];
}

function cgmKeyFor(spec) {
  return spec.cgmSource === "auto" ? autoCgmKey(spec) : spec.cgmSource;
}

function cgmAssetFor(spec) {
  const key = cgmKeyFor(spec);
  return key === "custom" ? cgmImage : builtInCgms[key];
}

function drawSmartArtwork(ctx, width, height, spec) {
  ctx.fillStyle = spec.background;
  ctx.fillRect(0, 0, width, height);
  if (!smartAssets) return false;

  const ratio = width / height;
  const { photo, textureBlack, textureWhite, logo, headline, tagline } = smartAssets;
  if (ratio >= 8) {
    if (spec.showLogo) drawImageContain(ctx, logo, width * .018, height * .14, width * .115, height * .72);
    if (spec.showHeadline) drawImageContain(ctx, headline, width * .15, height * .08, width * .43, height * .84);
    if (spec.showTagline) drawImageContain(ctx, tagline, width * .62, height * .23, width * .145, height * .54);
    if (spec.showPhoto) {
      ctx.drawImage(textureBlack, width * .782, 0, width * .008, height);
      ctx.drawImage(textureWhite, width * .798, 0, width * .008, height);
      drawImageCover(ctx, photo, width * .82, 0, width * .18, height, spec.focalX, spec.focalY);
    }
    return true;
  }

  if (ratio < .9) {
    if (spec.showPhoto) drawImageCover(ctx, photo, 0, 0, width, height * .49, spec.focalX, spec.focalY);
    ctx.fillStyle = spec.background;
    ctx.fillRect(0, height * .47, width, height * .53);
    if (spec.showLogo) drawImageContain(ctx, logo, width * .07, height * .035, width * .48, height * .12);
    if (spec.showHeadline) drawImageContain(ctx, headline, width * .06, height * .535, width * .88, height * .29);
    if (spec.showTagline) drawImageContain(ctx, tagline, width * .16, height * .865, width * .68, height * .085);
    return true;
  }

  if (spec.showPhoto) {
    ctx.drawImage(textureBlack, width * .492, 0, width * .027, height);
    ctx.drawImage(textureWhite, width * .548, 0, width * .027, height);
    drawImageCover(ctx, photo, width * .575, 0, width * .425, height, spec.focalX, spec.focalY);
  }
  if (spec.showLogo) drawImageContain(ctx, logo, width * .055, height * .075, width * .25, height * .14);
  if (spec.showHeadline) drawImageContain(ctx, headline, width * .035, height * .34, width * .425, height * .34);
  if (spec.showTagline) drawImageContain(ctx, tagline, width * .105, height * .805, width * .27, height * .12);
  return true;
}

function drawPrimaryArtwork(ctx, targetWidth, targetHeight, spec) {
  ctx.clearRect(0, 0, targetWidth, targetHeight);
  ctx.fillStyle = spec.background;
  ctx.fillRect(0, 0, targetWidth, targetHeight);

  const sw = sourceImage.naturalWidth;
  const sh = sourceImage.naturalHeight;
  if (!sw || !sh) return;

  if (spec.mode === "smart" && usingSuppliedMaster && drawSmartArtwork(ctx, targetWidth, targetHeight, spec)) return;

  if (spec.mode === "contain") {
    const scale = Math.min(targetWidth / sw, targetHeight / sh);
    const dw = sw * scale;
    const dh = sh * scale;
    const freeX = targetWidth - dw;
    const freeY = targetHeight - dh;
    const dx = freeX * (spec.focalX / 100);
    const dy = freeY * (spec.focalY / 100);
    ctx.drawImage(sourceImage, dx, dy, dw, dh);
    return;
  }

  const cropWidth = Math.min(sw, sh * (targetWidth / targetHeight));
  const cropHeight = Math.min(sh, sw * (targetHeight / targetWidth));
  const focalPixelX = sw * (spec.focalX / 100);
  const focalPixelY = sh * (spec.focalY / 100);
  const sx = clamp(focalPixelX - cropWidth / 2, 0, sw - cropWidth);
  const sy = clamp(focalPixelY - cropHeight / 2, 0, sh - cropHeight);
  ctx.drawImage(sourceImage, sx, sy, cropWidth, cropHeight, 0, 0, targetWidth, targetHeight);
}

function drawArtwork(ctx, targetWidth, targetHeight, spec) {
  const cgmKey = cgmKeyFor(spec);
  const cgmAsset = cgmAssetFor(spec);
  const hasCgm = Boolean(cgmAsset && spec.cgmEnabled);
  const cgmHeight = hasCgm ? Math.round(targetHeight * spec.cgmHeight / 100) : 0;
  const artworkHeight = targetHeight - cgmHeight;
  ctx.clearRect(0, 0, targetWidth, targetHeight);
  drawPrimaryArtwork(ctx, targetWidth, artworkHeight, spec);
  if (!hasCgm) return;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, artworkHeight, targetWidth, cgmHeight);
  if (cgmKey !== "custom") drawCroppedMedia(ctx, cgmAsset, BUILT_IN_CGMS[cgmKey].crop, 0, artworkHeight, targetWidth, cgmHeight, spec.cgmFit);
  else if (spec.cgmFit === "cover") drawImageCover(ctx, cgmAsset, 0, artworkHeight, targetWidth, cgmHeight, 50, 50);
  else drawImageContain(ctx, cgmAsset, 0, artworkHeight, targetWidth, cgmHeight);
}

function previewDimensions(spec, maxWidth, maxHeight) {
  const scale = Math.min(maxWidth / spec.width, maxHeight / spec.height);
  return {
    width: Math.max(1, Math.round(spec.width * scale)),
    height: Math.max(1, Math.round(spec.height * scale)),
  };
}

function renderMainPreview() {
  const spec = activeSpec();
  const bounds = els.previewStage.getBoundingClientRect();
  const dims = previewDimensions(spec, Math.max(180, bounds.width - 58), Math.max(180, bounds.height - 58));
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  els.mainPreview.width = Math.round(dims.width * dpr);
  els.mainPreview.height = Math.round(dims.height * dpr);
  els.mainPreview.style.width = `${dims.width}px`;
  els.mainPreview.style.height = `${dims.height}px`;
  els.canvasShell.style.width = `${dims.width}px`;
  els.canvasShell.style.height = `${dims.height}px`;
  const cgmActive = Boolean(cgmAssetFor(spec) && spec.cgmEnabled);
  els.safeFrame.style.top = `${spec.safeTop}%`;
  els.safeFrame.style.right = `${spec.safeRight}%`;
  els.safeFrame.style.bottom = `${spec.safeBottom + (cgmActive ? spec.cgmHeight : 0)}%`;
  els.safeFrame.style.left = `${spec.safeLeft}%`;
  els.cgmFrame.style.height = `${spec.cgmHeight}%`;
  els.cgmFrame.querySelector("span").textContent = `CGM ${spec.cgmHeight}%`;
  els.cgmFrame.classList.toggle("hidden", !cgmActive);
  const ctx = els.mainPreview.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  drawArtwork(ctx, dims.width, dims.height, spec);
}

function renderCardPreview(spec) {
  const canvas = document.querySelector(`[data-canvas="${spec.id}"]`);
  if (!canvas) return;
  const dims = previewDimensions(spec, 260, 100);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(dims.width * dpr);
  canvas.height = Math.round(dims.height * dpr);
  canvas.style.width = `${dims.width}px`;
  canvas.style.height = `${dims.height}px`;
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  drawArtwork(ctx, dims.width, dims.height, spec);
}

function queueRender() {
  if (renderQueued) return;
  renderQueued = true;
  requestAnimationFrame(() => {
    renderQueued = false;
    renderMainPreview();
    SPECS.forEach(renderCardPreview);
  });
}

function renderCards() {
  els.sizeGrid.innerHTML = SPECS.map((spec) => `
    <article class="size-card ${spec.id === activeSpecId ? "active" : ""} ${spec.selected ? "" : "inactive"}" data-spec="${spec.id}">
      <div class="card-preview"><canvas data-canvas="${spec.id}" aria-label="Preview for ${sizeLabel(spec)}"></canvas></div>
      <span class="crop-indicator">${spec.mode === "smart" ? "Smart" : spec.mode === "cover" ? "Crop" : "Fit"}</span>
      <div class="card-footer">
        <div>
          <strong>${sizeLabel(spec)} px</strong>
          <span>${spec.files} · ${spec.slots}s slot</span>
        </div>
        <input class="card-check" type="checkbox" ${spec.selected ? "checked" : ""} aria-label="Include ${sizeLabel(spec)} in export" />
      </div>
    </article>
  `).join("");
  updateSelectionCount();
  queueRender();
}

function syncControls() {
  const spec = activeSpec();
  applySubjectFocus(spec);
  const label = `${sizeLabel(spec)} px`;
  els.activeSizeLabel.textContent = label;
  els.previewDimensions.textContent = sizeLabel(spec);
  els.fitMode.value = spec.mode;
  els.backgroundColor.value = spec.background;
  els.backgroundValue.textContent = spec.background.toUpperCase();
  els.showPhoto.checked = spec.showPhoto;
  els.showLogo.checked = spec.showLogo;
  els.showHeadline.checked = spec.showHeadline;
  els.showTagline.checked = spec.showTagline;
  els.focalX.value = spec.focalX;
  els.focalY.value = spec.focalY;
  els.focalXValue.textContent = `${spec.focalX}%`;
  els.focalYValue.textContent = `${spec.focalY}%`;
  els.useSmartFocus.checked = Boolean(detectedSubject && spec.smartFocus);
  els.useSmartFocus.disabled = !detectedSubject;
  els.showCgm.checked = spec.cgmEnabled;
  els.showCgm.disabled = !cgmAssetFor(spec);
  els.cgmSource.value = spec.cgmSource;
  const matchedKey = cgmKeyFor(spec);
  const matched = BUILT_IN_CGMS[matchedKey];
  els.cgmMatchLabel.textContent = matchedKey === "custom" ? "Using your uploaded CGM." : `${spec.cgmSource === "auto" ? "Auto-selected" : "Selected"} ${matched.label} for ${sizeLabel(spec)}.`;
  els.cgmHeight.value = spec.cgmHeight;
  els.cgmHeightValue.textContent = `${spec.cgmHeight}%`;
  els.cgmFit.value = spec.cgmFit;
  els.cgmHeight.disabled = !cgmAssetFor(spec);
  els.cgmFit.disabled = !cgmAssetFor(spec);
  els.removeCgm.disabled = !cgmImage;
  els.safeTop.value = spec.safeTop;
  els.safeRight.value = spec.safeRight;
  els.safeBottom.value = spec.safeBottom;
  els.safeLeft.value = spec.safeLeft;
  els.backgroundGroup.style.opacity = spec.mode === "cover" ? ".45" : "1";
  els.elementToggles.classList.toggle("disabled", spec.mode !== "smart" || !usingSuppliedMaster);
}

function updateActiveSpec(id) {
  activeSpecId = id;
  document.querySelectorAll(".size-card").forEach((card) => card.classList.toggle("active", card.dataset.spec === id));
  syncControls();
  queueRender();
}

function updateSelectionCount() {
  const selected = SPECS.filter((spec) => spec.selected).length;
  els.selectedCount.textContent = selected;
  els.downloadZip.disabled = selected === 0;
}

function setStatus(message, state = "") {
  els.exportStatus.textContent = message;
  els.exportStatus.className = `export-status ${state}`.trim();
}

function loadSource(src, name = DEFAULT_NAME, suppliedMaster = false) {
  const next = new Image();
  next.onload = () => {
    sourceImage = next;
    usingSuppliedMaster = suppliedMaster;
    detectedSubject = null;
    SPECS.forEach((spec) => { spec.smartFocus = true; });
    els.fitMode.querySelector('[value="smart"]').disabled = !suppliedMaster;
    els.sourceThumb.src = src;
    els.sourceName.textContent = name;
    els.sourceDimensions.textContent = `${next.naturalWidth.toLocaleString()} × ${next.naturalHeight.toLocaleString()} px`;
    setStatus("Master artwork loaded.", "success");
    syncControls();
    queueRender();
    if (!suppliedMaster || smartAssets) analyseKeyImagery();
  };
  next.onerror = () => setStatus("That artwork could not be opened. Try a PNG, JPEG or WebP file.", "error");
  next.src = src;
}

function handleUpload(file) {
  if (!file || !file.type.startsWith("image/")) {
    setStatus("Please choose a PNG, JPEG or WebP image.", "error");
    return;
  }
  const url = URL.createObjectURL(file);
  if (sourceObjectUrl) URL.revokeObjectURL(sourceObjectUrl);
  sourceObjectUrl = url;
  SPECS.forEach((spec) => { if (spec.mode === "smart") spec.mode = "cover"; });
  loadSource(url, file.name, false);
}

function handleCgmUpload(file) {
  if (!file || !file.type.startsWith("image/")) {
    setStatus("Please choose a PNG, JPEG, WebP or SVG CGM file.", "error");
    return;
  }
  const url = URL.createObjectURL(file);
  const next = new Image();
  next.onload = () => {
    if (cgmObjectUrl) URL.revokeObjectURL(cgmObjectUrl);
    cgmObjectUrl = url;
    cgmImage = next;
    els.cgmUploadLabel.textContent = file.name;
    els.cgmSource.querySelector('[value="custom"]').disabled = false;
    SPECS.forEach((spec) => {
      spec.cgmEnabled = true;
      spec.cgmSource = "custom";
    });
    syncControls();
    queueRender();
    setStatus("CGM loaded and applied to every size.", "success");
  };
  next.onerror = () => {
    URL.revokeObjectURL(url);
    setStatus("That CGM could not be opened.", "error");
  };
  next.src = url;
}

function canvasToBlob(canvas, type, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("Could not generate image")), type, quality);
  });
}

async function renderOutput(spec, format, quality) {
  const canvas = document.createElement("canvas");
  canvas.width = spec.width;
  canvas.height = spec.height;
  const ctx = canvas.getContext("2d", { alpha: format === "png" });
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  drawArtwork(ctx, spec.width, spec.height, spec);
  const mime = format === "png" ? "image/png" : "image/jpeg";
  return canvasToBlob(canvas, mime, quality / 100);
}

const crcTable = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = (c & 1) ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(bytes) {
  let crc = 0xffffffff;
  for (const byte of bytes) crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function dosDateTime(date = new Date()) {
  const year = Math.max(1980, date.getFullYear());
  const time = (date.getHours() << 11) | (date.getMinutes() << 5) | Math.floor(date.getSeconds() / 2);
  const day = ((year - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate();
  return { time, day };
}

function write16(view, offset, value) { view.setUint16(offset, value, true); }
function write32(view, offset, value) { view.setUint32(offset, value >>> 0, true); }

async function createZip(files) {
  const encoder = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let offset = 0;
  const stamp = dosDateTime();

  for (const file of files) {
    const name = encoder.encode(file.name);
    const data = new Uint8Array(await file.blob.arrayBuffer());
    const checksum = crc32(data);
    const local = new Uint8Array(30 + name.length);
    const localView = new DataView(local.buffer);
    write32(localView, 0, 0x04034b50);
    write16(localView, 4, 20);
    write16(localView, 6, 0);
    write16(localView, 8, 0);
    write16(localView, 10, stamp.time);
    write16(localView, 12, stamp.day);
    write32(localView, 14, checksum);
    write32(localView, 18, data.length);
    write32(localView, 22, data.length);
    write16(localView, 26, name.length);
    write16(localView, 28, 0);
    local.set(name, 30);
    localParts.push(local, data);

    const central = new Uint8Array(46 + name.length);
    const centralView = new DataView(central.buffer);
    write32(centralView, 0, 0x02014b50);
    write16(centralView, 4, 20);
    write16(centralView, 6, 20);
    write16(centralView, 8, 0);
    write16(centralView, 10, 0);
    write16(centralView, 12, stamp.time);
    write16(centralView, 14, stamp.day);
    write32(centralView, 16, checksum);
    write32(centralView, 20, data.length);
    write32(centralView, 24, data.length);
    write16(centralView, 28, name.length);
    write16(centralView, 30, 0);
    write16(centralView, 32, 0);
    write16(centralView, 34, 0);
    write16(centralView, 36, 0);
    write32(centralView, 38, 0);
    write32(centralView, 42, offset);
    central.set(name, 46);
    centralParts.push(central);
    offset += local.length + data.length;
  }

  const centralOffset = offset;
  const centralSize = centralParts.reduce((sum, part) => sum + part.length, 0);
  const end = new Uint8Array(22);
  const endView = new DataView(end.buffer);
  write32(endView, 0, 0x06054b50);
  write16(endView, 4, 0);
  write16(endView, 6, 0);
  write16(endView, 8, files.length);
  write16(endView, 10, files.length);
  write32(endView, 12, centralSize);
  write32(endView, 16, centralOffset);
  write16(endView, 20, 0);
  return new Blob([...localParts, ...centralParts, end], { type: "application/zip" });
}

async function downloadSelected() {
  const selected = SPECS.filter((spec) => spec.selected);
  if (!selected.length) return;
  const format = els.outputFormat.value;
  const quality = Number(els.quality.value);
  els.downloadZip.disabled = true;
  setStatus(`Preparing 0 of ${selected.length} files…`);
  try {
    const files = [];
    for (let index = 0; index < selected.length; index++) {
      const spec = selected[index];
      setStatus(`Preparing ${index + 1} of ${selected.length}: ${sizeLabel(spec)}…`);
      await new Promise((resolve) => requestAnimationFrame(resolve));
      const blob = await renderOutput(spec, format, quality);
      files.push({ name: `pointsbet_shaq_${spec.width}x${spec.height}.${format === "jpeg" ? "jpg" : "png"}`, blob });
    }
    setStatus("Packaging ZIP…");
    const zip = await createZip(files);
    const url = URL.createObjectURL(zip);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `pointsbet_shaq_creatives_${files.length}_sizes.zip`;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    setStatus(`${files.length} production files downloaded.`, "success");
  } catch (error) {
    console.error(error);
    setStatus("Export failed. Try fewer sizes or use JPEG output.", "error");
  } finally {
    els.downloadZip.disabled = SPECS.every((spec) => !spec.selected);
  }
}

els.sizeGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".size-card");
  if (!card) return;
  const spec = SPECS.find((item) => item.id === card.dataset.spec);
  if (event.target.matches(".card-check")) {
    spec.selected = event.target.checked;
    card.classList.toggle("inactive", !spec.selected);
    updateSelectionCount();
    return;
  }
  updateActiveSpec(spec.id);
});

els.fitMode.addEventListener("change", () => {
  activeSpec().mode = els.fitMode.value;
  syncControls();
  renderCards();
});

for (const [control, key] of [[els.showPhoto, "showPhoto"], [els.showLogo, "showLogo"], [els.showHeadline, "showHeadline"], [els.showTagline, "showTagline"]]) {
  control.addEventListener("change", () => {
    activeSpec()[key] = control.checked;
    queueRender();
  });
}

els.backgroundColor.addEventListener("input", () => {
  activeSpec().background = els.backgroundColor.value;
  els.backgroundValue.textContent = els.backgroundColor.value.toUpperCase();
  queueRender();
});

for (const [slider, output, key] of [[els.focalX, els.focalXValue, "focalX"], [els.focalY, els.focalYValue, "focalY"]]) {
  slider.addEventListener("input", () => {
    activeSpec().smartFocus = false;
    activeSpec()[key] = Number(slider.value);
    output.textContent = `${slider.value}%`;
    els.useSmartFocus.checked = false;
    setSmartFocusMessage("Manual focus override applied to this size.");
    queueRender();
  });
}

els.useSmartFocus.addEventListener("change", () => {
  activeSpec().smartFocus = els.useSmartFocus.checked;
  if (activeSpec().smartFocus) {
    applySubjectFocus(activeSpec());
    setSmartFocusMessage(`${detectedSubject.label} protected on this size.`, "ready");
  } else {
    setSmartFocusMessage("Manual focus enabled for this size.");
  }
  syncControls();
  queueRender();
});
els.analyzeSubject.addEventListener("click", analyseKeyImagery);

els.applyAll.addEventListener("click", () => {
  const current = activeSpec();
  SPECS.forEach((spec) => {
    spec.mode = current.mode;
    spec.focalX = current.focalX;
    spec.focalY = current.focalY;
    spec.smartFocus = current.smartFocus;
    spec.background = current.background;
    spec.showPhoto = current.showPhoto;
    spec.showLogo = current.showLogo;
    spec.showHeadline = current.showHeadline;
    spec.showTagline = current.showTagline;
    spec.cgmEnabled = current.cgmEnabled;
    spec.cgmHeight = current.cgmHeight;
    spec.cgmFit = current.cgmFit;
    spec.cgmSource = current.cgmSource;
    spec.safeTop = current.safeTop;
    spec.safeRight = current.safeRight;
    spec.safeBottom = current.safeBottom;
    spec.safeLeft = current.safeLeft;
  });
  renderCards();
  setStatus("Layout settings applied to all sizes.", "success");
});

els.resetCrop.addEventListener("click", () => {
  Object.assign(activeSpec(), { mode: usingSuppliedMaster ? "smart" : "cover", focalX: 50, focalY: 50, smartFocus: Boolean(detectedSubject), background: "#f31343", showPhoto: true, showLogo: true, showHeadline: true, showTagline: true, cgmEnabled: Boolean(Object.keys(builtInCgms).length || cgmImage), cgmHeight: 20, cgmFit: "contain", cgmSource: "auto", safeTop: 6, safeRight: 6, safeBottom: 6, safeLeft: 6 });
  syncControls();
  renderCards();
});

els.selectAll.addEventListener("click", () => {
  SPECS.forEach((spec) => { spec.selected = true; });
  renderCards();
});

els.selectNone.addEventListener("click", () => {
  SPECS.forEach((spec) => { spec.selected = false; });
  renderCards();
});

els.safeAreaToggle.addEventListener("change", () => els.safeFrame.classList.toggle("hidden", !els.safeAreaToggle.checked));
els.cgmUpload.addEventListener("change", () => handleCgmUpload(els.cgmUpload.files[0]));
els.cgmSource.addEventListener("change", () => {
  activeSpec().cgmSource = els.cgmSource.value;
  activeSpec().cgmEnabled = true;
  syncControls();
  queueRender();
});
els.showCgm.addEventListener("change", () => {
  activeSpec().cgmEnabled = els.showCgm.checked;
  syncControls();
  queueRender();
});
els.cgmHeight.addEventListener("input", () => {
  activeSpec().cgmHeight = Number(els.cgmHeight.value);
  els.cgmHeightValue.textContent = `${els.cgmHeight.value}%`;
  queueRender();
});
els.cgmFit.addEventListener("change", () => {
  activeSpec().cgmFit = els.cgmFit.value;
  queueRender();
});
els.removeCgm.addEventListener("click", () => {
  if (cgmObjectUrl) URL.revokeObjectURL(cgmObjectUrl);
  cgmObjectUrl = null;
  cgmImage = null;
  els.cgmUpload.value = "";
  els.cgmUploadLabel.textContent = "Drop in CGM artwork";
  els.cgmSource.querySelector('[value="custom"]').disabled = true;
  SPECS.forEach((spec) => {
    if (spec.cgmSource === "custom") spec.cgmSource = "auto";
    spec.cgmEnabled = true;
  });
  syncControls();
  queueRender();
  setStatus("CGM artwork removed.", "success");
});
for (const [control, key] of [[els.safeTop, "safeTop"], [els.safeRight, "safeRight"], [els.safeBottom, "safeBottom"], [els.safeLeft, "safeLeft"]]) {
  control.addEventListener("input", () => {
    const value = clamp(Number(control.value) || 0, 0, 30);
    activeSpec()[key] = value;
    queueRender();
  });
}
els.quality.addEventListener("input", () => { els.qualityValue.textContent = `${els.quality.value}%`; });
els.outputFormat.addEventListener("change", () => {
  els.quality.disabled = els.outputFormat.value === "png";
  document.querySelector(".quality-control").style.opacity = els.outputFormat.value === "png" ? ".45" : "1";
});
els.downloadZip.addEventListener("click", downloadSelected);
els.upload.addEventListener("change", () => handleUpload(els.upload.files[0]));
els.resetSource.addEventListener("click", () => {
  if (sourceObjectUrl) URL.revokeObjectURL(sourceObjectUrl);
  sourceObjectUrl = null;
  els.upload.value = "";
  SPECS.forEach((spec) => { spec.mode = "smart"; });
  loadSource(DEFAULT_SOURCE, DEFAULT_NAME, true);
});

for (const eventName of ["dragenter", "dragover"]) {
  els.uploadZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    els.uploadZone.classList.add("dragging");
  });
}
for (const eventName of ["dragleave", "drop"]) {
  els.uploadZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    els.uploadZone.classList.remove("dragging");
  });
}
els.uploadZone.addEventListener("drop", (event) => handleUpload(event.dataTransfer.files[0]));

for (const eventName of ["dragenter", "dragover"]) {
  els.cgmUploadZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    els.cgmUploadZone.classList.add("dragging");
  });
}
for (const eventName of ["dragleave", "drop"]) {
  els.cgmUploadZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    els.cgmUploadZone.classList.remove("dragging");
  });
}
els.cgmUploadZone.addEventListener("drop", (event) => handleCgmUpload(event.dataTransfer.files[0]));

async function loadSmartAssets() {
  try {
    const manifest = await fetch('./assets/layers/manifest.json').then((response) => response.json());
    const pairs = await Promise.all(Object.entries(manifest.elements).map(([key, element]) => new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve([key, image]);
      image.onerror = reject;
      image.src = element.file;
    })));
    smartAssets = Object.fromEntries(pairs);
    if (usingSuppliedMaster) analyseKeyImagery();
    queueRender();
  } catch (error) {
    console.error(error);
    SPECS.forEach((spec) => { if (spec.mode === 'smart') spec.mode = 'cover'; });
    els.fitMode.querySelector('[value="smart"]').disabled = true;
    setStatus('PSD elements could not be loaded. Flattened crop mode is still available.', 'error');
    renderCards();
    syncControls();
  }
}

async function loadBuiltInCgms() {
  try {
    const pairs = await Promise.all(Object.entries(BUILT_IN_CGMS).map(([key, item]) => new Promise((resolve, reject) => {
      const video = document.createElement("video");
      video.muted = true;
      video.playsInline = true;
      video.preload = "auto";
      video.onloadedmetadata = () => { video.currentTime = Math.min(4, video.duration / 2); };
      video.onseeked = () => resolve([key, video]);
      video.onerror = reject;
      video.src = item.file;
      video.load();
    })));
    builtInCgms = Object.fromEntries(pairs);
    SPECS.forEach((spec) => { spec.cgmEnabled = true; });
    syncControls();
    queueRender();
    setStatus("Built-in CGM library loaded and auto-matched.", "success");
  } catch (error) {
    console.error(error);
    els.cgmMatchLabel.textContent = "Built-in CGMs could not be loaded. Custom upload is still available.";
  }
}

new ResizeObserver(queueRender).observe(els.previewStage);
renderCards();
syncControls();
loadSource(DEFAULT_SOURCE, DEFAULT_NAME, true);
loadSmartAssets();
loadBuiltInCgms();
