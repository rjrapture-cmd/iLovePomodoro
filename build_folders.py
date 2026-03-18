import os
import json
import re

# We will read translations directly from translations_data.js
with open('translations_data.js', 'r', encoding='utf-8') as f:
    data = f.read()
    # Extract the JSON part from `const translations = { ... };`
    json_str = data.split('const translations = ')[1].rsplit(';', 1)[0]
    translations = json.loads(json_str)

with open('index.html', 'r', encoding='utf-8') as f:
    base_html = f.read()

langs = ['es', 'hi', 'zh', 'ja', 'pt', 'fr', 'de', 'ar', 'ru']

for lang in langs:
    print(f"Building folder /{lang}/...")
    if not os.path.exists(lang):
        os.makedirs(lang)
    
    html = base_html
    
    # 1. Fix relative paths
    html = html.replace('href="style.css"', 'href="../style.css"')
    html = html.replace('src="script.js"', 'src="../script.js"')
    html = html.replace('href="index.html"', 'href="../index.html"')
    html = html.replace('href="about.html"', 'href="../about.html"')
    html = html.replace('href="privacy.html"', 'href="../privacy.html"')
    html = html.replace('href="disclaimer.html"', 'href="../disclaimer.html"')
    
    # Update canonical URL
    html = html.replace('<link rel="canonical" href="https://ilovepomodoro.com/" />', f'<link rel="canonical" href="https://ilovepomodoro.com/{lang}/" />')
    
    # Update HTML tag lang attribute
    html = re.sub(r'<html lang="en"(.*?)>', f'<html lang="{lang}"\\1>', html)
    if lang == 'ar':
        html = re.sub(r'<html lang="ar"(.*?)>', f'<html lang="{lang}" dir="rtl"\\1>', html)
    
    # Update Meta Description
    if translations.get(lang) and translations[lang].get('seoHeroP1'):
        desc_raw = translations[lang]['seoHeroP1']
        desc_clean = re.sub(r'<[^>]*>?', '', desc_raw) # strip html
        html = re.sub(r'<meta name="description"\s+content="[^"]+">', 
                      f'<meta name="description" content="{desc_clean}">', html, count=1)
                      
    # Update Title
    if translations.get(lang) and translations[lang].get('appTitle'):
        new_title = f"{translations[lang]['appTitle']} - Pomodoro Timer"
        html = re.sub(r'<title>.*?</title>', f'<title>{new_title}</title>', html, count=1)
        
    with open(os.path.join(lang, 'index.html'), 'w', encoding='utf-8') as f:
        f.write(html)

print("Finished generating language folders!")
