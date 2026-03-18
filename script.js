document.addEventListener('DOMContentLoaded', () => {
    // === I18N DICTIONARY ===
    const translations = {
        "en": {
            "appTitle": "iLovePomodoro",
            "modeFocus": "Focus",
            "modeShortBreak": "Short Break",
            "modeLongBreak": "Long Break",
            "labelFocusSession": "Focus Session",
            "tasksTitle": "Tasks",
            "emptyTasks": "No tasks yet. Add one!",
            "seoHeroTitle": "The Ultimate Pomodoro Timer for Deep Focus & Productivity",
            "seoHeroP1": "Welcome to <strong>iLovePomodoro</strong>, your free, highly customizable online <strong>Pomodoro Timer</strong>. Whether you are studying for exams, coding a new application, or powering through daily office tasks, our aesthetic <em>focus timer</em> is designed to help you defeat procrastination, maintain deep work, and manage your time efficiently.",
            "seoWhatIsTitle": "What is the Pomodoro Technique?",
            "seoWhatIsP1": "The <strong>Pomodoro Technique</strong> is a scientifically proven time management system developed by Francesco Cirillo in the late 1980s. The methodology is incredibly simple but remarkably effective: it uses a timer to break down work into intervals, traditionally <strong>25 minutes in length</strong>, separated by short breaks.",
            "seoWhatIsP2": "These work intervals are known as <em>pomodoros</em>—the Italian word for tomato—named after the mechanical tomato-shaped kitchen timer Cirillo used during his university days. By implementing strict timeboxing, you train your brain to focus on a single task without the distraction of multitasking.",
            "seoHowToTitle": "How to Use Our Free Pomodoro Timer",
            "seoHowToP1": "Achieving peak productivity is easy with our intuitive <strong>tomato timer</strong> workflow. Follow these steps to master your time management:",
            "seoHowTo1": "<strong>Plan your session:</strong> Add your goals to the built-in <em>Task Manager</em> above.",
            "seoHowTo2": "<strong>Start the Focus Timer:</strong> Commit to 25 minutes of uninterrupted deep work.",
            "seoHowTo3": "<strong>Take a Short Break:</strong> When the alarm rings, take a 5-minute breather to stretch or grab water.",
            "seoHowTo4": "<strong>Repeat the cycle:</strong> Continue working. After completing 4 consecutive pomodoros, reward yourself with a <strong>Long Break</strong> (typically 15-30 minutes) to prevent burnout.",
            "seoWhyTitle": "Why is Timeboxing So Effective? (The Science of Focus)",
            "seoWhyP1": "Human attention spans are naturally erratic, and continuously staring at a screen leads to cognitive fatigue. Incorporating a <strong>study timer</strong> or <strong>work break timer</strong> enforces a rhythm of effort and recovery. Expert productivity coaches recommend the Pomodoro method because it creates a sense of urgency, limits Parkinson's Law (where work expands to fill the time allotted), and serves as an excellent <strong>ADHD focus tool</strong> by chunking overwhelming projects into bite-sized, actionable segments.",
            "seoWhy1": "<strong>Prevents Burnout:</strong> Mandatory breaks keep your mind fresh and reduce mental exhaustion.",
            "seoWhy2": "<strong>Enhances Accountability:</strong> Tracking your daily pomodoros helps measure real output instead of just busywork.",
            "seoWhy3": "<strong>Fully Customizable:</strong> Adjust the focus, short break, and long break durations in our <em>Settings</em> panel to perfectly match your personal workflow.",
            "seoFooterP": "Designed for professionals, students, and freelancers who aim to accomplish more in less time. Bookmark this page and make <strong>iLovePomodoro</strong> a staple in your daily productivity toolkit.",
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
        },
        "es": {
            "appTitle": "iLovePomodoro",
            "modeFocus": "Enfocar",
            "modeShortBreak": "Breve descanso",
            "modeLongBreak": "largo descanso",
            "labelFocusSession": "Sesión de enfoque",
            "tasksTitle": "Tareas",
            "emptyTasks": "Aún no hay tareas. ¡Agrega uno!",
            "seoHeroTitle": "El temporizador Pomodoro definitivo para una concentración profunda y productividad",
            "seoHeroP1": "Bienvenido a <strong>iLovePomodoro</strong>, su <strong>Pomodoro Timer</strong> en línea gratuito y altamente personalizable. Ya sea que esté estudiando para exámenes, codificando una nueva aplicación o realizando tareas diarias de oficina, nuestro <em>temporizador de enfoque</em> estético está diseñado para ayudarlo a vencer la procrastinación, mantener un trabajo profundo y administrar su tiempo de manera eficiente.",
            "seoWhatIsTitle": "¿Qué es la Técnica Pomodoro?",
            "seoWhatIsP1": "La <strong>Técnica Pomodoro</strong> es un sistema de gestión del tiempo científicamente probado desarrollado por Francesco Cirillo a finales de los años 80. La metodología es increíblemente simple pero notablemente efectiva: utiliza un cronómetro para dividir el trabajo en intervalos, tradicionalmente <strong>de 25 minutos de duración</strong>, separados por breves descansos.",
            "seoWhatIsP2": "Estos intervalos de trabajo se conocen como <em>pomodoros</em>, la palabra italiana para tomate, y reciben su nombre del cronómetro de cocina mecánico con forma de tomate que Cirillo usaba durante su época universitaria. Al implementar un timeboxing estricto, entrenas tu cerebro para concentrarse en una sola tarea sin la distracción de la multitarea.",
            "seoHowToTitle": "Cómo utilizar nuestro temporizador Pomodoro gratuito",
            "seoHowToP1": "Lograr la máxima productividad es fácil con nuestro flujo de trabajo intuitivo <strong>temporizador de tomate</strong>. Siga estos pasos para dominar la gestión de su tiempo:",
            "seoHowTo1": "<strong>Planifique su sesión:</strong> agregue sus objetivos al <em>Administrador de tareas</em> integrado arriba.",
            "seoHowTo2": "<strong>Inicie el temporizador de concentración:</strong> comprométase a realizar 25 minutos de trabajo profundo ininterrumpido.",
            "seoHowTo3": "<strong>Tómate un breve descanso:</strong> Cuando suene la alarma, tómate un respiro de 5 minutos para estirarte o tomar agua.",
            "seoHowTo4": "<strong>Repetir el ciclo:</strong> Continuar trabajando. Después de completar 4 pomodoros consecutivos, recompénsese con un <strong>descanso largo</strong> (normalmente de 15 a 30 minutos) para evitar el agotamiento.",
            "seoWhyTitle": "¿Por qué es tan efectivo el Timeboxing? (La ciencia del enfoque)",
            "seoWhyP1": "La capacidad de atención humana es naturalmente errática y mirar continuamente una pantalla provoca fatiga cognitiva. Incorporar un <strong>cronómetro de estudio</strong> o un <strong>cronómetro de pausa laboral</strong> impone un ritmo de esfuerzo y recuperación. Los entrenadores expertos en productividad recomiendan el método Pomodoro porque crea una sensación de urgencia, limita la Ley de Parkinson (donde el trabajo se expande para llenar el tiempo asignado) y sirve como una excelente <strong>herramienta de enfoque en el TDAH</strong> al dividir proyectos abrumadores en segmentos pequeños y procesables.",
            "seoWhy1": "<strong>Previene el agotamiento:</strong> los descansos obligatorios mantienen la mente fresca y reducen el agotamiento mental.",
            "seoWhy2": "<strong>Mejora la responsabilidad:</strong> el seguimiento de sus pomodoros diarios ayuda a medir el rendimiento real en lugar de simplemente el trabajo intenso.",
            "seoWhy3": "<strong>Totalmente personalizable:</strong> ajuste la duración del enfoque, los descansos cortos y los descansos largos en nuestro panel de <em>Configuración</em> para que se adapten perfectamente a su flujo de trabajo personal.",
            "seoFooterP": "Diseñado para profesionales, estudiantes y autónomos que buscan lograr más en menos tiempo. Añade esta página a favoritos y haz de <strong>iLovePomodoro</strong> un elemento básico en tu kit de herramientas de productividad diaria.",
            "settingsTitle": "Ajustes",
            "themeColor": "Color del tema",
            "durations": "Duraciones (minutos)",
            "autoStartBreaks": "Descansos de inicio automático",
            "tickTockSound": "Sonido de tic-tac",
            "saveChanges": "Guardar cambios",
            "reportsTitle": "Informe de actividad",
            "statPomodoros": "Pomodoros hoy",
            "statFocusTime": "Tiempo de concentración hoy",
            "reportHistory": "Historia reciente",
            "noHistory": "Aún no hay datos disponibles. ¡Inicia el cronómetro!",
            "close": "Cerca"
        },
        "hi": {
            "appTitle": "iLoveपोमोडोरो",
            "modeFocus": "केंद्र",
            "modeShortBreak": "छोटा सा ब्रेक",
            "modeLongBreak": "लंबा ब्रेक",
            "labelFocusSession": "फोकस सत्र",
            "tasksTitle": "कार्य",
            "emptyTasks": "अभी तक कोई कार्य नहीं. एक जोड़ें!",
            "seoHeroTitle": "गहन फोकस और उत्पादकता के लिए अंतिम पोमोडोरो टाइमर",
            "seoHeroP1": "<strong>iLovePomodoro</strong> में आपका स्वागत है, आपका मुफ़्त, उच्च अनुकूलन योग्य ऑनलाइन <strong>पोमोडोरो टाइमर</strong>। चाहे आप परीक्षाओं के लिए अध्ययन कर रहे हों, किसी नए एप्लिकेशन को कोड कर रहे हों, या दैनिक कार्यालय कार्यों को पूरा कर रहे हों, हमारा सौंदर्यपूर्ण <em>फोकस टाइमर</em> आपको विलंब को हराने, गहन कार्य को बनाए रखने और अपना समय कुशलतापूर्वक प्रबंधित करने में मदद करने के लिए डिज़ाइन किया गया है।",
            "seoWhatIsTitle": "पोमोडोरो तकनीक क्या है?",
            "seoWhatIsP1": "<strong>पोमोडोरो तकनीक</strong> एक वैज्ञानिक रूप से सिद्ध समय प्रबंधन प्रणाली है जिसे 1980 के दशक के अंत में फ्रांसेस्को सिरिलो द्वारा विकसित किया गया था। कार्यप्रणाली अविश्वसनीय रूप से सरल लेकिन उल्लेखनीय रूप से प्रभावी है: यह काम को अंतराल में विभाजित करने के लिए एक टाइमर का उपयोग करती है, पारंपरिक रूप से <strong>25 मिनट की लंबाई</strong>, जिसे छोटे ब्रेक द्वारा अलग किया जाता है।",
            "seoWhatIsP2": "इन कार्य अंतरालों को <em>पोमोडोरोस</em> के रूप में जाना जाता है - टमाटर के लिए इतालवी शब्द - जिसका नाम उनके विश्वविद्यालय के दिनों के दौरान उपयोग किए जाने वाले यांत्रिक टमाटर के आकार के रसोई टाइमर सिरिलो के नाम पर रखा गया है। सख्त टाइमबॉक्सिंग लागू करके, आप अपने मस्तिष्क को मल्टीटास्किंग से विचलित हुए बिना एक ही कार्य पर ध्यान केंद्रित करने के लिए प्रशिक्षित करते हैं।",
            "seoHowToTitle": "हमारे निःशुल्क पोमोडोरो टाइमर का उपयोग कैसे करें",
            "seoHowToP1": "हमारे सहज ज्ञान युक्त<strong>टमाटर टाइमर</strong> वर्कफ़्लो के साथ चरम उत्पादकता प्राप्त करना आसान है। अपने समय प्रबंधन में महारत हासिल करने के लिए इन चरणों का पालन करें:",
            "seoHowTo1": "<strong>अपने सत्र की योजना बनाएं:</strong> उपरोक्त अंतर्निहित <em>कार्य प्रबंधक</em> में अपने लक्ष्य जोड़ें।",
            "seoHowTo2": "<strong>फोकस टाइमर प्रारंभ करें:</strong> 25 मिनट के निर्बाध गहन कार्य के लिए प्रतिबद्ध रहें।",
            "seoHowTo3": "<strong>एक छोटा ब्रेक लें:</strong> जब अलार्म बजता है, तो पानी खींचने या खींचने के लिए 5 मिनट की सांस लें।",
            "seoHowTo4": "<strong>चक्र दोहराएँ:</strong> काम करना जारी रखें। लगातार 4 पोमोडोरोस पूरा करने के बाद, बर्नआउट से बचने के लिए अपने आप को एक <strong>लंबे ब्रेक</strong> (आमतौर पर 15-30 मिनट) से पुरस्कृत करें।",
            "seoWhyTitle": "टाइमबॉक्सिंग इतनी प्रभावी क्यों है? (फोकस का विज्ञान)",
            "seoWhyP1": "मानव ध्यान का दायरा स्वाभाविक रूप से अनियमित है, और लगातार स्क्रीन पर घूरने से संज्ञानात्मक थकान होती है। एक<strong>अध्ययन टाइमर</strong>या<strong>काम ब्रेक टाइमर</strong>को शामिल करने से प्रयास और पुनर्प्राप्ति की लय लागू होती है। विशेषज्ञ उत्पादकता प्रशिक्षक पोमोडोरो विधि की अनुशंसा करते हैं क्योंकि यह तात्कालिकता की भावना पैदा करता है, पार्किंसंस कानून (जहां आवंटित समय को पूरा करने के लिए काम का विस्तार होता है) को सीमित करता है, और भारी परियोजनाओं को काटने के आकार, कार्रवाई योग्य खंडों में विभाजित करके एक उत्कृष्ट <strong>एडीएचडी फोकस टूल</strong> के रूप में कार्य करता है।",
            "seoWhy1": "<strong>बर्नआउट को रोकता है:</strong> अनिवार्य ब्रेक आपके दिमाग को तरोताजा रखता है और मानसिक थकावट को कम करता है।",
            "seoWhy2": "<strong>जवाबदेही बढ़ाता है:</strong> अपने दैनिक पोमोडोरोज़ को ट्रैक करने से केवल व्यस्त कार्य के बजाय वास्तविक आउटपुट को मापने में मदद मिलती है।",
            "seoWhy3": "<strong>पूरी तरह से अनुकूलन योग्य:</strong> अपने व्यक्तिगत वर्कफ़्लो से पूरी तरह मेल खाने के लिए हमारे <em>सेटिंग्स</em> पैनल में फोकस, लघु ब्रेक और लंबी ब्रेक अवधि को समायोजित करें।",
            "seoFooterP": "पेशेवरों, छात्रों और फ्रीलांसरों के लिए डिज़ाइन किया गया है जिनका लक्ष्य कम समय में अधिक हासिल करना है। इस पेज को बुकमार्क करें और <strong>iLovePomodoro</strong> को अपने दैनिक उत्पादकता टूलकिट में प्रमुख बनाएं।",
            "settingsTitle": "सेटिंग्स",
            "themeColor": "थीम रंग",
            "durations": "अवधि (मिनट)",
            "autoStartBreaks": "ऑटो-स्टार्ट ब्रेक",
            "tickTockSound": "टिक-टॉक ध्वनि",
            "saveChanges": "परिवर्तनों को सुरक्षित करें",
            "reportsTitle": "गतिविधि रिपोर्ट",
            "statPomodoros": "पोमोडोरोस टुडे",
            "statFocusTime": "फोकस टाइम आज",
            "reportHistory": "हाल का इतिहास",
            "noHistory": "अभी तक कोई डेटा उपलब्ध नहीं है. टाइमर प्रारंभ करें!",
            "close": "बंद करना"
        },
        "zh": {
            "appTitle": "我爱番茄钟",
            "modeFocus": "重点",
            "modeShortBreak": "短暂休息",
            "modeLongBreak": "长假",
            "labelFocusSession": "焦点会议",
            "tasksTitle": "任务",
            "emptyTasks": "还没有任务。添加一个！",
            "seoHeroTitle": "终极番茄计时器，可实现深度专注和生产力",
            "seoHeroP1": "欢迎使用<strong>iLovePomodoro</strong>，您的免费、高度可定制的在线<strong>番茄计时器</strong>。无论您是在准备考试、编写新应用程序，还是在完成日常办公任务，我们美观的<em>专注计时器</em>旨在帮助您克服拖延症，保持深度工作并有效管理时间。",
            "seoWhatIsTitle": "什么是番茄工作法？",
            "seoWhatIsP1": "<strong>番茄工作法</strong>是一种经过科学验证的时间管理系统，由 Francesco Cirillo 在 20 世纪 80 年代末开发。该方法非常简单，但非常有效：它使用计时器将工作分解为多个时间间隔，传统上<strong>长度为 25 分钟</strong>，中间有短暂的休息。",
            "seoWhatIsP2": "这些工作间隔被称为“pomodoros”（意大利语，番茄的意思），以西里洛在大学期间使用的机械番茄形厨房计时器命名。通过实施严格的时间盒，您可以训练您的大脑专注于单一任务，而不会因多任务处理而分心。",
            "seoHowToTitle": "如何使用我们的免费番茄计时器",
            "seoHowToP1": "通过我们直观的<strong>番茄计时器</strong>工作流程，轻松实现最高生产力。请按照以下步骤来掌握时间管理：",
            "seoHowTo1": "<strong>计划您的会议：</strong>将您的目标添加到上面的内置任务管理器中。",
            "seoHowTo2": "<strong>启动专注计时器</strong>：承诺 25 分钟不间断的深度工作。",
            "seoHowTo3": "<strong>短暂休息</strong>：闹钟响起时，休息 5 分钟，伸展身体或喝水。",
            "seoHowTo4": "<strong>重复循环：</strong>继续工作。连续完成 4 个番茄钟后，奖励自己一次<strong>长时间休息</strong>（通常为 15-30 分钟），以防止倦怠。",
            "seoWhyTitle": "为什么时间盒如此有效？ （聚焦的科学）",
            "seoWhyP1": "人类的注意力本质上是不稳定的，持续盯着屏幕会导致认知疲劳。结合<strong>学习计时器</strong>或<strong>工作休息计时器</strong>可以加强努力和恢复的节奏。专家生产力教练推荐番茄工作法，因为它能创造一种紧迫感，限制帕金森定律（工作量会随着分配的时间而增加），并且通过将繁重的项目分成小块的、可操作的部分，成为一种优秀的<strong>注意力缺陷多动症焦点工具</strong>。",
            "seoWhy1": "<strong>防止倦怠：</strong>强制休息可以让您保持头脑清醒并减少精神疲惫。",
            "seoWhy2": "<strong>增强责任感：</strong>跟踪每日番茄钟有助于衡量实际产出，而不仅仅是忙碌的工作。",
            "seoWhy3": "<strong>完全可定制</strong>：在我们的“设置”面板中调整焦点、短休息和长休息持续时间，以完美匹配您的个人工作流程。",
            "seoFooterP": "专为希望在更短的时间内完成更多工作的专业人士、学生和自由职业者而设计。将此页面添加为书签，让 <strong>iLovePomodoro</strong> 成为您日常生产力工具包中的主要内容。",
            "settingsTitle": "设置",
            "themeColor": "主题颜色",
            "durations": "持续时间（分钟）",
            "autoStartBreaks": "自动启动中断",
            "tickTockSound": "滴答声",
            "saveChanges": "保存更改",
            "reportsTitle": "活动报告",
            "statPomodoros": "今日番茄钟",
            "statFocusTime": "今天的焦点时间",
            "reportHistory": "近代历史",
            "noHistory": "尚无可用数据。启动计时器！",
            "close": "关闭"
        },
        "ja": {
            "appTitle": "アイラブポモドーロ",
            "modeFocus": "集中",
            "modeShortBreak": "短い休憩",
            "modeLongBreak": "長期休暇",
            "labelFocusSession": "フォーカスセッション",
            "tasksTitle": "タスク",
            "emptyTasks": "まだタスクはありません。 1つ追加してください！",
            "seoHeroTitle": "深い集中力と生産性を実現する究極のポモドーロタイマー",
            "seoHeroP1": "<strong>iLovePomodoro</strong> へようこそ。無料で高度にカスタマイズ可能なオンライン<strong>ポモドーロ タイマー</strong>です。試験の勉強をしているときでも、新しいアプリケーションのコーディングをしているときでも、毎日の事務作業をこなしているときでも、当社の美しい<em>フォーカス タイマー</em>は、先延ばし癖を克服し、深い仕事を維持し、時間を効率的に管理できるように設計されています。",
            "seoWhatIsTitle": "ポモドーロテクニックとは何ですか?",
            "seoWhatIsP1": "<strong>ポモドーロ テクニック</strong>は、1980年代後半にフランチェスコ・シリロによって開発された、科学的に証明された時間管理システムです。この方法論は信じられないほどシンプルですが、驚くほど効果的です。タイマーを使用して作業を、伝統的には<strong>長さ 25 分</strong>の間隔に分割し、短い休憩で区切ります。",
            "seoWhatIsP2": "これらの作業間隔は<em>ポモドーロ</em>として知られており、イタリア語でトマトを意味し、シリロが大学時代に使用していたトマトの形をした機械式キッチン タイマーにちなんで名付けられました。厳密なタイムボックスを実装することで、マルチタスクに気を散らされることなく単一のタスクに集中できるように脳を訓練します。",
            "seoHowToTitle": "無料のポモドーロタイマーの使い方",
            "seoHowToP1": "直感的な<strong>トマト タイマー</strong>ワークフローを使用すると、最高の生産性を簡単に達成できます。時間管理をマスターするには、次の手順に従ってください。",
            "seoHowTo1": "<strong>セッションを計画する:</strong> 上記の組み込みの<em>タスク マネージャー</em>に目標を追加します。",
            "seoHowTo2": "<strong>フォーカス タイマーを開始します:</strong> 25 分間、中断のない集中的な作業を続けます。",
            "seoHowTo3": "<strong>短い休憩を取る:</strong> アラームが鳴ったら、ストレッチをしたり水を飲んだりするために 5 分間休憩を取ります。",
            "seoHowTo4": "<strong>サイクルを繰り返す:</strong> 作業を続けます。連続 4 回のポモドーロを完了したら、燃え尽き症候群を防ぐために<strong>長めの休憩</strong>（通常は 15 ～ 30 分）を自分にご褒美として与えましょう。",
            "seoWhyTitle": "タイムボックスはなぜそれほど効果的なのでしょうか? (集中の科学)",
            "seoWhyP1": "人間の注意力の持続時間は本来的に不安定であり、画面を見つめ続けると認知疲労につながります。 <strong>勉強タイマー</strong>や<strong>仕事休憩タイマー</strong>を組み込むと、努力と回復のリズムが強化されます。専門の生産性コーチがポモドーロ法を推奨しているのは、それが緊迫感を生み出し、パーキンソンの法則（割り当てられた時間を埋めるために仕事が拡大する）を制限し、膨大なプロジェクトを一口サイズの実行可能なセグメントに分割することで優れた<strong>ADHD 集中ツール</strong>として機能するためです。",
            "seoWhy1": "<strong>燃え尽き症候群の防止:</strong> 強制的な休憩は心を新鮮に保ち、精神的な疲労を軽減します。",
            "seoWhy2": "<strong>説明責任の強化:</strong> 毎日のポモドーロを追跡すると、単なる忙しい仕事ではなく、実際の成果を測定するのに役立ちます。",
            "seoWhy3": "<strong>完全にカスタマイズ可能:</strong> 個人のワークフローに完全に一致するように、<em>設定</em> パネルでフォーカス、短い休憩、長い休憩の時間を調整します。",
            "seoFooterP": "より短い時間でより多くのことを達成することを目指す専門家、学生、フリーランサー向けに設計されています。このページをブックマークして、<strong>iLovePomodoro</strong> を毎日の生産性ツールキットの定番にしましょう。",
            "settingsTitle": "設定",
            "themeColor": "テーマカラー",
            "durations": "持続時間 (分)",
            "autoStartBreaks": "自動開始ブレイク",
            "tickTockSound": "カチカチ音",
            "saveChanges": "変更を保存",
            "reportsTitle": "活動報告",
            "statPomodoros": "今日のポモドーロ",
            "statFocusTime": "今日は集中タイム",
            "reportHistory": "最近の履歴",
            "noHistory": "まだデータがありません。タイマーをスタートしてください！",
            "close": "近い"
        },
        "pt": {
            "appTitle": "iLovePomodoro",
            "modeFocus": "Foco",
            "modeShortBreak": "Curta pausa",
            "modeLongBreak": "Longa pausa",
            "labelFocusSession": "Sessão de Foco",
            "tasksTitle": "Tarefas",
            "emptyTasks": "Nenhuma tarefa ainda. Adicione um!",
            "seoHeroTitle": "O temporizador Pomodoro definitivo para foco profundo e produtividade",
            "seoHeroP1": "Bem-vindo ao <strong>iLovePomodoro</strong>, seu <strong>Pomodoro Timer</strong> on-line gratuito e altamente personalizável. Esteja você estudando para exames, programando um novo aplicativo ou realizando tarefas diárias de escritório, nosso <em>temporizador de foco</em> foi projetado para ajudá-lo a derrotar a procrastinação, manter um trabalho profundo e gerenciar seu tempo com eficiência.",
            "seoWhatIsTitle": "O que é a Técnica Pomodoro?",
            "seoWhatIsP1": "A <strong>Técnica Pomodoro</strong> é um sistema de gerenciamento de tempo cientificamente comprovado, desenvolvido por Francesco Cirillo no final dos anos 1980. A metodologia é incrivelmente simples, mas extremamente eficaz: ela usa um cronômetro para dividir o trabalho em intervalos, tradicionalmente de <strong>25 minutos de duração</strong>, separados por pequenos intervalos.",
            "seoWhatIsP2": "Esses intervalos de trabalho são conhecidos como <em>pomodoros</em> – a palavra italiana para tomate – em homenagem ao cronômetro mecânico de cozinha em forma de tomate que Cirillo usou durante seus tempos de universidade. Ao implementar um cronograma estrito, você treina seu cérebro para se concentrar em uma única tarefa sem a distração da multitarefa.",
            "seoHowToTitle": "Como usar nosso temporizador Pomodoro gratuito",
            "seoHowToP1": "Alcançar o pico de produtividade é fácil com nosso fluxo de trabalho intuitivo do <strong>temporizador de tomate</strong>. Siga estas etapas para dominar o gerenciamento do tempo:",
            "seoHowTo1": "<strong>Planeje sua sessão:</strong> adicione suas metas ao <em>Gerenciador de tarefas</em> integrado acima.",
            "seoHowTo2": "<strong>Inicie o Focus Timer:</strong> Comprometa-se com 25 minutos de trabalho profundo e ininterrupto.",
            "seoHowTo3": "<strong>Faça uma pequena pausa:</strong> Quando o alarme tocar, faça uma pausa de 5 minutos para se alongar ou pegar água.",
            "seoHowTo4": "<strong>Repita o ciclo:</strong> Continue trabalhando. Depois de completar 4 pomodoros consecutivos, recompense-se com uma <strong>Pausa Longa</strong> (normalmente de 15 a 30 minutos) para evitar o esgotamento.",
            "seoWhyTitle": "Por que o Timeboxing é tão eficaz? (A Ciência do Foco)",
            "seoWhyP1": "A capacidade de atenção humana é naturalmente errática e olhar continuamente para uma tela leva à fadiga cognitiva. Incorporar um <strong>cronômetro de estudo</strong> ou um <strong>cronômetro de pausa no trabalho</strong> reforça um ritmo de esforço e recuperação. Treinadores especializados em produtividade recomendam o método Pomodoro porque ele cria um senso de urgência, limita a Lei de Parkinson (onde o trabalho se expande para preencher o tempo alocado) e serve como uma excelente <strong>ferramenta de foco no TDAH</strong>, dividindo projetos esmagadores em segmentos pequenos e acionáveis.",
            "seoWhy1": "<strong>Evita o esgotamento:</strong> pausas obrigatórias mantêm sua mente renovada e reduzem a exaustão mental.",
            "seoWhy2": "<strong>Aumenta a responsabilidade:</strong> monitorar seus pomodoros diários ajuda a medir a produção real, em vez de apenas trabalho pesado.",
            "seoWhy3": "<strong>Totalmente personalizável:</strong> ajuste o foco, os intervalos curtos e os intervalos longos em nosso painel <em>Configurações</em> para combinar perfeitamente com seu fluxo de trabalho pessoal.",
            "seoFooterP": "Projetado para profissionais, estudantes e freelancers que desejam realizar mais em menos tempo. Marque esta página e faça do <strong>iLovePomodoro</strong> um item básico em seu kit de ferramentas de produtividade diária.",
            "settingsTitle": "Configurações",
            "themeColor": "Cor do tema",
            "durations": "Durações (minutos)",
            "autoStartBreaks": "Pausas de início automático",
            "tickTockSound": "Som Tick-Tock",
            "saveChanges": "Salvar alterações",
            "reportsTitle": "Relatório de atividades",
            "statPomodoros": "Pomodoros hoje",
            "statFocusTime": "Hora de focar hoje",
            "reportHistory": "História recente",
            "noHistory": "Ainda não há dados disponíveis. Inicie o cronômetro!",
            "close": "Fechar"
        },
        "fr": {
            "appTitle": "j'aimePomodoro",
            "modeFocus": "Se concentrer",
            "modeShortBreak": "Courte pause",
            "modeLongBreak": "Longue pause",
            "labelFocusSession": "Séance de réflexion",
            "tasksTitle": "Tâches",
            "emptyTasks": "Aucune tâche pour l'instant. Ajoutez-en un !",
            "seoHeroTitle": "La minuterie Pomodoro ultime pour une concentration et une productivité approfondies",
            "seoHeroP1": "Bienvenue sur <strong>iLovePomodoro</strong>, votre <strong>Minuterie Pomodoro</strong> en ligne gratuite et hautement personnalisable. Que vous étudiiez pour des examens, codiez une nouvelle application ou accomplissiez des tâches de bureau quotidiennes, notre <em>minuterie de concentration</em> esthétique est conçue pour vous aider à vaincre la procrastination, à maintenir un travail approfondi et à gérer votre temps efficacement.",
            "seoWhatIsTitle": "Qu'est-ce que la technique Pomodoro ?",
            "seoWhatIsP1": "La <strong>Technique Pomodoro</strong> est un système de gestion du temps scientifiquement prouvé, développé par Francesco Cirillo à la fin des années 1980. La méthodologie est incroyablement simple mais remarquablement efficace : elle utilise une minuterie pour diviser le travail en intervalles, traditionnellement d'une durée de <strong>25 minutes</strong>, séparés par de courtes pauses.",
            "seoWhatIsP2": "Ces intervalles de travail sont connus sous le nom de <em>pomodoros</em>, le mot italien pour tomate, du nom du minuteur de cuisine mécanique en forme de tomate que Cirillo utilisait pendant ses années universitaires. En mettant en œuvre un timeboxing strict, vous entraînez votre cerveau à se concentrer sur une seule tâche sans être distrait par le multitâche.",
            "seoHowToTitle": "Comment utiliser notre minuterie Pomodoro gratuite",
            "seoHowToP1": "Atteindre une productivité maximale est facile grâce à notre flux de travail intuitif <strong>minuterie tomate</strong>. Suivez ces étapes pour maîtriser votre gestion du temps :",
            "seoHowTo1": "<strong>Planifiez votre session :</strong> ajoutez vos objectifs au <em>Gestionnaire de tâches</em> intégré ci-dessus.",
            "seoHowTo2": "<strong>Démarrez le minuteur de concentration :</strong> engagez-vous à 25 minutes de travail en profondeur ininterrompu.",
            "seoHowTo3": "<strong>Faites une courte pause :</strong> Lorsque l'alarme sonne, prenez une pause de 5 minutes pour vous étirer ou récupérer de l'eau.",
            "seoHowTo4": "<strong>Répétez le cycle :</strong> Continuez à travailler. Après avoir terminé 4 pomodoros consécutifs, récompensez-vous avec une <strong>longue pause</strong> (généralement 15 à 30 minutes) pour éviter l'épuisement professionnel.",
            "seoWhyTitle": "Pourquoi le Timeboxing est-il si efficace ? (La science de la concentration)",
            "seoWhyP1": "La capacité d’attention humaine est naturellement irrégulière et le fait de regarder continuellement un écran entraîne une fatigue cognitive. L'intégration d'un <strong>minuterie d'étude</strong> ou d'un <strong>minuterie de pause travail</strong> impose un rythme d'effort et de récupération. Les coachs experts en productivité recommandent la méthode Pomodoro car elle crée un sentiment d'urgence, limite la loi de Parkinson (où le travail s'étend pour remplir le temps imparti) et constitue un excellent <strong>outil de concentration sur le TDAH</strong> en découpant des projets accablants en petits segments exploitables.",
            "seoWhy1": "<strong>Prévient l'épuisement professionnel</strong> : les pauses obligatoires gardent votre esprit frais et réduisent l'épuisement mental.",
            "seoWhy2": "<strong>Améliore la responsabilité</strong> : le suivi de vos pomodoros quotidiens permet de mesurer le rendement réel au lieu de simplement un travail fastidieux.",
            "seoWhy3": "<strong>Entièrement personnalisable</strong> : ajustez la durée de la mise au point, des pauses courtes et longues dans notre panneau <em>Paramètres</em> pour correspondre parfaitement à votre flux de travail personnel.",
            "seoFooterP": "Conçu pour les professionnels, les étudiants et les indépendants qui souhaitent accomplir plus en moins de temps. Ajoutez cette page à vos favoris et faites de <strong>iLovePomodoro</strong> un incontournable de votre boîte à outils de productivité quotidienne.",
            "settingsTitle": "Paramètres",
            "themeColor": "Couleur du thème",
            "durations": "Durées (minutes)",
            "autoStartBreaks": "Pauses de démarrage automatique",
            "tickTockSound": "Son tic-tac",
            "saveChanges": "Enregistrer les modifications",
            "reportsTitle": "Rapport d'activité",
            "statPomodoros": "Pomodoros aujourd'hui",
            "statFocusTime": "Temps de concentration aujourd'hui",
            "reportHistory": "Histoire récente",
            "noHistory": "Aucune donnée disponible pour l'instant. Démarrez le chronomètre !",
            "close": "Fermer"
        },
        "de": {
            "appTitle": "Ich liebe Pomodoro",
            "modeFocus": "Fokus",
            "modeShortBreak": "Kurze Pause",
            "modeLongBreak": "Lange Pause",
            "labelFocusSession": "Fokussitzung",
            "tasksTitle": "Aufgaben",
            "emptyTasks": "Noch keine Aufgaben. Fügen Sie eins hinzu!",
            "seoHeroTitle": "Der ultimative Pomodoro-Timer für tiefe Konzentration und Produktivität",
            "seoHeroP1": "Willkommen bei <strong>iLovePomodoro</strong>, Ihrem kostenlosen, hochgradig anpassbaren Online-<strong>Pomodoro-Timer</strong>. Egal, ob Sie für Prüfungen lernen, eine neue Anwendung programmieren oder alltägliche Büroaufgaben erledigen, unser ästhetischer <em>Fokus-Timer</em> soll Ihnen dabei helfen, das Aufschieben zu überwinden, intensiv zu arbeiten und Ihre Zeit effizient zu verwalten.",
            "seoWhatIsTitle": "Was ist die Pomodoro-Technik?",
            "seoWhatIsP1": "Die <strong>Pomodoro-Technik</strong> ist ein wissenschaftlich erprobtes Zeitmanagementsystem, das Ende der 1980er Jahre von Francesco Cirillo entwickelt wurde. Die Methodik ist unglaublich einfach, aber bemerkenswert effektiv: Sie verwendet einen Timer, um die Arbeit in Intervalle von traditionell <strong>25 Minuten Länge</strong> aufzuteilen, die durch kurze Pausen getrennt sind.",
            "seoWhatIsP2": "Diese Arbeitsintervalle sind als <em>pomodoros</em> bekannt – das italienische Wort für Tomate – benannt nach dem mechanischen Küchentimer in Tomatenform, den Cirillo während seiner Studienzeit verwendete. Durch die Implementierung eines strikten Timeboxings trainieren Sie Ihr Gehirn, sich auf eine einzelne Aufgabe zu konzentrieren, ohne durch Multitasking abgelenkt zu werden.",
            "seoHowToTitle": "So verwenden Sie unseren kostenlosen Pomodoro-Timer",
            "seoHowToP1": "Mit unserem intuitiven <strong>Tomaten-Timer</strong>-Workflow ist es ganz einfach, maximale Produktivität zu erzielen. Befolgen Sie diese Schritte, um Ihr Zeitmanagement zu meistern:",
            "seoHowTo1": "<strong>Planen Sie Ihre Sitzung:</strong> Fügen Sie Ihre Ziele zum oben integrierten <em>Task-Manager</em> hinzu.",
            "seoHowTo2": "<strong>Starten Sie den Fokus-Timer:</strong> Nehmen Sie sich 25 Minuten ununterbrochene Tiefenarbeit vor.",
            "seoHowTo3": "<strong>Machen Sie eine kurze Pause:</strong> Wenn der Wecker klingelt, machen Sie eine 5-minütige Verschnaufpause, um sich zu dehnen oder Wasser zu trinken.",
            "seoHowTo4": "<strong>Wiederholen Sie den Zyklus:</strong> Arbeiten Sie weiter. Belohnen Sie sich nach dem Abschluss von 4 aufeinanderfolgenden Pomodoros mit einer <strong>langen Pause</strong> (normalerweise 15–30 Minuten), um einem Burnout vorzubeugen.",
            "seoWhyTitle": "Warum ist Timeboxing so effektiv? (Die Wissenschaft des Fokus)",
            "seoWhyP1": "Die menschliche Aufmerksamkeitsspanne schwankt von Natur aus und das ständige Starren auf einen Bildschirm führt zu kognitiver Ermüdung. Durch die Integration eines <strong>Lern-Timers</strong> oder eines <strong>Arbeitspausen-Timers</strong> wird ein Rhythmus aus Anstrengung und Erholung erzwungen. Erfahrene Produktivitätstrainer empfehlen die Pomodoro-Methode, weil sie ein Gefühl der Dringlichkeit erzeugt, das Parkinson-Gesetz einschränkt (bei dem sich die Arbeit ausdehnt, um die vorgesehene Zeit auszufüllen) und als hervorragendes <strong>ADHS-Fokus-Tool</strong> dient, indem überwältigende Projekte in mundgerechte, umsetzbare Segmente aufgeteilt werden.",
            "seoWhy1": "<strong>Verhindert Burnout:</strong> Obligatorische Pausen halten Ihren Geist frisch und reduzieren geistige Erschöpfung.",
            "seoWhy2": "<strong>Verbessert die Verantwortlichkeit:</strong> Wenn Sie Ihre täglichen Pomodoros verfolgen, können Sie die tatsächliche Leistung und nicht nur die geschäftige Arbeit messen.",
            "seoWhy3": "<strong>Vollständig anpassbar:</strong> Passen Sie den Fokus sowie die Dauer der kurzen und langen Pausen in unserem Bereich <em>Einstellungen</em> an, um sie perfekt an Ihren persönlichen Arbeitsablauf anzupassen.",
            "seoFooterP": "Entwickelt für Berufstätige, Studenten und Freiberufler, die in kürzerer Zeit mehr erreichen möchten. Setzen Sie ein Lesezeichen auf diese Seite und machen Sie <strong>iLovePomodoro</strong> zu einem festen Bestandteil Ihres täglichen Produktivitäts-Toolkits.",
            "settingsTitle": "Einstellungen",
            "themeColor": "Themenfarbe",
            "durations": "Dauer (Minuten)",
            "autoStartBreaks": "Pausen automatisch starten",
            "tickTockSound": "Tick-Tock-Sound",
            "saveChanges": "Änderungen speichern",
            "reportsTitle": "Aktivitätsbericht",
            "statPomodoros": "Pomodoros heute",
            "statFocusTime": "Fokuszeit heute",
            "reportHistory": "Jüngste Geschichte",
            "noHistory": "Noch keine Daten verfügbar. Starten Sie den Timer!",
            "close": "Schließen"
        },
        "ar": {
            "appTitle": "iLovePomodoro",
            "modeFocus": "ركز",
            "modeShortBreak": "استراحة قصيرة",
            "modeLongBreak": "استراحة طويلة",
            "labelFocusSession": "جلسة التركيز",
            "tasksTitle": "المهام",
            "emptyTasks": "لا توجد مهام حتى الآن. أضف واحدة!",
            "seoHeroTitle": "مؤقت بومودورو المثالي للتركيز العميق والإنتاجية",
            "seoHeroP1": "مرحبًا بك في <strong>iLovePomodoro</strong>، <strong>Pomodoro Timer</strong> المجاني والقابل للتخصيص بشكل كبير عبر الإنترنت. سواء كنت تدرس للامتحانات، أو تقوم ببرمجة تطبيق جديد، أو تقوم بالمهام المكتبية اليومية، فإن <em>مؤقت التركيز</em> الجمالي الخاص بنا مصمم لمساعدتك على التغلب على التسويف، والحفاظ على العمل العميق، وإدارة وقتك بكفاءة.",
            "seoWhatIsTitle": "ما هي تقنية البومودورو؟",
            "seoWhatIsP1": "<strong>تقنية بومودورو</strong> هي نظام مثبت علميًا لإدارة الوقت طوره فرانشيسكو سيريلو في أواخر الثمانينيات. المنهجية بسيطة للغاية ولكنها فعالة بشكل ملحوظ: فهي تستخدم مؤقتًا لتقسيم العمل إلى فترات زمنية، تقليديًا <strong>مدة كل منها 25 دقيقة</strong>، مفصولة بفواصل قصيرة.",
            "seoWhatIsP2": "تُعرف فترات العمل هذه باسم <em>بومودوروس</em> - الكلمة الإيطالية التي تعني طماطم - والتي سميت على اسم مؤقت المطبخ الميكانيكي على شكل طماطم الذي استخدمه سيريلو خلال أيام دراسته الجامعية. من خلال تطبيق نظام زمني صارم، يمكنك تدريب عقلك على التركيز على مهمة واحدة دون تشتيت الانتباه بسبب تعدد المهام.",
            "seoHowToTitle": "كيفية استخدام مؤقت بومودورو المجاني الخاص بنا",
            "seoHowToP1": "يعد تحقيق أعلى إنتاجية أمرًا سهلاً من خلال سير عمل <strong>مؤقت الطماطم</strong> البديهي. اتبع هذه الخطوات لإتقان إدارة وقتك:",
            "seoHowTo1": "<strong>التخطيط لجلستك:</strong> أضف أهدافك إلى <em>مدير المهام</em> المدمج أعلاه.",
            "seoHowTo2": "<strong>بدء مؤقت التركيز:</strong> التزم بـ 25 دقيقة من العمل العميق المتواصل.",
            "seoHowTo3": "<strong>خذ استراحة قصيرة:</strong> عندما يرن المنبه، خذ استراحة لمدة 5 دقائق لتمتد أو تلتقط الماء.",
            "seoHowTo4": "<strong>كرر الدورة:</strong> استمر في العمل. بعد الانتهاء من 4 بومودوروس متتالية، كافئ نفسك بـ <strong>استراحة طويلة</strong> (عادةً من 15 إلى 30 دقيقة) لمنع الإرهاق.",
            "seoWhyTitle": "لماذا يعتبر Timeboxing فعالا جدا؟ (علم التركيز)",
            "seoWhyP1": "إن فترات انتباه الإنسان غير منتظمة بشكل طبيعي، ويؤدي التحديق المستمر في الشاشة إلى الإرهاق المعرفي. يؤدي دمج <strong>مؤقت الدراسة</strong> أو <strong>مؤقت استراحة العمل</strong> إلى فرض إيقاع الجهد والتعافي. يوصي مدربو الإنتاجية الخبراء بطريقة بومودورو لأنها تخلق إحساسًا بالإلحاح، وتحد من قانون باركنسون (حيث يتوسع العمل لملء الوقت المخصص)، وتعمل بمثابة <strong>أداة تركيز ممتازة لاضطراب فرط الحركة ونقص الانتباه</strong> عن طريق تقسيم المشاريع المرهقة إلى أجزاء صغيرة الحجم وقابلة للتنفيذ.",
            "seoWhy1": "<strong>يمنع الإرهاق:</strong> فترات الراحة الإلزامية تبقي عقلك منتعشًا وتقلل من الإرهاق الذهني.",
            "seoWhy2": "<strong>يعزز المساءلة:</strong> يساعد تتبع بومودوروس اليومي في قياس الناتج الحقيقي بدلاً من مجرد العمل المزدحم.",
            "seoWhy3": "<strong>قابل للتخصيص بالكامل:</strong> اضبط فترات التركيز والفواصل القصيرة والطويلة في لوحة <em>الإعدادات</em> لتتوافق تمامًا مع سير عملك الشخصي.",
            "seoFooterP": "مصمم للمحترفين والطلاب والمستقلين الذين يهدفون إلى إنجاز المزيد في وقت أقل. قم بوضع إشارة مرجعية على هذه الصفحة واجعل <strong>iLovePomodoro</strong> عنصرًا أساسيًا في مجموعة أدوات الإنتاجية اليومية لديك.",
            "settingsTitle": "إعدادات",
            "themeColor": "لون الموضوع",
            "durations": "المدة (بالدقائق)",
            "autoStartBreaks": "فواصل البدء التلقائي",
            "tickTockSound": "صوت تيك توك",
            "saveChanges": "حفظ التغييرات",
            "reportsTitle": "تقرير النشاط",
            "statPomodoros": "بومودورو اليوم",
            "statFocusTime": "وقت التركيز اليوم",
            "reportHistory": "التاريخ الحديث",
            "noHistory": "لا توجد بيانات متاحة حتى الآن. بدء الموقت!",
            "close": "يغلق"
        },
        "ru": {
            "appTitle": "iLovePomodoro",
            "modeFocus": "Фокус",
            "modeShortBreak": "Короткий перерыв",
            "modeLongBreak": "Длинный перерыв",
            "labelFocusSession": "Фокус-сессия",
            "tasksTitle": "Задачи",
            "emptyTasks": "Заданий пока нет. Добавьте один!",
            "seoHeroTitle": "Лучший таймер Pomodoro для глубокой фокусировки и продуктивности",
            "seoHeroP1": "Добро пожаловать в <strong>iLovePomodoro</strong>, бесплатный онлайн-<strong>Таймер Помодоро</strong> с широкими возможностями настройки. Готовитесь ли вы к экзаменам, программируете новое приложение или выполняете повседневные офисные задачи, наш эстетичный <em>таймер фокусировки</em> создан, чтобы помочь вам победить прокрастинацию, продолжать усердно работать и эффективно управлять своим временем.",
            "seoWhatIsTitle": "Что такое техника Помидора?",
            "seoWhatIsP1": "<strong>Техника Помидора</strong> — это научно проверенная система управления временем, разработанная Франческо Чирилло в конце 1980-х годов. Методика невероятно проста, но удивительно эффективна: она использует таймер, чтобы разбить работу на интервалы, традиционно <strong>продолжительностью 25 минут</strong>, разделенные короткими перерывами.",
            "seoWhatIsP2": "Эти рабочие интервалы известны как <em>pomodoros</em> — итальянское слово, обозначающее помидор, — названное в честь механического кухонного таймера в форме помидора, который Чирилло использовал во время учебы в университете. Внедряя строгие временные рамки, вы тренируете свой мозг концентрироваться на одной задаче, не отвлекаясь на многозадачность.",
            "seoHowToTitle": "Как использовать наш бесплатный таймер Pomodoro",
            "seoHowToP1": "Достичь максимальной производительности легко с помощью нашего интуитивно понятного рабочего процесса <strong>таймера для томатов</strong>. Выполните следующие шаги, чтобы овладеть своим тайм-менеджментом:",
            "seoHowTo1": "<strong>Спланируйте сеанс</strong>. Добавьте свои цели во встроенный <em>Диспетчер задач</em>, расположенный выше.",
            "seoHowTo2": "<strong>Запустите таймер концентрации</strong>. Посвятите 25 минут непрерывной глубокой работе.",
            "seoHowTo3": "<strong>Сделайте небольшой перерыв</strong>. Когда зазвонит будильник, сделайте 5-минутную передышку, чтобы размяться или попить воды.",
            "seoHowTo4": "<strong>Повторите цикл:</strong> Продолжайте работать. После выполнения 4 последовательных «помидоров» вознаградите себя <strong>длинным перерывом</strong> (обычно 15–30 минут), чтобы предотвратить выгорание.",
            "seoWhyTitle": "Почему тайм-боксинг настолько эффективен? (Наука фокуса)",
            "seoWhyP1": "Человеческое внимание естественным образом нестабильно, а постоянный взгляд на экран приводит к когнитивной усталости. Использование <strong>таймера учебы</strong> или <strong>таймера перерыва в работе</strong> обеспечивает ритм усилий и восстановления. Опытные тренеры по продуктивности рекомендуют метод Помидора, потому что он создает ощущение срочности, ограничивает закон Паркинсона (когда работа расширяется, чтобы заполнить отведенное время) и служит отличным <strong>инструментом фокусировки на СДВГ</strong>, разбивая сложные проекты на небольшие, действенные сегменты.",
            "seoWhy1": "<strong>Предотвращает выгорание</strong>. Обязательные перерывы сохраняют свежесть ума и снижают умственное утомление.",
            "seoWhy2": "<strong>Повышает ответственность.</strong> Отслеживание ежедневных «помидоров» помогает измерять реальный результат, а не просто занятую работу.",
            "seoWhy3": "<strong>Полная настройка</strong>. Настройте фокус, продолжительность коротких и длинных перерывов на нашей панели <em>Настройки</em>, чтобы они идеально соответствовали вашему личному рабочему процессу.",
            "seoFooterP": "Предназначен для профессионалов, студентов и фрилансеров, которые стремятся добиться большего за меньшее время. Добавьте эту страницу в закладки и сделайте <strong>iLovePomodoro</strong> основным элементом своего ежедневного набора инструментов для повышения производительности.",
            "settingsTitle": "Настройки",
            "themeColor": "Цвет темы",
            "durations": "Продолжительность (минуты)",
            "autoStartBreaks": "Автозапуск Перерывы",
            "tickTockSound": "Звук Тик-Так",
            "saveChanges": "Сохранить изменения",
            "reportsTitle": "Отчет о деятельности",
            "statPomodoros": "Помидоры сегодня",
            "statFocusTime": "Время фокуса сегодня",
            "reportHistory": "Новейшая история",
            "noHistory": "Данных пока нет. Запустите таймер!",
            "close": "Закрывать"
        }
    };

    // === THEMES DICTIONARY ===
    const themeColors = {
        sky: { 400: '#38bdf8', 500: '#0ea5e9', 600: '#0284c7' },
        rose: { 400: '#fb7185', 500: '#f43f5e', 600: '#e11d48' },
        violet: { 400: '#a78bfa', 500: '#8b5cf6', 600: '#7c3aed' },
        emerald: { 400: '#34d399', 500: '#10b981', 600: '#059669' },
        amber: { 400: '#fbbf24', 500: '#f59e0b', 600: '#d97706' },
    };

    // === STATE & SETTINGS ===
    const DEFAULT_SETTINGS = {
        focus: 25,
        shortBreak: 5,
        longBreak: 15,
        autoStartBreaks: false,
        tickTockSound: false,
        lang: 'en',
        theme: 'sky',
        darkMode: true
    };

    let settings = { ...DEFAULT_SETTINGS };
    let tasks = [];
    let reportData = {
        history: [], // [{ date: '...', type: 'focus', durationMax: 25 }]
    };

    // Timer State
    let currentMode = 'focus'; // focus, shortBreak, longBreak
    let timeLeft = settings.focus * 60;
    let timerInterval = null;
    let isRunning = false;
    let pomodoroCount = 0;

    // === DOM ELEMENTS ===
    // Timer Elements
    const timeDisplay = document.getElementById('time-display');
    const modeLabel = document.getElementById('mode-label');
    const timerProgress = document.getElementById('timer-progress');
    const modeBtns = document.querySelectorAll('.mode-btn');

    // Controls
    const btnToggle = document.getElementById('btn-toggle');
    const btnReset = document.getElementById('btn-reset');

    // Modals & Navigation
    const btnSettings = document.getElementById('btn-settings');
    const btnReport = document.getElementById('btn-report');
    const btnTheme = document.getElementById('btn-theme');
    const btnLang = document.getElementById('btn-lang');
    const btnFullscreen = document.getElementById('btn-fullscreen');
    const iconFullscreen = document.getElementById('icon-fullscreen');
    const btnCloseModals = document.querySelectorAll('.btn-close-modal');
    const modalBackdrops = document.querySelectorAll('.modal-backdrop');

    // Settings Inputs
    const inputFocus = document.getElementById('input-focus');
    const inputShortBreak = document.getElementById('input-short');
    const inputLongBreak = document.getElementById('input-long');
    const toggleAutoBreak = document.getElementById('toggle-autobreak');
    const toggleTickTock = document.getElementById('toggle-ticktock');
    const btnSaveSettings = document.getElementById('btn-save-settings');
    const colorSelectorBtns = document.querySelectorAll('#theme-color-picker button');

    // Report Elements
    const statPomodoros = document.getElementById('stat-pomodoros');
    const statFocusTime = document.getElementById('stat-focus-time');
    const reportHistoryList = document.getElementById('report-history-list');

    // Theme Backgrounds
    const bgBlob1 = document.getElementById('bg-blob-1');
    const bgBlob2 = document.getElementById('bg-blob-2');

    // Task Elements
    const taskForm = document.getElementById('task-form');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');
    const emptyState = document.getElementById('empty-state');

    // === AUDIO SYSTEM ===
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();

    function playClickSound() {
        if (audioContext.state === 'suspended') audioContext.resume();
        const osc = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, audioContext.currentTime);
        osc.frequency.exponentialRampToValueAtTime(300, audioContext.currentTime + 0.1);
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        osc.connect(gainNode);
        gainNode.connect(audioContext.destination);
        osc.start();
        osc.stop(audioContext.currentTime + 0.1);
    }

    function playAlarmSound() {
        if (audioContext.state === 'suspended') audioContext.resume();
        const osc = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(800, audioContext.currentTime);
        gainNode.gain.setValueAtTime(0, audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + 0.05);
        gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + 0.2);
        gainNode.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + 0.35);
        gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + 0.5);
        gainNode.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + 0.65);
        gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + 0.9);
        osc.connect(gainNode);
        gainNode.connect(audioContext.destination);
        osc.start();
        osc.stop(audioContext.currentTime + 1.0);
    }

    function playTickSound() {
        if (!settings.tickTockSound || !isRunning) return;
        if (audioContext.state === 'suspended') audioContext.resume();
        const osc = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, audioContext.currentTime);
        gainNode.gain.setValueAtTime(0.01, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.05);
        osc.connect(gainNode);
        gainNode.connect(audioContext.destination);
        osc.start();
        osc.stop(audioContext.currentTime + 0.05);
    }

    // === LOCAL STORAGE ===
    function loadData() {
        const savedSettings = localStorage.getItem('pomodoroSettings');
        if (savedSettings) {
            settings = { ...DEFAULT_SETTINGS, ...JSON.parse(savedSettings) };
        }

        const savedTasks = localStorage.getItem('pomodoroTasks');
        if (savedTasks) tasks = JSON.parse(savedTasks);

        const savedReports = localStorage.getItem('pomodoroReports');
        if (savedReports) reportData = JSON.parse(savedReports);
    }

    function saveData() {
        localStorage.setItem('pomodoroSettings', JSON.stringify(settings));
        localStorage.setItem('pomodoroTasks', JSON.stringify(tasks));
        localStorage.setItem('pomodoroReports', JSON.stringify(reportData));
    }

    // === UI MANAGERS (THEME, I18N, REPORT) ===
    function applyLocalization() {
        const lang = settings.lang;
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                // Remove HTML tags for non-element inputs (if needed), but here we trust our dictionary
                // Wait, these are used as innerHTML for those that contain strong/em? 
                // Wait! In the current index.html, we used textContent! We should use innerHTML to parse <strong> and <em> tags from the dictionary.
                el.innerHTML = translations[lang][key];
            }
        });
        btnLang.value = lang;

        // Handle Right-to-Left (RTL) for Arabic
        if (lang === 'ar') {
            document.documentElement.dir = 'rtl';
            document.documentElement.lang = 'ar';
        } else {
            document.documentElement.dir = 'ltr';
            document.documentElement.lang = lang;
        }

        // Update Title if running/not running
        let modeTitle = translations[lang] ? translations[lang].modeFocus : 'Focus';
        if (currentMode === 'shortBreak') modeTitle = translations[lang] ? translations[lang].modeShortBreak : 'Short Break';
        if (currentMode === 'longBreak') modeTitle = translations[lang] ? translations[lang].modeLongBreak : 'Long Break';

        modeLabel.textContent = currentMode === 'focus' ? (translations[lang] ? translations[lang].labelFocusSession : 'Focus Session') : modeTitle;
        const appTitle = translations[lang] ? translations[lang].appTitle : 'iLovePomodoro';
        document.title = `${formatTime(timeLeft)} - ${modeTitle} | ${appTitle}`;

        // Dynamically update Meta Description
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc && translations[lang] && translations[lang].seoHeroP1) {
            // strip HTML tags for the meta description
            const strippedDesc = translations[lang].seoHeroP1.replace(/<[^>]*>?/gm, '');
            metaDesc.setAttribute("content", strippedDesc);
        }
    }

    function applyDarkMode() {
        if (settings.darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }

    function applyThemeColor() {
        const colorData = themeColors[settings.theme];
        const root = document.documentElement;

        // Only apply if focus mode for primary color, otherwise let mode transitions handle it
        if (currentMode === 'focus') {
            root.style.setProperty('--brand-400', colorData[400]);
            root.style.setProperty('--brand-500', colorData[500]);
            root.style.setProperty('--brand-600', colorData[600]);
        }

        // Update Color Picker UI
        colorSelectorBtns.forEach(btn => {
            if (btn.dataset.color === settings.theme) {
                btn.classList.add('ring-2', 'ring-offset-2', 'scale-110');
                btn.classList.remove('opacity-60');
            } else {
                btn.classList.remove('ring-2', 'ring-offset-2', 'scale-110');
                btn.classList.add('opacity-60');
            }
        });
    }

    btnLang.addEventListener('change', (e) => {
        const selectedLang = e.target.value;
        if (selectedLang !== settings.lang) {
            settings.lang = selectedLang;
            saveData();

            // Set a cookie so the .htaccess auto-redirect ignores overriding their manual choice
            document.cookie = "lang_override=" + selectedLang + "; path=/; max-age=31536000";

            // Navigate to the localized physical folder
            if (selectedLang === 'en') {
                window.location.href = '/';
            } else {
                window.location.href = '/' + selectedLang + '/';
            }
        }
    });

    btnTheme.addEventListener('click', () => {
        settings.darkMode = !settings.darkMode;
        saveData();
        applyDarkMode();
        playClickSound();
    });

    colorSelectorBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            settings.theme = e.target.dataset.color;
            applyThemeColor();
            playClickSound();
        });
    });

    function updateThemeColors() {
        timerProgress.classList.remove('theme-focus', 'theme-shortBreak', 'theme-longBreak');
        timerProgress.classList.add(`theme-${currentMode}`);

        const root = document.documentElement;
        if (currentMode === 'focus') {
            const colorData = themeColors[settings.theme];
            document.body.style.setProperty('--tw-selection-bg', colorData[500]);
            root.style.setProperty('--brand-400', colorData[400]);
            root.style.setProperty('--brand-500', colorData[500]);
            root.style.setProperty('--brand-600', colorData[600]);
        } else if (currentMode === 'shortBreak') {
            document.body.style.setProperty('--tw-selection-bg', '#10b981'); // emerald-500
            root.style.setProperty('--brand-400', '#34d399');
            root.style.setProperty('--brand-500', '#10b981');
            root.style.setProperty('--brand-600', '#059669');
        } else {
            document.body.style.setProperty('--tw-selection-bg', '#6366f1'); // indigo-500
            root.style.setProperty('--brand-400', '#818cf8');
            root.style.setProperty('--brand-500', '#6366f1');
            root.style.setProperty('--brand-600', '#4f46e5');
        }

        if (isRunning) {
            btnToggle.classList.add('is-running');
        } else {
            btnToggle.classList.remove('is-running');
        }
    }

    function formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    function updateDisplay() {
        const timeString = formatTime(timeLeft);
        timeDisplay.textContent = timeString;

        applyLocalization(); // updates title and label as needed

        // Update SVG Progress
        // Formula: DashOffset = TotalLength * (1 - time_left / total_time)
        const totalLength = 283;
        const totalTime = settings[currentMode] * 60;
        const fraction = timeLeft / totalTime;
        const offset = totalLength - (totalLength * fraction);
        timerProgress.style.strokeDashoffset = offset;
    }

    // === REPORTS ===
    function isToday(dateString) {
        const today = new Date();
        const d = new Date(dateString);
        return d.getDate() === today.getDate() &&
            d.getMonth() === today.getMonth() &&
            d.getFullYear() === today.getFullYear();
    }

    function calculateStats() {
        const todaySessions = reportData.history.filter(h => isToday(h.date));
        const pomodoros = todaySessions.filter(h => h.type === 'focus').length;

        let focusMinutes = 0;
        todaySessions.forEach(h => {
            if (h.type === 'focus') focusMinutes += h.durationMax;
        });

        statPomodoros.textContent = pomodoros;
        statFocusTime.textContent = `${Math.floor(focusMinutes / 60)}h ${focusMinutes % 60}m`;

        reportHistoryList.innerHTML = '';
        if (reportData.history.length === 0) {
            reportHistoryList.innerHTML = `<li class="text-sm opacity-60 italic text-center py-4" data-i18n="noHistory">${translations[settings.lang].noHistory}</li>`;
        } else {
            // display last 10
            const recent = [...reportData.history].reverse().slice(0, 10);
            recent.forEach(h => {
                const li = document.createElement('li');
                li.className = 'flex items-center justify-between p-3 bg-[color:var(--input-bg)] border border-[color:var(--input-border)] rounded-xl';
                const timeStr = new Date(h.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                const typeStr = h.type === 'focus' ? translations[settings.lang].modeFocus : translations[settings.lang].modeShortBreak;
                li.innerHTML = `
                    <span class="text-sm opacity-80">${typeStr} <span class="opacity-50 text-xs ml-2">${timeStr}</span></span>
                    <span class="text-sm font-bold opacity-90">${h.durationMax}m</span>
                `;
                reportHistoryList.appendChild(li);
            });
        }
    }

    function logSessionComplete(type, durationMax) {
        reportData.history.push({
            date: new Date().toISOString(),
            type: type,
            durationMax: durationMax
        });
        saveData();
    }

    // === TIMER LOGIC ===
    function setMode(mode) {
        if (isRunning) {
            const confirmSwitch = confirm("Timer is running! Are you sure you want to switch modes?");
            if (!confirmSwitch) return;
            pauseTimer();
        }

        currentMode = mode;
        timeLeft = settings[mode] * 60;

        // Update Mode Buttons UI
        modeBtns.forEach(btn => {
            if (btn.dataset.mode === mode) {
                btn.classList.add('active', 'text-[color:var(--text-color)]', 'bg-[color:var(--btn-hover)]');
                btn.classList.remove('opacity-70');
            } else {
                btn.classList.remove('active', 'text-[color:var(--text-color)]', 'bg-[color:var(--btn-hover)]');
                btn.classList.add('opacity-70');
            }
        });

        updateThemeColors();
        updateDisplay();
        playClickSound();
    }

    function startTimer() {
        if (isRunning) return;
        isRunning = true;
        updateThemeColors();
        playClickSound();
        if (audioContext.state === 'suspended') audioContext.resume();

        timerInterval = setInterval(() => {
            if (timeLeft > 0) {
                timeLeft--;
                updateDisplay();
                // Play tick tock every second if enabled
                playTickSound();
            } else {
                timerComplete();
            }
        }, 1000);
    }

    function pauseTimer() {
        if (!isRunning) return;
        isRunning = false;
        clearInterval(timerInterval);
        updateThemeColors();
        playClickSound();
    }

    function toggleTimer() {
        if (isRunning) pauseTimer();
        else startTimer();
    }

    function resetTimer() {
        pauseTimer();
        timeLeft = settings[currentMode] * 60;
        updateDisplay();
    }

    function timerComplete() {
        pauseTimer();
        playAlarmSound();
        logSessionComplete(currentMode, settings[currentMode]);

        if (currentMode === 'focus') {
            pomodoroCount++;
            if (pomodoroCount % 4 === 0) {
                setMode('longBreak');
            } else {
                setMode('shortBreak');
            }
        } else {
            setMode('focus');
        }

        if (settings.autoStartBreaks) {
            // small delay to let alarm sound explicitly
            setTimeout(() => {
                startTimer();
            }, 1000);
        }
    }

    // === TASK MANAGEMENT ===
    function renderTasks() {
        taskList.innerHTML = '';
        if (tasks.length === 0) {
            emptyState.style.display = 'block';
            emptyState.textContent = translations[settings.lang].emptyTasks;
        } else {
            emptyState.style.display = 'none';
            tasks.forEach((task, index) => {
                const li = document.createElement('li');
                li.className = 'task-item group flex items-start gap-3 p-3 bg-[color:var(--input-bg)] hover:brightness-110 rounded-xl border border-[color:var(--input-border)] transition-all';
                li.innerHTML = `
                    <label class="relative flex items-center pt-0.5 cursor-pointer">
                        <input type="checkbox" class="sr-only peer" ${task.completed ? 'checked' : ''} data-index="${index}">
                        <div class="w-5 h-5 border-2 border-slate-500 rounded peer-checked:bg-brand-500 peer-checked:border-brand-500 transition-colors flex items-center justify-center">
                            <i data-lucide="check" class="w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 transition-opacity"></i>
                        </div>
                    </label>
                    <span class="flex-1 text-sm ${task.completed ? 'opacity-50 line-through' : 'opacity-90'} transition-all">${escapeHTML(task.text)}</span>
                    <button class="text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all focus:opacity-100 p-1 rounded delete-task" data-index="${index}" aria-label="Delete Task">
                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                    </button>
                `;
                taskList.appendChild(li);
            });
            lucide.createIcons();
        }
    }

    function escapeHTML(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = taskInput.value.trim();
        if (text) {
            tasks.push({ text, completed: false });
            taskInput.value = '';
            saveData();
            renderTasks();
            playClickSound();
        }
    });

    taskList.addEventListener('click', (e) => {
        if (e.target.closest('input[type="checkbox"]')) {
            const index = e.target.closest('input').dataset.index;
            tasks[index].completed = !tasks[index].completed;
            saveData();
            renderTasks();
            playClickSound();
        }
        if (e.target.closest('.delete-task')) {
            const index = e.target.closest('.delete-task').dataset.index;
            tasks.splice(index, 1);
            saveData();
            renderTasks();
            playClickSound();
        }
    });

    // === MODALS ===
    function openModal(modalId) {
        // Close any currently open modals first to prevent conflict
        document.querySelectorAll('.modal-container').forEach(modal => {
            modal.style.opacity = '0';
            modal.style.pointerEvents = 'none';
            modal.querySelector('.modal-content').style.transform = 'translateY(1rem) scale(0.95)';
        });

        if (modalId === 'settings-modal') {
            inputFocus.value = settings.focus;
            inputShortBreak.value = settings.shortBreak;
            inputLongBreak.value = settings.longBreak;
            toggleAutoBreak.checked = settings.autoStartBreaks;
            toggleTickTock.checked = settings.tickTockSound;
            applyThemeColor(); // setup selector
        } else if (modalId === 'report-modal') {
            calculateStats();
        }

        const modalEl = document.getElementById(modalId);
        document.body.classList.add('modal-open');
        modalEl.style.opacity = '1';
        modalEl.style.pointerEvents = 'auto';
        modalEl.querySelector('.modal-content').style.transform = 'translateY(0) scale(1)';
        playClickSound();
    }

    function closeModal(modalId) {
        const modalEl = document.getElementById(modalId);
        document.body.classList.remove('modal-open');
        modalEl.style.opacity = '0';
        modalEl.style.pointerEvents = 'none';
        modalEl.querySelector('.modal-content').style.transform = 'translateY(1rem) scale(0.95)';
        playClickSound();
    }

    function saveSettings() {
        const focusMin = parseInt(inputFocus.value) || 25;
        const shortMin = parseInt(inputShortBreak.value) || 5;
        const longMin = parseInt(inputLongBreak.value) || 15;

        settings = {
            ...settings,
            focus: Math.max(1, Math.min(focusMin, 90)),
            shortBreak: Math.max(1, Math.min(shortMin, 30)),
            longBreak: Math.max(1, Math.min(longMin, 60)),
            autoStartBreaks: toggleAutoBreak.checked,
            tickTockSound: toggleTickTock.checked,
        };

        saveData();
        closeModal('settings-modal');
        resetTimer();
    }

    btnSettings.addEventListener('click', () => openModal('settings-modal'));
    btnReport.addEventListener('click', () => openModal('report-modal'));

    btnCloseModals.forEach(btn => {
        btn.addEventListener('click', (e) => closeModal(e.currentTarget.dataset.target));
    });

    modalBackdrops.forEach(backdrop => {
        backdrop.addEventListener('click', (e) => closeModal(e.currentTarget.dataset.target));
    });

    btnSaveSettings.addEventListener('click', saveSettings);

    // === EVENT LISTENERS ===
    modeBtns.forEach(btn => {
        btn.addEventListener('click', () => setMode(btn.dataset.mode));
    });

    btnToggle.addEventListener('click', toggleTimer);
    btnReset.addEventListener('click', resetTimer);

    // Fullscreen Toggle functionality
    if (btnFullscreen) {
        btnFullscreen.addEventListener('click', () => {
            if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen().catch(err => {
                    console.error(`Error attempting to enable fullscreen: ${err.message}`);
                });
            } else {
                if (document.exitFullscreen) {
                    document.exitFullscreen();
                }
            }
        });

        document.addEventListener('fullscreenchange', () => {
            if (document.fullscreenElement) {
                iconFullscreen.setAttribute('data-lucide', 'minimize');
            } else {
                iconFullscreen.setAttribute('data-lucide', 'maximize');
            }
            lucide.createIcons();
        });
    }

    // === INITIALIZATION ===
    function init() {
        loadData();

        // Determine language from URL path (e.g. /es/ -> es)
        const pathSegments = window.location.pathname.split('/').filter(Boolean);
        let urlLang = null;
        if (pathSegments.length > 0 && translations[pathSegments[0]]) {
            urlLang = pathSegments[0];
        }

        // Fallback to query param if needed
        const urlParams = new URLSearchParams(window.location.search);
        const queryLang = urlParams.get('lang');

        const finalLang = urlLang || queryLang;

        if (finalLang && translations[finalLang] && finalLang !== settings.lang) {
            settings.lang = finalLang;
            saveData();
        }

        applyDarkMode();
        applyLocalization();
        applyThemeColor();
        setMode('focus');
        renderTasks();
        setTimeout(updateDisplay, 100);
    }

    init();
});
