document.addEventListener('DOMContentLoaded', function () {
    const certificateForm = document.getElementById('certificate-form');
    const generateCertificateBtn = document.getElementById('generate-certificate');
    const printCertificateBtn = document.getElementById('print-certificate');
    const certificateSection = document.getElementById('certificate-section');

    const studentNameInput = document.getElementById('student-name');
    const courseNameInput = document.getElementById('course-name');
    const issueDateInput = document.getElementById('issue-date');
    const directorNameInput = document.getElementById('director-name');

    const certStudentName = document.getElementById('cert-student-name');
    const certCourseName = document.getElementById('cert-course-name');
    const certIssueDate = document.getElementById('cert-issue-date');
    const certDirectorName = document.getElementById('cert-director-name');

    // Función para formatear fecha
    function formatDate(dateString) {
        const date = new Date(dateString);
        const options = {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        };
        return date.toLocaleDateString('es-ES', options);
    }

    // Función para actualizar el certificado dinámicamente
    function updateCertificate() {
        const studentName = studentNameInput.value.trim();
        const courseName = courseNameInput.value.trim();
        const issueDate = issueDateInput.value;
        const directorName = directorNameInput.value.trim();

        if (studentName) {
            certStudentName.textContent = studentName;
        } else {
            certStudentName.textContent = '[Nombre del estudiante]';
        }

        if (courseName) {
            certCourseName.textContent = courseName;
        } else {
            certCourseName.textContent = '[Nombre del curso]';
        }

        if (issueDate) {
            certIssueDate.textContent = formatDate(issueDate);
        } else {
            certIssueDate.textContent = '[Fecha]';
        }

        if (directorName) {
            certDirectorName.textContent = directorName;
        } else {
            certDirectorName.textContent = 'Director Académico';
        }
    }

    // Event listeners para actualización en tiempo real
    studentNameInput.addEventListener('input', updateCertificate);
    courseNameInput.addEventListener('input', updateCertificate);
    issueDateInput.addEventListener('input', updateCertificate);
    directorNameInput.addEventListener('input', updateCertificate);

    // Generar certificado
    generateCertificateBtn.addEventListener('click', function () {
        if (!certificateForm.checkValidity()) {
            certificateForm.reportValidity();
            return;
        }

        updateCertificate();
        certificateSection.style.display = 'block';
        certificateSection.scrollIntoView({ behavior: 'smooth' });
    });

    // Imprimir certificado
    printCertificateBtn.addEventListener('click', function () {
        window.print();
    });

    // Inicializar fecha actual
    const today = new Date().toISOString().split('T')[0];
    issueDateInput.value = today;
    updateCertificate();
});