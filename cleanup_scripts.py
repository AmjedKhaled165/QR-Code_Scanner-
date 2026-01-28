import os
import re

def clean_html_file(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Patterns to remove
    patterns = [
        # AdSense scripts
        r'<script[^>]*src="https://pagead2\.googlesyndication\.com/pagead/js/adsbygoogle\.js\?client=[^"]+"[^>]*>\s*</script>',
        r'<script[^>]*>\s*\(adsbygoogle\s*=\s*window\.dataLayer\s*\|\|\s*\[\]\)\.push\(\{\}\);\s*</script>',
        r'<ins\s+class="adsbygoogle[^"]*"[^>]*>.*?</ins>',
        
        # GTag scripts
        r'<!-- Google tag \(gtag\.js\) -->\s*<script[^>]*src="https://www\.googletagmanager\.com/gtag/js\?id=[^"]+"[^>]*>\s*</script>',
        r'<script[^>]*src="https://www\.googletagmanager\.com/gtag/js\?id=[^"]+"[^>]*>\s*</script>',
        r'<script[^>]*>\s*window\.dataLayer\s*=\s*window\.dataLayer\s*\|\|\s*\[\];.*?gtag\(\'config\',\s*\'G-[^\']+\'\);\s*</script>',
        
        # Specific patterns seen in some files
        r'<div align="center">\s*<script[^>]*src="https://pagead2\.googlesyndication\.com/[^>]*"></script>.*?</div>',
    ]

    new_content = content
    for pattern in patterns:
        new_content = re.sub(pattern, '', new_content, flags=re.DOTALL)

    if new_content != content:
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        return True
    return False

def main():
    root_dir = r"c:\Users\Eng.Amjed\Downloads\The Finel QR Clone 1"
    cleaned_count = 0
    for root, dirs, files in os.walk(root_dir):
        for file in files:
            if file.endswith(".html"):
                file_path = os.path.join(root, file)
                if clean_html_file(file_path):
                    cleaned_count += 1
                    print(f"Cleaned: {file_path}")
    print(f"Total files cleaned: {cleaned_count}")

if __name__ == "__main__":
    main()
