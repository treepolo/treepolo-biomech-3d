/* ==================== 更新日誌 / Bilingual Changelog ==================== */
const CL_CATS = [
  { id: 'all',  zh: '全部',       en: 'All' },
  { id: 'feat', zh: '全新功能',   en: 'New Feature' },
  { id: 'fix',  zh: '除錯修復',   en: 'Bug Fix' },
  { id: 'imp',  zh: '演算法優化', en: 'Improvement' },
  { id: 'data', zh: '資料與命名', en: 'Data & Naming' }
];

const CL_CAT_MAP = Object.fromEntries(CL_CATS.map(c => [c.id, c]));

const CHANGELOG = [
  {
    ver: 'v2.12.2',
    time: '2026-12-17 15:21:00',
    cat: 'fix',
    zhTitle: '修復手機 GPU 因 sampler2D 預設 lowp 精度導致深度剝離重複疊加變實心的問題',
    enTitle: 'Fix Mobile GPU Over-Peeling Caused by Default lowp sampler2D Precision in OIT Shaders',
    zhDesc: '於 OIT 深度比較與合成著色器中明確宣告 uniform highp sampler2D，解決手機 Adreno／Mali GPU 依 GLSL ES 1.00 預設 lowp 取樣深度與 HalfFloat 緩衝導致前層肌肉被重複剝離 5–6 次、原本 40%–70% 半透明組織看似不透明的問題。',
    enDesc: 'Explicitly declared uniform highp sampler2D on all OIT depth and HalfFloat accumulation samplers, preventing mobile Adreno/Mali GPUs from quantizing depth comparisons to lowp and re-peeling the frontmost muscle layer 5–6 times.'
  },
  {
    ver: 'v2.12.1',
    time: '2026-12-17 15:12:00',
    cat: 'fix',
    zhTitle: '修復行動網路偶發遺失 three.min.js 導致 98% 出現「THREE is not defined」失敗的問題',
    enTitle: 'Auto-Retry Three.js Script Load on Flaky Connections to Prevent 98% "THREE is not defined" Boot Failure',
    zhDesc: '於 boot() 最前端加入 ensureThreeLoaded() 自動重試載入機制（最多 3 次並附帶重試參數），確保即使 three.min.js 在初次頁面載入時因行動網路中斷未載入，也能在 1% 階段自動補抓或透過「重新載入」按鈕恢復，不再浪費載入進度並於 98% 崩潰。',
    enDesc: 'Added ensureThreeLoaded() with up to 3 automatic retries at the start of boot() so transient mobile network failures fetching three.min.js recover immediately instead of failing at 98% with "THREE is not defined".'
  },
  {
    ver: 'v2.12.0',
    time: '2026-12-17 15:00:00',
    cat: 'feat',
    zhTitle: '升級混合式無關順序透明渲染（4 層深度剝離 ＋ WBOIT 尾層），徹底解決半透明前後遮蔽與透視失真',
    enTitle: 'Upgrade to Hybrid OIT (4-Layer Depth Peeling + WBOIT Tail) for True Order-Independent Transparency',
    zhDesc: '導入 WebGL2 混合式 OIT 管線：嚴格限制僅 100% 肌肉寫入不透明深度，前 4 層半透明組織與骨骼由遠而近精準深度剝離並物理疊加，第 5 層以後由 WBOIT 尾層無上限接手補齊；修正 DQS 變形網格共用原點導致無距離排序、98%–99.9% 肌肉誤寫深度吃掉後方模型、骨骼前後雙層疊影與網格深度干擾等問題。',
    enDesc: 'Implemented a hybrid WebGL2 OIT pipeline combining strict 100% opaque depth separation, 4-layer Front-to-Back exact Depth Peeling, and an unbounded WBOIT tail pass while preserving the original lighting and material appearance. Fixes zero depth sorting among DQS meshes, false Z-buffer occlusion by 98–99.9% muscles, FrontSide bone rendering, and grid depthWrite interference.'
  },
  {
    ver: 'v2.11.0',
    time: '2026-12-17 14:10:00',
    cat: 'feat',
    zhTitle: '固定骨骼/肌肉基準不透明度，並依著色指標與群組/組織選取動態連動肌肉透明度',
    enTitle: 'Fixed Base Opacities & Color-Linked / Selection-Focus Dynamic Muscle Opacity',
    zhDesc: '移除骨骼與肌肉不透明度手動滑桿，改為固定骨骼 20%、肌肉基準 40%。肌肉不透明度改與目前著色依據雙向對稱連動：中點（如單球伸長率中點、速度或加速度 0）為 40%，往正負兩端極值平滑提高至 100%。未選取特定肌肉但選定群組（部位或功能）時，所選群組肌肉不透明度為 80%、其餘 10%；選取特定肌肉時，其餘所有肌肉不透明度降至 10%。',
    enDesc: 'Removed the manual bone and muscle opacity sliders, locking bone opacity to 20% and base muscle opacity to 40%. Muscle opacity now dynamically maps symmetrically to the active coloring metric (40% at midpoint, ramping smoothly to 100% toward both positive and negative extremes). Selecting a region/function group without a selected muscle sets in-group muscles to 80% and others to 10%; selecting a muscle drops all other muscles to 10%.'
  },
  {
    ver: 'v2.10.5',
    time: '2026-12-16 23:55:00',
    cat: 'imp',
    zhTitle: '精簡全介面冗餘副標、操作提示與技術說明文字',
    enTitle: 'Declutter UI by Removing Unnecessary Secondary Labels, Hints & Boilerplate Descriptions',
    zhDesc: '依「以版面配置取代多餘說明」原則清理全介面冗餘文字：移除標題副標、內建範例重複狀態列、側別與圖表操作說明、未選組織時的空白起止點框與預設引導、每條肌肉重複出現的網格／DQS 技術介紹、地面反作用力說明文字、驗證頁冗長方法論段落與更新日誌副標／提示，讓排版與數值直接說話。',
    enDesc: 'Streamlined the entire UI by removing unnecessary secondary labels and descriptions: removed the header subtitle, redundant built-in pitch banner, side/chart usage hints, empty tissue-info placeholder and boilerplate mesh notes, GRF footnote, verbose verification essays, and changelog modal subtitle/hint.'
  },
  {
    ver: 'v2.10.4',
    time: '2026-12-16 01:40:00',
    cat: 'fix',
    zhTitle: '縫匠肌中下大腿至股骨內側後髁／鵝足 3D 解剖走向修正',
    enTitle: 'Refine Bilateral Sartorius 3D Medial-Posterior Knee Sweep & Pes Anserinus Setback',
    zhDesc: '強化 fixSartoriusMesh 的雙側 3D 網格路徑修正：保留大腿上段（膝上 28 cm 以上至 ASIS）原本正面斜向走向，從中下大腿起即平滑向內後側過渡，於股骨內側髁後移 −3.5 cm 確實繞至內髁後方（讓內髁清楚位於肌束前方），同時將脛骨端鵝足止點往後收回至脛骨粗隆後方之脛骨內側面。',
    enDesc: 'Refined fixSartoriusMesh for bilateral sartorius 3D geometry: kept the upper-thigh origin-to-anterior course from the ASIS intact, introduced a smooth medial-posterior sweep starting from the mid-lower thigh down to −3.5 cm behind the medial femoral epicondyle, and pulled the distal pes anserinus attachment back behind the tibial tuberosity onto the anteromedial proximal tibial cortex.'
  },
  {
    ver: 'v2.10.3',
    time: '2026-12-16 01:10:00',
    cat: 'fix',
    zhTitle: '完整還原 v2.10.0 原版 3D 光影渲染＋修復進度條拖曳誤選文字與黃框問題',
    enTitle: 'Restore Exact v2.10.0 3D Lighting/Materials & Fix Scrubber Drag Text Selection / Spurious Dropzone Outline',
    zhDesc: '1. 將 js/scene.js 一字不差完整還原回 v2.10.0（325ad25）原本的光源比例、材質與色彩設定（同時保留 v2.10.1 的股四頭肌／縫匠肌力學與網格修正）；2. 修復拖曳進度條時會誤觸文字選取、進而被瀏覽器當成 HTML5 拖曳導致左上角 CSV 匯入列亮起黃色虛線框並中斷拖曳的問題（controls／進度條補上 user-select: none、pointerdown preventDefault()，且 document dragenter/dragover 僅在拖曳檔案時才亮框）。',
    enDesc: '1. Reverted js/scene.js verbatim to v2.10.0 (325ad25) lighting, material, and tendon color settings while preserving the v2.10.1 quadriceps/sartorius biomechanics and mesh refinements; 2. Fixed timeline scrubber dragging accidentally selecting nearby text and triggering HTML5 text-drag/dropzone outlines (added user-select: none, pointerdown preventDefault(), dragstart prevention, and gated .drag-over strictly to actual file drags).'
  },
  {
    ver: 'v2.10.2',
    time: '2026-12-16 00:55:00',
    cat: 'fix',
    zhTitle: '修正 v2.10.1 畫面過暗發黑：移除無 Gamma 校正的 ACES 色調壓縮並校準三點自然補光',
    enTitle: 'Fix Overly Dark 3D Shading from v2.10.1: Remove Uncompensated ACES Shadow Crush & Rebalance Atlas Lighting',
    zhDesc: '修正 v2.10.1 因在線性色彩管線直接開啟 ACESFilmicToneMapping（暗部呈二次曲線壓黑）且主環境光偏低所導致的模型發黑、陰影死沉問題：改回無暗部壓黑之標準線性渲染，重新校準三點醫學圖譜光源（HemisphereLight 0.62 + 主光 0.46 + 補光 0.28），將選取肌肉自發光設為 0.14、肌腱提亮為明亮冷珍珠灰 #d4dae3，兼顧柔和清晰的骨骼立體明暗、不爆白也不死黑，並忠實呈現色階原色。',
    enDesc: 'Fixed the overly dark/charcoal 3D shading introduced in v2.10.1 caused by enabling ACESFilmicToneMapping without sRGB gamma encoding alongside dim fill lighting. Restored uncrushed linear tone rendering with a calibrated 3-point medical-atlas light rig (HemisphereLight 0.62, key light 0.46, cool rim fill 0.28), set selected-tissue emissive to 0.14, and brightened tendon contrast to clean pearl-silver (#d4dae3)—preserving crisp bone modeling without clipping to white or crushing shadows into charcoal.'
  },
  {
    ver: 'v2.10.1',
    time: '2026-12-15 02:39:00',
    cat: 'fix',
    zhTitle: '股四頭肌滑車力臂與縫匠肌膝部路徑修正、消除 3D 過度曝光與肌腱融合看不見問題',
    enTitle: 'Fix Quadriceps Trochlear Pulley Moment Arm, Sartorius Knee Path & 3D Overexposure / Emissive Blowout',
    zhDesc: '修正三項力學計算與 3D 渲染問題：1. 修正股四頭肌（股直肌、股外／內／中間肌）膝伸力臂與髕骨滑移機構：改用連續矢狀面膝屈角 kneeSagRad 消除近伸直跳變、生物力學層維持 1:1 不可伸長髕韌帶滑移並補上股骨前滑車強制前側繞行（wrapCylLenHem）與髕骨上緣止點，使四條股四頭肌膝伸力臂回到實測約 4.5–4.8 cm（修復左股直肌於 f=330 前腳伸膝時被誤算成離心拉長之問題，正確回復向心縮短）；2. 為左右縫匠肌與股薄肌加上股骨內側後上髁繞行點並支援多段 MTU 就近圓柱繞行，確保近伸直時穩定保持屈膝力臂不翻面，同時於 DQS 載入後微調縫匠肌 3D 網格於股骨內側後上髁與脛骨鵝足區之解剖路徑；3. 3D 渲染啟用 ACES Filmic 色調映射並下調三點光強度與選取肌肉自發光（0.45 → 0.12），改採冷珍珠灰肌腱分色以清晰區隔溫暖象牙白骨骼，徹底解決骨頭死白過曝與選取肌肉橘色爆成螢光黃白的問題。',
    enDesc: 'Fixed three biomechanical and rendering issues: (1) Corrected the quadriceps (RF/VL/VM/VI) knee extensor mechanism using a continuous sagittal knee angle kneeSagRad, 1:1 inextensible patellar tracking in buildBioPose, anterior trochlear groove hemisphere wrapping (wrapCylLenHem), and superior patellar pole insertions—restoring physiological 4.5–4.8 cm knee extensor moment arms and reversing left rectus femoris from false eccentric lengthening to concentric shortening during lead knee extension; (2) Added posterior medial femoral epicondyle via points (with closest-segment MTU wrapping) for bilateral sartorius and gracilis so knee flexor moment arms stay negative through full extension, plus anatomical 3D mesh refinement of the sartorius knee curve and pes anserinus insertion; (3) Enabled ACESFilmicToneMapping, calibrated 3-point lighting, reduced selected-muscle emissive from 0.45 to 0.12, and tinted tendon segments cool pearl-silver so bones retain crisp 3D shading, orange/amber highlights stay true to the colorbar, and distal tendons stand out cleanly against bone.'
  },
  {
    ver: 'v2.10.0',
    time: '2026-12-14 23:50:00',
    cat: 'fix',
    zhTitle: '全身力學與關節方向全面除錯：髕骨反轉、C¹繞行跳變、剛體定長骨與介面重載同步',
    enTitle: 'Full-Body Biomechanics Audit Fix: Patella Sign, C¹ Wrapping, Rigid-Bone MTU, Supinator & UI Sync',
    zhDesc: '完成全身 39 節骨骼與 421 條軟組織交叉驗證並修復 7 項問題：1. 修正髕骨旋轉正負號寫反（flexSign），解決雙側全部 8 條股四頭肌屈膝反縮短、伸膝反拉長與 3D 髕骨上飄問題；2. 關節圓柱繞行改採 C¹ 連續最短障礙測地線，消除 17 條大肌的單幀階躍跳變（最高 2.75 cm/幀）與 4 條髖深層外旋肌 2π 纏繞暴走（最高 +23.3 cm）；3. 生物力學長度改以剛體定長骨骼（buildBioPose）計算，消除動捕逐幀 10%～45% 假骨長伸縮雜訊；4. 旋後肌改採橈骨頸螺旋繞行力臂（corr = +1.00）；5. 依 Z-Anatomy 原生網格修正頭夾肌、鎖骨下肌、前鋸肌、閉孔內肌、迴旋肌、腰棘間肌等 10 條起止點（資產版本升至 z-anat-20261214-v2）；6. 啟動 bind() 強制同步所有下拉/勾選控制項避免重載脫鉤；7. 預設部位改為「全部部位」並修正髖內收／軀幹／手指伸分類正則，選「膝伸」即可見全部 4 條股四頭肌。',
    enDesc: 'Completed a full-body audit of all 39 bone segments and 421 tissues and fixed 7 root causes: (1) Flipped the inverted patella flexSign so all 8 quadriceps shorten normally during knee extension and the patella tracks the trochlea cleanly; (2) Replaced wrapCylLen with a C¹-continuous shortest obstacle-cylinder geodesic, eliminating single-frame cliff jumps (up to 2.75 cm/frame) and 2π unwrapping runaways (+23.3 cm on deep hip rotators); (3) Computed MTU lengths on rigid constant-length bones (buildBioPose) to remove 10–45% frame-by-frame bone scaling artifacts; (4) Added radial-neck helical wrapping for the supinator; (5) Updated 10 broken attachment endpoints in assets/manifest.json from Z-Anatomy mesh geometry (bumping assetVer to z-anat-20261214-v2); (6) Synced all form controls in bind() to prevent reload desync; (7) Changed default region to "All" and tightened FUNC_RULES regexes so knee extension shows all 4 quadriceps without hand/foot cross-contamination.'
  },
  {
    ver: 'v2.9.10',
    time: '2026-12-14 18:18:00',
    cat: 'fix',
    zhTitle: '修正伸長率色階上下界［最短, 最長］與加速度依離心／收縮方向分色',
    enTitle: 'Fix Per-Tissue Strain [sMin, sMax] Range & Phase-Signed Eccentric/Concentric Acceleration Coloring',
    zhDesc: '修正 v2.9.9 兩項著色判讀錯誤：1. 伸長率 ΔL% 改為直接以該軟組織於本球實測的 [最短 sMin, 最長 sMax] 完整對應最青藍 (−1.0) 到最紅 (+1.0)，解決全程大於或小於中立長度的肌肉（如背闊肌 +20.3%~+92.5%）圖例誤印假 −0.0% 且不到極色的問題；2. 加速度 d²L/dt² 改為依當下收縮/拉長方向（v 符號）分色——離心拉長期間 (v > 0) 的加速量值 |a| 對應紅系並以該組織離心最大 |a| 校正，向心縮短期間 (v < 0) 的加速量值 |a| 對應青藍系並以收縮最大 |a| 校正，消除煞車減速造成的正負反轉錯覺。',
    enDesc: 'Fixed two color-mapping issues from v2.9.9: (1) Strain (ΔL%) now maps each tissue\'s actual measured pitch range [sMin, sMax] directly to cyan (−1.0) through red (+1.0), eliminating fake "−0.0%" / "+0.0%" legend labels and missing color range on the 53 one-sided muscles (e.g., latissimus dorsi +20.3% to +92.5%); (2) Acceleration coloring now splits by velocity sign: eccentric lengthening magnitude |a| (v > 0) scales in red by eccentric peak |a|, while concentric shortening magnitude |a| (v < 0) scales in cyan by concentric peak |a|, eliminating braking sign inversion.'
  },
  {
    ver: 'v2.9.9',
    time: '2026-12-08 02:05:44',
    cat: 'feat',
    zhTitle: '軟組織著色改為各組織獨立動態極值比例尺（伸長率／速度／加速度）',
    enTitle: 'Per-Tissue Asymmetric Dynamic Color Normalization (Strain, Velocity & Acceleration)',
    zhDesc: '每條肌肉與韌帶在伸長率 ΔL%、變化速度 dL/dt、加速度 d²L/dt² 三種著色模式下，皆改以「該軟組織自身於此投球動作算出的實測極值」各自校正色階：最大正值（最長／最快離心拉長／最大正加速度）精準對應最紅（+1.0），最大負值（最短／最快向心縮短／最大負加速度）精準對應最青藍（-1.0），不再受固定下限或正負單側較大值拖淡。極值於換球與切換平滑度時隨 computeBio() 一次算完快取（含 MTU 原始長度快取 P._raw，切換平滑度免重算 3D 幾何），逐幀著色維持 O(1) 查表零負擔；圖例兩端亦即時顯示所選組織的正負極值。',
    enDesc: 'Each muscle and ligament now calibrates its own strain (ΔL%), velocity (dL/dt), and acceleration (d²L/dt²) color scale independently per pitch—mapping its own maximum positive excursion to deep red (+1.0) and maximum negative excursion to cyan (-1.0) with no hardcoded floors or symmetric peak dilution. Extrema are computed once per pitch or smoothing change in computeBio() (with raw MTU path length caching in P._raw so smoothing toggles skip 3D wrapping), keeping per-frame 3D coloring strictly O(1); the color legend dynamically displays the selected tissue endpoints.'
  },
  {
    ver: 'v2.9.8',
    time: '2026-12-08 01:33:09',
    cat: 'imp',
    zhTitle: '頂部顯示目前版本徽章＋自動偵測新版提示一鍵更新（免重抓 3D 資產）',
    enTitle: 'Header Version Badge & Automatic No-Store Update Prompt (Preserves Local 3D Cache)',
    zhDesc: '在右上角「更新日誌」按鈕加上目前實際載入的版本徽章（v2.9.8），一眼辨識瀏覽器是否吃到舊快取；開頁與切回分頁時以 cache: "no-store" 非阻塞檢查 version.json，若偵測到目前分頁為舊版快取立即於上方提示「立即更新」，一鍵重載最新 HTML/JS 且完全沿用本機已快取的 3D 模型與球資料。',
    enDesc: 'Added a live version badge (v2.9.8) on the top-right Changelog button so stale browser caches are immediately visible, and implemented non-blocking version.json checks (cache: "no-store") on boot and tab focus that prompt for a 1-click HTML/JS refresh while preserving all locally cached 3D meshes and motion assets.'
  },
  {
    ver: 'v2.9.7',
    time: '2026-12-08 00:01:41',
    cat: 'imp',
    zhTitle: '修正開頁卡在 2% 問題：桌機／手機雙層本機快取、單球按需載入、即時下載進度與逾時重試',
    enTitle: 'Fix 2% Boot Stall: Cross-Device Cache API / IndexedDB Asset Cache, Lazy Pitch Loading, Streaming Progress & Auto-Retry',
    zhDesc: '將 6.25 MB（gzip 約 4.16 MB）的 pitches.json 拆分為 5 KB 索引檔與 20 個單球小檔，首頁只載入第 1 球並於選單切換時才按需下載與快取其他球種；導入以固定資產版本號為鍵的 Cache API＋IndexedDB 雙層永久快取（桌機與手機皆適用，後續 JS 更新完全不重抓 3D 模型與球資料），加入串流即時 MB／檔案進度顯示、15 秒單檔僵死逾時自動重試（最多 3 次）與失敗重試／清快取按鈕、背景分頁非阻塞 ld() 與 SVG favicon 消除 404。實測首次載入僅抓 6 檔（無 pitches.json）、二次開啟與 IndexedDB 降級模式 0 次網路下載、手機斷線自動重試恢復、0 console/page error。',
    enDesc: 'Split the 6.25 MB (4.16 MB gzip) pitches.json into a 5 KB index plus 20 per-pitch JSON files loaded and cached on demand, and added a persistent dual-tier Cache API + IndexedDB store keyed by fixed asset version (desktop & mobile) so future JS updates reuse cached 3D models and motion data with zero asset re-downloads. Added live streaming MB/file progress, 15s stall timeout with up to 3 automatic retries, manual retry / clear-cache recovery UI, background-safe ld(), and inline SVG favicon. Verified via Playwright across desktop/mobile: 6 startup fetches on cold load, 0 network asset fetches on warm reload in both Cache API and IndexedDB fallback, transient timeout recovery, and 0 console/page errors.'
  },
  {
    ver: 'v2.9.6',
    time: '2026-12-07 21:06:22',
    cat: 'fix',
    zhTitle: '解法一：上肢剛體平移並同步校正延伸關節座標（恢復 0.000° 肩／肘角度失真）',
    enTitle: 'Solution 1: Rigid Upper-Limb Translation & Synced Landmark Correction (0.000° Shoulder/Elbow Distortion)',
    zhDesc: '完整保留方案 B（v2.9.5）胸鎖／肩鎖生理行程與 v2.7 肩胛機制，改將盂肱修正向量 dGH 剛體平移整條上肢（shoulder_jc、elbow_jc、wrist_jc、hand_jc），並參照 correctHips 同步回寫校正後雙側上肢座標至 fr.lm、原值備份於 fr.lm0，同時更新驗證分頁說明；全 20 球驗證肩外展最大失真 0.0001°、水平外展 0.0005°、肘屈曲 0.0001°（2916_4 f351 恢復 79.6°、MER f344 恢復 80.7°），並維持 0 鎖骨穿肋、0.000 cm GH／SC／AC／C7 間隙、0.001 mm 最大肘誤差及多投手（右投／左投）5% 肌肉不透明度實機無穿模確認。',
    enDesc: 'Preserved Plan B (v2.9.5) closed-chain SC/AC ROM and the v2.7 3-DOF scapula solver while rigidly translating each upper limb (shoulder_jc, elbow_jc, wrist_jc, hand_jc) by the glenohumeral correction vector dGH, syncing corrected landmarks into fr.lm with raw backups in fr.lm0 (mirroring correctHips), and updating the Verify tab notes. Verified across all 20 OBP pitches: max distortion of 0.0001° shoulder abduction, 0.0005° horizontal abduction, and 0.0001° elbow flexion (restoring 2916_4 f351 to 79.6° and MER f344 to 80.7°), with 0 clavicle-rib hits, 0.000 cm GH/SC/AC/C7 gaps, 0.001 mm max elbow error, and clean visual inspection at 5% muscle opacity across RHP/LHP pitchers.'
  },
  {
    ver: 'v2.9.5',
    time: '2026-12-07 12:50:02',
    cat: 'fix',
    zhTitle: '方案 B：保留 v2.7 肩胛機制並修正胸鎖／肩鎖行程與肩關節閉鍊動態',
    enTitle: 'Plan B: Closed-Chain SC/AC ROM & GH Dynamics (Keep v2.7 Scapula Solver)',
    zhDesc: '完整保留 v2.7（fa37995）3-DOF 肩胛骨求解機制，改以逐幀實測胸廓高度縮放（sTYf）使胸骨鎖骨端對齊 thorax_prox、上胸廓分擔 40% 雙肩連線扭轉，並將剛體定長鎖骨投影至無第 1～2 肋碰撞的生理胸鎖活動區間後同步驅動肩胛盂窩與肱骨頭（加上 6 次零相位去抖動平滑與手臂鏈重建）；全 20 球 4 個角度與多投手 5% 肌肉不透明度實機驗證達成 0 穿肋、0.00 cm 脫位／浮空／頭頸間隙、0.001 mm 肘誤差。',
    enDesc: 'Preserved the v2.7 3-DOF scapula solver while tracking per-frame trunk height (sTYf) at the sternum, sharing 40% of bilateral shoulder-line axial yaw in the upper thorax, projecting the rigid-length clavicle AC endpoint onto a 1st–2nd rib clearance SC workspace, and synchronously driving glenohumeral origin across 6-pass zero-phase smoothing—achieving 0 clavicle-rib hits, 0.000 cm GH/SC/AC/C7 gaps, and 0.001 mm elbow error across all 20 OBP pitches, verified at 5% muscle opacity across multiple RHP/LHP pitchers.'
  },
  {
    ver: 'v2.9.4',
    time: '2026-12-07 02:15:27',
    cat: 'imp',
    zhTitle: '還原 v2.7 肩胛／鎖骨姿勢並保留跨幀去抖動平滑',
    enTitle: 'Restore v2.7 Scapula & Clavicle Pose with Zero-Phase Anti-Jitter Smoothing',
    zhDesc: '將胸廓、肩胛骨與鎖骨運動學完整還原至 v2.7（fa37995）版本，不改動原始肩胛與鎖骨位置，僅保留肩胛角度與防穿刺微移的 6 次零相位跨幀平滑以消除高頻抖動，並保留更新日誌視窗。',
    enDesc: 'Restored thorax, scapula, and clavicle kinematics to v2.7 (fa37995) without altering shoulder girdle poses, keeping only 6-pass zero-phase temporal smoothing on scapula angles/push offsets to eliminate high-frequency jitter while preserving the changelog modal.'
  },
  {
    ver: 'v2.9.3',
    time: '2026-12-07 02:06:11',
    cat: 'fix',
    zhTitle: '修復肩關節脫位並以閉鍊肩帶修正鎖骨穿肋（20 球幾何 0 碰撞）',
    enTitle: 'Closed-Chain Shoulder Girdle: Fix GH Dislocation & Clavicle-Rib Collision',
    zhDesc: '改用上胸廓追隨肩平面與逐幀胸廓高度縮放，並以統一的閉鍊肩帶機制將肩胛骨盂窩與肱骨頭共用同一盂肱關節中心，將 AC 端投影至無穿肋的胸鎖活動區間並雙向平滑；經全 20 球精確三角網格檢測為 0 穿肋、0.00 cm 脫位／浮空，並於 5% 最低肌肉不透明度下驗證多組左／右投前後視角。',
    enDesc: 'Replaced per-side scapular cap offsets with a unified closed-chain shoulder girdle: tracked upper-thorax orientation with the shoulder plane and per-frame trunk scaling, projected AC onto a collision-free SC workspace, and shared the exact GH joint center between scapula and humerus across 6-pass smoothing—achieving 0 clavicle-rib hits and 0.00 cm GH/SC/AC gaps across all 20 pitches, verified at 5% muscle opacity on RHP & LHP front/back views.'
  },
  {
    ver: 'v2.9.2',
    time: '2026-12-07 01:03:00',
    cat: 'fix',
    zhTitle: '徹底消除鎖骨穿過第 1～2 肋與兩端浮空（前／後多角度驗證）',
    enTitle: 'Eliminate Clavicle Rib Piercing & SC/AC Floating (Multi-Angle Verified)',
    zhDesc: '胸廓高度改為逐幀追蹤實測軀幹壓縮，移除胸鎖／肩鎖端浮空偏移使兩端 100% 緊貼關節面，並以 100% 包覆第 1～4 肋的嚴格錐面與 5 點 S 型中心線避讓，於最低肌肉不透明度（5%）前後多角度驗證右投與左投皆不再穿肋。',
    enDesc: 'Enabled per-frame thorax height tracking, removed floating SC/AC offsets so both ends stay 100% anchored, and enforced a strict 100%-enclosing 1st–4th rib envelope with 5-point S-curve checks—verified from front & back angles at 5% muscle opacity across RHP & LHP.'
  },
  {
    ver: 'v2.9.1',
    time: '2026-12-07 00:28:00',
    cat: 'fix',
    zhTitle: '全面修正鎖骨穿入第 1～2 肋問題（驗證全部 20 顆左右投）',
    enTitle: 'Fix Clavicle Piercing 1st–2nd Ribs Across All 20 Pitchers',
    zhDesc: '改以鎖骨真實 S 型中心線 4 點檢核上胸廓第 1～4 肋外表面，並結合肩胛骨防內縮耦合與胸鎖關節微幅上抬，同步驗證全部 20 顆右投／左投資料，徹底消除跨步至最大外轉期間鎖骨切入第一肋的問題。',
    enDesc: 'Replaced single-midpoint rib checks with a 4-point S-curve clavicle centerline check against the true 1st–4th rib envelope, coupled with medial-retraction scapula guard and slight SC elevation—verified across all 20 RHP & LHP pitches.'
  },
  {
    ver: 'v2.9',
    time: '2026-12-06 23:40:00',
    cat: 'feat',
    zhTitle: '新增「懸浮更新日誌視窗」',
    enTitle: 'Floating Changelog Modal on Startup',
    zhDesc: '每次網頁載入完成後自動彈出更新日誌視窗，提供完整年月日時分秒、中英文說明與分類篩選（全新功能／除錯修復／演算法優化／資料與命名），也可隨時從右上角「更新日誌」按鈕再次開啟。',
    enDesc: 'Automatically displays a floating changelog dialog after page loading completes, showing exact timestamps (YYYY-MM-DD HH:mm:ss), bilingual summaries, and category filters. Reopen anytime via the top-right button.'
  },
  {
    ver: 'v2.8.1',
    time: '2026-12-06 20:13:39',
    cat: 'fix',
    zhTitle: '修正右鎖骨在最大外轉（MER）穿入第一肋骨',
    enTitle: 'Fix Right Clavicle Piercing 1st Rib at MER',
    zhDesc: '修正投球手進入最大外轉與加速期時，肩胛骨過度後傾導致右鎖骨內側穿入第一肋骨的問題，補上肋骨安全淨空約束。',
    enDesc: 'Fixed the right clavicle clipping into the 1st rib during maximal external rotation (MER) and acceleration by limiting excessive scapular posterior tilt and adding 1st-rib clearance.'
  },
  {
    ver: 'v2.8',
    time: '2026-12-06 19:49:22',
    cat: 'imp',
    zhTitle: '重構肩胛骨推算演算法並徹底消除抖動',
    enTitle: 'Scapula Kinematics Overhaul & Jitter Elimination',
    zhDesc: '改用符合解剖學的肩肱節律（手臂抬高帶動肩胛上旋，水平後拉帶動內收）與平滑雙自由度胸廓貼合求解，加上零相位時間平滑濾波，徹底消除肩胛骨跳動與抖動。',
    enDesc: 'Rebuilt scapula estimation with anatomical scapulohumeral rhythm (arm elevation coupled to upward rotation, horizontal abduction coupled to retraction), a smooth 2-DOF ribcage-gliding solver, and zero-phase temporal smoothing to eliminate jitter.'
  },
  {
    ver: 'v2.7',
    time: '2026-12-06 14:05:00',
    cat: 'imp',
    zhTitle: '物理驅動腳掌與腳踝動作推估',
    enTitle: 'Physics-Driven Foot & Ankle Motion Estimation',
    zhDesc: '針對動捕未量測的腳掌／腳踝動作重新設計推估邏輯：依實測踝高、水平速度與小腿旋轉自動區分全腳掌踩地、後腳內轉拖尖與騰空狀態，消除騰空過度踮腳與後腳朝向鎖死導致的異常背屈。',
    enDesc: 'Redesigned foot/ankle pose estimation using measured ankle height, horizontal speed, and shank yaw to cleanly separate flat stance, rear-foot toe-drag, and airborne phases—removing exaggerated mid-air plantarflexion and locked-yaw hyper-dorsiflexion.'
  },
  {
    ver: 'v2.6.1',
    time: '2026-11-30 09:04:56',
    cat: 'data',
    zhTitle: '修正肌肉中英文名稱、標註與部位分組',
    enTitle: 'Fix Muscle Names, Labels & Region Grouping',
    zhDesc: '更正上下斜方肌標示互換、移除肩胛下肌的舊版「程序化生成」標籤、補齊小指對掌肌與小趾對掌肌中文翻譯、統一足部「拇趾」寫法，並修正恥骨肛門肌的所屬部位。',
    enDesc: 'Corrected swapped upper/lower trapezius labels, removed obsolete procedural tags on subscapularis, translated missing opponens digiti minimi names, unified toe terminology, and corrected puboanalis grouping.'
  },
  {
    ver: 'v2.6',
    time: '2026-11-30 08:04:55',
    cat: 'feat',
    zhTitle: '新增 OpenSim 3D 螺旋繞柱肌肉長度計算',
    enTitle: 'OpenSim 3D Helical Wrap-Cylinder MTU Calculation',
    zhDesc: '為髖、膝、肩、肘、踝五大關節共 108 條跨關節肌肉建立 3D 圓柱繞行幾何，讓肌肉長度、速度與加速度曲線平滑連續，不會穿過關節骨頭抄近路。',
    enDesc: 'Implemented smooth 3D helical wrap-cylinder path geometry across Hip, Knee, Shoulder, Elbow, and Ankle for 108 muscles so muscle-tendon unit (MTU) lengths and derivatives wrap realistically around joints.'
  },
  {
    ver: 'v2.5.2',
    time: '2026-11-30 07:34:57',
    cat: 'fix',
    zhTitle: '修正跨關節肌肉的起止點計算',
    enTitle: 'Fix Biarticular Muscle Origin & Insertion Anchors',
    zhDesc: '全面稽核 417 條肌肉的起止點綁定骨骼，修正股直肌、腿後肌群、肱二頭肌、肱三頭肌、腓腸肌與前臂肌群的跨關節計算誤差。',
    enDesc: 'Audited all 417 muscle origin/insertion bone attachments and fixed biarticular muscles (rectus femoris, hamstrings, biceps, triceps, gastrocnemius, and forearm flexors/extensors).'
  },
  {
    ver: 'v2.5.1',
    time: '2026-11-30 07:04:41',
    cat: 'fix',
    zhTitle: '校正頭身比例與頸部對齊',
    enTitle: 'Calibrate Head-to-Body Ratio & Neck Alignment',
    zhDesc: '修正頭部錨點直接對齊真實胸椎上端，並排除小腿長度偏高造成的放大誤差，使頭身比例符合自然成人比例。',
    enDesc: 'Anchored the head directly to the measured proximal thorax and excluded inflated tibia scaling to achieve natural adult head-to-body proportions.'
  },
  {
    ver: 'v2.5',
    time: '2026-11-30 06:52:32',
    cat: 'imp',
    zhTitle: '修正肩胛骨穿模與跨選手身型自適應縮放',
    enTitle: 'Fix Scapula Clipping & Adaptive Multi-Athlete Scaling',
    zhDesc: '修正肩胛骨與棘下肌／斜方肌之間的空間權重衝突，避免肩胛骨穿出肌肉表面；並加入跨不同身高與髖寬選手的自適應縮放校正。',
    enDesc: 'Resolved spatial weight conflicts between scapula and rotator-cuff/trapezius layers to eliminate bone clipping, and added adaptive stature and hip-width scaling across different athletes.'
  },
  {
    ver: 'v2.4.1',
    time: '2026-11-29 22:21:23',
    cat: 'fix',
    zhTitle: '校正肩胛骨與胸廓外表面貼合度',
    enTitle: 'Calibrate Scapula-Ribcage Surface Clearance',
    zhDesc: '重新校正肩胛骨滑動面與肋骨外緣的距離門檻，修復肩胛骨插入肋骨及斜方肌拉扯變形的問題。',
    enDesc: 'Calibrated scapula-to-ribcage surface thresholds to the true posterior rib surface, eliminating ribcage penetration and trapezius mesh tearing.'
  },
  {
    ver: 'v2.3',
    time: '2026-11-29 04:44:04',
    cat: 'feat',
    zhTitle: '統一空間權重場保留肌肉深淺層次',
    enTitle: 'Unified Spatial Weight Field for Muscle Layering',
    zhDesc: '為全部 417 條肌肉與 41 條肌腱導入統一空間權重場，確保深層與淺層肌肉在大角度投球動作下仍維持正確的前後解剖層次。',
    enDesc: 'Introduced a unified diffeomorphic spatial weight field for all 417 muscles and 41 tendons, preserving anatomical deep-to-superficial layer ordering throughout extreme pitching motions.'
  },
  {
    ver: 'v2.0',
    time: '2026-11-28 06:08:37',
    cat: 'feat',
    zhTitle: 'Z-Anatomy 高精度 3D 解剖模型與雙四元數蒙皮',
    enTitle: 'Z-Anatomy 3D Anatomy & Dual-Quaternion Skinning',
    zhDesc: '升級為 Z-Anatomy 高精度骨骼、417 條肌肉與 41 條肌腱／腱膜，採用雙四元數蒙皮（Scale-then-DQS）與獨立生物力學曲線引擎，並支援 4 種介面風格與自訂 OBP CSV 匯入。',
    enDesc: 'Upgraded to high-resolution Z-Anatomy bones, 417 muscles, and 41 tendons/aponeuroses with Scale-then-DQS skinning, decoupled MTU biomechanics charts, 4 UI themes, and custom OBP CSV import.'
  }
];

const APP_VER = CHANGELOG[0].ver;

let clFilter = 'all';

function renderChangelog(filter) {
  clFilter = filter || 'all';
  const filtersEl = document.getElementById('cl-filters');
  const listEl = document.getElementById('cl-list');
  if (!filtersEl || !listEl) return;

  filtersEl.innerHTML = CL_CATS.map(c => {
    const cnt = c.id === 'all' ? CHANGELOG.length : CHANGELOG.filter(x => x.cat === c.id).length;
    const on = c.id === clFilter ? ' on' : '';
    return `<button type="button" class="cl-pill${on}" data-cat="${c.id}">${c.zh} · ${c.en} (${cnt})</button>`;
  }).join('');

  filtersEl.querySelectorAll('button').forEach(b => {
    b.onclick = () => renderChangelog(b.dataset.cat);
  });

  const rows = clFilter === 'all' ? CHANGELOG : CHANGELOG.filter(x => x.cat === clFilter);
  listEl.innerHTML = rows.map(item => {
    const cat = CL_CAT_MAP[item.cat] || { zh: item.cat, en: item.cat };
    return `<article class="cl-item">
      <div class="cl-meta">
        <span class="cl-ver">${item.ver}</span>
        <span class="cl-tag ${item.cat}">${cat.zh} · ${cat.en}</span>
        <time class="cl-time">${item.time}</time>
      </div>
      <div class="cl-zh-t">${item.zhTitle}</div>
      <div class="cl-en-t">${item.enTitle}</div>
      <p class="cl-zh-d">${item.zhDesc}</p>
      <p class="cl-en-d">${item.enDesc}</p>
    </article>`;
  }).join('');
  listEl.scrollTop = 0;
}

function openChangelog() {
  const modal = document.getElementById('cl-modal');
  if (!modal) return;
  renderChangelog(clFilter);
  modal.classList.remove('hidden');
}

function closeChangelog() {
  const modal = document.getElementById('cl-modal');
  if (modal) modal.classList.add('hidden');
}

function initChangelog() {
  const modal = document.getElementById('cl-modal');
  const btnOpen = document.getElementById('btn-changelog');
  const btnClose = document.getElementById('cl-close');
  const btnOk = document.getElementById('cl-ok');
  const verEl = document.getElementById('app-ver');
  if (verEl) verEl.textContent = APP_VER;
  if (btnOpen) btnOpen.onclick = () => openChangelog();
  if (btnClose) btnClose.onclick = () => closeChangelog();
  if (btnOk) btnOk.onclick = () => closeChangelog();
  if (modal) {
    modal.addEventListener('click', e => {
      if (e.target === modal) closeChangelog();
    });
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
      closeChangelog();
    }
  });
}
