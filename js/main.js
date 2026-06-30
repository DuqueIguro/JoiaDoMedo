// ============================================================
// JOIA DO MEDO — main.js
// Carrega os dados (JSON) e injeta o conteúdo nas seções da página
// ============================================================

const CAMINHOS = {
  projeto: '../data/project.json',
  socials: '../data/socials.json',
  videos: '../data/videos.json',
  seasons: '../data/seasons.json'
};

const ICONES = {
  youtube: '<svg viewBox="0 0 24 24" fill="currentColor" class="rede-icone"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12Z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="currentColor" class="rede-icone"><path d="M12 2.2c3.2 0 3.6 0 4.9.07 1.2.06 2 .25 2.5.42a4.9 4.9 0 0 1 1.8 1.2 4.9 4.9 0 0 1 1.2 1.8c.17.5.36 1.3.42 2.5.07 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.06 1.2-.25 2-.42 2.5a5.1 5.1 0 0 1-3 3c-.5.17-1.3.36-2.5.42-1.3.07-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.2-.06-2-.25-2.5-.42a4.9 4.9 0 0 1-1.8-1.2 4.9 4.9 0 0 1-1.2-1.8c-.17-.5-.36-1.3-.42-2.5C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.06-1.2.25-2 .42-2.5a4.9 4.9 0 0 1 1.2-1.8 4.9 4.9 0 0 1 1.8-1.2c.5-.17 1.3-.36 2.5-.42C8.4 2.2 8.8 2.2 12 2.2Zm0 3a6.8 6.8 0 1 0 0 13.6 6.8 6.8 0 0 0 0-13.6Zm0 11.2a4.4 4.4 0 1 1 0-8.8 4.4 4.4 0 0 1 0 8.8Zm6.9-11.5a1.6 1.6 0 1 1-3.2 0 1.6 1.6 0 0 1 3.2 0Z"/></svg>',
  twitch: '<svg viewBox="0 0 24 24" fill="currentColor" class="rede-icone"><path d="M4.3 1 1.5 4.3v15.4h5.6V23l3.3-3.3h2.8L20 13V1Zm14 11-2.8 2.8h-2.8l-2.5 2.5v-2.5H6.4V2.9h11.9Z"/><path d="M14.6 5.9h1.9v5.6h-1.9Zm-5.2 0h1.9v5.6H9.4Z"/></svg>'
};

async function buscarJSON(caminho){
  try{
    const resposta = await fetch(caminho);
    if(!resposta.ok) throw new Error(`Falha ao carregar ${caminho}`);
    return await resposta.json();
  }catch(erro){
    console.error(erro);
    return null;
  }
}

function formatarData(isoString){
  const data = new Date(isoString + 'T00:00:00');
  return data.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });
}

async function renderizarProjeto(){
  const dados = await buscarJSON(CAMINHOS.projeto);
  if(!dados) return;
  const { projeto } = dados;
  document.querySelectorAll('[data-projeto-nome]').forEach(el => el.textContent = projeto.nome);
  document.querySelectorAll('[data-projeto-tagline]').forEach(el => el.textContent = projeto.tagline);
  document.querySelectorAll('[data-projeto-sobre]').forEach(el => el.textContent = projeto.sobre);
  document.querySelectorAll('[data-projeto-convite]').forEach(el => el.textContent = projeto.convite);
}

async function renderizarRedes(){
  const contêiner = document.getElementById('redes-grade');
  const dados = await buscarJSON(CAMINHOS.socials);
  if(!dados || !dados.redesSociais){
    contêiner.innerHTML = '<p class="estado-vazio">Não foi possível carregar as redes sociais agora.</p>';
    return;
  }
  contêiner.innerHTML = dados.redesSociais.map(rede => `
    <a class="rede-card" href="${rede.url}" target="_blank" rel="noopener noreferrer">
      ${ICONES[rede.icone] || ''}
      <h3>${rede.nome}</h3>
      <p class="rede-usuario">${rede.usuario}</p>
      <p>${rede.descricao}</p>
    </a>
  `).join('');
}

async function renderizarVideos(){
  const contêiner = document.getElementById('videos-grade');
  const dados = await buscarJSON(CAMINHOS.videos);
  if(!dados || !dados.videos || dados.videos.length === 0){
    contêiner.innerHTML = '<p class="estado-vazio">Nenhum vídeo publicado ainda. Volte em breve.</p>';
    return;
  }
  const recentes = [...dados.videos].sort((a, b) => new Date(b.data) - new Date(a.data)).slice(0, 6);
  contêiner.innerHTML = recentes.map(video => `
    <a class="video-card" href="${video.url}" target="_blank" rel="noopener noreferrer">
      <div class="video-thumb">
        <img src="${video.thumbnail}" alt="" loading="lazy" onerror="this.style.display='none'">
      </div>
      <h3>${video.titulo}</h3>
      <p class="video-meta">${video.temporada} · ${formatarData(video.data)}</p>
    </a>
  `).join('');
}

async function renderizarTemporadas(){
  const contêiner = document.getElementById('temporadas-trilha');
  const dados = await buscarJSON(CAMINHOS.seasons);
  if(!dados || !dados.temporadas){
    contêiner.innerHTML = '<p class="estado-vazio">Não foi possível carregar as temporadas agora.</p>';
    return;
  }
  const rotulos = { encerrada: 'Encerrada', atual: 'Em cartaz', futura: 'Em breve' };
  const ordenadas = [...dados.temporadas].sort((a, b) => a.ordem - b.ordem);
  contêiner.innerHTML = ordenadas.map(t => `
    <article class="temporada-card" data-status="${t.status}">
      <div class="temporada-marca" style="color:${t.corDestaque}">${t.ordem}</div>
      <div class="temporada-corpo">
        <span class="temporada-status">${rotulos[t.status] || t.status}</span>
        <span class="rotulo">${t.ato}</span>
        <h3>${t.titulo}</h3>
        <p>${t.sinopse}</p>
        ${t.playlistUrl ? `<a class="temporada-link" href="${t.playlistUrl}" target="_blank" rel="noopener noreferrer">Assistir →</a>` : ''}
      </div>
    </article>
  `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderizarProjeto();
  renderizarRedes();
  renderizarVideos();
  renderizarTemporadas();
});