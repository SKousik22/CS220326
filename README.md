# CS2203 — Data Structures & Algorithms
## Course Website

Built for B.Tech 2nd Year students. Instructors: Kousik Samanta & Pratham Dey.

---

## Files

```
cs2203/
├── index.html        ← Home page
├── schedule.html     ← Full semester weekly schedule
├── classes.html      ← Per-class materials (notes, code, slides)
├── references.html   ← Books, video lectures, blogs, university courses
├── style.css         ← All styling
├── main.js           ← Mobile nav toggle
└── README.md         ← This file
```

---

## How to Deploy on GitHub Pages

### Step 1 — Create a GitHub Account
If you don't have one, sign up at https://github.com

### Step 2 — Create a New Repository
1. Click the **+** icon → **New repository**
2. Name it exactly: `cs2203` (or any name you like)
3. Set visibility to **Public**
4. Click **Create repository**

### Step 3 — Upload Files
**Option A — GitHub Web UI (easiest):**
1. Open your new repository
2. Click **Add file → Upload files**
3. Drag and drop all 6 files: `index.html`, `schedule.html`,
   `classes.html`, `references.html`, `style.css`, `main.js`
4. Write a commit message like "Initial upload"
5. Click **Commit changes**

**Option B — Git CLI:**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/cs2203.git
git push -u origin main
```

### Step 4 — Enable GitHub Pages
1. In your repo, go to **Settings → Pages** (left sidebar)
2. Under **Source**, choose **Deploy from a branch**
3. Branch: **main**, Folder: **/ (root)**
4. Click **Save**

### Step 5 — Your Site is Live!
After ~1 minute, your site will be at:
```
https://YOUR_GITHUB_USERNAME.github.io/cs2203/
```

---

## How to Update Class Materials

Open `classes.html` and copy this block for each new class:

```html
<div class="class-entry">
  <div class="class-meta">
    <span class="class-num">Class 05</span>
    <span class="class-date">Week 3</span>
  </div>
  <div class="class-body">
    <h3 class="class-topic">Your Topic Title Here</h3>
    <p class="class-desc">Brief description of what was covered.</p>
    <div class="materials-list">
      <a href="materials/lec05-slides.pdf" class="mat-link mat-slides">📄 Slides — Lecture 05</a>
      <a href="materials/lec05-notes.pdf" class="mat-link mat-notes">📝 Notes — Topic Name</a>
      <a href="materials/lec05-code.zip" class="mat-link mat-code">💻 Code — Examples</a>
    </div>
  </div>
</div>
```

For files, create a `materials/` folder in your repo and upload PDFs/ZIPs there.
Link to them using relative paths like `materials/filename.pdf`.

---

## How to Update the Weekly Schedule

Open `schedule.html` and edit the `<tbody>` rows.
The `Notes` column is free-form — use it for exam dates, holidays, etc.

---

## Custom Domain (Optional)

If you have a domain (e.g., cs2203.youruniversity.edu):
1. In repo Settings → Pages → Custom domain, enter your domain
2. Add a CNAME record pointing to `YOUR_USERNAME.github.io` in your DNS
