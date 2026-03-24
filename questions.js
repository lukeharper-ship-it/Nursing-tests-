// NCLEX-Style Nursing Exam Questions - Modules 5 & 6
const examQuestions = [
    // MODULE 5: CARDIAC - Questions 1-22
    {
        id: 1,
        module: "Module 5: Cardiac",
        question: "A nurse is caring for a 58-year-old client with a family history of coronary artery disease. The client's lipid panel shows total cholesterol 245 mg/dL, LDL 160 mg/dL, HDL 35 mg/dL, and triglycerides 220 mg/dL. Which modifiable risk factor should the nurse prioritize in the teaching plan?",
        options: [
            "A) Family history of heart disease",
            "B) Age and gender",
            "C) Low HDL cholesterol through diet and exercise",
            "D) Genetic predisposition to hyperlipidemia"
        ],
        correctAnswer: 2, // Index of correct answer (0-based)
        explanation: "HDL can be increased through lifestyle modifications (exercise, diet). Family history, age, and genetics are non-modifiable."
    },
    {
        id: 2,
        module: "Module 5: Cardiac",
        question: "A client is prescribed atorvastatin (Lipitor) 40 mg daily for hyperlipidemia. Which statement by the client indicates a need for further teaching?",
        options: [
            "A) \"I should take this medication in the evening.\"",
            "B) \"I'll drink grapefruit juice with breakfast to stay healthy.\"",
            "C) \"I need to report any unexplained muscle pain to my doctor.\"",
            "D) \"I'll need periodic blood tests to check my liver function.\""
        ],
        correctAnswer: 1,
        explanation: "Grapefruit juice inhibits the enzyme that metabolizes statins, increasing the risk of toxicity and rhabdomyolysis."
    },
    {
        id: 3,
        module: "Module 5: Cardiac",
        question: "A 62-year-old client with metabolic syndrome asks the nurse, \"What does this diagnosis mean for my health?\" Which response by the nurse is most appropriate?",
        options: [
            "A) \"You have diabetes and will need insulin therapy.\"",
            "B) \"You have a cluster of conditions that significantly increase your risk for heart disease, stroke, and diabetes.\"",
            "C) \"This means you need to lose weight immediately or you'll have a heart attack.\"",
            "D) \"It's a temporary condition that will resolve with medication.\""
        ],
        correctAnswer: 1,
        explanation: "This accurately describes metabolic syndrome and its implications without causing undue alarm."
    },
    {
        id: 4,
        module: "Module 5: Cardiac",
        question: "A client with a history of atherosclerosis suddenly develops right-sided weakness, slurred speech, and facial drooping. What is the nurse's priority action?",
        options: [
            "A) Document the findings in the medical record",
            "B) Notify the healthcare provider immediately and note the time of symptom onset",
            "C) Assist the client to a comfortable position and monitor vital signs",
            "D) Administer prescribed PRN pain medication"
        ],
        correctAnswer: 1,
        explanation: "These are signs of stroke (complication of atherosclerosis). Time of onset is critical for thrombolytic therapy eligibility (within 3-4.5 hours)."
    },
    {
        id: 5,
        module: "Module 5: Cardiac",
        question: "A nurse is teaching a client newly diagnosed with hypertension (BP 156/94 mmHg). The client states, \"I feel fine, so I don't understand why I need medication.\" What is the nurse's best response?",
        options: [
            "A) \"You must take the medication because your doctor prescribed it.\"",
            "B) \"High blood pressure often has no symptoms but can damage your heart, kidneys, and blood vessels over time.\"",
            "C) \"If you exercise more, you won't need the medication.\"",
            "D) \"Your blood pressure isn't that high, so you probably don't need medication.\""
        ],
        correctAnswer: 1,
        explanation: "This educates the client about the \"silent killer\" nature of hypertension and the importance of treatment to prevent end-organ damage."
    },
    {
        id: 6,
        module: "Module 5: Cardiac",
        question: "A client with chronic hypertension is prescribed lisinopril (an ACE inhibitor). Which finding should the nurse report to the healthcare provider immediately?",
        options: [
            "A) Blood pressure 128/78 mmHg",
            "B) Persistent dry cough",
            "C) Angioedema with lip and tongue swelling",
            "D) Dizziness when standing up quickly"
        ],
        correctAnswer: 2,
        explanation: "Angioedema is a life-threatening adverse effect of ACE inhibitors requiring immediate discontinuation and emergency treatment."
    },
    {
        id: 7,
        module: "Module 5: Cardiac",
        question: "A client with uncontrolled hypertension for 15 years is admitted with shortness of breath and crackles in the lung bases. The nurse recognizes these findings as most likely indicating:",
        options: [
            "A) Pneumonia from immunosuppression",
            "B) Left ventricular hypertrophy leading to heart failure",
            "C) Pulmonary embolism from immobility",
            "D) Chronic obstructive pulmonary disease"
        ],
        correctAnswer: 1,
        explanation: "Prolonged hypertension causes left ventricular hypertrophy, leading to left-sided heart failure with pulmonary congestion (crackles, dyspnea)."
    },
    {
        id: 8,
        module: "Module 5: Cardiac",
        question: "A nurse is analyzing a client's ECG strip and notes a regular rhythm with a rate of 58 bpm, normal P waves before each QRS complex, and a PR interval of 0.18 seconds. How should the nurse interpret this rhythm?",
        options: [
            "A) Normal sinus rhythm with no intervention needed",
            "B) Sinus bradycardia; assess the client for symptoms",
            "C) First-degree AV block; prepare for pacemaker insertion",
            "D) Sinus arrhythmia; administer atropine"
        ],
        correctAnswer: 1,
        explanation: "Rate <60 is bradycardia. The nurse should assess if the client is symptomatic (dizziness, hypotension, chest pain) before intervening."
    },
    {
        id: 9,
        module: "Module 5: Cardiac",
        question: "A client's ECG shows ST segment elevation in leads II, III, and aVF. The nurse recognizes this finding indicates:",
        options: [
            "A) Anterior wall myocardial infarction",
            "B) Inferior wall myocardial infarction",
            "C) Normal variant in athletic individuals",
            "D) Left ventricular hypertrophy"
        ],
        correctAnswer: 1,
        explanation: "Leads II, III, and aVF reflect the inferior wall of the heart. ST elevation indicates acute MI requiring immediate intervention."
    },
    {
        id: 10,
        module: "Module 5: Cardiac",
        question: "A nurse notices 60-cycle interference (artifact) on a client's ECG monitor. What is the most appropriate initial action?",
        options: [
            "A) Document the finding as atrial fibrillation",
            "B) Administer antiarrhythmic medication",
            "C) Check for loose or disconnected electrodes and electrical equipment",
            "D) Prepare for cardioversion"
        ],
        correctAnswer: 2,
        explanation: "60-cycle interference is artifact from electrical equipment or poor electrode contact, not a true arrhythmia."
    },
    {
        id: 11,
        module: "Module 5: Cardiac",
        question: "A 55-year-old client with a history of smoking, diabetes, and hyperlipidemia reports substernal chest pressure that radiates to the jaw, occurring with exertion and relieved by rest. What should the nurse suspect?",
        options: [
            "A) Gastroesophageal reflux disease (GERD)",
            "B) Stable angina from coronary artery disease",
            "C) Acute myocardial infarction",
            "D) Anxiety attack"
        ],
        correctAnswer: 1,
        explanation: "Classic angina pattern: exertional chest pain relieved by rest, with multiple CAD risk factors (smoking, diabetes, hyperlipidemia)."
    },
    {
        id: 12,
        module: "Module 5: Cardiac",
        question: "A client arrives in the emergency department with crushing chest pain. The nurse notes ST segment elevation on the ECG. Which laboratory value is most important to monitor for confirming myocardial infarction?",
        options: [
            "A) Complete blood count (CBC)",
            "B) Troponin I or T levels",
            "C) Serum electrolytes",
            "D) Blood glucose level"
        ],
        correctAnswer: 1,
        explanation: "Troponin is the most specific and sensitive marker for myocardial damage, remaining elevated for up to 2 weeks."
    },
    {
        id: 13,
        module: "Module 5: Cardiac",
        question: "A client with acute coronary syndrome is prescribed nitroglycerin, morphine, oxygen, and aspirin. The client asks, \"Why do I need aspirin?\" What is the nurse's best response?",
        options: [
            "A) \"Aspirin reduces your fever and pain.\"",
            "B) \"Aspirin prevents blood clot formation and reduces the size of the blockage in your coronary artery.\"",
            "C) \"Aspirin lowers your blood pressure.\"",
            "D) \"Aspirin helps you breathe better.\""
        ],
        correctAnswer: 1,
        explanation: "Aspirin inhibits platelet aggregation, preventing clot extension in acute coronary syndrome."
    },
    {
        id: 14,
        module: "Module 5: Cardiac",
        question: "A client with a 6 cm abdominal aortic aneurysm (AAA) reports sudden severe back pain and dizziness. The nurse notes blood pressure 88/50 mmHg and a rapid, weak pulse. What is the priority nursing action?",
        options: [
            "A) Administer prescribed pain medication",
            "B) Place the client in Trendelenburg position",
            "C) Notify the healthcare provider immediately and prepare for emergency surgery",
            "D) Apply firm abdominal pressure to control bleeding"
        ],
        correctAnswer: 2,
        explanation: "These are signs of AAA rupture, a life-threatening emergency requiring immediate surgical intervention. Never palpate a suspected AAA."
    },
    {
        id: 15,
        module: "Module 5: Cardiac",
        question: "A nurse is assessing a client with peripheral arterial disease (PAD). Which finding is most characteristic of PAD?",
        options: [
            "A) Edema that worsens throughout the day",
            "B) Pain in the legs that occurs with walking and is relieved by rest (intermittent claudication)",
            "C) Warm, reddened extremities",
            "D) Superficial varicose veins"
        ],
        correctAnswer: 1,
        explanation: "Intermittent claudication is the hallmark symptom of PAD, caused by inadequate arterial blood flow during exercise."
    },
    {
        id: 16,
        module: "Module 5: Cardiac",
        question: "A client with chronic venous insufficiency has a venous stasis ulcer on the medial ankle. Which intervention should the nurse include in the care plan?",
        options: [
            "A) Keep the affected leg in a dependent position",
            "B) Apply compression stockings and elevate the legs above heart level",
            "C) Restrict fluid intake to reduce edema",
            "D) Apply warm compresses to increase circulation"
        ],
        correctAnswer: 1,
        explanation: "Compression and elevation promote venous return, reduce edema, and facilitate healing of venous ulcers."
    },
    {
        id: 17,
        module: "Module 5: Cardiac",
        question: "A client receiving heparin infusion for deep vein thrombosis (DVT) has an aPTT of 110 seconds (control 30 seconds). What is the nurse's priority action?",
        options: [
            "A) Continue the current infusion rate",
            "B) Increase the heparin infusion rate",
            "C) Stop the infusion and notify the healthcare provider",
            "D) Administer protamine sulfate immediately"
        ],
        correctAnswer: 2,
        explanation: "Therapeutic aPTT is 1.5-2 times control (45-60 seconds). 110 seconds indicates excessive anticoagulation and bleeding risk."
    },
    {
        id: 18,
        module: "Module 5: Cardiac",
        question: "A nurse is teaching a client being discharged on warfarin (Coumadin) therapy. Which statement by the client indicates understanding?",
        options: [
            "A) \"I can take aspirin for headaches while on this medication.\"",
            "B) \"I'll eat lots of spinach and kale to stay healthy.\"",
            "C) \"I'll use an electric razor and soft toothbrush to prevent bleeding.\"",
            "D) \"I don't need follow-up blood tests once my dose is stable.\""
        ],
        correctAnswer: 2,
        explanation: "Safety measures to prevent bleeding are essential. Aspirin increases bleeding risk, green leafy vegetables (vitamin K) interfere with warfarin, and regular INR monitoring is required."
    },
    {
        id: 19,
        module: "Module 5: Cardiac",
        question: "A client on warfarin therapy has an INR of 5.5. The client reports no bleeding. What is the nurse's priority action?",
        options: [
            "A) Administer vitamin K as prescribed",
            "B) Continue warfarin at the current dose",
            "C) Hold the warfarin and notify the healthcare provider",
            "D) Administer protamine sulfate"
        ],
        correctAnswer: 2,
        explanation: "Therapeutic INR is 2-3 (2-3.5 for mechanical valves). 5.5 indicates high bleeding risk. Hold warfarin and notify provider. Vitamin K may be ordered. Protamine reverses heparin, not warfarin."
    },
    {
        id: 20,
        module: "Module 5: Cardiac",
        question: "A client with left-sided heart failure is experiencing severe dyspnea and pink, frothy sputum. Oxygen saturation is 84%. What is the nurse's immediate priority?",
        options: [
            "A) Document the findings",
            "B) Place the client in high Fowler's position and administer high-flow oxygen",
            "C) Administer prescribed diuretic medication",
            "D) Restrict fluid intake"
        ],
        correctAnswer: 1,
        explanation: "This is acute pulmonary edema. Positioning and oxygenation are immediate priorities to support breathing before medication administration."
    },
    {
        id: 21,
        module: "Module 5: Cardiac",
        question: "A nurse is caring for a client with heart failure. Which laboratory result is most important to monitor?",
        options: [
            "A) Hemoglobin and hematocrit",
            "B) BNP (B-type natriuretic peptide)",
            "C) White blood cell count",
            "D) Serum albumin"
        ],
        correctAnswer: 1,
        explanation: "BNP is released when ventricles are stretched (fluid overload). Elevated BNP indicates worsening heart failure and guides treatment."
    },
    {
        id: 22,
        module: "Module 5: Cardiac",
        question: "A client taking digoxin 0.25 mg daily reports nausea, vomiting, and seeing yellow-green halos around lights. The nurse checks the apical pulse and finds it to be 52 bpm. What is the priority nursing action?",
        options: [
            "A) Administer the digoxin as scheduled",
            "B) Hold the digoxin and notify the healthcare provider",
            "C) Give an antiemetic for the nausea",
            "D) Increase the digoxin dose"
        ],
        correctAnswer: 1,
        explanation: "These are classic signs of digitalis toxicity. Hold the medication, check digoxin level, and notify provider. Bradycardia increases toxicity risk."
    },
    
    // MODULE 6: RESPIRATORY - Questions 23-30
    {
        id: 23,
        module: "Module 6: Respiratory",
        question: "A client with COPD has oxygen saturation of 88% on room air. The healthcare provider prescribes oxygen at 2 L/min via nasal cannula. The client asks, \"Why can't I have more oxygen?\" What is the nurse's best response?",
        options: [
            "A) \"More oxygen would be too expensive.\"",
            "B) \"High oxygen levels can suppress your drive to breathe because your body has adapted to higher CO2 levels.\"",
            "C) \"You don't need more oxygen; 88% is normal for you.\"",
            "D) \"More oxygen would dry out your nasal passages.\""
        ],
        correctAnswer: 1,
        explanation: "COPD clients may have hypoxic drive; excessive oxygen can suppress respiratory drive, leading to respiratory failure."
    },
    {
        id: 24,
        module: "Module 6: Respiratory",
        question: "A client with asthma arrives in the emergency department with severe dyspnea, inability to speak in full sentences, and decreased breath sounds. What is the nurse's priority assessment?",
        options: [
            "A) Obtain a detailed medical history",
            "B) Assess peak expiratory flow rate",
            "C) Evaluate airway, breathing, circulation, and oxygen saturation",
            "D) Administer nebulizer treatment first, then assess"
        ],
        correctAnswer: 2,
        explanation: "This is a severe asthma exacerbation (status asthmaticus). ABC assessment is priority. Decreased breath sounds may indicate impending respiratory failure."
    },
    {
        id: 25,
        module: "Module 6: Respiratory",
        question: "A client with obstructive sleep apnea is prescribed CPAP therapy. Which statement by the client indicates a need for further teaching?",
        options: [
            "A) \"I should use my CPAP machine every night while sleeping.\"",
            "B) \"CPAP will help prevent complications like high blood pressure and heart problems.\"",
            "C) \"I can stop using CPAP once I lose weight.\"",
            "D) \"I need to clean my CPAP mask and tubing regularly.\""
        ],
        correctAnswer: 2,
        explanation: "While weight loss may improve OSA, clients should not discontinue CPAP without provider guidance. Untreated OSA has serious cardiovascular consequences."
    },
    {
        id: 26,
        module: "Module 6: Respiratory",
        question: "A nurse is caring for a client with suspected active tuberculosis. Which action is the priority?",
        options: [
            "A) Administer prescribed antibiotics immediately",
            "B) Place the client in a negative-pressure airborne isolation room",
            "C) Obtain sputum cultures",
            "D) Educate the client about medication compliance"
        ],
        correctAnswer: 1,
        explanation: "Airborne precautions are the priority to prevent transmission. TB is spread via airborne droplet nuclei requiring N95 respirator and negative-pressure room."
    },
    {
        id: 27,
        module: "Module 6: Respiratory",
        question: "A client with a chest tube for pneumothorax suddenly becomes dyspneic with tracheal deviation to the left, distended neck veins, and absent breath sounds on the right. What should the nurse suspect?",
        options: [
            "A) The chest tube is functioning properly",
            "B) Tension pneumothorax requiring immediate intervention",
            "C) Pleural effusion developing",
            "D) Normal findings after chest tube insertion"
        ],
        correctAnswer: 1,
        explanation: "Tracheal deviation, respiratory distress, and absent breath sounds indicate tension pneumothorax, a life-threatening emergency requiring immediate needle decompression."
    },
    {
        id: 28,
        module: "Module 6: Respiratory",
        question: "A client's chest tube drainage system has tipped over and the water seal chamber is dry. What is the nurse's immediate action?",
        options: [
            "A) Clamp the chest tube immediately",
            "B) Add sterile water to the water seal chamber to the 2 cm mark",
            "C) Remove the chest tube",
            "D) Call the healthcare provider before taking action"
        ],
        correctAnswer: 1,
        explanation: "The water seal must be restored immediately to prevent pneumothorax. Never clamp a chest tube except for brief assessment or bottle change."
    },
    {
        id: 29,
        module: "Module 6: Respiratory",
        question: "A client's arterial blood gas results are: pH 7.32, PaCO2 52 mmHg, HCO3 24 mEq/L, PaO2 78 mmHg. The nurse interprets these findings as:",
        options: [
            "A) Respiratory acidosis, uncompensated",
            "B) Metabolic acidosis, uncompensated",
            "C) Respiratory alkalosis, partially compensated",
            "D) Metabolic alkalosis, fully compensated"
        ],
        correctAnswer: 0,
        explanation: "pH <7.35 (acidosis), PaCO2 >45 (respiratory cause), HCO3 normal (uncompensated). Common in COPD, hypoventilation, or respiratory depression."
    },
    {
        id: 30,
        module: "Module 6: Respiratory",
        question: "A client with pneumonia has temperature 102.8°F (39.3°C), productive cough with yellow-green sputum, and crackles in the right lower lobe. Which nursing intervention is the priority?",
        options: [
            "A) Administer antipyretic medication",
            "B) Encourage fluid intake of 2-3 liters per day",
            "C) Obtain sputum culture before initiating antibiotic therapy",
            "D) Teach coughing and deep breathing exercises"
        ],
        correctAnswer: 2,
        explanation: "Sputum culture must be obtained before antibiotics to identify the causative organism and ensure appropriate antibiotic selection. Antibiotics alter culture results."
    }
];
