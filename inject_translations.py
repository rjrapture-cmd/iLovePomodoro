import re

with open('translations_data.js', 'r', encoding='utf-8') as f:
    trans_data = f.read()

with open('script.js', 'r', encoding='utf-8') as f:
    script_data = f.read()

# Replace between // === I18N DICTIONARY === and // === THEMES DICTIONARY ===
pattern = r'(// === I18N DICTIONARY ===\s+).*?(// === THEMES DICTIONARY ===)'
new_script = re.sub(pattern, r'\1' + trans_data + r'\n    \2', script_data, flags=re.DOTALL)

with open('script.js', 'w', encoding='utf-8') as f:
    f.write(new_script)

print("Injected translations securely into script.js!")
