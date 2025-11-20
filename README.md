# Deep Learning OCR Web App

A modern, deep learning-powered Optical Character Recognition (OCR) web application built with FastAPI and EasyOCR.

## Features

-   **Deep Learning OCR**: Highly accurate text recognition using [EasyOCR](https://github.com/JaidedAI/EasyOCR).
-   **Modern UI**: Beautiful, glassmorphic interface with drag-and-drop support.
-   **File Saving**: Export recognized text directly to a `.txt` file.
-   **Dockerized**: Ready for deployment with Docker.
-   **Python Package**: Structured as a proper Python package.

## Quick Start

### Using Docker (Recommended)

1.  **Build the image:**
    ```bash
    docker build -t ocr-app .
    ```

2.  **Run the container:**
    ```bash
    docker run -p 8000:8000 ocr-app
    ```

3.  Open [http://localhost:8000](http://localhost:8000) in your browser.

### Running Locally

1.  **Install dependencies:**
    ```bash
    pip install -e .
    ```

2.  **Run the server:**
    ```bash
    uvicorn app.main:app --reload
    ```

3.  Open [http://localhost:8000](http://localhost:8000).

## Development

-   **Linting**:
    ```bash
    black app
    flake8 app
    ```

## Tech Stack

-   **Backend**: FastAPI, Python 3.11
-   **ML Engine**: EasyOCR, PyTorch, OpenCV
-   **Frontend**: HTML5, CSS3 (Glassmorphism), Vanilla JS
-   **Containerization**: Docker
