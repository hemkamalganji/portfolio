export const projects = [{
        title: 'Hybrid Multi-Modal AI Framework for Early Disease Detection and Personalized Treatment Recommendation',
        cat: 'Healthcare AI research · PCDS 2026, Singapore · Paper ID 118',
        img: ['talk'],
        flow: ['T1-weighted MRI + clinical data', 'Separate encoders', 'Feature concatenation', 'CN / MCI / AD', 'Rule-based care pathway'],
        rows: [
            ['Problem', 'Early staging of Alzheimer’s disease: cognitively normal (CN), mild cognitive impairment (MCI) and Alzheimer’s disease (AD).'],
            ['Dataset and inputs', 'OASIS-3 pilot of 90 imaging sessions, 30 per group: brain MRI and clinical information.'],
            ['Architecture', 'An image encoder and a clinical encoder, joined by intermediate feature-level fusion.'],
            ['Methodology', 'Compared unimodal and multimodal models; a rule-based prototype suggests monitoring or specialist referral.'],
            ['Preliminary results', 'Best test accuracy 57.1% (macro-F1 0.524) for the multimodal model on 14 sessions, vs 35.7% for MRI-only in the same run. Not statistically significant, not clinically validated. Clinical scores such as CDR and MMSE may have been inputs, and they relate closely to the stage labels.'],
            ['Technologies', 'Python, PyTorch, multimodal fusion, MRI processing']
        ]
    },
    {
        title: 'Indian Sign Language Translation Using Deep Learning',
        cat: 'M.Tech academic research project · 2026 to present',
        img: ['isl-compare', 'isl-cm'],
        flow: ['Sign images / fingerspelling segments', 'ResNet-18 features', 'BiLSTM', 'CTC decoding', 'Text'],
        rows: [
            ['Problem', 'Recognise Indian Sign Language, working towards continuous sign language recognition and translation.'],
            ['Two tasks', 'Static classification assigns one of 36 labels (letters, numbers) to a single image. Continuous recognition reads a sequence without knowing where each sign starts or ends.'],
            ['Datasets', 'About 36,000 ISL images for static signs; ISL-FS (1,308 segments) for fingerspelling.'],
            ['Architecture', 'Static: ResNet-18, ResNet-50, ConvNeXt-Tiny. Continuous: ResNet-18 + BiLSTM trained with CTC loss (the diagram shows this model).'],
            ['Methodology', 'Duplicate removal, augmentation and a blocked test split to reduce near-duplicate leakage.'],
            ['Static results', 'ConvNeXt-Tiny performed best: 99.49% test accuracy, 99.50% macro-F1.'],
            ['Continuous results', '6.25% validation character error rate (CER); 23.2% signer-independent CER (lower is better).'],
            ['Technologies', 'Python, PyTorch, ConvNeXt, ResNet, BiLSTM, CTC, computer vision']
        ]
    }
]
export const skills = { 'Programming': ['Python'], 'AI and ML': ['Machine Learning', 'Deep Learning', 'Generative AI', 'Data Science'], 'Deep learning': ['PyTorch', 'CNN', 'ResNet', 'BiLSTM', 'Transformers'], 'Research areas': ['Multimodal AI', 'Medical Image Processing', 'MRI', 'Sign Language Recognition', 'Healthcare AI'] }
export const edu = [
    ['2025 to present', 'M.Tech, Artificial Intelligence and Data Science', 'Mahindra University, Hyderabad · CGPA 7.2/10 (till 2nd semester)'],
    ['2021 to 2025', 'B.Tech, Computer Science and Business Systems', 'GITAM University, Bengaluru · CGPA 8.45/10'],
    ['2019 to 2021', 'Intermediate, MPC', 'Sri Vishnu Junior College, Guntur · 922/1000'],
    ['2019', 'SSC', 'Indus High School, Kurnool · CGPA 9.3/10']
]