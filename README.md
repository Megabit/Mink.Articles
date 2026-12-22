# Mink.Articles

Megabit maintains the MinkWeb blog and news articles here in Markdown.

## Write a post

1. Create `blog/YYYY-MM-DD-slug/post.md` using [the first Mink guide](blog/2026-12-22-djelomicna-uplata/post.md) as a reference. Use `news/` for announcements.
2. Update the YAML front matter and write the article in Markdown. Keep the permalink unique and start it with `/blog/` or `/news/` to match the folder.
3. Keep post images in an adjacent `img/` directory. Reference them as `![Opis slike](img/primjer.png)`. Shared author portraits go in `assets/img/authors/`.
4. Build locally and review the entry in `runtime/index.json`.

Every `post.md` under `blog/` and `news/` goes into the bundle, including future-dated posts. Keep drafts on a separate branch.

### Front matter

| Field | Use |
| --- | --- |
| `title`, `description` | Article title and summary. Quote values containing a colon followed by a space. |
| `permalink`, `canonical` | Public path and canonical URL. Usually both point to the same path. |
| `posted-on` | Publication date in `YYYY-MM-DD` format. Defaults to the date in the folder name. |
| `category`, `read-time` | For example, `Savjeti` and `3 min`. |
| `pinned` | Set to `true` to mark a featured post. Defaults to `false`. |
| `image-url`, `image-title` | Optional cover image such as `img/primjer.png` and its description. |
| `author-name`, `author-image` | Byline and optional portrait such as `/assets/img/authors/ime.png`. |

## Build locally

Use Node.js 22 with npm. Windows uses the bundled `tar.exe` with ZIP support. Linux and macOS use `zip`.

```sh
npm ci
npm run build:index
```

Each build regenerates the following files from the source posts. The GitHub workflow commits them together.

| File | How MinkWeb can read it |
| --- | --- |
| `runtime/version.json` | Check `commit` and `generatedAt` for changes. The commit is the first 12 characters of the GitHub source SHA, or empty for a local build without `GITHUB_SHA`. |
| `runtime/index.json` | Read `items` for listings, sorted by descending publication date and then title. Map each `permalink` to its `dir`. |
| `runtime/posts.zip` | Read `<dir>/post.md` as UTF-8. Each entry contains the original front matter and Markdown, including fields such as `canonical` and `image-title`. |

Images stay in the repository. Resolve `img/...` relative to the article's `dir` and `/assets/...` from the repository root.

## Publishing setup

When the repository is hosted on GitHub, [Build content index](.github/workflows/build-index.yml) runs on relevant pushes to `main` or by manual dispatch on `main`. The workflow needs permission to push the three runtime files to that branch.

Once MinkWeb has a refresh endpoint, set the optional Actions secrets `BLOG_REFRESH_URL` and `BLOG_REFRESH_SECRET`. With both configured, the workflow sends a POST with the `X-Refresh-Secret` header after pushing the bundle. Until then it skips notification.

The repository builds content only. MinkWeb will handle loading the bundle and rendering the pages. If enabling Giscus comments later, check the website origin in [giscus.json](giscus.json).

