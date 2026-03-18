import json
from deep_translator import GoogleTranslator

source_en = {
    "appTitle": "iLovePomodoro",
    "modeFocus": "Focus",
    "modeShortBreak": "Short Break",
    "modeLongBreak": "Long Break",
    "labelFocusSession": "Focus Session",
    "tasksTitle": "Tasks",
    "emptyTasks": "No tasks yet. Add one!",
    "metaDescription": "Boost your deep work with iLovePomodoro, the ultimate free Pomodoro timer online. Manage tasks, customize focus sessions, and crush your goals with our minimalist productivity tool.",
    "seoHeroTitle": "Master Your Focus: The Science Behind the Pomodoro Technique and Why You Need a Digital Partner",
    "seoHeroP1": "In an era of constant notifications, social media pings, and the \"always-on\" digital culture, staying focused is no longer just a skill—it is a superpower. Whether you are a student preparing for exams, a software developer tackling complex code, or a creative professional juggling multiple projects, time is your most valuable asset.",
    "seoHeroP2": "If you have ever reached the end of a workday feeling exhausted but realizing you haven't actually finished your most important task, you aren't alone. The problem isn't usually a lack of effort; it is a lack of structure. This is where the Pomodoro Technique and tools like iLovePomodoro.com come in to transform your workflow.",
    "seoWhatIsTitle": "What is the Pomodoro Technique?",
    "seoWhatIsP1": "Invented in the late 1980s by Francesco Cirillo, the Pomodoro Technique is a time management method that uses a timer to break work into intervals, traditionally 25 minutes in length, separated by short breaks. Each interval is known as a pomodoro, from the Italian word for 'tomato', after the tomato-shaped kitchen timer Cirillo used as a university student.",
    "seoWhatIsP2": "The beauty of this method lies in its simplicity. By breaking large tasks into manageable chunks, you reduce the \"intimidation factor\" of a big project. More importantly, the frequent breaks keep your mind fresh and prevent the mental fatigue that often leads to procrastination.",
    "seoIntroTitle": "Introducing iLovePomodoro.com: Your New Productivity Hub",
    "seoIntroP1": "While a kitchen timer works, the modern digital professional needs something more integrated. iLovePomodoro.com was designed with a minimalist, distraction-free aesthetic to serve as your central productivity station.",
    "seoIntroP2": "Unlike cluttered apps that require a steep learning curve, iLovePomodoro offers:",
    "seoIntroL1": "<strong>Seamless Transitions:</strong> One-click toggling between Focus sessions, Short Breaks, and Long Breaks.",
    "seoIntroL2": "<strong>Integrated Task Management:</strong> A built-in \"Tasks\" section to list exactly what you are working on, ensuring your focus remains singular.",
    "seoIntroL3": "<strong>Modern UI/UX:</strong> A dark-themed, eye-friendly interface that fits perfectly into a developer or designer’s setup.",
    "seoHowToTitle": "How to Use the 25-Minute Timer for Maximum Results",
    "seoHowToP1": "To get the most out of your sessions on iLovePomodoro, follow these five proven steps:",
    "seoHowTo1": "<strong>1. Identify Your \"Big Rocks\":</strong> Before you start the timer, use the Task section on the site to write down your primary goal. Don't just say \"work\"; be specific, like \"Draft three paragraphs of the SEO article.\"",
    "seoHowTo2": "<strong>2. Set the Focus Timer:</strong> Hit the play button on the 25-minute Focus Session. During this time, your only job is the task at hand. If a distraction pops into your head, write it down for later and immediately return to the timer.",
    "seoHowTo3": "<strong>3. Take Your Short Break:</strong> When the timer ends, do not keep working. Use the Short Break feature. Get up, stretch, grab a glass of water, or look away from the screen. This 5-minute reset is what allows your brain to stay sharp for the next round.",
    "seoHowTo4": "<strong>4. Repeat and Track:</strong> Complete four \"Pomodoros.\" After the fourth session, use the Long Break feature. This 15-30 minute interval is crucial for long-term stamina throughout a 8-hour workday.",
    "seoWhyTitle": "Why iLovePomodoro Follows E-E-A-T Principles",
    "seoWhyP1": "As a creator of online tools, credibility is everything. iLovePomodoro.com is built on the foundation of productivity science. The interface is purposefully designed to minimize \"cognitive load\"—the amount of mental effort being used in the working memory. By keeping the site fast, accessible, and free of intrusive ads, we provide a trustworthy environment where users can actually get work done.",
    "seoBenefitsTitle": "The Benefits of Digital Time Management",
    "seoBenefits1": "<strong>Combats Procrastination:</strong> Starting is the hardest part. Telling yourself \"I only have to work for 25 minutes\" lowers the barrier to entry.",
    "seoBenefits2": "<strong>Improves Quality of Work:</strong> By eliminating multitasking, you engage in \"Deep Work,\" which leads to fewer errors and more creative breakthroughs.",
    "seoBenefits3": "<strong>Prevents Burnout:</strong> The mandatory breaks ensure you aren't staring at a screen for four hours straight, which is the primary cause of digital eye strain and mental exhaustion.",
    "seoCustomizeTitle": "Customize Your Workflow",
    "seoCustomizeP1": "Every brain works differently. While the 25/5 split is the standard, some people prefer the 50/10 rule (the \"Double Pomodoro\"). iLovePomodoro allows you the flexibility to choose the interval that fits your current energy level. Whether you need a quick sprint or a long-distance marathon, the tool adapts to you.",
    "seoFinalTitle": "Final Thoughts: Start Your First Session Today",
    "seoFinalP1": "Productivity isn't about working harder; it’s about working smarter. By combining the psychological power of the Pomodoro Technique with the clean, functional design of iLovePomodoro.com, you are setting yourself up for success.",
    "seoFinalP2": "Stop letting your day run you. Take control of your time, one 25-minute block at a time.",
    "settingsTitle": "Settings",
    "themeColor": "Theme Color",
    "durations": "Durations (minutes)",
    "autoStartBreaks": "Auto-start Breaks",
    "tickTockSound": "Tick-Tock Sound",
    "saveChanges": "Save Changes",
    "reportsTitle": "Activity Report",
    "statPomodoros": "Pomodoros Today",
    "statFocusTime": "Focus Time Today",
    "reportHistory": "Recent History",
    "noHistory": "No data available yet. Start the timer!",
    "close": "Close"
}


# The target languages
langs = {
    'es': 'es',
    'hi': 'hi',
    'zh': 'zh-CN',
    'ja': 'ja',
    'pt': 'pt',
    'fr': 'fr',
    'de': 'de',
    'ar': 'ar',
    'ru': 'ru'
}

translations = { 'en': source_en }

print("Starting translations...")
for lang_code, target_code in langs.items():
    print(f"Translating to {lang_code}...")
    lang_dict = {}
    translator = GoogleTranslator(source='en', target=target_code)
    for k, v in source_en.items():
        try:
            # Simple workaround to preserve html tags loosely
            res = translator.translate(v)
            lang_dict[k] = res
            print('.', end="", flush=True)
        except Exception as e:
            lang_dict[k] = v
            print('x', end="", flush=True)
    print(" done!")
    translations[lang_code] = lang_dict

with open('translations_data.js', 'w', encoding='utf-8') as f:
    f.write("const translations = ")
    f.write(json.dumps(translations, indent=4, ensure_ascii=False))
    f.write(";\n")

print("Finished writing translations_data.js!")
