document.addEventListener('DOMContentLoaded', () => {

    // --- DOM Elementlerini Seçme ---
    const imageUpload = document.getElementById('image-upload');
    const headlineText = document.getElementById('headline-text');
    const subtextText = document.getElementById('subtext-text');
    const downloadBtn = document.getElementById('download-btn');

    const posterImage = document.getElementById('poster-image');
    const posterHeadline = document.getElementById('poster-headline');
    const posterSubtext = document.getElementById('poster-subtext');
    const posterPreview = document.getElementById('poster-preview');
    
    const templatesGallery = document.querySelector('.templates-gallery');

    // --- Başlangıç ve Şablon Verileri ---
    const templates = [
        {
            id: 'success',
            headline: 'SUCCESS',
            subtext: 'It\'s not always what it seems.',
            image: 'https://picsum.photos/id/10/800/1000' // Mountain peak
        },
        {
            id: 'failure',
            headline: 'FAILURE',
            subtext: 'When you try your best but you don\'t succeed.',
            image: 'https://picsum.photos/id/1079/800/1000' // Broken glass
        },
        {
            id: 'procrastination',
            headline: 'PROCRASTINATION',
            subtext: 'I\'ll do it tomorrow.',
            image: 'https://picsum.photos/id/219/800/1000' // Cat
        }
    ];

    // --- Olay Dinleyicileri (Event Listeners) ---

    // Başlık metnini anında güncelle
    headlineText.addEventListener('input', (e) => {
        posterHeadline.textContent = e.target.value;
    });

    // Alt metni anında güncelle
    subtextText.addEventListener('input', (e) => {
        posterSubtext.textContent = e.target.value;
    });

    // Görsel yüklemeyi işle
    imageUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                posterImage.src = event.target.result;
            };
            reader.readAsDataURL(file);
        }
    });

    // Posteri indir
    downloadBtn.addEventListener('click', () => {
        // Kaliteyi artırmak için scale parametresi ekliyoruz
        html2canvas(posterPreview, { scale: 2 }).then(canvas => {
            const link = document.createElement('a');
            link.download = 'motivational-poster.png';
            link.href = canvas.toDataURL('image/png');
            link.click();
        });
    });

    // --- Şablon Fonksiyonları ---

    // Şablonu uygula
    function applyTemplate(template) {
        posterHeadline.textContent = template.headline;
        posterSubtext.textContent = template.subtext;
        posterImage.src = template.image;

        // Kontrol alanlarını da güncelle
        headlineText.value = template.headline;
        subtextText.value = template.subtext;
    }

    // Şablon galerisini oluştur
    function createTemplateGallery() {
        templatesGallery.innerHTML = ''; // Galeriyi temizle
        templates.forEach(template => {
            const templateItem = document.createElement('div');
            templateItem.classList.add('template-item');
            templateItem.innerHTML = `<img src="${template.image}" alt="${template.headline}">`;
            
            templateItem.addEventListener('click', () => {
                applyTemplate(template);
            });

            templatesGallery.appendChild(templateItem);
        });
    }

    // --- Başlangıç Ayarları ---
    function initialize() {
        // Varsayılan olarak ilk şablonu yükle
        if (templates.length > 0) {
            applyTemplate(templates[0]);
        }
        // Şablon galerisini oluştur
        createTemplateGallery();
    }

    initialize();
});