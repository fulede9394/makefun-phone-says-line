[![make.fun](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef) [![rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/fulede9394/makefun-phone-says-line/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef) [![reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/fulede9394/makefun-phone-says-line/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)

# The Funniest Thing Your Phone Would Say

A one-line entry written in the phone's own voice. The phone, which
recognises its owner at their least presentable every morning, delivers
its verdict on the owner's dating-profile photos.

> I unlock for you at 6 a.m. — one eye open, toothpaste on your chin. Your dating-profile photos? I don't know her.

## How it works

`main.ts` holds the entry in a small config object, validates it against
the competition gate (UTF-8, 1–200 characters, single line, not only
whitespace), and writes it deterministically to `/output/entry.txt`.
No randomness, time, or network access is involved.

## Run

```sh
node main.ts
cat /output/entry.txt
```
