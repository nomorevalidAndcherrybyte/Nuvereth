---
sidebar_position: 2
title: "Bestiary"
description: "Every creature and keeper you will meet in Nuvereth, their stories and their weak points."
hide_title: true
hide_table_of_contents: true
displayed_sidebar: null
pagination_prev: null
pagination_next: null
mdx:
  format: mdx
---

import {Defter, DefterListe} from '@site/src/components/Gece';
import defter from '@site/src/data/defter/en.json';

<Defter veri={defter} />

<DefterListe veri={defter} />
