import re

with open(r'c:\Users\tomokisan\Desktop\sinucan\index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Replace product-img
html = re.sub(r'<div class="product-img">(.*?)</div>', r'<div class="product-img"><span>\1</span></div>', html, flags=re.DOTALL)

# Add badges
html = html.replace('<h4>Collar Premium LED</h4>', '<div class="product-badge">Top Ventas</div>\n              <h4>Collar Premium LED</h4>')
html = html.replace('<h4>Bebedero Portátil</h4>', '<div class="product-badge" style="background:var(--accent);">Nuevo</div>\n              <h4>Bebedero Portátil</h4>')
html = html.replace('<h4>Galletas Artesanales</h4>', '<div class="product-badge" style="background:var(--accent);">100% Natural</div>\n              <h4>Galletas Artesanales</h4>')
html = html.replace('<h4>Torta de Cumpleaños</h4>', '<div class="product-badge">Especial</div>\n              <h4>Torta de Cumpleaños</h4>')

# Add icons to buttons
html = re.sub(r'>Comprar</a>', r'><i class="fas fa-cart-plus" style="margin-right:8px"></i> Comprar</a>', html)
html = re.sub(r'>Pedir</a>', r'><i class="fas fa-cart-plus" style="margin-right:8px"></i> Pedir</a>', html)

# Gallery
gallery_replacements = {
    '<div class="gallery-item reveal"><img src="img/banner1.png" alt="Paseo canino">\n          <div class="gallery-item-overlay">🔍</div>\n        </div>': '<div class="gallery-item large reveal"><img src="img/banner1.png" alt="Paseo canino">\n          <div class="gallery-item-overlay"><i class="fas fa-search-plus"></i><span>Paseo Matutino</span></div>\n        </div>',
    '<div class="gallery-item reveal"><img src="img/banner2.png" alt="Grupo de perros">\n          <div class="gallery-item-overlay">🔍</div>\n        </div>': '<div class="gallery-item tall reveal"><img src="img/banner2.png" alt="Grupo de perros">\n          <div class="gallery-item-overlay"><i class="fas fa-search-plus"></i><span>Manada Feliz</span></div>\n        </div>',
    '<div class="gallery-item reveal"><img src="img/banner3.png" alt="Baño canino">\n          <div class="gallery-item-overlay">🔍</div>\n        </div>': '<div class="gallery-item reveal"><img src="img/banner3.png" alt="Baño canino">\n          <div class="gallery-item-overlay"><i class="fas fa-search-plus"></i><span>Día de Spa</span></div>\n        </div>',
    '<div class="gallery-item reveal"><img src="img/gallery_dogs.png" alt="Perros felices">\n          <div class="gallery-item-overlay">🔍</div>\n        </div>': '<div class="gallery-item wide reveal"><img src="img/gallery_dogs.png" alt="Perros felices">\n          <div class="gallery-item-overlay"><i class="fas fa-search-plus"></i><span>Juegos en el parque</span></div>\n        </div>',
    '<div class="gallery-item reveal"><img src="img/gallery_dog_1.png" alt="Golden retriever">\n          <div class="gallery-item-overlay">🔍</div>\n        </div>': '<div class="gallery-item reveal"><img src="img/gallery_dog_1.png" alt="Golden retriever">\n          <div class="gallery-item-overlay"><i class="fas fa-search-plus"></i><span>Sonrisas Peludas</span></div>\n        </div>',
    '<div class="gallery-item reveal"><img src="img/sinucan_food.png" alt="Sinucan Food">\n          <div class="gallery-item-overlay">🔍</div>\n        </div>': '<div class="gallery-item reveal"><img src="img/sinucan_food.png" alt="Sinucan Food">\n          <div class="gallery-item-overlay"><i class="fas fa-search-plus"></i><span>Snacks Naturales</span></div>\n        </div>',
    '<div class="gallery-item video-item reveal">\n          <img src="img/gallery_dogs.png" alt="Video paseo">\n          <div class="gallery-item-overlay"><i class="fas fa-play-circle" style="font-size:3rem;"></i></div>\n        </div>': '<div class="gallery-item video-item wide reveal">\n          <img src="img/gallery_dogs.png" alt="Video paseo">\n          <div class="gallery-item-overlay"><i class="fas fa-play-circle" style="font-size:3rem;color:#fff;margin-bottom:10px;"></i><span>Ver Video</span></div>\n        </div>'
}

for k, v in gallery_replacements.items():
    html = html.replace(k, v)

with open(r'c:\Users\tomokisan\Desktop\sinucan\index.html', 'w', encoding='utf-8') as f:
    f.write(html)
