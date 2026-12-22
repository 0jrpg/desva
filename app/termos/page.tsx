import Doc from "../doc";
import { contato, responsavel } from "@/lib/base";
export default function Termos() {
  return <Doc title="Termos de Uso" parts={[
    ["O serviço", `O Desva, mantido por ${responsavel}, ajuda a organizar tarefas e traz orientações e links. Não é órgão público, escritório de advocacia nem consultoria financeira ou médica.`],
    ["Cadastro e idade", "A conta é criada no primeiro acesso com um usuário ainda não usado. Você responde por guardar a senha, que não pode ser recuperada. Menores de 18 anos só devem usar com um responsável, e a Desva IA é apenas para maiores de 18, por regra do Google."],
    ["Regras de uso", "Não use o Desva para atividades ilegais, para atacar ou sobrecarregar o sistema, acessar contas alheias, criar contas em massa ou armazenar conteúdo de terceiros sem autorização."],
    ["Limitações da IA", "A IA pode errar ou estar desatualizada. Confirme prazos, valores e procedimentos na fonte oficial antes de agir."],
    ["Serviços de terceiros", "Portais externos, GitHub, Vercel e Google têm regras próprias. Sua chave do Google, seus limites e eventuais cobranças são de sua responsabilidade. O Desva não executa solicitações em órgãos ou empresas por você."],
    ["Disponibilidade", "O serviço é gratuito e pode ter falhas, interrupções ou mudanças. Baixe seus dados periodicamente. Isso não afasta responsabilidades que a lei não permite excluir."],
    ["Propriedade intelectual", "A marca e o conteúdo do Desva pertencem ao responsável ou aos respectivos titulares. O que você escreve continua sendo seu."],
    ["Suspensão e encerramento", "Contas que violem estes termos podem ser suspensas ou removidas. Você pode excluir a sua em Configurações."],
    ["Alterações, lei e contato", `Mudanças serão publicadas com nova versão e pedirão novo aceite ao entrar. Aplica-se a lei brasileira, respeitado o foro do domicílio do consumidor. Contato: ${contato}.`],
  ]} />;
}
