// Script pour le téléchargement du CV
document.querySelector('.cv-button').addEventListener('click', function() {
    // Créer un lien de téléchargement fictif
    const link = document.createElement('a');
    link.href = '#'; // Remplacer par le chemin réel du CV
    link.download = 'CV_NICKI_MOYO.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    alert('Téléchargement du CV simulé. En production, liez à votre vrai CV.');
});

// Script pour les boutons "Voir" des projets
document.querySelectorAll('.view-button').forEach(button => {
    button.addEventListener('click', function() {
        const projectTitle = this.closest('.project-card').querySelector('h3').textContent;
        alert(`Ouverture du projet: ${projectTitle}\nEn production, liez à la page réelle du projet.`);
    });
});

// Script pour le formulaire de contact
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Message envoyé (simulation)! En production, connectez à un service backend.');
    this.reset();
});

// Script pour le bouton CTA de l'en-tête
document.querySelector('.cta-button').addEventListener('click', function() {
    document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
});

// Animation au défilement
window.addEventListener('scroll', function() {
    const elements = document.querySelectorAll('.project-card, .about-content, .skills-container');
    
    elements.forEach(element => {
        const position = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if(position < screenPosition) {
            element.style.opacity = 1;
            element.style.transform = 'translateY(0)';
        }
    });
});

// Initialisation des animations
document.addEventListener('DOMContentLoaded', function() {
    const elements = document.querySelectorAll('.project-card, .about-content, .skills-container');
    
    elements.forEach(element => {
        element.style.opacity = 0;
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Déclencher l'animation initiale
    setTimeout(function() {
        window.dispatchEvent(new Event('scroll'));
    }, 100);
});