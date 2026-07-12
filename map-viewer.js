function initMap(containerId) {
    const container = document.getElementById(containerId);
    const img = container.querySelector('.map-image');
    let scale = 1;
    let pointX = 0;
    let pointY = 0;
    let start = { x: 0, y: 0 };
    let isPanning = false;

    function setTransform() {
        img.style.transform = `translate(${pointX}px, ${pointY}px) scale(${scale})`;
    }

    container.onmousedown = function (e) {
        e.preventDefault();
        start = { x: e.clientX - pointX, y: e.clientY - pointY };
        isPanning = true;
    };

    container.onmouseup = function () {
        isPanning = false;
    };

    container.onmousemove = function (e) {
        if (!isPanning) return;
        pointX = e.clientX - start.x;
        pointY = e.clientY - start.y;
        setTransform();
    };

    container.onwheel = function (e) {
        e.preventDefault();
        const delta = e.deltaY;
        const zoom = 0.1;
        if (delta > 0) {
            scale = Math.max(0.5, scale - zoom);
        } else {
            scale = Math.min(3, scale + zoom);
        }
        setTransform();
    };

    // Zoom buttons
    container.querySelector('.zoom-in').onclick = () => {
        scale = Math.min(3, scale + 0.2);
        setTransform();
    };
    container.querySelector('.zoom-out').onclick = () => {
        scale = Math.max(0.5, scale - 0.2);
        setTransform();
    };
    container.querySelector('.reset').onclick = () => {
        scale = 1;
        pointX = 0;
        pointY = 0;
        setTransform();
    };
}
