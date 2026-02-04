// Danh sách ICD Rheumatology (Mẫu rút gọn, bạn có thể thêm đủ 70-150 cái)
const ICD_DATA_RHEUMA = [
    // --- KHỚP (RHEUMATOLOGY) ---
    { code: "M05", name: "Viêm khớp dạng thấp (Huyết thanh +)", drugs: ["Methotrexate", "Hydroxychloroquine", "Corticosteroids", "NSAIDs"] },
    { code: "M06", name: "Viêm khớp dạng thấp khác", drugs: ["Methotrexate", "Sulfasalazine", "Corticosteroids"] },
    { code: "M32", name: "Lupus ban đỏ hệ thống", drugs: ["Hydroxychloroquine", "Corticosteroids", "Mycophenolate", "Azathioprine"] },
    { code: "M45", name: "Viêm cột sống dính khớp", drugs: ["NSAIDs", "Secukinumab", "Infliximab", "Sulfasalazine"] },
    { code: "M10", name: "Gout (Gút)", drugs: ["Colchicine", "Allopurinol", "Febuxostat", "NSAIDs", "Corticosteroids"] },
    { code: "M17", name: "Thoái hóa khớp gối", drugs: ["Paracetamol", "NSAIDs", "Glucosamine", "Diacerein"] },
    { code: "M16", name: "Thoái hóa khớp háng", drugs: ["Paracetamol", "NSAIDs"] },
    { code: "M47", name: "Thoái hóa cột sống", drugs: ["Eperisone", "NSAIDs", "Paracetamol", "Vitamin B"] },
    { code: "M81", name: "Loãng xương", drugs: ["Alendronate", "Zoledronic acid", "Calci + Vitamin D", "Ibandronate"] },
    
    // --- TIM MẠCH (CARDIOVASCULAR) ---
    { code: "I10", name: "Tăng huyết áp vô căn", drugs: ["Amlodipine", "Losartan", "Telmisartan", "Perindopril", "Bisoprolol"] },
    { code: "I20", name: "Cơn đau thắt ngực", drugs: ["Nitroglycerin", "Trimetazidine", "Bisoprolol", "Aspirin"] },
    { code: "I25", name: "Bệnh tim thiếu máu cục bộ mạn", drugs: ["Clopidogrel", "Atorvastatin", "Aspirin"] },
    { code: "I50", name: "Suy tim", drugs: ["Furosemide", "Spironolactone", "Dapagliflozin", "Sacubitril/Valsartan"] },
    { code: "I11", name: "Bệnh tim do tăng huyết áp", drugs: ["Perindopril", "Bisoprolol", "Indapamide", "Furosemide"] },
    { code: "I12", name: "Bệnh thận do tăng huyết áp", drugs: ["Losartan", "Amlodipine", "Furosemide"] },
    { code: "I20.0", name: "Đau thắt ngực không ổn định", drugs: ["Aspirin", "Clopidogrel", "Enoxaparin", "Nitroglycerin", "Atorvastatin"] },
    { code: "I21", name: "Nhồi máu cơ tim cấp", drugs: ["Aspirin", "Ticagrelor", "Morphine", "Metoprolol"] },
    { code: "I25.1", name: "Xơ vữa động mạch tim", drugs: ["Atorvastatin", "Rosuvastatin", "Aspirin"] },
    { code: "I26", name: "Thuyên tắc phổi", drugs: ["Rivaroxaban", "Enoxaparin", "Warfarin"] },
    { code: "I34", name: "Bệnh van hai lá không do thấp", drugs: ["Digoxin", "Furosemide", "Spironolactone"] },
    { code: "I35", name: "Bệnh van động mạch chủ", drugs: ["Captopril", "Furosemide"] },
    { code: "I42", name: "Bệnh cơ tim (Giãn nở/Phì đại)", drugs: ["Carvedilol", "Valsartan", "Spironolactone"] },
    { code: "I44", name: "Block nhĩ thất (Độ I, II, III)", drugs: ["Atropine", "Adrenaline"] },
    { code: "I47", name: "Nhịp nhanh kịch phát", drugs: ["Adenosine", "Verapamil", "Amiodarone"] },
    { code: "I48", name: "Rung nhĩ và Cuồng nhĩ", drugs: ["Digoxin", "Amiodarone", "Rivaroxaban", "Dabigatran"] },
    { code: "I49", name: "Loạn nhịp tim khác (Ngoại tâm thu)", drugs: ["Bisoprolol", "Amiodarone"] },
    { code: "I50.0", name: "Suy tim sung huyết", drugs: ["Furosemide", "Digoxin", "Enalapril"] },
    { code: "I70", name: "Xơ vữa động mạch ngoại biên", drugs: ["Cilostazol", "Atorvastatin", "Clopidogrel"] },
    { code: "I80", name: "Viêm tĩnh mạch huyết khối", drugs: ["Rivaroxaban", "Heparin"] },
    { code: "I83", name: "Giãn tĩnh mạch chi dưới", drugs: ["Daflon (Diosmin)", "Ginkgo Biloba"] },
    { code: "I95", name: "Hạ huyết áp tư thế", drugs: ["Midodrine", "Fludrocortisone"] },
    { code: "Q21", name: "Thông liên thất/Thông liên nhĩ", drugs: ["Furosemide", "Digoxin", "Sildenafil"] },
    { code: "R00.2", name: "Đánh trống ngực (Palpitations)", drugs: ["Propranolol", "Magnesium B6"] },

    // --- NỘI TIẾT (ENDOCRINE) ---
    { code: "E11", name: "Đái tháo đường type 2", drugs: ["Metformin", "Gliclazide", "Insulin", "Dapagliflozin", "Sitagliptin"] },
    { code: "E78", name: "Rối loạn chuyển hóa Lipid", drugs: ["Atorvastatin", "Rosuvastatin", "Fenofibrate"] },
    { code: "E05", name: "Nhiễm độc giáp (Cường giáp)", drugs: ["Thiamazole", "PTU", "Propranolol"] },
    { code: "E03", name: "Suy giáp", drugs: ["Levothyroxine"] },

    // --- TIÊU HÓA (GASTROINTESTINAL) ---
    { code: "K20", name: "Viêm thực quản", drugs: ["PPIs", "Gaviscon", "Sucralfate"] },
    { code: "K21.0", name: "Trào ngược dạ dày thực quản (GERD)", drugs: ["PPIs", "Domperidone", "Gaviscon"] },
    { code: "K25", name: "Loét dạ dày", drugs: ["PPIs", "Misoprostol", "Phosphalugel"] },
    { code: "K26", name: "Loét tá tràng", drugs: ["PPIs", "Clarithromycin", "Amoxicillin"] },
    { code: "K29.5", name: "Viêm dạ dày mạn tính", drugs: ["PPIs", "Rebamipide", "Drotaverine"] },
    { code: "K30", name: "Chứng khó tiêu chức năng", drugs: ["Itopride", "Simethicone", "Men tiêu hóa"] },
    { code: "K31.8", name: "Liệt dạ dày", drugs: ["Domperidone", "Metoclopramide"] },
    { code: "K52.9", name: "Viêm dạ dày ruột nhiễm khuẩn", drugs: ["Ciprofloxacin", "Diosmectite", "Oresol"] },
    { code: "K57", name: "Túi thừa đại tràng", drugs: ["Ciprofloxacin", "Metronidazole", "Trimebutine"] },
    { code: "K58", name: "Hội chứng ruột kích thích (IBS)", drugs: ["Mebeverine", "Trimebutine", "Loperamide"] },
    { code: "K59.0", name: "Táo bón mạn tính", drugs: ["Macrogol", "Lactulose", "Bisacodyl"] },
    { code: "K62.5", name: "Xuất huyết hậu môn trực tràng", drugs: ["Daflon", "Adrenoxyl"] },
    { code: "K70", name: "Bệnh gan do rượu", drugs: ["Silymarin", "Vitamin nhóm B", "Ademethionine"] },
    { code: "K71", name: "Tổn thương gan do thuốc", drugs: ["L-Ornithine L-Aspartate", "Silymarin"] },
    { code: "K74", name: "Xơ gan", drugs: ["Spironolactone", "Furosemide", "Lactulose"] },
    { code: "K75.0", name: "Áp xe gan", drugs: ["Ceftriaxone", "Metronidazole"] },
    { code: "K76.0", name: "Gan nhiễm mỡ không do rượu", drugs: ["Vitamin E", "Atorvastatin", "Ursodeoxycholic acid"] },
    { code: "K80", name: "Sỏi mật", drugs: ["Ursodeoxycholic acid", "Drotaverine", "Alverine"] },
    { code: "K81", name: "Viêm túi mật", drugs: ["Cefotaxime", "Alverine"] },
    { code: "K85", name: "Viêm tụy cấp", drugs: ["Truyền dịch", "Somatostatin", "PPIs"] },

    // --- HÔ HẤP (RESPIRATORY) ---
    { code: "J44", name: "Bệnh phổi tắc nghẽn mạn tính (COPD)", drugs: ["Salbutamol", "Ipratropium", "Corticosteroids", "Acetylcysteine"] },
    { code: "J45", name: "Hen phế quản", drugs: ["Salbutamol", "Symbicort", "Montelukast"] },
    { code: "J18", name: "Viêm phổi", drugs: ["Amoxicillin/Clavulanate", "Levofloxacin", "Cefuroxime", "Azithromycin"] },

    // --- THẦN KINH (NEUROLOGY) ---
    { code: "G44", name: "Đau đầu / Căng thẳng", drugs: ["Paracetamol", "Ginkgo Biloba", "Magnesium B6"] },
    { code: "H81", name: "Rối loạn tiền đình", drugs: ["Betahistine", "Cinnarizine", "Acetylleucine (Tanganil)"] },
    { code: "N39", name: "Nhiễm khuẩn tiết niệu", drugs: ["Ciprofloxacin", "Levofloxacin", "Cefixime"] }
    
    // --> BẠN CÓ THỂ COPY DÒNG DƯỚI VÀ PASTE THÊM ĐỂ TỰ NHẬP TIẾP:
    // { code: "MÃ_ICD", name: "TÊN_BỆNH", drugs: ["THUỐC_1", "THUỐC_2", "THUỐC_3"] },
];

// Danh sách Thuốc Gom Nhóm
const DRUG_GROUPS = {
    "NSAIDs": ["Etoricoxib", "Celecoxib", "Meloxicam", "Ibuprofen", "Diclofenac", "Naproxen"],
    "Corticosteroids": ["Methylprednisolone", "Prednisolone", "Hydrocortisone", "Dexamethasone"],
    "PPIs": ["Esomeprazole", "Omeprazole", "Rabeprazole", "Pantoprazole", "Lansoprazole"], 
    "DMARDs sinh học": ["Infliximab", "Adalimumab", "Tocilizumab", "Rituximab", "Secukinumab"]
};

// Dữ liệu triệu chứng SLEDAI (Mẫu)
const SLEDAI_ITEMS = [
    { name: "Co giật", score: 8 }, { name: "Loạn thần", score: 8 },
    { name: "Hội chứng não thực tổn", score: 8 }, { name: "Rối loạn thị lực", score: 8 },
    { name: "Tổn thương thần kinh sọ", score: 8 }, { name: "Tai biến mạch máu não", score: 8 },
    { name: "Viêm mạch", score: 8 }, { name: "Viêm khớp", score: 4 },
    { name: "Viêm cơ", score: 4 }, { name: "Trụ niệu", score: 4 },
    { name: "Hồng niệu", score: 4 }, { name: "Protein niệu >0.5g", score: 4 },
    { name: "Pyuria (Bạch cầu niệu)", score: 4 }, { name: "Ban mới", score: 2 },
    { name: "Rụng tóc", score: 2 }, { name: "Loét niêm mạc", score: 2 },
    { name: "Viêm màng phổi", score: 2 }, { name: "Viêm màng ngoài tim", score: 2 },
    { name: "Giảm bổ thể thấp", score: 2 }, { name: "Tăng DNA binding", score: 2 },
    { name: "Sốt", score: 1 }, { name: "Giảm tiểu cầu", score: 1 },
    { name: "Giảm bạch cầu", score: 1 }
];

// Dữ liệu cơ quan tổn thương
const ORGAN_DAMAGE_LIST = [
    "Da & Niêm mạc", "Cơ xương khớp", "Thận", "Thần kinh", "Tim mạch", "Hô hấp", "Huyết học", "Tiêu hóa", "Mắt"
];