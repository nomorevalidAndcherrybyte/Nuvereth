---
sidebar_position: 2
title: "生き物の手帳"
description: "Nuvereth で出会うすべての生き物と番人、その物語と弱点。"
hide_title: true
hide_table_of_contents: true
displayed_sidebar: null
pagination_prev: null
pagination_next: null
mdx:
  format: mdx
---

import {Defter, DefterListe} from '@site/src/components/Gece';
import defter from '@site/src/data/defter/ja.json';

<Defter veri={defter} />

<DefterListe veri={defter} />
