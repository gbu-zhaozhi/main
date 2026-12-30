---
aliases: ["/en/publications/"]
title: 'Publications'
summary: 'Peer-reviewed journal articles from Zhao Lab, listed newest first.'
date: 2026-10-14
type: landing

sections:
  - block: journal-strip
    id: journals
    content:
      title: 'Publications'

  - block: content-collection
    id: publications-list
    content:
      count: 100
      filters:
        folders:
          - publications
      sort_by: 'Date'
      sort_ascending: false
    design:
      view: citation

  - block: markdown
    id: publications-note
    content:
      title: 'Note'
      text: |-
        Author order and equal-contribution notation follow the original records. † denotes equal contribution; \* denotes the corresponding author.

        *This list is maintained manually. Preprints and conference papers will be added as they appear.*
---
