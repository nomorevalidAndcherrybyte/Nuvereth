---
sidebar_position: 2
title: "Bestiarium"
description: "Alle Kreaturen und Hüter, denen du in Nuvereth begegnest, ihre Geschichten und ihre Schwächen."
hide_title: true
hide_table_of_contents: true
displayed_sidebar: null
pagination_prev: null
pagination_next: null
mdx:
  format: mdx
---

import {Defter, DefterListe} from '@site/src/components/Gece';
import defter from '@site/src/data/defter/de.json';

<Defter veri={defter} />

<DefterListe veri={defter} />
