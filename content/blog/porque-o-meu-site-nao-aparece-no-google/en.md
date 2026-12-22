---
title: "Why isn't my website showing up on Google"
excerpt: "A website can be immaculate and invisible. The most common reasons range from blocked indexing to an absence of content — and almost none of them are fixed by design."
category: "Web Design"
date: "2026-12-22"
readTime: "8 min read"
---

The sentence almost always arrives a few weeks after launch: «the site is live, but it's not showing up on Google». Sometimes it really is a technical problem. Often it's a badly calibrated expectation — someone searching a generic term and comparing themselves to companies that have been working that term for years.

It's worth separating those two things before anything else, because the diagnosis changes everything. A site that isn't indexed is an urgent problem and usually a cheap one to fix. An indexed site that doesn't rank is a slow, expensive problem that no single setting will correct.

## First: being indexed is not the same as being found

There are three distinct stages, and they get confused constantly.

- **Crawling.** The search engine has to be able to reach your pages and read them.
- **Indexing.** Having read them, it decides whether they're worth keeping in the index.
- **Ranking.** Among the indexed pages, it decides which to show first for each search.

You can fail at any one of them, and the symptom is identical: you don't appear. The quickest test to find out where you stand is to search `site:yourdomain.com` on Google. If nothing comes up, the problem is crawling or indexing. If pages come up, you're indexed — and the problem is ranking, which is an entirely different conversation.

## Technical blocks that prevent indexing

These are the most common immediately after a launch, and nearly all of them come from the same source: development settings that stayed active when the site went public.

**The forgotten noindex tag.** During the build, it's standard practice to tell search engines to ignore the site. That instruction lives in a line of code in the page head, or in a ticked box in the content management system. If nobody unticked it on publication day, the site is invisible by explicit order. It's the number one cause, it's embarrassing, and it's fixed in minutes.

**The robots.txt file blocking everything.** That file says what can and can't be crawled. A `Disallow: /` left there deliberately during development shuts the whole site down. Go to `yourdomain.com/robots.txt` and read what's written there. If you don't understand it, show it to someone who does — it's a file of a few lines.

**The site behind a password or in a staging environment.** This happens more often than you'd think: the real version is still sitting on a development subdomain and the main domain is showing something else, or both exist at once and compete with each other.

**Content that only exists after JavaScript runs.** Search engines can process JavaScript, but with delay and with limitations. If the text and links on your page only appear after several calls to an API, there's a real chance they'll be seen late, badly, or never. A crude test: turn JavaScript off in your browser and open the page. If it comes up blank, you're relying on a fragile layer for your visibility.

**Redirect errors and misconfigured canonical tags.** If every page declares the homepage as its canonical version — a classic automated-configuration error — you're telling Google there's only one page on the site. The rest disappears from the index without warning.

## You're not blocked, but there's nothing to index either

Once the blocks are cleared, the second group of causes arrives, and this is where most cases live. The site is crawlable, attractive, fast — and has no content.

A typical company website has five pages: home, about, services, portfolio, contact. Each with half a dozen short sentences, because short sentences sit better in the layout. That adds up to maybe four hundred words in total, half of them saying things like «tailored solutions» and «trusted partners».

There's nothing there to rank. Not because Google demands long texts, but because there's no real question that site answers better than any other. People don't search «tailored solutions». They search «how much does it cost to install a heat pump», «contested divorce solicitor Manchester», «difference between plasterboard and blockwork». If your site doesn't contain those words, in contexts where they make sense, there's no way for it to be the answer.

This is the point where design and visibility come into direct tension. A generous layout, with plenty of space and little text, is pleasant to look at and easy to ignore. The solution isn't to stuff the service pages — it's to create the pages that are missing.

## The page structure that's nearly always missing

Most sites have a services page with a list on it. They should have one page per service.

The logic is simple: a page can only rank for one subject. If you have four services on one page, that page is trying to compete in four different searches, and does all four badly. Four separate pages, each with a proper description, examples, frequently asked questions and prices or price ranges, compete on equal terms.

The same applies to geography. If you work in Bristol and in Bath and you want to appear in both, that has to be written somewhere other than the footer. And it applies to your work: a portfolio laid out as a grid of images is indexable as images and not much else. Each project with its own page, with the problem, the approach and the outcome described in text, is content that answers searches from people looking for someone who's already done that thing.

## The domain is new and that counts against you

There's a time component you can't buy. A domain registered three months ago, with no links from other sites, no history, nothing published, starts at a disadvantage against a competitor who's been online for eight years.

This isn't a punishment or a formal quarantine period. It's a consequence of search engines needing signals to decide who to trust, and signals accumulate slowly: other sites that mention you, people who search for you by name, pages that get visited and read to the end.

The common mistake is to read those first silent months as a malfunction and start changing everything. Rewriting titles week by week, redoing pages, installing three SEO plugins at once. It generates more work than results. In the early months, the most useful things are publishing regularly and making sure the site is clean and technically correct.

## Signals that exist outside the site

None of this is solved inside your own domain alone. Two external factors explain a great deal.

**Links from other sites.** If no other site mentions yours, there's no signal that you exist beyond your own claim to exist. This doesn't mean buying links — it means being in industry directories, trade associations, partnerships, local news, supplier lists. These are things you get with phone calls, not with tools.

**The Google Business Profile.** For businesses with an address or a service area, it's frequently the difference between appearing and not appearing in local searches. It's separate from the website, and many companies have never claimed it, or have a half-filled listing with the wrong opening hours and no photographs.

## A good-looking site is not a visible site

This is worth saying plainly, because it's the source of half the surprises. Design resolves what happens after someone arrives. Visibility is resolved beforehand, with things design doesn't always favour.

There are visual decisions that cost you directly in search. Text inside images is invisible to anything crawling the page — and a site with its section headings saved as image files has no headings at all, as far as a search engine is concerned. Heading hierarchies chosen by size rather than by structure confuse how the page is read: an H1 chosen because it was the font size that looked right, three H2s used in a footer. Entrance animations that hide blocks until you scroll work in most cases, but add unnecessary risk. Project pages without a line of descriptive text are, for search purposes, empty pages.

None of this means building ugly sites. It means that semantic structure — real headings, real text, links with words in them instead of «find out more» — is part of the design and not a technical afterthought at the end.

## A diagnostic route

If you're trying to work out where the problem is, follow this order. For most sites, the answer shows up in the first two steps.

- **Search `site:yourdomain.com`.** See whether anything appears, and how many pages.
- **Read the robots.txt and the source code of one page.** Look for the word `noindex`. It's either there or it isn't.
- **Connect Search Console.** It's free, it's Google's own, and it tells you exactly which pages are excluded and why. Submit a sitemap while you're there.
- **Search the exact name of your company.** If you don't appear even then, the problem is indexing. If you do, you're indexed and the subject is competition.
- **List the real searches you wanted to appear in.** Then count how many pages you have dedicated to each of them. It's usually zero.
- **Look at who holds the top positions for those searches.** Count what they have that you don't. It's normally pages, not tricks.

## What to expect and how long it takes

Indexing of a corrected site happens in days or a few weeks. Ranking for competitive terms is measured in months, and for heavily contested terms in years — or never, if the competitor is a national company with a team dedicated to it.

The practical conclusion is less encouraging than the question suggests, but it's the honest one: in most cases the site doesn't appear because there's nothing there to appear. Technical blocks are cleared in an afternoon. An absence of content is resolved by writing, over months, about what people are actually looking for — and that's an editorial commitment, not a feature you install.
