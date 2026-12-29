---
sidebar_position: 3
title: "The Lamplighter"
description: "Keeper of the Last Light. The keeper of Lanternrest."
image: /img/og/the-lamplighter.jpg
hide_title: true
hide_table_of_contents: true
displayed_sidebar: null
pagination_prev: null
pagination_next: null
mdx:
  format: mdx
---

import {Bekci} from '@site/src/components/Gece';
import defter from '@site/src/data/defter/en.json';

<Bekci
  slug="the-lamplighter"
  unvan={"Keeper of the Last Light"}
  bilgiler={[["Room", "The Lantern Room"], ["Armoured", "Yes, it does not flinch when hit"]]}
  giris={"Waits at the top of the tower."}
  saldirilar={[["Hook swing", "If you are close, it draws its pole back and sweeps a wide area in front of it."], ["Lantern shot", "If you are far, it raises the lantern and throws three hot embers."], ["Leap", "Every third attack or so it leaps onto you and the ground shakes where it lands. Jump to avoid it."], ["Ember wave", "At range it sometimes slams its pole into the ground and a flame runs along the floor. Jump over it."]]}
  veri={defter}>

<div className="nv-iki">
<div>

## Second half

_Once its health is halved_

It moves faster and the lantern shot becomes five embers. Now and then it raises the lantern high: the room darkens and the lantern scatters eight embers in a fan.

</div>
<div>

## Tactics

- Drawing the pole back warns of the hook swing: move away then.

## Reward

One more Wax Seal slot. The last light of Lanternrest is lit.

</div>
</div>

</Bekci>
