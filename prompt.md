# User Prompts

## Initial Request
can you write a web app tool, which has the following features: (1) using deep learning model to recognize written words, (2) allow users to view and save the recognized words to a file, (3) user can paste or upload images of written words, (4) try to wrap the tool into a docker container so it can run anywhere, (5) if using python, try to make a python package to contain the code, (6) use black and flake8 to automate linting.

## Feedback on Implementation Plan
1. "use newer python version if possible" (regarding Python 3.9 base image)
2. "does 3.13 work?" (regarding Python 3.11 base image)
3. "Is there substitue for easyOCR to improve setup efficiency?"
4. "if this makes docker image too big, let's skip this and download models in the first run" (regarding pre-downloading models)

## Confirmation
Yes. Go ahead to implement the plan

## Follow-up
resume the implementation
