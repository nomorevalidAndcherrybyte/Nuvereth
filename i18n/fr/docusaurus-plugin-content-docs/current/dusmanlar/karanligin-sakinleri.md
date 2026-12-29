---
sidebar_position: 2
title: "Bestiaire"
description: "Toutes les créatures et tous les gardiens de Nuvereth, leurs histoires et leurs points faibles."
hide_title: true
hide_table_of_contents: true
displayed_sidebar: null
pagination_prev: null
pagination_next: null
mdx:
  format: mdx
---

import {Defter, DefterListe} from '@site/src/components/Gece';
import defter from '@site/src/data/defter/fr.json';

<Defter veri={defter} />

<DefterListe veri={defter} />
