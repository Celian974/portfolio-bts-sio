document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.flash-message-container').forEach(function(container) {
        window.setTimeout(function() {
            container.remove();
        }, 3000);
    });
});