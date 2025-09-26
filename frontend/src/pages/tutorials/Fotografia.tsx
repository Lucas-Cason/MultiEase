import '../styles/Fotografia.css';

export default function Fotografia() {
  return (
    <div className="tutorial-page">
      <div className="tutorial-section">
        <h2>Tutorial de Fotografia</h2>

        <h3>Estrutura da Câmera</h3>
        <ol>
          <li><strong>Corpo da Câmera:</strong> Contém os botões e configurações.</li>
          <li><strong>Lente:</strong> Parte que se conecta ao corpo, variando em tipos e tamanhos para diferentes funções.</li>
        </ol>

        <h3>Inicialização</h3>
        <ul>
          <li><strong>Bateria e Cartão de Memória:</strong> Devem ser inseridos no compartimento na parte inferior.</li>
          <li><strong>Ligar a Câmera:</strong> Mova o botão de "off" para "on" e aguarde a luz vermelha indicar que está ligada.</li>
        </ul>

        <h3>Configurações</h3>
        <p>A tela exibe as configurações, que podem ser ajustadas pressionando o botão <strong>"Q"</strong>.</p>

        <h3>Modo de Captura</h3>
        <ol>
          <li><strong>Visor ou Tela:</strong> Para alternar entre os modos, use o botão com o desenho de uma câmera.</li>
          <li><strong>Foco e Captura:</strong> O botão preto na parte superior é usado para focar (pressione e segure) e capturar a foto (clique).</li>
        </ol>

        <h3>Visualização e Edição</h3>
        <ul>
          <li><strong>Ver Fotos:</strong> Use o botão com o sinal de play ao lado da tela.</li>
          <li><strong>Apagar Fotos:</strong> Botão de lixeira acima do botão "Q".</li>
        </ul>

        <h3>Qualidade da Foto</h3>
        <ul>
          <li><strong>Engrenagens:</strong> Ajustam a luz e modos de fotografia.</li>
          <li><strong>Flash:</strong> Botão próximo às engrenagens com o símbolo de raio para ativar o flash.</li>
        </ul>
      </div>
    </div>
  );
}