import re, os

app_dir = r"d:\personal store\personal_store\app"

# Sidebar link mapping - match the visible text to the correct route
sidebar_links = {
    "Fiction": "/fiction",
    "Non-Fiction": "/non-fiction",
    "Educational": "/educational",
    "Bestsellers": "/bestsellers",
    "New Arrivals": "/books",
}

# Also fix books page category filter buttons
books_filter_links = {
    "Fiction": "/fiction",
    "Non-Fiction": "/non-fiction",
    "Educational": "/educational",
    "Bestsellers": "/bestsellers",
}

pages_to_fix = [
    "fiction/page.tsx",
    "non-fiction/page.tsx",
    "educational/page.tsx",
    "bestsellers/page.tsx",
    "books/page.tsx",
]

for page in pages_to_fix:
    path = os.path.join(app_dir, page)
    if not os.path.exists(path):
        print(f"SKIP: {path} not found")
        continue
    
    with open(path, "r", encoding="utf-8") as f:
        content = f.read()
    
    # Fix sidebar links: match patterns like href="#">Fiction</a> or href="#">eLEMENT Fiction\n</a>
    for label, route in sidebar_links.items():
        # Pattern: href="#" ... >ICON_TEXT Label</a>  (sidebar style)
        # The sidebar links have the text after a </span> like: </span> Fiction\n</a>
        pattern = re.compile(
            r'(href=)"#"([^>]*>[\s\S]*?</span>\s*' + re.escape(label) + r'\s*</a>)',
            re.IGNORECASE
        )
        content = pattern.sub(rf'\1"{route}"\2', content)
    
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)
    print(f"Fixed sidebar links in {page}")

print("\nDone! All sidebar links fixed.")
