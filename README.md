# Samarth Shetty — Portfolio

## Run on Windows
1. Install Node.js LTS from nodejs.org.
2. Unzip, open the folder, type `cmd` in the address bar, press Enter.
3. `npm install`, then `npm run dev`
4. Open http://localhost:3000

## Add your certificates
Put the PDFs in `public/documents/` with exactly these names:
- `Commtel_Internship_Completion_Letter.pdf`
- `IBM_Data_Science_Certificate.pdf`
- `HackerRank_SQL_Advanced_Certificate.pdf`

For previews, add `ibm-data-science.png` and `hackerrank-sql.png` to `public/images/certificates/`.
Buttons and previews appear after a restart or redeploy.

## Edit text
Everything is in `content/`. Phone display: `showPhone` in `content/profile.ts`.
The resume PDF contains your phone number whatever this setting says.

## Publish to GitHub
Install Git from git-scm.com. Create an empty repository named `portfolio` on github.com, then:

    git init
    git add .
    git commit -m "Portfolio website"
    git branch -M main
    git remote add origin https://github.com/samarthshettyyy/portfolio.git
    git push -u origin main

## Deploy on Vercel (Hobby plan)
1. Sign in at vercel.com with GitHub.
2. Add New > Project, import `portfolio`, keep the defaults, Deploy.
3. In Settings > Domains, try `samarthshetty.vercel.app`.
4. If you get another address, update `siteUrl` in `content/profile.ts` and push.

## Check the live site
Menu links, four project pages, resume view and download, GitHub and LinkedIn, copy email, the form, and a phone screen.
