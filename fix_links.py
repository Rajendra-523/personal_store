import os
import re
import shutil

app_dir = r"d:\personal store\personal_store\app"

home_dir = os.path.join(app_dir, "home")
os.makedirs(home_dir, exist_ok=True)

# 1. Move old page.tsx to home/page.tsx
old_home = os.path.join(app_dir, "page.tsx")
new_home = os.path.join(home_dir, "page.tsx")
if os.path.exists(old_home):
    shutil.move(old_home, new_home)

# 2. Move loading/page.tsx to page.tsx
old_loading = os.path.join(app_dir, "loading", "page.tsx")
new_loading = os.path.join(app_dir, "page.tsx")
if os.path.exists(old_loading):
    shutil.move(old_loading, new_loading)
    
    # Modify the new root page.tsx to contain use client and redirect
    with open(new_loading, "r", encoding="utf-8") as f:
        content = f.read()
    
    inject = """'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

"""
    # Replace default export with a modified one
    content = content.replace("export default function Page() {", """export default function Page() {
  const router = useRouter();
  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/home');
    }, 2500);
    return () => clearTimeout(timer);
  }, [router]);
""")
    with open(new_loading, "w", encoding="utf-8") as f:
        f.write(inject + content)

# 3. Replace href links across all files in app
nav_map = {
    "Home": "/home",
    "Books": "/books",
    "About": "/story",
    "Contact": "/story#contact"
}

def fix_links_in_file(path):
    with open(path, "r", encoding="utf-8") as f:
        body = f.read()

    # Need to regex search for links '<a ... href="#">Label</a>'
    for label, route in nav_map.items():
        # Match <a ... href="#" ... >Label</a>
        pattern = re.compile(rf'(<a\s+[^>]*?)href="#"([^>]*>{label}</a>)', re.IGNORECASE)
        body = pattern.sub(rf'\1href="{route}"\2', body)
    
    # Also replace any other href="#" with href="/home" just as a fallback
    # body = body.replace('href="#"', 'href="/home"')
    
    with open(path, "w", encoding="utf-8") as f:
        f.write(body)

for root, dirs, files in os.walk(app_dir):
    for name in files:
        if name == "page.tsx":
            fix_links_in_file(os.path.join(root, name))

print("Fixed layout and links successfully.")
