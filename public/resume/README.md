# Résumé

Drop the final PDF in this folder with the exact filename:

```text
Hariharan_V_Resume.pdf
```

The résumé buttons in the navigation, hero and contact sections probe
`/resume/Hariharan_V_Resume.pdf` on load. While the file is missing they render
as a disabled "Résumé coming soon" state with an explanatory tooltip. Once the
PDF exists here, the buttons automatically become active download links — no
code changes are needed.

> Tip: export the PDF with selectable text and a file size under ~1 MB so the
> probe stays fast on slow connections.
