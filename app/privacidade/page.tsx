import Doc from "../doc";
import { contato, responsavel } from "@/lib/base";
export default function Privacidade() {
  return <Doc title="Política de Privacidade" parts={[
    ["Quem responde pelos seus dados", `Controlador: ${responsavel}. Contato para privacidade: ${contato}.`],
    ["Dados tratados", "Nome de usuário, tarefas, prazos, conversas com a IA, chave do Google (se você informar) e a data do aceite. Tudo isso é criptografado no seu aparelho antes do envio.", "O servidor recebe um identificador gerado a partir do nome de usuário, uma chave de autenticação derivada da senha e o conteúdo criptografado. A senha não é enviada. O identificador de um usuário comum pode ser adivinhado por tentativa.", "Provedores de hospedagem também registram dados técnicos, como endereço IP, data e navegador."],
    ["Finalidades e base legal", "Criar e manter a conta e prestar o serviço pedido (execução de contrato, art. 7º, V, da LGPD). A IA só é usada se você informar uma chave e enviar mensagens (consentimento, art. 7º, I).", "Não vendemos dados, não exibimos anúncios e o Desva não usa cookies nem ferramentas de análise."],
    ["Compartilhamento e transferência internacional", "GitHub (site e armazenamento), Vercel (servidor de login), Google Fonts (fontes do site) e Google Gemini (mensagens do chat, direto do seu navegador). Esses serviços podem tratar dados fora do Brasil.", "No plano gratuito do Gemini, o Google pode usar o conteúdo para melhorar produtos, inclusive com revisão humana. Não envie dados pessoais ou sensíveis no chat."],
    ["Segurança", "Criptografia AES-256-GCM, chaves derivadas com PBKDF2-SHA-256 e conexão HTTPS na versão publicada. Nenhum sistema é totalmente seguro: use uma senha longa e única. Não há recuperação de senha.", "Incidentes com risco relevante serão comunicados aos titulares e à ANPD, conforme o art. 48 da LGPD."],
    ["Retenção e exclusão", "Os dados ficam guardados até você excluir a conta em Configurações. A exclusão remove os arquivos atuais, mas o histórico do Git mantém cópias criptografadas até ser apagado pelo responsável. Peça essa limpeza pelo contato acima."],
    ["Seus direitos (art. 18 da LGPD)", "Confirmação do tratamento, acesso, correção, anonimização, bloqueio ou eliminação, portabilidade, informação sobre compartilhamento e sobre a recusa do consentimento, e revogação do consentimento.", "Você pode baixar e excluir seus dados em Configurações, ou usar o contato acima. Também pode reclamar à ANPD."],
  ]} />;
}
