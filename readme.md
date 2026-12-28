
<h1 align="left" style="margin-top: 1em; margin-bottom: 1em;">
  <p>👋 Welcome to PlatON Documentation!</p>
</h1>

This is the repo for the [devdocs.platon.network/docs](https://devdocs.platon.network/docs) website, a resource for the PlatON community. The purpose of the site is to be the best documentation portal to PlatON for our growing global community.

# Running Locally

## Clone the Repo
```
git clone https://github.com/PlatONnetwork/docs.git && \
cd docs && \
cd website
```

## Install dependencies 
Install [yarn](https://yarnpkg.com/en/). In `website` folder:

 ```
 yarn install
 ```

## Preview the site
In `website` folder:
```
yarn start # English
yarn start:zh # 中文
```
Then you should be able to preview the website at `http://localhost:3000/` in your browser.

## Archived contract documentation

The last documentation snapshot before v1.6.0 is [106e3447e](https://github.com/PlatONnetwork/docs/tree/106e3447e27fc249276ffc25cea91d2875660090) (local tag `docs-pre-v1.6.0`). Public archive links use this commit so they work before the tag is published.

`yarn build:all` generates static redirects for the former WASM pages under `/docs/`, `/docs/en/` and `/docs/zh-CN/`. The destination is the v1.6.0 compatibility notice in the same language. GitHub Pages serves these as HTML with an immediate refresh and a fallback link.

Bookmarks to retired sections on pages that still exist are handled by `website/src/legacy-anchors.js` in the browser. Keep the page and fragment IDs in sync with the archived headings. The browser handles fragments even when the server redirects retired pages.

For deployments behind Nginx, add this rule to the site's `server` block to return HTTP 301 directly for the same paths.

```nginx
rewrite ^/docs/((?:en/|zh-CN/)?)(?:Wasm_Operation_Principle|WASM_Smart_Contract|Wasm_Dev_Manual|Wasm_Contract_(?:Dev_Costs|Best_Practice|API)|WASM_Contract_[1-9])/?$ /docs/$1Compatibility_1_6_0/ permanent;
```
