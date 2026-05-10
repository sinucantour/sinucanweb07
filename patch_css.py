import re

with open(r'c:\Users\tomokisan\Desktop\sinucan\css\styles.css', 'r', encoding='utf-8') as f:
    css = f.read()

# Make borders of cards 2px and darker (from ~0.1 to 0.35)
css = re.sub(
    r'border:\s*1px\s+solid\s+rgba\(255,\s*152,\s*0,\s*0\.(1|12|15)\);',
    r'border: 2px solid rgba(255, 152, 0, 0.35);',
    css
)

# Update hover border colors that might be lighter than 0.35 now
css = re.sub(
    r'border-color:\s*rgba\(255,\s*152,\s*0,\s*0\.3\);',
    r'border-color: rgba(255, 152, 0, 0.7);',
    css
)

# Add mix-blend-mode to hero images
css = css.replace(
'''.hero-slide img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}''',
'''.hero-slide img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  mix-blend-mode: multiply;
}'''
)

with open(r'c:\Users\tomokisan\Desktop\sinucan\css\styles.css', 'w', encoding='utf-8') as f:
    f.write(css)

print("CSS updated successfully.")
