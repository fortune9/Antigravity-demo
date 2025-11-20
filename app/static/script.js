document.addEventListener('DOMContentLoaded', () => {
    const uploadZone = document.getElementById('uploadZone');
    const fileInput = document.getElementById('fileInput');
    const imagePreview = document.getElementById('imagePreview');
    const previewImg = document.getElementById('previewImg');
    const removeBtn = document.getElementById('removeBtn');
    const processBtn = document.getElementById('processBtn');
    const resultText = document.getElementById('resultText');
    const copyBtn = document.getElementById('copyBtn');
    const saveBtn = document.getElementById('saveBtn');

    let currentFile = null;

    // --- Event Listeners ---

    // Click to upload
    uploadZone.addEventListener('click', (e) => {
        if (e.target !== removeBtn && e.target.closest('.remove-btn') === null) {
            fileInput.click();
        }
    });

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
    });

    // Drag & Drop
    uploadZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadZone.classList.add('dragover');
    });

    uploadZone.addEventListener('dragleave', () => {
        uploadZone.classList.remove('dragover');
    });

    uploadZone.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadZone.classList.remove('dragover');
        if (e.dataTransfer.files.length > 0) {
            handleFile(e.dataTransfer.files[0]);
        }
    });

    // Paste
    document.addEventListener('paste', (e) => {
        const items = e.clipboardData.items;
        for (let item of items) {
            if (item.type.indexOf('image') !== -1) {
                const blob = item.getAsFile();
                handleFile(blob);
                break;
            }
        }
    });

    // Remove Image
    removeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        clearImage();
    });

    // Process Image (OCR)
    processBtn.addEventListener('click', async () => {
        if (!currentFile) return;

        setLoading(true);
        const formData = new FormData();
        formData.append('file', currentFile);

        try {
            const response = await fetch('/api/ocr', {
                method: 'POST',
                body: formData
            });

            if (!response.ok) throw new Error('OCR failed');

            const data = await response.json();
            resultText.value = data.text;
        } catch (error) {
            console.error(error);
            resultText.value = "Error processing image. Please try again.";
        } finally {
            setLoading(false);
        }
    });

    // Copy Text
    copyBtn.addEventListener('click', () => {
        if (!resultText.value) return;
        navigator.clipboard.writeText(resultText.value);
        
        // Visual feedback
        const originalIcon = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="fa-solid fa-check"></i>';
        setTimeout(() => {
            copyBtn.innerHTML = originalIcon;
        }, 1500);
    });

    // Save to File
    saveBtn.addEventListener('click', async () => {
        if (!resultText.value) return;

        const formData = new FormData();
        formData.append('text', resultText.value);
        formData.append('filename', 'ocr_result.txt');

        try {
            const response = await fetch('/api/save', {
                method: 'POST',
                body: formData
            });

            if (!response.ok) throw new Error('Save failed');

            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'ocr_result.txt';
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
        } catch (error) {
            console.error(error);
            alert('Failed to save file.');
        }
    });

    // --- Helper Functions ---

    function handleFile(file) {
        if (!file.type.startsWith('image/')) {
            alert('Please upload an image file.');
            return;
        }

        currentFile = file;
        const reader = new FileReader();
        reader.onload = (e) => {
            previewImg.src = e.target.result;
            imagePreview.classList.add('active');
            processBtn.disabled = false;
        };
        reader.readAsDataURL(file);
    }

    function clearImage() {
        currentFile = null;
        fileInput.value = '';
        previewImg.src = '';
        imagePreview.classList.remove('active');
        processBtn.disabled = true;
        resultText.value = '';
    }

    function setLoading(isLoading) {
        if (isLoading) {
            processBtn.classList.add('loading');
            processBtn.disabled = true;
        } else {
            processBtn.classList.remove('loading');
            processBtn.disabled = false;
        }
    }
});
