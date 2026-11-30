# CampusStore

Browse essentials around North Quad, from lecture supplies to hostel staples.

## Run

```sh
npm ci
npm start
```

Open on a compatible Expo Go device or Android emulator. Press `w` for the web preview. Run `npm run typecheck` to check the TypeScript source.

## Assignment 1

Built the scrollable Home with a safe area, a Flexbox header, an uncontrolled search field and an introduction to the category section.

## Assignment 2

Connected the search field to local state and added a clear action and trimmed query preview. The two-column grid maps over typed category data and shows the selected category in an alert.

Catalog artwork uses rasterized [Noto Emoji glyphs](https://github.com/googlefonts/noto-emoji).

## Assignment 3

Added a root Stack and a Home/Explore tab layout. Both tabs open the same dynamic category screen. The route reads its ID, looks up the category name and shows a fallback for an unknown ID such as `/category/999`.

## Assignment 4

Added eight typed products across four categories. Category details filter products by category ID and render reusable cards in a ScrollView. Each ADD button shows the selected product name and a cart-coming-soon alert.
