document.addEventListener('DOMContentLoaded', function () {
    var container = document.getElementById('js_gallery');
    for (var i = 1; i <= 15; i++) {
        (function (src) {
            var link = document.createElement('a'); 
            link.href = '#';
            link.onclick = function (e) {
                e.preventDefault();
                window.open(src, 'popup', 'width=800, height=600');  
            };
            var img = document.createElement('img');
            img.src = src;
            img.alt = 'строителна фирма - снимки';
            link.appendChild(img);
            container.appendChild(link);
        })('images/gallery/img' + i + '.jpg');
    }
});