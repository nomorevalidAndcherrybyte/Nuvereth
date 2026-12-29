---
sidebar_position: 2
title: Canavar Defteri
description: Nuvereth'te karşılaşacağın bütün canavarlar ve bekçiler, hikâyeleri ve zayıf yanları.
hide_title: true
hide_table_of_contents: true
displayed_sidebar: null
pagination_prev: null
pagination_next: null
mdx:
  format: mdx
---

import {Defter, DefterListe} from '@site/src/components/Gece';
import defter from '@site/src/data/defter/tr.json';

<Defter veri={defter} />

<DefterListe veri={defter} />
