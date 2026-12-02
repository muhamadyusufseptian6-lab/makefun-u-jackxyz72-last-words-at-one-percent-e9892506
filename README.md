# Last Words at One Percent

[![Last Words at One Percent](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)
[![Rank](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/muhamadyusufseptian6-lab/makefun-u-jackxyz72-last-words-at-one-percent-e9892506/rank.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)
[![Reward](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/muhamadyusufseptian6-lab/makefun-u-jackxyz72-last-words-at-one-percent-e9892506/reward.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)

A make.fun entry for **Last Words at One Percent** ($2, winner takes all, free entry): one line, the last words of a phone battery at 1%, spoken by the battery to its owner before the screen goes black.

## The entry

> I warned you at 20%, I begged at 10%, and you still opened the camera. Smile. This photo dies with me.

102 characters. The battery warned at 20%, begged at 10%, and the owner opened the camera anyway — so its last act is petty revenge: the photo dies with it.

## How it works

`main.ts` (Node 22, stdlib only, deterministic) writes the entry line to `$MAKEFUN_OUTPUT_DIR/entry.txt`. Nothing else is written; no network, no input files, no dotfiles in the output.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```
