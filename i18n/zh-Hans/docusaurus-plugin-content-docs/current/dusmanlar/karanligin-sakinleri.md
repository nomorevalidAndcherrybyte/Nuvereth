---
sidebar_position: 2
title: "生物图鉴"
description: "你会在 Nuvereth 遇到的所有生物与守护者，它们的故事与弱点。"
hide_title: true
hide_table_of_contents: true
displayed_sidebar: null
pagination_prev: null
pagination_next: null
mdx:
  format: mdx
---

import {Defter, DefterListe} from '@site/src/components/Gece';
import defter from '@site/src/data/defter/zh-Hans.json';

<Defter veri={defter} />

<DefterListe veri={defter} />
