# DataGenesis · Studio 2.0

[Explore the interactive showcase](https://tabishsyed777.github.io/datagenesis/)

DataGenesis is a local research lab for generating and evaluating industrial surface defects. This repository hosts its static showcase, five generated examples, bounding boxes, masks and aggregate benchmark measurements. The private beta application, raw inspection images and models are separate.

## Preview

Open index.html directly or run `python3 -m http.server 8000 --bind 127.0.0.1` and visit http://127.0.0.1:8000/. No build step, remote fonts or analytics.

## Samples

The ZIP includes a scratch, crack, dent, rust patch and stain. PNG masks mark changed pixels. COCO rectangles use pixel coordinates and YOLO labels use normalized centers and dimensions. The samples illustrate generation and are separate from the punching benchmark.

## Benchmark

The punching specialist used 120 held-out photos and three seeds. Real-only training averaged 97.70% F1. Mixed training averaged 97.57%. A separate seven-class model reached 32.54% macro F1 and missed all labeled dents on its test split. The image splits do not establish lot-level generalization. See benchmark.json for counts and scores.

Research data by Shengquan Jiang and Xiaoyu Wang, [CR7-DET](https://doi.org/10.5281/zenodo.14264153), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Results were computed using resized grayscale images and converted box coordinates.

The local Studio beta supports controlled English prompts, offline residual diffusion, assisted outlines and coverage checks. This site shows static examples only. The seven-class detector comparison on 280 images is separate from the original punching study.
