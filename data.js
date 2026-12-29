// Kaynaklar: prof-oguzergin/ai-model-timeline ve Artificial Analysis (12 Aralık 2026; DeepSeek V4.1 Flash 1214 ve Gemini Helium 19 Aralık 2026; Opus 5.6, Sonnet 5.6 ve AutomationBench-AA satırı 21 Aralık 2026; Kimi K3.2 Flash ve GPT-6.3 Astra ek ölçümleri 22 Aralık 2026; görünen modellerin AA v5.1.1 değerleri ve GDP.pdf v1.1 satırı 29 Aralık 2026). hidden: true eski ölçümleri korur.
const LLM_DATA = {
    "models": [
        {
            "id": "opus56",
            "name": "Opus 5.6",
            "company": "Anthropic",
            "date": "Ara 26",
            "color": "#f97316"
        },
        {
            "id": "opus55",
            "name": "Opus 5.5",
            "company": "Anthropic",
            "date": "Eyl 26",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "fable52",
            "name": "Fable 5.2",
            "company": "Anthropic",
            "date": "AA · 12/26",
            "color": "#a855f7"
        },
        {
            "id": "fable51",
            "name": "Fable 5.1",
            "company": "Anthropic",
            "date": "Eyl 26",
            "color": "#a855f7",
            "hidden": true
        },
        {
            "id": "fable5",
            "name": "Fable 5",
            "company": "Anthropic",
            "date": "Haz 26",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "mythospreview",
            "name": "Mythos Preview",
            "company": "Anthropic",
            "date": "Nis 26",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "opus5",
            "name": "Opus 5",
            "company": "Anthropic",
            "date": "Tem 26",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "opus48",
            "name": "Opus 4.8",
            "company": "Anthropic",
            "date": "May 26",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "opus47",
            "name": "Opus 4.7",
            "company": "Anthropic",
            "date": "Nis 26",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "opus46",
            "name": "Opus 4.6",
            "company": "Anthropic",
            "date": "Şub 26",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "opus45",
            "name": "Opus 4.5",
            "company": "Anthropic",
            "date": "Kas 25",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "sonnet56",
            "name": "Sonnet 5.6",
            "company": "Anthropic",
            "date": "Ara 26",
            "color": "#fb923c"
        },
        {
            "id": "sonnet55",
            "name": "Sonnet 5.5",
            "company": "Anthropic",
            "date": "Eyl 26",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "sonnet5",
            "name": "Sonnet 5",
            "company": "Anthropic",
            "date": "Haz 26",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "sonnet46",
            "name": "Sonnet 4.6",
            "company": "Anthropic",
            "date": "Şub 26",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "haiku55",
            "name": "Haiku 5.5",
            "company": "Anthropic",
            "date": "Eki 26",
            "color": "#fdba74"
        },
        {
            "id": "gpt63astra",
            "name": "GPT 6.3 Astra",
            "company": "OpenAI",
            "date": "AA · 12/26",
            "color": "#059669"
        },
        {
            "id": "gpt62astra",
            "name": "GPT 6.2 Astra",
            "company": "OpenAI",
            "date": "Kas 26",
            "color": "#059669"
        },
        {
            "id": "gpt62sol",
            "name": "GPT 6.2 Sol",
            "company": "OpenAI",
            "date": "Kas 26",
            "color": "#047857"
        },
        {
            "id": "gpt61sol",
            "name": "GPT 6.1 Sol",
            "company": "OpenAI",
            "date": "Eyl 26",
            "color": "#10b981",
            "hidden": true
        },
        {
            "id": "gpt6astra",
            "name": "GPT 6 Astra",
            "company": "OpenAI",
            "date": "Eyl 26",
            "color": "#34d399",
            "hidden": true
        },
        {
            "id": "gpt56sol",
            "name": "GPT 5.6 Sol",
            "company": "OpenAI",
            "date": "Haz 26",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "gpt55",
            "name": "GPT 5.5",
            "company": "OpenAI",
            "date": "Nis 26",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "gpt54",
            "name": "GPT 5.4",
            "company": "OpenAI",
            "date": "Mar 26",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "gemini4neon",
            "name": "Gemini 4 Neon",
            "company": "Google",
            "date": "Kas 26",
            "color": "#1d4ed8"
        },
        {
            "id": "gemini4carbon",
            "name": "Gemini 4 Carbon",
            "company": "Google",
            "date": "Eki 26",
            "color": "#3b82f6"
        },
        {
            "id": "geminihelium",
            "name": "Gemini Helium",
            "company": "Google",
            "date": "Ara 26",
            "color": "#38bdf8"
        },
        {
            "id": "gemini4hydrogen",
            "name": "Gemini 4 Hydrogen",
            "company": "Google",
            "date": "Kas 26",
            "color": "#93c5fd"
        },
        {
            "id": "gemini4argon",
            "name": "Gemini 4 Argon",
            "company": "Google",
            "date": "Eyl 26",
            "color": "#60a5fa"
        },
        {
            "id": "gemini38flash",
            "name": "Gemini 3.8 Flash",
            "company": "Google",
            "date": "Eyl 26",
            "color": "#93c5fd"
        },
        {
            "id": "gemini37flash",
            "name": "Gemini 3.7 Flash",
            "company": "Google",
            "date": "Ağu 26",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "gemini36flash",
            "name": "Gemini 3.6 Flash",
            "company": "Google",
            "date": "Tem 26",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "gemini35flash",
            "name": "Gemini 3.5 Flash",
            "company": "Google",
            "date": "May 26",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "gemini31pro",
            "name": "Gemini 3.1 Pro",
            "company": "Google",
            "date": "Şub 26",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "gemini3pro",
            "name": "Gemini 3 Pro",
            "company": "Google",
            "date": "Kas 25",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "kimik32flash",
            "name": "Kimi K3.2 Flash",
            "company": "Moonshot",
            "date": "Ara 26",
            "color": "#a16207"
        },
        {
            "id": "kimik31pro",
            "name": "Kimi K3.1 Pro",
            "company": "Moonshot",
            "date": "Eki 26",
            "color": "#eab308"
        },
        {
            "id": "kimik3",
            "name": "Kimi K3",
            "company": "Moonshot",
            "date": "Tem 26",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "kimik26",
            "name": "Kimi K2.6",
            "company": "Moonshot",
            "date": "Nis 26",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "glm54",
            "name": "GLM 5.4",
            "company": "Z.AI",
            "date": "AA · 12/26",
            "color": "#a1a1aa"
        },
        {
            "id": "glm53",
            "name": "GLM 5.3",
            "company": "Z.AI",
            "date": "Ağu 26",
            "color": "#a1a1aa",
            "hidden": true
        },
        {
            "id": "glm52",
            "name": "GLM 5.2",
            "company": "Z.AI",
            "date": "Haz 26",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "glm51",
            "name": "GLM 5.1",
            "company": "Z.AI",
            "date": "Mar 26",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "qwen4max",
            "name": "Qwen 4 Max",
            "company": "Alibaba",
            "date": "AA · 12/26",
            "color": "#f43f5e"
        },
        {
            "id": "qwen38max",
            "name": "Qwen 3.8 Max",
            "company": "Alibaba",
            "date": "Ağu 26",
            "color": "#f43f5e",
            "hidden": true
        },
        {
            "id": "qwen37max",
            "name": "Qwen 3.7 Max",
            "company": "Alibaba",
            "date": "May 26",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "qwen36plus",
            "name": "Qwen 3.6 Plus",
            "company": "Alibaba",
            "date": "Nis 26",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "deepseekv41flash1214",
            "name": "DeepSeek V4.1 Flash 1214",
            "company": "DeepSeek",
            "date": "Ara 26",
            "color": "#ef4444"
        },
        {
            "id": "deepseekv41flash",
            "name": "DeepSeek V4.1 Flash",
            "company": "DeepSeek",
            "date": "Eyl 26",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "deepseekv4pro0813",
            "name": "DeepSeek V4-Pro 0813",
            "company": "DeepSeek",
            "date": "Ağu 26",
            "color": "#f87171"
        },
        {
            "id": "deepseekv4pro",
            "name": "DeepSeek V4-Pro",
            "company": "DeepSeek",
            "date": "Nis 26",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "deepseekv32",
            "name": "DeepSeek V3.2",
            "company": "DeepSeek",
            "date": "Ara 25",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "deepseekv3",
            "name": "DeepSeek V3",
            "company": "DeepSeek",
            "date": "Ara 24",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "minimaxm4",
            "name": "MiniMax M4",
            "company": "MiniMax",
            "date": "AA · 12/26",
            "color": "#14b8a6"
        },
        {
            "id": "minimaxm3",
            "name": "MiniMax M3",
            "company": "MiniMax",
            "date": "Haz 26",
            "color": "#14b8a6",
            "hidden": true
        },
        {
            "id": "grok47",
            "name": "Grok 4.7",
            "company": "xAI",
            "date": "Eyl 26",
            "color": "#06b6d4"
        },
        {
            "id": "grok46",
            "name": "Grok 4.6",
            "company": "xAI",
            "date": "Ağu 26",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "grok45",
            "name": "Grok 4.5",
            "company": "xAI",
            "date": "Tem 26",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "grok43",
            "name": "Grok 4.3",
            "company": "xAI",
            "date": "Nis 26",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "grok420",
            "name": "Grok 4.20",
            "company": "xAI",
            "date": "Şub 26",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "grok4",
            "name": "Grok 4",
            "company": "xAI",
            "date": "Tem 25",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "musewonderfull",
            "name": "Muse Wonder Full",
            "company": "Meta",
            "date": "Eki 26",
            "color": "#8b5cf6"
        },
        {
            "id": "musewonder",
            "name": "Muse Wonder",
            "company": "Meta",
            "date": "Eki 26",
            "color": "#a78bfa"
        },
        {
            "id": "musespark13",
            "name": "Muse Spark 1.3",
            "company": "Meta",
            "date": "Eyl 26",
            "color": "#c4b5fd"
        },
        {
            "id": "musespark12",
            "name": "Muse Spark 1.2",
            "company": "Meta",
            "date": "Ağu 26",
            "color": "#71717a",
            "hidden": true
        },
        {
            "id": "musespark11",
            "name": "Muse Spark 1.1",
            "company": "Meta",
            "date": "Tem 26",
            "color": "#71717a",
            "hidden": true
        }
    ],
    "companies": [
        {
            "name": "Anthropic",
            "ids": [
                "opus56",
                "opus55",
                "fable52",
                "fable51",
                "fable5",
                "mythospreview",
                "opus5",
                "opus48",
                "opus47",
                "opus46",
                "opus45",
                "sonnet56",
                "sonnet55",
                "sonnet5",
                "sonnet46",
                "haiku55"
            ],
            "color": "#f97316"
        },
        {
            "name": "OpenAI",
            "ids": [
                "gpt63astra",
                "gpt62astra",
                "gpt62sol",
                "gpt61sol",
                "gpt6astra",
                "gpt56sol",
                "gpt55",
                "gpt54"
            ],
            "color": "#10b981"
        },
        {
            "name": "Google",
            "ids": [
                "gemini4neon",
                "gemini4carbon",
                "geminihelium",
                "gemini4hydrogen",
                "gemini4argon",
                "gemini38flash",
                "gemini37flash",
                "gemini36flash",
                "gemini35flash",
                "gemini31pro",
                "gemini3pro"
            ],
            "color": "#3b82f6"
        },
        {
            "name": "Meta",
            "ids": [
                "musewonderfull",
                "musewonder",
                "musespark13",
                "musespark12",
                "musespark11"
            ],
            "color": "#8b5cf6"
        },
        {
            "name": "xAI",
            "ids": [
                "grok47",
                "grok46",
                "grok45",
                "grok43",
                "grok420",
                "grok4"
            ],
            "color": "#06b6d4"
        },
        {
            "name": "Moonshot",
            "ids": [
                "kimik32flash",
                "kimik31pro",
                "kimik3",
                "kimik26"
            ],
            "color": "#eab308"
        },
        {
            "name": "Alibaba",
            "ids": [
                "qwen4max",
                "qwen38max",
                "qwen37max",
                "qwen36plus"
            ],
            "color": "#f43f5e"
        },
        {
            "name": "DeepSeek",
            "ids": [
                "deepseekv41flash1214",
                "deepseekv41flash",
                "deepseekv4pro0813",
                "deepseekv4pro",
                "deepseekv32",
                "deepseekv3"
            ],
            "color": "#ef4444"
        },
        {
            "name": "Z.AI",
            "ids": [
                "glm54",
                "glm53",
                "glm52",
                "glm51"
            ],
            "color": "#a1a1aa"
        },
        {
            "name": "MiniMax",
            "ids": [
                "minimaxm4",
                "minimaxm3"
            ],
            "color": "#14b8a6"
        }
    ],
    "categories": [
        {
            "name": "YAZILIM GELİŞTİRME / KODLAMA",
            "id": "c0",
            "benchmarks": [
                {
                    "id": "swe_bench_verified",
                    "name": "SWE-bench Verified",
                    "tooltip": "Gerçek GitHub issueları; model kodu düzeltip testlerden geçirmeli.",
                    "values": {
                        "fable5": "95.5%",
                        "mythospreview": "93.9%",
                        "opus5": "96.0%",
                        "opus48": "88.6%",
                        "opus47": "87.6%",
                        "opus46": "80.8%",
                        "opus45": "80.9%",
                        "sonnet5": "85.2%",
                        "sonnet46": "79.6%",
                        "gpt54": "77.2%",
                        "gemini31pro": "80.6%",
                        "gemini3pro": "76.2%",
                        "qwen36plus": "78.8%",
                        "deepseekv4pro": "80.6%",
                        "deepseekv3": "42.0%",
                        "minimaxm3": "80.5%",
                        "grok4": "72.0%"
                    }
                },
                {
                    "id": "swe_bench_pro",
                    "name": "SWE-bench Pro",
                    "tooltip": "SWE-bench'in daha zor pro sürümü; gerçek yazılım mühendisliği görevleri.",
                    "values": {
                        "opus55": "89.9%",
                        "fable51": "81.2%",
                        "fable5": "80.3%",
                        "mythospreview": "77.8%",
                        "opus5": "79.2%",
                        "opus48": "69.2%",
                        "opus47": "64.3%",
                        "opus46": "53.4%",
                        "sonnet55": "81.3%",
                        "sonnet5": "63.2%",
                        "haiku55": "64.8%",
                        "gpt55": "58.6%",
                        "gpt54": "57.7%",
                        "gemini35flash": "55.1%",
                        "gemini31pro": "54.2%",
                        "gemini3pro": "43.3%",
                        "glm52": "62.1%",
                        "qwen36plus": "56.6%",
                        "deepseekv4pro": "55.4%",
                        "minimaxm3": "59.0%",
                        "grok45": "64.7%",
                        "musespark11": "61.5%"
                    }
                },
                {
                    "id": "swe_bench_multilingual",
                    "name": "SWE-bench Multilingual",
                    "tooltip": "Çok dilli kod düzenleme sınavı: Python, Rust, C++, Go, JS.",
                    "values": {
                        "opus55": "93.9%",
                        "fable51": "89.1%",
                        "fable5": "86.6%",
                        "mythospreview": "87.3%",
                        "opus5": "89.5%",
                        "opus48": "84.4%",
                        "opus47": "80.5%",
                        "opus46": "77.5%",
                        "sonnet55": "90.3%",
                        "sonnet5": "78.3%",
                        "haiku55": "83.7%",
                        "qwen36plus": "73.8%",
                        "deepseekv4pro": "76.2%",
                        "grok45": "78.0%"
                    }
                },
                {
                    "id": "swe_bench_multimodal",
                    "name": "SWE-bench Multimodal",
                    "tooltip": "Görsel ve kod içeren çok kipli yazılım mühendisliği görevleri.",
                    "values": {
                        "opus55": "61.4%",
                        "fable51": "54.7%",
                        "fable5": "54.1%",
                        "mythospreview": "59.0%",
                        "opus5": "59.4%",
                        "opus48": "38.4%",
                        "opus47": "34.5%",
                        "opus46": "27.1%",
                        "sonnet55": "54.3%",
                        "sonnet5": "28.1%",
                        "haiku55": "30.7%"
                    }
                },
                {
                    "id": "deepswe_v1_1",
                    "name": "DeepSWE v1.1",
                    "tooltip": "Datacurve; 91 acik kaynak deposundan 113 uzun ufuklu yazilim gorevi. Kamu siralamasi (llm-stats). Fable 5.1 henuz siralamada yok; Anthropic kendi bes denemeli olcumunde %67.4 bildiriyor.",
                    "values": {
                        "fable5": "70.0%",
                        "opus5": "68.8%",
                        "opus48": "59.0%",
                        "sonnet5": "54.0%",
                        "sonnet46": "30.0%",
                        "gpt6astra": "74.1%",
                        "gpt56sol": "73.0%",
                        "gpt55": "67.0%",
                        "gpt54": "52.0%",
                        "gemini38flash": "73.7%",
                        "gemini37flash": "65.3%",
                        "gemini36flash": "49.0%",
                        "gemini35flash": "37.0%",
                        "gemini31pro": "12.0%",
                        "kimik3": "69.0%",
                        "glm53": "66.9%",
                        "glm52": "44.0%",
                        "qwen38max": "56.6%",
                        "grok46": "65.9%",
                        "grok45": "54.0%",
                        "musewonderfull": "79.0%",
                        "musewonder": "78.8%",
                        "musespark13": "75.4%",
                        "musespark12": "59.3%",
                        "musespark11": "53.0%"
                    }
                },
                {
                    "id": "terminal_bench_2_0",
                    "name": "Terminal-Bench 2.0",
                    "tooltip": "Karmaşık terminal görevleri; kabuk komutları ve dosya işlemleri gerektirir.",
                    "values": {
                        "mythospreview": "82.0%",
                        "opus47": "69.4%",
                        "opus46": "65.4%",
                        "opus45": "59.3%",
                        "sonnet46": "59.1%",
                        "gpt55": "82.7%",
                        "gpt54": "75.1%",
                        "gemini31pro": "68.5%",
                        "gemini3pro": "56.9%",
                        "qwen36plus": "61.6%",
                        "deepseekv4pro": "67.9%",
                        "deepseekv32": "46.4%"
                    }
                },
                {
                    "id": "terminal_bench_2_1",
                    "name": "Terminal-Bench 2.1",
                    "tooltip": "Terminal-Bench'in 2.1 sürümü; karmaşık terminal görevleri.",
                    "values": {
                        "fable5": "88.0%",
                        "mythospreview": "78.0%",
                        "opus5": "89.1%",
                        "opus48": "82.7%",
                        "opus47": "66.1%",
                        "sonnet5": "80.4%",
                        "gpt56sol": "88.8%",
                        "gpt55": "83.4%",
                        "gemini37flash": "85.8%",
                        "gemini35flash": "76.2%",
                        "gemini31pro": "70.7%",
                        "kimik3": "88.3%",
                        "glm53": "88.2%",
                        "deepseekv41flash": "90.6%",
                        "deepseekv4pro0813": "87.9%",
                        "minimaxm3": "66.0%",
                        "musespark11": "80.0%"
                    }
                },
                {
                    "id": "terminal_bench_4_1",
                    "name": "Terminal-Bench 4.1",
                    "tooltip": "Artificial Analysis · 29/12/2026 · max / xhigh / high",
                    "values": {
                        "kimik32flash": "58.6%",
                        "opus56": "73.7%",
                        "sonnet56": "62.6%",
                        "fable52": "62.1%",
                        "opus55": "59.1%",
                        "sonnet55": "65.2%",
                        "haiku55": "34.3%",
                        "gpt63astra": "66.2%",
                        "gpt62sol": "60.1%",
                        "gemini4neon": "65.2%",
                        "gemini4carbon": "66.7%",
                        "geminihelium": "62.1%",
                        "gemini4hydrogen": "56.1%",
                        "gemini4argon": "58.1%",
                        "kimik31pro": "69.2%",
                        "glm54": "46.5%",
                        "qwen4max": "49.5%",
                        "deepseekv41flash1214": "55.6%",
                        "deepseekv41flash": "32.3%",
                        "deepseekv4pro0813": "14.1%",
                        "minimaxm4": "58.6%",
                        "grok47": "25.3%",
                        "musewonderfull": "55.6%",
                        "musewonder": "53.5%"
                    },
                    "aa": [
                        "kimik32flash",
                        "opus56",
                        "sonnet56",
                        "fable52",
                        "opus55",
                        "sonnet55",
                        "haiku55",
                        "gpt63astra",
                        "gpt62sol",
                        "gemini4neon",
                        "gemini4carbon",
                        "geminihelium",
                        "gemini4hydrogen",
                        "gemini4argon",
                        "kimik31pro",
                        "glm54",
                        "qwen4max",
                        "deepseekv41flash1214",
                        "deepseekv41flash",
                        "deepseekv4pro0813",
                        "minimaxm4",
                        "grok47",
                        "musewonderfull",
                        "musewonder"
                    ]
                },
                {
                    "id": "terminal_bench_4_0",
                    "name": "Terminal-Bench 4.0",
                    "tooltip": "Terminal-Bench 4.0; 66 gorev, bilim yanli ve on cephe muhendisligi agirlikli. Onceki surumlerin zaman asimi ve kaynak duyarliligi giderildi.",
                    "values": {
                        "fable51": "57.9%",
                        "fable5": "44.5%",
                        "opus5": "51.8%",
                        "opus48": "23.6%",
                        "sonnet5": "12.4%",
                        "gpt62astra": "64.1%",
                        "gpt62sol": "60.1%",
                        "gemini4neon": "63.6%",
                        "gemini4carbon": "65.2%",
                        "gemini4hydrogen": "53.5%",
                        "gemini4argon": "57.1%",
                        "gpt6astra": "58.2%",
                        "gpt56sol": "37.3%",
                        "gemini38flash": "19.1%",
                        "gemini37flash": "11.2%",
                        "glm53": "41.8%",
                        "grok46": "20.3%",
                        "grok45": "12.4%",
                        "fable52": "59.6%",
                        "opus55": "59.6%",
                        "sonnet55": "63.6%",
                        "haiku55": "32.8%",
                        "kimik31pro": "67.2%",
                        "qwen4max": "48.5%",
                        "deepseekv41flash": "33.8%",
                        "deepseekv4pro0813": "14.1%",
                        "grok47": "25.8%",
                        "musewonderfull": "57.1%",
                        "musewonder": "52.0%"
                    },
                    "aa": [
                        "fable52",
                        "opus55",
                        "sonnet55",
                        "haiku55",
                        "kimik31pro",
                        "qwen4max",
                        "deepseekv41flash",
                        "deepseekv4pro0813",
                        "grok47",
                        "musewonderfull",
                        "musewonder"
                    ]
                },
                {
                    "id": "terminal_bench_hard",
                    "name": "Terminal-Bench Hard",
                    "tooltip": "Zorlu terminal/agent görevleri (Terminal-Bench Hard). Kaynak: artificialanalysis.ai bağımsız ölçümü (tek tip kaynak).",
                    "values": {
                        "fable5": "62.9%",
                        "opus48": "58.3%",
                        "opus47": "51.5%",
                        "opus46": "46.2%",
                        "opus45": "47.0%",
                        "sonnet46": "53.0%",
                        "gpt56sol": "65.9%",
                        "gpt55": "60.6%",
                        "gpt54": "57.6%",
                        "gemini35flash": "39.4%",
                        "gemini31pro": "53.8%",
                        "gemini3pro": "41.7%",
                        "kimik26": "43.9%",
                        "glm52": "50.8%",
                        "glm51": "43.2%",
                        "qwen37max": "50.8%",
                        "qwen36plus": "43.9%",
                        "deepseekv4pro": "46.2%",
                        "deepseekv32": "35.6%",
                        "deepseekv3": "6.8%",
                        "minimaxm3": "42.4%",
                        "grok43": "37.9%",
                        "grok420": "37.9%",
                        "grok4": "37.9%"
                    }
                },
                {
                    "id": "terminal_bench_science_0_1",
                    "name": "Terminal-Bench-Science 0.1",
                    "tooltip": "Stanford onculugunde topluluk kiyasi; yasam, fizik, yer, matematik ve muhendislik bilimlerinden 70 arastirma gorevi. Kamu siralamasi. Fable 5.1 henuz siralamada yok; Anthropic kendi olcumunde %52.6 bildiriyor.",
                    "values": {
                        "kimik32flash": "37.6%",
                        "opus56": "80.0%",
                        "sonnet56": "71.0%",
                        "fable5": "21.4%",
                        "opus5": "30.0%",
                        "opus48": "10.5%",
                        "gpt56sol": "22.4%",
                        "kimik3": "7.1%",
                        "glm53": "8.1%",
                        "grok46": "7.1%",
                        "fable52": "74.8%",
                        "opus55": "59.0%",
                        "sonnet55": "53.3%",
                        "haiku55": "20.0%",
                        "gpt63astra": "82.9%",
                        "gpt62sol": "67.6%",
                        "gemini4neon": "71.9%",
                        "gemini4carbon": "65.7%",
                        "geminihelium": "62.4%",
                        "gemini4hydrogen": "55.2%",
                        "gemini4argon": "52.9%",
                        "kimik31pro": "34.3%",
                        "glm54": "24.8%",
                        "qwen4max": "23.3%",
                        "deepseekv41flash1214": "41.4%",
                        "deepseekv41flash": "12.9%",
                        "deepseekv4pro0813": "5.7%",
                        "minimaxm4": "46.2%",
                        "grok47": "13.3%",
                        "musewonderfull": "37.1%",
                        "musewonder": "28.6%"
                    },
                    "aa": [
                        "kimik32flash",
                        "opus56",
                        "sonnet56",
                        "fable52",
                        "opus55",
                        "sonnet55",
                        "haiku55",
                        "gpt63astra",
                        "gpt62sol",
                        "gemini4neon",
                        "gemini4carbon",
                        "geminihelium",
                        "gemini4hydrogen",
                        "gemini4argon",
                        "kimik31pro",
                        "glm54",
                        "qwen4max",
                        "deepseekv41flash1214",
                        "deepseekv41flash",
                        "deepseekv4pro0813",
                        "minimaxm4",
                        "grok47",
                        "musewonderfull",
                        "musewonder"
                    ]
                },
                {
                    "id": "frontiercode_diamond",
                    "name": "FrontierCode (Diamond)",
                    "tooltip": "Cognition'ın sınır zorlukta gerçek dünya kodlama değerlendirmesi (Diamond seti).",
                    "values": {
                        "fable5": "29.3%",
                        "opus48": "13.4%",
                        "gpt55": "5.7%"
                    }
                },
                {
                    "id": "cursorbench_3_2",
                    "name": "CursorBench 3.2",
                    "tooltip": "Cursor'un etmen tabanli kodlama kiyasi; gercek Cursor kullanimindan derlenen gorevler, Cursor'un uretim kosumunda uctan uca calistirilir. Her model icin en yuksek akil yurutme kademesi.",
                    "values": {
                        "fable51": "73.4%",
                        "fable5": "70.5%",
                        "opus5": "70.0%",
                        "opus48": "62.3%",
                        "sonnet5": "61.5%",
                        "gpt56sol": "67.2%",
                        "gpt55": "58.4%",
                        "gemini38flash": "69.2%",
                        "gemini37flash": "61.6%",
                        "kimik3": "60.8%",
                        "glm52": "55.0%",
                        "grok46": "70.8%"
                    }
                },
                {
                    "id": "livecodebench",
                    "name": "LiveCodeBench",
                    "tooltip": "Model eğitim kesiminden sonra toplanan yarışmacı programlama problemleri.",
                    "values": {
                        "opus46": "88.8%",
                        "gemini31pro": "91.7%",
                        "qwen36plus": "87.1%",
                        "deepseekv4pro": "93.5%",
                        "deepseekv32": "49.2%",
                        "deepseekv3": "40.5%",
                        "grok4": "79.0%"
                    }
                },
                {
                    "id": "codeforces_elo",
                    "name": "Codeforces (Elo)",
                    "tooltip": "Codeforces yarışmacı programlama problemlerini çözerek kazanılan Elo puanı.",
                    "values": {
                        "gpt54": "3168",
                        "gemini31pro": "3052",
                        "deepseekv4pro": "3206"
                    }
                },
                {
                    "id": "frontiercode_2_0",
                    "name": "FrontierCode-AA 2.0",
                    "tooltip": "Gerçek yazılım projelerindeki kodlama görevleri.",
                    "values": {
                        "kimik32flash": "30.3%",
                        "opus56": "50.9%",
                        "sonnet56": "48.9%",
                        "fable52": "48.8%",
                        "opus55": "46.9%",
                        "sonnet55": "41.9%",
                        "haiku55": "34.9%",
                        "gpt63astra": "48.4%",
                        "gpt62sol": "44.4%",
                        "gemini4neon": "44.4%",
                        "gemini4carbon": "40.6%",
                        "geminihelium": "40.2%",
                        "gemini4hydrogen": "39.0%",
                        "gemini4argon": "25.7%",
                        "kimik31pro": "25.5%",
                        "glm54": "28.2%",
                        "qwen4max": "26.5%",
                        "deepseekv41flash1214": "28.4%",
                        "deepseekv41flash": "28.2%",
                        "deepseekv4pro0813": "17.1%",
                        "minimaxm4": "32.9%",
                        "grok47": "28.9%",
                        "musewonderfull": "37.8%",
                        "musewonder": "27.9%"
                    },
                    "aa": [
                        "kimik32flash",
                        "opus56",
                        "sonnet56",
                        "fable52",
                        "opus55",
                        "sonnet55",
                        "haiku55",
                        "gpt63astra",
                        "gpt62sol",
                        "gemini4neon",
                        "gemini4carbon",
                        "geminihelium",
                        "gemini4hydrogen",
                        "gemini4argon",
                        "kimik31pro",
                        "glm54",
                        "qwen4max",
                        "deepseekv41flash1214",
                        "deepseekv41flash",
                        "deepseekv4pro0813",
                        "minimaxm4",
                        "grok47",
                        "musewonderfull",
                        "musewonder"
                    ]
                }
            ]
        },
        {
            "name": "GENEL BİLGİ & AKIL YÜRÜTME · FEN & BİLİM",
            "id": "c2",
            "benchmarks": [
                {
                    "id": "gpqa_diamond",
                    "name": "GPQA Diamond",
                    "tooltip": "198 doktora seviyesi bilim sorusu (biyoloji, fizik, kimya). Kaynak: artificialanalysis.ai bağımsız ölçümü (tek tip kaynak).",
                    "values": {
                        "fable51": "93.7%",
                        "fable5": "92.6%",
                        "opus5": "93.2%",
                        "opus48": "92.0%",
                        "opus47": "91.4%",
                        "opus46": "89.6%",
                        "opus45": "86.6%",
                        "sonnet5": "91.1%",
                        "sonnet46": "87.5%",
                        "gpt6astra": "96.1%",
                        "gpt56sol": "94.1%",
                        "gpt55": "93.5%",
                        "gpt54": "92.0%",
                        "gemini38flash": "95.3%",
                        "gemini37flash": "92.1%",
                        "gemini36flash": "92.8%",
                        "gemini35flash": "92.1%",
                        "gemini31pro": "94.1%",
                        "gemini3pro": "90.8%",
                        "kimik3": "93.5%",
                        "kimik26": "91.1%",
                        "glm53": "91.7%",
                        "glm52": "89.5%",
                        "glm51": "86.8%",
                        "qwen38max": "92.7%",
                        "qwen37max": "92.3%",
                        "qwen36plus": "88.2%",
                        "deepseekv4pro0813": "92.8%",
                        "deepseekv4pro": "92.8%",
                        "deepseekv32": "84.0%",
                        "deepseekv3": "55.7%",
                        "minimaxm3": "92.9%",
                        "grok46": "94.9%",
                        "grok45": "93.1%",
                        "grok43": "90.1%",
                        "grok420": "91.1%",
                        "grok4": "87.7%",
                        "musespark13": "93.5%",
                        "musespark12": "90.4%",
                        "musespark11": "89.8%"
                    }
                },
                {
                    "id": "critpt",
                    "name": "CritPt",
                    "tooltip": "Doktora düzeyi fizik araştırma problemleri. Kaynak: artificialanalysis.ai bağımsız ölçümü (tek tip kaynak).",
                    "values": {
                        "opus55": "31.7%",
                        "fable51": "29.7%",
                        "fable5": "28.6%",
                        "opus5": "29.1%",
                        "opus48": "20.9%",
                        "opus47": "12.0%",
                        "opus46": "12.6%",
                        "opus45": "4.6%",
                        "sonnet55": "31.4%",
                        "sonnet5": "16.9%",
                        "sonnet46": "3.1%",
                        "haiku55": "18.9%",
                        "gpt61sol": "31.7%",
                        "gpt6astra": "31.7%",
                        "gpt56sol": "32.3%",
                        "gpt55": "27.1%",
                        "gpt54": "23.4%",
                        "gemini4carbon": "36.0%",
                        "gemini4argon": "27.1%",
                        "gemini38flash": "18.3%",
                        "gemini37flash": "9.4%",
                        "gemini36flash": "10.6%",
                        "gemini35flash": "10.9%",
                        "gemini31pro": "17.7%",
                        "gemini3pro": "9.1%",
                        "kimik31pro": "24.6%",
                        "kimik3": "23.4%",
                        "kimik26": "8.0%",
                        "glm53": "19.1%",
                        "glm52": "20.9%",
                        "glm51": "4.6%",
                        "qwen38max": "20.0%",
                        "qwen37max": "13.4%",
                        "qwen36plus": "2.9%",
                        "deepseekv41flash": "14.3%",
                        "deepseekv4pro0813": "18.0%",
                        "deepseekv4pro": "18.0%",
                        "deepseekv32": "2.9%",
                        "deepseekv3": "0.0%",
                        "minimaxm3": "3.7%",
                        "grok47": "17.7%",
                        "grok46": "17.1%",
                        "grok45": "15.4%",
                        "grok43": "8.0%",
                        "grok420": "6.6%",
                        "grok4": "2.0%",
                        "musewonderfull": "32.9%",
                        "musewonder": "28.3%",
                        "musespark13": "24.9%",
                        "musespark12": "17.7%",
                        "musespark11": "15.1%",
                        "fable52": "35.4%"
                    },
                    "aa": [
                        "fable52"
                    ]
                },
                {
                    "id": "scicode",
                    "name": "SciCode",
                    "tooltip": "Bilimsel problem çözme; model gerçek bilimsel kod yazabilmeli. Kaynak: artificialanalysis.ai bağımsız ölçümü (tek tip kaynak).",
                    "values": {
                        "opus55": "66.9%",
                        "fable51": "63.1%",
                        "fable5": "61.0%",
                        "opus5": "56.4%",
                        "opus48": "54.4%",
                        "opus47": "54.5%",
                        "opus46": "51.9%",
                        "opus45": "49.5%",
                        "sonnet55": "61.0%",
                        "sonnet5": "54.3%",
                        "sonnet46": "50.1%",
                        "haiku55": "55.0%",
                        "gpt61sol": "54.2%",
                        "gpt6astra": "56.5%",
                        "gpt56sol": "57.1%",
                        "gpt55": "55.8%",
                        "gpt54": "56.6%",
                        "gemini4carbon": "64.2%",
                        "gemini4argon": "61.8%",
                        "gemini38flash": "56.6%",
                        "gemini37flash": "59.8%",
                        "gemini36flash": "53.4%",
                        "gemini35flash": "53.1%",
                        "gemini31pro": "58.7%",
                        "gemini3pro": "56.1%",
                        "kimik31pro": "60.8%",
                        "kimik3": "59.5%",
                        "kimik26": "51.5%",
                        "glm53": "59.0%",
                        "glm52": "51.2%",
                        "glm51": "44.8%",
                        "qwen38max": "53.2%",
                        "qwen37max": "49.5%",
                        "qwen36plus": "40.7%",
                        "deepseekv41flash": "51.9%",
                        "deepseekv4pro0813": "51.0%",
                        "deepseekv4pro": "51.0%",
                        "deepseekv32": "38.9%",
                        "deepseekv3": "35.4%",
                        "minimaxm3": "47.1%",
                        "grok47": "57.4%",
                        "grok46": "56.5%",
                        "grok45": "55.0%",
                        "grok43": "48.3%",
                        "grok420": "45.6%",
                        "grok4": "45.7%",
                        "musewonderfull": "62.6%",
                        "musewonder": "60.3%",
                        "musespark13": "58.8%",
                        "musespark12": "57.4%",
                        "musespark11": "58.8%",
                        "fable52": "67.7%"
                    },
                    "aa": [
                        "fable52"
                    ]
                },
                {
                    "id": "humanity_s_last_exam",
                    "name": "Humanity's Last Exam",
                    "tooltip": "100'den fazla alanda uzmanlar tarafından yazılmış 3000 soru; mevcut yapay zekâları yenmek için tasarlandı. Kaynak: artificialanalysis.ai bağımsız ölçümü (tek tip kaynak, araçsız).",
                    "values": {
                        "opus55": "61.4%",
                        "fable51": "59.1%",
                        "fable5": "55.5%",
                        "opus5": "54.9%",
                        "opus48": "48.7%",
                        "opus47": "42.3%",
                        "opus46": "39.9%",
                        "opus45": "30.1%",
                        "sonnet55": "55.0%",
                        "sonnet5": "41.3%",
                        "sonnet46": "33.6%",
                        "haiku55": "44.4%",
                        "gpt61sol": "52.9%",
                        "gpt6astra": "54.7%",
                        "gpt56sol": "49.5%",
                        "gpt55": "45.8%",
                        "gpt54": "43.7%",
                        "gemini4argon": "57.1%",
                        "gemini38flash": "47.8%",
                        "gemini37flash": "39.0%",
                        "gemini36flash": "40.8%",
                        "gemini35flash": "41.3%",
                        "gemini31pro": "47.0%",
                        "gemini3pro": "37.2%",
                        "kimik31pro": "52.5%",
                        "kimik3": "46.9%",
                        "kimik26": "37.5%",
                        "glm53": "42.3%",
                        "glm52": "41.1%",
                        "glm51": "30.1%",
                        "qwen38max": "43.1%",
                        "qwen37max": "40.5%",
                        "qwen36plus": "27.8%",
                        "deepseekv41flash": "39.2%",
                        "deepseekv4pro0813": "41.0%",
                        "deepseekv4pro": "41.0%",
                        "deepseekv32": "22.2%",
                        "deepseekv3": "3.6%",
                        "minimaxm3": "39.0%",
                        "grok47": "43.1%",
                        "grok46": "42.9%",
                        "grok45": "42.7%",
                        "grok43": "37.2%",
                        "grok420": "32.2%",
                        "grok4": "23.9%",
                        "musewonderfull": "53.6%",
                        "musewonder": "50.1%",
                        "musespark13": "48.7%",
                        "musespark12": "45.5%",
                        "musespark11": "46.2%",
                        "fable52": "74.3%"
                    },
                    "aa": [
                        "fable52"
                    ]
                },
                {
                    "id": "blueprint_bench_2",
                    "name": "Blueprint-Bench 2",
                    "tooltip": "Eylemci mekânsal akıl yürütme; teknik çizim ve plan anlama.",
                    "values": {
                        "fable5": "38.6%",
                        "opus48": "14.5%",
                        "opus47": "24.5%",
                        "sonnet46": "6.7%",
                        "gpt55": "36.2%",
                        "gemini35flash": "33.6%",
                        "gemini31pro": "26.5%"
                    }
                },
                {
                    "id": "hle_diamond",
                    "name": "HLE-Diamond",
                    "tooltip": "Uzmanlık gerektiren bilim ve akıl yürütme soruları.",
                    "values": {
                        "kimik32flash": "39.3%",
                        "opus56": "75.9%",
                        "sonnet56": "65.7%",
                        "fable52": "80.2%",
                        "opus55": "67.9%",
                        "sonnet55": "53.3%",
                        "haiku55": "29.6%",
                        "gpt63astra": "73.9%",
                        "gpt62sol": "64.0%",
                        "gemini4neon": "71.3%",
                        "gemini4carbon": "69.1%",
                        "geminihelium": "64.7%",
                        "gemini4hydrogen": "58.8%",
                        "gemini4argon": "56.7%",
                        "kimik31pro": "37.3%",
                        "glm54": "36.9%",
                        "qwen4max": "44.9%",
                        "deepseekv41flash1214": "33.1%",
                        "deepseekv41flash": "25.3%",
                        "deepseekv4pro0813": "19.5%",
                        "minimaxm4": "43.7%",
                        "grok47": "23.2%",
                        "musewonderfull": "48.5%",
                        "musewonder": "39.0%"
                    },
                    "aa": [
                        "kimik32flash",
                        "opus56",
                        "sonnet56",
                        "fable52",
                        "opus55",
                        "sonnet55",
                        "haiku55",
                        "gpt63astra",
                        "gpt62sol",
                        "gemini4neon",
                        "gemini4carbon",
                        "geminihelium",
                        "gemini4hydrogen",
                        "gemini4argon",
                        "kimik31pro",
                        "glm54",
                        "qwen4max",
                        "deepseekv41flash1214",
                        "deepseekv41flash",
                        "deepseekv4pro0813",
                        "minimaxm4",
                        "grok47",
                        "musewonderfull",
                        "musewonder"
                    ]
                },
                {
                    "id": "frontierphysics",
                    "name": "FrontierPhysics",
                    "tooltip": "İleri düzey fizik problemlerini çözme.",
                    "values": {
                        "gpt63astra": "35.2%",
                        "kimik32flash": "10.4%",
                        "opus56": "34.4%",
                        "sonnet56": "27.0%",
                        "fable52": "32.9%",
                        "opus55": "23.9%",
                        "sonnet55": "23.4%",
                        "haiku55": "5.9%",
                        "gpt62sol": "21.8%",
                        "gemini4neon": "24.6%",
                        "gemini4carbon": "12.7%",
                        "geminihelium": "20.1%",
                        "gemini4hydrogen": "14.8%",
                        "kimik31pro": "5.0%",
                        "glm54": "2.2%",
                        "qwen4max": "2.5%",
                        "deepseekv41flash1214": "3.1%",
                        "deepseekv41flash": "1.1%",
                        "grok47": "5.7%",
                        "musewonderfull": "15.7%",
                        "musewonder": "10.3%",
                        "minimaxm4": "4.6%"
                    },
                    "aa": [
                        "gpt63astra",
                        "kimik32flash",
                        "opus56",
                        "sonnet56",
                        "fable52",
                        "opus55",
                        "sonnet55",
                        "haiku55",
                        "gpt62sol",
                        "gemini4neon",
                        "gemini4carbon",
                        "geminihelium",
                        "gemini4hydrogen",
                        "kimik31pro",
                        "glm54",
                        "qwen4max",
                        "deepseekv41flash1214",
                        "deepseekv41flash",
                        "grok47",
                        "musewonderfull",
                        "musewonder",
                        "minimaxm4"
                    ]
                }
            ]
        },
        {
            "name": "GENEL BİLGİ & AKIL YÜRÜTME · SAĞLIK & BİYOMEDİKAL",
            "id": "c3",
            "benchmarks": [
                {
                    "id": "healthbench",
                    "name": "HealthBench",
                    "tooltip": "Sağlık alanında soru yanıtlama ve klinik senaryolar.",
                    "values": {
                        "gpt63astra": "53.5%",
                        "opus56": "64.1%",
                        "sonnet56": "62.7%",
                        "fable5": "62.7%",
                        "mythospreview": "61.1%",
                        "opus5": "57.8%",
                        "opus48": "59.3%",
                        "sonnet5": "58.7%",
                        "gpt56sol": "57.0%",
                        "gpt55": "56.5%",
                        "fable52": "59.6%",
                        "opus55": "57.0%",
                        "sonnet55": "62.1%",
                        "haiku55": "58.5%",
                        "gpt62sol": "53.9%",
                        "gemini4neon": "53.0%",
                        "gemini4hydrogen": "52.6%",
                        "gemini4argon": "49.1%",
                        "grok47": "56.0%"
                    },
                    "aa": [
                        "gpt63astra",
                        "opus56",
                        "sonnet56",
                        "fable52",
                        "opus55",
                        "sonnet55",
                        "haiku55",
                        "gpt62sol",
                        "gemini4neon",
                        "gemini4hydrogen",
                        "gemini4argon",
                        "grok47"
                    ]
                },
                {
                    "id": "healthbench_professional",
                    "name": "HealthBench Professional",
                    "tooltip": "Uzman hekim düzeyi klinik senaryolar (Mythos 5 değeri; kalkanlı Fable daha düşük).",
                    "values": {
                        "gpt63astra": "62.6%",
                        "opus56": "73.9%",
                        "sonnet56": "73.6%",
                        "opus55": "65.6%",
                        "fable51": "62.1%",
                        "fable5": "66.0%",
                        "mythospreview": "64.7%",
                        "opus5": "59.8%",
                        "opus48": "56.9%",
                        "sonnet55": "69.2%",
                        "sonnet5": "57.8%",
                        "haiku55": "64.8%",
                        "gpt6astra": "63.4%",
                        "gpt56sol": "60.5%",
                        "gpt55": "51.8%",
                        "fable52": "67.7%",
                        "gpt62sol": "65.4%",
                        "gemini4neon": "64.1%",
                        "gemini4hydrogen": "60.6%",
                        "gemini4argon": "55.1%",
                        "grok47": "55.8%"
                    },
                    "aa": [
                        "gpt63astra",
                        "opus56",
                        "sonnet56",
                        "fable52",
                        "gpt62sol",
                        "gemini4neon",
                        "gemini4hydrogen",
                        "gemini4argon",
                        "grok47"
                    ]
                },
                {
                    "id": "biomysterybench_human",
                    "name": "BioMysteryBench (insan)",
                    "tooltip": "Biyoloji araştırma bulmacaları; insanların çözebildiği küme (Mythos 5 değeri).",
                    "values": {
                        "fable5": "83.9%",
                        "mythospreview": "82.6%",
                        "opus48": "80.4%"
                    }
                },
                {
                    "id": "biomysterybench_hard",
                    "name": "BioMysteryBench (zor)",
                    "tooltip": "Biyoloji araştırma bulmacaları; zor küme (Mythos 5 değeri; kalkanlı Fable daha düşük).",
                    "values": {
                        "fable5": "46.1%",
                        "mythospreview": "29.6%",
                        "opus48": "40.0%"
                    }
                }
            ]
        },
        {
            "name": "GENEL BİLGİ & AKIL YÜRÜTME · BİLGİ & GERÇEKLİK",
            "id": "c4",
            "benchmarks": [
                {
                    "id": "mmlu_pro",
                    "name": "MMLU-Pro",
                    "tooltip": "14 disiplinde 12 bin çok seçmeli soru, MMLU'dan zor.",
                    "values": {
                        "opus46": "89.1%",
                        "gpt54": "87.5%",
                        "gemini31pro": "91.0%",
                        "qwen36plus": "88.5%",
                        "deepseekv4pro": "87.5%",
                        "deepseekv32": "81.2%",
                        "deepseekv3": "75.9%"
                    }
                },
                {
                    "id": "mmmlu_multilingual",
                    "name": "MMMLU (Çok Dilli)",
                    "tooltip": "Çok dilli MMLU; modelin farklı dillerdeki bilgi ve muhakeme kapasitesini ölçer.",
                    "values": {
                        "mythospreview": "92.7%",
                        "opus47": "91.5%",
                        "opus46": "91.1%",
                        "opus45": "90.8%",
                        "sonnet46": "89.3%",
                        "gemini31pro": "92.6%",
                        "gemini3pro": "91.8%",
                        "qwen36plus": "89.5%"
                    }
                },
                {
                    "id": "simpleqa_verified",
                    "name": "SimpleQA-Verified",
                    "tooltip": "Tek doğru yanıtı olan kısa bilgi soruları; halüsinasyon testi.",
                    "values": {
                        "opus46": "46.2%",
                        "gpt54": "45.3%",
                        "gemini31pro": "75.6%",
                        "deepseekv4pro": "57.9%",
                        "deepseekv3": "24.9%"
                    }
                },
                {
                    "id": "chinese_simpleqa",
                    "name": "Chinese-SimpleQA",
                    "tooltip": "Çince bilgi soruları için halüsinasyon testi.",
                    "values": {
                        "opus46": "76.2%",
                        "gpt54": "76.8%",
                        "gemini31pro": "85.9%",
                        "deepseekv4pro": "84.4%",
                        "deepseekv3": "64.8%"
                    }
                },
                {
                    "id": "ifbench",
                    "name": "IFBench",
                    "tooltip": "Yönerge ve format kurallarına tam uyum (instruction following). Kaynak: artificialanalysis.ai bağımsız ölçümü (tek tip kaynak).",
                    "values": {
                        "fable5": "63.5%",
                        "opus48": "62.2%",
                        "opus47": "58.6%",
                        "opus46": "53.1%",
                        "opus45": "58.0%",
                        "sonnet46": "56.6%",
                        "gpt56sol": "72.7%",
                        "gpt55": "75.9%",
                        "gpt54": "73.9%",
                        "gemini35flash": "74.6%",
                        "gemini31pro": "77.1%",
                        "gemini3pro": "70.4%",
                        "kimik26": "76.0%",
                        "glm52": "73.3%",
                        "glm51": "76.3%",
                        "qwen37max": "80.5%",
                        "qwen36plus": "75.2%",
                        "deepseekv4pro": "76.5%",
                        "deepseekv32": "60.7%",
                        "deepseekv3": "34.8%",
                        "minimaxm3": "82.9%",
                        "grok43": "81.3%",
                        "grok420": "81.2%",
                        "grok4": "53.7%"
                    }
                },
                {
                    "id": "omniscience_accuracy",
                    "name": "AA-Omniscience · Accuracy",
                    "tooltip": "Bilgi sorularında doğru yanıt oranı.",
                    "values": {
                        "kimik32flash": "35.8%",
                        "opus56": "76.2%",
                        "sonnet56": "71.6%",
                        "fable52": "79.1%",
                        "opus55": "65.5%",
                        "sonnet55": "51.5%",
                        "haiku55": "34.7%",
                        "gpt63astra": "65.4%",
                        "gpt62sol": "61.6%",
                        "gemini4neon": "60.5%",
                        "gemini4carbon": "58.3%",
                        "geminihelium": "55.9%",
                        "gemini4hydrogen": "50.5%",
                        "gemini4argon": "48.3%",
                        "kimik31pro": "48.9%",
                        "glm54": "26.0%",
                        "qwen4max": "43.7%",
                        "deepseekv41flash1214": "38.8%",
                        "deepseekv41flash": "39.6%",
                        "deepseekv4pro0813": "45.2%",
                        "minimaxm4": "41.0%",
                        "grok47": "42.7%",
                        "musewonderfull": "41.0%",
                        "musewonder": "38.0%"
                    },
                    "aa": [
                        "kimik32flash",
                        "opus56",
                        "sonnet56",
                        "fable52",
                        "opus55",
                        "sonnet55",
                        "haiku55",
                        "gpt63astra",
                        "gpt62sol",
                        "gemini4neon",
                        "gemini4carbon",
                        "geminihelium",
                        "gemini4hydrogen",
                        "gemini4argon",
                        "kimik31pro",
                        "glm54",
                        "qwen4max",
                        "deepseekv41flash1214",
                        "deepseekv41flash",
                        "deepseekv4pro0813",
                        "minimaxm4",
                        "grok47",
                        "musewonderfull",
                        "musewonder"
                    ]
                },
                {
                    "id": "omniscience_non_hallucination",
                    "name": "AA-Omniscience · Non-hallucination",
                    "tooltip": "Bilmediği sorularda yanlış bilgi vermekten kaçınma.",
                    "values": {
                        "kimik32flash": "69.2%",
                        "opus56": "69.0%",
                        "sonnet56": "65.4%",
                        "fable52": "40.7%",
                        "opus55": "49.7%",
                        "sonnet55": "56.7%",
                        "haiku55": "65.8%",
                        "gpt63astra": "36.0%",
                        "gpt62sol": "44.6%",
                        "gemini4neon": "85.6%",
                        "gemini4carbon": "88.6%",
                        "geminihelium": "81.9%",
                        "gemini4hydrogen": "91.5%",
                        "gemini4argon": "95.7%",
                        "kimik31pro": "62.7%",
                        "glm54": "88.1%",
                        "qwen4max": "71.6%",
                        "deepseekv41flash1214": "35.8%",
                        "deepseekv41flash": "35.9%",
                        "deepseekv4pro0813": "5.9%",
                        "minimaxm4": "58.4%",
                        "grok47": "80.0%",
                        "musewonderfull": "82.4%",
                        "musewonder": "79.1%"
                    },
                    "aa": [
                        "kimik32flash",
                        "opus56",
                        "sonnet56",
                        "fable52",
                        "opus55",
                        "sonnet55",
                        "haiku55",
                        "gpt63astra",
                        "gpt62sol",
                        "gemini4neon",
                        "gemini4carbon",
                        "geminihelium",
                        "gemini4hydrogen",
                        "gemini4argon",
                        "kimik31pro",
                        "glm54",
                        "qwen4max",
                        "deepseekv41flash1214",
                        "deepseekv41flash",
                        "deepseekv4pro0813",
                        "minimaxm4",
                        "grok47",
                        "musewonderfull",
                        "musewonder"
                    ]
                }
            ]
        },
        {
            "name": "GENEL BİLGİ & AKIL YÜRÜTME · SOYUT AKIL YÜRÜTME (ARC-AGI)",
            "id": "c5",
            "benchmarks": [
                {
                    "id": "arc_agi_1",
                    "name": "ARC-AGI-1",
                    "tooltip": "Yeni desen çıkarımını test eden soyut görsel bulmacalar (2019 orijinal).",
                    "values": {
                        "fable51": "97.5%",
                        "fable5": "98.5%",
                        "mythospreview": "91.2%",
                        "opus5": "97.5%",
                        "opus48": "92.5%",
                        "opus47": "93.5%",
                        "opus46": "93.0%",
                        "opus45": "80.0%",
                        "sonnet5": "87.5%",
                        "sonnet46": "86.5%",
                        "gpt56sol": "97.5%",
                        "gpt55": "95.0%",
                        "gpt54": "93.7%",
                        "gemini37flash": "87.2%",
                        "gemini35flash": "92.5%",
                        "gemini31pro": "98.0%",
                        "gemini3pro": "75.0%",
                        "kimik3": "94.5%",
                        "glm52": "77.0%",
                        "deepseekv32": "57.0%",
                        "grok420": "89.5%",
                        "grok4": "66.6%"
                    }
                },
                {
                    "id": "arc_agi_2",
                    "name": "ARC-AGI-2",
                    "tooltip": "Daha derin muhakeme gerektiren ikinci nesil ARC bulmacaları.",
                    "values": {
                        "fable51": "90.0%",
                        "fable5": "89.2%",
                        "mythospreview": "60.4%",
                        "opus5": "90.4%",
                        "opus48": "72.1%",
                        "opus47": "75.8%",
                        "opus46": "68.8%",
                        "opus45": "37.6%",
                        "sonnet5": "67.1%",
                        "sonnet46": "60.4%",
                        "gpt56sol": "92.5%",
                        "gpt55": "85.0%",
                        "gpt54": "74.0%",
                        "gemini37flash": "52.6%",
                        "gemini35flash": "72.1%",
                        "gemini31pro": "77.1%",
                        "gemini3pro": "31.1%",
                        "kimik3": "60.4%",
                        "glm52": "22.8%",
                        "deepseekv32": "4.0%",
                        "grok420": "65.1%",
                        "grok4": "15.9%"
                    }
                },
                {
                    "id": "arc_agi_3",
                    "name": "ARC-AGI-3",
                    "tooltip": "Etkileşimli oyun benzeri ortamlar içeren en yeni ARC sürümü.",
                    "values": {
                        "opus56": "81.4%",
                        "sonnet56": "63.7%",
                        "fable52": "65.7%",
                        "gpt63astra": "83.0%",
                        "fable5": "2.1%",
                        "mythospreview": "0.3%",
                        "opus5": "30.2%",
                        "opus48": "1.5%",
                        "opus47": "0.2%",
                        "opus46": "0.5%",
                        "gpt56sol": "7.8%",
                        "gpt55": "0.4%",
                        "gpt54": "0.2%",
                        "gemini31pro": "0.4%",
                        "grok420": "0.1%"
                    }
                }
            ]
        },
        {
            "name": "GENEL BİLGİ & AKIL YÜRÜTME · ÇOK BİÇİMLİ & GÖRSEL",
            "id": "c6",
            "benchmarks": [
                {
                    "id": "mmmu_pro_multimodal",
                    "name": "MMMU-Pro (Çok Modal)",
                    "tooltip": "Çok disiplinli çok kipli anlama (metin, görsel, çizelge).",
                    "values": {
                        "kimik32flash": "82.8%",
                        "opus46": "73.9%",
                        "sonnet46": "74.5%",
                        "gpt55": "81.2%",
                        "gpt54": "81.2%",
                        "gemini35flash": "83.6%",
                        "gemini31pro": "80.5%",
                        "gemini3pro": "81.0%",
                        "minimaxm3": "78.1%",
                        "opus55": "87.7%",
                        "gpt63astra": "88.5%",
                        "kimik31pro": "83.9%",
                        "glm54": "79.4%",
                        "deepseekv41flash": "80.6%",
                        "minimaxm4": "81.4%"
                    },
                    "aa": [
                        "kimik32flash",
                        "opus55",
                        "gpt63astra",
                        "kimik31pro",
                        "glm54",
                        "deepseekv41flash",
                        "minimaxm4"
                    ]
                },
                {
                    "id": "charxiv_reasoning_no_tools",
                    "name": "CharXiv Reasoning (araçsız)",
                    "tooltip": "Grafik anlama ve muhakeme; araç kullanmadan grafik sorularını çözme.",
                    "values": {
                        "fable5": "88.9%",
                        "mythospreview": "86.1%",
                        "opus47": "82.1%",
                        "opus46": "69.1%",
                        "gemini35flash": "84.2%"
                    }
                },
                {
                    "id": "charxiv_reasoning_with_tools",
                    "name": "CharXiv Reasoning (araçlı)",
                    "tooltip": "Grafik anlama ve muhakeme; kod araçlarıyla grafik sorularını çözme.",
                    "values": {
                        "fable5": "93.5%",
                        "mythospreview": "93.2%",
                        "opus47": "91.0%",
                        "opus46": "84.7%"
                    }
                },
                {
                    "id": "chartqapro_no_tools",
                    "name": "ChartQAPro (araçsız)",
                    "tooltip": "Grafik soru-cevap; araç kullanmadan.",
                    "values": {
                        "opus48": "69.4%",
                        "opus47": "67.6%"
                    }
                },
                {
                    "id": "chartqapro_with_tools",
                    "name": "ChartQAPro (araçlı)",
                    "tooltip": "Grafik soru-cevap; kod araçlarıyla.",
                    "values": {
                        "opus48": "72.3%",
                        "opus47": "69.8%"
                    }
                }
            ]
        },
        {
            "name": "MATEMATİK",
            "id": "c7",
            "benchmarks": [
                {
                    "id": "aime_2025",
                    "name": "AIME 2025",
                    "tooltip": "Amerikan Davetli Matematik Sınavı; 15 zorlu lise matematik problemi (araç yok).",
                    "values": {
                        "opus46": "99.8%",
                        "gemini31pro": "98.1%",
                        "gemini3pro": "95.0%",
                        "deepseekv32": "96.0%",
                        "grok4": "91.7%"
                    }
                },
                {
                    "id": "aime_2026",
                    "name": "AIME 2026",
                    "tooltip": "Amerikan Davetli Matematik Sınavı 2026; 15 zorlu lise matematik problemi (araç yok).",
                    "values": {
                        "opus47": "95.8%",
                        "opus46": "96.7%",
                        "opus45": "95.1%",
                        "gpt55": "97.5%",
                        "gpt54": "99.2%",
                        "gemini31pro": "98.3%",
                        "gemini3pro": "91.7%",
                        "kimik26": "95.8%",
                        "glm52": "99.2%",
                        "glm51": "95.8%",
                        "qwen36plus": "95.3%",
                        "deepseekv4pro": "95.8%",
                        "deepseekv32": "94.2%"
                    }
                },
                {
                    "id": "usamo_2026",
                    "name": "USAMO 2026",
                    "tooltip": "ABD Matematik Olimpiyatı; 6 ispat sorusu, 2 gün, cevap değil tam ispat yazılmalı (en zor lise matematik sınavı).",
                    "values": {
                        "mythospreview": "97.6%",
                        "opus46": "66.2%",
                        "gpt54": "95.2%",
                        "gemini31pro": "74.4%"
                    }
                },
                {
                    "id": "hmmt_2026_feb",
                    "name": "HMMT 2026 Feb",
                    "tooltip": "Harvard-MIT Matematik Turnuvası; ileri lise ve erken lisans matematiği.",
                    "values": {
                        "opus46": "96.2%",
                        "gpt54": "97.7%",
                        "gemini31pro": "94.7%",
                        "glm52": "92.5%",
                        "qwen36plus": "87.8%",
                        "deepseekv4pro": "95.2%"
                    }
                },
                {
                    "id": "imoanswerbench",
                    "name": "IMOAnswerBench",
                    "tooltip": "IMO sorularının sayısal cevaplarını test eden matematik ölçümü.",
                    "values": {
                        "opus46": "75.3%",
                        "gpt54": "91.4%",
                        "gemini31pro": "81.0%",
                        "glm52": "91.0%",
                        "qwen36plus": "83.8%",
                        "deepseekv4pro": "89.8%"
                    }
                },
                {
                    "id": "apex",
                    "name": "Apex",
                    "tooltip": "Uzman matematikçiler tarafından hazırlanan araştırma seviyesi matematik problemleri.",
                    "values": {
                        "opus46": "34.5%",
                        "gpt54": "54.1%",
                        "gemini31pro": "60.9%",
                        "gemini3pro": "18.4%",
                        "deepseekv4pro": "38.3%"
                    }
                },
                {
                    "id": "apex_shortlist",
                    "name": "Apex Shortlist",
                    "tooltip": "Uzman matematikçiler tarafından hazırlanan araştırma seviyesi matematik problemleri (kısaltılmış liste).",
                    "values": {
                        "opus46": "85.9%",
                        "gpt54": "78.1%",
                        "gemini31pro": "89.1%",
                        "deepseekv4pro": "90.2%"
                    }
                },
                {
                    "id": "arxivmath",
                    "name": "ArxivMath",
                    "tooltip": "arXiv makalelerinden türetilmiş matematik problemleri.",
                    "values": {
                        "fable5": "78.5%",
                        "mythospreview": "68.7%",
                        "opus48": "71.8%",
                        "gpt55": "71.5%",
                        "gemini31pro": "64.8%"
                    }
                },
                {
                    "id": "riemannbench",
                    "name": "RiemannBench",
                    "tooltip": "Araştırma düzeyi ileri matematik problemleri.",
                    "values": {
                        "fable5": "55.0%",
                        "mythospreview": "43.0%",
                        "opus48": "34.0%"
                    }
                }
            ]
        },
        {
            "name": "UZUN BAĞLAM (1M Token)",
            "id": "c8",
            "benchmarks": [
                {
                    "id": "mrcr_1m",
                    "name": "MRCR 1M",
                    "tooltip": "128k token bağlamda çok turlu sohbet ve geri çağırma testi (1M sürümü).",
                    "values": {
                        "opus46": "92.9%",
                        "gemini35flash": "26.6%",
                        "gemini31pro": "76.3%",
                        "deepseekv4pro": "83.5%"
                    }
                },
                {
                    "id": "corpusqa_1m",
                    "name": "CorpusQA 1M",
                    "tooltip": "1 milyon token bağlamda geniş belge korpus sorgu ve geri çağırma testi.",
                    "values": {
                        "opus46": "71.7%",
                        "gemini31pro": "53.8%",
                        "deepseekv4pro": "62.0%"
                    }
                },
                {
                    "id": "graphwalks_bfs_256k",
                    "name": "GraphWalks BFS 256K",
                    "tooltip": "256K bağlamda graf gezinme (BFS).",
                    "values": {
                        "fable5": "91.1%",
                        "mythospreview": "85.7%",
                        "opus48": "85.9%",
                        "opus47": "76.9%",
                        "opus46": "38.7%",
                        "gpt55": "73.7%",
                        "gpt54": "21.4%"
                    }
                },
                {
                    "id": "graphwalks_parents_256k",
                    "name": "GraphWalks Parents 256K",
                    "tooltip": "256K bağlamda graf ebeveyn düğüm bulma.",
                    "values": {
                        "fable5": "99.96%",
                        "mythospreview": "99.9%",
                        "opus48": "99.3%",
                        "opus47": "93.6%",
                        "gpt55": "90.1%"
                    }
                },
                {
                    "id": "mlcr_aa",
                    "name": "MLCR-AA",
                    "tooltip": "Uzun tıbbi belgeler üzerinden akıl yürütme.",
                    "values": {
                        "gpt63astra": "41.1%",
                        "fable52": "43.9%",
                        "opus55": "27.8%",
                        "sonnet55": "41.7%",
                        "haiku55": "35.0%",
                        "gpt62sol": "37.2%",
                        "gemini4neon": "31.7%",
                        "gemini4carbon": "19.4%",
                        "gemini4hydrogen": "21.1%",
                        "gemini4argon": "13.9%",
                        "kimik31pro": "38.3%",
                        "glm54": "20.6%",
                        "qwen4max": "19.4%",
                        "deepseekv41flash1214": "32.2%",
                        "deepseekv41flash": "26.7%",
                        "minimaxm4": "33.9%",
                        "grok47": "20.0%",
                        "musewonderfull": "22.2%",
                        "musewonder": "22.2%",
                        "opus56": "58.9%",
                        "sonnet56": "47.8%",
                        "geminihelium": "35.6%",
                        "kimik32flash": "25.6%"
                    },
                    "aa": [
                        "gpt63astra",
                        "fable52",
                        "opus55",
                        "sonnet55",
                        "haiku55",
                        "gpt62sol",
                        "gemini4neon",
                        "gemini4carbon",
                        "gemini4hydrogen",
                        "gemini4argon",
                        "kimik31pro",
                        "glm54",
                        "qwen4max",
                        "deepseekv41flash1214",
                        "deepseekv41flash",
                        "minimaxm4",
                        "grok47",
                        "musewonderfull",
                        "musewonder",
                        "opus56",
                        "sonnet56",
                        "geminihelium",
                        "kimik32flash"
                    ]
                }
            ]
        },
        {
            "name": "EYLEMCİ / BİLGİSAYAR KULLANIMI · TARAYICI & BİLGİSAYAR KULLANIMI",
            "id": "c10",
            "benchmarks": [
                {
                    "id": "browsecomp",
                    "name": "BrowseComp",
                    "tooltip": "Karmaşık bağımsız web tarama ve bilgi sentezi görevleri.",
                    "values": {
                        "fable5": "88.0%",
                        "mythospreview": "87.9%",
                        "opus5": "90.8%",
                        "opus48": "84.3%",
                        "opus47": "79.8%",
                        "opus46": "83.7%",
                        "sonnet5": "84.7%",
                        "sonnet46": "74.7%",
                        "gpt55": "84.4%",
                        "gpt54": "82.7%",
                        "gemini31pro": "85.9%",
                        "gemini3pro": "59.2%",
                        "deepseekv4pro": "83.4%",
                        "minimaxm3": "83.5%"
                    }
                },
                {
                    "id": "osworld_verified",
                    "name": "OSWorld-Verified",
                    "tooltip": "Simüle masaüstü işletim sisteminde gerçekçi bilgisayar kullanım görevleri.",
                    "values": {
                        "fable5": "85.0%",
                        "mythospreview": "85.4%",
                        "opus48": "83.4%",
                        "opus47": "82.8%",
                        "opus46": "72.7%",
                        "opus45": "66.3%",
                        "sonnet5": "81.2%",
                        "sonnet46": "72.5%",
                        "gpt55": "78.7%",
                        "gpt54": "75.0%",
                        "gemini35flash": "78.4%",
                        "gemini31pro": "76.2%",
                        "minimaxm3": "70.1%",
                        "musespark11": "80.8%"
                    }
                },
                {
                    "id": "screenspot_pro_no_tools",
                    "name": "ScreenSpot-Pro (araçsız)",
                    "tooltip": "Ekran arayüz öğesi konumlama; araçsız.",
                    "values": {
                        "opus48": "82.3%",
                        "opus47": "79.5%"
                    }
                },
                {
                    "id": "screenspot_pro_with_tools",
                    "name": "ScreenSpot-Pro (araçlı)",
                    "tooltip": "Ekran arayüz öğesi konumlama; araçlı.",
                    "values": {
                        "opus48": "87.9%",
                        "opus47": "87.6%"
                    }
                },
                {
                    "id": "automation_bench",
                    "name": "Automation Bench",
                    "tooltip": "Uçtan uca otomasyon iş akışı görevleri.",
                    "values": {
                        "fable5": "17.4%",
                        "opus5": "26.0%",
                        "opus48": "15.5%",
                        "opus47": "9.9%",
                        "sonnet5": "13.5%",
                        "gpt55": "12.9%",
                        "gemini35flash": "14.5%",
                        "gemini31pro": "9.6%"
                    }
                },
                {
                    "id": "automationbench_aa",
                    "name": "AutomationBench-AA",
                    "tooltip": "Çevrim içi uygulamalarda iş akışlarını otomatikleştirme.",
                    "values": {
                        "kimik32flash": "75.7%",
                        "opus56": "91.8%",
                        "sonnet56": "83.4%",
                        "fable52": "81.3%",
                        "opus55": "64.7%",
                        "sonnet55": "69.3%",
                        "haiku55": "45.9%",
                        "gpt63astra": "82.4%",
                        "gpt62sol": "68.9%",
                        "gemini4neon": "89.3%",
                        "gemini4carbon": "77.5%",
                        "geminihelium": "85.2%",
                        "gemini4hydrogen": "85.4%",
                        "gemini4argon": "76.6%",
                        "kimik31pro": "73.2%",
                        "glm54": "57.6%",
                        "qwen4max": "73.6%",
                        "deepseekv41flash1214": "75.8%",
                        "deepseekv41flash": "66.6%",
                        "deepseekv4pro0813": "52.7%",
                        "minimaxm4": "71.4%",
                        "grok47": "68.7%",
                        "musewonderfull": "66.8%",
                        "musewonder": "56.0%"
                    },
                    "aa": [
                        "kimik32flash",
                        "opus56",
                        "sonnet56",
                        "fable52",
                        "opus55",
                        "sonnet55",
                        "haiku55",
                        "gpt63astra",
                        "gpt62sol",
                        "gemini4neon",
                        "gemini4carbon",
                        "geminihelium",
                        "gemini4hydrogen",
                        "gemini4argon",
                        "kimik31pro",
                        "glm54",
                        "qwen4max",
                        "deepseekv41flash1214",
                        "deepseekv41flash",
                        "deepseekv4pro0813",
                        "minimaxm4",
                        "grok47",
                        "musewonderfull",
                        "musewonder"
                    ]
                }
            ]
        },
        {
            "name": "EYLEMCİ / BİLGİSAYAR KULLANIMI · ARAÇ & PROTOKOL KULLANIMI",
            "id": "c11",
            "benchmarks": [
                {
                    "id": "mcp_atlas",
                    "name": "MCP-Atlas",
                    "tooltip": "8 ortamda LLM eylemcileri değerlendirmek için çok görevli sınav.",
                    "values": {
                        "opus5": "85.8%",
                        "opus48": "82.2%",
                        "opus47": "79.1%",
                        "opus46": "75.8%",
                        "opus45": "62.3%",
                        "sonnet46": "61.3%",
                        "gpt55": "75.3%",
                        "gpt54": "68.1%",
                        "gemini35flash": "83.6%",
                        "gemini31pro": "78.2%",
                        "gemini3pro": "54.1%",
                        "glm52": "76.8%",
                        "qwen36plus": "74.1%",
                        "deepseekv4pro": "73.6%",
                        "minimaxm3": "74.2%",
                        "musespark11": "88.1%"
                    }
                },
                {
                    "id": "toolathlon",
                    "name": "Toolathlon",
                    "tooltip": "Çok araçlı iş akışları ve API entegrasyonunu test eden eylemci sınavı.",
                    "values": {
                        "opus46": "47.2%",
                        "gpt55": "55.6%",
                        "gpt54": "54.6%",
                        "gemini35flash": "56.5%",
                        "gemini31pro": "48.8%",
                        "deepseekv4pro": "51.8%"
                    }
                },
                {
                    "id": "2_bench_retail",
                    "name": "τ2-bench (Retail)",
                    "tooltip": "Araçlar ve API'lerle perakende ortamında müşteri hizmetleri eylemci görevleri.",
                    "values": {
                        "opus46": "91.9%",
                        "opus45": "88.9%",
                        "sonnet46": "91.7%",
                        "gemini31pro": "90.8%",
                        "gemini3pro": "85.3%"
                    }
                },
                {
                    "id": "2_bench_telecom",
                    "name": "τ2-bench (Telecom)",
                    "tooltip": "Telekom sektörü müşteri hizmetleri ortamında eylemci görevleri.",
                    "values": {
                        "opus46": "99.3%",
                        "opus45": "98.2%",
                        "sonnet46": "97.9%",
                        "gpt55": "98.0%",
                        "gpt54": "98.9%",
                        "gemini31pro": "99.3%",
                        "gemini3pro": "98.0%"
                    }
                },
                {
                    "id": "aa_calendarbench",
                    "name": "AA-CalendarBench",
                    "tooltip": "Takvim yönetimi ve planlama görevleri.",
                    "values": {
                        "fable52": "84.6%",
                        "opus55": "84.6%",
                        "sonnet55": "84.6%",
                        "haiku55": "7.7%",
                        "gpt62sol": "76.9%",
                        "gemini4neon": "76.9%",
                        "gemini4hydrogen": "76.9%",
                        "kimik31pro": "46.2%",
                        "qwen4max": "15.4%",
                        "deepseekv41flash": "23.1%"
                    },
                    "aa": [
                        "fable52",
                        "opus55",
                        "sonnet55",
                        "haiku55",
                        "gpt62sol",
                        "gemini4neon",
                        "gemini4hydrogen",
                        "kimik31pro",
                        "qwen4max",
                        "deepseekv41flash"
                    ]
                }
            ]
        },
        {
            "name": "EYLEMCİ / BİLGİSAYAR KULLANIMI · ALAN EYLEMCİLERİ (FİNANS/HUKUK/OFİS)",
            "id": "c12",
            "benchmarks": [
                {
                    "id": "finance_agent_v1_1",
                    "name": "Finance Agent v1.1",
                    "tooltip": "Finans sektörü eylemci görevleri; analiz, rapor ve karar alma.",
                    "values": {
                        "opus47": "64.4%",
                        "opus46": "60.1%",
                        "gpt55": "60.0%",
                        "gpt54": "61.5%",
                        "gemini31pro": "59.7%"
                    }
                },
                {
                    "id": "finance_agent_v2",
                    "name": "Finance Agent v2",
                    "tooltip": "Finans eylemci görevleri (v2).",
                    "values": {
                        "opus48": "53.9%",
                        "opus47": "51.5%",
                        "gpt55": "51.8%",
                        "gemini35flash": "57.9%",
                        "gemini31pro": "43.0%",
                        "musespark11": "57.2%"
                    }
                },
                {
                    "id": "legal_agent_harvey_set",
                    "name": "Legal Agent (Harvey seti)",
                    "tooltip": "Harvey'nin hukuk eylemci görevleri; yayımlanmamış değerlendirme seti.",
                    "values": {
                        "fable5": "13.3%",
                        "opus48": "10.4%",
                        "sonnet5": "5.8%",
                        "gpt55": "2.1%",
                        "gemini35flash": "0.8%",
                        "gemini31pro": "0.0%"
                    }
                },
                {
                    "id": "legal_agent_public_set",
                    "name": "Legal Agent (açık set)",
                    "tooltip": "Hukuk eylemci görevleri; kamuya açık set (Mythos 5 değeri).",
                    "values": {
                        "fable5": "16.9%",
                        "mythospreview": "13.4%",
                        "opus48": "9.6%",
                        "sonnet5": "8.9%"
                    }
                },
                {
                    "id": "officeqa_pro",
                    "name": "OfficeQA Pro",
                    "tooltip": "Gerçek ofis belgeleri üzerinde profesyonel görevler.",
                    "values": {
                        "fable5": "57.9%",
                        "opus48": "48.1%",
                        "gpt55": "52.6%",
                        "gemini31pro": "18.1%"
                    }
                },
                {
                    "id": "vending_bench_2",
                    "name": "Vending-Bench 2 ($)",
                    "tooltip": "Gerçek iş senaryolarında eylemci model performansını para kazanımıyla ölçer.",
                    "values": {
                        "fable5": "$5.680",
                        "opus5": "$11.182",
                        "opus48": "$5.787",
                        "opus47": "$10.937",
                        "opus46": "$8.018",
                        "opus45": "$4.967",
                        "sonnet5": "$6.378",
                        "sonnet46": "$7.204",
                        "gpt56sol": "$9.619",
                        "gpt55": "$7.524",
                        "gpt54": "$6.144",
                        "gemini35flash": "$5.396",
                        "gemini31pro": "$911",
                        "gemini3pro": "$5.478",
                        "kimik3": "$5.165",
                        "kimik26": "$6.205",
                        "glm52": "$8.314",
                        "glm51": "$5.634",
                        "qwen36plus": "$5.115",
                        "deepseekv4pro": "$3.285",
                        "deepseekv32": "$1.034",
                        "minimaxm3": "$2.158",
                        "grok45": "$3.887",
                        "grok420": "$4.663"
                    }
                },
                {
                    "id": "harvey_lab_aa",
                    "name": "Harvey LAB-AA v1.1",
                    "tooltip": "Hukuk alanında gerçek iş görevleri.",
                    "values": {
                        "opus56": "6.7%",
                        "sonnet56": "6.4%",
                        "fable52": "7.2%",
                        "opus55": "4.2%",
                        "sonnet55": "2.8%",
                        "haiku55": "0.6%",
                        "gpt63astra": "17.5%",
                        "gpt62sol": "11.1%",
                        "gemini4neon": "5.8%",
                        "gemini4carbon": "3.9%",
                        "gemini4argon": "3.9%",
                        "qwen4max": "9.4%",
                        "grok47": "9.4%",
                        "musewonderfull": "13.1%",
                        "musewonder": "10.0%"
                    },
                    "aa": [
                        "opus56",
                        "sonnet56",
                        "fable52",
                        "opus55",
                        "sonnet55",
                        "haiku55",
                        "gpt63astra",
                        "gpt62sol",
                        "gemini4neon",
                        "gemini4carbon",
                        "gemini4argon",
                        "qwen4max",
                        "grok47",
                        "musewonderfull",
                        "musewonder"
                    ]
                },
                {
                    "id": "aa_analyst_agent",
                    "name": "AA-AnalystAgent",
                    "tooltip": "Veri analizi gerektiren görevler.",
                    "values": {
                        "opus55": "56.2%",
                        "sonnet55": "57.5%",
                        "haiku55": "53.8%",
                        "gpt62sol": "53.8%",
                        "gemini4argon": "48.8%",
                        "kimik31pro": "38.8%",
                        "qwen4max": "46.3%",
                        "grok47": "52.5%"
                    },
                    "aa": [
                        "opus55",
                        "sonnet55",
                        "haiku55",
                        "gpt62sol",
                        "gemini4argon",
                        "kimik31pro",
                        "qwen4max",
                        "grok47"
                    ]
                }
            ]
        },
        {
            "name": "EYLEMCİ / BİLGİSAYAR KULLANIMI · BELGE & İKTİSADİ GÖREVLER",
            "id": "c13",
            "benchmarks": [
                {
                    "id": "hle_with_tools",
                    "name": "HLE (araçlı)",
                    "tooltip": "Python kod yorumlayıcı aracına erişimle Humanity's Last Exam.",
                    "values": {
                        "fable5": "64.5%",
                        "mythospreview": "64.7%",
                        "opus5": "64.7%",
                        "opus48": "57.9%",
                        "opus47": "54.7%",
                        "opus46": "53.3%",
                        "sonnet5": "57.4%",
                        "sonnet46": "49.0%",
                        "gpt55": "52.2%",
                        "gpt54": "58.7%",
                        "gemini31pro": "51.4%",
                        "qwen36plus": "50.6%",
                        "deepseekv4pro": "48.2%",
                        "grok4": "44.4%"
                    }
                },
                {
                    "id": "gdpval_aa_elo",
                    "name": "GDPval-AA (Elo)",
                    "tooltip": "GDPval (ekonomik değerli gerçek-dünya görevleri) AA Elo sürümü. Kaynak: artificialanalysis.ai bağımsız ölçümü (tek tip kaynak).",
                    "values": {
                        "fable5": "1932",
                        "opus48": "1890",
                        "opus47": "1753",
                        "opus46": "1619",
                        "opus45": "1450",
                        "sonnet46": "1676",
                        "gpt55": "1769",
                        "gpt54": "1674",
                        "gemini35flash": "1656",
                        "gemini31pro": "1314",
                        "gemini3pro": "1184",
                        "kimik26": "1481",
                        "glm52": "1524",
                        "glm51": "1535",
                        "qwen37max": "1300",
                        "qwen36plus": "1352",
                        "deepseekv4pro": "1554",
                        "deepseekv32": "1197",
                        "deepseekv3": "409",
                        "minimaxm3": "1670",
                        "grok43": "1098",
                        "grok420": "1168",
                        "grok4": "990"
                    }
                },
                {
                    "id": "aa_briefcase_202612",
                    "name": "AA-Briefcase (Elo) · 12/26",
                    "tooltip": "Artificial Analysis · 29/12/2026 · max / xhigh / high",
                    "values": {
                        "kimik32flash": "1747",
                        "opus56": "1756",
                        "sonnet56": "1731",
                        "fable52": "1778",
                        "opus55": "1791",
                        "sonnet55": "1805",
                        "haiku55": "1567",
                        "gpt63astra": "1748",
                        "gpt62sol": "1607",
                        "gemini4neon": "1691",
                        "gemini4carbon": "1611",
                        "geminihelium": "1751",
                        "gemini4hydrogen": "1560",
                        "gemini4argon": "1480",
                        "kimik31pro": "1662",
                        "glm54": "1652",
                        "qwen4max": "1676",
                        "deepseekv41flash1214": "1632",
                        "deepseekv41flash": "1570",
                        "deepseekv4pro0813": "1250",
                        "minimaxm4": "1623",
                        "grok47": "1629",
                        "musewonderfull": "1729",
                        "musewonder": "1659"
                    },
                    "aa": [
                        "kimik32flash",
                        "opus56",
                        "sonnet56",
                        "fable52",
                        "opus55",
                        "sonnet55",
                        "haiku55",
                        "gpt63astra",
                        "gpt62sol",
                        "gemini4neon",
                        "gemini4carbon",
                        "geminihelium",
                        "gemini4hydrogen",
                        "gemini4argon",
                        "kimik31pro",
                        "glm54",
                        "qwen4max",
                        "deepseekv41flash1214",
                        "deepseekv41flash",
                        "deepseekv4pro0813",
                        "minimaxm4",
                        "grok47",
                        "musewonderfull",
                        "musewonder"
                    ]
                },
                {
                    "id": "aa_briefcase_elo",
                    "name": "AA-Briefcase (Elo) · 11/26",
                    "tooltip": "Artificial Analysis; haftalar suren bilgi isi projelerinde uzun ufuklu basarim. Cozumleme niteligi Elo, sunum Elo ve olcut gecme oranini birlestiren bilesik puan.",
                    "values": {
                        "fable51": "1666",
                        "fable5": "1538",
                        "opus5": "1651",
                        "opus48": "1324",
                        "opus47": "1260",
                        "sonnet5": "1362",
                        "sonnet46": "1071",
                        "gpt62astra": "1643",
                        "gpt62sol": "1612",
                        "gemini4neon": "1700",
                        "gemini4carbon": "1611",
                        "gemini4hydrogen": "1568",
                        "gemini4argon": "1485",
                        "gpt6astra": "1568",
                        "gpt56sol": "1483",
                        "gpt55": "1143",
                        "gemini38flash": "1208",
                        "gemini37flash": "1124",
                        "gemini36flash": "959",
                        "gemini35flash": "873",
                        "gemini31pro": "466",
                        "kimik3": "1504",
                        "kimik26": "820",
                        "glm53": "1524",
                        "glm52": "1243",
                        "glm51": "969",
                        "qwen38max": "1398",
                        "qwen37max": "918",
                        "deepseekv4pro0813": "1273",
                        "deepseekv4pro": "930",
                        "minimaxm3": "1103",
                        "grok46": "1554",
                        "grok45": "1293",
                        "grok43": "764",
                        "musespark13": "1562",
                        "musespark12": "1354",
                        "musespark11": "868"
                    }
                },
                {
                    "id": "gdp_pdf_1_1",
                    "name": "GDP.pdf v1.1",
                    "tooltip": "GDP.pdf'in Aralık 2026 sürümü: uzun mesleki PDF'ler üzerinde araçlı ajan görevleri. v1.0 ile doğrudan karşılaştırılamaz.",
                    "values": {
                        "fable52": "43.6%",
                        "opus56": "42.0%",
                        "sonnet56": "39.2%",
                        "haiku55": "35.8%",
                        "gpt63astra": "47.6%",
                        "gpt62sol": "44.8%",
                        "gemini4neon": "41.0%",
                        "gemini4carbon": "41.2%",
                        "geminihelium": "37.4%",
                        "gemini4hydrogen": "38.0%",
                        "kimik32flash": "49.0%",
                        "kimik31pro": "50.6%",
                        "glm54": "42.8%",
                        "qwen4max": "35.0%",
                        "deepseekv41flash1214": "38.8%",
                        "minimaxm4": "35.6%",
                        "grok47": "45.2%",
                        "musewonderfull": "50.0%",
                        "musewonder": "46.2%"
                    },
                    "aa": [
                        "fable52",
                        "opus56",
                        "sonnet56",
                        "haiku55",
                        "gpt63astra",
                        "gpt62sol",
                        "gemini4neon",
                        "gemini4carbon",
                        "geminihelium",
                        "gemini4hydrogen",
                        "kimik32flash",
                        "kimik31pro",
                        "glm54",
                        "qwen4max",
                        "deepseekv41flash1214",
                        "minimaxm4",
                        "grok47",
                        "musewonderfull",
                        "musewonder"
                    ]
                },
                {
                    "id": "gdp_pdf_vision",
                    "name": "GDP.pdf (görsel)",
                    "tooltip": "GDPval görevlerinin PDF/görsel sürümü; araçsız belge anlama.",
                    "values": {
                        "fable5": "29.8%",
                        "opus48": "22.5%",
                        "gpt55": "24.9%",
                        "gemini31pro": "16.7%",
                        "fable52": "24.2%",
                        "opus55": "26.2%",
                        "sonnet55": "25.8%",
                        "haiku55": "20.8%",
                        "gpt63astra": "31.6%",
                        "gpt62sol": "30.0%",
                        "gemini4neon": "28.0%",
                        "gemini4carbon": "28.4%",
                        "gemini4hydrogen": "27.6%",
                        "gemini4argon": "21.8%",
                        "kimik31pro": "31.4%",
                        "glm54": "21.6%",
                        "qwen4max": "26.2%",
                        "deepseekv41flash": "17.2%",
                        "deepseekv4pro0813": "11.4%",
                        "minimaxm4": "27.4%",
                        "grok47": "20.0%",
                        "musewonderfull": "32.6%",
                        "musewonder": "30.6%"
                    },
                    "aa": [
                        "fable52",
                        "opus55",
                        "sonnet55",
                        "haiku55",
                        "gpt63astra",
                        "gpt62sol",
                        "gemini4neon",
                        "gemini4carbon",
                        "gemini4hydrogen",
                        "gemini4argon",
                        "kimik31pro",
                        "glm54",
                        "qwen4max",
                        "deepseekv41flash",
                        "deepseekv4pro0813",
                        "minimaxm4",
                        "grok47",
                        "musewonderfull",
                        "musewonder"
                    ]
                }
            ]
        },
        {
            "name": "SİBER GÜVENLİK",
            "id": "c14",
            "benchmarks": [
                {
                    "id": "cybergym",
                    "name": "CyberGym",
                    "tooltip": "Gerçek CTF yarışmalarından Bayrak-Yakala siber güvenlik meydan okumaları.",
                    "values": {
                        "mythospreview": "83.1%",
                        "opus47": "73.1%",
                        "opus46": "73.8%",
                        "gpt55": "81.8%",
                        "gpt54": "66.3%"
                    }
                },
                {
                    "id": "exploitbench",
                    "name": "ExploitBench",
                    "tooltip": "Gerçek yazılım zafiyetlerinden çalışan istismar üretme (Mythos 5 değeri; kalkanlı Fable daha düşük).",
                    "values": {
                        "fable5": "78.0%",
                        "mythospreview": "69.0%",
                        "opus48": "40.0%",
                        "gpt55": "34.0%"
                    }
                }
            ]
        }
    ],
    "aaSettings": {
        "fable52": "Claude Fable 5.2 (max)",
        "opus56": "Claude Opus 5.6 (max)",
        "sonnet56": "Claude Sonnet 5.6 (max)",
        "opus55": "Claude Opus 5.5 (max)",
        "sonnet55": "Claude Sonnet 5.5 (max)",
        "haiku55": "Claude Haiku 5.5 (max)",
        "gpt63astra": "GPT-6.3 Astra (max)",
        "gpt62sol": "GPT-6.2 Sol (max)",
        "gemini4neon": "Gemini 4 Neon (xhigh)",
        "gemini4carbon": "Gemini 4 Carbon (high)",
        "geminihelium": "Gemini Helium (xhigh)",
        "gemini4hydrogen": "Gemini 4 Hydrogen (xhigh)",
        "gemini4argon": "Gemini 4 Argon (high)",
        "kimik32flash": "Kimi K3.2 Flash (max)",
        "kimik31pro": "Kimi K3.1 Pro (max)",
        "glm54": "GLM-5.4 (max)",
        "qwen4max": "Qwen4 Max",
        "deepseekv41flash1214": "DeepSeek V4.1 Flash 1214 (max)",
        "deepseekv41flash": "DeepSeek V4.1 Flash 1017 (max)",
        "deepseekv4pro0813": "DeepSeek V4 Pro 0813 (max)",
        "minimaxm4": "MiniMax-M4 (max)",
        "grok47": "Grok 4.7 (xhigh)",
        "musewonderfull": "Muse Wonder Full (max)",
        "musewonder": "Muse Wonder (max)"
    }
};
