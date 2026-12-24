# R runtime

Packaged from [webR 0.6.1](https://webr.r-wasm.org/v0.6.1/). The main module uses a local worker URL for offline operation. The web app contains the worker bootstrap. Concatenate engine-061-*.bin in numeric order and decompress with gzip to read the JSON array of module text, worker text and base64 encoded runtime files.

[Corresponding webR source and build scripts](https://github.com/r-wasm/webr/tree/v0.6.1) · [R source](https://cran.r-project.org/src/base/R-4/R-4.6.0.tar.gz) · [Software licenses and dependencies](webR-LICENSE.md).
