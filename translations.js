const TRANSLATIONS = {
    tr: {
        title: "AI Model Karşılaştırma - Dinamik Dashboard",
        badge: "AI MODEL KARŞILAŞTIRMA",
        heading: "LLM Başarım Analizi",
        subtitle: "Karşılaştırmak istediğiniz modelleri seçin. Veri bulunmayan satırlar otomatik olarak gizlenir.",
        attributionPrefix: "Temel veri kaynağı:",
        selectModels: "Modelleri Seçin",
        selectAll: "Hepsini Seç",
        clearSelection: "Temizle",
        emptyState: "Lütfen karşılaştırmak için en az bir model seçin.",
        winCountTitle: "Birincilik Sayısı (Win Count)",
        winCountSubtitle: "Seçilen modeller arasında en yüksek puanı alma sayısı (Fable dahil edilmemiştir)",
        footerCopy: "&copy; 2026 - AI Model Karşılaştırma Platformu",
        footerAttribution: "Bu çalışma Prof. Dr. Oğuz Ergin'in \"ai-model-timeline\" projesinden esinlenerek ve atıf yapılarak geliştirilmiştir.",
        benchmark: "Benchmark",
        themeToggle: "Açık Tema",
        langToggle: "English"
    },
    en: {
        title: "AI Model Comparison - Dynamic Dashboard",
        badge: "AI MODEL COMPARISON",
        heading: "LLM Performance Analysis",
        subtitle: "Select the models you want to compare. Rows with no data for selected models are automatically hidden.",
        attributionPrefix: "Base data source:",
        selectModels: "Select Models",
        selectAll: "Select All",
        clearSelection: "Clear",
        emptyState: "Please select at least one model to compare.",
        winCountTitle: "Win Count",
        winCountSubtitle: "Number of times taking the highest score among selected models (Fable excluded)",
        footerCopy: "&copy; 2026 - AI Model Comparison Platform",
        footerAttribution: "This project is inspired by and attributes Prof. Dr. Oğuz Ergin's \"ai-model-timeline\" project.",
        benchmark: "Benchmark",
        themeToggle: "Koyu Tema",
        langToggle: "Türkçe",
        
        // Strings mapped from data.js
        "YAZILIM GELİŞTİRME / KODLAMA": "SOFTWARE DEVELOPMENT / CODING",
        "GENEL BİLGİ & AKIL YÜRÜTME": "GENERAL KNOWLEDGE & REASONING",
        "UZUN BAĞLAM (1M Token)": "LONG CONTEXT (1M Tokens)",
        "EYLEMCİ / BİLGİSAYAR KULLANIMI": "AGENTIC / COMPUTER USE",
        "SİBER GÜVENLİK": "CYBERSECURITY",
        "9 Haz 26": "Jun 9, 26",
        "Nis 26": "Apr 26",
        "16 Nis 26": "Apr 16, 26",
        "5 Şub 26": "Feb 5, 26",
        "24 Kas 25": "Nov 24, 25",
        "17 Şub 26": "Feb 17, 26",
        "23 Nis 26": "Apr 23, 26",
        "5 Mar 26": "Mar 5, 26",
        "19 May 26": "May 19, 26",
        "28 May 26": "May 28, 26",
        "17 Ara 25": "Dec 17, 25",
        "19 Şub 26": "Feb 19, 26",
        "18 Kas 25": "Nov 18, 25",
        "24 Nis 26": "Apr 24, 26",
        "1 Ara 25": "Dec 1, 25",
        "26 Ara 24": "Dec 26, 24",
        "Tem 25": "Jul 25",

        // Tooltips
        "Gerçek GitHub issueları; model kodu düzeltip testlerden geçirmeli.": "Real GitHub issues; model must fix code and pass tests.",
        "SWE-bench'in daha zor pro sürümü; gerçek yazılım mühendisliği görevleri.": "Harder pro version of SWE-bench; real software engineering tasks.",
        "Çok dilli kod düzenleme sınavı: Python, Rust, C++, Go, JS.": "Multilingual code editing exam: Python, Rust, C++, Go, JS.",
        "Görsel ve kod içeren çok kipli yazılım mühendisliği görevleri.": "Multimodal software engineering tasks with images and code.",
        "Karmaşık terminal görevleri; kabuk komutları ve dosya işlemleri gerektirir.": "Complex terminal tasks; requires shell commands and file operations.",
        "Eylemci terminal kodlama görevleri (modeller kendi resmi CLI ajanlarıyla ölçülmüştür).": "Agentic terminal coding tasks (models measured with their official CLI agents).",
        "Sınır seviyesi zorlukta eylemci kodlama görevleri (Diamond alt kümesi, xhigh ayarı).": "Frontier-difficulty agentic coding tasks (Diamond subset, xhigh setting).",
        "Görsel bilgi işi görevleri; PDF tabanlı belgeler üzerinde araçsız çalışma.": "Visual knowledge work tasks; working on PDF-based documents without tools.",
        "Biyoloji gizem vakaları; zor alt küme.": "Biology mystery cases; hard subset.",
        "Biyoloji gizem vakaları; insanlar tarafından çözülmüş alt küme.": "Biology mystery cases; human-solved subset.",
        "Sağlık profesyonelleri tarafından hazırlanan tıbbi soru ve vaka değerlendirmeleri.": "Medical questions and case evaluations prepared by health professionals.",
        "Araç kullanımı ve otomasyon iş akışlarını ölçen eylemci sınav.": "Agentic exam measuring tool use and automation workflows.",
        "Hukuki araştırma, analiz ve belge işleme görevlerinde eylemci performans.": "Agentic performance on legal research, analysis, and document processing tasks.",
        "Gerçek dünya güvenlik açığı analiz ve istismar yetenek ölçümü (yetenek yüzdesi).": "Real-world vulnerability analysis and exploitation capability measurement (capability percentage).",
        "Model eğitim kesiminden sonra toplanan yarışmacı programlama problemleri.": "Competitive programming problems collected after model training cutoff.",
        "Codeforces yarışmacı programlama problemlerini çözerek kazanılan Elo puanı.": "Elo rating gained by solving Codeforces competitive programming problems.",
        "14 disiplinde 12 bin çok seçmeli soru, MMLU'dan zor.": "12K multiple-choice questions across 14 disciplines, harder than MMLU.",
        "198 doktora seviyesi bilim sorusu (biyoloji, fizik, kimya).": "198 PhD-level science questions (biology, physics, chemistry).",
        "100'den fazla alanda uzmanlar tarafından yazılmış 3000 soru; mevcut yapay zekâları yenmek için tasarlandı.": "3000 questions written by experts in over 100 fields; designed to beat current AI.",
        "Tek doğru yanıtı olan kısa bilgi soruları; halüsinasyon testi.": "Short factual questions with a single correct answer; hallucination test.",
        "Çince bilgi soruları için halüsinasyon testi.": "Hallucination test for Chinese factual questions.",
        "Amerikan Davetli Matematik Sınavı; 15 zorlu lise matematik problemi (araç yok).": "American Invitational Mathematics Examination; 15 tough high school math problems (no tools).",
        "ABD Matematik Olimpiyatı; 6 ispat sorusu, 2 gün, cevap değil tam ispat yazılmalı (en zor lise matematik sınavı).": "USA Math Olympiad; 6 proof questions, 2 days, must write full proof not just answer (hardest high school math exam).",
        "Harvard-MIT Matematik Turnuvası; ileri lise ve erken lisans matematiği.": "Harvard-MIT Mathematics Tournament; advanced high school and early undergrad math.",
        "IMO sorularının sayısal cevaplarını test eden matematik ölçümü.": "Math measurement testing numerical answers to IMO questions.",
        "Uzman matematikçiler tarafından hazırlanan araştırma seviyesi matematik problemleri.": "Research-level math problems prepared by expert mathematicians.",
        "Uzman matematikçiler tarafından hazırlanan araştırma seviyesi matematik problemleri (kısaltılmış liste).": "Research-level math problems prepared by expert mathematicians (shortlist).",
        "Yeni desen çıkarımını test eden soyut görsel bulmacalar (2019 orijinal).": "Abstract visual puzzles testing novel pattern inference (2019 original).",
        "Daha derin muhakeme gerektiren ikinci nesil ARC bulmacaları.": "Second-generation ARC puzzles requiring deeper reasoning.",
        "Etkileşimli oyun benzeri ortamlar içeren en yeni ARC sürümü.": "Newest ARC version featuring interactive game-like environments.",
        "Çok dilli MMLU; modelin farklı dillerdeki bilgi ve muhakeme kapasitesini ölçer.": "Multilingual MMLU; measures model's knowledge and reasoning capacity across languages.",
        "Çok disiplinli çok kipli anlama (metin, görsel, çizelge).": "Multidisciplinary multimodal understanding (text, image, chart).",
        "Eylemci uzamsal akıl yürütme; normalize edilmiş skor.": "Agentic spatial reasoning; normalized score.",
        "Bilimsel problem çözme; model gerçek bilimsel kod yazabilmeli.": "Scientific problem solving; model must write actual scientific code.",
        "Grafik anlama ve muhakeme; araç kullanmadan grafik sorularını çözme.": "Chart understanding and reasoning; solving chart questions without tools.",
        "Grafik anlama ve muhakeme; kod araçlarıyla grafik sorularını çözme.": "Chart understanding and reasoning; solving chart questions with coding tools.",
        "128k token bağlamda çok turlu sohbet ve geri çağırma testi (1M sürümü).": "Multi-turn chat and retrieval test in 128k token context (1M version).",
        "MRCR v2 8-iğne uzun bağlam geri çağırma testi; 128k ortalama.": "MRCR v2 8-needle long-context recall test; 128k average.",
        "MRCR v2 8-iğne uzun bağlam geri çağırma testi; 1M noktasal ölçüm.": "MRCR v2 8-needle long-context recall test; 1M pointwise measurement.",
        "1 milyon token bağlamda geniş belge korpus sorgu ve geri çağırma testi.": "Extensive document corpus query and retrieval test in 1 million token context.",
        "Karmaşık bağımsız web tarama ve bilgi sentezi görevleri.": "Complex autonomous web browsing and information synthesis tasks.",
        "Simüle masaüstü işletim sisteminde gerçekçi bilgisayar kullanım görevleri.": "Realistic computer usage tasks in simulated desktop OS.",
        "Python kod yorumlayıcı aracına erişimle Humanity's Last Exam.": "Humanity's Last Exam with access to Python code interpreter tool.",
        "Eylemci model değerlendirmesi; çok adımlı görev planlama ve API kullanımı.": "Agentic model evaluation; multi-step task planning and API usage.",
        "8 ortamda LLM eylemcileri değerlendirmek için çok görevli sınav.": "Multi-task exam to evaluate LLM agents in 8 environments.",
        "Çok araçlı iş akışları ve API entegrasyonunu test eden eylemci sınavı.": "Agent exam testing multi-tool workflows and API integration.",
        "Finans sektörü eylemci görevleri; analiz, rapor ve karar alma.": "Finance sector agent tasks; analysis, report, and decision making.",
        "Finansal analiz ve karar alma için eylemci görevler.": "Agentic tasks for financial analysis and decision-making.",
        "Araçlar ve API'lerle perakende ortamında müşteri hizmetleri eylemci görevleri.": "Customer service agent tasks in retail environment with tools and APIs.",
        "Telekom sektörü müşteri hizmetleri ortamında eylemci görevleri.": "Customer service agent tasks in telecom sector environment.",
        "Gerçek iş senaryolarında eylemci model performansını para kazanımıyla ölçer.": "Measures agent model performance in real business scenarios by monetary gain.",
        "Gerçek CTF yarışmalarından Bayrak-Yakala siber güvenlik meydan okumaları.": "Capture-The-Flag cybersecurity challenges from real CTF competitions."
    }
};

function t(key) {
    const lang = document.documentElement.lang || 'tr';
    if (lang === 'tr') return TRANSLATIONS.tr[key] || key;
    return TRANSLATIONS.en[key] || key;
}

Object.assign(TRANSLATIONS.tr, {
    brand:'AI Model Karşılaştırma', matrix:'Karşılaştırma', value:'F/P Bulucu', wins:'Birincilikler',
    done:'Bitti', allTests:'Test filtresi', search:'Model veya firma ara', pick:'Modeller',
    noResult:'Seçili modellerin bu testte sonucu yok. Başka bir test veya model seçin.',
    legend:'<b>Yeşil</b> satırdaki en iyi sonucu gösterir. Fable ayrı değerlendirilir. Çizgi, ölçüm olmadığını belirtir.'
});
Object.assign(TRANSLATIONS.en, {
    brand:'AI Model Comparison', matrix:'Comparison', value:'Value', wins:'Win count',
    done:'Done', allTests:'Filter by test', search:'Find model or company', pick:'Models',
    noResult:'No selected model has a result for this test. Choose another test or model.',
    legend:'<b>Green</b> marks the best result in each row. Fable is scored separately. A dash means no measurement.'
});

TRANSLATIONS.tr.sourceNote = 'AA · 12/26 ölçüm ayını gösterir. Terminal-Bench 4.1 ve Aralık AA-Briefcase sonuçlarında varsa max, ardından xhigh veya high ayarı kullanıldı.';
TRANSLATIONS.en.sourceNote = 'AA · 12/26 is the measurement month. Terminal-Bench 4.1 and December AA-Briefcase use max where available, then xhigh or high.';
TRANSLATIONS.tr.archive = 'Eski sürümleri göster';
TRANSLATIONS.en.archive = 'Show older versions';

Object.assign(TRANSLATIONS.tr, {
    allCategories:'Tüm kategoriler', measured:'Yalnız ölçülenler', close:'Kapat',
    results:'modelin sonucu', oldModel:'Eski sürüm', otherScores:'modelin sonucunu aç',
    resultNote:'Bu liste seçimin dışındaki modelleri de içerir. AA, Artificial Analysis ölçümünü ve kullanılan ayarı belirtir.',
    legend:'Tüm sonuçlar için test adına tıkla. <b>Yeşil</b> en iyi sonucu gösterir. Fable ve Mythos ayrı değerlendirilir. Çizgi, ölçüm olmadığını belirtir.',
    sourceNote:'AA · 12/26 ölçüm ayını gösterir. Test adına tıklayarak Artificial Analysis sonuçlarındaki model ayarını görebilirsin.',
    winCountSubtitle:'Seçili kategoriler ve modeller arasındaki birincilikler. Fable ve Mythos hariç.'
});
Object.assign(TRANSLATIONS.en, {
    allCategories:'All categories', measured:'With scores only', close:'Close',
    results:'model results', oldModel:'Older version', otherScores:'model results',
    resultNote:'Includes models outside your selection. AA identifies Artificial Analysis scores and the configuration used.',
    legend:'Select a test name to see all results. <b>Green</b> marks the best score. Fable and Mythos are evaluated separately. A dash means no measurement.',
    sourceNote:'AA · 12/26 is the measurement month. Select a test name to see the configuration for each Artificial Analysis score.',
    winCountSubtitle:'Wins within the selected categories and models, excluding Fable and Mythos.'
});
