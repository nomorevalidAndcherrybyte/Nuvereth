---
sidebar_position: 2
title: "Bestiario"
description: "Todas las criaturas y los guardianes de Nuvereth, sus historias y sus puntos débiles."
hide_title: true
hide_table_of_contents: true
displayed_sidebar: null
pagination_prev: null
pagination_next: null
mdx:
  format: mdx
---

import {Defter, DefterListe} from '@site/src/components/Gece';
import defter from '@site/src/data/defter/es.json';

<Defter veri={defter} />

<DefterListe veri={defter} />
