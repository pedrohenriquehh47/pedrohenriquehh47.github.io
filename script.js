
/* CARTÕES DE HABILIDADES */

.section-description {
    color: #59697d;
    margin-bottom: 30px;
}

.skills-container {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 22px;
    margin-top: 25px;
}

.skill-card {
    background-color: white;
    padding: 28px;
    border-radius: 10px;
    border: 1px solid #e1e8f0;
    box-shadow: 0 5px 20px rgba(16, 36, 62, 0.05);
    transition: 0.3s;
}

.skill-card:hover {
    transform: translateY(-5px);
    border-color: #3182ce;
}

.skill-card h3 {
    color: #1b4773;
    margin-bottom: 12px;
    font-size: 19px;
}

.skill-card p {
    color: #59697d;
    font-size: 15px;
}

/* AJUSTE PARA CELULAR */

@media (max-width: 768px) {
    .skills-container {
        grid-template-columns: 1fr;
    }
}
