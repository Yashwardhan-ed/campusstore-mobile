# CampusStore

Browse essentials around North Quad, from lecture supplies to hostel staples.

## Run

```sh
npm ci
npm start
```

Open on a device or emulator with Expo Go for SDK 54. Press `w` for the web preview, or run `npm run typecheck` to check the TypeScript source. [Download Expo Go for Android](https://expo.dev/go?sdkVersion=54&platform=android&device=false)

## Assignment 1

Built the scrollable Home with a safe area, a Flexbox header, an uncontrolled search field and an introduction to the category section.

## Assignment 2

Connected the search field to local state and added a clear action and trimmed query preview. The two-column grid maps over typed category data and shows the selected category in an alert.

Catalog artwork uses rasterized [Noto Emoji glyphs](https://github.com/googlefonts/noto-emoji).

## Assignment 3

Added a root Stack and a Home/Explore tab layout. Both tabs open the same dynamic category screen. The route reads its ID, looks up the category name and shows a fallback for an unknown ID such as `/category/999`.

## Assignment 4

Added eight typed products across four categories. Category details filter products by category ID and render reusable cards in a ScrollView. Each ADD button shows the selected product name and a cart-coming-soon alert.

## Assignment 5

Replaced the ScrollView product listing with a two-column FlatList and added item counts and a distinct message for empty categories. Room Essentials brings the catalog to ten products across five categories. The tabs now use bundled icons.

## Navigation

```text
Root Stack
├── Tabs
│   ├── Home
│   └── Explore
└── Category /category/[id]
```

Tap a category on either tab to open its details. The Stack back button returns to the tab you came from. Home keeps the search query while you browse.

## Source folders

```text
src/
├── app/
│   ├── _layout.tsx
│   ├── (tabs)/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   └── explore.tsx
│   └── category/
│       └── [id].tsx
├── components/
│   ├── CategoryCard.tsx
│   └── ProductCard.tsx
└── data/
    ├── categories.ts
    └── products.ts
```

## TypeScript models

```ts
type Category = { id: string; name: string; image: string };
type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

The image keys refer to bundled PNGs. Each product's `categoryId` matches a category's `id`.

## Test scenarios

| Action | Expected result |
| --- | --- |
| Type `  notes  ` on Home | Preview reads `Searching for: notes` and all categories stay visible |
| Type spaces only, then select Clear | Preview stays hidden, and Clear disappears after clearing the field |
| Open each category from Home or Explore | Title matches the category, with two relevant products in a row |
| Tap ADD on a product on Android or iOS | Alert title is the selected product name, with `Cart is coming soon.` |
| Go Back and switch tabs | The selected tab works and the Home query remains |
| Open `/category/999` | The screen reads `Category not found` |
| Temporarily exclude Room Essentials products from the filter and open Room Essentials | The header shows 0 items and the message reads `No products yet`. Restore the filter afterward |

## Concepts to explain during the demo

- `TextInput` reads `searchQuery` and passes each edit to `setSearchQuery`. Clear uses the same setter with an empty string.
- The `onAdd` prop takes a `Product`. The card passes its product to the handler so the alert can use its name.
- `[id].tsx` matches a URL segment, and `useLocalSearchParams` reads that segment for the category lookup and product filter.
- FlatList's `numColumns={2}` groups two items per row. `keyExtractor` uses each product's stable ID.

## Milestone submissions

Each release includes two Android emulator screenshots and a 30–60 second demo.

| Milestone | Source and change summary | Screenshots and demo |
| --- | --- | --- |
| A1 · Home | [assignment-1](https://github.com/Yashwardhan-ed/campusstore-mobile/tree/assignment-1#assignment-1) | [A1 release](https://github.com/Yashwardhan-ed/campusstore-mobile/releases/tag/assignment-1) |
| A2 · Search and categories | [assignment-2](https://github.com/Yashwardhan-ed/campusstore-mobile/tree/assignment-2#assignment-2) | [A2 release](https://github.com/Yashwardhan-ed/campusstore-mobile/releases/tag/assignment-2) |
| A3 · Navigation | [assignment-3](https://github.com/Yashwardhan-ed/campusstore-mobile/tree/assignment-3#assignment-3) | [A3 release](https://github.com/Yashwardhan-ed/campusstore-mobile/releases/tag/assignment-3) |
| A4 · Product cards | [assignment-4](https://github.com/Yashwardhan-ed/campusstore-mobile/tree/assignment-4#assignment-4) | [A4 release](https://github.com/Yashwardhan-ed/campusstore-mobile/releases/tag/assignment-4) |
| A5 · FlatList catalog | [assignment-5](https://github.com/Yashwardhan-ed/campusstore-mobile/tree/assignment-5#assignment-5) | [A5 release](https://github.com/Yashwardhan-ed/campusstore-mobile/releases/tag/assignment-5) |

### Assignment 5 screenshots

| Home | Stationery catalog |
| --- | --- |
| <img alt="CampusStore Home with North Quad header, search and category grid" width="250" src="docs/screenshots/home.png"> | <img alt="Two-column Stationery catalog with product names, prices and ADD buttons" width="250" src="docs/screenshots/stationery.png"> |
