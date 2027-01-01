# Hidden pages

`in-development.patch` has the pages that wait for a release. They are not on the site:

- shop, with the uONE desktop and Eurorack
- µLink product page and docs, and the LINK module in the µCtrl docs
- Aciduino v2.1: product page, docs of the new interface, and the old one as legacy
- the menu links to all of this

To bring everything back:

```console
git apply --3way drafts/in-development.patch
```

To take it out again: `git apply -R drafts/in-development.patch`.

## Before the shop opens

- Each product needs a `price` and a `buyUrl` in `src/pages/shop.js`: it gets a Buy button and leaves the watchlist.
- Write the terms and link them from the shop: shipping, taxes, returns, warranty and repair.
- Replace the renders with good photos of the real uONE.
