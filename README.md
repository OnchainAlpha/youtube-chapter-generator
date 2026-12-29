# YouTube chapter generator by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/youtube-chapter-generator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

A printmaking lesson has four edit markers scribbled out of order. **Generate five clean chapter lines** with a zero-time introduction, then copy the list into your description draft.

[Explore campaign playbooks ↗](https://wirebrain.onchainbureau.com/campaigns.html) · [Read the code](model.js) · [See the tests](model.test.cjs)

![Four timecoded notes become five sorted chapter lines for a printmaking lesson.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20youtube-chapter-generator) to request access. Mention `youtube-chapter-generator` and what you’re building.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/youtube-chapter-generator/archive/refs/heads/main.zip), unzip it and open `index.html`. The demo runs offline without an account, API key or installation.

The first marker is at 0:24. Uncheck the introduction option to keep four chapters. Add a line reading `0:00 Set up the table` to supply your own opening title. A second zero timestamp triggers a line-specific error.

## How it works

Use minutes and seconds or hours, minutes and seconds. Square brackets around timestamps are optional. The parser normalizes spacing, sorts by elapsed seconds and checks for missing titles and duplicate times. It cannot verify video length or playback behavior. The copy button selects the output if clipboard access is unavailable.

```js
const { makeChapters } = require("./model.js");
console.log(makeChapters("1:10 Cleanup\n0:20 Mix ink"));
// ["00:00 Introduction", "00:20 Mix ink", "01:10 Cleanup"]
```

Run `node --test model.test.cjs` from this folder with Node.js 22. The fictional examples run locally. Edits stay in the page and disappear on reload.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos)

Explore [Wirebrain](https://wirebrain.onchainbureau.com/) for team campaign planning and review, or visit [Onchain Bureau](https://onchainbureau.com/).
