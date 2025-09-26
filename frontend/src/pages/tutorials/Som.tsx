import '../styles/Som.css';
import mesaSom from '../../assets/mesaSom.png';

export default function Som() {
  return (
    <div className="tutorial-page">
      <div className="tutorial-section">
        <h2>Tutorial de Som</h2>

        <h3>Ligar</h3>
        <ol>
          <li>Ligar o primeiro disjuntor de baixo no palco</li>
          <li>Ligar a caixa de retorno que fica na esquerda do palco</li>
          <li>Na sala da multimídia conectar o cabo de energia na tomada</li>
          <li>Ligar o disjuntor de baixo da mesa do som</li>
          <li>Ligar a mesa de som no interruptor que fica na parte de trás dela</li>
        </ol>

        <h3>Ajustar Volume</h3>
        <ul>
          <li>Apertando o botão <strong>ON</strong> da mesa o canal é liberado para sair nas caixas de som</li>
          <li>Para ajustar o volume é apenas subir ou descer o pino que tem em cada canal</li>
        </ul>

        <h3>Retorno</h3>
        <ul>
          <li>Para ver os retornos pode apertar o botão <strong>C</strong> que fica do lado do último controle de volume de canal</li>
          <li>
            Para poder escolher apenas um retorno e ajustar o seu volume é necessário apertar o botão 
            <strong> MIX</strong> que fica em cima dos canais. Escolhendo o mix correspondente já é possível ajustar os volumes daquele retorno:
            <ul>
              <li><strong>mix6:</strong> voz 1</li>
              <li><strong>mix7:</strong> voz 2</li>
              <li><strong>mix8:</strong> voz 3</li>
              <li><strong>mix10:</strong> transmissão</li>
            </ul>
          </li>
        </ul>

        <h3 className="important">SUPER IMPORTANTE</h3>
        <p className="warning"><strong>EM HIPÓTESE ALGUMA APERTE O BOTÃO RECALL</strong></p>
      </div>

      <div className="tutorial-image">
        <img src={mesaSom} alt="Mesa de Som" />
      </div>
    </div>
  );
}