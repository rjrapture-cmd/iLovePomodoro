import datetime

# Configuration
BASE_URL = "https://ilovepomodoro.com"
LANGS = ['en', 'es', 'hi', 'zh', 'ja', 'pt', 'fr', 'de', 'ar', 'ru']
INFO_PAGES = ['about.html', 'privacy.html', 'disclaimer.html']
LAST_MOD = datetime.datetime.now().strftime("%Y-%m-%d")

def generate_sitemap():
    xml_lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
        ''
    ]

    # 1. Root and Localized Homepages
    for lang in LANGS:
        url_path = "" if lang == 'en' else f"/{lang}/"
        full_url = f"{BASE_URL}{url_path}"
        
        xml_lines.append(f'  <url>')
        xml_lines.append(f'    <loc>{full_url}</loc>')
        xml_lines.append(f'    <lastmod>{LAST_MOD}</lastmod>')
        xml_lines.append(f'    <changefreq>weekly</changefreq>')
        xml_lines.append(f'    <priority>{"1.0" if lang == "en" else "0.9"}</priority>')
        
        # Add x-default link (points to English/Root)
        xml_lines.append(f'    <xhtml:link rel="alternate" hreflang="x-default" href="{BASE_URL}/" />')
        
        # Add alternates for all languages
        for l in LANGS:
            alt_path = "" if l == 'en' else f"/{l}/"
            alt_url = f"{BASE_URL}{alt_path}"
            xml_lines.append(f'    <xhtml:link rel="alternate" hreflang="{l}" href="{alt_url}" />')
            
        xml_lines.append(f'  </url>')
        xml_lines.append('')

    # 2. Info Pages
    for page in INFO_PAGES:
        xml_lines.append(f'  <url>')
        xml_lines.append(f'    <loc>{BASE_URL}/{page}</loc>')
        xml_lines.append(f'    <lastmod>{LAST_MOD}</lastmod>')
        xml_lines.append(f'    <changefreq>monthly</changefreq>')
        xml_lines.append(f'    <priority>0.5</priority>')
        xml_lines.append(f'  </url>')
        xml_lines.append('')

    xml_lines.append('</urlset>')
    
    content = "\n".join(xml_lines)
    
    with open('sitemap.xml', 'w', encoding='utf-8') as f:
        f.write(content)
    
    print(f"Successfully generated sitemap.xml with {len(LANGS)} languages and {len(INFO_PAGES)} info pages.")

if __name__ == "__main__":
    generate_sitemap()
