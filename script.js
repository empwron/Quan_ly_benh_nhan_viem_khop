// --- CONFIGURATION ---
const TELEGRAM_TOKEN = "8331646140:AAG5xnpgpsOQHG_6_f0TCVkC-DYeVDYwePw";
const CHAT_ID = "-1003428715696";

// --- GLOBAL VARIABLES ---
let currentCanvasState = null;
let canvasHistory = [];
let clickedX, clickedY;
let comorbidityCount = 0;
let uploadedFiles = {
    activity: [],
    damage: [],
    location: []
};
let markerData = []; // Lưu trữ các điểm đã chấm: {x, y, vas, details}

// --- INIT ---
document.addEventListener("DOMContentLoaded", () => {
    initYears();
    initSLEDAI();
    initOrganDamage();
    initCanvas();
    setupImageUploads();
});

// Tab Switching
function openTab(evt, tabName) {
    // 1. Ẩn tất cả các tab
    let tabContent = document.getElementsByClassName("tab-content");
    for (let i = 0; i < tabContent.length; i++) {
        tabContent[i].style.display = "none";
    }

    // 2. Bỏ active ở tất cả các nút
    let tabBtn = document.getElementsByClassName("tab-btn");
    for (let i = 0; i < tabBtn.length; i++) {
        tabBtn[i].className = tabBtn[i].className.replace(" active", "");
    }
    
    // 3. Hiện tab được chọn
    document.getElementById(tabName).style.display = "block";
    evt.currentTarget.className += " active";

    // --- SỬA LỖI CANVAS KHÔNG CLICK ĐƯỢC ---
    // Nếu mở tab 'Vị trí', tính toán lại kích thước Canvas ngay lập tức
    if (tabName === 'tab-vitri') {
        const canvas = document.getElementById("body-canvas");
        const img = document.getElementById("human-img");
        
        // Chỉ resize nếu ảnh đã hiển thị và có kích thước
        if (canvas && img && img.clientWidth > 0) {
            canvas.width = img.clientWidth;
            canvas.height = img.clientHeight;
            // Vẽ lại các điểm đã chấm (nếu có) vì resize sẽ xóa trắng canvas
            if (typeof drawMarkers === "function") {
                drawMarkers();
            }
        }
    }
}

// 1. MENU SỐ NĂM (0-50)
function initYears() {
    const selects = document.querySelectorAll(".year-select");
    selects.forEach(sel => {
        for (let i = 0; i <= 50; i++) {
            let opt = document.createElement("option");
            opt.value = i;
            opt.text = i + " năm";
            sel.appendChild(opt);
        }
    });
}

// Checkbox logic (Only one)
function onlyOne(checkbox, groupName) {
    const checkboxes = document.querySelectorAll('.' + groupName);
    checkboxes.forEach((item) => {
        if (item !== checkbox) item.checked = false;
    });
}

// --- CANVAS LOGIC (VẼ ĐIỂM ĐỎ + SỐ) ---
function initCanvas() {
    const canvas = document.getElementById("body-canvas");
    const ctx = canvas.getContext("2d");
    const img = document.getElementById("human-img");
    
    // Đợi ảnh load xong mới set size canvas
    img.onload = () => {
        canvas.width = img.clientWidth;
        canvas.height = img.clientHeight;
    };
    // Nếu ảnh đã cache
    if (img.complete) {
        canvas.width = img.clientWidth;
        canvas.height = img.clientHeight;
    }

    canvas.addEventListener("click", (e) => {
        const rect = canvas.getBoundingClientRect();
        clickedX = e.clientX - rect.left;
        clickedY = e.clientY - rect.top;
        
        // Show Popup
        document.getElementById("vas-popup").classList.remove("hidden");
        document.getElementById("vas-slider").value = 0;
        document.getElementById("vas-val").innerText = "0";
        document.getElementById("hand-joint-options").classList.add("hidden");
        
        // Check if hand area (approximate coords, logic tương đối)
        // Giả sử vùng tay ở y > 250 và x < 80 hoặc x > 270 (cần canh chỉnh theo ảnh thật)
        // Ở đây hiển thị checkbox tay cho mọi click để demo tính năng
        if (clickedY > canvas.height * 0.4) {
             document.getElementById("hand-joint-options").classList.remove("hidden");
        }
    });
}

function updateVasVal(val) {
    document.getElementById("vas-val").innerText = val;
}

function confirmVAS() {
    const vas = document.getElementById("vas-slider").value;
    const handJoints = [];
    if (!document.getElementById("hand-joint-options").classList.contains("hidden")) {
        if(document.getElementById("joint-mcp").checked) handJoints.push("MCP");
        if(document.getElementById("joint-pip").checked) handJoints.push("PIP");
        if(document.getElementById("joint-dip").checked) handJoints.push("DIP");
        if(document.getElementById("joint-wrist").checked) handJoints.push("Cổ tay");
    }

    // Save Logic
    saveCanvasState();
    
    const canvas = document.getElementById("body-canvas");
    const ctx = canvas.getContext("2d");
    
    // Vẽ điểm tròn đỏ
    // VAS càng lớn điểm càng to (min 10, max 30)
    const radius = 10 + (vas * 1.5);
    
    ctx.beginPath();
    ctx.arc(clickedX, clickedY, radius, 0, 2 * Math.PI);
    ctx.fillStyle = "rgba(255, 0, 0, 0.4)"; // Đỏ trong suốt
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = "red";
    ctx.stroke();
    
    // Viết số VAS
    ctx.fillStyle = "black";
    ctx.font = "bold 12px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(vas, clickedX, clickedY);

    // Lưu data điểm
    markerData.push({x: clickedX, y: clickedY, vas: vas, detail: handJoints.join(",")});

    closeVAS();
}

function closeVAS() {
    document.getElementById("vas-popup").classList.add("hidden");
    // Reset checks
    document.querySelectorAll(".checkbox-grid-small input").forEach(i => i.checked = false);
}

function saveCanvasState() {
    const canvas = document.getElementById("body-canvas");
    canvasHistory.push(canvas.toDataURL());
}

function undoCanvas() {
    if (canvasHistory.length > 0) {
        const canvas = document.getElementById("body-canvas");
        const ctx = canvas.getContext("2d");
        const img = new Image();
        img.src = canvasHistory.pop();
        img.onload = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0);
        };
        markerData.pop(); // Xóa data cuối
    }
}

function resetCanvas() {
    const canvas = document.getElementById("body-canvas");
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    canvasHistory = [];
    markerData = [];
}

function saveBodyMap() {
    // Chỉ là thông báo hoặc trigger lưu vào biến tạm
    alert("Đã lưu vị trí khớp tạm thời.");
}

// --- SCORE CALCULATORS (TOGGLE LOGIC) ---
function togglePanel(id) {
    const panel = document.getElementById(id);
    if (panel.style.maxHeight) {
        panel.style.maxHeight = null;
        panel.classList.remove("show");
    } else {
        panel.classList.add("show");
        panel.style.maxHeight = panel.scrollHeight + "px";
    }
}

function initSLEDAI() {
    const container = document.getElementById("sledai-items");
    SLEDAI_ITEMS.forEach((item, idx) => {
        const div = document.createElement("div");
        div.innerHTML = `<input type="checkbox" id="sledai-${idx}" value="${item.score}" onchange="calcSLEDAI()"> <label for="sledai-${idx}">${item.name} (${item.score})</label>`;
        container.appendChild(div);
    });
}

function calcSLEDAI() {
    let score = 0;
    const checks = document.querySelectorAll("#sledai-items input:checked");
    checks.forEach(c => score += parseInt(c.value));
    document.getElementById("sledai-total").innerText = score;
}

function calcDAS28() {
    // Công thức giả lập: 0.56*sqrt(TJC) + 0.28*sqrt(SJC) + 0.70*ln(ESR) + 0.014*GH
    let tjc = parseFloat(document.getElementById("das28-tjc").value) || 0;
    let sjc = parseFloat(document.getElementById("das28-sjc").value) || 0;
    let esr = parseFloat(document.getElementById("das28-esr-input").value) || 1; // avoid log(0)
    let vas = parseFloat(document.getElementById("das28-pt").value) || 0;

    let das = (0.56 * Math.sqrt(tjc)) + (0.28 * Math.sqrt(sjc)) + (0.70 * Math.log(esr)) + (0.014 * vas);
    document.getElementById("das28-result").innerText = das.toFixed(2);
}

function calcBASDAI() {
    // ((Q1 + Q2 + Q3 + Q4) + (Q5 + Q6)/2) / 5
    let q1 = parseFloat(document.getElementById("bas1").value) || 0;
    let q2 = parseFloat(document.getElementById("bas2").value) || 0;
    let q3 = parseFloat(document.getElementById("bas3").value) || 0;
    let q4 = parseFloat(document.getElementById("bas4").value) || 0;
    let q5 = parseFloat(document.getElementById("bas5").value) || 0;
    let q6 = parseFloat(document.getElementById("bas6").value) || 0;

    let bas = ((q1 + q2 + q3 + q4) + ((q5 + q6) / 2)) / 5;
    document.getElementById("basdai-result").innerText = bas.toFixed(2);
}

// Logic cho các bảng điểm khác tương tự (DAPSA, GAS...)
function calcDAPSA() {
    // Simple sum for demo
    let s = 0;
    ['dapsa-tjc','dapsa-sjc','dapsa-pt','dapsa-pain','dapsa-crp'].forEach(id => s += (parseFloat(document.getElementById(id).value)||0));
    document.getElementById("dapsa-result").innerText = s;
}
function calcGAS() {
     let s = 0;
    ['gas-vas','gas-attack','gas-tophi','gas-sua'].forEach(id => s += (parseFloat(document.getElementById(id).value)||0));
    document.getElementById("gas-result").innerText = s;
}

// --- INIT ORGANS ---
function initOrganDamage() {
    const list = document.getElementById("organ-damage-list");
    ORGAN_DAMAGE_LIST.forEach(org => {
        const div = document.createElement("div");
        div.className = "row align-center";
        div.innerHTML = `
            <label style="min-width:120px;"><input type="checkbox" class="organ-chk"> ${org}</label>
            <input type="text" placeholder="Ghi chú tổn thương..." style="flex:1" disabled class="organ-note">
        `;
        list.appendChild(div);
        
        // Enable input when checked
        const chk = div.querySelector(".organ-chk");
        const note = div.querySelector(".organ-note");
        chk.addEventListener("change", () => note.disabled = !chk.checked);
    });
}

// --- ICD & DRUG LOGIC ---
function autocompleteICD(inp, context) {
    const val = inp.value.toUpperCase();
    const listId = context + "-icd-suggestion";
    const suggestionBox = document.getElementById(listId);
    suggestionBox.innerHTML = "";
    suggestionBox.style.display = "none";
    
    if (!val) return;

    const matches = ICD_DATA_RHEUMA.filter(i => i.code.startsWith(val));
    if (matches.length > 0) {
        suggestionBox.style.display = "block";
        matches.forEach(item => {
            const div = document.createElement("div");
            div.className = "suggestion-item";
            div.innerText = `${item.code} - ${item.name}`;
            div.onclick = () => {
                inp.value = item.code;
                document.getElementById(context + "-diag-name").value = item.name;
                suggestionBox.style.display = "none";
                renderTreatment(item.drugs, context);
            };
            suggestionBox.appendChild(div);
        });
    }
}

function autocompleteName(inp, context) {
    const val = inp.value.toLowerCase();
    const listId = context + "-name-suggestion";
    const suggestionBox = document.getElementById(listId);
    suggestionBox.innerHTML = "";
    suggestionBox.style.display = "none";

    if (!val) return;

    const matches = ICD_DATA_RHEUMA.filter(i => i.name.toLowerCase().includes(val));
    if (matches.length > 0) {
        suggestionBox.style.display = "block";
        matches.forEach(item => {
            const div = document.createElement("div");
            div.className = "suggestion-item";
            div.innerText = `${item.name} (${item.code})`;
            div.onclick = () => {
                inp.value = item.name;
                document.getElementById(context + "-icd").value = item.code;
                suggestionBox.style.display = "none";
                renderTreatment(item.drugs, context);
            };
            suggestionBox.appendChild(div);
        });
    }
}

function renderTreatment(drugs, context) {
    const containerId = context === 'main' ? 'main-rx-suggestions' : context + '-rx-list';
    const container = document.getElementById(containerId);
    container.innerHTML = "";

    drugs.forEach(drugName => {
        const row = document.createElement("div");
        row.className = "rx-row";
        
        // Checkbox name
        const chk = document.createElement("input");
        chk.type = "checkbox";
        chk.className = "rx-check";
        
        // Label or Dropdown if it is a Group
        let labelOrSelect;
        if (DRUG_GROUPS[drugName]) {
            // It's a group (NSAIDs, etc.) -> Show Dropdown
            labelOrSelect = document.createElement("select");
            labelOrSelect.className = "rx-detail";
            const defOpt = document.createElement("option");
            defOpt.text = `-- Chọn ${drugName} --`;
            labelOrSelect.appendChild(defOpt);
            DRUG_GROUPS[drugName].forEach(subDrug => {
                const opt = document.createElement("option");
                opt.value = subDrug;
                opt.text = subDrug;
                labelOrSelect.appendChild(opt);
            });
        } else {
            // Normal drug
            labelOrSelect = document.createElement("span");
            labelOrSelect.innerText = drugName;
            labelOrSelect.style.fontWeight = "bold";
        }

        // Dosage Input
        const doseInp = document.createElement("input");
        doseInp.type = "text";
        doseInp.placeholder = "Liều lượng...";
        doseInp.className = "rx-dose";

        // Up/Down Dose
        const btnUp = document.createElement("button"); btnUp.innerText = "▲"; btnUp.className = "btn-dose";
        const btnDown = document.createElement("button"); btnDown.innerText = "▼"; btnDown.className = "btn-dose";
        
        btnUp.onclick = () => {
             // Logic trích xuất số và tăng (đơn giản hóa: thêm text)
             doseInp.value = (parseFloat(doseInp.value) || 0) + 1;
        };
        btnDown.onclick = () => {
             let v = (parseFloat(doseInp.value) || 0) - 1;
             doseInp.value = v > 0 ? v : 0;
        };

        row.appendChild(chk);
        row.appendChild(labelOrSelect);
        row.appendChild(doseInp);
        row.appendChild(btnUp);
        row.appendChild(btnDown);
        
        container.appendChild(row);
    });
}

// --- COMORBIDITY (BỆNH KÈM) ---
function addComorbidityFrame() {
    comorbidityCount++;
    const id = `co-${comorbidityCount}`;
    const container = document.getElementById("comorbidity-container");
    const frame = document.createElement("div");
    frame.className = "comorbidity-frame";
    frame.innerHTML = `
        <div class="diagnosis-row">
            <div class="input-wrapper" style="flex:1">
                <input type="text" id="${id}-icd" placeholder="ICD" oninput="autocompleteICD(this, '${id}')">
                <div id="${id}-icd-suggestion" class="suggestion-box"></div>
            </div>
            <div class="input-wrapper" style="flex:3">
                <input type="text" id="${id}-diag-name" placeholder="Tên bệnh" oninput="autocompleteName(this, '${id}')">
                <div id="${id}-name-suggestion" class="suggestion-box"></div>
            </div>
        </div>
        <div id="${id}-rx-list" class="checkbox-grid-col2"></div>
    `;
    container.appendChild(frame);
}

// --- IMAGE UPLOAD HANDLING ---
function setupImageUploads() {
    setupUpload("loc-upload-area", "loc-file-input", "loc-preview", "location");
    setupUpload("activity-upload-area", "activity-file-input", "activity-preview", "activity");
    setupUpload("damage-upload-area", "damage-file-input", "damage-preview", "damage");
}

function setupUpload(areaId, inputId, previewId, type) {
    const area = document.getElementById(areaId);
    const input = document.getElementById(inputId);
    const preview = document.getElementById(previewId);

    area.addEventListener("click", () => input.click());

    // Paste event
    area.addEventListener("paste", (e) => {
        const items = (e.clipboardData || e.originalEvent.clipboardData).items;
        for (let item of items) {
            if (item.kind === 'file') {
                const blob = item.getAsFile();
                handleFile(blob, preview, type);
            }
        }
    });

    input.addEventListener("change", () => {
        Array.from(input.files).forEach(file => handleFile(file, preview, type));
    });
}

function handleFile(file, previewContainer, type) {
    uploadedFiles[type].push(file);
    const img = document.createElement("img");
    img.src = URL.createObjectURL(file);
    previewContainer.appendChild(img);
}

// --- EXPORT LOGIC ---
// --- Thay thế hàm openExportModal cũ bằng hàm này ---

// --- Thay thế hàm openExportModal cũ bằng hàm mới này ---

// --- SỬA LỖI: Hàm xuất dữ liệu mới ---

// Hàm phụ: Giúp lấy thông tin thuốc từ 1 dòng (bất kể là Select, Span hay Input)
function extractDrugFromRow(row) {
    // 1. Kiểm tra Checkbox (nếu có checkbox mà không tích thì bỏ qua)
    const checkbox = row.querySelector("input[type='checkbox']");
    if (checkbox && !checkbox.checked) return null;

    // 2. Lấy tên thuốc
    let name = "";
    // Ưu tiên 1: Lấy từ Select (nếu là nhóm thuốc)
    const select = row.querySelector("select");
    if (select && select.value && !select.value.includes("-- Chọn")) {
        name = select.value;
    }
    // Ưu tiên 2: Lấy từ Span (nếu là thuốc đơn cố định)
    else if (row.querySelector("span")) {
        name = row.querySelector("span").innerText;
    }
    // Ưu tiên 3: Lấy từ Input thường (nếu là thuốc tự thêm thủ công)
    else {
        // Tìm input đầu tiên không phải là ô liều lượng
        const nameInput = row.querySelector("input[type='text']:not(.rx-dose)");
        if (nameInput) name = nameInput.value;
    }

    // 3. Lấy liều lượng (tìm input có class .rx-dose)
    const doseInput = row.querySelector(".rx-dose");
    const dose = doseInput ? doseInput.value : "";

    // Chỉ trả về nếu có tên thuốc
    if (name) {
        return { name, dose };
    }
    return null;
}

function openExportModal() {
    const modal = document.getElementById("export-popup");
    const preview = document.getElementById("export-preview-text");
    let content = []; 

    // === 1. THÔNG TIN BỆNH NHÂN ===
    content.push("=== THÔNG TIN BỆNH NHÂN ===");
    const name = document.getElementById("pt-name").value;
    const yob = document.getElementById("pt-yob").value;
    const id = document.getElementById("pt-id").value;
    
    let infoLine = [];
    if (name) infoLine.push(`Họ tên: ${name.toUpperCase()}`);
    if (yob) infoLine.push(`Năm sinh: ${yob}`);
    if (id) infoLine.push(`ID: ${id}`);
    if (infoLine.length > 0) content.push(infoLine.join(" | "));

    const hospital = document.getElementById("pt-hospital").value;
    const dept = document.getElementById("pt-dept").value;
    if (hospital) content.push(`BV: ${hospital} ${dept ? "- " + dept : ""}`);

    // === 2. LÝ DO & TIỀN SỬ ===
    let reasons = [];
    document.querySelectorAll('#admission-reasons input:checked').forEach(chk => {
        reasons.push(chk.value);
    });
    if (reasons.length > 0) content.push(`\nLý do vào viện: ${reasons.join(", ")}`);

    const hpi = document.getElementById("medical-history-text").value;
    if (hpi) content.push(`Bệnh sử: ${hpi}`);

    let historyTxt = [];
    document.querySelectorAll(".history-row").forEach(row => {
        let inputs = row.querySelectorAll("input");
        if (inputs.length >= 1 && inputs[0].value) {
            let line = `- ${inputs[0].value}`;
            if (inputs[1] && inputs[1].value) line += ` (Đang trị: ${inputs[1].value})`;
            historyTxt.push(line);
        }
    });
    if (historyTxt.length > 0) {
        content.push("\n--- TIỀN SỬ ---");
        content.push(historyTxt.join("\n"));
    }

    // === 3. CLS & ĐIỂM SỐ ===
    let scores = [];
    const das28 = document.getElementById("das28-result")?.innerText;
    if (das28 && das28 !== "---") scores.push(`DAS28: ${das28}`);
    
    const sledai = document.getElementById("sledai-total")?.innerText;
    if (sledai && sledai !== "0") scores.push(`SLEDAI: ${sledai}`);
    
    // Gom Lab & Score
    let labs = [];
    document.querySelectorAll("#lab-container input").forEach(inp => {
        if (inp.value) labs.push(`${inp.getAttribute('data-label') || 'XN'}: ${inp.value}`);
    });

    if (scores.length > 0 || labs.length > 0) {
        content.push("\n--- CLS & ĐÁNH GIÁ ---");
        if (labs.length > 0) content.push(labs.join(" | "));
        if (scores.length > 0) content.push(scores.join(" | "));
    }

    // === 4. CHẨN ĐOÁN & ĐIỀU TRỊ CHÍNH (Đã sửa logic lấy thuốc) ===
    const mainIcd = document.getElementById("main-icd").value;
    const mainName = document.getElementById("main-diag-name").value;
    
    if (mainName || mainIcd) {
        content.push("\n=== CHẨN ĐOÁN & ĐIỀU TRỊ ===");
        content.push(`Chẩn đoán: ${mainName} ${mainIcd ? "(" + mainIcd + ")" : ""}`);
        
        // Quét các dòng thuốc (.rx-row) trong container chính
        const rxContainer = document.getElementById("main-rx-suggestions");
        const rxRows = rxContainer.querySelectorAll(".rx-row");
        
        if (rxRows.length > 0) {
            let hasHeader = false;
            rxRows.forEach(row => {
                const drugData = extractDrugFromRow(row);
                if (drugData) {
                    if (!hasHeader) { content.push("Thuốc điều trị:"); hasHeader = true; }
                    content.push(`+ ${drugData.name}: ${drugData.dose}`);
                }
            });
        }
    }

    // === 5. BỆNH KÈM (Đã sửa logic lấy thuốc) ===
    const comorContainer = document.getElementById("comorbidity-container");
    // Lấy các khung comorbidity-frame
    const frames = comorContainer.querySelectorAll(".comorbidity-frame");
    
    if (frames.length > 0) {
        let hasComorHeader = false;
        
        frames.forEach(frame => {
            // Tìm tên bệnh (input text đầu tiên trong frame)
            // Lưu ý: cấu trúc của bạn là .diagnosis-row -> .input-wrapper -> input
            const nameInput = frame.querySelector(".diagnosis-row input[placeholder='Tên bệnh']");
            const icdInput = frame.querySelector(".diagnosis-row input[placeholder='ICD']");
            
            let dzName = nameInput ? nameInput.value : "";
            let dzIcd = icdInput ? icdInput.value : "";

            if (dzName || dzIcd) {
                if (!hasComorHeader) {
                    content.push("\n--- BỆNH KÈM & ĐIỀU TRỊ KHÁC ---");
                    hasComorHeader = true;
                }
                content.push(`\n* ${dzName} ${dzIcd ? "("+dzIcd+")" : ""}:`);
                
                // Tìm các dòng thuốc (.rx-row) bên trong frame này
                const subRxRows = frame.querySelectorAll(".rx-row");
                subRxRows.forEach(row => {
                    const drugData = extractDrugFromRow(row);
                    if (drugData) {
                        content.push(`  - ${drugData.name}: ${drugData.dose}`);
                    }
                });
            }
        });
    }

    // Footer
    content.push(`\n(Ngày khám: ${new Date().toLocaleString('vi-VN')})`);
    preview.innerText = content.join("\n");

    // Xử lý ảnh (như cũ)
    const imgContainer = document.getElementById("export-preview-images");
    imgContainer.innerHTML = "";
    if (window.uploadedFiles && window.uploadedFiles['canvas_merged']) {
         let img = document.createElement('img');
         img.src = URL.createObjectURL(window.uploadedFiles['canvas_merged']);
         img.style.maxWidth = "100%";
         imgContainer.appendChild(img);
    }
    
    modal.style.display = "block";
}


function generateSummaryText() {
    let s = "";
    // Thông tin HC
    s += `--- THÔNG TIN BỆNH NHÂN ---\n`;
    s += `Họ tên: ${document.getElementById("pt-name").value}\n`;
    s += `Mã HS: ${document.getElementById("pt-id").value}\n`;
    s += `Năm sinh: ${document.getElementById("pt-yob").value}\n`;
    
    // Chẩn đoán
    s += `\n--- CHẨN ĐOÁN & ĐIỀU TRỊ ---\n`;
    s += `Chẩn đoán: ${document.getElementById("main-diag-name").value} (${document.getElementById("main-icd").value})\n`;
    
    // Thuốc đã chọn
    const rxRows = document.querySelectorAll("#main-rx-suggestions .rx-row");
    rxRows.forEach(row => {
        const chk = row.querySelector(".rx-check");
        if (chk && chk.checked) {
            let drugName = "";
            const select = row.querySelector("select");
            if (select) drugName = select.value;
            else drugName = row.querySelector("span").innerText;
            
            const dose = row.querySelector(".rx-dose").value;
            s += `- ${drugName}: ${dose}\n`;
        }
    });

    // Điểm số
    s += `\n--- ĐIỂM HOẠT ĐỘNG BỆNH ---\n`;
    const das = document.getElementById("das28-result").innerText;
    if(das !== "---") s += `DAS28: ${das}\n`;
    
    // VAS
    if(markerData.length > 0) {
        s += `Điểm đau (VAS) TB: ${(markerData.reduce((a,b)=>a+parseInt(b.vas),0)/markerData.length).toFixed(1)}\n`;
    }

    return s;
}

function copyToClipboard() {
    const text = document.getElementById("export-preview-text").innerText;
    navigator.clipboard.writeText(text).then(() => alert("Đã sao chép!"));
}

// --- TELEGRAM SENDING ---
async function sendToTelegram() {
    const ptID = document.getElementById("pt-id").value || "Unknown_ID";
    const text = document.getElementById("export-preview-text").innerText;

    // 1. Gửi Text
    try {
        await fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ chat_id: CHAT_ID, text: text })
        });
    } catch (e) { console.error("Text Error", e); }

    // 2. Gửi Ảnh (Canvas + Uploads)
    const allFiles = [];
    
    // Thêm Canvas Merged
    if (uploadedFiles['canvas_merged']) allFiles.push(uploadedFiles['canvas_merged']);
    
    // Thêm các file upload
    ['activity', 'damage', 'location'].forEach(k => {
        if(uploadedFiles[k]) allFiles.push(...uploadedFiles[k]);
    });

    if (allFiles.length === 0) {
        alert("Đã gửi văn bản (Không có ảnh).");
        return;
    }

    // Loop send photos
    let count = 0;
    for (const file of allFiles) {
        const formData = new FormData();
        formData.append("chat_id", CHAT_ID);
        formData.append("photo", file);
        formData.append("caption", `#${ptID}`); // Caption ID Bệnh nhân

        try {
            await fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendPhoto`, {
                method: 'POST',
                body: formData
            });
            count++;
        } catch (e) { console.error("Photo Error", e); }
    }

    alert(`Đã gửi xong thông tin và ${count} ảnh tới Telegram!`);
}