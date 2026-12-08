---
title: "How long does a website last before it needs rebuilding"
excerpt: "A website doesn't age at a single rate. The technology, the content and the positioning decay on different timescales — and knowing which one is failing stops you rebuilding everything when fixing one part would have done."
category: "Web Design"
date: "2026-12-08"
readTime: "9 min read"
---

The question always arrives in the same shape: «our site is four years old, is it time?». The honest answer is that age on its own tells you nothing. There are six-year-old websites still doing their job properly and eighteen-month-old websites that no longer represent the company that commissioned them.

What's actually happening is that a website is three overlapping things — a technical foundation, a body of content, and a statement about who the company is — and each of them ages at its own pace. When someone feels that a site «looks old», they're almost always reacting to one of those layers and proposing to replace all three. Sometimes that really is necessary. Often it isn't, and the difference between those two situations is worth a serious amount of money.

## The layer that ages slowest: the technology

Contrary to what gets said, technology is usually the most durable part of a well-built website. A static site published today will still load in five years exactly as it loads now. HTML doesn't expire. A layout built with modern layout mechanisms doesn't stop working because a browser shipped a new version.

What ages isn't the foundation — it's the dependencies. And those have very different lifespans from each other.

- **Server-side language versions.** PHP, Node and the rest stop receiving security updates after a few years. The hosting provider eventually forces the move, and code written for an old version can break.
- **Extensions and plugins.** A plugin abandoned by its author is a time bomb: it stops being updated, the rest of the system moves on, and one day it's no longer compatible.
- **Third-party services.** Maps, forms, booking, payments. They change their terms, they change their API, sometimes they shut down. You find out when someone mentions that the contact form isn't sending.
- **Build tooling.** This one doesn't affect the visitor, it affects whoever has to work on the site. A project that depends on an old version of a toolchain becomes progressively harder to open and change.

Notice that none of these problems requires rebuilding the site. They require maintenance. Swapping a plugin, migrating a service, updating a version — it's work, it costs money, but it's repair work, not reconstruction.

There is, however, a technical point of no return, and it's worth knowing how to recognise it. You reach it when the cost of changing something becomes greater than the cost of rewriting it: when nobody can add a section without breaking another one, when the site runs on five layers of patches from three different suppliers, when the only person who understood it no longer works with you and nobody documented anything. At that point it isn't the technology that's old. It's the maintenance that never happened.

## The layer that ages fastest: the content

Content starts decaying on day one, and nobody notices, because the decay isn't visible from the inside. People who work at the company know the current services by heart and read the old page without registering what's missing from it.

The decay happens through accumulation of small things. The team page has two people who've left and is missing three who joined. The services page describes an offering that has since split in two. The portfolio stops at a project from two years ago — and the visitor concludes there haven't been any since. Prices are out of date, or were taken down and never replaced with anything. The most recent blog post has a visible date and that date is now embarrassing.

This has two distinct effects, and it's worth separating them. The first is direct credibility: the reader understands that the site isn't looked after and extrapolates to everything else. The second is discovery: a site whose pages never change gradually stops appearing in search, not as a punishment, but because other people answered the same questions more recently and more completely.

Content is also the cheapest layer to fix — provided the site was built for it. This is where you pay, years later, for the decision to have a decent content management setup. A site where the internal team can swap a piece of text in five minutes stays current without effort. A site where every change goes through a request, a quote and an approval accumulates staleness through pure friction: it isn't that people don't want to update it, it's that one sentence isn't worth the hassle.

## The layer that decides everything: the positioning

This is the one that genuinely forces a rebuild, and the one least often discussed, because it doesn't show up as a fault. The site works, it loads fast, the text is current — and it's still wrong.

It's wrong because the company changed and the site stayed behind, describing an earlier version of it. The studio that did everything and now wants to be known for one speciality. The company that sold to small clients and now wants the large ones. The brand that moved up in price and has a website still communicating affordability. The consultancy that changed market. In none of these cases is there a bug to fix. There's a mismatch between what the site claims and what the company wants to be.

The symptom is quiet, and you recognise it like this: the people arriving through the site aren't the people you want. Enquiries come in for work you no longer do, or with budgets you no longer accept, or from sectors that stopped being a priority. The site is doing its job well — it's just that it's the job from three years ago.

It shows up internally too. When the sales team starts explaining the site instead of using it — «ignore that part, we don't work like that any more» — the site has stopped being an asset and become something to apologise for. That's the moment when rebuilding is the right decision, even if technically everything is in perfect shape.

A change of positioning isn't incremental. It doesn't get solved with a new page or a rewritten homepage headline, because it affects the whole architecture: which services exist, in what order, which cases get shown, what language is used, what first impression is given. It's this layer, and more or less only this layer, that justifies starting from zero.

## And the design? It sits between the three

The visual appearance isn't an independent layer, it's a symptom of the other ones. A site looks dated for three different reasons, with three different remedies.

**Trend-chasing.** If the design was built on the fashions of its moment — a particular kind of entrance animation, an illustration style everyone used for two years, a scroll effect that was everywhere — it will age fast and recognisably. Dating badly is the price of following fashion.

**Wear from use.** More common and more treatable. The site isn't over-designed: it's untidy. Twenty individual changes over three years, each reasonable in isolation, have produced a homepage with nine blocks, three buttons competing for the same attention and spacing that no longer follows any scale at all. This doesn't get solved with a new site. It gets solved with a clear-out: remove, reorder, give the hierarchy back.

**Brand misalignment.** The identity evolved and the site didn't follow. New logo, new palette, new tone of voice — and a site still speaking the way it spoke before. Here the correction is real, but it's skin-deep: typography, colour, images, spacing. The structure can stay.

It's worth separating these before deciding anything, because the conclusion «the site looks bad» almost always leads to a ground-up project when the problem was the second case — and the second case is the cheapest of all.

## How to postpone the rebuild without pretending it'll never come

Pretending means leaving the site untouched until it becomes unsustainable, and then paying for a new site every five years like paying rent. Postponing means intervening in small ways and often, so that when the moment to rebuild genuinely arrives, you get there by strategic decision rather than by collapse.

Some things that work:

- **Build for editing.** Most predictable changes — text, images, team, cases, simple pages — should be doable by someone inside the company. It's an added cost at the start that pays for itself by the end of the first year.
- **Run a content review once a year.** A pass through the site page by page, with a list of three questions: is this still true, is this still what we want to say, is this still the best way to say it. It usually takes a morning and catches nearly everything.
- **Treat design as maintenance.** Every so often, remove instead of adding. A homepage that has lost three blocks and recovered its hierarchy looks more recent than it is, with no redesign at all.
- **Keep the foundation clean.** Fewer dependencies, fewer plugins, fewer external services. Every component you don't have is a component that can't break.
- **Document it.** Where it's hosted, who has access, which services are paid for, how to publish. Half the sites that get rebuilt for «technical impossibility» get rebuilt because nobody understands what's there.

The goal isn't to make a website last forever. It's to arrive at the moment of replacement with something worth keeping: organised content, URLs that can be redirected instead of lost, traffic history that shows what was working, a structure that makes sense. In those conditions, rebuilding is an evolution and costs like one. Without them, it's a fresh start and costs like a site from scratch.

## So how long does it last

As an order of magnitude, a well-built company website with a minimum of upkeep will serve for four to six years before it asks for a fundamental intervention — with continuous content fixes along the way and, somewhere around the halfway point, a visual refresh that doesn't touch the structure.

But the timeframe isn't the criterion. The criterion is this: does the site still say what you want to say, to the people you want to reach, in a way you don't need to apologise for? If yes, keep it and spend the money on content. If not, work out which of the three layers has failed. If it's the technology, that's maintenance. If it's the content, that's editorial work. If it's the positioning, then yes — and the project you need doesn't start in Figma, it starts with a conversation about who the company is now.
