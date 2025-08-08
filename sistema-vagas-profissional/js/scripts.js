fetch('vagas-db.json')
    .then(res => res.json())
    .then(vagas => {
        const container = document.getElementById('vagas-container');
        const searchInput = document.getElementById('search');

        function renderVagas(filtro = '') {
            container.innerHTML = '';
            vagas.filter(v => v.titulo.toLowerCase().includes(filtro.toLowerCase()))
                .forEach(v => {
                    container.innerHTML += `
                        <div class="col-12 col-md-6 col-lg-4">
                            <div class="card card-vaga shadow border-0 h-100">
                                <div class="card-body">
                                    <h5 class="card-title"><i class="bi bi-briefcase"></i> ${v.titulo}</h5>
                                    <p class="card-text"><i class="bi bi-geo-alt-fill"></i> ${v.local}</p>
                                    <p class="text-muted">${v.descricao}</p>
                                </div>
                            </div>
                        </div>
                    `;
                });
        }

        searchInput.addEventListener('input', e => renderVagas(e.target.value));
        renderVagas();
    });
