---
title: Substack mirror
owner: bifunctional
status: draft
updated: 2026-12-28
tags: [substack, website, publishing]
---

# Substack mirror

The website is the original. Substack is a copy that reaches people by email and in the Substack app.

Status: no mirrored page is published yet.

## Where it goes

There is no Bifunctional Substack. The mirror goes on Zubin's personal one, <https://valiantone.substack.com>. On 2026-12-28 it was called "Frequent Bayesianism", described itself as data science, and held one placeholder post from February 2021.

Before the first post:

- Change the name and description, or readers will expect data science and get a Persian epic and travel stories. Suggested description: "Projects and travel stories from Zubin John and Bifunctional Labs, Berlin."
- Remove the placeholder post.
- Check the subscriber list. Anybody on it signed up for the old topic and will get the first email.

Texts there are written as "I", because it is a personal publication. The website says "we".

## The simplest way to keep both in step

Paste by hand. The website has six pages worth mirroring and gets a few new ones a year, so automation would cost more than it saves.

1. Publish the page on the website first.
2. Paste the Substack version the same day, with a link to the website page in the first line.
3. When a mirrored page changes, change its Substack post the same day.

## What Substack can do today

Checked on 2026-12-28. The help center refused direct reading, so points marked * come from search results of its articles.

- **Import**: Substack takes [the address of a blog or a website with an RSS feed](https://substack.com/signup/import). It is made for moving in. No page we found describes a feed that keeps syncing.
- **Imported posts*** go live at once, and [you choose whether they are also sent by email](https://support.substack.com/hc/en-us/articles/360041912391-If-I-import-a-post-from-elsewhere-will-it-be-emailed-out-to-my-list). You [cannot pick which posts come in](https://support.substack.com/hc/en-us/articles/360037830351-How-do-I-import-my-posts-from-another-platform-such-as-Mailchimp-WordPress-Medium-or-Ghost).
- **Pasting by hand*** is what the same article suggests when an import does not work. After publishing, the date of a post can be changed to the original one.
- **Web only***: clear the email box when publishing, and [the post goes on the web without an email](https://support.substack.com/hc/en-us/articles/360037831771-How-do-I-publish-a-new-post-on-Substack).
- **Canonical link**: there is no setting for it. Substack's [guide to search](https://on.substack.com/p/substack-seo-guide) lists the title, description, address and preview image of a post, and nothing that names another page as the original. Search engines may therefore show the Substack copy first. The link in the first line is the best we can do.

## Is our RSS feed good enough?

For feed readers, yes. For an import, no. `src/pages/rss.xml.js` holds a title, a date, a link and one sentence per page, not the text or the pictures. We expect an import to bring in little more than that sentence. Putting the full pages into the feed is not worth it for six pages, and their photo grids and moving bands would not survive.

## What to mirror

| Page | Mirror | How |
|---|---|---|
| `/projects/visual-shahnameh/` | Yes, first | Text ready in [visual-shahnameh.md](visual-shahnameh.md). Send by email |
| `/expeditions/salzburg/` | Yes | Web only, dated October 9, 2021 |
| `/expeditions/innsbruck/` | Yes | Web only, dated October 9, 2021 |
| `/expeditions/verona/` | Yes | Web only, dated October 8, 2020 |
| `/expeditions/bangkok/` | Yes | Web only, dated March 24, 2019 |
| `/expeditions/andaman/` | Yes | Web only, dated January 7, 2019 |
| `/` | No | Use its first lines for the About page and link to the services |
| `/expeditions/` | No | It is a list. The Substack archive does the same job |
| `/impressum/`, `/privacy-policy/`, `/legal-notice/` | No | Link to them from the About page |

Old trips go up as web only, so nobody gets an email about 2019.
