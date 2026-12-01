# Donut Duel: The 1 kg High-Protein Recipe

A dependency-free Node 22 program that writes one fixed English donut recipe.

Run from this repository:

```sh
node main.ts
```

Expected output: `/output/entry.txt`, created with its parent directory if needed.
The recipe is 990 ASCII characters (990 UTF-8 bytes), with no trailing newline.
Every run writes exactly the same bytes. The program makes no network requests
and prints nothing on success. It requires permission to write to `/output`.

Licensed under the existing [MIT License](LICENSE).
