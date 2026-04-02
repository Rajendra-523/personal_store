import os
import re

in_dir = "d:/personal store/html_screens_temp"
out_dir = "d:/personal store/personal_store/app"

def html_to_jsx(html):
    # Extract body content
    body_match = re.search(r'<body[^>]*>(.*?)</body>', html, re.DOTALL | re.IGNORECASE)
    if body_match:
        html = body_match.group(1)
    
    # Replace class with className
    html = re.sub(r'\bclass=', 'className=', html)
    # Replace for with htmlFor
    html = re.sub(r'\bfor=', 'htmlFor=', html)
    
    # Simple self-closing tags
    def close_tag(match):
        tag = match.group(0)
        if tag.endswith('/>'):
            return tag
        return tag[:-1] + ' />'
        
    html = re.sub(r'<(img|input|hr|br|link|meta|source)[^>]*>', close_tag, html)
    
    # Remove inline styles as they conflict with React style objects
    html = re.sub(r'\bstyle="[^"]*"', '', html)
    
    # Fix tabindex to tabIndex
    html = re.sub(r'\btabindex=', 'tabIndex=', html)
    
    # Fix viewBox
    html = re.sub(r'\bviewbox=', 'viewBox=', html)
    
    # SVG attributes like fill-rule
    html = re.sub(r'\bfill-rule=', 'fillRule=', html)
    html = re.sub(r'\bclip-rule=', 'clipRule=', html)
    html = re.sub(r'\bstroke-width=', 'strokeWidth=', html)
    html = re.sub(r'\bstroke-linecap=', 'strokeLinecap=', html)
    html = re.sub(r'\bstroke-linejoin=', 'strokeLinejoin=', html)
    
    # Convert HTML comments to JSX comments
    html = re.sub(r'<!--(.*?)-->', r'{/*\1*/}', html, flags=re.DOTALL)

    return f"""
export default function Page() {{
  return (
    <>
{html}
    </>
  );
}}
"""

mappings = {
    "Home___RAJENDRA_Books__No_Newsletter_Button_.html": "page.tsx",
    "Books___RAJENDRA_Books.html": "books/page.tsx",
    "Bestsellers___RAJENDRA_Books.html": "bestsellers/page.tsx",
    "Educational___RAJENDRA_Books.html": "educational/page.tsx",
    "Fiction___RAJENDRA_Books.html": "fiction/page.tsx",
    "Non_Fiction___RAJENDRA_Books.html": "non-fiction/page.tsx",
    "Story___Contact__Updated_Photo_.html": "story/page.tsx",
    "Loading_Experience__Multilingual_.html": "loading/page.tsx",
}

for src, dst in mappings.items():
    src_path = os.path.join(in_dir, src)
    if not os.path.exists(src_path): continue
    
    dst_path = os.path.join(out_dir, dst)
    os.makedirs(os.path.dirname(dst_path), exist_ok=True)
    
    with open(src_path, 'r', encoding='utf-8') as f:
        content = f.read()
        
    jsx = html_to_jsx(content)
    
    with open(dst_path, 'w', encoding='utf-8') as f:
        f.write(jsx)
    print(f"Written {dst_path}")
