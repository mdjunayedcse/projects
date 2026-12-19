# Blooming Oasis (online plant store)

Static site: HTML5, Tailwind CSS (CDN) and daisyUI (CDN). External files: `css/style.css` (team list only) and `js/*.js`.

## Structure
- `index.html`: Plant Matchmaker quiz, gallery, popular plants, collections, care guides, about
- `pages/`: product (Monstera), about, contact
- `css/style.css`: styles the team members list without the framework (spec requirement)
- `js/`: main.js (date and time), quiz.js, product.js, contact.js
- `images/`: plant photos (.jpg) are downloaded by `get_images.py`; avatars are SVG placeholders.
- `get_images.py`: downloads openly licensed photos from Wikimedia Commons and writes `images/CREDITS.txt`
- `videos/monstera-growth.mp4`: generated placeholder. Replace with your own clip (same file name).

## Get the photos (once, needs internet)
    cd blooming-oasis
    python3 get_images.py
Or save your own photos as `images/<name>.jpg` (monstera, snake-plant, pothos, zz-plant, spider-plant, parlor-palm, calathea, boston-fern, peperomia, aloe-vera, money-tree, peace-lily).

## Run locally
    python3 -m http.server 8080
Open http://localhost:8080 (internet needed for the CDN links).

Notes: the chat replies are automated and the contact/cart/tips features are front-end demos (no backend).
