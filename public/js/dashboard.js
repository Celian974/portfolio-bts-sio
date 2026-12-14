document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.flash-message-container').forEach(function(container) {
        window.setTimeout(function() {
            container.remove();
        }, 3000);
    });

    window.addEventListener('pageshow', function(event) {
        if (event.persisted) {
            window.location.reload();
        }
    });

    const deleteProjectForms = document.querySelectorAll('.delete-project-form');
    
    deleteProjectForms.forEach(function(form) {
        form.addEventListener('submit', function(event) {
            if (!confirm('Voulez-vous vraiment supprimer ce projet ?')) {
                event.preventDefault();
                return;
            } else {
                form.submit();
            }
        });
    });
});